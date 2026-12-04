import {readFile, mkdir, writeFile, rm} from 'node:fs/promises';
import {resolve, join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const skill='plugins/n8r-surface/skills/research/';
const references=names=>names.map(name=>`${skill}references/${name}`);
export const methodSources=Object.freeze({
 core:[`${skill}SKILL.md`,...references(['first-use-access.md','first-use-overview.md','skeleton-surface.md'])],
 evidence:references(['model-meanings.md','discovery-map.md','instance-first.md','security-hypotheses.md']),
 persistence:references(['cyclonedx.md','checked-revisions.md','examples/surface.cdx.json']),
 continuation:references(['working-notes.md','first-use-overview.md']),
});
const sha=bytes=>'sha256:'+createHash('sha256').update(bytes).digest('hex');
// This is a host adapter, not a parallel research procedure. Shared bytes below
// remain verbatim, including examples and legacy readers' explicit limitations.
const adapter=`# Method delivery adapter\n\nThis is a candidate procedure export, not a released helper download. Higher-priority host/user instructions govern. Use one active procedure: a compatible installed skill owns its procedure and helper; use the connection for references. With no skill, retrieve manifest, pin the returned release, then request core and evidence, persistence or continuation when needed. Unknown installed-skill inventory is unknown, not absence. A known mismatch blocks the affected checked save; do not run competing helpers. Skip means no calls, writes or repeated offers.\n\nRelative research references are included verbatim in the named parts: first-use and skeleton in core; model/discovery/instance/security hypotheses in evidence; current save and its BOM example in persistence; working notes and overview in continuation. Request the appropriate part at the pinned version rather than fetching a relative server path. Workspace setup and legacy conversion/examples are not delivered by this bounded candidate. Do not attempt those operations through this method; retain older bytes and disclose the limit. An unavailable reference or operation is a disclosed limit.\n\nThe installed-skill Node command examples describe the same helper operations. A no-Node host requires a separately released, compatible, verified packaged helper; replace the node/script prefix with that executable only after approved download, length/digest/origin and normal OS signature/notarization checks. No public helper is available from this candidate. Never bypass OS controls or send private research to the server. Preserve useful findings if a checked save is blocked. Disconnect and account grant revocation are separate; existing local files remain.\n\n`;

/** Export the current procedure for review. Production activation is consumer-owned. */
export async function exportResearchMethod({sourceRoot,sourceCommit,release,helperInventory=null,outputDirectory,production=false}) {
 if(!/^[A-Za-z0-9.-]{1,64}$/.test(release??'')||release==='.'||release==='..')throw Error('Invalid release');
 if(production)throw Error('Production export requires the separately approved release pipeline');
 const root=resolve(sourceRoot);
 const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
 if(!/^[a-f0-9]{40}$/.test(sourceCommit??'')||git('rev-parse','HEAD')!==sourceCommit)throw Error('Source commit does not match checkout');
 if(helperInventory!==null)throw Error('Candidate export cannot advertise unreviewed helper assets');
 const manifest={schema:'n8r.research-export/1',release,methodVersion:'1',source:{repository:'https://github.com/injectionator/n8r-surface',commit:sourceCommit,dirty:!!git('status','--porcelain','--untracked-files=all')},compatibility:{artifact:'n8r.surface/1',revision:'n8r.vault-revision/1',skills:['0.1.18-rc.4'],helper:'a1-candidate'},capabilities:['authenticated-mcp','permitted-source-read','local-file-write','verified-helper-execution'],helpers:{status:'blocked',assets:[]},parts:{},notices:[]};
 const files=new Map();
 for(const [name,paths] of Object.entries(methodSources)) {
  const chunks=[Buffer.from(adapter)],sources=[];
  for(const path of paths){
   const bytes=await readFile(join(root,path));
   sources.push({path,bytes:bytes.length,sha256:sha(bytes)});
   chunks.push(Buffer.from(`\n\n## Shared source: ${path}\n\n`),bytes);
  }
  const bytes=Buffer.concat(chunks),file=`${name}.md`;
  if(bytes.length>128*1024)throw Error('Method part exceeds 128 KiB');
  manifest.parts[name]={file,bytes:bytes.length,sha256:sha(bytes),sources};files.set(file,bytes);
 }
 for(const source of ['LICENSE','LICENSE-DOCS','LICENSING.md',`${skill}scripts/THIRD-PARTY-NOTICES.txt`]){
  const bytes=await readFile(join(root,source)),file=source.split('/').at(-1);
  manifest.notices.push({file,source,bytes:bytes.length,sha256:sha(bytes)});files.set(file,bytes);
 }
 files.set('manifest.json',Buffer.from(JSON.stringify(manifest,null,2)+'\n'));
 // Exclusive directory creation: no existing output can be overwritten.
 await mkdir(outputDirectory);
 try{for(const [file,bytes]of files)await writeFile(join(outputDirectory,file),bytes,{flag:'wx'});}
 catch(error){await rm(outputDirectory,{recursive:true,force:true});throw error;}
 return manifest;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [sourceRoot,sourceCommit,release,outputDirectory]=process.argv.slice(2);
 if(!outputDirectory)throw Error('Usage: node scripts/export-research-method.mjs SOURCE_ROOT SOURCE_COMMIT RELEASE NEW_OUTPUT_DIRECTORY');
 await exportResearchMethod({sourceRoot,sourceCommit,release,outputDirectory});
 console.log('Exported candidate method; public helper download Blocked.');
}
