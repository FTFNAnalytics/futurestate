import assert from 'node:assert/strict';
import {wordCount} from './phase217-contract.mjs';
export function validateOperatingEditions(editions,plan,previousArticles){
 assert.equal(editions.length,6);const ids=new Set(),slugs=new Set(editions.map(e=>e.slug)),sources=new Set(),revisions=[];const all=editions.flatMap(e=>[...e.articles,...e.translations]);
 const plain=s=>typeof s==='string'&&s.trim().length>0&&!/<\/?[a-z][^>]*>/i.test(s);
 const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&new Date(s).toISOString().slice(0,10)===s&&s<='2026-11-30';
 for(const edition of editions){assert(plan.themes.some(t=>t.id===edition.slug));assert([edition.title,edition.question,edition.summary].every(plain));assert(date(edition.source_cutoff));assert(edition.sources.length>=10);const local=new Set();
  for(const s of edition.sources){assert(!sources.has(s.id));sources.add(s.id);local.add(s.id);assert.equal(new URL(s.url).protocol,'https:');assert([s.title,s.publisher,s.scope,s.limitations].every(plain));assert(date(s.inspected_date));assert(s.published_date===null||plain(s.published_date));}
  for(const [kind,count] of Object.entries({guide:1,comparison:3,answer:6,investigation:2,revision:4}))assert.equal(edition.articles.filter(a=>a.kind===kind).length,count,`${edition.slug}: ${kind}`);
  assert.equal(edition.articles.length,16);assert.equal(edition.translations.length,2);assert.deepEqual(edition.translations.map(a=>a.language).sort(),['es-419','fr-CA']);
  const guide=edition.articles.find(a=>a.kind==='guide');
  for(const t of edition.translations){assert.equal(t.kind,'translation');assert.equal(t.translation_of,guide.id);assert.equal(t.sections.length,guide.sections.length);assert.equal(t.takeaways.length,guide.takeaways.length);t.sections.forEach((s,i)=>{assert.equal(s.paragraphs.length,guide.sections[i].paragraphs.length,`Translation paragraphs: ${t.id}`);assert.deepEqual([...s.source_ids].sort(),[...guide.sections[i].source_ids].sort());});}
  for(const a of [...edition.articles,...edition.translations]){
   assert(!ids.has(a.id)&&a.id.startsWith('219-'));ids.add(a.id);assert(!slugs.has(a.slug)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug));slugs.add(a.slug);assert([a.title,a.summary,a.limits,a.next_evidence].every(plain));assert(a.takeaways.length>0&&a.takeaways.every(plain));assert(a.sections.length>=(a.kind==='answer'?1:3));
   for(const s of a.sections){assert(plain(s.heading)&&s.paragraphs.length>0&&s.paragraphs.every(plain));assert(s.source_ids.length>0&&s.source_ids.every(id=>local.has(id)),`Source binding: ${a.id}`);}
   const floor={guide:2500,comparison:700,answer:150,investigation:1400,revision:700,translation:2000}[a.kind];assert(floor&&wordCount(a)>=floor,`Depth: ${a.id} ${wordCount(a)} < ${floor}`);
   if(a.kind==='comparison')assert(['service','geography','period','cost_scope','evidence','exclusions'].every(k=>plain(a.comparison_boundary?.[k])),`Comparison boundary: ${a.id}`);
   if(a.kind==='revision'){const previous=previousArticles.find(p=>p.id===a.revision_of);assert(previous?.kind==='case',`Original case: ${a.id}`);assert(plan.themes.find(t=>t.id===edition.slug).case_ids.includes(previous.id));assert.equal(a.canonical_route,previous.canonical_route);assert.equal(a.country,previous.country);assert.equal(a.region,previous.region);assert(plain(a.what_changed)&&a.what_changed.length>=80);revisions.push(a);}
  }
 }
 for(const a of all)assert(Array.isArray(a.related_slugs)&&a.related_slugs.length>0&&a.related_slugs.every(s=>slugs.has(s)),`Related reading: ${a.id}`);
 assert.equal(all.length,108);assert.equal(new Set(revisions.map(r=>r.revision_of)).size,24);assert(revisions.filter(r=>r.country==='Canada').length>=5);assert(revisions.filter(r=>!['US','USA','United States','United States of America'].includes(r.country)).length>=16);
 // Repeated exact paragraphs across unrelated readings are not substantive expansion.
 const paragraphs=new Map();for(const a of all.filter(a=>a.kind!=='translation'))for(const s of a.sections)for(const p of s.paragraphs){if(p.length<180)continue;assert(!paragraphs.has(p),`Repeated long paragraph: ${a.id} / ${paragraphs.get(p)}`);paragraphs.set(p,a.id);}
 return {deliverables:all.length,new_english:72,revisions:24,translations:12,sources:sources.size,english_words:all.filter(a=>a.kind!=='translation').reduce((n,a)=>n+wordCount(a),0)};
}
