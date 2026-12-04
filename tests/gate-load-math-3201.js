#!/usr/bin/env node
/* Gate 1 (load) for Math 3201: chassis helpers + courses.js + the
   assembled Math 3201 bank module evaluate cleanly; BANK has 255
   entries (the standalone app's count, per unit 28/18/21/22/23/20/
   24/29/27; Unit 8 gained the grid-pathway CR entries u8-pathways and
   u8-pathways-context on Nov 13, 2026, split across Levels 2 and 3 by
   ruling 49, and the reverse-counting entry u8-reverse-count later the
   same day; Unit 9 gained the three binomial enrichment entries
   u9-binomial-prob, u9-binomial-expected and u9-binomial-identify
   later the same day under Jason's enrichment ruling, build step 8
   of the Pure Math scan; the default practice pool, taken through
   the shell's own poolFor with no enrichment state set, is still
   the pre-enrichment 209, asserted below); window.__BANK_CRMARKS has 172 keys (the standalone bank
   source's own CR_MARKS map, carried as manifest comments; the
   cr_tags.json sidecar agrees with it but the bank source is the
   authority); every
   registered indicator has entries and no entry uses an unregistered
   code; every entry generates a prompt in this shell and every
   multiple choice generation has exactly four options.
   Amended November 18, 2026: BANK is 253 entries (Unit 3 at 30) and the
   default practice pool is 250, after four authored Unit 3 prior
   knowledge entries (u3-pk-sine-law-side, u3-pk-sine-law-angle,
   u3-pk-cosine-law-side, u3-pk-cosine-law-angle) closed the sine law
   and cosine law gap named in the guide's Focus for Learning for
   indicator 7.1. CR keys stay 177: PK entries carry no CR marks.
   Amended November 20, 2026 at the bimodal build landing: BANK
   is 255 entries (two Unit 6 entries added, one of them the
   written u6-wcr-compound-loan-interest) and CR keys are 172
   (six entries moved out of the manifest, the one written entry
   added); the default practice pool is 252. */
