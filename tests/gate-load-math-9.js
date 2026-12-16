#!/usr/bin/env node
/* Gate 1 (load parity) for the Math 9 port:
     node tests/gate-load-math-9.js
   - courses.js carries a math-9 entry (Mathematics, grade 9,
     listed:false, longName "Mathematics 9") beside the untouched
     math-1202 entry.
   - The bank module registers the standalone's 221 entries in
     the standalone's per-unit counts (18/25/33/29/32/19/26/16/23)
     plus the Math 9 PK tranche's 73 entries (November 15, 2026;
     banks/math-9/bank-pk.js), for 294 entries in per-unit counts
     29/34/41/35/39/27/34/22/33, plus two ordinary Unit 9 entries
     (u9-gap-fix-the-survey-cr and u9-gap-decision-evidence-cr)
     added the same day under Jason's Option 1 ruling on the
     Math 8 PK tranche, because flagging the two expected count
     entries left Unit 9's exam-eligible CR pool short of its
     unit test target: 296 entries in per-unit counts
     29/34/41/35/39/27/34/22/35. The Band 3 Piece 1 fluency
     strand (November 16, 2026) adds 30 copied entries in the
     strand section of bank-pk.js (Unit 1 +22, Unit 5 +5,
     Unit 9 +3): 326 entries in per-unit counts
     51/34/41/35/44/27/34/22/38. The repeat-fix tranche
     (November 19, 2026) adds eight Level 2 multiple-choice
     entries to Unit 2 in bank-fix.js, deepening the unit's
     Level 2 MC pool from 2 entries to 10 against its unit
     test's 7-item Level 2 band: 334 entries in per-unit
     counts 51/42/41/35/44/27/34/22/38. A Level 3 follow-up
     entry the same day adds one Level 3 multiple-choice
     entry to Unit 2 in bank-fix.js (u2-gap-pyramid-roof-mc),
     taking the unit's Level 3 MC pool from 2 entries to 3
     against its 2-item Level 3 band and closing the
     structural repeat of u2-best-estimate-side: 335 entries
     in per-unit counts 51/43/41/35/44/27/34/22/38; the November
     19, 2026 bimodal build then added three Unit 8 entries and
     moved three entries out of the CR manifest, for 338 entries
     in per-unit counts 51/43/41/35/44/27/34/25/38. Its CR_MARKS
     manifest equals the standalone bank source's own CR_MARKS
     literal plus the two Option 1 additions, less the build's
     three removals (108 keys; 42 at 2 marks and 66 at 3).
   - Every entry carries both staged hints (the bank's E is
     called with the hint pair; the shell's E stores them as
     hint1/hint2, as the standalone's does).
   - Every indicator code is covered (108 codes), every
     UNIT_IND placement (108) has an entry in its unit, and no
     entry uses an unregistered code.
   - Every entry generates 25 clean questions; a multiple-choice
     draw carries exactly 4 options and full per-answer feedback. */
/* Pin update, November 20, 2026 (Phase B written backfill): census pins updated for the one written entry added to Unit 9 (bank 339, CR manifest 109 keys, 43 entries at 2 marks, Unit 9 count 39); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
const fs = require("fs");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
const C = window.COURSES["math-9"];
ok(!!C, "courses.js registers math-9");
ok(C.listed === true, "math-9 is listed (in the picker since Nov 12, 2026)");
ok(C.subject === "Mathematics" && C.grade === 9, "subject Mathematics, grade 9");
ok(C.storagePrefix === "m9", "storagePrefix m9, saw " + C.storagePrefix);
ok(C.longName === "Mathematics 9", "longName Mathematics 9 (ruling 5), saw " + C.longName);
ok(C.title === "Math 9 Review: Practice Question Bank", "title is the standalone's, saw " + C.title);
ok(C.hints === true, "hints flag on (every entry carries a two-stage hint)");
ok(C.timerNote === "1 hour 30 minutes", "timerNote names the real exam's length (ruling 3), saw " + C.timerNote);
ok(JSON.stringify(C.sheetWork) === JSON.stringify(["Show all your work in the space provided.", "Show all your work on your own paper."]),
   "sheetWork carries the standalone's sheet header strings (ruling 4)");
ok(C.exam && C.exam.fallback && C.exam.fallback.total === 35 && C.exam.fallback.srCount === 18 && C.exam.fallback.crMarks === 17,
   "exam.fallback carries the junior pooled blueprint (35 marks, SR 18, CR 17)");
ok(JSON.stringify(C.exam.fallback.levels) === "[7,21,7]" && JSON.stringify(C.exam.fallback.crL3) === "[6,5,7]",
   "fallback level totals [7,21,7] and CR Level 3 preference [6,5,7]");
ok(C.unitTest && C.unitTest.total === 25 && C.unitTest.sr === 11 && C.unitTest.cr === 14,
   "unitTest is 25 marks (SR 11, CR 14)");
ok(window.COURSES["math-1202"] && window.COURSES["math-1202"].subject === "Mathematics",
   "the math-1202 entry is a separate, untouched course");

/* The shell's own engine helpers, taken from the built
   index.html (the script block carrying mcq): this bank's
   generators call the chassis's mcq dialect (prompt, correct,
   distractors, solution), numq, ri, pick, fmt, fmtF and the SVG
   text primitive _txt, so the gate generates with the shell's
   real implementations, not copies. */
