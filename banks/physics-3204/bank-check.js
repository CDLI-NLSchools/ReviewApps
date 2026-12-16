#!/usr/bin/env node
/* Self-test harness for one Physics 2204 bank file.
   Usage: node bank-check.js bank/bank-u1.js
   Loads the chassis helpers block, the shared sig-fig helpers and the given
   bank file, then checks: generation without errors over 300 draws, prompts
   and solutions non-empty, MC questions always have exactly 4 options (400
   draws), numeric answers stored at 3 significant figures with a positive
   tolerance, numq prompts carry a "Give your answer" instruction, gen
   entries give at least 50 unique canonical questions in 2,000 draws, var
   sets at least 3 in 300 draws, and no em dashes in generated text. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/physics-2204-review"; const UROOT = "/home/hatch/workspace/review-app-unified/banks/physics-3204";
const target = process.argv[2];
if (!target) { console.log("usage: node bank-check.js bank/bank-uN.js"); process.exit(2); }

const chassis = fs.readFileSync(ROOT + "/chassis-source.html", "utf8");
const blocks = [...chassis.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const helperBlock = blocks.find(b => b.includes("function mcq"));
if (!helperBlock) { console.log("FAIL: helpers block not found in chassis"); process.exit(1); }
let src = helperBlock.replace(/"use strict";/g, "");
eval(src);
eval(fs.readFileSync(UROOT + "/bank-helpers.js", "utf8"));

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/" + target, "utf8"));

function canonQ(q) {
  function norm(s) { return String(s).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); }
  let a;
  if (q.type === "mc") a = "MC:" + norm(q.options[q.correct]);
  else if (q.type === "num") a = "NUM:" + (Math.round(q.answer * 10000) / 10000);
  else a = "TXT:" + q.answers.slice().sort().join("|");
  return norm(q.prompt) + " || " + a;
}
function overThreeSf(x) {
  if (x === 0 || !isFinite(x)) return false;
  return Math.abs(sfR(x, 3) - x) > Math.abs(x) * 1e-9 + 1e-15;
}

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

const dupIds = BANK.map(e => e.id).filter((id, i, a) => a.indexOf(id) !== i);
ok(dupIds.length === 0, "duplicate ids: " + dupIds.join(","));

let threw = 0, emptyPS = 0, badNum = 0, noInstr = [], emdash = 0;
const badOpt = {};
BANK.forEach(e => {
  for (let i = 0; i < 400; i++) {
    let q;
    try { q = e.gen(); } catch (err) { threw++; continue; }
    if (!q || !q.prompt || !q.solution) { emptyPS++; continue; }
    if (String(q.prompt).includes("\u2014") || String(q.solution).includes("\u2014")) emdash++;
    if (q.type === "mc" && q.options.length !== 4) badOpt[e.id] = q.options.length;
    if (q.type === "num") {
      if (!isFinite(q.answer) || !(q.tol > 0)) badNum++;
      else if (overThreeSf(q.answer) && !Number.isInteger(q.answer)) badNum++;
      if (!/Give your answer/.test(q.prompt) && !noInstr.includes(e.id)) noInstr.push(e.id);
    }
    if (q.type === "text" && (!q.answers || !q.answers.length)) badNum++;
  }
});
ok(threw === 0, threw + " generation failures");
ok(emptyPS === 0, emptyPS + " empty prompt/solution draws");
ok(badNum === 0, badNum + " bad numeric/text draws (answer not finite, tol not positive, or answer not at 3 sf)");
ok(Object.keys(badOpt).length === 0, "MC option violations: " + JSON.stringify(badOpt));
ok(noInstr.length === 0, "numq prompts missing 'Give your answer': " + noInstr.join(", "));
ok(emdash === 0, emdash + " em dashes found in generated text");

const thinGen = [], thinVar = [];
BANK.forEach(e => {
  const seen = new Set();
  const draws = e.kind === "var" ? 300 : 2000;
  for (let i = 0; i < draws; i++) { try { seen.add(canonQ(e.gen())); } catch (err) {} }
  if (e.kind === "var") { if (seen.size < 3) thinVar.push(e.id + "=" + seen.size); }
  else if (seen.size < 50) thinGen.push(e.id + "=" + seen.size);
});
ok(thinGen.length === 0, "gen entries under 50 unique in 2000 draws: " + thinGen.join(", "));
ok(thinVar.length === 0, "var sets under 3 unique in 300 draws: " + thinVar.join(", "));

const census = {}, levels = [0, 0, 0];
BANK.forEach(e => { levels[e.level - 1]++; e.indicators.forEach(c => { census[c] = (census[c] || 0) + 1; }); });
console.log("entries: " + BANK.length + " (L1 " + levels[0] + ", L2 " + levels[1] + ", L3 " + levels[2] + ")");
console.log("coverage: " + Object.keys(census).sort().map(c => c + "=" + census[c]).join(" "));
console.log(fails.length ? "FAIL: " + fails.join(" | ") : "PASS: " + target + " all checks green");
process.exit(fails.length ? 1 : 0);
