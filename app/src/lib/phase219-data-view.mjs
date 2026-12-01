import power from '../data/phase218/features/power.json' with {type:'json'};
import housing from '../data/phase218/features/housing-current.json' with {type:'json'};
import weather from '../data/phase218/features/weather.json' with {type:'json'};
import transport from '../data/phase219/features/transport.json' with {type:'json'};
import minerals from '../data/phase219/features/minerals.json' with {type:'json'};
import water from '../data/phase219/features/water.json' with {type:'json'};
export function baselineRows(rows,year){
 if(![2022,2023,2024,2025].includes(Number(year)))throw Error('Choose a baseline from 2022 to 2025.');
 return rows.map(r=>{const bases=rows.filter(b=>b.series===r.series&&b.geography===r.geography&&b.year===Number(year));if(bases.length!==1||!Number.isFinite(bases[0].value)||bases[0].value<=0||!Number.isFinite(r.value))throw Error('A unique, positive same-series baseline and observed value are required.');return {...r,source_value:r.value,source_unit:r.unit,value:Math.round(r.value/bases[0].value*1000000)/10000,unit:`index (${year} = 100 within this series)`,baseline_year:Number(year),baseline_value:bases[0].value,kind:'FTFN within-series index',series:`${r.series}-index`,series_label:`${r.series_label}: own-series index`};});
}
export function housingWindow(r){
 if(r.kind==='flow'&&r.months===12)return 'annual-flow';
 if(r.kind==='flow'&&r.months===10)return 'matched-flow';
 if(r.kind==='stock'&&r.months===12)return 'december-stock';
 if(r.kind==='stock'&&r.months===10)return 'october-stock';
 throw Error('Unknown housing period or stock/flow classification.');
}
export function seasonalRows(rows){
 const results=[];
 for(const series of ['T2M','ALLSKY_SFC_SW_DWN'])for(let month=1;month<=12;month++){
  const cells=rows.filter(r=>r.series===series&&r.month===month).sort((a,b)=>a.year-b.year);
  if(cells.length!==3||cells.map(r=>r.year).join(',')!=='2023,2024,2025'||cells.some(r=>!Number.isFinite(r.value))||new Set(cells.map(r=>r.unit)).size!==1)throw Error('Three exact, same-unit monthly model values are required.');
  results.push({...cells[0],period:`Month ${String(month).padStart(2,'0')} (2023–2025)`,year:null,series:`${series}-seasonal`,series_label:`${cells[0].series_label}: three-year seasonal context`,value:Number((cells.reduce((n,r)=>n+r.value,0)/3).toFixed(4)),kind:'FTFN arithmetic mean of three modeled values; not a climate normal',source_locator:cells.map(r=>r.source_locator).join(' | '),year_2023:cells[0].value,year_2024:cells[1].value,year_2025:cells[2].value,minimum:Math.min(...cells.map(r=>r.value)),maximum:Math.max(...cells.map(r=>r.value)),flag:'3 years only'});
 }return results;
}
/** @type {Record<string,string>} */
export const windowNames={'annual-flow':'Complete-year flows','matched-flow':'Matched January–October flows','december-stock':'December period-end stocks','october-stock':'October period-end stocks'};
export const operatingDatasets=[transport,minerals,water,
 {...power,upgrade:'power-baseline',title:'Electricity totals with separate baselines',rows:[...power.rows,...baselineRows(power.rows,2022)],upgrade_note:'Choose the baseline separately from the source-level panels. Each series is indexed to its own selected year; the generation and sales scopes remain different. No difference between the two is interpreted as losses, surplus or reliability.'},
 {...housing,upgrade:'housing-windows',title:'Housing flows and stocks in matching windows',rows:housing.rows.map(r=>({...r,window:housingWindow(r)})),upgrade_note:'Complete-year flows, matched January–October flows, December stocks and October stocks have separate panels. A stock is not a sum. Aggregate starts and completions do not identify cohorts or establish affordability.'},
 {...weather,upgrade:'weather-seasonal',title:'Seasonal context from three years of model values',rows:[...weather.rows,...seasonalRows(weather.rows)],upgrade_note:'The added panels group the same calendar month across 2023, 2024 and 2025 and show their arithmetic mean. The exact three inputs remain in the table and CSV. Three years are not a climate normal or evidence of a climate trend; solar radiation is not photovoltaic output.'}
];
export const dataDisplay=r=>r.value===null?r.flag?.includes('W')?'W (withheld)':'Not available':`${r.relation==='>'?'>':''}${r.value}${r.flag?` [${r.flag}]`:''}`;
export const dataGroupKey=r=>[r.geography,r.series,r.window??'',r.baseline_year??'',r.year&&r.kind==='modeled'?r.year:''].join('|');
export const dataDownloadColumns=['period','geography','commodity','series','value','relation','flag','unit','kind','source_value','source_unit','days','period_beginning','period_ending','window','baseline_year','baseline_value','year_2023','year_2024','year_2025','minimum','maximum','source_locator','note'];
export function dataViewRows(data){const levels=data.rows.filter(r=>!('baseline_year'in r));return data.id==='power'?[...levels,...[2022,2023,2024,2025].flatMap(year=>baselineRows(levels,year))]:data.rows;}
export function derivedCsv(data){
 const quote=v=>`"${String(v??'').replaceAll('"','""')}"`;
 return '\uFEFF'+[['Attribution',data.attribution],['Reuse terms',data.reuse_url],dataDownloadColumns,...data.rows.map(r=>dataDownloadColumns.map(k=>r[k]??''))].map(row=>row.map(quote).join(',')).join('\r\n');
}
