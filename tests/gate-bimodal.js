#!/usr/bin/env node
/* Gate (bimodal questions), November 19, 2026
   (Spec-Bimodal-Questions-2026-11-19.md). Proves, over draws:
     1. registration: every classified strippable entry carries a
        BIMODAL manifest entry with its class (5,140 in all: the 243 of
        November 19, 2026, per the two classification reports plus the
        three prior-knowledge extensions named in the spec, the
        608 Biology registrations of November 20, 2026, per
        Bimodal-Classification-Biology-SR-2026-11-20.md, and the
        1,747 registrations of the nine test-mapped science courses
        in the reverse registration programme of November 20, 2026,
        per Bimodal-Classification-SR-Pools-Science-2026-11-20.md, and
        441 registrations across Mathematics 3200, 3201, 3202, 3208
        and Physics 3204 in the same programme, 479 across
        Mathematics 2200, 2201, 2202 and Physics 2204, 113 in
        Mathematics 1201, and 913 across the Grade 9, 8 and 7
        courses, English and French, and 158 in Mathematics 1202,
        landed November 20, 2026 once the shell composer's
        cross-section defect was fixed, and 412 in Earth Systems
        3209, landed November 20, 2026 once its unit compose gates
        were reworked to a bimodal aware pool census, and 8 in
        Mathematics 9 Unit 3 in the bimodal completion pass of
        December 16, 2026, and 4 in Mathematics 9 French Unit 3
        in the flaw sweep's French mirror pass later the same day,
        and 1 in Chemistry 2202 in the science seeding pass of
        December 16, 2026, and 8 in the landing pass of
        December 16, 2026 (4 in Mathematics 1201 and 1 in
        Mathematics 2200 in the cross-course sweep, 1 each in
        Mathematics 7 and Mathematics 7 French in the phase 2
        conversion, and 1 in Mathematics 9 French in the G3
        port), and 5 in Mathematics 3201 in the release of
        December 16, 2026 (see the amendment below)), every
        bimodal entry keeps
        its CR marks, and the 67 entries that left the CR pools
        (not-strippable, dual-mode, Chemistry 3202's mixed entry)
        carry no CR marks;
     2. strip form: for every bimodal entry, the stripped form of
        a drawn question has no options, keeps the drawn stem and
        solution verbatim, and its answer is the correct option's
        content, checked the way the app checks it (numeric draws
        within tolerance; short-text draws carrying the answer
        among the accepted forms; class (b) draws self-check);
     3. the toggle: on composed papers outside test scope
        (multi-unit practice papers), with the choices on no
        bimodal entry is dealt in Section B, and with the choices
        off none is dealt in Section A; single-unit papers are
        unit tests, which sit in test scope, so they carry the
        test-scope invariants in both toggle positions; in all
        cases no Section B item is a multiple-choice question
        and no entry serves both sections;
     4. test scope: for every mapped test in every mapped course
        (targets read from the plan data, never constants here),
        papers fill exactly with the toggle in either position,
        no Section B item is multiple choice, bimodal Section B
        items are stripped, and no entry serves both sections.
        Chemistry 3202 Unit 1 Test 1 and Unit 4 Test 2, repaired
        by this build's written entries, are in that sweep;
     5. sheets: with the choices off, a constructed-response
        sheet carries no multiple-choice item and a
        multiple-choice sheet carries no bimodal entry; with
        the choices on, a constructed sheet carries no bimodal
        entry either.
   Run: node tests/gate-bimodal.js */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
let pass = 0, fail = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fail++; if (fails.length < 40) fails.push(m); } }

/* ---------- expectations from the classification reports ---------- */
/* Amendment, November 20, 2026: Biology 2201 and Biology 3201 added
   on the registration of their selected response classifications
   (Bimodal-Classification-Biology-SR-2026-11-20.md): 347 and 261
   registrations respectively, taking the bimodal total to 851.
   Counts verified against the assembled banks' BIMODAL maps. */
/* Amendment, November 20, 2026: the reverse classification
   registration programme (Bimodal-Classification-SR-Pools-2026-11-20.md)
   adds the nine test-mapped science courses first, in the owner's
   order, then the remaining courses by level descending. Counts are
   updated course by course as each registration lands and are
   verified against the assembled banks' BIMODAL maps. Two
   registrations are assembled locally and held from landing, so
   they carry no EXPECT entry yet: Earth Systems 3209 (412 entries;
   its unit compose gates' pre-bimodal pool census cannot read the
   deepened manifest) and Mathematics 1202 (158 entries; its unit
   test papers can deal an entry into both sections, a composer
   defect the registration exposes, detailed in the build report). */
/* Amendment, November 20, 2026 (later): the composer's
   cross-section defect is fixed in the shell (hard exclusion in
   the unit-test composer's pair, trio and sextet branches) and
   Mathematics 1202 has landed unchanged, so it carries an EXPECT
   entry below (115 class a, 43 class b, verified against the
   assembled bank's BIMODAL map). Earth Systems 3209 remains held
   and entry-less. */
/* Amendment, November 20, 2026 (landing): the owner ruled the
   Earth Systems 3209 unit compose gates be reworked to a bimodal
   aware pool census (SR pool: entries carrying no CR marks plus
   the registered bimodal entries; CR pool: every entry carrying
   CR marks, bimodal entries among them at their marks), the five
   reworked gates pass in full, and Earth Systems 3209 has landed
   unchanged, so it carries an EXPECT entry below (388 class a,
   24 class b, verified against the assembled bank's BIMODAL
   map). No course remains held. */
