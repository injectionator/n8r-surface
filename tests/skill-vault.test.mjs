import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('release-status CLI rejects accidental research arguments without transmitting or echoing them', () => {
  const privateMarker = 'SYNTHETIC_PRIVATE_RESEARCH_DO_NOT_SEND';
  const run = spawnSync(process.execPath, ['plugins/n8r-surface/skills/research/scripts/release-status.mjs', privateMarker], { encoding: 'utf8', timeout: 1000 });
  assert.equal(run.status, 2);
  assert.equal(run.stdout, '');
  assert.match(run.stderr, /Usage:/);
  assert.ok(!run.stderr.includes(privateMarker));
});
