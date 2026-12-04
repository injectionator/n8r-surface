# Packaged Surface helper candidate

The candidate packages the existing installed-skill helper and Node runtime into
one macOS arm64 executable. It saves an already investigated Surface locally;
it does not investigate sources, call an AI service or install a background service.
Nothing here announces a released download or establishes desktop acceptance.

## Contract

`check`, `read`, `save` and `reconcile` call the same validators, store and views
as `skills/research/scripts/surface.mjs`. A save still creates the four original
outputs and `manifest.json`. Existing manifests and predecessor bytes are preserved.
The experimental product CLI is not embedded.

The additive command is:

```text
surface-helper inventory DIRECTORY PROVENANCE_JSON
```

It checks the existing save, creates `provenance.json` and `revision.json` without
overwriting either name, then reads everything back. Failure leaves a partial
save; do not claim a complete inventoried save, remove earlier research or retry
by overwriting companions. Diagnose the failure and retain the original files.
The read API is `readSurfaceRevisionInventory(directory)` in
[src/skill-revision-inventory.ts](../../src/skill-revision-inventory.ts).
Existing `read` checks the original save; use the inventory API to check companions.

Provenance has exactly these fields. The values below are synthetic identities,
not usable release digests:

```json
{
  "schema": "n8r.research-provenance/1",
  "method": {"version": "example-1", "digest": "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"},
  "helper": {"version": "example-1", "digest": "sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"},
  "profile": "n8r.surface/1",
  "references": []
}
```

`method` and `helper` identify the exact active versions and digests; references
contain reviewed published HTTPS origins and their SHA-256 digests, never private
research paths, credentials or request parameters. Each reference has exactly
`origin` and `digest`. Empty references means no published references were used.
Inventory does not establish that a self-reported provenance is true.

`revision.json` uses `n8r.vault-revision/1`: a revision label taken from the original
directory name, `bom` containing `serialNumber`, `version` and exact byte `digest`,
and `files` containing the SHA-256 digests of `surface.cdx.json`, `surface.html`,
`brief.md`, `investigation.md`, `manifest.json` and `provenance.json`. Labels and
versions are bounded tokens. The directory may move without rewriting its label.
All six files, BOM identity, original manifest and provenance structure are checked
on inventory readback. Revision inventory is an integrity root, not a signature;
a party able to rewrite all files can also replace the inventory.
No vault root, research upload, adoption or migration is required.

## Maintainer preparation

