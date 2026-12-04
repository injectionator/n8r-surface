# Draft roadmap

The first milestone is an explainable model demonstrated on concrete questions.
This list is a research and design sequence, not a release commitment.

The [shared procedure export candidate](n8r-surface/research-method.md) is in
development. Exact source/licence parity is machine-checked; released helper
delivery, clean-host research/save/continuation and human acceptance remain gates.
This candidate does not change the available stable skill or public downloads.

The 0.1.18-rc.4 source candidate connects client hypothesis reports to proposed
controls and experiment criteria; see the [workflow and limits](n8r-surface/research-method.md#client-hypothesis-workflow-candidate--4-december-2026).
It does not implement a lab runner or certify product security.

1. Develop representative cases: inference, external authentication, tools and
   downstream data, with both minimal and expanded descriptions.
2. Settle entity identity, relationships, partial knowledge and configuration
   semantics before freezing field names.
3. Define a small native serialization and validation rules that accept useful
   partial descriptions.
4. Demonstrate offline component/version investigation, including unresolved
   coverage and historical versus current deployment scope.
5. Define immutable revisions and links to effective setup, provenance and Runs;
   exercise both one-to-many Experiment/Surface patterns.
6. Implement a bounded CycloneDX export with explicit loss accounting, then
   evaluate SPDX and named consumer tools using the same facts.
7. Exercise recreation from a shareable example and record required artifacts,
   local bindings and remaining gaps.

## Security assurance product direction

The [agreed strategy](n8r-surface/security-assurance-strategy.md) connects the model
and discovery work to a practical framework and professional service for consultants,
security engineers, architects and system owners. Its milestone map starts with
existing skill acceptance, then a bounded policy/control/verification slice,
static/configured assessment, observable runtime proof and repeatable posture
reporting. Level definitions and scoring rules remain to be designed. The broader
model research sequence above remains relevant and is not a product delivery claim.

## Evidence needed before a model/interoperability release

- Examples have an identified schema version and validate against it.
- Queries give useful answers without hiding incomplete knowledge.
- Immutable references preserve what an Experiment result refers to.
- Exported documents validate and work with named, versioned consumers.
- Recreation claims have been attempted in an independent environment.

The model/interoperability sequence remains draft; no universal released schema,
exporter, consumer compatibility trial or recreation proof is claimed here.
Experimental command/library delivery and accepted bounded skill verification are
tracked separately in the [critical path](n8r-surface/critical-path.md) and strategy.

Related: [draft concepts](../spec/README.md),
[interoperability](interoperability.md), [contributing](../CONTRIBUTING.md).

## Evolving-target Joe/Maya proof

The [proposed exercise](superpowers/specs/2026-11-14-joe-maya-proof-design.md)
uses synthetic records to compare successive descriptions of the same target.
The researcher should be able to reopen a baseline, explain which evidence a
configuration change affects, and preserve the original result.
[Issue #76](https://github.com/injectionator/n8r-surface/issues/76) tracks the
Surface continuation work.

## Packaged local saving

[Issue #125](https://github.com/injectionator/n8r-surface/issues/125) packages the
existing helper for local saving without separately installed Node. The current
candidate adds bounded archive verification and minimal revision companions;
[build and human acceptance](n8r-surface/packaged-helper.md) remain distinct.
Clean no-Node/client acceptance and signed/notarized immutable distribution are
pending. This does not add a research runner or change model meanings.
