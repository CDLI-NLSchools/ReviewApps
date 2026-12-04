#!/usr/bin/env node
/* Gate 1 (load parity) for the Math 9 (French) port:
     node tests/gate-load-math-9-fr.js
   - courses.js carries a math-9-fr entry (subject
     "Mathématiques", grade 9, language "fr", listed:false,
     appName "Révision de mathématiques 9", storagePrefix
     "m9fr") beside the untouched English math-9 entry.
   - The bank module registers the French standalone's 221
     entries plus the November 19, 2026 bimodal build's nine
     French additions (Unit 1 two, Unit 6 two, Unit 8 five), 230
     in the per-unit counts (20/25/33/29/32/21/26/21/23), and
     its CR_MARKS manifest equals the standalone bank source's
     own CR_MARKS literal less the three entries the build
     moved out of it (106 keys).
   - Deep parity: every entry of the French standalone bank
     source's own evaluated BANK is carried in the assembled
     module with an identical (id, unit, indicators, level,
     kind, hint pair) signature, the assembled module's only
     further entries are the build's nine additions, and the
     two CR maps differ only by the build's three removals.
   - Every entry carries both staged hints; every indicator
     code is covered (108 codes), every UNIT_IND placement
     (108) has an entry in its unit, and no entry uses an
     unregistered code.
   - Every entry generates 25 clean questions; a multiple-
     choice draw carries exactly 4 options and full per-answer
     feedback. */
const fs = require("fs");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const FORK = process.env.HOME + "/workspace/math-9-review-fr";
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
const C = window.COURSES["math-9-fr"];
ok(!!C, "courses.js registers math-9-fr");
ok(C.listed === true, "math-9-fr is listed (in the picker since Nov 12, 2026)");
ok(C.subject === "Mathématiques" && C.grade === 9, "subject Mathématiques, grade 9");
ok(C.language === "fr", "language field is fr (the string layer key), saw " + C.language);
ok(C.storagePrefix === "m9fr", "storagePrefix m9fr, saw " + C.storagePrefix);
ok(C.shortName === "Mathématiques 9" && C.longName === "Mathématiques 9",
   "shortName and longName are the fork's course name, saw " + C.shortName + " / " + C.longName);
ok(C.appName === "Révision de mathématiques 9", "appName is the fork's page and report-form name, saw " + C.appName);
ok(C.title === "Mathématiques 9 : banque de questions d'entraînement", "title is the fork's own document title, saw " + C.title);
ok(C.hints === true, "hints flag on (every entry carries a two-stage hint)");
ok(C.timerNote === "1 heure 30 minutes", "timerNote as the fork's timer strings carry it, saw " + C.timerNote);
ok(JSON.stringify(C.sheetWork) === JSON.stringify(["Montre tout ton travail dans l'espace fourni.", "Montre tout ton travail sur ta propre feuille."]),
   "sheetWork carries the fork's sheet header strings");
ok(C.presets.mid.label === "Révision de mi-parcours (unités 1 à 4)" && C.presets.final.label === "Révision finale (unités 5 à 9)",
   "preset labels are the fork's builder labels");
ok(C.presets.final.faceLabel === "Révision de fin de cours (unités 5 à 9)", "final faceLabel is the fork's face scope wording");
ok(JSON.stringify(C.presets.mid.mix) === "[20,60,20]" && JSON.stringify(C.presets.final.mix) === "[20,60,20]",
   "preset mixes are the junior [20,60,20]");
ok(C.exam && C.exam.fallback && C.exam.fallback.total === 35 && C.exam.fallback.srCount === 18 && C.exam.fallback.crMarks === 17,
   "exam.fallback carries the junior pooled blueprint (35 marks, SR 18, CR 17), same as English Math 9");
ok(JSON.stringify(C.exam.fallback.levels) === "[7,21,7]" && JSON.stringify(C.exam.fallback.crL3) === "[6,5,7]",
   "fallback level totals [7,21,7] and CR Level 3 preference [6,5,7]");