/* Amendment, November 22, 2026 (Class A completion build): the
   Mathematics 2201 expectation grows by the build's 11 new
   dual-form registrations (7 class a, 4 class b), from
   [113, 94] to [120, 98]. */
/* Amendment, November 22, 2026 (Class B build): the Mathematics
   2201 expectation grows by the build's 16 new dual-form
   registrations (1 class a, 15 class b), from [120, 98] to
   [121, 113]. */
/* Amendment, November 25, 2026 (Chemistry 2202 6.11 forces rebuild): the six
   6.11 entries rebuilt from numeric to multiple choice are registered bimodal
   so they can serve Section B stripped: u2-52 class a (subscript-free formula
   key), u2-51, u2-53, u2-72, u2-73 and u2-74 class b (prose keys). The
   Chemistry 2202 expectation grows from [87, 31] to [88, 36]. */
/* Amendment, November 25, 2026 (choice-dependent stems unflagged, Jason's
   drop-in flag): math-2200 u3-derive-formula and math-2201
   u3-formula-substitution lose their class b registration and their
   CRMARKS lines; their stems ask what the next step is, or which
   substitution is correct, which cannot be answered without the choices.
   Both expectations drop one class b: math-2200 [54, 63] to [54, 62],
   math-2201 [121, 113] to [121, 112]. */
/* Amendment, November 26, 2026 (u1-npv-quadratic registration, Jason's
   ruling): math-3201 u1-npv-quadratic carried CR marks but no bimodal
   registration; after its November 25, 2026 audit retag to Level 2 it
   could deal unstripped into Section B. Registered class a (its key has
   the same pair form as u1-solve-quad-eq). The math-3201 expectation
   grows from [38, 48] to [39, 48]. */
/* Amendment, November 26, 2026 (Math 7 guide-audit removals, Jason's
   rulings 1, 2, 4 and 5): ten entries were removed from the Math 7 bank,
   among them u2-gap-order-ops-sr, the bank's one removed bimodal
   registration (class a). The math-7 expectation drops from [250, 23]
   to [249, 23]. */
/* Amendment, November 27, 2026 (Calculus Placement Test tranche,
   Math 3208): nine of the Version C written questions were authored
   as strippable multiple choice and registered class a, so the
   math-3208 expectation rises from [42, 67] to [51, 67]. */
/* Amendment, December 2, 2026 (Chemistry 3202 alignment audit fixes
   4 to 6 build): the prior-course families split out of u2-63
   became pkFlag sibling entries carrying their own registrations,
   u2-63-salt-formed-pk class a and u2-63-predict-products-pk
   class b, so the chem-3202 expectation rises from [84, 69] to
   [85, 70]. The same build's deleted Kb entries (u2-65-kb-calc,
   u2-65-kb-from-ka) carried no BIMODAL lines, and the December 2,
   2026 Level 3 build's two written 7.9 entries carry CRMARKS
   only, so neither moves this expectation. Verified against the
   assembled bank's BIMODAL map and against the pre-build bank
   (commit 313b3a2877, November 30, 2026: a 84, b 69). */
/* Amendment, December 2, 2026 (Physics 3204 alignment audit
   decisions build, ruling D3): u1-55-rebound was deleted from the
   bank with its class a registration, so the physics-3204
   expectation falls from [52, 30] to [51, 30]. Verified against
   the assembled bank's BIMODAL map and against the pre-build bank
   (commit 67607aac59, November 30, 2026: a 52, b 30, with
   u1-55-rebound registered class a). */
/* Amendment, December 8, 2026 (Math 9 combined-laws bimodal twin,
   Jason's direction): u3-combined-laws-evaluate, built earlier the
   same day as a numeric entry at 3 CR marks, gained a
   selected-response twin whose distractors apply named common
   errors, and is registered class a (its key is a plain integer).
   The math-9 expectation rises from [131, 58] to [132, 58] and
   the grand total in the header from 5,110 to 5,111. */
/* Amendment, December 10, 2026 (Math 2200 difference-of-squares level
   split, Jason's criterion that factoring a GCF and then a difference
   of squares is Level 2 work): u3-factor-diff-squares-gcf split out
   of u3-factor-trinomial and registered class b, its key a factored
   expression like the unit's other Level 2 factoring entries. The
   math-2200 expectation rises from [65, 66] to [65, 67] and the
   grand total in the header from 5,111 to 5,112. */
/* Amendment, December 16, 2026 (Math 9 Unit 3 bimodal completion
   pass, Jason's approval): six entries registered class a
   (u3-growth-power-mc, u3-laws-mixed-eval, u3-two-laws-context,
   u3-repeated-product-form and u3-power-from-product, the last two
   after their November 20 splits were implemented, and
   u3-zero-exponent-arises, authored the same day) and two entries
   registered class b (u3-find-the-error and u3-error-like-powers,
   the second authored the same day). The math-9 expectation rises
   from [133, 58] to [139, 60] and the grand total in the header
   from 5,112 to 5,120. u3-find-the-error also leaves the REMOVED
   list below (68 entries to 67): it was carried there from the
   November 20 residue set, and Jason's December 16 ruling
   registers it class b with its stem reworded to ask for the
   correction, so the stripped form stands alone. The French
   mirror's u3-find-the-error stays on the list; the French bank
   was not touched in this pass. */
