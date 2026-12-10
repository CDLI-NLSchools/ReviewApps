# Review Apps local-folder pilot: notes

Built December 9, 2026, at Jason's commission. The pilot adds a second
door into the Review Apps: a page, `local.html`, served from the same
GitHub Pages site as the hosted app, that loads question banks from a
folder on the teacher's own computer instead of the hosted registry.
The hosted app (`index.html`) is unchanged in behaviour; the changes
it carries are the no-mint guard and the local-mode guards described
below, all of which key off state that only a local course sets, so
they are inert for every hosted course.

A second round of changes landed the same day, after the first
hands-on test: online practice is off in local mode altogether, the
bank selector is the landing view on `local.html`, a local set
registry lives in the bank folder, a manifest helper builds and
updates `manifest.json` without hand-editing, and the course
selection now persists across every in-app navigation (the boot-out
fix). Each has its own section below.

## How a teacher uses it

1. Use Chrome or Edge. The folder picker (the File System Access API)
   does not exist in Firefox or Safari. A fallback file-picker control
   is offered everywhere, but it asks for the folder on every visit.
2. Open `local.html` on the Review Apps site. The first thing on the
   page is the "Local bank folder" selector; the hosted course list
   sits below it. If a course was already staged earlier in this
   browser session, the selector also offers a "Return to (course)"
   button, so getting back to it never needs the folder again.
3. Click "Choose bank folder" and point it at the bank folder, for
   example a folder synced by Google Drive for Desktop. The app reads
   `manifest.json` in that folder, checks every bank file it lists,
   and offers one button per course that loaded cleanly. A bank file
   that fails to load (a half-synced file is the standing example) is
   named in a plain error and its course is simply not offered; the
   page and the other courses are unaffected. Bank files present in
   the folder but not named in the manifest are reported in a notice
   on the selector (see "The unlisted-files notice" below).
4. Click a course. The app stages that course's bank in the tab and
   reloads on the course's local address. From there the working
   surface is Advanced Tools: compose practice sheets and exams and
   print them, and save composed sets to the folder's local registry.
   Online practice is turned off in the local version (see "Online
   practice is off in local mode" below).
5. On a later visit, the card offers "Reconnect to (folder name)":
   the browser remembers the folder (its handle is kept in the
   browser's own IndexedDB), but Chrome and Edge may ask you to
   confirm the permission again with that click. With the fallback
   file picker, the folder is chosen fresh each visit.

Nothing is uploaded anywhere in this flow. The folder is read on the
teacher's own machine, and the staged bank lives only in that browser
tab's session storage.

### The Drive folder, and who can write to it

Point the picker at a folder that Google Drive for Desktop keeps
synced, and bank updates propagate the ordinary Drive way: save a
corrected bank file into the shared folder and every teacher's next
visit reads the corrected file. One warning belongs with that
convenience: anyone who can write to that folder can change the
questions every teacher's app loads, because the app runs the bank
files it finds there. Keep write access to the small group who publish
banks, and give everyone else view-only access. Read access is all
the app needs.

## The manifest format

The folder root holds one file, `manifest.json`:

```json
{"courses":[
  {"id":"math-9-local",
   "name":"Mathematics 9 (Local Sample)",
   "shortName":"Math 9 Local",
   "files":["bank-math-9.js"],
   "summative":true,
   "units":{"1":"Rational Numbers"},
   "indicators":{"3.1":"..."},
   "unitInd":{"1":["3.1"]},
   "presets":{}}
]}
```

- `id` (required): the course id. It appears in the page address, so
  keep it distinct from every hosted course id (the sample uses
  `math-9-local`, not `math-9`).
- `files` (required): the bank files for the course, loaded in the
  listed order. Helpers first, then the banks that use them, the same
  order an assembled bank module would run in. Names may include a
  subfolder path (`"unit1/bank-u1.js"`).
- `shortName`, `name`: what the picker button and the page header
  show. `longName` and `title` may ride along too.
- Any other course configuration the shell reads may ride on the same
  object: `units`, `indicators`, `unitInd`, `presets`, `allUnits`,
  `language`, `defaultCheckMode`, `storagePrefix`, and the rest of the
  fields a `courses.js` entry carries. The loader fills gaps with
  defaults: no `presets` means no preset buttons, no `unitInd` means
  the loader derives it from the bank entries (each entry's unit and
  its indicators), no `storagePrefix` means one is derived from the
  id.
- `summative` and `allowCodes`: the no-mint controls, next section.

A worked example ships in the repository as `local-sample/`: a
manifest plus a copy of the assembled Math 9 bank, marked summative,
under the id `math-9-local`. Download that folder, copy it into a
Drive folder or anywhere local, and point the picker at it to see the
whole flow, including the mint refusal.

### The manifest helper

The "Manifest helper" section of the bank selector builds and updates
`manifest.json` without hand-editing JSON. It was placed on the
selector landing rather than on its own page because the landing
already holds the folder handle, the loaded manifest and the folder's
file list, and a save can re-read the folder through the same handle
and refresh the selector in place.

- With a folder picked, the helper lists every `.js` bank file in the
  folder and whether it is in the manifest, and under which course.
- Courses can be assembled and edited: group files into a course
  (files keep their load order, adjustable with move up and move down
  buttons), set the course id (suggested from the first file's name,
  editable, and checked for duplicates at save), the display name,
  and the flags. A course can also be removed, and files can be added
  to or removed from it. Editing an existing course starts from its
  manifest entry, so fields the helper does not manage (units,
  presets, and any other keys, on the entry or at the top level of
  the manifest) survive a helper save untouched.
- The flags follow the no-mint semantics exactly: a new course starts
  as a summative bank with set codes off, and the "Allow set codes"
  box can only be ticked when the course is not marked summative.
  Codes are allowed only when both conditions hold.
- Saving with a writable folder handle writes `manifest.json` into
  the folder (readwrite permission is requested at the save click),
  and the selector re-reads the folder and reflects the new manifest
  at once, with no re-pick. If the existing `manifest.json` cannot be
  parsed, the helper warns about it, and the save first copies it to
  a dated backup file (`manifest.backup-<date>.json`) in the folder
  before writing the fresh manifest.
- On the fallback file-picker route there is no writable handle, so
  the helper instead shows the assembled manifest as JSON text to
  copy or download, with a plain note that it has not been saved and
  must be saved as `manifest.json` into the folder by hand. It never
  claims a fallback save reached the folder.

### The unlisted-files notice

When a folder is picked, the `.js` files present in the folder are
compared against the files named across all manifest course entries.
Any bank file present but not listed is reported on the selector in a
plain bilingual notice: "N bank files in this folder are not in the
manifest and will not load: (filenames)." The notice is informational
only; the manifest helper above is the way to act on it.
`manifest.json`, `local-registry.json` and registry backups are not
bank files and never appear in the comparison.

## Set codes and share links: the no-mint guarantee

A summative bank must never leak its questions through the app's
sharing machinery, so the rule is built into the shell, at the
choke points every sharing flow passes through, not bolted onto
individual buttons:

- Manifest semantics, default deny: a local course is `noMint`
  unless its manifest entry carries BOTH `"summative": false` AND
  `"allowCodes": true`. A missing flag, `summative: true`, or either
  key on its own all stay noMint. There is no way for a manifest
  typo to open the door by accident.
- With a noMint course active, `tLinkCodeFor` (the function every
  code mint runs through) returns no code, `tResolveLinkCode`
  resolves to no code without touching the registry, and
  `tMintPost` (the registry post itself) refuses outright, so no
  registry entry can be created even if some future flow reaches
  for one.
- The flows whose failure mode is to fall back to copying the long
  set address (which carries the questions in its set token) refuse
  explicitly instead: "Share this set", the student and teacher
  "Copy link" flows, and the teacher recipe link all show the plain
  explanation and copy nothing. The explanation, in the app's
  bilingual style: "This bank is marked for local use only, so set
  codes and share links are turned off for it."
- The share box lands in the same state as a mint failure on a
  hosted course: plain text, no code, and no "Play this set in
  Review Rally" button, since that button only ever appears
  alongside a code.
- The printed set code path (`tPrintCodeBlock`, the one mint
  surface that does not pass through `tLinkCodeFor`) returns
  nothing for a noMint course, so a printed sheet or exam from a
  local summative bank carries no code box and no QR code.
- Composing sheets and exams, and printing, all work normally.
  The sharing surfaces are off, and (next section) online
  practice is off too. The sanctioned replacement for a set code
  in local mode is the local registry, two sections down.

The guard lives in the shell builder's sources (build-shell.py, plus
the printcode snippet), so both `index.html` and `local.html` carry
it. On `index.html` it is inert: the flag is read from the active
course's configuration, and no hosted course sets it.

## Online practice is off in local mode

The local build exists for summative bank work: composing and
printing assessments through Advanced Tools. Student online practice
is not wanted there, and turning it off also removes most of the
share surface by construction. Whenever a local course is active on
`local.html` (any local course, not only summative ones):

- The practice start controls on the course page (Practice online,
  the readiness check and the prerequisite check buttons) are hidden,
  with a short bilingual explanation in their place: "Online practice
  is turned off in the local version. Use Advanced Tools to build and
  print assessments from this bank."
- Starting practice anyway, by a direct practice address (unit,
  topics or prerequisite-check parameters) or by a set address that
  names the online view, refuses into the same explanation instead
  of dealing questions. A set address that names a sheet or an exam
  also refuses in a student context; in the teacher view those are
  the local registry's open surface and still rebuild (see the
  registry section). After a refusal, the address dispatch does not
  fall through to composing a fresh sheet or exam from the same
  address, so a refused code never silently becomes a different set.
