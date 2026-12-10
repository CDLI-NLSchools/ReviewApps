#!/usr/bin/env node
/* Local multiple choice answer block check (Dec 9, 2026):
   node tests/check-local-answerblock.js   (NODE_PATH set to the 2204 node_modules)

   Jason supplied a real ExamView-era Math 1201 Test 2 as the
   model: Part I multiple choice questions carry no answer spaces
   beside them, and at the end of Part I, immediately before
   Part II, a compact block headed "Part I: ANSWER SHEET" carries
   its own Name line, the instruction "Place your answers from
   Part I in the following spaces.", and numbered written blanks
   in rows of five. The local print option reproduces that block
   at the end of Section A: no bubbles, no forced page break and
   no duplicated document title.

   Part 2 of the local overhaul (Jason, Dec 10, 2026): the block
   is the local default, students write the capital letter of
   each answer choice in the space rather than circling an
   answer, Name and Date sit on the block as well as the front
   of the paper, the block never straddles a page break, the
   keys carry the letters in the student's own layout under the
   registry or course title, the multiple choice working space
   select is honoured on the local assessment, the Word grid is
   borderless with the name line in one paragraph, and the
   choice rides the local address (ans=1 or 0) so a registry
   reopen keeps it, an older entry reopening on the new default.

   Parts:
   A. Local exam, mixed: option off keeps the current answer
      record; option on (through the teacher panel checkbox)
      replaces it with the block after the last Section A
      question and before the Section B heading, blank count and
      numbers equal to the Section A items, rows of five, Name
      line only, the registry description in the main title only,
      the key still splitting cleanly through previewParts, and
      the Word builder carrying the block.
   B. Local exam edges: multiple choice only (block present, no
      Section B heading) and constructed response only (no block).
   C. Local sheet, mixed and edges: the rendered list partitions,
      the block sits between the parts with matching numbers,
      the key follows the rendered list; multiple choice only
      gets the block after its questions; no multiple choice gets
      no block.
   D. Hosted control: no checkbox, and the renderer ignores the
      flag without a local course. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const SAMPLE_BANK = fs.readFileSync(ROOT + "/local-sample/bank-math-9.js", "utf8");
const SAMPLE_MANIFEST = fs.readFileSync(ROOT + "/local-sample/manifest.json", "utf8");

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

function makeStorage() {
  const m = {};
  return {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    clear: () => { Object.keys(m).forEach((k) => delete m[k]); }
  };
}

function boot(htmlFile, html, qs, opts) {
  opts = opts || {};
  return new Promise((resolve) => {
    const vc = new VirtualConsole();
    vc.on("jsdomError", () => {});
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + htmlFile + "?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        w.TextEncoder = TextEncoder;
        w.TextDecoder = TextDecoder;
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed in harness")); };
        try {
          Object.defineProperty(w.navigator, "clipboard", {
            value: { writeText: () => Promise.resolve() }, configurable: true
          });
        } catch (e) {}
      }
    });
    setTimeout(() => resolve(dom), 2500);
  });
}
const ev = (dom, code) => dom.window.eval(code);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function compose(dom, mode) {
  return new Promise((res) => {
    let waited = 0;
    const iv = setInterval(() => {
      waited += 50;
      let ready = false;
      try { ready = ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"); } catch (e) {}
      if (ready || waited >= 5000) {
        clearInterval(iv);
        try {
          ev(dom, "(function(){var p=new URLSearchParams(location.search);"
            + "if(p.get('preset')==='mid')setPreset(window.__COURSE.presets.mid.units.slice(),true);"
            + "else setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number));"
            + (mode === "exam" ? "startExam();" : "startSheet();") + "})()");
        } catch (e) { console.log("compose error: " + e.message); }
        setTimeout(() => res(), 250);
      }
    }, 50);
  });
}

/* Page-side probe of the printed paper in #printArea. */
const PROBE = "(function(){"
  + "var pa=document.getElementById('printArea');"
  + "var block=pa.querySelector('.mcAnswerBlock');"
  + "var seq=[];pa.querySelectorAll('.pq,.mcAnswerBlock').forEach(function(el){seq.push(el.classList.contains('mcAnswerBlock')?'BLOCK':'Q');});"
  + "var nums=block?Array.prototype.map.call(block.querySelectorAll('.mcAnsGrid td b'),function(b){return parseInt(b.textContent,10);}):[];"
  + "return {"
  + "hasBlock:!!block,"
  + "seq:seq,"
  + "blanks:block?block.querySelectorAll('.mcBlank').length:-1,"
  + "nums:nums,"
  + "rows:block?block.querySelectorAll('.mcAnsGrid tr').length:-1,"
  + "firstRowCells:block&&block.querySelector('.mcAnsGrid tr')?block.querySelector('.mcAnsGrid tr').querySelectorAll('td').length:-1,"
  + "blockText:block?block.textContent.replace(/\\s+/g,' '):'',"
  + "blockClass:block?block.className:'',"
  + "nameDivs:block?block.querySelectorAll('.nameline > div').length:-1,"
  + "hasBubbles:block?!!block.querySelector('.ansbub,.bubble'):true,"
  + "recGrids:pa.querySelectorAll('.recGrid').length,"
  + "h1:pa.querySelector('h1')?pa.querySelector('h1').textContent:'',"
  + "text:pa.textContent.replace(/\\s+/g,' '),"
  + "html:pa.innerHTML"
  + "};})()";

