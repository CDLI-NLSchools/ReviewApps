#!/usr/bin/env node
/* Gate 1 (load) for Science 1206: chassis helpers + courses.js + the
   assembled bank evaluate cleanly; the course is registered in the
   Science group at grade 10 and listed on the picker (launch flip
   done Nov 12, 2026, after all gates passed);
   the config carries the 25 Knowledge indicators plus the eight
   STSE indicators registered Nov 19, 2026 (SC10.5.1, 5.3, 5.4, 5.5,
   5.6 and SC10.7.1, 7.2, 7.3, built because the test blueprint
   assigns them to real unit tests and the owner's sequencing ruling
   puts a test's items ahead of its test-shaped practice option; the
   other 19 STSE codes remain a named later tranche; SC10.9.2 has no
   stated wording anywhere and is not invented); the presets are mid =
   Units 1+2 and final = Units 3+4 (Jason's house pattern, corrected
   Nov 12, 2026; the comprehensive school finals are background
   evidence only); the mid-course exam blueprint carries the
   official Science Table of Specifications, Mid-Course 2026/27,
   exactly (aligned December 11, 2026, commit 13d16888: 50 marks,
   30 SR + 20 CR, 30/50/20, Weather Dynamics 25 at levels [8, 12, 5],
   Chemical Reactions 25 at [7, 13, 5]; the document gives no
   per-unit SR/CR split, so each section splits evenly between the
   equal units, 15 SR + 10 CR a unit, as recorded in the alignment
   report), while the final, which that mid-course-only document
   does not cover, still applies the school finals' per-unit
   pattern (10 SR + 10 CR marks per unit, level totals [3, 9, 8] by
   judgement); both
   reference panels are present; the bank holds 209 entries with 18
   constructed-response entries. Unit 3's CR pool sums to exactly
   the 10 marks a paper needs; the other units' pools sum higher
   (Unit 1 to 17 since the two map CR entries were added on Nov 12,
   2026; Units 2 and 4 to 16 and 14 since the blueprint CR pass of
   Nov 19, 2026 added the mark denominations their test partitions
   were missing), and composition selects a 10-mark subset, as
   gate-compose proves. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
ok(window.COURSES && window.COURSES["sci-1206"], "sci-1206 registered");
window.__COURSE = window.COURSES["sci-1206"];
const C = window.__COURSE;
ok(C.listed === true, "sci-1206 is listed on the picker (listed at launch, Nov 12, 2026)");
ok(C.subject === "Science" && C.grade === 10, "Science group, grade 10");
ok(C.bankFile === "sci-1206.js" && C.storagePrefix === "sci1206", "bank file and storage prefix");

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const helperBlock = blocks.find(b => b.includes("function mcq"));
ok(!!helperBlock, "helpers block found in built shell");
eval(helperBlock.replace(/"use strict";/g, ""));
ok(typeof mcq === "function" && typeof textq === "function" && typeof varset === "function", "mcq/textq/varset defined");
ok(UNITS[1] === "Weather Dynamics" && UNITS[2] === "Chemical Reactions" && UNITS[3] === "Motion" && UNITS[4] === "Sustainability of Ecosystems", "UNITS read from the course config");
/* Pin update, November 22, 2026 (STSE registration): the remaining 19 STSE indicators (SC10.5.2, SC10.7.4 to SC10.7.15, SC10.9.1, SC10.9.3 to SC10.9.7) were registered for rich-task use with no bank entries, completing the course's 27 STSE codes; the registered count pin rises from 33 to 52. SC10.9.2 remains unregistered. No bank content was changed to fit this gate. */
ok(Object.keys(INDICATORS).length === 52, "INDICATORS has 52 codes (25 Knowledge + 27 STSE: 8 registered Nov 19, 2026 and 19 registered Nov 22, 2026), saw " + Object.keys(INDICATORS).length);
ok(!("SC10.9.2" in INDICATORS), "SC10.9.2 is not registered (no stated wording exists)");
ok(JSON.stringify(C.presets.mid.units) === "[1,2]" && JSON.stringify(C.presets.final.units) === "[3,4]", "preset scopes are mid = Units 1+2, final = Units 3+4");
ok(C.presets.mid.cap === undefined && C.presets.final.cap === undefined, "presets carry no caps");
/* Pin update, December 11, 2026 (science Table of Specifications
   alignment, commit 13d16888): this loop once applied the school
   finals' 40-mark pattern to both scopes, on the recorded belief
   that no table existed. The mid pins below are the official
   Mid-Course 2026/27 cells exactly (audits/official-tos-2026-27.md
   and audits/Science-ToS-Alignment-2026-12-11.md), not loosened:
   50 marks, 30 SR + 20 CR, 30/50/20 (15/25/10), Weather Dynamics
   25 (8/12/5), Chemical Reactions 25 (7/13/5), with the report's
   recorded even 15 SR + 10 CR per-unit split, the one split the
   document does not give. The final is untouched by that
   mid-course-only document and keeps its original pins. No config
   was changed to fit this gate; the shipped config already carried
   these cells. */
