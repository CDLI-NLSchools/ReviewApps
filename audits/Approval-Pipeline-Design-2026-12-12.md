# Approval pipeline design, December 12, 2026

Status: design only. Nothing in this document is built, no bank is edited, and no item moves under it yet. It records Jason's pipeline design of December 12, 2026 and specifies the pieces Muse would build if he approves the design.

Build update, December 12, 2026: the staging bank format and fence (build order step 1) were proven on the Physics 2204 group, and approval.html (step 2) is now BUILT and live, on Jason's commission ("Build it"). The three open questions in section 11 were settled as v1 build defaults he can change: rulings return as a downloaded JSON file (form or sheet collection is a later upgrade), one approval.html serves all programmes with the set chosen on load from banks/staging/manifest.json, and reviewer approval is not final for merging (Muse merges after the consistency check in section 6, and the page copy says so). Build report: audits/Approval-Page-Build-2026-12-12.md. Steps 3 and 4 (the rulings reader and the merge tooling) remain to be built, when the first rulings return. Amended the same day with Jason's no-arbitration ruling and the reviewer calibration loop (sections 2, 3, 8), with his extension of that rule to the stage 6 second-opinion gate the same day (section 11, question 4, closed by that extension), and with his Level 2 ruling the same day closing the level question: an item Muse and Duet agree is sound is built at the level they agree it honestly carries and enters the approval queue, whatever that level is (sections 2 and 3).

Companion documents: `Level-3-Durability-Review-2026-12-12.md` (the build groups this pipeline serves first), the December 10, 2026 Check This Bank ruling workflow (the rulings-file pattern this design reuses), and the Duet conversion ledger practice (fixed versus verified discipline).

## 1. The problem this solves

Jason's words, in substance: the approvals will bottleneck with me. The standing Level 3 sequence put Jason at two points in every group: sketch approval before any build, and the level decisions at the end. Both scale badly. A group of seven Physics items is fine; a programme of science, senior math, and junior builds, each with sketches, keys, rubrics, and level calls, is a queue that waits on one person's spare hours, and the queue grows exactly when the programme succeeds.

The pipeline below removes Jason from routine approvals and reserves him for what only he can do: overarching direction. Everything routine moves on agreement between Muse and Duet, and then on reviewer rulings collected in a form Muse can read and act on without a meeting. Jason strengthened this on December 12, 2026: at the sketch agreement gate he does not arbitrate disagreements at all (section 3, gate 1 rule). Muse and Duet find common ground, or the item is not authored. Later the same day he extended the same rule to the stage 6 second-opinion gate: an authored item the two judges cannot agree on is revised to their common ground and re-verified, or it does not ship.

## 2. Design principles

1. **Agreement gates, not single approvals.** An item advances when two independent judges agree: Muse and Duet at the sketch and build stages, the reviewer corps at the approval stage. One judge alone never advances an item.
2. **Jason sees exceptions, grouped.** Rejections with reasons, level changes, and unresolved items reach Jason as one grouped report per programme cycle, never item by item as they happen. Disagreements at either Muse/Duet gate are the exception to the exception: they never reach him as decisions at all (principle 7), only as counts in that report.
3. **Nothing reaches a live bank by passing one step.** Mechanical soundness, an independent level opinion, and a human reviewer ruling are three separate gates, and an item needs all three.
4. **Rulings are data, not conversation.** Every judgement in the pipeline is recorded in a file with the item's fingerprint, so a changed item reopens its rulings and an unchanged item keeps them. This is the bank-check-rulings.json pattern, applied to new items.
5. **The queue loops, it does not stall.** An item a reviewer sends back is revised and returns to the queue with its history visible. It is never quietly dropped and never silently approved on a later round.
6. **Staging is not live.** Candidate items live in a staging bank that no student-facing draw can reach. The merge into a live bank is a distinct, recorded step at the end of the pipeline, not a side effect of authoring.
7. **Disagreement at either Muse/Duet gate is worked, not escalated.** Muse and Duet revise a contested sketch to the overlap both can stand behind, or the item is not authored; at the stage 6 second-opinion gate they revise a contested item to the same kind of overlap (and re-verify it mechanically), or the item does not ship. Jason never arbitrates a disagreement at either gate (Jason, December 12, 2026; section 3).
8. **Reviewer rulings calibrate the judges.** Rulings and feedback from approval.html are retained and mined over time for patterns, and those patterns improve Muse's and Duet's future sketch and level decisions (section 8, calibration loop).
9. **Level is a tagging outcome, not an admission test.** If Muse and Duet agree an item is sound, it is built at the level they agree it honestly carries (Level 1, 2, or 3) and placed in the approval queue. No item is excluded from building because its agreed level is not the programme's target level, and Jason is never asked to arbitrate an item's level (Jason, December 12, 2026; section 3). An item leaves the process only when the two judges cannot reach common ground or the item is unsound.

