#!/usr/bin/env node
/* Gate 3 (jsdom boot) for Math 3200 in the unified shell:
     node tests/gate-boot-math-3200.js   (NODE_PATH set to the 2204 node_modules)
   - ?course=math-3200: Math 3200 title and header, nine unit
     checkboxes with the right names, both preset labels, the All
     preset sweeping all nine units (pool 176, Nov 20, 2026), the course default
     mix 20/62/18 in force on a plain boot, the mid preset keeping
     20/62/18 over Units 1 to 5 (pool 95, Nov 20, 2026), the final preset switching
     the mix to 20/60/20 over Units 6 to 9 (pool 81, Nov 20, 2026), and reference
     panels: the Quadratic Formula panel always present, per-unit
     panels for Units 6 to 9 only.
   - bare URL: the canonical picker (Nov 12, 2026):
     Mathematics first, Science second, filter chips;
     this course is listed.
   - ?course=math-3200&teacher=1: teacher mode on. */
/* Pin update, November 20, 2026 (Phase B written backfill): census pins updated for the two written entries added to Unit 3 (bank 227, CR manifest 136 keys, Unit 3 count 23); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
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
const ev = (dom, code) => dom.window.eval(code);

(async () => {
  // --- course boot ---
  let r = await boot("course=math-3200");
  let d = r.dom.window.document;
  ok(r.dom.window.document.title === "Math 3200 Review: Practice Question Bank", "course: page title, saw " + r.dom.window.document.title);
  ok(d.querySelector("#app h1").textContent === "Math 3200 Review", "course: header, saw " + d.querySelector("#app h1").textContent);
  ok(ev(r.dom, "window.__NOCOURSE === true") === false, "course: picker flag off (an unlisted course still boots by direct link)");
/* Pin update, November 29, 2026 (Route 2 pilot): census pins updated for the four written Level 3 entries added to Unit 4 (bank 234, CR manifest 208, LEVELBASIS 234, All pool 185, Mid pool 101); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (trig equation fix batch): census pins updated for the three net new entries (bank 237, CR manifest 211, LEVELBASIS 237, All pool 188, Mid pool 106, Final pool 82); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (trig equation audit batch, Rulings 5 to 7): census pins updated for the nine Unit 5 and 6 PK deletions and the family H split entry (bank 229, CR manifest 203, LEVELBASIS 229, All pool 189, Mid pool 107; the pools count non-PK templates, so they move only by the one new entry; Final pool unchanged at 82); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 3, 2026 (Level 2 depth build, Unit 2): census pins updated for the fourteen new Unit 2 Level 2 entries (bank 243, CR manifest 217, LEVELBASIS 243, All pool 203, Mid pool 121; Final pool unchanged at 82, Unit 2 being pre-midterm); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, Unit 5): census pins updated for the ten new Unit 5 Level 2 entries (bank 253, CR manifest 227, LEVELBASIS 253, All pool 213, Mid pool 131; Final pool unchanged at 82, Unit 5 being pre-midterm); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "BANK.length") === 253, "course: bank loaded via the loader, BANK.length = " + ev(r.dom, "BANK.length") + " (234 since Nov 29, 2026: the Route 2 pilot entries; 237 since Dec 3, 2026: the trig equation fix batch; 229 since Dec 3, 2026: the trig equation audit batch; 243 since Dec 3, 2026: the Unit 2 Level 2 depth build; 253 since Dec 4, 2026: the Unit 5 Level 2 depth build)");
/* Pin update, November 20, 2026 (reverse bimodal registration, Level 3): census pins updated to the bank after the registration of the 66 strippable entries (24 class a, 42 class b, 141 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathematics 3200: CR manifest 202 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "Object.keys(CR_MARKS).length") === 227, "course: CR_MARKS wired from the bank module (227 since Dec 4, 2026: the Unit 5 Level 2 depth build registered its ten entries; 217 before that: the Unit 2 Level 2 depth build; 203 before that: the trig equation audit batch; 211 before that: the trig equation fix batch)");
  /* Level basis labels (November 25, 2026): the bank module carries a
     LEVELBASIS phrase for every audited entry (all 228 here); the
     manifest loads for everyone, but tags() renders the basis only in
     teacher mode (asserted in the teacher boot below). */
  ok(ev(r.dom, "Object.keys(LEVELBASIS).length") === 253, "course: LEVELBASIS wired from the bank module, all 253 entries audited (the 243 of the December 3, 2026 Unit 2 Level 2 depth build, plus the ten Unit 5 Level 2 depth build entries of December 4, 2026, each with its deciding test recorded), saw " + ev(r.dom, "Object.keys(LEVELBASIS).length"));
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u6-proof-strategy';})[0]})").indexOf("path test") === -1, "course (student): no basis label on an audited entry's card");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-comb-basic';})[0]})").indexOf("ruling pending") === -1, "course (student): no basis label on the split evaluation entry either");
  const labels = Array.prototype.slice.call(d.querySelectorAll("#unitGrid label")).map(l => l.textContent);
  ok(labels.length === 9, "course: nine unit checkboxes, saw " + labels.length);
  ["Polynomial Functions", "Function Transformations", "Radical Functions", "Trigonometry and the Unit Circle",
   "Trigonometric Functions and Graphs", "Trigonometric Identities", "Exponential Functions",
   "Logarithmic Functions", "Permutations, Combinations, and the Binomial Theorem"].forEach(n =>
    ok(labels.some(t => t.includes(n)), "course: unit checkbox for " + n));
  ok(d.getElementById("presetMid").textContent === "Mid-course review (Units 1 to 5)", "course: mid preset label, saw " + d.getElementById("presetMid").textContent);
  ok(d.getElementById("presetFinal").textContent === "Final review (Units 6 to 9)", "course: final preset label, saw " + d.getElementById("presetFinal").textContent);
  ok(d.getElementById("presetFinal").style.display !== "none", "course: Final preset button visible (this course has a final preset)");
  ok(ev(r.dom, "settings().mix.join()") === "20,62,18", "course: default level mix is the course default 20/62/18, saw " + ev(r.dom, "settings().mix.join()"));
  ev(r.dom, "document.getElementById('presetAll').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("213 question templates"), "course: pool after All preset is the whole bank (203 before the Unit 5 Level 2 depth build of December 4, 2026, which added ten non-PK entries), saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ev(r.dom, "document.getElementById('presetMid').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("131 question templates"), "course: pool after Mid preset is Units 1 to 5 (121 before the Unit 5 Level 2 depth build of December 4, 2026, which added ten entries in Unit 5), saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ok(ev(r.dom, "settings().mix.join()") === "20,62,18", "course: mid preset mix 20/62/18, saw " + ev(r.dom, "settings().mix.join()"));
  ev(r.dom, "document.getElementById('presetFinal').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("82 question templates"), "course: pool after Final preset is Units 6 to 9 (84 before the trig equation fix batch of December 3, 2026, which moved two entries out of Unit 6), saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ok(ev(r.dom, "settings().mix.join()") === "20,60,20", "course: final preset mix switches to 20/60/20, saw " + ev(r.dom, "settings().mix.join()"));
  ok(ev(r.dom, "Object.keys(REF_HTML).length") === 4, "course: per-unit reference panels for Units 6 to 9 only, saw " + ev(r.dom, "Object.keys(REF_HTML).length"));
  ok(ev(r.dom, "refPanelsHtml([1])").includes("Quadratic Formula") && !ev(r.dom, "refPanelsHtml([1])").includes("Formulas and facts"),
     "course: a Unit 1 selection shows the always-on Quadratic Formula panel and no unit panel");
  ok(ev(r.dom, "refPanelsHtml([6])").includes("Quadratic Formula") && ev(r.dom, "refPanelsHtml([6])").includes("Formulas and facts for Unit 6"),
     "course: a Unit 6 selection shows the Quadratic Formula panel plus the Unit 6 panel");
  ok(d.getElementById("advToolsBtn") && !d.getElementById("advToolsBtn").hidden, "course (student): Advanced tools button visible beside Copy link at the builder's foot");
  ok(!d.getElementById("advBox") && !d.getElementById("lv1") && !d.getElementById("timerChk"), "course (student): no Advanced options section or level/timer inputs in the builder");
  /* Pin update, December 2, 2026: the practice package split the sheet count box into numeric (ncNumIn) and written (ncWrIn) boxes, and moved the practice default level mix from 20/60/20 to 20/70/10. Preset mixes are unchanged and their pins below stand. */
  ok(d.getElementById("mcCountIn") !== null && d.getElementById("ncNumIn") !== null && d.getElementById("ncWrIn") !== null && d.getElementById("lv1") === null, "course (student): sheet count boxes stay for everyone (Nov 25, 2026; split boxes Dec 2, 2026) while the level mix stays teacher-gated by tGateStudentUI");
  ok(r.errors.length === 0, "course: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- teacher boot ---
  r = await boot("course=math-3200&teacher=1");
  d = r.dom.window.document;
  ok(ev(r.dom, "TEACHER") === true || (d.getElementById("teacherNote") && !d.getElementById("teacherNote").hidden), "teacher: teacher mode on");
  ok((d.getElementById("teacherNote").textContent || "").indexOf("Advanced tools are on") === 0, "teacher: note uses the Advanced tools wording");
  ok(d.getElementById("advToolsBtn") && d.getElementById("advToolsBtn").hidden, "teacher: Advanced tools button hidden (already on)");
  ok(!d.getElementById("advBox"), "teacher: no Advanced options section in the builder (it lives in the set's teacher bar)");
  ok(!!d.getElementById("advToolsOff"), "teacher: Turn off advanced tools link present");
  ok(d.getElementById("presetFinal").style.display !== "none", "teacher: Final preset button visible");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u6-proof-strategy';})[0]})").includes("Level 3 \u00B7 path test"), "teacher: basis label beside the level on an audited Level 3 card (u6-proof-strategy, path test)");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-comb-basic';})[0]})").includes("Level 1 \u00B7 one cued step"), "teacher: the split evaluation entry carries its one cued step basis (u9-comb-basic)");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-comb-two-group';})[0]})").includes("Level 2 \u00B7 taught procedure, multi-step"), "teacher: the split two-group entry carries its basis (u9-comb-two-group)");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-comb-symmetry-solve';})[0]})").includes("Level 1 \u00B7 one cued step"), "teacher: the split symmetry entry carries its one cued step basis (u9-comb-symmetry-solve)");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-comb-solve';})[0]})").includes("Level 2 \u00B7 formula inversion"), "teacher: the split equation entry carries its formula inversion basis (u9-comb-solve)");
  ok(r.errors.length === 0, "teacher: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- bare URL: the canonical picker (regrouped Nov 12, 2026, with filter chips) ---
  r = await boot("");
  d = r.dom.window.document;
  ok(ev(r.dom, "window.__NOCOURSE === true") === true, "picker: bare URL shows the course picker");
  const heads = Array.prototype.slice.call(d.querySelectorAll("#courseList h3")).map(h => h.textContent);
  ok(heads.length === 4 && heads[0] === "Mathematics" && heads[1] === "Science" && heads[2] === "Mathématiques" && heads[3] === "Sciences", "picker: groups are Mathematics, Science, Mathématiques, Sciences, saw " + heads.join(", "));
  const btns = Array.prototype.slice.call(d.querySelectorAll("#courseList button")).map(b => b.textContent);
  /* Picker pins updated: 29 courses are listed after the Nov 16, 2026 French junior science listing, so the exact list, the Science chip set, the Grade 11 subset and the reset count in this block pin 29. */
  const expect = ["Math 3200", "Math 3201", "Math 3202", "Math 3208", "Math 2200", "Math 2201", "Math 2202", "Math 1201", "Math 1202", "Math 9", "Math 8", "Math 7", "Biology 3201", "Chemistry 3202", "Physics 3204", "Earth Systems 3209", "Biology 2201", "Chemistry 2202", "Physics 2204", "Science 1206", "Science 9", "Science 8", "Science 7", "Mathématiques 9", "Mathématiques 8", "Mathématiques 7", "Sciences 9", "Sciences 8", "Sciences 7"];
  ok(btns.length === expect.length && btns.every((t, i) => t === expect[i]), "picker: the 29 listed courses in the ruled order, saw " + btns.join(" | "));
  ok(btns[btns.length - 4] === "Mathématiques 7" && btns[btns.length - 1] === "Sciences 7", "picker: Math 7 FR ends the Mathématiques group and Sciences 7 FR is listed, last, under Sciences");
  const chipRows = d.querySelectorAll("#pkChips .pkrow");
  ok(chipRows.length === 2, "picker: two filter chip rows render, saw " + chipRows.length);
  const subjChips = Array.prototype.slice.call(chipRows[0].querySelectorAll("button")).map(b => b.textContent);
  ok(subjChips.join() === "All,Mathematics,Science,Mathématiques,Sciences", "picker: subject chips are All, Mathematics, Science, Mathématiques, Sciences, saw " + subjChips.join(", "));
  const gradeChips = Array.prototype.slice.call(chipRows[1].querySelectorAll("button")).map(b => b.textContent);
  ok(gradeChips.join() === "All,Grade 12,Grade 11,Grade 10,Grade 9,Grade 8,Grade 7", "picker: grade chips descend 12 to 7, saw " + gradeChips.join(", "));
  const visBtns = () => Array.prototype.slice.call(d.querySelectorAll("#courseList button")).filter(b => b.style.display !== "none").map(b => b.textContent);
  const clickChip = (row, text) => { const bs = chipRows[row].querySelectorAll("button"); for (const b of bs) if (b.textContent === text) { b.click(); return; } };
  clickChip(0, "Science");
  ok(visBtns().join() === "Biology 3201,Chemistry 3202,Physics 3204,Earth Systems 3209,Biology 2201,Chemistry 2202,Physics 2204,Science 1206,Science 9,Science 8,Science 7", "picker: the Science chip leaves the eleven science courses, saw " + visBtns().join(", "));
  clickChip(1, "Grade 11");
  ok(visBtns().join() === "Biology 2201,Chemistry 2202,Physics 2204", "picker: Science plus Grade 11 leaves three courses, saw " + visBtns().join(", "));
  clickChip(0, "All"); clickChip(1, "All");
  ok(visBtns().length === 29, "picker: resetting both chips restores all 29");
  ok(d.title === "Review Apps", "picker: page title is Review Apps, saw " + d.title);
  const pkH1 = d.querySelector("#coursePicker h1");
  ok(!!pkH1 && pkH1.textContent === "Review Apps", "picker: the heading reads Review Apps");
  ok((d.querySelector("#coursePicker .pktag") || { textContent: "" }).textContent === "Online or Printable Practice Exercises", "picker: the tagline reads Online or Printable Practice Exercises");
  const logo = d.querySelector("#coursePicker img.pklogo");
  ok(!!logo && logo.getAttribute("src") === "cdli-logo.svg" && logo.getAttribute("alt") === "CDLI", "picker: the CDLI logo sits at the head of the page");
  const faqHeads = Array.prototype.slice.call(d.querySelectorAll(".pkfaq summary")).map(x => x.textContent);
  /* Pin update, November 25, 2026 (level basis labels): the About card gained a seventh entry, "How are questions levelled?", carrying the three level definitions and the four boundary tests from the adopted criteria card; the expected list below follows. */
  ok(faqHeads.join() === ["What are the Review Apps?", "Who are they for?", "When should I use them?", "Where can I use them?", "Why does practice work?", "How should I practise?", "How are questions levelled?"].join(), "picker: the About card carries the five Ws plus How and the levelling entry, saw " + faqHeads.join(" | "));
  ok((d.querySelector("#coursePicker .card h2") || { textContent: "" }).textContent === "Choose your course", "picker: the courses card heads Choose your course");
  ok(r.errors.length === 0, "picker: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  console.log("GATE-BOOT-MATH-3200: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