const built = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...built.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const helperBlock = blocks.find(b => b.includes("function mcq"));
ok(!!helperBlock, "helpers block found in built shell");
eval(helperBlock.replace(/"use strict";/g, ""));
ok(typeof mcq === "function" && typeof numq === "function" && typeof varset === "function",
   "mcq/numq/varset defined by the shell's helper block");

var BANK = [];
/* The shell's own E (build-shell.py bank loader): stores the
   optional hint pair as hint1/hint2. */
function E(id, unit, indicators, level, kind, gen, hints) {
  const e = { id, unit, indicators, level, kind, gen };
  if (hints) { e.hint1 = hints[0] || ""; e.hint2 = hints[1] || ""; }
  BANK.push(e);
}
eval(fs.readFileSync(ROOT + "/banks/math-9.js", "utf8"));
const CR = window.__BANK_CRMARKS || {};
if (typeof globalThis.CR_MARKS === "undefined") globalThis.CR_MARKS = CR;

ok(Object.keys(C.units).length === 9, "UNITS has 9 units, saw " + Object.keys(C.units).length);
/* Pin update, November 26, 2026 (Math 9 guide audit, Jason's ruling 5): indicators
   11.7 to 11.10 ruled out of scope as project outcomes (assessed through the data
   project, not on any test; the Math 2201 Unit 9 call). Registry 108 to 104 codes
   and placements; the four recognition entries serving them removed (bank 337 to
   333, Unit 9 39 to 35, CR manifest 263 to 260, split 174/89 to 171/89). The PK
   centre-measures and graphing-data entries keep their skills with no indicator
   tag. No bank content was changed to fit this gate. */
ok(Object.keys(C.indicators).length === 104, "INDICATORS has 104 codes, saw " + Object.keys(C.indicators).length);
ok(C.units[1] === "Rational Numbers", "Unit 1 is Rational Numbers, saw " + C.units[1]);
ok(C.units[9] === "Probability and Statistics", "Unit 9 is Probability and Statistics, saw " + C.units[9]);
const placements = Object.values(C.unitInd).reduce((n, a) => n + a.length, 0);
ok(placements === 104, "UNIT_IND has 104 placements, saw " + placements);

/* Pin update, November 26, 2026 (Math 9 guide audit, Jason's ruling 2): two Unit 2
   single-solid surface area entries removed as duplicates of existing PK entries
   (bank 339 to 337, CR manifest 265 to 263, split 175/90 to 174/89, Unit 2 43 to 41);
   u1-gap-mean-target-cr and u9-gap-complement-pct-cr PK-flagged in place. No bank
   content was changed to fit this gate. */
/* Pin update, December 3, 2026 (Level 2 lane, Math 9 Unit 3 deepening): six new
   Level 2 entries, one for each Unit 3 code that had no Level 2 carrier (3.4, 3.6,
   3.7, 3.9, 3.10, 3.11): bank 333 to 339, Unit 3 41 to 47, CR manifest 260 to 266,
   split 171/89 to 175/91. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 lane, post-midterm queue, Math 9 Unit 9
   deepening): seven new Level 2 entries, one for each Unit 9 code that was fragile
   or had no Level 2 carrier (12.1, 12.2, 12.3, 11.2, 11.3, 11.4, 11.5): bank 339
   to 346, Unit 9 35 to 42, CR manifest 266 to 273, split 175/91 to 180/93. No bank
   content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 lane, post-midterm queue, Math 9 Unit 7
   deepening): fourteen new Level 2 entries, one for each Unit 7 code that was
   fragile or had no Level 2 carrier (10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.9,
   10.10, 10.11, 10.12, 10.13, 10.14, 10.16, 10.18): bank 346 to 360, Unit 7 34
   to 48, CR manifest 273 to 287, split 180/93 to 188/99. No bank content was
   changed to fit this gate. */
/* Pin update, December 8, 2026 (combined-laws build, Jason's commission from
   Math Makes Sense 9 Example 5): one new Level 2 entry in Unit 3
   (u3-combined-laws-evaluate, 3 marks): bank 360 to 361, Unit 3 47 to 48,
   CR manifest 287 to 288, split 188/99 to 188/100. No bank content was
   changed to fit this gate. */
/* Pin update, December 16, 2026 (no-bolt-on rewrite, Jason's ruling): one new
   Level 1 entry in Unit 3 (u3-growth-power-mc, split off the rewritten
   u3-gap-growth-excess-cr): bank 361 to 362, Unit 3 48 to 49. The same pass
   rewrote four entries in place and changed two levels (u1-gap-mean-target-cr
   and u3-pattern-then-sum, each 2 to 1); the CR manifest is unchanged at 288
   keys, split 188/100. No bank content was changed to fit this gate. */
