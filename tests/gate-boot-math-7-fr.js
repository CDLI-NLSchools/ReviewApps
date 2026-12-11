#!/usr/bin/env node
/* Gate 3 (jsdom boot) for Math 7 (French) in the unified shell:
     node tests/gate-boot-math-7-fr.js   (NODE_PATH set to the 2204 node_modules)
   The French student-side string layer renders the student side
   in French for this course (language:"fr"); teacher chrome is French
   too since the Dec 10, 2026 chrome pass.
   Assertions:
   - ?course=math-7-fr: the fork's title, its app name
     "Révision de mathématiques 7e année" in the header and on
     the face card, the fork's French subtitle paragraph, eight
     unit checkboxes "Unité N : <name>", the French preset labels,
     pools 106 (mid) / 91 (final) / 197 (all)
     with the French pool line, face scopes "Révision de
     mi-parcours : unités 1 à 4" and "Révision de fin de cours :
     unités 5 à 8", the face promise of "un indice, un exemple
     travaillé et une solution détaillée complète", French
     reference panel headings.
   - Mid and final practice exams render at 35 marks ("Total
     des points : 35") through the app's own exam path; a
     single-unit test renders at 25 with the French paper title.
   - frParseNum accepts the decimal comma and spaced thousands;
     a typed answer entered with a decimal comma grades correct
     through checkQ (the practice probe runs in Unit 3:
     its fractions, decimals and percents entries carry decimal answers); the score line is French.
   - Hints cycle in French ("Indice", "Indice :", "Premier
     pas :"), third click hides; opening the worked solution
     ("Voir la solution détaillée" / "Masquer la solution
     détaillée") closes the hint and the worked example.
   - Checking a multiple-choice answer shows "À propos de ta
     réponse :" with the chosen option's feedback.
   - Teacher mode: the note and the teacher bar are French
     (Dec 10, 2026); the timer checkbox label and timer bar carry
     the course's timerNote inside the French template.
   - bare URL: the canonical picker (Nov 12, 2026 regrouping):
     Mathematics first (12 courses), Science second (Chemistry
     3202, Physics 3204, Chemistry 2202, Physics 2204),
     Mathématiques third, with all three French junior courses listed;
     the Subject and Grade filter chips narrow the list live. */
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

/* Amended Dec 2, 2026 (solution gate): findFbQuestion skips questions
   already checked, because the solution-gate exercise below now checks
   question 0 before this helper runs, and a checked question's feedback
   line no longer starts empty. */
function findFbQuestion(dom) {
  return ev(dom, "(function(){for(var i=0;i<current.length;i++){var q=current[i];if(q.type!=='mc'||!q.fb||q.fb.length!==4)continue;var fbx=document.getElementById('fb'+i);if(fbx&&fbx.dataset.done)continue;" +
    "for(var g=0;g<4;g++){var parts=String(q.fb[g]).split('\\\\(');var kept=parts.map(function(p){var k=p.indexOf('\\\\)');return k>=0?p.slice(k+2):p;}).join(' ').replace(/<[^>]+>/g,' ');" +
    "var m=kept.match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ ,;:'-]{10,}/);if(m)return {i:i,given:g,frag:m[0].slice(0,24)};}}return null;})()");
}

