import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,copyFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const source=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const target=resolve(process.argv[2]??'');
assert(process.argv[2]&&target.startsWith(resolve(source,'outputs')+sep),'Use an isolated worktree under outputs');
const policy=JSON.parse(await readFile(resolve(source,'deployment/phase218-public-source-policy.json'),'utf8'));
const git=(root,args)=>{const r=spawnSync('git',['-c','core.longpaths=true',...args],{cwd:root,encoding:'utf8',maxBuffer:20_000_000});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
assert.equal(git(target,['rev-parse','HEAD']),policy.base_commit,'Start from the recorded public main commit');
const existingStatus=git(target,['status','--porcelain']);
assert(!existingStatus||process.argv[3]==='--resume','Do not overwrite an existing edited worktree without explicit resume');
const extras=[
  'deployment/phase218-public-source-policy.json',
  'deployment/scripts/prepare-phase218-public-source.mjs',
  'deployment/scripts/check-phase218-public-source.mjs',
  'deployment/scripts/check-phase219-plan.mjs',
  'docs/phase-218-public-source-2026-11-30.md',
  'docs/work-packages/phase-219-operating-outcomes-costs-and-tradeoffs.md',
  'docs/phase-219-commissioning-manifest.json'
];
const changed=git(source,['diff','--name-only',policy.base_commit]).split('\n').filter(Boolean);
const files=[...new Set([...changed,...extras])].filter(p=>!policy.private_paths.includes(p)).sort();
assert(files.every(p=>/^(app\/|docs\/|deployment\/|README\.md$|\.gitattributes$|\.gitignore$)/.test(p)),'Unexpected public source path');
const sha=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
if(existingStatus){
  const changedHere=[...new Set([...git(target,['diff','--name-only']).split('\n'),...git(target,['ls-files','--others','--exclude-standard']).split('\n')].filter(Boolean))];
  for(const path of changedHere){
    assert(files.includes(path),'Unexpected edited target '+path);
    assert.equal(sha(await readFile(resolve(target,path))),sha(await readFile(resolve(source,path))),'Preserve differing target edits '+path);
  }
}
const rows=[];
for(const path of files){
  assert(!path.split('/').includes('..')&&!path.startsWith('/'));
  const bytes=await readFile(resolve(source,path));
  if(bytes.length<2_000_000&&/\.(json|md|mjs|js|ts|astro|txt|ya?ml)$/.test(path)){
    assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:ghp_|github_pat_|sk-proj-|sk_live_)[A-Za-z0-9_-]{20,}/.test(bytes.toString()),'Potential credential literal '+path);
  }
  await mkdir(dirname(resolve(target,path)),{recursive:true});
  await copyFile(resolve(source,path),resolve(target,path));
  rows.push({path,bytes:bytes.length,sha256:sha(bytes),git_blob:blob(bytes)});
}
const privateInputs=[];
for(const path of policy.private_paths){
  const bytes=await readFile(resolve(source,path));
  privateInputs.push({path,bytes:bytes.length,sha256:sha(bytes),git_blob:blob(bytes)});
  await assert.rejects(access(resolve(target,path)),{code:'ENOENT'},'Private data must be absent from public snapshot');
}
const manifest={schema_version:'1.0',created_at:new Date().toISOString(),base_commit:policy.base_commit,private_source_commit:git(source,['rev-parse','HEAD']),candidate_digest:policy.live_candidate_digest,validation_receipt:policy.live_validation_receipt,scope:'Exact retained public-source bytes plus hash-only private-input inventory. Not a standalone fully buildable clone; private inputs are required.',public_files:rows,private_inputs:privateInputs,public_push_performed:false};
await writeFile(resolve(target,'deployment/phase218-public-source-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({target,public_files:rows.length,private_files_excluded:privateInputs.length,candidate:manifest.candidate_digest}));
