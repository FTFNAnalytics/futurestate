import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import power from '../src/data/phase218/power-provenance.json' with {type:'json'};
import housing from '../src/data/phase218/housing-provenance.json' with {type:'json'};
export const repositoryRoot = fileURLToPath(new URL('../../',import.meta.url));
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const clean = text => text.replace(/<[^>]*>/g,'').replace(/&nbsp;|&#160;/g,' ').trim();
export function extractAnnualEia(html, source) {
  assert(html.includes('November 24, 2026'),'Unexpected EIA release');
  assert(html.includes('Thousand Megawatthours'),'Unexpected EIA unit');
  assert(html.includes('Values for 2025 and prior years are final'),'Finality note changed');
  assert(html.includes(source.column_label),'Column semantics missing');
  const start = html.indexOf('Annual&nbsp;Totals');
  const end = html.indexOf('Year&nbsp;2024',start);
  assert(start>=0 && end>start,'Annual boundary absent');
  const rows = [...html.slice(start,end).matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(match=>[...match[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map(cell=>clean(cell[1])));
  return [2022,2023,2024,2025].map(year=>{
    const selected=rows.filter(row=>row[0]===String(year));
    assert.equal(selected.length,1,`Expected one annual row for ${year}`);
    const raw=selected[0][source.column_index];
    assert(/^\d{1,3}(?:,\d{3})*$/.test(raw),`Non-numeric or absent cell for ${year}`);
    return {year,geography:power.geography,series:source.series,series_label:source.series_label,value:Number(raw.replaceAll(',','')),unit:power.source_unit,source_id:source.id,source_locator:`Annual Totals / ${year} / ${source.column_label}`};
  });
}
export async function extractPower() {
  const rows=[];
  for (const source of power.sources) {
    const bytes=await readFile(path.join(repositoryRoot,source.file));
    assert.equal(sha256(bytes),source.sha256,`Changed source snapshot ${source.id}`);
    rows.push(...extractAnnualEia(bytes.toString('utf8'),source));
  }
  return {...power,rows};
}
// Bounded RFC4180 reader for reproducible source ingestion, not spreadsheet authoring.
// Preserve quoted commas, doubled quotes and embedded newlines; never split on commas.
export function parseCsv(text) {
  text=text.replace(/^\uFEFF/,'');
  const rows=[]; let row=[],field='',quoted=false;
  for(let i=0;i<text.length;i++) {
    const c=text[i];
    if(c==='"') { if(quoted && text[i+1]==='"'){field+='"';i++;}else quoted=!quoted; }
    else if(c===',' && !quoted){row.push(field);field='';}
    else if((c==='\n'||c==='\r') && !quoted){ if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);if(row.some(v=>v!==''))rows.push(row);row=[];field=''; }
    else field+=c;
  }
  assert(!quoted,'Unclosed quoted CSV field');
  if(field!==''||row.length){row.push(field);rows.push(row);}
  const [headers,...body]=rows;
  assert.equal(new Set(headers).size,headers.length,'Duplicate CSV header');
  return body.map(values=>{assert.equal(values.length,headers.length,'CSV row width');return Object.fromEntries(headers.map((key,i)=>[key,values[i]]));});
}
export function selectHousing(records) {
  const rows=[];
  for(const member of housing.source_members) for(const year of [2020,2021,2022]) for(const series of ['starts','completions']) {
    const estimate=`Housing ${series}`;
    const cohort=records.filter(r=>r.REF_DATE===String(year)&&r.GEO===member.geography&&r['Housing estimates']===estimate);
    const selected=cohort.filter(r=>r['Type of unit']==='Total units');
    assert.equal(selected.length,1,`Missing/duplicate housing ${member.label}/${year}/${series}`);
    const r=selected[0];
    for(const [key,value] of Object.entries({UOM:'Units',UOM_ID:'300',SCALAR_FACTOR:'units',SCALAR_ID:'0',DECIMALS:'0',STATUS:'',SYMBOL:'',TERMINATED:''})) assert.equal(r[key],value,`Housing metadata ${key}`);
    assert.equal(r.COORDINATE,member[`${series}_coordinate`]);
    assert.equal(r.VECTOR,member[`${series}_vector`]);
    assert(/^\d+$/.test(r.VALUE),'Non-numeric housing observation');
    const components=cohort.filter(v=>v['Type of unit']!=='Total units');
    assert.equal(components.length,4,'Dwelling-type component coverage');
    assert(components.every(v=>/^\d+$/.test(v.VALUE)&&v.STATUS===''&&v.SYMBOL===''),'Invalid component');
    assert.equal(components.reduce((n,v)=>n+Number(v.VALUE),0),Number(r.VALUE),'Dwelling-type reconciliation');
    rows.push({year,geography:member.label,series,series_label:series==='starts'?'Starts':'Completions',value:Number(r.VALUE),unit:housing.source_unit,source_id:'statcan-cmhc',source_locator:`${r.REF_DATE} / ${r.GEO} / ${estimate} / Total units`,vector:r.VECTOR,coordinate:r.COORDINATE,dguid:r.DGUID,status:r.STATUS,symbol:r.SYMBOL,terminated:r.TERMINATED});
  }
  return rows;
}
export async function extractHousing() {
  const source=housing.sources[0];
  for(const [fileKey,hashKey] of [['file','sha256'],['archive_file','archive_sha256'],['metadata_file','metadata_sha256']]) assert.equal(sha256(await readFile(path.join(repositoryRoot,source[fileKey]))),source[hashKey],`Changed housing ${fileKey}`);
  const records=parseCsv(await readFile(path.join(repositoryRoot,source.file),'utf8'));
  assert.equal(records.length,30941,'Pinned source row count');
  assert(!records.some(r=>['2023','2024'].includes(r.REF_DATE)),'Gap disposition must be reviewed for this input');
  return {...housing,rows:selectHousing(records)};
}
if (process.argv.includes('--power')) {
  const output=await extractPower();
  await writeFile(new URL('../src/data/phase218/power-data.json',import.meta.url),JSON.stringify(output,null,2)+'\n');
  console.log(`Reproduced ${output.rows.length} power observations from two pinned source tables; not admitted.`);
}
if(process.argv.includes('--all')) {
  for(const data of [await extractPower(),await extractHousing()]) {
    await writeFile(new URL(`../src/data/phase218/${data.id}-data.json`,import.meta.url),JSON.stringify(data,null,2)+'\n');
    console.log(`Reproduced ${data.id}: ${data.rows.length} observations; not admitted.`);
  }
}
