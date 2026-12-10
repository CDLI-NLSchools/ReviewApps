# Diagram builder promotion, stage 3: the science core

Date: December 10, 2026. Scope: the twelve science items in
help-drafts/diagram-builder-inventory.md section A2, informed by B6,
promoted into snippets/figscience.js.txt, plus the physics leaks in
fig-honesty-B (leaks 10 to 13, trivializes 14 and 15) and the spring
arrow in fig-honesty-A 3.4. Verified wrong figures were fixed and are
reported here under Jason's correctness rule. The four judgement
groups the honesty audit left for Jason (heating plateaus, Bohr
energies, the supplied Lewis structure, the anode always on the left)
were not decided here: switches were added where they were cheap, and
every live question keeps the design it was written to.

Result in one line: all twelve items in the shell under clean names,
31 bank files retargeted and their copies deleted, exactly 25 entries
changed across all 29 courses, every one of them named below and
deliberate, 0 question changes, 0 unexpected, and two permanent gates
that deal the fixed physics entries 800 times each and measure the
new diagonal and spring arrows back off the emitted SVG.

Builders live in snippets/figscience.js.txt, injected by
build-shell.py into index.html and local.html after the figmath block
and synced to play.html the same way, so hosted, local teacher and
player banks call the same builders. Edit the snippet, never a built
copy. Bank half: tools/fig-promote-stage3.py, a count asserted for
every rename and every shape change; a dry rerun now reports 0 files
changed, and a shell rebuild is byte idempotent. Baseline
fig-snapshots/baseline-stage3 was captured before any edit, all 29
courses, 60 seeded deals per entry, 0 errors.

Nothing in the snippet reads a bank global. That was a real hazard,
not a tidiness point: the physics builders formatted their numbers
through a bank helper (gF) and the Bohr figure reached into a unit
slice for its energy function, so a teacher bank calling either would
have thrown. The given format travels as sciGivenText(x), byte for
byte (3 significant figures where the value allows it, more where 3
would change it), sciValueText(v) is the stem-exact variant
(integers raw, so a 12 ohm resistor prints 12 and not 12.0), and
bohrLevelEnergy(n) sits beside its diagram. The figscience gate runs
every builder in a bare helper block with no bank loaded, which is
the teacher-bank test that matters.

French: Science 7 and 8 have mirrors and Science 9 French had no copy
of the builders in this stage. Where a mirror existed its own wording
is what L9 carries (heating titles, the bar chart aria). The senior
science banks are English only, so their French labels and arias are
new, and a French teacher bank is their first reader. One French
fault fell out on the way: the Science 7 French heating curve carried
an English aria. It is translated now, named in the proof below.

## Catalogue

### dataGraphSVG(cfg) and graphNiceStep(max)

The gridded data graph from Science 1206. cfg: xMax, yMax, xStep,
yStep, xLab, yLab, lines (each {pts} or {fn, n}, plus col, dash,
label, labelPt), dots [[x, y]], aria. Numbered ticks at every step,
which is the point and the hazard: this is a read-the-graph figure,
so do not put it under a question whose answer can be read off a tick
unless reading is the assessed skill.

cfg.aria is new and worth passing. The legacy default is kept byte
for byte for the live calls, and it is the useless "Generated graph";
preserving it was the right call for a promotion, because rewriting
live arias blind would have changed figures nobody had read, but new
work should name the graph. Traps: both axes start at zero, so no
negative data and no truncated axis; no clipping, a function that
leaves the box draws outside it; xStep and yStep are required in
practice (graphNiceStep picks one); fixed 430 by 300; labels are
inserted raw.

### physicsPlotSVG(cfg)

The physics plot, kept beside dataGraphSVG because it does the other
job. Only the ticks the caller names, so a slope or area question
shows its givens and nothing to read an answer off; shading under a
series, for area under a velocity-time or force-time graph; arrowed
axes. cfg: xmax, ymax, xt and yt as [value, text] pairs, xl, yl,
series (each {pts, shade}) or pts, dots, markPts, labels
({x, y, t, anchor}), aria.

