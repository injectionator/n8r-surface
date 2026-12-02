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
  assert.equal(report.pluginVersion, '0.1.18-rc.1'); assert.equal(report.researcherVersion, '0.1.18-rc.1');
  assert.ok(report.files.some(f => f.path === 'skills/research/scripts/release-status.mjs'));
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