## 3. The pipeline, stage by stage

The stages apply to the Level 3 build groups first (Rulings 3, 4, and 5 of the durability review) and to new practice items generally after that. The older sequence had Jason approve sketches (its step 2) before a build (step 3) and confirm the authored standard (step 4). Jason's redesign keeps the steps and changes who stands at them: Duet takes the feedback seat at steps 2 and 4, and Jason stands at neither. At the sketch gate his seat is not held for disagreements either; the gate 1 rule below governs those.

| Stage | Who acts | Gate to advance |
|---|---|---|
| 0. Commission | Jason, grouped | The build group is commissioned under a decided ruling (as Rulings 3, 4, 5 now are). No per-item commissioning. |
| 1. Sketch | Muse | Sketch complete: question shape, durability mechanism where Level 3, key and rubric shape, level basis, guide indicator. |
| 2. Sketch feedback | Duet | Duet reviews the sketch independently: level honesty against the criteria card, durability mechanism, marking burden, guide fit. |
| 3. Agreement gate (gate 1) | Muse and Duet | Both agree the sketch is sound. Agreement advances the item to build with no wait on Jason. Disagreement is never escalated to Jason: Muse and Duet work it to common ground, revising the sketch to the overlap both can stand behind, and the item proceeds on that basis. If no common ground exists, the item is not authored; it is dropped or parked and appears in the grouped report only as a count and a one-line reason, never as a decision for Jason. |
| 4. Build | Muse | Item authored as a generator to the Dynamic Design Standard, with key as marking guidance and rubric where it makes sense (December 12, 2026 build requirement). |
| 5. Mechanical verification | Muse, by machine | Deal sweep at the standing depth, gates green, no wrong keys, no value-equal distractors, figures honest. A mechanical failure returns the item to stage 4; it is never a judgement call. |
| 6. Second opinion | Duet | Built item resent to Duet, Jason's step 4: Duet checks the item as authored against the standard agreed at stage 3, including the level call. Agreement advances it. Disagreement is never escalated to Jason (Jason extended the no-arbitration rule to this gate, December 12, 2026): Muse and Duet revise the item to the common ground both can stand behind, and the revised item is re-verified mechanically (stage 5) before it advances. If no common ground exists, the item does not ship; it is dropped or parked and appears in the grouped report only as a count and a one-line reason, never as a decision for Jason. |
| 7. Staging | Muse | Item enters the staging bank (section 4) with full provenance. It is now visible to reviewers and to nobody else. |
| 8. Reviewer pass | Reviewers, in approval.html | Reviewer rulings recorded per item (section 5). Approved items leave the queue; items ruled as needing changes go to stage 9. |
| 9. Revision loop | Muse, then reviewers | Muse revises from the reviewers' stated reasons, the item re-enters approval.html with its round count incremented and prior rulings visible, and is ruled on again. There is no round limit in the design; an item that fails repeatedly surfaces in the exception report with its history, and Jason rules on it there. |
| 10. Merge | Muse | Approved items are merged into the live bank (section 6), reassembled, gated, pushed, and served-verified, in a batch per programme cycle. |

