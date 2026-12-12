#!/usr/bin/env node
/* Test for approval.html, the reviewer approval page.
   Loads the built page in jsdom with fetch stubbed to the workspace
   files, and checks: all seven staged Physics 2204 items render with
   prompt, answer and marking guidance; the fingerprints shown match
   the provenance record; checklist, select-all, level and free-text
   behaviour; the rulings export contains only current rulings; and
   the fingerprint gate (a ruling made against an earlier version of
   an item is flagged as changed and excluded from the export after
   the item changes). Also re-checks the staging fence: no staged id
   may appear on any student-facing page or in a live bank.
   Run: NODE_PATH=/home/hatch/workspace/physics-2204-review/node_modules node tests/check-approval-page.js */
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = "/home/hatch/workspace/review-app-unified";
const HTML = fs.readFileSync(ROOT + "/approval.html", "utf8");
const PROV = JSON.parse(fs.readFileSync(ROOT + "/banks/staging/physics-2204-l3-2026-12-12.provenance.json", "utf8"));
const BANKTEXT = fs.readFileSync(ROOT + "/banks/staging/physics-2204-l3-2026-12-12.js", "utf8");
const IDS = PROV.items.map(i => i.id);

let pass = 0, fail = 0;
const fails = [];
function ok(c, m) { if (c) { pass++; } else { fail++; fails.push(m); } }
function readLocal(url) { return fs.readFileSync(path.join(ROOT, url), "utf8"); }

function makeDom(opts) {
  opts = opts || {};
  const captured = { downloads: [] };
  const dom = new JSDOM(HTML, {
    url: "https://cdli-nlschools.github.io/ReviewApps/approval.html",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(window) {
      window.fetch = function (url) {
        let text;
        if (opts.bankOverride && String(url).indexOf("physics-2204-l3-2026-12-12.js") >= 0) text = opts.bankOverride;
        else text = readLocal(String(url));
        return Promise.resolve({
          ok: true, status: 200,
          text: function () { return Promise.resolve(text); }
        });
      };
      window.__approvalTestDownload = function (name, text) { captured.downloads.push({ name, text }); };
      if (opts.seedStorage) {
        Object.keys(opts.seedStorage).forEach(function (k) { window.localStorage.setItem(k, opts.seedStorage[k]); });
      }
    }
  });
  return { dom, captured };
}
function waitReady(dom, label) {
  return new Promise(function (resolve, reject) {
    const t0 = Date.now();
    (function poll() {
      if (dom.window.__approvalReady) return resolve();
      if (Date.now() - t0 > 15000) return reject(new Error("timeout waiting for approval page ready: " + label));
      setTimeout(poll, 50);
    })();
  });
}
function fireChange(w, el) { el.dispatchEvent(new w.Event("change", { bubbles: true })); }

