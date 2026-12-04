/** Minimal checked companions for existing Surface saves; no vault adoption or migration. */
import fs from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {byteDigest,readBytes,readJson,readSurface,safeParents} from './skill-surface-store.js';
const files=['brief.md','investigation.md','manifest.json','provenance.json','surface.cdx.json','surface.html'] as const;
const digest=(v:unknown):v is string=>typeof v==='string'&&/^sha256:[a-f0-9]{64}$/.test(v);
const token=(v:unknown):v is string=>typeof v==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(v);
const keys=(v:any,names:string[])=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===[...names].sort().join(',');
const refuse=():never=>{throw Error('Revision inventory refused; save may be partial. Original files are preserved; no complete inventoried save claimed.');};
function checkProvenance(v:any){
 if(!keys(v,['schema','method','helper','profile','references'])||v.schema!=='n8r.research-provenance/1'||v.profile!=='n8r.surface/1')refuse();
 for(const identity of [v.method,v.helper])if(!keys(identity,['version','digest'])||!token(identity.version)||!digest(identity.digest))refuse();
 if(!Array.isArray(v.references)||v.references.length>128)refuse();
 const seen=new Set<string>();
 for(const r of v.references){
  if(!keys(r,['origin','digest'])||typeof r.origin!=='string'||r.origin.length>2048||!digest(r.digest))refuse();
  let u:URL;try{u=new URL(r.origin);}catch{refuse();}
  if(u!.protocol!=='https:'||u!.username||u!.password||u!.search||u!.hash||seen.has(r.origin))refuse();seen.add(r.origin);
 }
}
export interface RevisionInventory {schema:'n8r.vault-revision/1';revision:string;bom:{serialNumber:string;version:number;digest:string};files:Record<string,string>}
export function inventorySurfaceRevision(directory:string,provenance:unknown):RevisionInventory {
 directory=resolve(directory);safeParents(directory);checkProvenance(provenance);
 if(!token(basename(directory)))refuse();readSurface(directory);
 // Preflight both names before creating either; wx also protects against races.
 for(const name of ['provenance.json','revision.json']){try{fs.lstatSync(join(directory,name));throw Error('Revision inventory companion already exists; occupied save may be partial.');}catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}}
 const handles:number[]=[];
 try{
  for(const name of ['provenance.json','revision.json'])handles.push(fs.openSync(join(directory,name),'wx',0o600));
  fs.writeFileSync(handles[0]!,JSON.stringify(provenance,null,2)+'\n');
  const s=readSurface(directory),bom=readBytes(join(directory,'surface.cdx.json'));
  const inventory:RevisionInventory={schema:'n8r.vault-revision/1',revision:basename(directory),bom:{serialNumber:s.bom.serialNumber,version:s.bom.version,digest:byteDigest(bom)},files:Object.fromEntries(files.map(n=>[n,byteDigest(readBytes(join(directory,n)))]))};
  fs.writeFileSync(handles[1]!,JSON.stringify(inventory,null,2)+'\n');
 }finally{for(const fd of handles)fs.closeSync(fd);}
 return readSurfaceRevisionInventory(directory);
}
export function readSurfaceRevisionInventory(directory:string):RevisionInventory {
 directory=resolve(directory);safeParents(directory);
 const r=readJson(join(directory,'revision.json')) as any;
 if(!keys(r,['schema','revision','bom','files'])||r.schema!=='n8r.vault-revision/1'||!token(r.revision)||!keys(r.bom,['serialNumber','version','digest'])||!keys(r.files,[...files]))refuse();
 for(const name of files)if(!digest(r.files[name])||byteDigest(readBytes(join(directory,name)))!==r.files[name])refuse();
 checkProvenance(readJson(join(directory,'provenance.json')));
 const s=readSurface(directory);
 if(r.bom.serialNumber!==s.bom.serialNumber||r.bom.version!==s.bom.version||r.bom.digest!==r.files['surface.cdx.json'])refuse();
 return r as RevisionInventory;
}
