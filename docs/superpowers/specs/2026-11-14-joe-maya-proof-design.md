# Joe/Maya proof using synthetic records

Proposed exercise, 14 November 2026. Joe and Maya are fictional employees.
Each may read their own record. The researcher’s task is to explain which
component enforces that rule, what evidence supports the conclusion, and
whether it still applies after a setup change.

A Lab contains Experiments. Each Experiment requests its desired setup from
its Lab. The Lab owns resource configuration and local bindings. In this
exercise the researcher records the requested setup, the evidence for the
effective setup and any observations supplied for the two synthetic users.
An observed response alone leaves open which component made the decision.

## Repeated discovery is a first-class outcome

Keep a stable target identity distinct from product identity, research session,
Surface revision and effective setup. The previous saved BOM and evidence are
inputs to every continuation, including a fresh chat. User-supplied changes are
leads to verify; their absence must not suppress a fresh inspection.

On each visit:

1. Reopen the chosen predecessor and explain its scope, last observations and gaps.
2. Reinspect the available sources and permitted effective configuration; record
   what was and was not checked. Detect small configuration changes as well as
   new services within that inspected coverage.
3. Reconcile stable node/relationship identities and produce a semantic comparison.
4. Explain security consequences and affected prior findings/tests; propose the
   smallest useful follow-up. Save a successor without altering predecessor bytes.
5. Independently read back the saved artifacts, then verify fresh-chat continuation.

The comparison distinguishes:

| Result | Meaning |
| --- | --- |
| Added, changed or removed | Supported target change, with old/new evidence and scope. |
| Newly discovered | New knowledge; no unsupported claim that the target just changed. |
| Unchanged within checked scope | Freshly checked facts match; not a whole-system guarantee. |
| No longer verified | Access or evidence is unavailable; not proof of removal. |
| Conflicting | Sources disagree; preserve both and identify the unresolved question. |
| Needs retest | A prior result may not apply to the successor setup. |

A changed prompt, tool allowlist, provider route, identity mapping or policy version
can be material even when the component inventory is identical. Ignore incidental
ordering/timestamp churn for semantic change while retaining observation times.
A missing service is removed only with sufficient evidence of absence in scope.
Safe digests may identify changed confidential configuration without saving its
contents; a digest alone does not explain the semantic change. Uninspectable
changes remain gaps. Do not promise detection outside permitted observations.

Proposed brief on a later visit:

> Since revision 2: HR-app and a record-read connection are newly configured.
> The tool executes as a service identity; Joe's authority at HR-app is unverified.
> The system prompt changed. The earlier refusal test needs repeating.
> Storage configuration was not accessible this visit; its previous status is stale.
> Next: verify the effective actor and exercise own-record and cross-user reads.

This is illustrative output, not a finding. Use the current CycloneDX Surface
profile, stable references, evidence and journal where sufficient. Rehearse before
adding a diff command, comparison schema or storage subsystem. Do not claim the
existing helper already implements this complete workflow. Coordinate workspace
identity with [issue #74](https://github.com/injectionator/n8r-surface/issues/74),
without depending on an unmerged workspace redesign.

## Standalone Surface acceptance

Before integrated acceptance, test the distributed skill in a workspace with no
Labs/evaluator access. Supply permitted source, configuration and previous
artifacts; repeat after an independently recorded change. Expect useful component,
relationship and authority information, evidence links, explicit gaps, saved
history and a correct account of the inspected change. The tester must be able to
explain a consequential fact without running a harness or configuring the target.

Record the tester's explanation and evidence, corrections needed, continuation
success and any dependency on private services. An unavailable live target limits
coverage but must not erase useful source-only results. Unsupported security
claims, required private helpers or unusable saved artifacts fail this gate.