/* Pin update, November 20, 2026 (Phase B written backfill): census pins updated for the one written entry added to Unit 2 (bank 256, CR manifest 173 keys, Unit 2 count 24, default practice pool 253); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
ok(window.COURSES && window.COURSES["math-3201"], "math-3201 registered");
window.__COURSE = window.COURSES["math-3201"];
ok(window.__COURSE.listed === true, "math-3201 is listed (in the picker since Nov 12, 2026)");
ok(window.__COURSE.subject === "Mathematics" && window.__COURSE.grade === 12, "picker metadata: Mathematics, grade 12");

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const helperBlock = blocks.find(b => b.includes("function mcq"));
ok(!!helperBlock, "helpers block found in built shell");
eval(helperBlock.replace(/"use strict";/g, ""));
ok(typeof mcq === "function" && typeof numq === "function" && typeof textq === "function" && typeof varset === "function", "mcq/numq/textq/varset defined");
ok(window.__COURSE && UNITS[1] === "Rational Expressions and Equations" && UNITS[9] === "Probability", "UNITS read from the course config");
ok(Object.keys(UNITS).length === 9, "UNITS has 9 units, saw " + Object.keys(UNITS).length);
ok(Object.keys(INDICATORS).length === 100, "INDICATORS has 100 codes, saw " + Object.keys(INDICATORS).length);

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/math-3201.js", "utf8"));

/* Pin update, December 3, 2026 (9.6 coverage build): two regular Level 2 decision entries (u9-decision-odds and u9-decision-record) added to Unit 9, closing the indicator 9.6 gap (its only carriers were the PK-flagged u9-decisions and the enrichment-flagged u9-binomial-expected); census pins updated (bank 259 to 261, CR manifest 229 to 231 keys, Unit 9 count 35 to 37, default practice pool 255 to 257, Unit 9 pool 32 to 34); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Unit 9 Level 2 depth build): ten regular Level 2 entries added to Unit 9, one for each fragile indicator (u9-media-convert 9.1, u9-odds-prob-pair 9.2, u9-determine-odds-set 9.3, u9-convert-both-ways 9.4, u9-odds-count-back 9.5, u9-classify-by-count 9.7, u9-represent-regions 9.9, u9-create-me-pair 9.11, u9-dep-indep-compare 9.12, u9-prob-perm-gap 9.28); census pins updated (bank 261 to 271, CR manifest 231 to 241 keys, Unit 9 count 37 to 47, default practice pool 257 to 267, Unit 9 pool 34 to 44); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Unit 5 Level 2 depth build): nine regular Level 2 entries added to Unit 5, one for each fragile or Level-2-less Unit 5 indicator (u5-convert-binomial 1.1, u5-evaluate-common-base 1.2, u5-approx-change-base 1.5, u5-data-fit-best 4.2, u5-interpret-change 4.4, u5-context-solve 4.6, u5-scale-factor 4.10, u5-graph-char-pair 4.14, u5-eq-char-pair 4.15); census pins updated (bank 271 to 280, CR manifest 241 to 250 keys, Unit 5 count 27 to 36, default practice pool 267 to 276); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Unit 8 Level 2 depth build): eleven regular Level 2 entries added to Unit 8, one for each fragile or Level-2-less Unit 8 indicator (u8-organizer-missing 9.16, u8-cases-product 9.17, u8-assumption-cost 9.18, u8-factorial-extend 9.20, u8-factorial-fraction-flip 9.21, u8-perm-equation 9.22, u8-perm-strategy-apply 9.25, u8-identical-count 9.26, u8-identical-effect-pair 9.27, u8-order-pair 9.29, u8-comb-strategy-why 9.31); census pins updated (bank 280 to 291, CR manifest 250 to 261 keys, Unit 8 count 28 to 39, default practice pool 276 to 287); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Unit 1 Level 2 depth build): seven regular Level 2 entries added to Unit 1, one for each fragile Unit 1 indicator (u1-npv-why-pair 3.1, u1-equiv-restrictions 3.3, u1-create-equiv-check 3.4, u1-error-simplify-gen 3.7, u1-strategy-divide 3.8, u1-npv-product 3.9, u1-sub-cancel 3.10); census pins updated (bank 291 to 298, CR manifest 261 to 268 keys, Unit 1 count 36 to 43, default practice pool 287 to 294); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(BANK.length === 298, "BANK has 298 entries (291 before December 4, 2026, when the Unit 1 Level 2 depth build added seven entries, one for each fragile Unit 1 indicator; 280 before December 4, 2026, when the Unit 8 Level 2 depth build added eleven entries, one for each fragile or Level-2-less Unit 8 indicator; 271 before December 4, 2026, when the Unit 5 Level 2 depth build added nine entries, one for each fragile or Level-2-less Unit 5 indicator; 261 before December 4, 2026, when the Unit 9 Level 2 depth build added ten entries, one for each fragile Unit 9 indicator; 259 before December 3, 2026, when the 9.6 coverage build added u9-decision-odds and u9-decision-record to Unit 9; 255 before December 1, 2026, when the Route 2 extension build added four written entries: u1-answers-cannot-be-right and u1-build-reject-equation in Unit 1, u3-model-two-conditions in Unit 3, u4-stay-under-cap in Unit 4; 257 before November 30, 2026, when u2-fit-value and u2-model-decision were removed on Jason's ruling that finite differences is not a taught technique of this course; 256 plus u9-complementary-check before the split of November 27, 2026), saw " + BANK.length);
const crKeys = Object.keys(window.__BANK_CRMARKS || {});
/* Pin update, November 20, 2026 (reverse bimodal registration, Level 3): census pins updated to the bank after the registration of the 54 strippable entries (22 class a, 32 class b, 112 marks; the disputed u8-reverse-count excluded, pending the owner's ruling) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathematics 3201: CR manifest 227 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(crKeys.length === 268, "__BANK_CRMARKS has 268 keys (261 before the Unit 1 Level 2 depth build of December 4, 2026 added its seven entries; 250 before the Unit 8 Level 2 depth build of December 4, 2026 added its eleven entries; 241 before the Unit 5 Level 2 depth build of December 4, 2026 added its nine entries; 231 before the Unit 9 Level 2 depth build of December 4, 2026 added its ten entries; 229 before the 9.6 coverage build of December 3, 2026 added u9-decision-odds and u9-decision-record; 225 before the Route 2 extension build of December 1, 2026 added the four written entries; 227 before the November 30, 2026 removal of u2-fit-value and u2-model-decision), saw " + crKeys.length);
const bankIds = new Set(BANK.map(e => e.id));
ok(crKeys.every(k => bankIds.has(k)), "every CR key is a bank entry id");
ok(bankIds.size === BANK.length, "entry ids are unique");

const census = {}, perUnit = {};
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; e.indicators.forEach(c => { census[c] = (census[c] || 0) + 1; }); });
const wantPerUnit = { 1: 43, 2: 22, 3: 31, 4: 27, 5: 36, 6: 27, 7: 26, 8: 39, 9: 47 };
ok(JSON.stringify(perUnit) === JSON.stringify(wantPerUnit), "per-unit counts (43/22/31/27/36/27/26/39/47); Unit 1 at 43 since December 4, 2026, when the Unit 1 Level 2 depth build added seven entries; Unit 8 at 39 since December 4, 2026, when the Unit 8 Level 2 depth build added eleven entries; Unit 5 at 36 since December 4, 2026, when the Unit 5 Level 2 depth build added nine entries; Unit 9 at 47 since December 4, 2026, when the Unit 9 Level 2 depth build added ten entries; Unit 9 at 37 since December 3, 2026, when the 9.6 coverage build added u9-decision-odds and u9-decision-record; Units 1, 3 and 4 up by 2, 1 and 1 since December 1, 2026 (the Route 2 extension build's four written entries); Unit 2 at 22 since November 30, 2026 (24 before the removal of u2-fit-value and u2-model-decision on Jason's finite-differences ruling); counts after the PK tranche of November 16, 2026 added 37 borrowed entries across all nine units (Unit 9 at 30: 27 plus 3 borrowed; its 3 flagged seed entries were already in the bank; Unit 3 at 30 since November 18, 2026, 26 plus the four authored sine law and cosine law PK entries; Unit 6 at 27 after the bimodal build’s two entries of November 19, 2026; Units 8 and 9 amended November 24, 2026 to 30 and 32 when the two probability-with-combinations generators moved from Unit 8 to Unit 9 as u9-prob-comb and u9-prob-comb-hard under Jason’s ruling that probability questions belong in the Probability unit, and to 28 and 34 when the two probability PK entries followed them the same day as u9-pk-product-rule and u9-pk-two-draws; Unit 9 at 35 since November 27, 2026, when u9-complementary split into the numeric entry at Level 1 and u9-complementary-check at Level 2 on Jason's ruling), saw " + JSON.stringify(perUnit));

/* Enrichment (Nov 13, 2026, Jason's ruling): content beyond the
   named indicators is flagged enrich on the entry and stays out
   of default pools. Step 8 of the Pure Math scan's build order
   (the binomial distribution, Unit 9) is flagged content here.
   The default-pool assertions use the shell's own poolFor,
   extracted the way gate-compose extracts it; no enrichment
   state exists in this harness, so the flagged entries must be
   out and the pool must be the pre-enrichment 209. */
