---
name: connect
description: Use when someone wants to connect, skip, check, reconnect or disconnect the optional Injectionator Labs reference library for n8r-surface. Also use for plugin setup. Does not configure access to research targets or start an investigation.
license: CC-BY-4.0
metadata:
  author: AI Surface Model contributors
  version: "0.1.18-rc.2"
---

# Set up the optional Labs library

Help the user choose and verify the optional reference connection. Identify this
candidate as `n8r-surface:connect 0.1.18-rc.2`. Read the bundled
[connection guide](../research/references/labs-vault.md) for the shared privacy,
reference-use, quota and update rules. This setup does not start research, create
a local workspace, save files or run the release check.

## Offer the useful choice

Explain briefly: “The Labs library supplies reference architectures and research
guides. You can connect it now, or skip it and research your own sources without
a Labs account.” Follow an existing choice immediately. Otherwise offer Connect or
Skip once. Say “no Labs account is required”; the host’s own sign-in/model access
is separate. Skipping ends setup with a useful next action: describe a system or
share a source with Researcher. Do not repeat the connection offer in every turn.

## Connect through the current host

The plugin bundles one connection named `injectionator-vault`, using
`https://labs.injectionator.com/mcp` and OAuth. The user should not need to enter
the server URL, install Node or run terminal commands to connect it in a host
that supports the bundled connection. This is a remote library reader; no local
MCP server needs starting.

1. Check the host's available connection controls and tools first. Reuse the
   bundled connection, or an already authorized connection to that same endpoint;
   do not add a duplicate. Tool names may have a host-specific prefix.
2. If authorization is needed and the user chose Connect, use the host's supported
   connection/OAuth action. The user completes Injectionator sign-in or sign-up
   and consent in the host/browser. Website sign-in alone is insufficient.
   Never ask for passwords, cookies, tokens, provider keys or Clerk admin keys.
   Do not run an authorization URL in a shell or extract credentials.
3. If this host cannot load or authorize the bundled server, explain the exact
   missing capability. Link to the [connection page](https://labs.injectionator.com/vault/connect)
   for current availability. Do not invent UI controls or claim all Codex,
   ChatGPT, Claude or browser hosts work alike. Offer independent research.
4. Once tools are available, call `list_vault` with bounded pagination. Select a
   relevant entry locally and call `read_vault` with its ID, the listed exact
   version and one advertised format. For a connection check, one document is
   enough; explain the shared allowance before reading registered content.
   Send only catalog pagination or reference identifiers/version/format, never
   the user's question, sources, local paths or saved Surface.
5. Report what actually worked: library endpoint, document ID/version/format and
   whether the read was public or registered. Only a successful registered read
   establishes registered access. Tools listed, a public read or completed login
   alone do not. Ask for the intended reference if none is evident; do not spend
   a registered slot on an arbitrary demonstration.

## Recover or disconnect

For unavailable/declined authorization, continue with independent research. For
HTTP 429, report a retry time only if returned; use existing material and do not
poll or switch routes. For expired or denied authorization, offer the same host's
reconnection flow, without changing account permissions.

For Disconnect, use available host controls to remove/revoke the library
authorization when the user requests it. If removal only disables a connection,
say so: token revocation is a separate result that needs its own confirmation.
Website sign-out does not revoke the host. Retain local research and previously
downloaded references; disconnecting cannot recall copies. State what was done,
what was verified and anything the user still needs to complete in their host.
