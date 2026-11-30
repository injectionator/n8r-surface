# Saved investigation filesystem

**Status:** proposed storage example spanning R2–R4, with cleanup metadata for R7.
See the [release boundaries](../researcher-release-plan.md); none of this store is
required by read-only R1. The populated
[synthetic fixture](../../../examples/researcher-claim-store/README.md) is authored
example data, not output from an implemented helper or a real investigation.
Its hashes and references are checked independently. Field layouts below complete
the proposed record contract; they do not establish a released storage format.

## What lives where

```text
private-workspace/
  housekeeping.json                 # local warning settings and snooze
  source-map.json                   # private source aliases and host locations
  captures/                         # approved immutable evidence, when needed
  investigations/
    staging/
      resources/
        ontology.json               # exact revision, taxonomy included
        claim.schema.json           # exact pinned schema bytes
        ruleset.json                # rule inventory and revision
      segments/
        000000000001.jsonl           # header and entities
        000000000002.jsonl           # first discovery
        000000000003.jsonl           # later discovery
        000000000004.jsonl           # question and user deferral
      views/
        <earlier-head-hex>/
          brief.md
          map.json
          manifest.json
        <current-head-hex>/
          brief.md
          map.json
          manifest.json
```

The fixture puts harmless synthetic captures under `sources/` beside
`investigation/`; real captures and private source mappings remain outside the
Surface store. Its example source map uses relative paths only to make the
fixture portable. No real machine paths or credentials belong in the store.
A saved Surface reference identifies the investigation directory and a typed
snapshot `{kind:"surface",id,rev}`. The journal header supplies `id`; the
requested head supplies `rev`. Opening only the directory selects its last
verified committed head. The fixture's `snapshots.json` is reading assistance,
not an authoritative head file.

| Material | Authority and retention |
| --- | --- |
| `segments/` | Canonical journal and claim graph. Preserve every committed segment. |
| `resources/` | Immutable pinned definitions required to interpret that journal. Preserve them with the store. |
| Private source map and captures | Needed for permitted source readback; preserve during routine cleanup. Sharing the store does not include them. |
| `views/` | Requested, rebuildable projections stamped with a snapshot. Deletion requires a preview and user confirmation. |
| Workspace housekeeping settings | Local preferences; independent of the claim history. |

The ontology's `classes[].parents` is its taxonomy. A separate taxonomy file is
unnecessary. Its predicates define permitted endpoints. `scopeDimensions` maps
scope names to permitted classes; the example exercises installation scope only.
The journal supplies the knowledge graph; topology comes from reducing its
claims. A ruleset resource identifies the exact rule inventory. The fixture
contains declarative descriptions only: future executable rule implementations
must resolve the pinned revision, or fail as unsupported. Having a JSON file
with the same revision string does not supply an executable validator.

On `init`, copy exact approved resources into the new store and record their
relative paths, typed revisions and SHA-256 byte digests in the header. Reject
mismatching bytes on reopen. Never silently substitute newer definitions. The
bounded store contract keeps pins fixed for the lifetime of a store; changing definitions
requires explicit successor adoption in the increment that needs the new
resources. Keep original stores unchanged and account for mapping losses;
a general migration facility remains deferred. Offline validation requires
both the pinned resources and the matching helper rule implementation.

## Record bodies in the example

All entries use the architecture's `{prev,body,digest}` envelope and canonical
encoding. Digests reference earlier entries, never the same or a future entry.
These are proposed layouts for the non-claim records; claim values use the
[published draft schema](claim.schema.json).