/* Pin update, December 16, 2026 (later; Unit 3 bimodal completion pass,
   Jason's approval): four new entries in Unit 3 (u3-repeated-product-form-choice
   and u3-power-from-product-choice, the choice-referencing halves of the
   November 20 splits, plus u3-zero-exponent-arises and u3-error-like-powers):
   bank 362 to 366, Unit 3 49 to 53. Eight Unit 3 entries registered bimodal
   with CR marks in the same pass (four at 2 marks, four at 3 marks): CR
   manifest 288 to 296, split 188/100 to 192/104. No bank content was changed
   to fit this gate. */
ok(BANK.length === 366, "bank registers 366 entries, saw " + BANK.length);
const perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; });
const wantPerUnit = { 1: 51, 2: 41, 3: 53, 4: 35, 5: 44, 6: 27, 7: 48, 8: 25, 9: 42 };
Object.keys(wantPerUnit).forEach(u =>
  ok(perUnit[u] === wantPerUnit[u], "Unit " + u + " has " + wantPerUnit[u] + " entries, saw " + perUnit[u]));

/* Pin update, November 20, 2026 (reverse bimodal registration, Grade 9): census pins updated to the bank after the registration of the 156 strippable entries (122 class a, 34 class b, 336 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathematics 9: CR manifest 265 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(Object.keys(CR).length === 296, "CR_MARKS manifest has 296 keys, saw " + Object.keys(CR).length);
const ids = new Set(BANK.map(e => e.id));
ok(Object.keys(CR).every(k => ids.has(k)), "every CR key is a bank entry id");
const at2 = Object.values(CR).filter(v => v === 2).length;
const at3 = Object.values(CR).filter(v => v === 3).length;
ok(at2 === 192 && at3 === 104, "CR marks split 192 at 2 and 104 at 3 (the standalone literal's own split plus the Option 1 pair at 3 each, less the three entries the bimodal build moved out of the manifest at 2 marks each, plus the Phase B backfill entry at 2 marks, plus the Level 2 lane's four 2-mark and two 3-mark Unit 3 entries of December 3, 2026, plus its five 2-mark and two 3-mark Unit 9 entries of December 4, 2026, plus its eight 2-mark and six 3-mark Unit 7 entries of December 4, 2026, plus the combined-laws entry at 3 marks of December 8, 2026, plus the Unit 3 bimodal completion pass of December 16, 2026: four entries at 2 marks (u3-growth-power-mc, u3-two-laws-context, u3-repeated-product-form, u3-power-from-product) and four at 3 marks (u3-find-the-error, u3-laws-mixed-eval, u3-zero-exponent-arises, u3-error-like-powers)), saw " + at2 + "/" + at3);

const noHint = BANK.filter(e => !e.hint1 || e.hint1.length <= 3 || !e.hint2 || e.hint2.length <= 3).length;
ok(noHint === 0, "every entry carries a non-empty hint1 and hint2, saw " + noHint + " without");

/* Coverage counting rule, November 26, 2026 (Jason's ruling: prior
   knowledge must not count toward indicator coverage): coverage and
   placements count regular entries only, as in gate-load-math-8.js
   since the D5 tightening. An entry is prior knowledge if it carries
   pkFlag. The unregistered-code check below still counts every entry.
   Measured the same day: no indicator or placement in this bank rests
   only on PK entries, so this gate's outcome is unchanged. */
const covered = new Set();
BANK.forEach(e => { if (!e.pkFlag) e.indicators.forEach(c => covered.add(c)); });
const uncoveredCodes = Object.keys(C.indicators).filter(c => !covered.has(c));
ok(uncoveredCodes.length === 0, "every indicator code has at least one regular (non-PK) entry, uncovered: " + uncoveredCodes.join(","));
const unregistered = new Set();
BANK.forEach(e => e.indicators.forEach(c => { if (!C.indicators[c]) unregistered.add(c); }));
ok(unregistered.size === 0, "no entry uses an unregistered indicator code, saw " + [...unregistered].join(","));
const bareList = [];
Object.keys(C.unitInd).forEach(u => C.unitInd[u].forEach(c => {
  if (!BANK.some(e => !e.pkFlag && e.unit === +u && e.indicators.includes(c))) bareList.push(u + ":" + c);
}));
ok(bareList.length === 0, "every UNIT_IND placement has a regular (non-PK) entry in its unit, bare: " + bareList.join(","));

let genFail = 0, optFail = 0, fbFail = 0, draws = 0;
for (const e of BANK) {
  for (let t = 0; t < 25; t++) {
    let q;
    try { q = e.gen(); } catch (err) { genFail++; continue; }
    if (!q || (!q.prompt && !q.narrative)) { genFail++; continue; }
    draws++;
    if (q.type === "mc") {
      if (!q.options || q.options.length !== 4) optFail++;
      if (!q.fb || q.fb.length !== 4 || q.fb.some(f => !f)) fbFail++;
    }
  }
}
ok(genFail === 0, "every entry generates 25 clean questions (" + draws + " draws), failures: " + genFail);
ok(optFail === 0, "every MC draw has exactly 4 options, failures: " + optFail);
ok(fbFail === 0, "every MC draw carries full per-answer feedback, failures: " + fbFail);

console.log("GATE-LOAD-MATH-9 " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
process.exit(fail ? 1 : 0);
