# Shared research method export candidate

The exporter packages the existing Researcher guidance for a read-only consumer
that can retrieve named parts. It adds a small delivery adapter; it does not run
research, connect an account, download or execute a helper, or publish a release.
Related to [issue #127](https://github.com/injectionator/n8r-surface/issues/127).

## Prepare and inspect an export

Use Node 22, 24 or 26 and Git from this checkout. The destination must be a new
directory whose parent exists. This operation reads only the enumerated shared
guidance/licence files and writes the new output; it makes no network requests.

```sh
node scripts/export-research-method.mjs . "$(git rev-parse HEAD)" review-candidate /tmp/method-review
```

Expected: exit 0 and “Exported candidate method; public helper download Blocked.”
An existing destination, invalid release or different source commit fails before
writing. No production export or helper inventory is accepted by this candidate.
Use a separate unused destination when repeating. Inspect `manifest.json` and the
four Markdown parts there. Keep private results outside this public repository.

`n8r.research-export/1` names the exact source commit and dirty state, release,
compatibility, required host capabilities, parts and source-file byte inventories,
and licences/notices. Every file/part has its exact byte length and SHA-256.
The consumer adds its separate reference-library identity and delivery policy;
the export never knows a user's source, objective, local path or skill inventory.

Core includes the skill entry and first-use/skeleton guidance; evidence includes
model meanings, discovery and instance-first guidance; persistence includes the
current save guide, checked companions and synthetic BOM structure; continuation
includes working notes and the current-state overview. Shared source bytes are
verbatim. The explicit adapter maps relative links to parts, selects one active
procedure and explains a verified packaged executable versus installed-script
command prefix. Workspace setup and legacy conversion are outside this bounded
export; their links do not authorize guessing an absent procedure.

Parts are capped at 128 KiB before consumer transport overhead. Consumers must
also bound their encoded response: a tool that sends both text and structured
content duplicates the part. Invalid/missing parts, asset inventories or notices
must never become production current. A dirty source is identified for review,
not a releasable source. Hashes establish byte agreement, not research quality.

The candidate skill identity is 0.1.18-rc.3. No stable release descriptor changes.
The installed skill and export both require the existing helper's additive
[checked companions](../../plugins/n8r-surface/skills/research/references/checked-revisions.md).
This does not establish a released compatibility pair or extend standalone CLI
save acceptance. Candidate-version guards follow the canonical skill identity.

## Evidence and remaining gates

4 December 2026: exact-source and licence equality, bounded export, changed source
identity, selector and overwrite refusal passed offline on Node 24.22.2. The
candidate helper is deliberately blocked, with no advertised executable asset.
The initial full suite caught the old canonical version guard; its candidate
integration points were updated and the rerun passed (261 pass, two opt-in cases
skipped). These are component checks, not desktop research or human acceptance.

Before release, verify exact method/helper/skill pairs, clean no-skill/no-Node
source research and checked saves, fresh-chat and cross-route continuation,
coexistence, Skip, mismatch and disconnect on the named client. Developer ID
signing, notarization, immutable public assets and download origin/redirect checks
remain separate release gates. A PATH-only simulation is not a clean no-Node host.

Unpublished progress draft: the existing research procedure can now be exported
as inspectable, byte-checked parts with attribution. No helper download or new
supported client is available from this candidate.
