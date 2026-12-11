#!/usr/bin/env node
/* The editor pass, Part 3 (Jason, Dec 11, 2026): the Word file
   carries the print page-break standard, and the set code block
   wraps beside the title the way it does on paper.
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-word-pagebreaks.js

   Print's five CSS rules, said in Word's own properties: a
   question and a worked solution kept together (keepLines,
   keepNext, widow control), the Section A answer block the same,
   a heading and its intro lines chained to the first block they
   introduce, every table row cantSplit with a repeated header
   row and real column widths (an all-auto table collapses to its
   first column in some readers, which the answer record and the
   specifications table both did in the Dec 11 sample render), and
   the answer key on its own page by pageBreakBefore. A block
   taller than a page seams at a chosen place, above the answer
   box on a tall question, never a chain Word cannot honour. The
   code block is one borderless cantSplit row: title block wide,
   label, code, a 1.75 inch QR code and hint centred narrow, the
   instructions full width under it, every word read back out of
   the preview so French and typed edits ride.

   A synthetic preview pins the seams exactly; real hosted exam,
   sheet and French sheet sets and the local Assessment Builder
   (no code at all) prove the wiring. jsdom cannot rasterize, so
   the rasterizers are stubbed as in check-word-images.js; real
   Chromium exports rendered through LibreOffice live in
   audits/editor-word-pass-samples/. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const SAMPLE_BANK = fs.readFileSync(ROOT + "/local-sample/bank-math-9.js", "utf8");
const SAMPLE_MANIFEST = fs.readFileSync(ROOT + "/local-sample/manifest.json", "utf8");
let pass = 0, fail = 0;
function ok(c, n) { if (c) { pass++; } else { fail++; console.log("FAIL: " + n); } }
function makeStorage() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
    removeItem: k => { delete m[k]; }, clear: () => { Object.keys(m).forEach(k => delete m[k]); } };
}
function boot(file, html, qs, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + file + (qs ? "?" + qs : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: new VirtualConsole(),
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed")); };
        w.confirm = function () { return true; };
        w.print = function () {};
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      }
    });
    setTimeout(() => resolve(dom), 2200);
  });
}
const ev = (dom, c) => dom.window.eval(c);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function bankReady(dom) {
  for (let i = 0; i < 100; i++) {
    try { if (ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0")) return true; } catch (e) {}
    await sleep(60);
  }
  return false;
}
function unzip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) { if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; } }
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const files = {};
  for (let k = 0; k < count; k++) {
    const nameLen = buf.readUInt16LE(off + 28), extraLen = buf.readUInt16LE(off + 30), comLen = buf.readUInt16LE(off + 32);
    const name = buf.toString("utf8", off + 46, off + 46 + nameLen);
    const size = buf.readUInt32LE(off + 20), lho = buf.readUInt32LE(off + 42);
    const lNameLen = buf.readUInt16LE(lho + 26), lExtraLen = buf.readUInt16LE(lho + 28);
    files[name] = buf.slice(lho + 30 + lNameLen + lExtraLen, lho + 30 + lNameLen + lExtraLen + size);
    off += 46 + nameLen + extraLen + comLen;
  }
  return files;
}
const TINY = Array.from(Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64"));
async function exportDocx(dom, id) {
  ev(dom, "window.__testPng = new Uint8Array(" + JSON.stringify(TINY) + ");"
    + "docxRasterizeSvgNode = function () { return Promise.resolve(window.__testPng); };"
    + "docxRasterizeImgNode = function () { return Promise.resolve(window.__testPng); };");
  const b64 = await ev(dom, "makeWordDocxAsync(document.getElementById('" + id + "')).then(function (b) {"
    + "var s = '', i; for (i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192));"
    + "return btoa(s); })");
  const files = unzip(Buffer.from(b64, "base64"));
  return { xml: files["word/document.xml"].toString("utf8"), styles: files["word/styles.xml"].toString("utf8"), files };
}
/* Top-level blocks of the document body, in order. */
function blocks(xml) {
  const body = xml.slice(xml.indexOf("<w:body>") + 8, xml.indexOf("<w:sectPr>"));
  return body.match(/<w:tbl>[\s\S]*?<\/w:tbl>|<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
}
const text = b => (b.match(/<w:t[^>]*>([^<]*)<\/w:t>/g) || []).join(" ").replace(/<[^>]+>/g, "");
const at = (bs, marker) => bs.findIndex(b => text(b).includes(marker));
const next = b => !!b && b.includes("<w:keepNext/>");
const lines = b => !!b && b.includes("<w:keepLines/>");
const isBox = b => !!b && b.includes("<w:pBdr>") && b.includes('w:lineRule="exact"');
const count = (s, re) => (s.match(re) || []).length;

(async () => {
  /* ---- the synthetic preview: every seam pinned ---- */
  let dom = await boot("index.html", INDEX, "course=math-2201&teacher=1&nostart=1");
  ok(await bankReady(dom), "synthetic: bank loaded");
  const d = dom.window.document;
  const ws = h => '<div class="ws wsbox" style="height:' + h + 'px"><div class="wshandle" contenteditable="false"><span></span></div></div>';
  const opts = tag => '<div class="opts">' + ["A", "B", "C", "D"].map(L =>
    '<label style="display:block;"><b>' + L + '.</b> ' + tag + L + " choice words here</label>").join("") + "</div>";
  const longParas = Array.from({ length: 14 }, (_, i) =>
    "<p>SOLPARA" + i + " " + "worked solution words that fill a line or three of the page. ".repeat(6) + "</p>").join("");
  const synth = d.createElement("div");
  synth.id = "synth";
  synth.innerHTML =
    '<div class="codebox"><div class="codelabel">Set code</div>'
    + '<div class="code"><a href="https://example.invalid/?x=1">ABC DEF</a></div>'
    + '<a href="https://example.invalid/?x=2"><span class="qr"><svg viewBox="0 0 100 100" width="174" height="174" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100"/></svg></span></a>'
    + '<div class="codehint">Type the code TYPEDHINT on the home page, or scan the QR code.</div></div>'
    + '<div class="sheetbrand"><img src="cdli-logo.svg" alt="CDLI"></div>'
    + '<div class="nameline"><div>Name:<span></span></div><div>Date:<span></span></div></div>'
    + "<h1>Math 2201: Practice Exam TYPEDTITLE</h1><p>Unit 1, Unit 2, Total marks: 50</p>"
    + "<p>INSTRUCTIONS Answer all questions and show all workings in the space provided.</p>"
    + "<h2>Section A: Selected Response</h2><p>INTROLINE Choose the best answer.</p>"
    + '<div class="pq"><div class="qline"><b>1.</b> STEMNORMAL TYPEDQ what is the value?</div>'
    + '<div class="fig"><svg viewBox="0 0 340 240" width="340" height="240" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="0" x2="10" y2="10"/></svg></div>'
    + opts("NORM") + ws(200) + "</div>"
    + '<div class="pq"><div class="qline"><b>2.</b> STEMTALL a long question with a big figure and a big box</div>'
    + '<div class="fig"><svg viewBox="0 0 340 300" width="340" height="300" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="0" x2="10" y2="10"/></svg></div>'
    + opts("TALL") + ws(620) + "</div>"
    + '<div class="pq"><div class="qline"><b>3.</b> STEMHUGE a box taller than the page</div>' + ws(1100) + "</div>"
    + "<h2>Table of Specifications</h2>"
    + "<table><thead><tr><th>Unit</th><th>Level 1</th><th>Level 2</th><th>Total</th></tr></thead><tbody>"
    + "<tr><td>Unit 1 Trigonometry</td><td>4</td><td>6</td><td>10</td></tr>"
    + "<tr><td>Unit 2 Functions</td><td>3</td><td>7</td><td>10</td></tr></tbody></table>"
    + '<div class="mcAnswerBlock"><h2>Section A: Answer Sheet</h2>'
    + '<div class="nameline"><div>Name:<span></span></div><div>Date:<span></span></div></div>'
    + "<p><b>ANSWERBLOCK Place your answers in the following spaces.</b></p>"
    + '<table class="mcAnsGrid"><tbody><tr><td><b>1.</b> ________</td><td><b>2.</b> ________</td><td><b>3.</b> ________</td><td><b>4.</b> ________</td><td><b>5.</b> ________</td></tr>'
    + "<tr><td><b>6.</b> ________</td><td></td><td></td><td></td><td></td></tr></tbody></table></div>"
    + '<div class="solp"><p><b>9.</b> Answer: <b>LONGANSWER</b></p><div>' + longParas + "</div></div>"
    + '<div class="keybreak"><h1>Answer Key</h1>'
    + '<div class="solp"><p><b>1.</b> Answer: <b>KEYANSWER</b></p><div><p>Because the working says so.</p></div></div></div>';
  d.body.appendChild(synth);
  let { xml, styles } = await exportDocx(dom, "synth");
  let bs = blocks(xml);

  const head = bs[0];
  ok(head.startsWith("<w:tbl>") && text(head).includes("TYPEDTITLE") && text(head).includes("ABC DEF")
    && text(head).includes("TYPEDHINT") && text(head).includes("SET CODE"),
    "code block: one table at the head, title, code, label and typed hint together");
  ok(count(head, /<w:tr>/g) === 1 && head.includes("<w:cantSplit/>")
    && head.includes('<w:gridCol w:w="7060"/>') && head.includes('<w:gridCol w:w="3020"/>'),
    "code block: one cantSplit row, wide title cell and narrow code cell");
  ok(head.includes('cx="1600200" cy="1600200"'), "code block: the QR code at 1.75 inches square");
  ok(!text(head).includes("INSTRUCTIONS") && text(bs[1]).includes("INSTRUCTIONS"),
    "code block: the instructions run full width under the table");
  ok(next(bs[at(bs, "Section A: Selected")]) && next(bs[at(bs, "INTROLINE")]),
    "headings: the section heading and its intro line chain to the first question");

  let i = at(bs, "STEMNORMAL");
  ok(next(bs[i]) && lines(bs[i]) && bs[i].includes("<w:widowControl/>") && text(bs[i]).includes("TYPEDQ"),
    "question: stem kept, widow controlled, typed words ride");
  ok(bs[i + 1].includes("<w:drawing>") && next(bs[i + 1])
    && [2, 3, 4, 5].every(k => next(bs[i + k]) && lines(bs[i + k]))
    && isBox(bs[i + 6]) && !next(bs[i + 6]) && lines(bs[i + 6]),
    "question: stem, figure, choices and answer box one piece, the chain ending at the box");

  i = at(bs, "STEMTALL");
  ok(next(bs[i]) && next(bs[i + 1]) && [2, 3, 4].every(k => next(bs[i + k]))
    && !next(bs[i + 5]) && isBox(bs[i + 6]),
    "tall question: stem, figure and choices together, the seam above a box too tall to join them");

  i = at(bs, "STEMHUGE");
  const segH = b => +(/w:line="(\d+)" w:lineRule="exact"/.exec(b) || [])[1];
  ok(isBox(bs[i + 1]) && isBox(bs[i + 2]) && segH(bs[i + 1]) === segH(bs[i + 2])
    && segH(bs[i + 1]) <= 12672 && !next(bs[i + 1]),
    "huge box: equal bordered segments no taller than a page, seamed between");

  const specs = bs[bs.findIndex(b => b.startsWith("<w:tbl>") && text(b).includes("Trigonometry"))];
  ok(count(specs, /<w:tr>/g) === 3 && count(specs, /<w:cantSplit\/>/g) === 3
    && count(specs, /<w:tblHeader\/>/g) === 1,
    "specifications: every row cantSplit, the header row repeated");
  ok(count(specs, /<w:gridCol /g) === 4 && !specs.includes('w:type="auto"'),
    "specifications: a real grid with real widths, nothing all-auto to collapse");
  const specRows = specs.match(/<w:tr>[\s\S]*?<\/w:tr>/g);
  ok(next(specRows[0]) && next(specRows[1]) && !next(specRows[2]),
    "specifications: a small table kept whole");
  ok(next(bs[at(bs, "Table of Specifications")]), "headings: the specifications heading travels with its table");

  i = at(bs, "Section A: Answer Sheet");
  const gridAt = bs.findIndex((b, k) => k > i && b.startsWith("<w:tbl>"));
  ok(bs.slice(i, gridAt).every(b => next(b)) && text(bs[gridAt - 1]).includes("ANSWERBLOCK")
    && count(bs[gridAt], /<w:cantSplit\/>/g) === 2,
    "answer block: heading, name line and instruction chained to a cantSplit grid");

  i = at(bs, "LONGANSWER");
  ok(next(bs[i]) && !next(bs[at(bs, "SOLPARA7")]),
    "long solution: the answer line kept with its working, the rest fills pages freely");

  i = at(bs, "Answer Key");
  ok(bs[i].includes("<w:pageBreakBefore/>") && !xml.includes('<w:br w:type="page"/>'),
    "answer key: its own page by pageBreakBefore, no empty break paragraph");
  ok(next(bs[at(bs, "KEYANSWER")]), "key: a short worked solution kept together");
  ok(styles.includes("<w:pPrDefault><w:pPr><w:widowControl/>"),
    "document: widow control is the default for every unclaimed paragraph");
  dom.window.close();

  /* ---- a real hosted exam: figures, boxes, record, specs, key ---- */
  dom = await boot("index.html", INDEX, "course=math-2201&preset=mid&mode=exam&teacher=1&seed=wordpass");
  ok(await bankReady(dom), "exam: bank loaded");
  await sleep(400);
  if (!dom.window.document.getElementById("sheetPrev")) { ev(dom, "startExam();"); await sleep(300); }
  let prev = dom.window.document.getElementById("sheetPrev");
  ok(!!prev && !!prev.querySelector(".codebox") && !!prev.querySelector(".keybreak"),
    "exam: preview carries the code block and the key");
  prev.querySelector(".pq .qline").appendChild(dom.window.document.createTextNode(" TYPEDWORD"));
  ({ xml } = await exportDocx(dom, "sheetPrev"));
  bs = blocks(xml);
  ok(bs[0].startsWith("<w:tbl>") && /[A-Z2-9]{3} [A-Z2-9]{3}/.test(text(bs[0]))
    && bs[0].includes('cx="1600200"') && text(bs[0]).includes("Practice Exam"),
    "exam: code, QR code and title in the head table");
  ok(xml.includes("TYPEDWORD"), "exam: a typed edit rides into the Word file");
  ok(count(xml, /<w:tr>/g) === count(xml, /<w:cantSplit\/>/g) && count(xml, /<w:tr>/g) > 10,
    "exam: every table row in the document is cantSplit");
  ok(count(xml, /<w:tblHeader\/>/g) >= 1 && count(xml, /<w:pageBreakBefore\/>/g) === 1,
    "exam: the specifications header repeats and the key starts its own page");
  ok(count(xml, /<w:keepNext\/>/g) > 100 && count(xml, /<w:keepLines\/>/g) > 100,
    "exam: the keep standard is on the questions, not a token few");
  const rec = bs.find(b => b.startsWith("<w:tbl>") && /1\. A/.test(text(b).replace(/\s+/g, " ")));
  ok(!!rec && count(rec, /<w:gridCol /g) >= 2 && !rec.includes('w:type="auto"'),
    "exam: the answer record has real columns");
  dom.window.close();

  /* ---- a real hosted sheet, and the French block ---- */
  dom = await boot("index.html", INDEX, "course=math-2201&unit=2&mode=sheet&teacher=1&mc=6&nc=6&seed=probe1");
  ok(await bankReady(dom), "sheet: bank loaded");
  await sleep(400);
  if (!dom.window.document.getElementById("sheetPrev")) { ev(dom, "startSheet();"); await sleep(300); }
  ({ xml } = await exportDocx(dom, "sheetPrev"));
  bs = blocks(xml);
  ok(bs[0].startsWith("<w:tbl>") && text(bs[0]).includes("SET CODE")
    && text(bs[0]).includes("Practice Sheet") && count(xml, /<w:pageBreakBefore\/>/g) === 1,
    "sheet: code beside the title, key on its own page");
  dom.window.close();

  dom = await boot("index.html", INDEX, "course=math-9-fr&teacher=1&nostart=1");
  ok(await bankReady(dom), "French: bank loaded");
  ev(dom, "setPreset([1]); startSheet();");
  await sleep(300);
  ({ xml } = await exportDocx(dom, "sheetPrev"));
  bs = blocks(xml);
  ok(bs[0].startsWith("<w:tbl>") && text(bs[0]).includes("CODE DE L'ENSEMBLE")
    && /balayez le code QR/.test(text(bs[0])),
    "French: the label and hint are the preview's own French, in the same block");
  dom.window.close();

  /* ---- local: no code, no QR, the same page standard ---- */
  const man = JSON.parse(SAMPLE_MANIFEST);
  const stage = { course: man.courses[0], bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
  ok(await bankReady(dom), "local: bank loaded");
  ev(dom, "setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number)); startExam();");
  await sleep(300);
  prev = dom.window.document.getElementById("sheetPrev");
  ok(!!prev && !prev.querySelector(".codebox"), "local: no set code on the paper");
  ({ xml } = await exportDocx(dom, "sheetPrev"));
  bs = blocks(xml);
  ok(!xml.includes("SET CODE") && !xml.includes('cx="1600200"') && !bs[0].startsWith("<w:tbl>"),
    "local: no code block and no QR code in the Word file either");
  ok(count(xml, /<w:pageBreakBefore\/>/g) === 1
    && count(xml, /<w:tr>/g) === count(xml, /<w:cantSplit\/>/g)
    && count(xml, /<w:keepNext\/>/g) > 20,
    "local: the answer sheet, key page and keep standard all stand");
  ok(/Answer Key/.test(xml), "local: the Word file still contains the answer key, warning and all");
  dom.window.close();

  console.log("check-word-pagebreaks: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
