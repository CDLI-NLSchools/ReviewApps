#!/usr/bin/env node
/* Whole-preset compose gate for Earth Systems 3209 (finishing pass):
     node tests/gate-compose-earth-3209-full.js   (NODE_PATH set to the 2204 node_modules)
   The per-unit gates (gate-compose-earth-3209-u1.js through u5.js)
   prove each unit feeds its preset line; this gate proves the two
   COMPLETE presets compose end to end with the shell's own
   composeExam, using the blueprints exactly as configured in
   courses.js (COURSES["earth-3209"].exam):
     mid:   units [1, 2, 3], 60 marks, 48 SR + 12 CR marks, scope
            levels 19/30/11, per-unit lines U1 10 SR + 2 CR,
            U2 12 SR + 4 CR, U3 26 SR + 6 CR. The mid cap holds out
            every postMid entry (Unit 3 from EA12.3.20 onward).
     final: units [3, 4, 5], 60 marks, 48 SR + 12 CR marks, scope
            levels 23/26/11, per-unit lines U3 14 SR + 4 CR,
            U4 23 SR + 5 CR, U5 11 SR + 3 CR. The final cap holds out
            every preFinal entry (Unit 3 through EA12.3.19).
   A trial is exact when composeExam returns a non-short paper with
   the configured total, SR count and CR marks, the per-unit SR and
   CR split, and the scope level totals (SR marks plus CR marks by
   level). Per-unit level marks are tracked and reported but not
   gated: composeExam meets them exactly wherever the bank's CR
   denominations allow and borrows level room across units so the
   scope totals land (the Physics 3204 gate's precedent). Each scope
   must compose exactly in at least 297 of 300 trials. Scope purity
   is asserted on every drawn entry: no postMid entry in a mid paper,
   no preFinal entry in a final paper, no out-of-scope unit.
   Amendment, November 29, 2026 (Level 3 audit of Earth Systems 3209):
   re-scoped on the Math 3200/3201 pattern, per Section 6 of
   Composer-Level-Flex-and-Specs-Table-Spec-2026-11-25.md and Jason's
   programme-wide direction of November 29, 2026. The scope level
   totals and the Section B Level 3 marks are MEASUREMENTS printed
   every run, no longer pass conditions: after the audit the bank's
   honest Level 3 stock is two entries against blueprint lines of 11
   Level 3 marks per scope, and the composer flexes the shortfall
   into Levels 1 and 2. A trial is now STRUCTURALLY exact on total,
   SR count and CR marks, the per-unit SR and CR split and purity
   alone; the count of papers at the blueprint level totals and the
   level distribution are printed as measurements. Hard failures
   remain structural only, plus any Level 3 over-delivery beyond the
   blueprint ceiling (11 marks in each scope). Per-unit level marks
   were already reported rather than gated and stay so. */
const fs = require("fs");
const { JSDOM } = require("jsdom");
const FILE = process.env.HOME + "/workspace/review-app-unified/index.html";
const html = fs.readFileSync(FILE, "utf8");
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

function boot(qs) {
  return new Promise((resolve) => {
    const errors = [];
    const { VirtualConsole } = require("jsdom");
    const vc = new VirtualConsole();
    vc.on("jsdomError", e => errors.push(String(e.detail && e.detail.message || e.message || e)));
    const dom = new JSDOM(html, {
      url: "file:///home/hatch/workspace/review-app-unified/index.html?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = function () {}; }
    });
    setTimeout(() => resolve({ dom, errors }), 2000);
  });
}

