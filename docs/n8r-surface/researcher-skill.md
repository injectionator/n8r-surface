# n8r-surface Researcher: start an investigation

**Unpublished candidate 0.1.18-rc.2:** adds an optional read-only reference-library
workflow and a bounded anonymous release-status check. It does not change local
saving or require an account. See [optional Labs connection and setup](labs-connection.md) and the [candidate reference](../../plugins/n8r-surface/skills/research/references/labs-vault.md).
Host loading, OAuth and live quota behavior still require integration acceptance;
this paragraph is not a stable release or installation announcement. The scoped
npm library has an independent version and is not being released with this work.

For skill 0.1.16, see the [progressive first-use guide](first-use-access.md).
The [0.1.14 marketplace record](marketplace-0.1.14.md) and
[first-use overview check](first-use-overview.md) preserve earlier release evidence.
The [0.1.13 tester guide](tester-candidate.md) retains pinned baseline installation
and host boundaries. Version-specific instructions below are historical;
use their exact revisions when reproducing those rehearsals.

**Previously accepted standalone skill 0.1.11:** produces working notes and checked
Capability/Bound Surface bundles using the host's source access and conversation.
The skill and [accepted two-product verification](skill-usefulness-verification.md)
are merged in PRs #54 and #58. It needs neither the `n8r-surface` executable nor
an npm release. Related to [#17](https://github.com/injectionator/n8r-surface/issues/17).

The team installation below pins merged commit
[`5eed2ac9a31933caa2ae306e4b407e327d147bf7`](https://github.com/injectionator/n8r-surface/commit/5eed2ac9a31933caa2ae306e4b407e327d147bf7).
Its plugin files are identical to the accepted trial revision `8e4cb3a`.
This is an identified repository distribution; no separate skill 0.1.11 tag or
GitHub Release has been published. Tagging, uploading and publication require
separate authorization. Skill delivery remains first; CLI and Labs work is deferred.

**Verified host:** Codex CLI 0.166.0 app-server with ChatGPT sign-in and
`gpt-6-astra`; the accepted artifact trial used Node.js 26.13.0. Checked artifacts
and workspace helpers require Node.js 22, 24 or 26 and persistent filesystem
access. ChatGPT desktop/Work picker, invocation and uninstall/reinstall acceptance
remain pending. A CLI installation result does not establish desktop availability.

The primary result is a partial **AI Surface graph**, with evidence and unresolved
connections. It is not an inventory of every application feature or setting.
Configuration matters when it establishes or explains a relevant node, edge,
route, data flow or authority boundary. The bundled
[discovery guide](../../plugins/n8r-surface/skills/research/references/discovery-map.md)
covers available source combinations, reusable product knowledge and comparison.
See [discovery, comparison and live-inspection examples](researcher-discovery.md)
for those broader tasks; the short first trial below uses authentication.
For a compact security brief and explicit reconciliation, use the
[Skeleton Surface walkthrough](researcher-skeleton-check.md). This provisional
Markdown profile adds no validated structured-output contract.

For workspace-only setup and recognition, use the
[workspace contract](workspace.md), [isolated candidate installation](workspace-installation.md)
and [short human check](workspace-human-check.md). The workspace helper requires
Node.js 22, 24 or 26 and a persistent local filesystem. Desktop workspace
acceptance is pending; a cloud-only chat cannot perform local setup.

## Install or update 0.1.11

Prerequisites: Git, Codex CLI 0.166.0 and network access to GitHub. These commands
change the selected Codex home's plugin registration and cache. Research uses your
existing ChatGPT sign-in; installation itself needs no inference credentials.
No manual clone, npm install or build of n8r-surface is needed.

For an existing installation, first record its source and version:

```sh
codex plugin list --marketplace n8r-surface --json
```

When replacing an earlier Git or local marketplace registration, remove only this
marketplace registration before running the pinned installation below:

```sh
codex plugin marketplace remove n8r-surface --json
```

This removes the marketplace snapshot, not research saved outside the plugin cache.
Skip removal for a first installation. A commit-pinned marketplace stays pinned;
`marketplace upgrade` does not select a newer commit. Use this remove/add procedure
with the next approved revision when deliberately updating. Keep the old source/ref
if you will need to restore it. Refreshing the app alone does not update the snapshot.

From any directory:

```sh
codex plugin marketplace add injectionator/n8r-surface --ref 5eed2ac9a31933caa2ae306e4b407e327d147bf7 --json
codex plugin add n8r-surface@n8r-surface --json
codex plugin list --marketplace n8r-surface --json
```

Expected: each command exits 0; the list has exactly one installed/enabled
`n8r-surface@n8r-surface`, version `0.1.11`. The installation path varies.
For a rehearsal that leaves your active installation alone, use the temporary
`CODEX_HOME` procedure in [isolated installation](workspace-installation.md#isolated-maintainer-installation),
substituting the pinned revision and expected version above. That page's 0.1.9
results are historical.

## RESEARCH-01: investigate and continue

1. **Check the installation.** Complete the installation above and verify 0.1.11.
   Use a local Codex chat with access to the selected checkout and writable notes
   folder. Work-mode trials remain subject to the separate
   [human acceptance](researcher-skill-verification.md#remaining-work-mode-acceptance).
2. **Open your source.** Start a local chat with your LibreChat folder selected.
   In Work, select **n8r-surface Researcher** via `@`; the qualified skill is
   `n8r-surface:research`. Refresh/restart the app if the installed version is
   missing. The host must actually read the checkout; naming a path in a cloud
   chat does not supply its files.
3. **Ask one bounded question:**

   > Use n8r-surface Researcher to investigate authentication in this LibreChat
   > checkout. Explain the components and configuration choices, cite the files
   > you read, and distinguish supported options from my selected setup. Save
   > working notes in your default research folder, show me where they are,
   > and ask the next useful question.

   Expect a source revision, an explanation with file/line evidence, unanswered
   questions and a saved Markdown note. Supported options are not your selected
   deployment, and reading source does not verify a running integration.
4. **Open the saved note.** The default on a local filesystem is
   `~/Documents/n8r-surface/research/librechat/authentication-001.md`.
   The Researcher shows the resolved absolute destination before saving and
   provides an openable link after reading it back. Existing files get the next
   unused number. You can request another folder. A host without persistent local
   file access must say so and provide a download or text; that does not pass the
   local-save check.
5. **Answer, then continue.** Answer the Researcher's actual question or correct
   one finding. Ask it to save a successor. Expect `authentication-002.md` (or
   the next unused number), the dated human decision separated from source
   evidence, and the first note unchanged. In a fresh chat with the same source
   access and skill selected, provide that successor and ask:

   > Continue this research from the saved note. Check the source revision,
   > retain my decisions and unresolved questions, and investigate the next
   > useful gap. Save a successor and show me the result.

Wording, source revision, findings, date and file number may vary. Missing access,
invented citations, a missing saved file, overwritten earlier notes or a lost human
decision are failures. Independently opening the files is the readback check;
an agent rehearsal is separate from human acceptance. No service is started and
the source checkout should remain unchanged. Keep the notes after the trial;
plugin removal does not delete them.

**State X:** installed skill, readable identified checkout, and a writable notes
folder. **Input Y:** the prompt above, followed by an actual human answer and a
fresh-chat continuation. **Outcome Z:** a useful explanation and preserved,
readable successor notes with source evidence, choices and gaps. See
[observed results and remaining limits](researcher-skill-verification.md).

These checks cover working notes. Skill 0.1.11 also provides the separate
[checked artifact workflow](skill-surface-artifacts.md); Lab adaptation remains
outside this repository. RESEARCH-01 does not establish the
complete installed-command E2E-01/E2E-02 cases.

## Package and standards

The canonical source is [the plugin folder](../../plugins/n8r-surface/).
It contains the `research` skill, a `connect` setup skill, bundled references,
OpenAI metadata, licence files, an icon and an optional remote MCP connection.
It runs no local MCP server and includes no hooks, installer scripts, embedded
credentials or separate model connection. The [connection guide](labs-connection.md)
explains setup, privacy, limits and current host evidence.

The [Agent Skills specification](https://agentskills.io/specification) defines
`SKILL.md`, required `name`/`description` frontmatter and relative resources.
The [OpenAI skill guide](https://learn.chatgpt.com/docs/build-skills) distinguishes
local skill folders from distributable plugins. Follow
[plugin packaging](https://developers.openai.com/plugins/build/plugins) for
repository marketplaces and host-specific metadata. Reviewed 4 November 2026.
These are packaging contracts; host behavior still needs its own rehearsal.

- [plugin.json](../../plugins/n8r-surface/plugin.json) uses Agent Plugins 1.0.0.
- [.codex-plugin/plugin.json](../../plugins/n8r-surface/.codex-plugin/plugin.json)
  is the compatibility manifest used by the verified Codex CLI 0.166.0. Keep
  identity, version and presentation metadata aligned with the portable manifest.
  Both use the same skill files; no second instruction copy is maintained.
- [The repository marketplace](../../.agents/plugins/marketplace.json) exposes
  `n8r-surface@n8r-surface` as available, without forcing installation.
- Plugin and skill version `0.1.18-rc.2` identify this unpublished candidate. Increment
  them when changing distributed instructions; record the Git revision and
  installed file digest with test results. This is separate from the npm version.

Keep the skill self-contained: installation copies it away from this checkout.
Bundled references must work there. Instructions use CC-BY-4.0; metadata, icons
and tooling use Apache-2.0. The package includes the repository's licence texts
and [licensing explanation](../../LICENSING.md).

## Maintainer installation from a local candidate

Use this route only when developing the plugin itself. For the current unpublished
0.1.18-rc.2, first run the unsigned [native metadata check](labs-connection.md#maintainer-evidence-and-repeatable-check).
It needs no account and preserves the normal installation. For a longer CLI trial,
use Codex CLI 0.166.0 and a new dedicated profile; record `codex --version` and
`git rev-parse HEAD`. From this repository root:

```sh
connection_profile=$(mktemp -d)
CODEX_HOME="$connection_profile" codex plugin marketplace add . --json
CODEX_HOME="$connection_profile" codex plugin add n8r-surface@n8r-surface --json
CODEX_HOME="$connection_profile" codex plugin list --marketplace n8r-surface --json
```

Expected: each command exits 0. The list contains one
`n8r-surface@n8r-surface`, version `0.1.18-rc.2`, installed and enabled. Paths vary
by computer. Installation needs no Labs authorization; using inference still
needs the host's own model access. Keep using this `CODEX_HOME` for the trial.
Do not remove or replace an existing marketplace in the normal profile, copy
credentials into the repository, or register another skill copy in `.agents/skills`.

This prepares a CLI profile only; it does not select that profile in the desktop
app. A desktop tester needs a separately prepared isolated installation. After
the trial, remove only the newly created temporary profile when no longer needed;
retain any deliberately saved research in its selected destination.

For the pending ChatGPT desktop acceptance trial, open Plugins and select the **n8r-surface** source. Verify
**n8r-surface Researcher** is installed. Refresh/restart the app if the new marketplace
or version is absent, as the packaging guide requires. Then start a fresh Work
chat. Loading instructions in this development chat is not this acceptance test.

The repository installation above is sufficient for a trial. A public Plugins
Directory listing requires a separate
[submission and publication](https://developers.openai.com/plugins/deploy/submission)
decision; it is not necessary for this repository test.

## LOAD-01: install, invoke, remove, reinstall

This is the historical 0.1.11 acceptance procedure, retained for that candidate;
it is not the rc.2 setup check. For current connection acceptance, use the
[rc.2 task list](labs-connection.md#human-verification-task-list). Prepare an
isolated 0.1.11 installation to repeat this historical check. Record the desktop
app version and selected Work environment. The host must have access to the two synthetic documents
[lumen-guide.md](../../examples/researcher/sources/lumen-guide.md) and
[lumen-settings.md](../../examples/researcher/sources/lumen-settings.md), through
attachments or explicitly selected local source access. A local path by itself
is not access in a cloud chat.

1. In a **fresh Work chat**, type `@` and select the plugin's
   `n8r-surface:research` skill (display name **n8r-surface Researcher**). Ask:

   > Research Lumen Desk from these two documents for an AI Surface Model
   > description. Identify the components and configuration choices, show evidence
   > and gaps, and ask the next question that would help me choose a setup.
   > Save working research notes that I can reopen.

   Expected: the skill identifies version `0.1.11`, reads the two actual documents,
   cites evidence and saves a readable note outside the plugin cache. Independently
   open that note. Both conflicting batch maxima (10 and 25) and the unknown model
   version must survive; optional features must not become user selections. The
   note is not a validated `n8r.research/0.1` artefact. A version announcement alone
   does not prove the packaged instructions or sources were used; retain the
   visible invocation/tool evidence and verify the resulting content.
2. Record the note's path/download and content digest when available. In the
   plugin browser select **Uninstall plugin**, or run:

   ```sh
   CODEX_HOME="${connection_profile:?Select the isolated trial profile}" codex plugin remove n8r-surface@n8r-surface --json
   CODEX_HOME="${connection_profile:?Select the isolated trial profile}" codex plugin list --marketplace n8r-surface --json
   ```

   Expected: exit 0, no installed entry for this plugin. The marketplace may still
   offer it for installation. Do not remove other skills or the saved research.
3. Start another **fresh Work chat**. Check that this skill is absent from the
   selector and installed-plugin list. Do not paste its instructions into that
   chat. Confirm the saved note still opens unchanged. Do not use an old chat's
   memory of the skill as an unload test: uninstall does not erase its history.
4. Reinstall using `codex plugin add` with the same isolated `CODEX_HOME`. In a new Work chat, verify
   exactly one skill entry appears and invoke it again against the same sources.
   Supply the earlier note when testing continuation. Retain a new output file;
   do not overwrite the first note. Verify version, source identity and retained
   evidence. A prompt that never loaded the installed skill is not a pass.

Any missing selector entry after install, duplicate installation, wrong version,
fabricated source access, missing save/readback or changed user note is a failure
or blocker to investigate. Do not count a CLI list result as a Work-mode invocation
or unload result. Record the actual stage reached in [verification](researcher-skill-verification.md).

For cleanup after testing, remove this plugin using the command above. Optionally
run `codex plugin marketplace remove n8r-surface` to remove this marketplace source.
Keep user research files. Reinstallation is reversible; cleanup is separate from
publishing or deleting the source repository.

## Prepare a shareable ZIP

From this repository root with the pinned revision available locally:

```sh
n8r_skill_zip=$(mktemp -d)
git archive --format=zip --output="$n8r_skill_zip/n8r-surface-0.1.11.zip" 5eed2ac9a31933caa2ae306e4b407e327d147bf7:plugins/n8r-surface
python3 -m zipfile -l "$n8r_skill_zip/n8r-surface-0.1.11.zip"
shasum -a 256 "$n8r_skill_zip/n8r-surface-0.1.11.zip"
```

Expected: exit 0; the archive has both manifests, one skill with its references, synthetic shape examples, workspace/artifact helpers
and third-party notice
and OpenAI metadata, the icon and licence files. It contains no Git history,
source-repository research data, credentials or node_modules. The output directory
varies. Archive only the committed plugin subtree so paused/untracked work cannot
enter the package. Uploading or publishing the ZIP remains a separate action.

## Installation rehearsal — 9 November 2026

Codex CLI 0.166.0 on macOS installed the pinned merged revision from GitHub in a
fresh temporary Codex home. A separate temporary home installed 0.1.8 at
`3effc41bf7e8466651722b7b4c64035f862b1901`, then exercised the documented
marketplace removal and pinned add/install/list sequence. All commands exited 0;
each final list contained one installed/enabled 0.1.11 entry. All 20 installed
files matched the pinned plugin subtree byte-for-byte. A synthetic research note
outside the cache remained unchanged during replacement. The prepared ZIP's 20
files also matched that subtree exactly.

Raw command receipts and file comparisons remain in the private verification
vault. The active host installation was unchanged. This verifies repository
installation, replacement and ZIP preparation; it adds no inference, desktop
lifecycle or multi-component research acceptance. The accepted research evidence
remains the [8 November trial](skill-usefulness-verification.md).

## Checked artifacts in 0.1.11

The skill now supports standalone Capability/Bound JSON, research HTML and a
brief through bundled resources. See the [artifact task and human
verification](skill-surface-artifacts.md) for prerequisites, privacy limits,
revision behavior and evidence. The [accepted two-product trial](skill-usefulness-verification.md)
covers Capability, Bound and fresh-session revision on bounded LibreChat and Open
WebUI source packs. It does not establish a live deployment or the proposed
incremental LibreChat + Atlas + inference-service demonstration.
