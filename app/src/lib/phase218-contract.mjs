import assert from 'node:assert/strict';
import {wordCount} from './phase217-contract.mjs';
export function validatePublicValue(editions,syntheses,visuals){
 assert.equal(editions.length,10,'Ten editions');assert.equal(syntheses.length,2,'Two syntheses');assert.equal(visuals.length,12,'Twelve visuals');
 const ids=new Set(),slugs=new Set(editions.map(e=>e.slug)),sources=new Map();
 const plain=s=>typeof s==='string'&&s.trim().length>0&&!/<\/?[a-z][^>]*>/i.test(s);
 const dated=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&new Date(s).toISOString().slice(0,10)===s&&s<='2026-11-29';
 assert.equal(slugs.size,10);
 for(const e of editions){
  assert([e.title,e.question,e.summary].every(plain));assert(dated(e.source_cutoff));assert(e.sources.length>=6);assert(e.topics.length>0);
  for(const s of e.sources){assert(!sources.has(s.id),`Duplicate source ${s.id}`);assert.equal(new URL(s.url).protocol,'https:');assert([s.title,s.publisher,s.scope,s.limitations].every(plain));assert(dated(s.inspected_date));assert(s.published_date===null||plain(s.published_date));sources.set(s.id,s);}
  for(const [kind,n] of Object.entries({analysis:1,case:3,comparison:2,answer:4}))assert.equal(e.articles.filter(a=>a.kind===kind).length,n,`${e.slug}: ${kind}`);
  assert.equal(e.articles.length,10);assert.equal(e.translations.length,2);assert.deepEqual(e.translations.map(t=>t.language).sort(),['es-419','fr-CA']);
  const original=e.articles.find(a=>a.kind==='analysis');
  for(const t of e.translations){assert.equal(t.translation_of,original.id);assert.equal(t.kind,'translation');assert.equal(t.sections.length,original.sections.length);assert.equal(t.takeaways.length,original.takeaways.length);t.sections.forEach((s,i)=>{assert.equal(s.paragraphs.length,original.sections[i].paragraphs.length,`Translation paragraphs ${t.id}`);assert.deepEqual([...s.source_ids].sort(),[...original.sections[i].source_ids].sort());});}
  const local=new Set(e.sources.map(s=>s.id));for(const a of [...e.articles,...e.translations])for(const s of a.sections)assert(s.source_ids.every(id=>local.has(id)),`Edition source ${a.id}`);
 }
 const all=[...editions.flatMap(e=>[...e.articles,...e.translations]),...syntheses];
 for(const a of all){assert(!ids.has(a.id),`Duplicate id ${a.id}`);ids.add(a.id);assert(!slugs.has(a.slug));assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug));slugs.add(a.slug);assert([a.title,a.summary,a.limits,a.next_evidence].every(plain));assert(a.takeaways.length>0&&a.takeaways.every(plain));assert(a.sections.length>=(a.kind==='answer'?1:3));for(const s of a.sections){assert(plain(s.heading)&&s.paragraphs.length>0&&s.paragraphs.every(plain));assert(s.source_ids.length>0&&s.source_ids.every(id=>sources.has(id)),`Citations ${a.id}`);}
  const floor={analysis:1800,case:700,comparison:600,answer:150,translation:1200,synthesis:1200}[a.kind];assert(floor&&wordCount(a)>=floor,`Depth ${a.id}: ${wordCount(a)} < ${floor}`);
  if(a.kind==='case'){assert([a.country,a.region,a.outcome_class,a.outcome_rationale].every(plain));assert(a.canonical_route===null||/^\/(atlas|reference)\/[a-z0-9/-]+\/$/.test(a.canonical_route));}
 }
 for(const a of all)assert(Array.isArray(a.related_slugs)&&a.related_slugs.every(slug=>slugs.has(slug)),`Related readings ${a.id}`);
 assert.equal(all.length,122);const cases=all.filter(a=>a.kind==='case');assert(cases.filter(a=>a.canonical_route).length>=18,'18 exact existing canonical project/place/reference bindings');assert(cases.filter(a=>!['US','USA','United States','United States of America'].includes(a.country)).length>=20);assert(cases.filter(a=>a.country==='Canada').length>=4);const worldRegion=r=>['East Asia','Southeast Asia','South Asia'].includes(r)?'Asia':r;assert(new Set(cases.map(a=>worldRegion(a.region))).size>=6);
 const visualIds=new Set();for(const v of visuals){assert(!visualIds.has(v.id));visualIds.add(v.id);assert(plain(v.title)&&plain(v.caption)&&v.steps.length>=3);assert(v.steps.every(s=>plain(s.label)&&plain(s.detail)));assert(v.edition?editions.some(e=>e.slug===v.edition):syntheses.some(a=>a.slug===v.article));}
 return {readings:all.length,sources:sources.size};
}
