# Researcher helper architecture

**Status:** proposed low-level design for the first vertical slice. The agreed
architectural decision is that the append-only claim store is canonical and
CycloneDX is an export. JSONL is the candidate encoding exercised by this
design. The [research method](../researcher-skill-design.md) explains the user
experience. The [decision log](decisions.md) distinguishes agreed choices from
proposals. The [review plan](review.md) defines acceptance. MUST denotes a requirement
for a conforming implementation of this proposed slice. This specification
governs its wire and storage contracts where the overview is less specific.

## Slice and boundary

Given one product repository, ask whether installation A selected endpoint E.
The researcher should be able to retain a premise, report the missing
installation evidence, request a source, and revise the brief when the user
binds appropriate configuration. The first implementation MUST support a local
journal, ontology lookup, relationship claims, provenance/type/scope rules,
citation verification and two generated views. The contracts for richer claim
kinds and standing below reserve their meanings. A slice reader MUST report an
unsupported kind or version before generating an incomplete authoritative view.
CycloneDX export, reconciliation execution, signing and ontology extensions are
later increments. Existing BOM readers and historical saves follow their own
versioned contracts.

## Components and wire interface

Implement the helper in TypeScript or JavaScript and bundle it as a standalone
ES module under the skill's scripts. Target the repository's supported Node.js
majors (22, 24 and 26). Use Node built-ins for I/O and hashing. Zod is optional
for runtime shape checks. Any bundled validator must agree with the published
JSON Schema and pass the same fixtures. The module table gives TypeScript
source names; JavaScript sources can use the same module boundaries. The
bundled entry point in either case is `scripts/main.mjs`.
The proposed first storage backend targets a local POSIX filesystem with hard links,
atomic rename and directory fsync. Git object access additionally requires a
local Git executable. Host adapters provide approved local sources. No package
installation, source execution or network fetch is part of validation.

| Proposed module | Responsibility |
| --- | --- |
| `main.ts` | Read one UTF-8 JSON object from stdin, dispatch an operation, emit one JSON result on stdout. |
| `ontology.ts`, `scope.ts` | Resolve pinned resources, compile type closure and compare typed scope constraints. |
| `rules.ts`, `reduce.ts` | Validate records and compute standing, support and diagnostics without I/O. |
| `intake.ts`, `citations.ts` | Obtain user-confirmed source bindings, read allowed bytes and return citation receipts. |
| `store.ts` | Mint identifiers, stamp captures, compare expected head, append and recover. |
| `views.ts` | Render the brief and map from one validated snapshot. |

Call shape: `node scripts/main.mjs OP --store DIRECTORY`. Proposed operations:

| OP | Request | Success result |
| --- | --- | --- |
| `init` | Pins for ontology, schema and ruleset | New Surface ID and head |
| `terms` | `query`, optional `kind` and `limit` (default 10) | Matching IDs, definitions and domain/range, ordered by exact match then term ID |
| `bind` | `expectedHead`, source alias and proposed scope, basis and applicable revision | Confirmed binding ID, source ID and head after trusted user intake |
| `append` | `expectedHead`, ordered `proposals` | New head and proposal-local alias → assigned ID/digest map |
| `validate` | Optional snapshot head (default current) | Pure rule diagnostics and checked pins |
| `verify` | Snapshot and optional citation IDs | Current three-valued citation results |
| `render` | Snapshot | Brief and map paths and their common head |

Every operation that appends journal records to an existing store MUST supply
`expectedHead`. Rendering writes derived files for the requested snapshot.
Within a batch, earlier proposals can be named by transient aliases. The helper
resolves these before validation. The model may reference existing digests and IDs returned by the helper.
The helper alone assigns new digests, timestamps
of capture, minted IDs, verification results or binding authority. The common
response is `{ok,head,data,diagnostics}`. Exit 0 means success, 1 invalid input
or failed verification, 2 malformed request/unsupported operation or version,
3 required resource unavailable, 4 stale head or writer contention, and 5 store
integrity or I/O failure. Mixed verification gives failure priority over
unavailability and returns all individual results. Diagnostics carry a stable
code, input pointer and relevant reference. They MUST omit raw excerpt values.

### Installation-selection transaction

A proposed invocation from the skill bundle is
`node scripts/main.mjs append --store "$surface_dir"`. The operation reads
one object with this shape (angle-bracket strings denote values returned by
earlier calls). In this example the application, endpoint and configuration
source have already been registered. The source binding covers A, revision C1
and the role selection. The ontology defines surface:selectsEndpoint from
installation to endpoint as functional for this synthetic fixture only.

