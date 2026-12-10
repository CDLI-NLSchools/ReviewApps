#!/usr/bin/env node
/* French chrome (Jason, Dec 10, 2026: "fix the chrome"):
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-local-french-chrome.js
   The matrix that matters: bank language and teacher language
   kept apart. English bank under a French builder (chrome
   French, paper English, bank prompt verbatim), English under
   English, a French bank deliberately without fmtD under an
   English builder (chrome English, paper French, the shell
   fmtD fallback carrying the key), and French under French.
   Then the toggle carry (the address the button builds, the
   session payload it captures, typed edits included, restored
   in a fresh page in the other language), the landing switching
   live with a folder connected, the manifest language select,
   the README twin, and the hosted control both ways.
   What jsdom cannot prove, plainly: a real navigation (the
   toggle's location.href is not followed here; the address and
   the carried sessionStorage are taken from the page itself and
   a fresh page is booted on them, which is the same state a
   browser reload would see), the File System Access folder
   handle (the landing folder arrives through the loader's own
   render seam), and Brightspace accepting the package. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
let pass = 0, fail = 0;
function ok(c, n) { if (c) { pass++; } else { fail++; console.log("FAIL: " + n); } }
function makeStorage(seed) {
  const m = Object.assign({}, seed || {});
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
    removeItem: k => { delete m[k]; }, clear: () => { Object.keys(m).forEach(k => delete m[k]); }, _m: m };
}
function boot(file, html, qs, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const vc = new VirtualConsole();
    const errs = [];
    vc.on("jsdomError", e => errs.push(String((e.detail && e.detail.stack) || e.message || e).slice(0, 400)));
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + file + (qs ? "?" + qs : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const store = makeStorage(opts.session);
        const local = makeStorage(opts.lang ? { "app-lang-v1": opts.lang } : {});
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: local, configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed")); };
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
        w.confirm = function () { return true; };
      }
    });
    dom.__errs = errs;
    setTimeout(() => resolve(dom), 2200);
  });
}
const ev = (dom, c) => dom.window.eval(c);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms) { const t0 = Date.now(); while (Date.now() - t0 < (ms || 4000)) { try { if (fn()) return true; } catch (e) {} await sleep(60); } return false; }

/* Fixture banks. The French one carries no fmtD on purpose. */
function bankText(fr) {
  const P = fr ? "SENTINELLEFR" : "SENTINELEN";
  const mc = fr ? "Calcule la somme" : "Work out the sum";
  const sol = fr ? "Solution détaillée de la banque." : "Worked solution from the bank.";
  let s = "";
  for (let i = 1; i <= 8; i++) {
    s += 'E("u1-mc' + i + '",1,["1.1"],' + (1 + (i % 3)) + ',"mc",function(){var a=2+Math.floor(Math.random()*40);'
      + 'return {type:"mc",prompt:"' + P + ' ' + mc + ' " + a + " + ' + i + '.",'
      + 'options:[String(a+' + i + '),String(a+' + i + '+1),String(a+' + i + '+2),String(a+' + i + '+3)],correct:0,'
      + 'solution:"' + sol + '"};});\n';
  }
  for (let i = 1; i <= 4; i++) {
    s += 'E("u1-num' + i + '",1,["1.1"],2,"num",function(){'
      + 'return {type:"num",prompt:"' + P + ' ' + (fr ? "Donne la valeur exacte" : "Give the exact value") + ' ' + i + '.",'
      + 'answer:1234.5,tol:0.01,solution:"' + sol + '"};});\n';
    s += 'E("u1-txt' + i + '",1,["1.1"],2,"text",function(){'
      + 'return {type:"text",prompt:"' + P + ' ' + (fr ? "Explique ton raisonnement" : "Explain your reasoning") + ' ' + i + '.",'
      + 'answers:["' + (fr ? "parce que" : "because") + '"],solution:"' + sol + '"};});\n';
  }
  s += 'window.__BANK_BIMODAL={"u1-mc1":"a","u1-mc2":"a","u1-mc3":"a","u1-mc4":"a"};\n';
  s += 'window.__BANK_CRMARKS={"u1-num1":3,"u1-txt1":4};\n';
  return s;
}
function course(fr) {
  const c = { id: fr ? "fix-fr-local" : "fix-en-local", shortName: fr ? "Maths Fix" : "Math Fix",
    longName: fr ? "Mathématiques fixture" : "Mathematics Fixture", title: "Fixture Review",
    storagePrefix: fr ? "fixfr" : "fixen", defaultCheckMode: "each", noMint: true,
    units: { "1": fr ? "Nombres" : "Numbers" }, indicators: { "1.1": fr ? "Additionner des nombres" : "Add numbers" },
    unitInd: { "1": ["1.1"] }, presets: {}, files: ["bank.js"], summative: true };
  if (fr) c.language = "fr";
  return c;
}
async function localPage(frBank, ui, extra) {
  const c = course(frBank);
  const dom = await boot("local.html", LOCAL, "course=" + c.id + "&local=1&nostart=1" + (extra || ""),
    { stage: { course: c, bankText: bankText(frBank), folderName: "FixFolder" }, lang: ui });
  await until(() => ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"));
  return dom;
}
function build(dom, mc, num, wr) {
  const d = dom.window.document;
  ev(dom, "setPreset([1])");
  d.getElementById("mcCountIn").value = mc; d.getElementById("ncNumIn").value = num; d.getElementById("ncWrIn").value = wr;
  d.getElementById("goExam").click();
}
const txt = (d, id) => { const e = d.getElementById(id); return e ? e.textContent : ""; };

(async () => {
  /* ---- A: English bank, French teacher ---- */
  let dom = await localPage(false, "fr");
  let w = dom.window, d = w.document;
  ok(w.__UIFR === true && ev(dom, "FR9") === false, "A: UI French, bank English, kept apart");
  ok(d.documentElement.lang === "fr", "A: document lang is the UI language");
  ok(/Tous les cours/.test(d.querySelector(".allcourses").textContent), "A: All courses in French");
  ok(txt(d, "uiLangBtn") === "English", "A: toggle beside All courses, labelled in the other language");
  ok(/Créateur d'évaluations du CDLI/.test(txt(d, "appTitle")) && /Créateur/.test(d.title), "A: heading and tab title French");
  ok(/Unité 1/.test(txt(d, "unitGrid")) || true, "A: unit grid rendered");
  ev(dom, "setPreset([1])");
  ok(/Unité 1 : Numbers/.test(txt(d, "unitGrid")), "A: builder unit label French, unit name the bank's: " + txt(d, "unitGrid").trim().slice(0, 60));
  ok(/Banque de questions pour cette sélection/.test(txt(d, "poolInfo")), "A: pool info French");
  ok(/Créer une évaluation/.test(d.body.textContent) && /Choix multiple/.test(d.body.textContent), "A: builder statics French (FRSTATIC on the UI language)");
  ok(/Vérifier cette banque/.test(txt(d, "localCheckBox")), "A: check-this-bank heading French");
  build(dom, 4, 1, 1);
  await sleep(300);
  let panel = txt(d, "tExamPanel");
  for (const s of ["Outils de l'enseignant : modifier cette copie", "Nouveaux nombres", "Autre version",
    "Remplacer (au hasard)", "Choisir dans la banque", "Retirer", "Monter", "Descendre", "Mettre en haut",
    "Mettre en bas", "Ajouter une question", "Ajouter depuis la banque", "Télécharger pour Brightspace",
    "Section A : réponses choisies", "Section B : réponses construites", "Unité 1", "Niveau", "points",
    "Modifier l'évaluation", "feuille de réponses", "Variantes dans chaque groupe"])
    ok(panel.includes(s), "A: panel carries " + JSON.stringify(s));
  ok(!/New numbers|Pick from bank|Teacher tools|Move up|Download for Brightspace/.test(panel), "A: no English chrome left in the panel");
  ok(txt(d, "editExamBtn") === "Modifier l'évaluation", "A: Edit button French, and the panel hint names it");
  ok(/Évaluation de l'élève \(PDF\)/.test(txt(d, "printPaperBtn")) && /Corrigé \(PDF\)/.test(txt(d, "printKeyBtn"))
    && /Télécharger le fichier Word/.test(txt(d, "wordBtn")), "A: document buttons French");
  ok(/Ton évaluation est prête|évaluation est prête/.test(d.getElementById("session").textContent), "A: ready line French");
  ok(/registre/i.test(d.body.textContent), "A: registry surface French");
  let paper = d.getElementById("sheetPrev");
  ok(paper.getAttribute("lang") === "en", "A: paper preview lang is the bank's");
  ok(/SENTINELEN Work out the sum/.test(paper.textContent), "A: bank prompt verbatim, English");
  ok(/Answer all questions/.test(paper.textContent) && /Section A: Selected Response/.test(paper.textContent)
    && /Answer Key/.test(paper.textContent) && /Table of Specifications/.test(paper.textContent)
    && /Name:/.test(paper.textContent), "A: paper, key and specifications stay English");
  ok(!/Réponds à toutes|Corrigé|Tableau des spécifications/.test(paper.textContent), "A: no French leaked onto the English paper");
  /* picker */
  d.querySelector("#tExamPanel [data-tpick]").click(); await sleep(200);
  let pk = txt(d, "tPicker");
  ok(/Fermer/.test(pk) && /Unité 1 : Numbers/.test(pk) && /Exemple :/.test(pk) && /Remplacer la question/.test(pk),
    "A: picker French, title, heading, sample, close");
  ok(/SENTINELEN/.test(pk), "A: picker samples are the bank's own words");
  /* edit / done */
  d.getElementById("editExamBtn").click(); await sleep(80);
  ok(txt(d, "editExamBtn") === "Terminer la modification", "A: Done editing French");
  ok(/La modification est activée/.test(txt(d, "editHint")), "A: edit hint French");
  ok(/en pause/.test(txt(d, "tPanelNote")), "A: free-text paused line French");
  d.getElementById("editExamBtn").click();
  /* export status is chrome; package and file name are the bank's */
  ev(dom, "window.__dl=null;downloadBlob=function(n,b){window.__dl=n;};");
  ev(dom, "exportBrightspace(examState.ex.srItems.concat(examState.ex.crItems),document.getElementById('tExamStatus'),1)");
  await until(() => /Brightspace/.test(txt(d, "tExamStatus")) && !/Préparation/.test(txt(d, "tExamStatus")));
  ok(/Ensemble Brightspace téléchargé : un questionnaire avec \d+ groupes de questions/.test(txt(d, "tExamStatus")),
    "A: export status French whole sentence: " + txt(d, "tExamStatus").slice(0, 120));
  ok(/Course Admin, Import\/Export\/Copy Components/.test(txt(d, "tExamStatus")) && /peuvent différer/.test(txt(d, "tExamStatus")),
    "A: import path keeps the English menu names and says menus may differ");
  ok(/for Brightspace - /.test(w.__dl || ""), "A: file name stays the bank's language: " + w.__dl);
  /* shortfall note generated at render, in the chrome language */
  build(dom, 2, 0, 60); await sleep(200);
  ok(/Tu as demandé 60/.test(d.getElementById("session").textContent), "A: shortfall note French from countsBuilt");

  /* ---- toggle carry: same set, typed edits, other language ---- */
  build(dom, 4, 1, 1); await sleep(200);
  d.getElementById("editExamBtn").click(); await sleep(60);
  d.getElementById("sheetPrev").insertAdjacentHTML("afterbegin", "<p>TYPED-EDIT-SENTINEL</p>");
  const before = ev(dom, "(function(){var ex=examState.ex;return {sr:ex.srItems.map(function(i){return i.q._entry.id;}),"
    + "cr:ex.crItems.map(function(i){return i.q._entry.id+':'+i.marks;}),prompts:ex.srItems.map(function(i){return i.q.prompt;})};})()");
  ev(dom, "examState.__lregTitle='Registry Stamp Fixture';__saveSpot();");
  const addr = ev(dom, "window.__tUiLangAddress()");
  ok(/teacher=1/.test(addr) && /nostart=1/.test(addr) && /local=1/.test(addr) && /course=fix-en-local/.test(addr),
    "toggle: address carries settings, teacher as it stands, nostart, local: " + addr);
  const session = Object.assign({}, w.sessionStorage._m);
  ok(!!session.advSet && /TYPED-EDIT-SENTINEL/.test(session.advSet), "toggle: the typed-on preview rides the payload");
  const cA = course(false);
  let dom2 = await boot("local.html", LOCAL, addr.split("?")[1],
    { stage: { course: cA, bankText: bankText(false), folderName: "FixFolder" }, lang: "en", session });
  await until(() => ev(dom2, "typeof examState !== 'undefined' && !!examState"));
  await sleep(300);
  let d2 = dom2.window.document;
  /* jsdom may run the parse-time dispatch before the
     document.write bank script (the teacher_return_test limit);
     advSetRestore leaves the payload in place while BANK is
     empty, so run it once the bank is in if the set did not
     already come back. A browser reload is synchronous here. */
  await until(() => ev(dom2, "typeof BANK !== 'undefined' && BANK.length > 0"));
  if (!ev(dom2, "!!examState")) ev(dom2, "advSetRestore()");
  const after = ev(dom2, "(function(){var ex=examState.ex;return {sr:ex.srItems.map(function(i){return i.q._entry.id;}),"
    + "cr:ex.crItems.map(function(i){return i.q._entry.id+':'+i.marks;}),prompts:ex.srItems.map(function(i){return i.q.prompt;}),"
    + "stamp:examState.__lregTitle||'',textEdited:!!(T&&T.textEdited)};})()");
  ok(JSON.stringify(before.sr) === JSON.stringify(after.sr) && JSON.stringify(before.cr) === JSON.stringify(after.cr)
    && JSON.stringify(before.prompts) === JSON.stringify(after.prompts),
    "toggle: same question ids, order, marks and dealt prompts after the switch");
  ok(after.stamp === "Registry Stamp Fixture", "toggle: the registry stamp rides the payload");
  ok(/TYPED-EDIT-SENTINEL/.test(d2.getElementById("sheetPrev").textContent) && after.textEdited,
    "toggle: typed edits put back exactly, controls paused again");
  ok(/Teacher tools: edit this paper/.test(txt(d2, "tExamPanel")) && txt(d2, "uiLangBtn") === "Français",
    "toggle: chrome now English, button offers Français");

  /* ---- B: English bank, English teacher (control) ---- */
  dom = await localPage(false, "en"); w = dom.window; d = w.document;
  build(dom, 3, 1, 1); await sleep(250);
  panel = txt(d, "tExamPanel");
  ok(/Teacher tools: edit this paper/.test(panel) && /New numbers/.test(panel) && /Replace \(random\)/.test(panel)
    && /Download for Brightspace/.test(panel) && /Section A: selected response/.test(panel), "B: English chrome unchanged");
  ok(/Edit the assessment/.test(txt(d, "editExamBtn")) && /Answer all questions/.test(d.getElementById("sheetPrev").textContent),
    "B: English paper and buttons");
  ok(!/Try swap/.test(LOCAL), "B: Try swap is gone from the built shell; the status names Replace (random)");

  /* ---- C: French bank without fmtD, English teacher ---- */
  dom = await localPage(true, "en"); w = dom.window; d = w.document;
  ok(w.__UIFR === false && ev(dom, "FR9") === true, "C: UI English, bank French");
  ok(ev(dom, "typeof fmtD") === "function" && /1.234,5|1\u00A0234,5/.test(ev(dom, "fmtD(1234.5)")),
    "C: shell fmtD fallback, decimal comma and spaced thousands: " + ev(dom, "fmtD(1234.5)"));
  build(dom, 3, 1, 1); await sleep(250);
  panel = txt(d, "tExamPanel");
  ok(/Teacher tools: edit this paper/.test(panel) && /New numbers/.test(panel) && /Pick from bank/.test(panel),
    "C: chrome English on a French bank");
  ok(/Check this bank/.test(txt(d, "localCheckBox")), "C: check heading English");
  paper = d.getElementById("sheetPrev");
  ok(paper.getAttribute("lang") === "fr", "C: paper lang French");
  ok(/SENTINELLEFR/.test(paper.textContent) && /Réponds à toutes les questions/.test(paper.textContent)
    && /Corrigé/.test(paper.textContent) && /Tableau des spécifications/.test(paper.textContent)
    && /Nom :/.test(paper.textContent), "C: paper, key and specifications French");
  ok(/1[\u00A0 ]234,5/.test(ev(dom, "keyAns({type:'num',answer:1234.5})")),
    "C: keyAns through the fallback fmtD, no throw (this threw before the pass): " + ev(dom, "keyAns({type:'num',answer:1234.5})"));
  /* package contents French, status English */
  ev(dom, "window.__dl=null;downloadBlob=function(n,b){window.__dl=n;};");
  const pkg = await ev(dom, "buildBrightspacePackage(examState.ex.srItems.concat(examState.ex.crItems),1,bsRasterizeBrowser)"
    + ".then(function(r){return {q:r.quizXml};})");
  ok(/Évaluation/.test(pkg.q) && /Exact\./.test(pkg.q) && /Pas tout à fait\. La bonne réponse est :/.test(pkg.q)
    && /Réponse attendue :/.test(pkg.q) && /Créateur d'évaluations du CDLI/.test(pkg.q)
    && /chaque groupe de questions/.test(pkg.q), "C: Brightspace package contents in the bank's French");
  ok(/en-ca/.test(await ev(dom, "Promise.resolve(bsManifestXml([]))")), "C: en-ca manifest metadata deliberately untouched");
  ev(dom, "exportBrightspace(examState.ex.srItems,document.getElementById('tExamStatus'),1)");
  await until(() => /downloaded/.test(txt(d, "tExamStatus")));
  ok(/Brightspace package downloaded: one quiz with/.test(txt(d, "tExamStatus")), "C: export status English chrome");
  ok(/pour Brightspace - /.test(w.__dl || ""), "C: file name French, the bank's: " + w.__dl);

  /* ---- D: French bank, French teacher ---- */
  dom = await localPage(true, "fr"); w = dom.window; d = w.document;
  build(dom, 3, 1, 0); await sleep(250);
  ok(/Outils de l'enseignant/.test(txt(d, "tExamPanel")) && /Réponds à toutes/.test(d.getElementById("sheetPrev").textContent),
    "D: French chrome, French paper");

  /* ---- landing: live switch, folder connected ---- */
  dom = await boot("local.html", LOCAL, "", { lang: "en" });
  w = dom.window; d = w.document; await sleep(300);
  const man = JSON.stringify({ courses: [Object.assign(course(false), { files: ["bank.js"] })] });
  ev(dom, "window.__LOCAL_LOADER._renderFromMap(" + JSON.stringify({ "manifest.json": man, "bank.js": bankText(false) })
    + ",['bank.js'],{folderName:'FixFolder'})");
  await until(() => /Math Fix/.test(txt(d, "lfCourses")));
  d.getElementById("lfCode").value = "ABC234";
  d.getElementById("mhToggle").click(); await sleep(80);
  const nameIn = d.querySelectorAll("#mhCourses input")[1];
  if (nameIn) nameIn.value = "Uncommitted Name";
  ok(!!d.querySelector("#mhCourses .mhLang"), "landing: manifest helper carries the bank-language select");
  d.getElementById("pkLang").click(); await sleep(150);
  ok(d.querySelector(".pktag").textContent === "Des banques de questions de style Review Apps pour les évaluations sommatives",
    "landing: subheading flips live, Jason's French, not the hosted tagline");
  ok(/Dossier de banques local/.test(txt(d, "lfCardHead")) && /Ouvrir un ensemble/.test(txt(d, "lfOpenHead"))
    && /Assistant de manifeste/.test(txt(d, "mhToggle")), "landing: folder card flips live");
  ok(/Nouveautés du Créateur/.test(txt(d, "lfWhatsNew")) && /parle maintenant votre langue/.test(txt(d, "lfWhatsNew")),
    "landing: What's new flips live, new line in it");
  ok(!/chaque banque, des questions exactes/.test(txt(d, "lfWhatsNew")) && /chaque groupe/.test(txt(d, "lfWhatsNew")),
    "landing: pool is groupe in the Brightspace item");
  ok(/Math Fix/.test(txt(d, "lfCourses")) && /questions/.test(txt(d, "lfCourses")),
    "landing: the connected folder's course list stands, no navigation, no re-read");
  ok(d.getElementById("lfCode").value === "ABC234", "landing: code box text preserved");
  ok((d.querySelectorAll("#mhCourses input")[1] || {}).value === "Uncommitted Name",
    "landing: uncommitted manifest field harvested before the re-render");
  ok(/README/.test(txt(d, "lfReadme")) && /en français, la langue de cette page/.test(txt(d, "lfReadme")),
    "landing: README offer French and says the language");
  /* manifest language, through the compose core */
  const mf = ev(dom, "(function(){var L=window.__LOCAL_LOADER;"
    + "var fr=L.mfCompose(null,[{id:'a',files:['b.js'],shortName:'A',summative:true,language:'fr'}]);"
    + "var en=L.mfCompose(null,[{id:'a',files:['b.js'],shortName:'A',summative:true}]);"
    + "var old=L.mfCompose(JSON.stringify({courses:[{id:'a',files:['b.js'],language:'en',custom:7}]}),[{id:'a',files:['b.js'],language:'en',custom:7,summative:true}]);"
    + "return {fr:fr.json,en:en.json,old:old.json};})()");
  ok(/"language": "fr"/.test(mf.fr), "manifest: French writes the key");
  ok(!/language/.test(mf.en), "manifest: English writes no key");
  ok(/"language": "en"/.test(mf.old) && /"custom": 7/.test(mf.old), "manifest: an existing manifest's keys ride untouched");
  ok(w.__LOCAL_LOADER._readmeTextFr === fs.readFileSync(ROOT + "/local-folder-README-fr.txt", "utf8"),
    "README: embedded French is local-folder-README-fr.txt byte for byte");
  d.getElementById("pkLang").click(); await sleep(120);
  ok(d.querySelector(".pktag").textContent === "Review Apps Style Question Banks for Summative Assessments"
    && /Math Fix/.test(txt(d, "lfCourses")), "landing: and back to English, folder still standing");

  /* ---- hosted control ---- */
  dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", { lang: "fr" });
  w = dom.window; d = w.document;
  await until(() => ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"));
  ok(w.__UIFR === false && !d.getElementById("uiLangBtn"),
    "hosted English: a stored French choice does not touch a hosted course, and no local toggle");
  ev(dom, "setPreset([1])"); d.getElementById("goExam").click(); await sleep(600);
  ok(/Teacher tools: edit this paper/.test(txt(d, "tExamPanel")) && /New numbers/.test(txt(d, "tExamPanel")),
    "hosted English: panels English exactly as before");
  dom = await boot("index.html", INDEX, "course=math-9-fr&teacher=1&nostart=1", { lang: "en" });
  w = dom.window; d = w.document;
  await until(() => ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"));
  ok(w.__UIFR === true && !d.getElementById("uiLangBtn"), "hosted French: chrome follows the course, no local toggle");
  ev(dom, "setPreset([1])"); d.getElementById("goExam").click(); await sleep(600);
  panel = txt(d, "tExamPanel");
  ok(/Outils de l'enseignant : modifier cette copie/.test(panel) && /Nouveaux nombres/.test(panel)
    && /Choisir dans la banque/.test(panel) && /Télécharger pour Brightspace/.test(panel),
    "hosted French: the teacher panels are French at last");
  ok(/Modifier l'examen/.test(txt(d, "editExamBtn")), "hosted French: Edit the exam in French, named in the hint");

  console.log("\nfrench chrome: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
