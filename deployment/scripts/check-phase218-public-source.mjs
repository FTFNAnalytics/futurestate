import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const mode=process.argv[2]??'public';
assert(['public','inputs','hydrated'].includes(mode),'Modes: public, inputs, hydrated');
const manifest=JSON.parse(await readFile(resolve(root,'deployment/phase218-public-source-manifest.json'),'utf8'));
const policy=JSON.parse(await readFile(resolve(root,'deployment/phase218-public-source-policy.json'),'utf8'));
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=args=>{const r=spawnSync('git',['-c','core.longpaths=true',...args],{cwd:root,encoding:'utf8',maxBuffer:30_000_000});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
const failures=[];
const trackedPaths=git(['ls-files','-z']).split('\0').filter(Boolean);
for(const item of manifest.private_inputs)assert(!trackedPaths.includes(item.path),'Private path in Git index: '+item.path);
for(const item of manifest.public_files){
  const bytes=await readFile(resolve(root,item.path));
  assert.equal(bytes.length,item.bytes,item.path);assert.equal(sha(bytes),item.sha256,item.path);
}
for(const item of manifest.private_inputs){
  if(mode==='public'){
    await assert.rejects(access(resolve(root,item.path)),{code:'ENOENT'},'Private input unexpectedly present: '+item.path);
  }else{
    try{const bytes=await readFile(resolve(root,item.path));assert.equal(bytes.length,item.bytes);assert.equal(sha(bytes),item.sha256);}
    catch(e){failures.push({path:item.path,reason:e.code==='ENOENT'?'missing':'fingerprint mismatch'});}
  }
}
assert.deepEqual(manifest.private_inputs.map(x=>x.path).sort(),[...policy.private_paths].sort());
if(failures.length){console.error(JSON.stringify({status:'private_inputs_required',failures,instructions:'See docs/phase-218-public-source-2026-11-30.md. Do not replace missing observations with zeros or silently regenerate a different vintage.'},null,2));process.exitCode=2;}
else{
  if(mode==='public'){
    assert.equal(git(['merge-base','HEAD',manifest.base_commit]),manifest.base_commit,'Public base must remain an ancestor');
    const objects=git(['rev-list','--objects','HEAD','^'+manifest.base_commit]).split('\n').filter(Boolean);
    const ids=new Set(objects.map(row=>row.split(' ')[0]));
    for(const item of manifest.private_inputs)assert(!ids.has(item.git_blob),'Private blob reachable from public branch: '+item.path);
    assert(!ids.has(manifest.private_source_commit),'Private source history is reachable');
    const indexed=git(['ls-files','--stage','-z']).split('\0').filter(Boolean);
    for(const item of manifest.public_files)assert(indexed.some(row=>row.includes(' '+item.git_blob+' 0\t'+item.path)),'Public bytes not staged exactly: '+item.path);
  }
  if(mode==='hydrated'){
    const {computeV1refCandidateDigest,isValidV1refValidationReceipt}=await import('../../app/scripts/lib/v1ref-candidate-digest.mjs');
    const aggregate=JSON.parse(await readFile(resolve(root,'app/src/data/v1-public-reference-edition.json'),'utf8'));
    const candidate=await computeV1refCandidateDigest({appRoot:resolve(root,'app'),aggregate});
    assert.equal(candidate.digest,manifest.candidate_digest);
    assert(isValidV1refValidationReceipt({receipt:aggregate.local_validation_receipt,aggregate,candidateDigest:candidate}));
  }
  console.log(JSON.stringify({status:'passed',mode,public_files:manifest.public_files.length,private_inputs:manifest.private_inputs.length,candidate:manifest.candidate_digest,private_inputs_in_public_git:false,standalone_clone_build_claimed:false,website_deployment_performed:false}));
}