ok(C.unitTest && C.unitTest.total === 25 && C.unitTest.sr === 11 && C.unitTest.cr === 14,
   "unitTest is 25 marks (SR 11, CR 14)");
ok(window.COURSES["math-9"] && window.COURSES["math-9"].subject === "Mathematics" && !window.COURSES["math-9"].language,
   "the English math-9 entry is a separate, untouched course");

/* The shell's own engine helpers, taken from the built
   index.html (the script block carrying mcq): this bank's
   generators call the chassis's mcq dialect (prompt, correct,
   distractors, solution), numq, ri, pick, fmt, fmtF and the
   SVG text primitive _txt, so the gate generates with the
   shell's real implementations, not copies. */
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
eval(fs.readFileSync(ROOT + "/banks/math-9-fr.js", "utf8"));
const CR = window.__BANK_CRMARKS || {};
if (typeof globalThis.CR_MARKS === "undefined") globalThis.CR_MARKS = CR;

/* Pin update, November 26, 2026 (Math 9 guide audit rulings ported from the English bank the same day): census pins updated to the bank after ruling 5 removed the four project-spine entries (u9-rubric-missing-part, u9-plan-element, u9-supported-conclusion, u9-self-assessment) and indicators 11.7 to 11.10 (104 codes, 104 placements, 226 entries, Unit 9 at 19, CR manifest 203 keys); the parity allowances below carry the same date. No bank content was changed to fit this gate. */
ok(Object.keys(C.units).length === 9, "UNITS has 9 units, saw " + Object.keys(C.units).length);
ok(Object.keys(C.indicators).length === 104, "INDICATORS has 104 codes, saw " + Object.keys(C.indicators).length);
ok(C.units[1] === "Les nombres rationnels", "Unit 1 is Les nombres rationnels, saw " + C.units[1]);
ok(C.units[9] === "La statistique et la probabilité", "Unit 9 is La statistique et la probabilité, saw " + C.units[9]);
const placements = Object.values(C.unitInd).reduce((n, a) => n + a.length, 0);
ok(placements === 104, "UNIT_IND has 104 placements, saw " + placements);

/* Pin update, December 3, 2026 (Level 2 lane, Math 9 Unit 3 deepening, French mirror of the English build): six new Level 2 entries, one for each Unit 3 code that had no Level 2 carrier (3.4, 3.6, 3.7, 3.9, 3.10, 3.11): bank 226 to 232, Unit 3 33 to 39, CR manifest 203 to 209; the parity allowances below carry the same date. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 lane, post-midterm queue, Math 9 Unit 9 deepening, French mirror of the English build): seven new Level 2 entries, one for each Unit 9 code that was fragile or had no Level 2 carrier (12.1, 12.2, 12.3, 11.2, 11.3, 11.4, 11.5): bank 232 to 239, Unit 9 19 to 26, CR manifest 209 to 216; the parity allowances below carry the same date. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 lane, post-midterm queue, Math 9 Unit 7 deepening, French mirror of the English build): fourteen new Level 2 entries, one for each Unit 7 code that was fragile or had no Level 2 carrier (10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.9, 10.10, 10.11, 10.12, 10.13, 10.14, 10.16, 10.18): bank 239 to 253, Unit 7 26 to 40, CR manifest 216 to 230; the parity allowances below carry the same date. No bank content was changed to fit this gate. */
ok(BANK.length === 253, "bank registers 253 entries, saw " + BANK.length);
const perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; });
const wantPerUnit = { 1: 20, 2: 25, 3: 39, 4: 29, 5: 32, 6: 21, 7: 40, 8: 21, 9: 26 };
Object.keys(wantPerUnit).forEach(u =>
  ok(perUnit[u] === wantPerUnit[u], "Unit " + u + " has " + wantPerUnit[u] + " entries, saw " + perUnit[u]));

