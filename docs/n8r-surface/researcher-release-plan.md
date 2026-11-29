# Researcher incremental release plan

**Planning baseline: 29 November 2026.** Authorised scope is this release plan,
issue creation and updates to draft PR #100. Product implementation has not
started. Release numbers, dates, review readiness, merge and publication require
separate decisions. The [design](researcher-skill-design.md) remains the
architectural destination; this plan governs delivery boundaries.

## Approach and release rule

Deliver useful questions in increments: first understand collected data, then
preserve explainable findings, strengthen installation evidence, compare
discoveries, interpret workflows and exchange selected results. Storage cleanup
has its own increment. Each release includes the minimum supporting code and an
installed-product demonstration of its outcome. Completing internal modules is
insufficient acceptance. Do not make a complete ontology or future claim engine
a prerequisite for a bounded useful question.

Alternatives considered were building the whole foundation before releasing,
and extending BOM-authority research indefinitely. The former delays user value;
the latter risks implementing the same research semantics twice. The selected
approach starts with read-only introspection on existing saves, then introduces
one canonical claim store for new investigations. Historical BOM saves retain
their original contracts. No automatic conversion or parallel authoritative
sidecar is implied.

## Increment map

R labels identify outcome increments, not package versions or mandatory release
trains. The order below is preferred; dependencies permit earlier delivery of
independent outcomes.