(async () => {
  const r = await boot("course=earth-3209");
  const w = r.dom.window;
  const ev = (code) => w.eval(code);
  ok(r.errors.length === 0, "boot: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));

  const report = ev(`(function(){
    var C = COURSES["earth-3209"];
    function scopeLevels(sc){ var lv = [0, 0, 0]; Object.keys(sc.perUnit).forEach(function(u){ var L = sc.perUnit[u].levels; for (var i = 0; i < 3; i++) lv[i] += L[i]; }); return lv; }
    function runScope(nm, trials){
      var sc = C.exam[nm];
      var units = sc.units.slice();
      var wantLevels = scopeLevels(sc);
      var exact = 0, unitLevelExact = 0, impure = 0;
      var atBlueprint = 0, overCeil = 0, lvDist = {}, secB3 = {};
      var bad = [];
      for (var t = 0; t < trials; t++){
        var res = composeExam(units, []);
        if (!res) { if (bad.length < 3) bad.push("null result"); continue; }
        var lv = [0, 0, 0], pu = {}, puLv = {}, pure = true, crLv3 = 0;
        res.srItems.forEach(function(it){
          var e = it.q._entry;
          lv[e.level - 1]++;
          pu[e.unit] = pu[e.unit] || { sr: 0, cr: 0 }; pu[e.unit].sr++;
          puLv[e.unit] = puLv[e.unit] || [0, 0, 0]; puLv[e.unit][e.level - 1]++;
          if (units.indexOf(e.unit) < 0) pure = false;
          if (nm === "mid" && e.postMid) pure = false;
          if (nm === "final" && e.preFinal) pure = false;
        });
        res.crItems.forEach(function(it){
          var e = it.q._entry;
          lv[e.level - 1] += it.marks;
          if (e.level === 3) crLv3 += it.marks;
          pu[e.unit] = pu[e.unit] || { sr: 0, cr: 0 }; pu[e.unit].cr += it.marks;
          puLv[e.unit] = puLv[e.unit] || [0, 0, 0]; puLv[e.unit][e.level - 1] += it.marks;
          if (units.indexOf(e.unit) < 0) pure = false;
          if (nm === "mid" && e.postMid) pure = false;
          if (nm === "final" && e.preFinal) pure = false;
        });
        if (!pure) impure++;
        var lvKey = lv.join("/");
        lvDist[lvKey] = (lvDist[lvKey] || 0) + 1;
        secB3[crLv3] = (secB3[crLv3] || 0) + 1;
        if (JSON.stringify(lv) === JSON.stringify(wantLevels)) atBlueprint++;
        if (lv[2] > wantLevels[2]) overCeil++;
        var good = !res.short && res.total === sc.total && res.srMarks === sc.srCount && res.crMarks === sc.crMarks;
        Object.keys(sc.perUnit).forEach(function(u){
          var want = sc.perUnit[u], got = pu[u] || { sr: 0, cr: 0 };
          if (got.sr !== want.sr || got.cr !== want.cr) good = false;
        });
        var ulGood = true;
        Object.keys(sc.perUnit).forEach(function(u){
          if (JSON.stringify(puLv[u] || [0, 0, 0]) !== JSON.stringify(sc.perUnit[u].levels)) ulGood = false;
        });
        if (ulGood) unitLevelExact++;
        if (good && pure) exact++;
        else if (bad.length < 3) bad.push(JSON.stringify({ short: res.short, total: res.total, sr: res.srMarks, cr: res.crMarks, levels: lv, units: pu, pure: pure }));
      }
      return { exact: exact, unitLevelExact: unitLevelExact, impure: impure, bad: bad,
               atBlueprint: atBlueprint, overCeil: overCeil, lvDist: lvDist, secB3: secB3,
               total: sc.total, srCount: sc.srCount, crMarks: sc.crMarks, levels: wantLevels, units: units };
    }
    return { mid: runScope("mid", 300), final: runScope("final", 300),
             midCfg: C.exam.mid, finalCfg: C.exam.final };
  })()`);

  ok(report.midCfg.total === 60 && report.midCfg.srCount === 48 && report.midCfg.crMarks === 12,
     "config: mid blueprint is 60 marks, 48 SR + 12 CR, saw " + report.midCfg.total + "/" + report.midCfg.srCount + "/" + report.midCfg.crMarks);
  ok(JSON.stringify(report.mid.levels) === JSON.stringify([19, 30, 11]),
     "config: mid per-unit levels sum to the PEP scope levels 19/30/11, saw " + JSON.stringify(report.mid.levels));
  ok(report.mid.exact >= 297, "mid: complete preset composes structurally exactly in " + report.mid.exact + "/300 trials (need 297; per-unit levels also exact in " + report.mid.unitLevelExact + ")" + (report.mid.bad.length ? " | sample misses: " + report.mid.bad.join(" ;; ") : ""));
  ok(report.mid.impure === 0, "mid: no drawn entry is postMid or from an out-of-scope unit in any trial, saw " + report.mid.impure + " impure trials");
  ok(report.mid.overCeil === 0, "mid: no paper over-delivers Level 3 beyond the 11-mark blueprint ceiling, saw " + report.mid.overCeil);
  console.log("mid measurements (Nov 29, 2026 re-scope; reported, not gated): at blueprint levels " + report.mid.atBlueprint + "/300 | level totals L1/L2/L3 marks: " + Object.keys(report.mid.lvDist).sort().map(k => k + " x" + report.mid.lvDist[k]).join(", ") + " | Section B Level 3 marks: " + Object.keys(report.mid.secB3).sort((a, b) => a - b).map(k => k + " mk x" + report.mid.secB3[k]).join(", "));

  ok(report.finalCfg.total === 60 && report.finalCfg.srCount === 48 && report.finalCfg.crMarks === 12,
     "config: final blueprint is 60 marks, 48 SR + 12 CR, saw " + report.finalCfg.total + "/" + report.finalCfg.srCount + "/" + report.finalCfg.crMarks);
  ok(JSON.stringify(report.final.levels) === JSON.stringify([23, 26, 11]),
     "config: final per-unit levels sum to the adopted scope levels 23/26/11, saw " + JSON.stringify(report.final.levels));
  ok(report.final.exact >= 297, "final: complete preset composes structurally exactly in " + report.final.exact + "/300 trials (need 297; per-unit levels also exact in " + report.final.unitLevelExact + ")" + (report.final.bad.length ? " | sample misses: " + report.final.bad.join(" ;; ") : ""));
  ok(report.final.impure === 0, "final: no drawn entry is preFinal or from an out-of-scope unit in any trial, saw " + report.final.impure + " impure trials");
  ok(report.final.overCeil === 0, "final: no paper over-delivers Level 3 beyond the 11-mark blueprint ceiling, saw " + report.final.overCeil);
  console.log("final measurements (Nov 29, 2026 re-scope; reported, not gated): at blueprint levels " + report.final.atBlueprint + "/300 | level totals L1/L2/L3 marks: " + Object.keys(report.final.lvDist).sort().map(k => k + " x" + report.final.lvDist[k]).join(", ") + " | Section B Level 3 marks: " + Object.keys(report.final.secB3).sort((a, b) => a - b).map(k => k + " mk x" + report.final.secB3[k]).join(", "));
  r.dom.window.close();

  console.log("GATE-COMPOSE-EARTH-3209-FULL: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
