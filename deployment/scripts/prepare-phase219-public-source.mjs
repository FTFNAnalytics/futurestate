import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,copyFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {computeV1refCandidateDigest,isValidV1refValidationReceipt} from '../../app/scripts/lib/v1ref-candidate-digest.mjs';
const source=resolve(dirname(fileURLToPath(import.meta.url)),'../..'),target=resolve(process.argv[2]??'');
assert(process.argv[2]&&target.startsWith(resolve(source,'outputs')+sep),'Use a dedicated worktree under outputs.');
const readJson=async p=>JSON.parse(await readFile(resolve(source,p),'utf8'));
const policy=await readJson('deployment/phase219-public-source-policy.json'),previous=await readJson(policy.inherited_private_policy);
const privatePaths=[...previous.private_paths,...policy.additional_private_paths];
const git=(cwd,args)=>{const r=spawnSync('git',['-c','core.longpaths=true',...args],{cwd,encoding:'utf8',maxBuffer:50_000_000});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
assert.equal(git(target,['rev-parse','HEAD']),policy.base_commit,'Start from the clean public Phase218 lineage, never the full-evidence branch.');
assert.equal(git(target,['status','--porcelain']),'','Do not overwrite another worktree edit.');
const aggregate=await readJson('app/src/data/v1-public-reference-edition.json');const candidate=await computeV1refCandidateDigest({appRoot:resolve(source,'app'),aggregate});
assert(isValidV1refValidationReceipt({receipt:aggregate.local_validation_receipt,aggregate,candidateDigest:candidate}),'Require the exact full local validation receipt.');
const changed=git(source,['diff','--name-only',policy.base_commit]).split('\n').filter(Boolean);
const untracked=git(source,['ls-files','--others','--exclude-standard','--','app/scripts/*phase219*','app/src/data/phase219','app/src/lib/phase219*','app/src/pages/reference/operating-outcomes','app/src/pages/data/operating-outcomes.json.ts','app/src/pages/downloads/operating-outcomes','app/src/content/updates/2026-11-30-operating-outcomes-collection.json','docs/research/phase219*','docs/social/phase219*','docs/phase-219*','deployment/*phase219*','deployment/scripts/*phase219*','deployment/scripts/serve-local-candidate.mjs']).split('\n').filter(Boolean);
const receipts=git(source,['ls-files','--others','--exclude-standard','--','app/src/data/phase-204-receipts']).split('\n').filter(p=>p.endsWith(`${aggregate.local_validation_receipt.receipt_id}.json`));
const files=[...new Set([...changed,...untracked,...receipts])].filter(p=>!privatePaths.includes(p)&&!policy.retained_public_only_paths.includes(p)).sort();
const sha=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const publicFiles=[];
for(const path of files){
 assert(/^(app\/|docs\/|deployment\/|\.gitignore$)/.test(path)&&!path.split('/').includes('..'));
 assert(!/\.(?:zip|pdf|xlsx)$/.test(path),'Binary source requires explicit public distribution review: '+path);
 const bytes=await readFile(resolve(source,path));
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:ghp_|github_pat_|sk-proj-|sk_live_)[A-Za-z0-9_-]{20,}/.test(bytes.toString()),'Potential credential literal '+path);
 await mkdir(dirname(resolve(target,path)),{recursive:true});await copyFile(resolve(source,path),resolve(target,path));
 publicFiles.push({path,bytes:bytes.length,sha256:sha(bytes),git_blob:blob(bytes)});
}
const privateInputs=[];for(const path of privatePaths){const bytes=await readFile(resolve(source,path));privateInputs.push({path,bytes:bytes.length,sha256:sha(bytes),git_blob:blob(bytes)});await assert.rejects(access(resolve(target,path)),{code:'ENOENT'});}
const privateHistory=policy.private_history_commits.map(c=>git(source,['rev-parse',c]));
const manifest={schema_version:'1.0',created_at:new Date().toISOString(),base_commit:policy.base_commit,public_root_commit:policy.public_root_commit,private_history_commits:privateHistory,candidate_digest:candidate.digest,validation_receipt:aggregate.local_validation_receipt.receipt_id,scope:'Public source with hash-only private-input inventory; not a standalone complete build.',public_files:publicFiles,private_inputs:privateInputs,public_push_performed:false};
await writeFile(resolve(target,'deployment/phase219-public-source-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({target,candidate:candidate.digest,public_files:files.length,private_inputs:privateInputs.length,published:false}));
