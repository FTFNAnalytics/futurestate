import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');const mode=process.argv[2]??'public';assert(['snapshot','public','hydrated'].includes(mode));
const manifest=JSON.parse(await readFile(resolve(root,'deployment/phase219-public-source-manifest.json'),'utf8'));
const policy=JSON.parse(await readFile(resolve(root,'deployment/phase219-public-source-policy.json'),'utf8'));
const previous=JSON.parse(await readFile(resolve(root,policy.inherited_private_policy),'utf8'));
assert.deepEqual(manifest.private_inputs.map(x=>x.path).sort(),[...previous.private_paths,...policy.additional_private_paths].sort());
const git=args=>{const r=spawnSync('git',['-c','core.longpaths=true',...args],{cwd:root,encoding:'utf8',maxBuffer:100_000_000});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
const sha=b=>createHash('sha256').update(b).digest('hex');
for(const item of manifest.public_files){const bytes=await readFile(resolve(root,item.path));assert.equal(sha(bytes),item.sha256,item.path);assert.equal(bytes.length,item.bytes);}
const index=git(['ls-files','--stage','-z']).split('\0').filter(Boolean);
for(const item of manifest.private_inputs){assert(!index.some(line=>line.endsWith('\t'+item.path)),'Private path indexed: '+item.path);if(mode==='hydrated')assert.equal(sha(await readFile(resolve(root,item.path))),item.sha256);else await assert.rejects(access(resolve(root,item.path)),{code:'ENOENT'});}
assert.equal(git(['merge-base','HEAD',manifest.base_commit]),manifest.base_commit);
// Check the complete reachable history, not just the latest tree or delta.
const objects=git(['rev-list','--objects','HEAD']).split('\n');const ids=new Set(objects.map(line=>line.split(' ')[0]));
for(const item of manifest.private_inputs){assert(!ids.has(item.git_blob),'Private blob reachable: '+item.path);assert(!objects.some(line=>line.endsWith(' '+item.path)),'Private path in reachable history: '+item.path);}
for(const commit of manifest.private_history_commits)assert(!ids.has(commit),'Full private-source history became reachable');
if(mode==='public')for(const item of manifest.public_files)assert(index.some(line=>line.includes(' '+item.git_blob+' 0\t'+item.path)),'Exact public bytes not indexed: '+item.path);
if(mode==='hydrated'){
 const {computeV1refCandidateDigest,isValidV1refValidationReceipt}=await import('../../app/scripts/lib/v1ref-candidate-digest.mjs');
 const aggregate=JSON.parse(await readFile(resolve(root,'app/src/data/v1-public-reference-edition.json'),'utf8')),candidate=await computeV1refCandidateDigest({appRoot:resolve(root,'app'),aggregate});
 assert.equal(candidate.digest,manifest.candidate_digest);assert(isValidV1refValidationReceipt({receipt:aggregate.local_validation_receipt,aggregate,candidateDigest:candidate}));
}
console.log(JSON.stringify({status:'passed',mode,candidate:manifest.candidate_digest,public_files:manifest.public_files.length,private_files:manifest.private_inputs.length,complete_reachable_history_checked:true,standalone_build_claimed:false,publication:false}));