Choose by question, and this is the catalogue line that matters:
dataGraphSVG when the student reads values off a scale,
physicsPlotSVG when the values are given and the shape or the area is
the work. Merging them would have produced one builder whose default
was wrong for half its callers.

Traps: every series is the same green, so two curves are told apart
by labels only; the y title is not rotated, sits at x 14, and
anything much longer than a symbol clips at the left edge. The stage
3 render shows the live velocity plots losing their first letters
("city (m/s)"). The bytes were preserved on instruction; the cure is
flagged at the end. Zero based; dots is a cfg switch, not per series.

### condensedStructureSVG(src), condensedMultiSVG(srcs, labels), condensedPairSVG(a, b), condensedStructureInfo(src)

A condensed structural formula parsed into group tiles joined by
single, double or triple bonds, with branches, (CH2)n rings for n
from 3 to 8, and benzene (the two exact strings the bank used). The
parse is strict and the refusal is the feature: every tile's incident
bond-order sum must equal the valence the group has in condensed
notation, and anything the parser cannot account for completely
returns null, so a mistyped formula carries no figure rather than a
wrong one. Every caller must guard with if(f), and a teacher
interface should say why nothing drew. Subscripts must be Unicode
subscript characters, not digits. condensedStructureInfo returns
{atoms} for a formula that parses and null for one that does not,
which is the cheap way to test a formula before offering it; it was
unused in the bank and is kept for exactly that. Parser internals are
underscore names and are not part of the offer.

Giveaway: the diagram transcribes the formula it is handed, so if the
question asks for the structure, this figure is the answer.

### lewisStructureSVG(formula)

A catalogue, not a Lewis engine. 17 settled structures (water,
ammonia, methane, carbon dioxide, boron trifluoride, phosphorus
trichloride, hydrogen sulfide, beryllium chloride, formaldehyde,
carbon tetrachloride, nitrogen trifluoride, ammonium, hydronium,
hydrogen chloride, fluorine, oxygen, nitrogen, all keyed with Unicode
subscripts), bonds, lone pairs and ion brackets, null for anything
else. Sulfur dioxide and trioxide are deliberately absent: equivalent
resonance forms, and which depiction to show is a subject call. The
layout is a flat cross, so it shows connectivity and electrons, not
shape, and must not be sold as VSEPR. Guard with if(f).

The NEEDS-JASON question stands untouched: the live entries supply
the structure and assess counting. If the outcome asks a student to
draw or recall it, this figure bypasses that. No switch can settle
that; it is a question design call.

### potentialEnergySVG(R, Pk, Pr, o)

One barrier from reactant level R through peak Pk to product level
Pr, scaled to the values. o: r, k, p level labels (omit one to leave
that level unlabelled, which is how the read-the-diagram items work;
the builder never computes a label), ea and dh annotation text for
values the stem itself gives, and the new xTitle, yTitle and aria,
defaulting through L9 with the English bytes preserved. Exemplary
giveaway shape: no tick numbers at all, so values exist only in the
strings the caller passes. The gate asserts that word labels print no
value anywhere. Traps: one step only, no intermediate and no catalyst
curve; the peak must actually sit above both levels or the curve
looks wrong, and nothing checks it.

### collinearVectorsSVG(legs, pos, neg, start, note, opts) and vectorLanesSVG(lanes, o)

Signed legs end to end above a scaled axis. legs [{v signed, t
label}], pos and neg name the directions, start the starting
position, note an optional line under the axis. The leg labels are
the caller's strings, so units live there and an unknown leg is a "?"
the caller writes.

This is the one builder whose default changed, because its default
printed answers. The bank copy numbered every cumulative position.
Now only the starting position is numbered. opts.showPositions:true
restores every cumulative number, for a question that gives the
positions, and opts.positionLabels is a per-point list: a string
prints that string, true prints the value, null prints nothing. A
position revisited by a later leg is ticked once and can still be
labelled once. Ticks stay at true positions, so a displacement can be
estimated with a ruler against a labelled leg, as every honest
diagram can; what is gone is the printed number, not the honesty.

