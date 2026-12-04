#!/usr/bin/env node
/* Gate 3 (jsdom boot) for Math 3201 in the unified shell:
     node tests/gate-boot-math-3201.js   (NODE_PATH set to the 2204 node_modules)
   - ?course=math-3201: Math 3201 title and header, nine unit
     checkboxes with the right names, both preset labels, the All
     preset sweeping all nine units (default pool 246; the bank
     carries 212 entries since Nov 13, 2026, the three extra
     being the Unit 9 binomial enrichment entries, which stay
     out of default pools), the course default
     mix 20/62/18 in force on a plain boot, the mid preset keeping
     20/62/18 over Units 1 to 4 (pool 89), the final preset switching
     the mix to 20/60/20 over Units 5 to 9 (pool 120), and reference
     panels: the Quadratic Formula panel always present, per-unit
     panels for Units 4 to 9 only.
   - bare URL: the canonical picker (Nov 12, 2026):
     Mathematics first, Science second, filter chips;
     this course is listed.
   - ?course=math-3201&teacher=1: teacher mode on. */
/* Pin update, November 20, 2026 (Phase B written backfill): census pins updated for the one written entry added to Unit 2 (bank 256, CR manifest 173 keys, Unit 2 count 24, default practice pool 253); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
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
  let r = await boot("course=math-3201");
  let d = r.dom.window.document;
  ok(r.dom.window.document.title === "Math 3201 Review: Practice Question Bank", "course: page title, saw " + r.dom.window.document.title);
  ok(d.querySelector("#app h1").textContent === "Math 3201 Review", "course: header, saw " + d.querySelector("#app h1").textContent);
  ok(ev(r.dom, "window.__NOCOURSE === true") === false, "course: picker flag off (an unlisted course still boots by direct link)");
  /* Pin update, December 4, 2026 (Unit 9 Level 2 depth build): ten regular Level 2 entries added to Unit 9, one for each fragile indicator; boot pins updated (bank 261 to 271, CR keys 231 to 241, LEVELBASIS 261 to 271, All preset pool 212 to 222 templates, Final preset pool 122 to 132 templates; Mid preset unchanged); values verified from the assembled bank the same day. */
  /* Pin update, December 4, 2026 (Unit 8 Level 2 depth build): eleven regular Level 2 entries added to Unit 8, one for each fragile or Level-2-less indicator; boot pins updated (bank 280 to 291, CR keys 250 to 261, LEVELBASIS 280 to 291, All preset pool 231 to 242 templates, Final preset pool 141 to 152 templates; Mid preset unchanged); values verified from the assembled bank the same day. */
  /* Pin update, December 4, 2026 (Unit 1 Level 2 depth build): seven regular Level 2 entries added to Unit 1, one for each fragile indicator; boot pins updated (bank 291 to 298, CR keys 261 to 268, LEVELBASIS 291 to 298, All preset pool 242 to 249 templates, Mid preset pool 90 to 97 templates; Final preset unchanged); values verified from the assembled bank the same day. */
  ok(ev(r.dom, "BANK.length") === 298, "course: bank loaded via the loader, BANK.length = " + ev(r.dom, "BANK.length") + " (298 since the Unit 1 Level 2 depth build of December 4, 2026 added seven entries to Unit 1; 291 since the Unit 8 Level 2 depth build of December 4, 2026 added eleven entries to Unit 8; 280 since the Unit 5 Level 2 depth build of December 4, 2026 added nine entries to Unit 5; 271 since the Unit 9 Level 2 depth build of December 4, 2026 added ten entries to Unit 9; 261 since the 9.6 coverage build of December 3, 2026 added u9-decision-odds and u9-decision-record; 259 before)");