function expectSeq(seq, mc, cr) {
  const want = [];
  for (let i = 0; i < mc; i++) want.push("Q");
  want.push("BLOCK");
  for (let i = 0; i < cr; i++) want.push("Q");
  return JSON.stringify(seq) === JSON.stringify(want);
}
function seqNums(n) { const a = []; for (let i = 1; i <= n; i++) a.push(i); return a; }

(async () => {
  const man = JSON.parse(SAMPLE_MANIFEST);
  const stage = { course: null, bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  {
    const dom = await boot("local.html", LOCAL, "", {});
    const res = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify({ "manifest.json": SAMPLE_MANIFEST, "bank-math-9.js": SAMPLE_BANK }) + ")");
    stage.course = res.courses[0].course;
    ok(stage.course && stage.course.id === "math-9-local", "setup: the loader derived the sample course config");
    dom.window.close();
  }

  /* ---------- part A: local exam, mixed ---------- */
  let examDom;
  {
    examDom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w = examDom.window;
    await compose(examDom, "exam");
    const counts = ev(examDom, "({sr:examState.ex.srItems.length,cr:examState.ex.crItems.length})");
    ok(counts.sr > 5 && counts.cr > 0, "A: the composed exam mixes Section A (" + counts.sr + ") and Section B (" + counts.cr + ")");
    const chk = w.document.getElementById("tSepAnsChk");
    ok(!!chk && chk.checked, "A: the exam panel carries the print option, default ON");
    let p = ev(examDom, PROBE);
    ok(p.hasBlock && p.recGrids === 0, "A: a fresh local assessment prints the letter-blank answer sheet, no circle record");
    ok(/Name:/.test(p.text) && /Date:/.test(p.text), "A: name and date spaces on the paper");
    chk.click();
    await sleep(150);
    p = ev(examDom, PROBE);
    ok(!p.hasBlock && p.recGrids >= 1 && ev(examDom, "examState.sepAnsSheet") === false,
      "A: unticking brings back the circle-a-letter record, explicitly off");
    ev(examDom, "examState.__lregTitle='Math 2200 Unit 3 Assignment, December 2026'");
    w.document.getElementById("tSepAnsChk").click();
    await sleep(150);
    ok(ev(examDom, "!!examState.sepAnsSheet") === true, "A: the checkbox turns the option on and re-renders");
    ok(w.document.getElementById("tSepAnsChk") && w.document.getElementById("tSepAnsChk").checked, "A: the re-rendered panel keeps the option ticked");
    p = ev(examDom, PROBE);
    ok(p.hasBlock, "A: option on renders the answer block");
    ok(expectSeq(p.seq, counts.sr, counts.cr), "A: the block sits after the last Section A question and before the Section B questions, order " + JSON.stringify(p.seq));
    ok(p.text.indexOf("Section A: Answer Sheet") >= 0 && p.text.indexOf("Section A: Answer Sheet") < p.text.indexOf("Section B: Constructed Response"), "A: the block precedes the Section B section of the paper");
    ok(p.blanks === counts.sr, "A: one blank per Section A question, saw " + p.blanks + " of " + counts.sr);
    ok(JSON.stringify(p.nums) === JSON.stringify(seqNums(counts.sr)), "A: the blank numbers match the paper numbers 1 to " + counts.sr);
    ok(p.firstRowCells === 5 && p.rows === Math.ceil(counts.sr / 5), "A: blanks run five to a row, saw " + p.rows + " rows");
    ok(p.nameDivs === 2 && /Name:/.test(p.blockText) && /Date:/.test(p.blockText), "A: the block carries its own Name and Date line");
    ok(ev(examDom, "(function(){var b=document.querySelector('#printArea .mcAnswerBlock');var bold=b.querySelector('p > b');return !!bold && /capital letter of your answer choice/.test(bold.textContent);})()"),
      "A: the capital letter instruction stands in bold on the block");
    ok(/write the capital letter of your answer choice in the spaces provided at the end of Section A/.test(p.text),
      "A: the Section A instructions say capital letter too");
    ok(/\.mcAnswerBlock\{[^}]*break-inside:avoid/.test(LOCAL), "A: the block is break-inside avoid, so it never straddles a page");
    ok(p.blockText.indexOf("Section A: Answer Sheet") >= 0, "A: the block heading names it the Section A answer sheet");
    ok(p.blockText.indexOf("Place your answers from Section A in the following spaces.") >= 0, "A: the block carries the sample instruction line");
    ok(!/Math 2200 Unit 3 Assignment/.test(p.blockText) && p.h1 === "Math 2200 Unit 3 Assignment, December 2026", "A: the registry description titles the paper only, and is not duplicated on the block");
    ok(p.blockClass.indexOf("keybreak") < 0 && p.blockClass.indexOf("ansbreak") < 0 && p.blockClass.indexOf("break") < 0, "A: no forced page break element or class on the block, class " + JSON.stringify(p.blockClass));
    ok(!p.hasBubbles && p.recGrids === 0, "A: no bubbles, and the paper's old answer record grid is gone (paper grids in printArea: " + p.recGrids + ")");
    ok(p.text.indexOf("spaces provided at the end of Section A") >= 0 && p.text.indexOf("spaces provided at the end of Section A") < p.text.indexOf("Place your answers from Section A"), "A: the Section A instruction points at the spaces at the end of Section A");
    const pp = ev(examDom, "(function(){var pp=previewParts();return pp?{paperHasBlock:pp.paper.indexOf('mcAnswerBlock')>=0,keyHasKey:pp.key.indexOf('Answer Key')>=0||pp.key.indexOf('Section A answers')>=0}:null;})()");
    ok(!!pp && pp.paperHasBlock && pp.keyHasKey, "A: previewParts still splits paper and key cleanly with the block in the paper");
    const docx = await ev(examDom, "makeWordDocxAsync(document.getElementById('sheetPrev')).then(function(b){return new TextDecoder('latin1').decode(b);})");
    ok(docx.indexOf("Section A: Answer Sheet") >= 0 && docx.indexOf("________") >= 0, "A: the Word download carries the answer block and its blanks");
    ok(docx.indexOf('w:val="nil"') >= 0, "A: the Word answer grid is borderless (nil borders in the document XML)");
    ok(docx.indexOf("<w:tblGrid>") >= 0 && (docx.match(/<w:gridCol w:w="1800"\/>/g) || []).length >= 5,
      "A: and it carries a fixed five-column grid, so no reader collapses it to the first column");
    ok(docx.indexOf("______________________________") >= 0 && docx.indexOf("Date:") >= 0,
      "A: the Word name line carries the longer name space with the date beside it");
    const keyProbe = ev(examDom, "(function(){var kb=document.querySelector('#sheetPrev .keybreak');"
      + "var letters=Array.prototype.map.call(kb.querySelectorAll('.mcKeyGrid .mcKeyLetter'),function(e){return e.textContent;});"
      + "var want=examState.ex.srItems.map(function(it){return 'ABCD'[it.q.correct];});"
      + "return {h1:kb.querySelector('h1').textContent,letters:letters,want:want,"
      + "rows:kb.querySelectorAll('.mcKeyGrid tr').length,rec:kb.querySelectorAll('.recGrid').length,"
      + "text:kb.textContent.replace(/\\s+/g,' ')};})()");
    ok(keyProbe.h1 === "Math 2200 Unit 3 Assignment, December 2026: Answer Key",
      "A: the exam key carries the registry title, saw: " + keyProbe.h1);
    ok(JSON.stringify(keyProbe.letters) === JSON.stringify(keyProbe.want) && keyProbe.rec === 0
      && keyProbe.rows === Math.ceil(counts.sr / 5),
      "A: the key letters are the correct capital letters, five to a row in the student layout, no circle grid");
    ok(/same layout as the answer sheet at the end of Section A/.test(keyProbe.text),
      "A: the key sentence describes the answer sheet it matches");
    /* Working space: the builder select, honoured on the assessment. */
    const ws0 = ev(examDom, "document.querySelectorAll('#printArea .pq .wsbox').length");
    ev(examDom, "examState.s.wsMc=0.5;renderExam();");
    const ws1 = ev(examDom, "document.querySelectorAll('#printArea .pq .wsbox').length");
    ok(ws1 === ws0 + counts.sr, "A: multiple choice working space draws one box per Section A question, " + ws0 + " to " + ws1);
    ev(examDom, "examState.s.wsMc=0;renderExam();");

    /* ---------- part B: local exam edges ---------- */
    ev(examDom, "window.__savedCr=examState.ex.crItems;examState.ex.crItems=[];renderExam();");
    p = ev(examDom, PROBE);
    ok(p.hasBlock && p.blanks === counts.sr && expectSeq(p.seq, counts.sr, 0), "B: multiple choice only: questions then the block, nothing else");
    ok(p.text.indexOf("Section B: Constructed Response") < 0, "B: multiple choice only: no Section B heading follows the block");
    ev(examDom, "examState.ex.srItems=[];examState.ex.crItems=window.__savedCr;renderExam();");
    p = ev(examDom, PROBE);
    ok(!p.hasBlock && p.seq.length === counts.cr, "B: constructed response only: no answer block and no empty grid");
  }

  /* ---------- part C: local sheet, mixed and edges ---------- */
  {
    const dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w = dom.window;
    await compose(dom, "sheet");
    const counts = ev(dom, "(function(){var mc=sheetState.items.filter(function(q){return q.type==='mc';}).length;return {mc:mc,cr:sheetState.items.length-mc,total:sheetState.items.length};})()");
    ok(counts.mc > 0 && counts.cr > 0, "C: the composed sheet mixes multiple choice (" + counts.mc + ") and constructed response (" + counts.cr + ")");
    const chk = w.document.getElementById("tSheetSepAnsChk");
    ok(!!chk && chk.checked, "C: the sheet panel carries the print option, default ON");
    let p = ev(dom, PROBE);
    ok(p.hasBlock, "C: a fresh local sheet prints the answer sheet by default");
    chk.click();
    await sleep(150);
    p = ev(dom, PROBE);
    ok(!p.hasBlock, "C: unticking leaves the sheet with no answer block");
    w.document.getElementById("tSheetSepAnsChk").click();
    await sleep(150);
    p = ev(dom, PROBE);
    ok(p.hasBlock && expectSeq(p.seq, counts.mc, counts.cr), "C: the block sits between the multiple choice part and the constructed response part, order " + JSON.stringify(p.seq));
    ok(p.blanks === counts.mc && JSON.stringify(p.nums) === JSON.stringify(seqNums(counts.mc)), "C: blank count and numbers equal the multiple choice items");
    ok(p.text.indexOf("Section B: Constructed Response") > 0, "C: the constructed response section follows the block");
    const keyNums = ev(dom, "(function(){var pa=document.getElementById('printArea');var kb=pa.querySelector('.keybreak');if(!kb)return null;return Array.prototype.map.call(kb.querySelectorAll('.solp'),function(s){var b=s.querySelector('p > b');return b?parseInt(b.textContent,10):null;});})()");
    ok(Array.isArray(keyNums) && JSON.stringify(keyNums) === JSON.stringify(seqNums(counts.total)), "C: the key follows the rendered list, numbers 1 to " + counts.total);
    const sKey = ev(dom, "(function(){var kb=document.querySelector('#printArea .keybreak');return kb?{h1:kb.querySelector('h1').textContent,letters:kb.querySelectorAll('.mcKeyGrid .mcKeyLetter').length}:null;})()");
    ok(!!sKey && /Practice Sheet: Answer Key/.test(sKey.h1) && sKey.letters === counts.mc,
      "C: the sheet key names the course and carries the Section A letters, saw: " + JSON.stringify(sKey));
    ev(dom, "window.__allSheetItems=sheetState.items;sheetState.items=sheetState.items.filter(function(q){return q.type==='mc';});renderSheet();");
    p = ev(dom, PROBE);
    ok(p.hasBlock && p.blanks === counts.mc && expectSeq(p.seq, counts.mc, 0), "C: multiple choice only: the block follows the questions");
    ok(/Section A: Multiple Choice/.test(p.text), "C: multiple choice only: Section A is still headed");
    ev(dom, "sheetState.items=window.__allSheetItems.filter(function(q){return q.type!=='mc';});renderSheet();");
    p = ev(dom, PROBE);
    ok(!p.hasBlock && p.seq.length === counts.cr, "C: no multiple choice questions: no answer block and no empty grid");
    dom.window.close();
  }

  /* ---------- part D: hosted control ---------- */
  {
    const dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
    const w = dom.window;
    await compose(dom, "exam");
    ok(w.document.getElementById("tSepAnsChk") === null, "D: the hosted exam panel has no local print option");
    ev(dom, "examState.sepAnsSheet=true;renderExam();");
    const p = ev(dom, PROBE);
    ok(!p.hasBlock && p.recGrids >= 1, "D: the hosted renderer ignores the flag, the paper is unchanged");
    ok(w.document.getElementById("tBsVarSel") === null, "D: the hosted exam panel has no local variants select");
    ok(!/[?&](ans|bsv)=/.test(ev(dom, "tShareURL(true)")), "D: a hosted share address carries neither ans nor bsv");
    dom.window.close();
  }

  /* ---------- part E: the choices ride the local address ---------- */
  {
    const dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    await compose(dom, "exam");
    ev(dom, "examState.sepAnsSheet=false;examState.bsVars=3;renderExam();");
    const url = ev(dom, "tShareURL(false)");
    const qs = url.split("?")[1] || "";
    ok(/(^|&)ans=0(&|$)/.test(qs) && /(^|&)bsv=3(&|$)/.test(qs),
      "E: the local address carries ans=0 and bsv=3 explicitly, saw: " + qs.slice(0, 200));
    dom.window.close();
    const re = await boot("local.html", LOCAL, qs + "&teacher=1&local=1", { stage });
    if (!ev(re, "typeof examState !== 'undefined' && !!examState")) { ev(re, "tRebuildFromURL()"); await sleep(250); }
    ok(ev(re, "!!examState && examState.sepAnsSheet === false && examState.bsVars === 3"),
      "E: a registry-style reopen keeps the explicit off and the 3 variants");
    let p = ev(re, PROBE);
    ok(!p.hasBlock && p.recGrids >= 1, "E: the reopened paper prints the circle record the teacher chose");
    re.window.close();
    /* An entry saved before Dec 10 carries neither parameter. */
    const oldQs = qs.replace(/&?ans=[01]/, "").replace(/&?bsv=\d+/, "");
    const re2 = await boot("local.html", LOCAL, oldQs + "&teacher=1&local=1", { stage });
    if (!ev(re2, "typeof examState !== 'undefined' && !!examState")) { ev(re2, "tRebuildFromURL()"); await sleep(250); }
    ok(ev(re2, "!!examState && mcAnswerSheetOn(examState) === true && tBsVarsOf(examState) === 10"),
      "E: an older entry with no ans or bsv reopens on the new defaults, answer sheet on and 10 variants");
    p = ev(re2, PROBE);
    ok(p.hasBlock, "E: and its paper carries the letter-blank answer sheet");
    re2.window.close();
  }

  console.log("check-local-answerblock: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
