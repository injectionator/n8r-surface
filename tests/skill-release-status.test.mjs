import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkReleaseStatus, compareRelease } from '../plugins/n8r-surface/skills/research/scripts/release-status.mjs';

const installed = { pluginVersion: '0.1.17', researcherVersion: '0.1.17' };
function release(version = '0.1.18') { return { schema: 'n8r.skill-release/1', publishedAt: '2026-12-02T12:00:00Z', plugin: { name: 'n8r-surface', version, sourceCommit: 'a'.repeat(40), installUrl: 'https://github.com/injectionator/n8r-surface' }, skills: { research: { version } }, changes: ['Improved reference support.'], vaultProtocol: { major: 1, minResearcherVersion: '0.1.17' }, releaseNotesUrl: 'https://github.com/injectionator/n8r-surface/releases' }; }

test('corresponding plugin and Researcher versions determine update, feature and candidate states', () => {
  assert.equal(compareRelease(installed, release('0.1.17')).state, 'current');
  assert.equal(compareRelease(installed, release()).state, 'update-available');
  const required = release(); required.vaultProtocol.minResearcherVersion = '0.1.18';
  assert.equal(compareRelease(installed, required).state, 'feature-update-required');
  assert.equal(compareRelease({ ...installed, pluginVersion: '0.1.19-rc.1', researcherVersion: '0.1.19-rc.1' }, release()).state, 'candidate');
  assert.equal(compareRelease({ ...installed, pluginVersion: '0.1.18', researcherVersion: '0.1.18' }, release()).state, 'current');
  assert.equal(compareRelease({ ...installed, pluginVersion: '0.1.18' }, release()).state, 'update-available', 'Plugin and skill versions are separate');
});

test('malformed versions, prerelease stable announcements and unapproved URLs never claim current', () => {
  for (const value of ['1.2', '01.2.3', '1.2.3-01', '0.1.18-rc.1', '1.2.3+unreviewed']) assert.equal(compareRelease(installed, release(value)).state, 'unavailable');
  for (const url of ['https://attacker.example/update', 'https://github.com/injectionator/n8r-surface-evil', 'https://user:password@labs.injectionator.com/update', 'javascript:alert(1)']) {
    const r = release(); r.releaseNotesUrl = url;
    assert.equal(compareRelease(installed, r).state, 'unavailable');
  }
  assert.equal(compareRelease(installed, { ...release(), schema: 'n8r.skill-release/2' }).state, 'unavailable');
  assert.equal(compareRelease({ ...installed, researcherVersion: 'unknown' }, release()).state, 'unavailable');
});

test('public check sends no credentials or installed-version query and refuses redirect/retry', async () => {
  const seen = [];
  const result = await checkReleaseStatus({ installed, fetchImpl: async (url, options) => { seen.push([url, options]); return new Response(JSON.stringify(release())); } });
  assert.equal(result.state, 'update-available');
  assert.equal(seen.length, 1);
  assert.equal(seen[0][0], 'https://labs.injectionator.com/releases/n8r-surface.json');
  assert.equal(seen[0][1].credentials, 'omit');
  assert.equal(seen[0][1].redirect, 'error');
  assert.equal(new URL(seen[0][0]).search, '');
  const failed = await checkReleaseStatus({ installed, fetchImpl: async () => new Response('limited', { status: 429 }) });
  assert.equal(failed.state, 'unavailable');
});

test('oversized or stalled bodies and offline failures return unavailable without throwing', async () => {
  assert.equal((await checkReleaseStatus({ installed, fetchImpl: async () => new Response('x'.repeat(32769)) })).state, 'unavailable');
  assert.equal((await checkReleaseStatus({ installed, fetchImpl: async () => { throw Error('offline'); } })).state, 'unavailable');
  const controller = new AbortController(); controller.abort();
  assert.equal((await checkReleaseStatus({ installed, signal: controller.signal, fetchImpl: async () => { throw Error('Must not fetch'); } })).state, 'unavailable');
  const begin = Date.now();
  const result = await checkReleaseStatus({ installed, timeoutMs: 20, fetchImpl: async () => new Response(new ReadableStream({ start() {} })) });
  assert.equal(result.state, 'unavailable'); assert.ok(Date.now() - begin < 1000);
});
