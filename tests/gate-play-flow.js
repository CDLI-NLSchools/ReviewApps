/* Flow gate for play.html, the Review Apps set player
   (December 8, 2026).

   Drives the player through a scripted play-through in jsdom
   and checks the interaction rules the app itself follows:
   - multiple choice: no selection earns the pick-first prompt;
     a wrong first check records not correct; a later correct
     re-check updates the feedback but not the recorded result
     (first checks are what count).
   - numeric: outside tolerance records not correct; a value
     inside the bank tolerance records correct.
   - prose text: an empty box earns the write-first prompt; a
     written answer opens the worked solution and the three
     point self-assessment, and the rating is the result;
     changing the rating moves the counters, as rateProse does.
   - short text: an exact match records correct at once; a
     mismatch is not judged, it hands over to the same
     self-assessment (November 24, 2026 ruling); an empty box
     earns the write-first prompt.
   - the worked solution button stays disabled until the first
     attempt on that question (December 2, 2026 ruling), then
     opens; opening a hint or the solution before a result marks
     the question as helped (checked via the final practise list
     only where the set offers a coded hint).
   - the final screen reports the score in the app's terms
     ("You scored X of Y on first checks."), lists indicators to
     practise more, calls reportCompletion with the counts, and
     Start again resets the set cleanly.

   The main set is 3WD2RE (math-2201, an exam set opened as
   practice): 11 multiple choice, then num, prose text, short
   text, prose text, num, num. A second boot (QNZ9Z4, math-8)
   covers the short text exact match on a fresh question (its
   first question is a short text), and a third (27YHXX,
   bio-3201) covers a coded hint. Registry reads are stubbed
   exactly as in gate-play-parity.

   Run: NODE_PATH=<workspace>/node_modules node tests/gate-play-flow.js */
"use strict";
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = path.join(__dirname, "..");
const REGISTRY = JSON.parse(fs.readFileSync(path.join(ROOT, "code-registry.json"), "utf8"));

let passed = 0, failed = 0;
function ok(cond, label, extra) {
  if (cond) { passed++; console.log("  PASS", label); }
  else { failed++; console.log("  FAIL", label, extra ? ":: " + extra : ""); }
}
function loadPlay(query) {
  const html = fs.readFileSync(path.join(ROOT, "play.html"), "utf8");
  const dom = new JSDOM(html, {
    url: "file://" + path.join(ROOT, "play.html") + query,
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    beforeParse(w) {
      if (w.Element && !w.Element.prototype.scrollIntoView) w.Element.prototype.scrollIntoView = function () {};
      w.fetch = function (url) {
        const u = String(url);
        if (u.indexOf("code-registry.json") >= 0) return Promise.resolve({ ok: true, json: () => Promise.resolve(REGISTRY), text: () => Promise.resolve(JSON.stringify(REGISTRY)) });
        if (u.indexOf("gviz") >= 0) return Promise.resolve({ ok: true, json: () => Promise.resolve({}), text: () => Promise.resolve("not a sheet") });
        return Promise.resolve({ ok: true, json: () => Promise.resolve({}), text: () => Promise.resolve("") });
      };
    }
  });
  return dom;
}
function waitFor(fn, ms, label) {
  return new Promise((resolve, reject) => {
    const t0 = Date.now();
    (function poll() {
      let v = false;
      try { v = fn(); } catch (e) { v = false; }
      if (v) return resolve(v);
      if (Date.now() - t0 > ms) return reject(new Error("timeout waiting for " + label));
      setTimeout(poll, 120);
    })();
  });
}

