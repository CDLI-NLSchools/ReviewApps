#!/usr/bin/env python3
"""Stage 3 diagram promotion, bank half (Dec 10, 2026).

The builders live in snippets/figscience.js.txt (the science A2 twelve:
data and physics graphs, condensed and Lewis structures, potential
energy, collinear vectors and lanes, free body, food chain and web,
circuits and their parts, junior bars and line, heating curve,
galvanic cell, spring, Bohr levels). This tool deletes the bank copies,
French Science 7 and 8 mirrors included, and retargets every call site
onto the clean shell names, with a count asserted for every rename.

Three call sites change shape, and only three:

  - physics-2204 u1-51-avg-velocity and the p22PosLine wrapper behind
    u1-51-position-change pass showPositions:true, because those
    questions give the positions. Every other collinear call takes the
    new default, start numbered only, which is the fix for
    fig-honesty-B leaks 10 to 13 (the displacement printed on the line)
    and trivializes 14 and 15 (the vector addition done, one step
    left). The leg labels, which are the givens, are untouched.
  - u3-79-hooke-force and u3-79-spring-mcq pass force:"restoring", so
    the spring force points back toward equilibrium instead of away
    from the wall (fig-honesty-A 3.4). The applied-force entries keep
    the rightward arrow.
  - sci-9's bar call passes frame:false, its clone's exact envelope.

Dry run by default; --apply writes. A rerun after --apply reports every
rule already done and changes nothing.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPLY = "--apply" in sys.argv
files = {}


def load(rel):
    if rel not in files:
        files[rel] = (ROOT / rel).read_text(encoding="utf-8")
    return files[rel]


def sub(rel, old, new, n, label):
    s = load(rel)
    done = new
    for a, b in (("p22Collinear", "collinearVectorsSVG"), ("p22Spring", "springSVG"),
                 ("s9u4BarSVG", "valuesBarSVG")):
        done = done.replace(a, b)   # the rename pass runs after the shape changes
    if (new in s or done in s) and old not in s:
        print(f"  done already: {label}")
        return
    c = s.count(old)
    if c != n:
        raise SystemExit(f"{rel}: {label}: expected {n} of {old!r}, found {c}")
    files[rel] = s.replace(old, new)
    print(f"  {rel}: {label} x{n}")


def drop_fn(rel, name, note=None, back=0):
    """Delete a top-level function: its signature line through the
    closing brace at column zero (or the whole line, for a one-liner),
    plus `back` comment lines above it that describe only it."""
    s = load(rel)
    lines = s.split("\n")
    starts = [i for i, l in enumerate(lines) if l.startswith(f"function {name}(")]
    if not starts:
        print(f"  done already: drop {name} from {rel}")
        return
    if len(starts) != 1:
        raise SystemExit(f"{rel}: {name} defined {len(starts)} times")
    i = starts[0]
    if lines[i].count("{") == lines[i].count("}") and lines[i].rstrip().endswith(("}", "*/")) or \
       (lines[i].count("{") == lines[i].count("}") and "//" in lines[i]):
        j = i
    else:
        j = next(k for k in range(i + 1, len(lines)) if lines[k] == "}")
    a = i - back
    while a > 0 and lines[a - 1].strip() == "" and False:
        a -= 1
    repl = [note] if note else []
    del lines[a:j + 1]
    lines[a:a] = repl
    files[rel] = "\n".join(lines)
    print(f"  {rel}: dropped {name} ({j - a + 1} lines)")


def drop_span(rel, start_marker, end_marker, note, label):
    s = load(rel)
    if start_marker not in s:
        print(f"  done already: {label}")
        return
    i = s.index(start_marker)
    j = s.index(end_marker, i) + len(end_marker)
    files[rel] = s[:i] + note + s[j:]
    print(f"  {rel}: {label} ({j - i} chars)")


def rename(dirs, old, new, n):
    total = 0
    hits = []
    for d in dirs:
        for p in sorted((ROOT / d).glob("*.js")):
            rel = str(p.relative_to(ROOT))
            c = len(re.findall(r"\b" + old + r"\b", load(rel)))
            if c:
                hits.append((rel, c)); total += c
    if total == 0:
        print(f"  done already: {old} -> {new}")
        return
    if total != n:
        raise SystemExit(f"{old} -> {new}: expected {n}, found {total} in {hits}")
    for rel, c in hits:
        files[rel] = re.sub(r"\b" + old + r"\b", new, files[rel])
    print(f"  {old} -> {new} x{n} in {[h[0] for h in hits]}")


P22 = "banks/physics-2204"
print("call sites that change shape")
sub(f"{P22}/bank-u1.js",
    'q.figure=p22Collinear([{v:d,t:gR(d)+" m east"}],"east","west");return q;',
    'q.figure=p22Collinear([{v:d,t:gR(d)+" m east"}],"east","west",0,null,{showPositions:true});return q; /* the displacement is given in the stem, so its position may be numbered */',
    1, "avg-velocity keeps its given position")
sub(f"{P22}/bank-helpers.js",
    'return p22Collinear(legs,"east","west",-west,null);',
    'return p22Collinear(legs,"east","west",-west,null,{showPositions:true}); /* both positions are given; the difference is the question */',
    1, "position line keeps its given positions")
sub(f"{P22}/bank-u3.js",
    'q.figure=p22Spring(gF(xcm)+" cm","force = ?");return q;',
    'q.figure=p22Spring(gF(xcm)+" cm","force = ?",{force:"restoring"});return q;',
    1, "hooke-force arrow toward equilibrium")
sub(f"{P22}/bank-u3.js",
    'q.figure=p22Spring(gF(x)+" m","force = ?");return q;',
    'q.figure=p22Spring(gF(x)+" m","force = ?",{force:"restoring"});return q;',
    1, "spring-mcq arrow toward equilibrium")
sub("banks/sci-9/bank-u4.js",
    'q.figure = s9u4BarSVG(labels, values, "Yeast (millions per mL)");',
    'q.figure = s9u4BarSVG(labels, values, "Yeast (millions per mL)", {frame:false});',
    1, "sci-9 bar keeps its plain envelope")

print("bank copies deleted")
NOTE = "/* Stage 3 (Dec 10, 2026): %s moved to the shell, snippets/figscience.js.txt. */"
drop_fn("banks/sci-1206/bank-helpers.js", "s6GraphSVG", NOTE % "the data graph is dataGraphSVG", back=4)
drop_fn("banks/sci-1206/bank-helpers.js", "s6niceStep", None, back=1)
for name, back in (("p22Plot", 2), ("p22Collinear", 2), ("p22VecLanes", 1), ("p22FBD", 2), ("p22Spring", 2)):
    drop_fn(f"{P22}/bank-helpers.js", name,
            NOTE % "physicsPlotSVG, collinearVectorsSVG, vectorLanesSVG, freeBodySVG and springSVG" if name == "p22Plot" else None,
            back=back)
# Chemistry 2202: the Lewis catalogue and the whole condensed parser.
s = load("banks/chem-2202/bank-helpers.js")
if "var CHEM_LEWIS_SPECS" in s:
    i = s.index("var CHEM_LEWIS_SPECS")
    j = s.index("function chemShiftedLatticeSVG", i)
    files["banks/chem-2202/bank-helpers.js"] = s[:i] + (NOTE % "the Lewis catalogue is lewisStructureSVG and the condensed parser is condensedStructureSVG") + "\n" + s[j:]
    print("  chem-2202: dropped the Lewis specs and builder")
s = load("banks/chem-2202/bank-helpers.js")
if "Condensed structure figures (Tranche 7" in s:
    i = s.index("\n/* ============ Condensed structure figures")
    files["banks/chem-2202/bank-helpers.js"] = s[:i] + "\n"
    print("  chem-2202: dropped the condensed parser tail")
drop_fn("banks/chem-3202/bank-u1.js", "c32peSVG", NOTE % "potentialEnergySVG and galvanicCellSVG")
drop_fn("banks/chem-3202/bank-u1.js", "c32cellSVG")
for d, p in (("banks/sci-7", "s7"), ("banks/sci-7-fr", "s7f")):
    drop_fn(f"{d}/bank-helpers.js", f"{p}ChainSVG", NOTE % "foodChainSVG, foodWebSVG and heatingCurveSVG", back=2)
    drop_fn(f"{d}/bank-helpers.js", f"{p}WebSVG", None, back=3)
    drop_fn(f"{d}/bank-helpers.js", f"{p}HeatingCurveSVG", None, back=2)
for d, p in (("banks/sci-8", "s8"), ("banks/sci-8-fr", "s8f")):
    drop_fn(f"{d}/bank-helpers.js", f"{p}LineGraphSVG", NOTE % "valuesLineSVG and valuesBarSVG", back=1)
    drop_fn(f"{d}/bank-helpers.js", f"{p}BarSVG", None, back=1)
drop_fn("banks/sci-9/bank-u4.js", "s9u4LineSVG", NOTE % "valuesLineSVG and valuesBarSVG, the clones this slice carried")
drop_fn("banks/sci-9/bank-u4.js", "s9u4BarSVG")
for name in ("p32resistorH", "p32resistorV", "p32rawV", "p32batteryV", "p32figCircuitSeries",
             "p32figCircuitParallel", "p32figCircuitCombo", "p32figJunction", "p32figLoopDrops"):
    drop_fn("banks/physics-3204/bank-helpers.js", name,
            NOTE % "the circuits and their parts kit, and bohrLevelsSVG" if name == "p32resistorH" else None)
drop_fn("banks/physics-3204/bank-helpers.js", "p32figBohr")
drop_fn("banks/physics-3204/bank-u4.js", "bohrE", NOTE % "the level energy is bohrLevelEnergy, beside the diagram that reads it")

print("renames")
# Counts are word occurrences after the deletions, comments included:
# a comment naming a retired builder should name the shell one.
R = [
    (["banks/sci-1206"], "s6GraphSVG", "dataGraphSVG", 7),
    (["banks/sci-1206"], "s6niceStep", "graphNiceStep", 8),
    ([P22], "p22Plot", "physicsPlotSVG", 10),
    ([P22], "p22Collinear", "collinearVectorsSVG", 8),
    ([P22], "p22VecLanes", "vectorLanesSVG", 8),
    ([P22], "p22FBD", "freeBodySVG", 5),
    ([P22], "p22Spring", "springSVG", 11),
    (["banks/chem-2202"], "chemCondensedFigure", "condensedStructureSVG", 22),
    (["banks/chem-2202"], "chemMultiFigure", "condensedMultiSVG", 2),
    (["banks/chem-2202"], "chemPairFigure", "condensedPairSVG", 3),
    (["banks/chem-2202"], "chemLewisFigure", "lewisStructureSVG", 4),
    (["banks/chem-3202"], "c32peSVG", "potentialEnergySVG", 21),
    (["banks/chem-3202"], "c32cellSVG", "galvanicCellSVG", 10),
    (["banks/sci-7"], "s7WebSVG", "foodWebSVG", 1),
    (["banks/sci-7-fr"], "s7fWebSVG", "foodWebSVG", 1),
    (["banks/sci-7"], "s7ChainSVG", "foodChainSVG", 2),
    (["banks/sci-7-fr"], "s7fChainSVG", "foodChainSVG", 2),
    (["banks/sci-7"], "s7HeatingCurveSVG", "heatingCurveSVG", 4),
    (["banks/sci-7-fr"], "s7fHeatingCurveSVG", "heatingCurveSVG", 2),
    (["banks/sci-8"], "s8BarSVG", "valuesBarSVG", 2),
    (["banks/sci-8-fr"], "s8fBarSVG", "valuesBarSVG", 2),
    (["banks/sci-9"], "s9u4BarSVG", "valuesBarSVG", 1),
    (["banks/sci-8"], "s8LineGraphSVG", "valuesLineSVG", 2),
    (["banks/sci-8-fr"], "s8fLineGraphSVG", "valuesLineSVG", 2),
    (["banks/sci-9"], "s9u4LineSVG", "valuesLineSVG", 2),
    (["banks/physics-3204"], "p32figCircuitSeries", "circuitSeriesSVG", 2),
    (["banks/physics-3204"], "p32figCircuitParallel", "circuitParallelSVG", 2),
    (["banks/physics-3204"], "p32figCircuitCombo", "circuitComboSVG", 1),
    (["banks/physics-3204"], "p32figJunction", "circuitJunctionSVG", 1),
    (["banks/physics-3204"], "p32figLoopDrops", "circuitLoopDropsSVG", 1),
    (["banks/physics-3204"], "p32rawV", "sciValueText", 1),
    (["banks/physics-3204"], "p32figBohr", "bohrLevelsSVG", 8),
    (["banks/physics-3204"], "bohrE", "bohrLevelEnergy", 9),
]
for dirs, old, new, n in R:
    rename(dirs, old, new, n)

changed = [rel for rel, s in files.items() if s != (ROOT / rel).read_text(encoding="utf-8")]
print(f"{len(changed)} files changed" + ("" if APPLY else " (dry run)"))
for rel in sorted(changed):
    print(" ", rel)
    if APPLY:
        (ROOT / rel).write_text(files[rel], encoding="utf-8")
