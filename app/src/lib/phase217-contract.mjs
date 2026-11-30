// Content invariants are separate from presentation and from historical evidence contracts.
export const practiceDate = '2026-11-29';
export const practiceBase = '/reference/in-practice/';
export const wordCount = article => [article.summary, ...article.sections.flatMap(s => s.paragraphs), ...article.takeaways, article.limits, article.next_evidence].join(' ').trim().split(/\s+/u).length;
const requireValue = (condition, message) => { if (!condition) throw new Error(`Phase 217: ${message}`); };
const plain = value => typeof value === 'string' && value.trim().length > 0 && !/<\/?[a-z][^>]*>/i.test(value);
const date = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(value).toISOString().slice(0,10) === value;
export function validatePractice(editions, synthesis, assessments) {
  requireValue(editions.length === 6, 'six editions required');
  const sources = new Map(), ids = new Set(), slugs = new Set(), articles = [];
  for (const edition of editions) {
    requireValue(plain(edition.title) && plain(edition.question) && plain(edition.summary), 'edition introduction');
    requireValue(date(edition.source_cutoff) && edition.source_cutoff <= practiceDate, 'source cutoff');
    requireValue(edition.topics.length > 0 && edition.sources.length >= 4, `${edition.slug}: topic/source coverage`);
    requireValue(!slugs.has(edition.slug), `duplicate edition ${edition.slug}`); slugs.add(edition.slug);
    for (const source of edition.sources) {
      requireValue(!sources.has(source.id), `duplicate source ${source.id}`);
      requireValue(new URL(source.url).protocol === 'https:', `source protocol ${source.id}`);
      requireValue([source.title, source.publisher, source.scope, source.limitations].every(plain), `source description ${source.id}`);
      requireValue(date(source.inspected_date) && source.inspected_date <= practiceDate, `inspection date ${source.id}`);
      requireValue(source.published_date === null || (typeof source.published_date === 'string' && source.published_date.length > 0), `publication date ${source.id}`);
      sources.set(source.id, source);
    }
    for (const [kind, count] of Object.entries({analysis:1,case:4,comparison:2,answer:6}))
      requireValue(edition.articles.filter(a => a.kind === kind).length === count, `${edition.slug}: ${kind} count`);
    requireValue(edition.articles.length === 13, `${edition.slug}: English count`);
    articles.push(...edition.articles, ...edition.translations);
    const localIds = new Set(edition.sources.map(s => s.id));
    for (const article of [...edition.articles, ...edition.translations]) {
      requireValue(article.sections.every(s => s.source_ids.every(id => localIds.has(id))), `${article.id}: source outside edition`);
    }
  }
  articles.push(synthesis);
  for (const article of articles) {
    requireValue(!ids.has(article.id) && !slugs.has(article.slug), `duplicate article ${article.id}`);
    ids.add(article.id); slugs.add(article.slug);
    requireValue(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug), `unsafe slug ${article.id}`);
    requireValue([article.title,article.summary,article.limits,article.next_evidence].every(plain), `missing prose ${article.id}`);
    requireValue(Array.isArray(article.takeaways) && article.takeaways.length > 0 && article.takeaways.every(plain), `takeaways ${article.id}`);
    requireValue(article.sections.length >= (article.kind === 'answer' ? 1 : 3), `sections ${article.id}`);
    for (const section of article.sections) {
      requireValue(plain(section.heading) && section.paragraphs.length > 0 && section.paragraphs.every(plain), `section prose ${article.id}`);
      requireValue(section.source_ids.length > 0 && section.source_ids.every(id => sources.has(id)), `section citation ${article.id}`);
    }
    const floor = {analysis:850,case:300,comparison:350,answer:90,translation:650,synthesis:1600}[article.kind];
    requireValue(floor && wordCount(article) >= floor, `depth ${article.id}: ${wordCount(article)} < ${floor}`);
    if (article.kind === 'case') {
      requireValue(plain(article.country) && plain(article.region), `geography ${article.id}`);
      requireValue(article.canonical_route === null || /^\/(?:atlas|reference)\/[a-z0-9/-]+\/$/.test(article.canonical_route), `canonical route ${article.id}`);
    }
  }
  for (const article of articles) {
    requireValue(Array.isArray(article.related_slugs) && article.related_slugs.every(slug => slugs.has(slug)), `related reading ${article.id}`);
    if (article.kind === 'translation') {
      const original = articles.find(a => a.id === article.translation_of);
      requireValue(original?.kind === 'analysis', `translation original ${article.id}`);
      requireValue(['fr-CA','es-419'].includes(article.language), `translation locale ${article.id}`);
      requireValue(article.sections.length === original.sections.length, `translation sections ${article.id}`);
      requireValue(article.takeaways.length === original.takeaways.length, `translation takeaways ${article.id}`);
      article.sections.forEach((s,i) => {
        requireValue(s.paragraphs.length === original.sections[i].paragraphs.length, `translation paragraphs ${article.id}`);
        requireValue(JSON.stringify([...s.source_ids].sort()) === JSON.stringify([...original.sections[i].source_ids].sort()), `translation citations ${article.id}`);
      });
    }
  }
  const translations = articles.filter(a => a.kind === 'translation');
  requireValue(translations.length === 8 && new Set(translations.map(a => a.translation_of)).size === 4, 'eight translations of four originals');
  for (const id of new Set(translations.map(a => a.translation_of)))
    requireValue(new Set(translations.filter(a => a.translation_of === id).map(a => a.language)).size === 2, 'paired locales');
  const cases = articles.filter(a => a.kind === 'case');
  requireValue(cases.filter(a => !['US','USA','United States','United States of America'].includes(a.country)).length >= 12, 'international coverage');
  requireValue(new Set(cases.map(a => a.region)).size >= 4, 'four world regions');
  requireValue(assessments.length === 3, 'three measurement assessments');
  for (const assessment of assessments) {
    requireValue(assessment.status === 'not_admitted', 'no series admission through editorial expansion');
    requireValue(date(assessment.inspected_date), 'assessment inspection date');
    for (const key of ['id','title','url','identity','measure','periods','unit','denominator','method','revision_lineage','finding','next_action'])
      requireValue(typeof assessment[key] === 'string' && assessment[key].length > 0, `assessment ${key}`);
  }
  return {editions:editions.length, analyses:6, cases:cases.length, comparisons:12, answers:36, translations:translations.length, synthesis:1, readings:articles.length, sources:sources.size, words:articles.reduce((n,a)=>n+wordCount(a),0), admitted_series:0};
}