- A set carried across the Advanced Tools switch is restored only
  for the print views (exam and sheet) in local mode, never as an
  online set, and no online resume banner is offered.
- What keeps working, in full: Advanced Tools (the exam composer,
  the sheet builder, editing, printing), including practice sheets.
  The sheet call, stated plainly: a practice sheet is a printable,
  so sheets stay available in local mode; what is disabled is
  online interactive play, the one-at-a-time rendered practice
  session and everything that routes into it. The set player
  (`play.html`) is not part of local mode and is unchanged.
- The no-mint guard above stays exactly as it was. Practice being
  off does not remove it; it is defence in depth.

The guards key off `window.__LOCAL_COURSE`, which only the local
boot sets from a staged folder record, so hosted `index.html` is
unaffected: the diff there is the guard lines only, each inert
without a local course.

## The local set registry

With global codes off and practice off, a teacher still needs a way
to keep and reopen a composed set. The local registry is that way,
and it is the sanctioned replacement for minting in local mode.

- The registry is a file in the bank folder, `local-registry.json`,
  holding entries of the form `{code, description, courseId,
  created, payload}`. `created` is an ISO date. `payload` is the
  set's ordinary share address (the existing set-token machinery,
  no second set format), so opening a code rebuilds the set exactly:
  the same questions in the same order.
- In Advanced Tools, when a composed set (an exam or a practice
  sheet) is on screen, a "Local set registry (this folder)" panel
  sits at the top of the set. "Save set to local registry" rolls a
  six-character code in the same style as the global codes (the same
  unambiguous alphabet), checks it against the codes already in this
  folder's registry and re-rolls on a collision. The teacher types a
  description (the box suggests the shape with an example:
  "Math 2200 Unit 3 Assignment, December 2026"); a description is
  required, and an empty one does not save.
- Opening a set by code, from the panel or from the code box on the
  bank selector, checks the local registry only and opens the set in
  the teacher view, for viewing, editing and printing, labelled as
  opened from this folder's registry. Codes are folder-scoped: the
  same code in two folders is two different sets, and a code from
  another folder's registry does not resolve here. A code whose set
  belongs to a different course in the same folder says so plainly
  and points the teacher at that bank.
- Writing uses the File System Access API: readwrite permission on
  the folder handle is requested at save time if it is not already
  granted, and the entry is written to `local-registry.json` in the
  folder. On the fallback file-picker route there is no writable
  handle, so the registry is kept in the browser's IndexedDB for
  that folder instead, and the panel says so plainly and offers a
  "Download registry file" button so the teacher can place
  `local-registry.json` into the folder by hand. A fallback save is
  never presented as having reached the folder, and a save that
  cannot land reports failure, not success. Entries saved on the
  fallback route still resolve after the downloaded file is placed
  in the folder: folder entries win on a code conflict, and
  browser-side entries for other codes keep resolving.
- Robustness: a missing `local-registry.json` means an empty
  registry (the file is created on the first save). A malformed one
  does not break the page: it is treated as empty, a plain warning
  shows in the panel, the bad file is never overwritten as-is, and
  before a save replaces it, its content is copied to a dated
  backup, `local-registry.backup-<date>.json`, beside it in the
  folder (on the fallback route the backup is kept in IndexedDB).
- The global no-mint guard is unchanged by all of this. Local
  registry codes never touch the Google registry; nothing is posted
  anywhere. The only write is the file write into the teacher's own
  folder (or the browser-side copy on the fallback route).

## Session persistence, and the boot-out fix

The first hands-on test hit a bug: entering Advanced Tools with a
local course active landed back on the course picker, and the folder
had to be picked again. The cause, reproduced in the harness before
fixing: the Advanced Tools button (and the "Turn off" link) reload
the page at an address built by `settingsToURL()`, which carries the
settings, including the course id, but never the `local=1` flag. The
local boot only consulted the staged sessionStorage record when the
address carried `local=1`, so on that reload the local course id was
simply unknown to the hosted registry, the boot found no course, and
the picker appeared. The staged record was still sitting in
sessionStorage, unread; the address was the whole bug.

The fix: the local boot now consults the staged record for any
course id the hosted registry does not know (the hosted registry is
checked first, and the staged record is used only when its course id
matches the requested one). Every in-app address the shell builds
carries the course id, so the local course is restored automatically
across entering Advanced Tools, composing and printing, turning
Advanced Tools off, and any other in-app navigation or reload within
`local.html`, for the whole browser session. Two companion changes:
the picker's selector offers a "Return to (course)" button whenever
a course is staged, and the "All courses" link on `local.html`
points at `local.html` itself (on the hosted page it points at the
site root, which from `local.html` would eject the teacher into the
hosted app); `index.html`'s link is unchanged.

The only things that clear a local course selection now are the
teacher picking a different course or choosing a different folder.
The folder's remembered handle in IndexedDB is untouched by all of
this, so a return visit needs at most the Reconnect click, never a
fresh folder hunt.

## How local.html is built

`local.html` is generated by build-shell.py from the same built
shell as `index.html`, never maintained by hand. It differs in
exactly four places: the boot snippet is replaced by a local boot
(`snippets/localboot.js.txt`) that also resolves a staged local
course; the bank loader gains a first branch that writes the staged
bank texts into the page where the hosted bank module would load;
the folder loader (`snippets/localfolder.js.txt`) is appended, where
it renders the bank selector landing on the picker and the local
registry panel on a local course page; and the "All courses" link
points at `local.html` instead of the site root. Everything else,
including the no-mint and practice-off guards, is shared shell code
that keys off state only a local course sets.

## Verification (December 9, 2026)

