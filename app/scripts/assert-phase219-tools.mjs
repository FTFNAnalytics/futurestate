import assert from 'node:assert/strict';
import {serviceWindow,constructionStockFlow,costBoundary,serviceInterruption,operatingTools,toolCalculations,toolRows} from '../src/lib/phase219-tools.mjs';
let checks=0;const equal=(a,b)=>{assert.deepEqual(a,b);checks++;},bad=f=>{assert.throws(f);checks++;};
equal(serviceWindow({power:10,hours:4}).energy,40);equal(serviceWindow({power:0,hours:4}).energy,0);equal(serviceWindow({power:1e6,hours:8760}).energy,8760e6);
for(const value of ['',null,undefined,-1,Infinity,'bad',1000001])bad(()=>serviceWindow({power:value,hours:4}));
const stock={opening:100,starts:40,oldCompleted:30,newCompleted:5,oldCancelled:5,newCancelled:0};equal(constructionStockFlow(stock).closing,100);equal(constructionStockFlow({...stock,opening:0,starts:0,oldCompleted:0,newCompleted:0,oldCancelled:0}).closing,0);
bad(()=>constructionStockFlow({...stock,newCompleted:41}));bad(()=>constructionStockFlow({...stock,oldCancelled:71}));bad(()=>constructionStockFlow({...stock,starts:1.5}));bad(()=>constructionStockFlow({...stock,opening:''}));
const cost={capital:1000,annual:100,years:10,priceYear:2026,currency:'CAD'};equal(costBoundary(cost).total,2000);equal(costBoundary({...cost,years:0}).average,null);equal(costBoundary({...cost,capital:0,annual:0}).total,0);bad(()=>costBoundary({...cost,currency:'BTC'}));bad(()=>costBoundary({...cost,priceYear:''}));bad(()=>costBoundary({...cost,years:1.2}));
const downtime=serviceInterruption({hours:168,events:'60,120,30'});equal(downtime.minutes,210);equal(downtime.count,3);equal(downtime.meanRecovery,70);equal(serviceInterruption({hours:24,events:'0'}).meanRecovery,null);equal(serviceInterruption({hours:1,events:'60'}).availability,0);equal(serviceInterruption({hours:1,events:'0'}).availability,1);
for(const events of ['',null,'1,','-1','61','NaN',Array(21).fill('1').join(',')])bad(()=>serviceInterruption({hours:1,events}));
for(const t of operatingTools){const input=Object.fromEntries(t.fields.map(f=>[f.name,f.value]));const rows=toolRows(t.id,toolCalculations[t.id](input));assert(rows.length>=3&&rows.every(r=>r.length===3));checks++;}
console.log(`Phase 219 tools: ${checks} pure-calculation and boundary checks passed; browser interaction remains a separate check.`);
