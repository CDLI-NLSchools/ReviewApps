#!/usr/bin/env node
/* Gate 1 (load) for Math 3200: chassis helpers + courses.js + the
   assembled Math 3200 bank module evaluate cleanly; BANK has 225
   entries (per unit 26/24/21/27/24/27/22/25/29; the PK tranche of
   November 16, 2026 added 49 flagged entries across all nine units;
   Unit 6 gained the two
   full-proof CR entries u6-proof-direct and u6-proof-strategy on
   Nov 13, 2026, and Unit 9 gained the grid-pathway CR entries
   u9-pathways and u9-pathways-context the same day, split across
   Levels 2 and 3 by ruling 49; Unit 4 gained the Numerical Response
   entry u4-nr-exact-code and Unit 6 the Numerical Response entries
   u6-nr-matching and u6-nr-exact-code the same day, build step 6);
   window.__BANK_CRMARKS has 134 keys (the standalone bank
   source's CR_MARKS map, carried as manifest comments); every
   registered indicator has entries and no entry uses an unregistered
   code; every entry generates a prompt in this shell and every
   multiple choice generation has exactly four options.
   Amended November 20, 2026 at the bimodal build landing: the
   build added six entries (Unit 3 two, Unit 7 one, Unit 8 three)
   and moved eleven entries out of the CR manifest while three
   written entries joined it, taking the bank to 225, the
   manifest to 134 keys and the per-unit counts of Units 3, 7
   and 8 to 21, 22 and 25. */
/* Pin update, November 20, 2026 (Phase B written backfill): census pins updated for the two written entries added to Unit 3 (bank 227, CR manifest 136 keys, Unit 3 count 23); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
ok(window.COURSES && window.COURSES["math-3200"], "math-3200 registered");
window.__COURSE = window.COURSES["math-3200"];
ok(window.__COURSE.listed === true, "math-3200 is listed (in the picker since Nov 12, 2026)");
ok(window.__COURSE.subject === "Mathematics" && window.__COURSE.grade === 12, "picker metadata: Mathematics, grade 12");

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const helperBlock = blocks.find(b => b.includes("function mcq"));
ok(!!helperBlock, "helpers block found in built shell");
eval(helperBlock.replace(/"use strict";/g, ""));
ok(typeof mcq === "function" && typeof numq === "function" && typeof textq === "function" && typeof varset === "function", "mcq/numq/textq/varset defined");
ok(window.__COURSE && UNITS[1] === "Polynomial Functions" && UNITS[9] === "Permutations, Combinations, and the Binomial Theorem", "UNITS read from the course config");
ok(Object.keys(UNITS).length === 9, "UNITS has 9 units, saw " + Object.keys(UNITS).length);
ok(Object.keys(INDICATORS).length === 137, "INDICATORS has 137 codes, saw " + Object.keys(INDICATORS).length);

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/math-3200.js", "utf8"));

/* Pin update, November 25, 2026 (written companion entry): bank 227 to 228 and Unit 6 count 27 to 28 for u6-proof-invalid-step-cr, the three-part written companion to u6-proof-invalid-step built on Jason's ruling; CR manifest pin below updated the same day. */
/* Pin update, November 29, 2026 (Route 2 pilot): bank 230 to 234 and Unit 4 count 27 to 31 for the four written Level 3 entries of the Route 2 pilot (u4-equation-from-solutions, u4-exactly-one-solution, u4-domain-check-solution, u4-sector-all-pairs); CR manifest pin below updated the same day. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (trig equation fix batch): bank 234 to 237 (the reciprocal split out of u6-solve-identity-sub and the two-way split of u4-error-analysis add three entries; u6-solve-quadratic moved to Unit 4 and u6-approx-solutions to Unit 5), Unit 4 count 31 to 35, Unit 5 count 24 to 25, Unit 6 count 28 to 26; CR manifest pin below updated the same day. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (trig equation audit batch, Rulings 5 to 7): bank 237 to 229 (the nine Unit 5 and 6 PK deletions of Ruling 6, net of the family H split entry u5-solve-double-angle added by Ruling 7), Unit 5 count 25 to 21, Unit 6 count 26 to 22, CR manifest 211 to 203 keys; values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (Level 2 depth build, Unit 2): bank 229 to 243 and Unit 2 count 24 to 38 for the fourteen new Level 2 entries (u2-inv-line, u2-inv-verify, u2-inv-quad, u2-inv-domran-steps, u2-inv-restrict-gen, u2-trans-rule, u2-trans-sketch-point, u2-stretch-rule, u2-stretch-find-ab, u2-stretch-graph-eq, u2-refl-coord-rule, u2-refl-graph-points, u2-refl-yx-coord, u2-refl-yx-graph); CR manifest pin below updated the same day. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, Unit 5): bank 243 to 253 and Unit 5 count 21 to 31 for the ten new Level 2 entries (u5-sketch-keypoints, u5-base-characteristics, u5-amplitude-effect, u5-period-effect, u5-shift-effect, u5-phase-effect, u5-characteristics-full, u5-model-explain, u5-model-determine, u5-general-solution-equation); CR manifest pin below updated the same day. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(BANK.length === 253, "BANK has 253 entries (243 plus the ten Unit 5 Level 2 depth build entries of December 4, 2026), saw " + BANK.length);
const crKeys = Object.keys(window.__BANK_CRMARKS || {});
/* Pin update, November 20, 2026 (reverse bimodal registration, Level 3): census pins updated to the bank after the registration of the 66 strippable entries (24 class a, 42 class b, 141 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathematics 3200: CR manifest 202 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, November 25, 2026 (Route 1 written-eligibility registration): CR manifest 202 to 203 keys for u6-why-insufficient (3 marks, class b), registered under the Math 3200 Units 6 to 9 written Level 3 strengthening plan; verified from the assembled bank the same day. Raised to 204 later the same day for u6-proof-invalid-step-cr (4 marks). */
ok(crKeys.length === 227, "__BANK_CRMARKS has 227 keys (217 plus the ten Unit 5 Level 2 depth build registrations of December 4, 2026), saw " + crKeys.length);
const bankIds = new Set(BANK.map(e => e.id));
ok(crKeys.every(k => bankIds.has(k)), "every CR key is a bank entry id");
ok(bankIds.size === BANK.length, "entry ids are unique");

