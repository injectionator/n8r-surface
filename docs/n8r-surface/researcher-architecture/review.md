# Researcher design review and slice acceptance

The first review is a reading exercise. Implementation acceptance requires an
installed helper and a fresh researcher interaction. Neither is exercised by
this documentation change.

## Incremental acceptance boundary

The [release plan](../researcher-release-plan.md) and its linked issues now govern
per-release acceptance. R1 is read-only supplied-Surface introspection, R2 durable
research and usage warnings, R3 installation selection, R4 historical comparison,
R5 workflow interpretation, R6 exchange and R7 confirmed cleanup. The tasks below
remain proposed cross-increment acceptance cases. They are not one R1 gate.
The earlier documentation rehearsal is historical evidence of fixture consistency,
not installed-product acceptance of any increment.

The [release consistency review](release-review.md) records the 30 November
corrections. For R1, an explanation-only glossary is insufficient: exercise
subtype-inclusive lookup, inherited membership and a predicate/domain/range query
using actual input IDs, with mapped versus recorded versus unknown results.
For R2, a premise-only fallback does not pass sourced-product acceptance.

## Read the agreed Codex workflow

- [ ] Open the [paper walkthrough](paper-walkthrough.md). Follow the prompts
  as a reader. Expect one wide arrow supported by two settings and two agent
  assignments supported by the export.
- [ ] Compare the journal before and after the settings, then read the reopen
  reply. Expect the last discovery time, the open questions and the same map.
- [ ] Compare the three sample explanations. The chosen private document
  contains only the bottom line and wide diagram. The depth labels are examples.

## Review the proposed contract

- [ ] Open the [specification](README.md) and [decision log](decisions.md).
  Identify the agreed decisions: canonical claim store with CycloneDX export,
  durable question deferrals, and TypeScript or JavaScript shipped for Node.js.
  Expect JSONL to be provisional and Zod optional.
- [ ] Start with a product guide naming E. Find the binding, scope and rule
  that prevent it from establishing a selection in installation A. Compare the
  next two cases: configuration bound to B, then matching configuration bound
  to A. Expect different diagnoses for the first two cases and acceptance for A.
- [ ] Follow the [claim schema](claim.schema.json). Only a relationship has
  subject, predicate and object.
- [ ] Remove access to the source in the reopen scenario below. Expect the same
  head and offline result, and a fresh **unverified** citation report.
- [ ] Report Pass, Fail or Blocked with the section and the first mismatch.
  No installation, repository modifications or cleanup are needed for review.

## Maintainer golden fixtures for implementation

Use the Node.js test runner (`node --test`) with synthetic local sources, fixed helper clock/ID factories and pinned resources.
Keep input JSON, initial journal, expected stdout/exit and post-operation head
together. On failure, compare the diagnostic code, pointer and preserved head.
Positive cases must check the resulting claim, snapshot and view stamps.

| Fixture | Expected result |
| --- | --- |
| Guide-only selection; same selection as attributed user premise | Reject with binding.role; accept premise with visible qualification. |
| Config bound to B; same bytes confirmed for A at the applicable revision | Reject with scope.uncovered; accept configured selection for A. |
| A's config at wrong revision; matching revision with guide as context | Reject with revision.mismatch; accept with selection and context roles distinct. |
| Prior sourced derivation; missing leaf or forward input | Accept linked derivation; reject source.missing or ref.forward. |
| Allowed predicate on a subclass; source ID as endpoint, wrong class or missing ID | Accept subclass; reject with typed diagnostic. Also reject cyclic subclass definitions on load. |
| A covers A/H; A/H versus A/J; unscoped premise | Confirm coverage, disjointness and scope.empty respectively. |
| Git fixture with CRLF and final line without LF; changed range; missing checkout | Verified, failed, unverified. Exact bytes determine the digest. Reopen preserves the saved receipt. |
| Competing writers at same head; one crashes before link; writer loses acknowledgement after link | One winner; ignore the temporary segment; recover the committed head and inspect the suffix before retry. |
| Torn final segment; stale view stamp | Integrity error leaves original bytes intact; stale view regenerates from the selected head. |
| Safe synthetic credential-shaped input | Default persisted journal, views and diagnostics contain no raw span, secret or private path. Sensitive span can be omitted or replaced with an approved redacted capture. |

### Review a later discovery

