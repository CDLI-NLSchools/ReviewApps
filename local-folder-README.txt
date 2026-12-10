CDLI Assessment Builder: about this folder
===========================================

This folder holds question banks for the CDLI Assessment Builder.
It contains questions, answers and worked solutions, so treat it
like a filing cabinet of tests with the answer keys inside.

What is in here
---------------

- Bank files (names ending in .js): the questions themselves,
  with their answers and worked solutions. Most questions make
  new numbers each time they are used.
- manifest.json: the list of courses in this folder. It says
  which bank files make up each course, what each course is
  called, and whether it is a summative bank with sharing off.
- local-registry.json: the assessments saved from this folder,
  each with its six-character code and description. It appears
  the first time someone saves an assessment.
- bank-check-rulings.json: the teacher rulings from Check this
  bank, one file for every course in the folder. Each listing a
  teacher has read is marked fine as is or needs fixing, with
  their note and the date, so the next check remembers it and a
  question that changed since it was ruled on reopens for a fresh
  ruling. It appears the first time someone rules on a listing.
  It holds no student information and no names, but the notes are
  about the questions, so it belongs in this folder and nowhere
  wider.
- This README, if your group keeps it here.

Saved codes are recipes, not frozen copies
-------------------------------------------

A saved code does not store a picture of the test. It stores a
recipe: which questions, in which order, with which numbers.
When you open the code, the builder reads that recipe against
the bank files as they stand today. That is usually what you
want, because a corrected bank corrects every saved assessment
that uses it. It also means a reopened assessment can differ
from the paper students wrote last term.

So keep the PDFs of every assessment you actually give, the
student paper and the answer key together. The PDF is the
record of what students wrote. The code is for getting the
assessment back to work on.

When to change a bank file in place
-----------------------------------

Replace or edit the bank file right here, in this folder, when
every saved code should get the change:

- A wrong answer key, a wrong worked solution, or a question
  that can deal a broken version of itself.
- A clearer wording, a better diagram, or an improved question
  you would want everywhere from now on.
- New questions added to a course.

Tell the group what changed, briefly, so nobody is surprised
in the middle of building a test. Let the folder finish syncing
before and after a big change, and have one person do the
folder surgery at a time.

When to copy the whole folder first
-----------------------------------

Make a dated copy of the entire folder somewhere else, then
change the copy (or keep the copy untouched), when:

- A test has already been given, or is about to be given, and
  it must stay exactly as it is while the bank moves on.
- A new school year starts and you want last year's folder kept
  as it was.
- You want to experiment with a bank without risking the one
  the department depends on.
- You are about to do a big clean-up of any kind.

A copy is a folder like any other, so the builder can be
pointed straight at it if you ever need it. Keep at least one
dated copy somewhere that is not this folder, refreshed after
large updates.

Dated backup files
------------------

Files named like manifest.backup-2026-12-10.json,
local-registry.backup-2026-12-10.json or
bank-check-rulings.backup-2026-12-10.json are rescue copies. If
the manifest, the registry or the rulings file ever becomes
unreadable, for
example a sync accident or a hand edit gone wrong, the builder
copies the damaged file to a dated backup before any save
replaces it, so nothing is destroyed. They are not made during
ordinary work and they are not a history of the folder. If you
find one, something happened to that file, and whoever looks
after the bank should have a look before the next round of
changes.

Who should have this folder
---------------------------

Anyone who can read this folder has the questions and the
answers. Anyone who can write to it can change what every
teacher's builder loads, and saving an assessment needs write
access. So keep the circle deliberate: named teachers who
teach these courses, never students, not even briefly and not
even view-only, and no link that anyone can open. Take people
off the folder when they move on, and check the sharing list
once a year, in September. One folder per circle of trust: if
someone should see one course but not another, that is two
folders.

Course ids
----------

Each course in manifest.json has an id as well as a display
name. Polish the display name any time. Do not rename the id
lightly: saved assessments in the registry point at it, so
changing it orphans every assessment saved under the old one.
Use the Manifest helper in the builder rather than editing
manifest.json by hand, and leave new courses summative, with
set codes off, unless the bank is truly practice material.