Two properties worth stating plainly. First, Jason is not a stage. He appears at stage 0 (commissioning a group, already done for the Level 3 groups) and in the exception reports between cycles. Second, the Duet stages spend Duet's limited promotional budget at exactly two points per item, a sketch read and a built-item read, which fits the December 11, 2026 usage-offload division: Duet judges, Muse does the volume work.

**Gate 1 rule (Jason, December 12, 2026, in his words):** "if you and Duet disagree, I don't want to arbitrate. Find common ground for the item creation, or don't author it. We can let reviewer feedback inform and improve your decisions over time." Applied at stage 3: a disagreement sends the sketch back into discussion between Muse and Duet, not up to Jason. The common-ground revision is recorded in the item's provenance (what each side held, what the overlap changed), so a reviewer can later see that the item was narrowed and why. An item with no common ground is not a failure state and not a pending decision; it simply leaves the programme, counted in the cycle report with a one-line reason (for example: level honesty disputed, no shared reading of the criteria card). **Extension to stage 6 (Jason, December 12, 2026, "Same rule here"):** asked whether the same rule should govern the stage 6 second-opinion gate, Jason ruled that it does. At stage 6 the common-ground move is a revision of the item as authored, which then goes back through mechanical verification (stage 5) before advancing; with no common ground, the item does not ship, dropped or parked, and reaches Jason's grouped report only as a count and a one-line reason. Jason arbitrates at neither gate.

**Level is a tagging outcome (Jason, December 12, 2026, in his words):** "This is the kind of arbitration I don't want to have to do, because that brand I'll need to get bogged down with every item. If you both agree on something, build it and put it in the approval queue, no matter the level." This closes the question Duet raised during Physics 2204 gate 1 (may an agreed item that settles at Level 2 be built as Level 2, or does it leave the programme?). There is no level-based exclusion from building: where the two judges' common ground is that an item is sound but carries Level 2 (or Level 1), the item is built at that level and enters the staging bank and approval queue on the same footing as a Level 3 item. Level is what the gates honestly settle, recorded as the item's tag; it is never a reason to hold an item out and never a question for Jason. Level 3 programme accounting stays honest alongside this: only items agreed at the gates, and later confirmed by reviewers, at Level 3 count toward Level 3 supply, so building agreed Level 2 items does not inflate the Level 3 numbers the durability programme reports.

## 4. The staging bank

Yes, the design needs one. Jason asked whether a "new item" bank is needed; it is, because reviewers must see items exactly as authored, with keys and rubrics, in a place that cannot leak into student draws while rulings are still open.

**Form.** One staging bank file per programme (for example Physics 2204 Level 3, senior math written Level 3), in the same bank file format as the live banks so the existing renderer, deal engine, and gates work on it unchanged. Staging files live outside the live bank manifest: they are not listed in courses.js, not assembled into any hosted course, and not reachable from practice, exam composition, Review Rally, or the set player. A gate in the build should assert that staging ids never appear in a live bank before their merge step, the same style of fence as the hosted/local separation for My Sets.

**What each staged item carries.**

- The item itself, as a generator, identical in form to a live entry.
- Its key as marking guidance, and its rubric where one applies.
- Its proposed level and its level basis, in the criteria card's terms.
- For Level 3 items, the durability mechanism named at sketch stage, so a reviewer can test the claim rather than take it on faith.
- Provenance: programme and build group, sketch id, dates, Muse as author, Duet's stage 2 and stage 6 opinions (agree or disagree, with the one-line reason), mechanical verification summary (deals run, faults found and fixed), and the current approval round.
- A fingerprint, computed the way Check This Bank fingerprints entries, so any change to the item invalidates rulings made on the earlier version.

