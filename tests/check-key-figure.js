#!/usr/bin/env node
/* Figure-option answer key check (Dec 9, 2026):
   node tests/check-key-figure.js   (NODE_PATH set to the 2204 node_modules)

   Jason's report: a "which graph" question from an external bank
   (bank-a1's a1-graph-standard-form) whose options are inline SVG
   strings printed its key as hundreds of characters of SVG source,
   because both key lines (practice sheet key, exam Section B key)
   computed the answer as esc(correct option). House banks never hit
   it: their figure questions carry letter options with the panels
   in q.figure. The fix routes both key lines through keyAns():
   text and LaTeX options escape exactly as before, figure elements
   (inline SVG or images) render as figures at key size, any other
   markup is stripped to readable text, and the answer letter
   stands alone when nothing readable remains.

   Parts:
   1. The a1 graph entry, loaded through the local-folder loader,
      in the sheet key and the exam key: no SVG source as text,
      a rendered figure inside a .keyfig span, the letter present.
   2. Controls in the same keys: an ordinary text-option question
      keys exactly as before (letter plus option text), and the
      house figure entry u2-match-graph-standard (letter options,
      panel figure) keys exactly as before.
   3. keyAns unit cases: an <img> option renders the image, a
      markup-only option with no figure falls back to the letter,
      a <b>text</b> option strips to its text, a LaTeX option with
      a "<" inside the math escapes unchanged, and an answerText
      carrying a figure (the stripped bimodal path) renders it.
   4. Brightspace export of the a1 graph question: the correct
      option travels as embedded markup, not double-escaped text,
      so the package shows the graph rather than its source. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const A1 = fs.readFileSync(process.env.HOME + "/workspace/user/files/bank-a1.js", "utf8");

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
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + htmlFile + "?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.TextEncoder = TextEncoder;
        w.TextDecoder = TextDecoder;
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed in harness")); };
      }
    });
    setTimeout(() => resolve({ dom }), 2500);
  });
}
const ev = (dom, code) => dom.window.eval(code);
function until(fn, ms) {
  return new Promise((res) => {
    const t0 = Date.now();
    const iv = setInterval(() => {
      let v = false;
      try { v = fn(); } catch (e) {}
      if (v || Date.now() - t0 > (ms || 6000)) { clearInterval(iv); res(!!v); }
    }, 60);
  });
}

const A1_MANIFEST = JSON.stringify({ courses: [{
  id: "a1-local", name: "Algebra I (Local)", shortName: "Algebra I Local",
  longName: "Algebra I (Local)", title: "Algebra I Local", subject: "Mathematics",
  grade: 9, storagePrefix: "a1loc", files: ["bank-a1.js"], summative: true,
  units: { "1": "Algebra I" }
}]});

function keyLine(dom, idx) {
  const sp = dom.window.document.querySelectorAll(".solp")[idx];
  return sp || null;
}

(async () => {
  /* ---------- setup: the a1 course through the loader ---------- */
  let stage;
  {
    const { dom } = await boot("local.html", LOCAL, "", {});
    const res = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" +
      JSON.stringify({ "manifest.json": A1_MANIFEST, "bank-a1.js": A1 }) + ")");
    ok(res.courses[0] && res.courses[0].course && res.courses[0].course.id === "a1-local",
      "setup: the loader derived the a1 course");
    stage = { course: res.courses[0].course, bankText: A1, folderName: "A1Folder" };
    dom.window.close();
  }

  const { dom } = await boot("local.html", LOCAL, "course=a1-local&local=1&teacher=1&nostart=1", { stage });
  const w = dom.window;
  ok(await until(() => ev(dom, "typeof BANK!=='undefined' && BANK.some(function(e){return e.id==='a1-graph-standard-form';})")),
    "setup: the a1 graph entry registered");

  const dealt = ev(dom, `(function(){
    function deal(id){ var e=BANK.filter(function(x){return x.id===id;})[0]; if(!e) return null;
      for(var k=0;k<40;k++){ var q=e.gen(); q._entry=e; if(q && q.type==="mc") return q; } return null; }
    return { g: deal("a1-graph-standard-form"), t: deal("a1-graph-intercepts-pairs") };
  })()`);
  ok(dealt.g && /<svg/.test(dealt.g.options[dealt.g.correct]), "setup: the dealt graph question's correct option is an inline SVG");
  ok(dealt.t && !/<svg/.test(dealt.t.options[dealt.t.correct]), "setup: the dealt text question's correct option is plain text");
  w.__gq = dealt.g; w.__tq = dealt.t;
  const gLetter = "ABCD"[dealt.g.correct], tLetter = "ABCD"[dealt.t.correct];
  const tOptText = dealt.t.options[dealt.t.correct].replace(/\\\(|\\\)/g, "");

  /* ---------- part 1a: the sheet key ---------- */
  ev(dom, `(function(){
    sheetState = { items: [window.__gq, window.__tq], s: { units: [1], inds: [], wsMc: 1, wsCr: 1, wantKey: true }, thin: false };
    renderSheet();
  })()`);
  {
    const pa = w.document.getElementById("printArea");
    ok(!pa.innerHTML.includes("&lt;svg"), "1a sheet key: no escaped SVG source anywhere in the sheet");
    const sp = keyLine(dom, 0);
    ok(!!sp, "1a sheet key: the graph question has a key block");
    if (sp) {
      ok(!sp.querySelector("p").textContent.includes("<svg"), "1a sheet key: the key line text carries no SVG source");
      ok(sp.querySelectorAll(".keyfig svg").length === 1, "1a sheet key: the correct graph renders as a figure in a .keyfig span");
      ok(sp.querySelector("p").textContent.includes("(" + gLetter + ")"), "1a sheet key: the answer letter is shown");
    }
    const spT = keyLine(dom, 1);
    ok(!!spT, "1a sheet key: the text question has a key block");
    if (spT) {
      const txt = spT.querySelector("p").textContent.replace(/\s+/g, " ");
      ok(txt.includes("(" + tLetter + ")"), "2 sheet key control: the text question still keys with its letter");
      ok(txt.includes("(4, 0)") || txt.includes(tOptText.slice(0, 6)), "2 sheet key control: the text question still keys with its option text");
      ok(spT.querySelectorAll(".keyfig").length === 0, "2 sheet key control: no figure wrapper on a text answer");
    }
  }

  /* ---------- part 1b: the exam key ---------- */
  ev(dom, `(function(){
    var ex = { srItems: [], crItems: [{ q: window.__gq, marks: 2 }, { q: window.__tq, marks: 2 }], single: true, short: false };
    examState = { ex: ex, s: { units: [1], inds: [] }, single: true, wsCrF: 1, scope: "Unit 1", title: "Algebra I Local: Practice Test", t0: Date.now() };
    renderExam();
  })()`);
  {
    const sp = keyLine(dom, 0);
    ok(!!sp, "1b exam key: the graph question has a key block");
    if (sp) {
      ok(!sp.querySelector("p").textContent.includes("<svg"), "1b exam key: the key line text carries no SVG source");
      ok(sp.querySelectorAll(".keyfig svg").length === 1, "1b exam key: the correct graph renders as a figure in a .keyfig span");
    }
    const spT = keyLine(dom, 1);
    ok(!!spT && !spT.querySelector("p").textContent.includes("<svg") && spT.querySelectorAll(".keyfig").length === 0,
      "2 exam key control: the text question keys as before, no figure wrapper");
  }

  /* ---------- part 3: keyAns unit cases ---------- */
  {
    const cases = ev(dom, `(function(){
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><line x1="0" y1="0" x2="10" y2="10"/></svg>';
      return {
        img: keyAns({ type: "mc", correct: 1, options: ["x", '<img src="banks/x/assets/a.png" alt="Diagram">'] }),
        letterOnly: keyAns({ type: "mc", correct: 2, options: ["a", "b", '<span class="decoration"></span>'] }),
        boldText: keyAns({ type: "mc", correct: 0, options: ["<b>Metre</b>", "Litre"] }),
        mathLt: keyAns({ type: "mc", correct: 0, options: ["\\\\(x < 3\\\\)", "\\\\(x > 3\\\\)"] }),
        strippedFig: keyAns({ type: "text", answerText: svg, answers: [""] }),
        plain: keyAns({ type: "mc", correct: 0, options: ["\\\\(2^3\\\\)", "\\\\(3^2\\\\)"] })
      };
    })()`);
    ok(/<span class="keyfig"><img /.test(cases.img), "3 keyAns: an <img> option renders the image at key size");
    ok(cases.letterOnly === "(C)", "3 keyAns: a markup-only option with no figure falls back to the letter alone, got " + JSON.stringify(cases.letterOnly));
    ok(cases.boldText === "Metre", "3 keyAns: a <b>text</b> option strips to its readable text, got " + JSON.stringify(cases.boldText));
    ok(cases.mathLt === "\\(x &lt; 3\\)", "3 keyAns: a LaTeX option with < inside the math escapes exactly as before, got " + JSON.stringify(cases.mathLt));
    ok(/<span class="keyfig"><svg /.test(cases.strippedFig), "3 keyAns: a stripped item's answerText figure renders as a figure");
    ok(cases.plain === "\\(2^3\\)", "3 keyAns: a plain LaTeX option is unchanged, got " + JSON.stringify(cases.plain));
  }

  /* ---------- part 4: Brightspace export ---------- */
  {
    const res = await ev(dom, `(function(){
      var stub = function (svg) { return Promise.resolve({ bytes: new Uint8Array([137, 80, 78, 71]) }); };
      return buildBrightspacePackage([window.__gq], 1, stub);
    })()`);
    const unesc = res.quizXml.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    ok(unesc.includes("<svg"), "4 Brightspace: after one XML unescape the correct option is present as SVG markup");
    ok(!unesc.includes("&lt;svg"), "4 Brightspace: the option is not double-escaped text (no raw source shown as text)");
    const d = new w.DOMParser().parseFromString(res.quizXml, "text/xml");
    ok(!d.querySelector("parsererror"), "4 Brightspace: the quiz XML parses cleanly");
  }
  dom.window.close();

  /* ---------- part 2b: the house figure entry, hosted ---------- */
  {
    const h = await boot("index.html", INDEX, "course=math-2201&teacher=1&nostart=1", {});
    const hw = h.dom.window;
    ok(await until(() => hw.eval("typeof BANK!=='undefined' && BANK.some(function(e){return e.id==='u2-match-graph-standard';})")),
      "setup: the house figure entry registered");
    const hq = hw.eval(`(function(){ var e=BANK.filter(function(x){return x.id==='u2-match-graph-standard';})[0];
      for(var k=0;k<40;k++){ var q=e.gen(); q._entry=e; if(q&&q.type==='mc') return q; } return null; })()`);
    hw.__hq = hq;
    hw.eval(`(function(){ sheetState = { items: [window.__hq], s: { units: [2], inds: [], wsMc: 1, wsCr: 1, wantKey: true }, thin: false }; renderSheet(); })()`);
    const sp = keyLine(h.dom, 0);
    ok(!!sp, "2b house control: the house figure entry has a key block");
    if (sp) {
      const txt = sp.querySelector("p").textContent.replace(/\s+/g, " ").trim();
      const L = "ABCD"[hq.correct];
      ok(txt === "1. Answer: (" + L + ") " + L, "2b house control: the key is letter plus the letter option, exactly as before, got " + JSON.stringify(txt));
      ok(sp.querySelectorAll(".keyfig").length === 0, "2b house control: no figure wrapper on a letter answer");
    }
    h.dom.window.close();
  }

  console.log("check-key-figure: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