| Increment and issue | User-visible outcome | Required dependencies | Initial status |
| --- | --- | --- | --- |
| R1 — [Understand this Surface](https://github.com/injectionator/n8r-surface/issues/91) | Explain taxonomy, component kinds and relationship meanings using the supplied data. | Supported shared reader/renderer baseline; bounded versioned vocabulary. | Planned; implementation unstarted. |
| R2 — [Save an explainable investigation](https://github.com/injectionator/n8r-surface/issues/117) | Recover findings, premises and exact deferred questions in a fresh session. | R1. | Backlog. |
| R3 — [Establish installation selections](https://github.com/injectionator/n8r-surface/issues/118) | Distinguish product options from a selection established for this installation. | R2; independently exercised trusted applicability intake. | Backlog. |
| R4 — [Explain changes](https://github.com/injectionator/n8r-surface/issues/119) | Compare discoveries and reproduce earlier answers without losing unexamined findings. | R2; R3 only when asserting installation findings. | Backlog. |
| R5 — [Explain a bounded workflow](https://github.com/injectionator/n8r-surface/issues/120) | Trace one agent-to-tool path and its unresolved conditions. | R3; bounded resolution rules and vocabulary additions. | Backlog. |
| R6 — [Share a selected result](https://github.com/injectionator/n8r-surface/issues/121) | Export a selected snapshot with explicit scope and mapping losses. | R2; versioned export mapping. R3–R5 optional. | Backlog. |
| R7 — [Clean generated views safely](https://github.com/injectionator/n8r-surface/issues/122) | Review exact reclaimable files and remove approved rebuildable views. | R2 usage reporting; authenticated confirmation for the exact deletion plan. | Backlog. |

Issue #91 already owns supplied-Surface reading and reporting. Its existing
acceptance remains; the vocabulary checks extend it. [#89](https://github.com/injectionator/n8r-surface/issues/89)
can supply samples without becoming a dependency on a complete collection.
[#98](https://github.com/injectionator/n8r-surface/issues/98) remains a separate
lab-derived reference proposal, not a prerequisite for synthetic release proof.

## R1: understand this Surface

Bundle a deliberately bounded, immutable vocabulary with definitions, taxonomy
parents and directed predicates. Explain recorded classifications and suggest
mappings from legacy data without claiming those suggestions were saved facts.
Use actual component identifiers as examples. Unknown or unmatched concepts stay
explicitly unclassified. Do not invent a historical ontology pin. The small
endpoint-selection fixture in PR #100 demonstrates a contract, not a finished
production vocabulary.

Reuse the shared supported reader and visual/report path. Reading preserves input
bytes and revision; write only requested reports. No claim-store construction,
new canonical sidecar, installation-intake mechanism or deletion is required.
An unavailable vocabulary yields an actionable limit rather than guessed terms.

## R2: save and reopen explainable research

Introduce the minimum canonical append-only journal for new investigations,
with stable entities, exact ontology/schema/ruleset resources, typed/scoped
relationships, attributed premises, open questions and durable deferrals. Support
bounded sourced product findings with their necessary provenance and immutable
source receipts. A product source cannot establish an installation selection. R2 planning must
define the product-only source registration/receipt subset explicitly; the later
installation-binding example must not be populated with counterfeit user approval.
If that subset is not yet supported, retain a qualified premise/open question
rather than presenting a sourced assertion without its required provenance.
Include deterministic structural validation, atomic persistence, integrity checks,
current snapshot reduction and explicitly requested brief/map outputs.

Save/reopen, qualifications and pins belong together: a store that cannot recover
its meaning is not a useful release. Reject unsupported kinds before rendering.
Retain the historical receipt separately from any fresh citation recheck. Missing
original source access must not erase recorded findings or imply current
verification. Missing required definition bytes blocks validation.

Measure managed file count, logical bytes and age, with configurable warnings and
local reminder preferences. Preserve all research and evidence. Deletion and
cleanup preview operations belong to R7. R2 needs enough discovery metadata to
show the last exploration time; explicit replacement/comparison behavior is R4.
Keep definition pins fixed; migration is deferred.

## R3: establish installation selections

Start by identifying and exercising the intended host's trusted intake boundary.
A user-operated surface must authenticate exact source applicability; model-written
approval fields, receipt files or a TTY flag do not establish consent. This is an
early feasibility task within R3, not a prerequisite for R1/R2.

Then add installation evidence bindings, scope/revision checks and selection
validation over immutable captures or committed Git blobs. Reuse and extend R2's
citation receipts with explicit verified/failed/unverified readback. Byte matching
establishes the cited text; its meaning still needs review. If trusted intake is
unavailable, report Blocked, retain premises and product findings, and leave the
issue open. Do not weaken evidence rules to meet a release date.

## R4: explain changes between discoveries

Add explicit replacements/corrections, historical snapshot selection and a
comparison explaining which claims and supporting evidence changed. Update only
the examined subject/relationship/scope. Preserve unexamined findings and their
times. R2 already preserves append-only history; R4 exposes useful historical
comparison. Demonstrate with supported product findings or qualified premises
without waiting for R3, or require R3 for installation assertions.

## R5: explain one agent-to-tool workflow

Choose one product/version and one path. Add only the terms and resolution rules
needed to distinguish assignment, effective availability and observed use. Link
derivations to inputs and exact rules. Require completeness evidence for absence
inferred from a list. Explain the conditional path and unresolved overrides,
permissions or identity mappings. Configuration alone never proves invocation or
success. Runtime collection, policy engines and assurance scoring remain separate.

## R6: share selected results

Extend R2's basic requested views with explicit content selection, relevant
ontology/schema extracts and a bounded CycloneDX inventory/dependency mapping.
Stamp outputs with snapshot and mapping identity and report omissions. Keep
private source maps and excluded data out. Export does not grant access to the
private investigation or change its head. Existing BOM-authority saves remain
readable under their own contracts; importing them requires explicit provenance
and loss accounting. Named-consumer compatibility requires its own exercised proof.

## R7: reclaim generated output space

Extend R2 usage reporting with exact immutable cleanup previews and authenticated
user confirmation scoped to the selected plan. Reuse an R3 adapter only after
proving it supports deletion approval. Select unchanged complete generated view
sets with valid manifests; coordinate with rendering and refuse stale plans.
Protect journal, required resources, evidence, edited and unknown files. Report
partial failures and remaining threshold warnings. Age and quota do not authorise
deletion. Unavailable trusted approval leaves usage reporting usable and deletion
blocked. See the [housekeeping contract](researcher-architecture/housekeeping.md).

## Acceptance tasks for each increment

These are future acceptance criteria, not observed results. Full prerequisites,
mechanical cases and human tasks are in the linked issues. Use the installed
candidate in the named supported host and synthetic disposable inputs. The tester
starts a fresh chat; the maintainer supplies exact attachment/open instructions.

| Increment | Copyable interaction and exercised case | Expected visible result and independent readback |
| --- | --- | --- |
| R1 | Open a supported Surface. “What kinds of things are in this Surface? Explain the taxonomy and how these components relate, using examples from this file.” Then ask which classifications are recorded, suggested or unknown. | Readable visual/report, named vocabulary revision, definitions/subtypes/direction tied to real input IDs. Unmatched concept stays unclassified. Input hash/revision unchanged; no canonical sidecar. |
| R2 | With a synthetic endpoint product guide, ask which endpoints it supports and whether A selected one. Ask “Which endpoint did installation A select?” then “Skip that question for now and save the Surface.” Request brief/map. Fresh chat: “Reopen this Surface.” | Product finding supported; selection unknown/premise. Exact deferred question and user attribution survive with same head, pins and discovery time. Read records and both outputs. Usage reporting deletes nothing. |
| R3 | “Which endpoint did installation A select, and what evidence establishes that?” Try guide only, config bound to B, wrong revision, then matching config bound to A through trusted intake. | Only the last supports a configured selection. Inspect citation and claim. Missing source yields unverified fresh check; changed span fails. Earlier receipt/head remains unchanged. |
| R4 | Record E1 then explicitly replace it with E2 in the same scope. “Compare this discovery with the previous one. What changed, what supports it, and what did we leave unexamined?” | Current E2 and historical E1, linked replacement reason/evidence; unrelated registration retains its finding/time. Compare both saved heads and requested views. |
| R5 | “Can this agent request this HR tool, through which client, and what remains unproved?” Supply unresolved override, then complete scoped resolution; try absence from a partial list. | Traceable assignment/client path. Unknown override prevents effective claim; complete resolution supports it. Partial list cannot prove absence; execution remains unproved. Read derivation/rule references. |
| R6 | “Export the selected snapshot as a brief and CycloneDX inventory. Include the relevant definitions and tell me what was omitted.” | Open outputs, stamps and omission report. Inspect excluded details/private aliases are absent; canonical head unchanged. Validate bounded mapping separately from consumer compatibility. |
| R7 | “Show storage usage and preview which generated views I could remove.” Decline first, then approve a fresh exact plan through trusted intake; also change a candidate after preview. | Preview/decline deletes nothing. Approval removes only eligible selected views; changed candidate refused. Compare inventories and protected files; inspect remaining warnings. |

Before implementation, attempt each task through the installed baseline and
record the actual gap or unavailable prerequisite. Repeat the same task after
implementation and independently open/read back its outputs. Record source commit,
package/skill/resource revisions and digests, host/runtime, prompts, heads and
output references. Commands and exit codes belong in a tester's path only when
that command is itself under test; exact host/command instructions must be supplied
before the implementation PR is handed back.

Human report: **Pass / Fail / Blocked**, exact candidate/host, output references,
and first expected/actual mismatch. IDs, times and output locations may vary;
meaning, scope, qualifications and revision relationships must match. Maintainer
mechanical checks and agent rehearsals are separate from human acceptance. After
retaining agreed evidence, remove only disposable test folders/requested outputs.
No live product acceptance has been exercised for this planning change.

## Release management and compatibility

Keep R1 Planned and later increments Backlog until promoted by proximity; no
implementation issue is WIP now. Use #99 for this documentation increment.
Detail the next outcome first, carrying minimum prerequisites in its scope.
Do not expand a release to complete every proposed helper module. An early
feasibility task or internal module is not itself a useful feature release.

Keep skill-first delivery. Implement shared semantics once in Surface and bundle
from that source; CLI and Labs adopt independently with their own acceptance.
No work in the Labs repository is authorised here. Preserve earlier save readers
and document any explicit new-format or migration boundary. Unsupported versions
must produce a clear explanation, not a partial authoritative view.

Use the [version policy](versioning.md) when assigning actual package versions;
compatible features and pre-1.0 breaking changes advance its minor under that
policy, while prerelease bytes advance the prerelease suffix. Skill, ontology,
schema/ruleset, saved Surface and export mapping have separate identities.
An increment may be a separately releasable candidate; numbering is not permission
to merge or publish. Keep PR #100 draft. Later implementation issues require
explicit authorisation, then their own issue/branch/draft-PR workflow.
