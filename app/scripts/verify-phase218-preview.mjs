import assert from 'node:assert/strict';
import {articles,datasets,prototypeBase} from '../src/lib/phase218.mjs';
const origin='http://127.0.0.1:4322';
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
let pages=0,rows=0;
for(const route of [prototypeBase,...articles.map(a=>`${prototypeBase}${a.slug}/`)]){
  const response=await fetch(origin+route);assert.equal(response.status,200,route);
  const html=await response.text();
  assert(html.includes('noindex, nofollow'),'Draft indexing boundary');
  assert(!html.includes('googletagmanager.com/gtag'),'Development traffic must not enter production GA4');
  assert(html.includes('Local research preview'));pages++;
  const article=articles.find(a=>route.endsWith(`/${a.slug}/`));
  if(article){
    assert(html.includes(article.title));
    for(const paragraph of article.sections.flatMap(s=>s.paragraphs)) assert(html.includes(escape(paragraph))||html.includes(paragraph),'Missing rendered article text');
    const dataset=datasets.find(d=>d.id===article.dataset_id);
    const chartRows=[...html.matchAll(/class="bar-row"[^>]*data-year="(\d+)"[^>]*data-series="([a-z]+)"[^>]*data-value="(\d+)"/g)];
    assert.equal(chartRows.length,dataset.rows.length,'Chart row count');
    const actual=chartRows.map(m=>`${m[1]}/${m[2]}/${m[3]}`).sort();
    const expected=dataset.rows.map(r=>`${r.year}/${r.series}/${r.value}`).sort();
    assert.deepEqual(actual,expected,'Rendered chart differs from source-derived data');
    const tbody=html.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/)?.[1];assert(tbody);
    const tableValues=[...tbody.matchAll(/class="number"[^>]*>([\d,]+)<\/td>/g)].map(m=>Number(m[1].replaceAll(',',''))).sort((a,b)=>a-b);
    assert.deepEqual(tableValues,dataset.rows.map(r=>r.value).sort((a,b)=>a-b),'Rendered table differs from input');
    rows+=dataset.rows.length;
    if(dataset.id==='housing'){assert(html.includes('Historical sample, not the latest market'));assert(!html.includes('download="'));}
    const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
    for(const match of html.matchAll(/href="#([^"]+)"/g))assert(ids.has(match[1]),`Broken fragment ${match[1]}`);
  }
}
const response=await fetch(`${origin}${prototypeBase}data/power.json`);assert.equal(response.status,200);assert.deepEqual(await response.json(),datasets.find(d=>d.id==='power'));
assert.equal((await fetch(`${origin}${prototypeBase}data/housing.json`)).status,404,'Housing download must remain held');
console.log(JSON.stringify({result:'passed',scope:'local development rendering only',pages,source_chart_table_rows:rows,power_download_equal:true,housing_download_held:true,production_analytics_absent:true}));