/* Amendment, December 16, 2026 (later; Math 9 flaw sweep, French
   mirror pass): the French bank gains four class a registrations
   mirroring the English December 16 conversions and the new entry:
   u3-growth-power-mc (authored in English the same day, CRMARKS 2,
   registered in bank-u3.js), u3-evaluate-two-bases (Edit H mirror,
   CRMARKS 3 already carried), u3-laws-mixed-eval (CRMARKS 3) and
   u3-two-laws-context (CRMARKS 2), the last two converted from
   numeric response in the sweep. The math-9-fr expectation rises
   from [75, 59] to [79, 59] and the grand total in the header from
   5,120 to 5,124. The English split entries and the two entries
   authored in English on December 16, 2026 (u3-zero-exponent-arises,
   u3-error-like-powers) are not yet mirrored in the French bank, so
   the French counts stay below the English ones. */
/* Amendment, December 16, 2026 (G4 French follow-up, under Jason's
   standing mirror rule): the French bank now mirrors the rest of
   the Unit 3 completion. u3-zero-exponent-arises is registered
   class a and u3-error-like-powers class b, both mirrored from the
   English entries authored earlier the same day, and the
   u3-repeated-product-form split is implemented in the French
   bank, moving that entry from class b to class a to match the
   English end state (the u3-power-from-product split was already
   class a on both sides). The math-9-fr expectation rises from
   [79, 59] to [81, 59]: class a gains two (the new registration
   and the move), class b is unchanged (one gained from
   u3-error-like-powers, one lost to the move), and the grand
   total in the header rises from 5,124 to 5,126. */
/* Amendment, December 16, 2026 (science seeding pass, numeric
   census workstream, under Jason's standing equivalent-expression
   rule): u3-77-combustion-coeff in Chemistry 2202, whose assessed
   skill is balancing the combustion equation but whose missing
   coefficient was reachable by a single element count, was
   converted from numeric response to selected response and
   registered class a beside the CRMARKS 3 it already carried,
   mirroring its sibling u3-77-combustion-equation. The chem-2202
   expectation rises from [88, 36] to [89, 36] and the grand
   total in the header from 5,126 to 5,127. The pin is applied in
   the landing pass that pushes the science banks. */
/* Amendment, December 16, 2026 (landing pass, phases 2 and 3): the
   cross-course math sweep's conversion registrations land for Math
   1201 (u2-entire-radical-cr and u5-slope-from-form-cr class a;
   u3-factor-monic and u3-special-products class b: [77, 92] to
   [79, 94]) and Math 2200 (u5-simplify-evaluate class b: [65, 67]
   to [65, 68]); the phase 2 conversion of u5-gap-sub-mixed-dec-cr
   registers class a in Math 7 and its French mirror ([268, 34] to
   [269, 34] and [119, 38] to [120, 38]); and the G3 French port
   registers u3-combined-laws-evaluate class a in math-9-fr
   ([81, 59] to [82, 59]). The grand total in the header rises from
   5,127 to 5,135. The Math 3201 sweep registrations (five entries)
   are not pinned here: that course is held from this landing over
   the CR marks check on u1-simplify-gcf, and its expectation moves
   from [44, 71] to [45, 75] when the course is released. */
/* Amendment, December 16, 2026 (Math 3201 release, Jason's
   ruling): the course held from the landing above is released.
   Jason ruled that u1-simplify-gcf keeps its honest CRMARKS 1
   and its class b registration, and the gate check is amended
   instead: the gate serves the banks, and marks are never
   reverse-fitted to a gate. The entry is Level 1 and its
   LEVELBASIS reads "one cued step", so 1 is the honest count.
   The CR marks check below now floors at 1 for a Level 1 bimodal
   entry and stays at 2 for Level 2 and Level 3 entries; no other
   entry's floor moves. The five sweep registrations land with
   the course (u5-evaluate-common-base class a; u1-simplify-gcf,
   u1-two-step-simplify, u5-law-numeric and u5-simplify-eval
   class b), the math-3201 expectation moves from [44, 71] to
   [45, 75], and the grand total in the header rises from 5,135
   to 5,140. */
