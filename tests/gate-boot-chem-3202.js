#!/usr/bin/env node
/* Gate 3 (jsdom boot) for Chemistry 3202 in the unified shell:
     node tests/gate-boot-chem-3202.js   (NODE_PATH set to the 2204 node_modules)
   - ?course=chem-3202: Chemistry 3202 title and header, five unit
     checkboxes with the right names (including the Chemistry 2202
     review unit), the provincial preset label from the chem config,
     the Final preset button hidden (the course has no final preset),
     the All preset sweeping only the four content units (pool 209),
     all five units by hand giving the full 217.
     Pool pins updated Nov 19, 2026 at the Chemistry 3202 joint
     landing (recode + Unit 2 and Unit 3 tranches, bank 217): the
     pools sit one below the unit sums because the pkFlagged
     u2-61-properties (Nov 18, 2026 PK switch) sits outside the
     default pool; the earlier 164/172 pins predated that switch.
     Pins updated again Nov 19, 2026 at the scaled-amount re-draft
     landing (bank 218): pools 209 and 217.
   - bare URL: the canonical picker (Nov 12, 2026):
     Mathematics first, Science second, filter chips;
     this course is listed.
   - ?course=chem-3202&teacher=1: teacher mode on. */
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
  let r = await boot("course=chem-3202");
  let d = r.dom.window.document;
  ok(r.dom.window.document.title === "Chemistry 3202 Review: Practice Question Bank", "course: page title, saw " + r.dom.window.document.title);
  ok(d.querySelector("#app h1").textContent === "Chemistry 3202 Review", "course: header, saw " + d.querySelector("#app h1").textContent);
  ok(ev(r.dom, "window.__NOCOURSE === true") === false, "course: picker flag off (an unlisted course still boots by direct link)");
  /* Pin update, November 20, 2026 (science test lengthening tranche): bank and pool pins updated to the deepened bank; values taken from the gate's own saw output and verified against the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, November 20, 2026 (CR denomination tranche): pool and census pins updated for the one denomination entry added to Unit 1 (bank 232, CR keys 49, pools 223 and 231); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
/* Pin update, December 2, 2026 (Level 3 build, audit fix 7): bank 232 to 234 and CR_MARKS 198 to 200 (the two written 7.9 entries); pools rise by the same two entries (All preset 221 to 223, all five units 229 to 231). Verified from the assembled bank the same day. No bank content was changed to fit this gate. */
ok(ev(r.dom, "BANK.length") === 234, "course: bank loaded via the loader, BANK.length = " + ev(r.dom, "BANK.length"));
    /* Pin update, November 20, 2026 (reverse bimodal registration): CR_MARKS count updated to 197 after the registration of the 148 entries (83 class a, 65 class b) per Bimodal-Classification-SR-Pools-Science-2026-11-20.md; verified from the assembled bank the same day. */
    /* Pin update, December 2, 2026 (audit fixes 4 and 6): CR_MARKS count 197 to 198 (u2-65-kb-calc deleted outright; the two pkFlag split entries u2-63-salt-formed-pk and u2-63-predict-products-pk registered); verified from the assembled bank the same day. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "Object.keys(CR_MARKS).length") === 200, "course: CR_MARKS wired from the bank module");
  const labels = Array.prototype.slice.call(d.querySelectorAll("#unitGrid label")).map(l => l.textContent);
  ok(labels.length === 5, "course: five unit checkboxes, saw " + labels.length);
  ["From Kinetics to Equilibrium", "Acids and Bases", "Thermochemistry", "Electrochemistry", "Chemistry 2202 Review (prior learning)"].forEach(n =>
    ok(labels.some(t => t.includes(n)), "course: unit checkbox for " + n));
  ok(d.getElementById("presetMid").textContent === "Provincial exam review (all units)", "course: provincial preset label, saw " + d.getElementById("presetMid").textContent);
  ok(d.getElementById("presetFinal") && d.getElementById("presetFinal").style.display === "none", "course: Final preset button hidden (no final preset in this course)");
  ev(r.dom, "document.getElementById('presetAll').click()");
  /* Pin update, December 2, 2026 (audit fixes 4, 5 and 6): the pools exclude pkFlagged entries. All preset: content entries 224 to 223 (catalyst move net zero, properties to the bridging unit, two Kb entries deleted, two pkFlag split entries added) with pkFlagged entries in scope 1 to 2, so 223 to 221. All five units: 232 entries with pkFlagged 1 to 3, so 231 to 229. Values taken from the gate's own saw output and verified against the assembled bank the same day. No bank content was changed to fit this gate. */
  ok((d.getElementById("poolInfo").textContent || "").includes("223 question templates"), "course: pool after All preset excludes bridging, saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ev(r.dom, "setPreset([1,2,3,4,5])");
  ok((d.getElementById("poolInfo").textContent || "").includes("231 question templates"), "course: pool with all five units, saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ok(d.getElementById("advToolsBtn") && !d.getElementById("advToolsBtn").hidden, "course (student): Advanced tools button visible beside Copy link at the builder's foot");
  ok(!d.getElementById("advBox") && !d.getElementById("lv1") && !d.getElementById("timerChk"), "course (student): no Advanced options section or level/timer inputs in the builder");
  ok(d.getElementById("mcCountIn") !== null && d.getElementById("ncCountIn") !== null && d.getElementById("lv1") === null, "course (student): sheet count boxes stay for everyone (Nov 25, 2026) while the level mix stays teacher-gated by tGateStudentUI");
  ok(r.errors.length === 0, "course: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- teacher boot ---
  r = await boot("course=chem-3202&teacher=1");
  d = r.dom.window.document;
  ok(ev(r.dom, "TEACHER") === true || (d.getElementById("teacherNote") && !d.getElementById("teacherNote").hidden), "teacher: teacher mode on");
  ok((d.getElementById("teacherNote").textContent || "").indexOf("Advanced tools are on") === 0, "teacher: note uses the Advanced tools wording");
  ok(d.getElementById("advToolsBtn") && d.getElementById("advToolsBtn").hidden, "teacher: Advanced tools button hidden (already on)");
  ok(!d.getElementById("advBox"), "teacher: no Advanced options section in the builder (it lives in the set's teacher bar)");
  ok(!!d.getElementById("advToolsOff"), "teacher: Turn off advanced tools link present");
  ok(d.getElementById("presetFinal") && d.getElementById("presetFinal").style.display === "none", "teacher: Final preset button still hidden");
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

  console.log("GATE-BOOT-CHEM-3202: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