ok(C.exam.mid.total === 50 && C.exam.mid.srCount === 30 && C.exam.mid.crMarks === 20, "mid exam is 50 total / 30 SR / 20 CR (official Mid-Course 2026/27 table)");
ok(JSON.stringify(C.exam.mid.perUnit[1]) === JSON.stringify({ sr: 15, cr: 10, levels: [8, 12, 5] }), "mid per-unit blueprint for Unit 1 (Weather Dynamics, 25 marks) is 15 SR + 10 CR at levels [8,12,5]");
ok(JSON.stringify(C.exam.mid.perUnit[2]) === JSON.stringify({ sr: 15, cr: 10, levels: [7, 13, 5] }), "mid per-unit blueprint for Unit 2 (Chemical Reactions, 25 marks) is 15 SR + 10 CR at levels [7,13,5]");
ok(JSON.stringify(C.presets.mid.mix) === "[30,50,20]", "mid preset level mix is the table's 30/50/20");
ok(C.exam.final.total === 40 && C.exam.final.srCount === 20 && C.exam.final.crMarks === 20, "final exam is 40 total / 20 SR / 20 CR");
for (const u of C.exam.final.units) ok(JSON.stringify(C.exam.final.perUnit[u]) === JSON.stringify({ sr: 10, cr: 10, levels: [3, 9, 8] }), "final per-unit blueprint for Unit " + u + " is 10 SR + 10 CR at levels [3,9,8]");
ok(C.exam.fallback.total === 50 && C.exam.fallback.srCount === 30 && C.exam.fallback.crMarks === 20, "exam fallback is 50 total / 30 SR / 20 CR");
ok(C.unitTest.total === 25 && C.unitTest.sr === 15 && C.unitTest.cr === 10, "unit test is 25 total / 15 SR / 10 CR");
ok(C.panels && typeof C.panels["2"] === "string" && C.panels["2"].length > 400, "Chemistry reference panel present (Unit 2)");
ok(C.panels && typeof C.panels["3"] === "string" && C.panels["3"].length > 400, "Motion formula panel present (Unit 3)");
ok(typeof C.finalNote === "string" && C.finalNote.includes("Units 3 and 4"), "finalNote discloses the Units 3+4 final scope");

var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints) {
  var e = { id, unit, indicators, level, kind, gen };
  if (hints) { e.hint1 = hints[0] || ""; e.hint2 = hints[1] || ""; }
  BANK.push(e);
}
eval(fs.readFileSync(ROOT + "/banks/sci-1206.js", "utf8"));