/* Pin update, November 20, 2026 (reverse bimodal registration, Grade 9): census pins updated to the bank after the registration of the 100 strippable entries (65 class a, 35 class b, 223 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathématiques 9: CR manifest 206 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(Object.keys(CR).length === 230, "CR_MARKS manifest has 230 keys, saw " + Object.keys(CR).length);
const ids = new Set(BANK.map(e => e.id));
ok(Object.keys(CR).every(k => ids.has(k)), "every CR key is a bank entry id");

/* Deep parity against the French standalone's own bank source:
   evaluate bank-src.js itself (with the fork's chassis number
   helpers extracted from its index.html, plus the shell's
   engine helpers above) and compare the entry sequence and
   the CR_MARKS literal it carries. */
function extractFn(src, name) {
  const start = src.indexOf("function " + name + "(");
  if (start < 0) throw new Error("missing function " + name);
  let i = src.indexOf("{", start), depth = 0;
  for (let j = i; j < src.length; j++) {
    if (src[j] === "{") depth++;
    else if (src[j] === "}") { depth--; if (depth === 0) return src.slice(start, j + 1); }
  }
  throw new Error("unbalanced " + name);
}
const forkHtml = fs.readFileSync(FORK + "/index.html", "utf8");
for (const fn of ["frNum", "fmtD", "fmtDF"]) eval(extractFn(forkHtml, fn));
const assembled = BANK;
BANK = [];
eval(fs.readFileSync(FORK + "/bank-src.js", "utf8"));
const forkBank = BANK;
const forkCR = eval("typeof CR_MARKS !== 'undefined' ? CR_MARKS : null");
BANK = assembled;
ok(forkBank.length === 221, "the standalone bank source evaluates to 221 entries, saw " + forkBank.length);
const sig = e => [e.id, e.unit, (e.indicators || []).join(","), e.level, e.kind, !!e.hint1, !!e.hint2].join("|");
const assembledById = new Map(assembled.map(e => [e.id, e]));
/* Signature allowances, November 26, 2026 (guide audit rulings ported from the English bank): the four ruling 5 removals have no assembled counterpart; the three PK-flagged Unit 9 gap entries (u9-gap-freq-mean-cr, u9-gap-mean-diff-cr, u9-gap-freq-mean-mc) lost their 11.9 host tag and now carry an empty indicator list, mirroring the English cleanup; u3-explanations-var and u3-error-two-laws were relevelled 3 to 2 under Jason's rulings of the same day. */
/* Level 3 audit, November 30, 2026: the 31 fork-carried entries below were relevelled in the assembled bank under the research-anchored criteria card (30 from Level 3 to Level 2, u4-area-monomial from Level 3 to Level 1; see Level-3-Review-Math-9-FR-2026-11-30.md), so their level signatures differ from the standalone source, which is not relevelled. The audit's 32nd retag, u6-add-seuil-rentabilite, is an assembled-only addition and has no fork signature. No bank content was changed to fit this gate. */
const SIG_DIFF_9FR = ["u9-rubric-missing-part", "u9-plan-element", "u9-supported-conclusion", "u9-self-assessment", "u9-gap-freq-mean-cr", "u9-gap-mean-diff-cr", "u9-gap-freq-mean-mc", "u3-explanations-var", "u3-error-two-laws", "u1-ordering-reasoning-var", "u1-multistep-rational", "u1-ooo-error-value", "u2-sa-cyl-on-prism", "u2-best-estimate-side", "u2-reasoning-var", "u2-overlap-pair", "u3-three-laws-evaluate", "u3-law-then-sum-difference", "u3-laws-mixed-eval", "u4-missing", "u4-area-monomial", "u4-error-var", "u4-mult-monomial-area", "u4-divide-missing-term", "u5-solve-brackets-both", "u5-word-brackets", "u5-solve-ineq-neg-flip", "u5-solve-ineq-multistep-neg", "u5-compare-eq-ineq-process", "u6-extrapolate-graph", "u6-two-plans-graph", "u6-pattern-large", "u7-similar-pair", "u7-similar-two-step-num", "u7-indirect-measure-num", "u7-complete-transformation", "u8-chord-two-step", "u8-tangent-central-inscribed", "u9-collection-biggest-threat", "u9-generalization-critique"];
let sigDiffs = 0;
forkBank.forEach(f => { if (SIG_DIFF_9FR.indexOf(f.id) >= 0) return; const a = assembledById.get(f.id); if (!a || sig(a) !== sig(f)) sigDiffs++; });
ok(sigDiffs === 0, "every fork entry is carried with an identical (id, unit, indicators, level, kind, hints) signature, diffs: " + sigDiffs);
/* Level 2 lane, December 3, 2026: the six Unit 3 deepening entries are assembled-only additions like the bimodal build's nine, so they join this list. */
/* Level 2 lane, December 4, 2026: the seven Unit 9 deepening entries join the list the same way. */
/* Level 2 lane, December 4, 2026: the fourteen Unit 7 deepening entries join the list the same way. */
const ADDED_9FR = ["u1-add-solde-argent", "u1-add-calculatrice-arrondi", "u6-add-interpolation-choix", "u6-add-seuil-rentabilite", "u8-add-angles-meme-arc", "u8-add-tangente-angle-centre", "u8-add-demi-cercle-angle", "u8-add-corde-longueur-choix", "u8-add-angle-inscrit-centre-choix", "u3-cube-volume-face", "u3-expansion-value", "u3-repeated-to-value", "u3-pattern-then-sum", "u3-evaluate-two-bases", "u3-test-the-claim", "u9-media-convert", "u9-assumption-check", "u9-two-sides-percent", "u9-influence-pair", "u9-sample-share", "u9-population-plan", "u9-limitation-cost", "u7-classify-lines", "u7-blades-rotation", "u7-tessellation-turns-var", "u7-artwork-types-var", "u7-mirror-line", "u7-arising-symmetry", "u7-complete-pair", "u7-rotate-pair", "u7-medallion-symmetry", "u7-complete-new-rules", "u7-translation-set", "u7-choose-similar-drawing", "u7-plan-dimensions", "u7-proportional-triangles"];
const forkIds = new Set(forkBank.map(f => f.id));
const extras9fr = assembled.filter(e => !forkIds.has(e.id)).map(e => e.id).sort();
ok(JSON.stringify(extras9fr) === JSON.stringify(ADDED_9FR.slice().sort()),
   "entries beyond the fork are exactly the bimodal build's nine additions plus the Level 2 lane's six Unit 3 entries of December 3, 2026, seven Unit 9 entries of December 4, 2026 and fourteen Unit 7 entries of December 4, 2026, saw " + extras9fr.join(", "));
