#!/usr/bin/env python3
"""Stage 2B diagram promotion: the function plot merge and chained
triangles (Dec 10, 2026; fig-promotion-stage2b.md).

Deletes the bank copies that snippets/figmath.js.txt now carries and
retargets their call sites, reusing the stage 1 lexer and parser and
the stage 2A delete and rewrite machinery. Scoped by course, unlike
2A, because the names collide: math-3200 u1Plot is a function plotter
and math-7/8 u1Plot is a points graph, and math-2200 u7Plot (two
fitted curves) is not math-3200 u7plot. math-3200 u1Plot calls gain
yFit:"central" plus the grid and labels that builder hard coded.

What this tool does NOT do, because each one is a judgement read in
source and done by hand in the same pass: the asymptote equation
opt-ins and omissions, the chained-triangle derived angle removals,
the ladder and free-text label fixes, and fnPanelsSVG's move onto
clipCurveSVG.

Usage:
  python3 tools/fig-promote-stage2b.py           # dry run
  python3 tools/fig-promote-stage2b.py --apply   # rewrite sources
Rerunning after --apply is a no-op report of zeroes.
"""
import importlib.util
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
def _load(name, fn):
    spec = importlib.util.spec_from_file_location(name, ROOT / "tools" / fn)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod
fr = _load("fig_retarget", "fig-retarget.py")
# stage 2A's delete_defs and rewrite_calls, without running its main
s2a = _load("fig_stage2a", "fig-promote-stage2a.py")
APPLY = "--apply" in sys.argv

# course -> (copies to delete, plain call renames)
PLAN = {
    "math-3200": (["clipCurveSVG", "fnPathD", "fnPlotSVG", "u1Plot", "u5Plot", "u7plot"],
                  {"fnPlotSVG": "functionPlotSVG", "u5Plot": "functionPlotSVG",
                   "u7plot": "functionPlotSVG"}),
    "math-3201": (["plotSVG", "clipCurveSVG", "fnPathD", "fnPlotSVG"],
                  {"fnPlotSVG": "functionPlotSVG", "plotSVG": "functionPlotSVG"}),
    "math-3208": (["fnPathD", "fnPlotSVG"], {"fnPlotSVG": "functionPlotSVG"}),
    "math-2200": (["clipCurveSVG"], {}),   # u2Plot stays, on the shell drawer
    "math-2201": (["chainTriSVG"], {"chainTriSVG": "chainedTrianglesSVG"}),
}
SHELL_NOW = {"clipCurveSVG"}  # keeps its name; surviving calls are right


def u1plot_call(a, _t):
    # u1Plot(fn, x0, x1, {points: [...]}) in math-3200 only
    if len(a) != 4 or not (a[3].strip().startswith("{") and a[3].strip().endswith("}")):
        return None
    inner = a[3].strip()[1:-1].strip()
    return ('functionPlotSVG(%s, %s, %s, undefined, undefined, '
            '{yFit:"central", gx:1, labelX:true, labelY:true, %s})'
            % (a[0], a[1], a[2], inner))


def main():
    report, skipped, bare, touched = {}, [], [], []
    for course, (delete, renames) in sorted(PLAN.items()):
        for f in sorted((ROOT / "banks" / course).glob("*.js")):
            src = orig = f.read_text(encoding="utf-8")
            rec = report.setdefault(course, {})
            for name in delete:
                if name in src:
                    src, n = s2a.delete_defs(src, name)
                    if n:
                        rec.setdefault(name, [0, 0])[1] += n
            if course == "math-3200" and "u1Plot" in src:
                src, n = s2a.rewrite_calls(src, "u1Plot", u1plot_call,
                                           skipped, "%s/%s" % (course, f.name))
                if n:
                    rec.setdefault("u1Plot", [0, 0])[0] += n
            for name, new in renames.items():
                if name in src:
                    src, n = s2a.rewrite_calls(
                        src, name,
                        lambda a, t, name=name, new=new: new + t[len(name):],
                        skipped, "%s/%s" % (course, f.name))
                    if n:
                        rec.setdefault(name, [0, 0])[0] += n
            m = fr.mask(src)
            for name in delete:
                if name in SHELL_NOW:
                    continue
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
    print("TOTAL %d call sites retargeted, %d bank copies deleted, %d files"
          % (total_c, total_d, len(touched)))
    for x in skipped:
        print("SKIPPED " + x)
    for x in bare:
        print("BARE " + x)


if __name__ == "__main__":
    main()
