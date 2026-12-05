import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve('plugins/n8r-surface');
const json = async path => JSON.parse(await readFile(path, 'utf8'));

test('bundled library connection uses HTTPS OAuth discovery without secrets or research arguments', async () => {
  const config = await json(`${root}/mcp.json`);
  assert.equal(config.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
  assert.deepEqual(config.mcpServers, {
    'injectionator-vault': {
      type: 'streamable-http',
      url: 'https://labs.injectionator.com/mcp'
    }
  });
});

test('both manifests expose a packaged setup skill and the marketplace defers authentication', async () => {
  const portable = await json(`${root}/plugin.json`);
  const compatibility = await json(`${root}/.codex-plugin/plugin.json`);
  const onboarding = portable.extensions['com.openai'].onboardingSkill;
  assert.equal(onboarding, './skills/connect/SKILL.md');
  assert.equal(compatibility.extensions['com.openai'].onboardingSkill, onboarding);
  assert.deepEqual(compatibility.mcpServers, { 'injectionator-vault': { url: 'https://labs.injectionator.com/mcp' } });
  assert.ok((await readFile(resolve(root, onboarding), 'utf8')).startsWith('---\nname: connect\n'));
  const marketplace = await json('.agents/plugins/marketplace.json');
  assert.equal(marketplace.plugins.find(p => p.name === 'n8r-surface').policy.authentication, 'ON_USE');
});