/* Pin update, November 20, 2026 (reverse bimodal registration, Level 3): census pins updated to the bank after the registration of the 54 strippable entries (22 class a, 32 class b, 112 marks; the disputed u8-reverse-count excluded, pending the owner's ruling) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathematics 3201: CR manifest 227 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "Object.keys(CR_MARKS).length") === 268, "course: CR_MARKS wired from the bank module (268 since the Unit 1 Level 2 depth build of December 4, 2026 added seven entries; 261 since the Unit 8 Level 2 depth build of December 4, 2026 added eleven entries; 250 since the Unit 5 Level 2 depth build of December 4, 2026 added nine entries; 241 since the Unit 9 Level 2 depth build of December 4, 2026 added ten entries; 231 since the 9.6 coverage build of December 3, 2026 added u9-decision-odds and u9-decision-record; 229 before that, from the Route 2 extension build of December 1, 2026; 225 before)");
  /* Level basis labels (November 25, 2026): the bank module carries a
     LEVELBASIS phrase for every audited entry (all 255 here); the
     manifest loads for everyone, but tags() renders the basis only in
     teacher mode (asserted in the teacher boot below). */
  ok(ev(r.dom, "Object.keys(LEVELBASIS).length") === 298, "course: LEVELBASIS wired from the bank module, all 298 entries audited (291 before the Unit 1 Level 2 depth build of December 4, 2026; 280 before the Unit 8 Level 2 depth build of December 4, 2026; 271 before the Unit 5 Level 2 depth build of December 4, 2026; 261 before the Unit 9 Level 2 depth build of December 4, 2026; 259 before the 9.6 coverage build of December 3, 2026; 255 before the Route 2 extension build of December 1, 2026; 257 before the November 30, 2026 removal of u2-fit-value and u2-model-decision on Jason's finite-differences ruling), saw " + ev(r.dom, "Object.keys(LEVELBASIS).length"));
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u1-reverse-restrictions';})[0]})").indexOf("path test") === -1, "course (student): no basis label on an audited entry's card");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-complementary';})[0]})").indexOf("ruling pending") === -1, "course (student): no basis label on the split numeric entry either");
  const labels = Array.prototype.slice.call(d.querySelectorAll("#unitGrid label")).map(l => l.textContent);
  ok(labels.length === 9, "course: nine unit checkboxes, saw " + labels.length);
  ["Rational Expressions and Equations", "Polynomial Functions", "Sinusoidal Functions",
   "Exponential Functions", "Logarithmic Functions", "Financial Mathematics", "Set Theory",
   "Counting Methods", "Probability"].forEach(n =>
    ok(labels.some(t => t.includes(n)), "course: unit checkbox for " + n));
  ok(d.getElementById("presetMid").textContent === "Mid-course review (Units 1 to 4)", "course: mid preset label, saw " + d.getElementById("presetMid").textContent);
  ok(d.getElementById("presetFinal").textContent === "Final review (Units 5 to 9)", "course: final preset label, saw " + d.getElementById("presetFinal").textContent);
  ok(d.getElementById("presetFinal").style.display !== "none", "course: Final preset button visible (this course has a final preset)");
  ok(ev(r.dom, "settings().mix.join()") === "20,62,18", "course: default level mix is the course default 20/62/18, saw " + ev(r.dom, "settings().mix.join()"));
  ev(r.dom, "document.getElementById('presetAll').click()");
  // Pool figures amended Nov 18, 2026: the prior knowledge switch moved
  // into the builder, defaults off, and the pool line counts the pool
  // the switch leaves, so each figure drops the selection's prior
  // knowledge entries (41 across the bank: 21 in Units 1 to 4, 20 in
  // Units 5 to 9). With the switch on the figures are the earlier
  // ones: 246, 109 and 137.
  ok((d.getElementById("poolInfo").textContent || "").includes("249 question templates"), "course: pool after All preset is the whole default pool with the PK switch off (bank 298 minus the 4 enrichment entries and the 45 prior knowledge entries; 242 before the Unit 1 Level 2 depth build of December 4, 2026 added seven Unit 1 entries; 231 before the Unit 8 Level 2 depth build of December 4, 2026 added eleven Unit 8 entries; 222 before the Unit 5 Level 2 depth build of December 4, 2026 added nine Unit 5 entries; 212 before the Unit 9 Level 2 depth build of December 4, 2026 added ten Unit 9 entries; 210 before the 9.6 coverage build of December 3, 2026 added the two Unit 9 decision entries; 206 before the Route 2 extension build of December 1, 2026 added four written entries; the count stood at 207 through the November 18, 2026 Unit 3 additions, which raised the bank total and the PK count by the same four, the Phase B Unit 2 written entry of November 20, 2026 raises it to 208, the u9-complementary split of November 27, 2026 raises it to 209, the removal of u2-fit-value and u2-model-decision on November 30, 2026 brings it back to 207, and the enrichment flag on u2-reverse-intercepts later the same day brings it to 206), saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ev(r.dom, "document.getElementById('presetMid').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("97 question templates"), "course: pool after Mid preset is Units 1 to 4 with the PK switch off (90 before the Unit 1 Level 2 depth build of December 4, 2026, whose seven entries all sit in Unit 1; 86 before the Route 2 extension build of December 1, 2026, whose four written entries all sit in Units 1 to 4; 89 before November 30, 2026; 87 after the removal of the two Unit 2 finite-differences entries that day, and 86 after u2-reverse-intercepts was flagged enrichment later the same day), saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ok(ev(r.dom, "settings().mix.join()") === "20,62,18", "course: mid preset mix 20/62/18, saw " + ev(r.dom, "settings().mix.join()"));
  ev(r.dom, "document.getElementById('presetFinal').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("152 question templates"), "course: pool after Final preset is Units 5 to 9 with the PK switch off (141 before the Unit 8 Level 2 depth build of December 4, 2026 added eleven entries to Unit 8; 132 before the Unit 5 Level 2 depth build of December 4, 2026 added nine entries to Unit 5; 122 before the Unit 9 Level 2 depth build of December 4, 2026 added ten entries to Unit 9; 120 before the 9.6 coverage build of December 3, 2026 added u9-decision-odds and u9-decision-record to Unit 9; 119 before the u9-complementary split of November 27, 2026 added the Level 2 check entry to Unit 9), saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ok(ev(r.dom, "settings().mix.join()") === "20,60,20", "course: final preset mix switches to 20/60/20, saw " + ev(r.dom, "settings().mix.join()"));
  ok(ev(r.dom, "Object.keys(REF_HTML).length") === 6, "course: per-unit reference panels for Units 4 to 9 only, saw " + ev(r.dom, "Object.keys(REF_HTML).length"));
  ok(ev(r.dom, "refPanelsHtml([1])").includes("Quadratic Formula") && !ev(r.dom, "refPanelsHtml([1])").includes("Formulas and facts"),
     "course: a Unit 1 selection shows the always-on Quadratic Formula panel and no unit panel");
  ok(ev(r.dom, "refPanelsHtml([4])").includes("Quadratic Formula") && ev(r.dom, "refPanelsHtml([4])").includes("Formulas and facts for Unit 4"),
     "course: a Unit 4 selection shows the Quadratic Formula panel plus the Unit 4 panel");
  ok(d.getElementById("advToolsBtn") && !d.getElementById("advToolsBtn").hidden, "course (student): Advanced tools button visible at the builder's foot (label amended Nov 26, 2026: the Copy link button it sat beside was removed)");
  ok(!d.getElementById("advBox") && !d.getElementById("lv1") && !d.getElementById("timerChk"), "course (student): no Advanced options section or level/timer inputs in the builder");
  /* Pin update, December 2, 2026: the practice package split the sheet count box into numeric (ncNumIn) and written (ncWrIn) boxes, and moved the practice default level mix from 20/60/20 to 20/70/10. Preset mixes are unchanged and their pins below stand. */
  ok(d.getElementById("mcCountIn") !== null && d.getElementById("ncNumIn") !== null && d.getElementById("ncWrIn") !== null && d.getElementById("lv1") === null, "course (student): sheet count boxes stay for everyone (Nov 25, 2026; split boxes Dec 2, 2026) while the level mix stays teacher-gated by tGateStudentUI");
  ok(r.errors.length === 0, "course: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- teacher boot ---
  r = await boot("course=math-3201&teacher=1");
  d = r.dom.window.document;
  ok(ev(r.dom, "TEACHER") === true || (d.getElementById("teacherNote") && !d.getElementById("teacherNote").hidden), "teacher: teacher mode on");
  ok((d.getElementById("teacherNote").textContent || "").indexOf("Advanced tools are on") === 0, "teacher: note uses the Advanced tools wording");
  ok(d.getElementById("advToolsBtn") && d.getElementById("advToolsBtn").hidden, "teacher: Advanced tools button hidden (already on)");
  ok(!d.getElementById("advBox"), "teacher: no Advanced options section in the builder (it lives in the set's teacher bar)");
  ok(!!d.getElementById("advToolsOff"), "teacher: Turn off advanced tools link present");
  ok(d.getElementById("presetFinal").style.display !== "none", "teacher: Final preset button visible");
  /* Pin update, November 30, 2026 (full Level 3 audit): u1-reverse-restrictions was re-judged as delivered and retagged to Level 2 with the basis "taught procedure, multi-step" (delivered-item clause); the assertion below follows the audited bank. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u1-reverse-restrictions';})[0]})").includes("Level 2 \u00B7 taught procedure, multi-step"), "teacher: basis label beside the level on an audited card (u1-reverse-restrictions, Level 2 since the November 30, 2026 audit)");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-complementary';})[0]})").includes("Level 1 \u00B7 one cued step"), "teacher: the split numeric entry carries its one cued step basis (u9-complementary)");
  ok(ev(r.dom, "tags({_entry:BANK.filter(function(e){return e.id==='u9-complementary-check';})[0]})").includes("Level 2 \u00B7 two-condition check"), "teacher: the split check entry carries its two-condition check basis (u9-complementary-check)");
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

  console.log("GATE-BOOT-MATH-3201: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