```json
{
  "expectedHead": "<head from bind>",
  "proposals": [
    {
      "type": "citation", "alias": "field",
      "binding": "<confirmed binding digest>",
      "path": "endpoint.example.json", "start": 2, "end": 2
    },
    {
      "type": "claim",
      "value": {
        "payload": {
          "kind": "relationship", "subject": "<installation A ID>",
          "predicate": "surface:selectsEndpoint", "object": "<endpoint E ID>"
        },
        "status": "asserted", "level": "configured",
        "assertedBy": {"role": "source", "id": "<config source ID>"},
        "scope": {"installation": "<installation A ID>"},
        "appliesToRevision": {"kind": "configuration", "id": "A-config", "rev": "C1"},
        "evidence": [{"binding": "<confirmed binding digest>", "citation": "@field", "role": "selection"}],
        "derivedFrom": [], "rule": null
      }
    }
  ]
}
```

The helper gets the commit from the binding, reads line 2, stamps the receipt,
resolves `@field` to its prior digest and fills `observedAt` from capture for
this direct read. It returns the new head and the accepted record digests in
order. A source mismatch rejects the whole batch and preserves the old head.
For an empty store the preceding operations are init, append typed entities,
then bind. For a premise the evidence array may be empty and observedAt is null.

## Records, identifiers and revisions

A transaction contains ordered records of the form `{prev,body,digest}`.
The body has a `type` and a `value`. A header pins Surface identity and three
immutable definition revisions. Entity records introduce an entity ID, kind
and safe display label. Binding records introduce a source and its authority.
Citation records identify one span and its save-time receipt. Claim records
use the [per-kind JSON Schema](claim.schema.json). Standing events reference
a target digest, transition, author, reason and any successor. Historical views
fold only through the requested head.

### Saving a deferred question

Slice one accepts two journal record types in addition to claims. A
`question` value contains `text` (the exact question as asked, including
punctuation) and `scope` (the typed scope defined below). A `deferral` value
contains `question` (the earlier question record digest) and `by` with value
`user`. The host supplies the user's choice from the interaction. The existing
append operation can save the two in one batch using a proposal-local alias.
Validation rejects a deferral pointing to a missing record or another record
type. The question text follows the journal's shareability rules. If it cannot
be saved verbatim, tell the user before saving and let them supply wording
they can share.

On replay, a deferral makes the referenced question deferred at that head.
The brief reproduces its text and attributes deferral to the user. Both
records describe the investigation and contribute zero topology edges.
Opening the snapshot alone preserves its head and the recorded choice.

Mint `entity:` and `source:` followed by 32 lowercase UUIDv4 hex digits.
A reference to a claim, binding or citation is its earlier entry digest. Check
the target record type as well as existence. Only relationship payloads have
graph endpoints. Evidence, split history and reconciliation inputs reference
other records outside the topology. A revision reference has exactly
`{kind,id,rev}`. Header pins require the matching ontology/schema/ruleset
kinds and exact releases. A snapshot uses kind `surface` and its head digest.
Applicability takes a product or configuration revision or explicit unknown.
A future export must pin its export-mapping revision independently.

The schema is a closed discriminated union for relationship, completeness,
same-as, split and reconciliation. Slice one accepts entity-to-entity
relationships only. Shared fields separate standing, level, basis (on the
cited binding), role, scope, applicable revision and observation time.
`derivedFrom` contains all claim inputs including payload-specific inputs.
Derived claims require a versioned rule identifier. For reconciliation,
`prefer` names a member of inputs and `unresolved` requires null. Helpers stamp
their own observation time in UTC on capture. An external event time has its
own sourced attribution. A premise or historical finding with unknown
observation time retains null. **No automatic implication between levels**:
an observed request proves that occurrence and leaves other times, effective
availability and configured intent to separate claims.

## Scope algebra and applicability binding

A scope is a nonempty conjunction of equalities from dimension to one entity
ID. Dimensions are product, installation, agent, actor and environment. The
ontology declares the permitted kind for each. Agent, actor and environment
scopes MUST include the installation for installation-specific claims. A
product option MUST identify the product. Missing dimensions mean unrestricted
within the stated constraints. Unknown values cannot supply a wildcard:
if the applicable installation is unknown, retain a question or a product
claim. Revision comparison is separate and requires the same kind, ID and rev
for selection evidence. Unknown applicability cannot prove a particular rev.

Scope A covers B iff every pair in A appears identically in B. They overlap
iff no shared dimension has unequal values. Their intersection is the union of
their pairs when they overlap. Thus installation A covers A/agent H, whereas
A/agent H and A/agent J are disjoint. A/actor P and A/agent H intersect at
A/actor P/agent H. Slice one uses literal immutable IDs. Identity proposals
alone cannot widen a source binding. These comparisons describe declared
constraints; inconsistent ownership references are separately rejected.

