// Local standalone plugin candidate only. Never publishes or touches installed plugins.
import { lstat, readdir, readFile, mkdir, writeFile, realpath } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const rootNames = new Set(['plugin.json', '.codex-plugin', 'LICENSE', 'LICENSE-DOCS', 'LICENSING.md', 'assets', 'skills', 'mcp.json']);
export async function packSkillCandidate(sourceRoot, newDestination) {
  const root = await realpath(sourceRoot), source = join(root, 'plugins/n8r-surface'), destination = resolve(newDestination);
  if (destination === root || destination.startsWith(root + sep)) throw Error('Candidate destination must be outside the source checkout.');
  if (!(await lstat(source)).isDirectory() || (await lstat(source)).isSymbolicLink()) throw Error('Unsafe plugin root.');
  const files = [];
  async function collect(directory, prefix = '') {
    for (const entry of (await readdir(directory)).sort()) {
      if (!prefix && !rootNames.has(entry)) throw Error('Unapproved plugin payload.');
      const path = join(directory, entry), name = prefix + entry, stat = await lstat(path);
      if (prefix === '.codex-plugin/' && entry !== 'plugin.json') throw Error('Unapproved compatibility payload.');
      if (stat.isSymbolicLink() || entry.startsWith('.') && !(prefix === '' && entry === '.codex-plugin') || entry === 'node_modules' || /(?:\.env(?:\.|$)|\.pem$|\.key$)/i.test(entry)) throw Error('Unsafe plugin payload.');
      if (stat.isDirectory()) await collect(path, name + '/');
      else if (stat.isFile()) files.push({ path: name, bytes: await readFile(path) });
      else throw Error('Unsupported plugin payload.');
    }
  }
  await collect(source);
  const tracked = new Set(execFileSync('git', ['ls-files', '-z', '--', 'plugins/n8r-surface/'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).split('\0').filter(Boolean).map(path => path.slice('plugins/n8r-surface/'.length)));
  if (files.some(file => !tracked.has(file.path))) throw Error('Untracked plugin payload.');
  if (tracked.size !== files.length) throw Error('Tracked plugin payload missing.');
  const manifest = JSON.parse(files.find(f => f.path === 'plugin.json')?.bytes.toString());
  const researcherVersion = /^  version: "([^"]+)"$/m.exec(files.find(f => f.path === 'skills/research/SKILL.md')?.bytes.toString() ?? '')?.[1];
  if (manifest.name !== 'n8r-surface' || !researcherVersion || researcherVersion !== manifest.version) throw Error('Plugin/skill identity mismatch.');
  const compatibility = files.find(f => f.path === '.codex-plugin/plugin.json');
  if (compatibility && JSON.parse(compatibility.bytes.toString()).version !== manifest.version) throw Error('Compatibility identity mismatch.');
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const report = { schema: 'n8r.skill-candidate/1', revision: git('rev-parse', 'HEAD'), dirty: git('status', '--porcelain', '--untracked-files=all') !== '', pluginVersion: manifest.version, researcherVersion, files: files.map(f => ({ path: f.path, bytes: f.bytes.length, sha256: createHash('sha256').update(f.bytes).digest('hex') })) };
  await mkdir(destination); // create-only, including existing empty destinations
  await mkdir(join(destination, 'plugin'));
  for (const file of files) { const path = join(destination, 'plugin', file.path); await mkdir(join(path, '..'), { recursive: true }); await writeFile(path, file.bytes, { flag: 'wx' }); }
  await writeFile(join(destination, 'candidate.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  return report;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 3) { process.stderr.write('Usage: node scripts/pack-skill-candidate.mjs NEW_DIRECTORY\n'); process.exitCode = 2; }
  else { try { process.stdout.write(JSON.stringify(await packSkillCandidate(resolve(import.meta.dirname, '..'), process.argv[2])) + '\n'); } catch { process.stderr.write('Skill candidate refused. No existing destination changed.\n'); process.exitCode = 1; } }
}