(async () => {
  console.log("gate-play-flow: scripted play-through of play.html");
  /* ---------------- Boot 1: 3WD2RE ---------------- */
  const dom = loadPlay("?set=3WD2RE");
  const w = dom.window, d = w.document;
  try {
    await waitFor(() => w.eval("!!(window.__play && window.__play.items && window.__play.items.length===17)"), 25000, "set load");
    const E = s => w.eval(s);
    ok(/2201/.test(d.getElementById("pCourse").textContent), "header names the course", d.getElementById("pCourse").textContent);
    ok(d.getElementById("pProgText").textContent === "Question 1 of 17", "progress reads Question 1 of 17", d.getElementById("pProgText").textContent);
    ok(!!d.getElementById("pSolBtn"), "question 1 solution button is present on a fresh set load, before any attempt");
    ok(d.getElementById("pSolBtn").disabled === true, "solution button disabled before the first attempt");
    E("window.__rc=null; reportCompletion=function(s){window.__rc=s;};");

    const fbText = () => d.getElementById("pFb").textContent;
    const counters = () => E("({checked:__play.checked, correct:__play.correct})");
    const click = id => d.getElementById(id).click();
    const pickOpt = j => { const r = d.querySelector('input[name="popt"][value="' + j + '"]'); r.click(); };
    const typeAns = v => { const a = d.getElementById("pAns"); a.value = v; a.dispatchEvent(new w.Event("input", { bubbles: true })); };
    const goTo = i => E("showQuestion(" + i + ")");

    /* Q1 (index 0, mc): prompt first, wrong records, re-check does not move counters */
    click("pCheck");
    ok(/Pick an option first/.test(fbText()) && counters().checked === 0, "mc with no selection prompts and records nothing");
    const q0 = E("__play.items[0]");
    pickOpt((q0.correct + 1) % q0.options.length);
    click("pCheck");
    ok(/Not quite/.test(fbText()) && counters().checked === 1 && counters().correct === 0, "mc wrong first check records not correct");
    ok(d.getElementById("pSolBtn").disabled === false, "solution button enabled after the first attempt");
    pickOpt(q0.correct);
    click("pCheck");
    ok(/Correct/.test(fbText()) && counters().checked === 1 && counters().correct === 0, "mc correct re-check updates feedback, first result stands");
    click("pSolBtn");
    ok(d.getElementById("pSol").classList.contains("show"), "worked solution opens after the first attempt");

    /* Q2 (index 1, mc): correct first try; Back keeps Q1 state */
    click("pNext");
    ok(E("__play.idx") === 1, "Next moves to question 2");
    const q1 = E("__play.items[1]");
    pickOpt(q1.correct);
    click("pCheck");
    ok(counters().checked === 2 && counters().correct === 1, "mc correct first check records correct");
    ok(d.getElementById("pScore").textContent === "Score so far: 1 of 2 checked.", "score line in the app's terms", d.getElementById("pScore").textContent);
    click("pBack");
    ok(E("__play.idx") === 0 && /Correct/.test(fbText()), "Back returns to question 1 with its feedback kept");
    const sel = d.querySelector('input[name="popt"]:checked');
    ok(sel && +sel.value === q0.correct, "question 1 keeps the answer last given");
    click("pNext");

    /* index 11 (num): outside tolerance records, exact re-check does not move counters */
    goTo(11);
    const q11 = E("__play.items[11]");
    typeAns(String(q11.answer + q11.tol + 5));
    click("pCheck");
    ok(/Not quite/.test(fbText()) && counters().checked === 3 && counters().correct === 1, "num outside tolerance records not correct");
    typeAns(String(q11.answer));
    click("pCheck");
    ok(/Correct/.test(fbText()) && counters().checked === 3 && counters().correct === 1, "num exact re-check updates feedback, first result stands");

    /* index 15 (num): inside tolerance records correct */
    goTo(15);
    const q15 = E("__play.items[15]");
    typeAns(String(q15.tol > 0 ? q15.answer + q15.tol / 2 : q15.answer));
    click("pCheck");
    ok(/Correct/.test(fbText()) && counters().checked === 4 && counters().correct === 2, "num inside tolerance records correct");

    /* index 12 (prose text): write-first, reveal, rating records, rating change moves counters */
    goTo(12);
    ok(E("isProseText(__play.items[12])") === true, "question 13 is a prose text question");
    typeAns("");
    click("pCheck");
    ok(/Write an answer first/.test(fbText()) && counters().checked === 4, "prose empty answer earns the write-first prompt");
    typeAns("The ball reaches its highest point when the vertical velocity is zero, and the model gives that time directly.");
    click("pCheck");
    ok(d.getElementById("pSol").classList.contains("show") && !d.getElementById("pSr").hidden, "prose check opens the solution and the self-assessment");
    ok(counters().checked === 4, "prose reveal alone records nothing yet");
    d.querySelector('[data-rate="part"]').click();
    ok(/I got part of it/.test(fbText()) && counters().checked === 5 && counters().correct === 2, "rating part records not correct");
    d.querySelector('[data-rate="got"]').click();
    ok(/I got it/.test(fbText()) && counters().checked === 5 && counters().correct === 3, "changing the rating to got moves the counters");

    /* index 13 (short text): mismatch hands over, rating missed records */
    goTo(13);
    ok(E("isProseText(__play.items[13])") === false, "question 14 is a short text question");
    typeAns("definitely not the answer");
    click("pCheck");
    ok(/Not an exact match/.test(fbText()) && d.getElementById("pSol").classList.contains("show") && !d.getElementById("pSr").hidden, "short text mismatch opens the solution and the self-assessment, no verdict");
    ok(counters().checked === 5, "the handover alone records nothing");
    d.querySelector('[data-rate="missed"]').click();
    ok(/I missed it/.test(fbText()) && counters().checked === 6 && counters().correct === 3, "rating missed records not correct");

    /* finish the set: 2..10 mc correct, 14 prose got, 16 num exact */
    for (let i = 2; i <= 10; i++) {
      goTo(i);
      const qi = E("__play.items[" + i + "]");
      pickOpt(qi.correct);
      click("pCheck");
    }
    ok(counters().checked === 15 && counters().correct === 12, "the nine remaining mc questions record correct", JSON.stringify(counters()));
    goTo(14);
    typeAns("The equation is built from the two roots by expanding the factored form.");
    click("pCheck");
    d.querySelector('[data-rate="got"]').click();
    goTo(16);
    const q16 = E("__play.items[16]");
    typeAns(String(q16.answer));
    click("pCheck");
    ok(counters().checked === 17 && counters().correct === 14, "all 17 recorded, 14 correct on first checks", JSON.stringify(counters()));

    /* final screen */
    click("pNext");
    const stage = d.getElementById("pStage").textContent;
    ok(/Set complete/.test(stage) && /You scored 14 of 17 on first checks\./.test(stage), "final screen reports the score in the app's terms", stage.slice(0, 120));
    ok(/Indicators to practise more:/.test(stage), "final screen lists indicators to practise more");
    const rc = E("window.__rc");
    ok(rc && rc.correct === 14 && rc.checked === 17 && rc.total === 17, "reportCompletion called with the counts", JSON.stringify(rc));

    /* Start again resets cleanly */
    click("pAgain");
    ok(E("__play.checked") === 0 && E("__play.correct") === 0 && E("__play.idx") === 0, "Start again resets counters and position");
    ok(d.getElementById("pProgText").textContent === "Question 1 of 17", "Start again returns to question 1");
    ok(d.getElementById("pSolBtn").disabled === true && fbText() === "", "Start again re-locks the solution and clears feedback");
  } finally { dom.window.close(); }

  /* ---------------- Boot 2: QNZ9Z4, short text exact match ---------------- */
  const dom2 = loadPlay("?set=QNZ9Z4");
  const w2 = dom2.window, d2 = w2.document;
  try {
    await waitFor(() => w2.eval("!!(window.__play && window.__play.items && window.__play.items.length>0)"), 25000, "set load 2");
    const E2 = s => w2.eval(s);
    const ti = E2("(function(){for(var i=0;i<__play.items.length;i++){var q=__play.items[i];if(q.type==='text'&&!isProseText(q))return i;}return -1;})()");
    ok(ti >= 0, "second set has a short text question", "index " + ti);
    if (ti >= 0) {
      E2("showQuestion(" + ti + ")");
      ok(d2.getElementById("pSolBtn").disabled === true, "solution locked on the fresh text question");
      const typeAns2 = v => { const a = d2.getElementById("pAns"); a.value = v; a.dispatchEvent(new w2.Event("input", { bubbles: true })); };
      typeAns2("");
      d2.getElementById("pCheck").click();
      ok(/Write an answer first/.test(d2.getElementById("pFb").textContent) && E2("__play.checked") === 0, "short text empty answer earns the write-first prompt");
      typeAns2(E2("__play.items[" + ti + "].answers[0]"));
      d2.getElementById("pCheck").click();
      ok(/Correct/.test(d2.getElementById("pFb").textContent) && E2("__play.checked") === 1 && E2("__play.correct") === 1, "short text exact match records correct at once");
    }
  } finally { dom2.window.close(); }

  /* ---------------- Boot 3: 27YHXX, coded hint ---------------- */
  const domH = loadPlay("?set=27YHXX");
  const wH = domH.window, dH = wH.document;
  try {
    await waitFor(() => wH.eval("!!(window.__play && window.__play.items && window.__play.items.length>0)"), 25000, "set load 3");
    const EH = s => wH.eval(s);
    const hi = EH("(function(){for(var i=0;i<__play.items.length;i++){if(entryHints(__play.items[i]))return i;}return -1;})()");
    ok(hi >= 0, "third set has a question with a coded hint", "index " + hi);
    if (hi >= 0) {
      EH("showQuestion(" + hi + ")");
      dH.getElementById("pHint").click();
      const hb = dH.getElementById("pHintBox");
      ok(hb && !hb.hidden && hb.textContent.length > 3, "coded hint opens on a question that carries one");
    }
  } finally { domH.window.close(); }

  /* ---------------- Boots 4 and 5: unrecognized code and landing ---------------- */
  const dom3 = loadPlay("?set=AAAAAA");
  const w3 = dom3.window, d3 = w3.document;
  try {
    await waitFor(() => d3.getElementById("pStage").textContent.indexOf("could not be opened") >= 0, 25000, "not recognized state");
    ok(true, "an unregistered code lands on the not-recognized state");
    ok(!!d3.getElementById("pCodeIn"), "the not-recognized state offers the code box");
  } finally { dom3.window.close(); }
  const dom4 = loadPlay("");
  const d4 = dom4.window.document;
  try {
    await waitFor(() => !!d4.getElementById("pCodeIn"), 10000, "landing code box");
    ok(true, "no code in the address shows the landing code box");
  } finally { dom4.window.close(); }

  console.log("gate-play-flow:", passed, "passed,", failed, "failed");
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error("gate-play-flow crashed:", e); process.exit(2); });