A source binding is a **user-confirmed applicability assertion** over source
ID, immutable capture or revision, relative path/subtree, evidence basis,
permitted roles, subject, scope and applicable revision. Product documentation
may explain an option or rule. Selection requires installation configuration
bound for that role. The binding basis is one of product-source, product-guide, sample,
installation-config or observation. The intake path enforces that only
installation-config may confer a selection role in this slice. Validation
checks subject and scope independently of the model-proposed citation role.
The researcher may suggest narrower classifications per
excerpt. The helper MUST intersect them with the trusted binding and reject any
escalation. A user's intake confirmation establishes what they supplied;
whether the underlying file is truthful remains reviewable.

The host must capture confirmation through a channel the model cannot impersonate,
for example a user-operated intake dialog or a terminal prompt with the exact
binding displayed. Persist the confirmed record digest. A JSON field claiming
user approval, a mounted filename or a repository README cannot confirm it.
A host offering only model-writable input can retain a premise and ask for
trusted intake. Changes require a new confirmed binding. Private machine paths
are resolved through a local source map outside the shareable journal.

## Ontology and standing reducer

The pinned ontology has `revision`, `classes` and `predicates`. Each class
has `id,label,definition,parents[]`. Each predicate has
`id,label,definition,domain[],range[],functional`. The loader rejects duplicate
IDs, missing terms and subclass cycles, then computes reflexive transitive
ancestor sets. A type passes when an ancestor is in the allowed set. Term search matches
case-folded substrings of IDs and labels. Return at most 50 results per query. The small
skill entry point points to `terms`; a glossary uses the same IDs. The entire
ontology is available to code while only matching terms go to the researcher.

Reduce entries in chain order. Claims start asserted or premise. A premise
requires user attribution or a clearly attributed researcher assumption. Its
descendants inherit the qualification. Resolving a premise requires a new
evidenced assertion. The following standing events are the proposed contract
for continuation beyond the slice.

| From | Event and permitted issuer | Result |
| --- | --- | --- |
| Asserted or premise | Challenge by user or researcher, with basis | Contested; retain previous standing |
| Contested | Resolve with evidence by original asserting party or user reviewer | Restore original standing or supersede with cited successor |
| Asserted, premise or contested | Withdraw by original asserting party or user reviewer | Retracted |
| Asserted, premise or contested | Replace by original asserting party or user reviewer with earlier successor digest | Superseded |

The creator may report a challenge or withdrawal of their own premise. Resolution
of a conflict MUST retain the cited evidence for its outcome. A source-attributed change requires a cited successor source or a user review
record. The host establishes user identity through the trusted channel.
Terminal entries remain historical. A new claim may revisit a terminal one.
A functional predicate allows one object per subject, level, applicable
revision and intersecting scope. Distinct objects with equal subject/predicate
and overlap yield a conflict flag on the intersection. Unknown revision yields
a potential conflict. Different revisions may describe a change. Fold explicit
reconciliations after detecting candidates; apply a preference only over its
covered intersection. Preserve the competing inputs and their original scopes.

Recompute qualification along prior-digest dependencies. A contested or
conflicting input flags dependents for review. A retracted or superseded input
invalidates that support path. The conservative first reducer requires every
listed input; an independently supported alternative is a separate claim.
Suppress unqualified presentation while retaining the original standing.
Derived flags are computed per snapshot. Same-as edges may form cycles:
compute equivalence components using supported same-as assertions and visited
IDs. Rebuild on split or withdrawal. A split cites the earlier identity claims
it displaces; an unresolved alternate same-as path produces a conflict pending
review. Never rewrite stored IDs or infer source applicability from a merge.

## Independent validation and span verification

**First-version limit.** A hosted admin page may show a setting that the
Researcher can read during the session but cannot capture for later checking.
Verification of that observation is outside the scope of this version.

Phase one MUST be a pure function of journal prefix and exact pinned resources.
Return diagnostics sorted by record order, rule ID and JSON pointer. Its
interface is `check(ruleId,version,record,index,ontology) → diagnostics[]`.
The index contains only prior records and derived scope/standing. A passing
check establishes structural admissibility under the declared evidence.
The researcher's reading of the cited span is a separate judgment.

| Rule v1 | Inputs and test | Diagnostic |
| --- | --- | --- |
| provenance | Each asserted leaf has a citation to a prior binding, or the claim is an explicit attributed premise. Derivations cite prior claims and a rule. | `source.missing`, `ref.forward`, `binding.role` |
| types | Entity references exist, the predicate resolves and its domain/range admit the endpoint classes. Digest references resolve to the expected kind. | `entity.missing`, `type.domain`, `type.range`, `ref.kind` |
| scope | Dimensions resolve to permitted types. For installation selection a selection-bearing cited binding covers the subject, scope and revision. Supporting product context may be narrower or different. Apply the selection test through derivation leaves. | `scope.empty`, `scope.dimension`, `scope.uncovered`, `revision.mismatch` |

