import power from '../data/phase218/power-data.json' with {type:'json'};
import housing from '../data/phase218/housing-data.json' with {type:'json'};
import articles from '../data/phase218/articles.json' with {type:'json'};
import rollout from '../data/phase218/rollout.json' with {type:'json'};
export {articles,rollout};
export const datasets=[housing,power];
export const prototypeBase='/labs/public-value/';
// Draft routes are available only through a local development server.
// Removing this boundary is an explicit integration/release change, not an env switch.
export const prototypePaths = development => development ? [{params:{path:undefined},props:{article:null}},...articles.map(article=>({params:{path:article.slug},props:{article}}))] : [];
export function chartGroups(dataset) {
  const maximum=Math.max(...dataset.rows.map(row=>row.value/dataset.display_divisor));
  const scale=Math.ceil(maximum/(dataset.id==='power'?1000:10000))*(dataset.id==='power'?1000:10000);
  return [...new Set(dataset.rows.map(row=>row.geography))].map(geography=>({geography,scale,rows:dataset.rows.filter(row=>row.geography===geography).sort((a,b)=>a.year-b.year||a.series.localeCompare(b.series)).map(row=>({...row,display_value:row.value/dataset.display_divisor,bar_percent:row.value/dataset.display_divisor/scale*100}))}));
}
export function withinSeriesChange(rows,series,firstYear,lastYear) {
  const find=year=>rows.filter(row=>row.series===series&&row.year===year);
  const first=find(firstYear),last=find(lastYear);
  if(first.length!==1||last.length!==1||first[0].geography!==last[0].geography||first[0].unit!==last[0].unit||first[0].value<=0) throw new Error('Comparable, unique values and a positive baseline are required');
  return {absolute:last[0].value-first[0].value,percent:(last[0].value/first[0].value-1)*100};
}
export const prototypeWords = article => [article.summary,...article.sections.flatMap(s=>s.paragraphs)].join(' ').split(/\s+/).length;
