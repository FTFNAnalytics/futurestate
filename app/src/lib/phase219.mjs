import energy from '../data/phase219/editions/dependable-energy.json' with {type:'json'};
import compute from '../data/phase219/editions/computing-access.json' with {type:'json'};
import homes from '../data/phase219/editions/homes-and-journeys.json' with {type:'json'};
import materials from '../data/phase219/editions/materials-water-and-place.json' with {type:'json'};
import automation from '../data/phase219/editions/automation-and-work.json' with {type:'json'};
import advanced from '../data/phase219/editions/advanced-capability.json' with {type:'json'};
import {wordCount} from './phase217-contract.mjs';
import {operatingTools} from './phase219-tools.mjs';
import {operatingDatasets} from './phase219-data-view.mjs';
export {wordCount,operatingTools,operatingDatasets};
export const operatingBase='/reference/operating-outcomes/';
export const operatingDate='2026-11-30';
export const operatingEditions=[energy,compute,homes,materials,automation,advanced];
export const operatingSources=new Map(operatingEditions.flatMap(e=>e.sources.map(s=>[s.id,s])));
export const operatingArticles=operatingEditions.flatMap(e=>[...e.articles,...e.translations].map(a=>({...a,language:a.language??'en',translation_of:a.translation_of??null,revision_of:a.revision_of??null,canonical_route:a.canonical_route??null,what_changed:a.what_changed??null,comparison_boundary:a.comparison_boundary??null,edition_slug:e.slug,edition_title:e.title,route:`${operatingBase}${e.slug}/${a.slug}/`,word_count:wordCount(a)})));
export const operatingRevisionFor=id=>operatingArticles.find(a=>a.revision_of===id);
export const operatingArticleBySlug=slug=>operatingArticles.find(a=>a.slug===slug);
/** @type {Record<string,string>} */
export const operatingLabels={guide:'Field guide',comparison:'Comparison',answer:'Question',investigation:'Investigation',revision:'Case revision',translation:'Translation'};
export const operatingCatalog=operatingArticles.map(a=>({id:a.id,title:a.title,summary:a.summary,kind:operatingLabels[a.kind],route:a.route,date:operatingDate,status:'AI-authored and AI-reviewed editorial account; revisions retain existing case identities; no project or measured-series admission',language:a.language,identity_names:[a.edition_title,...(a.country?[a.country]:[])],language_names:a.language==='fr-CA'?['Français canadien','Canadian French']:a.language==='es-419'?['Español latinoamericano','Español de América Latina','Latin American Spanish']:['English']}));
export const operatingRoutes=[operatingBase,...operatingEditions.map(e=>`${operatingBase}${e.slug}/`),...operatingArticles.map(a=>a.route),...operatingTools.map(t=>`${operatingBase}tools/${t.id}/`),...operatingDatasets.map(d=>`${operatingBase}data/${d.id}/`)];
export function operatingCounts(){return {programs:operatingEditions.length,new_english_readings:operatingArticles.filter(a=>a.language==='en'&&a.kind!=='revision').length,existing_case_revisions:operatingArticles.filter(a=>a.kind==='revision').length,translations:operatingArticles.filter(a=>a.kind==='translation').length,editorial_deliverables:operatingArticles.length,english_words:operatingArticles.filter(a=>a.language==='en').reduce((n,a)=>n+a.word_count,0),sources:operatingSources.size,carryover_data_features:operatingDatasets.filter(d=>!d.upgrade).length,existing_data_upgrades:operatingDatasets.filter(d=>d.upgrade).length,interactive_explainers:operatingTools.length,portfolio_identities_added:0,measured_series_admitted:0};}
// Do not place licensed housing observations in the unrestricted JSON export.
export function operatingExport(){return {schema_version:'1.0',title:'Operating outcomes, costs and trade-offs',date:operatingDate,scope:'Editorial expansion. Historical evidence decisions, portfolio admissions, human reviews and Phase 216 stewardship remain separate.',counts:operatingCounts(),editions:operatingEditions,tools:operatingTools,data_features:operatingDatasets.map(d=>({id:d.id,title:d.title,period:d.period,method:d.method,limits:d.limits,attribution:d.attribution,reuse_url:d.reuse_url,route:`${operatingBase}data/${d.id}/`}))};}
