/** Build a private unsigned Node SEA candidate. No release signing or publication. */
import fs from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {build,version as esbuildVersion} from 'esbuild';
import postject from 'postject';
import {sha256,readBounded,checkArm64,safeParents,verifyHelper} from './verify-helper.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const run=(file,args,options={})=>execFileSync(file,args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe'],...options});
const json=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const refuse=reason=>{throw Error(`Helper build refused: ${reason}. No releasable artifact claimed.`);};
function archive(files){
 const chunks=[];
 for(const [name,bytes] of Object.entries(files)){
  const h=Buffer.alloc(512);h.write(name,0,100);h.write(name==='surface-helper'?'0000700\0':'0000600\0',100);h.write('0000000\0',108);h.write('0000000\0',116);h.write(bytes.length.toString(8).padStart(11,'0')+'\0',124);h.write('00000000000\0',136);h.fill(32,148,156);h.write('0',156);h.write('ustar\0',257);h.write('00',263);h.write([...h].reduce((a,b)=>a+b,0).toString(8).padStart(6,'0')+'\0 ',148);
  chunks.push(h,bytes,Buffer.alloc((512-bytes.length%512)%512));
 }
 return Buffer.concat([...chunks,Buffer.alloc(1024)]);
}
export async function buildHelper({runtimeFile,runtimeSha256,runtimeVersion,platform,sourceCommit,outputDirectory,releasable=false,localAdHoc=false}){
 const config=json(join(root,'helper-build.json'));
 if(platform!==config.platform||process.platform!=='darwin'||process.arch!=='arm64')refuse('unsupported architecture');
 if(runtimeVersion!==config.runtimeVersion||runtimeSha256!==config.runtimeSha256||process.version!==config.runtimeVersion)refuse('runtime identity');
 const runtime=readBounded(runtimeFile,128*1024*1024);if(sha256(runtime)!==runtimeSha256)refuse('runtime digest');checkArm64(runtime);
 if(run(runtimeFile,['--version']).trim()!==runtimeVersion)refuse('runtime version');
 if(!/^[a-f0-9]{40}$/.test(sourceCommit)||run('git',['rev-parse','HEAD']).trim()!==sourceCommit)refuse('source commit');
 const status=run('git',['status','--porcelain','--untracked-files=all']);
 if(releasable&&(status||!config.releaseAllowed))refuse('dirty source or distribution pipeline unavailable');
 if(esbuildVersion!==config.toolchain.esbuild||json(join(root,'node_modules/postject/package.json')).version!==config.toolchain.postject||json(join(root,'node_modules/typescript/package.json')).version!==config.toolchain.typescript)refuse('toolchain identity');
 const sourceFiles=run('git',['ls-files','--cached','--others','--exclude-standard','-z']).split('\0').filter(Boolean).sort();
 const sourceDigest=sha256(Buffer.from(JSON.stringify(sourceFiles.map(name=>[name,sha256(readBounded(join(root,name),16*1024*1024))]))));
 const directory=resolve(outputDirectory);safeParents(dirname(directory));fs.mkdirSync(directory,{mode:0o700});
 const work=join(directory,'build');fs.mkdirSync(work,{mode:0o700});
 const entry=join(work,'helper.cjs'),blob=join(work,'helper.blob'),seaConfig=join(work,'sea-config.json');
 await build({entryPoints:[join(root,'src/skill-surface-cli.ts')],outfile:entry,bundle:true,platform:'node',format:'cjs',target:'node24',define:{'import.meta.url':'"sea:embedded"'},legalComments:'inline'});
 fs.writeFileSync(seaConfig,JSON.stringify({main:entry,output:blob,disableExperimentalSEAWarning:true,useSnapshot:false,useCodeCache:false,execArgvExtension:'none'}));
 run(runtimeFile,['--experimental-sea-config',seaConfig]);
 const executable=join(directory,'surface-helper');fs.writeFileSync(executable,runtime,{flag:'wx',mode:0o700});
 // Required build preparation on a fresh copy, never the source runtime. Do not launch unsigned output.
 run('/usr/bin/codesign',['--remove-signature',executable]);
 await postject.inject(executable,'NODE_SEA_BLOB',fs.readFileSync(blob),{sentinelFuse:'NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2',machoSegmentName:'NODE_SEA'});
 if(localAdHoc)run('/usr/bin/codesign',['--force','--sign','-',executable]);
 const nodeLicense=readBounded(resolve(dirname(runtimeFile),'..','LICENSE'),1024*1024);
 if(sha256(nodeLicense)!=='sha256:5888dbb9a1d2b18f2c3e6c5f6af1b39de658372b402a0577b002777f14c62ace')refuse('runtime licence identity');
 const metadata={schema:'n8r.helper-candidate/1',platform,sourceCommit,sourceDigest,dirty:!!status,releasable:false,runtimeVersion,runtimeSha256,toolchain:config.toolchain,signing:localAdHoc?'local-ad-hoc; not distribution approved':'unsigned; launch blocked',minimumTestedOS:null};
 const files={'surface-helper':readBounded(executable,128*1024*1024),'LICENSE':readBounded(join(root,'LICENSE'),1024*1024),'LICENSE-DOCS':readBounded(join(root,'LICENSE-DOCS'),1024*1024),'THIRD-PARTY-NOTICES.txt':readBounded(join(root,'plugins/n8r-surface/skills/research/scripts/THIRD-PARTY-NOTICES.txt'),1024*1024),'NODE-LICENSE.txt':nodeLicense,'build.json':Buffer.from(JSON.stringify(metadata,null,2)+'\n')};
 const tar=archive(files),bytes=gzipSync(tar,{level:9}),packageFile=join(directory,'surface-helper.tar.gz');fs.writeFileSync(packageFile,bytes,{flag:'wx',mode:0o600});
 const inventory={platform,maxUncompressedBytes:tar.length,files:Object.fromEntries(Object.entries(files).map(([n,b])=>[n,{bytes:b.length,sha256:sha256(b)}]))};
 const verification={expectedBytes:bytes.length,expectedSha256:sha256(bytes),expectedExecutableSha256:sha256(files['surface-helper']),inventory};
 fs.writeFileSync(join(directory,'inventory.json'),JSON.stringify(verification,null,2)+'\n',{flag:'wx',mode:0o600});
 await verifyHelper({...verification,packageFile,stagingDirectory:join(directory,'verified')});
 return {executable,files:Object.keys(files),sourceCommit,runtimeVersion,packageFile,...verification,metadata};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 try{const [runtimeFile,outputDirectory,flag]=process.argv.slice(2);if(!runtimeFile||!outputDirectory||process.argv.length>5||(flag!==undefined&&flag!=='--local-ad-hoc'))refuse('use node scripts/build-helper.mjs RUNTIME_FILE NEW_OUTPUT_DIRECTORY [--local-ad-hoc]');const config=json(join(root,'helper-build.json'));const r=await buildHelper({runtimeFile:resolve(runtimeFile),outputDirectory,localAdHoc:flag==='--local-ad-hoc',runtimeSha256:config.runtimeSha256,runtimeVersion:config.runtimeVersion,platform:config.platform,sourceCommit:run('git',['rev-parse','HEAD']).trim()});console.log(JSON.stringify(r,null,2));}catch(e){console.error(e.message);process.exitCode=1;}
}
