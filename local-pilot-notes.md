# Review Apps local-folder pilot: notes

Built December 9, 2026, at Jason's commission. The pilot adds a second
door into the Review Apps: a page, `local.html`, served from the same
GitHub Pages site as the hosted app, that loads question banks from a
folder on the teacher's own computer instead of the hosted registry.
The hosted app (`index.html`) is unchanged in behaviour; the only
change it carries is the no-mint guard described below, which is inert
for every hosted course because no hosted course sets the flag it
reads.

## How a teacher uses it

1. Use Chrome or Edge. The folder picker (the File System Access API)
   does not exist in Firefox or Safari. A fallback file-picker control
   is offered everywhere, but it asks for the folder on every visit.
2. Open `local.html` on the Review Apps site. Below the hosted course
   list there is a "Local bank folder" card.
3. Click "Choose bank folder" and point it at the bank folder, for
   example a folder synced by Google Drive for Desktop. The app reads
   `manifest.json` in that folder, checks every bank file it lists,
   and offers one button per course that loaded cleanly. A bank file
   that fails to load (a half-synced file is the standing example) is
   named in a plain error and its course is simply not offered; the
   page and the other courses are unaffected.
4. Click a course. The app stages that course's bank in the tab and
   reloads on the course's local address. Practice, sheets and exams
   then work exactly as they do for a hosted course.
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
- Practice, composing sheets and exams, and printing all work
  normally. Only the sharing surfaces are off.

The guard lives in the shell builder's sources (build-shell.py, plus
the printcode snippet), so both `index.html` and `local.html` carry
it. On `index.html` it is inert: the flag is read from the active
course's configuration, and no hosted course sets it.

## How local.html is built

`local.html` is generated by build-shell.py from the same built
shell as `index.html`, never maintained by hand. It differs in
exactly three places: the boot snippet is replaced by a local boot
(`snippets/localboot.js.txt`) that also resolves a staged local
course; the bank loader gains a first branch that writes the staged
bank texts into the page where the hosted bank module would load;
and the folder loader (`snippets/localfolder.js.txt`) is appended,
where it only acts on the course picker.

## Verification (December 9, 2026)

- Rebuild parity: before the change, build-shell.py reproduced the
  shipped index.html byte for byte. After the change, the
  index.html diff against the previously shipped file is additions
  only: the guard lines and the printcode guard, nothing else.
- Boot gates on the rebuilt index.html: gate-boot 68/0,
  gate-boot-math-9 105/0, gate-boot-math-2201 69/0,
  gate-boot-chem-2202 44/0, gate-boot-math-7 104/0,
  gate-boot-earth-3209 45/0.
- `tests/check-local-pilot.js` (56 checks, all passing) covers the
  pilot itself in three parts:
  1. The loader, fed the sample folder from disk: the course
     registers, its bank trial-loads to the same entry count as the
     hosted Math 9 bank (361 entries), the manifest semantics table
     above is exercised flag by flag, and a truncated bank file
     marks only its own course unavailable while the good course
     still loads.
  2. A local boot staged the way the picker stages it: the sample
     course boots, all 361 entries load, a practice set deals, and
     every mint and share surface is attempted and refuses, with
     zero registry posts attempted and nothing written to the
     clipboard. The composed exam's print area carries no code box.
  3. The hosted control: on index.html with hosted Math 9, the
     same surfaces behave exactly as before, a six character code
     is minted, a registry post is attempted, and the printed code
     block renders.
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
- Local courses have no set codes by design, which also means no
  opening by code, no Review Rally hosting from a local set, and no
  cross-machine sharing of a local set. That is the guarantee
  working as intended, not a missing feature.
- GoatCounter analytics treat a local course like a hosted one
  (page and course names only), the same as any course page.
