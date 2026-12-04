import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync,execFileSync} from 'node:child_process';
import {gzipSync,gunzipSync} from 'node:zlib';
import {saveSurface} from '../dist/skill-surface-store.js';
const revision=await import('../dist/skill-revision-inventory.js').catch(()=>({}));
const verification=await import('../scripts/verify-helper.mjs').catch(()=>({}));
const builder=await import('../scripts/build-helper.mjs').catch(()=>({}));
const hash=b=>'sha256:'+createHash('sha256').update(b).digest('hex');
const fixture=()=>JSON.parse(fs.readFileSync('examples/researcher/surface-bom/initial.cdx.json'));
const identity={version:'test-1',digest:'sha256:'+'a'.repeat(64)};
const provenance={schema:'n8r.research-provenance/1',method:identity,helper:identity,profile:'n8r.surface/1',references:[{origin:'https://example.test/reference/v1',digest:'sha256:'+'b'.repeat(64)}]};
function setup(t){const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'packaged-surface-')));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;}
function tar(members){const chunks=[];for(const {name,bytes=Buffer.from('fixture'),type='0'} of members){const h=Buffer.alloc(512);h.write(name,0,100);h.write(name==='surface-helper'?'0000755\0':'0000600\0',100);h.write('0000000\0',108);h.write('0000000\0',116);h.write(bytes.length.toString(8).padStart(11,'0')+'\0',124);h.write('00000000000\0',136);h.fill(32,148,156);h.write(type,156);h.write('ustar\0',257);h.write('00',263);h.write([...h].reduce((a,b)=>a+b,0).toString(8).padStart(6,'0')+'\0 ',148);chunks.push(h,bytes,Buffer.alloc((512-bytes.length%512)%512));}return gzipSync(Buffer.concat([...chunks,Buffer.alloc(1024)]));}
// Removing no-overwrite or digest checks must fail these cases; BOM fixture is independently validated by saveSurface.
test('inventory adds checked companions without changing original manifest or BOM',t=>{
 assert.equal(typeof revision.inventorySurfaceRevision,'function','revision inventory must exist');
 const root=setup(t),dir=path.join(root,'001');saveSurface(fixture(),dir);
 const before=fs.readFileSync(path.join(dir,'manifest.json')),bom=fs.readFileSync(path.join(dir,'surface.cdx.json'));
 const r=revision.inventorySurfaceRevision(dir,provenance);
 assert.equal(r.schema,'n8r.vault-revision/1');assert.equal(r.revision,'001');
 assert.deepEqual(r.bom,{serialNumber:fixture().serialNumber,version:1,digest:hash(bom)});
 assert.equal(r.files['provenance.json'],hash(fs.readFileSync(path.join(dir,'provenance.json'))));
 assert.deepEqual(revision.readSurfaceRevisionInventory(dir),r);
 assert.deepEqual(fs.readFileSync(path.join(dir,'manifest.json')),before);assert.deepEqual(fs.readFileSync(path.join(dir,'surface.cdx.json')),bom);
 assert.throws(()=>revision.inventorySurfaceRevision(dir,provenance),/exist|occupied/i);
});
test('missing or edited companions and views refuse inventory readback',t=>{
 assert.equal(typeof revision.inventorySurfaceRevision,'function');
 const root=setup(t);
 for(const name of ['provenance.json','revision.json','surface.cdx.json','brief.md','manifest.json']){
  for(const action of ['edit','remove']){const dir=path.join(root,name.replaceAll('.','-')+'-'+action);saveSurface(fixture(),dir);revision.inventorySurfaceRevision(dir,provenance);
   if(action==='edit')fs.appendFileSync(path.join(dir,name),'x');else fs.unlinkSync(path.join(dir,name));
   assert.throws(()=>revision.readSurfaceRevisionInventory(dir));
  }
 }
});
test('invalid provenance and occupied companion leave a valid save explicitly partial',t=>{
 assert.equal(typeof revision.inventorySurfaceRevision,'function');const root=setup(t),dir=path.join(root,'001');saveSurface(fixture(),dir);
 const before=fs.readFileSync(path.join(dir,'surface.cdx.json'));
 for(const p of [{}, {...provenance,helper:{version:'test',digest:'bad'}},{...provenance,references:[{origin:'https://example.test/?token=sentinel',digest:identity.digest}]}]) assert.throws(()=>revision.inventorySurfaceRevision(dir,p));
 assert(!fs.existsSync(path.join(dir,'provenance.json')));
 fs.writeFileSync(path.join(dir,'revision.json'),'occupied');assert.throws(()=>revision.inventorySurfaceRevision(dir,provenance));
 assert.equal(fs.readFileSync(path.join(dir,'revision.json'),'utf8'),'occupied');assert(!fs.existsSync(path.join(dir,'provenance.json')));
 assert.deepEqual(fs.readFileSync(path.join(dir,'surface.cdx.json')),before);
});
const inertArm64=()=>{const b=Buffer.alloc(64);b.writeUInt32LE(0xfeedfacf);b.writeUInt32LE(0x0100000c,4);b.writeUInt32LE(2,12);return b;};
function packageCase(t,members){const root=setup(t),bytes=tar(members),file=path.join(root,'candidate.tar.gz');fs.writeFileSync(file,bytes);return {root,opts:{packageFile:file,expectedBytes:bytes.length,expectedSha256:hash(bytes),expectedExecutableSha256:hash(members[0].bytes??Buffer.from('fixture')),inventory:{platform:'darwin-arm64',maxUncompressedBytes:4096,files:Object.fromEntries(members.map(m=>[m.name,{bytes:(m.bytes??Buffer.from('fixture')).length,sha256:hash(m.bytes??Buffer.from('fixture'))}]))},stagingDirectory:path.join(root,'stage')}};}
test('verifier returns checked files without executing content and rejects changed package/architecture',async t=>{
 assert.equal(typeof verification.verifyHelper,'function','package verification must exist');
 // Little-endian arm64 Mach-O header followed by inert bytes, never launched.
 const executable=Buffer.alloc(64);executable.writeUInt32LE(0xfeedfacf);executable.writeUInt32LE(0x0100000c,4);executable.writeUInt32LE(2,12);
 const {opts}=packageCase(t,[{name:'surface-helper',bytes:executable},{name:'LICENSE',bytes:Buffer.from('synthetic licence')}]);
 const result=await verification.verifyHelper(opts);assert.deepEqual(fs.readFileSync(result.executable),executable);assert.equal(result.licenses.length,1);
 await assert.rejects(()=>verification.verifyHelper({...opts,stagingDirectory:opts.stagingDirectory+'2',expectedSha256:'sha256:'+'0'.repeat(64)}));
 await await assert.rejects(()=>verification.verifyHelper({...opts,stagingDirectory:opts.stagingDirectory+'3',inventory:{...opts.inventory,platform:'linux-x64'}}));
 await await assert.rejects(()=>verification.verifyHelper({...opts,stagingDirectory:opts.stagingDirectory+'4',expectedBytes:opts.expectedBytes+1}));
 await await assert.rejects(()=>verification.verifyHelper({...opts,stagingDirectory:opts.stagingDirectory+'5',expectedExecutableSha256:'sha256:'+'0'.repeat(64)}));
});
test('verifier rejects traversal, links, duplicate/unexpected members, x64 and expansion before writing',async t=>{
 assert.equal(typeof verification.verifyHelper,'function');
 for(const members of [[{name:'../escape'}],[{name:'/escape'}],[{name:'surface-helper',type:'2'}],[{name:'surface-helper',type:'1'}],[{name:'surface-helper'},{name:'surface-helper'}],[{name:'surface-helper'},{name:'unexpected'}],[{name:'surface-helper',bytes:Buffer.alloc(5000)}]]){
  const tested=members.map(m=>({...m,bytes:m.bytes??inertArm64()}));
  const {opts,root}=packageCase(t,tested);
  if(members[1]?.name==='unexpected')delete opts.inventory.files.unexpected;
  await await assert.rejects(()=>verification.verifyHelper(opts));assert(!fs.existsSync(opts.stagingDirectory));assert(!fs.existsSync(path.join(root,'escape')));
 }
});
test('builder rejects unidentified runtime, cross architecture and releasable dirty source',async t=>{
 assert.equal(typeof builder.buildHelper,'function','SEA builder must exist');const root=setup(t);
 await assert.rejects(()=>builder.buildHelper({runtimeFile:process.execPath,runtimeSha256:'sha256:'+'0'.repeat(64),runtimeVersion:process.version,platform:'darwin-arm64',sourceCommit:'bad',outputDirectory:path.join(root,'build')}));
 await assert.rejects(()=>builder.buildHelper({runtimeFile:process.execPath,runtimeSha256:hash(fs.readFileSync(process.execPath)),runtimeVersion:process.version,platform:'linux-x64',sourceCommit:'bad',outputDirectory:path.join(root,'build')}));
});
test('verifier rejects a reviewed x64 executable and never overwrites existing staging',async t=>{
 assert.equal(typeof verification.verifyHelper,'function');
 const executable=Buffer.alloc(64);executable.writeUInt32LE(0xfeedfacf);executable.writeUInt32LE(0x01000007,4);executable.writeUInt32LE(2,12);
 const {opts}=packageCase(t,[{name:'surface-helper',bytes:executable}]);
 await assert.rejects(()=>verification.verifyHelper(opts));assert(!fs.existsSync(opts.stagingDirectory));
 executable.writeUInt32LE(0x0100000c,4);
 const valid=packageCase(t,[{name:'surface-helper',bytes:executable}]);
 fs.mkdirSync(valid.opts.stagingDirectory);fs.writeFileSync(path.join(valid.opts.stagingDirectory,'sentinel'),'keep');
 await assert.rejects(()=>verification.verifyHelper(valid.opts));assert.equal(fs.readFileSync(path.join(valid.opts.stagingDirectory,'sentinel'),'utf8'),'keep');
});
test('inventory refuses symlink companions and wrong BOM identity without rewriting original bytes',t=>{
 assert.equal(typeof revision.inventorySurfaceRevision,'function');const root=setup(t),dir=path.join(root,'001');saveSurface(fixture(),dir);
 const target=path.join(root,'sentinel');fs.writeFileSync(target,'keep');fs.symlinkSync(target,path.join(dir,'provenance.json'));
 assert.throws(()=>revision.inventorySurfaceRevision(dir,provenance));assert.equal(fs.readFileSync(target,'utf8'),'keep');
 fs.unlinkSync(path.join(dir,'provenance.json'));revision.inventorySurfaceRevision(dir,provenance);
 const file=path.join(dir,'revision.json'),r=JSON.parse(fs.readFileSync(file));r.bom.version=2;fs.writeFileSync(file,JSON.stringify(r));assert.throws(()=>revision.readSurfaceRevisionInventory(dir));
});
// A real executable is opt-in: an unsigned Mach-O must never be launched to bypass platform signing.
test('native executable/script complete parity and predecessor refusal', {skip:!process.env.SURFACE_HELPER_EXECUTABLE&&'native signed candidate not supplied; native acceptance remains Blocked'},t=>{
 const root=setup(t),exe=path.resolve(process.env.SURFACE_HELPER_EXECUTABLE),script=path.resolve('plugins/n8r-surface/skills/research/scripts/surface.mjs');
 const run=(native,args)=>{const r=spawnSync(native?exe:process.execPath,native?args:[script,...args],{cwd:root,encoding:'utf8'});return r;};
 fs.writeFileSync(path.join(root,'input.json'),JSON.stringify(fixture()));
 assert.deepEqual(JSON.parse(run(true,['check','input.json']).stdout),JSON.parse(run(false,['check','input.json']).stdout));
 for(const native of [false,true]){const dir=native?'native':'script';const r=run(native,['save','input.json',dir]);assert.equal(r.status,0,r.stderr);}
 for(const file of ['manifest.json','brief.md','surface.html','investigation.md','surface.cdx.json'])assert.deepEqual(fs.readFileSync(path.join(root,'native',file)),fs.readFileSync(path.join(root,'script',file)));
 assert.deepEqual(JSON.parse(run(true,['read','native']).stdout),JSON.parse(run(false,['read','script']).stdout));
 const b=fixture(),prior=fs.readFileSync(path.join(root,'native','surface.cdx.json'));b.version=2;b.properties.push({name:'n8r:surface:predecessor-digest',value:hash(prior)});b.externalReferences.push({type:'bom',url:`urn:cdx:${b.serialNumber.slice(9)}/1`,comment:'Predecessor revision'});
 fs.writeFileSync(path.join(root,'next.json'),JSON.stringify(b));
 for(const native of [false,true]){const dir=native?'native':'script';assert.equal(run(native,['save','next.json',dir+'2',dir]).status,0);fs.appendFileSync(path.join(root,dir,'investigation.md'),'\nHuman proposal.\n');assert.notEqual(run(native,['save','next.json',dir+'-blocked',dir]).status,0);}
 b.properties.push({name:'n8r:surface:reconciliation',value:'Reviewed human proposal; retain evidence and continue.'});fs.writeFileSync(path.join(root,'reconciled.json'),JSON.stringify(b));
 for(const native of [false,true]){const dir=native?'native':'script';assert.equal(run(native,['reconcile','reconciled.json',dir+'3',dir]).status,0);assert.notEqual(run(native,['save','input.json',dir]).status,0);}
 assert.deepEqual(JSON.parse(run(true,['read','native3']).stdout),JSON.parse(run(false,['read','script3']).stdout));assert.deepEqual(fs.readFileSync(path.join(root,'native','surface.cdx.json')),prior);
 fs.writeFileSync(path.join(root,'provenance.json'),JSON.stringify(provenance));
 for(const native of [false,true]){const r=run(native,['inventory',native?'native2':'script2','provenance.json']);assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).status,'inventoried-and-read-back');}
});