(async function () {
  /* ---------- scenario 1: fresh reviewer ---------- */
  const s1 = makeDom();
  const w = s1.dom.window, d = w.document;
  await waitReady(s1.dom, "scenario 1");
  const cards = [...d.querySelectorAll(".qcard")];
  ok(cards.length === 7, "renders 7 item cards, got " + cards.length);

  const fps = w.__approvalTest.currentFingerprints();
  PROV.items.forEach(function (p) {
    ok(fps[p.id] === p.fingerprint, "fingerprint matches provenance for " + p.id);
  });
  cards.forEach(function (card, i) {
    const id = card.getAttribute("data-item");
    ok(card.querySelector(".prompt").textContent.trim().length > 40, id + ": prompt renders");
    ok(card.querySelector(".answer").textContent.trim().length > 0, id + ": answer renders");
    ok(card.querySelector(".working").textContent.trim().length > 40, id + ": worked answer renders");
    const rb = card.querySelector(".rubric");
    ok(rb.textContent.indexOf("Marking points") === 0, id + ": marking points (rubric) shown first in guidance");
    ok(card.querySelectorAll(".chkbox").length === 7, id + ": 7 checklist boxes (Level 3 set incl. durability), got " + card.querySelectorAll(".chkbox").length);
    ok(card.textContent.includes(PROV.items[i].fingerprint), id + ": fingerprint printed on card");
    ok(card.textContent.includes("Level 3"), id + ": proposed level shown");
  });

  /* select-all ticks every box, but is not by itself a ruling */
  const card1 = cards[0];
  card1.querySelector(".selallbox").click();
  ok([...card1.querySelectorAll(".chkbox")].every(b => b.checked), "select-all ticks every checklist box");
  ok(!w.__approvalTest.state().rulings[IDS[0]], "select-all alone records no ruling");

  /* record a plain approval at the proposed level */
  card1.querySelector(".record").click();
  const st1 = w.__approvalTest.state();
  ok(st1.rulings[IDS[0]] && st1.rulings[IDS[0]].fingerprint === fps[IDS[0]], "ruling recorded for item 1 with current fingerprint");
  ok(st1.rulings[IDS[0]] && st1.rulings[IDS[0]].path === "approved" && st1.rulings[IDS[0]].checklist && st1.rulings[IDS[0]].checklist.keyCorrect === true, "item 1 ruling records the approved path and its checklist");
  ok(d.getElementById("progressLine").textContent.includes("Ruled: 1 of 7"), "progress shows 1 of 7, got: " + d.getElementById("progressLine").textContent);
  ok(card1.querySelector(".doneTag").style.display !== "none", "ruled badge shows on card 1");

  /* the branch: setting "not approved" collapses the checklist and
     shows the not-approved note; setting a level brings it back */
  const card2 = cards[1];
  const sel2 = card2.querySelector(".aplevel");
  ok(card2.querySelector(".checklistBlock").style.display !== "none", "checklist is shown on the approval path by default");
  ok(card2.querySelector(".notNote").style.display === "none", "not-approved note is hidden on the approval path");
  sel2.value = "not"; fireChange(w, sel2);
  ok(card2.querySelector(".checklistBlock").style.display === "none", "checklist collapses when the ruling is not approved");
  ok(card2.querySelector(".notNote").style.display !== "none", "not-approved note is shown on the not-approved path");
  sel2.value = "3"; fireChange(w, sel2);
  ok(card2.querySelector(".checklistBlock").style.display !== "none", "checklist returns when an approved level is chosen again");
  sel2.value = "not"; fireChange(w, sel2);

  /* not approved without written feedback: never recorded, no
     warn-once override on this path */
  card2.querySelector(".record").click();
  ok(!w.__approvalTest.state().rulings[IDS[1]], "not-approved without written feedback is not recorded on first click");
  ok(card2.querySelector(".warn").style.display !== "none", "feedback prompt is shown");
  card2.querySelector(".record").click();
  ok(!w.__approvalTest.state().rulings[IDS[1]], "not-approved without written feedback is still not recorded on second click");
  card2.querySelector(".freetext").value = "The second condition is not stated in the question as dealt.";
  card2.querySelector(".record").click();
  const r2 = w.__approvalTest.state().rulings[IDS[1]];
  ok(r2 && r2.approvedLevel === "not", "not-approved ruling recorded once written feedback is given");
  ok(r2 && r2.path === "not-approved", "not-approved ruling records the path taken");
  ok(r2 && r2.checklist === null, "not-approved ruling stores no checklist (null, not all-false)");

  /* level change also needs a reason, then records at the new level */
  const card3 = cards[2];
  const sel3 = card3.querySelector(".aplevel");
  sel3.value = "2"; fireChange(w, sel3);
  card3.querySelector(".record").click();
  ok(!w.__approvalTest.state().rulings[IDS[2]], "level change without a reason is not recorded on first click");
  card3.querySelector(".freetext").value = "Sound question, but the deciding check is a taught routine on most deals.";
  card3.querySelector(".record").click();
  const r3 = w.__approvalTest.state().rulings[IDS[2]];
  ok(r3 && r3.approvedLevel === "2", "level-change ruling recorded at Level 2");

  /* approval with an unticked checklist box asks for a note */
  const card4 = cards[3];
  card4.querySelector(".selallbox").click();
  const oneBox = card4.querySelector('.chkbox[data-k="languageFair"]');
  oneBox.click();
  ok(oneBox.checked === false, "one checklist box left unticked on an approval");
  card4.querySelector(".record").click();
  ok(!w.__approvalTest.state().rulings[IDS[3]], "approval with an unticked box is not recorded before a note is given");
  ok(card4.querySelector(".warn").style.display !== "none", "note prompt is shown for the unticked box");
  card4.querySelector(".freetext").value = "Approving, but the wording of the claim could be plainer.";
  card4.querySelector(".record").click();
  const r4 = w.__approvalTest.state().rulings[IDS[3]];
  ok(r4 && r4.approvedLevel === "3" && r4.path === "approved", "approval with an unticked box records once the note is given");
  ok(r4 && r4.checklist && r4.checklist.languageFair === false && r4.checklist.keyCorrect === true, "approval ruling keeps its checklist, unticked box included");

  /* re-deal keeps a full rendering */
  const before = cards[4].querySelector(".prompt").textContent;
  cards[4].querySelector(".redeal").click();
  ok(cards[4].querySelector(".prompt").textContent.trim().length > 40, "re-deal renders another version");
  ok(typeof before === "string", "re-deal ran without throwing");

  /* export: reviewer identity required, then stamped; only ruled items */
  d.getElementById("exportBtn").click();
  ok(s1.captured.downloads.length === 0, "export blocked before reviewer name and role are given");
  const nameEl = d.getElementById("revName"), roleEl = d.getElementById("revRole");
  nameEl.value = "Test Reviewer"; fireChange(w, nameEl);
  roleEl.value = "subject specialist"; fireChange(w, roleEl);
  d.getElementById("exportBtn").click();
  ok(s1.captured.downloads.length === 1, "export downloads one rulings file");
  let exp = null;
  try { exp = JSON.parse(s1.captured.downloads[0].text); } catch (e) { }
  ok(!!exp, "export file parses as JSON");
  if (exp) {
    ok(exp.type === "approval-rulings" && exp.programme === "physics-2204-l3-2026-12-12", "export header names the programme");
    ok(exp.reviewer.name === "Test Reviewer" && exp.reviewer.role === "subject specialist", "export stamps reviewer name and role");
    ok(exp.version === 2, "export is format version 2 (path field added, not-approved checklist is null)");
    ok(exp.items.length === 4, "export contains exactly the 4 ruled items, got " + exp.items.length);
    const byId = {}; exp.items.forEach(i => { byId[i.id] = i; });
    ok(byId[IDS[0]] && byId[IDS[0]].approvedLevel === 3 && byId[IDS[0]].notApproved === false, "export item 1: approved at Level 3");
    ok(byId[IDS[0]] && byId[IDS[0]].path === "approved", "export item 1: path is approved");
    ok(byId[IDS[0]] && byId[IDS[0]].checklist.keyCorrect === true && byId[IDS[0]].checklist.durabilityHolds === true, "export item 1: checklist state carried");
    ok(byId[IDS[1]] && byId[IDS[1]].notApproved === true && byId[IDS[1]].approvedLevel === null, "export item 2: not approved");
    ok(byId[IDS[1]] && byId[IDS[1]].path === "not-approved" && byId[IDS[1]].checklist === null, "export item 2: path is not-approved and checklist exports as null, not all-false");
    ok(byId[IDS[2]] && byId[IDS[2]].approvedLevel === 2 && byId[IDS[2]].proposedLevel === 3, "export item 3: level change recorded against proposal");
    ok(byId[IDS[3]] && byId[IDS[3]].path === "approved" && byId[IDS[3]].checklist && byId[IDS[3]].checklist.languageFair === false, "export item 4: approved path keeps the unticked box");
    ok(exp.items.every(i => i.fingerprint === fps[i.id]), "every exported ruling carries the current fingerprint");
  }
  const savedRaw = w.localStorage.getItem("approvalPage.v1.physics-2204-l3-2026-12-12");
  ok(!!savedRaw, "progress is saved in the browser for a resumed session");

  /* reviewer-facing text carries no internal names */
  const clone = d.body.cloneNode(true);
  clone.querySelectorAll("script,style").forEach(n => n.remove());
  const visible = clone.textContent;
  ["Duet", "Claude", "ExamView"].forEach(function (word) {
    ok(!visible.includes(word), "rendered page text does not mention " + word);
    ok(!HTML.includes(word), "approval.html source does not mention " + word);
  });

  /* ---------- scenario 2: an item changes after it was ruled on ---------- */
  const changed = BANKTEXT.replace("pick([2.00, 2.50, 3.00, 3.50, 4.00, 4.50, 5.00])", "pick([2.00, 2.60, 3.00, 3.50, 4.00, 4.50, 5.00])");
  ok(changed !== BANKTEXT, "test fixture: bank text actually changed inside item 1's generator");
  const seed = {}; seed["approvalPage.v1.physics-2204-l3-2026-12-12"] = savedRaw;
  const s2 = makeDom({ bankOverride: changed, seedStorage: seed });
  const w2 = s2.dom.window, d2 = w2.document;
  await waitReady(s2.dom, "scenario 2");
  const fps2 = w2.__approvalTest.currentFingerprints();
  ok(fps2[IDS[0]] !== PROV.items[0].fingerprint, "changed item has a new fingerprint");
  ok(fps2[IDS[1]] === PROV.items[1].fingerprint, "unchanged item keeps its fingerprint");
  const cards2 = [...d2.querySelectorAll(".qcard")];
  ok(cards2[0].querySelector(".changedBanner").style.display !== "none", "changed item is flagged as changed since the ruling");
  ok(cards2[0].querySelector(".doneTag").style.display === "none", "changed item no longer shows as ruled");
  ok(d2.getElementById("progressLine").textContent.includes("Ruled: 3 of 7"), "progress counts only still-valid rulings, got: " + d2.getElementById("progressLine").textContent);
  const exp2 = w2.__approvalTest.buildExport();
  ok(exp2.items.length === 3 && !exp2.items.some(i => i.id === IDS[0]), "export excludes the changed item's stale ruling, keeps the other three");
  ok(exp2.version === 2 && exp2.items.every(i => typeof i.path === "string"), "scenario 2 export is version 2 with a path on every ruling");

  /* ---------- fence: staged ids stay off every student surface ---------- */
  const studentPages = ["index.html", "local.html", "play.html", "game.html", "host.html", "cycle.html", "sort.html", "studymate.html", "custom.html", "courses.js", "banks/physics-2204.js"];
  studentPages.forEach(function (f) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) { ok(false, "fence: expected file missing: " + f); return; }
    const text = fs.readFileSync(p, "utf8");
    IDS.forEach(function (id) { ok(!text.includes(id), "fence: " + id + " absent from " + f); });
  });
  ok(!HTML.includes("courses.js"), "approval.html never references courses.js (no live bank manifest)");
  ok(!/banks\/physics-2204\.js/.test(HTML), "approval.html never references the assembled live Physics 2204 bank");

  console.log("check-approval-page: " + pass + " passed, " + fail + " failed");
  if (fails.length) { console.log("FAILURES:\n - " + fails.join("\n - ")); process.exit(1); }
})().catch(function (e) { console.error("check-approval-page error:", e); process.exit(2); });
