#!/usr/bin/env node
/* Check this bank, comment registrations, folder README and the
   Dec 10, 2026 Assessment Builder pass:
   node tests/check-local-bankcheck.js
   (NODE_PATH set to the 2204 node_modules)

   1. The picker doors and the README: Return secondary with its
      honest note, Reconnect first and primary when the remembered
      handle arrives late, Choose demoted, Return kept as the
      rescue route when a malformed manifest loads no courses and
      hidden once a folder reads with courses, Reconnect demoted
      after a read. The README offer after a read with no courses,
      a probe-then-write that adds README.txt once, no offer when
      one exists, no overwrite when one arrived since the read,
      and the file-picker route downloading it with honest words.
      Choose bank folder itself, through a mock directory picker:
      the out-of-scope handle bug that made it fail silently.
      The embedded README is local-folder-README.txt byte for byte.
   2. A comment-only hosted-style bank (marks, dual-form and level
      basis in comments, no code maps at all): the registrations
      land, the Choices toggle stands in a real dealt assessment,
      the counts dealer sees the dual-form entry on both sides,
      the checker is clean, the check surface runs end to end and
      copies a plain report, the typed-edit warning and the local
      sheet titles say what they should, the resume banner speaks
      assessment, and a stored online set is never offered at
      local boot.
   3. A deliberately broken bank: a choice count that changes
      between deals and one under two (Jason, Dec 10, 2026: how
      many choices is the bank's own design, so steady true/false,
      three and five choice entries beside them must come back
      with no listing at all), duplicate
      choices, a key among no choices, a throwing generator, a
      fixed entry, an unknown indicator, a wrong registration key,
      2/6 beside the keyed 1/3 as needs-your-eye rather than a
      fault, an empty solution, a NaN answer, a tag in a math
      span, a duplicate id, a bad unit and level.
   4. A conflicting bank: code wins over comments, the conflicts
      are reported, malformed comments (2.5 marks, a banana class)
      register nothing and are listed, an unknown comment id, a
      duplicate comment where the last wins, sibling comments and
      ordinary prose left alone.
   5. A French local course under a French teacher: the check
      surface and the resume banner in French.
   6. Teacher rulings, the folder route end to end (Dec 10, 2026):
      controls on every listing, one question fine and flagged at
      once, an unruled note, autosave to bank-check-rulings.json
      with the other course preserved, the report as a repair
      brief in order, and a rerun where the fine listing folds,
      the flagged stay open and the before picture is said.
   7. A changed generator reopens its rulings unruled, old ruling
      and note shown, a note-only edit keeping the old ruling as
      previous, and the gone listing counted.
   8. The file-picker route: a malformed bridge file warned about,
      backed up dated before the save, browser-only words, the
      rulings and backup downloads, and placed-file precedence.
   9. The French rulings surface and repair brief, bank wording
      verbatim inside it.
   10. Level 3 highlighted for teacher review (Dec 10, 2026): a
      written Level 3 with its basis, a multiple choice Level 3
      with none and the delivered-item note, enrichment marked
      and outside the breakdown, prior-knowledge Level 3 counted
      but never highlighted, a bank claiming 40 percent Level 3
      obvious in the summary, missing Level 1 and 2 bases as one
      quiet count, a fine ruling folding on the rerun, and the
      French surface. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const README = fs.readFileSync(ROOT + "/local-folder-README.txt", "utf8");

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
function boot(qs, opts) {
  opts = opts || {};
  return new Promise((resolve) => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on("jsdomError", (e) => errors.push(String((e.detail && e.detail.message) || e.message || e)));
    const dom = new JSDOM(LOCAL, {
      url: "file://" + ROOT + "/local.html" + (qs ? "?" + qs : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        const _loc = makeStorage();
        if (opts.lang) _loc.setItem("app-lang-v1", opts.lang);
        Object.defineProperty(w, "localStorage", { value: _loc, configurable: true });
        w.__sess = store;
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed in harness")); };
        w.__clipWrites = [];
        try {
          Object.defineProperty(w.navigator, "clipboard", {
            value: { writeText: (t) => { w.__clipWrites.push(String(t)); return Promise.resolve(); } },
            configurable: true
          });
        } catch (e) {}
        if (opts.onWindow) opts.onWindow(w);
      }
    });
    const t0 = Date.now();
    (function poll() {
      if ((dom.window.__LOCAL_LOADER && dom.window.document.readyState === "complete") || Date.now() - t0 > 6000)
        setTimeout(() => resolve({ dom, errors }), 150);
      else setTimeout(poll, 50);
    })();
  });
}
const ev = (dom, code) => dom.window.eval(code);
function until(fn, ms) {
  return new Promise((res) => {
    const t0 = Date.now();
    (function poll() {
      let v = false; try { v = fn(); } catch (e) {}
      if (v || Date.now() - t0 > (ms || 4000)) res(!!v); else setTimeout(poll, 40);
    })();
  });
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* A mock File System Access directory handle over a plain map. */
function mockHandle(name, files) {
  const h = { name: name, kind: "directory", files: Object.assign({}, files), writes: {} };
  h.values = function () {
    const names = Object.keys(h.files); let i = 0;
    return { next: () => Promise.resolve(i < names.length ? { done: false, value: { kind: "file", name: names[i++] } } : { done: true }) };
  };
  h.getFileHandle = function (n, opts) {
    if (h.files[n] == null && !(opts && opts.create)) {
      const e = new Error("not found"); e.name = "NotFoundError"; throw e;
    }
    return Promise.resolve({
      getFile: () => Promise.resolve({ text: () => Promise.resolve(h.files[n]) }),
      createWritable: () => Promise.resolve({
        write: (t) => { h.writes[n] = String(t); h.files[n] = String(t); return Promise.resolve(); },
        close: () => Promise.resolve()
      })
    });
  };
  return h;
}

function manifest(id, short, extra) {
  return JSON.stringify({ courses: [Object.assign({
    id: id, name: short + " (Local)", shortName: short, files: ["bank.js"], summative: true,
    units: { "1": "Numbers", "2": "Relations" },
    indicators: { "1.1": "Add and subtract", "1.2": "Multiply", "2.1": "Describe a relation" }
  }, extra || {})] });
}

const CLEAN_BANK = `
// CRMARKS: c-dual=3
// BIMODAL: c-dual=a
// LEVELBASIS: c-dual=Two steps with one decision
// CRMARKS: c-written=4
// CRMARKS: c-words=2
// BIMODAL: c-words=b
E("c-dual",1,["1.1"],2,"sr",function(){
  var a=ri(3,40),b=ri(2,30),v=a+b;
  return mcq("What is \\\\( "+a+" + "+b+" \\\\)?","\\\\( "+v+" \\\\)",
    ["\\\\( "+(v+1)+" \\\\)","\\\\( "+(v-1)+" \\\\)","\\\\( "+(v+10)+" \\\\)"],
    "\\\\( "+a+" + "+b+" = "+v+" \\\\).");
});
E("c-mc",1,["1.2"],1,"sr",function(){
  var a=ri(3,12),b=ri(3,12),v=a*b;
  return mcq("What is "+a+" times "+b+"?",String(v),[String(v+1),String(v-1),String(v+2)],
    a+" times "+b+" is "+v+".");
});
E("c-num",1,["1.1"],1,"nr",function(){
  var a=ri(5,60),b=ri(2,20);
  return numq("Calculate "+a+" + "+b+".",a+b,0,a+" + "+b+" = "+(a+b)+".");
});
E("c-written",2,["2.1"],2,"cr",function(){
  var a=ri(2,30);
  return textq("Solve x - "+a+" = "+a+" and show your work.",["x = "+(2*a),String(2*a)],
    "Add "+a+" to both sides: x = "+(2*a)+".");
});
E("c-words",2,["2.1"],2,"sr",function(){
  var n=ri(2,9);
  return mcq("A pattern starts at "+n+" and each term is "+n+" more than the one before. What happens as the pattern continues?",
    "It increases by "+n+" each time",
    ["It decreases by "+n+" each time","It stays at "+n,"It doubles from "+n+" each time"],
    "Each term adds "+n+", so it increases by "+n+" each time.");
});
`;