const enrich = BANK.filter(e => e.enrich).map(e => e.id).sort();
ok(JSON.stringify(enrich) === JSON.stringify(["u2-reverse-intercepts", "u9-binomial-expected", "u9-binomial-identify", "u9-binomial-prob"]),
   "enrich flags land on the three Unit 9 binomial entries and, since November 30, 2026, on u2-reverse-intercepts (Jason's ruling the same day: the cubic-from-intercepts construction is enrichment only), saw " + enrich.join(", "));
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
eval(extractFn(html, "poolFor"));
const defPool = poolFor([1, 2, 3, 4, 5, 6, 7, 8, 9], []);
ok(defPool.length === 294, "default practice pool has 294 entries (bank 298 minus the 4 enrichment entries; 287 before the Unit 1 Level 2 depth build of December 4, 2026; 276 before the Unit 8 Level 2 depth build of December 4, 2026; 267 before the Unit 5 Level 2 depth build of December 4, 2026; 257 before the Unit 9 Level 2 depth build of December 4, 2026; 255 before the 9.6 coverage build of December 3, 2026; 251 before the Route 2 extension build of December 1, 2026; 252 before November 30, 2026, when u2-reverse-intercepts was flagged enrichment on Jason's ruling), saw " + defPool.length);
ok(!defPool.some(e => e.enrich), "default practice pool holds no enrichment entry");
ok(poolFor([9], []).length === 44, "default Unit 9 pool has 44 entries (47 in the bank minus the 3 enrichment entries; 37 in the bank before the Unit 9 Level 2 depth build of December 4, 2026 added ten entries; 35 in the bank before the 9.6 coverage build of December 3, 2026 added u9-decision-odds and u9-decision-record; 30 in the bank before the four probability entries arrived from Unit 8 on November 24, 2026; 31 before the u9-complementary split of November 27, 2026 added u9-complementary-check), saw " + poolFor([9], []).length);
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
console.log(fails.length ? "GATE-LOAD-MATH-3201 FAIL: " + fails.join(" | ") : "GATE-LOAD-MATH-3201 PASS");
process.exit(fails.length ? 1 : 0);