**Lifecycle.** An item is in exactly one state: staged (awaiting review), in revision (sent back, being changed), approved (awaiting merge), or merged. Merged items leave the staging bank at the merge batch; their provenance record is kept in the programme's audit file, so the history of a live item can still be traced to its sketch, its Duet opinions, and its reviewer rulings.

## 5. approval.html, specification

A single hosted page, unlisted, in the family of the existing standalone pages (custom.html, play.html). It is a reviewer tool, not a student surface, and it is never linked from the course pages.

**Loading.** The page loads one staging bank (chosen from a list of programmes with items awaiting review, or by a link that names the programme). It deals each item as a student would see it, using the same rendering as practice, and shows beside it the key, the marking guidance, and the rubric. A reviewer can re-deal a generator to see further instances; the checklist applies to the generator, not to one deal.

**Per-item checklist.** Each item carries a checklist, every box starting unticked:

- Key is correct, on the deals I saw and in the guidance as written.
- Solution and marking guidance are sufficient for a student or a marker to follow.
- Rubric is fair and usable: marks follow the genuine steps, varied acceptable answers are placed fairly.
- Level as tagged is right (or I have set the level I approve at, below).
- The item aligns with the guide indicator it claims.
- Language is clean and the item is fair: no ambiguity that is not the point of the question, no barrier unrelated to the outcome.
- For Level 3 items: the durability mechanism holds, meaning a student who practised earlier deals would still have to do the Level 3 work on a fresh deal.

**Select all.** A per-item "no changes needed" control ticks every checklist box at once, for the common case Jason named: an item that requires no changes should take seconds to pass. Select all does not submit the ruling; the reviewer still sets the approval control, so a ruling is always a deliberate act.

**Approved at level control.** Per item, one of: Approved at Level 1, Approved at Level 2, Approved at Level 3, or Not approved. The control defaults to the item's proposed level but is a real choice, not a rubber stamp: a reviewer who judges the item sound but over-tagged approves it at the lower level, and that level change is exactly the kind of ruling Jason wants the specialists making. An item approved at a level different from its proposal is recorded as a level change and reported in the grouped exceptions, even though it merges without waiting for Jason.

**Free response.** A text field per item, for explaining a ruling or requesting a change: what is wrong, what would fix it, a wording concern, a level argument. A "Not approved" ruling or an approval at a changed level should carry a free-response reason; the page prompts for one in those cases, without hard-blocking a reviewer who leaves it short.

**Reviewer identity.** Name and role (for example, subject specialist, teacher reviewer) entered once per session and stamped on every ruling in the export. This is self-declared identity, stated honestly on the page: there is no sign-in, and a ruling is worth what the named reviewer's judgement is worth. It is adequate for practice items, and it is one of the reasons this page is practice-only (section 7).

**Rulings export.** When a reviewer finishes, the page produces a rulings file, JSON, modelled on bank-check-rulings.json: keyed by programme and item id, carrying for each ruled item its fingerprint at the time of ruling, the checklist state, the approved-at level or not-approved, the free-response text, the reviewer name and role, and the date. Items the reviewer did not reach are absent from the file, not recorded as failures. The reviewer returns the file by the route Jason chooses (open question 1). Muse reads the file, matches fingerprints, and acts: approvals queue for merge, changes go to the revision loop, and any ruling whose fingerprint no longer matches the staged item is void and the item is re-queued, because the item changed after it was judged.

**Queue behaviour.** The page shows only items awaiting a ruling in the current round. Revised items return with a visible "Round 2" (or later) marker, their prior rulings and the changes made in response shown with the item, so a reviewer can see whether their concern was answered rather than re-judging from scratch. Approved items disappear from the queue. A programme's queue is empty when every staged item is approved or escalated; that, not a date, is what closes a cycle.

## 6. The merge step

