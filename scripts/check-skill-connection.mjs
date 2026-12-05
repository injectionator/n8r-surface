// Native metadata rehearsal only: no inference, login, research or live MCP call.
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { Rpc } from './skill-acceptance/rpc.mjs';

const version = execFileSync('codex', ['--version'], { encoding: 'utf8' }).trim();
assert.equal(version, 'codex-cli 0.166.0', 'Re-establish evidence before using a different Codex version');
const temporary = await mkdtemp(join(tmpdir(), 'n8r-connection-check-'));
try {
  for (const format of ['portable', 'compatibility']) {
    const root = join(temporary, format), plugin = join(root, 'plugins/n8r-surface');
    const home = join(root, 'home'), codexHome = join(home, '.codex');
    await mkdir(codexHome, { recursive: true });
    await cp(resolve('plugins/n8r-surface'), plugin, { recursive: true });
    if (format === 'compatibility') await rm(join(plugin, 'plugin.json'));
    const catalog = join(root, '.agents/plugins/marketplace.json');
    await mkdir(join(catalog, '..'), { recursive: true });
    await cp(resolve('.agents/plugins/marketplace.json'), catalog);
    const child = spawn('codex', ['app-server'], {
      cwd: root, env: { PATH: process.env.PATH, HOME: home, CODEX_HOME: codexHome },
      stdio: ['pipe', 'pipe', 'pipe']
    });
    const rpc = new Rpc(child, () => {}, async () => { throw Error('No automatic consent or approval'); });
    try {
      await rpc.request('initialize', { clientInfo: { name: 'n8r_connection_check', version: '1' }, capabilities: { experimentalApi: true } });
      rpc.notify('initialized');
      const { account } = await rpc.request('account/read', {});
      assert.equal(account, null, 'Must use an unsigned isolated profile');
      const installed = await rpc.request('plugin/install', { marketplacePath: catalog, pluginName: 'n8r-surface' });
      assert.equal(installed.authPolicy, 'ON_USE');
      assert.deepEqual(installed.appsNeedingAuth, []);
      const { plugin: loaded } = await rpc.request('plugin/read', { marketplacePath: catalog, pluginName: 'n8r-surface' });
      assert.equal(loaded.summary.installed, true);
      assert.equal(loaded.summary.enabled, true);
      assert.equal(loaded.summary.localVersion, '0.1.18-rc.2');
      assert.equal(loaded.summary.authPolicy, 'ON_USE');
      assert.deepEqual(loaded.mcpServers, ['injectionator-vault']);
      assert.equal(loaded.onboardingSkill?.name, 'n8r-surface:connect');
      assert.equal(loaded.onboardingSkill.enabled, true);
      assert.deepEqual(loaded.skills.map(s => s.name).sort(), ['n8r-surface:connect', 'n8r-surface:research']);
      assert.equal((await rpc.request('account/read', {})).account, null);
      console.log(`${format}: rc.2 installed without sign-in; setup skill and one library server loaded; auth ON_USE`);
    } finally { await rpc.close(); }
  }
  console.log(`${version}: metadata rehearsal passed; OAuth, live tools, desktop setup and human acceptance remain separate.`);
} finally { await rm(temporary, { recursive: true, force: true }); }
