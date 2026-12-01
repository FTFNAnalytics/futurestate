import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import {operatingRoutes as routes,operatingArticles as articles,operatingSources as sources,operatingDatasets as datasets,operatingTools,operatingCounts,operatingExport} from '../src/lib/phase219.mjs';
import {dataViewRows,dataDisplay,dataGroupKey,derivedCsv,dataDownloadColumns} from '../src/lib/phase219-data-view.mjs';
import {toolCalculations,toolRows} from '../src/lib/phase219-tools.mjs';
import {publicValueArticles} from '../src/lib/phase218-public.mjs';
import {parseCsv} from './phase218-extract.mjs';
import {decodeHtmlText} from './lib/verify-update-archive.mjs';
import {assertOnlyApprovedAnalyticsScripts} from './lib/assert-approved-analytics.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const page=route=>readFile(join(root,route,'index.html'),'utf8');
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
const hashes=new Map(),pages=new Map();
const interactive=new Set([...datasets.map(d=>`/reference/operating-outcomes/data/${d.id}/`),...operatingTools.map(t=>`/reference/operating-outcomes/tools/${t.id}/`)]);
async function assertScripts(html,allowModule){
 const modules=[...html.matchAll(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g)];
 assert.equal(modules.length,allowModule?1:0,'Only one owned interactive module, or none on a static reading');
 if(!allowModule){assertOnlyApprovedAnalyticsScripts(html);return null;}
 const markup=modules[0][0];assertOnlyApprovedAnalyticsScripts(html.replace(markup,''));
 const src=markup.match(/\bsrc="([^"]+)"/);let code;
 if(src){assert(/^\/_astro\/[A-Za-z0-9_.-]+\.js$/.test(src[1]),'Interactive code must be a generated same-origin asset');code=await readFile(join(root,src[1]),'utf8');}
 else code=markup.match(/>([\s\S]*?)<\/script>/)[1];
 // Owned tools perform local DOM work only. Deliberately omit network, eval,
 // storage and navigation capabilities from the execution fixtures below.
 assert(!/\b(?:fetch|XMLHttpRequest|WebSocket|eval|localStorage|sessionStorage)\s*[.(]/.test(code));
 hashes.set(createHash('sha256').update(code).digest('hex'),src?.[1]??'inline data controls');
 return code;
}
for(const route of routes){
 const html=await page(route);pages.set(route,html);
 assert.equal((html.match(/<h1\b/g)??[]).length,1,`One H1 ${route}`);
 assert(html.includes('id="main-content"')&&html.includes('Skip to main content'));
 assert(html.includes(`<link rel="canonical" href="https://ftfn.io${route}"`));
 assert(sitemap.includes(`<loc>https://ftfn.io${route}</loc>`));assert(gzipSync(html).length<160000);
 await assertScripts(html,interactive.has(route));
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,`Duplicate IDs ${route}`);
 for(const m of html.matchAll(/\bhref="#([^"]+)"/g))assert(ids.includes(m[1]),`Anchor ${route}#${m[1]}`);
 for(const m of html.matchAll(/\bhref="(\/[^"#?]*)/g)){const target=m[1];await access(join(root,target,target.endsWith('/')?'index.html':''));}
}
for(const a of articles){
 const html=pages.get(a.route),text=decodeHtmlText(html);assert(html.includes(`data-operating-article="${a.id}"`));assert(html.includes(`<html lang="${a.language}"`));
 for(const p of [a.summary,a.limits,a.next_evidence,...a.takeaways,...a.sections.flatMap(s=>[s.heading,...s.paragraphs])])assert(text.includes(p),`Complete text ${a.id}`);
 for(const id of new Set(a.sections.flatMap(s=>s.source_ids))){const s=sources.get(id);assert(text.includes(`href="${s.url}"`));assert(text.includes(s.scope)&&text.includes(s.limitations)&&text.includes(s.inspected_date));}
 if(a.comparison_boundary)for(const value of Object.values(a.comparison_boundary))assert(text.includes(value));
 if(a.revision_of){const previous=publicValueArticles.find(p=>p.id===a.revision_of);assert(text.includes(a.what_changed));assert(html.includes(`href="${previous.route}"`));assert((await page(previous.route)).includes(`href="${a.route}"`));}
 if(a.kind==='translation'){const original=articles.find(p=>p.id===a.translation_of);assert(html.includes(`href="${original.route}"`));assert(pages.get(original.route).includes(`href="${a.route}"`));}
}
let csvCells=0,exactBars=0,missingCells=0;
for(const d of datasets){
 const route=`/reference/operating-outcomes/data/${d.id}/`,html=pages.get(route),text=decodeHtmlText(html),rows=dataViewRows(d);
 const grouped=[...new Set(rows.map(dataGroupKey))].flatMap(key=>rows.filter(r=>dataGroupKey(r)===key));
 const bars=[...html.matchAll(/data-chart-value="([^"]+)"/g)].map(m=>Number(m[1]));
 const labels=[...html.matchAll(/<text data-chart-label[^>]*>([\s\S]*?)<\/text>/g)].map(m=>decodeHtmlText(m[1]));
 assert.deepEqual(bars,grouped.filter(r=>r.value!==null&&r.relation!=='>').map(r=>r.value));
 assert.deepEqual(labels,grouped.map(dataDisplay));
 const table=[...html.matchAll(/data-table-value="([^"]+)" data-relation="([^"]+)"[^>]*>([\s\S]*?)<\/td>/g)];
 assert.equal(table.length,rows.length);assert.deepEqual(table.map(m=>decodeHtmlText(m[3])),grouped.map(dataDisplay));
 assert(text.includes(d.method)&&text.includes(d.attribution)&&text.includes(d.missingness));
 const payload=JSON.parse(decodeHtmlText(html.match(/data-operating-export="([^"]+)"/)[1]));assert.deepEqual(payload.rows,rows);assert.equal(payload.attribution,d.attribution);
 const button={disabled:d.id==='housing-current',listeners:{},addEventListener(n,f){this.listeners[n]=f;}};
 const terms=d.id==='housing-current'?{checked:false,listeners:{},addEventListener(n,f){this.listeners[n]=f;}}:null;
 const status={textContent:''},blobs=[],links=[];
 const form={dataset:{operatingExport:JSON.stringify(payload)},querySelector(q){return q==='[data-download]'?button:q==='[name="terms"]'?terms:status;}};
 const panel={dataset:{view:'2023'},hidden:false};const selector={value:'2022',listeners:{},addEventListener(n,f){this.listeners[n]=f;}};
 const section={querySelector(){return selector;},querySelectorAll(){return [panel];}};
 const document={querySelectorAll(q){return q==='[data-operating-data]'?[section]:[form];},createElement(){return {click(){links.push(this);}};}};
 const code=await assertScripts(html,true);
 vm.runInNewContext(code,{document,Blob,URL:{createObjectURL(blob){blobs.push(blob);return 'blob:inert-test-fixture';},revokeObjectURL(){}},setTimeout(fn){fn();}},{timeout:1000});
 assert.equal(panel.hidden,true);selector.value='2023';selector.listeners.change();assert.equal(panel.hidden,false);
 if(terms){button.listeners.click();assert.equal(blobs.length,0);terms.checked=true;terms.listeners.change();assert.equal(button.disabled,false);terms.checked=false;terms.listeners.change();assert.equal(button.disabled,true);terms.checked=true;terms.listeners.change();}
 button.listeners.click();assert.equal(blobs.length,1);assert.equal(links.length,1);assert.equal(links[0].download,`ftfn-operating-${d.id}-2026-11-30.csv`);
 const csv=Buffer.from(await blobs[0].arrayBuffer()).toString('utf8');assert.equal(csv,derivedCsv({...d,rows}));
 const records=parseCsv(csv.replace(/^\uFEFF/,'').split(/\r?\n/).slice(2).join('\n'));assert.equal(records.length,rows.length);
 for(let i=0;i<rows.length;i++)for(const key of dataDownloadColumns)assert.equal(records[i][key],String(rows[i][key]??''),`${d.id} CSV ${i} ${key}`);
 form.dataset.operatingExport=JSON.stringify({...payload,enabled:false});if(terms){terms.listeners.change();assert.equal(button.disabled,true);}button.listeners.click();assert.equal(blobs.length,1);
 if(d.id==='housing-current'){assert(/data-download[^>]*disabled/.test(html));await assert.rejects(access(join(root,'downloads/operating-outcomes/housing-current.csv')));}
 else assert.equal(await readFile(join(root,`downloads/operating-outcomes/${d.id}.csv`),'utf8'),csv);
 csvCells+=rows.length;exactBars+=bars.length;missingCells+=rows.filter(r=>r.value===null).length;
}
for(const t of operatingTools){
 const html=pages.get(`/reference/operating-outcomes/tools/${t.id}/`),text=decodeHtmlText(html);assert(text.includes(t.method)&&text.includes(t.limits));
 const defaults=Object.fromEntries(t.fields.map(f=>[f.name,String(f.value)]));let inputs={...defaults};
 const status={textContent:''},body={rows:[],replaceChildren(...rows){this.rows=rows;}},listeners={};
 const form={dataset:{operatingForm:t.id},addEventListener(n,f){listeners[n]=f;},querySelector(q){return q==='[data-tool-status]'?status:body;}};
 const document={querySelectorAll(){return [form];},createElement(tag){return {tag,children:[],setAttribute(){},append(c){this.children.push(c);}};}};
 class FormData {entries(){return Object.entries(inputs)[Symbol.iterator]();}}
 const code=await assertScripts(html,true);vm.runInNewContext(code,{document,FormData},{timeout:1000});
 const submit=()=>listeners.submit({preventDefault(){}});submit();
 const expected=toolRows(t.id,toolCalculations[t.id](defaults)).map(row=>row.map(v=>v===null?'Not available':typeof v==='number'?String(Number(v.toFixed(6))):String(v)));
 assert.deepEqual(body.rows.map(r=>r.children.map(c=>c.textContent)),expected);
 listeners.input();assert.equal(body.rows.length,0);assert(status.textContent.includes('Inputs changed'));submit();
 inputs={...defaults,[t.fields[0].name]:''};submit();assert.equal(body.rows.length,0);assert(status.textContent.length>0);
 inputs={...defaults,[t.fields[0].name]:'-1'};submit();assert.equal(body.rows.length,0);
 inputs={...defaults};submit();assert.equal(body.rows.length,expected.length);
 for(const f of t.fields)assert(html.includes(`name="${f.name}"`));
}
const exported=JSON.parse(await readFile(join(root,'data/operating-outcomes.json'),'utf8'));assert.deepEqual(exported,operatingExport());assert(exported.data_features.every(d=>!Object.hasOwn(d,'rows')));
const catalog=JSON.parse(await readFile(join(root,'data/reader-catalog.json'),'utf8'));for(const a of articles)assert.equal(catalog.records.filter(r=>r.id===a.id&&r.route===a.route).length,1);
for(const route of ['/','/reference/','/data/'])assert((await page(route)).includes(route==='/data/'?'/data/operating-outcomes.json':'/reference/operating-outcomes/'));
const fixture=pages.get('/reference/operating-outcomes/data/water/');await assert.rejects(()=>assertScripts(fixture.replace('</body>','<script>alert(1)</script></body>'),true));await assert.rejects(()=>assertScripts(fixture.replace('G-8DR04KSE6W','G-OTHER'),true));
console.log(JSON.stringify({phase:219,production_routes:routes.length,counts:operatingCounts(),data_rows_in_all_views:csvCells,exact_bars:exactBars,missing_cells:missingCells,full_text_sources_revisions_and_translations:true,csv_handler_and_tools_executed_in_inert_fixtures:true,interactive_scripts:[...hashes].map(([sha256,asset])=>({asset,sha256})),browser_download_capture:false,live_endpoint_acceptance:false,publication:false},null,2));