Muse's recommendation, stated as Jason asked recommendations to be stated: **reviewer approval is not the final act; Muse merges after a consistency check.** The check is mechanical, not a second judgement: the merged level matches the approved level, the fingerprint still matches the ruled version, the live bank assembles and gates green after the merge, no staging id collides with a live id, and the merged items deal correctly in the live course (a post-merge deal sweep on the affected units). This keeps a single pair of hands on the live banks, which is the standing rule for the ReviewApps repo, and it means a bad file or a stale ruling cannot reach students. The merge is batched per programme cycle and reported to Jason in the cycle summary: how many items merged, at what levels, how many are still in the loop, and what was escalated.

## 7. Boundaries

- **Practice items only.** approval.html and the staging banks serve the hosted practice banks. Summative Assessment Builder items never pass through a public or unlisted page: they keep the protected route, teacher Drive folders with Drive permissions as the access control, and Check This Bank inside the Builder. Nothing in this design moves a summative item, a converted bank item, or anything from the Duet conversion corpus onto the approval page.
- **Nothing student-visible draws from staging.** Staged items are unreachable from every student surface until the merge, and the merge is the only door.
- **Reviewer identity is entered, not authenticated.** Stated on the page and in every report that cites the rulings. Fine for practice material; never presented as a verified sign-in.
- **No ExamView mention.** The pipeline talks about new items and practice banks only. The conversion work that supplies Duet as a judge is internal and stays out of any reviewer-facing text.
- **Reviewer-facing language is plain.** The page speaks of questions, keys, rubrics, and levels in teacher words. No internal shorthand, no pipeline jargon beyond what a reviewer needs to make the ruling asked of them.

## 8. What Jason sees

Per programme cycle, one grouped report, at the cadence the work naturally produces (a build group finishing its loop), containing only:

- Counts: items sketched, agreed, built, staged, approved, merged, still in revision, by programme and level.
- Gate 1 items that found no common ground and were not authored: a count and a one-line reason each. Information only; there is nothing here for Jason to decide, by his December 12, 2026 ruling.
- Stage 6 (second opinion) items that found no common ground and did not ship: a count and a one-line reason each, same treatment as gate 1. Information only; there is nothing here for Jason to decide, by his December 12, 2026 extension of the no-arbitration rule to this gate. Items revised to common ground at stage 6 and re-verified are counted as shipped onward, with the revision noted in their provenance, not listed here.
- Every reviewer rejection that survives a revision round, with the reviewer's stated reason.
- Every level change made by reviewers (approved at a level other than proposed), as a list, so the pattern is visible even though no single change waits on him.
- Anything the pipeline could not resolve: an item on its third round, a rubric pattern reviewers keep rejecting, a guide question.

Nothing else. In particular, Jason does not see routine sketch approvals, routine Duet agreements, or items that passed cleanly, beyond their counts.

**Calibration loop.** The rulings reviewers record in approval.html are a permanent corpus, not a per-cycle errand. Over time Muse mines them for patterns: levels reviewers repeatedly correct in one direction, checklist boxes that fail repeatedly for a programme or an item shape, free-response themes that recur (marking burden, ambiguous wording, a durability mechanism that does not survive dealing). Those patterns feed back into how Muse writes sketches and how Muse and Duet judge levels at gates 1 and 6, which is the improvement mechanism Jason named when he set the gate 1 rule: reviewer feedback informs and improves the two judges' decisions over time, so common ground gets easier to find and fewer items die at the gate. When a calibration change is adopted (a tightened sketch habit, a level-reading adjustment, a checklist-driven design rule), the cycle report notes it in one line, so Jason can see the judges are learning from the reviewers without reading the rulings himself.

