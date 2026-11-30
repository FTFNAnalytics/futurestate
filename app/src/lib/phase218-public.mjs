import power from '../data/phase218/editions/power.json' with {type:'json'};
import compute from '../data/phase218/editions/compute.json' with {type:'json'};
import housing from '../data/phase218/editions/housing.json' with {type:'json'};
import automation from '../data/phase218/editions/automation.json' with {type:'json'};
import materials from '../data/phase218/editions/materials.json' with {type:'json'};
import water from '../data/phase218/editions/water-food.json' with {type:'json'};
import discovery from '../data/phase218/editions/discovery.json' with {type:'json'};
import space from '../data/phase218/editions/space.json' with {type:'json'};
import trust from '../data/phase218/editions/trust.json' with {type:'json'};
import governance from '../data/phase218/editions/governance.json' with {type:'json'};
import syntheses from '../data/phase218/syntheses.json' with {type:'json'};
import powerData from '../data/phase218/features/power.json' with {type:'json'};
import housingData from '../data/phase218/features/housing-current.json' with {type:'json'};
import weatherData from '../data/phase218/features/weather.json' with {type:'json'};
import visuals from '../data/phase218/visuals.json' with {type:'json'};
import {wordCount} from './phase217-contract.mjs';
export {wordCount,visuals,syntheses};
export const publicValueBase='/reference/public-value/';
export const publicValueDate='2026-11-29';
export const worldRegion=region=>['East Asia','Southeast Asia','South Asia'].includes(region)?'Asia':region;
export const publicValueEditions=[power,compute,housing,automation,materials,water,discovery,space,trust,governance];
export const publicValueSources=new Map(publicValueEditions.flatMap(e=>e.sources.map(s=>[s.id,s])));
export const publicValueArticles=[...publicValueEditions.flatMap(e=>[...e.articles,...e.translations].map(a=>({...a,edition_slug:e.slug,edition_title:e.title}))),...syntheses.map(a=>({...a,edition_slug:null,edition_title:'Cross-system synthesis'}))].map(a=>({...a,language:'language'in a?a.language:'en',translation_of:'translation_of'in a?a.translation_of:null,canonical_route:'canonical_route'in a?a.canonical_route:null,route:`${publicValueBase}${a.edition_slug?`${a.edition_slug}/`:''}${a.slug}/`,word_count:wordCount(a)}));
export const publicValueDatasets=[powerData,housingData,weatherData];
export const publicValuePaths=[
 {slug:'essentials',title:'Understand the essentials',summary:'Start with what makes a useful service, then inspect the dependencies that prevent scale.',short:['power','housing'],deep:['compute','materials','trust']},
 {slug:'places',title:'Follow a system into a real place',summary:'Move from a household journey to the land, networks and institutions behind it.',short:['housing','water-food'],deep:['governance','automation','space']},
 {slug:'economics',title:'Investigate the economics and public choices',summary:'Separate construction finance, recurring funding and who carries the risk.',short:['governance','power'],deep:['materials','compute','discovery']},
 {slug:'data',title:'Inspect the data',summary:'Check a chart against its table, source snapshot and transformation before interpreting the result.',short:['housing','power'],deep:['water-food','space','discovery']},
];
export const publicValueRoutes=[publicValueBase,...publicValueEditions.map(e=>`${publicValueBase}${e.slug}/`),...publicValueArticles.map(a=>a.route),...publicValuePaths.map(p=>`${publicValueBase}paths/${p.slug}/`),...publicValueDatasets.map(d=>`${publicValueBase}data/${d.id}/`)];
export const publicValueCatalog=publicValueArticles.map(a=>({id:a.id,title:a.title,summary:a.summary,kind:({analysis:'Analysis',case:'Case study',comparison:'Comparison',answer:'Question',translation:'Translation',synthesis:'Synthesis'})[a.kind]??'Reading',route:a.route,date:publicValueDate,status:'AI-authored source-linked analysis; not a new project or measured-series admission',language:a.language,identity_names:[a.edition_title,...('country'in a?[a.country]:[])],language_names:a.language==='fr-CA'?['Français canadien','Canadian French']:a.language==='es-419'?['Español latinoamericano','Español de América Latina','Latin American Spanish']:['English']}));
export const publicValueLinksFor=route=>publicValueArticles.filter(a=>a.kind==='case'&&a.canonical_route===route);
export const publicValueArticleBySlug=slug=>publicValueArticles.find(a=>a.slug===slug);
export function publicValueCounts(){const a=publicValueArticles,c=a.filter(a=>a.kind==='case');return {editions:publicValueEditions.length,readings:a.length,analyses:a.filter(a=>a.kind==='analysis').length,cases:c.length,comparisons:a.filter(a=>a.kind==='comparison').length,answers:a.filter(a=>a.kind==='answer').length,translations:a.filter(a=>a.kind==='translation').length,syntheses:syntheses.length,sources:publicValueSources.size,english_words:a.filter(a=>a.language==='en').reduce((n,a)=>n+a.word_count,0),canonical_links:c.filter(a=>a.canonical_route).length,atlas_links:c.filter(a=>a.canonical_route?.startsWith('/atlas/')).length,reference_links:c.filter(a=>a.canonical_route?.startsWith('/reference/')).length,non_us_cases:c.filter(a=>!['US','USA','United States','United States of America'].includes(a.country)).length,canadian_cases:c.filter(a=>a.country==='Canada').length,regions:[...new Set(c.map(a=>worldRegion(a.region)))].sort(),visuals:visuals.length,reproduced_data_features:publicValueDatasets.length,measured_series_admitted:0};}
// Raw source files and CMHC-derived observations are deliberately excluded from the unrestricted package export.
export const publicValueExport=()=>({schema_version:'1.0',title:'From Possibility to Public Value',authored_date:publicValueDate,scope:'Editorial context; portfolio counts, evidence receipts, Phase 216 stewardship and launch authority are unchanged',counts:publicValueCounts(),editions:publicValueEditions,syntheses,visuals,reading_paths:publicValuePaths,data_features:publicValueDatasets.map(({id,title,status,method,limits,reuse_url,attribution,reuse_note})=>({id,title,status,method,limits,reuse_url,attribution,reuse_note,route:`${publicValueBase}data/${id}/`}))});