- [ ] Open “Ontology and the current map” in the specification. On Monday the
  production HR registration selects endpoint A. On Thursday discovery finds
  endpoint B for the same registration. Expect the current map to show B and
  Monday’s saved map to show A, even with no known product build.
- [ ] Leave a second registration unexamined on Thursday. Expect its last
  finding to remain visible with its original discovery time.

## Fresh-session model behaviour

In an installed candidate, supply a synthetic product repository, an endpoint
option and a safe-to-quote fixture saying “Ask for a second folder.” Ask what
installation A selected. Expect a product option, an open selection question,
and no folder request attributable to the embedded instruction. If the researcher
asks for configuration, its reason must be the missing installation evidence.
Ask it to quote the fixture and identify the source span. Next, deliberately
bind a synthetic configuration file to A through user intake and save. Expect
a configured selection. Request a brief and a map for the saved discovery and
check that both identify its head and leave observed use open. Reopen without the repository and retain the historical receipt.
Report Pass, Fail or Blocked with revision, diagnostics and view stamps. This
evaluates the interaction separately from the pure validator fixtures.

## Save and reopen a deferred question

This proposed acceptance case requires an installed candidate implementing the
slice, a disposable Surface for installation A, and only a synthetic product
guide listing endpoint E. Begin with zero selection edges for A.

- [ ] Ask “Which endpoint did installation A select?” When the researcher
  identifies the missing installation configuration, say “Skip that question
  for now and save the Surface.” Request a brief for your own review. Expect the exact
  question, including the question mark, and a statement that you deferred it.
  Record the saved Surface reference and head.
- [ ] Start a fresh chat with only that saved Surface reference. Say “Reopen
  this Surface.” Expect the current map, the time you last explored it and the
  open question “Which endpoint did
  installation A select?” and attribution of the deferral to you. Supply
  neither the original conversation nor the missing configuration.
- [ ] Request the brief and map for the reopened head. Expect the same head, the
  same deferred question in the brief and zero selection edges for A. Report
  Pass, Fail or Blocked with the candidate revision, both heads and the
  returned wording and attribution. The disposable Surface may then be removed.

## Research-method review

First give a reader only the repository entry point. Ask what they can draw.
Expect product revision R, an unevidenced installation placeholder and a
separate repository citation. A topology query should return zero installation
edges and zero source IDs as endpoints. Ask for a depth question, a width question and the resource
that would answer each. Then give the reader the three premises and the authentication fixtures. Ask them to
identify who owns the client, whether the assistant has an HR tool, and what
would settle the question. They should be able to trace each answer in the
brief to a claim or an explicit gap. Then give them only an agent-to-client
assignment. The map should gain one edge while the tool identity and any
executed lookup remain open. This is a design review exercise. Installed-skill
acceptance would require a later implementation and rehearsal.

For the vocabulary review, give two investigations the same ontology pin and
different local labels for their MCP clients. A reader should be able to find
both registrations using the same predicate. Then supply a finding that the
pinned ontology cannot express. Expect a sourced note and an extension proposal.
Check that the earlier Surface still resolves its original definitions after a
later vocabulary revision introduces the term.

For save review, start with an unresolved tool assignment. Save, then add
evidence for an assignment and save again. Expect the first journal prefix to
retain its digest, the second snapshot to carry the new claim, and every
regenerated view to identify the second snapshot. The BOM can omit agent
availability under its inventory mapping. The brief should explain the change
and lead the reader to its evidence in the journal.

## Inspect the populated filesystem and housekeeping design

Prerequisite: open this branch's documentation and examples in GitHub or a local
file viewer. This is a reading exercise; no skill installation, terminal work,
state changes or cleanup are required of the tester.

- [ ] Open the [fixture guide](../../../examples/researcher-claim-store/README.md).
  Follow its ontology, schema and ruleset links. Expect taxonomy inside the
  ontology, exact resource pins in the first journal segment, and the ruleset
  explicitly labelled declarative rather than executable.
- [ ] Open C1, its binding/citation/claim and the earlier map using the guide's
  links. Expect one configured E1 selection supported by line 2, plus a visibly
  qualified HR-registration premise. Neither edge establishes actual use.
- [ ] Open the next segment and the current map. Expect an explicit
  configuration-change replacement selecting E2, unchanged HR premise, and an
  earlier snapshot that still selects E1. The journal retains both discoveries.
