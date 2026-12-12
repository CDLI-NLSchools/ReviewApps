# Staging banks (approval pipeline)

Staging banks hold candidate items built under the approval pipeline
(`audits/Approval-Pipeline-Design-2026-12-12.md`, section 4). They are in
live bank format so the existing renderer, deal engine and gates work on
them unchanged, but they are **not part of any live course**:

- No staging file is listed in `courses.js` or any course manifest.
- `assemble-bank.py` assembles only the per-course bank folders; nothing
  in `banks/staging/` is assembled into a hosted course file.
- Staged items are unreachable from practice, exam composition, Review
  Rally, and the set player.
- An item leaves staging only through the pipeline merge step (gate 2
  agreement, reviewer approval in approval.html, then Muse's merge
  consistency check), at which point it is copied into the live bank and
  removed from staging, with its provenance record kept in the
  programme's audit file.

## Current staging files

- `physics-2204-l3-2026-12-12.js`: seven Physics 2204 written Level 3
  entries (K1, K2, K3, D1, D2, D3, D4), built December 12, 2026.
  Provenance: `physics-2204-l3-2026-12-12.provenance.json`.
  Verification: `tests/check-staging-physics-2204-l3.js` (20,000 deals
  per entry, independent recomputation, 0 failures on the staged file;
  the sweep now includes prompt completeness, verdict consistency,
  printed-precision recomputation, and plausibility bounds).
  State: staged, gate 2 settled December 12, 2026 (the fix round was
  confirmed, D1 included, so all seven items stand agreed).
  approval.html was built December 12, 2026 and loads this set from
  `banks/staging/manifest.json`, so the set is now in the reviewer
  approval queue. Nothing here can reach a student: approval.html is a
  reviewer page only, unlisted, and never loads a live bank.
