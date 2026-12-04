#!/usr/bin/env node
/* Gate 1 (load parity) for the Math 7 (French) port:
     node tests/gate-load-math-7-fr.js
   - courses.js carries a math-7-fr entry (Mathématiques, grade 7,
     listed:false until its live check passes, longName
     "Mathématiques 7e année", language "fr") beside the untouched
     math-7 entry.
   - The bank module registers exactly the French standalone's
     entries in the standalone's per-unit counts, and its CR_MARKS
     manifest equals the French bank source's own CR_MARKS literal.
   - Every entry carries both staged hints; every indicator code
     is covered and every UNIT_IND placement has an entry in its
     unit.
   - Every entry generates 25 clean questions; a multiple-choice
     draw carries exactly 4 options and full per-answer feedback. */
const fs = require("fs");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
const C = window.COURSES["math-7-fr"];
ok(!!C, "courses.js registers math-7-fr");
ok(C.listed === true, "math-7-fr is listed (in the picker since Nov 12, 2026)");
ok(C.subject === "Mathématiques" && C.grade === 7, "subject Mathematics, grade 7");
ok(C.storagePrefix === "m7fr", "storagePrefix m7fr, saw " + C.storagePrefix);
ok(C.longName === "Mathématiques 7e année", "longName Mathématiques 7e année (the fork's subtitle form), saw " + C.longName);
ok(C.title === "Mathématiques 7e année : banque de questions d'entraînement", "title is the fork's, saw " + C.title);
ok(C.language === "fr", "language is fr (the French string layer applies)");
ok(C.appName === "Révision de mathématiques 7e année", "appName is the fork's page heading, saw " + C.appName);
ok(C.hints === true, "hints flag on (every entry carries a two-stage hint)");
ok(C.timerNote === "1 heure 30 minutes", "timerNote names the real exam's length in French, saw " + C.timerNote);
ok(JSON.stringify(C.sheetWork) === JSON.stringify(["Montre tout ton travail dans l'espace fourni.", "Montre tout ton travail sur ta propre feuille."]),
   "sheetWork carries the standalone's sheet header strings (ruling 4)");
ok(C.exam && C.exam.fallback && C.exam.fallback.total === 35 && C.exam.fallback.srCount === 18 && C.exam.fallback.crMarks === 17,
   "exam.fallback carries the junior pooled blueprint (35 marks, SR 18, CR 17)");
ok(JSON.stringify(C.exam.fallback.levels) === "[7,21,7]" && JSON.stringify(C.exam.fallback.crL3) === "[6,5,7]",
   "fallback level totals [7,21,7] and CR Level 3 preference [6,5,7]");
ok(C.unitTest && C.unitTest.total === 25 && C.unitTest.sr === 11 && C.unitTest.cr === 14,
   "unitTest is 25 marks (SR 11, CR 14)");
ok(window.COURSES["math-7"] && window.COURSES["math-7"].storagePrefix === "m7",
   "the math-7 entry is a separate, untouched course");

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
eval(fs.readFileSync(ROOT + "/banks/math-7-fr.js", "utf8"));
const CR = window.__BANK_CRMARKS || {};
if (typeof globalThis.CR_MARKS === "undefined") globalThis.CR_MARKS = CR;

ok(Object.keys(C.units).length === 8, "UNITS has 8 units, saw " + Object.keys(C.units).length);
ok(Object.keys(C.indicators).length === 129, "INDICATORS has 129 codes, saw " + Object.keys(C.indicators).length);
ok(C.units[1] === "Les régularités et les relations", "Unit 1 is Les régularités et les relations, saw " + C.units[1]);
ok(C.units[8] === "La géométrie", "Unit 8 is La géométrie, saw " + C.units[8]);
const placements = Object.values(C.unitInd).reduce((n, a) => n + a.length, 0);
ok(placements === 130, "UNIT_IND has 130 placements, saw " + placements);

