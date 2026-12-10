#!/usr/bin/env python3
"""Retarget bank figure-helper call sites onto the shell figkit
(Dec 10, 2026, diagram builder promotion stage 1), and delete the
bank copies once no call site remains in that course.

Not regex substitution on nested calls: the source is lexed first
(strings, template literals, comments and regex literals masked out,
length preserving), calls are found in the masked text, arguments
are split at top-level commas only (balanced parens, brackets and
braces), and each transformation rebuilds the call from the original
argument texts. A call whose shape a transformation does not
recognise (wrong argument count, an impure point expression) is left
alone and reported, and its bank copy is then NOT deleted.

Transformations are byte-preservation mappings, unit-checked against
the legacy bodies (see fig-promotion-stage1.md): the common envelope
becomes figSVG(..., {fixed:true}), p22Svg becomes {maxW:360}, text
helpers keep their own size default by wrapping the size argument
((arg)||12), dash booleans that meant "6 4" say so, and so on.

Usage:
  python3 tools/fig-retarget.py            # dry run, report only
  python3 tools/fig-retarget.py --apply    # rewrite bank sources
Then assemble every touched course and prove with
tests/fig-snapshot.js --diff. Later stages: add a transformation to
RULES (name, courses or None, function) and rerun; the parser and
the delete-only-when-uncalled rule are the reusable part.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPLY = "--apply" in sys.argv


def mask(s):
    """Blank strings/comments/regexes, preserving length and newlines."""
    out = list(s)
    i, n = 0, len(s)
    prev = ""          # last significant code char
    prev_word = ""
    def blank(a, b):
        for k in range(a, min(b, n)):
            if out[k] != "\n":
                out[k] = " "
    while i < n:
        c = s[i]
        if c in "\"'`":
            j = i + 1
            while j < n:
                if s[j] == "\\":
                    j += 2; continue
                if s[j] == c:
                    j += 1; break
                if c != "`" and s[j] == "\n":
                    break
                j += 1
            blank(i, j); i = j; prev = '"'; prev_word = ""; continue
        if c == "/" and i + 1 < n and s[i + 1] == "/":
            j = s.find("\n", i); j = n if j < 0 else j
            blank(i, j); i = j; continue
        if c == "/" and i + 1 < n and s[i + 1] == "*":
            j = s.find("*/", i + 2); j = n if j < 0 else j + 2
            blank(i, j); i = j; continue
        if c == "/" and (prev == "" or prev in "(,=:[!&|?{};+-*%<>^~"
                         or prev_word in ("return", "typeof", "case", "in", "of", "new", "delete", "void", "do", "else")):
            j = i + 1; cls = False; ok = False
            while j < n and s[j] != "\n":
                if s[j] == "\\":
                    j += 2; continue
                if s[j] == "[":
                    cls = True
                elif s[j] == "]":
                    cls = False
                elif s[j] == "/" and not cls:
                    j += 1; ok = True; break
                j += 1
            if ok:
                while j < n and (s[j].isalnum()):
                    j += 1
                blank(i, j); i = j; prev = '"'; prev_word = ""; continue
        if c.isalnum() or c in "_$":
            j = i
            while j < n and (s[j].isalnum() or s[j] in "_$"):
                j += 1
            prev_word = s[i:j]; prev = "w"; i = j; continue
        if not c.isspace():
            prev = c; prev_word = ""
        i += 1
    return "".join(out)


def match_paren(m, i):
    """Index of the close paren matching m[i] == '(' in masked text."""
    depth = 0
    for j in range(i, len(m)):
        if m[j] in "([{":
            depth += 1
        elif m[j] in ")]}":
            depth -= 1
            if depth == 0:
                return j
    raise ValueError("unbalanced from %d" % i)


def split_args(src, m, a, b):
    """Original argument texts between masked offsets a..b (exclusive)."""
    if m[a:b].strip() == "":
        return []
    parts, depth, start = [], 0, a
    for j in range(a, b):
        if m[j] in "([{":
            depth += 1
        elif m[j] in ")]}":
            depth -= 1
        elif m[j] == "," and depth == 0:
            parts.append(src[start:j].strip()); start = j + 1
    parts.append(src[start:b].strip())
    return parts


def opts(pairs):
    pairs = [(k, v) for k, v in pairs if v is not None]
    return "{" + ",".join("%s:%s" % p for p in pairs) + "}" if pairs else None


def call(name, args):
    return name + "(" + ",".join(a for a in args if a is not None) + ")"


def arg(args, i):
    return args[i] if i < len(args) else None


def size_or(args, i, dflt):
    a = arg(args, i)
    if a is None:
        return dflt
    return a if re.fullmatch(r"[\d.]+", a) and float(a) else "(%s)||%s" % (a, dflt)


PURE = re.compile(r"^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*|\[\d+\]|\[[A-Za-z_$][\w$]*\])*$")


def point(a):
    """[x,y] literal or a pure reference -> (x text, y text), else None."""
    if a.startswith("[") and a.endswith("]"):
        m = mask(a)
        parts = split_args(a, m, 1, len(a) - 1)
        return (parts[0], parts[1]) if len(parts) == 2 else None
    if PURE.match(a):
        return (a + "[0]", a + "[1]")
    return None


def need(args, lo, hi):
    return lo <= len(args) <= hi


# --- transformation rules: name -> (courses or None, fn(args)->text|None) ---
def env_fixed(a):
    return call("figSVG", a[:4] + ["{fixed:true}"]) if need(a, 4, 4) else None

def env_p22(a):
    return call("figSVG", a[:4] + ["{maxW:360}"]) if need(a, 4, 4) else None

def env_body_first(a):   # u8svg(inner, W, H, label)
    return call("figSVG", [a[1], a[2], a[0], a[3], "{fixed:true}"]) if need(a, 4, 4) else None

def text_same(a):        # (x,y,str,size,bold,anchor), size 13: _txt shape
    return call("figText", a) if need(a, 3, 6) else None

def text_size(dflt, fill_i=None):
    def f(a):
        if not need(a, 3, 7 if fill_i else 6):
            return None
        out = [a[0], a[1], a[2], size_or(a, 3, dflt)]
        if len(a) > 4: out.append(a[4])
        if len(a) > 5: out.append(a[5])
        if fill_i and len(a) > fill_i:
            while len(out) < 6: out.append("undefined")
            out.append(opts([("fill", a[fill_i])]))
        return call("figText", out)
    return f

def text_no_bold(a):     # u7Txt(x,y,str,size,anchor)
    if not need(a, 3, 5): return None
    return call("figText", [a[0], a[1], a[2], arg(a, 3), "false" if len(a) > 4 else None, arg(a, 4)])

def text_reordered(a):   # u7txt/u8txt(x,y,str,anchor,size,bold)
    if not need(a, 3, 6): return None
    return call("figText", [a[0], a[1], a[2],
                            arg(a, 4) if len(a) > 4 else ("undefined" if len(a) > 3 else None),
                            arg(a, 5) if len(a) > 5 else ("false" if len(a) > 3 else None),
                            arg(a, 3)])

def line_col_w_dash(a):  # p32line(x1,y1,x2,y2,col,w,dash)
    if not need(a, 4, 7): return None
    return call("figLine", a[:4] + [opts([("col", arg(a,4)), ("w", arg(a,5)), ("dash", arg(a,6))])])

def line_w_dash_col(a):  # p22Line(x1,y1,x2,y2,w,dash,col)
    if not need(a, 4, 7): return None
    return call("figLine", a[:4] + [opts([("w", arg(a,4)), ("dash", arg(a,5)), ("col", arg(a,6))])])

def line_w_dash(a):      # u1figLine / u7figLine(x1,y1,x2,y2,w,dash)
    if not need(a, 4, 6): return None
    return call("figLine", a[:4] + [opts([("w", arg(a,4)), ("dash", arg(a,5))])])

def line_points(dash_text, has_col):
    def f(a):            # u7Line(p,q,dash,w,col) "6 4" / solLine(p,q,dash,w) "5 4"
        if not need(a, 2, 5 if has_col else 4): return None
        p, q = point(a[0]), point(a[1])
        if not p or not q: return None
        d = arg(a, 2)
        if d is not None and dash_text != "5 4":
            d = '(%s)?"%s":null' % (d, dash_text)
        return call("figLine", [p[0], p[1], q[0], q[1],
                    opts([("dash", d), ("w", arg(a,3)), ("col", arg(a,4) if has_col else None)])])
    return f

def arrow_p32(a):
    if not need(a, 4, 6): return None
    return call("figArrow", a[:4] + [opts([("col", arg(a,4)), ("w", arg(a,5))])])

def dot_p32(a):
    if not need(a, 2, 4): return None
    return call("figDot", [a[0], a[1], arg(a,2) if len(a) > 2 else ("undefined" if len(a) > 3 else None),
                           opts([("fill", arg(a,3))])])

def dot_point(a):        # u7Dot(p,r), radius default 3
    if not need(a, 1, 2): return None
    p = point(a[0])
    if not p: return None
    return call("figDot", [p[0], p[1], size_or(a, 1, "3")])

def circ_p32(a):
    if not need(a, 3, 6): return None
    return call("figCircle", a[:3] + [opts([("fill", arg(a,3)), ("stroke", arg(a,4)), ("w", arg(a,5))])])

def rect_fill_stroke(a):
    # p32rect(x,y,w,h,fill,stroke) hard-coded stroke-width 2; four
    # call sites pass a seventh number it always ignored. A literal
    # seventh argument is dropped, preserving the drawn figure
    # rather than quietly honouring a width nobody has seen.
    if len(a) == 7 and re.fullmatch(r"[\d.]+", a[6]):
        a = a[:6]
    if not need(a, 4, 6): return None
    return call("figRect", a[:4] + [opts([("fill", arg(a,4)), ("stroke", arg(a,5))])])

def rect_fill(a):
    if not need(a, 4, 5): return None
    return call("figRect", a[:4] + [opts([("fill", arg(a,4))])])

def arc_p32(a):
    if not need(a, 5, 6): return None
    return call("figArc", a[:5] + [opts([("col", arg(a,5))])])

def poly_u7(a):          # u7Poly(pts,fill,dash), dash meant "6 4"
    if not need(a, 1, 3): return None
    d = arg(a, 2)
    return call("figPoly", [a[0], opts([("fill", arg(a,1)),
                ("dash", '(%s)?"6 4":null' % d if d is not None else None)])])

def pts_u7(a):
    return call("figPts", a) if need(a, 1, 1) else None

def dim(name):
    def f(a):
        return call(name, a) if need(a, 3, 4) else None
    return f


RULES = {
    "p32svg": (None, env_fixed), "u7Svg": (None, env_fixed),
    "u8Svg": (None, env_fixed), "solSvg": (None, env_fixed),
    "u1figSvg": (None, env_fixed), "p22Svg": (None, env_p22),
    "u8svg": (None, env_body_first),
    "u7T": (None, text_same), "chemFigTxt": (None, text_same),
    "u8Txt": (None, text_same),
    "u7Txt": (None, text_no_bold),
    "u7txt": (None, text_reordered), "u8txt": (None, text_reordered),
    # u8T is text in these courses and a point transform in math-3202
    "u8T": ({"math-2202", "math-8", "math-8-fr", "math-9"}, text_size("12")),
    "c32txt": (None, text_size("12", fill_i=6)),
    "p32t": (None, text_size("12")), "p22Txt": (None, text_size("12")),
    "s6txt": (None, text_size("12.5", fill_i=6)),
    "s6mtxt": (None, text_size("13", fill_i=6)),
    "p32line": (None, line_col_w_dash), "p22Line": (None, line_w_dash_col),
    "u1figLine": (None, line_w_dash), "u7figLine": (None, line_w_dash),
    "u7Line": (None, line_points("6 4", True)),
    "solLine": (None, line_points("5 4", False)),
    "p32arrow": (None, arrow_p32), "p32dot": (None, dot_p32),
    "u7Dot": (None, dot_point), "p32circ": (None, circ_p32),
    "p32rect": (None, rect_fill_stroke), "p22Rect": (None, rect_fill),
    "p32arc": (None, arc_p32), "u7Poly": (None, poly_u7),
    "u7Pts": (None, pts_u7),
    "p32bracketX": (None, dim("figDimX")), "p32bracketY": (None, dim("figDimY")),
}
# Deliberately not retargeted, listed in the stage report: the four
# escapers (s7Esc, s8Esc, s9u3Esc, s9u4Esc escape only & and <, so
# figEsc is not byte identical), p22Arrow and s6Arr (different head
# geometry from figArrow), u7figArc/u7figAngLab (scene helpers, they
# travel with their builder in stage 2), p32cross, p22n/s6f1 (used
# far beyond figures).


def find_calls(src, m, name):
    """(start, end, args) for real calls, skipping the definition."""
    out = []
    for mm in re.finditer(r"(?<![\w$.])" + name + r"\s*\(", m):
        before = m[max(0, mm.start() - 12):mm.start()]
        if re.search(r"function\s*$", before):
            continue
        op = m.index("(", mm.start())
        cl = match_paren(m, op)
        out.append((mm.start(), cl + 1, split_args(src, m, op + 1, cl)))
    return out


def definitions(m, name):
    out = []
    for mm in re.finditer(r"(?<![\w$.])function\s+" + name + r"\s*\(", m):
        op = m.index("(", mm.start())
        cl = match_paren(m, op)
        brace = m.index("{", cl)
        end = match_paren(m, brace) + 1
        out.append((mm.start(), end))
    return out


def main():
    report, skipped = {}, []
    courses = sorted(p for p in (ROOT / "banks").iterdir() if p.is_dir())
    for cdir in courses:
        course = cdir.name
        files = sorted(cdir.glob("*.js"))
        texts = {f: f.read_text(encoding="utf-8") for f in files}
        remaining = {}
        for name, (scope, fn) in RULES.items():
            if scope and course not in scope:
                continue
            for f in files:
                src = texts[f]
                if name not in src:
                    continue
                # innermost first, and re-lex after each pass, so a
                # retargeted call nested inside another is handled
                while True:
                    m = mask(src)
                    calls = find_calls(src, m, name)
                    if not calls:
                        break
                    # smallest (innermost) first; take every call that
                    # does not overlap one already taken this pass,
                    # then re-lex, so nesting resolves inside out
                    taken, spans = [], []
                    for start, end, args in sorted(calls, key=lambda c: c[1] - c[0]):
                        if any(start < e and s0 < end for s0, e in spans):
                            continue
                        new = fn(args)
                        if new is None:
                            skipped.append("%s %s: %s(%s)" % (course, f.name, name,
                                           ", ".join(a[:40] for a in args)))
                            spans.append((start, end))
                            continue
                        taken.append((start, end, new)); spans.append((start, end))
                    if not taken:
                        break
                    for start, end, new in sorted(taken, reverse=True):
                        src = src[:start] + new + src[end:]
                        report.setdefault(course, {}).setdefault(name, [0, 0])[0] += 1
                texts[f] = src
            remaining[name] = sum(len(find_calls(texts[f], mask(texts[f]), name)) for f in files if name in texts[f])
            # a bare reference (callback, typeof) also blocks deletion
            bare = 0
            for f in files:
                if name not in texts[f]:
                    continue
                m = mask(texts[f])
                for mm in re.finditer(r"(?<![\w$.])" + name + r"(?![\w$])", m):
                    if not re.search(r"function\s*$", m[max(0, mm.start()-12):mm.start()]):
                        bare += 1
            remaining[name] = max(remaining[name], bare)
        for name, (scope, fn) in RULES.items():
            if scope and course not in scope:
                continue
            if remaining.get(name):
                continue
            for f in files:
                src = texts[f]
                if name not in src:
                    continue
                m = mask(src)
                defs = definitions(m, name)
                for start, end in reversed(defs):
                    # take the whole line(s) when the definition owns them
                    ls = src.rfind("\n", 0, start) + 1
                    le = src.find("\n", end)
                    le = len(src) if le < 0 else le
                    if src[ls:start].strip() == "" and re.fullmatch(r"\s*(/\*.*?\*/)?\s*", src[end:le], re.S):
                        src = src[:ls] + src[le + 1:]
                    else:
                        src = src[:start] + src[end:]
                    report.setdefault(course, {}).setdefault(name, [0, 0])[1] += 1
                texts[f] = src
        if APPLY:
            for f in files:
                if texts[f] != f.read_text(encoding="utf-8"):
                    f.write_text(texts[f], encoding="utf-8")
                    print("rewrote", f.relative_to(ROOT))
    total_c = total_d = 0
    for course in sorted(report):
        parts = []
        for name in sorted(report[course]):
            c, d = report[course][name]
            total_c += c; total_d += d
            parts.append("%s %d calls/%d defs" % (name, c, d))
        print(course + ": " + "; ".join(parts))
    print("TOTAL %d call sites retargeted, %d bank copies deleted" % (total_c, total_d))
    if skipped:
        print("SKIPPED (left alone, copy kept):")
        for s in sorted(set(skipped)):
            print("  " + s)


if __name__ == "__main__":
    main()
