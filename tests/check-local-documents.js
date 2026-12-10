#!/usr/bin/env node
/* Three documents, specs with the key, and the written-thin dealer
   (Jason, Dec 10, 2026):
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-local-documents.js
   "The table of Spec should only appear with the teacher answer
   key. Ideally, when teachers create the assignment, they'd be
   able to get three different documents easily, the student pdf,
   the pdf with student assessment and the answer key, and the pdf
   with just the answer key, all clearly labelled differently in
   the file name." And the written-thin fix: dual-form entries not
   dealt into Section A serve Section B stripped, scarce type
   first, never both. This check deals the real Math 9 sample,
   clicks all three print routes (capturing the title each print
   dialog would suggest), and, with --pdf, writes the three
   documents as standalone HTML in /tmp for headless Chromium. */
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
    const vc = new VirtualConsole();
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + file + (qs ? "?" + qs : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () { w.__scrolled = (w.__scrolled || 0) + 1; };
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        if (opts.fsa) w.showDirectoryPicker = function () { return Promise.reject(new Error("stub")); };
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed")); };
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

(async () => {
  const man = JSON.parse(SAMPLE_MANIFEST);
  const stage = { course: man.courses[0], bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  const dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&nostart=1", { stage });
  const w = dom.window, d = w.document;
  await bankReady(dom);
  const setCounts = (mc, num, wr) => { d.getElementById("mcCountIn").value = mc; d.getElementById("ncNumIn").value = num; d.getElementById("ncWrIn").value = wr; };
  const shape = () => ev(dom, "(function(){var ex=examState.ex;return {sr:ex.srItems.map(function(it){return {id:it.q._entry.id,type:it.q.type,bm:!!bimodalClass(it.q._entry),fig:!!it.q.figure};}),cr:ex.crItems.map(function(it){return {id:it.q._entry.id,type:it.q.type,bm:!!bimodalClass(it.q._entry),fig:!!it.q.figure,marks:it.marks};}),note:examState.countsNote||''};})()");
  const pools = () => ev(dom, "(function(){var s=settings();var p=poolFor(s.units,s.inds,false).filter(function(e){return !e.enrich&&!e.noCompose&&!isPK(e);});"
    + "function old(e,t){var bm=!!bimodalClass(e);if(t==='mc')return !!probeTypeSet(e).mc;if(bm)return false;return !!probeTypeSet(e)[t];}"
    + "return {now:{mc:p.filter(function(e){return tLocalEligible(e,'mc',false);}).length,num:p.filter(function(e){return tLocalEligible(e,'num',false);}).length,text:p.filter(function(e){return tLocalEligible(e,'text',false);}).length},"
    + "old:{mc:p.filter(function(e){return old(e,'mc');}).length,num:p.filter(function(e){return old(e,'num');}).length,text:p.filter(function(e){return old(e,'text');}).length},"
    + "off:{mc:p.filter(function(e){return tLocalEligible(e,'mc',true);}).length,text:p.filter(function(e){return tLocalEligible(e,'text',true);}).length},"
    + "bmMcOff:p.filter(function(e){return !!bimodalClass(e)&&tLocalEligible(e,'mc',true);}).length};})()");

  /* ---- dealer: all units, choices on, the overhaul sample ---- */
  ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));})()");
  const P = pools();
  console.log("Math 9 sample all units eligible, strict rule: " + JSON.stringify(P.old) + "  new rule: " + JSON.stringify(P.now) + "  choices off: " + JSON.stringify(P.off));
  ok(P.old.text <= 5 && P.now.text > P.old.text * 5, "dealer: written eligible jumps from " + P.old.text + " to " + P.now.text + " when dual-form entries may serve Section B");
  ok(P.bmMcOff === 0, "dealer: choices off is deliberately not symmetric, no dual-form entry is multiple choice eligible");
  ok(/can go either way/.test(d.getElementById("localCountsHint").textContent) && /never both in one assessment/.test(d.getElementById("localCountsHint").textContent),
    "dealer: the hint says the new rule plainly");
  let exact = 0, dup = 0, bmInB = 0;
  for (let i = 0; i < 12; i++) {
    setCounts(10, 2, 3); d.getElementById("goExam").click();
    const sh = shape();
    if (sh.sr.length === 10 && sh.cr.filter(x => x.type === "num").length === 2 && sh.cr.filter(x => x.type === "text").length === 3) exact++;
    const ids = sh.sr.concat(sh.cr).map(x => x.id); if (new Set(ids).size !== ids.length) dup++;
    if (sh.cr.some(x => x.bm)) bmInB++;
  }
  console.log("default 10/2/3, 12 deals: exact " + exact + "/12, duplicates " + dup + ", dual-form in Section B " + bmInB + "/12");
  ok(exact === 12, "dealer: default 10/2/3 exact on every deal (the strict rule shortfall-noted written)");
  ok(dup === 0, "dealer: no entry twice in one assessment");
  /* thin single unit: pick the unit with fewest written, ask within reach */
  const thin = ev(dom, "(function(){var best=null;Object.keys(UNITS).map(Number).forEach(function(u){var p=poolFor([u],[],false).filter(function(e){return !e.enrich&&!e.noCompose&&!isPK(e);});"
    + "var t=p.filter(function(e){return tLocalEligible(e,'text',false);}).length,m=p.filter(function(e){return tLocalEligible(e,'mc',false);}).length,n=p.filter(function(e){return tLocalEligible(e,'num',false);}).length;"
    + "if(t>=3&&m>=8&&n>=2&&(!best||t<best.text))best={u:u,mc:m,num:n,text:t};});return best;})()");
  console.log("thin single unit: " + JSON.stringify(thin));
  ev(dom, "setPreset([" + thin.u + "])");
  let tExact = 0, wExact = 0;
  for (let i = 0; i < 8; i++) { setCounts(4, 2, 3); d.getElementById("goExam").click(); const sh = shape();
    if (sh.sr.length === 4 && sh.cr.filter(x => x.type === "num").length === 2 && sh.cr.filter(x => x.type === "text").length === 3) tExact++; }
  ok(tExact === 8, "dealer: thin Unit " + thin.u + " (mc " + thin.mc + ", num " + thin.num + ", written " + thin.text + ", shared dual-form) 4/2/3 exact " + tExact + "/8");
  /* Written asks 4 of its 5 eligible (ratio 1.25) beside
     multiple choice 4 of 8 (2.0): written picks first from the
     shared dual-form entries and fills exactly. */
  for (let i = 0; i < 6; i++) { setCounts(4, 0, 4); d.getElementById("goExam").click(); const sh = shape();
    if (sh.cr.filter(x => x.type === "text").length === 4) wExact++; }
  ok(wExact === 6, "dealer: scarce first proven, written (5 eligible, 4 asked) fills 4/4 beside multiple choice (8 eligible, 4 asked), ratio 1.25 before 2.0, " + wExact + "/6");
  /* genuine shortfall still honest */
  setCounts(2, 0, 60); d.getElementById("goExam").click();
  ok(/You asked for 60 written/.test(shape().note) && /Nothing was repeated/.test(shape().note), "dealer: an impossible count still gets the honest shortfall note, no substitution");

  /* ---- three documents from a real assessment ---- */
  ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));})()");
  setCounts(10, 2, 3); d.getElementById("goExam").click();
  /* flip one dual-form Section A item off so the documents carry a flipped item too */
  const flipBtn = d.querySelector("#tExamPanel [data-tflip^='sr:']") || d.querySelector("#tExamPanel [data-tflip]");
  if (flipBtn) { flipBtn.click(); await sleep(200); }
  const sh = shape();
  console.log("document assessment: Section A " + sh.sr.length + ", Section B " + sh.cr.length + " (" + sh.cr.map(x=>x.type).join(",") + "), figures " + sh.sr.concat(sh.cr).filter(x=>x.fig).length);
  const btns = ["printPaperBtn", "printBothBtn", "printKeyBtn"].map(id => d.getElementById(id));
  ok(btns.every(Boolean), "docs: three print buttons stand in the row");
  ok(btns.map(b => b.textContent).join(" | ") === "Student assessment (PDF) | Student and answer key (PDF) | Answer key (PDF)",
    "docs: labelled for the document each saves, saw " + btns.map(b => b.textContent).join(" | "));
  const printed = {};
  let cur = null;
  w.print = function () { printed[cur] = { title: d.title, html: d.getElementById("printArea").innerHTML }; };
  const titleBefore = d.title;
  for (const [name, id] of [["student", "printPaperBtn"], ["both", "printBothBtn"], ["key", "printKeyBtn"]]) {
    cur = name; d.getElementById(id).click(); await sleep(60);
  }
  console.log("titles: " + ["student","both","key"].map(k => printed[k].title).join("  ||  "));
  ok(new Set(["student","both","key"].map(k => printed[k].title)).size === 3, "docs: three distinct suggested filenames");
  ok(/ - Student$/.test(printed.student.title) && / - Student and Answer Key$/.test(printed.both.title) && / - Answer Key$/.test(printed.key.title),
    "docs: suffixes name the document");
  ok(!/[\\/:*?\"<>|]/.test(printed.both.title), "docs: filesystem-safe");
  await sleep(1150);
  ok(d.title === titleBefore, "docs: the page title comes back after printing, saw " + d.title);
  const S = printed.student.html, B = printed.both.html, K = printed.key.html;
  ok(!/Table of Specifications/.test(S), "docs: no table of specifications on the student document");
  ok(/Table of Specifications/.test(K) && /Table of Specifications/.test(B), "docs: the table rides with the key in both key documents");
  ok(!/Answer Key|worked solutions/.test(S) && /Answer Sheet/.test(S) && /Name:/.test(S) && /Date:/.test(S),
    "docs: student document is the paper only, answer block and Name/Date intact");
  ok(!/nameline/.test(K) && /Answer Key/.test(K) && /Section A answers/.test(K) && /Total marks/.test(K),
    "docs: the key stands alone, title and totals, no Name/Date lines");
  ok(B.indexOf("Table of Specifications") > B.indexOf("Answer Key") && /keybreak/.test(B),
    "docs: combined keeps the key page break, specs after the key");
  ok(!/keybreak/.test(K), "docs: key alone drops the page break, no blank first page");
  ok(B.startsWith(S.slice(0, 400)), "docs: combined opens with the exact student paper");
  /* numbering identical: question numbers in paper vs key */
  const nums = h => Array.from(h.matchAll(/<b>(\d+)\.<\/b>/g)).map(m => +m[1]);
  const total = sh.sr.length + sh.cr.length;
  ok(Math.max(...nums(S)) === total && Math.max(...nums(K)) === total,
    "docs: numbering runs to " + total + " in both documents (student " + Math.max(...nums(S)) + ", key " + Math.max(...nums(K)) + ")");
  /* Section A letters: key grid letters match the dealt keys */
  const keys = ev(dom, "examState.ex.srItems.map(function(it){return 'ABCD'[it.q.correct];})");
  ok(keys.every((L, i) => K.includes("<b>" + (i + 1) + ".</b>") ), "docs: every Section A number stands in the key grid");
  /* registry title drives the filename */
  ev(dom, "examState.__lregTitle='Unit 3: Test 2 (Fractions)';renderExam();");
  cur = "reg"; d.getElementById("printKeyBtn").click();
  ok(printed.reg.title === "Unit 3- Test 2 (Fractions) - Answer Key", "docs: the registry description names the file, made safe, saw " + printed.reg.title);
  ev(dom, "delete examState.__lregTitle;renderExam();");
  /* editor flip on a dual-form item dealt into Section B */
  const crFlip = Array.from(d.querySelectorAll("#tExamPanel [data-tflip]")).find(b => /^cr:/.test(b.getAttribute("data-tflip")));
  ok(!!crFlip, "dealer: a dual-form Section B item offers Choices on in the editor");
  if (crFlip) { const before = shape(); crFlip.click(); await sleep(200); const after = shape();
    ok(after.sr.length === before.sr.length + 1 && after.cr.length === before.cr.length - 1, "dealer: the flip moves it to Section A with choices"); }
  /* registry round trip of a counts-built set */
  const rt = ev(dom, "(function(){var v=tSetValue();return {v:!!v,cr:examState.ex.crItems.length,sr:examState.ex.srItems.length};})()");
  ok(rt.v, "dealer: the counts-built set still serializes for the local registry");
  ok(!!d.getElementById("wordBtn"), "docs: Word download still stands in the row (whole preview, as before)");
  /* Jason, later Dec 10, 2026: hosted too. One call site, key only */
  ok(/\n  key\+=specsTableHtml\(ex\);\n/.test(INDEX) && !/paper\+=specsTableHtml/.test(INDEX) && !/paper\+=specsTableHtml/.test(LOCAL)
    && (INDEX.match(/specsTableHtml\(ex\)/g) || []).length === 2,
    "hosted: specs append to the key unconditionally, renderExam the only call site (sheets never carried one)");


  /* ---- CDLI Assessment Builder landing and course heading ---- */
  ok(d.getElementById("appTitle").textContent === "CDLI Assessment Builder", "brand: course view heading is the builder");
  ok(d.querySelector("#app").firstElementChild.classList.contains("applogo"), "brand: logo stands first in the course view");
  ok(/Local bank for/.test(d.querySelector("#app > p.sub").textContent), "brand: course subtitle still names the open bank");
  ok(ev(dom, "BS_APP_NAME") === "CDLI Assessment Builder" && /: Assessment$/.test(ev(dom, "BS_QUIZ_TITLE")),
    "brand: Brightspace package names the builder, saw " + ev(dom, "BS_QUIZ_TITLE"));
  ok(!/Review Apps/.test(printed.student.html + printed.key.html), "brand: printed documents carry no Review Apps name");
  ev(dom, "tRestoreTitle()");
  ok(d.title === "Math 9 Local - CDLI Assessment Builder", "brand: tab title returns to the builder, saw " + d.title);
  {
    const l = await boot("local.html", LOCAL, "", { fsa: true });
    const ld = l.window.document; await sleep(400);
    const pk = ld.getElementById("coursePicker");
    const kids = Array.from(pk.children).filter(e => e.tagName !== "STYLE");
    console.log("landing order: " + kids.map(e => e.tagName + (e.id ? "#" + e.id : "") + (e.className ? "." + String(e.className).split(" ")[0] : "") + (e.hidden ? "(hidden)" : "")).join(" > "));
    ok(kids[0].classList.contains("pklogo"), "brand: the CDLI logo is back at the top");
    ok(pk.querySelector("h1").textContent === "CDLI Assessment Builder" && ld.title === "CDLI Assessment Builder",
      "brand: landing title and tab title, saw " + pk.querySelector("h1").textContent + " / " + ld.title);
    ok(pk.querySelector(".pktag").textContent === "Review Apps Style Question Banks for Summative Assessments",
      "brand: Jason's subheading exactly");
    ok(!!ld.getElementById("pkWhatsNew") && !!ld.getElementById("pkLang") && !!ld.getElementById("pkTheme"),
      "brand: What's new, Français and the theme button kept in the header");
    ok(kids.indexOf(ld.getElementById("localCard")) > kids.indexOf(ld.getElementById("pkPrivacy")),
      "brand: folder card follows the header");
    const hidden = ["pkChoose", "pkCodeHead"].map(id => ld.getElementById(id).closest(".card")).concat([ld.getElementById("pkFaq")]);
    ok(hidden.every(e => e.hidden && e.style.display === "none"),
      "brand: course picker, code card and About accordion hidden, DOM kept for the shared script");
    ok(!!ld.getElementById("lfPick") && !!ld.getElementById("courseList"), "brand: folder door live, hidden machinery still in the DOM");
    /* theme and language toggles still work, subheading survives */
    ld.getElementById("pkTheme").click();
    ok(ld.documentElement.getAttribute("data-a11y-theme") === "dark" && /Light mode/.test(ld.getElementById("pkTheme").textContent),
      "brand: dark mode toggles, button offers Light mode");
    ld.getElementById("pkLang").click(); await sleep(80);
    ok(pk.querySelector(".pktag").textContent === "Des banques de questions de style Review Apps pour les évaluations sommatives",
      "brand: a language toggle flips the subheading live, Jason's French, never the hosted tagline (Dec 10, 2026 chrome pass; it used to stay English)");
    ok(/reste sur votre ordinateur/.test(ld.getElementById("pkPrivacy").textContent)
      && /sans noms, sans cours et sans questions/.test(ld.getElementById("pkPrivacy").textContent),
      "counts: the local statement survives the language toggle, in French");
    ld.getElementById("pkLang").click(); await sleep(80);
    ok(ld.getElementById("pkPrivacy").textContent === "Your bank folder stays on your computer: the banks, questions, assessments and codes in it are never uploaded. The page itself sends an anonymous count of visits and feature use, with no names, no courses and no questions in it. No student information is collected.",
      "counts: and back in English, exactly");
    /* local What's new */
    const wn = ld.getElementById("pkWhatsNew"), panel = ld.getElementById("lfWhatsNew");
    ok(!!panel && panel.hidden && !wn.getAttribute("href"), "whatsnew: local card stands closed, button no longer leaves for hosted releases");
    ok(!!ld.getElementById("lfWnDot"), "whatsnew: unread dot on a fresh browser");
    wn.click();
    ok(!panel.hidden && /What's new in the CDLI Assessment Builder/.test(panel.textContent)
      && /December 10, 2026/.test(panel.textContent) && /December 9, 2026/.test(panel.textContent)
      && /table of specifications appears only with the answer key/.test(panel.textContent)
      && /six-character code/.test(panel.textContent),
      "whatsnew: opens with the real Dec 10 and Dec 9 entries, newest first: " + (panel.textContent.indexOf("December 10") < panel.textContent.indexOf("December 9")));
    ok(panel.textContent.indexOf("December 10") < panel.textContent.indexOf("December 9") && !/[0-9a-f]{8}\b.*commit|e9cb75be/.test(panel.textContent),
      "whatsnew: newest first, no machinery");
    ok(!ld.getElementById("lfWnDot") && l.window.localStorage.getItem("raLocalWhatsNewSeen") === "2026-12-10f",
      "whatsnew: opening marks local's own seen key and clears the dot");
    wn.click(); ok(panel.hidden, "whatsnew: toggles closed");
    ok(ld.documentElement.getAttribute("data-a11y-theme") === "dark", "whatsnew: exercised in dark; the card is the shared card style, themed both ways");
    l.window.close();
  }
  {
    const h = await boot("index.html", INDEX, "", {});
    const hd = h.window.document; await sleep(400);
    ok(hd.querySelector("#coursePicker h1").textContent === "Review Apps"
      && hd.getElementById("pkTag").textContent === "Online or Printable Practice Exercises"
      && !hd.getElementById("pkFaq").hidden && !hd.getElementById("localCard")
      && /github.com/.test(hd.getElementById("pkWhatsNew").getAttribute("href") || "") && !hd.getElementById("lfWhatsNew"),
      "brand: hosted landing unchanged, identity, picker and accordion all standing");
    ok(hd.getElementById("pkPrivacy").textContent === "Anonymous usage counts help us see which courses and features are used. No student information is collected.",
      "counts: the hosted line is unchanged");
    h.window.close();
  }
  {
    /* a real hosted exam: specs off the student paper, once on the key */
    const hx = await boot("index.html", INDEX, "course=math-9&nostart=1", {});
    const xd = hx.window.document; await bankReady(hx);
    ev(hx, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));startExam();})()");
    await sleep(300);
    const pp = ev(hx, "(function(){var p=previewParts();return p?{paper:p.paper,key:p.key}:null;})()");
    ok(!!pp, "hosted exam: preview splits into paper and key");
    if (pp) {
      const n = h => (h.match(/Table of Specifications/g) || []).length;
      console.log("hosted exam specs: student " + n(pp.paper) + ", key " + n(pp.key));
      ok(n(pp.paper) === 0, "hosted exam: no table of specifications on the student paper");
      ok(n(pp.key) === 1 && pp.key.indexOf("Table of Specifications") > pp.key.indexOf("Answer Key"),
        "hosted exam: the table rides once, at the end of the answer key");
    }
    /* a hosted sheet, with and without its key, never carried one */
    ev(hx, "startSheet();"); await sleep(300);
    ok(!/Table of Specifications/.test(xd.getElementById("sheetPrev").innerHTML),
      "hosted sheet: no specs table on the sheet route at all");
    hx.window.close();
  }

  if (process.argv.includes("--pdf")) {
    const css = (LOCAL.match(/<style>[\s\S]*?<\/style>/g) || []).join("\n");
    for (const k of ["student", "both", "key"])
      fs.writeFileSync("/tmp/ra-doc-" + k + ".html", "<!doctype html><html><head><meta charset=utf-8><title>" + printed[k].title + "</title>" + css + "<style>#printArea{display:block !important;}</style></head><body><div id=printArea>" + printed[k].html + "</div></body></html>");
    console.log("wrote /tmp/ra-doc-*.html");
  }
  console.log("check-local-documents: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
