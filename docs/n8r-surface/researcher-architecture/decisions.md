# Researcher architecture decision log

| Status | Decision | Reason and consequence |
| --- | --- | --- |
| Agreed | Append-only claim store is canonical. CycloneDX is a generated inventory and dependency export. | Reopening research requires findings, discovery history and provenance that inventory consumers may omit. Previously saved BOMs retain their original authority. |
| Agreed | Save the exact question and the user's decision to defer it. | A fresh session can recover both from the saved Surface. The question remains unanswered. |
| Proposed for the slice | Use JSONL transaction segments, an inline hash chain and one winning writer per head. | Atomic batches claim the next segment with one exclusive hard link. A new head requires only the prior head and new entries. Branch merging and distributed storage are outside this contract. |
| Agreed | Implement in TypeScript or JavaScript and ship runnable JavaScript. Zod is optional. | The skill uses the repository’s Node.js runtime and bundling workflow. Schema checks and test fixtures apply with either validator implementation. |
| Proposed for the slice | Evidence binding belongs to user intake. Separate deterministic validation from I/O-based verification. | A model cannot grant a product guide installation scope. Offline replay is reproducible even when the original source is inaccessible. |
| Proposed for the slice | Store locators and digests by default. Release quotations only after span-specific clearance. | Verification remains possible without persisting source text. Sensitive or guessable values may require a separate redacted capture. |
| Agreed | Update the current map from timestamped discoveries and retain each earlier discovery. | Readers can reopen prior findings. A later discovery updates the node or edge it examined within the same scope. |
| Agreed requirement; mechanism proposed | Make storage growth visible and offer user-controlled cleanup based on file count, bytes and age. | User authorised this design increment. Default thresholds and helper operations remain proposals; routine cleanup protects journal history, pinned definitions and evidence. |
| Proposed for the slice | Bundle exact pinned resources with each store; use explicit discovery replacements. | Reopen has its original definitions, and a later finding cannot silently erase an unrelated edge. See the populated filesystem. |
| Host feasibility gate | Authenticate binding and deletion confirmation outside model-written requests. | The installed Codex adapter is unproved. Plan and verify this boundary before accepting installation assertions or applying cleanup. |

## Delivery decision, 29 November 2026

The user authorised the [incremental release plan](../researcher-release-plan.md)
and its tracking issues, with implementation explicitly unstarted. This replaces
the earlier combined first-slice packaging: R1 read-only vocabulary introspection;
R2 durable product research/premises and usage warnings; R3 installation evidence;
R4 replacements/comparison; R5 bounded interpretation; R6 selected exchange;
R7 exact-plan confirmed cleanup. The agreed canonical-store direction is unchanged.
Earlier rows marked “Proposed for the slice” describe the bounded destination
contract across those increments, not requirements to complete before R1 ships.
Trusted intake remains a gate for installation assertions and deletion, not for
read-only vocabulary use or attributed premises. Mechanisms and defaults still
require the relevant increment's design and acceptance.

## Consistency review, 30 November 2026

R1 acceptance now requires queries over the collected data: subtype-inclusive
entity lookup, inherited kinds and predicate/domain/range inspection with qualified
mapping provenance. Shared-core correctness and independent saved-artifact reading
remain required; live Labs parity/adoption does not gate a Surface release.

R2 must settle its product-only provenance contract and warning defaults and
provide head-specific regeneration/manifests. R3 retains its trusted applicability
gate. R4 adds replacements and user-facing comparison. Any increment that changes
fixed ontology/schema/rules pins must own explicit bounded successor adoption;
R5 cannot silently repin older investigations. R6 qualifies/omits premises and
closes definition dependencies. R7 requires supported regeneration before deletion.
See the [review findings and dispositions](release-review.md). No implementation
or new host capability follows from these planning corrections.

## Existing work and mapping boundary

- Nanopublications distinguish assertion, assertion provenance and publication
  information. The claim payload, evidence inputs and helper capture metadata
  serve analogous roles here. The local journal adds ordered state transitions
  and revision-scoped replay. An RDF export would need an explicit mapping.
  [Nanopublication Guidelines](https://nanopub.net/guidelines/working_draft/)
- PROV-DM distinguishes entity, activity and agent and models derivation and
  attribution. Source captures, discovery activities and asserters are natural
  mapping candidates. Our scope checks are local rules. [W3C PROV-DM Recommendation](https://www.w3.org/TR/2013/REC-prov-dm-20130430/)
- RFC 8785 defines JCS canonicalization. This proposal requires integrity for
  helper-emitted records and restricts keys and numbers explicitly. Logical
  claim deduplication and general JCS interoperability would need separate tests.
  [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785)
- If signing becomes necessary, use a snapshot digest as the subject of a
  versioned in-toto statement and evaluate DSSE as its signed envelope. That
  work must define signer trust and verification policy. The slice computes
  integrity digests only. [in-toto Statement v1](https://in-toto.io/Statement/v1)
  and [DSSE protocol](https://github.com/dsse-lf/dsse/blob/master/protocol.md).
