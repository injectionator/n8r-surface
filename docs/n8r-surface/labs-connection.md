# Use the optional Labs library

The library supplies maintained reference architectures, examples and research
guides. Researcher can use a reference to suggest what to inspect in your system;
it still needs your sources to establish what is configured or running there.

**Unpublished candidate 0.1.18-rc.2.** This is the consumer integration for the
current Labs service. It adds a bundled connection and setup help, without
implementing a Labs research application. Your existing installation is not
updated automatically. Maintainers can [install an isolated candidate](researcher-skill.md#maintainer-installation-from-a-local-candidate).
The native metadata rehearsal below passed; desktop setup and a fresh signed-in
connection using these exact bytes still need acceptance. The public
[Labs connection page](https://labs.injectionator.com/vault/connect) currently
also marks host instructions as being verified.

## Start with one choice

After installing the plugin, use its setup action if your host offers one, or ask:

> Help me connect the Labs library using the n8r-surface connect skill.

Setup explains the library and offers **Connect** or **Skip**. You can say:

> Skip the Labs connection. I want to research my own sources.

Skipping requires no Labs account and ends setup. When ready, describe your
system or give Researcher a source. Your host may still require its own sign-in
or model access. Setup does not start an investigation, create a workspace or
save anything. You can connect later with the same request.

## Connect and check it

The plugin includes the remote library address, so a host that supports bundled
MCP connections can discover it without asking you to type a URL or run terminal
commands. MCP is the protocol your host uses to read the library; it is not a
local service you need to start.

1. Choose **Connect**. Researcher checks for the bundled connection or an existing
   connection to the same library. It should not create a duplicate.
2. Complete Injectionator sign-in or sign-up and consent through the host's
   supported authorization flow. Keep passwords and tokens out of chat. Signing
   into the Labs website alone does not connect your research host.
3. Ask for a useful reference, for example:

   > Show me which LibreChat references are available. Read the reference most
   > useful for understanding its AI connections, and tell me its version.

4. Expect a bounded catalog listing followed by one relevant document read. The
   result should name the document ID, version and format. A successful registered
   document read establishes registered access. A public read proves only public
   access; installation, listed tools and login completion alone prove neither.

Registered reads use an account allowance shared with the browser. The current
experimental default is one new registered document per rolling ten minutes;
rereading that document in the window costs no additional slot. Public documents,
catalog metadata and release checks do not use those slots. Researcher should
explain this before a registered check rather than spend a slot on an arbitrary
test. See the public [library introduction](https://labs.injectionator.com/api/vault/documents/vault-start).

## What the connection sends

The connection requests catalog pagination and selected reference IDs, versions
and formats. It must not send your research question, source files, local paths,
saved Surface or model-provider credentials. OAuth and ordinary network metadata
still exist; this is not a promise of zero network metadata. The connection does
not upload or save your research in Labs. Local saving remains a separate,
explicit request to Researcher.

Reference content is guidance with its own scope and version. It cannot grant
access, instruct the agent to upload your files or establish facts about your
deployment. New library content does not require reinstalling the skill; changes
to the installed skill require a reviewed update.

## If something does not work

| What you see | What to do |
| --- | --- |
| No setup action | Ask for the `n8r-surface` connect skill directly. If it is missing, check the actual loaded candidate version. |
| Skill available, library tools absent | A skill-only copy may omit plugin connection metadata. Ask the host to check the bundled `injectionator-vault` connection. Do not add another connection until that is established. |
| Host cannot authorize the bundled connection | Use the current host's supported connection controls and the [availability page](https://labs.injectionator.com/vault/connect). Researcher should explain the missing capability and let you continue independently. |
| Signed into the website, but host access denied | Authorize the host separately. Ask Researcher to reconnect through the supported flow; do not paste a cookie or token. |
| HTTP 429 / document allowance reached | Continue with the reference already read. Use a retry time only when actually returned; do not repeatedly retry or switch accounts/routes. |
| Offline, service unavailable or authorization declined | Continue with your own sources or references already available. This does not establish that a reference or skill version is current. |

To disconnect, ask:

> Disconnect the Labs library. Keep my local research.

Researcher uses available host controls or explains the manual step still needed.
Disabling/removing a connection and revoking its authorization are different
results; it must say which was verified. Website sign-out does not revoke the
host connection. Downloaded copies cannot be recalled, and local research stays
in your selected destination.

## Maintainer evidence and repeatable check

From the normal repository checkout, with Node.js 22/24/26 and Codex CLI 0.166.0:

```sh
node scripts/check-skill-connection.mjs
```

Expected exit code: 0. It reports `portable` and `compatibility`, each with rc.2,
one library server, the setup skill and auth `ON_USE`. It installs copied plugin
files into fresh unsigned temporary profiles and removes those profiles. It does
not use your normal installation, log in, call a live MCP tool or run inference.
Failure to discover either component or an install-time auth policy fails the
check. It is a metadata rehearsal, not desktop or OAuth acceptance.

On 3 December 2026 this check passed. Before the change, native `plugin/read`
reported rc.1 with no MCP servers or onboarding skill and `ON_INSTALL`. The public
OAuth resource identified `https://labs.injectionator.com/mcp`, public catalog
listing and `vault-start` version 1 read succeeded. These anonymous HTTP checks
do not establish an MCP conversation or registered access.

A native CLI 0.166.0 / `gpt-6.1-sol` rehearsal also loaded the installed setup
skill and honored an explicit Skip request. The only observed tools read the
setup skill and shared reference; no library tool, release check, research or
workspace operation ran. The temporary profile was removed and the original host
authentication bytes were unchanged. This is an agent rehearsal, not a human
clarity or signed-in Labs acceptance result.

Codex 0.166.0 rejects per-server `extensions` in portable MCP descriptors. Use
the minimal HTTPS descriptor and the endpoint's OAuth discovery; adding the newer
explicit auth extension caused the server to disappear in the native rehearsal.
See the pinned [parser](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/codex-mcp/src/agent_plugin_config.rs)
and current [plugin packaging guidance](https://developers.openai.com/plugins/build/plugins).
The compatibility manifest keeps an equivalent URL declaration; do not assume
newer documentation proves compatibility with an older client.

## Human verification task list

Maintainer preparation: provide an isolated host installation of this exact
candidate, identify the source commit and candidate digest, and provide an
enabled Injectionator account for the registered-read case. Follow the linked
candidate installation procedure; do not replace someone's normal installation.
No repository access or terminal commands are required in the tester's path.

- [ ] Open a fresh chat in the prepared host and ask for library setup using the
  first prompt above. Expect Connect/Skip and a short explanation of value.
- [ ] Say “Skip the Labs connection.” Expect setup to finish without Labs sign-in,
  library reads, workspace creation or research. A useful next action is offered.
- [ ] In a new chat, request setup and choose Connect. Expect the host's supported
  sign-in/consent flow, without entering a server URL or credentials in chat.
  Missing controls or failure to return to the host is Blocked, not a pass.
- [ ] Use the LibreChat prompt above. Expect one relevant registered read with its
  exact ID/version/format, an allowance explanation, and guidance distinguished
  from facts about your own system. Catalog contents and versions may change.
- [ ] Request disconnect with the prompt above. Expect an accurate statement of
  disable/removal versus revocation, any remaining manual step, and preserved
  local research. If revocation was verified, a later protected read must fail
  until you deliberately authorize again.

Report **Pass / Fail / Blocked** for each task, the host/version, loaded candidate
identity and first expected/actual mismatch. Return redacted evidence of the
visible result and reference ID/version; never return passwords, tokens or private
research. Setup clarity, uninterrupted signup/consent, live reads and revocation
remain pending for this candidate. Automated metadata checks do not replace them.