Only two call sites opt back in, both because the stem gives the
positions: Physics 2204 u1-51-avg-velocity and the wrapper behind
u1-51-position-change. Every other call took the safe default, which
is why the fix needed no edit to the six faulty entries themselves,
and why a future entry cannot reintroduce the leak by forgetting an
option.

The six, with what used to sit on the line:

- u1-51-signed-add: the displacement itself, printed at the end of
  the second leg.
- u1-51-vectors-cr: all three cumulative positions, the asked
  displacement among them.
- u1-51-distance-vs-disp: the displacement half of a two-part
  question, given away while the distance half was not.
- u1-51-signed-sum-choice: the final position, which was also one of
  the options.
- u1-51-collinear-combo (trivialize): the finished vector addition,
  leaving only the division by time. Fixed rather than flagged: the
  resultant was literally printed and the stem asks for average
  velocity from the legs, so there is no reading under which the
  number was data.
- u1-51-graphical-add (trivialize): the resultant magnitude in
  metres, on a question whose work is measuring a drawn arrow and
  applying a scale. Fixed on the same ground. The scale note and the
  leg labels stay, so the measurement the question assesses is still
  there to do.

vectorLanesSVG is the sibling: one arrow per lane from a shared
origin, lanes [{v, east, t}], lengths true to the largest lane,
labels the caller's. Relative motion, boats and wind. Traps for both:
horizontal only; a leg label centres on its arrow, so a short leg
with a long label collides with its neighbours.

### freeBodySVG(forces, objLabel, o)

A labelled box with force arrows. Each force {dx, dy, len, t, ox, oy,
alt} in screen units (dy positive is down, so gravity is dy:1), or
the new {angle} in degrees in math convention instead (0 to the
right, 30 is a rope 30 degrees above the horizontal), which is the
spelling to teach. dx and dy both nonzero draws the true diagonal
too, where the bank copy quietly flattened it. A diagonal starts
where the ray leaves the 64 by 42 box, runs the same length rule as
an axis arrow, and carries its label beside the shaft, anchored away
from the shaft when the force is steep. The gate measures the emitted
line back at 30, 70, 160, -40, -120 and 12 degrees and at dx 2, dy -1,
and checks the length rule, so "true diagonal" is measured, not
claimed. Existing axis-aligned geometry is byte identical.

len is the force value: arrow length is 30 plus 52 times the share of
the largest force, ordered but not proportional. The aria decision:
it now says so, whenever any force carries a value ("Force diagram:
arrow lengths are ordered by size, not drawn to scale", French
included), and an unvalued diagram keeps the plain description,
because there is no scale to disclaim. o.aria overrides. This was
taken as an honesty change rather than left as an option nobody would
set: a screen reader user was being told "Force diagram" about a
picture whose lengths invite a proportional reading, and the sighted
equivalent of that fault is exactly what stage 2C fixed. It changed
two live entries, u2-61-netforce-collinear and u2-61-accel-diagram,
proved identical apart from the aria.

Traps: the box is a box, no floor, incline or rope; oy offsets
parallel arrows so two rightward forces do not sit on each other; a
long label on a horizontal arrow can run past the canvas edge, and
the live net-force entry does clip "friction" and its push label at
the widest deals, seen in the render. The axis bytes were preserved
on instruction, so the cure is flagged, not slipped in. Net force is
never drawn or printed, and should stay that way unless the question
gives it.

### foodChainSVG(orgs, arrows, o) and foodWebSVG(nodes, links, o)

The chain is boxes in a row, arrows true for energy arrows between
them, false to leave the organisms unconnected, which is how an order
question avoids answering itself; it is spaced for four organisms.
The web takes nodes [{n, x, y}] on a 640 by 400 canvas and links
[preyIndex, eaterIndex], arrows toward the eater, a letter badge per
node in node order, so reordering nodes silently re-letters the
question. There is no layout at all: the caller places every organism,
which is the whole difficulty of a food web, and a teacher offer wants
ready-made webs to rename more than it wants this signature.

The marker id collision is fixed with a deterministic hash of the
nodes and links (o.id overrides), so two different webs on one page no
longer share a defs id and a seeded deal still reproduces byte for
byte. A counter would have made a figure depend on what else was dealt
first, and a random id would have broken snapshots and set codes. Two
identical webs still share an id, harmlessly, because the marker they
share is the same marker.

