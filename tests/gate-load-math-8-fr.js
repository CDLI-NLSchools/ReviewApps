#!/usr/bin/env node
/* Gate 1 (load parity) for the Math 8 (French) port:
     node tests/gate-load-math-8-fr.js
   - courses.js carries a math-8-fr entry (Mathématiques, grade 8,
     listed:false until its live check passes, longName
     "Mathématiques 8e année", language "fr") beside the untouched
     math-8 entry.
   - The bank module registers the French standalone's entries
     in the standalone's per-unit counts plus the November 19,
     2026 bimodal build's four entries (Unit 2 one, Unit 6 two,
     Unit 7 one; bank 193 to 197), and its CR_MARKS manifest
     equals the French bank source's own CR_MARKS literal
     (unchanged by the build).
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
const C = window.COURSES["math-8-fr"];
ok(!!C, "courses.js registers math-8-fr");
ok(C.listed === true, "math-8-fr is listed (in the picker since Nov 12, 2026)");
ok(C.subject === "Mathématiques" && C.grade === 8, "subject Mathematics, grade 8");
ok(C.storagePrefix === "m8fr", "storagePrefix m8fr, saw " + C.storagePrefix);
ok(C.longName === "Mathématiques 8e année", "longName Mathématiques 8e année (the fork's subtitle form), saw " + C.longName);
ok(C.title === "Mathématiques 8e année : banque de questions d'entraînement", "title is the fork's, saw " + C.title);
ok(C.language === "fr", "language is fr (the French string layer applies)");
ok(C.appName === "Révision de mathématiques 8e année", "appName is the fork's page heading, saw " + C.appName);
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
ok(window.COURSES["math-8"] && window.COURSES["math-8"].storagePrefix === "m8",
   "the math-8 entry is a separate, untouched course");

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
eval(fs.readFileSync(ROOT + "/banks/math-8-fr.js", "utf8"));
const CR = window.__BANK_CRMARKS || {};
if (typeof globalThis.CR_MARKS === "undefined") globalThis.CR_MARKS = CR;

ok(Object.keys(C.units).length === 8, "UNITS has 8 units, saw " + Object.keys(C.units).length);
ok(Object.keys(C.indicators).length === 109, "INDICATORS has 109 codes, saw " + Object.keys(C.indicators).length);
ok(C.units[1] === "Les racines carrées et le théorème de Pythagore", "Unit 1 is Les racines carrées et le théorème de Pythagore, saw " + C.units[1]);
ok(C.units[8] === "La géométrie", "Unit 8 is La géométrie, saw " + C.units[8]);
const placements = Object.values(C.unitInd).reduce((n, a) => n + a.length, 0);
ok(placements === 109, "UNIT_IND has 109 placements, saw " + placements);

/* Pin update, November 26, 2026 (French alignment with the English bank's guide-audit rulings): the five Unit 7 entries removed from the English bank the same day (D1 mean work: u7-missing-mean-value-gap, u7-mean-difference-gap, u7-combined-mean-gap; D2: u7-survey-scale-gap; D3: u7-expected-count-gap) are removed here too, so the bank registers 192 entries, Unit 7 has 18, and the CR manifest has 182 keys split 107 at 2 and 75 at 3. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (Level 2 depth build, Unit 1, French mirror of the English build): the same seven new Level 2 entries (u1-prime-factor-square, u1-factor-count, u1-two-squares-area, u1-root-between-conditions, u1-rounded-root-check, u1-squares-on-sides, u1-not-right-check). Bank 193 to 200, Unit 1 27 to 34, CR_MARKS 182 to 189, split 107/75 to 111/78. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, Unit 5, French mirror of the English build): the same fifteen new Level 2 entries (u5-percent-check-context, u5-grid-partial-read, u5-grid-two-grids-read, u5-grid-forms-pair, u5-decimal-forms-pair, u5-two-term-forms-pair, u5-three-term-simplest, u5-part-whole-pair, u5-identify-describe-ratio, u5-meaning-scaled-batch, u5-rate-context-unit, u5-ratio-context-equivalent, u5-express-rate-pair, u5-identify-rate-record, u5-rate-percent-meaning). Bank 200 to 215, Unit 5 34 to 49, CR_MARKS 189 to 204, split 111/78 to 126/78. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, Unit 4, French mirror of the English build): the same seven new Level 2 entries (u4-vol-fill-added, u4-vol-scale-change, u4-position-claim, u4-net-fold-check, u4-net-opposite-face, u4-net-draw-dims, u4-net-missing-dims). Bank 215 to 222, Unit 4 23 to 30, CR_MARKS 204 to 211, split 126/78 to 133/78. Values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(BANK.length === 222, "bank registers 222 entries, saw " + BANK.length);
const perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; });
const wantPerUnit = { 1: 34, 2: 22, 3: 23, 4: 30, 5: 49, 6: 21, 7: 18, 8: 25 };
Object.keys(wantPerUnit).forEach(u =>
  ok(perUnit[u] === wantPerUnit[u], "Unit " + u + " has " + wantPerUnit[u] + " entries, saw " + perUnit[u]));

/* Pin update, November 20, 2026 (reverse bimodal registration, Grade 8): census pins updated to the bank after the registration of the 98 strippable entries (64 class a, 34 class b, 219 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathématiques 8: CR manifest 187 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(Object.keys(CR).length === 211, "CR_MARKS manifest has 211 keys, saw " + Object.keys(CR).length);
const ids = new Set(BANK.map(e => e.id));
ok(Object.keys(CR).every(k => ids.has(k)), "every CR key is a bank entry id");
const at2 = Object.values(CR).filter(v => v === 2).length;
const at3 = Object.values(CR).filter(v => v === 3).length;
ok(at2 === 133 && at3 === 78, "CR marks split 133 at 2 and 78 at 3 (133/78 since the December 4, 2026 Unit 4 Level 2 build), saw " + at2 + "/" + at3);

const noHint = BANK.filter(e => !e.hint1 || e.hint1.length <= 3 || !e.hint2 || e.hint2.length <= 3).length;
ok(noHint === 0, "every entry carries a non-empty hint1 and hint2, saw " + noHint + " without");

/* Coverage counting rule, November 26, 2026 (Jason's ruling: prior
   knowledge must not count toward indicator coverage): coverage and
   placements count regular entries only, as in gate-load-math-8.js
   since the D5 tightening. An entry is prior knowledge if it carries
   pkFlag. The unregistered-code check below still counts every entry.
   Measured the same day: indicator 10.5 and placement 8:10.5 rest only
   on the PK-flagged u8-irregular-angle-num, so this gate now fails on
   exactly those two checks, the same honest gap as the English bank;
   it returns to PASS when a regular 10.5 entry is authored. */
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

console.log("GATE-LOAD-MATH-8-FR " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
process.exit(fail ? 1 : 0);