const EXPECT_BIMODAL = { /* course: [class a count, class b count] */
  "math-9": [139, 60] /* Dec 16, 2026 (later): the Unit 3 bimodal completion pass registered six class a and two class b entries, class a count 133 to 139 and class b count 58 to 60; see the amendment above. Dec 16, 2026: u3-evaluate-two-bases converted from numeric response to multiple choice and registered class a bimodal (Edit H), class a count 132 to 133. Dec 8, 2026: u3-combined-laws-evaluate gained its bimodal twin (class a, 131 to 132); see the amendment above. Nov 26, 2026: u2-gap-cylinder-sa-mc removed (ruling 2 duplicate), class a count 126 to 125; ruling 5 the same day removed u9-self-assessment (indicators 11.7 to 11.10 out of scope), class b count 39 to 38. Dec 3, 2026: Level 2 lane Unit 3 deepening added u3-pattern-then-sum (class a, 125 to 126) and u3-cube-volume-face, u3-expansion-value, u3-repeated-to-value, u3-test-the-claim (class b, 38 to 42). Dec 4, 2026: Level 2 lane Unit 9 deepening added seven class b entries, class b count 42 to 49. Dec 4, 2026: Level 2 lane Unit 7 deepening added five class a entries (u7-blades-rotation, u7-tessellation-turns-var, u7-artwork-types-var, u7-mirror-line, u7-arising-symmetry) and nine class b entries, class a count 126 to 131 and class b count 49 to 58 */, "math-9-fr": [82, 59] /* Dec 16, 2026 (G3 port): u3-combined-laws-evaluate registered class a, class a count 81 to 82; see the amendment above. Nov 26, 2026: French port of ruling 5 removed u9-self-assessment (class b), 40 to 39; see the math-9 note. Dec 3, 2026: French mirror of the Level 2 lane Unit 3 deepening added the same one class a and four class b entries, 69 to 70 and 39 to 43. Dec 4, 2026: French mirror of the Level 2 lane Unit 9 deepening added the same seven class b entries, class b count 43 to 50. Dec 4, 2026: French mirror of the Level 2 lane Unit 7 deepening added the same five class a and nine class b entries, class a count 70 to 75 and class b count 50 to 59. Dec 16, 2026 (later): the flaw sweep's French mirror pass registered u3-growth-power-mc, u3-evaluate-two-bases, u3-laws-mixed-eval and u3-two-laws-context class a, class a count 75 to 79; see the amendment above. Dec 16, 2026 (G4 follow-up): the Unit 3 completion mirrors registered u3-zero-exponent-arises class a and u3-error-like-powers class b, and the u3-repeated-product-form split moved that entry from class b to class a, class a count 79 to 81 and class b count unchanged at 59; see the amendment above */, "math-1201": [79, 94] /* Dec 16, 2026 (cross-course sweep): the conversions registered u2-entire-radical-cr and u5-slope-from-form-cr class a and u3-factor-monic and u3-special-products class b, class a count 77 to 79 and class b count 92 to 94; see the amendment above. Dec 4, 2026: Level 2 lane Unit 4 deepening added two class a entries (u4-sort-points, u4-plot-domain-range) and thirteen class b entries, class a count 75 to 77 and class b count 79 to 92; Dec 3, 2026: Level 2 lane Unit 3 deepening added nine class b entries, class b count 60 to 69; Dec 3, 2026: Level 2 lane Unit 2 deepening added three class a entries (u2-index-match, u2-perfect-factorization, u2-radical-mixed-check) and five class b entries (u2-rational-why, u2-zero-one-why, u2-subsets-gen, u2-approx-locate, u2-order-negative), class a count 69 to 72 and class b count 69 to 74; Dec 3, 2026: Level 2 lane Unit 1 deepening added three class a entries (u1-relation-compare, u1-referent-measure, u1-estimate-chain) and four class b entries (u1-justify-measure, u1-strategy-measure, u1-unit-analysis-2, u1-reasonable-2), class a count 72 to 75 and class b count 74 to 78; Dec 3, 2026: BIMODAL registration completed for u2-gcf-lcm-pair (class b, omitted in the Unit 2 deepening, so composed Section B papers could deal it as a raw multiple choice question), class b count 78 to 79 */, "math-1202": [115, 43],
  "math-8": [150, 31] /* Dec 4, 2026: the Unit 4 Level 2 depth build (remaining pre-midterm units) registered six class a (u4-vol-fill-added, u4-vol-scale-change, u4-net-fold-check, u4-net-opposite-face, u4-net-draw-dims, u4-net-missing-dims) and one class b (u4-position-claim), class a 144 to 150 and class b 30 to 31; earlier the same day the Unit 5 build registered seven class a and eight class b, class a 137 to 144 and class b 22 to 30 */, "math-8-fr": [78, 46] /* Dec 4, 2026: French mirror of the Unit 4 build, class a 72 to 78 and class b 45 to 46; earlier the same day the Unit 5 mirror build took class a 65 to 72 and class b 37 to 45 */,
  "math-7": [269, 34] /* Dec 16, 2026 (landing pass phase 2): u5-gap-sub-mixed-dec-cr converted to selected response and registered class a, class a count 268 to 269; see the amendment above. Dec 7, 2026: the Unit 3 Level 2 depth build registered u3-mixed-to-fraction and u3-tech-two-step class a and u3-predict-compare and u3-approx-identify class b, class a 266 to 268 and class b 32 to 34. Dec 4, 2026: Level 2 depth build (post-midterm queue) in Unit 6 registered u6-balance-two-moves class a and u6-equivalent-chain, u6-steps-sequence, u6-numberline-equation class b, class a 249 to 250 and class b 23 to 26. Dec 4, 2026: the Unit 5 build of the same queue registered u5-add-write-equation class a, class a 250 to 251. Dec 4, 2026: the Unit 8 build of the same queue registered six class a entries (u8-relate-chain, u8-bisector-scene, u8-angle-scene, u8-route-locate, u8-move-net, u8-distance-two) and four class b entries (u8-parallel-env-judge, u8-perp-env-judge, u8-axis-locate, u8-image-vertices), class a 251 to 257 and class b 26 to 30. Dec 4, 2026: the Unit 4 build (remaining pre-midterm units) registered nine class a entries (u4-para-height, u4-tri-double, u4-area-triangle-side, u4-estimate-squares, u4-draw-string, u4-missing-angle, u4-create-percent, u4-graph-combine, u4-graph-difference) and two class b entries (u4-pi-check, u4-media-percent-check), class a 257 to 266 and class b 30 to 32 */, "math-7-fr": [120, 38] /* Dec 16, 2026 (landing pass phase 2): French mirror of the u5-gap-sub-mixed-dec-cr conversion registered class a, class a count 119 to 120; see the amendment above. Dec 7, 2026: French mirror of the Unit 3 Level 2 depth build registered the same two class a and two class b entries as the English bank, class a 117 to 119 and class b 36 to 38. Nov 26, 2026: French port of the Math 7 audit removals took out u2-gap-order-ops-sr (class a), 100 to 99. Dec 4, 2026: French mirrors of the Unit 6 Level 2 depth build registered the same one class a and three class b entries, class a 99 to 100 and class b 27 to 30. Dec 4, 2026: the Unit 5 build of the same queue registered u5-add-write-equation and u5-sub-write-equation class a, class a 100 to 102. Dec 4, 2026: the Unit 8 build of the same queue registered the same six class a and four class b entries as the English bank, class a 102 to 108 and class b 30 to 34. Dec 4, 2026: the Unit 4 build (remaining pre-midterm units) registered the same nine class a and two class b entries as the English bank, class a 108 to 117 and class b 34 to 36 */,
  "math-2200": [65, 68] /* Dec 16, 2026 (cross-course sweep): the u5-simplify-evaluate conversion registered class b, class b count 67 to 68; see the amendment above. Dec 10, 2026: the difference-of-squares level split registered u3-factor-diff-squares-gcf class b (expression key, like the unit's other Level 2 factoring entries), class b 66 to 67 */, "math-2201": [121, 112], "math-3200": [57, 78], /* math-3200 class a 56 to 57 and class b 71 to 78 on Dec 4, 2026: the Level 2 depth build in Unit 1 registered eight entries (u1-model-return-level class a; u1-divide-missing-term, u1-zeros-to-function, u1-polynomial-sets, u1-graph-roles, u1-end-rules-pair, u1-features-from-equation and u1-equation-quartic-graph class b); math-3200 class a 50 to 56 and class b 67 to 71 on Dec 4, 2026: the Level 2 depth build in Unit 5 registered ten entries (u5-sketch-keypoints, u5-amplitude-effect, u5-period-effect, u5-shift-effect, u5-phase-effect and u5-general-solution-equation class a; u5-base-characteristics, u5-characteristics-full, u5-model-explain and u5-model-determine class b); math-3200 class a 48 to 50 and class b 55 to 67 on Dec 3, 2026: the Level 2 depth build in Unit 2 registered fourteen entries (u2-inv-restrict-gen and u2-trans-sketch-point class a; u2-inv-line, u2-inv-verify, u2-inv-quad, u2-inv-domran-steps, u2-trans-rule, u2-stretch-rule, u2-stretch-find-ab, u2-stretch-graph-eq, u2-refl-coord-rule, u2-refl-graph-points, u2-refl-yx-coord and u2-refl-yx-graph class b); math-2200 class a 61 to 65 and class b 63 to 66 on Dec 3, 2026: the Level 2 depth build in Unit 2 registered four entries class a (u2-graph-range, u2-vertex-table, u2-vertex-rule-a, u2-range-standard) and three entries class b (u2-translations-reverse, u2-write-from-xint, u2-error-cts-new); math-2200 class a 54 to 61 and class b 62 to 63 on Dec 3, 2026: the Level 2 depth build in Unit 1 registered seven entries class a (u1-diagram-derive, u1-sketch-describe, u1-quadrant-coterminal, u1-point-describe, u1-point-ratios-radical, u1-axis-ratio-pair, u1-solve-equation-dec) and one entry class b (u1-exact-values-pair); 61 to 62 on Nov 25, 2026: u6-why-insufficient registered class b under Route 1 of the Math 3200 written Level 3 strengthening plan; 62 to 64 on Dec 3, 2026: u4-conversion-error and u4-point-ratio-error registered class b in the trig equation fix batch split of u4-error-analysis; class a 46 to 47 on Dec 3, 2026: u4-solve-reciprocal-quadratic registered class a, completing its split from u6-solve-identity-sub (itself class a) in the same batch; class a 47 to 48 and class b 64 to 55 on Dec 3, 2026: the trig equation audit batch registered u5-solve-double-angle class a (Ruling 7) and deleted the nine Unit 5 and 6 PK entries, all class b (Ruling 6) */
  "math-3201": [45, 75] /* Dec 16, 2026 (release): the cross-course sweep's five registrations landed, class a count 44 to 45 (u5-evaluate-common-base) and class b count 71 to 75 (u1-simplify-gcf, u1-two-step-simplify, u5-law-numeric, u5-simplify-eval); see the amendment above. Dec 4, 2026: the Unit 1 Level 2 depth build registered u1-npv-product class a (non-permissible value list key, on the u1-npv-quadratic precedent), class a count 43 to 44, and u1-npv-why-pair, u1-equiv-restrictions, u1-create-equiv-check, u1-error-simplify-gen, u1-strategy-divide and u1-sub-cancel class b (statement and expression keys), class b count 65 to 71; Dec 4, 2026: the Unit 8 Level 2 depth build registered u8-cases-product and u8-factorial-fraction-flip class a (numeric and single-fraction keys), class a count 41 to 43, and u8-assumption-cost, u8-perm-strategy-apply, u8-identical-effect-pair, u8-order-pair and u8-comb-strategy-why class b (statement keys), class b count 60 to 65; Dec 4, 2026: the Unit 5 Level 2 depth build registered u5-convert-binomial, u5-data-fit-best, u5-graph-char-pair and u5-eq-char-pair class b (statement keys), class b count 56 to 60; Dec 4, 2026: the Unit 9 Level 2 depth build registered u9-determine-odds-set and u9-prob-perm-gap class a (single-ratio and single-fraction keys), class a count 39 to 41, and u9-media-convert, u9-odds-prob-pair, u9-convert-both-ways, u9-classify-by-count, u9-represent-regions, u9-create-me-pair and u9-dep-indep-compare class b (statement keys), class b count 49 to 56; Dec 3, 2026: the 9.6 coverage build registered u9-decision-odds and u9-decision-record class b (statement keys, like u9-decisions), class b count 47 to 49 */, "math-3208": [51, 67], "chem-3202": [85, 70],
  "bio-2201": [268, 79], "bio-3201": [209, 52],
  "sci-7": [55, 146], "sci-8": [67, 147], "sci-8-fr": [78, 142],
  "sci-7-fr": [21, 196], "sci-9": [53, 168], "sci-9-fr": [78, 152],
  "math-3202": [125, 37],
  "physics-3204": [51, 30], "math-2202": [114, 45], "physics-2204": [56, 39],
  "chem-2202": [89, 36] /* Dec 16, 2026: the science seeding pass converted u3-77-combustion-coeff to selected response and registered it class a, class a count 88 to 89; see the amendment above */, "sci-1206": [56, 123] /* Dec 15, 2026: the Unit 1 weather figure parity build registered sci-u1-psychro-read class a (percent key), class a count 55 to 56 */, "earth-3209": [388, 24]
};
const REMOVED = ["math-9:u1-ooo-first-error","math-9:u9-generalization-critique","math-9-fr:u1-ooo-first-error","math-9-fr:u3-find-the-error","math-9-fr:u9-generalization-critique","math-1201:u2-error","math-1201:u4-context-problem","math-1201:u4-domain-decision","math-1201:u4-function-repair","math-1201:u7-elevation-decision","math-2200:u1-law-proof-steps","math-2200:u2-evaluate-claim","math-2200:u2-why-quadratic","math-2200:u3-derive-discriminant-origin","math-2200:u3-discriminant-statements","math-2200:u3-error-analysis","math-2200:u3-error-cts-nonmonic","math-2200:u3-error-discriminant","math-2200:u3-error-graph-read","math-2200:u3-error-reduce","math-2200:u3-factor-test-explain","math-2200:u3-factor-test-which","math-2200:u3-method-compare","math-2200:u3-method-flawed-why","math-2200:u3-method-graph-approx","math-2200:u3-verify-methods","math-2200:u4-identity-truth","math-2200:u9-derive-formulas","math-2201:u3-formula-exact-roots","math-2201:u5-outlier-range","math-2201:u5-poll-position","math-2201:u5-sd-compare","math-3200:u6-proof-invalid-step","math-3201:u2-correct-the-claim-cr","math-3201:u8-reverse-count","math-3208:u3-behaviour-analysis","math-3208:u5-given-deriv","math-3208:u5-rat-arc","math-3208:u5-rat-second","math-2200:u5-solve-extraneous","math-3200:u1-modelling","math-3200:u3-sqrtf-evaluate","math-3200:u4-ratio-problem","math-3200:u5-model-build","math-3200:u7-model-from-data","math-3200:u9-patterns-coefficients","math-3200:u9-binomial-term","math-3200:u9-perm-constraints","math-3200:u9-comb-basic","math-3200:u9-comb-symmetry-solve","math-3201:u2-interpret-model","math-3201:u6-compare-frequency","math-3201:u6-deferred-offer","math-3201:u8-factorial-fraction","math-3208:u4-implicit","math-3208:u5-poly-critical","math-3208:u5-poly-second","math-3208:u5-rat-critical","math-3208:u6-tangent-trig","math-3208:u6-extrema-trig","math-3208:u7-tangent-extremum","math-3208:u7-log-diff-compute","chem-3202:u1-51-rate-explain","chem-3202:u1-52-rate-scenario","chem-3202:u3-79-calorimetry-error","chem-3202:u4-84-label-scenario","chem-3202:u4-84-build-cell"];

