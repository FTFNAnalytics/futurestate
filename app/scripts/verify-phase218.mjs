import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import {parseCsv} from './phase218-extract.mjs';
import {publicValueRoutes as routes,publicValueArticles as articles,publicValueSources as sources,publicValueDatasets as datasets,publicValueExport,publicValueCounts,visuals} from '../src/lib/phase218-public.mjs';
import {decodeHtmlText} from './lib/verify-update-archive.mjs';
import {assertOnlyApprovedAnalyticsScripts} from './lib/assert-approved-analytics.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const page=route=>readFile(join(root,route,'index.html'),'utf8');
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
// Data pages add exactly one reviewed local CSV/terms handler. Keep the shared
// static-reader analytics policy unchanged and pin this separate behavior.
const downloadScriptDigest='1547fc86aa4b16afb3605f73b6f40ba340e679c979f668e7d810cd562adcad58';
function assertPageScripts(html,isDataPage){
 if(!isDataPage)return assertOnlyApprovedAnalyticsScripts(html);
 const modules=[...html.matchAll(/<script type="module">[\s\S]*?<\/script>/g)];
 assert.equal(modules.length,1,'Exactly one local data-download module');
 assert.equal(createHash('sha256').update(modules[0][0]).digest('hex'),downloadScriptDigest,'Exact reviewed CSV/recipient-terms behavior');
 assertOnlyApprovedAnalyticsScripts(html.replace(modules[0][0],''));
}
const dataRoutes=new Set(datasets.map(d=>`/reference/public-value/data/${d.id}/`));
for(const route of routes){const html=await page(route);assert.equal((html.match(/<h1\b/g)??[]).length,1,`One H1 ${route}`);assert(html.includes('id="main-content"')&&html.includes('Skip to main content'));assert(html.includes(`<link rel="canonical" href="https://ftfn.io${route}"`));assert(sitemap.includes(`<loc>https://ftfn.io${route}</loc>`));assert(gzipSync(html).length<150000);assertPageScripts(html,dataRoutes.has(route));const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,`Duplicate IDs ${route}`);for(const m of html.matchAll(/\bhref="#([^"]+)"/g))assert(ids.includes(m[1]),`Anchor ${route}#${m[1]}`);for(const m of html.matchAll(/\bhref="(\/[^"#?]*)/g)){const target=m[1];await access(join(root,target,target.endsWith('/')?'index.html':''));}}
const dataFixture=await page('/reference/public-value/data/housing-current/');
for(const mutate of [h=>h.replace('Download prepared with source attribution','Changed download behavior'),h=>h.replace('<script type="module">','<script type="module" src="https://unapproved.example/script.js">'),h=>h.replace('</body>','<script>alert(1)</script></body>'),h=>h.replace('</body>','<script type="module">extra()</script></body>'),h=>h.replace('G-8DR04KSE6W','G-OTHER')])assert.throws(()=>assertPageScripts(mutate(dataFixture),true));
assert.throws(()=>assertPageScripts(dataFixture,false),'CSV behavior must not be silently allowed on static readings');
// Execute the pinned handler against inert test doubles, not a recipient's
// actual terms agreement. No browser, filesystem download or network is used.
for(const d of datasets){
 const html=await page(`/reference/public-value/data/${d.id}/`);
 const payload=JSON.parse(decodeHtmlText(html.match(/data-value-export="([^"]+)"/)[1]));
 const button={disabled:d.id==='housing-current',listeners:{},addEventListener(name,fn){this.listeners[name]=fn;}};
 const terms=d.id==='housing-current'?{checked:false,listeners:{},addEventListener(name,fn){this.listeners[name]=fn;}}:null;
 const status={textContent:''},blobs=[],links=[];
 const form={dataset:{valueExport:JSON.stringify(payload)},querySelector(selector){return selector==='[data-download]'?button:selector==='[name="terms"]'?terms:status;}};
 const document={querySelectorAll(){return [form];},createElement(){const link={click(){links.push(this);}};return link;}};
 const code=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
 vm.runInNewContext(code,{document,Blob,URL:{createObjectURL(blob){blobs.push(blob);return 'blob:inert-test-fixture';},revokeObjectURL(){}},setTimeout(fn){fn();}},{timeout:1000});
 if(terms){button.listeners.click();assert.equal(blobs.length,0,'Unchecked fixture must not create a download');terms.checked=true;terms.listeners.change();assert.equal(button.disabled,false);terms.checked=false;terms.listeners.change();assert.equal(button.disabled,true);terms.checked=true;terms.listeners.change();}
 button.listeners.click();assert.equal(blobs.length,1);assert.equal(links.length,1);assert.equal(links[0].download,`ftfn-${d.id}-2026-11-29.csv`);assert.equal(status.textContent,'Download prepared with source attribution and reuse terms.');
 const csv=await blobs[0].text();assert(csv.includes(d.attribution)&&csv.includes(d.reuse_url));
 const records=parseCsv(csv.replace(/^\uFEFF/,'').split(/\r?\n/).slice(2).join('\n'));
 assert.equal(records.length,d.rows.length);assert.deepEqual(records.map(r=>Number(r.value)),d.rows.map(r=>r.value));assert.deepEqual(records.map(r=>[r.period,r.geography,r.series,r.unit]),payload.rows.map(r=>[r.period,r.geography,r.series,r.unit]));
 form.dataset.valueExport=JSON.stringify({...payload,enabled:false});if(terms){terms.listeners.change();assert.equal(button.disabled,true);}button.listeners.click();assert.equal(blobs.length,1,'Disabled feature fixture cannot download');
}
for(const a of articles){const html=await page(a.route),text=decodeHtmlText(html);assert(html.includes(`data-public-value-article="${a.id}"`));assert(html.includes(`<html lang="${a.language}"`));for(const p of [a.summary,a.limits,a.next_evidence,...a.takeaways,...a.sections.flatMap(s=>[s.heading,...s.paragraphs])])assert(text.includes(p),`Full text ${a.id}`);for(const id of new Set(a.sections.flatMap(s=>s.source_ids))){const s=sources.get(id);assert(text.includes(`href="${s.url}"`));assert(text.includes(s.scope)&&text.includes(s.limitations)&&text.includes(s.inspected_date));}if(a.canonical_route){const canonical=await page(a.canonical_route);assert(canonical.includes('data-public-value-connections')&&canonical.includes(`href="${a.route}"`),`Backlink ${a.id}`);}}
for(const d of datasets){const html=await page(`/reference/public-value/data/${d.id}/`),text=decodeHtmlText(html),chart=[...html.matchAll(/data-chart-value="([^"]+)"/g)].map(m=>Number(m[1])),table=[...html.matchAll(/data-table-value="([^"]+)"/g)].map(m=>Number(m[1]));assert.deepEqual(chart,table);assert.deepEqual([...chart].sort((a,b)=>a-b),d.rows.map(r=>r.value).sort((a,b)=>a-b));assert(text.includes(d.method)&&text.includes(d.attribution));const payloadMatch=html.match(/data-value-export="([^"]+)"/);assert(payloadMatch);const payload=JSON.parse(decodeHtmlText(payloadMatch[1]));assert.equal(payload.rows.length,d.rows.length);assert.deepEqual(payload.rows.map(r=>r.value),d.rows.map(r=>r.value));assert.equal(payload.attribution,d.attribution);if(d.id==='housing-current'){assert(html.includes('name="terms"')&&/data-download[^>]*disabled/.test(html));await assert.rejects(access(join(root,'data/public-value-housing.json')));} }
let visualCount=0;for(const a of articles.filter(a=>a.language==='en')){const html=await page(a.route);visualCount+=(html.match(/data-public-value-visual=/g)??[]).length;}assert.equal(visualCount,visuals.length);
for(const a of articles.filter(a=>a.edition_slug==='housing')){const html=decodeHtmlText(await page(a.route));assert(html.includes(datasets.find(d=>d.id==='housing-current').attribution),'Housing excerpt retains CMHC adaptation acknowledgement');assert(html.includes('/reference/public-value/data/housing-current/'));}
const exported=JSON.parse(await readFile(join(root,'data/public-value.json'),'utf8'));assert.deepEqual(exported,publicValueExport());assert(exported.data_features.every(d=>!Object.hasOwn(d,'rows')));
const catalog=JSON.parse(await readFile(join(root,'data/reader-catalog.json'),'utf8'));for(const a of articles)assert.equal(catalog.records.filter(r=>r.id===a.id&&r.route===a.route).length,1);
for(const route of ['/','/reference/','/data/'])assert((await page(route)).includes(route==='/data/'?'/data/public-value.json':'/reference/public-value/'));
console.log(JSON.stringify({phase:218,production_routes:routes.length,counts:publicValueCounts(),chart_table_export_values:125,full_text_and_sources:true,local_rendered_checks:true,live_endpoint_acceptance:false,publication:false},null,2));