- Rebuild parity: before the change, build-shell.py reproduced the
  shipped index.html byte for byte. After the first round, the
  index.html diff against the previously shipped file was additions
  only: the guard lines and the printcode guard, nothing else.
  After the second round, the diff is the practice-off and dispatch
  guard lines, with exactly three existing lines modified (the
  pool-info function's head and the two address-dispatch lines),
  each change inert without a local course.
- Boot gates on the rebuilt index.html: gate-boot 68/0,
  gate-boot-math-9 105/0, gate-boot-math-2201 69/0,
  gate-boot-chem-2202 44/0, gate-boot-math-7 104/0,
  gate-boot-earth-3209 45/0. After the second round: gate-boot
  68/0, gate-boot-math-9 105/0, gate-compose-math-9 PASS,
  gate-pkcheck-math-9 407/0.
- `tests/check-local-pilot.js` (126 checks, all passing) covers the
  pilot itself in six parts:
  1. The loader, fed the sample folder from disk: the course
     registers, its bank trial-loads to the same entry count as the
     hosted Math 9 bank (361 entries), the manifest semantics table
     above is exercised flag by flag, and a truncated bank file
     marks only its own course unavailable while the good course
     still loads.
  2. A local boot staged the way the picker stages it: the sample
     course boots, all 361 entries load, the practice controls are
     hidden with the explanation in their place, `startOnline` and
     a direct practice address refuse into the explanation, and in
     the teacher view an exam composes while every mint and share
     surface is attempted and refuses, with zero registry posts
     attempted and nothing written to the clipboard. The composed
     exam's print area carries no code box.
  3. The hosted control: on index.html with hosted Math 9, the
     same surfaces behave exactly as before, practice deals, a six
     character code is minted, a registry post is attempted, and
     the printed code block renders.
  4. The boot-out fix: the exact Advanced Tools address the shell
     builds for itself (settings plus teacher=1, no local flag) is
     booted against the staged record and restores the same local
     course, an exam composes there, the return address keeps the
     course, and a bare course address in the same tab restores it
     too. Before the fix, the same sequence was reproduced landing
     on the course picker with no course active.
  5. The local registry, over a mock folder store: a composed exam
     is saved from the panel with a description; the entry lands in
     the registry structure with the description verbatim, an ISO
     date and the set's share address as payload; the code is
     unique, with the collision re-roll exercised by seeding the
     registry with the first code the roller produces (the save
     lands on the second). Reopening by the code rebuilds the same
     questions in the same order (the harness calls the boot
     dispatch's own rebuild function once its bank has landed,
     because jsdom runs document-written bank scripts after the
     main script where a browser runs them in parse order; the
     path exercised is the dispatch's own). The same payload in a
     student context builds no set and lands on the practice-off
     explanation. A malformed registry loads as empty and is backed
     up dated before a save replaces it. On the no-handle route the
     panel states that sets are kept in this browser, offers the
     registry download, and a save with nowhere to land reports
     failure.
  6. The unlisted notice and the manifest helper: the loader and
     the selector both report a bank file missing from the
     manifest; the helper's compose preserves unknown top-level and
     course fields, refuses duplicate ids, returns an unparseable
     manifest as a backup, and writes the two-key code opt-in only
     when both conditions hold; a course assembled from the
     unlisted file then loads through the normal loader (entry
     count up by the added file) and the unlisted count drops to
     zero. On the no-handle route the helper shows the JSON as text
     and states that it has not been saved.
- Served copies verified by md5 after the push (see the build
  report for the values), with local.html booted from the served
  bytes in the same harness style. The folder picker itself needs a
  human click, so the live check covers page boot and the loader
  card's presence; the pick is Jason's to try with the sample
  folder.

## Known limits

- Firefox and Safari cannot offer the folder picker; the fallback
  file picker works there but asks every visit, and the staged bank
  still has to fit in the tab's session storage (about 5 MB in
  practice; the Math 9 sample bank is about 1.1 MB).
- Chrome and Edge may ask for the folder permission again on a new
  visit; the Reconnect button is that confirmation click.
- A bank file caught mid-sync can fail the loader's check; the
  course is offered again on the next visit once the sync settles.
  The check is a real trial load, so a file that loads there will
  load at boot.
- Local courses have no global set codes by design, which also
  means no Review Rally hosting from a local set and no
  cross-machine sharing of a local set through the app's sharing
  machinery. The local registry's codes are the deliberate
  exception: they live in the folder, resolve only against that
  folder, and travel only as far as the folder itself travels
  (for a Drive-synced folder, to whoever the folder is shared
  with, which is why the write-access warning above matters).
- Online practice does not exist in local mode, by design (see
  its section), and that holds even for a local course whose
  manifest opts into codes with both keys: the opt-in lifts the
  mint guard for that bank's composed sets in Advanced Tools, but
  the local version still offers no student practice session.
  Student practice lives in the hosted app.
- GoatCounter analytics treat a local course like a hosted one
  (page and course names only), the same as any course page.

## Set editor toolbar round (Dec 9, 2026)

Four refinements from Jason's hands-on testing, verified by
tests/check-toolbar-round.js (45 checks) alongside the pilot
harness:

- In the teacher sheet and exam panels, each question's buttons
  now sit in two fixed rows under the meta line: New numbers,
  Another version, Replace (random), Pick from bank and Remove
  on the first row (the exam row's Choices flip stays at its
  end), and the four move buttons alone on the second. The
  layout no longer depends on how long the meta line is.
- New numbers and Another version are greyed out on a question
  they cannot change. A probe walks the same seeded stream the
  two actions search and mirrors each action's own rule: a
  different canonical question means another version exists,
  and New numbers also needs a candidate with the same shape
  (digits masked) as the question on screen. A fixed variant
  set therefore keeps Another version live and New numbers
  greyed, and a fully fixed entry greys out both. Verdicts are
  cached per entry for the session.
- The local registry panel joins the dark theme's card
  background group, so its heading, fields and buttons stay
  legible in the dark theme; the light theme is unchanged.
- A set saved to the local registry, or opened from it by
  code, prints with the registry description as the document
  title, on sheets and exams alike, and the Word download
  carries it too because it is built from the same preview.
  Sets with no registry description keep their generated
  titles.

## Local Advanced Tools round (Dec 9, 2026)

Two more changes from Jason's live use of the local build,
verified by tests/check-local-advtools.js (40 checks) alongside
the pilot and toolbar harnesses:

- The Copy link for students and Copy teacher link buttons no
  longer appear in Advanced Tools when a local course is
  active. They sat in three teacher bars (the online set bar,
  the exam panel and the sheet panel), and in local mode the
  no-mint guard made them refuse anyway, so they were dead
  weight. The bars now render the pair only when no local
  course is active, gated on the same local-course state the
  practice-off guards read, so the hosted app is unchanged:
  both buttons still appear on every hosted course. The local
  registry save and open controls are untouched.
- The local working set has its Brightspace download. The
  exam panel already carried one (Download for Brightspace,
  wired to exportBrightspace), and it works for local exam
  sets as it stands. The sheet panel had none, so it gains
  the same button, with the exam button's exact label, in
  local mode only, exporting the sheet's questions through
  the same buildBrightspacePackage machinery: one question
  pool per question, ten variants per question (the same
  fallback the exam surface uses, which has no variant select
  either), and figure files under the dated-and-tagged names.
  Both set shapes a local teacher edits in Advanced Tools,
  the single-list sheet and the sectioned exam, are covered;
  the online practice set is not a local surface, since
  practice is off in local mode.
- A set stamped with its local registry description exports
  under that description: the Brightspace quiz title, in the
  quiz file and in the package manifest, is the description
  with the usual dated stamp after it, the same title the
  printed document carries. The downloaded zip file name
  stays course-based, as the Word download's name does. Sets
  with no registry description, and every hosted export,
  keep the generated title.

## Local print option: the multiple choice answer block (Dec 9, 2026)

A print option on the teacher panels in local mode, default
off: "Multiple choice answers on an answer sheet at the end
of Section A." Its design comes from a real sample Jason
supplied, the ExamView-era Math 1201 Test 2 (Unit 2): Part I
opens by telling students to place their answers "in the
spaces provided at the end of Part 1", the multiple choice
questions themselves carry no answer spaces, and at the end
of Part I, immediately before Part II, a compact block headed
"Part I: ANSWER SHEET" carries its own Name line, the line
"Place your answers from Part I in the following spaces.",
and numbered blanks in rows of five, one per question, where
the student writes the letter. That block is what schools
scan or collect, which is why the multiple choice question
pages never need to go through the scanner.

An earlier design for this option put the answers on a
separate page of their own, with a bubble grid and a full
second header. Jason corrected it from the sample: the
answers do not need a sheet of their own. As built:

- Exam papers: with the option on, the Section A instruction
  tells students to complete each multiple choice item and
  place the appropriate answer in the spaces provided at the
  end of Section A. The block replaces the usual answer
  record at exactly that spot, after the last Section A
  question and before Section B. It is headed "Section A:
  Answer Sheet" in the paper's own section naming, carries a
  Name line only (at the same width as the main header's,
  including the December 8 name-line widening), the sample's
  instruction line, and the numbered written blanks, five to
  a row. There are no bubbles or circles, no forced page
  break (the block flows at the end of the section, on
  whatever page that is), and no duplicated document title:
  the title, registry description included, stays in the
  paper's main header only. The sample carries no Date line
  on its answer block, and neither does this one.
- Practice sheets: a mixed set renders multiple choice first
  and the rest after, each part in its own original relative
  order, with the same block between the parts under Section
  A and Section B headings. The answer key, when included,
  follows the same rendered list, so its numbers match the
  paper.
- The blank numbers derive from the rendered item list
  itself, in render order, never from a recount, so they
  match the paper's numbering by construction, including
  after teacher edits that reorder, add or remove questions.
- Edge cases: a multiple-choice-only paper is its questions
  plus the block, with no Section B heading after it; a set
  with no multiple choice gets no block and no empty grid.
  The answer key prints exactly as before. The Word download
  is built from the same preview, and the blanks are
  underscore text in the grid's cells, so the block reaches
  the .docx with the paper.
- The option is local only, gated on the same local-course
  state as the other local guards, and defaults off, so a
  hosted paper is unchanged. It survives the Advanced Tools
  switch and the interrupted-set resume, like the set itself.

Verified by tests/check-local-answerblock.js (35 checks):
option off and on for local exams and sheets, block order
and placement, blank counts and numbers, rows of five, the
Name-only line, no page-break element on the block, the
registry description appearing in the main title only, the
paper and key still splitting cleanly for printing, the
Word builder carrying the block, both edge cases on both
surfaces, and a hosted control.

## Figure-option answer keys (Dec 9, 2026)

A "which graph" question from an external bank (bank-a1's
a1-graph-standard-form, loaded from a local folder) printed its
answer key as hundreds of characters of SVG source. The cause:
both key lines, the practice sheet key and the exam Section B
key, computed the answer as the escaped text of the correct
option, which is right for text and LaTeX options but turns an
option that is itself an inline SVG into visible source. House
banks never showed it, because their figure questions carry
letter options with the graph panels in the question's figure;
only banks that put the figure inside each option (the shape
ExamView conversions produce) hit it.

Both key lines now compute the answer through one helper,
keyAns(), in the shared shell, so hosted and local pages behave
the same:

- Text and LaTeX options print exactly as before (the letter
  plus the option's content on the sheet key, the content on
  the exam key).
- An option carrying a figure (an inline SVG or an image)
  shows the figure itself in the key, at key size (a .keyfig
  span caps it at 120px tall), so a teacher scanning the key
  sees which graph is right.
- Any other markup in an option is stripped to readable text;
  raw markup source never reaches a key. If nothing readable
  remains and there is no figure, the answer letter stands
  alone.
- A stripped (bimodal) item's answer text follows the same
  rule.

Checked and found clean: the online practice answer display
(it never prints the correct option's content, and its options
render as figures in place), the Brightspace export (the
correct option travels as embedded markup and shows as the
graph in Brightspace, not as source text), and the Word
download (it walks the rendered key, so it inherits the fix;
the walker's own SVG handling rasterizes the key figure into
the document). The text-only game export strips markup to
plain text by design, so a figure option exports there as
blank option text, a standing limit of that format rather
than a markup leak.

Verification: the new tests/check-key-figure.js (30 checks)
deals the a1 graph entry through the local loader and asserts
the sheet and exam keys render the figure with no SVG source
as text, keys the text-option and house figure controls
exactly as before, exercises the helper's edge cases, and
builds the Brightspace package. gate-boot 68/0,
gate-boot-math-9 105/0, gate-compose-math-9 PASS,
check-local-pilot 126/0, check-toolbar-round 45/0 and
check-local-advtools 40/0 all still pass.

## Local builder face overhaul (Dec 9, 2026)

Jason's framing for this round: since local is for summative
assessments, the builder face is a teacher tool, not a student
tool. Six changes, all gated on the local-course state
(window.__LOCAL_COURSE); the hosted builder face is unchanged in
behaviour. Built through build-shell.py (a dedicated rep section
headed "local builder face overhaul") and verified by the new
harness tests/check-local-builder.js, 59 passed, 0 failed.

1. The bimodal Choices flip is always available in local mode.
   tFlipStandsDown returns false as soon as a local course is
   active, before its testScope, single-section and T.scope.test
   stand-downs, so the per-question Choices on/off button and the
   paper-wide Dual-form questions control work in local
   compositions of every scope. The flip's other requirements
   (the entry must be bimodal) still apply. Hosted behaviour is
   untouched: gate-bimodal-flip still passes 44/0, and the new
   harness re-checks the hosted stand-down in a single-unit
   composition directly.

2, 3 and 5. One build section. The four builder cards carry ids
   (seedGroup, onlineGroup, examGroup, sheetGroup). A runtime
   pass, applyLocalBuilderFace, runs from updatePoolInfo beside
   applyLocalPracticeOff: with a local course active it hides
   the seed card ("Same problems for everyone"), the practice
   card ("Practice online", which also carries the practice-off
   explanation note) and the sheet card ("Build a Practice
   Sheet"), and retitles the exam card through L9 as "Build an
   Assessment" with the button "Make an assessment". The single
   flow is the exam machinery, so a local assessment keeps
   Section A and Section B with marks, the bimodal flip, the
   Section A answer block option, the registry save panel, the
   registry description as printed title, and the Brightspace
   download. The single-test selector rows stay inside the
   assessment card, so scope selection works as before. The
   cards are hidden from the rendered face rather than removed
   from the DOM: settings() and refreshFace() read controls
   inside them (countIn, orderIn, chkIn) without guards, and the
   shell's own precedent is to remove only fully guarded
   controls from a face. The sheet panel itself is untouched: a
   set saved earlier in sheet shape still opens from the local
   registry and keeps its panel, its answer block option and
   its printing (harness part D).

4. The "Include set code and QR" checkbox (codeChk) exists only
   inside the sheet card, so hiding that card removes the only
   surface that offered it in local mode. No exam builder
   surface renders the checkbox. The noMint print guard is
   unchanged underneath.

6. Advanced Tools is the default view in local mode. In
   applyURL, when a local course is active and the address
   carries no teacher=0 and no set, mode, tmode or codeopen
   parameter, TEACHER is set and the teacher note shown, without
   firing the teacher_open analytics event; the Advanced Tools
   button hides on the same terms. The exclusions are
   load-bearing: an addressed set keeps its own context, so a
   student-context opening of a registry payload still builds no
   set and lands on the practice-off explanation (check-local-
   pilot part 5). The Turn off link navigates to teacher=0 in
   local mode, and teacher=0 blocks the default, so the way
   back to the course view works and the Advanced Tools button
   returns. One side effect: with the teacher view on by
   default, tGateStudentUI returns early, so the dual-form and
   level controls stay on the local builder face, which change
   1's paper-wide control needs.

What the sheet section offered that the assessment section does
not: simple per-type counts (multiple choice, numeric, written)
for one flat list, per-type working-space choices, and the
answer-key toggle on the builder face. The exam machinery
composes by blueprint (sections, marks, level windows) rather
than raw type counts. For summative building that covers the
need; if teachers miss the flat quick sheet, optional count
fields on the assessment section are the follow-up, not a
second section.

Gates and checks for this round: gate-boot 68/0,
gate-boot-math-9 105/0, gate-compose-math-9 PASS,
gate-bimodal-flip 44/0, check-local-pilot 126/0,
check-toolbar-round 45/0, check-local-advtools 40/0,
check-key-figure 30/0, check-local-answerblock 35/0,
check-local-builder 59/0.

## The teacher UI overhaul, parts 1 and 2 (December 10, 2026)

Jason's overhaul of the local working surface, built in two
serialized passes and shipped together. Everything below is gated
on a local course except the question toolbar layout, a pure
layout fix on both shells.

Part 1, the landing and the builder. A local course opens in
Advanced Tools with nothing selected: no student face card, no
review presets, no single-test rows, and one Build an Assessment
section carrying counts by type (multiple choice, numeric,
written), the dual-form setting, and the working space selects,
moved with their ids intact. Make an assessment deals the
teacher's counts, multiple choice into Section A at 1 mark and
numeric and written into Section B at the bank's marks or 2,
distinct entries only, no repeats and no substituted types, with
any shortfall reported on screen and never on the paper. The
blueprint composer stays address-reachable; only the local button
changed. The student-link selects, Copy for Google Docs, and the
printed global set code and QR are gone in local mode, the paper
prose says assessment with plain totals, and the Section B edit
pool widens to every entry in scope that can deal without
choices. The question toolbars are flex rows with an unconditional
flip slot, so rows no longer jump when a Choices button appears.

Part 2, Brightspace and print, from Jason's two questions. The
Brightspace download in the local exam and sheet panels now
carries a variants-per-pool select: 1, 2, 3, 5, 10 or 20, default
10, which is what the local download always did before the control
existed. 1 exports exactly the questions shown; a higher number
deals fresh versions into each pool, and a question with only a
few versions contributes as many as it has, named in the download
status. Pools keep the type on the paper (a choices-off dual-form
question has every draw stripped the same way, so no pool mixes
multiple choice with written work), points come from the paper,
numeric Section B included, the quiz description says up to N (or
exactly as composed at 1), and the registry title follows the view
on screen. The choice lives on the set state and rides the local
address (bsv), so a registry reopen keeps it.

On paper, the sample's letter-blank answer sheet is now the local
default at the end of Section A: students write the capital letter
of each answer choice in the space rather than circling an answer,
with Name and Date on the block as well as the front of the paper,
the instruction in bold, and the block kept whole across page
breaks (still no forced break). Unticking the panel checkbox
brings back the circle-a-letter record, and the choice rides the
local address (ans=1 or 0); a registry entry saved before this
reopens on the new default. The keys match the paper: the registry
or course title, and the correct letters five to a row in the
student's own layout. The multiple choice working space select is
honoured on the local assessment. In Word the answer grid is
borderless with a fixed five-column grid, and the name and date
line is one paragraph.

Still open, deliberately: the table of specifications still prints
at the end of the local student paper (Jason's call to make); there
is no running header or page numbering, so the name and date sit on
the first page and on the answer section, and a header on every
page is a separate spike; the Brightspace package still carries no
grade item and arrives inactive, as the hosted export always has;
and a written count can still come up thin with choices on, when a
bank's written work mostly lives in dual-form entries, which the
on-screen shortfall note says plainly.

## Choices in the body, and one clear folder door (December 10, 2026)

Jason's screenshot the same day showed the unconditional flip slot
above still wrecking the rows: a bimodal question wrapped Choices
off onto its own row, and a non-bimodal question carried a visible
empty gap where the invisible placeholder sat. His ruling, and the
fix: the Choices off/on button lives in the question body, after
the stem and any figure belonging to it, before the answer
choices, and in the same spot with choices off, so every question
menu is identical (New numbers, Another version, Replace (random),
Pick from bank, Remove, then the Move row), no slot and no
placeholder. The editor is shared, so hosted and local moved
together; flip behaviour, stand-down rules, section movement, the
local scroll-to-and-flash and registry payloads are untouched, and
the button never reaches the printed paper, the Word download or a
Brightspace package, which are built from the questions, never the
teacher panel. Checked by tests/check-choices-body.js.

The folder buttons got the same treatment. Jason: designed on
Chrome, and teachers can use other browsers at their discretion.
Choose bank folder is the one clear primary button where folder
access exists (Chrome, and Edge the same way), with a plain note
under it and the file picker as a quiet secondary button, its
limits said out loud: it asks for the folder on every visit and
cannot write saves back into it. In a browser without folder
access the file picker is the only door and is presented clearly,
with the same honest note, never buried.

## Specs with the key, three documents, written-thin dealer (December 10, 2026)

Jason: "The table of Spec should only appear with the teacher answer key. Ideally, when teachers create the assignment, they'd be able to get three different documents easily, the student pdf, the pdf with student assessment and the answer key, and the pdf with just the answer key, all clearly labelled differently in the file name." Then the written-thin fix, same pass.

- Local mode: the table of specifications renders at the end of the answer key, never on the student paper. Hosted was not changed and is flagged: the hosted student exam paper still prints the table at its end; one shared line (`if(window.__LOCAL_COURSE)key+=...;else paper+=...`), easy to move on Jason's word.
- The local assessment row carries three buttons: "Student assessment (PDF)", "Student and answer key (PDF)", "Answer key (PDF)". Each is the print route (Save as PDF in the dialog) with the document title set first, so the suggested filename is "<title> - Student", "<title> - Student and Answer Key" or "<title> - Answer Key". Title is the registry description where one exists, otherwise course, Assessment, scope and date (for example "Math 9 Local Assessment - Units 1-9 - 2026-12-10 - Answer Key"), filesystem-safe. The page title comes back after printing, including after three quick prints. Parts come from the preview, so free text edits print as shown. The key keeps its page break in the combined document and drops it alone (no blank first page; the old local key print carried the break). The key stands alone: title, scope, total marks, Section A letter grid in the student layout, worked solutions, appendix, table of specifications, no Name or Date lines. Word is unchanged: the whole preview, student paper and key together, under the set file name; no three-way Word choice was built.
- Dealer: with choices on, a dual-form entry can fill multiple choice or serve numeric or written stripped, never both (the used-entry guard). Choices off is deliberately not symmetric: choices off means no choices on dual-form questions, so they serve Section B only. Types deal scarce first, by eligible pool divided by count asked, smallest ratio first, written then numeric then multiple choice on a tie. Hint reworded plainly. Math 9 sample, all units, choices on: strict rule 158 multiple choice / 82 numeric / 3 written eligible; new rule 158 / 117 / 97. Default 10/2/3 exact 12 of 12 deals, no duplicates; thin Unit 6 (8/12/5, shared dual-form) 4/2/3 exact 8 of 8, and written asking 4 of 5 fills exactly beside multiple choice 4 of 8. Impossible counts keep the honest shortfall note.
- Rendered proof (headless Chromium, real 10/2/3 deal with one item flipped off, figures aboard): student 6 pages, no specs table, answer block and Name/Date intact; combined 8 pages, key starting on its own page 7, specs present once; key 3 pages, specs present, no Name/Date. PDF titles carry the three distinct names. Gate: tests/check-local-documents.js.

## CDLI Assessment Builder name, landing, and local What's new (December 10, 2026)

Jason: "The CDLI logo should return to the top. This one shouldn't be called Review Apps... Let's call it something like CDLI Assessment Builder, with the sub-heading of Review Apps Style Question Banks for Summative Assessments." Then: "Have the what's new and light mode buttons there too... everything else on the Review Apps page, like the course picker and accordion on the bottom can probably go, right?" Then a What's new feature for local.

- Landing order now: CDLI logo, "CDLI Assessment Builder", subheading "Review Apps Style Question Banks for Summative Assessments" (his words exactly, title case as given, matching the hosted tagline's title case), What's new, Français and the theme button in the same header row, the anonymous counts line, then the Local bank folder card. Hidden below it, not deleted (the shared picker script wires and re-labels them): the hosted course picker card, the printed-sheet code card, and the About the Review Apps accordion. Nothing a local teacher needs was in them; the folder card carries its own set code box and manifest helper. The tagline drops its id in local mode so a language toggle cannot write the hosted tagline back. Français works: it sets the landing language the folder card and What's new are built in, though the already-built card does not re-translate until reload, which is how the card always behaved.
- Course view: logo already first, heading is the CDLI Assessment Builder, subtitle still names the open bank. Tab titles: "CDLI Assessment Builder" on the landing, "<course> - CDLI Assessment Builder" in a course. Brightspace packages from local banks name the CDLI Assessment Builder and an Assessment, not a Review practice set. Print and PDF titles carried no Review Apps name already. Display naming only: no file, address, storage key or registry format changed; local.html stays local.html.
- Anonymous counts line kept, with a flag: local pages do send the anonymous page count and feature events, but a local course id is not in the hosted registry, so which local course is used is never counted. The line's "which courses and features are used" is therefore broader than local reality. Jason's call whether local should be silent, or the line reworded.
- Local What's new: the hosted button was only a link to the GitHub releases page, no panel to reuse, so local gets a card under the header with its own entries and its own seen key (raLocalWhatsNewSeen), a dot until the latest entry is opened. Entries live in snippets/localfolder.js.txt as LF_WHATS_NEW, seeded with December 10 and December 9, 2026 as actually shipped. Convention: any change a local teacher would notice adds a dated plain-words line there, newest first, and bumps LF_WN_LATEST. Hosted What's new unchanged.

## Specs with the key everywhere, and the local counts statement (December 10, 2026)

Jason, on the two flags above: "move the table of specs off the student paper and keep it included with the answer key. Make a statement about the usage counts that makes more sense for this than what's currently there."

- The one shared line in renderExam now appends the table of specifications to the key unconditionally, hosted and local. renderExam is its only call site: sheets never carried a specs table, and print, preview, Word and Copy for Google Docs all derive from that paper and key, so no student-only route can show the blueprint. Verified on a real hosted Math 9 exam (student 0 tables, key 1, after the answers) and a hosted sheet (none); local documents unchanged. The hosted paper's one-line footer still says the paper was built to the 2026-2027 tables of specifications with its mark totals; that is practice transparency, not the table, and was left alone. A line went into CHANGELOG.md under Unreleased, Changed; no local What's new entry, since local already had it.
- Counts, verified in code before writing the line. A local course id is never in the hosted registry (the boot consults the registry first, so a colliding id loads the hosted course), so analyticsCourse() returns null and is filtered out of every event. What a local course can send: the landing page count (path /), whatsnew_click, course_open, teacher_open and resume_accept, all with no dimensions; sheet_generate (practice, key or test); exam_compose (custom, mid or final) on the address-reachable blueprint route; and practice_start (a bare unit number or all, teacher) when a saved set reopens from its address. Online practice is off and the copy-link buttons are not rendered locally, so the practice, help, link-copy and mint events cannot fire for a local bank; the printed code block returns nothing for any local course; and the set-code open log only ever sees global codes, never folder registry codes. Nothing from the folder is uploaded. The landing line now reads: "Your bank folder stays on your computer: the banks, questions, assessments and codes in it are never uploaded. The page itself sends an anonymous count of visits and feature use, with no names, no courses and no questions in it. No student information is collected." French with it, surviving the language toggle (a second listener puts the local statement back after the picker script rewrites the line). The hosted line is unchanged.

## Check this bank, comment registrations, folder README, honest doors (December 10, 2026)

The pass the help drafts' cover note asked for, built in one go and
held for review before pushing. Shell edits through build-shell.py
and snippets only; index.html changes too, because the typed-edit
warning, the resume boot gate and the gated leftover strings live
in shared code (hosted strings unchanged except the edit hints,
which gain the warning and their French; one CHANGELOG line).

- Typed edits told plainly. The edit hint itself, exam and sheet,
  local and hosted, English and French, now says the typed changes
  belong to this copy only, do not change the bank files (hosted:
  the question bank), and are not kept on save, reopening or resume
  (hosted: no set link or code carries them), because saving keeps
  the questions as the bank dealt them; print or download first.
  The sheet hint drops the false local "what copies" claim and
  mentions no resume, which sheets do not have. No save-time
  blocking dialog was built; the warning sits where the typing
  happens. The registry save still saves the unedited set, now
  with the teacher told before they type.
- Resume speaks assessment locally: an unsaved assessment in this
  browser, one in-progress copy per course, seven days from the
  last work on it (every save restamps; verified in the code),
  typed text not in it, save to the folder registry when it
  matters, no timer promised. English and French. The boot hole is
  closed: a stored online set is never offered on a local course,
  matching the after-render refusal. The resumed Word name is an
  Assessment.
- Leftovers fixed, local-gated, hosted byte for byte: the
  Brightspace section title (Assessment, not Practice set) and
  category (the course, not a Review app); the sheet's printed
  title, key title, document and file titles, Word name on every
  route, ready line and thin note (Assessment Sheet throughout);
  the exam Word name fallback on the carried-set, set-open and
  blueprint routes. Left, listed not forced: the blueprint address
  route's practice refusals (the one-unit practice test message and
  kin, reachable only by a hand-built address with a blueprint in
  the manifest), the English-only Edit, Done editing and panel
  hint labels, the student problem-report footer on a local sheet,
  and the report form's Review app name on a surface local practice
  never reaches.
- Comment registrations, Jason's ruling: exactly CRMARKS, BIMODAL
  and LEVELBASIS, in the assembler's spellings, parsed per file in
  manifest order on both folder routes, staged with the record, and
  applied on the course page after the bank code runs and before
  the map assignments (snippets/localregapply.js.txt). Code wins
  every disagreement, deliberately unlike the assembler's clobber,
  because a teacher's folder is the finished article and a stale
  comment must not overrule a code map put there on purpose; the
  difference is commented in the code. Among comments the last
  wins. Siblings (LEVEL:, VARIANTS:, LENGTHS:) and ordinary prose
  ("no CRMARKS: the options cannot be stripped", which real hosted
  files carry) are left alone: the keyword must open the comment.
  Junk stuck to a value (2.5 marks, a banana class) is malformed
  and registers nothing, where the assembler's bare regex would
  quietly read 2 and b. An unknown id registers nothing. Nothing
  is written back into the bank files, and the picker trial applies
  nothing. Measured on the Math 9 sample, which carries comments
  and code maps both: 288 marks, 190 dual-form and 61 level basis
  comments, every one agreeing with the code, no conflicts, no
  malformed lines.
- Check this bank: its own section between the builder and the
  session on a local course page, nothing runs until the button is
  pressed, 500 or 2,000 deals a question (2,000 default, the house
  standard), chunked by a 40 ms time budget with the current
  question named before it is dealt, progress and elapsed shown,
  Cancel keeps what is checked. Seeded chunks, so a check is
  reproducible. The text helpers are ported from audits/sweep.js
  (rendered-option comparison, whole-option numeric values, variant
  signatures with the figure hashed in and options sorted), plus
  gate-mathspan's tag-in-math reading and a capped KaTeX sample of
  distinct expressions. Faults are mechanical and certain: throws,
  missing question or solution, fewer than two choices or a choice
  count that changes between deals (see the afternoon rulings
  below; a steady non-four count is bank design), a key among no
  choices, duplicate or empty choices, a non-finite numeric answer
  or tolerance, no accepted written answers, NaN or [object ...] in
  text, broken values in a diagram, a tag in a math span, math the
  typesetter cannot read, dual-form that never deals multiple
  choice or strips to nothing, duplicate ids, a unit or level the
  course cannot offer, registrations naming no question, marks that
  are not a positive whole number. Needs your eye is a listing,
  never a verdict: same numeric value written differently, with the
  dealt example and the key marked (2/6 beside 1/3 is a collision
  in one question and the whole point in another), one distinct
  version, unknown or missing indicators, the word undefined or
  Infinity, a tolerance as large as the answer, a diagram pointing
  at a picture file, a class a answer that is a long written
  sentence, and the comment-registration listings (conflicts,
  malformed, unknown, duplicates; agreement is a count). Hints and
  per-choice feedback are not checked locally. The limits are on
  screen and in the report: mechanical faults across thousands of
  deals, never whether the key is the right mathematics. Copy the
  report is tool-agnostic plain text, with a warning that it holds
  question wording, no student information, nothing uploaded. One
  design correction from measurement: a class a listing for every
  non-numeric stripped answer flagged 54 of 361 real Math 9
  entries, because a short expression is honestly class a; only a
  long prose answer lists now (13 entries, things like
  inequality-to-words). The real Math 9 sample at 200 deals a
  question: 361 questions, 72,200 deals, zero faults, 26 questions
  with listings (2 key-value, 2 pair-value, 9 no indicators, 13
  class a prose), about 12 seconds in the harness, so 2,000 deals
  on a bank that size is minutes, which the surface says.
- The folder README: local-folder-README.txt is canonical, embedded
  byte for byte in the loader with a test asserting equality, one
  plain page (what is in the folder, codes as recipes against the
  bank as it stands today, fix in place versus copy the folder
  first, keep the PDFs of given tests, dated backups, the write
  circle and never students, course ids). Offered quietly after a
  folder read, courses or not, only when no top-level README
  exists; the click probes for README.txt and writes only on a
  plain not-found, so a README that arrived by sync between read
  and click is never overwritten, and any other error writes
  nothing. The file-picker route downloads it and says placing it
  is the teacher's step.
- The doors, and a real bug. Choose bank folder threw silently
  after reading the folder: the picked handle was the first
  callback's parameter alone, out of scope in the second, so only
  Reconnect ever worked. Fixed with an outer variable and a mock
  picker test. Reconnect is first and primary when the browser
  remembers a folder and nothing is connected (the handle arrives
  late from IndexedDB, so state runs through one function), Choose
  demotes to secondary meanwhile, Reconnect demotes after a read
  and stays as the re-read route. Return is secondary with its note
  ("Opens the copy kept in this tab, without reading the folder
  again. Changes to its bank files or manifest since then will not
  show."), which claims no more than the truth, since the registry
  still reads live and a save can still write the folder. Judgement
  call, reported: Return hides only once a folder has been read
  with courses, so a malformed manifest leaves it standing as the
  rescue route. Also fixed in passing: the loader's language
  function falls back to the course language, so local course
  surfaces in that file are no longer English on a French bank.
- What's new: four plain lines added to the December 10 entry
  (Check this bank, hosted-style bank files keeping their marks and
  dual-form, the README, the honest doors and edit note) and the
  seen token bumped to 2026-12-10b.
- Tests: tests/check-local-bankcheck.js, 93 checks. The doors and
  README states against mock handles (late Reconnect, malformed
  rescue, probe-then-write, no overwrite, fallback download, the
  pick bug); a comment-only hosted-style bank whose marks, dual-form
  and level basis land, whose Choices toggle stands in a real dealt
  assessment and whose dual-form entry the counts dealer sees on
  both sides, checker clean at 300 deals a question, the surface run
  end to end at 500 with the report copied; a deliberately broken
  bank (13 questions, 9 with faults, every planted fault named,
  2/6 beside 1/3 as needs-your-eye with the example); a conflicting
  bank (code wins twice, 2 malformed, 1 unknown, 1 differing
  duplicate, nothing fatal); a French course. Existing gates:
  check-local-documents 59/0 (its seen-key assertion updated to the
  bumped token), check-local-builder 144/0, check-local-pilot 126/0,
  check-choices-body 54/0, print-smoke 64, gate-boot 68/0,
  gate-boot-math-9 105/0, gate-resume 37, check-local-advtools 73/0
  after fixing one assertion that was already stale before this
  pass (it expected the pre-naming-pass Brightspace title, Math 9
  Local Review: Practice Set; the naming pass had made it an
  Assessment).
- Help drafts, not edited, now stale where they say: comment
  registrations are inert locally and the warning document 3 builds
  on that (they are read, code wins, Check this bank lists the
  rest); teachers have no deal-sweep tool and the manual routine is
  the whole of document 4 (Check this bank is that tool, 2,000 deals
  by default, with its limits stated); the resume banner's hosted
  practice wording (assessment words now, limits included, so it can
  be quoted); the free-text edit warning living only in help (it is
  at the point of editing now, though the save itself still does not
  block); folder housekeeping with no README in the folder (one is
  offered, and its text covers the recipe, copy-first and dated
  backup ground in short form); and any label list missing Check
  this bank, the README button, or the Return note, with Reconnect
  now the first door.

## Prior knowledge and enrichment, one rule (Jason, Dec 10, 2026)

"pk should never be forced in just to fill out the requested
number of items, anywhere. Leave pk and enrichment in the banks,
but they should not be selected by default, and not drawn upon
unless selected by the teacher to include." Detection is by
registration only (isPK: pkFlag or a PK-coded indicator;
e.enrich), never by id. Automatic composition (composeExam,
mapped tests, presets, custom, extendTestPaper steppers) excludes
both universally; pkPracticeOnly keys in courses.js are inert and
the dead includePK/pkChk switch is retired (tPkOn is a false stub,
composeExam keeps an ignored argument so plan stays fourth).
Review Rally automatic rooms exclude enrichment, readiness and
placement test too, PK only on its default-off toggle. Where a
switch selects extras (builder PK switch default off, enrichment
option default off), splitSelectedExtras fixes each kind's
proportional share before the course draw, inside the count,
outside level mix and indicator floors, never expanded to
backfill; local counts do the same for PK, enrichment there is
picker-only. The picker sees both marked; Replace (random) and
Add question are course-only; New numbers/Another version stay
on the current question. Brightspace pools only variant the
questions already on the paper. PKONLY and readiness stand.
Token, registry, resume and set-code reopening are unfiltered, so
legacy papers keep their questions; specifications give PK and
enrichment their own columns and keep them out of level totals,
the Level 3 window and indicators covered. play.html's ported
drawSet was synced. Help drafts align at build time: any draft
text implying PK can fill counts, local PK defaults, or specs
without PK columns is stale. Gate:
tests/check-pk-enrichment-rule.js.

## French chrome: the teacher's language (Jason, Dec 10, 2026)

"fix the chrome." Most on-screen Builder text did not flip to
Français, for two separate reasons. (A) The course page had no UI
language state at all: FR9/L9 and the FRSTATIC table keyed on the
bank, the landing toggle governed the picker only, and
localfolder fell back to the bank, so a francophone teacher on an
English bank got an English builder though most of the French
already existed. (B) The shared teacher editing chrome was never
translated, under a November 2026 decision recorded in fr-defs
that teacher surfaces stay English: about 66 English-only chrome
templates and 17 paper or package ones.

Rulings made for this pass. The paper, the answer key, the table
of specifications, file names and the contents of a Brightspace
package stay in the bank's language (L9). The on-screen chrome
follows the teacher's choice (T9, window.__UIFR): the stored
landing choice (app-lang-v1) else the browser language, on a
local course and on the landing. A hosted course keeps its own
language for both, so hosted English rendering is unchanged and
the hosted French courses' teacher panels are French at last.
The export status line is chrome; the file name and the quiz
title stamp inside the package are the bank's (French stamp in
24 h form). The Brightspace import path keeps Brightspace's
English menu names inside the French sentence and says the menus
may differ, rather than inventing French Brightspace labels
nobody has verified. New teacher strings are vous.

STANDING RULE: every new local string ships bilingual in the
same pass. Chrome through T9 (or localfolder's L, which delegates
to it), paper and package through L9. No new English-only string
on either surface. The same rule stands in snippets/fr-defs.js.txt.

OPEN CALL, register: existing French chrome keeps its tu (the
local face, the counts hint, the shortfall note, the resume
banner, the edit hints), new strings this pass are vous, and the
landing was already vous. The student paper stays tu either way.
No full tu/vous rewrite was done this pass; Jason to call whether
the teacher chrome goes vous throughout.

The toggle: a local-only button beside All courses, labelled in
the other language, reloading through the Advanced tools carry
(__saveSpot and advSet, settings in the address, teacher as it
stands, nostart, local, the registry code when there is one).
The payload now also carries the registry stamp, the dealt
counts (the shortfall note is generated at render from
countsBuilt, never read back as a finished string), and the
typed-on preview when the paper was edited in free text, put
back exactly with the controls paused again; if the preview will
not fit session storage the toggle asks before going rather than
eating typed edits silently. That capture also means an Advanced
tools switch no longer eats typed edits. What does not survive a
switch, plainly: a Check this bank report (a run, not a document;
run it again), status lines, and an open picker.

The landing switches live, the reload quirk gone: header,
subheading, What's new, the folder card's statics (one string
table), then the doors, the course list with its README offer,
and the manifest helper, with the code box text and uncommitted
manifest fields preserved and nothing re-read. Errors a folder
read composed and status lines already on screen stay in the
language they were read or said in; re-reading the folder says
them in the new one.

Also: the manifest helper carries a bank-language select (French
writes language "fr", English writes no key, existing manifests
untouched; before this a French folder built through the helper
had no language key and its paper came out English); a shell
fmtD fallback under the bank's own, so a French local bank
without fmtD no longer throws in the answer key; the folder
README in the page's language, local-folder-README-fr.txt the
twin on file; document lang is the UI language, the paper
preview and print area carry the bank's; "Try swap" now names
Replace (random) in both languages. Deliberately untouched: QTI
and D2L machinery, qmd types, idents, the en-ca manifest
metadata, and raw exception messages. The pool title "Question
n" reads the same in both languages. Gate:
tests/check-local-french-chrome.js (the four-way matrix, the
toggle carry, the live landing, hosted control both ways).

## Choice counts and the Done reminder (Dec 10, 2026, afternoon)

Jason's two parked calls, ruled and built the same afternoon.

Check this bank does not expect four choices: "Don't count four
choices as a fault - these banks may not be built like that, and
that's ok." A consistent two (true/false), three or five earns no
listing at all, not even needs-your-eye. What stays mechanical:
fewer than two choices (optfew, per deal), and a count that
changes between deals of the same question (optcount, finished in
chkEntryFinish, both counts and their deal totals named, an
example of each), which usually means two choices collided on
some numbers and mcq dropped one. The broken-bank fixture carries
steady true/false, three and five choice entries that must come
back clean beside the varying and under-two faults.

Typed editing reminds at Done: "If there are any on-screen edits,
another warning when they're done editing might be ok." Detection
is a snapshot of the preview taken as editing opens
(tEditSnapshot, after setHandles) and compared at Done
(tEditDoneWarn), because T.textEdited is set on entering edit
mode whether anything changed or not. Typing, deleting a
question and dragging an answer box (the explicit style height)
all change the snapshot; opening and closing untouched does not.
One dismissible thinNote after the edit hint, replaced rather
than stacked, silent when a later session changes nothing, no
save-time block. Both shared editors, so local assessment,
hosted exam and both sheets, words per surface (bank files and
saving locally; links, codes and resume hosted), chrome T9 in
both languages. Gate: tests/check-edit-done-warning.js.

## Checker examples and comment prose (Dec 10, 2026, first real run)

Jason ran Check this bank on the converted Math 3208 banks and hit
two things at once. Both fixed the same day; local.html only, the
hosted index.html byte-identical.

Explanatory comments are not broken registrations. Eight listings
came from block-comment prose that opens a line with a keyword
("// BIMODAL: lines above describe ... is set here. Merges with
any other bank file in the course. */"). The discrimination is
drawn from assemble-bank.py's grammar, not from that example:
every registration in all three spellings is keyword, colon, then
an id token stuck to an equals sign, so parseCommentRegs only
treats a comment as a candidate when lfRegShaped sees an id-like
token with the equals sign on it, or an id-like token carrying a
hyphen or a digit with spaces around the equals sign ("u3-foo = 2"
meant a registration; "class = a or b" is a sentence). Prose with
no registration-shaped token is ignored in silence. Registration-
shaped but broken still lists: 2.5 marks, a banana class, an
underscore id, a spaced equals sign, a missing value, marks that
are a word. Fixtures in tests/check-local-bankcheck.js, direct
against parseCommentRegs and in the conflict bank.

Examples are the whole question. "It gives the error, and the
unformatted question stem, but not the choices, so I don't know
if the choices are latex or text." chkExample builds every
per-entry example as plain multiline text: stem, a diagram line
with its description when present, every choice lettered with the
key marked (graph choices keep their aria-label description
instead of all reading [diagram]), or the numeric answer with
tolerance or the accepted written answers, and the worked
solution whole when short, otherwise a marked excerpt around the
flagged word or value carrying its whole sentence (chkExcerpt).
Flagged snippets (a tag in a math span, an unreadable expression,
a picture file path) ride as a Flagged line under the question,
not instead of it. Registration faults and the fixed-version
listing carry a dealt sample. LaTeX stays source in the text, on
screen and in the copied report alike, because that is what an AI
tool needs and it answers latex-or-text at a glance; on screen the
diagrams themselves render beside the example (chkExFigs, keyed by
example text, capped). Clean questions keep their one summary
line. What's new token 2026-12-10f.

## Check this bank ruling workflow (Dec 10, 2026)

Jason, after his first real run: mark questions good to go, flag
ones that need fixing, leave space for teacher input, download
the report with the rulings, upload bank and report to an AI
tool to fix. Built the same day; local.html only, hosted
byte-identical.

Every listing, entry and bank-wide, carries its own ruling
(fine as is, needs fixing, not ruled yet) and a note in the
teacher's words, listing-level, so one question can be fine on
one listing and flagged on another. Counts update live.
Rulings autosave to one file per folder,
bank-check-rulings.json, course-keyed
(courses > entries, __bank__ for bank-wide, duplicate ids apart
as id#2 > listings by code, each with ruling, note, ISO date,
fingerprint, severity, and previous on a changed unruled
record). No identity collected. Other courses and unknown
fields are preserved; only the touched listing is written.
Folder handle reads live and writes with permission ensured in
the click, refusing to overwrite a file that is not the copy
the check started from. File-picker route: a rulings file in
the folder at the read is the truth and is staged with the
course; the IndexedDB bridge is read only when the folder held
none, every browser-only save says to download and replace the
folder copy, and the download button always stands. Malformed
rulings are treated as empty, warned about, and copied to a
dated backup (never clobbering a different backup) before any
save, the registry house rule.

Fingerprints are cyrb53 under two seeds. Entry: generator
source plus id, unit, level, kind, indicators and the marks,
dual-form and level-basis registrations. Bank-wide: code,
severity, count and the stable facts behind the examples,
never the localized label, so switching language does not
reopen a ruling. Fine and unchanged returns folded and
labelled with date, note and controls inside; flagged stays
open; changed reopens unruled with the old ruling and note
shown and the note prefilled. Honest limit, on screen: a shared
helper outside a generator's own source can change what it
deals without reopening rulings.

The report, copy or download, is a repair brief: summary,
rulings line, before/after (flagged before this check, still
appears, no longer appears; cancelled checks count unreached
apart), limits, fine as is is a ruling on a mechanical listing
and not a certification the mathematics is right, the
question-wording warning, then six tool-agnostic instructions
(fix only flagged, one question can carry both a fine and a
flagged listing so preserve what the fine ruling accepted,
honour notes, faults travel in families but report finds
rather than changing beyond flagged, stable ids and
registrations, right on every deal, whole revised files plus
what could not be verified). Needs fixing first with teacher
notes before examples, not ruled yet next, fine as is last
under do not change these, whole-question examples throughout.
Folder README (both languages) names the rulings file and its
dated backups. What's new token 2026-12-10g. Gate:
tests/check-local-bankcheck.js 170/0, real surface flows for
folder, fallback, malformed, permission refusal, write
failure and French. Not exercised: real Chrome permission
prompts and real IndexedDB (jsdom has neither); a live Chrome
pass is worth it. Concurrent synced-folder editing is
last-write-wins, the registry posture.

Help drafts, not edited, alignment spots: document 3 step 3
and document 4's routine now have the ruling loop (rule, note,
download the repair brief, bank plus report to the AI tool,
re-check and read the before/after line); document 5's folder
contents gain bank-check-rulings.json and its backups; any
checker description should say fine as is is a ruling on a
mechanical listing, not a certification.

## Level 3 highlighted for teacher review (Dec 10, 2026)

Jason: "I think we have a pretty high Level 3 standard that most
questions won't hit, so perhaps check this bank should highlight
level 3 entries for teacher review," with the level basis ruled
required for every entry the same day (decision sheet item 13).
Built the same day; local.html only, hosted byte-identical.

Every course Level 3 entry gets a needs-your-eye listing (code
level3) through the ruling workflow: fine as is, needs fixing, a
note, persisted, fingerprint reopen when the question or its
registrations change. The listing prints the standard in plain
words (analyse, justify, evaluate, prove, or transfer where the
path is not the taught template; surviving Level 3 mostly written
judgement and proof; long is not higher, working backwards is not
Level 3 when the indicator names the construction, context does
not raise a level by decoration), the level basis the bank gave
verbatim or a plain note that none was given, and the whole dealt
question. Multiple choice adds the delivered-item note: choices
included, can it be answered by elimination, back-substitution,
estimation, surface cues, or recognising a taught set piece,
without carrying out the analysis. The machine never judges the
level; the limits lines on screen and in the report now say that
is why Level 3 is highlighted instead.

Design calls, stated: enrichment Level 3 is listed too, marked as
enrichment and kept outside the course breakdown, because a
teacher can select it and its level is still a claim.
Prior-knowledge Level 3 is not highlighted at all: provenance,
what it was where it was taught, counted and explained in the
summary line rather than dressed as course inflation. Detection
by registration only (pkFlag or a PK-coded indicator; e.enrich),
never by id, guarded so a malformed entry cannot throw the
checker. Missing Level 1 and 2 bases earn no listing each: one
quiet count line beside the missing Level 3 bases, so a converted
bank is not buried; the recipe requirement is said there.

The summary, on screen and in the report, carries the plain
Level 1, 2 and 3 breakdown of the course questions checked,
counts and percentages ("Levels of the 5 course questions
checked: Level 1: 1 (20%), Level 2: 2 (40%), Level 3: 2
(40%)"), enrichment and prior knowledge named outside it, and a
course question at no level from 1 to 3 counted in the open so
the breakdown adds up. Jason refined this the same day it shipped:
drop the quota-or-verdict editorializing (the limits lines lost
their cousins too) and just give the breakdown. A cancelled check
breaks down only the questions it reached, and says so. No new
What's new entry for a same-day wording refinement; the day's
Level 3 entry was amended to say breakdown. The repair brief's stable-registrations instruction now
names the exception: a flagged Level 3 review is itself about the
level or its basis, so the fixer follows the teacher's note
(re-level, rewrite, or add the basis) and never inflates a basis
note to defend a level the delivered question does not hold.
Fingerprints were deliberately not extended with the pk/enrich
flags, which would have reopened every ruling saved earlier the
same day; a flag-only edit keeps its rulings, the same family of
limit as the shared helper already said on screen. What's new
token 2026-12-10h. Gate: tests/check-local-bankcheck.js 195/0
(written Level 3 with basis, multiple choice without, enrichment,
prior knowledge, the 40 percent bank, fine folding on the rerun,
the French surface with the bank's basis verbatim).

Help drafts, not edited, alignment spots: document 3's level
basis is now required for every entry and Check this bank
highlights Level 3 against the printed standard; document 4's
routine gains ruling on the Level 3 listings, with the level
breakdown as the first read of a bank's honesty.

## Diagram builders for bank files (Dec 10, 2026, final stage)

The diagram promotion is finished. The kit (figSVG and twelve
primitives, snippets/figkit.js.txt), the math builders
(snippets/figmath.js.txt) and the science builders
(snippets/figscience.js.txt) are injected into index.html and
local.html and synced into play.html, so a teacher's bank file can call
more than sixty builders under plain names with no drawing code of its
own: triangles true to their dealt sides and angles, parallel lines
and a transversal for any angle and any named pair, similarity pairs on
one scale, circles, grids, number lines, one function plotter with
exact clipping and asymptotes, parabolas, charts, pie, dot plot, Venn,
tree and normal, solids at true proportions, data and physics graphs,
vectors, force diagrams, circuits, condensed structures, Lewis
structures, potential energy, heating curves, cells, springs, Bohr
levels, food chains and webs. Not a shared script file, deliberately:
a folder can lose a relative script, and a Brightspace export carries
dealt figure strings, never the kit.

The design rules a bank author needs are in the catalogue,
help-drafts/diagram-promotion-report.md (local, not in the repo), which
the help recipe should document from: pass the dealt values to the
builder and the shape follows, geometry never implies a label, print
the givens and a question mark rather than the answer, check the marks
and the description as well as the numbers, and a fitted graph window
can leave a marked point out of the picture, so state the window where
a point must be seen. Every example in the catalogue was extracted and
executed on all three pages, 70 of 70, and rendered to be looked at.

Local proof is a permanent test, tests/check-fig-local.js: an
eleven-question folder with no drawing code, transversal, function
plot, circuit, condensed structure, kit scene, force diagram, figure
options, cylinder, velocity-time graph, Bohr levels and a data graph
with a solution diagram, through the real folder loader. Every entry a
sound varying figure on 200 of 200 deals, Check this bank at 400 deals
a question 11 clean with 0 faults and nothing needing the eye, one
assessment with nothing repeated, student paper 14 figures, combined
15, key carrying the solution diagram as a figure, and a Brightspace
package of 11 pools, 22 variants and 20 figure files, referenced,
listed and present, alt text travelling. jsdom has no canvas, so the
rasterizer is the usual recording stub; the package machinery is real.
The fixture lives in the test, not in local-sample, which is a teacher's
first look at a folder. local-sample still defines its own solSvg and
should be re-cut onto figSVG when the recipe lands.

Figures corrected across the hosted banks, plainly: similarity pairs
drawn the same size, one fixed triangle carrying angles from 8 to 81.5
degrees, a quadrilateral that never moved, transversal labels on the
wrong wedge and parallel marks on lines that were not parallel, fixed
cylinders and boxes, answers printed on graphs, ladders, chained
triangles and vector lines, a spring arrow pointing the wrong way,
clipped physics axis titles and force labels, stacked Bohr labels now
fanned with leader lines and the levels still true, and two graph
windows that could lose the curve or the marked point. Questions,
numbers and answers unchanged apart from one prism whose triangular
end could deal sides that cannot form a triangle. Each stage proved by
seeded snapshot over all 29 courses with the changed entries named;
the final stage changed 19 entries and 0 questions.

What's new token 2026-12-10i, English and French, and a Fixed line in
CHANGELOG.md under Unreleased; no release created. Open, grouped in the
catalogue for Jason: numbered graphs under equation-given questions and
intercept clipping, label lookup where reading may be the skill,
supplied Lewis structures and circle theorem marks, the anode usually
on the left, honest figures that can be read or measured, extreme and
skinny ranges, legacy giveaway defaults and whether teacher banks
should be taught the switch or given a safer default, angle arcs, and
the gaps worth building next (nets first, then box plots, unit circle,
junior circuit components, ready-made food webs).