/* ---------- harness (mirrors gate-testmap) ---------- */
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
const COURSES = window.COURSES;
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
window.__COURSE = COURSES["math-2201"];
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
function extractFn(src, name) {
  const start = src.indexOf("function " + name + "(");
  if (start < 0) throw new Error("missing function " + name);
  let i = src.indexOf("{", start), depth = 0;
  for (let j = i; j < src.length; j++) { if (src[j] === "{") depth++; else if (src[j] === "}") { depth--; if (depth === 0) return src.slice(start, j + 1); } }
  throw new Error("unbalanced " + name);
}
/* December 2, 2026: drawSet now ends in the ramp ordering, so its
   helpers are extracted too. */
for (const n of ["poolFor", "scopeCap", "levelTargets", "canonQ", "probeType", "subsetSumMarks", "bimodalClass", "isContextual", "stripQ", "composeExam", "testMapList", "testPlanFor", "isPK", "drawSet", "drawSheetSet", "spreadOrder", "grainIndexFor", "rampSortItems", "topicGrainList", "topicMapOf", "topicInds", "extraKindOf", "splitSelectedExtras"]) eval(extractFn(html, n));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints) { var e = { id, unit, indicators, level, kind, gen }; if (hints) { e.hint1 = hints[0] || ""; e.hint2 = hints[1] || ""; } BANK.push(e); }
var CR_MARKS = {}, BIMODAL = {};
var BIMODAL_OFF = false;
function loadBank(cid) {
  BANK.length = 0; _probeCache = {};
  window.__COURSE = COURSES[cid];
  eval(fs.readFileSync(ROOT + "/banks/" + cid + ".js", "utf8"));
  CR_MARKS = window.__BANK_CRMARKS || {};
  BIMODAL = window.__BANK_BIMODAL || {};
  return BANK;
}
var _probeCache = {};
function detexGate(s) { /* the gate's own plain reading of an option's text */
  let t = String(s == null ? "" : s).replace(/\\\(|\\\)|\\\[|\\\]/g, " ").replace(/\$+/g, " ")
    .replace(/\\sqrt\{((?:[^{}]|\{[^{}]*\})*)\}/g, "sqrt($1)")
    .replace(/\\d?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "$1/$2")
    .replace(/\\infty/g, "infinity")
    .replace(/\\pi/g, "pi").replace(/\\theta/g, "theta").replace(/\\alpha/g, "alpha").replace(/\\beta/g, "beta").replace(/\\gamma/g, "gamma").replace(/\\Delta/g, "Delta").replace(/\\delta/g, "delta")
    .replace(/\\pm/g, "±").replace(/\\times/g, "×").replace(/\\leq/g, "<=").replace(/\\geq/g, ">=").replace(/\\neq/g, "≠")
    .replace(/\\(?:text|mathrm|mathbf|mathit|operatorname)\{([^{}]*)\}/g, "$1")
    .replace(/\\%/g, "%").replace(/\\,/g, "")
    .replace(/\\[a-zA-Z]+/g, " ").replace(/[{}]/g, " ").replace(/\\/g, " ");
  return t.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}