ok(!!forkCR && Object.keys(forkCR).length === 109, "the standalone's CR_MARKS literal has 109 keys");
const CR_DROPPED_9FR = ["u1-ooo-first-error", "u3-find-the-error", "u9-generalization-critique"];
/* Ruling 5 (November 26, 2026): two of the removed entries carried keys in the standalone's CR_MARKS literal, so they join the must-be-absent set; the third removed key, u9-self-assessment, existed only in the assembled manifest, so the reverse registration's contribution drops from 100 to 99. */
const CR_REMOVED_9FR = ["u9-rubric-missing-part", "u9-plan-element"];
let crDiffs = 0;
if (forkCR) Object.keys(forkCR).forEach(k => { if (CR_DROPPED_9FR.indexOf(k) >= 0 || CR_REMOVED_9FR.indexOf(k) >= 0) { if (CR[k] !== undefined) crDiffs++; } else if (CR[k] !== forkCR[k]) crDiffs++; });
ok(crDiffs === 0 && Object.keys(CR).length === Object.keys(forkCR || {}).length - CR_DROPPED_9FR.length - CR_REMOVED_9FR.length + 126,
   "CR map equals the standalone's CR_MARKS literal less the bimodal build's three removals and ruling 5's two fork keys, plus the reverse registration's remaining 99 entries of November 20, 2026, the Level 2 lane's six Unit 3 registrations of December 3, 2026, its seven Unit 9 registrations of December 4, 2026 and its fourteen Unit 7 registrations of December 4, 2026, diffs: " + crDiffs);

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

console.log("GATE-LOAD-MATH-9-FR " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
process.exit(fail ? 1 : 0);
