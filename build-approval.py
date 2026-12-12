#!/usr/bin/env python3
"""Build approval.html, the reviewer approval page for staged items
(approval pipeline, audits/Approval-Pipeline-Design-2026-12-12.md).

approval.html is a standalone page in the family of play.html and
custom.html: it is not built by build-shell.py, is not linked from the
homepage, and never loads a live course bank. It loads staging sets at
runtime from banks/staging/manifest.json.

The page needs the bank dealing engine inline, the same sources the
staging sweep uses: the chassis helper block (from the chassis source,
the same input build-shell.py uses), snippets/figkit.js.txt and
snippets/figscience.js.txt. Per-course helper files (for example a
course's bank-helpers.js) are NOT inlined; the staging manifest names
them per programme and the page fetches them at runtime.

Source of the page itself: approval-template.html, with three markers
replaced here. Edit the template, then rerun this script.
"""
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CHASSIS = Path("/home/hatch/workspace/physics-2204-review/chassis-source.html")
TEMPLATE = ROOT / "approval-template.html"
OUT = ROOT / "approval.html"


def chassis_helpers() -> str:
    text = CHASSIS.read_text(encoding="utf-8")
    blocks = re.findall(r"<script>(.*?)</script>", text, re.S)
    for b in blocks:
        if "function mcq" in b:
            return b.replace('"use strict";', "")
    raise SystemExit("chassis helper block (function mcq) not found in chassis source")


def main() -> int:
    page = TEMPLATE.read_text(encoding="utf-8")
    parts = {
        "/*__ENGINE_HELPERS__*/": chassis_helpers(),
        "/*__FIGKIT__*/": (ROOT / "snippets" / "figkit.js.txt").read_text(encoding="utf-8"),
        "/*__FIGSCIENCE__*/": (ROOT / "snippets" / "figscience.js.txt").read_text(encoding="utf-8"),
    }
    for marker, source in parts.items():
        if marker not in page:
            raise SystemExit(f"marker {marker} missing from approval-template.html")
        if "</script" in source:
            raise SystemExit(f"source for {marker} contains a script close tag; refusing to inline")
        page = page.replace(marker, source.rstrip("\n"))
    for word in ("ExamView", "Duet", "Claude"):
        if word in page:
            raise SystemExit(f"reviewer-facing page contains banned word: {word}")
    OUT.write_text(page, encoding="utf-8")
    data = page.encode("utf-8")
    print(f"approval.html written: {len(data)} bytes, md5 {hashlib.md5(data).hexdigest()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
