import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {operatingRoutes,operatingDatasets,operatingCounts} from '../../app/src/lib/phase219.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..'),origin=new URL(process.argv[2]??'http://127.0.0.1:4322');
assert((origin.hostname==='127.0.0.1'&&origin.protocol==='http:')||(origin.hostname==='ftfn.io'&&origin.protocol==='https:'),'Use the local candidate or the exact approved FTFN HTTPS origin.');
assert(origin.pathname==='/'&&!origin.username&&!origin.password&&!origin.search&&!origin.hash);
const dist=join(root,'app/dist'),output=join(root,'outputs/phase219-http-checks',new Date().toISOString().replaceAll(':','-'));await mkdir(output,{recursive:true});
const sha=b=>createHash('sha256').update(b).digest('hex');const checks=[],assets=new Set();
async function compare(route,file,kind){
 const response=await fetch(new URL(route,origin),{redirect:'error',signal:AbortSignal.timeout(30000)});assert.equal(response.status,200,route);
 const actual=Buffer.from(await response.arrayBuffer()),expected=await readFile(join(dist,file));assert.equal(sha(actual),sha(expected),`HTTP bytes differ: ${route}`);
 checks.push({route,kind,status:response.status,bytes:actual.length,sha256:sha(actual),content_type:response.headers.get('content-type')});return actual;
}
for(let i=0;i<operatingRoutes.length;i+=6)await Promise.all(operatingRoutes.slice(i,i+6).map(async route=>{
 const bytes=await compare(route,route+'index.html','html');const html=bytes.toString('utf8');
 for(const match of html.matchAll(/(?:src|href)="(\/_astro\/[^"?#]+)"/g))assets.add(match[1]);
}));
for(const asset of assets)await compare(asset,asset,'asset');
await compare('/data/operating-outcomes.json','data/operating-outcomes.json','editorial_export');
for(const d of operatingDatasets.filter(d=>d.id!=='housing-current')){
 const route=`/downloads/operating-outcomes/${d.id}.csv`;const bytes=await compare(route,route,'actual_csv_download');
 await writeFile(join(output,`${d.id}.csv`),bytes);
}
const restricted=await fetch(new URL('/downloads/operating-outcomes/housing-current.csv',origin),{redirect:'error',signal:AbortSignal.timeout(30000)});assert.equal(restricted.status,404,'No unrestricted housing CSV endpoint');
const report={checked_at:new Date().toISOString(),origin:origin.origin,scope:'Actual HTTP response bytes and five unrestricted CSV payloads downloaded and compared to the production files. Not a browser interaction or human accessibility review.',counts:operatingCounts(),checks,restricted_housing_endpoint:restricted.status,browser_blob_capture:false,publication_performed:false};
await writeFile(join(output,'results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:'passed',origin:origin.origin,html_routes:operatingRoutes.length,assets:assets.size,csv_downloads:5,output}));
