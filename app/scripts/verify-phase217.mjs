import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {practiceArticles,practiceRoutes,practiceSources,practiceEditions,practiceExport,practiceCounts,practiceLinksFor} from '../src/lib/phase217.mjs';
import {decodeHtmlText} from './lib/verify-update-archive.mjs';
import {assertOnlyApprovedAnalyticsScripts} from './lib/assert-approved-analytics.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const page=route=>readFile(join(root,route,'index.html'),'utf8');
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
for(const route of practiceRoutes){
 const html=await page(route);
 assert.equal((html.match(/<h1\b/g)??[]).length,1,`One H1 ${route}`);
 assert(html.includes('id="main-content"')&&html.includes('Skip to main content'));
 assert(html.includes(`<link rel="canonical" href="https://ftfn.io${route}"`),`Canonical ${route}`);
 assert(sitemap.includes(`<loc>https://ftfn.io${route}</loc>`),`Sitemap ${route}`);
 assert(gzipSync(html).length<150000,`Compressed page budget ${route}`);
 assertOnlyApprovedAnalyticsScripts(html);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length,`Duplicate IDs ${route}`);
 for(const m of html.matchAll(/\bhref="#([^"]+)"/g))assert(ids.includes(m[1]),`Anchor ${route}#${m[1]}`);
}
for(const article of practiceArticles){
 const html=await page(article.route),text=decodeHtmlText(html);
 assert(html.includes(`data-practice-article="${article.id}"`));
 assert(html.includes(`<html lang="${article.language}"`));
 assert(text.includes(article.summary)&&text.includes(article.limits)&&text.includes(article.next_evidence));
 for(const section of article.sections){
   assert(text.includes(section.heading));
   for(const paragraph of section.paragraphs)assert(text.includes(paragraph),`Full paragraph ${article.id}`);
   for(const id of section.source_ids){const s=practiceSources.get(id);assert(text.includes(`href="${s.url}"`),`Exact source ${article.id}/${id}`);assert(text.includes(s.scope)&&text.includes(s.limitations)&&text.includes(s.inspected_date));}
 }
 for(const takeaway of article.takeaways)assert(text.includes(takeaway));
 if(article.canonical_route){
   const canonical=await page(article.canonical_route);
   assert(canonical.includes('data-practice-connections')&&canonical.includes(`href="${article.route}"`),`Canonical backlink ${article.id}`);
   assert(html.includes(`href="${article.canonical_route}"`));
 }
 for(const m of html.matchAll(/\bhref="(\/[^"#?]*)/g)){const route=m[1];if(route.endsWith('/'))await access(join(root,route,'index.html'));else await access(join(root,route));}
}
const exported=JSON.parse(await readFile(join(root,'data/frontier-systems-in-practice.json'),'utf8'));
assert.deepEqual(exported,practiceExport());
const catalog=JSON.parse(await readFile(join(root,'data/reader-catalog.json'),'utf8'));
for(const a of practiceArticles)assert.equal(catalog.records.filter(r=>r.id===a.id&&r.route===a.route).length,1);
assert((await page('/reference/')).includes('href="/reference/in-practice/"'));
console.log(JSON.stringify({phase:217,production_routes:practiceRoutes.length,counts:practiceCounts(),full_text_and_citations:true,canonical_backlinks:practiceArticles.filter(a=>a.canonical_route).length,measurement_series_admitted:0,browser_or_external_endpoint_acceptance:false},null,2));
