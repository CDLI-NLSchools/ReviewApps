#!/usr/bin/env node
/* Gate 1 (load parity) for the Math 8 port:
     node tests/gate-load-math-8.js
   - courses.js carries a math-8 entry (Mathematics, grade 8,
     listed:false, longName "Mathematics 8") beside the untouched
     math-9 entry.
   - The bank module registers 294 entries in per-unit counts
     40/46/36/30/44/35/31/32: the standalone's 193
     (27/21/23/23/34/19/22/24) plus the Math 8 PK tranche's 56
     flagged entries (November 15, 2026; banks/math-8/bank-pk.js)
     plus the Band 3 Piece 1 fluency strand's 34 flagged entries
     (November 16, 2026; the strand section of the same file)
     plus the strand's 6 Decision 7 completion entries
     (November 16, 2026; 3 fraction-operations copies and 3
     authored percent-of-amount entries, the completion block
     at the end of the same file)
     plus one ordinary Unit 7 entry (u7-critique-the-claim) added
     the same day under Jason's Option 1 ruling on the tranche,
     because pkPracticeOnly left Unit 7's exam-eligible CR pool
     short of its unit test target; plus the November 19, 2026
     bimodal build's four entries (Unit 2 one, Unit 6 two,
     Unit 7 one), taking the bank to 294. Its CR_MARKS manifest equals
     the standalone bank source's own CR_MARKS literal plus that
     entry (90 keys; 34 at 2 marks and 56 at 3; the tranche
     carries no CR marks over).
   - Every entry carries both staged hints (the bank's E is
     called with the hint pair; the shell's E stores them as
     hint1/hint2, as the standalone's does).
   - Every indicator code is covered (109 codes), every
     UNIT_IND placement (109) has an entry in its unit, and no
     entry uses an unregistered code.
   - Every entry generates 25 clean questions; a multiple-choice
     draw carries exactly 4 options and full per-answer feedback. */
const fs = require("fs");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
const C = window.COURSES["math-8"];
ok(!!C, "courses.js registers math-8");
ok(C.listed === true, "math-8 is listed (in the picker since Nov 12, 2026)");
ok(C.subject === "Mathematics" && C.grade === 8, "subject Mathematics, grade 8");
ok(C.storagePrefix === "m8", "storagePrefix m8, saw " + C.storagePrefix);
ok(C.longName === "Mathematics 8", "longName Mathematics 8 (ruling 5), saw " + C.longName);
ok(C.title === "Math 8 Review: Practice Question Bank", "title is the standalone's, saw " + C.title);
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
ok(window.COURSES["math-9"] && window.COURSES["math-9"].storagePrefix === "m9",
   "the math-9 entry is a separate, untouched course");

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
eval(fs.readFileSync(ROOT + "/banks/math-8.js", "utf8"));
const CR = window.__BANK_CRMARKS || {};
if (typeof globalThis.CR_MARKS === "undefined") globalThis.CR_MARKS = CR;

ok(Object.keys(C.units).length === 8, "UNITS has 8 units, saw " + Object.keys(C.units).length);
ok(Object.keys(C.indicators).length === 109, "INDICATORS has 109 codes, saw " + Object.keys(C.indicators).length);
ok(C.units[1] === "Square Roots and the Pythagorean Theorem", "Unit 1 is Square Roots and the Pythagorean Theorem, saw " + C.units[1]);
ok(C.units[8] === "Geometry", "Unit 8 is Geometry, saw " + C.units[8]);
const placements = Object.values(C.unitInd).reduce((n, a) => n + a.length, 0);
ok(placements === 109, "UNIT_IND has 109 placements, saw " + placements);

/* Pin update, November 26, 2026 (Math 8 guide audit finding D1, Jason's
   ruling): the three Math 7 mean entries filed under Math 8 code 11.1
   (u7-missing-mean-value-gap =2, u7-mean-difference-gap =3,
   u7-combined-mean-gap =3) were removed from the bank. Bank 294 to 291,
   Unit 7 31 to 26, CR_MARKS 245 to 240, split 167/78 to 165/75 (the D1 note above, plus the same day's D2/D3 removals: u7-survey-scale-gap =3 and u7-expected-count-gap =2, bank 291 to 289).
   No bank content was changed to fit this gate. */