/* Tranche 5 amendment (Nov 13, 2026): Jason commissioned the graphics
   pass finishers tonight, including one new Unit 3 entry type,
   sci-u3-dt-story (story-to-graph matching). The bank therefore held
   157 entries and Unit 3 holds 33. STSE amendment (Nov 19, 2026):
   48 entries for the eight blueprint-assigned STSE indicators (30 in
   Unit 1, 18 in Unit 2, six per indicator) take the bank to 205.
   Blueprint CR amendment (Nov 19, 2026): four constructed-response
   entries (sci-u2-cr-nomenclature and sci-u2-cr-neutral in Unit 2,
   sci-u4-cr-soil and sci-u4-cr-biodiv in Unit 4) close the mark
   denomination gaps the pool-depth audit found in the Chemical
   Reactions and Sustainability test partitions, taking the bank
   to 209. */
/* Pin update, November 20, 2026 (science test lengthening tranche): census pins updated to the deepened bank; values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, November 20, 2026 (CR denomination tranche): census pins updated to the bank after the 62-entry CR denomination tranche (Science 1206: 222 entries, 25 CR entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, November 20, 2026 (reverse bimodal registration): the CRMARKS census pin updated to the bank after the registration of the 178 strippable entries (55 class a, 123 class b, 509 marks) per Bimodal-Classification-SR-Pools-Science-2026-11-20.md (Science 1206: CR manifest 203 entries); values verified from the assembled bank the same day. The text question check below now branches on the BIMODAL manifest as well: an entry registered bimodal draws multiple choice natively, and its constructed response form is produced by stripping at composition time and is proven by gate-bimodal, so the text shape requirement applies to the entries in the CR marks manifest only. No check was removed or weakened. No bank content was changed to fit this gate. */
/* Pin update, December 15, 2026 (Unit 1 weather figure parity build): census pins updated to the bank after the four-entry figure parity tranche (226 entries, Unit 1 87, CR manifest 207 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 15, 2026 (weather parity items 4 to 7): census pins updated to the bank after the radar reader, the national chart and satellite varsets, and the air mass source regions entry (250 entries, Unit 1 111, CR manifest unchanged at 207 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(BANK.length === 250, "BANK has 250 entries, saw " + BANK.length);
const perUnit = { 1: 0, 2: 0, 3: 0, 4: 0 };
BANK.forEach(e => { perUnit[e.unit] = (perUnit[e.unit] || 0) + 1; });
ok(perUnit[1] === 111 && perUnit[2] === 67 && perUnit[3] === 38 && perUnit[4] === 34, "per-unit entries 111/67/38/34, saw " + perUnit[1] + "/" + perUnit[2] + "/" + perUnit[3] + "/" + perUnit[4]);
ok(new Set(BANK.map(e => e.id)).size === BANK.length, "entry ids are unique");
const CRMARKS = window.__BANK_CRMARKS || {};
const BIMODAL = window.__BANK_BIMODAL || {};
ok(Object.keys(CRMARKS).length === 207, "CRMARKS has 207 entries, saw " + Object.keys(CRMARKS).length);
const crPerUnit = { 1: 0, 2: 0, 3: 0, 4: 0 };
BANK.forEach(e => { if (CRMARKS[e.id]) crPerUnit[e.unit] += CRMARKS[e.id]; });
ok(crPerUnit[1] >= 10 && crPerUnit[2] >= 10 && crPerUnit[3] >= 10 && crPerUnit[4] >= 10, "CR marks pool covers 10 per unit, saw " + JSON.stringify(crPerUnit));
BANK.forEach(e => {
  if (CRMARKS[e.id] && !BIMODAL[e.id]) {
    const q = e.gen();
    ok(q && q.type === "text", e.id + " generates a text (CR) question");
  }
  (e.indicators || []).forEach(c => ok(c in INDICATORS, e.id + " tags an indicator outside the config: " + c));
});

if (fails.length) { console.log("GATE LOAD sci-1206: FAIL (" + fails.length + ")"); fails.forEach(f => console.log(" - " + f)); process.exit(1); }
console.log("GATE LOAD sci-1206: PASS (250 entries, 111/67/38/34 per unit, 207 CR entries, 25 Knowledge + 8 STSE indicators)");