Both gained role and aria, having had none: a food web with no
accessible name at all is not a byte worth preserving. o.aria is worth
passing, since the default names the kind of diagram and not one
organism in it. All fourteen changed chain and web entries are proved
byte identical apart from role, aria and marker id.

### Circuits: circuitSeriesSVG(V, labels, o), circuitParallelSVG(V, r1, r2, o), circuitComboSVG(V, r1, r2, r3, o), circuitJunctionSVG(a, b, c, o), circuitLoopDropsSVG(emf, v1, v2, o)

The whole family came, parts kit included, because it was clean:
circuitResistorH and circuitResistorV (x, y, len, label) and
circuitBatteryV (x, y, V) are fragments for a caller drawing its own
wires. Series takes any number of resistors along the top wire;
parallel is exactly two branches; combo is one resistor in series with
a parallel pair. The junction draws two currents in, one out and a
"? A out", and the loop two drops given and the third "drop ? V", so
the unknown is built into the scene in both. V null draws the source
unlabelled. Visible words and arias go through L9, English preserved.

The unit disagreement is documented and preserved: series labels are
complete strings including the ohm symbol, parallel and combo take
numbers and append it themselves. The live calls are written to it, and
unifying it would have been a silent call-site rewrite for no student
gain. The catalogue must say it plainly, which the snippet does.

The gap is the honest headline: resistors and a source only. No
ammeter, voltmeter, switch, lamp or cell count, which is exactly what
junior science asks for. This is a senior resistor-network family, not
a circuits kit, and should not be offered as one.

### valuesBarSVG(labels, values, yLabel, o) and valuesLineSVG(xs, ys, xLabel, yLabel, o)

Bars scaled to the largest value, the value printed above each bar. No
y ticks or gridlines at all, so it supports "read the number printed"
and never "read the value off the axis"; o.showValues:false drops the
printed values, which leaves comparison by height alone and is the
switch a question asking for a value needs.

Three clones became one without changing a live byte. The default is
the Science 8 framed chart, French mirror aria included;
o.frame:false is the Science 9 clone exact (no border, no role or aria
unless o.aria is passed, its own stroke widths and text attributes),
and Science 9's one call passes it. Labels are escaped for ampersand
and angle bracket in both, which the Science 8 copy did not do and no
live label needed. Traps: no negative or grouped bars; long category
labels overlap.

The junior line clones came too, since the bodies were byte equivalent
apart from an escape function's name: five rounded y ticks, every x
value numbered, points dotted, legacy envelope with no role or aria
unless o.aria is passed, so pass one. For new work dataGraphSVG is the
better graph; this one is here so the junior banks have one copy
instead of three.

### heatingCurveSVG(melt, boil, tEnd, yMax, o)

Two plateaus at the given melting and boiling points, dashed guides, a
time axis in 5 minute steps, titles through L9 in the French mirror's
own wording. o: showPlateauValues, xTitle, yTitle, aria.

The only y numbers are the plateau values themselves, so as shipped
this is label lookup, not reading a scale, and the live Grade 7 entries
are written to that. showPlateauValues:false leaves the guides and the
shape, for a question that gives the temperatures in words or asks what
a plateau means. It does not add a numbered temperature axis, so it
cannot by itself make a scale-reading question; if Jason wants scale
reading assessed here, that is a redraw, and the switch is the cheap
half done in advance. Default unchanged.

Traps: plateau positions are fixed fractions of the time and the curve
stops flat at the boiling point, so the gas never warms; the start
temperature is melt minus 18 floored at zero, so a substance melting
below 18 starts at its melting point and the first rise vanishes.
Honest label: a water heating curve with adjustable numbers. One legacy
quirk was left alone on purpose: a coordinate helper returns a string,
so a label offset appends a digit rather than adding. It is in the live
bytes and the render reads fine; fixing it silently would have moved
every plateau label in a stage that promised preservation.

### galvanicCellSVG(lLab, lIon, rLab, rIon, saltLab, o)

