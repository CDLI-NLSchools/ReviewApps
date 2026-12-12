# approval.html build report, December 12, 2026

Commission: Jason, December 12, 2026 ("Build it"), for the reviewer approval page specified in `audits/Approval-Pipeline-Design-2026-12-12.md` (section 5). The page is built, tested, pushed, and served-verified.

## Live page

**https://cdli-nlschools.github.io/ReviewApps/approval.html**

Standalone page in the family of play.html and custom.html: not built by build-shell.py, not linked from the homepage or any course page (verified by search across the student-facing pages). The unlisted link is the access model, and the page serves practice items only. It never loads or links a live course bank: it reads only `banks/staging/manifest.json`, the staging bank files named there, their provenance files, and per-course helper files the manifest names. It contains no reference to courses.js or to any assembled live bank (asserted in the test).

## V1 defaults recorded (Jason's open questions, settled as defaults he can change)

1. **Rulings return as a downloaded JSON file** the reviewer sends back, modelled on bank-check-rulings.json. The page also keeps progress in the reviewer's browser (localStorage), so a session can be closed and resumed. Form or sheet collection is a later upgrade, not v1.
2. **One approval.html for all programmes.** The set is chosen on load from `banks/staging/manifest.json`; the Physics 2204 Level 3 set is the only programme in the manifest today.
3. **Reviewer approval is not final for merging.** Muse merges after the consistency check in section 6 of the design. The page copy says so plainly: approving a question does not add it to the bank by itself; approved questions receive one final consistency check first.

## How it is built

- `approval-template.html` is the editable source of the page; `build-approval.py` produces `approval.html` from it, inlining the bank dealing engine from the same sources the staging sweep uses: the chassis helper block (from the chassis source, the same input build-shell.py uses), `snippets/figkit.js.txt`, and `snippets/figscience.js.txt`. Per-course helpers (for Physics 2204, `banks/physics-2204/bank-helpers.js`) are named per programme in the staging manifest and fetched at runtime, so a future programme brings its own helpers without a page rebuild.
- The builder refuses to emit the page if any inlined source contains a script close tag, or if the page text contains the words ExamView, Duet, or Claude. Reviewer-facing copy is plain words throughout: the two earlier checks are described as "checked twice before reaching you: once when it was written, and once by a second, independent check", and the page makes the reviewer's ruling consequential in words (a question sent back is revised using the reviewer's words and returns to the page for a fresh ruling).
- The fingerprint is the Check This Bank construction (the bank checker's hash over the item's id, unit, level, kind, indicators, comment registrations, and generator source). Verified before building: the page's computation reproduces all seven provenance fingerprints in `banks/staging/physics-2204-l3-2026-12-12.provenance.json` exactly.

## What a reviewer sees and does

