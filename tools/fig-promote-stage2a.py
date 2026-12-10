#!/usr/bin/env python3
"""Stage 2A diagram promotion: delete the bank copies of the cheap
math core and retarget every call site onto snippets/figmath.js.txt
(Dec 10, 2026; fig-promotion-stage2a.md).

Reuses the stage 1 lexer and call parser (tools/fig-retarget.py):
strings, comments and regexes are masked, calls are found in the
masked text, arguments split at top-level commas. Order per course:
definitions deleted first (so a builder's internal calls to its own
helpers are never counted or rewritten), then the two thin triangle
aliases are expanded into triSVG calls, then plain renames are
applied to call names only. A bare reference left behind (callback,
typeof) is reported, never silently kept.

Names are global here, not course scoped, because the inventory
sweep proved each old name means one thing in every bank that
carries it (the collisions, u1Plot and u4triSVG, are not in this
stage), and each new name was grepped against every bank, the shell,
the player and the snippets before use: no collisions.

Usage:
  python3 tools/fig-promote-stage2a.py           # dry run
  python3 tools/fig-promote-stage2a.py --apply   # rewrite sources
Then assemble every touched course and prove with
tests/fig-snapshot.js --diff. Rerunning after --apply is a no-op
report of zeroes, because the copies and old names are gone.
"""
import importlib.util
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location("fig_retarget", ROOT / "tools" / "fig-retarget.py")
fr = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(fr)
APPLY = "--apply" in sys.argv

# Old bank name -> shell name, call sites only. triRotSVG folds into
# triSVG o.rot; the rest are the clean catalogue names.
RENAMES = {
    "triRotSVG": "triSVG",
    "parSVG": "parabolaSVG",
    "u4circleFig": "circleSVG",
    "u7triSceneSVG": "rightTriangleSceneSVG",
    "u7figArc": "_figAngleArc", "u7figAngLab": "_figAngleLabel",
    "u8Fig": "circleGeomSVG", "u8Dir": "circleDir",
    "u6graph": "relationGraphSVG",
    "u7Grid": "gridSVG",
    "u1figCyl": "cylinderSVG", "u1figPyr": "squarePyramidSVG",
    "u1figCone": "coneSVG", "u1figPrism": "rectangularPrismSVG",
    "u1figTriPrism": "triangularPrismSVG", "u1figSphere": "sphereSVG",
    "pk7line": "numberLineSVG",
    "u4LineFig": "categoryLineSVG", "u4BarFig": "barChartSVG",
    "u4Frame": "chartFrame", "u4X": "chartX", "u4Y": "chartY",
    "u4NiceMax": "chartNiceMax",
    "u4pieFig": "pieChartSVG",
    "venn2": "venn2SVG",
    "pk7protractor": "protractorSVG",
    "u7polySVG": "polygonSVG", "u7triPts": "triPts", "u7regPts": "regPts",
    "u5balance": "balanceSVG",
}
# Copies to delete: the renamed builders, the two aliases, the
# helpers that moved with them (_rotPts, _parNum and _chartStep keep
# their names in the shell, so surviving bank calls to them, chain
# triangles and a math-2201 plot, keep working), u4pt (now _piePt,
# internal only), and the two builders that keep their names.
DELETE = sorted(set(RENAMES) | {"u9fig", "u1triFig", "_rotPts", "_parNum",
                                "_chartStep", "u4pt", "dotPlotSVG", "treeSVG"})


def expand_u9fig(a):
    # u9fig(a,b,c,sideLabs,angLabs,labels,nora)
    if not 5 <= len(a) <= 7:
        return None
    o = ["side:" + a[3], "ang:" + a[4],
         'L:(%s)||["A","B","C"]' % a[5] if len(a) > 5 else 'L:["A","B","C"]']
    if len(a) > 6:
        o.append("nora:" + a[6])
    return "triSVG(%s,%s,%s,{%s})" % (a[0], a[1], a[2], ",".join(o))