/* Pin update, November 27, 2026 (Jason's ruling on the D5 gap): u8-irregular-tessellate authored for indicator 10.5, which had no regular entry. Bank 289 to 290, Unit 8 32 to 33. The entry is SR only (no CRMARKS: its verdict options cannot be stripped to a written form). The coverage assertions below pass on 10.5 again. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (Level 2 depth build, Unit 1): seven new Level 2 entries (u1-prime-factor-square, u1-factor-count, u1-two-squares-area, u1-root-between-conditions, u1-rounded-root-check, u1-squares-on-sides, u1-not-right-check), one for each Unit 1 code a single Level 1 entry carried (3.20, 5.1, 5.3, 6.31, 6.33, 9.1, 9.2). Bank 290 to 297, Unit 1 40 to 47, CR_MARKS 240 to 247, split 165/75 to 169/78. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, Unit 5, post-midterm queue): fifteen new Level 2 entries (u5-percent-check-context, u5-grid-partial-read, u5-grid-two-grids-read, u5-grid-forms-pair, u5-decimal-forms-pair, u5-two-term-forms-pair, u5-three-term-simplest, u5-part-whole-pair, u5-identify-describe-ratio, u5-meaning-scaled-batch, u5-rate-context-unit, u5-ratio-context-equivalent, u5-express-rate-pair, u5-identify-rate-record, u5-rate-percent-meaning), one for each Unit 5 code a single Level 1 entry carried (3.1, 3.2, 3.3, 3.4, 3.6, 3.8, 3.9, 3.10, 3.12, 3.13, 3.14, 3.15, 3.16, 3.17, 3.18). Bank 297 to 312, Unit 5 44 to 59, CR_MARKS 247 to 262, split 169/78 to 184/78. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, Unit 4, remaining pre-midterm units): seven new Level 2 entries (u4-vol-fill-added, u4-vol-scale-change, u4-position-claim, u4-net-fold-check, u4-net-opposite-face, u4-net-draw-dims, u4-net-missing-dims), one for each Unit 4 code that was fragile or had no Level 2 carrier (9.7, 9.8, 9.10, 10.1, 10.2, 10.11, 10.12). Bank 312 to 319, Unit 4 30 to 37, CR_MARKS 262 to 269, split 184/78 to 191/78. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(BANK.length === 319, "bank registers 319 entries, saw " + BANK.length);
const perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; });
const wantPerUnit = { 1: 47, 2: 46, 3: 36, 4: 37, 5: 59, 6: 35, 7: 26, 8: 33 };
Object.keys(wantPerUnit).forEach(u =>
  ok(perUnit[u] === wantPerUnit[u], "Unit " + u + " has " + wantPerUnit[u] + " entries, saw " + perUnit[u]));

/* Pin update, November 20, 2026 (reverse bimodal registration, Grade 8): census pins updated to the bank after the registration of the 155 strippable entries (136 class a, 19 class b, 332 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathematics 8: CR manifest 245 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(Object.keys(CR).length === 269, "CR_MARKS manifest has 269 keys, saw " + Object.keys(CR).length);
const ids = new Set(BANK.map(e => e.id));
ok(Object.keys(CR).every(k => ids.has(k)), "every CR key is a bank entry id");
const at2 = Object.values(CR).filter(v => v === 2).length;
const at3 = Object.values(CR).filter(v => v === 3).length;
ok(at2 === 191 && at3 === 78, "CR marks split 191 at 2 and 78 at 3 (191/78 since the December 4, 2026 Unit 4 Level 2 build), saw " + at2 + "/" + at3);

const noHint = BANK.filter(e => !e.hint1 || e.hint1.length <= 3 || !e.hint2 || e.hint2.length <= 3).length;
ok(noHint === 0, "every entry carries a non-empty hint1 and hint2, saw " + noHint + " without");

/* D5 tightening, November 26, 2026 (Jason's ruling on the Math 8 guide
   audit, finding D5): coverage counts regular entries only. An entry is
   prior knowledge if it carries pkFlag (the bank's marker; the shell's
   isPK also treats "PK"-prefixed codes as PK, and no Math 8 entry uses
   those). PK entries' tags are now feeds-into tags and must not make an
   indicator or a placement count as covered. The unregistered-code check
   below still counts every entry. */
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

console.log("GATE-LOAD-MATH-8 " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
process.exit(fail ? 1 : 0);