function gateVariants(want) { /* accepted-form set for a class (a) text answer */
  const vs = new Set();
  const add = s => { s = String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); if (s) vs.add(s); };
  add(want);
  const xm = want.match(/^x\s*=\s*(.+)$/); if (xm) add(xm[1]);
  for (const s of [...vs]) {
    if (s.includes("infinity")) add(s.replace(/infinity/g, "inf"));
    add(s.replace(/±/g, "+/-")); add(s.replace(/×/g, "x")); add(s.replace(/≠/g, "!=")); add(s.replace(/\bpi\b/g, "π"));
  }
  return vs;
}
function entryById(id) { return BANK.find(e => e.id === id); }

/* ---------- 1 and 2: registration and strip form ---------- */
for (const cid of Object.keys(EXPECT_BIMODAL)) {
  loadBank(cid);
  const ids = Object.keys(BIMODAL);
  const na = ids.filter(i => BIMODAL[i] === "a").length, nb = ids.filter(i => BIMODAL[i] === "b").length;
  ok(na === EXPECT_BIMODAL[cid][0] && nb === EXPECT_BIMODAL[cid][1],
    cid + ": BIMODAL counts a=" + na + " b=" + nb + ", expected " + EXPECT_BIMODAL[cid].join("/"));
  for (const id of ids) {
    const e = entryById(id);
    ok(!!e, cid + " " + id + ": bimodal entry exists in the bank");
    if (!e) continue;
    /* Dec 16, 2026 (Jason's ruling, Math 3201 release): the marks
       floor is 1 for a Level 1 bimodal entry, whose honest basis
       can be a single cued step, and stays 2 for Level 2 and
       Level 3 entries. See the amendment above EXPECT_BIMODAL. */
    const minMarks = e.level === 1 ? 1 : 2;
    ok(CR_MARKS[id] >= minMarks, cid + " " + id + ": bimodal entry keeps CR marks >= " + minMarks + (e.level === 1 ? " (Level 1 floor)" : ""));
    let bad = 0, checked = 0;
    for (let d = 0; d < 40 && checked < 25; d++) {
      let q0; try { q0 = e.gen(); } catch (err) { bad++; break; }
      if (!q0 || q0.type !== "mc") continue;
      checked++;
      q0._entry = e;
      const optsBefore = q0.options.slice();
      const q = stripQ(q0);
      if (q.type === "mc" || q.options !== undefined) bad++;
      if (q.prompt !== q0.prompt || q.solution !== q0.solution) bad++;
      if (q0.options.join("\u0001") !== optsBefore.join("\u0001")) bad++; /* strip must not mutate the draw */
      if (q.answerText !== String(optsBefore[q0.correct])) bad++;
      const want = detexGate(optsBefore[q0.correct]);
      if (BIMODAL[id] === "a") {
        const numT = want.replace(/[$,%°]/g, "").replace(/,/g, "").trim();
        if (/^[-+]?(\d+\.?\d*|\.\d+)$/.test(numT)) {
          if (q.type !== "num" || Math.abs(parseFloat(numT) - q.answer) > q.tol + 1e-12) bad++;
        } else {
          if (q.type !== "text" || !(q.answers || []).some(a => gateVariants(want).has(a))) bad++;
        }
      } else {
        if (q.type !== "text" || q.selfCheck !== true) bad++;
      }
    }
    ok(checked >= 20, cid + " " + id + ": drew " + checked + " mc questions to strip-check");
    ok(bad === 0, cid + " " + id + ": strip form clean over draws (" + bad + " bad)");
  }
}
for (const tag of REMOVED) {
  const [cid, id] = tag.split(":");
  if (!EXPECT_BIMODAL[cid] && cid !== "chem-3202") continue;
  loadBank(cid);
  ok(CR_MARKS[id] === undefined, tag + ": no CR marks after registration");
  ok(BIMODAL[id] === undefined, tag + ": not registered bimodal");
}