const census = {}, perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; e.indicators.forEach(c => { census[c] = (census[c] || 0) + 1; }); });
const wantPerUnit = { 1: 26, 2: 38, 3: 23, 4: 35, 5: 31, 6: 22, 7: 22, 8: 25, 9: 31 };
ok(JSON.stringify(perUnit) === JSON.stringify(wantPerUnit), "per-unit counts (26/38/23/35/31/22/22/25/31; Unit 5 restated December 4, 2026 by the Level 2 depth build: ten new entries; Unit 2 restated December 3, 2026 by the Level 2 depth build: fourteen new entries; Units 5 and 6 restated December 3, 2026 by the trig equation audit batch: Unit 5 lost its five PK entries and gained the family H split entry, Unit 6 lost its four rational-expression PK entries), saw " + JSON.stringify(perUnit));
const codes = Object.keys(window.__COURSE.indicators);
const empty = codes.filter(c => (census[c] || 0) < 1);
ok(empty.length === 0, "indicators with no entries: " + empty.join(", "));
const unknown = Object.keys(census).filter(c => !window.__COURSE.indicators[c]);
ok(unknown.length === 0, "entries tagged with unregistered codes: " + unknown.join(", "));

// every entry generates in this shell; MC draws carry exactly 4 options
let genBad = 0, mcBad = 0;
for (const e of BANK) {
  for (let i = 0; i < 25; i++) {
    let q; try { q = e.gen(); } catch (err) { genBad++; break; }
    if (!q || !q.prompt) { genBad++; break; }
    if (q.type === "mc" && (!q.options || q.options.length !== 4)) { mcBad++; break; }
  }
  if (genBad > 4) break;
}
ok(genBad === 0, "entries that threw or produced no prompt: " + genBad);
ok(mcBad === 0, "entries producing MC questions without exactly 4 options: " + mcBad);

console.log("entries: " + BANK.length + " per unit: " + JSON.stringify(perUnit) + "; CR keys: " + crKeys.length);
console.log("coverage: " + codes.map(c => c + "=" + census[c]).join(" "));
console.log(fails.length ? "GATE-LOAD-MATH-3200 FAIL: " + fails.join(" | ") : "GATE-LOAD-MATH-3200 PASS");
process.exit(fails.length ? 1 : 0);
