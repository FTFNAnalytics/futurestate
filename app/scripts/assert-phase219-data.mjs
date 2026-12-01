import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {buildFeatures,parseTransport,mineralRows,waterRows} from './phase219-data.mjs';
import {operatingDatasets,baselineRows,seasonalRows,housingWindow,derivedCsv} from '../src/lib/phase219-data-view.mjs';
const root=fileURLToPath(new URL('../../',import.meta.url));
let checks=0;const good=(condition,message)=>{assert(condition,message);checks++;};
for(const [id,expected] of Object.entries(buildFeatures())){assert.deepEqual(operatingDatasets.find(d=>d.id===id),expected);checks++;}
const transport=operatingDatasets.find(d=>d.id==='transport');good(transport.rows.length===48);good(transport.rows.every(r=>r.days===28));
const csv=readFileSync(root+'docs/research/phase219-inputs/tfl-journeys-type.csv','utf8');
assert.throws(()=>parseTransport(csv.replace('02_26/27,2,28','02_26/27,2,27')));checks++;
assert.throws(()=>parseTransport(csv.replace('135.7,90.2',',90.2')));checks++;
assert.throws(()=>parseTransport(csv.replace('02_26/27','02_25/26')));checks++;
const minerals=operatingDatasets.find(d=>d.id==='minerals');good(minerals.rows.length===30);good(minerals.rows.filter(r=>r.value===null).length===5);good(minerals.rows.filter(r=>r.relation==='>').length===5);good(minerals.rows.find(r=>r.series==='copper-mine-production'&&r.period==='2021').value===1230000);good(minerals.rows.filter(r=>r.series==='nickel-net-import-reliance').every(r=>r.flag==='e'));
const snapshot=JSON.parse(readFileSync(root+'docs/research/phase219-inputs/usgs-selected-transcription.json','utf8'));snapshot.tables[2].values[0]=0;assert.throws(()=>mineralRows(snapshot));checks++;
const power=operatingDatasets.find(d=>d.id==='power'),levels=power.rows.filter(r=>!r.baseline_year);
const water=operatingDatasets.find(d=>d.id==='water');good(water.rows.length===18);good(water.rows.filter(r=>r.value===null).length===12);good(water.rows.filter(r=>r.flag==='e').length===4);good(water.rows.find(r=>r.period==='2019'&&r.series==='gross-abstraction-frw').value===29340.2);
const waterSnapshot=JSON.parse(readFileSync(root+'docs/research/phase219-inputs/eurostat-env-wat-abs-es-2019-2024.json','utf8'));
assert.throws(()=>waterRows({...waterSnapshot,id:[...waterSnapshot.id].reverse()}));checks++;
assert.throws(()=>waterRows({...waterSnapshot,value:{...waterSnapshot.value,0:-1}}));checks++;
assert.throws(()=>waterRows({...waterSnapshot,status:{...waterSnapshot.status,0:'unreviewed'}}));checks++;
for(const year of [2022,2023,2024,2025]){const indexed=baselineRows(levels,year);good(indexed.length===8);good(indexed.filter(r=>r.year===year).every(r=>r.value===100));for(const r of indexed){const original=levels.find(x=>`${x.series}-index`===r.series&&x.year===r.year),base=levels.find(x=>`${x.series}-index`===r.series&&x.year===year);good(Math.abs(r.value*base.value-original.value*100)<base.value*.000051);}}
assert.throws(()=>baselineRows(levels,2020));checks++;assert.throws(()=>baselineRows([...levels,levels[0]],2022));checks++;assert.throws(()=>baselineRows(levels.map(r=>r.year===2022?{...r,value:0}:r),2022));checks++;
const housing=operatingDatasets.find(d=>d.id==='housing-current');for(const r of housing.rows)good(housingWindow(r)===r.window);good(housing.rows.filter(r=>r.window==='annual-flow').length===18);good(housing.rows.filter(r=>r.window==='matched-flow').length===12);good(housing.rows.filter(r=>r.window==='december-stock').length===9);good(housing.rows.filter(r=>r.window==='october-stock').length===6);assert.throws(()=>housingWindow({kind:'flow',months:11}));checks++;
const weather=operatingDatasets.find(d=>d.id==='weather'),original=weather.rows.filter(r=>r.kind==='modeled'),seasonal=seasonalRows(original);good(seasonal.length===24);for(const r of seasonal)good(Math.abs(r.value*3-r.year_2023-r.year_2024-r.year_2025)<=.000151);assert.throws(()=>seasonalRows(original.slice(1)));checks++;
for(const d of operatingDatasets){const output=derivedCsv(d);good(output.includes(d.attribution)&&output.includes(d.reuse_url));good(output.split('\r\n').length===d.rows.length+3);}
console.log(`Phase 219 data: ${checks} reproduction, independent arithmetic, missingness, period, unit and negative checks passed. Acquisition and human review remain separately recorded.`);
