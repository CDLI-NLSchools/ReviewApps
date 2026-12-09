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
   at the end of Section A: no bubbles, no forced page break, no
   duplicated document title and no Date line on the block.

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
    ok(!!chk && !chk.checked, "A: the exam panel carries the print option, default off");
    let p = ev(examDom, PROBE);
    ok(!p.hasBlock && p.recGrids >= 1, "A: option off keeps the current answer record and no answer block");
    ev(examDom, "examState.__lregTitle='Math 2200 Unit 3 Assignment, December 2026'");
    chk.click();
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
    ok(p.nameDivs === 1 && /Name:/.test(p.blockText) && !/Date:/.test(p.blockText), "A: the block carries its own Name line only, no Date line");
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
    ok(!!chk && !chk.checked, "C: the sheet panel carries the print option, default off");
    let p = ev(dom, PROBE);
    ok(!p.hasBlock, "C: option off leaves the sheet unchanged, no answer block");
    chk.click();
    await sleep(150);
    p = ev(dom, PROBE);
    ok(p.hasBlock && expectSeq(p.seq, counts.mc, counts.cr), "C: the block sits between the multiple choice part and the constructed response part, order " + JSON.stringify(p.seq));
    ok(p.blanks === counts.mc && JSON.stringify(p.nums) === JSON.stringify(seqNums(counts.mc)), "C: blank count and numbers equal the multiple choice items");
    ok(p.text.indexOf("Section B: Constructed Response") > 0, "C: the constructed response section follows the block");
    const keyNums = ev(dom, "(function(){var pa=document.getElementById('printArea');var kb=pa.querySelector('.keybreak');if(!kb)return null;return Array.prototype.map.call(kb.querySelectorAll('.solp'),function(s){var b=s.querySelector('p > b');return b?parseInt(b.textContent,10):null;});})()");
    ok(Array.isArray(keyNums) && JSON.stringify(keyNums) === JSON.stringify(seqNums(counts.total)), "C: the key follows the rendered list, numbers 1 to " + counts.total);
    ev(dom, "window.__allSheetItems=sheetState.items;sheetState.items=sheetState.items.filter(function(q){return q.type==='mc';});renderSheet();");
    p = ev(dom, PROBE);
    ok(p.hasBlock && p.blanks === counts.mc && expectSeq(p.seq, counts.mc, 0), "C: multiple choice only: the block follows the questions");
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
    dom.window.close();
  }

  console.log("check-local-answerblock: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