const BROKEN_BANK = `
window.__BANK_CRMARKS={"b-typo":3,"b-fixed":2};
window.__BANK_BIMODAL={"b-fixed":"a"};
E("b-vary",1,["1.1"],1,"sr",function(){
  var n=ri(5,40),collide=ri(0,1);
  return mcq("What is "+n+" + 0?",String(n),[String(collide?n:n+3),String(n+1),String(n+2)],"It is "+n+".");
});
E("b-few",1,["1.1"],1,"sr",function(){
  var n=ri(5,40);
  return {prompt:"What is "+n+" + 0?",type:"mc",options:[String(n)],correct:0,solution:"It is "+n+"."};
});
E("b-tf",1,["1.1"],1,"sr",function(){
  var n=ri(3,40),t=ri(0,1);
  return {prompt:"True or false: "+n+" + 1 is "+(t?n+1:n+2)+".",type:"mc",options:["True","False"],correct:t?0:1,solution:n+" + 1 is "+(n+1)+"."};
});
E("b-three",1,["1.2"],1,"sr",function(){
  var n=ri(3,40);
  return mcq("What is "+n+" + 1?",String(n+1),[String(n),String(n+2)],"It is "+(n+1)+".");
});
E("b-five",1,["1.2"],1,"sr",function(){
  var n=ri(3,40);
  return mcq("What is "+n+" + 2?",String(n+2),[String(n),String(n+1),String(n+3),String(n+4)],"It is "+(n+2)+".");
});
E("b-dup",1,["1.1"],1,"sr",function(){
  var n=ri(5,40);
  return {prompt:"Pick "+n+".",type:"mc",options:[String(n),String(n)+" ",String(n+1),String(n+2)],correct:0,solution:"It is "+n+"."};
});
E("b-badkey",1,["1.2"],1,"sr",function(){
  var n=ri(5,40);
  return {prompt:"What is "+n+" + 1?",type:"mc",options:[String(n),String(n+1),String(n+2),String(n+3)],correct:7,solution:"It is "+(n+1)+"."};
});
E("b-throws",1,["1.1"],1,"nr",function(){ throw new Error("planted throw"); });
E("b-fixed",1,["1.1"],1,"nr",function(){ return numq("What is 2 + 2?",4,0,"2 + 2 = 4."); });
E("b-unknown-ind",1,["9.9"],1,"nr",function(){
  var n=ri(3,30); return numq("Calculate "+n+" + 1.",n+1,0,n+" + 1 = "+(n+1)+".");
});
E("b-value",1,["1.2"],2,"sr",function(){
  var n=ri(2,9);
  return {prompt:"Batch "+n+": which fraction names one third of a whole?",type:"mc",
    options:["\\\\(\\\\frac{1}{3}\\\\)","\\\\(\\\\frac{2}{6}\\\\)","\\\\(\\\\frac{1}{2}\\\\)","\\\\(\\\\frac{1}{4}\\\\)"],
    correct:0,solution:"One third is one of three equal parts."};
});
E("b-nosol",2,["2.1"],1,"nr",function(){
  var n=ri(3,30); return numq("Calculate "+n+" + 2.",n+2,0,"");
});
E("b-nan",2,["2.1"],1,"nr",function(){
  var n=ri(3,30); return numq("Calculate "+n+" divided by nothing.",NaN,0,"There is no such number here.");
});
E("b-tag",2,["2.1"],1,"nr",function(){
  var n=ri(3,30); return numq("What is \\\\(x<b>"+n+"</b>\\\\) when x is 1?",n,0,"It is "+n+".");
});
E("b-shape",9,["1.1"],5,"nr",function(){
  var n=ri(3,30); return numq("Calculate "+n+" + 3.",n+3,0,n+" + 3 = "+(n+3)+".");
});
E("b-dupe",1,["1.1"],1,"nr",function(){ var n=ri(3,30); return numq("A "+n+"?",n,0,"A."); });
E("b-dupe",1,["1.1"],1,"nr",function(){ var n=ri(3,30); return numq("B "+n+"?",n,0,"B."); });
E("b-disc",2,["2.1"],2,"sr",function(){
  /* Jason's Dec 10, 2026 case, in miniature: graph choices, the
     word undefined doing honest mathematics in a long worked
     solution, and a listing that used to show the stem alone. */
  var a=pick([-1,-3,0,2]);
  function g(desc){return '<svg aria-label="'+desc+'" width="60" height="40"><path d="M2 38 L58 2" stroke="black" fill="none"/></svg>';}
  return {prompt:"Which graph has a removable discontinuity at \\\\("+ "x = "+a+"\\\\)?",type:"mc",
    options:[g("a graph with a jump at x equals "+a),g("a graph with an open circle at x equals "+a),
             g("a graph with a vertical asymptote at x equals "+a),g("a graph that is continuous everywhere")],
    correct:1,
    solution:"Start by reading each graph at the value named in the question, one graph at a time, and say what the function does as x approaches that value from the left and from the right. "
      +"A jump has two different one-sided limits, so no single value can repair it, and a vertical asymptote grows without bound on at least one side, which no single point can repair either. "
      +"The continuous graph has nothing to repair in the first place. "
      +"In the remaining graph the function is undefined at x = "+a+", but the limit exists there, so the hole is removable. "
      +"That is the whole distinction the question is after: removable means one redefined value makes the function continuous, and only the open circle qualifies. "
      +"Students who pick the asymptote are usually reading every break in a graph as the same kind of break."};
});
`;

const CONFLICT_BANK = `
// CRMARKS: x-dual=3
// BIMODAL: x-dual=a
// CRMARKS: x-num=2
// CRMARKS: x-num=5
// CRMARKS: x-half=2.5
// BIMODAL: x-words=banana
// CRMARKS: x-ghost=3
// LEVEL: x-dual=3
// VARIANTS: x-dual=many
// SR only, no CRMARKS: the options cannot be stripped here, so this prose is not a registration.
/* The maps the comment lines above describe are set here.
   // BIMODAL: lines above describe is set here. Merges with any other bank file in the course. */
// CRMARKS: the marks for the written questions are registered below, in code.
// LEVELBASIS: labels from the November audit, where an audit covered the entry.
// BIMODAL: class = a or b, depending on whether the stripped answer can be checked as typed.
window.__BANK_CRMARKS={"x-dual":4};
window.__BANK_BIMODAL={"x-dual":"b"};
E("x-dual",1,["1.1"],2,"sr",function(){
  var a=ri(3,40),b=ri(2,30),v=a+b;
  return mcq("What is "+a+" + "+b+"?",String(v),[String(v+1),String(v-1),String(v+10)],a+" + "+b+" = "+v+".");
});
E("x-num",1,["1.1"],1,"nr",function(){ var n=ri(3,40); return numq("Calculate "+n+" + 1.",n+1,0,"Done: "+(n+1)+"."); });
E("x-half",1,["1.2"],1,"nr",function(){ var n=ri(3,40); return numq("Calculate "+n+" + 2.",n+2,0,"Done: "+(n+2)+"."); });
E("x-words",2,["2.1"],1,"sr",function(){
  var n=ri(2,9);
  return mcq("A pattern adds "+n+" each time. What happens?","It grows by "+n,
    ["It shrinks by "+n,"It stays put at "+n,"It doubles past "+n],"It grows by "+n+".");
});
`;

/* The rulings fixture (Dec 10, 2026): one bank-wide fault, one
   question carrying a fault and a needs-your-eye listing that is
   the whole point of it (so the two can be ruled independently),
   a duplicate-choice fault, a fixed question to leave unruled,
   and a clean one. The changed twin changes only r-value's
   generator and drops the ghost registration, byte for byte
   otherwise, so fingerprints move exactly where the bank moved. */
const RULINGS_COMMON = `
E("r-dup",1,["1.1"],1,"sr",function(){
  var n=ri(5,40);
  return {prompt:"Pick "+n+".",type:"mc",options:[String(n),String(n)+" ",String(n+1),String(n+2)],correct:0,solution:"It is "+n+"." };
});
E("r-fixed",1,["1.1"],1,"nr",function(){ return numq("What is 2 + 2?",4,0,"2 + 2 = 4."); });
E("r-clean",1,["1.2"],1,"nr",function(){ var n=ri(3,40); return numq("Calculate "+n+" + 1.",n+1,0,n+" + 1 = "+(n+1)+"."); });
`;
function rulingsValue(prompt) {
  return `
E("r-value",1,["1.2"],2,"sr",function(){
  var n=ri(2,9);
  return {prompt:"${prompt}",type:"mc",
    options:["\\\\(\\\\frac{1}{3}\\\\)","\\\\(\\\\frac{2}{6}\\\\)","\\\\(\\\\frac{1}{2}\\\\)","\\\\(\\\\frac{1}{4}\\\\)"],
    correct:0,solution:""};
});
`;
}
const RULINGS_BANK = `window.__BANK_CRMARKS={"r-ghost":3};\n` +
  rulingsValue('Batch "+n+": which fraction names one third of a whole?') + RULINGS_COMMON;
const RULINGS_BANK_CHANGED =
  rulingsValue('Batch "+n+": which fraction is one third of a whole, in lowest terms?') + RULINGS_COMMON;

/* The Level 3 fixture: five course questions, two of them
   Level 3 (40 percent, obvious at a glance), one enrichment
   Level 3 and one prior-knowledge Level 3 beside them. */
const LEVEL3_BANK = `
// LEVELBASIS: l3-written=The student must decide which claim holds for every value and prove it; no taught template names the path
// LEVELBASIS: l3-enrich=Transfer to a situation the course never sets, with the method chosen by the student
// LEVELBASIS: low-based=The taught method in a familiar form
E("l3-written",2,["2.1"],3,"cr",function(){
  var n=ri(2,30);
  return textq("A student claims that x + "+n+" is always greater than x. Justify the claim, or give a value of x that breaks it.",
    ["Always true, because adding "+n+" moves every value up by "+n],
    "The claim holds for every x: adding "+n+" moves every value up by "+n+", so no value breaks it.");
});
E("l3-mc",1,["1.2"],3,"sr",function(){
  var n=ri(3,40);
  return mcq("Which statement about "+n+" must be true?",n+" + 1 is one more than "+n,
    [n+" is even",n+" is a multiple of 5",n+" is greater than 100"],
    "Only the first holds for every such number: "+n+" + 1 is one more than "+n+".");
});
E("low-based",1,["1.1"],2,"nr",function(){ var n=ri(3,40); return numq("Calculate "+n+" + 4.",n+4,0,n+" + 4 = "+(n+4)+"."); });
E("low-one",1,["1.1"],1,"nr",function(){ var n=ri(3,40); return numq("Calculate "+n+" + 5.",n+5,0,n+" + 5 = "+(n+5)+"."); });
E("low-two",1,["1.2"],2,"nr",function(){ var n=ri(3,40); return numq("Calculate "+n+" + 6.",n+6,0,n+" + 6 = "+(n+6)+"."); });
E("l3-enrich",2,["2.1"],3,"cr",function(){
  var n=ri(2,20);
  return textq("Invent a rule that starts at "+n+" and never repeats a value, and argue that it cannot repeat.",
    ["Add "+n+" each time; the values keep rising, so none repeats"],
    "One rule: add "+n+" each time. The values keep rising, so no value can come back.");
});
E("l3-pk",1,["1.1"],3,"cr",function(){
  var n=ri(2,20);
  return textq("Explain why "+n+" + "+n+" is the same as two groups of "+n+".",
    ["Two groups of "+n+" joined is "+n+" + "+n],
    "Joining two groups of "+n+" counts "+n+" twice, which is "+n+" + "+n+".");
});
BANK.forEach(function(e){ if(e.id==="l3-enrich")e.enrich=true; if(e.id==="l3-pk")e.pkFlag=true; });
`;