| `body.type` | `body.value` fields and meaning |
| --- | --- |
| `header` | `surface`, helper `createdAt`, `pins` keyed by ontology/schema/ruleset. Each pin has `revision`, store-relative `path` and file-byte `digest`. Genesis only. |
| `entity` | Helper-minted `id`, ontology class `kind`, approved display `label`. |
| `binding` | `source`, opaque `alias`, immutable file `capture` digest, safe relative `path`, `basis`, allowed `roles`, `subject`, `scope`, `appliesToRevision`, `confirmedBy` and `confirmedAt`. The confirmed fields come from trusted intake; serialized attribution is not itself authority. |
| `citation` | Earlier `binding`, its `source`, `locator` and historical `receipt`. The capture locator has `kind`, whole-file `capture`, safe `path`, inclusive `start`/`end` and exact-byte `spanDigest`. The receipt has helper `result` and `capturedAt`. A Git locator instead carries its full immutable `commit`. |
| `discovery` | Helper `at`, earlier `claims` found in this iteration and explicit `replacements`. Each replacement has `prior`, `current` and `reason`. |
| `question` | Exact user-approved `text` and typed `scope`. |
| `deferral` | Earlier `question` digest and `by:"user"`. |

The bounded store contract's binding intake supports immutable local captures and Git
sources. A Git binding substitutes `commit` for `capture`; it still retains
its safe path restriction. Capture digests identify whole files; span digests
identify only the cited lines. Raw source bytes are outside the journal.

### Discovery and replacement

A discovery closes the claim batch for an iteration. Its `claims` lists newly
published findings, including premises, in journal order. Every published claim
belongs to exactly one discovery. Append a discovery in the same transaction as
its claims; reject incomplete publication. Helper UTC time marks discovery,
while claim applicability still refers to the relevant configuration or product
revision. Saving a question, rendering, verifying or cleaning does not advance
last discovery time.

A replacement must reference a currently active prior claim and a new claim in
this discovery. For this bounded contract, both must be relationships with identical
subject, predicate, scope and level; the new object or applicability can differ.
Reject missing, already replaced, duplicate or incompatible targets. Use
`configuration-change` for new configuration evidence and `correction` for a
revised reading of earlier evidence. Retain both claims, their individual
provenance and the replacement reason. No implicit replacement follows from a
predicate being functional. Conflicting active findings remain visible with a
diagnostic until explicitly resolved. A new member in a nonfunctional
relationship adds an edge; it does not erase other members. General removal
and changing non-relationship findings need a later contract and are unsupported
in this bounded contract.

Replay through the requested head, adding discovery claims and applying only
its explicit replacements. Unexamined claims keep their earlier evidence and
time. A question or a deferral adds no edge. The current map does not claim to
reconstruct deployment history between discoveries.

## Follow the populated files

Open the [fixture guide](../../../examples/researcher-claim-store/README.md).
It links every file without requiring an installed skill.

1. Inspect the header, taxonomy, schema and ruleset pins. Follow the installation
   and endpoint IDs to the entity records.
2. Read `sources/config-c1.json`: line 2 selects synthetic endpoint E1. Its
   binding covers installation A, configuration C1 and the selection role.
   The citation hashes that exact line, including LF. The configured claim
   cites both binding and citation. This says nothing about reachability or use.
3. Follow the first discovery to the earlier view. It shows A selecting E1 and
   a user-premise HR registration. The brief links back to both claim digests.
4. Read C2 and the next discovery: its replacement changes only the selection
   to E2. The HR premise remains; the earlier snapshot still selects E1.
5. Read the final question and deferral. The current brief retains the exact
   wording and user attribution. The saved head includes the deferral, but last
   discovery time remains Thursday at 14:18 UTC.
6. Remove source access in a future candidate. Offline replay should retain
   the same head and stored receipts. A new citation check reports unverified
   without rewriting either. Removing a required resource instead blocks
   validation. These are distinct outcomes.

The checked-in views represent explicit requests after the two saves. Ordinary
research and saving do not produce them. Each view directory includes a generated
manifest containing its typed snapshot and file-byte hashes. An edited or unknown
file is protected from routine cleanup; it cannot be assumed rebuildable. A
renderer encountering such a directory must preserve it and report the conflict,
or write to a user-selected new destination. It must not overwrite a user edit.
