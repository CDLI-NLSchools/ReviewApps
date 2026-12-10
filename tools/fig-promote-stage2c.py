#!/usr/bin/env python3
"""Stage 2C diagram honesty call sites (Dec 10, 2026).

The builders themselves live in snippets/figmath.js.txt
(transversalSVG rebuilt, rectanglePairSVG, rightTriPairSVG,
rightTriSVG / rightTriAngSVG, quadPts) and build-shell.py drops the
chassis transversal body. This tool does the bank half, and only
shapes it recognises exactly, with a count asserted for every rule:

  - transversal call sites gain the true dealt angle (and the second
    dealt angle on the parallel-decision entries, with no parallel
    flag, so no marks and a neutral aria); the corresponding scenes
    and u8-corresponding-algebra draw the pair the stem names, both
    expressions shown;
  - u7FigPair -> rectanglePairSVG (rename only), u7FigTriPair ->
    rightTriPairSVG (rename, plus exact tangents for the fixed
    shared-angle variants, whose rounded legs were up to 0.4 degrees
    off the printed angle), u7FigTri -> the two wrappers, call site
    by call site from fig-honesty-A's table ("58 deg" becomes "58°"
    on the lines touched; the two no-dealt-angle scenes keep a
    generic ratio, commented as schematic);
  - u7-quad-fourth-angle derives its points from the dealt angles;
  - u4cylSVG / u4boxSVG call sites route to cylinderSVG (diameter
    mode where useD was true) and rectangularPrismSVG, labels
    exactly the givens the fixed pictures printed, centimetres and
    French mirrors included;
  - u4-faces-identify (math-8 and math-8-fr) clamps the triangular
    end's third side inside the triangle inequality, deterministically
    after the deal, so no other deal in the entry moves. This is the
    one stem change in the stage, on deals that named an impossible
    triangle;
  - the bank copies of all five retired builders are deleted, with
    their provenance comments, once no call remains.

Dry run by default; --apply writes. A rerun after --apply reports
every rule already done and changes nothing.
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
    c = s.count(old)
    if new in s and new != old:
        print(f"  done already: {label}")
        return
    if c != n:
        raise SystemExit(f"{rel}: {label}: expected {n} of {old!r}, found {c}")
    files[rel] = s.replace(old, new)
    print(f"  {rel}: {label} x{n}")


DEG = "\\u00B0"  # the escape as it appears in bank source

print("transversal: math-1202 and math-3202 (the same family, PK copy)")
for rel in ("banks/math-1202/bank-u5.js", "banks/math-3202/bank-u7.js"):
    sub(rel, f'transversalSVG("TR", a+"{DEG}", "BL", "?")',
        f'transversalSVG("TR", a+"{DEG}", "BL", "?", {{angle:a, parallel:true}})', 1, "alternate, true angle")
    sub(rel, f'transversalSVG("TR", a+"{DEG}", "BR", "?")',
        f'transversalSVG("TR", a+"{DEG}", "BR", "?", {{angle:a, parallel:true}})', 1, "same side, true angle")
    # The context scenes carry their pair explicitly now. The
    # corresponding scene used to draw TR/BL (alternate interior)
    # because the old builder had no exterior positions.
    sub(rel, 'rel:"eq", name:"corresponding angles"}',
        'rel:"eq", pos:"bottomBelowRight", name:"corresponding angles"}', 1, "corresponding scene position")
    sub(rel, 'rel:"eq", name:"alternate interior angles"}',
        'rel:"eq", pos:"BL", name:"alternate interior angles"}', 1, "alternate scene position")
    sub(rel, 'rel:"supp", name:"interior angles on the same side of the transversal"}',
        'rel:"supp", pos:"BR", name:"interior angles on the same side of the transversal"}', 2, "same side scene positions")
    sub(rel, 'transversalSVG("TR",a+"°", sc.rel==="eq"?"BL":"BR", "?")',
        'transversalSVG("TR",a+"°", sc.pos, "?", {angle:a, parallel:true})', 1, "context figure draws the named pair")
    sub(rel, 'transversalSVG(gPos,givenExpr,kPos,askedExpr)',
        'transversalSVG(gPos,givenExpr,kPos,askedExpr,{angle:A, parallel:true})', 1, "algebra, true value of the first expression")
# trans-find appears once in 3202 and twice in 1202 (MC and CR)
sub("banks/math-1202/bank-u5.js", 'transversalSVG(p.g,a+"°",p.k,"?")',
    'transversalSVG(p.g,a+"°",p.k,"?",{angle:a, parallel:true})', 2, "trans-find MC and CR")
sub("banks/math-3202/bank-u7.js", 'transversalSVG(p.g,a+"°",p.k,"?")',
    'transversalSVG(p.g,a+"°",p.k,"?",{angle:a, parallel:true})', 1, "trans-find PK")
sub("banks/math-1202/bank-u5.js", 'transversalSVG("TR",a+"°","BL","B")',
    'transversalSVG("TR",a+"°","BL","B",{angle:a, parallel:true})', 1, "angle chase")
sub("banks/math-1202/bank-u5.js", 'transversalSVG("TR",givenExpr,"BR",askedExpr)',
    'transversalSVG("TR",givenExpr,"BR",askedExpr,{angle:A, parallel:true})', 1, "CR algebra")

print("transversal: math-2201")
U8 = "banks/math-2201/bank-u8.js"
sub(U8, 'transversalSVG("TR", a+"°", "BR", "?")',
    'transversalSVG("TR", a+"°", "BR", "?", {angle:a, parallel:true})', 1, "co-interior 55 to 160, drawn true")
sub(U8, 'transversalSVG("TR", "("+a+"x + "+b+")°", "BL", val+"°")',
    'transversalSVG("TR", "("+a+"x + "+b+")°", "BL", val+"°", {angle:val, parallel:true})', 1, "alternate algebra")
sub(U8, 'transversalSVG(pr[0], g + "°", pr[1], "?")',
    'transversalSVG(pr[0], g + "°", pr[1], "?", {angle:g, parallel:true})', 1, "PK measure, six pairs")
# The decision entries: both dealt angles, NO parallel flag. The
# second line tilts to what the numbers imply, there are no arrow
# marks, and the aria does not say parallel (fig-honesty-A fault 3).
sub(U8, 'transversalSVG("TR", g + "°", "BR", h + "°")',
    'transversalSVG("TR", g + "°", "BR", h + "°", {angle:g, angle2:h})', 1, "PK decision, same side")
sub(U8, 'transversalSVG("TR", g + "°", "BL", h2 + "°")',
    'transversalSVG("TR", g + "°", "BL", h2 + "°", {angle:g, angle2:h2})', 1, "PK decision, alternate")
sub(U8, 'transversalSVG("TR",x+"°","BR",y+"°")',
    'transversalSVG("TR",x+"°","BR",y+"°",{angle:x, angle2:y})', 1, "add decision, co-interior")
sub(U8, 'transversalSVG("TR",x+"°","BL",y+"°")',
    'transversalSVG("TR",x+"°","BL",y+"°",{angle:x, angle2:y})', 1, "add decision, alternate")
for pair in ('("TR", "", "BL", "")', '("TL", "", "BR", "")', '("TR", "", "BR", "")',
             '("TL", "", "BL", "")', '("TR", "", "TL", "")', '("BR", "", "BL", "")'):
    sub(U8, "transversalSVG" + pair,
        "transversalSVG" + pair[:-1] + ", {parallel:true})", 1,
        "pairs naming, no numbers, parallel stated in the stem " + pair)
FIX = "banks/math-2201/bank-fix.js"
sub(FIX, 'q.figure=transversalSVG("TR","("+expr(a,b)+")°","BR","?");\n  return q;\n});\n// Level 3 audit Nov 29, 2026: retagged 3 to 2. A taught matching routine',
    'q.figure=transversalSVG("TR","("+expr(a,b)+")°","bottomBelowRight","("+expr(c2,d)+")°",{angle:V, parallel:true});\n  return q;\n});\n// Level 3 audit Nov 29, 2026: retagged 3 to 2. A taught matching routine',
    1, "corresponding algebra: the corresponding pair, both expressions")
sub(FIX, 'transversalSVG("TR","("+expr(a,b)+")°","BR","?")',
    'transversalSVG("TR","("+expr(a,b)+")°","BR","("+expr(c2,d)+")°",{angle:V1, parallel:true})',
    1, "co-interior algebra: both expressions, true angle")

print("similarity pairs and right triangles")
TRI = [
    # (old, new, total across the three courses)
    ('u7FigTri(o+" cm", a+" cm", "hypotenuse", "A")',
     'rightTriSVG(o, a, o+" cm", a+" cm", "hypotenuse", "A")', 1),
    ('u7FigTri(o+" m", a+" m", "", "?")',
     'rightTriSVG(o, a, o+" m", a+" m", "", "?")', 1),
    ('u7FigTri(rise+" m", run+" m", "ramp", "?")',
     'rightTriSVG(rise, run, rise+" m", run+" m", "ramp", "?")', 2),
    ('u7FigTri("1.8 m", "6 m", "", "?")',
     'rightTriSVG(1.8, 6, "1.8 m", "6 m", "", "?")', 1),
    ('u7FigTri(oL, aL, hL, ang+" deg")',
     'rightTriAngSVG(ang, oL, aL, hL, ang+"°")', 3),
    ('u7FigTri(oL, aL, hL, "?")',
     'rightTriAngSVG(angDeg, oL, aL, hL, "?")', 3),
    (f'u7FigTri("?", adj+" m", "wire", ang+"{DEG}")',
     f'rightTriAngSVG(ang, "?", adj+" m", "wire", ang+"{DEG}")', 1),
    (f'u7FigTri("?", "", H+" m", ang+"{DEG}")',
     f'rightTriAngSVG(ang, "?", "", H+" m", ang+"{DEG}")', 2),
    (f'u7FigTri(O+" m", "", "?", ang2+"{DEG}")',
     f'rightTriAngSVG(ang2, O+" m", "", "?", ang2+"{DEG}")', 1),
    (f'u7FigTri("", "?", H3+" m", ang3+"{DEG}")',
     f'rightTriAngSVG(ang3, "", "?", H3+" m", ang3+"{DEG}")', 1),
    (f'u7FigTri("0.9 m", "", "?", "8{DEG}")',
     f'rightTriAngSVG(8, "0.9 m", "", "?", "8{DEG}")', 1),
    (f'u7FigTri("", "3.6 m", "?", "33{DEG}")',
     f'rightTriAngSVG(33, "", "3.6 m", "?", "33{DEG}")', 1),
    ('u7FigTri("?", d+" m", "sight line", ang+" deg")',
     'rightTriAngSVG(ang, "?", d+" m", "sight line", ang+"°")', 3),
    (f'u7FigTri(opp+" m", "", "?", ang+"{DEG}")',
     f'rightTriAngSVG(ang, opp+" m", "", "?", ang+"{DEG}")', 2),
    # The two schematic-legitimate variants: one side or no side, no
    # dealt angle, nothing for a shape to contradict. The generic
    # ratio is the old picture, now an explicit exception in source
    # instead of the default for everything.
    ('u7FigTri("?", "40 m", "sight line", "")',
     'rightTriSVG(115, 190, "?", "40 m", "sight line", "") /* schematic: no dealt angle in this variant */', 1),
    ('u7FigTri("", "?", "ladder", "angle")',
     'rightTriSVG(115, 190, "", "?", "ladder", "angle") /* schematic: no dealt numbers in this variant */', 1),
]
TRI_FILES = ["banks/math-1202/bank-u7.js", "banks/math-2202/bank-u8.js",
             "banks/math-3202/bank-u9.js"]
for old, new, total in TRI:
    found = sum(load(r).count(old) for r in TRI_FILES)
    if found == 0 and any(new in load(r) for r in TRI_FILES):
        print(f"  done already: {old[:52]}")
        continue
    if found != total:
        raise SystemExit(f"triangle call {old!r}: expected {total}, found {found}")
    for r in TRI_FILES:
        files[r] = load(r).replace(old, new)
    print(f"  triangle x{total}: {new[:64]}")

# Fixed shared-angle variants: exact tangents, so the printed angle
# is the drawn angle and the pair is exactly similar.
for old, new in [
    ("{o:35,a:50", "{o:50*Math.tan(u7Rad(35)),a:50"),
    ("{o:52,a:75", "{o:75*Math.tan(u7Rad(35)),a:75"),
    ("{o:42,a:50", "{o:50*Math.tan(u7Rad(40)),a:50"),
    ("{o:63,a:75", "{o:75*Math.tan(u7Rad(40)),a:75"),
    ("{o:27,a:50", "{o:50*Math.tan(u7Rad(28)),a:50"),
    ("{o:40,a:75", "{o:75*Math.tan(u7Rad(28)),a:75"),
    ("{o:98,a:50", "{o:50*Math.tan(u7Rad(63)),a:50"),
    ("{o:118,a:60", "{o:60*Math.tan(u7Rad(63)),a:60"),
]:
    sub("banks/math-1202/bank-u7.js", old, new, 1, "shared-angle exact tangent " + old)

PAIR_FILES = ["banks/math-1202/bank-u7.js", "banks/math-2202/bank-u7.js",
              "banks/math-2202/bank-u8.js", "banks/math-3202/bank-u8.js"]
for name, new_name, total in [("u7FigTriPair(", "rightTriPairSVG(", 8),
                              ("u7FigPair(", "rectanglePairSVG(", 14)]:
    pat = re.compile(r"(?<!function )" + re.escape(name))
    found = sum(len(pat.findall(load(r))) for r in PAIR_FILES)
    if found == 0:
        print(f"  done already: {name}")
        continue
    if found != total:
        raise SystemExit(f"{name}: expected {total} calls, found {found}")
    for r in PAIR_FILES:
        files[r] = pat.sub(new_name, load(r))
    print(f"  {name} -> {new_name} x{total}")

print("quadrilateral")
sub("banks/math-3202/bank-u7.js",
    'polygonSVG([[0,0],[9,0.8],[7.6,5.6],[1.2,5]], {L:["A","B","C","D"], ang:{0:A+"°", 1:B+"°", 2:C+"°", 3:"?"}, aria:"Quadrilateral with three angles labelled"})',
    'polygonSVG(quadPts(A,B,C,D), {L:["A","B","C","D"], ang:{0:A+"°", 1:B+"°", 2:C+"°", 3:"?"}, aria:"Quadrilateral with three angles labelled"})',
    1, "points from the dealt angles")

print("solids: fixed pictures to true proportions")
SOLID_FILES = []
for d in sorted((ROOT / "banks").iterdir()):
    if d.is_dir():
        for f in sorted(d.glob("*.js")):
            rel = str(f.relative_to(ROOT))
            if "u4cylSVG(" in load(rel) or "u4boxSVG(" in load(rel):
                SOLID_FILES.append(rel)
ncyl = nbox = ndiam = 0
for rel in SOLID_FILES:
    s = load(rel)

    def cyl(m):
        global ncyl, ndiam
        ncyl += 1
        r, h, use_d = m.groups()
        if use_d == "true":
            ndiam += 1
            return (f'cylinderSVG({r},{h},null,{h}+" cm",'
                    f'{{dLab:(2*{r})+" cm"}})')
        return f'cylinderSVG({r},{h},{r}+" cm",{h}+" cm")'

    def box(m):
        global nbox
        nbox += 1
        l, w, h = m.groups()
        return (f'rectangularPrismSVG({l},{w},{h},{l}+" cm",'
                f'{w}+" cm",{h}+" cm")')

    s = re.sub(r"(?<!function )u4cylSVG\((\w+),(\w+),(true|false)\)", cyl, s)
    s = re.sub(r"(?<!function )u4boxSVG\((\w+),(\w+),(\w+)\)", box, s)
    files[rel] = s
print(f"  cylinder calls {ncyl} (diameter {ndiam}), box calls {nbox}, files {len(SOLID_FILES)}")
if ncyl and (ncyl, nbox, ndiam) != (23, 18, 5):
    raise SystemExit(f"solid call counts moved: cyl {ncyl}, box {nbox}, diameter {ndiam}")

print("triangle inequality guard, faces entry and its French mirror")
for rel in ("banks/math-8/bank-u4.js", "banks/math-8-fr/bank-u4.js"):
    sub(rel, "  var a=ri(3,12), b=ri(3,12), c=ri(4,15), L=ri(5,16);\n",
        "  var a=ri(3,12), b=ri(3,12), c=ri(4,15), L=ri(5,16);\n"
        "  if(kind===\"tri\")c=Math.max(Math.abs(a-b)+1,Math.min(a+b-1,c));"
        " /* stage 2C: the triangular end must exist; legs dealt independently could violate the triangle inequality (fig-honesty-A). Deterministic after the deal, so no other deal moves. */\n",
        1, "c inside the triangle inequality")

print("delete the retired bank copies")
COPIES = {
    "u7FigTri": 3, "u7FigPair": 3, "u7FigTriPair": 2,
    "u4cylSVG": 7, "u4boxSVG": 6,
}
all_rels = []
for d in sorted((ROOT / "banks").iterdir()):
    if d.is_dir():
        all_rels += [str(f.relative_to(ROOT)) for f in sorted(d.glob("*.js"))]
for name, expected in COPIES.items():
    pat = re.compile(r"(?:/\* " + name + r" from [^*]*\*/\n)?function " + name +
                     r"\([^)]*\)\{.*?\n\}\n", re.S)
    hits = []
    for rel in all_rels:
        s = load(rel)
        if pat.search(s):
            rest = pat.sub("", s)
            if name + "(" in rest:
                raise SystemExit(f"{rel}: {name} still called after retargeting")
            files[rel] = rest
            hits.append(rel)
    if hits and len(hits) != expected:
        raise SystemExit(f"{name}: expected {expected} copies, found {len(hits)} {hits}")
    print(f"  {name}: {len(hits)} copies deleted {hits if hits else '(already gone)'}")

changed = [r for r, s in files.items()
           if s != (ROOT / r).read_text(encoding="utf-8")]
print(f"\n{len(changed)} files changed" + ("" if APPLY else " (dry run; --apply to write)"))
for r in sorted(changed):
    print(" ", r)
    if APPLY:
        (ROOT / r).write_text(files[r], encoding="utf-8")
