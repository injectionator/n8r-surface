import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, readdir, symlink, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { packSkillCandidate } from '../scripts/pack-skill-candidate.mjs';

test('standalone candidate inventories plugin bytes and never overwrites an existing destination', async t => {
  const root = await mkdtemp(join(tmpdir(), 'n8r-skill-candidate-')); t.after(() => rm(root, { recursive: true }));
  const out = join(root, 'candidate');
  const report = await packSkillCandidate(process.cwd(), out);
  assert.match(report.revision, /^[a-f0-9]{40}$/); assert.equal(typeof report.dirty, 'boolean');
  assert.equal(report.pluginVersion, '0.1.18-rc.2'); assert.equal(report.researcherVersion, '0.1.18-rc.2');
  assert.ok(report.files.some(f => f.path === 'skills/research/scripts/release-status.mjs'));
  assert.ok(report.files.some(f => f.path === 'mcp.json'));
  assert.ok(report.files.some(f => f.path === 'skills/connect/SKILL.md'));
  for (const file of report.files) assert.equal(createHash('sha256').update(await readFile(join(out, 'plugin', file.path))).digest('hex'), file.sha256);
  assert.ok(report.files.every(f => !/\.env|node_modules|content\/|\.git\//.test(f.path)));
  const before = await readFile(join(out, 'candidate.json'));
  await assert.rejects(packSkillCandidate(process.cwd(), out));
  assert.deepEqual(await readFile(join(out, 'candidate.json')), before);
});

test('candidate rejects symlinked or unapproved payload files before producing a usable artifact', async t => {
  const root = await mkdtemp(join(tmpdir(), 'n8r-skill-candidate-bad-')); t.after(() => rm(root, { recursive: true }));
  const checkout = join(root, 'checkout'), plugin = join(checkout, 'plugins/n8r-surface'); await mkdir(plugin, { recursive: true });
  await writeFile(join(plugin, '.env'), 'SYNTHETIC_NOT_A_SECRET');
  await assert.rejects(packSkillCandidate(checkout, join(root, 'candidate')), /Unapproved plugin payload/);
  await rm(join(plugin, '.env'));
  await symlink('/outside/not-present', join(plugin, 'assets'));
  await assert.rejects(packSkillCandidate(checkout, join(root, 'candidate')), /Unsafe plugin payload/);
});


test('candidate refuses an ignored nested private draft and a symlinked plugin root', async t => {
  const root = await mkdtemp(join(tmpdir(), 'n8r-skill-private-')); t.after(() => rm(root, { recursive: true }));
  const checkout = join(root, 'checkout'), plugin = join(checkout, 'plugins/n8r-surface');
  await mkdir(join(plugin, 'assets'), { recursive: true });
  await mkdir(join(plugin, 'skills/research'), { recursive: true });
  await writeFile(join(plugin, 'skills/research/SKILL.md'), '  version: "0.1.18-rc.2"\n');
  await writeFile(join(plugin, 'plugin.json'), JSON.stringify({ name: 'n8r-surface', version: '0.1.18-rc.2' }));
  await writeFile(join(checkout, '.gitignore'), 'private-notes.md\n');
  execFileSync('git', ['init', '-q', checkout]); execFileSync('git', ['add', '.'], { cwd: checkout });
  execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'synthetic fixture'], { cwd: checkout });
  await writeFile(join(plugin, 'assets/private-notes.md'), 'Synthetic private draft');
  await assert.rejects(packSkillCandidate(checkout, join(root, 'out')), /Untracked plugin payload/);
  await rm(plugin, { recursive: true }); await symlink(join(process.cwd(), 'plugins/n8r-surface'), plugin);
  await assert.rejects(packSkillCandidate(checkout, join(root, 'out')), /Unsafe plugin root/);
});
