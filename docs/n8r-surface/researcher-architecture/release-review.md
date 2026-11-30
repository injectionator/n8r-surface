# Release-plan consistency review

**30 November 2026.** Reviewed draft PR #100 at `e94bd3a` against the release plan,
issues #91 and #117–#122, the proposed helper/schema/filesystem, and the existing
shared consumer API. The table records planning corrections made in response;
it is not installed-product verification or approval to implement.

## Findings and dispositions

| Finding | Consequence in the initial plan | Disposition |
| --- | --- | --- |
| R1 acceptance could pass with a glossary | No proof that taxonomy or ontology helps interrogate collected data. | #91 and the release plan now require subtype-inclusive queries, direct/inherited kinds, predicate definition/direction/domain/range and actual recorded edges keyed by input IDs. A bounded fixture/mapping sheet and negative cases make the result checkable. |
| #91 retained a mandatory live Labs agreement check | R1 could require a consumer upgrade outside this repository despite independent-release policy. | Reuse shared source/bundle checks and a second independently authored compatible file. An existing Labs artifact is acceptable; live Labs parity and adoption stay independent. No scope for changing Labs. |
| R1 mixed recorded classifications with read-time ontology mappings | Legacy fields could appear to carry an ontology pin or typed assertion they never saved. | Separate input identity/revision from reading vocabulary/mapping identity. Show source field and mapping basis; keep suggested membership/relationships qualified. Include duplicate labels, different labels for one kind, unmatched concepts and unavailable/invalid vocabulary. |
| R2 source contract was unresolved behind a safe premise fallback | R2 could be called complete without its promised sourced product finding; the installation-only example cannot supply product scope. | Product class/scope, option predicate and product-only registration/citation contract are explicit pre-implementation design gates. Runtime fallback stays safe, but premise-only output fails R2 acceptance. No counterfeit trusted binding. |
| Fixed pins conflicted with later new terms/rules | R3–R5 could silently change historical meaning or depend on a general migration project. | The increment requiring new pins owns a bounded explicit successor mapping and loss accounting. Reopen original and successor with their own pins; preserve original head/bytes/views. General migration remains deferred. |
| R2/R4/R7 ownership of history and rebuildability was ambiguous | Cleanup might delete an old view that the released product cannot regenerate; warning defaults were left until cleanup. | R2 owns retained-head replay/render, manifests, output preservation and warning defaults/reminders. R4 adds replacement and comparison UX. R7 checks exact resources and available renderer/rules and demonstrates regeneration after deletion. |
| R5 absence checks were only negative | Rejecting a partial list did not demonstrate the promised useful completeness reasoning. | #120 now requires one complete scoped enumeration supporting an absence as well as the partial-list rejection. Keep runtime use unproved. |
| R6's optional-dependency claim lacked a bounded positive case | Export could accidentally need R3 installation facts/R5 record kinds or promote premises to selected dependencies; extracted definitions could be incomplete. | #121 now tests an R2-sourced product inventory item, a premise and an unmapped supported relationship. Qualify or omit premises; include transitive definition dependencies or exact external references. Inspect output/manifest/omission metadata for excluded locators/aliases. |

## First-release boundary

R1 reads supported saved artifacts in one named installed-skill host. It requires
only the supported shared reader/renderer, a bounded versioned vocabulary/mapping
and read-only vocabulary integrity/type-closure checks. It preserves input bytes
and revision and writes only requested reports. Original source access, a claim
journal, installation intake, live Labs integration, generic inference, new saved
assertions, migration and cleanup are not release prerequisites.

The useful demonstration is a subtype query returning the expected entities,
a relationship explanation tied to recorded edges and an honest account of
classification basis and gaps, repeated on an independently authored file.
Automated tests carry broad decoder/integrity/privacy cases. Human acceptance
checks whether the actual installed interaction and openable output are useful.

## Remaining gates

- R1 implementation planning must choose exact bounded terms/mappings and the
  supported input/host route, then record an installed-baseline attempt. The
  synthetic three-level example is acceptance design, not a claimed new standard.
- R2 must specify and review its product-provenance record subset and supported
  definition revisions before coding. The authored installation fixture and
  draft schema do not prove that subset is implemented or ready to use.
- R3 and R7 require separately exercised host-authenticated applicability and
  exact-deletion-plan approval. Their feasibility is still unproved.
- Increments changing definition pins must specify their bounded successor
  adoption before implementation. This review does not invent a completed codec.
- No new installed-product rehearsal or human acceptance has occurred. Release
  versions, review readiness, merge and publication remain separate decisions.

## Review verification tasks

- [ ] Open the [release map](../researcher-release-plan.md#increment-map) and the
  linked issue bodies. Expect the same required/optional dependencies and statuses:
  #91 Planned; #117–#122 Backlog; implementation unstarted.
- [ ] Compare the [R1 contract](../researcher-release-plan.md#r1-introspection-contract-and-acceptance-boundary)
  with #91. Expect actual subtype/relationship queries and their input-ID/mapping
  readback, one named host and no journal/intake/live-Labs gate.
- [ ] Follow #117's design gate and head-specific rendering through to #122's
  deletion/regeneration check. Expect warning defaults settled in R2 and
  rebuildability checked before cleanup, without requiring R4 comparison UI.
- [ ] Compare #118/#120 pin adoption and #121's independent export case with the
  [architecture boundaries](README.md#release-boundaries). Expect unchanged
  historical stores and no implied general-migration dependency.
- [ ] Report **Pass / Fail / Blocked**, revision/issue, first expected/actual
  mismatch and inaccessible material. This is a document review, not product
  acceptance; it requires no install, state change or cleanup.