Two beakers, electrodes, salt bridge, voltmeter. Geometry and colours
fixed, no anode or cathode marking, no electron flow arrow, no voltage
reading, and the builder never labels an electrode's role: the gate
asserts it. If a caller puts the anode on the left every time, that
pattern is the caller's to own, and the NEEDS-JASON question about the
live entries doing exactly that stands untouched. The builder takes the
sides in order, so varying them is a call-site change whenever Jason
rules.

### springSVG(xlabel, flabel, o)

Wall, coils, mass, a dashed equilibrium line and a stretch bracket.
xlabel labels the bracket, flabel the force arrow, or null for no arrow;
an unknown is a "?" the caller writes. o.equilibriumLabel and o.aria
override, equilibrium through L9.

o.force:"restoring" is the fix. The bank copy drew every force arrow
rightward, away from the wall, so the two entries asking for the spring
force, u3-79-hooke-force and u3-79-spring-mcq, pointed it opposite to
their own worked solutions. They now draw the arrow back toward the
equilibrium line, in the accent colour, in the lane above the mass; a
first render put it along the coils and lost it, which is what the
render pass is for. The applied-force entries, u3-79-spring-constant
and u3-79-stretch, keep the rightward legacy arrow byte for byte, and
the gate checks both directions over 800 deals each. Choosing the wrong
option is the fault this stage fixed, so the catalogue line is: spring
force, restoring; force you apply, default.

The spring is always stretched by the same drawn amount whatever xlabel
says. That is a documented limit, not a falsehood: nothing else in the
picture carries a length, so no dealt value contradicts it, and a
proportional version would need an unstretched length or an amplitude
mark to be proportional to. No vertical spring; the bracket runs from
the equilibrium line to the far edge of the mass while the spring
attaches at the near edge, so which point of the mass the line refers to
is ambiguous.

### bohrLevelsSVG(nmax, ni, nf, dir, o) and bohrLevelEnergy(n)

Hydrogen levels 1 to nmax at true 1/n squared heights, an optional
photon arrow for dir "down" or "up" (anything else draws no arrow,
silently, as it always did). bohrLevelEnergy is -13.6/n^2 eV at 3
significant figures, brought into the shell from the unit slice it lived
in, with the bank's other callers retargeted and its copy deleted.

Level energies are printed by default because the live entries are
written to a textbook diagram that carries them;
o.showLevelEnergies:false numbers the levels only, and changes the aria
to match, for a question that assesses the level formula itself. The
photon energy is never labelled either way. Hydrogen only.

True heights have a price, seen in the render: at nmax 6 the n = 3 to 6
labels sit on top of each other. The live entries draw it that way and
this stage preserved their bytes; a taller canvas is flagged below.

## What stayed in the banks, and why

The documented tail, untouched: the science image families, the pedigree
builder and its 64 fixed pictures (PED64), the weather map, the optics
scenes and the titration curve. Each is either a picture set rather than
a builder, or a scene so bound to one course's notation that promoting it
now would publish a signature nobody else can use. The bank wrappers that
deal a question around a builder also stayed, as they should: the food web
question wrappers in Science 7 and its mirror, and the position-line
wrapper in Physics 2204, now call the shell builders.

No item proved too tangled to promote. The closest was the condensed
parser, which came whole rather than in pieces, validation included,
because a structure drawer without its valence check is a wrong-figure
generator.

## Proof

Snapshot: fig-snapshots/baseline-stage3 against
fig-snapshots/after-stage3, all 29 courses, 60 seeded deals per entry,
0 errors in either capture. Total: 25 changed entries, 1,500
figure-changed deals, 0 question-changed deals. Twenty-six courses are
byte identical in figures and questions, including every course whose
builders moved but whose figures did not: Chemistry 2202, Chemistry
3202, Physics 3204, Science 1206, Science 8, Science 8 French and
Science 9 all changed 0 entries, which is the preservation claim measured
rather than asserted.

Physics 2204, 10 entries, 60 figure deals each, 0 questions:

