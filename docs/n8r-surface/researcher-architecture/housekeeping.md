# Storage housekeeping

**Status:** proposed skill behaviour, authorised for design in issue #99.
No installed helper, background monitor or cleanup command implements it yet.
The objective is to make growth visible and reclaim dispensable files while
preserving saved research and the user's control of deletion.

## Delivery boundary

The [release plan](../researcher-release-plan.md) puts measurement, configurable
warnings and local reminder preferences in R2. R7 adds cleanup previews and
exact-plan confirmed deletion after its trusted-host gate. R1 needs neither.
The combined examples below describe that eventual behavior. Warnings before R7
must not imply that cleanup is available; no deletion is required to ship R2.

## Notice growth during normal work

Measure managed workspace storage on open, after save or render, and when the
user asks “How much space is this research using?” Report file count and logical
bytes by investigation and category: journal, pinned resources, managed captures,
generated views and local metadata. Count regular-file directory entries and sum
their sizes; hard-linked entries count individually, so these are conservative
logical totals, not a promise of disk blocks reclaimed. Include all ages and
sizes in the calculation; never inspect source contents for a usage report.

Scan only the selected managed root. Do not follow symlinks, mount boundaries or
external source aliases, or traverse the user's source repositories. Treat
unrecognised files as protected and include them in totals. An unreadable entry
or interrupted scan makes the report incomplete; display that qualification and
disable cleanup based on that scan. Bound scan work and return partial totals
when the budget is exhausted; a partial total cannot justify an “under limit”
message. Work budget tuning belongs to implementation planning.

The proposed defaults are warnings at **1,000 files**, **100 MiB** (104,857,600
logical bytes), or **90 days**. Each threshold is independently configurable or
disabled in local `housekeeping.json`. Warn when any enabled threshold is reached
or exceeded. State the selected root, measured totals, triggering thresholds and
how to change them. These values are starting proposals, not tested capacity
limits or deletion permission.

For rebuildable files, age means elapsed UTC days since recorded generation;
for an investigation, age means time since its last discovery. Unknown ages
remain unknown. Filesystem access time does not establish use, and age alone
does not make evidence or history disposable. Offer “Review cleanup”, “Remind me
later” or “Keep everything”. A user can choose a reminder date; store it locally
and honour it on later sessions, without a background scheduler. A new threshold
breach after a previous below-threshold scan may warn again; otherwise respect
the snooze. Never repeat a dismissed warning on every conversational turn.

These soft thresholds limit unnoticed growth. They cannot cap canonical research
size. If protected material alone exceeds them, explain that and offer a separate
user-directed archive/export discussion or revised thresholds. Never truncate a
journal to meet a quota. An actual out-of-space write must report failure, retain
the last committed history and follow the persistence recovery contract.

## Preview a cleanup

The helper can manage its generated view files after the user chooses cleanup.
First produce an exact plan with an identifier/digest, current Surface heads,
relative paths, byte sizes, generation dates, reason, expected content hashes,
and estimated logical bytes recoverable. Show protected totals separately.
The bounded store contract selects only complete generated view directories whose manifest
and listed files still match. Unknown files, user edits, absent manifests and
unresolved ownership protect the whole directory. Include a fresh manifest hash
in the plan. Old views of historical snapshots are eligible because the retained
journal, exact pins and an available supported renderer/rule implementation can
reproduce them. Check those prerequisites before offering deletion and exercise
regeneration of a removed view during acceptance. R2 provides head-specific
rendering; R4 comparison UI is not required. Warn that bookmarks to their files will
stop working until the view is requested again.

Always protect committed journal segments, pinned ontology/schema/rulesets,
source maps, evidence captures, user-selected exports and unknown files. Temporary
transaction files also remain protected in this bounded contract: age cannot prove a writer
has abandoned them. Whole-investigation deletion, log compaction, evidence
pruning and automatic deletion are outside routine housekeeping.

An illustrative report might say:

```text
Managed research: 1,204 files, 128 MiB logical bytes.
Warnings: file count >= 1,000; size >= 100 MiB; 3 view sets >= 90 days.
Cleanup preview: 9 generated files in 3 view sets, about 4 MiB.
Protected: 1,195 files, about 124 MiB, including journal and evidence.
Deleting these views preserves saved research. Their file links will break.
You will still exceed both size and file thresholds after this cleanup.
Review the listed paths, keep everything, or remind me on a chosen date.
```

These numbers illustrate a larger workspace; they are not measured from the
small checked-in example. Thresholds are warning conditions, not targets that
force increasingly destructive cleanup.

## Apply only the approved plan

Ask the user to approve the displayed plan identifier and exact files. The
request to research, save or inspect usage never implies cleanup approval.
The host records that confirmation through trusted intake. The same boundary
used for source bindings applies: evidence text and model-written approval
fields cannot grant deletion authority.

Before deleting, recheck the selected root, heads, manifest and file fingerprints.
Coordinate rendering and cleanup with the same local maintenance guard so a
renderer cannot replace a candidate between check and removal. A stale head,
changed file, symlink, path escape, unavailable guard or missing confirmation
refuses the plan without deletion; do not silently broaden or regenerate it.
After deletion report exactly which files were removed or failed, actual logical
bytes removed, new totals and remaining warnings. A partial I/O failure is
visible and never reported as a complete cleanup. A fresh plan is needed for
any remaining files. The journal bytes and heads must remain identical.

A user-requested view can be regenerated later using its retained snapshot,
definitions and matching helper version. This may leave fresh citation checks
unverified when sources are unavailable; regeneration cannot invent new receipts.

## Proposed helper and skill boundary

These are internal helper operations, not new `n8r-surface` product CLI commands.
The skill explains usage and the plan, obtains host confirmation, then invokes
the helper. The helper calculates totals, checks ownership and applies only the
confirmed plan. It does not ask a language model which paths are safe to delete.

| Operation | Input beyond `--store` | Result |
| --- | --- | --- |
| `usage` | Managed workspace root, local policy | Read-only totals, category/age summary, triggered thresholds and scan completeness. |
| `cleanup-plan` | Complete usage scan and selected generated view sets | Exact immutable plan and protected totals; no deletion. |
| `cleanup-apply` | Plan, expected heads and trusted user-confirmation receipt | Removed/failed paths, bytes and new totals. No journal append. |

Use the architecture's common response envelope and exit conventions. A stale
plan or occupied maintenance guard uses exit 4; absent resources use 3; an
invalid/unconfirmed plan uses 1; integrity or I/O failure uses 5. A usage scan
that cannot complete returns a qualified partial result with exit 3, never a
successful clean bill of health. Keep the root/policy/plan private; diagnostics
contain only approved relative managed paths and no source content.

## Verification to plan

- With warning thresholds below a disposable fixture's measured totals, open it
  and expect an offer naming count, bytes and applicable ages. Decline and
  compare all bytes: no deletions and unchanged heads.
- Preview one old generated view set. Confirm only that plan. Expect its listed
  files removed, protected files unchanged, accurate new totals and remaining
  warnings. Request the earlier view again and compare its findings and head.
- Change a candidate, add an unknown file, advance the journal, or hold the
  renderer guard after preview. Expect refusal with no deletion.
- Include symlinks and unreadable entries. Expect no outside traversal and an
  incomplete report with cleanup disabled when a full scan is impossible.
- Reopen after a chosen reminder date. Expect policy and snooze retention;
  a deferred research question and last discovery time remain unchanged.

These are proposed implementation checks. The documentation rehearsal only
reviews their expected behaviour; it does not execute a cleanup helper.
