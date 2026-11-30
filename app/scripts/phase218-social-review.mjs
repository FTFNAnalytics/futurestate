import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const bank=JSON.parse(await readFile(new URL('../../docs/social/phase218-draft-bank.json',import.meta.url),'utf8'));
const lines=['# FTFN social draft review','',`Prepared ${bank.prepared_date}. X is the initial channel; the owner confirms no other social accounts. Drafts only. Nothing is approved, scheduled or published. Generated from the JSON draft bank; make editorial changes there and regenerate.`,'','## Four week calendar','', '| Week | Slot | Draft |','| --- | --- | --- |'];
for(const p of bank.posts.filter(p=>p.week))lines.push(`| ${p.week} | ${p.slot} | [${p.title}](#${p.id}) |`);
for(const p of bank.posts){
  lines.push('',`<a id="${p.id}"></a>`,`## ${p.title}`,'',`Status: ${p.approval_status.replaceAll('_',' ')}. ${p.week?`Week ${p.week}, slot ${p.slot}.`:'No date or public destination assigned.'}`,'','### X draft','');
  if(p.canonical_url){
    const body=p.short_text.replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/…/g,'...');
    assert(/^[\x00-\x7f]*$/.test(body),'Review non-ASCII text with platform counting rules before generating');
    const url=new URL(p.canonical_url);
    for(const [key,value]of Object.entries({utm_source:'x',utm_medium:'social',utm_campaign:'ftfn_public_value',utm_content:`${p.id}_text`}))url.searchParams.set(key,value);
    const budget=body.length+2+23;
    assert(budget<=280,'Standard X post exceeds length budget');
    lines.push('```text',body,'',url.href,'```','',`Checked X text budget: ${budget}/280 including one t.co-counted link and two newline characters. Final composer and link-preview check still required.`);
  }else lines.push(p.short_text,'','Held template: no link or posting date.');
  lines.push('','### Longer draft for optional LinkedIn rollout','',p.linkedin_text,'','### Link and review','',p.canonical_url?`[Canonical article](${p.canonical_url})`:'Hold until the corresponding article is released.','',p.source_claim_note,'',`Visual brief: ${p.visual_brief}`,'',`Draft image description: ${p.alt_text}`,'',`Invitation: ${p.cta}`);
}
lines.push('','## Carousel scripts','');
for(const c of bank.carousels){lines.push(`### ${c.title}`,'',c.format_note,'');for(const [i,slide]of c.slides.entries())lines.push(`Slide ${i+1}`,'',...Object.entries(slide).filter(([key])=>!['slide','number'].includes(key)).map(([key,value])=>`${key.replaceAll('_',' ')}: ${typeof value==='string'?value:JSON.stringify(value)}`),'');lines.push(`Caption: ${c.caption}`,'',`[Source](${c.canonical_url})`,'');}
lines.push('## Video scripts','');
for(const v of bank.videos)lines.push(`### ${v.title}`,'',`Timing: ${v.target_duration_seconds} seconds, target only; no recording exists.`,'',v.transcript,'',`On-screen text: ${JSON.stringify(v.on_screen_text)}`,'',`Visual notes: ${JSON.stringify(v.visual_notes)}`,'',`[Source](${v.canonical_url})`,'');
await writeFile(new URL('../../docs/social/phase218-draft-review.md',import.meta.url),lines.join('\n')+'\n');
console.log('Generated readable social draft review; no scheduling or posting.');