Start in a normal clean Surface checkout with dependencies installed. Build with
the exact Node 24.22.2 darwin-arm64 runtime in [helper-build.json](../../helper-build.json).
Node 22/24/26 remain script runtimes; they are not interchangeable SEA build inputs.
The runtime binary digest was compared to the official archive whose checksum is
in [Node's published checksum list](https://nodejs.org/dist/v24.22.2/SHASUMS256.txt).
The build does not download tooling, acquire credentials or access research.

```sh
mkdir -p .local/helper-candidates
helper_runtime=$(command -v node)
node scripts/build-helper.mjs "$helper_runtime" .local/helper-candidates/try-1
```

Expect exit 0 and a JSON report with source commit/digest, dirty-source status,
runtime/toolchain identity, exact compressed/executable digests and measured bounds.
An occupied output directory is refused. Unsigned output must not be launched.
Local dirty-source builds are explicitly unreleasable; release mode rejects dirty
or unidentified source and currently rejects every build because distribution is
not established. `helper-build.json` is toolchain identity, not a download manifest.

The build bundles the entry and JSON schemas with esbuild as CommonJS for Node
SEA. `isSea()` selects the same entry explicitly; filesystem ESM entry detection
is used only by the script. Code cache and startup snapshots are disabled;
`execArgvExtension: none` prevents user environment/CLI execution-argument extension.
See [Node's SEA instructions](https://nodejs.org/download/release/v24.22.2/docs/api/single-executable-applications.html).
Only a fresh copied runtime has its obsolete signature removed before injection.
No source runtime is modified and no OS security settings are changed.

For specifically authorized private tests, add `--local-ad-hoc` to the build
command. This signs the new executable before packaging and computes all digests
over those final candidate bytes. The default remains unsigned.
A local ad-hoc signature is permitted only for specifically authorized private
native tests. It uses no signing account and is not Developer ID signing,
notarization or approval to distribute. Signing/notarization must precede final
release digests, and normal quarantined launch still requires separate acceptance.
Never disable quarantine, Gatekeeper or other protections to run a candidate.

The package contains only `surface-helper`, project licences, embedded dependency
notices, Node's full licence/notices and `build.json`. The verifier consumes a
separately reviewed inventory, exact package length/SHA-256, executable SHA-256
and bounded uncompressed size. It rejects unexpected/duplicate members, paths,
links, executable licence files, unsupported architecture, changed digests and
occupied/unsafe staging. The staging parent must already exist, belong to the
current user and deny group/other writes. Permission changes use the descriptor
whose bytes were verified. This assumes the user controls that parent; it does
not defend against a hostile process with the same user privileges after return.
The verifier never executes package content. Its fixed ceilings
are 128 MiB compressed and 256 MiB expanded; candidate inventories have tighter
measured limits. Distribution bounds and minimum tested OS stay unset until the
final release/launch checks establish them.

## Human verification task

The maintainer prepares one private **PR-126-tests** folder in the tester's
Documents folder. It contains the already verified/signed `surface-helper`,
`reviewed.cdx.json`, `provenance.json`, a checked `previous` revision, an `example`
folder and `START-HERE.html`. Include licences/notices and put technical evidence
under `maintainer`. These are supplied files, not filenames the tester must invent.
Use a successor input matching the supplied predecessor; preserve earlier research.
Keep private inputs and generated outputs out of commits and public reports.

Rehearse these commands in a separate maintainer directory before handoff. Leave
the tester's `saved-surface` destination uncreated. The tester does no building,
signing, fixture assembly or searching through repository output folders.

1. Open **START-HERE.html** in the supplied folder. It links the example map,
   brief and journal, and contains all steps and expected results.
2. In Terminal, enter the folder once:

   ```sh
   cd "$HOME/Documents/PR-126-tests"
   ```

3. Check the supplied input:

   ```sh
   ./surface-helper check reviewed.cdx.json
   ```

   Expect exit 0 and `status: checked`. The prepared PR-126 replay has 14
   relationships and 49 entries.
4. Save a fresh copy using its supplied predecessor:

   ```sh
   ./surface-helper save reviewed.cdx.json saved-surface previous
   ```

   Expect exit 0, `status: saved-and-read-back` and a new `saved-surface` folder.
5. Add and check the revision companions:

   ```sh
   ./surface-helper inventory saved-surface provenance.json
   ```

   Expect exit 0 and `status: inventoried-and-read-back`.
6. Read it back and open the new views:

   ```sh
   ./surface-helper read saved-surface > readback.json
   open saved-surface/brief.md saved-surface/surface.html saved-surface/investigation.md
   ```

   Expect exit 0 and a new `readback.json` file containing the checked result;
   the large technical output stays out of the terminal. Then open the brief, map
   and journal. Check navigation, objective, evidence and gaps against the example.
   This replays earlier research and does not claim new findings.

Stop on an unexpected result and report the step/output; do not delete or overwrite
files to force a pass. An occupied destination is correctly refused. The known
`punycode` deprecation warning can accompany a successful operation.

Return Pass / Fail / Blocked with your observations and client/OS identity. Missing
files, broken navigation or changed originals are Fail; unavailable prerequisites
are Blocked. Share paths privately. The maintainer independently checks every
manifest/inventory digest and unchanged inputs/predecessors. Retain the test folder
for review; cleanup is optional afterwards.

This current-Mac check establishes local operation/usability. No-Node acceptance
requires a genuinely clean Apple Silicon host with no separately installed or
discoverable Node/npm. Hiding PATH on a development machine is insufficient.

## Evidence and remaining gates

The first private unsigned candidate built on macOS 27.2.1 build 26B131, Apple
Silicon arm64, Node 24.22.2. Its archive was 39,771,276 bytes, executable
122,471,156 bytes and expanded archive 122,679,296 bytes. Those measurements
identify that unsigned build only; source edits and signatures change final bytes.
A private locally ad-hoc signed candidate also launched and passed 32 focused
native/script/build checks. Replaying 15 earlier saved research revisions produced
new local files, with 76 originals independently checked unchanged; this is not
new research discovery. One native read took 0.68 seconds with 119,947,264-byte
maximum resident memory on that development host. This is one observation, not a
performance guarantee. Browser policy blocked the local HTML preview; actual
visual/link usability and human acceptance remain unverified. Review found and
regression tests corrected bounded-read, archive/staging and partial-status gaps.
Final identities and updated checks are recorded in the task issue/PR.

Focused machine checks cover companion readback/refusal, bounded archive
verification and existing immutable-save regressions. Native parity is opt-in:

```sh
SURFACE_HELPER_EXECUTABLE=/absolute/path/to/authorized-signed-helper \
  node --test tests/packaged-helper.test.mjs
```

That test compares actual executable/script check/read/save/reconcile outputs,
occupied outputs and edited-predecessor refusal. Without the environment variable
it is explicitly skipped. `SURFACE_HELPER_BUILD_INTEGRATION=1` additionally builds
and locally signs a candidate; use it only within specific signing authorization
and on the pinned build host/runtime. Ordinary test suites do not sign binaries.

Clean no-Node launch/save, exact desktop build, genuine research-quality evidence,
link usability/human acceptance, minimum OS range, Developer ID signing,
notarization and immutable versioned distribution remain separate gates. Direct
native fixture tests establish none of those outcomes. No release or deployment
is authorized by a green build.