test('explicit local ad-hoc candidate verifies its signature and packages final signed bytes', {skip:process.env.SURFACE_HELPER_BUILD_INTEGRATION!=='1'&&'opt-in native build integration'},async t=>{
 assert.equal(typeof builder.buildHelper,'function');const root=setup(t);
 const result=await builder.buildHelper({runtimeFile:process.execPath,runtimeSha256:hash(fs.readFileSync(process.execPath)),runtimeVersion:process.version,platform:'darwin-arm64',sourceCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),outputDirectory:path.join(root,'build'),localAdHoc:true});
 assert.equal(spawnSync('/usr/bin/codesign',['--verify','--strict',result.executable]).status,0);
 assert.equal(result.metadata.signing,'local-ad-hoc; not distribution approved');
 assert.equal(hash(fs.readFileSync(result.executable)),result.expectedExecutableSha256);
 assert.equal(spawnSync(result.executable,['help'],{encoding:'utf8'}).status,0);
});

test('archive malformed headers and padding are rejected independently of valid executable bytes',async t=>{
 for(const change of [
  a=>a.write('01',263),
  a=>{a[13]=0;a[14]=65;},
  a=>{a[135]=32;},
  a=>{a[512+64]=1;},
  a=>a.fill(0,148,156)
 ]){
  const {opts}=packageCase(t,[{name:'surface-helper',bytes:inertArm64()}]);
  const a=gunzipSync(fs.readFileSync(opts.packageFile));change(a);
  if(a[148]!==0){a.fill(32,148,156);a.write([...a.subarray(0,512)].reduce((x,y)=>x+y,0).toString(8).padStart(6,'0')+'\0 ',148);}
  const bytes=gzipSync(a);fs.writeFileSync(opts.packageFile,bytes);opts.expectedBytes=bytes.length;opts.expectedSha256=hash(bytes);
  await assert.rejects(()=>verification.verifyHelper(opts));assert(!fs.existsSync(opts.stagingDirectory));
 }
});
test('FIFO package inputs refuse promptly rather than waiting for a writer',{skip:process.platform==='win32'},t=>{
 const root=setup(t),fifo=path.join(root,'input');execFileSync('mkfifo',[fifo]);
 const r=spawnSync(process.execPath,['--input-type=module','-e',`import {readBounded} from './scripts/verify-helper.mjs';readBounded(process.argv[1],100);`,fifo],{encoding:'utf8',timeout:1200});
 assert.notEqual(r.error?.code,'ETIMEDOUT');assert.notEqual(r.status,0);
});
test('inventory CLI input failure explicitly reports partial status without private paths',t=>{
 const root=setup(t),dir=path.join(root,'001');saveSurface(fixture(),dir);
 const r=spawnSync(process.execPath,['dist/skill-surface-cli.js','inventory',dir,path.join(root,'missing-private-provenance.json')],{encoding:'utf8'});
 assert.equal(r.status,1);assert.match(r.stderr,/partial/i);assert(!r.stderr.includes(root));assert(!fs.existsSync(path.join(dir,'provenance.json')));
});
test('replacement at permission transition is refused and unverified bytes never become executable',async t=>{
 const {opts}=packageCase(t,[{name:'surface-helper',bytes:inertArm64()}]);
 const target=path.join(opts.stagingDirectory,'surface-helper');
 const chmod=fs.chmodSync,fchmod=fs.fchmodSync;let replaced=false;
 const replace=()=>{if(!replaced&&fs.existsSync(target)){fs.renameSync(target,target+'.verified');fs.writeFileSync(target,'unverified',{mode:0o600});replaced=true;}};
 fs.chmodSync=(file,mode)=>{if(file===target)replace();return chmod(file,mode);};
 fs.fchmodSync=(fd,mode)=>{replace();return fchmod(fd,mode);};
 try{await assert.rejects(()=>verification.verifyHelper(opts));assert(replaced);assert.equal(fs.statSync(target).mode&0o111,0);}finally{fs.chmodSync=chmod;fs.fchmodSync=fchmod;}
});