(async function main() {
  /* ---------- 1. picker: doors, README, the pick bug ---------- */
  const staged = { course: { id: "chk-staged", shortName: "Staged Course" }, bankText: "/* staged */", folderName: "Old" };
  let pickHandle = null;
  const P = await boot("", { stage: staged, onWindow(w) {
    w.showDirectoryPicker = function () { return Promise.resolve(w.__pickHandle); };
  } });
  const pd = P.dom.window.document, pw = P.dom.window;
  ok(pd.getElementById("localCard"), "picker: folder card stands");
  ok(pw.__LOCAL_LOADER._readmeText === README, "README: embedded text is local-folder-README.txt byte for byte");
  ok(/Check this bank/.test(pd.getElementById("lfWhatsNew").textContent), "what's new: the bank check is announced");
  ok(/README/.test(pd.getElementById("lfWhatsNew").textContent), "what's new: the README offer is announced");

  const ret = pd.getElementById("lfReturnWrap"), retBtn = pd.getElementById("lfReturn");
  ok(!ret.hidden && retBtn.className === "alt", "doors: Return stands, secondary, with a staged course");
  ok(pd.getElementById("lfReturnNote").textContent ===
    "Opens the copy kept in this tab, without reading the folder again. Changes to its bank files or manifest since then will not show.",
    "doors: the Return note says exactly what Return is");
  ok(pd.getElementById("lfPick").className !== "alt", "doors: Choose is primary before a remembered folder arrives");
  ok(pd.getElementById("lfReconnectWrap").hidden, "doors: no Reconnect before the handle arrives");

  const remembered = mockHandle("BankFolder", {});
  pw.__LOCAL_LOADER._lfReconnectArrived(remembered);
  const rc = pd.getElementById("lfReconnect");
  ok(!pd.getElementById("lfReconnectWrap").hidden && rc.className !== "alt", "doors: late Reconnect is primary");
  ok(pd.getElementById("lfPick").className === "alt", "doors: Choose demotes while Reconnect stands unconnected");
  ok(pd.getElementById("lfReconnectWrap").compareDocumentPosition(pd.getElementById("lfPick")) & 4,
    "doors: Reconnect comes before Choose in the card");
  ok(rc.compareDocumentPosition(retBtn) & 4, "doors: Reconnect comes before Return");

  /* A malformed manifest: no courses, Return stays as the rescue,
     the README is still offered. */
  const badHandle = mockHandle("BankFolder", { "manifest.json": "{not json", "bank.js": CLEAN_BANK });
  pw.__LOCAL_LOADER._renderFromMap({ "manifest.json": "{not json", "bank.js": CLEAN_BANK },
    ["manifest.json", "bank.js"], { handle: badHandle });
  await until(() => /could not be read/.test(pd.getElementById("lfCourses").textContent));
  ok(!ret.hidden, "doors: Return survives a folder read with no courses (the rescue route)");
  ok(rc.className === "alt", "doors: Reconnect demotes after a folder read, and stays");
  ok(!pd.getElementById("lfReadme").hidden, "README: offered after a read even with no courses");

  /* A good folder, no README: Return hides, the button probes and writes once. */
  const goodMap = { "manifest.json": manifest("chk-clean", "Check Clean"), "bank.js": CLEAN_BANK };
  const goodHandle = mockHandle("BankFolder", goodMap);
  pw.__LOCAL_LOADER._renderFromMap(goodMap, ["manifest.json", "bank.js"], { handle: goodHandle });
  await until(() => /Check Clean/.test(pd.getElementById("lfCourses").textContent));
  ok(ret.hidden, "doors: Return hides once a folder reads with courses");
  ok(pd.getElementById("lfReadmeBtn").textContent === "Add README.txt to this folder", "README: the handle route offers to add it");
  pd.getElementById("lfReadmeBtn").click();
  await until(() => /added to the folder/.test(pd.getElementById("lfReadmeStatus").textContent));
  ok(goodHandle.writes["README.txt"] === README, "README: README.txt written into the folder, the canonical text");

  /* Already there at the read: no offer at all. */
  pw.__LOCAL_LOADER._renderFromMap(goodMap, ["manifest.json", "bank.js", "README.txt"], { handle: goodHandle });
  await until(() => pd.getElementById("lfReadme").hidden);
  ok(pd.getElementById("lfReadme").hidden, "README: no offer when the folder already has one");
  pw.__LOCAL_LOADER._renderFromMap(goodMap, ["manifest.json", "bank.js", "readme.md"], { handle: goodHandle });
  await sleep(200);
  ok(pd.getElementById("lfReadme").hidden, "README: a readme.md counts as a README");

  /* Arrived since the read: the probe finds it and writes nothing. */
  const raced = mockHandle("BankFolder", Object.assign({}, goodMap, { "README.txt": "the department's own readme" }));
  pw.__LOCAL_LOADER._renderFromMap(goodMap, ["manifest.json", "bank.js"], { handle: raced });
  await until(() => pd.getElementById("lfReadmeBtn"));
  pd.getElementById("lfReadmeBtn").click();
  await until(() => /already has a README/.test(pd.getElementById("lfReadmeStatus").textContent));
  ok(!("README.txt" in raced.writes) && raced.files["README.txt"] === "the department's own readme",
    "README: never overwritten, even when it arrived after the read");

  /* The file-picker route: a download, and honest words. */
  const downloads = [];
  pw.__LOCAL_LOADER._setDownloadHook((n, t, type) => downloads.push({ n, t, type }));
  pw.__LOCAL_LOADER._renderFromMap(goodMap, null, { folderName: "BankFolder" });
  await until(() => pd.getElementById("lfReadmeBtn") && /Download/.test(pd.getElementById("lfReadmeBtn").textContent));
  pd.getElementById("lfReadmeBtn").click();
  ok(downloads.length === 1 && downloads[0].n === "README.txt" && downloads[0].t === README && downloads[0].type === "text/plain",
    "README: the fallback downloads README.txt as plain text");
  ok(/cannot write into the folder, so place the file in the folder yourself/.test(pd.getElementById("lfReadmeStatus").textContent),
    "README: the fallback status is honest about the teacher's step");

  /* Choose bank folder through the mock picker: the handle used to
     be out of scope in the second callback and the click died
     silently after reading the folder. */
  pickHandle = mockHandle("PickedFolder", { "manifest.json": manifest("chk-picked", "Picked Course"), "bank.js": CLEAN_BANK, "README.txt": "here" });
  pw.__pickHandle = pickHandle;
  pd.getElementById("lfPick").click();
  const picked = await until(() => /Picked Course/.test(pd.getElementById("lfCourses").textContent));
  ok(picked, "pick bug: Choose bank folder reads the folder and offers its course");
  ok(pd.getElementById("lfReadme").hidden, "pick bug: the enumerated top-level names carried the README");

  /* Stage the three course fixtures through the real loader. */
  async function stage(id, short, bank, extra) {
    const res = await pw.__LOCAL_LOADER.loadFromFiles(
      { "manifest.json": manifest(id, short, extra), "bank.js": bank }, ["manifest.json", "bank.js"]);
    if (!res.courses.length) throw new Error("fixture failed to load: " + id + " " + res.errors.join(" "));
    pw.__LOCAL_LOADER.stageRecord(res.courses[0], "BankFolder");
    return JSON.parse(pw.__sess.getItem("raLocalCourse"));
  }
  const cleanStage = await stage("chk-clean", "Check Clean", CLEAN_BANK);
  const brokenStage = await stage("chk-broken", "Check Broken", BROKEN_BANK);
  const conflictStage = await stage("chk-conflict", "Check Conflict", CONFLICT_BANK);
  const frStage = await stage("chk-fr", "Vérification", CLEAN_BANK, { language: "fr" });
  const rulingsStage = await stage("chk-rulings", "Check Rulings", RULINGS_BANK);
  const rulingsChangedStage = await stage("chk-rulings", "Check Rulings", RULINGS_BANK_CHANGED);
  const rulingsFrStage = await stage("chk-rulings-fr", "Décisions", RULINGS_BANK, { language: "fr" });
  const level3Stage = await stage("chk-level3", "Check Level 3", LEVEL3_BANK);
  /* A rulings file placed in the folder by hand is captured at the
     read and staged with the course, both routes. */
  const placedRes = await pw.__LOCAL_LOADER.loadFromFiles(
    { "manifest.json": manifest("chk-rulings", "Check Rulings"), "bank.js": RULINGS_BANK,
      "bank-check-rulings.json": '{"version":1,"courses":{}}' },
    ["manifest.json", "bank.js", "bank-check-rulings.json"]);
  pw.__LOCAL_LOADER.stageRecord(placedRes.courses[0], "BankFolder");
  ok(placedRes.rulingsRaw === '{"version":1,"courses":{}}' &&
     JSON.parse(pw.__sess.getItem("raLocalCourse")).rulingsRaw === '{"version":1,"courses":{}}',
    "staging: bank-check-rulings.json is captured at the folder read and staged with the course");
  const handleRead = await pw.__LOCAL_LOADER._readFolderHandle(mockHandle("BankFolder",
    { "manifest.json": manifest("chk-rulings", "Check Rulings"), "bank.js": RULINGS_BANK,
      "bank-check-rulings.json": '{"version":1,"courses":{}}' }));
  ok(handleRead.map["bank-check-rulings.json"] === '{"version":1,"courses":{}}',
    "staging: the directory-handle read captures the rulings file too");
  ok(cleanStage.commentRegs && cleanStage.commentRegs.crmarks["c-dual"] === 3,
    "staging: comment registrations ride the staged record");
  P.dom.window.close();

  /* ---------- 2. the comment-only clean bank ---------- */
  const C = await boot("course=chk-clean&local=1", { stage: cleanStage });
  const cw = C.dom.window, cd = cw.document;
  ok(ev(C.dom, "!!window.__LOCAL_COURSE && BANK.length") === 5, "clean: the bank booted, five questions");
  ok(ev(C.dom, "CR_MARKS['c-dual']") === 3 && ev(C.dom, "CR_MARKS['c-written']") === 4 && ev(C.dom, "CR_MARKS['c-words']") === 2,
    "comments: marks registered from comments alone, no code maps in the file");
  ok(ev(C.dom, "BIMODAL['c-dual']") === "a" && ev(C.dom, "BIMODAL['c-words']") === "b",
    "comments: dual-form classes registered from comments");
  ok(ev(C.dom, "LEVELBASIS['c-dual']") === "Two steps with one decision", "comments: the level basis registered");
  ok(ev(C.dom, "window.__LOCAL_REG_DIAGNOSTICS.counts.crmarks.applied") === 3 &&
     ev(C.dom, "window.__LOCAL_REG_DIAGNOSTICS.conflicts.length") === 0,
    "comments: diagnostics count what was used, no conflicts");
  ok(ev(C.dom, "bimodalClass(BANK[0])") === "a", "comments: bimodalClass sees the comment registration");
  ok(ev(C.dom, "tLocalEligible(BANK[0],'mc',false) && tLocalEligible(BANK[0],'num',false)") === true,
    "dealer: the comment dual-form entry can fill multiple choice or numeric");
  ok(ev(C.dom, "tCrMarksFor('c-dual')") === 3, "dealer: Section B marks come from the comment");

  const clean = cw.__LOCAL_LOADER._checkBankCore(null, 300);
  console.log("clean bank: " + JSON.stringify(clean.summary) + " distinct=" +
    clean.entries.map((r) => r.id + ":" + r.distinct).join(" "));
  ok(clean.summary.faults === 0 && clean.summary.bankFaults === 0, "checker: the clean bank has zero faults");
  ok(clean.summary.eyes === 0 && clean.summary.bankEyes === 0, "checker: the clean bank has nothing to look at either");
  ok(clean.entries.every((r) => r.deals === 300 && r.distinct > 1), "checker: every question dealt, variant depth counted");
  ok(/marks: 3 in comments, 3 used/.test(cw.__LOCAL_LOADER._checkReportText(clean)),
    "checker: the report counts comment registrations, not lists of agreement");
  ok(/cannot tell whether a keyed answer is the right mathematics/.test(cw.__LOCAL_LOADER._checkReportText(clean)),
    "checker: the report states its limits");

  /* The surface itself: placement, a real run, the copy. */
  const box = cd.getElementById("localCheckBox");
  ok(box && box.previousElementSibling && box.nextElementSibling === cd.getElementById("session"),
    "surface: Check this bank stands between the builder and the session");
  ok(cd.getElementById("builderBox").compareDocumentPosition(box) & 4, "surface: after the builder box");
  ok(cd.getElementById("lchkDeals").value === "2000", "surface: 2,000 deals is the default");
  cd.getElementById("lchkDeals").value = "500";
  cd.getElementById("lchkGo").click();
  const ran = await until(() => /5 questions checked, 500 deals each/.test(cd.getElementById("lchkOut").textContent), 8000);
  ok(ran, "surface: a chunked run finishes and summarizes first");
  ok(/5 clean/.test(cd.getElementById("lchkOut").textContent), "surface: the summary counts the clean questions");
  cd.getElementById("lchkCopy").click();
  await sleep(100);
  ok(cw.__clipWrites.length === 1 && /Check this bank: Check Clean/.test(cw.__clipWrites[0]),
    "surface: Copy the report puts plain text on the clipboard");
  ok(/no student information/.test(cd.getElementById("lchkCopyNote").textContent) &&
     /question wording/.test(cd.getElementById("lchkCopyNote").textContent),
    "surface: the copy note warns about question wording and says no student information");

  cd.getElementById("lchkDeals").value = "2000";
  cd.getElementById("lchkGo").click();
  cd.getElementById("lchkCancel").click();
  const stopped = await until(() => /stopped early/.test(cd.getElementById("lchkOut").textContent));
  ok(stopped && !cd.getElementById("lchkGo").disabled,
    "surface: Cancel stops the run, says what was not checked, and hands the button back");

  /* A real assessment: the Choices toggle from a comment, and the
     typed-edit warning at the point of editing. */
  ev(C.dom, "document.querySelectorAll('.unitChk').forEach(function(c){c.checked=true;});");
  cd.getElementById("mcCountIn").value = 3;
  cd.getElementById("ncNumIn").value = 0;
  cd.getElementById("ncWrIn").value = 0;
  cd.getElementById("goExam").click();
  await sleep(200);
  ok(cd.querySelectorAll("[data-tflip]").length >= 1,
    "assessment: the Choices toggle stands on a comment-registered dual-form question");
  const hint = cd.getElementById("editHint");
  ok(hint && /typed changes belong to this copy only: they do not change the bank files/.test(hint.textContent),
    "edit note: this copy only, bank files untouched");
  ok(/not kept if you save the assessment to the folder, reopen it, or resume it later/.test(hint.textContent),
    "edit note: saving, reopening and resuming keep the dealt questions");
  ok(/Print or download this copy before saving or leaving this page/.test(hint.textContent),
    "edit note: print or download first");
  ok(!/what copies/.test(hint.textContent), "edit note: no Copy claim where local renders no Copy button");

  /* The local sheet: titles and its own edit note. */
  ev(C.dom, `T=null; sheetState={items:BANK.slice(0,2).map(function(e){var q=e.gen();q._entry=e;return q;}),
    s:{units:[1],inds:[],wantKey:true,wsMc:0,wsCr:1},thin:true}; renderSheet();`);
  ok(/Assessment Sheet/.test(cd.getElementById("sheetPrev").textContent) &&
     !/Practice Sheet/.test(cd.getElementById("sheetPrev").textContent),
    "leftovers: the local sheet printed title is an Assessment Sheet");
  ok(/Your assessment sheet is ready/.test(cd.getElementById("session").textContent),
    "leftovers: the sheet ready line");
  ok(/repeats the same question shape/.test(cd.getElementById("session").textContent) &&
     !/repeats practice/.test(cd.getElementById("session").textContent),
    "leftovers: the sheet thin note");
  ok(/typed changes belong to this copy only/.test(cd.getElementById("editHint").textContent) &&
     !/what copies/.test(cd.getElementById("editHint").textContent),
    "edit note: the sheet hint carries the truths and drops the false Copy claim");
  ok(/Assessment Sheet\.docx/.test(ev(C.dom, "wordName")), "leftovers: the sheet Word name");
  const bs = ev(C.dom, `typeof bsQuizXml==="function" ? String(bsQuizXml("",1,1)) : ""`);
  if (bs) {
    ok(/title="Assessment"/.test(bs) && !/Practice set/.test(bs), "leftovers: the Brightspace section title is Assessment");
    ok(!/Check Clean Review<\/category>/.test(bs), "leftovers: the Brightspace category is not a Review app");
  } else console.log("note: bsQuizXml not directly callable in the harness; section and category checked in the built source");

  /* Resume: assessment words, and the online boot hole closed. */
  ev(C.dom, `resumeShowBanner({view:"exam",sig:"x",ts:Date.now(),body:{}},"examBoot");`);
  const bar = cd.getElementById("resumeBar");
  ok(bar && /unsaved assessment for this course in this browser/.test(bar.textContent),
    "resume: an unsaved assessment, not a practice test");
  ok(/one in-progress assessment per course, for seven days from the last time you worked on it/.test(bar.textContent),
    "resume: one per course, seven days from the last work");
  ok(/text typed directly on the paper is not in it/.test(bar.textContent) && !/timer/.test(bar.textContent),
    "resume: typed text excluded, no timer promised");
  ev(C.dom, `resumeHideBanner(); examState=null; sheetState=null; current=[]; _resumeDrawn=false;
    localStorage.setItem(RESUME_KEY, JSON.stringify({v:1,view:"online",ts:Date.now(),sig:"s",body:{items:[1]}}));
    resumeBootCheck();`);
  ok(!cd.getElementById("resumeBar"), "resume: a stored online set is never offered at local boot");
  C.dom.window.close();

  /* ---------- 3. the broken bank ---------- */
  const B = await boot("course=chk-broken&local=1", { stage: brokenStage });
  const bw = B.dom.window;
  const broken = bw.__LOCAL_LOADER._checkBankCore(null, 120);
  console.log("broken bank: " + JSON.stringify(broken.summary));
  broken.entries.forEach((r) => { if (r.issues.length) console.log("  " + r.id + ": " + r.issues.map((i) => i.severity + "/" + i.code + "x" + i.count).join(" ")); });
  console.log("  bank: " + broken.bankIssues.map((i) => i.severity + "/" + i.code + "x" + i.count).join(" "));
  const byId = {}; broken.entries.forEach((r) => { (byId[r.id] = byId[r.id] || []).push(r); });
  const has = (id, code, sev) => (byId[id] || []).some((r) => r.issues.some((i) => i.code === code && (!sev || i.severity === sev)));
  ok(has("b-vary", "optcount", "fault"), "broken: a collision on some numbers changes the choice count between deals, a fault");
  const vary = byId["b-vary"][0].issues.find((i) => i.code === "optcount");
  ok(vary && /3 choices on \d+ deals, 4 choices on \d+ deals/.test(vary.label) && /bank's own design/.test(vary.label),
    "broken: the varying-count fault names both counts and says a steady count is the bank's design");
  ok(has("b-few", "optfew", "fault"), "broken: fewer than two choices is not a choice");
  ["b-tf", "b-three", "b-five"].forEach((id) =>
    ok(byId[id] && byId[id][0].issues.length === 0,
      "design: " + id + " deals a steady non-four count and earns no listing at all"));
  ok(has("b-dup", "dupoption", "fault"), "broken: duplicate rendered choices");
  ok(has("b-badkey", "badkey", "fault"), "broken: the key is among no choices");
  ok(has("b-throws", "throws", "fault") && byId["b-throws"][0].ok === 0, "broken: a throwing generator, every deal counted");
  ok(has("b-fixed", "fixed", "eye"), "broken: one distinct version is a listing, not a fault");
  ok(has("b-fixed", "bimodalnomc", "fault"), "broken: dual-form that never deals multiple choice");
  ok(has("b-unknown-ind", "unknowninds", "eye"), "broken: an indicator the course does not list");
  ok(has("b-value", "keyvalue", "eye") && !has("b-value", "keyvalue", "fault"),
    "broken: 2/6 beside the keyed 1/3 needs your eye, never a hard fail");
  const valEx = byId["b-value"][0].issues.find((i) => i.code === "keyvalue");
  ok(valEx && /frac\{2\}\{6\}/.test(valEx.examples.join(" ")) && /\[key\]/.test(valEx.examples.join(" ")),
    "broken: the value listing carries the dealt example with the key marked");
  ok(has("b-nosol", "nosolution", "fault"), "broken: an empty worked solution");
  ok(has("b-nan", "badnum", "fault"), "broken: a NaN numeric answer");
  ok(has("b-tag", "taginmath-prompt", "fault"), "broken: a tag inside a math span");
  ok(has("b-shape", "badunit", "fault") && has("b-shape", "badlevel", "fault"), "broken: a unit and level the course cannot offer");
  ok(broken.bankIssues.some((i) => i.code === "dupid" && /b-dupe/.test(i.examples.join(" "))), "broken: a duplicate question id");
  ok(broken.bankIssues.some((i) => i.code === "regunknown-crmarks" && /b-typo/.test(i.examples.join(" "))),
    "broken: a registration key naming no question");
  ok(/needs your eye/.test(bw.__LOCAL_LOADER._checkReportText(broken)), "broken: the plain report keeps the severities apart");
  /* Jason, Dec 10, 2026: an example must be the whole question,
     choices and all, or a teacher cannot tell latex from text. */
  const disc = byId["b-disc"][0].issues.find((i) => i.code === "undefword-solution");
  const discEx = disc && disc.examples[0] || "";
  console.log("  b-disc example:\n" + discEx.split("\n").map((l) => "    " + l).join("\n"));
  ok(disc && disc.severity === "eye", "example: undefined doing honest mathematics needs your eye, not a fault");
  ok(/^Question: Which graph has a removable discontinuity at \\\(x = /.test(discEx),
    "example: the stem, with its LaTeX visible as source");
  ok(/\nChoices:\n  A\. \[diagram: a graph with a jump/.test(discEx) &&
     /\n  B\. \[diagram: a graph with an open circle[^\n]*\[key\]/.test(discEx) &&
     /\n  C\. \[diagram: a graph with a vertical asymptote/.test(discEx) && /\n  D\. /.test(discEx),
    "example: every graph choice with its description, the key marked");
  ok(/Worked solution \(excerpt\): …In the remaining graph the function is undefined at x = [^,]+, but the limit exists there, so the hole is removable\./.test(discEx),
    "example: a marked solution excerpt carrying the whole flagged sentence");
  ok(!/Students who pick the asymptote/.test(discEx), "example: the excerpt does not balloon into the whole solution");
  const brokenReport = bw.__LOCAL_LOADER._checkReportText(broken);
  ok(/\n      Choices:\n        A\. \[diagram:/.test(brokenReport) && /\[key\]/.test(brokenReport),
    "example: the copied report carries the whole question too, indented plain text");
  ok(/Question: Batch \d+: which fraction/.test(valEx.examples[0]) &&
     /Worked solution: One third is one of three equal parts\./.test(valEx.examples[0]),
    "example: a short solution is shown whole, never called an excerpt");
  const fixedEx = byId["b-fixed"][0].issues.find((i) => i.code === "fixed");
  ok(fixedEx && /Question: What is 2 \+ 2\?/.test(fixedEx.examples[0]) && /Answer: 4/.test(fixedEx.examples[0]),
    "example: a numeric listing carries its answer");
  const shapeEx = byId["b-shape"][0].issues.find((i) => i.code === "badlevel");
  ok(shapeEx && /^level=5\nQuestion: Calculate/.test(shapeEx.examples[0]),
    "example: a registration fault shows the question it belongs to");
  const bd = B.dom.window.document;
  bd.getElementById("lchkDeals").value = "500";
  bd.getElementById("lchkGo").click();
  const bran = await until(() => /questions checked, 500 deals each/.test(bd.getElementById("lchkOut").textContent), 15000);
  ok(bran && bd.getElementById("lchkOut").querySelectorAll("svg").length >= 4 &&
     /Choices:/.test(bd.getElementById("lchkOut").textContent),
    "example: on screen the graph choices render as diagrams beside the whole question");
  B.dom.window.close();

  /* ---------- 4. conflicts, malformed, code wins ---------- */
  const X = await boot("course=chk-conflict&local=1", { stage: conflictStage });
  const xw = X.dom.window;
  ok(ev(X.dom, "CR_MARKS['x-dual']") === 4, "conflict: code marks win over the comment");
  ok(ev(X.dom, "BIMODAL['x-dual']") === "b", "conflict: the code dual-form class wins");
  ok(ev(X.dom, "CR_MARKS['x-num']") === 5, "conflict: among comments the last one wins");
  ok(ev(X.dom, "CR_MARKS['x-half']") === undefined, "malformed: 2.5 marks register nothing, not a quiet 2");
  ok(ev(X.dom, "BIMODAL['x-words']") === undefined, "malformed: a banana class registers nothing, not a quiet b");
  ok(ev(X.dom, "CR_MARKS['x-ghost']") === undefined, "comments: an unknown id registers nothing");
  const diag = xw.__LOCAL_REG_DIAGNOSTICS;
  console.log("conflict diagnostics: conflicts=" + diag.conflicts.length + " malformed=" + diag.malformed.length +
    " unknown=" + diag.unknown.length + " duplicates=" + JSON.stringify(diag.duplicates));
  ok(diag.conflicts.length === 2, "conflict: both disagreements recorded");
  ok(diag.malformed.length === 2, "malformed: exactly the two broken lines, prose and siblings left alone");
  /* The grammar line, directly (Jason's first real run, Dec 10,
     2026: eight listings for block-comment prose on the
     converted Math 3208 banks). A registration is an id token
     stuck to an equals sign; a sentence about the maps is not. */
  const shaped = xw.__LOCAL_LOADER.parseCommentRegs([{ name: "bank-u1-examview.js", text: [
    "/* The maps the comment lines above describe are set here.",
    "   // BIMODAL: lines above describe is set here. Merges with any other bank file in the course. */",
    "// CRMARKS: the marks below are set in code, not comments.",
    "// LEVELBASIS: labels from the November audit.",
    "// BIMODAL: class = a or b, depending on the stripped answer.",
    "// CRMARKS: <id>=<whole number> is the spelling, for reference.",
    "// CRMARKS: u1-ok=3",
    "// BIMODAL: u1-ok=a",
    "// LEVELBASIS: u1-ok=Two steps, one decision",
    "// CRMARKS: u1-half=2.5",
    "// BIMODAL: u1-words=banana",
    "// CRMARKS: u1_underscore=2",
    "// CRMARKS: u1-spaced = 2",
    "// CRMARKS: u1-empty=",
    "// CRMARKS: u1-wordy=three"
  ].join("\n") }]);
  ok(shaped.regs.crmarks["u1-ok"] === 3 && shaped.regs.bimodal["u1-ok"] === "a" &&
     /Two steps/.test(shaped.regs.levelbasis["u1-ok"]),
    "prose: clean registrations beside the explanations still land");
  ok(shaped.diagnostics.malformed.length === 6 &&
     shaped.diagnostics.malformed.every((m) => /u1[-_]/.test(m.text)),
    "prose: keyword-opening explanations ignored in silence, every registration-shaped broken line still listed (" +
    shaped.diagnostics.malformed.map((m) => m.line).join(",") + ")");
  ok(diag.duplicates.length === 1 && diag.duplicates[0].differs === true, "conflict: the differing duplicate recorded");
  const xres = xw.__LOCAL_LOADER._checkBankCore(null, 60);
  const codes = xres.bankIssues.map((i) => i.code);
  ok(codes.includes("regconflict") && codes.includes("regmalformed") &&
     codes.includes("regcommentunknown") && codes.includes("regdupdiff"),
    "checker: conflicts, malformed, unknown and duplicate comments all reported");
  ok(xres.summary.faults === 0, "checker: a malformed comment is not fatal and the bank itself deals clean");
  ok(/the code won/.test(xw.__LOCAL_LOADER._checkReportText(xres)), "checker: the report says the code won");
  X.dom.window.close();

  /* ---------- 5. French ---------- */
  /* Dec 10, 2026 chrome pass: the check surface follows the
     teacher's stored language, not the bank's, so the French
     boot stores French the way the landing toggle would. The
     four-way matrix lives in check-local-french-chrome.js. */
  const F = await boot("course=chk-fr&local=1", { stage: frStage, lang: "fr" });
  const fd = F.dom.window.document;
  ok(/Vérifier cette banque/.test(fd.getElementById("localCheckBox").textContent),
    "french: the check surface speaks the teacher's language");
  ev(F.dom, `resumeShowBanner({view:"exam",sig:"x",ts:Date.now(),body:{}},"examBoot");`);
  ok(/évaluation non enregistrée/.test(fd.getElementById("resumeBar").textContent) &&
     /sept jours/.test(fd.getElementById("resumeBar").textContent),
    "french: the resume banner in French, limits included");
  F.dom.window.close();


  /* ---------- 6. rulings: the folder route, end to end ---------- */
  function mockRulingsStore(kind, files) {
    const st = { kind: kind, files: Object.assign({}, files || {}), writes: [] };
    st.readFile = (n) => Promise.resolve(st.files[n] == null ? null : st.files[n]);
    st.writeFile = (n, t) => { st.files[n] = String(t); st.writes.push(n); return Promise.resolve(); };
    return st;
  }
  const listingBox = (doc, key, code) =>
    doc.querySelector('.lchkListing[data-lchk-key="' + key + '"][data-lchk-code="' + code + '"]');
  function ruleOn(doc, key, code, value) {
    const box = listingBox(doc, key, code);
    box.querySelector('input[type="radio"][value="' + value + '"]').click();
    return box;
  }
  function noteOn(w, doc, key, code, text) {
    const box = listingBox(doc, key, code), ta = box.querySelector(".lchkNote");
    ta.value = text;
    ta.dispatchEvent(new w.Event("change", { bubbles: true }));
    return box;
  }
  async function runCheck(doc, deals) {
    doc.getElementById("lchkDeals").value = String(deals || 500);
    doc.getElementById("lchkGo").click();
    return until(() => doc.getElementById("lchkRulingsLine") &&
      /questions checked|questions vérifiées/.test(doc.getElementById("lchkOut").textContent), 12000);
  }

  const R = await boot("course=chk-rulings&local=1", { stage: rulingsStage });
  const rw = R.dom.window, rd = rw.document;
  const otherCourse = { entries: { "o-one": { listings: { fixed: {
    ruling: "fine", note: "the other course, untouched", date: "2026-12-01T10:00:00.000Z",
    fingerprint: "abc", severity: "eye" } } } } };
  const folderStore = mockRulingsStore("folder", { "bank-check-rulings.json": JSON.stringify({
    version: 1, departmentNote: "keep me", courses: { "other-course": otherCourse } }) });
  rw.__LOCAL_LOADER._setCheckRulingsTestStore(folderStore);
  const rDownloads = [];
  rw.__LOCAL_LOADER._setDownloadHook((n, t, type) => rDownloads.push({ n, t, type }));
  ok(await runCheck(rd), "rulings: the check runs with the saved rulings read first");
  const boxes = rd.querySelectorAll(".lchkListing");
  ok(boxes.length === 5, "rulings: every displayed listing carries controls, bank-wide included (" + boxes.length + ")");
  ok(Array.prototype.every.call(boxes, (b) =>
      b.querySelectorAll('input[type="radio"]').length === 3 && b.querySelector(".lchkNote") &&
      /Your ruling on this listing/.test(b.textContent)),
    "rulings: fine as is, needs fixing, not ruled yet, and a note in the teacher's words, on each");
  const radioNames = Array.prototype.map.call(boxes, (b) => b.querySelector('input[type="radio"]').name);
  ok(new Set(radioNames).size === boxes.length, "rulings: radio groups are unique per listing");
  ok(/5 listings in all \(3 faults, 2 that need your eye\), 0 ruled fine as is, 0 flagged needs fixing, 5 not ruled yet/
      .test(rd.getElementById("lchkRulingsLine").textContent),
    "rulings: the live counts line starts honest: " + rd.getElementById("lchkRulingsLine").textContent);
  ok(/shared helper outside a question's own generator/.test(rd.getElementById("lchkOut").textContent),
    "rulings: the fingerprint limit is said on screen");

  /* One question, two rulings: the value listing is the point of
     r-value and is fine; its missing solution is not. */
  const fineNote = 'Lowest terms is the point. "2/6" <stays> & stays.';
  ruleOn(rd, "__bank__", "regunknown-crmarks", "fix");
  noteOn(rw, rd, "__bank__", "regunknown-crmarks", "r-ghost is a typo left from the conversion. Remove the registration.");
  ruleOn(rd, "r-value", "keyvalue", "fine");
  noteOn(rw, rd, "r-value", "keyvalue", fineNote);
  ruleOn(rd, "r-value", "nosolution", "fix");
  noteOn(rw, rd, "r-value", "nosolution", "Write the worked solution: name the lowest-terms step.");
  noteOn(rw, rd, "r-dup", "dupoption", "Thinking about this one; the department may want the question dropped.");
  ok(/1 ruled fine as is, 2 flagged needs fixing, 2 not ruled yet/.test(rd.getElementById("lchkRulingsLine").textContent),
    "rulings: counts update live, one question fine and flagged at once");
  ok(listingBox(rd, "r-value", "keyvalue").open,
    "rulings: marking a listing fine does not fold it under the teacher's hands");
  const savedOk = await until(() => /Rulings saved in bank-check-rulings\.json in this folder/
    .test(rd.getElementById("lchkSaveStatus").textContent) &&
    /Thinking about this one/.test(folderStore.files["bank-check-rulings.json"] || ""));
  ok(savedOk, "rulings: autosaved into the folder file, and the status says so");
  const savedDoc = JSON.parse(folderStore.files["bank-check-rulings.json"]);
  const savedEntries = savedDoc.courses["chk-rulings"].entries;
  ok(savedDoc.version === 1 && savedDoc.departmentNote === "keep me" &&
     JSON.stringify(savedDoc.courses["other-course"]) === JSON.stringify(otherCourse),
    "rulings file: versioned, unknown top field kept, the other course preserved whole");
  ok(savedEntries["__bank__"].listings["regunknown-crmarks"].ruling === "fix" &&
     savedEntries["r-value"].listings.keyvalue.ruling === "fine" &&
     savedEntries["r-value"].listings.keyvalue.note === fineNote &&
     savedEntries["r-value"].listings.nosolution.ruling === "fix",
    "rulings file: course, then entry or __bank__, then listing code; notes verbatim, quotes and all");
  ok(savedEntries["r-dup"].listings.dupoption.ruling === "" &&
     /Thinking about this one/.test(savedEntries["r-dup"].listings.dupoption.note) &&
     !savedEntries["r-fixed"],
    "rulings file: an unruled note persists, an untouched listing writes no record");
  ok(/^\d{4}-\d{2}-\d{2}T/.test(savedEntries["r-value"].listings.keyvalue.date) &&
     /^[0-9a-f]{28}$/.test(savedEntries["r-value"].listings.keyvalue.fingerprint) &&
     savedEntries["r-value"].listings.keyvalue.severity === "eye" &&
     savedEntries["r-value"].listings.keyvalue.fingerprint ===
       savedEntries["r-value"].listings.nosolution.fingerprint,
    "rulings file: an ISO date, no identity, and one entry fingerprint across its listings");
  ok(savedEntries["__bank__"].listings["regunknown-crmarks"].fingerprint !==
       savedEntries["r-value"].listings.keyvalue.fingerprint,
    "rulings file: the bank-wide listing carries its own fingerprint");

  /* The report as a repair brief. */
  rd.getElementById("lchkDownloadReport").click();
  const repDl = rDownloads[rDownloads.length - 1];
  ok(/^bank-check-report-chk-rulings-\d{4}-\d{2}-\d{2}\.txt$/.test(repDl.n) && repDl.type === "text/plain",
    "report: a plain text download, course and date in a safe name (" + repDl.n + ")");
  const rep = repDl.t;
  const iFix = rep.indexOf("\nNeeds fixing\n"), iUn = rep.indexOf("\nNot ruled yet"),
        iFine = rep.indexOf("\nFine as is: do not change these\n");
  ok(iFix > 0 && iFix < iUn && iUn < iFine,
    "report: needs fixing first, unruled next, fine last under do not change these");
  ok(/Instructions for whoever fixes the bank/.test(rep) &&
     /Fix only the listings under Needs fixing/.test(rep) &&
     /not ruled yet is not an instruction to change anything/.test(rep) &&
     /Honour the teacher's note/.test(rep) &&
     /Faults travel in families/.test(rep) &&
     /do not change anything on the strength of it beyond the listings already flagged/.test(rep) &&
     /One question can carry both/.test(rep) &&
     /Keep question ids and registrations/.test(rep) &&
     /whole revised bank file or files/.test(rep) &&
     /what you could not verify/.test(rep),
    "report: the tool-agnostic repair brief travels inside it, families and limits included");
  ok(/not a certification that the mathematics is right/.test(rep) &&
     /contains question wording, answers and worked solutions/.test(rep) &&
     /cannot tell whether a keyed answer is the right mathematics/.test(rep),
    "report: fine as is is a ruling, not a certification, and the wording warning stands");
  const fixSection = rep.slice(iFix, iUn), fineSection = rep.slice(iFine);
  ok(/Teacher note: r-ghost is a typo/.test(fixSection) &&
     /Teacher note: Write the worked solution/.test(fixSection) &&
     /The bank as a whole/.test(fixSection) && /r-value/.test(fixSection) &&
     /Question: Batch \d+:/.test(fixSection) && /Choices:/.test(fixSection),
    "report: flagged bank-wide and entry listings first, teacher notes prominent, whole questions kept");
  ok(fixSection.indexOf("Teacher note: Write the worked solution") < fixSection.indexOf("Question: Batch"),
    "report: the teacher's note stands before the dealt example, not under it");
  ok(/keyvalue/.test(fineSection) && rep.indexOf(fineNote) > iFine &&
     /Clean in this check/.test(fineSection) && /r-clean/.test(fineSection),
    "report: the fine listing last with its note verbatim, the clean line after it");
  ok(/Thinking about this one/.test(rep.slice(iUn, iFine)) && /r-fixed/.test(rep.slice(iUn, iFine)),
    "report: unruled listings and their notes in the middle, not instructions");
  rd.getElementById("lchkCopy").click();
  await sleep(80);
  ok(rw.__clipWrites.length === 1 && rw.__clipWrites[0] === rep,
    "report: Copy puts the same current brief on the clipboard");
  ok(rd.getElementById("lchkReport").value === rep, "report: the textarea stays current with the rulings");

  /* A stopped check never claims a listing is gone from a question
     it did not reach (the seam, with the real document). */
  const cancelledCompare = rw.__LOCAL_LOADER._chkCompareFlagged(
    { uncheckedKeys: ["r-value"] }, [], savedDoc, "chk-rulings");
  ok(cancelledCompare.before === 2 && cancelledCompare.uncompared === 1 && cancelledCompare.gone === 1 &&
     /could not be compared because the check stopped before its question/.test(cancelledCompare.text),
    "loop: a cancelled check counts the unreached flagged listing apart: " + cancelledCompare.text);
  ok(rw.__LOCAL_LOADER._chkRulingsParse('{"version":1,"courses":{"c":{"entries":{"e":{"listings":{"x":{"ruling":"maybe"}}}}}}}').malformed &&
     rw.__LOCAL_LOADER._chkRulingsParse("[1,2]").malformed &&
     !rw.__LOCAL_LOADER._chkRulingsParse("").malformed,
    "rulings file: structural junk is malformed, an absent file is not");

  /* The next check remembers: fine folded, flagged open, the
     before picture said plainly. */
  ok(await runCheck(rd), "rerun: the check runs again against the folder file");
  const fineBox = listingBox(rd, "r-value", "keyvalue");
  ok(fineBox && !fineBox.open && /Fine as is · \d{4}-\d{2}-\d{2}/.test(fineBox.querySelector("summary").textContent) &&
     fineBox.querySelector(".lchkNote").value === fineNote &&
     fineBox.querySelector('input[value="fine"]').checked,
    "rerun: a matching fine listing returns folded, labelled with ruling and date, note and controls inside");
  const fixBox = listingBox(rd, "r-value", "nosolution");
  ok(fixBox.open && /Needs fixing/.test(fixBox.querySelector("summary").textContent),
    "rerun: a flagged listing stays open and clearly flagged, because it is the work list");
  ok(/2 listings were flagged needs fixing before this check; 2 still appear and 0 no longer appear\./
      .test(rd.getElementById("lchkOut").textContent),
    "loop: the before picture on screen");
  ok(/1 ruled fine as is, 2 flagged needs fixing, 2 not ruled yet/.test(rd.getElementById("lchkRulingsLine").textContent),
    "rerun: the counts come back with the rulings");
  const savedText = folderStore.files["bank-check-rulings.json"];
  R.dom.window.close();

  /* ---------- 7. a changed question reopens its rulings ---------- */
  const CH = await boot("course=chk-rulings&local=1", { stage: rulingsChangedStage });
  const chw = CH.dom.window, chd = chw.document;
  const changedStore = mockRulingsStore("folder", { "bank-check-rulings.json": savedText });
  chw.__LOCAL_LOADER._setCheckRulingsTestStore(changedStore);
  ok(await runCheck(chd), "changed: the check runs on the edited bank");
  const staleBox = listingBox(chd, "r-value", "keyvalue");
  ok(staleBox.open && staleBox.querySelector('input[value=""]').checked &&
     !staleBox.querySelector('input[value="fine"]').checked,
    "changed: the fine ruling does not survive a generator edit; the listing is open and unruled");
  ok(/This question has changed since it was ruled on \d{4}-\d{2}-\d{2} \(the old ruling was fine as is\)/
      .test(staleBox.querySelector(".lchkRulingState").textContent) &&
     /counts as not ruled yet until you rule on it again/.test(staleBox.querySelector(".lchkRulingState").textContent) &&
     staleBox.querySelector(".lchkNote").value === fineNote,
    "changed: the old ruling and date are shown, the old note prefilled");
  ok(/0 ruled fine as is, 0 flagged needs fixing, 4 not ruled yet/.test(chd.getElementById("lchkRulingsLine").textContent),
    "changed: stale rulings count as unruled, never silently current: " +
    chd.getElementById("lchkRulingsLine").textContent);
  ok(/2 listings were flagged needs fixing before this check; 1 still appears and 1 no longer appears\./
      .test(chd.getElementById("lchkOut").textContent),
    "loop: the ghost registration is gone, the missing solution still appears");
  /* Editing only the note keeps the old ruling as previous and
     claims nothing. */
  noteOn(chw, chd, "r-value", "keyvalue", "Still the point, I think. Reading it again.");
  const noteSaved = await until(() => /Reading it again/.test(changedStore.files["bank-check-rulings.json"] || ""));
  const changedDoc = JSON.parse(changedStore.files["bank-check-rulings.json"]);
  const staleRec = changedDoc.courses["chk-rulings"].entries["r-value"].listings.keyvalue;
  ok(noteSaved && staleRec.ruling === "" && staleRec.previous && staleRec.previous.ruling === "fine" &&
     staleRec.previous.note === fineNote && staleRec.fingerprint !== staleRec.previous.fingerprint,
    "changed: a note-only edit saves unruled against the new fingerprint, the old ruling kept beside it");
  ok(!/Fine as is: do not change these\n  \[/.test(chd.getElementById("lchkReport").value) &&
     /the old ruling was fine as is/.test(chd.getElementById("lchkReport").value),
    "changed: the report never calls the stale listing fine");
  CH.dom.window.close();

  /* ---------- 8. the file-picker route: bridge, backup, download ---------- */
  const FB = await boot("course=chk-rulings&local=1", { stage: rulingsStage });
  const fbw = FB.dom.window, fbd = fbw.document;
  const bridge = mockRulingsStore("browser", { "bank-check-rulings.json": "{a sync accident" });
  fbw.__LOCAL_LOADER._setCheckRulingsTestStore(bridge);
  const fbDownloads = [];
  fbw.__LOCAL_LOADER._setDownloadHook((n, t, type) => fbDownloads.push({ n, t, type }));
  ok(await runCheck(fbd), "fallback: the check runs on the browser route");
  ok(/bank-check-rulings\.json could not be read, so it is being treated as empty/.test(fbd.getElementById("lchkOut").textContent) &&
     /dated backup copy is made before any save replaces it/.test(fbd.getElementById("lchkOut").textContent),
    "fallback: a malformed rulings file is warned about on the surface, treated as empty");
  ok(/kept in this browser only/.test(fbd.getElementById("lchkOut").textContent) &&
     !fbd.getElementById("lchkDownloadBackup").hidden,
    "fallback: browser only is labelled, and the unreadable backup can be downloaded");
  ruleOn(fbd, "r-dup", "dupoption", "fix");
  const bridgeSaved = await until(() => /Rulings saved in this browser only/
    .test(fbd.getElementById("lchkSaveStatus").textContent));
  const backupName = Object.keys(bridge.files).find((n) => /^bank-check-rulings\.backup-\d{4}-\d{2}-\d{2}\.json$/.test(n));
  ok(bridgeSaved && backupName && bridge.files[backupName] === "{a sync accident" &&
     bridge.writes.indexOf(backupName) < bridge.writes.lastIndexOf("bank-check-rulings.json") &&
     JSON.parse(bridge.files["bank-check-rulings.json"]).courses["chk-rulings"].entries["r-dup"].listings.dupoption.ruling === "fix",
    "fallback: the malformed raw text is backed up dated, before the save, never destroyed");
  ok(/Download the rulings file and place it in the bank folder, replacing the older copy/
      .test(fbd.getElementById("lchkSaveStatus").textContent),
    "fallback: the save status carries the teacher's step, honestly");
  fbd.getElementById("lchkDownloadRulings").click();
  const rulingsDl = fbDownloads[fbDownloads.length - 1];
  ok(rulingsDl.n === "bank-check-rulings.json" &&
     JSON.parse(rulingsDl.t).courses["chk-rulings"].entries["r-dup"].listings.dupoption.ruling === "fix" &&
     /Place bank-check-rulings\.json in the bank folder/.test(fbd.getElementById("lchkStatus").textContent),
    "fallback: the rulings download is the file to place in the folder, and says so");
  fbd.getElementById("lchkDownloadBackup").click();
  ok(fbDownloads[fbDownloads.length - 1].t === "{a sync accident",
    "fallback: the backup download is the unreadable file exactly as found");
  /* Precedence: a file that was in the folder at the read is the
     shared truth; the bridge is read only when the folder held
     none. */
  const placed = JSON.stringify({ version: 1, courses: { "chk-rulings": { entries: {} } }, placedByHand: true });
  const precedence = await fbw.__LOCAL_LOADER._chkRulingsLoad("BankFolder", placed);
  ok(precedence.source === "staged-file" && precedence.doc.placedByHand === true,
    "fallback: a placed folder file wins over the browser bridge");
  const bridgeOnly = await fbw.__LOCAL_LOADER._chkRulingsLoad("BankFolder", null);
  ok(bridgeOnly.source === "browser" && bridgeOnly.doc.courses["chk-rulings"],
    "fallback: the bridge is read when the folder held no file");
  /* The folder route's malformed save, directly: backup first. */
  const badFolder = mockRulingsStore("folder", { "bank-check-rulings.json": "not json at all" });
  fbw.__LOCAL_LOADER._setCheckRulingsTestStore(badFolder);
  const badLoaded = await fbw.__LOCAL_LOADER._chkRulingsLoad("BankFolder", null);
  fbw.__LOCAL_LOADER._chkUpdateRulingDoc(badLoaded.doc, "chk-rulings",
    { key: "r-dup", code: "dupoption", ruling: "fix", note: "", date: new Date().toISOString(),
      fingerprint: "x", severity: "fault", previous: null });
  await fbw.__LOCAL_LOADER._chkRulingsSave(badLoaded);
  const badBackup = Object.keys(badFolder.files).find((n) => /backup-\d{4}-\d{2}-\d{2}/.test(n));
  ok(badLoaded.malformed === false && badBackup && badFolder.files[badBackup] === "not json at all" &&
     badFolder.writes[0] === badBackup,
    "malformed: the folder backup is written before any save replaces the file");
  /* A refused folder permission and a failing write are failures,
     never dressed as saves; the page keeps the rulings and the
     download. */
  const denied = mockRulingsStore("folder", {});
  denied.handle = { name: "BankFolder", queryPermission: () => Promise.resolve("denied") };
  fbw.__LOCAL_LOADER._setCheckRulingsTestStore(denied);
  const deniedLoaded = await fbw.__LOCAL_LOADER._chkRulingsLoad("BankFolder", null);
  let deniedError = "";
  await fbw.__LOCAL_LOADER._chkRulingsSave(deniedLoaded).catch((e) => { deniedError = String(e.message || e); });
  ok(/permission to write to the folder was not granted/.test(deniedError) && !denied.writes.length,
    "save: a refused readwrite permission writes nothing and says why");
  bridge.writeFile = () => Promise.reject(new Error("the disk said no"));
  ruleOn(fbd, "r-fixed", "fixed", "fine");
  const saveFailed = await until(() => /The rulings could not be saved: the disk said no/
    .test(fbd.getElementById("lchkSaveStatus").textContent));
  ok(saveFailed && /still on this page\. Download the rulings file/.test(fbd.getElementById("lchkSaveStatus").textContent),
    "save: a failed write is said plainly, with the download as the way out");
  fbd.getElementById("lchkDownloadRulings").click();
  ok(JSON.parse(fbDownloads[fbDownloads.length - 1].t).courses["chk-rulings"].entries["r-fixed"].listings.fixed.ruling === "fine",
    "save: the download still carries the ruling the write could not");
  /* Clearing, duplicate ids, registration fingerprints, and a
     bank-wide fingerprint that ignores the page language. */
  const clearDoc = { version: 1, courses: {} };
  const clearLi = { key: "e", code: "fixed", ruling: "fine", note: "n", date: new Date().toISOString(),
    fingerprint: "x", severity: "eye", previous: null };
  fbw.__LOCAL_LOADER._chkUpdateRulingDoc(clearDoc, "c", clearLi);
  clearLi.ruling = ""; clearLi.note = "  ";
  fbw.__LOCAL_LOADER._chkUpdateRulingDoc(clearDoc, "c", clearLi);
  ok(!clearDoc.courses.c.entries.e, "rulings file: clearing the ruling and the note removes the record");
  const dupListings = fbw.__LOCAL_LOADER._chkListings({ bankIssues: [], entries: [
    { id: "twice", fingerprint: "a", issues: [{ severity: "eye", code: "fixed", label: "x", count: 1, examples: [] }] },
    { id: "twice", fingerprint: "b", issues: [{ severity: "eye", code: "fixed", label: "x", count: 1, examples: [] }] }] });
  ok(dupListings[0].key === "twice" && dupListings[1].key === "twice#2",
    "rulings: a question id registered twice keeps its listings apart");
  const fpEntry = { id: "e", unit: 1, level: 2, kind: "sr", indicators: ["1.1"], gen: function () { return 1; } };
  ok(fbw.__LOCAL_LOADER._chkEntryFingerprint(fpEntry, { crmarks: { e: 2 } }) !==
       fbw.__LOCAL_LOADER._chkEntryFingerprint(fpEntry, { crmarks: { e: 3 } }) &&
     fbw.__LOCAL_LOADER._chkEntryFingerprint(fpEntry, { crmarks: { e: 2 } }) ===
       fbw.__LOCAL_LOADER._chkEntryFingerprint(fpEntry, { crmarks: { e: 2 } }),
    "fingerprint: stable, and a marks registration change moves it");
  const bankIssue = (label) => ({ bankIssues: [{ severity: "fault", code: "regunknown-crmarks",
    label: label, count: 1, examples: ["r-ghost"], _fpParts: ["crmarks:r-ghost"] }], entries: [] });
  ok(fbw.__LOCAL_LOADER._chkListings(bankIssue("English words"))[0].fingerprint ===
       fbw.__LOCAL_LOADER._chkListings(bankIssue("Des mots français"))[0].fingerprint,
    "fingerprint: a bank-wide listing hashes its facts, never the localized label");
  FB.dom.window.close();

  /* ---------- 9. French rulings surface ---------- */
  const FR = await boot("course=chk-rulings-fr&local=1", { stage: rulingsFrStage, lang: "fr" });
  const frw = FR.dom.window, frd = frw.document;
  frw.__LOCAL_LOADER._setCheckRulingsTestStore(mockRulingsStore("folder", {}));
  const frDownloads = [];
  frw.__LOCAL_LOADER._setDownloadHook((n, t, type) => frDownloads.push({ n, t, type }));
  ok(await runCheck(frd), "french rulings: the check runs");
  const frText = frd.getElementById("localCheckBox").textContent;
  ok(/Votre décision sur ce point/.test(frText) && /Correct tel quel/.test(frText) &&
     /À corriger/.test(frText) && /Pas encore jugé/.test(frText) &&
     /Décisions : 5 points en tout/.test(frText) &&
     /Télécharger le rapport/.test(frText) && /Télécharger le fichier de décisions/.test(frText),
    "french rulings: controls, counts and downloads in the teacher's language");
  ruleOn(frd, "r-dup", "dupoption", "fix");
  noteOn(frw, frd, "r-dup", "dupoption", "La collision est réelle; protégez les nombres.");
  frd.getElementById("lchkDownloadReport").click();
  const frRep = frDownloads[frDownloads.length - 1].t;
  ok(/Instructions pour la personne qui corrige la banque/.test(frRep) &&
     frRep.indexOf("\nÀ corriger\n") < frRep.indexOf("\nPas encore jugés") &&
     frRep.indexOf("\nPas encore jugés") < frRep.indexOf("\nCorrects tels quels : ne changez pas ceux-ci\n") &&
     /Note de l'enseignant : La collision est réelle/.test(frRep) &&
     /Question : Pick \d+\./.test(frRep),
    "french rulings: the repair brief in French, the bank's own wording verbatim inside it");
  await until(() => /Décisions enregistrées/.test(frd.getElementById("lchkSaveStatus").textContent));
  FR.dom.window.close();

  /* ---------- 10. Level 3 highlighted for teacher review ---------- */
  const L3 = await boot("course=chk-level3&local=1", { stage: level3Stage });
  const l3w = L3.dom.window, l3d = l3w.document;
  const l3Store = mockRulingsStore("folder", {});
  l3w.__LOCAL_LOADER._setCheckRulingsTestStore(l3Store);
  const l3Downloads = [];
  l3w.__LOCAL_LOADER._setDownloadHook((n, t, type) => l3Downloads.push({ n, t, type }));
  const l3res = l3w.__LOCAL_LOADER._checkBankCore(null, 120);
  console.log("level3 bank: " + JSON.stringify(l3res.summary));
  const l3By = {}; l3res.entries.forEach((r) => { l3By[r.id] = r; });
  const l3Issue = (id) => (l3By[id].issues || []).find((i) => i.code === "level3");
  ok(l3res.summary.faults === 0 && l3res.summary.courseEntries === 5 &&
     l3res.summary.level1Course === 1 && l3res.summary.level2Course === 2 &&
     l3res.summary.level3Course === 2 && l3res.summary.levelOtherCourse === 0 &&
     l3res.summary.level3Enrich === 1 &&
     l3res.summary.level3Pk === 1 && l3res.summary.level3NoBasis === 1 &&
     l3res.summary.lowNoBasis === 2,
    "level3: counts keep course, enrichment and prior knowledge apart, bases counted");
  ok(l3Issue("l3-written") && l3Issue("l3-written").severity === "eye" && l3Issue("l3-mc") && l3Issue("l3-enrich"),
    "level3: every course and enrichment Level 3 entry is a needs-your-eye listing, never a fault");
  ok(!l3Issue("l3-pk") && l3By["l3-pk"].issues.length === 0,
    "level3: prior-knowledge Level 3 is provenance and is not highlighted at all");
  const writtenEx = l3Issue("l3-written").examples[0];
  ok(/The house standard: Level 3 is analyse, justify, evaluate, prove, or transfer/.test(writtenEx) &&
     /surviving Level 3 is mostly written judgement and proof/.test(writtenEx) &&
     /Long is not higher, working backwards is not Level 3 when the indicator names the construction, and context does not raise a level by decoration/.test(writtenEx),
    "level3: the standard and its cautions stand in the listing, in plain words");
  ok(/Level basis given: The student must decide which claim holds for every value and prove it/.test(writtenEx) &&
     /Question: A student claims that x \+ \d+ is always greater than x\./.test(writtenEx) &&
     /Worked solution:/.test(writtenEx) && !/Multiple choice, judged as delivered/.test(writtenEx),
    "level3: the written listing carries its basis and the whole question, no choices note");
  const mcEx = l3Issue("l3-mc").examples[0];
  console.log("  l3-mc example:\n" + mcEx.split("\n").map((l) => "    " + l).join("\n"));
  ok(/No level basis was given\. The bank recipe requires one for every entry/.test(mcEx),
    "level3: a missing Level 3 basis is said plainly in its own listing");
  ok(/Multiple choice, judged as delivered, choices included: can this be answered by elimination, back-substitution, estimation, surface cues, or recognising a taught set piece, without carrying out the analysis\?/.test(mcEx) &&
     /\nChoices:\n/.test(mcEx) && /\[key\]/.test(mcEx),
    "level3: multiple choice carries the delivered-item note and every choice, key marked");
  ok(/^enrichment, registered Level 3/.test(l3Issue("l3-enrich").label),
    "level3: enrichment is marked as enrichment in its listing");
  ok(["low-based", "low-one", "low-two"].every((id) => l3By[id].issues.length === 0),
    "level3: missing Level 1 and 2 bases earn no listing each");
  const l3Report0 = l3w.__LOCAL_LOADER._checkReportText(l3res);
  ok(/Levels of the 5 course questions checked: Level 1: 1 \(20%\), Level 2: 2 \(40%\), Level 3: 2 \(40%\)\. Each Level 3 question is listed below for your judgement against the house standard\./.test(l3Report0) &&
     !/quota|not a verdict|not verdicts/.test(l3Report0),
    "level3: the plain Level 1, 2 and 3 breakdown, counts and percentages, no editorializing");
  const l3Cancelled = ev(L3.dom, `(function(){
    var r=window.__LOCAL_LOADER._checkBankCore(BANK.slice(0,3),20);
    r.cancelled=true; r.unchecked=BANK.length-3;
    return window.__LOCAL_LOADER._checkReportText(r); })()`);
  ok(/Levels of the 3 course questions checked: Level 1: 0 \(0%\), Level 2: 1 \(33%\), Level 3: 2 \(67%\)\. Each Level 3 question is listed below for your judgement against the house standard\. This check stopped early, so the breakdown covers only the questions checked\./.test(l3Cancelled),
    "level3: a cancelled check breaks down only what it reached, and says so");
  ok(/1 enrichment question is also registered Level 3 and is listed, marked as enrichment, outside that breakdown\./.test(l3Report0) &&
     /1 prior-knowledge question is registered Level 3, outside that breakdown; its level records what it was where it was taught, so it is not highlighted as course Level 3\./.test(l3Report0),
    "level3: enrichment and prior knowledge named outside the breakdown, honestly");
  ok(/Level basis: 1 highlighted Level 3 question carries no level basis \(said in its listing\), and 2 Level 1 or 2 questions carry none either\./.test(l3Report0) &&
     /counted here rather than listed one by one/.test(l3Report0),
    "level3: missing bases as one quiet count line");
  ok(/A flagged Level 3 review is itself about the level or its basis/.test(l3Report0) &&
     /never inflate a basis note to defend a level the question as delivered does not hold/.test(l3Report0),
    "level3: the repair brief knows a flagged review may change the level, on the teacher's note");

  ok(await runCheck(l3d), "level3 surface: the check runs");
  ok(/Levels of the 5 course questions checked: Level 1: 1 \(20%\), Level 2: 2 \(40%\), Level 3: 2 \(40%\)/
      .test(l3d.getElementById("lchkOut").textContent),
    "level3 surface: the full breakdown stands on screen with the summary");
  ok(!/quota|not verdicts/.test(l3d.getElementById("localCheckBox").textContent),
    "level3 surface: the limits lines carry no quota-or-verdict editorializing either");
  ok(listingBox(l3d, "l3-written", "level3") && listingBox(l3d, "l3-mc", "level3") &&
     listingBox(l3d, "l3-enrich", "level3") && !listingBox(l3d, "l3-pk", "level3"),
    "level3 surface: ruling controls on the highlighted three, none on prior knowledge");
  ruleOn(l3d, "l3-written", "level3", "fine");
  noteOn(l3w, l3d, "l3-written", "level3", "Real judgement, no template. It holds.");
  ruleOn(l3d, "l3-mc", "level3", "fix");
  noteOn(l3w, l3d, "l3-mc", "level3", "Elimination answers this. Re-level it to 2 and write the basis.");
  const l3Saved = await until(() => /Elimination answers this/.test(l3Store.files["bank-check-rulings.json"] || ""));
  ok(l3Saved && JSON.parse(l3Store.files["bank-check-rulings.json"])
      .courses["chk-level3"].entries["l3-written"].listings.level3.ruling === "fine",
    "level3: rulings persist in the folder file like every other listing");
  l3d.getElementById("lchkDownloadReport").click();
  const l3Rep = l3Downloads[l3Downloads.length - 1].t;
  ok(l3Rep.indexOf("Teacher note: Elimination answers this") > l3Rep.indexOf("\nNeeds fixing\n") &&
     l3Rep.indexOf("Teacher note: Elimination answers this") < l3Rep.indexOf("\nNot ruled yet") &&
     l3Rep.indexOf("Real judgement, no template") > l3Rep.indexOf("\nFine as is: do not change these\n"),
    "level3: the report carries the flagged and fine reviews with their notes, in order");
  ok(await runCheck(l3d), "level3 rerun: the check runs again");
  const l3Fine = listingBox(l3d, "l3-written", "level3");
  ok(l3Fine && !l3Fine.open && /Fine as is/.test(l3Fine.querySelector("summary").textContent) &&
     l3Fine.querySelector(".lchkNote").value === "Real judgement, no template. It holds." &&
     listingBox(l3d, "l3-mc", "level3").open,
    "level3 rerun: the fine review folds with its note inside, the flagged one stays open");
  L3.dom.window.close();

  /* The same bank under a French teacher: chrome French, the
     bank's own wording and basis verbatim. */
  const L3F = await boot("course=chk-level3&local=1", { stage: level3Stage, lang: "fr" });
  const l3fw = L3F.dom.window, l3fd = l3fw.document;
  l3fw.__LOCAL_LOADER._setCheckRulingsTestStore(mockRulingsStore("folder", {}));
  ok(await runCheck(l3fd), "level3 french: the check runs");
  const l3fText = l3fd.getElementById("lchkOut").textContent;
  ok(/Niveaux des 5 questions de cours vérifiées : niveau 1 : 1 \(20 %\), niveau 2 : 2 \(40 %\), niveau 3 : 2 \(40 %\)\. Chaque question de niveau 3 est listée ci-dessous pour votre jugement contre la norme de la maison\./.test(l3fText) &&
     /La norme de la maison : le niveau 3, c'est analyser, justifier, évaluer, prouver/.test(l3fText) &&
     /Aucune base du niveau n'a été donnée/.test(l3fText) &&
     /Choix multiple, jugé tel que livré, choix compris/.test(l3fText) &&
     /enrichissement, enregistrée au niveau 3/.test(l3fText) &&
     /elle n'est pas soulignée comme du niveau 3 de cours/.test(l3fText),
    "level3 french: breakdown, standard, basis and delivered-item note in the teacher's language");
  ok(/The student must decide which claim holds for every value and prove it/.test(l3fText) &&
     /A student claims that x \+/.test(l3fText),
    "level3 french: the bank's basis and wording verbatim inside the French chrome");
  L3F.dom.window.close();

  console.log("\ncheck-local-bankcheck: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e && e.stack || e); process.exit(2); });