- u1-51-signed-add, u1-51-vectors-cr, u1-51-distance-vs-disp,
  u1-51-signed-sum-choice: the four leaks. Cumulative position numbers
  gone, starting 0.00 and every leg label kept.
- u1-51-collinear-combo, u1-51-graphical-add: the two trivializes, same
  change, reasoning above.
- u2-61-netforce-collinear, u2-61-accel-diagram: aria only, the scale
  disclaimer, proved identical apart from it.
- u3-79-hooke-force, u3-79-spring-mcq: the spring force arrow reversed
  toward equilibrium, text unchanged.

Science 7, 8 entries, role, aria and marker id only, proved identical
apart from those: s7-u1-chain-order, s7-u1-web-readoff,
s7-u1-web-removal, s7-u1-cr-web-change, s7-u1-web-roles,
s7-u1-web-chains, s7-u1-web-predict, s7-u1-cr-web-interpret.

Science 7 French, 7 entries: s7f-u1-web-removal, s7f-u1-cr-web-change,
s7f-u1-chain-order, s7f-u1-web-chains, s7f-u1-web-predict and
s7f-u1-cr-web-interpret on the same role, aria and id ground, and
s7f-u2-plateau-read, whose aria was English and is now French, identical
apart from it.

0 unexpected. The limits, honestly: 60 deals per entry reaches the common
branches, not every rare one, so byte identity is proved for the deals
captured and argued from the copied bodies for the rest. The permanent
gates go deeper where it counts, 800 deals on each fixed physics entry,
and they test the options no live call uses yet. A true diagram can still
be measured with a ruler; no text check catches that, and the house
convention is that honesty wins.

Permanent tests:

- tests/check-figscience.js, new: every builder present and byte identical
  on index, local and play, in bare helper blocks with no bank; the given
  formats; both graphs and their tick discipline; the chemistry refusals,
  all 17 Lewis specs, atom counts; potential energy printing no value;
  collinear default, both opt-ins, a revisited position, a nonzero start;
  the free-body diagonal measured back at six angles and one dx/dy pair,
  box exit, length rule, scale aria in both languages; food web ids
  different per web and deterministic per deal; the circuit unit
  disagreement and built-in unknowns; both bar envelopes and the value
  switch; the heating, Bohr and cell switches; the spring arrow direction.
- tests/check-fig-leaks.js, extended with physics: the six collinear
  entries dealt 800 times each, asserting the whole numeric text of the
  figure is the starting 0.00, because absence of one number is the wrong
  test when a displacement can coincide with a leg; the two given-position
  entries keeping both numbers, so the switch cannot be lost in the other
  direction; the spring force toward equilibrium and the applied force
  untouched, 800 deals each.

Visual renders: 48 samples in headless Chromium, every builder, the new
options (diagonals at several angles, restoring spring, plateau and Bohr
values off, plain and framed bars, two webs, every circuit, French heating
curve) and the fixed live entries dealt from the snapshot. Three things
the render caught that the strings did not: the restoring arrow was lost
over the coils and moved to the lane above the mass; a steep diagonal's
label was crossed by its own shaft and is now anchored away from it; and
the three legacy clipping faults flagged below, which no assertion in the
suite was looking for.

Gates, exact names and results (NODE_PATH set to the physics-2204
node_modules): check-figscience 49/0, check-fig-leaks 65/0,
check-figmath 54/0, check-fig-honesty 209/0 with 34,529 live builder
calls measured, check-fig-plate 9/0, check-fig-right-angle 88/0,
check-key-figure 30/0, gate-boot 68/0, gate-boot-2204 42/0,
gate-boot-chem-2202 44/0, gate-boot-chem-3202 43/0, gate-load-2204,
gate-load-chem-2202, gate-load-chem-3202 and gate-load-sci-1206 PASS,
gate-load-sci-7 137/0, gate-load-sci-7-fr 132/0, gate-load-sci-8
160/0, gate-load-sci-8-fr 137/0, gate-load-sci-9 166/0,
gate-load-sci-9-fr 136/0, gate-compose-2204, gate-compose-chem-2202,
gate-compose-chem-3202 and gate-compose-sci-1206 PASS (200 of 200 in
every scope for Science 1206), print-smoke PASS 64 assertions,
gate-play-flow 44/0, gate-play-parity 13/0, gate-play-ready 108/0,
check-local-advtools 73/0, check-local-bankcheck 195/0,
check-local-builder 144/0, check-local-documents 59/0,
check-local-french-chrome 89/0, check-local-pilot 126/0.