(async () => {
  // --- course boot, names, presets, pools, face wording, panels ---
  let r = await boot("course=math-7-fr");
  let d = r.dom.window.document;
  ok(d.title === "Mathématiques 7e année : banque de questions d'entraînement", "course: page title is the fork's, saw " + d.title);
  ok(d.querySelector("#app h1").textContent === "Révision de mathématiques 7e année", "course: header carries the fork's app name, saw " + d.querySelector("#app h1").textContent);
  ok(d.getElementById("faceTitle").textContent === "Révision de mathématiques 7e année", "course: face card heading carries the app name, saw " + d.getElementById("faceTitle").textContent);
  ok((d.querySelector("#app .sub").textContent || "").includes("Des questions d'entraînement nouvelles pour Mathématiques 7e année"), "course: subtitle is the fork's French paragraph");
  ok(d.getElementById("appSubName") === null, "course: no English subtitle span survives the French static pass");
  ok(ev(r.dom, "window.__NOCOURSE === true") === false, "course: picker flag off");
/* Pin update, November 26, 2026 (French port of the English Math 7 guide-audit rulings of the same day): ten entries removed from bank-fix.js and the two B3 entries (u6-gap-both-sides-cr, u6-gap-divide-form-cr) enrichment-flagged, so BANK.length is 199, the CR manifest is 191 keys, and the default preset pools are Mid 106 (110 less the four removed entries in Units 2 and 3), Final 91 (99 less the six removed entries in Units 5 and 8 and the two enrichment-flagged Unit 6 entries), All 197 (the whole bank less the ten removals and the two flagged entries). Values verified from the booted shell the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, post-midterm queue; French mirrors of the English build of the same day): four new Unit 6 entries, so BANK.length is 203, the CR manifest is 195 keys, and the pools move to Final 95 (the four new regular Unit 6 entries) / All 201 (the whole bank less the two enrichment-flagged entries); the Mid pool is unchanged. Values verified from the booted shell the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, post-midterm queue, Unit 5): two new Unit 5 entries (u5-add-write-equation and u5-sub-write-equation), so BANK.length is 205, the CR manifest is 197 keys, and the pools move to Final 97 / All 203 (both new entries are regular Unit 5 entries); the Mid pool is unchanged. Values verified from the booted shell the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, post-midterm queue, Unit 8): ten new Unit 8 entries mirroring the English build, so BANK.length is 215, the CR manifest is 207 keys, and the pools move to Final 107 / All 213 (Unit 8 is in the final scope; all ten entries are regular); the Mid pool is unchanged. Values verified from the booted shell the same day. No bank content was changed to fit this gate. */
/* Pin update, December 4, 2026 (Level 2 depth build, remaining pre-midterm units, Unit 4): eleven new Unit 4 entries mirroring the English build of the same day, so BANK.length is 226, the CR manifest is 218 keys, and the pools move to Mid 117 (Unit 4 is in the mid scope; all eleven entries are regular) / All 224 (the whole bank less the two enrichment-flagged entries); the Final pool is unchanged. Values verified from the booted shell the same day. No bank content was changed to fit this gate. */
  /* Pin update, December 7, 2026 (Level 2 depth build, Math 7 Unit 3): four new Unit 3 entries mirroring the English build take the bank to 230, the CR manifest to 222 keys, the Mid pool to 121 and the All pool to 228. */
  /* Pin update, December 8, 2026 (readiness pilot, Math 7 Unit 3, French mirror): eleven readiness entries (bank-ready.js) take the bank to 241. The CR manifest is unchanged (readiness entries carry no marks lines) and the pools are unchanged (poolFor excludes readiness entries from every draw). Values verified from the booted shell the same day. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "BANK.length") === 241, "course: bank loaded via the loader, BANK.length = " + ev(r.dom, "BANK.length"));
/* Pin update, November 20, 2026 (reverse bimodal registration, Grade 7): census pins updated to the bank after the registration of the 127 strippable entries (100 class a, 27 class b, 282 marks) per Bimodal-Classification-SR-Pools-Math-2026-11-20.md (Mathématiques 7: CR manifest 201 entries); values verified from the assembled bank the same day. No bank content was changed to fit this gate. */
  ok(ev(r.dom, "Object.keys(CR_MARKS).length") === 222, "course: CR_MARKS wired from the bank module");
  ok(ev(r.dom, "BANK.every(function(e){return !!e.hint1 && !!e.hint2;})") === true, "course: every bank entry carries both hint stages");
  ok(ev(r.dom, "FR9") === true, "course: the French layer is active (FR9)");
  const labels = Array.prototype.slice.call(d.querySelectorAll("#unitGrid label")).map(l => l.textContent.trim());
  ok(labels.length === 8, "course: eight unit checkboxes, saw " + labels.length);
  ["Unité 1 : Les régularités et les relations", "Unité 2 : Les nombres entiers", "Unité 3 : Les fractions, les nombres décimaux et les pourcentages", "Unité 4 : Le cercle et l’aire", "Unité 5 : Les opérations sur les fractions", "Unité 6 : Les équations", "Unité 7 : L’analyse des données", "Unité 8 : La géométrie"].forEach(n =>
    ok(labels.some(t => t === n), "course: unit checkbox for " + n));
  ok(d.getElementById("presetAll").textContent === "Toutes les unités", "course: All preset label in French, saw " + d.getElementById("presetAll").textContent);
  ok(d.getElementById("presetMid").textContent === "Révision de mi-parcours (unités 1 à 4)", "course: Mid preset label in French, saw " + d.getElementById("presetMid").textContent);
  ok(d.getElementById("presetFinal").textContent === "Révision finale (unités 5 à 8)", "course: Final preset label in French, saw " + d.getElementById("presetFinal").textContent);
  ev(r.dom, "document.getElementById('presetMid').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("121 modèles de questions"), "course: pool after Mid preset is 121, saw: " + d.getElementById("poolInfo").textContent.slice(0, 90));
  ok((d.getElementById("poolInfo").textContent || "").startsWith("Banque de questions pour cette sélection : "), "course: the pool line is French");
  ev(r.dom, "refreshFace()");
  ok(d.getElementById("faceScope").textContent === "Révision de mi-parcours : unités 1 à 4", "course: face scope for the mid selection, saw: " + d.getElementById("faceScope").textContent);
  ok(d.getElementById("faceDesc").textContent.includes("un indice et une solution détaillée complète, et un exemple similaire quand il en existe un de vraiment semblable"), "course: face card promises the hint in French, saw: " + d.getElementById("faceDesc").textContent);
  ok(!d.getElementById("faceDesc").textContent.includes("You will get"), "course: no English face text leaks through the layer");
  ev(r.dom, "document.getElementById('presetFinal').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("107 modèles de questions"), "course: pool after Final preset is 107");
  ev(r.dom, "refreshFace()");
  ok(d.getElementById("faceScope").textContent === "Révision de fin de cours : unités 5 à 8", "course: face scope for the final selection, saw: " + d.getElementById("faceScope").textContent);
  ev(r.dom, "document.getElementById('presetAll').click()");
  ok((d.getElementById("poolInfo").textContent || "").includes("228 modèles de questions"), "course: pool after All preset is the whole bank less removals and enrichment flags");
  ok(ev(r.dom, "refPanelsHtml([1])").includes("Formules et notions pour l'unité 1 : Les régularités et les relations"), "course: the Unit 1 panel heads in French");
  ok(ev(r.dom, "frParseNum('7,2')") === 7.2, "parse: the decimal comma parses (7,2 -> 7.2)");
  ok(ev(r.dom, "frParseNum('1 234,5')") === 1234.5, "parse: spaced thousands with a decimal comma parse (1 234,5 -> 1234.5)");
  ok(ev(r.dom, "frParseNum('7.2')") === 7.2, "parse: a decimal point still parses");
  ok(r.errors.length === 0, "course: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- mid and final exams, French paper furniture ---
  for (const [qs, tag] of [["course=math-7-fr&preset=mid&nostart=1", "mid exam"], ["course=math-7-fr&preset=final&nostart=1", "final exam"]]) {
    r = await boot(qs);
    d = r.dom.window.document;
    ev(r.dom, "startExam()");
    const t = d.getElementById("session").textContent || "";
    ok(t.includes("Mathématiques 7 : Examen de pratique"), tag + ": the paper title is French, saw: " + t.slice(0, 90));
    ok(t.includes("Total des points : 35"), tag + ": the paper totals 35 marks with the French label, saw: " + t.slice(0, 220));
    ok(t.includes("Section B"), tag + ": the paper carries a constructed-response section");
    ok(!t.includes("could not fill every exam slot"), tag + ": no short-paper heads-up on a full paper");
    ok(r.errors.length === 0, tag + ": no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
    r.dom.window.close();
  }

  // --- one unit: a 25-mark practice test ---
  r = await boot("course=math-7-fr&unit=1&nostart=1");
  d = r.dom.window.document;
  ev(r.dom, "startExam()");
  const examText = d.getElementById("session").textContent || "";
  ok(examText.includes("Mathématiques 7 : Test de pratique"), "exam: single-unit paper renders with its French title, saw: " + examText.slice(0, 90));
  ok(examText.includes("Total des points : 25"), "exam: the paper totals 25 marks");
  ok(r.errors.length === 0, "exam: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- a practice set: French hints, solution flip, comma grading, feedback ---
  r = await boot("course=math-7-fr&unit=3&nostart=1");
  d = r.dom.window.document;
  ev(r.dom, "document.getElementById('countIn').value='30'");
  /* Seeded deal, November 24, 2026: this section's probes search the dealt set
     for targets (a decimal-answer typed question for the comma check, an MC
     question carrying prose feedback), and an unseeded deal contains no
     decimal-answer typed question in roughly 4 of 10 deals, which failed this
     gate intermittently (86 passed, 1 failed) while the app was fine. Seed 3's
     deal satisfies every probe: question 0 carries a worked-example toggle, a
     decimal-answer typed question is dealt, and an MC question carries prose
     feedback (verified in a fresh boot). If a future Math 7 FR Unit 3 bank
     change breaks one of those, this gate fails loudly: re-pick the seed. */
  ev(r.dom, "function __reseed(n){var s=n>>>0; Math.random=function(){s|=0;s=(s+0x6D2B79F5)|0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};} __reseed(3);");
  ev(r.dom, "startOnline()");
  const nQ = ev(r.dom, "current.length");
  const hintBtns = d.querySelectorAll("[data-hint]");
  ok(nQ > 0 && hintBtns.length === nQ, "hints: an Indice button renders on every practice question, saw " + hintBtns.length + " over " + nQ);
  ok(hintBtns[0].textContent === "Indice", "hints: the button reads Indice, saw " + hintBtns[0].textContent);
  hintBtns[0].click();
  const box0 = d.getElementById("hint0");
  ok(box0 && !box0.hidden && box0.textContent.includes("Indice :"), "hints: first click reveals the hint box with the Indice label");
  hintBtns[0].click();
  ok(box0 && box0.textContent.includes("Premier pas :"), "hints: second click adds the Premier pas stage");
  hintBtns[0].click();
  ok(box0 && box0.hidden && box0.dataset.stage === "0", "hints: third click hides the hint and resets the stage");
  hintBtns[0].click();
  ok(box0 && !box0.hidden && box0.dataset.stage === "1" && !box0.textContent.includes("Premier pas :"), "hints: fourth click restarts the cycle at stage 1");
  const exBtn = d.querySelector("[data-ex]"); /* Dec 11, 2026: suppression means question 0 may honestly carry no example; exercise the first qualifying one */
  const exIdx = exBtn ? exBtn.dataset.ex : "0";
  /* Pin update, November 25, 2026: the example toggle label changed to "See a similar example" on November 24, 2026 (owner-approved); the French label follows. */
  ok(!!exBtn && exBtn.textContent === "Voir un exemple similaire", "example toggle: starts as Voir un exemple similaire, saw " + (exBtn && exBtn.textContent));
  if (exBtn) exBtn.click();
  /* Solution gate (Dec 2, 2026): in student view the worked-solution
     button starts disabled until the question's first recorded attempt.
     Assert the gate, then answer question 0 and check it to unlock the
     button for the toggle exercise below; if the attempt itself opened
     the solution (a prose self-check reveal), close it again so the
     exercise starts from the closed state. */
  const solGateBtn = d.querySelector('[data-sol="0"]');
  ok(!!solGateBtn && solGateBtn.disabled === true, "solution gate: the button starts disabled in student view (Dec 2 2026)");
  if (solGateBtn) { solGateBtn.click(); ok(!d.getElementById("sol0").classList.contains("show"), "solution gate: a pre-attempt click does not open the solution (Dec 2 2026)"); }
  ev(r.dom, "(function(){var q=current[0];if(!q)return;" +
    "if(q.type==='mc'){var rr=document.querySelector('input[name=\"opt0\"][value=\"'+q.correct+'\"]');if(rr)rr.checked=true;}" +
    "else{var inp=document.getElementById('ans0');if(inp)inp.value=(q.type==='num'?String(q.answer):(q.answers?q.answers[0]:''));}" +
    "var cc=document.querySelector('[data-check=\"0\"]');if(cc)cc.click();})()");
  ok(!!solGateBtn && solGateBtn.disabled === false, "solution gate: the first recorded attempt unlocks the button (Dec 2 2026)");
  if (solGateBtn && d.getElementById("sol0").classList.contains("show")) solGateBtn.click();
  const solBtn = d.querySelector('[data-sol="0"]');
  ok(!!solBtn && solBtn.textContent === "Voir la solution détaillée", "solution toggle: starts as Voir la solution détaillée, saw " + (solBtn && solBtn.textContent));
  if (solBtn) {
    solBtn.click();
    ok(solBtn.textContent === "Masquer la solution détaillée", "solution toggle: flips to Masquer while open, saw " + solBtn.textContent);
    ok(box0.hidden && box0.dataset.stage === "0", "solution toggle: opening the solution hides the hint and resets its stage");
    ok(exIdx !== "0" || (d.getElementById("ex0").hidden && exBtn.textContent === "Voir un exemple similaire"), "solution toggle: opening the solution closes the worked example");
    solBtn.click();
    ok(solBtn.textContent === "Voir la solution détaillée", "solution toggle: flips back on close");
  }
  // decimal-comma grading through the real checker
  const numIdx = ev(r.dom, "(function(){for(var i=0;i<current.length;i++){var q=current[i];if(q.type==='num'&&!/^-?\\d+$/.test(String(q.answer)))return i;}return -1;})()");
  ok(numIdx >= 0, "comma: the set contains a typed-answer question with a decimal answer");
  if (numIdx >= 0) {
    const ans = ev(r.dom, "current[" + numIdx + "].answer");
    const inp = d.getElementById("ans" + numIdx);
    inp.value = String(ans).replace(".", ",");
    const chk = d.querySelector('[data-check="' + numIdx + '"]');
    if (chk) chk.click();
    const fb = d.getElementById("fb" + numIdx);
    ok(!!fb && fb.textContent.includes("Exact."), "comma: an answer typed with a decimal comma grades correct, saw: " + (fb ? fb.textContent.slice(0, 80) : "no element"));
    ok((d.getElementById("score").textContent || "").includes("Pointage jusqu'à présent :"), "comma: the score line is French, saw: " + d.getElementById("score").textContent);
  }
  // per-answer feedback in French
  const fq = findFbQuestion(r.dom);
  ok(!!fq, "feedback: the set contains an MC question carrying per-answer feedback");
  if (fq) {
    const radio = d.querySelector('input[name="opt' + fq.i + '"][value="' + fq.given + '"]');
    if (radio) radio.click();
    const chk2 = d.querySelector('[data-check="' + fq.i + '"]');
    if (chk2) chk2.click();
    const fbt = d.getElementById("fbt" + fq.i);
    ok(!!fbt && fbt.textContent.includes("À propos de ta réponse :"), "feedback: checking shows the French feedback line, saw: " + (fbt ? fbt.textContent.slice(0, 90) : "no element"));
    ok(!!fbt && fbt.textContent.includes(fq.frag), "feedback: the line carries the chosen option's own feedback text");
  }
  ok(r.errors.length === 0, "practice: no page errors" + (r.errors.length ? " | " + r.errors.slice(0, 3).join(" ;; ") : ""));
  r.dom.window.close();

  // --- teacher boot: English chrome, French timerNote inside the template ---
  r = await boot("course=math-7-fr&teacher=1&unit=1&nostart=1");
  d = r.dom.window.document;
  ok((d.getElementById("teacherNote").textContent || "").indexOf("Les outils avancés sont activés") === 0, "teacher: the note is French now, saw: " + (d.getElementById("teacherNote").textContent || "").slice(0, 40));
  ev(r.dom, "startOnline()");
  const timerChk = d.getElementById("timerChk");
  ok(!!timerChk, "teacher: the exam timer checkbox renders");
  if (timerChk) {
    const lab = timerChk.closest("label");
    ok(!!lab && lab.textContent.includes("Montrer le minuteur d'examen sur les examens de pratique") && lab.textContent.includes("1 heure 30 minutes"),
       "teacher: the timer label is the French template carrying the course timerNote, saw: " + (lab ? lab.textContent.trim() : "no label"));
    timerChk.click();
    ev(r.dom, "startExam()");
    const bar = d.getElementById("examTimer");
    ok(!!bar && bar.textContent.includes("L'examen réel accorde 1 heure 30 minutes. Ce minuteur est seulement un guide."), "teacher: the timer bar itself is a student surface and renders in French with the timerNote, saw: " + (bar ? bar.textContent : "no bar"));
  }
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

  console.log("GATE-BOOT-MATH-7-FR " + (fail ? "FAIL" : "PASS") + " (" + pass + " passed, " + fail + " failed)");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("GATE-BOOT-MATH-7-FR ERROR " + (e && e.stack || e)); process.exit(1); });
