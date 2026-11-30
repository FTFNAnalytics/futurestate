import compute from '../data/phase217/compute.json' with {type:'json'};
import places from '../data/phase217/places.json' with {type:'json'};
import automation from '../data/phase217/automation.json' with {type:'json'};
import materials from '../data/phase217/materials.json' with {type:'json'};
import water from '../data/phase217/water-food.json' with {type:'json'};
import science from '../data/phase217/science.json' with {type:'json'};
import synthesis from '../data/phase217/synthesis.json' with {type:'json'};
import assessmentData from '../data/phase217/measurement-assessments.json' with {type:'json'};
import {practiceBase,practiceDate,validatePractice,wordCount} from './phase217-contract.mjs';
export {practiceDate,practiceBase,wordCount};
export const practiceEditions = [compute,places,automation,materials,water,science];
export const practiceAssessments = Array.isArray(assessmentData) ? assessmentData : assessmentData.assessments;
export const practiceCounts = () => validatePractice(practiceEditions,synthesis,practiceAssessments);
export const practiceSources = new Map(practiceEditions.flatMap(e=>e.sources.map(s=>[s.id,s])));
export const editionRoute = edition => `${practiceBase}${edition.slug}/`;
export const practiceArticles = [
  ...practiceEditions.flatMap(e=>[...e.articles,...e.translations].map(a=>({...a,edition_slug:e.slug,edition_title:e.title,language:a.language??'en',translation_of:a.translation_of??null,canonical_route:a.canonical_route??null,route:`${practiceBase}${e.slug}/${a.slug}/`,word_count:wordCount(a)}))),
  {...synthesis,edition_slug:null,edition_title:'Cross-system synthesis',language:'en',translation_of:null,canonical_route:null,route:`${practiceBase}${synthesis.slug}/`,word_count:wordCount(synthesis)},
];
export const practiceRoutes = [practiceBase,...practiceEditions.map(editionRoute),...practiceArticles.map(a=>a.route)];
const kindNames = {analysis:'Analysis',case:'Case study',comparison:'Comparison',answer:'Question',translation:'Translation',synthesis:'Synthesis'};
export const practiceCatalog = practiceArticles.map(a=>({id:a.id,title:a.title,summary:a.summary,kind:kindNames[a.kind],route:a.route,date:practiceDate,status:'Source-linked AI-authored analysis; bounded evidence, not a new operating admission',language:a.language,identity_names:[a.edition_title,...('country' in a?[a.country]:[])],language_names:a.language==='fr-CA'?['Français canadien','Canadian French']:a.language==='es-419'?['Español latinoamericano','Español de América Latina','Latin American Spanish']:['English']}));
export function practiceLinksFor(route) { return practiceArticles.filter(a=>a.kind==='case' && a.canonical_route===route); }
export function practiceArticleBySlug(slug) { return practiceArticles.find(a=>a.slug===slug); }
export const practiceExport = () => ({schema_version:'1.0',title:'Frontier Systems in Practice',authored_date:practiceDate,scope:'Editorial expansion; no change to historical evidence decisions, portfolio counts, Phase 216 completion or series admissions',counts:practiceCounts(),editions:practiceEditions,synthesis,measurement_assessments:practiceAssessments});
