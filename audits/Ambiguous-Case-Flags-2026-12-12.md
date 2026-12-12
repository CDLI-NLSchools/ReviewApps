# Math 2201 Unit 1 ambiguous-case flags, December 12, 2026

## Ruling

Jason, December 12, 2026, approving the recommendation put to him that morning: flag Group A enrichment, keep Group B as is. His words when the question was raised: "It is not part of that course."

Basis: the Math 2201 guide's indicator 7.2 names the sine law "excluding the ambiguous case." Entries that do ambiguous-case work do not belong in general draws. Precedent: `u1-ambiguous-count`, `u1-ambiguous-design` and `u1-diagram-ambiguous-fit` were flagged enrichment on December 3, 2026 on the same basis.

## Group A: flagged enrichment (six entries, all in banks/math-2201/bank-u1.js)

Applied through the same trailing `BANK.forEach` enrichment line that carries the December 3 flags, with the ruling recorded in the comment above it.

- `u1-regatta-choice`, `u1-regatta-chain`: compute both candidate angles and resolve between them in the stem.
- `u1-sine-angle-mc`: the supplement of the key is a distractor, so the second possible angle must be reckoned with.
- `u1-sail-angle`, `u1-meadow-angle`, `u1-sine-angle`: SSA angle finds where the diagram quietly picks the acute value.

## Group B: kept as is (no changes)

`u1-law-choice`, `u1-law-diagram-choice`, `u1-diagram-both-laws`, `u1-diagram-chain-setup`, `u1-raft-crossing`, `u1-scaffold-bay`. These prove uniqueness, guard the numbers so only one solution exists, or make the caution itself the key. That is alignment with the exclusion, not a breach of it.

## Verification

Bank assembled with `python3 assemble-bank.py math-2201` (581 entries, unchanged count). The assembled bank's enrichment set for Math 2201 is now eleven entries: the three December 3 ambiguous-case entries, the six above, and the two Unit 7 converse entries.

- gate-load-math-2201: PASS (default practice pool 570, bank 581 minus the 11 enrichment entries).
- gate-enrichment: PASS (programme enrichment total 38 to 44; Math 2201 enrichment-off pools 576 to 570 with PK on, 466 to 460 with PK off; toggle-on pools unchanged at 581; zero enrichment entries in 25 drawn sets with enrichment off).
- gate-boot-math-2201: 69 passed, 0 failed (pool pins updated: All 466 to 460, Mid 257 to 251, manual 263 to 257, preset link 257 to 251).
- gate-boot: 68 passed, 0 failed. gate-practice: 123 passed, 0 failed.
- gate-compose-math-2201: PASS, enrichment entries in composed papers: 0.
- check-math-perunit-tos-senior: PASS.
- check-pk-enrichment-rule: PASS (run before the pin updates; its fence assertions are count-independent).
- gate-pkcheck-math-2201: fails, verified identical at baseline. Run against the pre-change served bank it produces the same 13 Unit 5 PK-sampling failures and the same `drawSheetSet3 is not defined` crash. Pre-existing, not a regression from this change.

Gate pins updated in the same pass, following the December 3 precedent: tests/gate-load-math-2201.js, tests/gate-enrichment.js, tests/gate-boot-math-2201.js. No bank content was changed to fit a gate; the counts moved because the flags moved, and each new count was verified from the assembled bank.

## Notes

- Fixed packs stay frozen: pack-codes.js untouched, so HN2 GHA and S5T64Y still open their fixed sets exactly as built, including any now-flagged entries inside them. The enrichment fence does not reach inside fixed sets, as before.
- The stale comment on `u1-diagram-complete-plan` noted in the December 11 sweep (it claims an SSA variant the code does not deal) was not part of this ruling and is unchanged.