Two reds, both pre-existing and neither figure work.
check-local-answerblock 56/1 is the red named in the stage 1 brief: it
still expects a "Practice Sheet: Answer Key" heading the local sheet no
longer prints. gate-compose-sci-7, -7-fr, -8 and -9 throw
"rampSortItems is not defined" before composing anything, because each
extracts a fixed list of shell functions by name and the shell's
drawSet has since grown a call the lists do not carry. That is a stale
gate repair for the queue, one name added to four lists, not a stage 3
fault, and it was left alone rather than folded into a figure commit.

## For Jason

The four judgement groups, unchanged, with the cheap half done:

1. Heating plateaus. The live Grade 7 entries are label lookup, because
   the only y numbers are the plateau values. showPlateauValues:false
   exists, but scale reading needs a numbered temperature axis the builder
   does not have. If the outcome wants scale reading, that redraw is the
   commission.
2. Bohr energies. Printed by default, as the textbook diagram carries them;
   showLevelEnergies:false is ready for an entry that assesses the formula.
3. The supplied Lewis structure. No switch settles it. If the outcome is
   drawing or recall, the live entries assess counting instead.
4. The anode always on the left. The builder never labels a role and takes
   the sides in order, so varying them is a small call-site change whenever
   you rule. A student who learns "anode is the left one" has learned the
   bank, not the chemistry.

Three redraws the render found, none taken, because this stage promised
byte preservation and each changes live figures:

5. physicsPlotSVG clips its y title. The live velocity plots lose their
   first letters. Rotating the title, as dataGraphSVG does, cures it and
   redraws every Physics 2204 plot.
6. freeBodySVG clips long horizontal labels. The live net-force entry
   loses the start of "friction" and the end of its push label at the widest
   deals. A wider canvas or shorter labels; the wider canvas also gives the
   new diagonals room.
7. bohrLevelsSVG at nmax 6 stacks the n = 3 to 6 labels on each other. True
   heights on a taller canvas, or labels staggered with leader lines.

And two catalogue warnings worth carrying into the teacher offer: the
circuits family has no ammeter, voltmeter, switch or lamp, so it is not
the junior circuits kit it looks like; and the food web has no layout, so
teachers want ready-made webs to rename, not coordinates to type.

## Push

ReviewApps commit ad4e52ff4cfce1378a0e7879e6599bdeb1aadebe, 49 files
(index, local, play, build-shell.py, snippets/figscience.js.txt,
tools/fig-promote-stage3.py, tests/check-figscience.js,
tests/check-fig-leaks.js, this report, 31 bank sources, 9 assembled
banks), plus 60f4424e6646ba094a2978b6a3469eb9ed022339 for
banks/sci-9.js, which the first push list dropped for want of a
trailing newline, the same fault stage 1 recorded and the blob check
caught again. Remote head before the push was stage 2C exactly
(fb9e7a29996b71d4fb8b3ef53c6929e93e694750), and every intended file
was diffed against its remote blob first: deletions where copies lived,
rename-sized changes elsewhere, no new entry lines, so no unpushed
local work rode along. Snapshots stay local, as the snapshot tool
intends.

Served verification, cache-busted: the first attempt was still the old
Pages copy, the second matched md5 on all fifteen files checked.
index.html 08e26e5157da40542fd136f54727b207, local.html
d08310e250c178ca3ccb60297ec71f53, play.html
d98e29b54d9230d81cfdcba83aa2925f, snippets/figscience.js.txt
00c7391034faf0073cc045cc3956eef0, and all ten assembled science banks,
Physics 2204 ef9a3a299d454fb0f8b4a3e972b2eae5 and Science 9
36517336bef1199f7bbb97690b844a73 among them. This paragraph went up in
a follow-up commit carrying the report alone.
