import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {createWriteStream} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../../',import.meta.url));
const app=path.join(root,'app');
const started=new Date().toISOString();
const folder=path.join(root,'outputs','validation',`phase218-${started.replaceAll(':','-')}`);
await mkdir(folder,{recursive:true});
const results=[];
const commands=[['phase218-prototypes',process.execPath,['scripts/assert-phase218-prototypes.mjs']],['phase217-regression',process.execPath,['scripts/assert-phase217.mjs']],['astro-check',process.execPath,['scripts/run-astro.mjs','check']],...(process.argv.includes('--preview')?[['preview-rendering',process.execPath,['scripts/verify-phase218-preview.mjs']]]:[]),['git-diff-check','git',['diff','--check']]];
for(const [name,command,args] of commands){
  console.log(`Starting ${name}`);
  const log=createWriteStream(path.join(folder,`${name}.log`));
  const commandStart=new Date().toISOString();
  const code=await new Promise(resolve=>{
    const child=spawn(command,args,{cwd:app,shell:false,env:process.env});
    child.stdout.on('data',data=>log.write(data));child.stderr.on('data',data=>log.write(data));
    child.on('error',error=>{log.write(String(error));resolve(-1);});
    child.on('close',code=>resolve(code??-1));
  });
  await new Promise(resolve=>log.end(resolve));
  results.push({name,started_at:commandStart,finished_at:new Date().toISOString(),exit_code:code});
  await writeFile(path.join(folder,'results.json'),JSON.stringify({scope:'targeted local prototypes, not full production or release verification',started_at:started,finished_at:new Date().toISOString(),results},null,2)+'\n');
  console.log(`${name}: exit ${code}`);
  if(code!==0){process.exitCode=1;break;}
}
console.log(`Results: ${folder}`);
