#!/usr/bin/env node
/* Gate 2 (composition) for Math 1201: the shell's composeExam must
   reproduce the standalone composer's pooled blueprint
   (math-1201-review/index.html, composeExam at lines 6954 to
   7000: multi-unit SR targets [10, 15, 2] and CR total 23 at
   line 6956 to 6957, Level 3 subset-sum targets [8, 9, 7] at
   line 6975). Every multi-unit selection (the mid scope Units
   1 to 3, the final scope Units 4 to 7, a custom pair, and all
   seven units) composes a 50-mark paper: 27 selected response,
   23 constructed response, level totals 10/30/10, not flagged
   short, in at least 190 of 200 trials; the Level 3 share of
   Section B lands in the standalone's 7 to 9 mark window in at
   least 95% of the exact papers. Each single-unit test composes
   25 marks (SR 11 / CR 14) exactly in at least 190 of 200
   trials.
   Bimodal amendment (Nov 20, 2026): the custom pair [2,3] can no
   longer reproduce the standalone level blueprint in either
   dual-form toggle position, by the ruling's own arithmetic.
   Its written-only Section B pool tops out at 18 of 23 marks
   with the choices on, and with the choices off the paper fills
   to 50 marks but the selected-response level mix runs
   Level-1-heavy (about [23, 15, 12]) because Units 2 and 3 hold
   much of their Level 2 selected-response capacity in bimodal
   entries, which then sit in Section B. The pair is therefore
   asserted for honest behaviour in both positions below instead
   of exact level totals; the mid, final and all-units scopes
   still meet the blueprint exactly with the choices on, and
   every single-unit test (test scope, where the blueprint
   governs regardless of the toggle) still composes exactly.
   Route 2 amendment (Dec 2, 2026): the custom pair's choices-on
   position changed with the mid-course build. The written-only
   Section B pool for Units 2 and 3 topped out at 18 of 23 marks
   under the November 20, 2026 arithmetic; the build added two
   written entries to that pool (u2-which-two-same, 3 marks, and
   u3-factorable-k-cr, 3 marks), taking it to 24 marks with exact
   23-mark subsets, so the pair now composes full 50-mark papers
   with the choices on as well (measured 200/200, CR exactly 23
   in every paper). The choices-on assertion below therefore
   asserts full papers in both toggle positions; the honest-short
   assertion is retired because the shortfall it guarded against
   no longer exists, not relaxed. The Section B Level 3 share in
   both positions stays a printed measurement.
   Re-scoped Nov 30, 2026 (Jason's programme-wide direction of
   Nov 29, 2026; Composer-Level-Flex-and-Specs-Table-Spec
   Section 6): the level totals and the Section B Level 3
   window share are printed measurements on every run, not
   pass/fail assertions. Hard failures are structural only:
   paper totals, section counts and marks, the indicator
   floor, caps, duplicates, a paper short while eligible
   Level 2 backfill existed, and any Level 3 over-delivery
   beyond the target ceiling. The custom pair's honest
   behaviour assertions are structural and stay hard; its
   choices-off window share is a measurement. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-1201"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/math-1201.js", "utf8"));
var CR_MARKS = window.__BANK_CRMARKS;
var _probeCache = {};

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
for (const n of ["poolFor", "scopeCap", "levelTargets", "canonQ", "probeType", "subsetSumMarks", "bimodalClass", "stripQ", "composeExam", "isPK", "extraKindOf", "splitSelectedExtras"]) eval(extractFn(html, n));
ok(typeof composeExam === "function", "built shell carries composeExam");

/* Pool shapes the config implies (standalone pools: mid covers
   Units 1 to 3 whole, final Units 4 to 7 whole, no caps). */
/* Pin update, December 3, 2026 (Level 2 lane, Unit 3 deepening): the nine new ordinary Unit 3 entries lift the all-units pool 241 to 250 and the Mid pool 112 to 121; the Final pool is unchanged at 129. Values verified from the assembled bank the same day. */
/* Pin update, December 3, 2026 (Level 2 lane, Unit 2 deepening): the fifteen new ordinary Unit 2 entries lift the all-units pool 250 to 265 and the Mid pool 121 to 136; the Final pool is unchanged at 129. Values verified from the assembled bank the same day. */
/* Pin update, December 3, 2026 (Level 2 lane, Unit 1 deepening): the twelve new ordinary Unit 1 entries lift the all-units pool 265 to 277 and the Mid pool 136 to 148; the Final pool is unchanged at 129. Values verified from the assembled bank the same day. */
ok(poolFor([1, 2, 3, 4, 5, 6, 7], [], false).length === 296,
/* Pin update, December 4, 2026 (Level 2 lane, Unit 4 deepening): the nineteen new ordinary Unit 4 entries lift the all-units pool 277 to 296 and the Final pool 129 to 148; the Mid pool is unchanged at 148 (Unit 4 is outside the Mid preset scope). Values verified from the assembled bank the same day. */
   "All-units pool is the whole bank (296), saw " + poolFor([1, 2, 3, 4, 5, 6, 7], [], false).length);
ok(poolFor([1, 2, 3], [], false).length === 148,
   "Mid pool is 148, saw " + poolFor([1, 2, 3], [], false).length);
