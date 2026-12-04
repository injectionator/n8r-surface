import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';

const root=resolve('.');
const sha=bytes=>'sha256:'+createHash('sha256').update(bytes).digest('hex');
test('export keeps exact shared sources, bounded parts, provenance and licence bytes without a runnable helper claim',async()=>{
 const module=await import('../scripts/export-research-method.mjs').catch(()=>({}));
 assert.equal(typeof module.exportResearchMethod,'function','shared exporter must exist');
 const directory=await mkdtemp(join(tmpdir(),'research-export-'));
 try {
  const options={sourceRoot:root,sourceCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),release:'test-candidate',helperInventory:null,outputDirectory:join(directory,'method')};
  const manifest=await module.exportResearchMethod(options);
  assert.deepEqual(Object.keys(manifest.parts).sort(),['continuation','core','evidence','persistence']);
  assert.deepEqual(manifest.notices.map(n=>n.file).sort(),['LICENSE','LICENSE-DOCS','LICENSING.md','THIRD-PARTY-NOTICES.txt']);
  const skill='plugins/n8r-surface/skills/research/';
  const expectedReferences={core:['first-use-access.md','first-use-overview.md','skeleton-surface.md'],evidence:['model-meanings.md','discovery-map.md','instance-first.md','security-hypotheses.md'],continuation:['working-notes.md','first-use-overview.md']};
  for(const [part,names] of Object.entries(expectedReferences))assert.deepEqual(manifest.parts[part].sources.map(s=>s.path),[...(part==='core'?[skill+'SKILL.md']:[]),...names.map(name=>skill+'references/'+name)]);
  assert.deepEqual(manifest.parts.persistence.sources.map(s=>s.path),[
   'plugins/n8r-surface/skills/research/references/cyclonedx.md',
   'plugins/n8r-surface/skills/research/references/checked-revisions.md',
   'plugins/n8r-surface/skills/research/references/examples/surface.cdx.json',
  ]);
  assert.equal(manifest.schema,'n8r.research-export/1');
  assert.equal(manifest.helpers.status,'blocked');assert.deepEqual(manifest.helpers.assets,[]);
  assert.equal(manifest.source.dirty,!!execFileSync('git',['status','--porcelain','--untracked-files=all'],{encoding:'utf8'}).trim());
  assert.match(await readFile(join(options.outputDirectory,'persistence.md'),'utf8'),/Every new save.*provenance\.json/s);
  assert.match(await readFile(join(options.outputDirectory,'core.md'),'utf8'),/retrieve manifest, pin the returned release, then request core/);
  for(const [part,descriptor] of Object.entries(manifest.parts)) {
   const bytes=await readFile(join(options.outputDirectory,descriptor.file));
   assert.equal(sha(bytes),descriptor.sha256);assert.equal(bytes.length,descriptor.bytes);assert.ok(bytes.length<=128*1024);
   for(const source of descriptor.sources){
    const original=await readFile(join(root,source.path));
    assert.equal(sha(original),source.sha256);
    assert.ok(bytes.includes(original),`${part} includes exact ${source.path}`);
   }
  }
  for(const notice of manifest.notices) assert.deepEqual(await readFile(join(options.outputDirectory,notice.file)),await readFile(join(root,notice.source)));
  assert.doesNotMatch(JSON.stringify(manifest),/\/Users\/|token|secret/i);
  await assert.rejects(()=>module.exportResearchMethod(options),/exist/i);
  await assert.rejects(()=>module.exportResearchMethod({...options,sourceCommit:'a'.repeat(40),outputDirectory:join(directory,'wrong')}),/source/i);
  await assert.rejects(()=>module.exportResearchMethod({...options,release:'../escape',outputDirectory:join(directory,'escape')}),/release/i);
  await assert.rejects(()=>module.exportResearchMethod({...options,production:true,outputDirectory:join(directory,'production')}),/production/i);
 }finally{await rm(directory,{recursive:true,force:true});}
});
test('installed procedure inventory identifies every instruction reference, including companion requirements',async()=>{
 const inventory=JSON.parse(await readFile(join(root,'plugins/n8r-surface/skills/research/research-method.json'),'utf8').catch(()=>'{}'));
 assert.equal(inventory.schema,'n8r.research-instructions/1');
 assert.equal(inventory.version,'0.1.18-rc.4');
 for(const path of ['SKILL.md','references/cyclonedx.md','references/checked-revisions.md','references/discovery-map.md','references/examples/surface.cdx.json'])assert.ok(Object.hasOwn(inventory.files,path),path);
 for(const [path,descriptor]of Object.entries(inventory.files)){const bytes=await readFile(join(root,'plugins/n8r-surface/skills/research',path));assert.equal(sha(bytes),descriptor.sha256);assert.equal(bytes.length,descriptor.bytes);}
});
