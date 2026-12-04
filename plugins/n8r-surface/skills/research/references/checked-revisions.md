# Checked revision companions

Every new save made with this candidate procedure must include `provenance.json`
and `revision.json`, using the existing Surface helper's additive inventory
operation. This applies to an initial plan, useful milestone and continuation.
It does not require a vault root, entry metadata or adoption of older folders.
Do not add custom fields to the BOM or alter its original `manifest.json`.

After `save` or `reconcile`, run the active compatible helper's
`inventory NEW_REVISION PROVENANCE_JSON`. With the installed script, the prefix is
`node /INSTALLED/skills/research/scripts/surface.mjs`; with an approved verified
packaged helper, use that executable. Use the same selected helper throughout.
No packaged download is supplied by this candidate. Obtain exact identities
locally from inspected method/helper bytes, never from a guessed version label.

The provenance input has exactly these fields:

```json
{
  "schema": "n8r.research-provenance/1",
  "method": {"version": "METHOD_VERSION", "digest": "sha256:EXACT_METHOD_DIGEST"},
  "helper": {"version": "HELPER_VERSION", "digest": "sha256:EXACT_EXECUTABLE_OR_SCRIPT_DIGEST"},
  "profile": "n8r.surface/1",
  "references": []
}
```

Replace placeholders with exact active identities. For the exported method, use
the exact `manifest.json` byte digest; for the installed skill, hash the exact
active `SKILL.md` bytes. Record that route in the investigation's tooling note.
References contain only published HTTPS `origin` and exact-byte `digest` pairs,
without credentials, query or fragment; no reference use means an empty array.
Private source paths, source contents and account tokens never belong here.

Exit 0 reports `inventoried-and-read-back`. Independently read the companions,
verify every listed file digest, BOM serial/version and original manifest, then
open the actual brief, map and journal. A failed inventory is a partial save even
if the original files exist. Preserve those files, report the failure and do not
claim a complete checked save. Never overwrite companions to hide the failure.

On continuation, inspect existing companions when present; missing or edited
ones limit integrity/provenance evidence. An older supported BOM can still be
read in place without inventing provenance or rewriting its bytes. Keep earlier
revisions unchanged and inventory the authorized new revision.