/* ---------- 3: unit papers (test scope) and the toggle on
   multi-unit composed papers ---------- */
function paperInvariants(cid, res, mode) {
  if (!res) { ok(false, cid + ": composeExam returned null (" + mode + ")"); return; }
  const srIds = {}, crIds = {};
  for (const it of res.srItems) {
    srIds[it.q._entry.id] = 1;
    if (mode === "off") ok(!bimodalClass(it.q._entry), cid + ": toggle off deals no bimodal entry in Section A (" + it.q._entry.id + ")");
  }
  for (const it of res.crItems) {
    crIds[it.q._entry.id] = 1;
    ok(it.q.type !== "mc", cid + ": no multiple-choice question in Section B (" + mode + ", " + it.q._entry.id + ")");
    if (bimodalClass(it.q._entry)) ok(it.q.stripped === true, cid + ": bimodal Section B item is stripped (" + it.q._entry.id + ")");
    if (mode === "on") ok(!bimodalClass(it.q._entry), cid + ": toggle on deals no bimodal entry in Section B (" + it.q._entry.id + ")");
  }
  for (const id of Object.keys(crIds)) ok(!srIds[id], cid + ": entry " + id + " serves only one section (" + mode + ")");
}
for (const cid of Object.keys(EXPECT_BIMODAL)) {
  loadBank(cid);
  const units = [...new Set(BANK.map(e => e.unit))].sort((a, b) => a - b);
  for (const u of units) {
    BIMODAL_OFF = false; paperInvariants(cid + " U" + u, composeExam([u], [], false), "test");
    BIMODAL_OFF = true; paperInvariants(cid + " U" + u, composeExam([u], [], false), "test");
  }
  /* Multi-unit composed papers are practice papers, where the
     toggle governs placement. Courses whose composer is
     single-unit only return null here and are skipped. */
  if (units.length >= 2) {
    BIMODAL_OFF = false;
    const resOn = composeExam([units[0], units[1]], [], false);
    if (resOn) paperInvariants(cid + " multi", resOn, "on");
    BIMODAL_OFF = true;
    const resOff = composeExam([units[0], units[1]], [], false);
    if (resOff) paperInvariants(cid + " multi", resOff, "off");
  }
}
BIMODAL_OFF = false;

