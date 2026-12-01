import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {operatingEditions,operatingArticles,operatingRoutes,operatingCounts,operatingSources,operatingExport,operatingDatasets} from '../src/lib/phase219.mjs';
import {publicValueArticles} from '../src/lib/phase218-public.mjs';
import {validateOperatingEditions} from '../src/lib/phase219-contract.mjs';
const json=async p=>JSON.parse(await readFile(new URL(p,import.meta.url),'utf8'));
const plan=await json('../../docs/phase-219-commissioning-manifest.json');
const counts=validateOperatingEditions(operatingEditions,plan,publicValueArticles);
assert.equal(new Set(operatingRoutes).size,operatingRoutes.length);
assert.equal(operatingCounts().portfolio_identities_added,0);assert.equal(operatingCounts().measured_series_admitted,0);
const exportData=operatingExport();assert(exportData.data_features.every(d=>!Object.hasOwn(d,'rows')));
assert.equal(operatingDatasets.length,6,'All three carry-over data features and three upgrades are required; no silent scope reduction');
const review=await json('../src/data/phase219/editorial-review.json');
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
assert.equal(review.independent_human_review,false);assert.equal(review.records.length,108);assert.equal(review.source_digest,digest([...operatingSources.values()]));
for(const a of operatingEditions.flatMap(e=>[...e.articles,...e.translations])){const r=review.records.find(r=>r.id===a.id);assert(r&&r.disposition==='accepted_with_stated_limits');assert.equal(r.sha256,digest(a),`Review changed: ${a.id}`);assert(r.rationale.length>=40);}
const social=await json('../../docs/social/phase219-x-drafts.json');assert.equal(social.posts.length,24);assert.equal(social.scheduled,0);assert.equal(social.published,0);assert.equal(social.posting_authorized,false);assert.equal(social.image_briefs.length,6);
for(const post of social.posts){assert(post.text.length<=280);assert(operatingArticles.some(a=>a.route===post.destination));assert(post.text.includes('https://ftfn.io'+post.destination));assert.equal(post.status,'draft_not_scheduled');}
console.log(JSON.stringify({phase:219,checks:'content, identities, full translations, comparison boundaries, exact review hashes, social drafts and no restricted data export',...counts,publication:false},null,2));
