#!/usr/bin/env node
/* Practice or sheet, one loaded set either view (Jason, Dec 16,
   2026): view=online and view=sheet on a codeopen address or a
   direct set address render the same frozen questions in the
   same order, the default with no choice is unchanged, the
   loaded-set bar offers both views in both directions, the
   sheet prints under the opened code with no mint, and every
   My Sets row offers Online practice and Sheet for its code
   (a test or exam row keeps Print or edit beside them).
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-view-switch.js */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
let pass = 0, fail = 0;
function ok(c, n) { if (c) { pass++; } else { fail++; console.log("FAIL: " + n); } }
const sleep = ms => new Promise(r => setTimeout(r, ms));
function makeStorage(seed) {
  const m = Object.assign({}, seed || {});
  return { _m: m, getItem: k => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; },
    clear: () => { Object.keys(m).forEach(k => delete m[k]); } };
}
/* The registry snapshot the cold codeopen fetch reads, filled in
   once a set address exists to register under a code. */
let snapshotCodes = {};
function boot(qs, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const vc = new VirtualConsole();
    const dom = new JSDOM(INDEX, {
      url: "file://" + ROOT + "/index.html" + (qs ? (qs.charAt(0) === "#" ? qs : "?" + qs) : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const sess = makeStorage(), loc = makeStorage(opts.seed || {});
        if (opts.lang) loc.setItem("app-lang-v1", opts.lang);
        if (opts.payload) sess.setItem("raCodePayload", JSON.stringify(opts.payload));
        Object.defineProperty(w, "sessionStorage", { value: sess, configurable: true });
        Object.defineProperty(w, "localStorage", { value: loc, configurable: true });
        w.__mints = [];
        w.fetch = function (url, o) {
          const u = String(url);
          if (u.indexOf("1FAIpQLScAk1PB72xGr") >= 0) w.__mints.push(String((o && o.body) || ""));
          if (u.indexOf("code-registry.json") >= 0)
            return Promise.resolve({ ok: true, json: () => Promise.resolve({ codes: snapshotCodes }) });
          return Promise.reject(new Error("fetch stubbed"));
        };
        w.confirm = function () { return true; };
        w.print = function () {};
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      }
    });
    setTimeout(() => resolve(dom), 2200);
  });
}
const ev = (dom, c) => dom.window.eval(c);
async function bankReady(dom) {
  for (let i = 0; i < 100; i++) {
    try { if (ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0")) return true; } catch (e) {}
    await sleep(60);
  }
  return false;
}
/* The jsdom dispatch race the other gates document: a page that
   landed nothing re-runs the boot dispatch, view choice and bar
   included. A page that landed is left exactly as it booted. */
async function settle(dom) {
  await bankReady(dom);
  try {
    ev(dom, `(function(){
      var p = new URLSearchParams(window.__QPAYLOAD || location.search);
      if (!window.__COURSE) return;
      var landed = false;
      try { landed = ((typeof current !== 'undefined' && current && current.length > 0 && document.getElementById('againBtn'))
        || (typeof examState !== 'undefined' && examState && examState.ex && document.getElementById('printPaperBtn'))
        || (typeof sheetState !== 'undefined' && sheetState && sheetState.items && sheetState.items.length > 0 && document.getElementById('printBtn'))); } catch (e) {}
      if (landed) { tCodeTeacherBar(); return; }
      applyURL();
      try { if (typeof unitCheckboxes === "function") unitCheckboxes(); if (typeof renderIndicators === "function") renderIndicators(); } catch (e) {}
      if (p.get('set')) { if (tRebuildFromURL()) { tNoteOpenedSet(tOpenedCodeHere()); tCodeTeacherBar(); } return; }
      if (!(p.get('unit') || p.get('preset') || p.get('indicator'))) return;
      var m = p.get('mode');
      if (tViewChoice() === 'sheet' && p.get('seed')) startSheet();
      else if (m === 'sheet' || m === 'worksheet') startSheet();
      else if (m === 'exam') startExam();
      else startOnline();
      tCodeTeacherBar();
    })()`);
  } catch (e) { console.log("settle: " + e.message); }
  await sleep(200);
}
const ids = (dom, expr) => JSON.parse(ev(dom, "JSON.stringify(" + expr + ")"));
const onlineIds = dom => ids(dom, "current.map(function(q){return q._entry.id;})");
const sheetIds = dom => ids(dom, "sheetState.items.map(function(q){return q._entry.id;})");
const examIds = dom => ids(dom, "examState.ex.srItems.concat(examState.ex.crItems).map(function(it){return it.q._entry.id;})");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const codeShown = dom => {
  const c = dom.window.document.querySelector("#sheetPrev .codebox .code");
  return c ? c.textContent.replace(/\s+/g, "") : "";
};
const barLink = (dom, attr) => dom.window.document.querySelector(".codeteach a[" + attr + "]");

/* A teacher set's student address and its question order, as the
   registry would hold the address. */
async function makeSet(kind) {
  const dom = await boot("course=math-9&teacher=1&nostart=1");
  await bankReady(dom);
  if (kind === "online") ev(dom, "setPreset([1]); startOnline();");
  else if (kind === "sheet") ev(dom, "setPreset([1]); startSheet();");
  else ev(dom, "setPreset(Object.keys(UNITS).map(Number)); startExam();");
  await sleep(200);
  const q = ev(dom, "tShareURL(false).split('?')[1]");
  const order = kind === "online" ? onlineIds(dom) : kind === "sheet" ? sheetIds(dom) : examIds(dom);
  dom.window.close();
  return { q, order };
}

(async () => {
  /* ---- a practice-valued set, both views, one order ---- */
  const pset = await makeSet("online");
  ok(pset.order.length >= 5, "practice set made (" + pset.order.length + " questions)");
  snapshotCodes = { ABCDEF: pset.q };

  let dom = await boot(pset.q);
  await settle(dom);
  ok(same(onlineIds(dom), pset.order), "default direct practice link: practice view, frozen order");
  ok(!dom.window.document.querySelector(".codeteach"),
    "default direct student practice link: no switch bar advertised");
  dom.window.close();

  dom = await boot(pset.q + "&view=sheet&teacher=1&ocode=ABCDEF");
  await settle(dom);
  ok(same(sheetIds(dom), pset.order), "view=sheet on a practice set: sheet view, identical ids in identical order");
  ok(codeShown(dom) === "ABCDEF" && dom.window.__mints.length === 0,
    "view=sheet: prints under the opened code, nothing minted (shown " + codeShown(dom) + ")");
  ok(!!barLink(dom, "data-view-online") && !barLink(dom, "data-view-sheet"),
    "sheet view bar: Online practice is the link, Sheet is current");
  const onlineHref = barLink(dom, "data-view-online").getAttribute("href");
  ok(/[?&]view=online(&|$)/.test(onlineHref) && /[?&]teacher=1(&|$)/.test(onlineHref),
    "sheet view bar: the online link keeps the teacher view (" + onlineHref + ")");
  dom.window.close();

  dom = await boot(onlineHref.split("?")[1]);
  await settle(dom);
  ok(same(onlineIds(dom), pset.order), "following the bar back: practice view, identical order");
  ok(!!barLink(dom, "data-view-sheet"), "practice view bar: Sheet is offered again");
  dom.window.close();

  /* Code arrival, the student front door, then the sheet link. */
  const arrival = pset.q + "&via=code";
  dom = await boot(arrival, { payload: { code: "ABCDEF", q: arrival } });
  await settle(dom);
  ok(same(onlineIds(dom), pset.order), "code arrival default: practice view, frozen order");
  const sheetLink = barLink(dom, "data-view-sheet");
  ok(!!sheetLink && /Sheet \(teacher: print or edit\)/.test(sheetLink.textContent),
    "code arrival bar: the sheet link is labelled as the teacher route");
  const sheetHref = sheetLink ? sheetLink.getAttribute("href") : "";
  ok(/[?&]view=sheet(&|$)/.test(sheetHref) && /[?&]teacher=1(&|$)/.test(sheetHref)
    && /[?&]ocode=ABCDEF(&|$)/.test(sheetHref) && /[?&]set=/.test(sheetHref),
    "code arrival bar: the sheet link carries view, teacher, opened code and the frozen set");
  dom.window.close();

  dom = await boot(sheetHref.split("?")[1]);
  await settle(dom);
  ok(same(sheetIds(dom), pset.order) && codeShown(dom) === "ABCDEF" && dom.window.__mints.length === 0,
    "following the sheet link: same order, opened code on the paper, no mint");
  dom.window.close();

  /* Cold codeopen, both choices and the default, through the
     registry snapshot fetch. */
  for (const [qs, view] of [
    ["course=math-9&codeopen=ABCDEF", "online"],
    ["course=math-9&codeopen=ABCDEF&view=online", "online"],
    ["course=math-9&codeopen=ABCDEF&view=sheet&teacher=1&ocode=ABCDEF", "sheet"]
  ]) {
    dom = await boot(qs);
    await settle(dom);
    const got = view === "sheet" ? sheetIds(dom) : onlineIds(dom);
    ok(same(got, pset.order), "cold codeopen " + qs.split("&").slice(1).join("&") + ": " + view + " view, identical order");
    if (view === "sheet")
      ok(codeShown(dom) === "ABCDEF" && dom.window.__mints.length === 0,
        "cold codeopen sheet: opened code on the paper, no mint");
    dom.window.close();
  }

  /* ---- a sheet-valued set, both views ---- */
  const sset = await makeSet("sheet");
  dom = await boot(sset.q);
  await settle(dom);
  ok(same(sheetIds(dom), sset.order), "default sheet link: sheet view, frozen order (no re-sort)");
  ok(!!barLink(dom, "data-view-online"), "sheet landing bar: Online practice offered");
  dom.window.close();
  dom = await boot(sset.q + "&view=online");
  await settle(dom);
  ok(same(onlineIds(dom), sset.order), "view=online on a sheet set: practice view, identical order");
  dom.window.close();

  /* ---- an exam-valued set: sheet flattens, paper route stays ---- */
  const eset = await makeSet("exam");
  dom = await boot(eset.q + "&view=sheet&teacher=1&ocode=GHJKMN");
  await settle(dom);
  ok(same(sheetIds(dom), eset.order), "view=sheet on an exam set: sheet view, sections flattened in order");
  ok(codeShown(dom) === "GHJKMN" && dom.window.__mints.length === 0,
    "exam set as sheet: prints under the opened code, no mint");
  ok(!!barLink(dom, "data-teacher-paper"), "exam set as sheet: the exam paper route stands beside the switch");
  dom.window.close();
  dom = await boot(eset.q + "&teacher=1");
  await settle(dom);
  ok(same(examIds(dom), eset.order), "default exam link: exam paper, frozen order");
  ok(!!barLink(dom, "data-view-online") && !!barLink(dom, "data-view-sheet"),
    "exam paper bar: both views offered");
  dom.window.close();

  /* ---- My Sets rows ---- */
  const entry = (over) => Object.assign({
    code: "ABC234", course: "math-9", kind: "online", units: [1], indicators: [],
    preset: null, testSel: null, count: 8, marks: null, seeded: false, teacherCode: false,
    origin: "made", name: "", description: "", notes: "", sharedBy: [],
    firstSeen: "2026-12-01T12:00:00.000Z", lastUsed: "2026-12-10T12:00:00.000Z", failedOpen: null
  }, over || {});
  const store = JSON.stringify({ v: 1, shareName: "", nudgeDismissed: false, sets: [
    entry({}),
    entry({ code: "GHJ789", course: "math-3208", kind: "exam", units: [4], count: 20, marks: 50,
      lastUsed: "2026-12-11T12:00:00.000Z" })
  ] });
  dom = await boot("#mySets", { lang: "en", seed: { "ra-my-sets-v1": store } });
  await sleep(400);
  let d = dom.window.document;
  const rowLinks = code => Array.from(d.querySelectorAll('.msrow[data-code="' + code + '"] .msactions a'))
    .map(a => [a.textContent, a.getAttribute("href")]);
  const abc = rowLinks("ABC234"), ghj = rowLinks("GHJ789");
  ok(abc.some(([t, h]) => t === "Online practice" && /course=math-9&codeopen=ABC234&view=online$/.test(h)),
    "row: Online practice points at the code in the online view (" + JSON.stringify(abc) + ")");
  ok(abc.some(([t, h]) => t === "Sheet" && /course=math-9&codeopen=ABC234&view=sheet&teacher=1&ocode=ABC234$/.test(h)),
    "row: Sheet points at the same code in the sheet view, teacher route");
  ok(!abc.some(([t]) => t === "Print or edit"), "row: no duplicate print or edit beside Sheet");
  ok(ghj.some(([t, h]) => t === "Online practice" && /codeopen=GHJ789&view=online$/.test(h))
    && ghj.some(([t, h]) => t === "Sheet" && /codeopen=GHJ789&view=sheet&teacher=1&ocode=GHJ789$/.test(h))
    && ghj.some(([t, h]) => t === "Print or edit" && /codeopen=GHJ789&msedit=1$/.test(h)),
    "exam row: both views plus the paper route (" + JSON.stringify(ghj) + ")");
  dom.window.close();

  dom = await boot("#mySets", { lang: "fr", seed: { "ra-my-sets-v1": store } });
  await sleep(400);
  d = dom.window.document;
  const fr = Array.from(d.querySelectorAll('.msrow[data-code="ABC234"] .msactions a')).map(a => a.textContent);
  ok(fr.indexOf("Pratique en ligne") >= 0 && fr.indexOf("Feuille") >= 0,
    "row in French: Pratique en ligne and Feuille (" + fr.join(", ") + ")");
  dom.window.close();

  console.log("VIEW SWITCH CHECK " + (fail ? "FAIL" : "PASS") + ": " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("VIEW SWITCH CHECK ERROR: " + e.stack); process.exit(1); });