def expand_u1trifig(a):
    # u1triFig(hyp,legV,base,labHyp,labV,labB,nora)
    if not 6 <= len(a) <= 7:
        return None
    o = ['L:["A","B","C"]', "side:[%s,%s,%s]" % (a[3], a[4], a[5])]
    if len(a) > 6:
        o.append("nora:" + a[6])
    return "triSVG(%s,%s,%s,{%s})" % (a[0], a[1], a[2], ",".join(o))


ALIASES = {"u9fig": expand_u9fig, "u1triFig": expand_u1trifig}


def delete_defs(src, name):
    n = 0
    while True:
        m = fr.mask(src)
        defs = fr.definitions(m, name)
        if not defs:
            return src, n
        start, end = defs[0]
        ls = src.rfind("\n", 0, start) + 1
        le = src.find("\n", end)
        le = len(src) if le < 0 else le
        if src[ls:start].strip() == "" and re.fullmatch(r"\s*(/\*.*?\*/)?\s*", src[end:le], re.S):
            src = src[:ls] + src[le + 1:]
        else:
            src = src[:start] + src[end:]
        n += 1


def rewrite_calls(src, name, fn, skipped, where):
    """fn(args) -> replacement text or None; innermost first."""
    count = 0
    while True:
        m = fr.mask(src)
        calls = fr.find_calls(src, m, name)
        if not calls:
            return src, count
        taken, spans = [], []
        for start, end, args in sorted(calls, key=lambda c: c[1] - c[0]):
            if any(start < e and s0 < end for s0, e in spans):
                continue
            new = fn(args, src[start:end])
            spans.append((start, end))
            if new is None:
                skipped.append("%s: %s(%s)" % (where, name, ", ".join(x[:40] for x in args)))
                continue
            taken.append((start, end, new))
        if not taken:
            return src, count
        for start, end, new in sorted(taken, reverse=True):
            src = src[:start] + new + src[end:]
            count += 1


def main():
    report, skipped, bare = {}, [], []
    touched = []
    for cdir in sorted(p for p in (ROOT / "banks").iterdir() if p.is_dir()):
        course = cdir.name
        for f in sorted(cdir.glob("*.js")):
            src = orig = f.read_text(encoding="utf-8")
            rec = report.setdefault(course, {})
            for name in DELETE:
                if name in src:
                    src, n = delete_defs(src, name)
                    if n:
                        rec.setdefault(name, [0, 0])[1] += n
            for name, fn in ALIASES.items():
                if name in src:
                    src, n = rewrite_calls(src, name, lambda a, _t, fn=fn: fn(a),
                                           skipped, "%s/%s" % (course, f.name))
                    if n:
                        rec.setdefault(name, [0, 0])[0] += n
            for name, new in RENAMES.items():
                if name in src:
                    src, n = rewrite_calls(
                        src, name,
                        lambda a, t, name=name, new=new: new + t[len(name):],
                        skipped, "%s/%s" % (course, f.name))
                    if n:
                        rec.setdefault(name, [0, 0])[0] += n
            # anything old still referenced in code (not strings or
            # comments, which the mask blanks) is a stop sign
            m = fr.mask(src)
            for name in DELETE:
                if name in ("_rotPts", "_parNum", "_chartStep", "dotPlotSVG", "treeSVG"):
                    continue  # shell names now; surviving calls are right
                hits = len(re.findall(r"(?<![\w$.])" + name + r"(?![\w$])", m))
                if hits:
                    bare.append("%s/%s: %s x%d" % (course, f.name, name, hits))
            if src != orig:
                touched.append((course, f))
                if APPLY:
                    f.write_text(src, encoding="utf-8")
    total_c = total_d = 0
    for course in sorted(report):
        parts = []
        for name in sorted(report[course]):
            c, d = report[course][name]
            if c or d:
                total_c += c; total_d += d
                parts.append("%s %d/%d" % (name, c, d))
        if parts:
            print(course + ": " + "; ".join(parts))
    print("TOTAL %d call sites retargeted, %d bank copies deleted, %d files, courses: %s"
          % (total_c, total_d, len(touched), ",".join(sorted({c for c, _ in touched}))))
    for label, items in (("SKIPPED", skipped), ("BARE REFERENCES LEFT", bare)):
        if items:
            print(label + ":")
            for s in sorted(set(items)):
                print("  " + s)


if __name__ == "__main__":
    main()
