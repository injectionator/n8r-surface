/** Verify a reviewed bounded ustar/gzip package. Never invokes package content. */
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
export const sha256=bytes=>'sha256:'+createHash('sha256').update(bytes).digest('hex');
const refuse=()=>{throw Error('Helper package refused: integrity, architecture, archive or staging constraint. No content executed.');};
const hash=v=>typeof v==='string'&&/^sha256:[a-f0-9]{64}$/.test(v);
const positive=v=>Number.isSafeInteger(v)&&v>0;
export function safeParents(directory){for(let p=resolve(directory);;p=dirname(p)){try{const s=fs.lstatSync(p);if(!s.isDirectory()||s.isSymbolicLink())refuse();}catch(e){if(e.code!=='ENOENT')throw e;}if(p===dirname(p))break;}}
function descriptorBytes(fd,limit){
 const s=fs.fstatSync(fd);if(!s.isFile()||s.size>limit)refuse();
 const buffer=Buffer.alloc(s.size+1);let count=0;
 while(count<buffer.length){const n=fs.readSync(fd,buffer,count,buffer.length-count,count);if(n===0)break;count+=n;}
 if(count!==s.size||fs.fstatSync(fd).size!==s.size)refuse();return buffer.subarray(0,count);
}
export function readBounded(file,limit){safeParents(dirname(file));const fd=fs.openSync(file,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK);try{return descriptorBytes(fd,limit);}finally{fs.closeSync(fd);}}
export function checkArm64(bytes){if(bytes.length<32||bytes.readUInt32LE(0)!==0xfeedfacf||bytes.readUInt32LE(4)!==0x0100000c||bytes.readUInt32LE(12)!==2)refuse();}
export async function verifyHelper({packageFile,expectedBytes,expectedSha256,expectedExecutableSha256,inventory,stagingDirectory}){
 if(!positive(expectedBytes)||expectedBytes>128*1024*1024||!hash(expectedSha256)||!hash(expectedExecutableSha256)||inventory?.platform!=='darwin-arm64'||!positive(inventory.maxUncompressedBytes)||inventory.maxUncompressedBytes>256*1024*1024)refuse();
 const names=Object.keys(inventory.files??{});if(!names.includes('surface-helper')||names.length>32||names.some(n=>! /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(n)||n==='..'))refuse();
 for(const v of Object.values(inventory.files))if(!v||!positive(v.bytes)||!hash(v.sha256))refuse();
 const compressed=readBounded(packageFile,expectedBytes);if(compressed.length!==expectedBytes||sha256(compressed)!==expectedSha256)refuse();
 const archive=gunzipSync(compressed,{maxOutputLength:inventory.maxUncompressedBytes});
 const members=new Map();let offset=0,terminated=false;
 const string=b=>{const i=b.indexOf(0);if(i<0||!b.subarray(i).every(c=>c===0))refuse();const v=b.subarray(0,i);if([...v].some(c=>c<32||c>126))refuse();return v.toString('ascii');};
 const octal=b=>{if(b[b.length-1]!==0||![...b.subarray(0,-1)].every(c=>c>=48&&c<=55))refuse();const n=parseInt(b.subarray(0,-1).toString('ascii'),8);if(!Number.isSafeInteger(n))refuse();return n;};
 while(offset+512<=archive.length){
  const h=archive.subarray(offset,offset+512);
  if(h.every(b=>b===0)){if(archive.length-offset!==1024||!archive.subarray(offset).every(b=>b===0))refuse();terminated=true;break;}
  if(!/^[0-7]{6}\x00 $/.test(h.subarray(148,156).toString('ascii')))refuse();
  const checksum=parseInt(h.subarray(148,154).toString('ascii'),8),copy=Buffer.from(h);copy.fill(32,148,156);if([...copy].reduce((a,b)=>a+b,0)!==checksum)refuse();
  const name=string(h.subarray(0,100)),size=octal(h.subarray(124,136)),type=h[156];
  for(const [start,end] of [[100,108],[108,116],[116,124],[136,148]])octal(h.subarray(start,end));
  if(!h.subarray(257,265).equals(Buffer.from('ustar\0'+'00'))||!h.subarray(265,345).every(b=>b===0)||!h.subarray(500).every(b=>b===0)||string(h.subarray(345,500))!==''||string(h.subarray(157,257))!==''||![0,48].includes(type)||members.has(name)||!Object.hasOwn(inventory.files,name))refuse();
  const spec=inventory.files[name],end=offset+512+size;if(end>archive.length||size!==spec.bytes)refuse();
  const bytes=archive.subarray(offset+512,end);if(sha256(bytes)!==spec.sha256)refuse();
  if(name!=='surface-helper'&&(octal(h.subarray(100,108))&0o111)!==0)refuse();
  const padded=offset+512+Math.ceil(size/512)*512;if(!archive.subarray(end,padded).every(b=>b===0))refuse();
  members.set(name,bytes);offset=padded;
 }
 if(!terminated||members.size!==names.length)refuse();
 const executableBytes=members.get('surface-helper');checkArm64(executableBytes);if(sha256(executableBytes)!==expectedExecutableSha256)refuse();
 const stage=resolve(stagingDirectory);safeParents(dirname(stage));
 // The caller supplies an existing parent owned by this user, with no group/other write access.
 const parent=fs.statSync(dirname(stage));if(parent.uid!==process.getuid?.()||(parent.mode&0o022)!==0)refuse();
 fs.mkdirSync(stage,{mode:0o700});const stageIdentity=fs.lstatSync(stage);
 const same=(a,b)=>a.dev===b.dev&&a.ino===b.ino;
 const executable=join(stage,'surface-helper');
 // Keep the verified file descriptor through fchmod; never grant execute bits by pathname.
 for(const [name,bytes] of members){
  const file=join(stage,name);const fd=fs.openSync(file,fs.constants.O_RDWR|fs.constants.O_CREAT|fs.constants.O_EXCL|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK,0o600);
  try{
   fs.writeFileSync(fd,bytes);const identity=fs.fstatSync(fd);
   if(sha256(descriptorBytes(fd,bytes.length))!==inventory.files[name].sha256)refuse();
   if(!same(identity,fs.lstatSync(file))||!same(stageIdentity,fs.lstatSync(stage)))refuse();
   if(name==='surface-helper')fs.fchmodSync(fd,0o700);
   if(!same(identity,fs.lstatSync(file))||!same(stageIdentity,fs.lstatSync(stage)))refuse();
  }finally{fs.closeSync(fd);}
 }
 return {executable,licenses:names.filter(n=>/LICENSE|NOTICE/.test(n)).map(n=>join(stage,n))};
}
