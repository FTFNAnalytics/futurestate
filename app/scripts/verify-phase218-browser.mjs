// Isolated local production-output test. No existing user browser/profile is used.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile,mkdir,writeFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {publicValueArticles,publicValueEditions,publicValueDatasets,publicValueBase} from '../src/lib/phase218-public.mjs';
import {parseCsv} from './phase218-extract.mjs';
if(!process.env.FTFN_PLAYWRIGHT_MODULE||!process.env.FTFN_BROWSER_PATH)throw new Error('Provide the already installed Playwright module and browser executable paths; do not install dependencies.');
console.log('Phase 218 browser: loading the installed test runtime');
const {chromium}=await import(pathToFileURL(process.env.FTFN_PLAYWRIGHT_MODULE).href);
const app=fileURLToPath(new URL('../',import.meta.url)),root=path.join(app,'dist');
const output=path.join(app,'../outputs/validation',`phase218-browser-${new Date().toISOString().replaceAll(':','-')}`);await mkdir(output,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon'};
const server=http.createServer(async(req,res)=>{try{let relative=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/,''),file=path.resolve(root,relative);assert(file===root||file.startsWith(root+path.sep));if((await stat(file)).isDirectory())file=path.join(file,'index.html');const data=await readFile(file);res.writeHead(200,{'content-type':mime[path.extname(file)]??'application/octet-stream','cache-control':'no-store'});res.end(data);}catch{res.writeHead(404);res.end('Not found');}});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(4323,'127.0.0.1',resolve);});
console.log('Phase 218 browser: isolated local server ready');
let browser;const result={scope:'Isolated local Chromium technical and visual checks; not live hosting, independent human or assistive-technology acceptance',started_at:new Date().toISOString(),checks:[],blocked_external_requests:0};
try{
 browser=await chromium.launch({executablePath:process.env.FTFN_BROWSER_PATH,headless:true,chromiumSandbox:true,args:['--disable-gpu'],timeout:30000});
 console.log('Phase 218 browser: fresh headless browser ready');
 const context=await browser.newContext({acceptDownloads:true});
 context.setDefaultTimeout(20000);context.setDefaultNavigationTimeout(20000);
 await context.route('**/*',route=>{const url=route.request().url();if(url.startsWith('http://127.0.0.1:4323/'))return route.continue();result.blocked_external_requests++;return route.abort();});
 let pageTimer;const page=await Promise.race([context.newPage(),new Promise((_,reject)=>{pageTimer=setTimeout(()=>reject(new Error('Isolated browser page creation exceeded 30 seconds')),30000);})]).finally(()=>clearTimeout(pageTimer)),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const housing=publicValueArticles.find(a=>a.edition_slug==='housing'&&a.kind==='analysis');
 const routes=[publicValueBase,...publicValueEditions.map(e=>publicValueArticles.find(a=>a.edition_slug===e.slug&&a.kind==='analysis').route),...publicValueArticles.filter(a=>a.edition_slug==='housing'&&a.kind==='translation').map(a=>a.route),...publicValueDatasets.map(d=>`${publicValueBase}data/${d.id}/`),`${publicValueBase}paths/data/`];
 for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);
  for(const route of routes){console.log(`Phase 218 browser: checking ${viewport.width} ${route}`);const response=await page.goto(`http://127.0.0.1:4323${route}`,{waitUntil:'networkidle'});assert.equal(response.status(),200);assert.equal(await page.locator('h1').count(),1);const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth}));assert(dimensions.scroll<=dimensions.viewport+1,`Horizontal page overflow ${viewport.width} ${route}: ${JSON.stringify(dimensions)}`);result.checks.push({route,width:viewport.width,status:'pass'});}
  await page.goto(`http://127.0.0.1:4323${publicValueBase}`,{waitUntil:'networkidle'});await page.screenshot({path:path.join(output,`hub-${viewport.width}.png`),fullPage:true});
  await page.goto(`http://127.0.0.1:4323${housing.route}`,{waitUntil:'networkidle'});await page.locator('[data-public-value-visual]').screenshot({path:path.join(output,`housing-diagram-${viewport.width}.png`)});
  await page.goto(`http://127.0.0.1:4323${publicValueBase}data/housing-current/`,{waitUntil:'networkidle'});await page.screenshot({path:path.join(output,`housing-data-${viewport.width}.png`)});
 }
 await page.goto(`http://127.0.0.1:4323${housing.route}`,{waitUntil:'networkidle'});await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),'#main-content');await page.keyboard.press('Enter');
 await page.locator('a[hreflang="fr-CA"]').first().click();assert.equal(await page.locator('html').getAttribute('lang'),'fr-CA');await page.locator('a[hreflang="es-419"]').first().click();assert.equal(await page.locator('html').getAttribute('lang'),'es-419');
 for(const d of publicValueDatasets){await page.goto(`http://127.0.0.1:4323${publicValueBase}data/${d.id}/`,{waitUntil:'networkidle'});const button=page.locator('[data-download]');if(d.id==='housing-current'){assert(await button.isDisabled());await page.locator('[name="terms"]').check();assert(await button.isEnabled());await page.locator('[name="terms"]').uncheck();assert(await button.isDisabled());await page.locator('[name="terms"]').check();}const promise=page.waitForEvent('download');await button.click();const download=await promise,file=path.join(output,download.suggestedFilename());await download.saveAs(file);const csv=await readFile(file,'utf8');assert(csv.includes(d.attribution)&&csv.includes(d.reuse_url));const records=parseCsv(csv.replace(/^\uFEFF/,'').split(/\r?\n/).slice(2).join('\n'));assert.equal(records.length,d.rows.length);assert.deepEqual(records.map(r=>Number(r.value)),d.rows.map(r=>r.value));result.checks.push({download:d.id,rows:records.length,status:'pass'});}
 assert.deepEqual(errors,[],'Browser runtime errors');result.status='passed';result.runtime_errors=errors;result.keyboard_skip_and_language_switch='passed';result.housing_terms_toggle='passed';
}catch(error){result.status='failed';result.error=error.stack;process.exitCode=1;console.error(result.error);}finally{console.log('Phase 218 browser: closing isolated browser and local server');server.closeAllConnections();await browser?.close();await new Promise(resolve=>server.close(resolve));result.finished_at=new Date().toISOString();await writeFile(path.join(output,'results.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:result.status,checks:result.checks.length,output,error:result.error??null},null,2));}