/* ---------- 4: test scope, targets from the plan data ---------- */
let testCount = 0;
for (const cid of Object.keys(COURSES)) {
  const C = COURSES[cid];
  if (!C.testMap) continue;
  loadBank(cid);
  for (const u of Object.keys(C.testMap)) {
    for (const t of C.testMap[u]) {
      const plan = testPlanFor(C, +u, t.test);
      if (!plan) continue;
      testCount++;
      for (const off of [false, true]) {
        BIMODAL_OFF = off;
        let exact = 0;
        for (let trial = 0; trial < 3; trial++) {
          const res = composeExam([+u], [], false, plan);
          if (!res) continue;
          if (!res.short && res.srMarks === plan.sr && res.crMarks === plan.cr) exact++;
          paperInvariants(cid + " U" + u + " T" + t.test, res, "test");
        }
        ok(exact >= 2, cid + " U" + u + " T" + t.test + ": fills exactly under the blueprint with toggle " + (off ? "off" : "on") + " (" + exact + "/3)");
      }
    }
  }
}
BIMODAL_OFF = false;
ok(testCount >= 95, "mapped tests swept: " + testCount);

/* ---------- 5: sheets ---------- */
for (const cid of ["math-2201", "math-9", "chem-3202"]) {
  loadBank(cid);
  const units = [...new Set(BANK.map(e => e.unit))].sort((a, b) => a - b).slice(0, 3);
  /* December 2, 2026: these are legacy-shape sheet settings (the
     two-count form old links restore), flagged as applyURL flags
     them; the cases keep verifying the legacy draw's discipline. */
  const base = { units, inds: [], mix: [20, 60, 20], order: "unit", midCap: false, finalCap: false, sheetLegacy: true };
  let s = Object.assign({}, base, { mcCount: 0, ncCount: 10, bimodal: false });
  let r = drawSheetSet(s);
  ok(r.items.every(q => q.type !== "mc"), cid + ": choices-off constructed sheet carries no multiple-choice item");
  s = Object.assign({}, base, { mcCount: 10, ncCount: 0, bimodal: false });
  r = drawSheetSet(s);
  ok(r.items.every(q => !bimodalClass(q._entry)), cid + ": choices-off multiple-choice sheet carries no bimodal entry");
  s = Object.assign({}, base, { mcCount: 0, ncCount: 10, bimodal: true });
  r = drawSheetSet(s);
  ok(r.items.every(q => !bimodalClass(q._entry)), cid + ": choices-on constructed sheet carries no bimodal entry");
}

console.log("GATE-BIMODAL: " + pass + " passed, " + fail + " failed");
if (fails.length) { console.log("FAIL: " + fails.join(" | ")); process.exit(1); }
