// Optional public release check. No credentials, install operations or research inputs.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const endpoint = 'https://labs.injectionator.com/releases/n8r-surface.json';
const unavailable = () => ({ state: 'unavailable' });
function version(value, stable = false) {
  if (typeof value !== 'string' || value.length > 80) return null;
  const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/.exec(value);
  if (!match || (stable && match[4])) return null;
  const core = match.slice(1, 4).map(Number), pre = match[4]?.split('.') ?? [];
  if (!core.every(Number.isSafeInteger) || pre.some(x => /^\d+$/.test(x) && (x.length > 1 && x.startsWith('0') || !Number.isSafeInteger(Number(x))))) return null;
  return { core, pre };
}
function compare(a, b) {
  for (let i = 0; i < 3; i++) if (a.core[i] !== b.core[i]) return Math.sign(a.core[i] - b.core[i]);
  if (!a.pre.length || !b.pre.length) return a.pre.length ? -1 : b.pre.length ? 1 : 0;
  for (let i = 0; i < Math.max(a.pre.length, b.pre.length); i++) {
    if (a.pre[i] === undefined) return -1; if (b.pre[i] === undefined) return 1;
    const x = a.pre[i], y = b.pre[i]; if (x === y) continue;
    const xn = /^\d+$/.test(x), yn = /^\d+$/.test(y);
    return xn && yn ? Math.sign(Number(x) - Number(y)) : xn ? -1 : yn ? 1 : x < y ? -1 : 1;
  }
  return 0;
}
function approvedLink(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && !url.search && !url.port &&
      (['injectionator.com', 'labs.injectionator.com'].includes(url.hostname) || url.hostname === 'github.com' && /^\/injectionator\/n8r-surface(?:\/|$)/.test(url.pathname));
  } catch { return false; }
}
export function compareRelease(installed, published) {
  try {
    const ip = version(installed.pluginVersion), ir = version(installed.researcherVersion);
    const pp = version(published.plugin.version, true), pr = version(published.skills.research.version, true), min = version(published.vaultProtocol.minResearcherVersion, true);
    if (!ip || !ir || !pp || !pr || !min || published.schema !== 'n8r.skill-release/1' || published.plugin.name !== 'n8r-surface' || published.vaultProtocol.major !== 1 || !/^[a-f0-9]{40}$/.test(published.plugin.sourceCommit) || !Number.isFinite(Date.parse(published.publishedAt)) || !approvedLink(published.plugin.installUrl) || !approvedLink(published.releaseNotesUrl) || !Array.isArray(published.changes) || published.changes.length > 10 || published.changes.some(x => typeof x !== 'string' || x.length > 300) || Buffer.byteLength(JSON.stringify(published)) > 32768) return unavailable();
    const state = compare(ip, pp) > 0 || compare(ir, pr) > 0 ? 'candidate' : compare(ir, min) < 0 ? 'feature-update-required' : compare(ip, pp) < 0 || compare(ir, pr) < 0 ? 'update-available' : 'current';
    return { state, pluginVersion: published.plugin.version, researcherVersion: published.skills.research.version, changes: published.changes, releaseNotesUrl: published.releaseNotesUrl, installUrl: published.plugin.installUrl };
  } catch { return unavailable(); }
}

export async function checkReleaseStatus({ installed, url = endpoint, fetchImpl = globalThis.fetch, signal, timeoutMs = 5000 }) {
  if (url !== endpoint || !Number.isFinite(timeoutMs) || timeoutMs <= 0 || timeoutMs > 5000 || signal?.aborted) return unavailable();
  const controller = new AbortController();
  const combined = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
  let reader, abortListener;
  const deadline = setTimeout(() => controller.abort(), timeoutMs);
  const aborted = new Promise((_, reject) => { abortListener = () => reject(new Error('Release status unavailable.')); combined.addEventListener('abort', abortListener, { once: true }); });
  const operation = async () => {
    const response = await fetchImpl(url, { credentials: 'omit', redirect: 'error', signal: combined, headers: { Accept: 'application/json' } });
    if (!response.ok || !response.body) return unavailable();
    reader = response.body.getReader(); let size = 0; const chunks = [];
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      size += value.byteLength; if (size > 32768) return unavailable(); chunks.push(value);
    }
    return compareRelease(installed, JSON.parse(Buffer.concat(chunks).toString('utf8')));
  };
  try { return await Promise.race([operation(), aborted]); }
  catch { return unavailable(); }
  finally { clearTimeout(deadline); combined.removeEventListener('abort', abortListener); reader?.cancel().catch(() => {}); controller.abort(); }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length > 2) { process.stderr.write('Usage: node release-status.mjs\n'); process.exitCode = 2; }
  else {
    try {
      const plugin = JSON.parse(await readFile(new URL('../../../plugin.json', import.meta.url), 'utf8'));
      const skill = await readFile(new URL('../SKILL.md', import.meta.url), 'utf8');
      const researcherVersion = /^  version: "([^"]+)"$/m.exec(skill)?.[1];
      process.stdout.write(JSON.stringify(await checkReleaseStatus({ installed: { pluginVersion: plugin.version, researcherVersion } })) + '\n');
    } catch { process.stdout.write(JSON.stringify(unavailable()) + '\n'); }
  }
}