ok(poolFor([4, 5, 6, 7], [], false).length === 148,
   "Final pool is 148, saw " + poolFor([4, 5, 6, 7], [], false).length);

function stats(res) {
  const s = { total: res.total, sr: res.srMarks, cr: res.crMarks, short: res.short, levels: [0, 0, 0], crL3: 0 };
  res.srItems.forEach(it => { s.levels[it.q._entry.level - 1]++; });
  res.crItems.forEach(it => {
    s.levels[it.q._entry.level - 1] += it.marks;
    if (it.q._entry.level === 3) s.crL3 += it.marks;
  });
  return s;
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function runPooled(name, units, trials) {
  /* Re-scoped Nov 30, 2026: structural exactness (50 marks,
     SR 27 / CR 23, not short) stays a hard assertion, as does
     Level 3 over-delivery beyond the 10-mark ceiling. The
     level totals and the Section B Level 3 window share are
     printed measurements. */
  let struct = 0, atBlueprint = 0, inWindow = 0, over = 0; const dist = {}; const bad = [];
  for (let t = 0; t < trials; t++) {
    const res = composeExam(units, []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    if (s.levels[2] > 10) over++;
    if (!s.short && s.total === 50 && s.sr === 27 && s.cr === 23) {
      struct++;
      const k = s.levels.join("/");
      dist[k] = (dist[k] || 0) + 1;
      if (eq(s.levels, [10, 30, 10])) atBlueprint++;
      if (s.crL3 >= 7 && s.crL3 <= 9) inWindow++;
    } else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short, levels: s.levels, crL3: s.crL3 }));
  }
  console.log(name + ": structural " + struct + "/" + trials + "; level totals distribution " + JSON.stringify(dist) + "; papers at blueprint levels 10/30/10: " + atBlueprint + "/" + trials + " (measurement); Section B Level 3 in the 7 to 9 window in " + inWindow + " of the structural papers (measurement); Level 3 over-delivery beyond the 10-mark ceiling in " + over + " papers" + (bad.length ? " | sample structural misses: " + bad.join(" ;; ") : ""));
  ok(struct >= 190, name + ": at least 190/200 structural 50-mark papers (SR 27 / CR 23, not short), saw " + struct);
  ok(over === 0, name + ": no Level 3 over-delivery beyond the 10-mark ceiling, saw " + over);
}

function runUnit(u, trials) {
  let exact = 0; const bad = [];
  for (let t = 0; t < trials; t++) {
    const res = composeExam([u], []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    if (!s.short && s.total === 25 && s.sr === 11 && s.cr === 14) exact++;
    else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short }));
  }
  console.log("unit " + u + " test: exact " + exact + "/" + trials + (bad.length ? " | sample misses: " + bad.join(" ;; ") : ""));
  ok(exact >= 190, "unit " + u + " test: at least 190/200 exact 25-mark papers, saw " + exact);
}

runPooled("mid [1,2,3]", [1, 2, 3], 200);
runPooled("final [4,5,6,7]", [4, 5, 6, 7], 200);
runPooled("all [1..7]", [1, 2, 3, 4, 5, 6, 7], 200);

/* Custom pair [2,3] under the bimodal ruling, as amended
   Dec 2, 2026 (see the header): in both toggle positions the
   paper must fill to the full 50 marks; the Section B Level 3
   share is a printed measurement in both. */
function runCustom23(trials) {
  BIMODAL_OFF = false;
  let fullOn = 0, inWinOn = 0;
  for (let t = 0; t < trials; t++) {
    const res = composeExam([2, 3], []);
    if (!res) continue;
    const s = stats(res);
    if (!s.short && s.total === 50 && s.sr === 27 && s.cr === 23) { fullOn++; if (s.crL3 >= 7 && s.crL3 <= 9) inWinOn++; }
  }
  console.log("custom [2,3] choices on: Section B Level 3 in the 7 to 9 window in " + inWinOn + " of " + fullOn + " full papers (measurement)");
  ok(fullOn >= 190, "custom [2,3] choices on: full 50-mark papers in at least 190/200 trials, saw " + fullOn);
  BIMODAL_OFF = true;
  let full = 0, inWin = 0;
  for (let t = 0; t < trials; t++) {
    const res = composeExam([2, 3], []);
    if (!res) continue;
    const s = stats(res);
    if (!s.short && s.total === 50 && s.sr === 27 && s.cr === 23) { full++; if (s.crL3 >= 7 && s.crL3 <= 9) inWin++; }
  }
  BIMODAL_OFF = false;
  /* Re-scoped Nov 30, 2026: full papers stay a hard structural
     assertion; the window share is a printed measurement. */
  console.log("custom [2,3] choices off: Section B Level 3 in the 7 to 9 window in " + inWin + " of " + full + " full papers (measurement)");
  ok(full >= 190, "custom [2,3] choices off: full 50-mark papers in at least 190/200 trials, saw " + full);
}
runCustom23(200);
for (const u of [1, 2, 3, 4, 5, 6, 7]) runUnit(u, 200);

console.log("GATE-COMPOSE-MATH-1201 " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
process.exit(fail ? 1 : 0);