/* Pin update, November 26, 2026 (French port of the English Math 7 guide-audit rulings of the same day): ten entries removed from bank-fix.js (Unit 2: u2-gap-order-ops-cr, u2-gap-order-ops-sr; Unit 3: u3-gap-tickets-left-cr, u3-gap-decimal-fraction-cr; Unit 5: u5-gap-recipe-total-cr, u5-gap-grams-cr, u5-gap-frac-of-frac-cr; Unit 8: u8-gap-angle-chain-cr, u8-gap-pythagoras-cr, u8-gap-parallel-angle-cr), so the bank is 199 entries, the CR manifest is 191 keys, and the marks split is 119 at 2 and 72 at 3 (five 2-mark and five 3-mark keys removed). The two B3 enrichment flags (u6-gap-both-sides-cr, u6-gap-divide-form-cr) do not change this gate's counts. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, post-midterm queue; French mirrors of the English build of the same day): four new Unit 6 entries (u6-balance-two-moves, u6-equivalent-chain, u6-steps-sequence, u6-numberline-equation), so the bank is 203 entries, Unit 6 has 28, the CR manifest is 195 keys, and the marks split is 123 at 2 and 72 at 3 (four new 2-mark keys). Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, post-midterm queue, Unit 5): two new Unit 5 entries (u5-add-write-equation, the mirror of the English entry of the same day, and u5-sub-write-equation, the port of the English entry of November 19, 2026), so the bank is 205 entries, Unit 5 has 21, the CR manifest is 197 keys, and the marks split is 125 at 2 and 72 at 3 (two new 2-mark keys). Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, post-midterm queue, Unit 8): ten new Unit 8 entries mirroring the English build of the same day (u8-relate-chain, u8-parallel-env-judge, u8-perp-env-judge, u8-bisector-scene, u8-angle-scene, u8-axis-locate, u8-route-locate, u8-move-net, u8-distance-two, u8-image-vertices) for the fragile codes 10.1 to 10.5 and the no-Level-2 codes 10.6, 10.7, 10.10, 10.11 and 10.19, so the bank is 215 entries, Unit 8 has 35, the CR manifest is 207 keys, and the marks split is 135 at 2 and 72 at 3 (ten new 2-mark keys). Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, remaining pre-midterm units, Unit 4): eleven new Unit 4 entries mirroring the English build of the same day (u4-para-height, u4-tri-double, u4-area-triangle-side, u4-estimate-squares, u4-pi-check, u4-draw-string, u4-media-percent-check, u4-missing-angle, u4-create-percent, u4-graph-combine, u4-graph-difference) for the fragile codes 9.2, 9.4, 9.5, 9.6, 9.12, 11.1 and 11.3 and the no-Level-2 codes 9.8, 11.2, 11.4 and 11.5, so the bank is 226 entries, Unit 4 has 37, the CR manifest is 218 keys, and the marks split is 146 at 2 and 72 at 3 (eleven new 2-mark keys). Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(BANK.length === 226, "bank registers 226 entries, saw " + BANK.length);
const perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; });
const wantPerUnit = { 1: 30, 2: 19, 3: 31, 4: 37, 5: 21, 6: 28, 7: 25, 8: 35 };
Object.keys(wantPerUnit).forEach(u =>
  ok(perUnit[u] === wantPerUnit[u], "Unit " + u + " has " + wantPerUnit[u] + " entries, saw " + perUnit[u]));

/* Pin update, November 20, 2026 (reverse bimodal registration, Grade 7): census pins updated to the bank after the registration of the 127 strippable entries (100 class a, 27 class b, 282 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathématiques 7: CR manifest 201 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(Object.keys(CR).length === 218, "CR_MARKS manifest has 218 keys, saw " + Object.keys(CR).length);
const ids = new Set(BANK.map(e => e.id));
ok(Object.keys(CR).every(k => ids.has(k)), "every CR key is a bank entry id");
const at2 = Object.values(CR).filter(v => v === 2).length;
const at3 = Object.values(CR).filter(v => v === 3).length;
ok(at2 === 146 && at3 === 72, "CR marks split 146 at 2 and 72 at 3, saw " + at2 + "/" + at3);

const noHint = BANK.filter(e => !e.hint1 || e.hint1.length <= 3 || !e.hint2 || e.hint2.length <= 3).length;
ok(noHint === 0, "every entry carries a non-empty hint1 and hint2, saw " + noHint + " without");

/* Coverage counting rule, November 26, 2026 (Jason's ruling: prior
   knowledge must not count toward indicator coverage): coverage and
   placements count regular entries only, as in gate-load-math-8.js
   since the D5 tightening. An entry is prior knowledge if it carries
   pkFlag. The unregistered-code check below still counts every entry.
   This bank currently carries no PK entries, so this gate's outcome is
   unchanged; the rule is in place before any arrive. */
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

console.log("GATE-LOAD-MATH-7-FR " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
process.exit(fail ? 1 : 0);