1. An opening card explains how the page works, that each question was checked twice before reaching them, that their ruling is the outside check that decides readiness, and that approval is followed by one final consistency check before anything is added to a bank.
2. Name and role are entered once. The page states honestly that there is no sign-in and the identity is recorded exactly as typed; both are stamped on the export and are required before an export will download.
3. The set is chosen from the manifest (today: "Physics 2204: new Level 3 questions, Units 1 and 2", seven items, all gate 2 settled). Each item card shows:
   - the item dealt as a student would see it, with a "Show another version" re-deal button, since these are generators and the ruling judges the generator;
   - the answer, the marking points (the rubric, which opens each item's guidance), and the worked answer;
   - the proposed level and marks, the curriculum outcomes, the level basis, and the durability mechanism;
   - small print: the build group and sketch label, the built date, the item's code, and its fingerprint.
4. The ruling controls per item: the seven-box checklist from the design (key correct; guidance sufficient; rubric fair and usable; level right; guide alignment; language and fairness clean; and, for Level 3 items, the durability mechanism holds); a "No changes needed" select-all that ticks every box but records nothing by itself; an "Approved at" selector (Level 1, 2, 3, or Not approved) defaulting to the proposed level; a free-response field; and a Record ruling button. A ruling of Not approved, or an approval at a changed level, prompts for a written reason before it will record (first click shows the prompt and focuses the field; the ruling records once a reason is present).
5. Progress is kept in the browser per set: ruled items are badged, the progress line counts current rulings only, and a session can be resumed. The export button downloads one JSON file (`approval-rulings-<programme>-<date>.json`) carrying the reviewer, date, programme, and per-item rulings (checklist states, approved level or not-approved, free text, fingerprint).

## The fingerprint gate

On load, every item's fingerprint is recomputed from the staging file as it stands. A saved ruling whose fingerprint no longer matches is void in the reviewer's own browser: the item is badged "Changed since your ruling", a banner explains that the earlier ruling no longer counts and a fresh ruling is needed, the progress count excludes it, and the export excludes it. The export therefore contains only items whose fingerprint still matches the staging file at export time. This behaviour is exercised end to end in the test (scenario 2 below).

## Tests

- `tests/check-approval-page.js` (new): **173 passed, 0 failed.** It loads the built page in jsdom with fetch stubbed to the workspace files and checks: all seven items render (prompt, answer, marking points first in the guidance, worked answer); the page's fingerprints match the provenance record for all seven items and are printed on the cards; the checklist carries seven boxes per Level 3 item including the durability box; select-all ticks every box but records no ruling on its own; a plain approval records at the proposed level; Not approved and level-change rulings both require a reason before recording; re-deal renders another version; export is blocked until name and role are given, then downloads one JSON with exactly the ruled items, the reviewer stamped, checklist states, level outcomes (approved at 3, not approved, approved at 2 against a Level 3 proposal), and current fingerprints; progress persists in localStorage. Scenario 2 changes one generator in the staging file, reloads with the saved rulings in place, and verifies the changed item is flagged, its ruling stops counting, the other rulings survive, and the export excludes the stale ruling. The same test re-checks the staging fence: none of the seven staged ids appears in index.html, local.html, play.html, game.html, host.html, cycle.html, sort.html, studymate.html, custom.html, courses.js, or the assembled live Physics 2204 bank, and approval.html references neither courses.js nor the assembled live bank. It also asserts the rendered page text and the page source contain no mention of ExamView, Duet, or Claude.
- `tests/check-staging-physics-2204-l3.js`: re-run after the build at the standing depth, **20,000 deals per entry, 0 failures**, unchanged.
- Served verification: push commit `423a2c3891bc82790fef7ce01f3df6f6a1869e77` (VERIFY MATCH on all nine files). After the Pages deploy landed, cache-busted fetches of approval.html, the staging manifest, the staging bank, and the provenance file are **byte-identical** to the local files, and a jsdom load run entirely against the served copies renders all seven Physics items with fingerprints matching the served provenance record.

## Files

- `approval.html` (built, 121,332 bytes), `approval-template.html` (source), `build-approval.py` (builder)
- `banks/staging/manifest.json` (new: the programme list the page loads)
- `banks/staging/README.md` and `banks/staging/physics-2204-l3-2026-12-12.provenance.json` (state lines updated: gate 2 settled, page built)
- `tests/check-approval-page.js` (new test)
- `audits/Approval-Pipeline-Design-2026-12-12.md` (status updated: page built, v1 defaults recorded against section 11, questions 1 to 3)

## What remains

- **Form or sheet collection of rulings** (the v1 default is the downloaded file; the collection-point upgrade is build order polish, not a blocker).
- **The rulings reader and merge tooling on Muse's side** (design build order steps 3 and 4): ingest a returned rulings file, check fingerprints against staging, update staging states, produce the cycle report skeleton, and run the merge with its consistency check and post-merge deal sweep. To be built when the first rulings return.
- **Later rounds:** when a revised item returns to the queue, the page will need the round marker and prior-ruling display from the design (section 5, queue behaviour). V1 carries a single round; the saved-ruling format and the fingerprint gate already support reopening a changed item, which is the mechanism round 2 will ride on.

## Search exclusion for testing-phase pages (added Dec 12, 2026, later the same day)

Jason's commission: keep approval.html out of search results, and set up the same for any page still in the testing phase.

**What was done**

- `approval-template.html` gained `<meta name="robots" content="noindex, nofollow">` in its head, and approval.html was rebuilt with build-approval.py, so a rebuild cannot strip it. The built page carries the tag (verified in the built file and in the served copy).
- The same meta tag was added to the other testing-phase pages at their true sources. custom.html, sort.html, and cycle.html are standalone hand-maintained files (build-shell.py does not generate them; it only syncs figure-kit spans into play.html), so each was edited directly.
- A `robots.txt` now sits at the site root disallowing the four testing-phase paths. Verified served at https://cdli-nlschools.github.io/ReviewApps/robots.txt, byte-identical to the local file.
- Push commit `7e660ccc87b2430528ad4a213dc0d3eef45d429c` (approval.html, approval-template.html, custom.html, cycle.html, sort.html, robots.txt), VERIFY MATCH on all files. After the Pages cache window, cache-busted fetches of all five changed files are byte-identical to local.
- Checks after the change: tests/check-approval-page.js 173 passed, 0 failed (which includes the staging fence re-check), gate-boot 68 passed, 0 failed. The only change to each live-served file is the one meta line; no page behaviour changed.

**Page classification (Dec 12, 2026)**

| Page | Class | Reason |
|---|---|---|
| approval.html | Testing, excluded | Reviewer approval queue for staged items; reached only by a link sent to reviewers. |
| custom.html | Testing, excluded | The unlisted Gemini loader demo; Jason's standing position is it stays an unlisted demo. |
| sort.html | Testing, excluded | Tidal Sort pilot, parked pending Christine Elliott's feedback. |
| cycle.html | Testing, excluded | Challenge Cycle pilot, parked pending Christine Elliott's feedback. |
| index.html | Live | The main Review Apps shell every course page runs on. |
| local.html | Live | The CDLI Assessment Builder; teachers actively build summative assessments with it. |
| play.html | Live | The set player, live since Dec 8, 2026; teachers and students open shared and readiness sets in it. Ambiguous on its face (recent, link-only), but actively used, so not excluded. |
| game.html | Live | Review Rally player page, live since Nov 25, 2026 and played by classes. |
| host.html | Live | Review Rally host page; teachers run games from it. Ambiguous alongside game.html, but actively used, so not excluded. |
| studymate.html | Retired stub | A redirect to the home page since the pack listing retired; no content of its own to index or exclude. |

**Honest limits**

- noindex, nofollow and robots.txt reduce search discoverability only. They make nothing private: anyone with a link, or anyone browsing the public repository, can still open these pages. The protection for staged items remains the staging fence (nothing student-facing loads them), not obscurity.
- GitHub Pages serves one robots.txt per site. This file is served from the ReviewApps project path; crawlers formally read robots.txt at the domain root, so for this project site the per-page noindex meta tags are the operative control and robots.txt is a supporting signal.

## Amendment, December 12, 2026: the ruling flow branches on the approval path

Jason test-drove the page as its first reviewer (round 1 Physics 2204 rulings) and explained his checklist behaviour: "Where the tick boxes were all in the positive, I felt like they only really applied if I was approving the item." The checklist reads as an approval checklist, so on a rejection it felt meaningless: rejected items came back with the boxes unticked and the free text carrying everything, exactly as round 1 showed. Worse, the export recorded those unticked boxes as seven failed checks, which would have poisoned the calibration data.

**Change (approval-template.html, rebuilt into approval.html):**

- The approval control now sits above the checklist and the flow branches on it. On the **approved path** (an approved level is chosen), the checklist is shown and works as before: select-all is available, and an approval that leaves a box unticked, or changes the level, asks for a note (the existing warn-once behaviour).
- On the **not-approved path**, the checklist collapses and a plain note replaces it: the checklist is for approvals; if you are not approving, tell us what needs to change. The free-response field becomes the required field on that path, with no warn-once override: a not-approved ruling cannot be recorded at all without written feedback.
- The page's "How this works" copy now describes the branch in the same plain terms.

**Export format is now version 2.** Every exported ruling carries a `path` field (`approved` or `not-approved`). On the not-approved path the checklist exports as `null`, never as an all-false object, so unticked boxes can no longer be read as seven failed checks. Backward compatibility: rulings recorded in a reviewer's browser under version 1 have no stored path; the page derives it from the approval control at export, and a v1 not-approved ruling's boxes are likewise dropped to null. A v1 rulings file already returned (round 1) still parses under its own version field; its all-false checklists on rejected items should be read as "checklist not applied", which is how round 1 was in fact processed.

**Verification:** tests/check-approval-page.js updated for the branch (checklist collapse and return, strict no-feedback-no-record on the not-approved path, unticked-box note on the approval path, version 2 export shape, path and null-checklist assertions, scenario 2 unchanged in structure with counts adjusted): 192 passed, 0 failed, including the staging fence re-check. The noindex meta tag survived the rebuild (present once in the built page). Push and served verification for this amendment are recorded at the end of this section once complete.

**Push and served verification for this amendment:** commit `17bbc50d6f40756b4fc39269490248359ba7fd12` (approval.html, approval-template.html, tests/check-approval-page.js, this report, and the pipeline design doc), VERIFY MATCH on all files. After the Pages cache window, a cache-busted fetch of the served approval.html is byte-identical to the local build (md5 `341847982414f7d588cc229fedf57e98`), carries the noindex meta tag, and contains the branched ruling flow.