**Checklist scope, learned from round 1 (Dec 12, 2026).** The approval.html checklist applies on the approval path only; free text governs rejections. Jason, test-driving the page as its first reviewer, explained why round 1's rejected items came back with every box unticked: "Where the tick boxes were all in the positive, I felt like they only really applied if I was approving the item." The checklist reads as an approval checklist, so on a rejection the boxes carry nothing and the reviewer's words carry everything. The page now branches on the approval control (checklist shown and asked for on approvals, collapsed on not-approved, where written feedback is required to record the ruling at all), and the rulings export (format version 2) records the path taken and exports a not-approved ruling's checklist as null rather than all-false. Calibration mining must respect the same rule: an absent checklist on a rejection is not seven failed checks, and checklist pattern analysis is run on approval-path rulings only.

## 9. How this fits the pieces that already exist

- **Check This Bank** supplies the rulings pattern: fingerprints, Fine as is / Needs fixing in spirit, a rulings file a human returns and a tool acts on. approval.html generalises that pattern from fault-checking local banks to approving new practice items.
- **The Duet loop** supplies the second judge and the discipline: Duet marks its opinion, only agreement advances an item, and the conversion ledger's fixed versus verified habit is the model for staged versus approved versus merged.
- **The specialist shareable sets** from Rulings 3 and 4 are absorbed, not lost: approval.html is the better version of the same idea. A shareable practice set showed specialists the questions; approval.html shows them the questions with keys, rubrics, and a way to record the ruling that the set never had. If a programme's specialists would rather first meet the items as students, a practice set can still be dealt from the staging bank for that purpose, with rulings collected in approval.html afterwards.
- **My Sets and the hosted/local fences** supply the build discipline for keeping a hosted-only surface out of the local Builder derivation, if approval.html is ever generated by the shell builder rather than standing alone.

## 10. Suggested build order, when commissioned

1. Staging bank format and the fence gate, proven on the Physics 2204 group.
2. approval.html: load, render, checklist, export. The smallest version that collects a valid rulings file.
3. The rulings reader: Muse-side tooling that ingests a rulings file, checks fingerprints, updates staging states, and produces the cycle report skeleton.
4. The merge tooling and post-merge deal sweep.
5. First full cycle on Physics 2204 (about 7 items), which is small enough to expose every flaw in the design before Chemistry, Science 1206, Biology, and the senior math groups follow.

## 11. Open questions for Jason

Short, as agreed. Everything else in this design follows from decisions already made.

1. **How do rulings files come back?** Settled as a v1 build default, December 12, 2026: the reviewer downloads the JSON file and sends it back (email, shared Drive folder). Form or sheet collection in the pattern of the existing Google Forms and Sheets tooling remains a later upgrade, not v1. Jason can change this default.
2. **One approval.html for all programmes, or one per programme?** Settled as a v1 build default, December 12, 2026: one page for all programmes, the set chosen on load from banks/staging/manifest.json, as the design assumed. Jason can change this default.
3. **Is reviewer approval final for merging?** Settled as a v1 build default, December 12, 2026, as recommended: no. Muse merges after the mechanical consistency check in section 6, so one pair of hands stays on the live banks and a stale or mismatched ruling cannot reach students. Reviewer approval is final as a judgement; the merge is a separate, checked act. The page copy states this plainly. Jason can change this default.
4. **Does the gate 1 no-arbitration rule extend to the stage 6 second-opinion gate?** Closed, December 12, 2026: Jason ruled "Same rule here." The common-ground-or-drop rule governs stage 6 as it governs gate 1, with the stage 6 common-ground revision re-verified mechanically before the item advances (sections 2, 3, and 8). This question is no longer open.

## 12. What this design does not do

It does not commission any build group not already commissioned, change any level ruling, or move any item. It does not replace Jason's commissioning of programmes or his direction of the work. It removes him from the middle of the pipeline, which is where the bottleneck was, and leaves him at the start and at the exceptions, which is where his judgement is the scarce resource. At both Muse/Duet gates there are not even exceptions for him: disagreement there resolves between Muse and Duet, or the item is not authored (gate 1) or does not ship (stage 6).