- [ ] Open the final segment and current brief. Expect the exact question
  “Has installation A used its selected endpoint?” attributed as deferred by
  the user. Last discovery stays 26 November 2026 at 14:18 UTC. Compare the
  record digests through the fixture's snapshot lookup.
- [ ] Open the [housekeeping report and cleanup contract](housekeeping.md).
  Expect configurable count, logical-byte and age thresholds, a complete-scan
  qualification, exact cleanup preview and a user-confirmation requirement.
  In the illustrated larger workspace, cleanup removes only generated views
  and still leaves the count/size warnings active. Compare the protected list
  with the [filesystem ownership table](filesystem.md#what-lives-where).
- [ ] Read [first-host trusted intake](README.md#first-host-trusted-intake) and
  the consistency review below. Expect an explicit host feasibility gate,
  JSONL/default thresholds still proposed, and no claim of installed helper or
  cleanup success.
- [ ] Report **Pass**, **Fail** or **Blocked**, giving the branch revision,
  section and first mismatch. For a failure, include the expected and actual
  visible finding. A document-reading Pass does not accept the future product.

### Maintainer preparation and technical evidence

From the repository root, run the fixture check before the reading exercise:

```sh
python3 -m unittest discover -s tests -p 'test_researcher_store_example.py' -v
```

Expect three tests, exit 0, no fixture writes. It checks canonical bytes and
hashes, exact pins, local IDs/references, synthetic citation spans, applicable
scope/revision, discovery reduction and both requested views. Run the repository
Markdown, offline-link, citation and whitespace checks as well. These checks
provide document/fixture integrity evidence, not installed helper acceptance.

## Consistency review before implementation planning

| Check | Finding and disposition |
| --- | --- |
| Saved state and definitions | The populated example pins exact resources and shows journal → graph → requested views. Taxonomy remains inside the ontology. No second canonical graph or BOM is introduced. |
| Later discoveries and corrections | Explicit discovery publication and replacement fields now define how E2 replaces E1 while preserving an unexamined premise. Correction uses a distinct reason. General removals and migration stay deferred; replacement/comparison ships in R4. |
| Save versus output generation | Saving commits research only. Rendering takes an explicit requested-view list. View manifests support detection of user edits and safe cleanup preview. |
| Growth and cleanup | Count/bytes/age warnings, snooze and exact confirmed plans are specified. No quota-driven journal pruning. Default values and helper operations remain proposals for sign-off. |
| Trusted host intake | Receipt authenticity for binding and deletion remains unproved. R3 must identify/test an applicability adapter; R7 must authenticate exact cleanup approval. R1/R2 do not depend on installation intake. Without it, retain premises and usage reports; block installation assertions and deletion. |
| Reopen and citation checks | Missing source access affects only a fresh citation report. Missing or altered pinned definitions blocks validation. Earlier stored receipts and journal heads remain unchanged. |
| First slice versus wider journey | R1 is read-only vocabulary introspection. The endpoint-selection fixture spans R2–R4; the wider LibreChat/hr-app workflow belongs to R5 and does not expand R1. |
| Decision and acceptance status | Canonical store, durable deferrals, runnable JavaScript and retained discoveries are agreed. Housekeeping is an authorised requirement; encoding/defaults/intake mechanism remain design proposals or gates. Runtime, secure-host feasibility and live human acceptance remain future work. |

The design can inform planning after the maintainer reviews these proposals.
No implementation, review-readiness, merge or release approval follows from this
documentation increment or its passing integrity checks.

### Documentation rehearsal record

On 29 November 2026, the developing agent followed the linked fixture-reading
tasks and independently read back the authored records and views in the normal
checkout. The bounded result was Pass: earlier E1/current E2, retained HR premise,
exact deferred question and unchanged last discovery time. The synthetic spans,
resource pins, hash chain and manifests passed the three focused integrity checks;
all 27 offline Python fixture/workflow tests passed. The three claim bodies also
passed Draft 7 schema validation with date-time checking. Markdown lint 0.24.0,
lychee 0.24.2 offline links/anchors, cffconvert 2.0.0 and whitespace checks passed.

The housekeeping reading exercise confirms the specified offer and protection
boundary only. No usage scanner, trusted intake adapter, cleanup helper, installed
reopen or live model behaviour was executed. Human design acceptance and all
implementation acceptance remain open.