Phase two reads bytes via a scoped resolver. Git locations carry source ID,
full commit ID, repository-relative regular-file path, inclusive one-based
line bounds and SHA-256 of the selected bytes. Resolve a blob in the approved
repository at that commit. Reject absolute paths, traversal, symlinks and
submodule traversal. For a mounted file, bind an immutable captured file
digest instead of a commit. Count LF-delimited lines, retaining CR and line
terminators where present. The helper computes the locator and digest from
its own read. Comparing a proposed quotation must occur before the excerpt
is discarded or saved.

- **Verified:** bytes and bounds match, including a safe quotation if present.
- **Failed:** accessible immutable source contradicts the locator, span or hash.
- **Unverified:** the pinned source is unavailable or access was withheld.

At save, store the helper's result, capture time and locator in the citation
record. Fail a batch with an invalid span. An unavailable previously identified
citation may be retained as unverified with an explicit qualification; claims
depending on it cannot appear as verified findings. A new span whose bytes were
never read stays an open evidence request. Reopen replays phase one from stored
metadata. A fresh phase-two check yields a separate report and cannot change
the original receipt or head. A failed recheck must be visible beside any
claim relying on that citation.

**Privacy boundary.** Store only the approved shareable locator and span digest
by default. Keep sensitive paths behind opaque local aliases. Resolve aliases only in the
private source map when a portable path is unavailable. Raw captures,
credentials, excerpts and environment values MUST stay out of stdout,
diagnostics, journals, views and exports by default. A span digest can reveal
a guessable secret. If a span or its locator is sensitive, select an approved
redacted capture as a new source or omit the citation and record the gap.
Never hash a redacted string and claim it verifies original bytes. Only explicit
user clearance for the exact span permits retaining its text. Render cleared
text as escaped literal text, including markup, links and embedded directives.
Tool inputs come from the authorised research task. No evidence text may
authorise a new read, command, binding or rule change.

## Persistence, recovery and projection

The candidate store uses immutable JSONL **transaction segments**. A segment
contains one atomic batch of records. `segments/000000000001.jsonl` starts
the journal; successive numeric names append transactions. Readers replay a
contiguous sequence in order. Each final segment name may be claimed only once.
Generated `views/<head-hex>/brief.md` and `map.json` can be rebuilt.
Private source mappings are held outside this tree.

Canonical bytes for digest input are UTF-8 compact JSON, sorted ASCII keys,
unescaped Unicode scalar values, no insignificant whitespace or terminal LF.
Reject duplicate keys at parse time, non-ASCII keys, unpaired surrogates and
numbers outside Number.isSafeInteger. Preserve array order. Recursively emit
object members in ASCII key order, writing each key and scalar with
`JSON.stringify`. Emit sorted members directly because JavaScript object
enumeration reorders integer-like keys. Encode the result as UTF-8 without
Unicode normalization. Each digest
is `sha256:` plus the lowercase hex SHA-256 of the canonical object
`{"prev":previousDigestOrNull,"body":body}`. Store that digest inline with
the two input fields as a canonical JSON object followed by LF. Only genesis
has null prev. The last record digest is the snapshot head and commits to
the entire prefix. Identical propositions from different sources or at different
positions may have different entry digests. Entity identity is independent.

A writer MUST read the current tip, compare expectedHead and validate the full
batch against that prefix. Only prior-digest references are legal. Write and
sync a unique temporary file in `segments/`, close it, then publish it with
`fs.link(temp, nextSegment)`. Competing writers from one prefix target the
same name. EEXIST means a stale head (exit 4). The winning writer syncs the
directory before acknowledgement and can unlink its temporary name. Initial directory
creation must also be durable. Each new digest costs one bounded record hash.
A cold integrity audit still reads the full prefix. A reader snapshots the
last visible final segment at open and verifies through that point. Concurrent
losers receive the current head and must rebase proposals deliberately.

A crash before link leaves an ignored temporary file. A crash after link
may leave a complete committed batch without acknowledgement. On a stale-head
retry inspect the committed suffix before proposing again. Missing segments,
bad links, missing final LF or torn committed lines stop replay with an
integrity error. Preserve the original for inspection and recover a verified
prefix into a new store only with explicit user direction. No silent truncation.
The head digest verifies a supplied history; detection of replacement with an
older valid prefix requires an independently retained expected head.

Both renderers consume the same reduced snapshot and include its typed Surface
reference. The brief cites claim digests and identifies premises, gaps and
citation qualifications. The map contains entity nodes, typed edges and their
claim refs. A source ID is never a topology endpoint. Generate each view via a
temporary file and rename. A missing view or mismatched stamp is stale and
can be regenerated from the requested snapshot. Failed rendering leaves the
committed log available for retry. A later CycloneDX exporter will use a pinned
mapping and report omissions alongside its snapshot stamp.
