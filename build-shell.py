#!/usr/bin/env python3
"""Build the unified review app shell (index.html) from the Math 2201
chassis source in physics-2204-review, in the build.py surgery spirit.

Every course-specific value is taken from courses.js (evaluated with
node) at run time: branding strings, identifiers and the preset button
labels are read from the active course, and everything the chassis reads
at run time (UNITS, INDICATORS, UNIT_IND, REF_HTML, CR_MARKS, the exam
composer blueprint, the preset unit sets, the final note) is replaced by
a read from window.__COURSE, resolved by the boot snippet from
?course=...

The shell is course-neutral: nothing course-specific is baked in. Every
branding string, identifier and label the chassis hardcoded for Math 2201
is replaced by a run-time read from the active course, so one built
index.html serves every registered course. Rebuild after editing
courses.js or the chassis source:
    python3 assemble-bank.py <course-id> && python3 build-shell.py
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path("/home/hatch/workspace/review-app-unified")
CHASSIS = Path("/home/hatch/workspace/physics-2204-review/chassis-source.html")
COURSE_ID = sys.argv[1] if len(sys.argv) > 1 else "physics-3204"

# ---------- read the course registry ----------
env = dict(os.environ)
env["COURSES_JS"] = str(ROOT / "courses.js")
code = ('const fs=require("fs");global.window={};'
        'eval(fs.readFileSync(process.env.COURSES_JS,"utf8"));'
        'process.stdout.write(JSON.stringify(window.COURSES));')
out = subprocess.run(["node", "-e", code], capture_output=True, text=True,
                     env=env, check=True).stdout
COURSES = json.loads(out)
if COURSE_ID not in COURSES:
    raise SystemExit(f"course not registered in courses.js: {COURSE_ID}")
C = COURSES[COURSE_ID]
APPNAME = C["shortName"] + " Review"
SLUG = C["storagePrefix"].upper()          # p3204 -> P3204
EXPORT_KW = C["id"].replace("-", "_") + "_review_brightspace_export"

html = CHASSIS.read_text(encoding="utf-8")

def rep(old, new, required=True, count=None):
    global html
    n = html.count(old)
    if required and n == 0:
        raise SystemExit(f"REPLACE MISS (0 occurrences): {old[:90]!r}")
    if count is not None and n != count:
        raise SystemExit(f"REPLACE COUNT {n} != {count}: {old[:90]!r}")
    html = html.replace(old, new)
    return n

def region(start_anchor, end_anchor, new_text, start_from=0):
    """Replace html[start of start_anchor : start of end_anchor]."""
    global html
    s = html.index(start_anchor, start_from)
    e = html.index(end_anchor, s)
    html = html[:s] + new_text + html[e:]
    return s

# ---------- title ----------
rep("<title>Math 2201 Review \u2014 Practice Question Bank</title>",
    "<title>Review Apps</title>", count=1)

# ---------- course boot snippet (before every chassis script) ----------
boot = ('<script src="courses.js"></script>\n'
        '<script>\n'
        '/* Unified shell boot: resolve the active course from the\n'
        '   ?course=... parameter against the registry in courses.js.\n'
        '   With no course (or an unknown one) the shell shows the course\n'
        '   picker instead of the builder; the main script\'s boot\n'
        '   sequence is guarded by window.__NOCOURSE. */\n'
        '(function(){try{\n'
        '  var id=new URLSearchParams(location.search).get("course");\n'
        '  var c=(window.COURSES&&id)?window.COURSES[id]:null;\n'
        '  if(c){window.__COURSE=c;document.title=c.title;if(c.language)document.documentElement.lang=c.language;}\n'
        '  else{window.__COURSE=null;window.__NOCOURSE=true;document.title="Review Apps";}\n'
        '}catch(e){window.__COURSE=null;window.__NOCOURSE=true;}})();\n'
        '</script>\n')
qrcode_lib = (ROOT / "snippets" / "qrcode.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('<script src="katex/contrib/auto-render.min.js"></script>\n',
    '<script src="katex/contrib/auto-render.min.js"></script>\n' + boot
    + '<script src="pack-codes.js"></script>\n'
    + '<script>\n' + qrcode_lib + '\n</script>\n', count=1)

# ---------- course picker markup (the only new UI) ----------
faq = (ROOT / "snippets" / "picker-faq.html.txt").read_text(encoding="utf-8").rstrip("\n")
faq_fr = (ROOT / "snippets" / "picker-faq-fr.html.txt").read_text(encoding="utf-8").rstrip("\n")
_faq_fr_open = faq_fr.index(">", faq_fr.index("<div")) + 1
faq_fr_inner = faq_fr[_faq_fr_open:faq_fr.rindex("</div>")].strip()
assert faq_fr_inner.startswith("<h2") and faq_fr_inner.endswith("</details>"), "picker-faq-fr.html.txt shape"
FAQ_FR_JS = json.dumps(faq_fr_inner)
picker = ('<div class="wrap" id="coursePicker" hidden>\n'
          '  <img class="pklogo pklogo-l" src="cdli-logo.svg" alt="CDLI">\n'
          '  <img class="pklogo pklogo-d" src="cdli-logo-white.svg" alt="CDLI">\n'
          '  <h1>Review Apps</h1>\n'
          '  <div class="pkheadrow"><p class="sub pktag" id="pkTag">Online or Printable Practice Exercises</p><span class="pkheadright"><a id="pkWhatsNew" class="pkwn" href="https://github.com/CDLI-NLSchools/ReviewApps/releases" target="_blank" rel="noopener">What\'s new</a><button type="button" id="pkLang" class="pkthemebtn">Français</button><button type="button" id="pkTheme" class="pkthemebtn">Dark mode</button></span></div>\n  <p class="sub pkprivacy" id="pkPrivacy">Anonymous usage counts help us see which courses and features are used. No student information is collected.</p>\n'
          '  <div class="card">\n'
          '    <h2 style="margin-top:0;" id="pkChoose">Choose your course</h2>\n'
          '    <div id="courseList"></div>\n'
          '  </div>\n'
          '  <div class="card">\n'
          '    <h2 style="margin-top:0;" id="pkCodeHead">Have a code from a printed sheet?</h2>\n'
          '    <p class="sub" id="pkCodePrompt">Type the six-character code from the top of a printed set to open that exact set here.</p>\n'
          '    <form id="pkCodeForm" class="pkcodeform"><input id="pkCodeIn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="7" placeholder="ABC DEF" aria-label="Set code"><button type="submit" class="open" id="pkCodeBtn">Open set</button></form>\n'
          '    <p class="sub" id="pkCodeMsg" role="status"></p>\n'
          '  </div>\n'
          + faq + '\n'
          '</div>\n')
rep('<body>\n', '<body>\n' + picker, count=1)

# ---------- curriculum map from the course configuration ----------
region('/* ============ curriculum map', '</script>',
       '/* ============ curriculum map (from the active course configuration) ============ */\n'
       'var UNITS=window.__COURSE?window.__COURSE.units:{};\n'
       'var INDICATORS=window.__COURSE?window.__COURSE.indicators:{};\n'
       'var UNIT_IND=window.__COURSE?window.__COURSE.unitInd:{};\n')

# ---------- bank blocks out, per-course bank loader in ----------
bank_start_anchor = '/* ============ THE BANK'
bs = html.index(bank_start_anchor)
bs = html.rfind('<script>', 0, bs)
cr_anchor = html.index('/* ============ Constructed-response fit', bs)
main_start = html.rfind('<script>', 0, cr_anchor)
bank_loader = ('<script>\n'
               '/* ============ THE BANK (loaded per course) ============ */\n'
               '/* The bank itself lives in the active course\'s bank module\n'
               '   (banks/ in the shell folder), assembled from that course\'s\n'
               '   per-unit bank sources. The module registers its entries\n'
               '   through E below and publishes its constructed-response\n'
               '   marks as window.__BANK_CRMARKS, its bimodal manifest\n'
               '   as window.__BANK_BIMODAL and its level basis manifest\n'
               '   as window.__BANK_LEVELBASIS. */\n'
               'var BANK=[];\n'
               # E accepts the optional seventh argument the applied
               # courses' banks pass (a two-stage hint pair) and stores
               # it as hint1/hint2, exactly as their standalone E does.
               # Every other bank passes six arguments, so their entries
               # are unchanged; the hint UI itself is config-gated
               # (see the staged-hints section below).
               'function E(id,unit,indicators,level,kind,gen,hints){var e={id:id,unit:unit,indicators:indicators,level:level,kind:kind,gen:gen};if(hints){e.hint1=hints[0]||"";e.hint2=hints[1]||"";}BANK.push(e);}\n'
               '</script>\n'
               '<script>\n'
               '/* Load the active course\'s bank module here, in order, before\n'
               '   the main script runs. document.write during the initial\n'
               '   parse is the loading mechanism: it keeps execution order\n'
               '   exact and also works from a local folder, where fetching a\n'
               '   script file would be blocked. */\n'
               'if(window.__COURSE){document.write(\'<script src="banks/\'+window.__COURSE.bankFile+\'"><\\/script>\');\n'
               '  document.write(\'<script>window.CR_MARKS=window.__BANK_CRMARKS||{};<\\/script>\');\n'
               '  document.write(\'<script>window.BIMODAL=window.__BANK_BIMODAL||{};<\\/script>\');\n'
               '  document.write(\'<script>window.CONTEXT=window.__BANK_CONTEXT||{};<\\/script>\');\n'
               '  document.write(\'<script>window.LEVELBASIS=window.__BANK_LEVELBASIS||{};<\\/script>\');}\n'
               '</script>\n\n')
html = html[:bs] + bank_loader + html[main_start:]

# The chassis main block itself opens with more bank (the Tranche 3 and 4
# entry blocks for Units 1 to 4 sit between its <script> tag and the
# constructed-response section). Cut that region too, keeping the tag.
content_start = bs + len(bank_loader) + len('<script>')
cr_pos = html.index('/* ============ Constructed-response fit', content_start)
html = html[:content_start] + '\n' + html[cr_pos:]

# ---------- CR_MARKS and the selection engine note ----------
s = html.index('/* ============ Constructed-response fit')
e = html.index('e.postMid=true;});', s) + len('e.postMid=true;});')
html = html[:s] + ('/* ============ Constructed-response fit ============ */\n'
                   '/* Exam Section B draws only from these entries (marks per\n'
                   '   question); every other entry is selected-response only in\n'
                   '   exam mode. Worksheet mode uses these plus all\n'
                   '   numeric-answer entries. The marks come from the active\n'
                   '   course\'s bank module (window.__BANK_CRMARKS), built from\n'
                   '   the CRMARKS manifests at the top of each bank file. The\n'
                   '   bank loader also assigns window.CR_MARKS right after the\n'
                   '   bank module, so the map is correct even in a parser\n'
                   '   that runs written scripts late (jsdom does; shipping\n'
                   '   browsers run them in order, making this line the one\n'
                   '   that counts there). */\n'
                   'var CR_MARKS=window.__BANK_CRMARKS||{};\n'
                   '/* Bimodal manifest (Nov 19, 2026): the entries whose\n'
                   '   multiple-choice questions may be stripped to\n'
                   '   constructed response, mapped to their checkability\n'
                   '   class; see Spec-Bimodal-Questions-2026-11-19.md.\n'
                   '   bimodalClass and stripQ live with the composer. */\n'
                   'var BIMODAL=window.__BANK_BIMODAL||{};\n'
                   '/* Contextual story manifest (Dec 16, 2026): the entries\n'
                   '   whose generator deals a story or word-problem stem,\n'
                   '   registered per bank by assemble-bank.py from the\n'
                   '   CONTEXT comments in the unit files. Jason\'s\n'
                   '   set-composition ruling: a registered entry deals at\n'
                   '   most once per set; the draw deals short rather than\n'
                   '   repeating one. isContextual lives with the\n'
                   '   composer, beside bimodalClass. */\n'
                   'var CONTEXT=window.__BANK_CONTEXT||{};\n'
                   '/* Level basis manifest (Nov 25, 2026): for each audited\n'
                   '   entry, the short phrase naming the criterion that\n'
                   '   decided its level under the adopted criteria card\n'
                   '   (for example "judgement test"). Built by\n'
                   '   assemble-bank.py from the LEVELBASIS comments at\n'
                   '   each entry; teacher mode shows it beside the level\n'
                   '   on the question card (see tags below). Entries no\n'
                   '   audit has covered have no basis. */\n'
                   'var LEVELBASIS=window.__BANK_LEVELBASIS||{};\n'
                   '/* Dual-form toggle state (Nov 19, 2026): false (the\n'
                   '   default) means bimodal entries deal with their\n'
                   '   answer choices, in selected response; true means\n'
                   '   they deal stripped, in constructed response.\n'
                   '   startExam sets it from the set\'s settings before\n'
                   '   composing; test scope ignores it, because the\n'
                   '   blueprint governs there. */\n'
                   'var BIMODAL_OFF=false;\n'
                   '/* ============ selection engine ============ */\n'
                   '/* Exam scopes in the unified shell are the preset unit\n'
                   '   selections in the course configuration. One course\n'
                   '   holds entries out of a scope: a course whose mid\n'
                   '   preset caps its pool (presets.mid.cap, Math 2201)\n'
                   '   flags the held-out entries postMid in its bank\n'
                   '   module, and the composer engages the cap argument\n'
                   '   to poolFor for exactly that scope. A course can cap\n'
                   '   its final preset the same way (presets.final.cap,\n'
                   '   Biology 3201): the entries held out of the final\n'
                   '   scope carry preFinal instead, poolFor\'s cap argument\n'
                   '   is the string "final" for that scope, and scopeCap\n'
                   '   resolves a unit selection to the cap it carries. */') + html[e:]

# ---------- reference panels from the course configuration ----------
region('var REF_HTML={', 'function refPanelsHtml',
       '/* Reference panels come from the active course configuration (the\n'
       '   course\'s data-sheet material, config key: panels). */\n'
       'var REF_HTML=(window.__COURSE&&window.__COURSE.panels)||{};\n')

# ---------- generic blueprint-driven exam composer ----------
composer = (ROOT / "snippets" / "composeexam-generic.js.txt").read_text(encoding="utf-8").rstrip("\n")
s = html.index('function composeExam(units,inds){')
e = html.index('\nfunction recGrid', s)
html = html[:s] + composer + html[e:]

# ---------- object-aware mcq (Math 3202's option dialect) ----------
# Math 3202's bank passes its options as {t, fb} objects (per-option
# feedback text) where every other bank passes plain strings; the
# chassis mcq String()s its arguments, which would collapse object
# options to "[object Object]". The replacement is the Math 3202
# standalone's own mcq, verbatim: it normalizes strings and objects
# alike and returns the per-option feedback as q.fb. For the plain
# strings every other course passes, norm() reduces to String(), the
# dedupe and ordering are the legacy ones, and the returned question
# is the legacy question plus an all-empty fb array, which no shell
# renderer reads (the standalone's "About your answer" feedback line
# is a renderer feature of that app, not of this shell). The five
# earlier courses' gate trios re-prove their behaviour after this.
rep('function mcq(prompt,correct,distractors,solution,params){\n'
    '  var seen={},opts=[{t:String(correct),ok:true}];\n'
    '  distractors.forEach(function(d){d=String(d);if(d!==String(correct)&&!seen[d]){seen[d]=1;opts.push({t:d,ok:false});}});\n'
    '  opts=orderOpts(opts);var ci=opts.findIndex(function(o){return o.ok;});\n'
    '  return {prompt:prompt,type:"mc",options:opts.map(function(o){return o.t;}),correct:ci,solution:solution,_p:params||{}};\n'
    '}',
    'function mcq(prompt,correct,distractors,solution,params){\n'
    '  function norm(o){return (o&&typeof o==="object")?{t:String(o.t),fb:o.fb||""}:{t:String(o),fb:""};}\n'
    '  var c=norm(correct);\n'
    '  var seen={},opts=[{t:c.t,ok:true,fb:c.fb}];\n'
    '  distractors.forEach(function(d){var n=norm(d);if(n.t!==c.t&&!seen[n.t]){seen[n.t]=1;opts.push({t:n.t,ok:false,fb:n.fb});}});\n'
    '  var fbMap={};opts.forEach(function(o){fbMap[o.t]=o.fb;});\n'
    '  var ordered=orderOpts(opts.map(function(o){return {t:o.t,ok:o.ok};}));\n'
    '  var ci=ordered.findIndex(function(o){return o.ok;});\n'
    '  return {prompt:prompt,type:"mc",options:ordered.map(function(o){return o.t;}),correct:ci,solution:solution,_p:params||{},fb:ordered.map(function(o){return fbMap[o.t]||"";})};\n'
    '}', count=1)

# ---------- course default level mix (config key: defaultMix) ----------
# The chassis hidCtl stash starts at 20/60/20. A course whose standalone
# builder defaults to a different mix (Math 3200 ships 20/62/18, the
# published mid-course mix, as its input defaults) sets defaultMix in
# its configuration; the stash then starts there. Courses without the
# key evaluate to the chassis literal, unchanged. The settingsToURL
# "is this the default mix" comparison follows the same key, exactly as
# the Math 3200 standalone compares against its own default.
rep('var hidCtl={mc:10,nc:5,mix:[20,60,20],pk:false};',
    'var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false};', count=1)
rep('if(s.mix.join()!=="20,60,20")p.set("levels",s.mix.join(","));',
    'if(s.mix.join()!==((window.__COURSE&&window.__COURSE.defaultMix)?window.__COURSE.defaultMix.join(","):"20,60,20"))p.set("levels",s.mix.join(","));', count=1)

# ---------- always-on reference panel (config key: panelsAlways) ----------
# refPanelsHtml starts from the course's panelsAlways HTML when the
# configuration carries one (Math 3200: the Quadratic Formula panel its
# standalone shows regardless of unit selection, Jason, Nov 8, 2026).
# Courses without the key start from an empty string, unchanged.
rep('function refPanelsHtml(units){var h="";',
    'function refPanelsHtml(units){var h=(window.__COURSE&&window.__COURSE.panelsAlways)||"";', count=1)

# ---------- preset labels in the markup (neutral statics; the boot
# sequence relabels both buttons from the active course at run time) ----------
rep('Mid-course review (Units 1\u20134, Radicals to 4.3)', 'Mid-course review', count=1)
rep('Final review (Units 5\u20138)', 'Final review', count=1)

# ---------- start button wording (Jason, Nov 12, 2026: just "Start") ----------
rep('>Start practising</button>', '>Start</button>', count=1)

# ---------- advanced tools (Jason, Nov 12, 2026) ----------
# Teacher mode is framed as "Advanced tools" (a student who opens it
# only gets more tools than they need). Final placement, Jason's call:
# the door button sits in the builder's modebar beside "Copy link to
# these settings", and the note shown in that mode (directly below the
# modebar) carries the way back. The "Advanced options: question
# levels" section leaves the builder entirely: the level mix and the
# exam timer live in the teacher bar of a practice set, under "New set
# of questions" (see the tBarHtml rep below). Clicking the door reloads
# the same course with teacher=1, keeping the current builder settings
# but NOT auto-starting a set (the nostart flag below), and lands back
# at the same scroll position with the same menus open (the advReturn
# save/restore wired with the relabel block).
__a = html.find('    <details id="advBox">')
__b = html.find('    </details>', __a)
assert __a > 0 and __b > __a, "advBox block not found"
html = html[:__a] + html[__b + len('    </details>\n'):]
rep('      <button type="button" id="copyLink" class="alt">Copy link to these settings</button>',
    '      <button type="button" id="copyLink" class="alt">Copy link to these settings</button>\n      <button type="button" class="alt" id="advToolsBtn" hidden>Advanced tools</button>', count=1)
rep('<p class="hint" id="teacherNote" hidden>Teacher mode is on: question editing controls will appear on practice sets, sheets and tests you make. Any link you copy to share with students leaves teacher mode out; only the clearly labelled teacher link buttons keep it.</p>',
    '<p class="hint" id="teacherNote" hidden>Advanced tools are on: question editing controls will appear on practice sets, sheets and tests you make. Any link you copy to share with students leaves advanced tools out; only the clearly labelled teacher link buttons keep them. <a href="#" id="advToolsOff">Turn off advanced tools</a></p>', count=1)

# The level mix and exam timer inputs move into the online teacher bar
# (tBarHtml), appended after the export row. They keep their ids, so
# settings(), tGateStudentUI and drawSet work unchanged; the bar is a
# JS template, so each render initializes the inputs from the live
# settings() (which falls back to the hidCtl stash when no bar exists
# yet, e.g. a session's first set always starts from the default mix
# or the mix a link carried in).
TBAR_OLD = "<span class=\"hint\" id=\"gameStatus\" role=\"status\"></span></div><div id=\"tPicker\" hidden></div></div>';"
TBAR_NEW = ("<span class=\"hint\" id=\"gameStatus\" role=\"status\"></span></div>"
    "<div style=\"margin-top:10px;\"><b>Advanced options:</b> <span class=\"hint\">Levels follow the course Table of Specifications. The default mix matches the exams: about 20% Level 1 (quick, one or two steps), 60% Level 2 (application: carry out the prescribed method), 20% Level 3 (higher-end thinking: analyse, justify, evaluate, transfer).</span>"
    "<div class=\"adv\"><label>Level 1 %<input type=\"number\" id=\"lv1\" min=\"0\" max=\"100\" value=\"'+settings().mix[0]+'\"></label>"
    "<label>Level 2 %<input type=\"number\" id=\"lv2\" min=\"0\" max=\"100\" value=\"'+settings().mix[1]+'\"></label>"
    "<label>Level 3 %<input type=\"number\" id=\"lv3\" min=\"0\" max=\"100\" value=\"'+settings().mix[2]+'\"></label>"
    "<label><input type=\"checkbox\" id=\"timerChk\"'+(settings().timer?\" checked\":\"\")+'> Show the exam timer on practice exams (it counts up; '+(window.__COURSE&&window.__COURSE.timerNote?(\"the real exam allows \"+window.__COURSE.timerNote):\"it is a guide only and never locks you out\")+')</label></div></div>"
    "<div id=\"tPicker\" hidden></div></div>';")
rep(TBAR_OLD, TBAR_NEW, count=1)

# applyURL must not assume the level inputs are on the page: before the
# first set renders they do not exist. Stash a link's mix into hidCtl
# (settings() already falls back to it) and set the inputs only when
# they are present.
rep('if(p.get("levels")){var lv=p.get("levels").split(",").map(Number);if(lv.length===3){$("lv1").value=lv[0];$("lv2").value=lv[1];$("lv3").value=lv[2];$("advBox").open=true;}}',
    'if(p.get("levels")){var lv=p.get("levels").split(",").map(Number);if(lv.length===3){hidCtl.mix=[lv[0],lv[1],lv[2]];if($("lv1")){$("lv1").value=lv[0];$("lv2").value=lv[1];$("lv3").value=lv[2];}}}', count=1)

# ---------- preset and URL wiring (run time, from the config) ----------
# A course may have no mid preset at all (Math 3202: its only preset is
# All units). MIDKEY then evaluates to a sentinel no unit selection can
# join to, and the presetMid wiring below hides the button instead of
# wiring it, exactly parallel to the FINKEY treatment. Courses with a
# mid preset are untouched by the guards.
MIDKEY = '(window.__COURSE.presets.mid?window.__COURSE.presets.mid.units.slice().sort(function(a,b){return a-b;}).join():"none")'
# A course may have no final preset at all (Chemistry 3202: the course
# final is the provincial exam, so the standalone removed the Final
# button). FINKEY then evaluates to a sentinel no unit selection can
# join to, and the presetFinal wiring below hides the button instead of
# wiring it. Courses with a final preset are untouched by the guards.
FINKEY = '(window.__COURSE.presets.final?window.__COURSE.presets.final.units.slice().sort(function(a,b){return a-b;}).join():"none")'
rep('function settingsToURL(){\n  var s=settings();var p=new URLSearchParams();',
    'function settingsToURL(){\n  var s=settings();var p=new URLSearchParams();\n'
    '  if(window.__COURSE)p.set("course",window.__COURSE.id);', count=1)
# A course whose mid preset caps its pool (presets.mid.cap: Math
# 2201) serializes preset=mid only while the cap is actually on,
# exactly as the chassis does; a hand-picked selection of the same
# units falls through to the plain unit parameter, so the link
# reopens uncapped. Courses without a cap serialize as before.
rep('if(s.units.length===4&&s.units.join()==="1,2,3,4"&&s.midCap)p.set("preset","mid");',
    f'if(window.__COURSE&&s.units.slice().sort(function(a,b){{return a-b;}}).join()==={MIDKEY}&&(!(window.__COURSE.presets.mid&&window.__COURSE.presets.mid.cap)||s.midCap))p.set("preset","mid");', count=1)
# The final serialization is gated the same way when the final
# preset caps its pool (presets.final.cap): preset=final is written
# only while that cap is on, so a hand-picked selection of the same
# units reopens uncapped.
rep('else if(s.units.slice().sort().join()==="5,6,7,8")p.set("preset","final");',
    f'else if(window.__COURSE&&s.units.slice().sort().join()==={FINKEY}&&(!(window.__COURSE.presets.final&&window.__COURSE.presets.final.cap)||s.finalCap))p.set("preset","final");', count=1)
rep('if(p.get("preset")==="mid"){state.units=[1,2,3,4];state.midCap=true;touched=true;}',
    'if(p.get("preset")==="mid"){state.units=(window.__COURSE&&window.__COURSE.presets.mid)?window.__COURSE.presets.mid.units.slice():[];touched=true;state.finalCap=false;state.midCap=!!(window.__COURSE&&window.__COURSE.presets.mid&&window.__COURSE.presets.mid.cap);if(window.__COURSE&&window.__COURSE.presets.mid&&window.__COURSE.presets.mid.mix)hidCtl.mix=window.__COURSE.presets.mid.mix.slice();}', count=1)
rep('else if(p.get("preset")==="final"){state.units=[5,6,7,8];touched=true;}',
    'else if(p.get("preset")==="final"){state.units=(window.__COURSE&&window.__COURSE.presets.final)?window.__COURSE.presets.final.units.slice():[];touched=true;state.midCap=false;state.finalCap=!!(window.__COURSE&&window.__COURSE.presets.final&&window.__COURSE.presets.final.cap);if(window.__COURSE&&window.__COURSE.presets.final&&window.__COURSE.presets.final.mix)hidCtl.mix=window.__COURSE.presets.final.mix.slice();}', count=1)
# A preset may also carry a level mix (config key: presets.<name>.mix),
# as the Math 3200 standalone's preset buttons set one (mid 20/62/18,
# final 20/60/20). The mix is stashed into hidCtl (settings() reads it
# from there whenever the level inputs are not on the page) and written
# into the level inputs when they are (the teacher bar of a live set).
# Courses whose presets carry no mix are untouched by the guards.
rep('$("presetMid").addEventListener("click",function(){setPreset([1,2,3,4],true);});',
    '(function(){var __pm=$("presetMid");if(!__pm)return;if(window.__COURSE&&window.__COURSE.presets.mid){__pm.addEventListener("click",function(){setPreset(window.__COURSE.presets.mid.units.slice(),!!window.__COURSE.presets.mid.cap);if(window.__COURSE.presets.mid.mix){var __mx=window.__COURSE.presets.mid.mix;hidCtl.mix=__mx.slice();if($("lv1")){$("lv1").value=__mx[0];$("lv2").value=__mx[1];$("lv3").value=__mx[2];}}});}else{__pm.style.display="none";}})();', count=1)
rep('$("presetFinal").addEventListener("click",function(){setPreset([5,6,7,8]);});',
    '(function(){var __pf=$("presetFinal");if(!__pf)return;if(window.__COURSE&&window.__COURSE.presets.final){__pf.addEventListener("click",function(){setPreset(window.__COURSE.presets.final.units.slice(),window.__COURSE.presets.final.cap?"final":undefined);if(window.__COURSE.presets.final.mix){var __mx=window.__COURSE.presets.final.mix;hidCtl.mix=__mx.slice();if($("lv1")){$("lv1").value=__mx[0];$("lv2").value=__mx[1];$("lv3").value=__mx[2];}}});}else{__pf.style.display="none";}})();', count=1)
rep('$("presetAll").addEventListener("click",function(){setPreset([1,2,3,4,5,6,7,8]);});',
    '$("presetAll").addEventListener("click",function(){setPreset(window.__COURSE&&window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number).sort(function(a,b){return a-b;}));});', count=1)
# A mid preset may also carry a faceLabel, parallel to the final
# preset's below: Math 2201's mid button spells out its scope note
# ("Mid-course review (Units 1-4, Radicals to 4.3)") while its face
# scope reads "Mid-course review: Units 1 to 4". Courses without a
# mid faceLabel derive the face scope from the button label,
# unchanged.
rep('else if(u.join(",")==="1,2,3,4")scope="Mid-course review: Units 1 to 4";',
    f'else if(window.__COURSE&&u.join(",")==={MIDKEY})scope=(window.__COURSE.presets.mid.faceLabel||window.__COURSE.presets.mid.label).replace(" (",": ").replace(/\\)$/,"");', count=1)
rep('else if(u.join(",")==="5,6,7,8")scope="Final review: Units 5 to 8";',
    f'else if(window.__COURSE&&u.join(",")==={FINKEY})scope=(window.__COURSE.presets.final.faceLabel||window.__COURSE.presets.final.label).replace(" (",": ").replace(/\\)$/,"");', count=1)
# The chassis pool line ends with a scope note: the finalNote clause
# (a note shown for the final scope) and, appended here, a midNote
# clause: a course whose mid scope caps its pool (config key:
# midNote, with presets.mid.cap) shows its note while the cap is on,
# exactly where the chassis showed Math 2201's note. Courses without
# a midNote evaluate the clause to "", unchanged.
rep('+(state.midCap?" Mid-course scope: Unit 4 stops at Section 4.3, so the Radical Equations questions are held out.":"")',
    f'+(window.__COURSE&&window.__COURSE.finalNote&&state.units.slice().sort(function(a,b){{return a-b;}}).join()==={FINKEY}?" "+window.__COURSE.finalNote:"")+(window.__COURSE&&window.__COURSE.midNote&&state.midCap?" "+window.__COURSE.midNote:"")', count=1)
rep('(s.units.slice().sort(function(a,b){return a-b;}).join()==="1,2")',
    f'(s.units.slice().sort(function(a,b){{return a-b;}}).join()===(window.__COURSE?{MIDKEY}:""))', count=2)

# ---------- single-unit-only exam courses (config key: exam.singleOnly) ----------
# Math 3202's tests are built one unit at a time; its standalone
# startExam refuses a multi-unit selection up front with guidance
# toward a practice sheet. A course setting exam.singleOnly gets the
# same refusal, with the standalone's exact wording, before any
# composing happens (its composer also returns null for multi-unit
# selections). Courses without the key are untouched by the guard.
rep("  var pkOn=tPkOn();\n  var ex=withSeed(_sd,function(){return composeExam(s.units,s.inds,pkOn);});",
    "  var pkOn=tPkOn();\n  if(window.__COURSE&&window.__COURSE.exam&&window.__COURSE.exam.singleOnly&&s.units.length!==1){$(\"session\").innerHTML='<div class=\"card\"><p>'+(s.units.length?\"Practice tests are built one unit at a time, like the unit tests in the course. Choose exactly one unit above, then make the practice test again. To practise across several units, make a practice sheet instead.\":\"Choose one unit above, then make the practice test.\")+'</p></div>';return;}\n  var ex=withSeed(_sd,function(){return composeExam(s.units,s.inds,pkOn);});", count=1)

# ---------- short-paper check for pairCr courses ----------
# The chassis examShortNow judges a single-unit paper against the
# senior pattern (SR under 11 or CR under 14 means short). A pairCr
# course's unit test is smaller by design (Math 3202: 8 selected
# response and a per-unit constructed-response target), so every one
# of its good papers would be flagged short. Under pairCr the check
# reads the course's own targets, mirroring the standalone's
# examShortNow (its line 6391: SR under 8, or CR under the unit's
# UNIT_CR_TARGET). Courses without pairCr take the legacy branch
# unchanged. A trioCr course (Math 2202) takes the same branch: it
# has no per-unit targets, so ct2 falls to unitTest.cr (8) and the
# selected-response threshold to unitTest.sr (10), which is exactly
# its standalone's examShortNow (SR under 10, or CR under 8). A
# sextetCr course (Math 1202) takes the same branch on the same
# terms: ct2 falls to unitTest.cr (15) and the threshold to
# unitTest.sr (15), exactly its standalone's examShortNow (its
# line 5862: SR under 15, or CR under 15).
rep('function examShortNow(ex){var t=examLive(ex);if(ex.single)return (t.sr<11||t.cr<14);',
    'function examShortNow(ex){var t=examLive(ex);if(ex.single){var ut2=window.__COURSE&&window.__COURSE.unitTest;if(ut2&&(ut2.pairCr||ut2.trioCr||ut2.sextetCr)){var it2=ex.srItems[0]||ex.crItems[0];var ct2=(it2&&ut2.perUnitCr&&ut2.perUnitCr[it2.q._entry.unit])||ut2.cr||7;return (t.sr<(ut2.sr||8)||t.cr<ct2);}return (t.sr<11||t.cr<14);}', count=1)

# ---------- short-paper check for fallback-total courses ----------
# A course whose exam.fallback carries a paper total (the junior
# pooled family: Math 9's multi-unit paper is 35 marks, selected
# response 18 and constructed response 17) needs its multi-unit
# short check judged against those numbers: the legacy thresholds
# (SR under 30 or CR under 20) would flag every one of its full
# papers short. The junior standalone's examShortNow (its line
# 8045) judges a multi-unit paper at SR under 18 or CR under 17,
# exactly fallback.srCount and fallback.crMarks here. Only a
# course setting fallback.total takes the new branch; no existing
# course's fallback carries a total, so their checks are
# unchanged. The single-unit branch above is untouched (the
# junior standalone judges its unit tests at SR under 11 or CR
# under 14, the legacy values).
# Second remedy (Nov 20, 2026; Math-3201-Midcourse-Shortfall-
# Diagnosis-2026-11-20.md): the multi-unit resolution now mirrors
# composeExam's own. A selection matching a configured exam scope
# (an exam entry carrying a units list, matched on the sorted unit
# key, last match wins, exactly as the composer resolves it) is
# judged against that scope's own srCount / crMarks whenever the
# scope carries the full blueprint triple (total, srCount,
# crMarks); Science 1206's mid and final papers (20 SR / 20 CR)
# were previously judged against its pooled fallback (30 SR) and
# flagged short on every exact paper. A scope without the full
# triple (Chemistry 2202's mid carries perUnit only) falls through
# to the chain below, unchanged. In the fallback branch, a
# configured crMarks is now read with a typeof check instead of
# (crMarks || 20), so Biology 2201's configured crMarks of 0 (a
# 40-question all-selected-response exam) is honoured rather than
# read as a 20-mark constructed-response floor; an absent crMarks
# still defaults to 20, and the srCount default is untouched. The
# legacy generic tail (the "3,4" branch and the 30 / 20 floor)
# still governs only selections no configured scope or totalled
# fallback claims.
rep('return u==="3,4"?(t.sr<11||t.cr<14):(t.sr<30||t.cr<20);}',
    'var ex2=window.__COURSE&&window.__COURSE.exam;var sc2=null;if(ex2){Object.keys(ex2).forEach(function(nm2){var scx=ex2[nm2];if(scx&&scx.units&&scx.units.slice().sort(function(a,b){return a-b;}).join()===u)sc2=scx;});}if(sc2&&typeof sc2.total==="number"&&typeof sc2.srCount==="number"&&typeof sc2.crMarks==="number")return (t.sr<sc2.srCount||t.cr<sc2.crMarks);var fb2=window.__COURSE&&window.__COURSE.exam&&window.__COURSE.exam.fallback;if(fb2&&fb2.total)return (t.sr<(fb2.srCount||30)||t.cr<(typeof fb2.crMarks==="number"?fb2.crMarks:20));return u==="3,4"?(t.sr<11||t.cr<14):(t.sr<30||t.cr<20);}', count=1)

# ---------- staged hints (config key: hints) ----------
# The applied courses' standalones (Math 2202 and 3202) give every
# practice question a Hint button revealing two authored stages
# (strategy, then first step) stored on the entry as hint1/hint2;
# the Math 2201 chassis this shell is built from has no such feature,
# so the shell dropped it. Math 2202's bank carries both stages on
# all 194 entries and its face card promises them, so the feature is
# restored here, gated on the course configuration: only a course
# setting hints:true renders the button, the hint box and the face
# card's "a hint, " wording, with the standalone's own showHint,
# markup and CSS. Courses without the key render byte-identical
# practice questions (Math 3202's entries regain their stored hint
# fields through the E change above, but its rendering is unchanged
# until its entry sets the key).
# The Hint button cycles (Jason, Nov 12, 2026, from the junior
# apps' behaviour): clicks advance through the stages the question
# carries (stage 1, then stage 2 when the entry has a second
# stage), and a click past the last stage hides the hint box and
# resets the stage to 0, so the next click starts at stage 1
# again. The shell's first version stopped at the last stage and
# left the hint on screen.
rep('  .exbox{margin:8px 0;padding:10px 12px;border:1px solid #b7c9a8;background:#f6faf2;border-radius:8px;line-height:1.5;}',
    '  .exbox{margin:8px 0;padding:10px 12px;border:1px solid #b7c9a8;background:#f6faf2;border-radius:8px;line-height:1.5;}\n  .hintbox{margin:8px 0;padding:8px 12px;border-left:4px solid #f2b134;background:#fff8e6;color:#1c2b33;border-radius:0 8px 8px 0;line-height:1.5;}', count=1)
rep("    html+='<p><button type=\"button\" data-check=\"'+i+'\">Check</button> <button type=\"button\" class=\"alt\" data-ex=\"'+i+'\">See a worked example</button> <button type=\"button\" class=\"alt\" data-sol=\"'+i+'\">Show worked solution</button></p><div class=\"fb\" id=\"fb'+i+'\"></div><div class=\"exbox\" id=\"ex'+i+'\" hidden></div><div class=\"sol\" id=\"sol'+i+'\"><b>Worked solution:</b> '+stepHTML(q.solution)+'</div>'",
    "    html+='<p><button type=\"button\" data-check=\"'+i+'\">Check</button> '+(window.__COURSE&&window.__COURSE.hints?'<button type=\"button\" class=\"alt\" data-hint=\"'+i+'\">Hint</button> ':'')+'<button type=\"button\" class=\"alt\" data-ex=\"'+i+'\">See a worked example</button> <button type=\"button\" class=\"alt\" data-sol=\"'+i+'\">Show worked solution</button></p><div class=\"fb\" id=\"fb'+i+'\"></div>'+(window.__COURSE&&window.__COURSE.hints?'<div class=\"hintbox\" id=\"hint'+i+'\" hidden></div>':'')+'<div class=\"exbox\" id=\"ex'+i+'\" hidden></div><div class=\"sol\" id=\"sol'+i+'\"><b>Worked solution:</b> '+stepHTML(q.solution)+'</div>'", count=1)
rep('  Array.prototype.forEach.call(box.querySelectorAll("[data-ex]"),function(b){b.addEventListener("click",function(){toggleExample(+b.getAttribute("data-ex"));});});',
    '  Array.prototype.forEach.call(box.querySelectorAll("[data-ex]"),function(b){b.addEventListener("click",function(){toggleExample(+b.getAttribute("data-ex"));});});\n  Array.prototype.forEach.call(box.querySelectorAll("[data-hint]"),function(b){b.addEventListener("click",function(){showHint(+b.getAttribute("data-hint"));});});', count=1)
rep('function dealExample(i,n,prev){',
    'function showHint(i){\n'
    '  var q=current[i];if(!q||!q._entry)return;\n'
    '  var box=$("hint"+i);if(!box)return;\n'
    '  var stage=+(box.dataset.stage||0);\n'
    '  var h1=q._entry.hint1||"",h2=q._entry.hint2||"";\n'
    '  var first=h1?stepHTML(h1):"Look at the worked example for this kind of question, then try the same first move here.";\n'
    '  var last=h2?2:1;\n'
    '  if(stage>=last){box.hidden=true;box.innerHTML="";box.dataset.stage="0";}\n'
    '  else if(stage===0){box.innerHTML="<b>Hint:</b> "+first;box.hidden=false;box.dataset.stage="1";}\n'
    '  else if(stage===1){box.innerHTML="<b>Hint:</b> "+first+(h2?("<br><b>First step:</b> "+stepHTML(h2)):"");box.hidden=false;box.dataset.stage="2";}\n'
    '}\n'
    'function dealExample(i,n,prev){', count=1)
rep('  d="You will get "+n+" practice questions, "+chk+", with a worked example and a full worked solution on every question.";',
    '  d=n+" practice questions, "+chk+". Every question has "+(window.__COURSE&&window.__COURSE.hints?"a hint, ":"")+"a worked example and a full worked solution.";', count=1)

# ---------- junior scoping shell items (rulings, Nov 12, 2026) ----------
# Five behaviours from the junior standalone family land with the
# Math 9 port, under Jason's rulings in the junior scoping report.
# Each is guarded or default-preserving: the senior courses render
# exactly as before except where a ruling says otherwise (the
# feedback display and the solution label flip below are
# deliberately universal).

# Ruling 1: per-answer feedback. When a student checks a multiple
# choice answer and the chosen option carries authored feedback
# (q.fb, populated by the object-aware mcq from the bank's
# {t, fb} option objects), the feedback shows under the verdict
# in the junior standalone's "About your answer" presentation
# (math-9-review/index.html: CSS line 125, markup line 8242,
# check flow line 8322). NOT config-gated: any course whose
# questions carry feedback gets it (the junior courses and the
# applied Math 3202, 2202 and 1202, whose banks carry feedback
# on every option). The senior academic banks carry empty
# feedback strings, so their check flow renders exactly as
# before, and the fbt element added here stays empty for
# numeric and text questions, as the junior's does.
rep('  .fb{margin-top:10px;font-size:.9rem;line-height:1.5;display:none;}',
    '  .fb{margin-top:10px;font-size:.9rem;line-height:1.5;display:none;}\n  .fbtext{margin:6px 0;font-size:.95rem;}', count=1)
rep("<div class=\"fb\" id=\"fb'+i+'\"></div>'+(window.__COURSE&&window.__COURSE.hints?",
    "<div class=\"fb\" id=\"fb'+i+'\"></div><div class=\"fbtext\" id=\"fbt'+i+'\"></div>'+(window.__COURSE&&window.__COURSE.hints?", count=1)
rep("  fb.innerHTML=ok?'<span class=\"ok\">Correct.</span> Nice work.':(checkMode===\"end\"?'<span class=\"notyet\">Not quite.</span> The worked solution is open below.':'<span class=\"notyet\">Not quite.</span> Try again, or open the worked solution.');\n  if(ok)$(\"sol\"+i).classList.remove(\"show\");",
    "  fb.innerHTML=ok?'<span class=\"ok\">Correct.</span> Nice work.':(checkMode===\"end\"?'<span class=\"notyet\">Not quite.</span> The worked solution is open below.':'<span class=\"notyet\">Not quite.</span> Try again, or open the worked solution.');\n  var fbt=$(\"fbt\"+i);if(fbt)fbt.innerHTML=(q.type===\"mc\"&&q.fb&&given!==null&&q.fb[given])?(\"<b>About your answer:</b> \"+stepHTML(q.fb[given])):\"\";\n  if(ok)$(\"sol\"+i).classList.remove(\"show\");", count=1)

# Ruling 2: the worked-solution toggle flips its label, for
# every course, parallel to the worked example's setExLabel:
# "Hide worked solution" while the solution is open. The junior
# standalone's toggleSolution (its line 7518) sets the label
# from the toggle result; here the label goes through
# setSolLabel, mirroring how toggleExample drives setExLabel,
# and the data-sol click handler calls toggleSolution.
# Opening the solution also closes that question's scaffolding
# (Jason, Nov 12, 2026): closeScaffolding hides the hint box and
# resets its stage to 0, and closes the worked example if open
# (box hidden, label back to "See a worked example" through
# setExLabel, the dealt example kept so a manual reopen shows
# the same one, exactly as toggleExample's own close leaves it).
# The rationale: a student who goes for the solution is past the
# hint and example stage. Closing the solution does not reopen
# either one; the student reopens them by hand if wanted.
rep("function setExLabel(i,open){var b=document.querySelector('[data-ex=\"'+i+'\"]');if(b)b.textContent=open?\"Hide worked example\":\"See a worked example\";}",
    "function setExLabel(i,open){var b=document.querySelector('[data-ex=\"'+i+'\"]');if(b)b.textContent=open?\"Hide worked example\":\"See a worked example\";}\nfunction setSolLabel(i,open){var b=document.querySelector('[data-sol=\"'+i+'\"]');if(b)b.textContent=open?\"Hide worked solution\":\"Show worked solution\";}\nfunction closeScaffolding(i){var hb=$(\"hint\"+i);if(hb){hb.hidden=true;hb.innerHTML=\"\";hb.dataset.stage=\"0\";}var xb=$(\"ex\"+i);if(xb&&!xb.hidden){xb.hidden=true;setExLabel(i,false);}}\nfunction toggleSolution(i){var sol=$(\"sol\"+i);if(!sol)return;var open=sol.classList.toggle(\"show\");setSolLabel(i,open);if(open)closeScaffolding(i);}", count=1)
rep("$(\"sol\"+b.getAttribute(\"data-sol\")).classList.toggle(\"show\");",
    "toggleSolution(+b.getAttribute(\"data-sol\"));", count=1)

# Ruling 3 (config key: timerNote): a course may name how long
# its real exam allows. The exam timer bar then reads "Time so
# far: M:SS · The real exam allows <timerNote>. This timer is
# just a guide." (the junior standalone's wording, its line
# 8498), and the Advanced options timer checkbox in the teacher
# bar above composes the same note into its label (the junior's
# checkbox wording, its line 372: "the real exam allows 1 hour
# 30 minutes" for Math 9). Without the key both render exactly
# as before. The rep anchors after the timer string's middle
# dot so it never has to carry the \u00B7 escape itself.
rep(' This timer is just a guide.";',
    ' "+((window.__COURSE&&window.__COURSE.timerNote)?("The real exam allows "+window.__COURSE.timerNote+". This timer is just a guide."):"This timer is just a guide.")+"";', count=1)

# Ruling 4 (config key: sheetWork): the practice sheet header's
# work instruction is a per-course pair of strings, [in the
# space provided, on your own paper]. The junior standalone
# says "work" where the chassis says "workings" (its sheet
# header, line 8534). The fallbacks below are the chassis's
# current strings, so every course without the key is unchanged.
rep("((wsMcF>0||wsCrF>0)?'Show all workings in the space provided.':'Show all workings on your own paper.')",
    "((wsMcF>0||wsCrF>0)?((window.__COURSE&&window.__COURSE.sheetWork&&window.__COURSE.sheetWork[0])||'Show all workings in the space provided.'):((window.__COURSE&&window.__COURSE.sheetWork&&window.__COURSE.sheetWork[1])||'Show all workings on your own paper.'))", count=1)

# ---------- mode-switch reloads must not auto-start a set ----------
# A settings link normally auto-starts its set on arrival (that is what
# shared links are for). The Advanced tools door and its exit carry
# nostart=1 so switching modes only switches modes: the boot dispatch
# applies the settings to the builder and stops there. A set already
# on screen is the one exception, and it is not an auto-start: it is
# the same set carried across the switch (see the next section).
rep('else if(urlTouched&&(new URLSearchParams(location.search).get("unit")',
    'else if(urlTouched&&new URLSearchParams(location.search).get("nostart")!=="1"&&(new URLSearchParams(location.search).get("unit")', count=1)

# ---------- mode-switch reloads carry the live set across ----------
# Jason's report (Nov 12, 2026, from Math 1201): toggling Advanced
# tools preserved the builder settings and the scroll spot but
# destroyed the practice set on screen, and Start afterwards built
# a new set from the same settings instead of restoring the one
# that was showing. The helpers in snippets/advset.js.txt fix it on
# the app's own exact-set machinery: __saveSpot (wired below with
# the relabel block) calls advSetCapture beside its advReturn
# write, serializing the on-screen set verbatim plus its answer
# state into sessionStorage, and the boot dispatch runs
# advSetRestore ahead of the set-link branch below, rebuilding the
# same set in the same view (online, sheet or exam) with its state
# back. With no set on screen the capture stores nothing and the
# switch behaves exactly as before. The dispatch anchor is the
# chassis's set-link branch head; the restore branch is prepended
# to it, leaving the set-link and settings branches untouched.
advset = (ROOT / "snippets" / "advset.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('function tRebuildFromURL(){', advset + '\nfunction tRebuildFromURL(){', count=1)

# ---------- printed set codes and print hygiene (Nov 18, 2026) ----------
# The StudyMate pivot build: the printed set codes module
# (snippets/printcode.js.txt: CODE_REGISTRY config, the sheet
# registry fetch, minting, the QR encoder hook and tPrintCodeBlock)
# is inserted ahead of tSetValue, which it calls. The code block
# styles ride the sheet CSS beside .nameline. Print hygiene: the
# audit found item keep-together (.pq and .solp page-break-inside)
# already in the print block, no per-question Answer line after
# printed multiple choice choices in either render, and figures
# already at the left margin; the missing piece was a part header
# ending a page, so the print block gains a keep-with-next rule for
# print headings and an explicit left alignment for figures.
printcode = (ROOT / "snippets" / "printcode.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('function tSetValue(){', printcode + '\nfunction tSetValue(){', count=1)
rep('  .nameline{display:flex;gap:30px;font-size:.95rem;margin-bottom:14px;}',
    '  .nameline{display:flex;gap:30px;font-size:.95rem;margin-bottom:14px;}\n'
    '  .codebox{float:right;text-align:center;width:54mm;margin:0 0 4mm 5mm;padding:2mm;background:#fff;}\n'
    '  .codebox .codelabel{font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:#555;}\n'
    '  .codebox .code{font-size:1.35rem;font-weight:700;letter-spacing:2px;}\n'
    '  .codebox .code a{color:inherit;text-decoration:none;}\n'
    '  .codebox .qr{display:block;background:#fff;padding:2mm;}\n'
    '  .codebox .qr svg{width:46mm;height:46mm;display:block;margin:0 auto;}\n'
    '  .codebox .codehint{font-size:.78rem;color:#444;line-height:1.35;margin-top:4px;}\n'
    '  .codeteach{margin:0 0 12px;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:#f4f7fb;font-size:.95rem;}', count=1)
rep('    .pq{page-break-inside:avoid;margin-bottom:14px;}\n'
    '    .solp{page-break-inside:avoid;}',
    '    .pq{page-break-inside:avoid;margin-bottom:14px;}\n'
    '    .solp{page-break-inside:avoid;}\n'
    '    #printArea h1,#printArea h2{page-break-after:avoid;break-after:avoid;}\n'
    '    #printArea .fig{text-align:left;}', count=1)
# The seed help line gains its clarifying sentence (students never
# type the seed word); the French static table in
# snippets/fr-static.js.txt carries the matching new key.
rep('<p class="hint">Set a seed, then use Copy link below: every student who opens the link gets the exact same questions in the same order. Leave it blank and each student gets a fresh set.</p>',
    '<p class="hint">Set a seed, then use Copy link below: every student who opens the link gets the exact same questions in the same order. Leave it blank and each student gets a fresh set. Students never type the seed word; it only shapes the link the teacher copies.</p>', count=1)
# The print panel gains the set code toggle beside the answer key
# toggle, default on, riding settings and settings links the same
# way (scode=0 when off).
rep('        <label><input type="checkbox" id="keyChk" checked> Include answer key</label>',
    '        <label><input type="checkbox" id="keyChk" checked> Include answer key</label>\n'
    '        <label><input type="checkbox" id="codeChk" checked> Include set code and QR</label>', count=1)
rep('    wantKey:!($("keyChk")&&$("keyChk").checked===false),',
    '    wantKey:!($("keyChk")&&$("keyChk").checked===false),\n'
    '    wantCode:!($("codeChk")&&$("codeChk").checked===false),', count=1)
rep('  if(!s.wantKey)p.set("key","0");',
    '  if(!s.wantKey)p.set("key","0");\n'
    '  if(!s.wantCode)p.set("scode","0");', count=1)
rep('  if(p.get("key")==="0")$("keyChk").checked=false;',
    '  if(p.get("key")==="0")$("keyChk").checked=false;\n'
    '  if(p.get("scode")==="0"&&$("codeChk"))$("codeChk").checked=false;', count=1)
# The code block opens the first page of the exam paper and of the
# practice sheet, ahead of the brand and the name line, so the
# floated block sits at the very top right and the header, the
# title and the first questions all wrap beside it (Jason's
# direction, Nov 18, 2026, matching the StudyMate pack pages; the
# first version inserted the block after the name line, ahead of
# the title only). The QR code prints at 46 mm: a full exam set
# encodes to QR version 28 at error correction level M (129 modules
# across), which at the old 29 mm gave 0.22 mm modules and would
# not scan; 46 mm gives 0.36 mm modules, and the white padding
# around the symbol (the .qr span and the box) guarantees the
# quiet zone the encoder does not draw (it builds with margin 0).
# Each render passes its view ("exam" or "sheet"): the block
# freezes the printed set itself and must not depend on the
# Advanced tools context, which ordinary print runs do not have
# (fix, Nov 18, 2026; see printcode.js.txt). The anchors are the
# chassis header lines, which still begin with the name line at
# this point in the build; the sheetbrand rep further down
# prepends the brand div inside the same string, after the block.
rep("var paper='<div class=\"nameline\">",
    "var paper=tPrintCodeBlock(\"exam\")+'<div class=\"nameline\">", count=1)
rep("var html='<div class=\"nameline\">",
    "var html=tPrintCodeBlock(\"sheet\")+'<div class=\"nameline\">", count=1)
# An ordinary (non Advanced tools) sheet or exam freezes for its code
# block where the set is made, at the end of startSheet and startExam,
# after the option shuffle so the frozen slots are the printed ones.
rep('  if(!TEACHER&&SHUFFLE_OPTS)sheetState.items=sheetState.items.map(shufQ);\n  renderSheet();',
    '  if(!TEACHER&&SHUFFLE_OPTS)sheetState.items=sheetState.items.map(shufQ);\n  tPrintFreezeStart("sheet");\n  renderSheet();', count=1)
rep('  if(!TEACHER&&SHUFFLE_OPTS){ex.srItems.forEach(function(it){it.q=shufQ(it.q);});ex.crItems.forEach(function(it){it.q=shufQ(it.q);});}\n  renderExam();',
    '  if(!TEACHER&&SHUFFLE_OPTS){ex.srItems.forEach(function(it){it.q=shufQ(it.q);});ex.crItems.forEach(function(it){it.q=shufQ(it.q);});}\n  tPrintFreezeStart("exam");\n  renderExam();', count=1)
# Set file names (Nov 18, 2026, Jason's addition): a rendered sheet
# or exam names its files (course, kind, scope, and the set code
# when one was minted for this exact set) through document.title,
# which the print dialog suggests for Save as PDF, and through the
# Word download name, recomputed at download time. The title is
# applied at the end of each sheet and exam render and restored
# when an online set starts or a sheet or exam start begins, so
# the picker and practice views keep the course title.
rep('function startOnline(){\n  stopExamTimer();',
    'function startOnline(){\n  tRestoreTitle();\n  stopExamTimer();', count=1)
rep('function startSheet(){\n  stopExamTimer();',
    'function startSheet(){\n  tRestoreTitle();\n  stopExamTimer();', count=1)
rep('function startExam(){\n  stopExamTimer();',
    'function startExam(){\n  tRestoreTitle();\n  stopExamTimer();', count=1)
rep('  $("printBtn").addEventListener("click",function(){$("printArea").innerHTML=$("sheetPrev").innerHTML;window.print();});',
    '  $("printBtn").addEventListener("click",function(){$("printArea").innerHTML=$("sheetPrev").innerHTML;window.print();});\n'
    '  tApplySetTitle("sheet");', count=1)
rep('  $("printKeyBtn").addEventListener("click",function(){var pp=previewParts();if(pp){$("printArea").innerHTML=pp.key;}else{$("printArea").innerHTML=key;typesetMath($("printArea"));}window.print();});',
    '  $("printKeyBtn").addEventListener("click",function(){var pp=previewParts();if(pp){$("printArea").innerHTML=pp.key;}else{$("printArea").innerHTML=key;typesetMath($("printArea"));}window.print();});\n'
    '  tApplySetTitle(single?"test":"exam");', count=1)
rep('function downloadWordFile(statusEl){\n  var prev=$("sheetPrev");\n  if(!prev)return;',
    'function downloadWordFile(statusEl){\n  var prev=$("sheetPrev");\n  if(!prev)return;\n'
    '  var fn=tSetFileName();if(fn)wordName=fn+".docx";', count=1)
rep('if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){',
    'if(advSetRestore()){\n'
    '  /* A set carried across an Advanced tools switch was restored\n'
    '     verbatim, with its answer state: the switch changed nothing\n'
    '     but the mode. */\n'
    '}\n'
    'else if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){', count=1)
# Set-link landing scroll (Nov 25, 2026): the practice branch of
# tRebuildFromURL scrolls the opened set into view, but the sheet and
# exam branches rendered the paper below the builder card and left
# the page at the top, where the builder's Start button deals a
# brand-new set. Jason hit exactly that from a printed practice
# test's PDF link: the link carried the right set, but what he saw
# and pressed was Start, and the new set replaced the printed one.
# Mirror the practice branch's scroll in both branches so a set
# opening lands on the set itself.
rep('    renderExam();\n    return true;\n  }\n  if(view==="s"){',
    '    renderExam();\n    var _sbE=$("session");if(_sbE)_sbE.scrollIntoView({behavior:scrollBehavior()});\n    return true;\n  }\n  if(view==="s"){', count=1)
rep('    renderSheet();\n    return true;\n  }\n  return false;\n}',
    '    renderSheet();\n    var _sbS=$("session");if(_sbS)_sbS.scrollIntoView({behavior:scrollBehavior()});\n    return true;\n  }\n  return false;\n}', count=1)
# Code entry routing (Nov 18, 2026, Jason's ruling: one code, one
# behaviour): a set link carrying via=code or via=qr opens the
# practice view of the set even when its set value names the sheet
# or the exam; tRebuildFromURL diverts to tCodePracticeFromSet
# (in printcode.js.txt) ahead of its view branches. A seed-derived
# code lands through the settings dispatch with its print mode
# moved aside to tmode, so it draws as practice on its own. One
# teacher bar call after the whole boot dispatch covers every
# landing (set-valued, seeded, or a carried-across restore); the
# bar itself (also in printcode.js.txt) no-ops unless the arrival
# really was by code and a practice set is on screen. The anchor
# keeps the else{startOnline();} substring intact: the boot guard
# section below indexes on it.
rep('  var view=vtag.charAt(0),edited=vtag.indexOf("*")>=0;\n  var s=settings();\n  if(view==="p"){',
    '  var view=vtag.charAt(0),edited=vtag.indexOf("*")>=0;\n  var s=settings();\n  if(tCodeVia()&&view!=="p")return tCodePracticeFromSet(view,salt,body,edited,s);\n  if(view==="p"){', count=1)
# (The bar call itself is added with the resume reps further down:
# that section rewrites this same dispatch tail, so the call can
# only be anchored after its rewrite, on the final text.)

# ---------- boot guard for picker mode ----------
boot_anchor = '(function(){var __pm=$("presetMid");if(!__pm)return;if(window.__COURSE&&window.__COURSE.presets.mid){__pm.addEventListener("click",function(){setPreset(window.__COURSE.presets.mid.units.slice(),!!window.__COURSE.presets.mid.cap);if(window.__COURSE.presets.mid.mix){var __mx=window.__COURSE.presets.mid.mix;hidCtl.mix=__mx.slice();if($("lv1")){$("lv1").value=__mx[0];$("lv2").value=__mx[1];$("lv3").value=__mx[2];}}});}else{__pm.style.display="none";}})();'
bs2 = html.index(boot_anchor)
# Ruling 5 (config key: longName): a course may carry a long
# name for the two student-facing course-name spots, the face
# card heading and the subtitle's course name (Math 9: the
# junior standalone heads its face card "Mathematics 9 Review"
# and subtitles "Fresh practice questions for Mathematics 9,
# ...", its lines 249 and 244). The header title and the
# document title keep shortName, matching the standalone (its
# <title> is "Math 9 Review: Practice Question Bank"). Courses
# without the key fall back to shortName in both spots.
relabel = ('if(window.__COURSE){var __c=window.__COURSE;'
           'var __e=document.getElementById("appTitle");if(__e)__e.textContent=__c.shortName+" Review";'
           'var __e2=document.getElementById("appSubName");if(__e2)__e2.textContent=(__c.longName||__c.shortName);'
           'var __e3=document.getElementById("faceTitle");if(__e3)__e3.textContent=(__c.longName||__c.shortName)+" Review";'
           'var __e4=document.getElementById("presetMid");if(__e4&&__c.presets.mid)__e4.textContent=__c.presets.mid.label;'
           'var __e5=document.getElementById("presetFinal");if(__e5&&__c.presets.final)__e5.textContent=__c.presets.final.label;}\n'
           'function __saveSpot(){try{var o=[];Array.prototype.forEach.call(document.querySelectorAll("details[open]"),function(d){if(d.id)o.push(d.id);});sessionStorage.setItem("advReturn",JSON.stringify({y:window.scrollY||0,open:o}));}catch(e){}try{if(typeof advSetCapture==="function")advSetCapture();}catch(e){}}'
           'var __adv=document.getElementById("advToolsBtn");'
           'if(__adv){if(new URLSearchParams(location.search).get("teacher")==="1"){__adv.hidden=true;}'
           'else{__adv.hidden=false;__adv.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();__saveSpot();var u=settingsToURL();location.href=u+(u.indexOf("?")>=0?"&":"?")+"teacher=1&nostart=1";});}}'
           'var __off=document.getElementById("advToolsOff");'
           'if(__off){__off.addEventListener("click",function(e){e.preventDefault();__saveSpot();var u=settingsToURL();location.href=u+(u.indexOf("?")>=0?"&":"?")+"nostart=1";});}'
           'try{var __ret=sessionStorage.getItem("advReturn");if(__ret){sessionStorage.removeItem("advReturn");var __rj=JSON.parse(__ret);window.addEventListener("load",function(){setTimeout(function(){(__rj.open||[]).forEach(function(id){var d=document.getElementById(id);if(d)d.open=true;});window.scrollTo(0,__rj.y||0);},80);});}}catch(e){}\n')
html = html[:bs2] + 'if(!window.__NOCOURSE){\n' + relabel + html[bs2:]
tail_anchor = html.index('else{startOnline();}', bs2)
close_pos = html.index('</script>', tail_anchor)
html = html[:close_pos] + '}\n' + html[close_pos:]

# ---------- picker behaviour (runs last; the builder never boots) ----------
picker_script = ('<script>\n'
                 '/* Course picker: shown only when no (or an unknown) course\n'
                 '   was requested. The main script\'s boot sequence is\n'
                 '   guarded by window.__NOCOURSE, so the builder stays off.\n'
                 '   Courses are grouped by subject area (config key: subject)\n'
                 '   in a fixed order: Mathematics first, then Science (the\n'
                 '   chemistry and physics courses carry subject "Science"),\n'
                 '   then Mathématiques; any other subject follows in\n'
                 '   alphabetical order. Inside a group: highest grade first\n'
                 '   (config key: grade), then by course number. Two filter\n'
                 '   rows (Subject, Grade) narrow the list live; the plain\n'
                 '   grouped list is the default view. An entry with\n'
                 '   listed:false is fully ported and testable by its direct\n'
                 '   ?course= link but stays out of the picker until it\n'
                 '   passes (Jason, Nov 12, 2026). */\n'
                 'if(window.__NOCOURSE){(function(){\n'
                 '  var app=document.getElementById("app");if(app)app.style.display="none";\n'
                 '  var pk=document.getElementById("coursePicker");if(!pk)return;\n'
                 '  var list=document.getElementById("courseList");if(!list)return;\n'
                 '  /* Home page language (Nov 18, 2026): an EN/FR toggle beside the\n'
                 '     theme toggle, at Jason\'s direction after the set code card\n'
                 '     shipped with its strings stacked in both languages. The picker\n'
                 '     is the only surface with its own language state: the choice\n'
                 '     persists on this device (localStorage key app-lang-v1), the\n'
                 '     first visit defaults from the browser language, and it governs\n'
                 '     the home page only. Entering a course applies that course\'s\n'
                 '     language exactly as before (FR9 and L9 are untouched); coming\n'
                 '     back here restores this choice. window.__PKFR lets the set\n'
                 '     code box script below word its messages in the active\n'
                 '     language. */\n'
                 '  var pkLang=null;\n'
                 '  try{pkLang=window.localStorage.getItem("app-lang-v1");}catch(e){}\n'
                 '  if(pkLang!=="fr"&&pkLang!=="en"){var bl=((navigator.languages&&navigator.languages[0])||navigator.language||"en").toLowerCase();pkLang=bl.indexOf("fr")===0?"fr":"en";}\n'
                 '  window.__PKFR=(pkLang==="fr");\n'
                 '  function PK9(en,fr){return pkLang==="fr"?fr:en;}\n'
                 '  var pkI18n=[];\n'
                 '  function pkReg(el,en,fr){pkI18n.push({el:el,en:en,fr:fr});}\n'
                 '  var style=document.createElement("style");\n'
                 '  style.textContent=".pkrow{margin:0 0 8px}.pkLab{display:inline-block;min-width:64px;font-weight:600}.pkchip{margin:0 4px 4px 0}.pkchip[aria-pressed=\'true\']{background:#1f4e79;border-color:#1f4e79;color:#fff}.pklogo{height:54px;width:auto;display:block;margin:0 0 16px}.pklogo-d{display:none}html[data-a11y-theme=\'dark\'] .pklogo-l{display:none}html[data-a11y-theme=\'dark\'] .pklogo-d{display:block}.pktag{font-size:17px}.pkheadrow{display:flex;align-items:center;justify-content:space-between;gap:12px}.pkheadright{display:flex;align-items:center;gap:14px}.pkwn{font-size:.85rem;color:#1f4e79;text-decoration:none}.pkwn:hover{text-decoration:underline}.pkprivacy{font-size:.8rem;opacity:.78;margin:6px 0 0}html[data-a11y-theme=\'dark\'] .pkwn{color:#5eead4}.pkfaq details{margin:0 0 6px}.pkfaq summary{cursor:pointer;font-weight:600;padding:4px 0}.pkfaq p{margin:4px 0 10px}.pkfaq ol{margin:4px 0 10px;padding-left:22px}.pkfaq li{margin:0 0 4px}.pkthemebtn{flex:none;font:inherit;font-size:.85rem;padding:5px 14px;border-radius:999px;border:1px solid #1f4e79;background:transparent;color:#1f4e79;cursor:pointer}html[data-a11y-theme=\'dark\'] .pkthemebtn{background:#5eead4;border-color:#5eead4;color:#0e1418}html[data-a11y-theme=\'dark\'] .pkchip[aria-pressed=\'true\']{background:#1f4e79;border-color:#5eead4;color:#fff}.pkcodeform{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.pkcodeform input{font-size:1.1rem;letter-spacing:3px;text-transform:uppercase;padding:7px 10px;max-width:210px;border:1px solid #d8d2c4;border-radius:6px;background:transparent;color:inherit}.pkcodeform button.open{background:#0f766e;color:#fff;border:none;padding:8px 16px;border-radius:999px;font-size:.9rem;cursor:pointer}.pkcodeform button.open:hover{text-decoration:underline}#pkCodeMsg{margin:6px 0 0;min-height:1em}";\n'
                 '  pk.appendChild(style);\n'
                 '  var pkThemeBtn=document.getElementById("pkTheme");\n'
                 '  if(pkThemeBtn){var pkSyncTheme=function(){pkThemeBtn.textContent=document.documentElement.getAttribute("data-a11y-theme")==="dark"?PK9("Light mode","Mode clair"):PK9("Dark mode","Mode sombre");};pkSyncTheme();pkThemeBtn.addEventListener("click",function(){var dark=document.documentElement.getAttribute("data-a11y-theme")==="dark";if(dark){document.documentElement.removeAttribute("data-a11y-theme");}else{document.documentElement.setAttribute("data-a11y-theme","dark");}try{var st=window.localStorage;var g={};var raw=st.getItem("app-a11y-v1");if(raw){g=JSON.parse(raw)||{};}g.theme=dark?"light":"dark";st.setItem("app-a11y-v1",JSON.stringify(g));}catch(e){}pkSyncTheme();});}\n'
                 '  var pkFaqEl=document.getElementById("pkFaq");\n'
                 '  var PK_FAQ_EN=pkFaqEl?pkFaqEl.innerHTML:"";\n'
                 '  var PK_FAQ_FR=' + FAQ_FR_JS + ';\n'
                 '  function pkApplyLang(){\n'
                 '    window.__PKFR=(pkLang==="fr");\n'
                 '    document.documentElement.lang=pkLang;\n'
                 '    var t;\n'
                 '    if(t=document.getElementById("pkTag"))t.textContent=PK9("Online or Printable Practice Exercises","Exercices de pratique en ligne ou à imprimer");\n'
                 '    if(t=document.getElementById("pkWhatsNew"))t.textContent=PK9("What\'s new","Nouveautés");\n'
                 '    if(t=document.getElementById("pkPrivacy"))t.textContent=PK9("Anonymous usage counts help us see which courses and features are used. No student information is collected.","Des comptes d\'utilisation anonymes nous aident à voir quels cours et quelles fonctions sont utilisés. Aucun renseignement sur les élèves n\'est recueilli.");\n'
                 '    if(t=document.getElementById("pkChoose"))t.textContent=PK9("Choose your course","Choisissez votre cours");\n'
                 '    if(t=document.getElementById("pkCodeHead"))t.textContent=PK9("Have a code from a printed sheet?","Vous avez un code d’une feuille imprimée ?");\n'
                 '    if(t=document.getElementById("pkCodePrompt"))t.textContent=PK9("Type the six-character code from the top of a printed set to open that exact set here.","Tapez le code de six caractères en haut d’un ensemble imprimé pour ouvrir exactement cet ensemble ici.");\n'
                 '    if(t=document.getElementById("pkCodeBtn"))t.textContent=PK9("Open set","Ouvrir l’ensemble");\n'
                 '    var inp=document.getElementById("pkCodeIn");if(inp)inp.setAttribute("aria-label",PK9("Set code","Code de l’ensemble"));\n'
                 '    var fq=document.getElementById("pkFaq");if(fq)fq.innerHTML=(pkLang==="fr")?PK_FAQ_FR:PK_FAQ_EN;\n'
                 '    pkI18n.forEach(function(x){x.el.textContent=PK9(x.en,x.fr);});\n'
                 '    var lb=document.getElementById("pkLang");if(lb)lb.textContent=(pkLang==="fr")?"English":"Français";\n'
                 '    if(typeof pkSyncTheme==="function")pkSyncTheme();\n'
                 '  }\n'
                 '  var pkLangBtn=document.getElementById("pkLang");\n'
                 '  if(pkLangBtn){pkLangBtn.addEventListener("click",function(){pkLang=(pkLang==="fr")?"en":"fr";try{window.localStorage.setItem("app-lang-v1",pkLang);}catch(e){}pkApplyLang();});}\n'
                 '  var groups={};\n'
                 '  Object.keys(window.COURSES||{}).forEach(function(id){\n'
                 '    var c=window.COURSES[id];if(c.listed===false)return;\n'
                 '    var s=c.subject||"Other";\n'
                 '    (groups[s]=groups[s]||[]).push([id,c]);\n'
                 '  });\n'
                 '  var ORDER=["Mathematics","Science","Mathématiques"];\n'
                 '  var subjects=Object.keys(groups).sort(function(a,b){var ia=ORDER.indexOf(a),ib=ORDER.indexOf(b);if(ia<0)ia=ORDER.length;if(ib<0)ib=ORDER.length;return (ia-ib)||(a<b?-1:(a>b?1:0));});\n'
                 '  function cnum(c){var m=String(c.shortName||"").match(/\\d+/);return m?parseInt(m[0],10):0;}\n'
                 '  var grades=[];\n'
                 '  subjects.forEach(function(s){groups[s].forEach(function(p){var g=p[1].grade||0;if(grades.indexOf(g)<0)grades.push(g);});});\n'
                 '  grades.sort(function(a,b){return b-a;});\n'
                 '  var fSubj="All",fGrade="All",chipBtns=[];\n'
                 '  function mkRow(en,fr){var r=document.createElement("div");r.className="pkrow";var l=document.createElement("span");l.className="pkLab";l.textContent=en;pkReg(l,en,fr);r.appendChild(l);return r;}\n'
                 '  function syncChips(){chipBtns.forEach(function(x){x.b.setAttribute("aria-pressed",((x.kind==="s"?fSubj:fGrade)===x.val)?"true":"false");});}\n'
                 '  function mkChip(row,en,fr,val,kind){var b=document.createElement("button");b.type="button";b.className="alt pkchip";b.textContent=en;pkReg(b,en,fr);b.setAttribute("aria-pressed",((kind==="s"?fSubj:fGrade)===val)?"true":"false");b.addEventListener("click",function(){if(kind==="s")fSubj=val;else fGrade=val;syncChips();applyFilter();});row.appendChild(b);chipBtns.push({b:b,kind:kind,val:val});}\n'
                 '  var chips=document.createElement("div");chips.id="pkChips";\n'
                 '  var rowS=mkRow("Subject:","Matière :"),rowG=mkRow("Grade:","Niveau :");\n'
                 '  mkChip(rowS,"All","Toutes","All","s");subjects.forEach(function(s){mkChip(rowS,s,s,s,"s");});\n'
                 '  mkChip(rowG,"All","Tous","All","g");grades.forEach(function(g){mkChip(rowG,"Grade "+g,g+"e année",String(g),"g");});\n'
                 '  chips.appendChild(rowS);chips.appendChild(rowG);list.parentNode.insertBefore(chips,list);\n'
                 '  var rendered=[];\n'
                 '  subjects.forEach(function(s){\n'
                 '    var h=document.createElement("h3");h.textContent=s;list.appendChild(h);\n'
                 '    var row=document.createElement("div");row.className="presetrow";list.appendChild(row);\n'
                 '    var btns=[];\n'
                 '    groups[s].sort(function(a,b){return (b[1].grade||0)-(a[1].grade||0)||(cnum(a[1])-cnum(b[1]))||(a[1].shortName<b[1].shortName?-1:1);}).forEach(function(pair){\n'
                 '      var id=pair[0],c=pair[1];\n'
                 '      var b=document.createElement("button");\n'
                 '      b.type="button";b.className="alt";b.textContent=c.shortName;\n'
                 '      b.addEventListener("click",function(){location.search="?course="+encodeURIComponent(id);});\n'
                 '      row.appendChild(b);btns.push({b:b,grade:c.grade||0});\n'
                 '    });\n'
                 '    rendered.push({s:s,h:h,row:row,btns:btns});\n'
                 '  });\n'
                 '  var none=document.createElement("p");none.textContent="No courses match that combination.";pkReg(none,"No courses match that combination.","Aucun cours ne correspond à cette combinaison.");none.hidden=true;list.appendChild(none);\n'
                 '  function applyFilter(){\n'
                 '    var any=false;\n'
                 '    rendered.forEach(function(g){\n'
                 '      var vis=0;\n'
                 '      g.btns.forEach(function(x){var show=(fSubj==="All"||g.s===fSubj)&&(fGrade==="All"||String(x.grade)===fGrade);x.b.style.display=show?"":"none";if(show)vis++;});\n'
                 '      g.h.style.display=vis?"":"none";g.row.style.display=vis?"":"none";if(vis)any=true;\n'
                 '    });\n'
                 '    none.hidden=any;\n'
                 '  }\n'
                 '  applyFilter();\n'
                 '  pkApplyLang();\n'
                 '  pk.hidden=false;\n'
                 '})();\n'
                 '}\n'
                 '</script>\n')

codebox_script = ('<script>\n'
                  '/* Set code box (moved to the Review Apps home page on\n'
                  '   Nov 18, 2026, at Jason\'s direction, as part of the\n'
                  '   StudyMate pivot: one code box, one code format, one\n'
                  '   registry pair). A code is six characters from the\n'
                  '   unambiguous pack alphabet; the static registry in\n'
                  '   pack-codes.js (generated by the pack composer) maps\n'
                  '   a pack code to its full set parameters, and the box\n'
                  '   navigates to the app root in this directory with\n'
                  '   those parameters, so the student lands on the exact\n'
                  '   printed set. Code entry always lands on the online\n'
                  '   practice view of the set (Nov 18, 2026, Jason\'s\n'
                  '   ruling: one code, one behaviour): openSet marks\n'
                  '   the navigation via=code and sets the print mode\n'
                  '   aside (a set value keeps its frozen set; a seed\n'
                  '   address moves its mode to tmode), and the course\n'
                  '   side honours the flag in tRebuildFromURL and the\n'
                  '   settings dispatch, with the teacher route one\n'
                  '   click deep on the practice view itself. Teacher-minted codes resolve through\n'
                  '   the living sheet registry: the shell\'s\n'
                  '   fetchSheetCodes (see the printed set codes section\n'
                  '   of the main script) reads it once per session. A\n'
                  '   snapshot of that registry, code-registry.json in\n'
                  '   this repo, is checked first through\n'
                  '   fetchSnapshotCodes (refreshed from the sheet every\n'
                  '   few minutes by the registry sync workflow), and\n'
                  '   the sheet itself is read only for a code too fresh\n'
                  '   to be in the snapshot yet. If the sheet cannot be\n'
                  '   read, a teacher code is called unavailable rather\n'
                  '   than wrong. Codes are\n'
                  '   case-insensitive and may be typed with or without\n'
                  '   the space. History: the box launched on the picker\n'
                  '   on Nov 16, 2026, moved to the StudyMate page the\n'
                  '   same day for testing, a brief restoration to the\n'
                  '   picker on Nov 17, 2026 was reversed the same day,\n'
                  '   and the approved pivot build of Nov 18, 2026 moved\n'
                  '   it here for good and retired the StudyMate page to\n'
                  '   a redirect. Its strings follow the home page language\n   toggle (window.__PKFR, set by the picker script above);\n   before that toggle they were stacked in both languages. */\n'
                  '(function(){\n'
                  '  var form=document.getElementById("pkCodeForm");\n'
                  '  if(!form)return;\n'
                  '  var input=document.getElementById("pkCodeIn"),msg=document.getElementById("pkCodeMsg");\n'
                  '  function pkMsg(en,fr){return window.__PKFR?fr:en;}\n'
                  '  function openSet(q,teacher){\n'
                  '    try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:teacher?"teacher_code_open":"pack_code_open",event:true});}catch(e){}\n'
                  '    var base=location.pathname.substring(0,location.pathname.lastIndexOf("/")+1);\n'
                  '    var p=new URLSearchParams(q);\n'
                  '    p.set("via","code");\n'
                  '    if(p.get("set")){p.delete("mode");}\n'
                  '    else if(p.get("seed")){var m=p.get("mode");if(m==="sheet"||m==="exam")p.set("tmode",m);p.delete("mode");}\n'
                  '    location.href=base+"?"+p.toString();\n'
                  '  }\n'
                  '  form.addEventListener("submit",function(ev){\n'
                  '    ev.preventDefault();\n'
                  '    var code=(input.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");\n'
                  '    var reg=(typeof window!=="undefined"&&window.PACK_CODES)?window.PACK_CODES:null;\n'
                  '    if(!reg){msg.textContent=pkMsg("Pack codes are not available right now. Pick a course on the Review Apps home page, or scan the QR code on your pack.","Les codes des ensembles imprimés ne sont pas disponibles en ce moment. Choisissez un cours sur la page d’accueil des Review Apps, ou balayez le code QR sur votre ensemble.");return;}\n'
                  '    var hit=reg[code];\n'
                  '    if(hit&&hit.q){openSet(hit.q,false);return;}\n'
                  '    msg.textContent=pkMsg("Checking the teacher code registry\\u2026","V\\u00e9rification du registre des codes des enseignants\\u2026");\n'
                  '    var snapP=(typeof window.fetchSnapshotCodes==="function")?window.fetchSnapshotCodes():Promise.resolve({ok:false,codes:{},rows:0});\n'
                  '    snapP.then(function(snap){\n'
                  '      var sq=snap&&snap.codes?snap.codes[code]:null;\n'
                  '      if(sq){openSet(sq,true);return;}\n'
                  '    var fetched=(typeof window.fetchSheetCodes==="function")?window.fetchSheetCodes():Promise.resolve({ok:false,codes:{},rows:0});\n'
                  '    fetched.then(function(res){\n'
                  '      var tq=res&&res.codes?res.codes[code]:null;\n'
                  '      if(tq){openSet(tq,true);return;}\n'
                  '      if(!res||!res.ok||!res.rows){msg.textContent=pkMsg("That code is not in the printed pack list, and the teacher code registry is not available right now. Try again in a moment, or scan the QR code on your sheet.","Ce code n\\u2019est pas dans la liste des ensembles imprim\\u00e9s, et le registre des codes des enseignants n\\u2019est pas disponible en ce moment. R\\u00e9essayez dans un instant, ou balayez le code QR sur votre feuille.");return;}\n'
                  '      msg.textContent=pkMsg("That code was not recognized. Check the six characters on your pack and try again.","Ce code n’a pas été reconnu. Vérifiez les six caractères sur votre ensemble et réessayez.");\n'
                  '    });\n'
                  '    });\n'
                  '  });\n'
                  '})();\n'
                  '</script>\n')

rep('</body>', picker_script + codebox_script + '</body>', count=1)

# ---------- set code box: on the home page (Nov 18, 2026) ----------
# The set code box lives on the Review Apps home page (the picker
# markup above, the wiring in codebox_script). It launched on the
# picker on Nov 16, 2026, moved to the StudyMate page the same day
# for testing, a brief restoration to the picker on Nov 17, 2026 was
# reversed the same day, and Jason's approved StudyMate pivot build
# of Nov 18, 2026 moved it here for good: pack codes and
# teacher-minted codes share this one box, and studymate.html is now
# a redirect to the home page. tests/gate-pack-codes.js asserts the
# box is present and working on index.html, resolves a known pack
# code and a sheet-registry code, rejects an unknown one, and that
# studymate.html carries the redirect and no pack listing. Since
# the code entry routing change of Nov 18, 2026 it also asserts
# the resolver marks every code family's navigation via=code with
# the print mode set aside, and that code arrivals land on the
# practice view with the teacher route present, opening the same
# frozen set in its teacher view.

# ---------- branding and identifiers (run time, from the active course) ----------
# Nothing course-specific is baked into the shell: every string the chassis
# hardcoded for Math 2201 becomes a run-time read from window.__COURSE, so
# the one built file serves every registered course identically.
SN = '(window.__COURSE?window.__COURSE.shortName:"Course")'
SG = '(window.__COURSE?window.__COURSE.storagePrefix.toUpperCase():"APP")'
SP = '(window.__COURSE?window.__COURSE.storagePrefix:"app")'
AN = '(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps")'
rep('var A11Y_KEY="m2201-a11y-v1";', 'var A11Y_KEY=' + SP + '+"-a11y-v1";', count=1)
rep('store.getItem("m2201-a11y-v1")', 'store.getItem(' + SP + '+"-a11y-v1")', count=1)
rep('(localStorage key m2201-a11y-v1)', '(localStorage key: the course storage prefix plus "-a11y-v1")', count=1)
rep('<h1>Math 2201 Review</h1>', '<h1 id="appTitle">Review Apps</h1>', count=1)
rep('Fresh practice questions for Mathematics 2201, drawn', 'Fresh practice questions for <span id="appSubName">your course</span>, drawn', count=1)
rep('\n  Most questions are generated new every time, so you can practise the same skill again and get a different question.\n  Work online, print a practice sheet, or build a practice exam.', '', count=1)
rep('    <p class="hint">Want different units, a printed sheet or a practice exam? Open "Build your own practice" below.</p>\n', '', count=1)
rep('<h2 style="margin-top:0;">Mathematics 2201 Review</h2>', '<h2 style="margin-top:0;" id="faceTitle">Review Apps</h2>', count=1)
rep('appName:"Math 2201 Review"', 'appName:' + AN, count=1)
rep('"Math 2201 Review - problem report"', AN + '+" - problem report"', count=1)
rep('"Math 2201: Practice Unit Test"', SN + '+": Practice Unit Test"', count=2)
rep('"Math 2201: Practice Exam"', SN + '+": Practice Exam"', count=2)
rep('"Math 2201 Practice Unit Test.docx"', SN + '+" Practice Unit Test.docx"', count=2)
rep('"Math 2201 Practice Exam.docx"', SN + '+" Practice Exam.docx"', count=2)
rep('"Math 2201 Practice Sheet.docx"', SN + '+" Practice Sheet.docx"', count=4)
rep('"Math 2201: Practice Sheet"', SN + '+": Practice Sheet"', count=1)
rep('"Math 2201 for Kahoot.xlsx"', SN + '+" for Kahoot.xlsx"', count=1)
rep('"Math 2201 for Blooket.csv"', SN + '+" for Blooket.csv"', count=1)
rep('"Math 2201 for Brightspace.zip"', SN + '+" for Brightspace.zip"', count=1)
rep('BS_QUIZ_FILE="quiz_d2l_M2201BS.xml",BS_QUIZ_TITLE="Math 2201 Review: Practice Set",BS_APP_NAME="Math 2201 Review"',
    'BS_QUIZ_FILE="quiz_d2l_"+' + SG + '+"BS.xml",BS_QUIZ_TITLE=' + AN + '+": Practice Set",BS_APP_NAME=' + AN, count=1)
# ---------- export date and time stamps (Jason's ruling, November 25, 2026) ----------
# Every teacher download (Brightspace zip, Kahoot xlsx, Blooket csv) carries
# the date and time in its file name, and the Brightspace quiz title carries
# the same stamp in friendly form, so repeated imports can be told apart and
# sorted. The stamp is the teacher's local time at the moment of download.
# Internal package names and identifiers stay fixed.
rep('function bsUuid(){',
    'function exportStampFile(d){function p2(n){return (n<10?"0":"")+n;}return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())+" "+p2(d.getHours())+p2(d.getMinutes());}\n'
    'function exportStampTitle(d){var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];var h=d.getHours(),ap=h<12?"AM":"PM";h=h%12;if(h===0)h=12;var m=d.getMinutes();return M[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear()+", "+h+":"+(m<10?"0":"")+m+" "+ap;}\n'
    'var BS_DL_STAMP="";\n'
    'function bsQuizTitle(){return BS_QUIZ_TITLE+(BS_DL_STAMP?(" ("+BS_DL_STAMP+")"):"");}\n'
    'function bsUuid(){', count=1)
rep('title="\'+BS_QUIZ_TITLE+\'"', 'title="\'+bsQuizTitle()+\'"', count=2)
rep('>\'+BS_QUIZ_TITLE+\'</imsmd:langstring>', '>\'+bsQuizTitle()+\'</imsmd:langstring>', count=1)
rep(SN + '+" for Kahoot.xlsx"', SN + '+" for Kahoot - "+exportStampFile(new Date())+".xlsx"', count=1)
rep(SN + '+" for Blooket.csv"', SN + '+" for Blooket - "+exportStampFile(new Date())+".csv"', count=1)
rep('function exportBrightspace(items,statusEl){\n  var sel=',
    'function exportBrightspace(items,statusEl){\n  var now=new Date();BS_DL_STAMP=exportStampTitle(now);\n  var sel=', count=1)
rep(SN + '+" for Brightspace.zip"', SN + '+" for Brightspace - "+exportStampFile(now)+".zip"', count=1)
rep('m2201review-\'+Q+\'', '\'+' + SP + '+\'review-\'+Q+\'', count=1)
rep('var fname="M2201Fig_"+poolNo', 'var fname=' + SG + '+"Fig_"+poolNo', count=1)
# ---------- unique diagram file names per export (Jason's ruling, November 25, 2026) ----------
# Proven in the sandbox the same day: diagram PNGs land at the course root
# under positional names, so a second import overwrites the first import's
# diagrams and silently changes the earlier quiz's pictures. Every package
# build now stamps its diagram names with the date and time plus a short
# random tag, so no two exports can collide.
rep('var BS_DL_STAMP="";',
    'var BS_DL_STAMP="";\n'
    'var BS_FIG_TAG="";\n'
    'function bsMakeFigTag(){var d=new Date();function p2(n){return (n<10?"0":"")+n;}var t=""+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+"-"+p2(d.getHours())+p2(d.getMinutes());var r="";try{var b=new Uint8Array(2);crypto.getRandomValues(b);for(var i=0;i<b.length;i++){var h=b[i].toString(16);if(h.length<2)h="0"+h;r+=h;}}catch(e){r=("0000"+Math.floor(Math.random()*65536).toString(16)).slice(-4);}return t+"-"+r;}', count=1)
rep('function buildBrightspacePackage(items,nVars,rasterFn){\n  var st=',
    'function buildBrightspacePackage(items,nVars,rasterFn){\n  BS_FIG_TAG=bsMakeFigTag();\n  var st=', count=1)
rep('var fname=' + SG + '+"Fig_"+poolNo+"_"+varNo+".png"',
    'var fname=' + SG + '+"Fig_"+(BS_FIG_TAG?BS_FIG_TAG+"_":"")+poolNo+"_"+varNo+".png"', count=1)
# ---------- Kahoot and Blooket equation converter repairs (Jason's ruling, November 25, 2026) ----------
# texToPlain dropped every command it did not know, which silently deleted
# function names (sin, cos, log, ln: 4,800+ uses in the banks) and mangled
# degrees (^\circ became "^()circ": 5,600+ uses). Word commands now print as
# words, the symbol table covers the commands the banks actually use,
# a command used as a superscript prints as its symbol (so ^\circ gives the
# degree sign), subscripts use subscript characters when they can, \binom
# spells out "choose", and exportText no longer leaves a space before
# punctuation.
rep('var SUPMAP={',
    'var SUBMAP={"0":"\\u2080","1":"\\u2081","2":"\\u2082","3":"\\u2083","4":"\\u2084","5":"\\u2085","6":"\\u2086","7":"\\u2087","8":"\\u2088","9":"\\u2089","+":"\\u208A","-":"\\u208B","n":"\\u2099","x":"\\u2093","a":"\\u2090","e":"\\u2094","h":"\\u2095","k":"\\u2096","l":"\\u2097","m":"\\u2098","o":"\\u2092","p":"\\u209A","s":"\\u209B","t":"\\u209C","i":"\\u1D62","j":"\\u2C7C","r":"\\u1D63","u":"\\u1D64","v":"\\u1D65"};\n'
    'var WORDCMDS={"sin":1,"cos":1,"tan":1,"sec":1,"csc":1,"cot":1,"arcsin":1,"arccos":1,"arctan":1,"sinh":1,"cosh":1,"tanh":1,"log":1,"ln":1,"lim":1,"min":1,"max":1,"exp":1,"det":1,"deg":1,"gcd":1,"sup":1,"inf":1};\n'
    'var SUPMAP={', count=1)
rep('"Delta":"\\u0394"}[cmd];',
    '"Delta":"\\u0394","circ":"\\u00B0","angle":"\\u2220","triangle":"\\u25B3","square":"\\u25A1","to":"\\u2192","rightarrow":"\\u2192","leftarrow":"\\u2190","Rightarrow":"\\u21D2","mid":"|","int":"\\u222B","ldots":"\\u2026","cdots":"\\u2026","in":"\\u2208","cap":"\\u2229","cup":"\\u222A","cong":"\\u2245","perp":"\\u22A5","parallel":"\\u2225","emptyset":"\\u2205","prime":"\\u2032","mp":"\\u2213","phi":"\\u03C6","lambda":"\\u03BB","mu":"\\u03BC","sigma":"\\u03C3","gamma":"\\u03B3","delta":"\\u03B4","epsilon":"\\u03B5","omega":"\\u03C9","Omega":"\\u03A9","Sigma":"\\u03A3","exists":"\\u2203","forall":"\\u2200"}[cmd];', count=1)
rep('if(sym!==undefined){out+=sym;continue;}',
    'if(sym!==undefined){out+=sym;continue;}\n        if(WORDCMDS[cmd]){out+=cmd;continue;}', count=1)
rep('if(cmd==="sqrt"){',
    'if(cmd==="binom"){var gb1=texArg(s,i);i=gb1[1];var gb2=texArg(s,i);i=gb2[1];out+="("+texToPlain(gb1[0])+" choose "+texToPlain(gb2[0])+")";continue;}\n        if(cmd==="sqrt"){', count=1)
rep('else{sup=s[i+1]||"";i+=2;}',
    'else if(s[i+1]==="\\\\"){var ga=texArg(s,i+1);sup=ga[0];i=ga[1];}\n      else{sup=s[i+1]||"";i+=2;}', count=1)
rep('var mapped="",okMap=sup.length>0;',
    'var supPlain=texToPlain(sup);if(sup.indexOf("\\\\")>=0&&supPlain.length===1&&!/^[0-9a-zA-Z]$/.test(supPlain)){out+=supPlain;continue;}\n      var mapped="",okMap=sup.length>0;', count=1)
rep('      out+=texToPlain(sub);',
    '      var subMapped="",subOk=sub.length>0;for(var k2=0;k2<sub.length;k2++){var sm2=SUBMAP[sub[k2]];if(!sm2){subOk=false;break;}subMapped+=sm2;}out+=(subOk?subMapped:texToPlain(sub));', count=1)
rep('return s.replace(/\\s+/g," ").trim();',
    'return s.replace(/\\s+/g," ").replace(/\\s+([.,;:!?])/g,"$1").replace(/\\s+\\)/g,")").replace(/\\(\\s+/g,"(").trim();', count=1)
# ---------- "Another version" teacher control (Jason's ruling, November 25, 2026) ----------
# New numbers (November 11 ruling) accepts only a numerals-only twin of the
# current question, so a teacher whose entry has other versions (a different
# scenario or ask) had to swap entries or search the bank. Another version
# walks the same seeded stream as tNumbersOnly without the mask test and
# deals the next distinct instance of the SAME entry, cycling through its
# versions, honouring the slot's type and skipping questions already in the
# set. An entry with a single version says so.
rep('/* After a bank pick, take the teacher back to the slot they were working',
    '/* Another version (Jason, November 25, 2026): the relaxed sibling of\n'
    '   tNumbersOnly. Same seeded stream walk, same cycling and stamping,\n'
    '   but any distinct instance of the entry qualifies, whatever changed\n'
    '   (numbers, scenario or ask). The slot type must still match. */\n'
    'function tAnotherVersion(e,curQ,wantType,avoid,salt){\n'
    '  if(!e||!curQ)return null;\n'
    '  var curCanon=canonQ(curQ);\n'
    '  var seen={},foundCur=false,firstAlt=null,answer=null;\n'
    '  var stamp=function(cand,n,i){cand._tuid="u"+(++_tUid);cand._ts={n:n,i:i,t:cand.type,raw:null};return cand;};\n'
    '  tStreamWalk(e,wantType,salt,function(cand,n,i){\n'
    '    var cn=canonQ(cand);\n'
    '    if(seen[cn])return true;\n'
    '    seen[cn]=1;\n'
    '    if(cand.type!==curQ.type)return true;\n'
    '    if(cn!==curCanon&&avoid&&avoid[cn])return true;\n'
    '    if(foundCur){answer=stamp(cand,n,i);return false;}\n'
    '    if(cn===curCanon)foundCur=true;\n'
    '    else if(!firstAlt)firstAlt=stamp(cand,n,i);\n'
    '    return true;\n'
    '  });\n'
    '  if(answer)return answer;\n'
    '  if(firstAlt)return firstAlt;\n'
    '  var myAvoid={},k;\n'
    '  for(k in avoid)myAvoid[k]=1;\n'
    '  myAvoid[curCanon]=1;\n'
    '  for(var tries=0;tries<50;tries++){\n'
    '    var cand2=tFreezeSlot(e,wantType,myAvoid,salt);\n'
    '    if(!cand2)return null;\n'
    '    if(cand2.type===curQ.type&&canonQ(cand2)!==curCanon)return cand2;\n'
    '  }\n'
    '  return null;\n'
    '}\n'
    '/* After a bank pick, take the teacher back to the slot they were working', count=1)
rep('data-tnew="\'+i+\'">New numbers</button><button type="button" class="alt" data-tswap="',
    'data-tnew="\'+i+\'">New numbers</button><button type="button" class="alt" data-tver="\'+i+\'">Another version</button><button type="button" class="alt" data-tswap="', count=2)
rep('data-tnew="\'+section+":"+i+\'">New numbers</button>',
    'data-tnew="\'+section+":"+i+\'">New numbers</button><button type="button" class="alt" data-tver="\'+section+":"+i+\'">Another version</button>', count=1)
rep('Array.prototype.forEach.call(box.querySelectorAll("[data-tnew]"),function(b){b.addEventListener("click",function(){tOpOnline("new",+b.getAttribute("data-tnew"));});});',
    'Array.prototype.forEach.call(box.querySelectorAll("[data-tnew]"),function(b){b.addEventListener("click",function(){tOpOnline("new",+b.getAttribute("data-tnew"));});});\n'
    '  Array.prototype.forEach.call(box.querySelectorAll("[data-tver]"),function(b){b.addEventListener("click",function(){tOpOnline("ver",+b.getAttribute("data-tver"));});});', count=1)
rep('Array.prototype.forEach.call(box.querySelectorAll("[data-tnew]"),function(b){b.addEventListener("click",function(){tOpSheet("new",+b.getAttribute("data-tnew"));});});',
    'Array.prototype.forEach.call(box.querySelectorAll("[data-tnew]"),function(b){b.addEventListener("click",function(){tOpSheet("new",+b.getAttribute("data-tnew"));});});\n'
    '  Array.prototype.forEach.call(box.querySelectorAll("[data-tver]"),function(b){b.addEventListener("click",function(){tOpSheet("ver",+b.getAttribute("data-tver"));});});', count=1)
rep('wire("data-tnew",function(sec,i){tOpExam(sec,"new",i);});',
    'wire("data-tnew",function(sec,i){tOpExam(sec,"new",i);});\n'
    '  wire("data-tver",function(sec,i){tOpExam(sec,"ver",i);});', count=1)
rep('if(op==="new"){var nq=tNumbersOnly(e,q,q.type,avoid,T.salt);if(!nq){tQStatus(i,"Question "+(i+1)+" can\'t just change its numbers. Try swap, or pick from the bank.");return;}current[i]=nq;T.edited=true;tAfterOnlineEdit();return;}',
    'if(op==="new"){var nq=tNumbersOnly(e,q,q.type,avoid,T.salt);if(!nq){tQStatus(i,"Question "+(i+1)+" can\'t just change its numbers. Try swap, or pick from the bank.");return;}current[i]=nq;T.edited=true;tAfterOnlineEdit();return;}\n'
    '  if(op==="ver"){var vq=tAnotherVersion(e,q,q.type,avoid,T.salt);if(!vq){tQStatus(i,"Question "+(i+1)+" has only one version. Try swap, or pick from the bank.");return;}current[i]=vq;T.edited=true;tAfterOnlineEdit();return;}', count=1)
rep('if(op==="new"){var nq=tNumbersOnly(it.q._entry,it.q,wantType,avoid,T.salt);if(!nq){renderExam();tQStatus(section+":"+i,"Question "+(section==="sr"?"A":"B")+(i+1)+" can\'t just change its numbers. Try swap, or pick from the bank.");return;}it.q=nq;T.edited=true;renderExam();return;}',
    'if(op==="new"){var nq=tNumbersOnly(it.q._entry,it.q,wantType,avoid,T.salt);if(!nq){renderExam();tQStatus(section+":"+i,"Question "+(section==="sr"?"A":"B")+(i+1)+" can\'t just change its numbers. Try swap, or pick from the bank.");return;}it.q=nq;T.edited=true;renderExam();return;}\n'
    '  if(op==="ver"){var vq=tAnotherVersion(it.q._entry,it.q,wantType,avoid,T.salt);if(!vq){renderExam();tQStatus(section+":"+i,"Question "+(section==="sr"?"A":"B")+(i+1)+" has only one version. Try swap, or pick from the bank.");return;}it.q=vq;T.edited=true;renderExam();return;}', count=1)
rep('if(op==="new"){var nq=tNumbersOnly(q._entry,q,q.type,avoid,T.salt);if(!nq){tQStatus(i,"Question "+(i+1)+" can\'t just change its numbers. Try swap, or pick from the bank.");return;}items[i]=nq;T.edited=true;renderSheet();return;}',
    'if(op==="new"){var nq=tNumbersOnly(q._entry,q,q.type,avoid,T.salt);if(!nq){tQStatus(i,"Question "+(i+1)+" can\'t just change its numbers. Try swap, or pick from the bank.");return;}items[i]=nq;T.edited=true;renderSheet();return;}\n'
    '  if(op==="ver"){var vq=tAnotherVersion(q._entry,q,q.type,avoid,T.salt);if(!vq){tQStatus(i,"Question "+(i+1)+" has only one version. Try swap, or pick from the bank.");return;}items[i]=vq;T.edited=true;renderSheet();return;}', count=1)
rep('res_quiz_M2201BS', "res_quiz'+" + SG + "+'BS", count=2)
rep('ident="M2201REVCAT" d2l_2p0:sortorder="1">Math 2201 Review</category>',
    "ident=\"'+" + SG + "+'REVCAT\" d2l_2p0:sortorder=\"1\">'+" + AN + "+'</category>", count=1)
rep('identifier="M2201_BS_EXPORT"', "identifier=\"'+" + SG + "+'_BS_EXPORT\"", count=1)
EXPKW = "'+(window.__COURSE?window.__COURSE.id.replace(/-/g,'_')+'_review_brightspace_export':'review_apps')+'"
rep('math_2201_review_brightspace_export', EXPKW, count=1)

# ---------- French string layer (student side; scoping item c4) ----------
# A run-time layer keyed on the active course's language field:
# when it is "fr", the student side renders in French; every
# other course keeps the existing English literals untouched
# (L9 returns its first argument, the English literal, whenever
# FR9 is false, so English rendering is unchanged by
# construction). The French strings are lifted from the French
# standalone (math-9-review-fr/index.html and its bank chassis),
# never newly translated. Coverage: the face card, the builder,
# the practice view, the set summary, the practice sheet and
# exam text and print furniture, paper titles, Word download
# filenames, and the report form (whose app name flows from
# the new optional appName config key, through AN above and
# the relabel below). Teacher-facing surfaces (the picker, the
# teacher bar, the advanced tools, the per-question teacher
# controls, the game and Brightspace exports) are deliberately
# not routed through the layer: they stay English, matching
# the French standalone, whose teacher chrome is English. The
# static builder and face markup is swapped by a boot pass
# (snippets/fr-static.js.txt) inserted with the relabel; the
# dynamic strings are L9 calls injected by the reps below.
frdefs = (ROOT / "snippets" / "fr-defs.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}',
    'function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}\n' + frdefs, count=1)

# The header and the face heading honour appName when a course
# carries one (the French fork heads both spots "Révision de
# mathématiques 9"); every other course composes as before.
rep('__e.textContent=__c.shortName+" Review";',
    '__e.textContent=(__c.appName||(__c.shortName+" Review"));', count=1)
rep('__e3.textContent=(__c.longName||__c.shortName)+" Review";',
    '__e3.textContent=(__c.appName||((__c.longName||__c.shortName)+" Review"));', count=1)

# The static-markup pass runs with the relabel, inside the
# picker-mode boot guard, once the course is resolved.
frstatic = (ROOT / "snippets" / "fr-static.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('__e5.textContent=__c.presets.final.label;}',
    '__e5.textContent=__c.presets.final.label;}\n' + frstatic, count=1)

# Shared empty-selection strings (the practice view, the exam
# and the sheet all reuse them; the fork uses one wording).
rep('"No questions match that selection yet."',
    'L9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection.")', count=3)
rep('"Choose at least one unit above, or use the Mid-course review or Final review button, then start again."',
    'L9("Choose at least one unit above, or use the Mid-course review or Final review button, then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence.")', count=1)
rep('"Choose at least one unit above \\u2014 or use the Mid-course review or Final review button \\u2014 then start again."',
    'L9("Choose at least one unit above, or use the Mid-course review or Final review button, then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence.")', count=1)
rep('"Choose at least one unit above ,  or use the Mid-course review or Final review button ,  then start again."',
    'L9("Choose at least one unit above ,  or use the Mid-course review or Final review button ,  then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence.")', count=1)

# Builder (dynamic parts): unit checkboxes, indicator list,
# pool summary, question tags, reference panel headings, and
# the settings-link status.
rep("'> Unit '+u+\": \"+UNITS[u]+\"</label>\"",
    "'> '+L9(\"Unit \",\"Unité \")+u+L9(\": \",\" : \")+UNITS[u]+\"</label>\"", count=1)
rep("\"> <b>\"+c+\"</b> \\u2014 \"+esc(INDICATORS[c]||\"\")+\"</label>\"",
    "\"> <b>\"+c+\"</b>\"+L9(\": \",\", \")+esc(INDICATORS[c]||\"\")+\"</label>\"", count=1)
rep("'<span class=\"hint\">Pick at least one unit above.</span>'",
    "'<span class=\"hint\">'+L9(\"Pick at least one unit above.\",\"Choisis au moins une unité ci-dessus.\")+'</span>'", count=1)
rep("\"Question bank for this selection: \"+p.length+\" question templates (Level 1: \"+byL[1]+\", Level 2: \"+byL[2]+\", Level 3: \"+byL[3]+\"). Generators make a fresh question every draw.\"",
    "L9(\"Question bank for this selection: \",\"Banque de questions pour cette sélection : \")+p.length+L9(\" question templates (Level 1: \",\" modèles de questions (Niveau 1 : \")+byL[1]+L9(\", Level 2: \",\", Niveau 2 : \")+byL[2]+L9(\", Level 3: \",\", Niveau 3 : \")+byL[3]+L9(\"). Generators make a fresh question every draw.\",\"). Les générateurs créent une nouvelle question à chaque tirage.\")", count=1)
rep("\"No questions match that selection yet \\u2014 try adding a unit or clearing the indicator filter.\"",
    "L9(\"No questions match that selection yet, try adding a unit or clearing the indicator filter.\",\"Aucune question ne correspond encore à cette sélection, essaie d'ajouter une unité ou d'effacer le filtre des indicateurs.\")", count=1)
rep("'<span class=\"tag\">Unit '+e.unit+'</span> <span class=\"tag ind\">'+e.indicators.join(\", \")+'</span> <span class=\"tag lvl\">Level '+e.level+'</span>'",
    "'<span class=\"tag\">'+L9(\"Unit \",\"Unité \")+e.unit+'</span> <span class=\"tag ind\">'+e.indicators.join(\", \")+'</span> <span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'", count=1)
# Indicator display cut 1 (Jason's ruling, Nov 18, 2026): the
# indicator code pill on the online question card renders only
# in teacher mode; students see the Unit and Level pills only.
rep("'<span class=\"tag\">'+L9(\"Unit \",\"Unité \")+e.unit+'</span> <span class=\"tag ind\">'+e.indicators.join(\", \")+'</span> <span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'",
    "'<span class=\"tag\">'+L9(\"Unit \",\"Unité \")+e.unit+'</span> '+(TEACHER?'<span class=\"tag ind\">'+e.indicators.join(\", \")+'</span> ':\"\")+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'", count=1)
rep("'<details class=\"refpanel\"><summary>Formulas and facts for Unit '+u+\": \"+UNITS[u]+'</summary>",
    "'<details class=\"refpanel\"><summary>'+L9(\"Formulas and facts for Unit \",\"Formules et notions pour l'unité \")+u+L9(\": \",\" : \")+UNITS[u]+'</summary>", count=1)
rep("$(\"poolInfo\").textContent=\"Link copied (or copy it from the address bar): \"+url;",
    "$(\"poolInfo\").textContent=L9(\"Link copied (or copy it from the address bar): \",\"Lien copié (ou copie-le depuis la barre d'adresse) : \")+url;", count=1)

# Face card: scope line (the preset face labels convert with a
# French space before the colon, as the fork's face renders
# them: "Révision de mi-parcours : unités 1 à 4"), the unit
# list, the indicator suffix and the description.
rep("scope=\"No units chosen yet\";",
    "scope=L9(\"No units chosen yet\",\"Aucune unité choisie pour le moment\");", count=1)
rep('.replace(" (",": ")', '.replace(" (",L9(": "," : "))', count=2)
rep('return "Unit "+x+": "+UNITS[x];',
    'return L9("Unit ","Unité ")+x+L9(": "," : ")+UNITS[x];', count=1)
rep('scope+=" (indicators: "+state.inds.join(", ")+")";',
    'scope+=L9(" (indicators: "," (notions : ")+state.inds.join(", ")+")";', count=1)
rep('var chk=$("chkIn").value==="each"?"checked as you go":"checked all at the end";',
    'var chk=$("chkIn").value==="each"?L9("checked as you go","vérifiées au fur et à mesure"):L9("checked all at the end","vérifiées toutes à la fin");', count=1)
rep('d=n+" practice questions, "+chk+". Every question has "+(window.__COURSE&&window.__COURSE.hints?"a hint, ":"")+"a worked example and a full worked solution.";',
    'd=FR9?(n+" questions de pratique, "+chk+", avec un indice, un exemple travaillé et une solution détaillée complète pour chaque question."):(n+" practice questions, "+chk+". Every question has "+(window.__COURSE&&window.__COURSE.hints?"a hint, ":"")+"a worked example and a full worked solution.");', count=1)
rep('d+=" Your teacher picked these problems, so everyone gets the same set.";',
    'd+=L9(" Your teacher picked these problems, so everyone gets the same set."," Ton enseignant a choisi ces problèmes, alors tout le monde a la même série.");', count=1)

# Practice view: heading, thin-bank note, answer row, the
# buttons, the worked solution heading and the report block.
# The e-notation typing hint has no counterpart in the fork
# (its practice view carries no such line), so French courses
# do not render it.
rep("'\"><h2>Online practice</h2>'+",
    "'\"><h2>'+L9(\"Online practice\",\"Pratique en ligne\")+'</h2>'+", count=1)
rep("'<p class=\"thinNote\">Heads up: the question bank is still thin for this selection, so this set repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.</p>'",
    "'<p class=\"thinNote\">'+L9(\"Heads up: the question bank is still thin for this selection, so this set repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.\",\"Attention : la banque de questions est encore mince pour cette sélection, alors cette série répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n'y a pas encore assez de questions différentes pour la remplir.\")+'</p>'", count=1)
rep("html+='<p>Your answer: <input type=\"text\" class=\"ans\" id=\"ans'+i+'\" autocomplete=\"off\"></p>';",
    "html+='<p>'+L9(\"Your answer: \",\"Ta réponse : \")+'<input type=\"text\" class=\"ans\" id=\"ans'+i+'\" autocomplete=\"off\"></p>';", count=1)
rep("if(q.type===\"num\")html+='<p class=\"hint\">Very small or large answers can be typed like 7.94e-9.</p>';",
    "if(q.type===\"num\"&&!FR9)html+='<p class=\"hint\">Very small or large answers can be typed like 7.94e-9.</p>';", count=1)
rep("html+='<p><button type=\"button\" data-check=\"'+i+'\">Check</button> '+(window.__COURSE&&window.__COURSE.hints?'<button type=\"button\" class=\"alt\" data-hint=\"'+i+'\">Hint</button> ':'')+'<button type=\"button\" class=\"alt\" data-ex=\"'+i+'\">See a worked example</button> <button type=\"button\" class=\"alt\" data-sol=\"'+i+'\">Show worked solution</button></p>",
    "html+='<p><button type=\"button\" data-check=\"'+i+'\">'+L9(\"Check\",\"Vérifier\")+'</button> '+(window.__COURSE&&window.__COURSE.hints?'<button type=\"button\" class=\"alt\" data-hint=\"'+i+'\">'+L9(\"Hint\",\"Indice\")+'</button> ':'')+'<button type=\"button\" class=\"alt\" data-ex=\"'+i+'\">'+L9(\"See a worked example\",\"Voir un exemple travaillé\")+'</button> <button type=\"button\" class=\"alt\" data-sol=\"'+i+'\">'+L9(\"Show worked solution\",\"Voir la solution détaillée\")+'</button></p>", count=1)
rep("<div class=\"sol\" id=\"sol'+i+'\"><b>Worked solution:</b> '+stepHTML(q.solution)+'</div>'",
    "<div class=\"sol\" id=\"sol'+i+'\"><b>'+L9(\"Worked solution:\",\"Solution détaillée :\")+'</b> '+stepHTML(q.solution)+'</div>'", count=1)
rep("data-rep=\"'+i+'\">Report a problem</button>",
    "data-rep=\"'+i+'\">'+L9(\"Report a problem\",\"Signaler un problème\")+'</button>", count=1)
rep("<label>What is the problem?<select id=\"reptype'+i+'\"><option>The question looks wrong or unclear</option><option>The worked solution doesn\\'t work out</option><option>My answer was marked wrong but should be right</option><option>Something else is out of place</option></select></label>",
    "<label>'+L9(\"What is the problem?\",\"Quel est le problème ?\")+'<select id=\"reptype'+i+'\"><option>'+L9(\"The question looks wrong or unclear\",\"La question semble fausse ou peu claire\")+'</option><option>'+L9(\"The worked solution doesn't work out\",\"La solution détaillée ne fonctionne pas\")+'</option><option>'+L9(\"My answer was marked wrong but should be right\",\"Ma réponse a été marquée fausse, mais elle devrait être bonne\")+'</option><option>'+L9(\"Something else is out of place\",\"Quelque chose d'autre ne va pas\")+'</option></select></label>", count=1)
rep("'<label>Anything you noticed (optional)<textarea id=\"repnote'+i+'\" rows=\"3\"></textarea></label>'",
    "'<label>'+L9(\"Anything you noticed (optional)\",\"Ce que tu as remarqué (facultatif)\")+'<textarea id=\"repnote'+i+'\" rows=\"3\"></textarea></label>'", count=1)
rep("'<p><button type=\"button\" data-repsend=\"'+i+'\">Send report</button> <button type=\"button\" class=\"alt\" data-repcopy=\"'+i+'\">Copy report text instead</button></p>'",
    "'<p><button type=\"button\" data-repsend=\"'+i+'\">'+L9(\"Send report\",\"Envoyer le rapport\")+'</button> <button type=\"button\" class=\"alt\" data-repcopy=\"'+i+'\">'+L9(\"Copy report text instead\",\"Copier le texte du rapport plutôt\")+'</button></p>'", count=1)
rep("'<p><button type=\"button\" data-repcopy=\"'+i+'\">Copy report text</button></p>'",
    "'<p><button type=\"button\" data-repcopy=\"'+i+'\">'+L9(\"Copy report text\",\"Copier le texte du rapport\")+'</button></p>'", count=1)
rep("'<button type=\"button\" id=\"gradeBtn\">Check all my answers</button> '",
    "'<button type=\"button\" id=\"gradeBtn\">'+L9(\"Check all my answers\",\"Vérifier toutes mes réponses\")+'</button> '", count=1)
rep("'<button type=\"button\" id=\"againBtn\">New set of questions</button>",
    "'<button type=\"button\" id=\"againBtn\">'+L9(\"New set of questions\",\"Nouvelle série de questions\")+'</button>", count=1)

# Score line, checking and grading. The numeric branches are
# scoping item c3: in French courses the typed answer is read
# with the fork's own parser (decimal comma, spaced
# thousands); English parsing is untouched.
rep("$(\"score\").textContent=endGraded?(\"You scored \"+correctCount+\" of \"+current.length+\" \\u2014 \"+Math.round(100*correctCount/current.length)+\"%. The worked solutions are open below so you can review each question.\"):\"Answer all the questions, then check them all at the end.\";",
    "$(\"score\").textContent=endGraded?(FR9?(\"Tu as obtenu \"+correctCount+\" sur \"+current.length+\", soit \"+Math.round(100*correctCount/current.length)+\" %. Les solutions détaillées sont ouvertes ci-dessous pour que tu puisses revoir chaque question.\"):(\"You scored \"+correctCount+\" of \"+current.length+\", \"+Math.round(100*correctCount/current.length)+\"%. The worked solutions are open below so you can review each question.\")):L9(\"Answer all the questions, then check them all at the end.\",\"Réponds à toutes les questions, puis vérifie-les toutes à la fin.\");", count=1)
rep("$(\"score\").textContent=checkedCount?(\"Score so far: \"+correctCount+\" of \"+checkedCount+\" checked.\"):\"Check each question as you go \\u2014 the worked solution is there when you want it.\";",
    "$(\"score\").textContent=checkedCount?(FR9?(\"Pointage jusqu'à présent : \"+correctCount+\" sur \"+checkedCount+\" vérifiées.\"):(\"Score so far: \"+correctCount+\" of \"+checkedCount+\" checked.\")):L9(\"Check each question as you go, the worked solution is there when you want it.\",\"Vérifie chaque question au fur et à mesure, la solution détaillée est là quand tu en as besoin.\");", count=1)
rep("'<span class=\"notyet\">Pick an option first.</span>'",
    "'<span class=\"notyet\">'+L9(\"Pick an option first.\",\"Choisis d'abord une option.\")+'</span>'", count=1)
rep("else if(q.type===\"num\"){var v=parseFloat(($(\"ans\"+i).value||\"\").replace(/[$,%\\u00B0]/g,\"\"));",
    "else if(q.type===\"num\"){var v=FR9?frParseNum(($(\"ans\"+i).value||\"\")):parseFloat(($(\"ans\"+i).value||\"\").replace(/[$,%\\u00B0]/g,\"\"));", count=1)
rep("'<span class=\"notyet\">Type a number first.</span>'",
    "'<span class=\"notyet\">'+L9(\"Type a number first.\",\"Entre d'abord un nombre.\")+'</span>'", count=1)
rep("fb.innerHTML=ok?'<span class=\"ok\">Correct.</span> Nice work.':(checkMode===\"end\"?'<span class=\"notyet\">Not quite.</span> The worked solution is open below.':'<span class=\"notyet\">Not quite.</span> Try again, or open the worked solution.');",
    "fb.innerHTML=ok?('<span class=\"ok\">'+L9(\"Correct.\",\"Exact.\")+'</span> '+L9(\"Nice work.\",\"Beau travail.\")):(checkMode===\"end\"?('<span class=\"notyet\">'+L9(\"Not quite.\",\"Pas tout à fait.\")+'</span> '+L9(\"The worked solution is open below.\",\"La solution détaillée est ouverte ci-dessous.\")):('<span class=\"notyet\">'+L9(\"Not quite.\",\"Pas tout à fait.\")+'</span> '+L9(\"Try again, or open the worked solution.\",\"Essaie encore, ou ouvre la solution détaillée.\")));", count=1)
rep("\"<b>About your answer:</b> \"+stepHTML(q.fb[given])",
    "\"<b>\"+L9(\"About your answer:\",\"À propos de ta réponse :\")+\"</b> \"+stepHTML(q.fb[given])", count=1)
rep("else if(q.type===\"num\")answered=!isNaN(parseFloat(($(\"ans\"+i).value||\"\").replace(/[$,%\\u00B0]/g,\"\")));",
    "else if(q.type===\"num\")answered=!isNaN(FR9?frParseNum(($(\"ans\"+i).value||\"\")):parseFloat(($(\"ans\"+i).value||\"\").replace(/[$,%\\u00B0]/g,\"\")));", count=1)
rep("fb.innerHTML='<span class=\"notyet\">No answer given.</span> The worked solution is open below.';",
    "fb.innerHTML='<span class=\"notyet\">'+L9(\"No answer given.\",\"Aucune réponse donnée.\")+'</span> '+L9(\"The worked solution is open below.\",\"La solution détaillée est ouverte ci-dessous.\");", count=1)
rep("b.textContent=\"Answers checked\";",
    "b.textContent=L9(\"Answers checked\",\"Réponses vérifiées\");", count=3)

# Hints and worked examples: labels and the fallback hint.
# The shell's hint cycle behaviour (stage 1, stage 2, off) is
# unchanged; only the wording follows the course language.
rep("\"Look at the worked example for this kind of question, then try the same first move here.\"",
    "L9(\"Look at the worked example for this kind of question, then try the same first move here.\",\"Regarde l'exemple travaillé pour ce type de question, puis essaie le même premier pas ici.\")", count=1)
rep("\"<b>Hint:</b> \"+first",
    "\"<b>\"+L9(\"Hint:\",\"Indice :\")+\"</b> \"+first", count=2)
rep("\"<br><b>First step:</b> \"+stepHTML(h2)",
    "\"<br><b>\"+L9(\"First step:\",\"Premier pas :\")+\"</b> \"+stepHTML(h2)", count=1)
rep("var h='<b>Worked example</b> (same skill, different numbers; not scored)<div class=\"prompt\">'",
    "var h='<b>'+L9(\"Worked example\",\"Exemple travaillé\")+'</b> '+L9(\"(same skill, different numbers; not scored)\",\"(même habileté, nombres différents; non noté)\")+'<div class=\"prompt\">'", count=1)
rep("\" <b>\\u2713 correct</b>\"",
    "\" <b>\\u2713 \"+L9(\"correct\",\"bonne réponse\")+\"</b>\"", count=1)
rep("h+=\"<p>Answer: <b>\"+fmt(exq.answer)+\"</b></p>\";",
    "h+=\"<p>\"+L9(\"Answer: \",\"Réponse : \")+\"<b>\"+fmtAns(exq.answer)+\"</b></p>\";", count=1)
rep("h+=\"<p>Answer: <b>\"+esc(exq.answers[0])+\"</b></p>\";",
    "h+=\"<p>\"+L9(\"Answer: \",\"Réponse : \")+\"<b>\"+esc(exq.answers[0])+\"</b></p>\";", count=1)
rep("'<div class=\"sol show\"><b>Worked Example Solution:</b> '",
    "'<div class=\"sol show\"><b>'+L9(\"Worked Example Solution:\",\"Solution de l'exemple travaillé :\")+'</b> '", count=1)
rep("data-exanother=\"'+i+'\">Show another example</button>",
    "data-exanother=\"'+i+'\">'+L9(\"Show another example\",\"Voir un autre exemple\")+'</button>", count=1)
rep("open?\"Hide worked example\":\"See a worked example\"",
    "open?L9(\"Hide worked example\",\"Masquer l'exemple travaillé\"):L9(\"See a worked example\",\"Voir un exemple travaillé\")", count=1)
rep("open?\"Hide worked solution\":\"Show worked solution\"",
    "open?L9(\"Hide worked solution\",\"Masquer la solution détaillée\"):L9(\"Show worked solution\",\"Voir la solution détaillée\")", count=1)

# Set summary.
rep("var h='<div class=\"summarybox\"><h3>Set complete</h3><p>You scored '+correctCount+\" of \"+current.length+\" on first checks.</p>\";",
    "var h='<div class=\"summarybox\"><h3>'+L9(\"Set complete\",\"Série terminée\")+'</h3><p>'+(FR9?(\"Tu as obtenu \"+correctCount+\" sur \"+current.length+\" aux premières vérifications.\"):(\"You scored \"+correctCount+\" of \"+current.length+\" on first checks.\"))+\"</p>\";", count=1)
rep("\"<p><b>Indicators to practise more:</b></p><ul>\"",
    "\"<p><b>\"+L9(\"Indicators to practise more:\",\"Notions à pratiquer davantage :\")+\"</b></p><ul>\"", count=1)
rep("\"<li>\"+c+\": \"+(INDICATORS[c]||\"\")+\"</li>\"",
    "\"<li>\"+c+L9(\": \",\" : \")+(INDICATORS[c]||\"\")+\"</li>\"", count=1)
rep("id=\"retryMissedBtn\">Practice what I missed</button>",
    "id=\"retryMissedBtn\">'+L9(\"Practice what I missed\",\"Pratiquer ce que j'ai manqué\")+'</button>", count=1)
rep("\"<p>Every indicator in this set was answered correctly on its first check. Nice work.</p>\"",
    "\"<p>\"+L9(\"Every indicator in this set was answered correctly on its first check. Nice work.\",\"Chaque notion de cette série a été réussie à la première vérification. Beau travail.\")+\"</p>\"", count=1)

# Problem report: the composed report text and both statuses
# (the form's app name itself flows from appName through AN).
rep("+\" - problem report\"",
    "+L9(\" - problem report\",\" - rapport de problème\")", count=1)
rep("\"Entry: \"+e.id+\" | Unit \"+e.unit+\" (\"+UNITS[e.unit]+\") | Indicators: \"+e.indicators.join(\", \")+\" | Level \"+e.level",
    "L9(\"Entry: \",\"Entrée : \")+e.id+L9(\" | Unit \",\" | Unité \")+e.unit+\" (\"+UNITS[e.unit]+\")\"+L9(\" | Indicators: \",\" | Notions : \")+e.indicators.join(\", \")+L9(\" | Level \",\" | Niveau \")+e.level", count=1)
rep("\"Problem type: \"+reason",
    "L9(\"Problem type: \",\"Type de problème : \")+reason", count=1)
rep("\"Question: \"+plainText(q.prompt)",
    "L9(\"Question: \",\"Question : \")+plainText(q.prompt)", count=1)
rep("\"Diagram: this question is shown with a diagram in the app; its labels match the values in the question.\"",
    "L9(\"Diagram: this question is shown with a diagram in the app; its labels match the values in the question.\",\"Figure : cette question est présentée avec une figure dans l'application; les étiquettes correspondent aux valeurs de la question.\")", count=1)
rep("lines.push(\"Options:\");",
    "lines.push(L9(\"Options:\",\"Choix :\"));", count=1)
rep("\"  [marked as the correct answer]\"",
    "L9(\"  [marked as the correct answer]\",\"  [indiquée comme la bonne réponse]\")", count=1)
rep("\"Stated answer: \"+q.answer",
    "L9(\"Stated answer: \",\"Réponse attendue : \")+q.answer", count=1)
rep("\"Accepted answer(s): \"+q.answers.join(\" / \")",
    "L9(\"Accepted answer(s): \",\"Réponse(s) acceptée(s) : \")+q.answers.join(\" / \")", count=1)
rep("\"Worked solution: \"+plainText(q.solution)",
    "L9(\"Worked solution: \",\"Solution détaillée : \")+plainText(q.solution)", count=1)
rep("(\"\\nReporter note: \"+note)",
    "(\"\\n\"+L9(\"Reporter note: \",\"Note ajoutée : \")+note)", count=2)
rep("var unit=\"Unit \"+e.unit+\" (\"+UNITS[e.unit]+\") | Indicators: \"+e.indicators.join(\", \");",
    "var unit=L9(\"Unit \",\"Unité \")+e.unit+\" (\"+UNITS[e.unit]+\")\"+L9(\" | Indicators: \",\" | Notions : \")+e.indicators.join(\", \");", count=1)
rep("$(\"repstat\"+i).textContent=\"The report form opened in a new tab with everything filled in - just press Submit there. Thank you for flagging it.\";",
    "$(\"repstat\"+i).textContent=L9(\"The report form opened in a new tab with everything filled in - just press Submit there. Thank you for flagging it.\",\"Le formulaire de rapport s'est ouvert dans un nouvel onglet avec tout déjà rempli : appuie simplement sur Envoyer là-bas. Merci de l'avoir signalé.\");", count=1)
rep("$(\"repstat\"+i).textContent=\"Report copied - paste it to your teacher. Thank you for flagging it.\";",
    "$(\"repstat\"+i).textContent=L9(\"Report copied - paste it to your teacher. Thank you for flagging it.\",\"Rapport copié : colle-le et envoie-le à ton enseignant. Merci de l'avoir signalé.\");", count=1)

# Practice exam: scope, paper titles and Word filenames (the
# fork's forms: "Mathématiques 9 : Examen de pratique",
# "Mathématiques 9 - Examen de pratique.docx"), the paper and
# key text, the ready card and the timer bar. The edited-paper
# footnote and note stay English in the fork itself (they are
# teacher-edit surfaces), so only the unedited blueprint
# footnote is routed through the layer.
rep("var scope=single?(\"Unit \"+s.units[0]+\" \\u00B7 \"+UNITS[s.units[0]]):s.units.map(function(u){return \"Unit \"+u;}).join(\", \");",
    "var scope=single?(L9(\"Unit \",\"Unité \")+s.units[0]+\" \\u00B7 \"+UNITS[s.units[0]]):s.units.map(function(u){return L9(\"Unit \",\"Unité \")+u;}).join(\", \");", count=2)
rep("var title=single?(window.__COURSE?window.__COURSE.shortName:\"Course\")+\": Practice Unit Test\":(window.__COURSE?window.__COURSE.shortName:\"Course\")+\": Practice Exam\";",
    "var title=single?(FR9?((window.__COURSE?window.__COURSE.shortName:\"Course\")+\" : Test de pratique\"):((window.__COURSE?window.__COURSE.shortName:\"Course\")+\": Practice Test\")):(FR9?((window.__COURSE?window.__COURSE.shortName:\"Course\")+\" : Examen de pratique\"):((window.__COURSE?window.__COURSE.shortName:\"Course\")+\": Practice Exam\"));", count=2)
rep("wordName=single?(window.__COURSE?window.__COURSE.shortName:\"Course\")+\" Practice Unit Test.docx\":(window.__COURSE?window.__COURSE.shortName:\"Course\")+\" Practice Exam.docx\";",
    "wordName=single?(window.__COURSE?window.__COURSE.shortName:\"Course\")+L9(\" Practice Test.docx\",\" - Test de pratique.docx\"):(window.__COURSE?window.__COURSE.shortName:\"Course\")+L9(\" Practice Exam.docx\",\" - Examen de pratique.docx\");", count=2)
rep("'<div class=\"nameline\"><div>Name:<span></span></div><div>Date:<span></span></div></div>'",
    "'<div class=\"sheetbrand\"><img src=\"cdli-logo.svg\" alt=\"CDLI\"></div><div class=\"nameline\"><div>'+L9(\"Name:\",\"Nom :\")+'<span></span></div><div>'+L9(\"Date:\",\"Date :\")+'<span></span></div></div>'", count=2)
rep("<p>'+scope+' \\u00B7 Total marks: '+lv.total+'</p>'",
    "<p>'+scope+' \\u00B7 '+L9(\"Total marks: \",\"Total des points : \")+lv.total+'</p>'", count=2)
rep("'<p style=\"font-size:.92rem;\">Answer all questions. In Section A, choose the best answer for each question and record it on the answer record at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.</p>'",
    "'<p style=\"font-size:.92rem;\">'+L9(\"Answer all questions. In Section A, choose the best answer for each question and record it on the answer record at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.\",\"Réponds à toutes les questions. Dans la section A, choisis la meilleure réponse pour chaque question et inscris-la dans le relevé de réponses à la fin de la section A. Dans la section B, montre tout ton travail dans l'espace fourni; les points sont indiqués à côté de chaque question.\")+'</p>'", count=1)
rep("'<h2 style=\"font-size:1.05rem;\">Section A: Selected Response ('+lv.sr+' marks)</h2>'",
    "'<h2 style=\"font-size:1.05rem;\">'+L9(\"Section A: Selected Response (\",\"Section A : Réponses choisies (\")+lv.sr+L9(\" marks)\",\" points)\")+'</h2>'", count=1)
rep("'<h2 style=\"font-size:1.05rem;\">Answer record</h2><p style=\"font-size:.92rem;\">Circle one letter for each Section A question.</p>'",
    "'<h2 style=\"font-size:1.05rem;\">'+L9(\"Answer record\",\"Relevé de réponses\")+'</h2><p style=\"font-size:.92rem;\">'+L9(\"Circle one letter for each Section A question.\",\"Encercle une lettre pour chaque question de la section A.\")+'</p>'", count=1)
rep("'<h2 style=\"font-size:1.05rem;\">Section B: Constructed Response ('+lv.cr+' marks)</h2>'",
    "'<h2 style=\"font-size:1.05rem;\">'+L9(\"Section B: Constructed Response (\",\"Section B : Réponses construites (\")+lv.cr+L9(\" marks)\",\" points)\")+'</h2>'", count=1)
rep("'<p>No constructed-response questions are available for this selection yet.</p>'",
    "'<p>'+L9(\"No constructed-response questions are available for this selection yet.\",\"Aucune question à réponse construite n'est disponible pour cette sélection pour le moment.\")+'</p>'", count=1)
rep("<span style=\"font-size:.85rem;color:#555;\">('+it.marks+' marks)</span>",
    "<span style=\"font-size:.85rem;color:#555;\">('+it.marks+L9(\" marks)\",\" points)\")+'</span>", count=1)
rep("(\"Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response \"+lv.sr+\" marks, constructed response \"+lv.cr+\" marks, of which Level 3 carries \"+lv.l3+\" marks.\")",
    "(FR9?(\"Construit selon les tableaux de spécifications 2026-2027, aussi fidèlement que la banque de questions le permet : réponses choisies \"+lv.sr+\" points, réponses construites \"+lv.cr+\" points, dont le niveau 3 vaut \"+lv.l3+\" points.\"):(\"Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response \"+lv.sr+\" marks, constructed response \"+lv.cr+\" marks, of which Level 3 carries \"+lv.l3+\" marks.\"))", count=1)
rep("'<h1 style=\"font-size:1.3rem;\">'+title+': Answer Key</h1>",
    "'<div class=\"sheetbrand\"><img src=\"cdli-logo.svg\" alt=\"CDLI\"></div><h1 style=\"font-size:1.3rem;\">'+title+L9(\": Answer Key\",\" : Corrigé\")+'</h1>", count=1)
rep("'<h2 style=\"font-size:1.05rem;\">Section A answers</h2><p style=\"font-size:.92rem;\">The correct letter for each question, in the same layout as the answer record on the student paper.</p>'",
    "'<h2 style=\"font-size:1.05rem;\">'+L9(\"Section A answers\",\"Réponses de la section A\")+'</h2><p style=\"font-size:.92rem;\">'+L9(\"The correct letter for each question, in the same layout as the answer record on the student paper.\",\"La bonne lettre pour chaque question, dans la même disposition que le relevé de réponses sur la copie de l'élève.\")+'</p>'", count=1)
rep("'<h2 style=\"font-size:1.05rem;\">Section B: worked solutions</h2>'",
    "'<h2 style=\"font-size:1.05rem;\">'+L9(\"Section B: worked solutions\",\"Section B : solutions détaillées\")+'</h2>'", count=1)
rep("(q.type===\"num\"?fmt(q.answer):esc(q.answers[0]))",
    "(q.type===\"num\"?fmtAns(q.answer):esc(q.answers[0]))", count=2)
rep("'<div class=\"solp\"><p><b>'+m+'.</b> Answer: <b>'+ans+'</b> ('+it.marks+' marks)</p>",
    "'<div class=\"solp\"><p><b>'+m+'.</b> '+L9(\"Answer: \",\"Réponse : \")+'<b>'+ans+'</b> ('+it.marks+L9(\" marks)\",\" points)\")+'</p>", count=1)
rep("'<h2 style=\"font-size:1.05rem;\">Appendix: Section A worked solutions</h2>",
    "'<h2 style=\"font-size:1.05rem;\">'+L9(\"Appendix: Section A worked solutions\",\"Annexe : solutions détaillées de la section A\")+'</h2>", count=1)
rep("'<div class=\"card\"><p>Your '+(single?\"practice unit test\":\"practice exam\")+' is ready: '+ex.srItems.length+' selected-response questions and '+ex.crItems.length+' constructed-response questions, '+lv.total+' marks in total. The exam paper and the answer key print separately.</p>'",
    "'<div class=\"card\"><p>'+(FR9?(\"Ton \"+(single?\"test de pratique\":\"examen de pratique\")+\" est prêt : \"+ex.srItems.length+\" questions à réponses choisies et \"+ex.crItems.length+\" questions à réponses construites, \"+lv.total+\" points au total. La copie d'examen et le corrigé s'impriment séparément.\"):(\"Your \"+(single?\"practice unit test\":\"practice exam\")+\" is ready: \"+ex.srItems.length+\" selected-response questions and \"+ex.crItems.length+\" constructed-response questions, \"+lv.total+\" marks in total. The exam paper and the answer key print separately.\"))+'</p>'", count=1)
rep("'<p class=\"thinNote\">Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.</p>'",
    "'<p class=\"thinNote\">'+L9(\"Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.\",\"Attention : la banque n'a pas encore pu remplir toutes les places de l'examen pour cette sélection, alors cette copie est plus courte que le plan complet.\")+'</p>'", count=1)
rep("id=\"printPaperBtn\">Print the exam paper</button>",
    "id=\"printPaperBtn\">'+L9(\"Print the exam paper\",\"Imprimer la copie d'examen\")+'</button>", count=1)
rep("id=\"printKeyBtn\" class=\"sec\">Print the answer key</button>",
    "id=\"printKeyBtn\" class=\"sec\">'+L9(\"Print the answer key\",\"Imprimer le corrigé\")+'</button>", count=1)
rep("\">Download Word file</button>",
    "\">'+L9(\"Download Word file\",\"Télécharger le fichier Word\")+'</button>", count=2)
rep("\">Copy for Google Docs</button>",
    "\">'+L9(\"Copy for Google Docs\",\"Copier pour Google Docs\")+'</button>", count=2)
rep("tc.textContent=\"Time so far: \"+mm+\":\"+(ss<10?\"0\":\"\")+ss+",
    "tc.textContent=FR9?(\"Temps écoulé : \"+mm+\":\"+(ss<10?\"0\":\"\")+ss+\"  \\u00B7  \"+((window.__COURSE&&window.__COURSE.timerNote)?(\"L'examen réel accorde \"+window.__COURSE.timerNote+\". Ce minuteur est seulement un guide.\"):\"Ce minuteur est seulement un guide.\")):(\"Time so far: \"+mm+\":\"+(ss<10?\"0\":\"\")+ss+", count=1)
rep(":\"This timer is just a guide.\")+\"\";",
    ":\"This timer is just a guide.\")+\"\");", count=1)

# Practice sheet: counts message, Word filename, title, header
# meta, per-question meta, footer note, answer key, ready
# card and buttons. (The header's work instruction itself is
# the per-course sheetWork pair, ruling 4.)
rep("'<div class=\"card\"><p>Set the Multiple choice and Constructed Response counts to at least one question in total, then make the sheet again.</p></div>'",
    "'<div class=\"card\"><p>'+L9(\"Set the Multiple choice and Constructed Response counts to at least one question in total, then make the sheet again.\",\"Règle les nombres de questions à choix multiple et à réponse construite à au moins une question au total, puis refais la feuille.\")+'</p></div>'", count=1)
rep("wordName=(window.__COURSE?window.__COURSE.shortName:\"Course\")+\" Practice Sheet.docx\";",
    "wordName=(window.__COURSE?window.__COURSE.shortName:\"Course\")+L9(\" Practice Sheet.docx\",\" - Feuille de pratique.docx\");", count=4)
rep("var unitNames=s.units.map(function(u){return \"Unit \"+u;}).join(\", \");",
    "var unitNames=s.units.map(function(u){return L9(\"Unit \",\"Unité \")+u;}).join(\", \");", count=1)
rep("(window.__COURSE?window.__COURSE.shortName:\"Course\")+\": Practice Sheet\"",
    "(window.__COURSE?window.__COURSE.shortName:\"Course\")+L9(\": Practice Sheet\",\" : Feuille de pratique\")", count=1)
rep("(\" \\u00B7 Indicators: \"+s.inds.join(\", \"))",
    "(\" \\u00B7 \"+L9(\"Indicators: \",\"Notions : \")+s.inds.join(\", \"))", count=1)
rep("(Unit '+q._entry.unit+' \\u00B7 '+q._entry.indicators.join(\", \")+' \\u00B7 Level '+q._entry.level+')",
    "('+L9(\"Unit \",\"Unité \")+q._entry.unit+' \\u00B7 '+q._entry.indicators.join(\", \")+' \\u00B7 '+L9(\"Level \",\"Niveau \")+q._entry.level+')", count=1)
# Indicator display cut 2 (Jason's ruling, Nov 18, 2026): the
# printed practice sheet's per-question line keeps Unit and
# Level and drops the indicator codes.
rep("('+L9(\"Unit \",\"Unité \")+q._entry.unit+' \\u00B7 '+q._entry.indicators.join(\", \")+' \\u00B7 '+L9(\"Level \",\"Niveau \")+q._entry.level+')",
    "('+L9(\"Unit \",\"Unité \")+q._entry.unit+' \\u00B7 '+L9(\"Level \",\"Niveau \")+q._entry.level+')", count=1)
rep("'<p style=\"font-size:.85rem;color:#555;\">Spotted a problem with a question on this sheet? Write down its unit and question number and let your teacher know.</p>'",
    "'<p style=\"font-size:.85rem;color:#555;\">'+L9(\"Spotted a problem with a question on this sheet? Write down its unit and question number and let your teacher know.\",\"Tu as repéré un problème dans une question de cette feuille ? Note son unité et son numéro de question et dis-le à ton enseignant.\")+'</p>'", count=1)
rep("'<div class=\"keybreak\"><h1 style=\"font-size:1.3rem;\">Answer Key, with worked solutions</h1>'",
    "'<div class=\"keybreak\"><h1 style=\"font-size:1.3rem;\">'+L9(\"Answer Key, with worked solutions\",\"Corrigé, avec solutions détaillées\")+'</h1>'", count=1)
rep("'<div class=\"solp\"><p><b>'+(i+1)+'.</b> Answer: <b>'+ans+'</b></p>",
    "'<div class=\"solp\"><p><b>'+(i+1)+'.</b> '+L9(\"Answer: \",\"Réponse : \")+'<b>'+ans+'</b></p>", count=1)
rep("'<div class=\"card\"><p>Your practice sheet is ready ('+res.items.length+' questions'+(s.wantKey?', with the answer key on its own pages at the end':'')+'). It is shown below, exactly as it will print.</p>'",
    "'<div class=\"card\"><p>'+(FR9?(\"Ta feuille de pratique est prête (\"+res.items.length+\" questions\"+(s.wantKey?\", avec le corrigé sur ses propres pages à la fin\":\"\")+\"). Elle est montrée ci-dessous, exactement comme elle s'imprimera.\"):(\"Your practice sheet is ready (\"+res.items.length+\" questions\"+(s.wantKey?\", with the answer key on its own pages at the end\":\"\")+\"). It is shown below, exactly as it will print.\"))+'</p>'", count=1)
rep("'<p class=\"thinNote\">Heads up: the question bank is still thin for this selection, so this sheet repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.</p>'",
    "'<p class=\"thinNote\">'+L9(\"Heads up: the question bank is still thin for this selection, so this sheet repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.\",\"Attention : la banque de questions est encore mince pour cette sélection, alors cette feuille répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n'y a pas encore assez de questions différentes pour la remplir.\")+'</p>'", count=1)
rep("id=\"printBtn\" class=\"sec\">Print / save the sheet</button>",
    "id=\"printBtn\" class=\"sec\">'+L9(\"Print / save the sheet\",\"Imprimer / enregistrer la feuille\")+'</button>", count=1)

# Copy and Word download statuses (shared by sheet and exam).
rep("status.textContent=ok?\"Copied. Open a Google Doc or a Word document and paste (Ctrl+V): the whole sheet lands there as editable text. Edit it there, then print from there.\":\"Copy did not work in this browser. You can still edit right here and print.\";",
    "status.textContent=ok?L9(\"Copied. Open a Google Doc or a Word document and paste (Ctrl+V): the whole sheet lands there as editable text. Edit it there, then print from there.\",\"Copié. Ouvre un document Google Docs ou Word et colle (Ctrl+V) : toute la feuille y arrive comme texte modifiable. Modifie-la là, puis imprime à partir de là.\"):L9(\"Copy did not work in this browser. You can still edit right here and print.\",\"La copie n'a pas fonctionné dans ce navigateur. Tu peux quand même modifier ici et imprimer.\");", count=1)
rep("\"Word file downloaded (\"+wordName+\"). Open it in Word: every equation in it is a native Word equation, ready to edit or print.\"",
    "L9(\"Word file downloaded (\",\"Fichier Word téléchargé (\")+wordName+L9(\"). Open it in Word: every equation in it is a native Word equation, ready to edit or print.\",\"). Ouvre-le dans Word : chaque équation est une équation Word native, prête à modifier ou à imprimer.\")", count=1)
rep("\"The Word file could not be built in this browser. You can still edit the sheet here and print it.\"",
    "L9(\"The Word file could not be built in this browser. You can still edit the sheet here and print it.\",\"Le fichier Word n'a pas pu être créé dans ce navigateur. Tu peux quand même modifier la feuille ici et l'imprimer.\")", count=1)

# The Word export's answer-key matcher reads the key line's
# label off the rendered sheet; the fork's matcher keys on
# "Réponse :" for the same reason (its translator notes).
rep("var km=/^(\\d+)\\.\\s*Answer:/.exec(normT(dText(n)));",
    "var km=(FR9?/^(\\d+)\\.\\s*Réponse\\s*:/:/^(\\d+)\\.\\s*Answer:/).exec(normT(dText(n)));", count=1)

# ---------- All courses link (Jason, Nov 13, 2026) ----------
# A small, quiet link back to the course picker, in the course header
# directly under the course name (the h1 the branding pass above gives
# id="appTitle"). It lives inside #app, so the picker script's hiding
# of #app keeps it off the picker screen, and the print stylesheet's
# hiding of #app (printed output is built in #printArea) keeps it out
# of printed and exported sheets and tests. The href is the app root
# with no query string, so following it drops the course, set and
# teacher parameters and lands on the picker; shared and seeded links
# are untouched because they still boot through ?course= as before.
rep('h1{font-size:1.35rem;margin:0 0 4px;}',
    'h1{font-size:1.55rem;margin:0 0 8px;}\n'
    '  .allcourses{font-size:.82rem;margin:0 0 20px;}\n'
    '  .allcourses a{color:var(--accent);text-decoration:none;border:1.5px solid var(--accent);border-radius:8px;padding:9px 16px;font-size:.9rem;}\n'
    '  .allcourses a:hover,.allcourses a:focus-visible{opacity:.88;}\n'
    '  .applogo{height:54px;width:auto;display:block;margin:0 0 10px;}\n'
    '  .applogo-d{display:none;}\n'
    '  html[data-a11y-theme="dark"] .applogo-l{display:none;}\n'
    '  html[data-a11y-theme="dark"] .applogo-d{display:block;}\n'
    '  html[data-a11y-theme="dark"] .allcourses a{color:#5eead4;}\n'
    '  .sheetbrand{margin:0 0 10px;}\n'
    '  .sheetbrand img{height:18px;width:auto;display:block;}',
    count=1)

# ---------- Style pass (owner decision, November 20, 2026) ----------
# The adopt set and the adapted set from the Gemini style proposal, as
# scoped in Style-Proposal-Analysis-2026-11-20.md: more air around
# options and question headers, a reserved scrollbar, larger headings
# and score line, and ruled separation between questions on screen.
# The .q treatment is screen-only by construction: the base rule keeps
# margin-bottom:18px for every medium, and the @media screen block
# replaces that margin with padding and rules on screen only. Print
# never sees it (printed questions are .pq elements in #printArea, and
# the print rules are untouched). The first question carries id="q0"
# in the renderer, so .q#q0 takes the top rule. The .presetrow[hidden]
# guard, the colour variables, the font stack, the dark-mode rules and
# the .adv input styles are deliberately not touched.
rep('body{margin:0;background:var(--bg);color:var(--ink);}',
    'body{margin:0;background:var(--bg);color:var(--ink);overflow-y:scroll;}',
    count=1)
rep('.opts{margin:10px 0 4px;display:flex;flex-direction:column;gap:6px;}',
    '.opts{margin:15px 0 20px;display:flex;flex-direction:column;gap:10px;}',
    count=1)
rep('.qhead{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;}',
    '.qhead{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:20px;}',
    count=1)
rep('.sub{font-size:.9rem;color:#4b5a61;margin:0 0 16px;line-height:1.45;}',
    '.sub{font-size:.9rem;color:#4b5a61;margin:15px 0 16px;line-height:1.45;}',
    count=1)
rep('.refbody{margin-top:8px;line-height:1.55;font-size:.95rem;}',
    '.refbody{margin-top:15px;line-height:1.55;font-size:.95rem;}',
    count=1)
rep('.scoreline{font-size:.95rem;font-weight:bold;margin:6px 0 14px;}',
    '.scoreline{font-size:1rem;font-weight:bold;margin:12px 0 14px;}',
    count=1)
rep('h2{font-size:1.05rem;margin:0 0 10px;}',
    'h2{font-size:1.35rem;margin:0 0 12px;}',
    count=1)
rep('h3{margin:0 0 2px;font-size:.95rem;color:var(--accent);}',
    'h3{margin:18px 0 8px;font-size:1.2rem;color:var(--accent);}',
    count=1)
rep('.q{margin-bottom:18px;}',
    '.q{margin-bottom:18px;}\n'
    '  @media screen{\n'
    '    .q{border-bottom:1px solid var(--line);padding:26px 0 22px;margin-bottom:0;}\n'
    '    .q#q0{border-top:1px solid var(--line);}\n'
    '  }',
    count=1)
rep('<h1 id="appTitle">Review Apps</h1>',
    '<img class="applogo applogo-l" src="cdli-logo.svg" alt="CDLI">\n'
    '  <img class="applogo applogo-d" src="cdli-logo-white.svg" alt="CDLI">\n'
    '  <h1 id="appTitle">Review Apps</h1>\n'
    '  <p class="allcourses"><a href="./">&larr; All courses</a></p>',
    count=1)

# ---------- shipped-shell back-ports (reconciled Nov 13, 2026) ----------
# Four features were built directly into the shipped shell during the
# course ports and never landed in this builder, so a rebuild silently
# dropped them. They are back-ported here, each as the shipped text
# verbatim, anchored on the chassis text it amends; the reps run last
# (after the French layer, whose wording two of them carry). The
# builder-side halves of the cap feature (the selection-engine
# comment above, the settingsToURL and applyURL reps, the presetFinal
# wiring) and the two snippet halves (the composer's capX in
# snippets/composeexam-generic.js.txt, the scope capture in
# snippets/advset.js.txt) are written in their own places.
#
# (1) Preset cap symmetry: a course can cap its final preset exactly
# as Math 2201 caps its mid (presets.final.cap, Biology 3201). The
# state gains a finalCap flag beside midCap; scopeCap resolves a
# unit selection to the cap it carries (true for the mid cap, the
# string "final" for the final cap, false otherwise), and poolFor
# reads the string form against the entries' preFinal flags.
rep('function poolFor(units,inds,cap,pred){\n'
    '  return BANK.filter(function(e){\n'
    '    if(pred&&!pred(e))return false;\n'
    '    if(cap&&e.postMid)return false;',
    'function poolFor(units,inds,cap,pred){\n'
    '  return BANK.filter(function(e){\n'
    '    if(pred&&!pred(e))return false;\n'
    '    if(cap==="final"){if(e.preFinal)return false;}\n'
    '    else if(cap&&e.postMid)return false;', count=1)
rep('    return true;\n  });\n}\nfunction levelTargets(n,mix){',
    '    return true;\n  });\n}\n'
    'function scopeCap(units){\n'
    '  var C=window.__COURSE||{};var key=(units||[]).slice().sort(function(a,b){return a-b;}).join();\n'
    '  if(C.presets&&C.presets.mid&&C.presets.mid.cap&&C.presets.mid.units&&C.presets.mid.units.slice().sort(function(a,b){return a-b;}).join()===key)return true;\n'
    '  if(C.presets&&C.presets.final&&C.presets.final.cap&&C.presets.final.units&&C.presets.final.units.slice().sort(function(a,b){return a-b;}).join()===key)return "final";\n'
    '  return false;\n'
    '}\n'
    'function levelTargets(n,mix){', count=1)
rep('var state={units:[],inds:[],midCap:false};',
    'var state={units:[],inds:[],midCap:false,finalCap:false};', count=1)
rep('cb.addEventListener("change",function(){state.midCap=false;readUnits();renderIndicators();updatePoolInfo();});',
    'cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;readUnits();renderIndicators();updatePoolInfo();});', count=1)
rep('cb.addEventListener("change",function(){state.midCap=false;readInds();updatePoolInfo();});',
    'cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;readInds();updatePoolInfo();});', count=1)
rep('var p=poolFor(state.units,state.inds,state.midCap);',
    'var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);', count=1)
rep('return {units:state.units.slice(),inds:state.inds.slice(),midCap:state.midCap,',
    'return {units:state.units.slice(),inds:state.inds.slice(),midCap:state.midCap,finalCap:state.finalCap,', count=1)
rep('return poolFor(T.scope.units,T.scope.inds,T.scope.midCap);',
    'return poolFor(T.scope.units,T.scope.inds,T.scope.finalCap?"final":T.scope.midCap);', count=1)
rep('scope:{units:s.units.slice(),inds:s.inds.slice(),midCap:!!s.midCap}',
    'scope:{units:s.units.slice(),inds:s.inds.slice(),midCap:!!s.midCap,finalCap:!!s.finalCap}', count=4)
rep('examCap:(s.units.slice().sort(function(a,b){return a-b;}).join()===(window.__COURSE?(window.__COURSE.presets.mid?window.__COURSE.presets.mid.units.slice().sort(function(a,b){return a-b;}).join():"none"):""))',
    'examCap:scopeCap(s.units||[])', count=2)
rep('return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.midCap);',
    'return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);', count=1)
rep('s.order,s.midCap,function(e)',
    's.order,s.finalCap?"final":s.midCap,function(e)', count=2)
rep('function setPreset(units,cap){state.units=units;state.inds=[];state.midCap=!!cap;unitCheckboxes();renderIndicators();updatePoolInfo();}',
    'function setPreset(units,cap){state.units=units;state.inds=[];state.midCap=(cap===true);state.finalCap=(cap==="final");unitCheckboxes();renderIndicators();updatePoolInfo();}', count=1)

# (2) Worked-example capability: varset tags its generator with the
# variant count; exampleCapable decides whether an entry can deal a
# question different from the one on screen (generator entries always
# can, var entries only with more than one variant, anything else
# would hand the student their own question back as its own
# example); the practice view offers the example button only for
# capable entries; and dealExample cycles back to the first dealt
# instance when no different example turns up in its draws (Jason's
# ruling, Nov 12, 2026).
rep('function varset(list){return function(){var f=pick(list);return f();};}',
    'function varset(list){var g=function(){var f=pick(list);return f();};g.variantCount=list.length;return g;}', count=1)
rep('function dealExample(i,n,prev){',
    'function exampleCapable(e){\n'
    '  // A worked example only helps when the entry can deal a question that\n'
    '  // differs from the one on screen. Generator entries always can; a var\n'
    '  // entry can only when its variant set holds more than one variant;\n'
    '  // anything else (single-variant sets, CR prompts) would hand the\n'
    '  // student their own question back as its own "example", answer and\n'
    '  // all, so no example is offered for those.\n'
    '  if(!e)return false;\n'
    '  if(e.kind==="gen")return true;\n'
    '  if(e.kind==="var")return ((e.gen&&e.gen.variantCount)||1)>1;\n'
    '  return false;\n'
    '}\n'
    'function dealExample(i,n,prev){', count=1)
rep('  return withSeed(sd,function(){var c=canonQ(q),pc=prev?canonQ(prev):null,t=null;\n'
    '    for(var k=0;k<12;k++){var cand=e.gen();cand._entry=e;t=cand;var cc=canonQ(cand);if(cc!==c&&cc!==pc)break;}',
    '  return withSeed(sd,function(){var c=canonQ(q),pc=prev?canonQ(prev):null,t=null,first=null,broke=false;\n'
    '    for(var k=0;k<12;k++){var cand=e.gen();cand._entry=e;if(!first)first=cand;t=cand;var cc=canonQ(cand);if(cc!==c&&cc!==pc){broke=true;break;}}\n'
    '    if(!broke)return first; // ran out of different examples: cycle back to the first instance', count=1)

# Worked examples match the question's shape (Jason's ruling,
# Nov 24, 2026): when an instance carries a shape in its params
# (_p.shape, set by multi-shape entries such as Math 1201 Unit 1's
# surface area and volume set), dealExample prefers a different
# instance of the same shape, drawing up to 40 candidates to find
# one; if none turns up it falls back to any different instance,
# then to the cycle-back rule. Entries whose instances carry no
# shape param deal exactly as before.
rep('  return withSeed(sd,function(){var c=canonQ(q),pc=prev?canonQ(prev):null,t=null,first=null,broke=false;\n'
    '    for(var k=0;k<12;k++){var cand=e.gen();cand._entry=e;if(!first)first=cand;t=cand;var cc=canonQ(cand);if(cc!==c&&cc!==pc){broke=true;break;}}\n'
    '    if(!broke)return first; // ran out of different examples: cycle back to the first instance\n'
    '    return t;});',
    '  return withSeed(sd,function(){var c=canonQ(q),pc=prev?canonQ(prev):null,t=null,first=null,fallback=null;\n'
    '    var key=(q._p&&q._p.shape)||null,cap=key?40:12;\n'
    '    for(var k=0;k<cap;k++){var cand=e.gen();cand._entry=e;if(!first)first=cand;var cc=canonQ(cand);if(cc===c||cc===pc)continue;if(!fallback)fallback=cand;if(!key||(cand._p&&cand._p.shape===key)){t=cand;break;}}\n'
    '    if(t)return t;\n'
    '    if(fallback)return fallback; // no same-shape example turned up: any different instance\n'
    '    return first;}); // nothing different turned up: cycle back to the first instance', count=1)
rep("'<button type=\"button\" class=\"alt\" data-ex=\"'+i+'\">'+L9(\"See a worked example\",\"Voir un exemple travaillé\")+'</button> ",
    "(exampleCapable(q._entry)?'<button type=\"button\" class=\"alt\" data-ex=\"'+i+'\">'+L9(\"See a worked example\",\"Voir un exemple travaillé\")+'</button> ':'')+'", count=1)

# (3) Text questions get a writing box (the Nov 13 writing-box fix,
# shell commit 626b84a): a text answer renders as a four-row textarea
# in the practice view instead of the one-line input, with its own
# .ans styling, and the accessibility text sizes apply to it too.
rep('  input[type=text].ans{width:170px;padding:8px;border:1px solid var(--line);border-radius:6px;font-size:.95rem;}',
    '  input[type=text].ans{width:170px;padding:8px;border:1px solid var(--line);border-radius:6px;font-size:.95rem;}\n'
    '  textarea.ans{display:block;width:100%;box-sizing:border-box;padding:8px;border:1px solid var(--line);border-radius:6px;font-size:.95rem;margin-top:4px;resize:vertical;}', count=1)
rep('  html[data-a11y-text="large"] #app .q input[type=text].ans{font-size:1.1rem;}',
    '  html[data-a11y-text="large"] #app .q input[type=text].ans,html[data-a11y-text="large"] #app .q textarea.ans{font-size:1.1rem;}', count=1)
rep('  html[data-a11y-text="xlarge"] #app .q input[type=text].ans{font-size:1.28rem;}',
    '  html[data-a11y-text="xlarge"] #app .q input[type=text].ans,html[data-a11y-text="xlarge"] #app .q textarea.ans{font-size:1.28rem;}', count=1)
rep("    }else{\n      html+='<p>'+L9(\"Your answer: \",\"Ta réponse : \")+'<input type=\"text\" class=\"ans\" id=\"ans'+i+'\" autocomplete=\"off\"></p>';",
    "    }else if(q.type===\"text\"){\n      html+='<p>'+L9(\"Your answer: \",\"Ta réponse : \")+'<textarea class=\"ans\" id=\"ans'+i+'\" rows=\"4\" autocomplete=\"off\"></textarea></p>';\n    }else{\n      html+='<p>'+L9(\"Your answer: \",\"Ta réponse : \")+'<input type=\"text\" class=\"ans\" id=\"ans'+i+'\" autocomplete=\"off\"></p>';", count=1)

# ---------- enrichment flag (Jason's ruling, Nov 13, 2026) ----------
# Content beyond the named indicators may live in a bank, flagged
# enrich on the entry (a property set in the bank module, exactly
# the way postMid and preFinal are set), but it never appears in
# random practice draws or generated exams unless a teacher
# deliberately includes it. The mechanism is entry-side and
# default-out everywhere:
# - poolFor excludes enrich entries unless enrichIncluded()
#   reports the current state includes them. enrichIncluded is
#   read through a typeof guard, so harnesses that extract
#   poolFor on its own keep the default (excluded). The state is
#   the Advanced tools checkbox enrChk when it is on the page,
#   else the hidCtl stash (the pkChk pattern), default false.
# - composeExam filters enrich entries unconditionally (its own
#   section in snippets/composeexam-generic.js.txt): no toggle
#   reaches exam or test composition, and they never enter the
#   constructed-response pools, which derive from the same pool.
# - The toggle lives in the teacher bar Advanced options block
#   beside the exam timer checkbox, is carried by settings()
#   (key enr), written to links by settingsToURL as enr=1 and
#   restored by applyURL into the stash and the checkbox, exactly
#   like the levels mix. It affects practice draws only. It
#   renders only when the active course's bank actually carries
#   an enrich entry (BANK.some on the flag), the same visibility
#   rule the prior knowledge switch below follows; a course with
#   no such entries shows neither control, and a link carrying
#   enr=1 there simply has no effect.
# - Pick from bank is the deliberate surface: tScopePool raises
#   PICKER_SCOPE around its poolFor calls so its lists include
#   enrichment entries in every view, and the picker marks them;
#   a drawn practice card marks them too (the Enrichment tag in
#   tags()). Picking one is an explicit per-question choice and
#   stays available in test view as well.
# No course without enrich entries changes behaviour anywhere:
# the filter test is a property no existing entry carries.
rep('  .tag.lvl{background:#4b5a61;} .tag.ind{background:var(--accent2);}',
    '  .tag.lvl{background:#4b5a61;} .tag.ind{background:var(--accent2);}\n'
    '  .tag.enr{background:#8a5a00;}', count=1)
rep('function poolFor(units,inds,cap,pred){\n'
    '  return BANK.filter(function(e){\n'
    '    if(pred&&!pred(e))return false;',
    '/* Enrichment (Nov 13, 2026): an entry flagged enrich carries\n'
    '   content beyond the named indicators of its course. Such\n'
    '   entries stay out of every automatic pool: poolFor excludes\n'
    '   them unless enrichIncluded() reports the current state\n'
    '   includes them, composeExam filters them unconditionally,\n'
    '   and the pick from bank lists (the one deliberate surface)\n'
    '   include them, marked, through PICKER_SCOPE. The flag is a\n'
    '   property on the entry, set in the bank module of the\n'
    '   course exactly the way postMid and preFinal are set. The\n'
    '   default is out, everywhere. */\n'
    'var PICKER_SCOPE=false;\n'
    'function enrichIncluded(){\n'
    '  if(typeof PICKER_SCOPE!=="undefined"&&PICKER_SCOPE)return true;\n'
    '  var el=null;\n'
    '  try{el=document.getElementById("enrChk");}catch(err){}\n'
    '  if(el)return !!el.checked;\n'
    '  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.enr:false;\n'
    '}\n'
    'function poolFor(units,inds,cap,pred){\n'
    '  return BANK.filter(function(e){\n'
    '    if(pred&&!pred(e))return false;\n'
    '    if(e.enrich&&!(typeof enrichIncluded==="function"&&enrichIncluded()))return false;', count=1)
rep('var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false};',
    'var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false};', count=1)
rep('  var mc=$("mcCountIn"),nc=$("ncCountIn"),l1=$("lv1"),l2=$("lv2"),l3=$("lv3"),pk=$("pkChk");',
    '  var mc=$("mcCountIn"),nc=$("ncCountIn"),l1=$("lv1"),l2=$("lv2"),l3=$("lv3"),pk=$("pkChk"),en=$("enrChk");', count=1)
rep('  if(pk)hidCtl.pk=!!pk.checked;',
    '  if(pk)hidCtl.pk=!!pk.checked;\n'
    '  if(en)hidCtl.enr=!!en.checked;', count=1)
rep('["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk"]',
    '["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk"]', count=1)
rep('    timer:($("timerChk")?$("timerChk").checked:false),',
    '    timer:($("timerChk")?$("timerChk").checked:false),\n'
    '    enr:enrichIncluded(),', count=1)
rep("  return '<span class=\"tag\">'+L9(\"Unit \",\"Unit\u00e9 \")+e.unit+'</span> '+(TEACHER?'<span class=\"tag ind\">'+e.indicators.join(\", \")+'</span> ':\"\")+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>';",
    "  return '<span class=\"tag\">'+L9(\"Unit \",\"Unit\u00e9 \")+e.unit+'</span> '+(TEACHER?'<span class=\"tag ind\">'+e.indicators.join(\", \")+'</span> ':\"\")+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'+(e.enrich?' <span class=\"tag enr\">Enrichment</span>':\"\");", count=1)
# Prior knowledge tag on the question card (Nov 24, 2026): the card
# flagged enrichment but not prior knowledge, so a PK question in a
# student set looked like any other question even though the demo
# script (and the summary's naming) calls PK questions flagged.
# Mirror the enrichment tag: a "Prior knowledge" pill on PK cards.
rep("+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'+(e.enrich?' <span class=\"tag enr\">Enrichment</span>':\"\");",
    "+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'+(e.enrich?' <span class=\"tag enr\">Enrichment</span>':\"\")+((typeof isPK===\"function\"&&isPK(e))?' <span class=\"tag pk\">'+L9(\"Prior knowledge\",\"Connaissances préalables\")+'</span>':\"\");", count=1)
# Level basis label on the question card (Nov 25, 2026): in teacher
# mode, an audited entry's level pill names the criterion that
# decided its level under the adopted criteria card, in the form
# "Level 3 · judgement test". The phrases come from the bank's
# LEVELBASIS manifest (assemble-bank.py). Screen only: tags() feeds
# the online card renderer alone; the sheet and exam renderers build
# their own Unit and Level line and exports never call tags(), so
# print and exports stay Unit and Level only. Students never see it.
rep("+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+'</span>'+(e.enrich?",
    "+'<span class=\"tag lvl\">'+L9(\"Level \",\"Niveau \")+e.level+((TEACHER&&typeof LEVELBASIS!==\"undefined\"&&LEVELBASIS&&LEVELBASIS[e.id])?(\" \u00b7 \"+LEVELBASIS[e.id]):\"\")+'</span>'+(e.enrich?", count=1)
rep('function tScopePool(){\n'
    '  if(!T)return [];\n'
    '  if(T.view==="exam")return poolFor(T.scope.units,T.scope.inds,T.scope.examCap,function(e){return T.scope.includePK||!isPK(e);});\n'
    '  return poolFor(T.scope.units,T.scope.inds,T.scope.finalCap?"final":T.scope.midCap);\n'
    '}',
    'function tScopePool(){\n'
    '  if(!T)return [];\n'
    '  /* Pick from bank is the deliberate surface: its pool includes\n'
    '     enrichment entries (marked in the list) whatever the practice\n'
    '     toggle says, because picking one is an explicit per-question\n'
    '     choice. Automatic draws and composition stay fenced. */\n'
    '  PICKER_SCOPE=true;\n'
    '  var p;\n'
    '  if(T.view==="exam")p=poolFor(T.scope.units,T.scope.inds,T.scope.examCap,function(e){return T.scope.includePK||!isPK(e);});\n'
    '  else p=poolFor(T.scope.units,T.scope.inds,T.scope.finalCap?"final":T.scope.midCap);\n'
    '  PICKER_SCOPE=false;\n'
    '  return p;\n'
    '}', count=1)
rep('+" \\u00B7 Level "+e.level+" \\u2014 "+esc(desc)',
    '+" \\u00B7 Level "+e.level+(e.enrich?" \\u00B7 Enrichment":"")+": "+esc(desc)', count=1)
rep("')</label></div></div><div id=\"tPicker\" hidden></div></div>';",
    "')</label>'+(BANK.some(function(e){return !!e.enrich;})?'<label><input type=\"checkbox\" id=\"enrChk\"'+(settings().enr?\" checked\":\"\")+'> Include enrichment questions (beyond the named indicators; practice draws only, never in composed tests or exams)</label>':\"\")+'</div></div><div id=\"tPicker\" hidden></div></div>';", count=1)
rep('  if(s.timer)p.set("tm","1");',
    '  if(s.timer)p.set("tm","1");\n'
    '  if(s.enr)p.set("enr","1");', count=1)
rep('  if(p.get("pk")==="1"&&$("pkChk"))$("pkChk").checked=true;',
    '  if(p.get("pk")==="1"&&$("pkChk"))$("pkChk").checked=true;\n'
    '  if(p.get("enr")==="1"){hidCtl.enr=true;if($("enrChk"))$("enrChk").checked=true;}', count=1)

# ---------- prior knowledge practice switch (Jason, Nov 13, 2026) ----------
# The mirror image of enrichment, approved in the same pass:
# prior knowledge entries (indicators coded PK, or the pkFlag
# property set in a bank module by the flagging pass below;
# isPK in the shell reads both) sit in
# practice pools by default, and Advanced tools gains an
# "Include prior knowledge questions" switch that can keep them
# out of practice draws. Default: included, which is today's
# behaviour exactly. The differences from enrichment follow from
# the opposite default:
# - The filter lives in drawSet, the one funnel every automatic
#   practice draw passes through (online sets and sheets alike),
#   NOT in poolFor: poolFor is shared with composeExam, whose
#   pkPracticeOnly and includePK scope behaviour must stay
#   exactly as built in every environment, and a poolFor-level
#   filter would silently couple the practice switch to it.
#   Inside drawSet the filter fires only when pkIncluded() is
#   defined and reports off, so harnesses without the accessor
#   draw exactly as today. Pick from bank pools come from
#   poolFor through tScopePool, so explicit picks of PK entries
#   stay available whatever the switch says, the same
#   deliberate-surface treatment enrichment gets.
# - The link form is pkin=0 (the key=0 pattern for a default-on
#   setting): settingsToURL writes it only when the switch is
#   off, applyURL restores it into the stash and the checkbox.
# - The switch renders only when the active course's bank
#   actually carries prior knowledge entries (BANK.some(isPK));
#   every other course's Advanced tools are unchanged.
# - The flagging pass (later on Nov 13, 2026): the audit found
#   prior knowledge items in eleven more courses tagged with
#   current-course codes, invisible to the code-based check.
#   Jason's standard: an item is prior knowledge only when it
#   assesses nothing on the current course's indicator list.
#   The 24 approved entries carry a pkFlag property set in
#   their bank modules, and isPK now reads the flag alongside
#   the codes; the rep below makes that extension.
rep('function isPK(e){return e.indicators.some(function(c){return c.indexOf(\"PK\")===0;});} /* shim: this bank carries no PK-coded indicators, so this is always false here; the teacher block calls it. */',
    'function isPK(e){return !!e.pkFlag||e.indicators.some(function(c){return c.indexOf(\"PK\")===0;});} /* Prior knowledge: an entry counts when it carries a PK-coded indicator (the Math 2201 guide codes PK.1 and PK.2) or the pkFlag property set in its bank module by the flagging pass of Nov 13, 2026: entries whose assessed target belongs to an earlier course, approved family by family under the assessed-target standard (see the prior knowledge audit). */', count=1)
rep('  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.enr:false;\n'
    '}',
    '  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.enr:false;\n'
    '}\n'
    '/* Prior knowledge in practice (Nov 13, 2026): PK-coded entries\n'
    '   sit in practice pools by default, the mirror image of\n'
    '   enrichment. pkIncluded() reports the Advanced tools switch\n'
    '   (the checkbox pkInChk when it is on the page, else the\n'
    '   hidCtl stash), defaulting to included: the behaviour the\n'
    '   apps have always had. drawSet filters PK entries out of\n'
    '   the practice pool when the switch is deliberately off;\n'
    '   poolFor is shared with exam composition, whose includePK\n'
    '   scope rule is separate and untouched, so the filter lives\n'
    '   in drawSet, the practice draw funnel, and nowhere else. */\n'
    'function pkIncluded(){\n'
    '  var el=null;\n'
    '  try{el=document.getElementById("pkInChk");}catch(err){}\n'
    '  if(el)return !!el.checked;\n'
    '  return (typeof hidCtl!=="undefined"&&hidCtl)?hidCtl.pkIn!==false:true;\n'
    '}', count=1)
rep('  var pool=poolFor(units,inds,cap,pred);if(!pool.length||n<1)return{items:[],short:0,pool:0,thin:false};',
    '  var pool=poolFor(units,inds,cap,pred);\n'
    '  if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n'
    '  if(!pool.length||n<1)return{items:[],short:0,pool:0,thin:false};', count=1)
rep('var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false};',
    'var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:true};', count=1)
rep('pk=$("pkChk"),en=$("enrChk");',
    'pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk");', count=1)
rep('  if(en)hidCtl.enr=!!en.checked;',
    '  if(en)hidCtl.enr=!!en.checked;\n'
    '  if(pi)hidCtl.pkIn=!!pi.checked;', count=1)
rep('"pkChk","enrChk"]',
    '"pkChk","enrChk","pkInChk"]', count=1)
rep('    enr:enrichIncluded(),',
    '    enr:enrichIncluded(),\n'
    '    pkIn:pkIncluded(),', count=1)
rep("'> Include enrichment questions (beyond the named indicators; practice draws only, never in composed tests or exams)</label>':\"\")+'</div></div><div id=\"tPicker\" hidden></div></div>';",
    "'> Include enrichment questions (beyond the named indicators; practice draws only, never in composed tests or exams)</label>':\"\")+(BANK.some(function(e){return isPK(e);})?'<label><input type=\"checkbox\" id=\"pkInChk\"'+(settings().pkIn?\" checked\":\"\")+'> Include prior knowledge questions (practice draws only; tests and exams treat prior knowledge separately)</label>':\"\")+'</div></div><div id=\"tPicker\" hidden></div></div>';", count=1)
rep('  if(s.enr)p.set("enr","1");',
    '  if(s.enr)p.set("enr","1");\n'
    '  if(!s.pkIn)p.set("pkin","0");', count=1)
rep('  if(p.get("enr")==="1"){hidCtl.enr=true;if($("enrChk"))$("enrChk").checked=true;}',
    '  if(p.get("enr")==="1"){hidCtl.enr=true;if($("enrChk"))$("enrChk").checked=true;}\n'
    '  if(p.get("pkin")==="0"){hidCtl.pkIn=false;if($("pkInChk"))$("pkInChk").checked=false;}', count=1)

# ---------- theme coherence (Nov 13, 2026) ----------
# Display settings persist per course (A11Y_KEY is the course storage
# prefix plus "-a11y-v1"), which left the course picker permanently in
# the default light theme: a student who chose dark inside a course was
# met by a light picker on the way back out, and the picker had no way
# to set the "app" key at all. Four changes share the theme through
# the global "app-a11y-v1" key: a11ySave mirrors the theme into the
# global key whenever a course saves; the pre-paint bootstrap and
# a11yLoad both inherit the global theme when the active key carries
# none of its own (a saved per-course choice, light or dark, still
# wins); and the picker carries
# a Dark mode toggle that flips the attribute and writes the global
# key (its markup, CSS and wiring live with the picker strings above).
# The inheritance has to live in a11yLoad as well as the bootstrap:
# a11yApply re-derives the attributes from a11yLoad's result, so a
# theme only the bootstrap knew about was stripped again on boot.
rep('function a11ySave(){var store=a11yStore();if(!store)return;try{store.setItem(A11Y_KEY,JSON.stringify(a11y));}catch(e){}}',
    'function a11ySave(){var store=a11yStore();if(!store)return;try{store.setItem(A11Y_KEY,JSON.stringify(a11y));}catch(e){}\n'
    '  if(A11Y_KEY!=="app-a11y-v1"){try{var g={};var raw=store.getItem("app-a11y-v1");if(raw)g=JSON.parse(raw)||{};g.theme=a11y.theme;store.setItem("app-a11y-v1",JSON.stringify(g));}catch(e){}}}',
    count=1)
rep('  var raw=store.getItem((window.__COURSE?window.__COURSE.storagePrefix:"app")+"-a11y-v1");if(!raw)return;\n'
    '  var p=JSON.parse(raw);if(!p)return;',
    '  var raw=store.getItem((window.__COURSE?window.__COURSE.storagePrefix:"app")+"-a11y-v1");\n'
    '  var p=null;if(raw){try{p=JSON.parse(raw);}catch(e){}}\n'
    '  if(!p||typeof p.theme==="undefined"){try{var graw=store.getItem("app-a11y-v1");if(graw){var gp=JSON.parse(graw);if(gp&&gp.theme==="dark"){if(!p)p={};p.theme="dark";}}}catch(e){}}\n'
    '  if(!p)return;',
    count=1)
rep('  var had=false,store=a11yStore();\n'
    '  if(store){try{var raw=store.getItem(A11Y_KEY);if(raw){var p=JSON.parse(raw);if(p){had=true;\n'
    '    if(p.text==="std"||p.text==="large"||p.text==="xlarge")a11y.text=p.text;\n'
    '    if(p.theme==="light"||p.theme==="dark")a11y.theme=p.theme;',
    '  var had=false,hadTheme=false,store=a11yStore();\n'
    '  if(store){try{var raw=store.getItem(A11Y_KEY);if(raw){var p=JSON.parse(raw);if(p){had=true;\n'
    '    if(p.text==="std"||p.text==="large"||p.text==="xlarge")a11y.text=p.text;\n'
    '    if(p.theme==="light"||p.theme==="dark"){a11y.theme=p.theme;hadTheme=true;}',
    count=1)
rep('    a11y.font=!!p.font;a11y.spacing=!!p.spacing;a11y.motion=!!p.motion;}}}catch(e){}}',
    '    a11y.font=!!p.font;a11y.spacing=!!p.spacing;a11y.motion=!!p.motion;}}}catch(e){}}\n'
    '  if(store&&!hadTheme&&A11Y_KEY!=="app-a11y-v1"){try{var graw=store.getItem("app-a11y-v1");if(graw){var gp=JSON.parse(graw);if(gp&&(gp.theme==="light"||gp.theme==="dark"))a11y.theme=gp.theme;}}catch(e){}}',
    count=1)

# ---------- dark theme contrast (Nov 13, 2026) ----------
# The dark theme swaps --ink/--bg/--card but never --accent, so alt
# buttons (picker filter chips, picker course buttons, secondary
# buttons in courses) rendered their text and borders in the light
# theme's teal #0f766e on the dark card #1a232a, about 3:1 contrast.
# In dark only, alt-button text and borders take the theme's bright
# teal #5eead4 (about 11:1 on the card), the same colour the dark
# theme already uses for summaries and the picker's pressed toggle;
# the All courses link gets the matching rule with the header CSS
# above, and the picker style string restores the pressed chips' navy
# fill, which the dark alt background override otherwise flattens.
rep('  html[data-a11y-theme="dark"] button.alt{background:var(--card);}',
    '  html[data-a11y-theme="dark"] button.alt{background:var(--card);}\n'
    '  html[data-a11y-theme="dark"] button.alt{color:#5eead4;border-color:#5eead4;}',
    count=1)

# ---------- hint box dark contrast and report form name (Nov 14, 2026) ----------
# The hint box kept its light cream background in dark mode while its
# text inherited the dark theme's near-white ink, so hints rendered
# almost invisibly (found live on Earth Systems 3209). The base rule
# above now pins the light ink colour, and in dark mode the box takes
# the worked solution's warm dark background with the theme ink.
rep('  html[data-a11y-theme="dark"] .exbox{background:#1d2a1a;border-color:#4a6741;}',
    '  html[data-a11y-theme="dark"] .exbox{background:#1d2a1a;border-color:#4a6741;}\n'
    '  html[data-a11y-theme="dark"] .hintbox{background:#2b2118;color:var(--ink);}',
    count=1)
# The shared report form was renamed from "Math Review Apps" to
# "CDLI Review Apps" when the apps branched beyond math; the comment
# above the REPORT_FORM constant still used the old name.
rep('/* Report-a-problem: one Google Form, "Math Review Apps: Report a Problem", serves',
    '/* Report-a-problem: one Google Form, "CDLI Review Apps: Report a Problem", serves',
    count=1)



# ---------- interrupted-set resume and sheet item numbering (Nov 14, 2026) ----------
# Two changes commissioned by Jason on November 14, 2026, built into
# the shipped shell and back-ported here in the same pass, in the
# back-port manner: each rep anchors on the shipped text it amends
# and runs late, after the French layer.
#
# (1) Interrupted-set resume (snippets/resume.js.txt): the
# in-progress state of the set on screen is kept in localStorage
# per course; when the identical set is drawn or opened again a
# banner offers Resume or Start fresh. The module is inserted
# before tRebuildFromURL; renderOnline and renderExam call
# resumeAfterRender at their tails; the Advanced tools restore
# re-baselines the save after putting a set back; the boot
# dispatch ends with resumeBootCheck for a saved exam. The
# .resumebar rule rides on the .sheetPrev CSS rule.
#
# (2) Sheet item numbering: on the practice sheet, the exam paper
# and the answer key appendix, the item number used to sit in its
# own paragraph with the question in a block below it, so the Word
# export carried the break and every exported item needed hand
# editing. The number now leads a .qline block that also carries
# the prompt (or, in the appendix, the worked solution) in a span
# keeping the prompt class, so number and stem share one line on
# screen, in print and in the generated .docx. A div wrapper, not
# a paragraph, so a stem containing a table is not split by the
# HTML parser; the .qline rule above carries the paragraph
# spacing the number paragraph used to provide.
resume = (ROOT / "snippets" / "resume.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('function tRebuildFromURL(){', resume + '\nfunction tRebuildFromURL(){', count=1)
rep('  .sheetPrev{border:1px solid var(--line);background:#fff;color:#16281f;padding:20px;border-radius:6px;margin-top:12px;}',
    '  .sheetPrev{border:1px solid var(--line);background:#fff;color:#16281f;padding:20px;border-radius:6px;margin-top:12px;}\n  .resumebar{border:1px solid var(--acc);background:var(--card);border-radius:6px;padding:12px 14px;margin:0 0 12px;}\n  .qline{margin:1em 0;}', count=1)
rep('  tWireOnline();\n  if(scroll!==false)box.scrollIntoView({behavior:scrollBehavior()});\n}',
    '  tWireOnline();\n  resumeAfterRender("online");\n  if(scroll!==false)box.scrollIntoView({behavior:scrollBehavior()});\n}', count=1)
rep('  tWireExam();\n}',
    '  tWireExam();\n  resumeAfterRender("exam");\n}', count=1)
rep('    renderOnline(false);\n    advRestoreOnlineState(P);\n    return true;',
    '    renderOnline(false);\n    advRestoreOnlineState(P);\n    _resumeAppliedSig=_resumeLiveSig;resumeSaveNow();\n    return true;', count=1)
rep('    renderExam();advRestorePreview(P,"exam");\n    return true;\n  }\n  return false;\n}',
    '    renderExam();advRestorePreview(P,"exam");\n    _resumeAppliedSig=_resumeLiveSig;resumeSaveNow();\n    return true;\n  }\n  return false;\n}', count=1)  # anchor carries the Dec 10 typed-preview restore
rep('else{startOnline();}\n}\n}\n</script>',
    'else{startOnline();}\n}\nresumeBootCheck();\n}\n</script>', count=1)
# Code entry routing, continued (see the printcode section): the
# teacher bar call lands here, after the whole boot dispatch and
# its resume check, because this rep's rewrite of the dispatch
# tail is the last one the tail receives. It no-ops unless the
# arrival was by code and a practice set is on screen.
rep('else{startOnline();}\n}\nresumeBootCheck();\n}\n</script>',
    'else{startOnline();}\n}\ntCodeTeacherBar();\nresumeBootCheck();\n}\n</script>', count=1)
rep('paper+=\'<div class="pq"><p><b>\'+n+\'.</b></p><div class="prompt">\'+stepHTML(q.prompt)+\'</div>\';',
    'paper+=\'<div class="pq"><div class="qline"><b>\'+n+\'.</b> <span class="prompt">\'+stepHTML(q.prompt)+\'</span></div>\';', count=1)
rep('paper+=\'<div class="pq"><p><b>\'+n+\'.</b> <span style="font-size:.85rem;color:#555;">(\'+it.marks+L9(" marks)"," points)")+\'</span></p><div class="prompt">\'+stepHTML(pseg?pseg.segs[0]:q.prompt)+\'</div>\';',
    'paper+=\'<div class="pq"><div class="qline"><b>\'+n+\'.</b> <span style="font-size:.85rem;color:#555;">(\'+it.marks+L9(" marks)"," points)")+\'</span> <span class="prompt">\'+stepHTML(pseg?pseg.segs[0]:q.prompt)+\'</span></div>\';', count=1)  # exam item head carries the first prompt segment only when the item splits into parts (Dec 17, 2026: working space after each part on exams too, sheetPromptSegs in the chassis)
rep('html+=\'<div class="pq"><p><b>\'+(i+1)+\'.</b> <span style="font-size:.8rem;color:#555;">(\'+L9("Unit ","Unité ")+q._entry.unit+\' \\u00B7 \'+L9("Level ","Niveau ")+q._entry.level+\')</span></p><div class="prompt">\'+stepHTML(pseg?pseg.segs[0]:q.prompt)+\'</div>\';',
    'html+=\'<div class="pq"><div class="qline"><b>\'+(i+1)+\'.</b> <span style="font-size:.8rem;color:#555;">(\'+L9("Unit ","Unité ")+q._entry.unit+\' \\u00B7 \'+L9("Level ","Niveau ")+q._entry.level+\')</span> <span class="prompt">\'+stepHTML(pseg?pseg.segs[0]:q.prompt)+\'</span></div>\';', count=1)  # sheet item head carries the first prompt segment only when the item splits into parts (Dec 16, 2026: working space after each part, sheetPromptSegs in the chassis)
rep('key+=\'<div class="solp"><p><b>\'+(ix+1)+\'.</b> <b>(\'+"ABCD"[q.correct]+\')</b></p><div>\'+stepHTML(q.solution)+\'</div></div>\';',
    'key+=\'<div class="solp"><div class="qline"><b>\'+(ix+1)+\'.</b> <b>(\'+"ABCD"[q.correct]+\')</b> \'+stepHTML(q.solution)+\'</div></div>\';', count=1)


# ---------- prose CR self-check (Nov 14, 2026) ----------
# Prose constructed response (a text question whose shortest
# accepted answer runs longer than PROSE_TEXT_MIN characters)
# cannot be marked by exact match, so Check opens the worked
# solution and the student rates their own answer against the
# model answer and marking points. The reps below carry the
# shipped text verbatim: the selfrate styles and their dark
# overrides, the rating control in the online renderer and its
# wiring, the checkQ prose branch and the self-check functions,
# and the rating fields in the answer-state capture and restore
# paths (resume, Advanced tools handoff, teacher set sync).
rep('  .hintbox{margin:8px 0;padding:8px 12px;border-left:4px solid #f2b134;background:#fff8e6;color:#1c2b33;border-radius:0 8px 8px 0;line-height:1.5;}\n  .exbox .opts label{display:block;margin:3px 0;}',
    '  .hintbox{margin:8px 0;padding:8px 12px;border-left:4px solid #f2b134;background:#fff8e6;color:#1c2b33;border-radius:0 8px 8px 0;line-height:1.5;}\n  .selfrate{margin:8px 0;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:#f4f7fb;line-height:1.5;}\n  .selfrate .srlead{margin:0 0 8px;font-size:.9rem;}\n  .selfrate .srbtns{margin:0;}\n  button.rated{background:var(--accent);color:#fff;border-color:var(--accent);}\n  .exbox .opts label{display:block;margin:3px 0;}', count=1)
rep('  html[data-a11y-theme="dark"] button.alt{background:var(--card);}\n  html[data-a11y-theme="dark"] button.alt{color:#5eead4;border-color:#5eead4;}',
    '  html[data-a11y-theme="dark"] button.alt{background:var(--card);}\n  html[data-a11y-theme="dark"] button.alt{color:#5eead4;border-color:#5eead4;}\n  html[data-a11y-theme="dark"] .selfrate{background:#16202a;border-color:#33475c;}\n  html[data-a11y-theme="dark"] button.rated{background:#0f766e;color:#fff;border-color:#0f766e;}', count=1)
rep('+\'</b> \'+stepHTML(q.solution)+\'</div>\'\n      +\'<p class="reprow">',
    '+\'</b> \'+stepHTML(q.solution)+\'</div>\'\n      +(isProseText(q)?\'<div class="selfrate" id="sr\'+i+\'" hidden><p class="srlead">\'+L9("Compare your answer with the model answer and the marking points. How did you do?","Compare ta réponse avec la réponse modèle et les points de notation. Comment t\'en es-tu sorti ?")+\'</p><p class="srbtns"><button type="button" class="alt" data-rate="got" data-rateq="\'+i+\'">\'+L9("I got it","Je l\'ai réussie")+\'</button> <button type="button" class="alt" data-rate="part" data-rateq="\'+i+\'">\'+L9("I got part of it","Je l\'ai réussie en partie")+\'</button> <button type="button" class="alt" data-rate="missed" data-rateq="\'+i+\'">\'+L9("I missed it","Je l\'ai manquée")+\'</button></p></div>\':\'\')\n      +\'<p class="reprow">', count=1)
rep('Array.prototype.forEach.call(box.querySelectorAll("[data-hint]"),function(b){b.addEventListener("click",function(){showHint(+b.getAttribute("data-hint"));});});',
    'Array.prototype.forEach.call(box.querySelectorAll("[data-hint]"),function(b){b.addEventListener("click",function(){showHint(+b.getAttribute("data-hint"));});});\n  Array.prototype.forEach.call(box.querySelectorAll("[data-rate]"),function(b){b.addEventListener("click",function(){rateProse(+b.getAttribute("data-rateq"),b.getAttribute("data-rate"));});});', count=1)
rep('  else{var t=($("ans"+i).value||"").trim().toLowerCase().replace(/\\s+/g," ");ok=q.answers.some(function(a){return t===a.replace(/\\s+/g," ");});}',
    '  else if(isProseText(q)){checkProse(i);return;}\n  else{var t=($("ans"+i).value||"").trim().toLowerCase().replace(/\\s+/g," ");ok=q.answers.some(function(a){return t===a.replace(/\\s+/g," ");});}', count=1)
rep('  if(ok)$("sol"+i).classList.remove("show");\n}',
    '  if(ok)$("sol"+i).classList.remove("show");\n}\n/* ============ Prose constructed response: self-check (Nov 2026) ============\n   A text question counts as prose when even its shortest accepted\n   answer runs longer than PROSE_TEXT_MIN characters: the banked\n   answers are concept phrases or a full model sentence, not a short\n   answer a student could reproduce verbatim. (The threshold came\n   from a survey of every bank, Nov 14, 2026: precise short answers,\n   formulas, names and orderings top out in the low thirties, while\n   prose concept phrases start at 37.) Exact match cannot mark prose:\n   a genuine answer in the student\'s own words never equals the\n   banked string, so "Idk" and a good paragraph scored alike.\n   Checking a prose answer therefore opens the worked solution (the\n   model answer and marking points, closing the hint and the worked\n   example the way opening the solution always does) and asks the\n   student to rate their own answer. "I got it" counts as correct;\n   the other two count as not correct. The rating is recorded\n   exactly once, like any other check; changing it afterwards moves\n   the counters with the change rather than double-counting, which\n   betters the first-check-sticks behaviour of the auto-marked\n   types. Short text answers keep the exact-match check above. */\nvar PROSE_TEXT_MIN=36;\nfunction isProseText(q){return !!q&&q.type==="text"&&!!q.answers&&q.answers.length>0&&Math.min.apply(null,q.answers.map(function(a){return String(a).length;}))>PROSE_TEXT_MIN;}\nfunction proseReveal(i){\n  var sol=$("sol"+i);if(sol&&!sol.classList.contains("show")){sol.classList.add("show");setSolLabel(i,true);}\n  closeScaffolding(i);\n  var sr=$("sr"+i);if(sr)sr.hidden=false;\n}\nfunction checkProse(i){\n  var q=current[i];if(!q)return;\n  var fb=$("fb"+i);if(!fb)return;\n  var txt=($("ans"+i).value||"").trim();\n  if(!fb.dataset.done&&txt===""){\n    fb.innerHTML=\'<span class="notyet">\'+L9("Write an answer first.","Écris d\'abord une réponse.")+\'</span> \'+L9("Then compare it with the model answer and rate how you did.","Compare-la ensuite avec la réponse modèle, puis note comment tu t\'en es sorti.");\n    fb.classList.add("show");return;\n  }\n  if(!fb.dataset.done){fb.innerHTML="";fb.classList.remove("show");}\n  proseReveal(i);\n}\nfunction applyRateVisual(i,rate){\n  var sr=$("sr"+i);if(!sr)return;\n  sr.dataset.selfrate=rate||"";sr.hidden=false;\n  Array.prototype.forEach.call(sr.querySelectorAll("[data-rate]"),function(b){var on=!!rate&&b.getAttribute("data-rate")===rate;b.classList.toggle("rated",on);b.setAttribute("aria-pressed",on?"true":"false");});\n}\nfunction rateProse(i,rate){\n  var q=current[i];if(!q)return;\n  var fb=$("fb"+i);if(!fb)return;\n  var sr=$("sr"+i);\n  var prev=sr?(sr.dataset.selfrate||""):"";\n  var ok=(rate==="got");\n  if(!fb.dataset.done){\n    fb.dataset.done="1";checkedCount++;if(ok)correctCount++;\n  }else if(prev&&(prev==="got")!==ok){\n    correctCount+=ok?1:-1;\n  }\n  setResults[i]={ok:ok,inds:(q._entry?q._entry.indicators.slice():[])};\n  applyRateVisual(i,rate);\n  fb.classList.add("show");\n  fb.innerHTML=(rate==="got"?(\'<span class="ok">\'+L9("You marked this: I got it.","Tu as noté : je l\'ai réussie.")+\'</span> \'+L9("Nice work.","Beau travail.")):rate==="part"?(\'<span class="notyet">\'+L9("You marked this: I got part of it.","Tu as noté : je l\'ai réussie en partie.")+\'</span> \'+L9("Look at the marking points to see what was missing.","Regarde les points de notation pour voir ce qui manquait.")):(\'<span class="notyet">\'+L9("You marked this: I missed it.","Tu as noté : je l\'ai manquée.")+\'</span> \'+L9("Read the model answer and the marking points, then practise this idea again soon.","Lis la réponse modèle et les points de notation, puis pratique cette idée de nouveau bientôt.")));\n  updateScore();maybeSummary();\n}', count=1)
rep('(isProseText(q)?\'<div class="selfrate"',
    '(q.type==="text"?\'<div class="selfrate"', count=1)
rep('types. Short text answers keep the exact-match check above. */',
    'types. Short text answers keep the exact-match check above as a confirmation only: since Nov 24, 2026 a mismatch is not judged "Not quite" but handed to this same self-assessment (see textSelfAssess). */', count=1)
rep('  else{var t=($("ans"+i).value||"").trim().toLowerCase().replace(/\\s+/g," ");ok=q.answers.some(function(a){return t===a.replace(/\\s+/g," ");});}',
    '  else{var t=($("ans"+i).value||"").trim().toLowerCase().replace(/\\s+/g," ");ok=q.answers.some(function(a){return t===a.replace(/\\s+/g," ");});}\n  if(q.type==="text"&&!ok){textSelfAssess(i,t);return;}', count=1)
rep('  updateScore();maybeSummary();\n}\nfunction gradeAll(){',
    '  updateScore();maybeSummary();\n}\nfunction textSelfAssess(i,t){\n  /* Short text answers: a mismatch is not a verdict (Nov 24, 2026).\n     The exact-match check in checkQ still confirms a match, but a\n     typed answer that does not match is no longer judged "Not\n     quite": the worked solution opens and the student rates their\n     answer on the same 3-point scale as a prose answer, and\n     rateProse records the rating as the result. An empty box\n     earns the write-first prompt, as with prose. Once a question\n     is recorded, or handed over once, later checks change\n     nothing. Numeric and multiple choice checks are unchanged. */\n  var fb=$("fb"+i);if(!fb)return;\n  if(fb.dataset.done||fb.dataset.selfassess)return;\n  if(t===""){\n    fb.innerHTML=\'<span class="notyet">\'+L9("Write an answer first.","Écris d\'abord une réponse.")+\'</span> \'+L9("Then compare it with the worked solution and rate how you did.","Compare-la ensuite avec la solution détaillée, puis note comment tu t\'en es sorti.");\n    fb.classList.add("show");return;\n  }\n  fb.dataset.selfassess="1";\n  fb.innerHTML=\'<span class="notyet">\'+L9("Not an exact match.","Pas une correspondance exacte.")+\'</span> \'+L9("Compare your answer with the worked solution below, then rate how you did.","Compare ta réponse avec la solution détaillée ci-dessous, puis note comment tu t\'en es sorti.");\n  fb.classList.add("show");\n  proseReveal(i);\n}\nfunction gradeAll(){', count=1)
rep('        var o={given:null,done:false,fbShown:false,fb:"",fbt:"",sol:false,hintStage:0,hintShown:false,hintHtml:"",exOpen:false,exq:null,exn:0,repOpen:false,repType:"",repNote:""};',
    '        var o={given:null,done:false,fbShown:false,fb:"",fbt:"",sol:false,hintStage:0,hintShown:false,hintHtml:"",exOpen:false,exq:null,exn:0,repOpen:false,repType:"",repNote:"",selfRate:"",srShown:false};', count=1)
rep('    var o={given:null,givenText:null,done:false,fbShown:false,fb:"",fbt:"",sol:false,hintStage:0,hintShown:false,hintHtml:"",exOpen:false,exq:null,exn:0,repOpen:false,repType:"",repNote:""};',
    '    var o={given:null,givenText:null,done:false,fbShown:false,fb:"",fbt:"",sol:false,hintStage:0,hintShown:false,hintHtml:"",exOpen:false,exq:null,exn:0,repOpen:false,repType:"",repNote:"",selfRate:"",srShown:false};', count=1)
rep('        var hb=$("hint"+i);if(hb){o.hintStage=+(hb.dataset.stage||0);o.hintShown=!hb.hidden;o.hintHtml=hb.innerHTML;}\n        var xb=$("ex"+i);if(xb){o.exOpen=!xb.hidden;o.exn=+(xb.dataset.exn||0);if(xb._exq)o.exq=advQSer(xb._exq);}',
    '        var hb=$("hint"+i);if(hb){o.hintStage=+(hb.dataset.stage||0);o.hintShown=!hb.hidden;o.hintHtml=hb.innerHTML;}\n        var srb=$("sr"+i);if(srb){o.selfRate=srb.dataset.selfrate||"";o.srShown=!srb.hidden;}\n        var xb=$("ex"+i);if(xb){o.exOpen=!xb.hidden;o.exn=+(xb.dataset.exn||0);if(xb._exq)o.exq=advQSer(xb._exq);}', count=1)
rep('    var hb=$("hint"+i);if(hb){o.hintStage=+(hb.dataset.stage||0);o.hintShown=!hb.hidden;o.hintHtml=hb.innerHTML;}\n    var xb=$("ex"+i);if(xb){o.exOpen=!xb.hidden;o.exn=+(xb.dataset.exn||0);if(xb._exq)o.exq=advQSer(xb._exq);}',
    '    var hb=$("hint"+i);if(hb){o.hintStage=+(hb.dataset.stage||0);o.hintShown=!hb.hidden;o.hintHtml=hb.innerHTML;}\n    var srb=$("sr"+i);if(srb){o.selfRate=srb.dataset.selfrate||"";o.srShown=!srb.hidden;}\n    var xb=$("ex"+i);if(xb){o.exOpen=!xb.hidden;o.exn=+(xb.dataset.exn||0);if(xb._exq)o.exq=advQSer(xb._exq);}', count=1)
rep('    var hb=$("hint"+i);if(hb&&o.hintStage){hb.dataset.stage=String(o.hintStage);if(o.hintShown){hb.innerHTML=o.hintHtml;hb.hidden=false;}}',
    '    var hb=$("hint"+i);if(hb&&o.hintStage){hb.dataset.stage=String(o.hintStage);if(o.hintShown){hb.innerHTML=o.hintHtml;hb.hidden=false;}}\n    if(o.selfRate||o.srShown)applyRateVisual(i,o.selfRate||"");', count=1)
rep('  return st.some(function(o){return !!o&&((o.given!==null&&o.given!=="")||o.done||o.fbShown||o.sol||o.hintStage>0||o.exOpen||o.repOpen);});',
    '  return st.some(function(o){return !!o&&((o.given!==null&&o.given!=="")||o.done||o.fbShown||o.sol||o.hintStage>0||o.exOpen||o.repOpen||o.selfRate||o.srShown);});', count=1)
rep('    var o={done:false,ok:false,given:null,fb:"",sol:false,exOpen:false,exq:null,exn:0};',
    '    var o={done:false,ok:false,given:null,fb:"",sol:false,exOpen:false,exq:null,exn:0,selfRate:"",srShown:false};', count=1)
rep('    var exb=$("ex"+i);if(exb){o.exOpen=!exb.hidden;o.exq=exb._exq||null;o.exn=+(exb.dataset.exn||0);}\n    o.ok=!!(setResults[i]&&setResults[i].ok);',
    '    var exb=$("ex"+i);if(exb){o.exOpen=!exb.hidden;o.exq=exb._exq||null;o.exn=+(exb.dataset.exn||0);}\n    var srb=$("sr"+i);if(srb){o.selfRate=srb.dataset.selfrate||"";o.srShown=!srb.hidden;}\n    o.ok=!!(setResults[i]&&setResults[i].ok);', count=1)
rep('    if(o.done){var fb=$("fb"+i);if(fb){fb.classList.add("show");fb.dataset.done="1";fb.innerHTML=o.fb;}setResults[i]={ok:o.ok,inds:q._entry.indicators.slice()};checkedCount++;if(o.ok)correctCount++;}\n    if(o.sol){var sl=$("sol"+i);if(sl)sl.classList.add("show");}',
    '    if(o.done){var fb=$("fb"+i);if(fb){fb.classList.add("show");fb.dataset.done="1";fb.innerHTML=o.fb;}setResults[i]={ok:o.ok,inds:q._entry.indicators.slice()};checkedCount++;if(o.ok)correctCount++;}\n    if(o.sol){var sl=$("sol"+i);if(sl)sl.classList.add("show");}\n    if(o.selfRate||o.srShown)applyRateVisual(i,o.selfRate||"");', count=1)
rep('    _rsess.addEventListener("click",function(ev){var t=ev.target;if(t&&t.closest&&t.closest("[data-check],[data-sol],[data-ex],[data-hint],[data-exanother],#gradeBtn"))resumeSaveSoon();});',
    '    _rsess.addEventListener("click",function(ev){var t=ev.target;if(t&&t.closest&&t.closest("[data-check],[data-sol],[data-ex],[data-hint],[data-exanother],[data-rate],#gradeBtn"))resumeSaveSoon();});', count=1)

# ---------- Prerequisite checks: pkonly (Nov 15, 2026) ----------
# The Math 2201 PK tranche's selectability piece (spec Section 6):
# the pkonly=1 link parameter in settings()/settingsToURL()/
# applyURL(), the drawSet pkonly branch fed by PKONLY_DRAW (set
# only by startOnline, so sheets, exams and exports ignore it),
# and the Advanced tools Start prerequisite check action with its
# pool line, all strings through L9. Mirrors the hand edits to
# index.html from the same pass; the trial rebuild must stay
# byte-identical to the shipped shell.
rep('        <button type="button" id="goOnline">Practice online</button>',
    '        <button type="button" id="goOnline">Practice online</button>\n        <button type="button" id="pkCheckBtn" hidden>Start prerequisite check</button>', count=1)  # pkCheckBtn markup
rep('var PICKER_SCOPE=false;',
    "var PICKER_SCOPE=false;\n/* Prerequisite check draws (Nov 15, 2026): PKONLY_DRAW is set by\n   startOnline for the duration of one practice draw when the\n   settings carry pkOnly (the pkonly=1 link parameter); drawSet's\n   pkonly branch answers it. It is never set on the sheet or exam\n   paths, so sheets, exams and exports ignore pkonly by\n   construction. */\nvar PKONLY_DRAW=false;", count=1)  # PKONLY_DRAW declaration
rep('function pkIncluded(){\n  var el=null;\n  try{el=document.getElementById("pkInChk");}catch(err){}\n  if(el)return !!el.checked;\n  return (typeof hidCtl!=="undefined"&&hidCtl)?hidCtl.pkIn!==false:true;\n}',
    'function pkIncluded(){\n  var el=null;\n  try{el=document.getElementById("pkInChk");}catch(err){}\n  if(el)return !!el.checked;\n  return (typeof hidCtl!=="undefined"&&hidCtl)?hidCtl.pkIn!==false:true;\n}\n/* Prerequisite checks (Nov 15, 2026, the Math 2201 PK tranche):\n   pkOnlyActive() reports the pkonly state stashed in hidCtl (set\n   from the pkonly=1 link parameter by applyURL, or by the Advanced\n   tools prerequisite check action). pkGroupOf(e) names the skill\n   family a check samples: the entry\'s pkGroup property where its\n   bank module sets one, else its PK code, else its own id, so the\n   coded PK.1 and PK.2 families group without being edited. */\nfunction pkOnlyActive(){\n  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.pkOnly:false;\n}\nfunction pkGroupOf(e){\n  if(e.pkGroup)return e.pkGroup;\n  for(var i=0;i<e.indicators.length;i++){if(e.indicators[i].indexOf("PK")===0)return e.indicators[i];}\n  return e.id;\n}', count=1)  # pkOnlyActive and pkGroupOf
rep('function drawSet(units,inds,n,mix,orderMode,cap,pred){\n  var pool=poolFor(units,inds,cap,pred);',
    'function drawSet(units,inds,n,mix,orderMode,cap,pred){\n  if(typeof PKONLY_DRAW!=="undefined"&&PKONLY_DRAW&&!pred){\n    /* Prerequisite check draw (Nov 15, 2026): the pool is the\n       selected units\' prior knowledge entries only, taken with no\n       indicator filter and no cap: pkonly overrides the practice\n       PK switch (pkin=0) and any indicator selection carried on\n       the link. The branch answers only predicate-free draws (the\n       practice funnel): sheet draws always pass a predicate, so a\n       sheet can never enter it, whatever the flag\'s state. The\n       check deals min(n, pool) questions, at most\n       one entry per pkGroup until every group is sampled, no\n       entry repeated, and at most one Level 3 question, admitted\n       only as filler when the Level 1 and 2 entries cannot fill\n       the check. Dealing the whole pool is a full check, not a\n       thin one; thin reports only a genuine duplicate or a\n       shortfall against the requested count. */\n    var pkPool=poolFor(units,[],false).filter(function(e){return typeof isPK==="function"&&isPK(e);});\n    if(!pkPool.length||n<1)return{items:[],short:0,pool:0,thin:false};\n    var want=Math.min(n,pkPool.length);\n    var byGroup={},gNames=[];\n    pkPool.forEach(function(e){var g=pkGroupOf(e);if(!byGroup[g]){byGroup[g]=[];gNames.push(g);}byGroup[g].push(e);});\n    var chosenP=[],usedP={};\n    shuffle(gNames.slice()).forEach(function(g){\n      if(chosenP.length>=want)return;\n      var cands=shuffle(byGroup[g].filter(function(e){return e.level<3&&!usedP[e.id];}));\n      if(cands.length){chosenP.push(cands[0]);usedP[cands[0].id]=1;}\n    });\n    if(chosenP.length<want){\n      shuffle(pkPool.filter(function(e){return e.level<3&&!usedP[e.id];})).forEach(function(e){\n        if(chosenP.length<want){chosenP.push(e);usedP[e.id]=1;}\n      });\n    }\n    if(chosenP.length<want){\n      var l3=shuffle(pkPool.filter(function(e){return e.level>=3&&!usedP[e.id];}));\n      if(l3.length){chosenP.push(l3[0]);usedP[l3[0].id]=1;}\n    }\n    var itemsP=[],seenPC={};\n    chosenP.forEach(function(e){\n      var q=e.gen(),c=canonQ(q),tries=0;\n      while(seenPC[c]&&tries<25){q=e.gen();c=canonQ(q);tries++;}\n      seenPC[c]=1;q._entry=e;itemsP.push(q);\n    });\n    if(orderMode==="unit")itemsP.sort(function(a,b){return a._entry.unit-b._entry.unit;});\n    else itemsP=shuffle(itemsP);\n    var dupP=false,seenP3={};\n    itemsP.forEach(function(q){var c=canonQ(q);if(seenP3[c])dupP=true;seenP3[c]=1;});\n    var wholePool=itemsP.length>=pkPool.length;\n    return {items:itemsP,reused:0,pool:pkPool.length,thin:wholePool?false:(dupP||itemsP.length<want)};\n  }\n  var pool=poolFor(units,inds,cap,pred);', count=1)  # drawSet pkonly branch
rep('function updatePoolInfo(){refreshFace();\n  var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);',
    'function refreshPkCheckBtn(){\n  var b=$("pkCheckBtn");if(!b)return;\n  var show=false;\n  if(typeof TEACHER!=="undefined"&&TEACHER&&state.units.length===1){\n    show=poolFor(state.units,[],false).some(function(e){return typeof isPK==="function"&&isPK(e);});\n  }\n  b.hidden=!show;\n  if(show)b.textContent=L9("Start prerequisite check","Commencer la vérification des préalables");\n}\nfunction updatePoolInfo(){refreshFace();refreshPkCheckBtn();\n  if(pkOnlyActive()){\n    var pkp=poolFor(state.units,[],false).filter(function(e){return typeof isPK==="function"&&isPK(e);});\n    $("poolInfo").textContent=state.units.length===1?\n      L9("Prerequisite check pool for Unit ","Réserve pour la vérification des préalables, unité ")+state.units[0]+L9(": "," : ")+pkp.length+L9(" questions"," questions"):\n      L9("Prerequisite check pool: ","Réserve pour la vérification des préalables : ")+pkp.length+L9(" questions"," questions");\n    return;\n  }\n  var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);', count=1)  # refreshPkCheckBtn and pool line
rep('pk:false,enr:false,pkIn:true};',
    'pk:false,enr:false,pkIn:true,pkOnly:false};', count=1)  # hidCtl pkOnly
rep('    enr:enrichIncluded(),\n    pkIn:pkIncluded(),',
    '    enr:enrichIncluded(),\n    pkIn:pkIncluded(),\n    pkOnly:pkOnlyActive(),', count=1)  # settings pkOnly
rep('    cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;readUnits();renderIndicators();updatePoolInfo();});',
    '    cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;hidCtl.pkOnly=false;readUnits();renderIndicators();updatePoolInfo();});', count=1)  # unit checkbox clears pkOnly
rep('  var s=settings();var _sd=activeSeed(s);sessionSeed=_sd;\n  var res=withSeed(_sd,function(){return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);});',
    '  var s=settings();var _sd=activeSeed(s);sessionSeed=_sd;\n  PKONLY_DRAW=!!s.pkOnly;\n  var res=withSeed(_sd,function(){return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);});\n  PKONLY_DRAW=false;', count=1)  # startOnline sets PKONLY_DRAW
rep('  if(!s.pkIn)p.set("pkin","0");',
    '  if(!s.pkIn)p.set("pkin","0");\n  if(s.pkOnly)p.set("pkonly","1");', count=1)  # settingsToURL pkonly
rep('  if(p.get("pkin")==="0"){hidCtl.pkIn=false;if($("pkInChk"))$("pkInChk").checked=false;}',
    '  if(p.get("pkin")==="0"){hidCtl.pkIn=false;if($("pkInChk"))$("pkInChk").checked=false;}\n  if(p.get("pkonly")==="1"){hidCtl.pkOnly=true;}', count=1)  # applyURL pkonly
rep('function setPreset(units,cap){state.units=units;state.inds=[];state.midCap=(cap===true);state.finalCap=(cap==="final");unitCheckboxes();renderIndicators();updatePoolInfo();}',
    'function setPreset(units,cap){state.units=units;state.inds=[];state.midCap=(cap===true);state.finalCap=(cap==="final");hidCtl.pkOnly=false;unitCheckboxes();renderIndicators();updatePoolInfo();}', count=1)  # setPreset clears pkOnly
rep('$("goOnline").addEventListener("click",startOnline);',
    '$("goOnline").addEventListener("click",function(){hidCtl.pkOnly=false;startOnline();});\n(function(){var b=$("pkCheckBtn");if(!b)return;b.addEventListener("click",function(){\n  hidCtl.pkOnly=true;\n  var pool=poolFor(state.units,[],false).filter(function(e){return isPK(e);});\n  var ci=$("countIn");if(ci)ci.value=Math.min(8,pool.length);\n  updatePoolInfo();startOnline();\n});})();', count=1)  # goOnline clears and pkCheckBtn action
# Follow-on (Nov 15, 2026, Jason): a prerequisite check render
# carries no Formulas and facts panel. renderOnline is the only
# consumer of refPanelsHtml; the suppression keys off the live
# pkOnlyActive() state at render time, so resumed checks render
# panel-free too. Sheets, exams and exports never call it.
rep('refPanelsHtml(s.units)',
    '(pkOnlyActive()?"":refPanelsHtml(s.units))', count=1)  # no panel on pkonly renders
rep('function renderOnline(scroll){\n  var s=lastSettings;var res={thin:onlineThin};',
    'function renderOnline(scroll){\n  var s=lastSettings;var res={thin:onlineThin};\n  /* Prerequisite checks carry no Formulas and facts panel (Nov 15,\n     2026, Jason): the panel holds the host unit\'s reference\n     material, while a check measures feeder skills the student is\n     expected to already have. The suppression keys off the live\n     pkOnlyActive() state at render time, so a resumed check (whose\n     save only matches when the pkonly link state is reproduced)\n     renders panel-free as well. */', count=1)  # panel suppression note


# ---------- Group-keyed retry for checks (Nov 15, 2026) ----------
# Follow-on to the pkonly pass (Jason's ruling): a check's
# summary names its skill groups in plain language (solid, or
# needs more practice) instead of host indicator codes, and
# Practice what I missed on a check deals a fresh set at the
# check size from the missed groups only, through the
# PKRETRY_GROUPS stash startOnline consumes into
# PKONLY_GROUPS for drawSet's pkonly branch. Ordinary sets
# keep the indicator-keyed retry. Mirrors the hand edits to
# index.html from the same pass; the trial rebuild must stay
# byte-identical to the shipped shell.
rep('var PKONLY_DRAW=false;',
    "var PKONLY_DRAW=false;\n/* Group-keyed retry (Nov 15, 2026): PKRETRY_GROUPS is the stash\n   retryMissed fills with the missed skill groups of a completed\n   check; startOnline consumes it into PKONLY_GROUPS for the one\n   draw it drives, and drawSet's pkonly branch then deals only\n   from those groups. Neither variable is ever set on the sheet\n   or exam paths. */\nvar PKONLY_GROUPS=null,PKRETRY_GROUPS=null;", count=1)  # PKONLY_GROUPS declarations
rep('function pkGroupOf(e){\n  if(e.pkGroup)return e.pkGroup;\n  for(var i=0;i<e.indicators.length;i++){if(e.indicators[i].indexOf("PK")===0)return e.indicators[i];}\n  return e.id;\n}',
    'function pkGroupOf(e){\n  if(e.pkGroup)return e.pkGroup;\n  for(var i=0;i<e.indicators.length;i++){if(e.indicators[i].indexOf("PK")===0)return e.indicators[i];}\n  return e.id;\n}\n/* Plain-language names for the skill groups a check samples\n   (Nov 15, 2026): the summary of a check names skills, not host\n   indicator codes, so each pkGroup value in the Math 2201,\n   Math 2200 and Math 3202 tranches (and the coded PK.1 and PK.2 families)\n   carries an explicit bilingual label here; an unlisted group falls back\n   to its prettified slug rather than rendering raw. */\nvar PK_GROUP_LABELS={\n "PK.1":["Measures of central tendency","Mesures de tendance centrale"],\n "PK.2":["Factoring quadratic expressions","Factorisation d\'expressions quadratiques"],\n "angle-facts":["Angle facts","Faits sur les angles"],\n "angle-justification":["Justifying steps with angle facts","Justifier des étapes à l\'aide de faits sur les angles"],\n "angle-measure":["Complementary and supplementary angles","Angles complémentaires et supplémentaires"],\n "area":["Area of shapes","Aire de figures"],\n "break-even":["Setting up and solving equations","Établir et résoudre des équations"],\n "budget-goals":["Adjusting a budget for a goal","Ajuster un budget pour un objectif"],\n "budgeting":["Budget totals","Totaux d\'un budget"],\n "business-totals":["Business money totals","Totaux d\'argent d\'une entreprise"],\n "centre-backwards":["Working backwards from a mean","Travailler à rebours à partir d\'une moyenne"],\n "centre-measures":["Mean, median and mode","Moyenne, médiane et mode"],\n "circle-measure":["Circle parts and measures","Parties et mesures du cercle"],\n "common-factor":["Finding common factors","Trouver les facteurs communs"],\n "conjecture":["Making and testing conjectures","Formuler et vérifier des conjectures"],\n "conversion":["Converting units","Convertir des unités"],\n "cosine-law":["The cosine law","La loi des cosinus"],\n "cost-totals":["Totalling costs over a period","Totaliser des coûts sur une période"],\n "counterexample":["Counterexamples","Contre-exemples"],\n "credit-and-loans":["Credit and loan costs","Coûts du crédit et des prêts"],\n "data-claims":["Judging claims made from data","Évaluer des affirmations tirées de données"],\n "decimal-operations":["Decimal operations and ordering","Opérations sur les décimales et ordre"],\n "definedness":["When a square root is defined","Quand une racine carrée est définie"],\n "domain-range":["Domain and range","Domaine et image"],\n "elevation-depression":["Angles of elevation and depression","Angles d\'élévation et de dépression"],\n "equation-solving":["Solving equations","Résoudre des équations"],\n "equivalent-fractions":["Equivalent fractions","Fractions équivalentes"],\n "estimation":["Estimating and judging measurements","Estimer et juger des mesures"],\n "expected-count":["Expected counts","Effectifs attendus"],\n "exponent-laws":["Exponent laws","Lois des exposants"],\n "factoring":["Factoring polynomials","Factorisation de polynômes"],\n "factors-multiples":["Factors and multiples","Facteurs et multiples"],\n "find-angle":["Finding an angle in a right triangle","Trouver un angle d\'un triangle rectangle"],\n "find-side":["Finding a side in a right triangle","Trouver un côté d\'un triangle rectangle"],\n "formula-use":["Using formulas","Utiliser des formules"],\n "fraction-operations":["Operations with fractions","Opérations sur les fractions"],\n "freq-table":["Frequency tables and the mean","Tableaux de fréquences et la moyenne"],\n "function-notation":["Function notation","Notation des fonctions"],\n "graph-choice":["Choosing a graph","Choisir un graphique"],\n "graph-forms":["Graphing lines from their equations","Tracer des droites à partir de leurs équations"],\n "graph-judgement":["Judging graphs and conclusions","Juger des graphiques et des conclusions"],\n "graph-reading":["Reading graphs","Lecture de graphiques"],\n "graph-trends":["Trends in data","Tendances dans les données"],\n "graphing-data":["Graphing data","Représenter graphiquement des données"],\n "gross-pay":["Gross pay","Salaire brut"],\n "growth-percent":["Percent growth and repeated multiplication","Croissance en pourcentage et multiplication répétée"],\n "inductive-limit":["The limits of inductive reasoning","Les limites du raisonnement inductif"],\n "inequality-context":["Inequalities in context","Inégalités en contexte"],\n "inequality-graphing":["Graphing an inequality on a number line","Représenter une inégalité sur une droite numérique"],\n "inequality-solving":["Solving a linear inequality","Résoudre une inégalité linéaire"],\n "instrument-reading":["Reading measuring instruments","Lecture d\'instruments de mesure"],\n "integer-operations":["Integer operations","Opérations sur les nombres entiers"],\n "intercepts":["Finding intercepts","Trouver les coordonnées à l\'origine"],\n "interp-extrap":["Interpolating and extrapolating","Interpolation et extrapolation"],\n "intersection-meaning":["What the solution of a system means","Ce que signifie la solution d\'un système"],\n "isolate-variable":["Isolating a variable","Isoler une variable"],\n "linear-equations":["Solving linear equations","Résoudre des équations linéaires"],\n "measurement":["Surface area and volume","Aire totale et volume"],\n "number-line-distance":["Distance on a number line","Distance sur une droite numérique"],\n "ordering-numbers":["Ordering numbers on a number line","Ordonner des nombres sur une droite numérique"],\n "patterns":["Patterns and expressions","Régularités et expressions"],\n "payroll":["Payroll deductions","Retenues sur la paie"],\n "percent-change":["Percent change","Variation en pourcentage"],\n "percent-of-amount":["Percent of an amount","Pourcentage d\'un montant"],\n "polygon-angles":["Angle sums in polygons","Sommes des angles dans les polygones"],\n "polynomial-language":["Parts of a polynomial","Parties d\'un polynôme"],\n "polynomial-operations":["Polynomial operations","Opérations sur les polynômes"],\n "powers":["Working with powers","Travailler avec les puissances"],\n "polynomial-multiply":["Multiplying polynomials","Multiplier des polynômes"],\n "probability-decisions":["Probability in decisions and media","La probabilité dans les décisions et les médias"],\n "probability-forms":["Forms of probability","Formes de probabilité"],\n "proof-error":["Spotting errors in a proof","Repérer les erreurs dans une preuve"],\n "pythagoras":["The Pythagorean theorem","Le théorème de Pythagore"],\n "radical-forms":["Mixed and entire radicals","Radicaux mixtes et entiers"],\n "radicals":["Simplifying square roots","Simplifier des racines carrées"],\n "rate":["Rates and unit rates","Taux et taux unitaires"],\n "rate-of-change":["Rate of change","Taux de variation"],\n "ratio-rates":["Ratios and rates","Rapports et taux"],\n "real-numbers":["Rational and irrational numbers","Nombres rationnels et irrationnels"],\n "reasonable-result":["Judging whether a trig result is reasonable","Juger si un résultat trigonométrique est raisonnable"],\n "reciprocal-values":["Reciprocals of numbers","Inverses de nombres"],\n "repeated-multiplication":["Multiplication facts and repeated multiplication","Faits de multiplication et multiplication répétée"],\n "rounding":["Rounding measurements","Arrondir des mesures"],\n "sample-population":["Samples and populations","Échantillons et populations"],\n "sample-scale":["How sample size affects a conclusion","Effet de la taille de l\'échantillon sur une conclusion"],\n "scale":["Scale diagrams","Dessins à l\'échelle"],\n "sequences":["Sequences and series","Suites et séries"],\n "similarity":["Similar figures","Figures semblables"],\n "sign-rules":["Sign rules for integers","Règles de signes des nombres entiers"],\n "sine-law":["The sine law","La loi des sinus"],\n "slope":["Slope","Pente"],\n "solve-quadratic":["Solving a quadratic equation by factoring","Résoudre une équation quadratique par factorisation"],\n "solve-triangle":["Solving a right triangle completely","Résoudre complètement un triangle rectangle"],\n "square-roots":["Squares and square roots","Carrés et racines carrées"],\n "substitution":["Evaluating expressions by substitution","Évaluer des expressions par substitution"],\n "surface-area":["Surface area","Aire de la surface"],\n "symmetry":["Symmetry","Symétrie"],\n "systems-algebraic":["Solving a system algebraically","Résoudre un système algébriquement"],\n "systems-graphical":["Solving a system from its graph","Résoudre un système à partir de son graphique"],\n "tables-and-graphs":["Tables and graphs of patterns","Tables et graphiques de régularités"],\n "tolerance-arithmetic":["Working out acceptable ranges","Calculer des intervalles acceptables"],\n "transformations":["Translations, reflections and rotations","Translations, réflexions et rotations"],\n "transversal-pairs":["Angle pairs formed by a transversal","Paires d\'angles formées par une sécante"],\n "transversal-use":["Using angle facts with parallel lines","Utiliser les faits sur les angles avec des droites parallèles"],\n "triangle-angles":["Angle sum in a triangle","Somme des angles d\'un triangle"],\n "trig-context":["Trigonometry word problems","Problèmes de trigonométrie en contexte"],\n "trig-ratios":["Trigonometric ratios","Rapports trigonométriques"],\n "trig-sides":["Naming the sides of a right triangle","Nommer les côtés d\'un triangle rectangle"],\n "undefined-values":["When a fraction is undefined","Quand une fraction n\'est pas définie"],\n "unit-rate":["Comparing unit rates","Comparer des taux unitaires"],\n "valid-chain":["Following a chain of reasoning","Suivre une chaîne de raisonnement"],\n "verify-solution":["Checking whether a value solves an equation","Vérifier si une valeur résout une équation"],\n "views":["Object views","Vues d\'un objet"],\n "volume":["Volume","Volume"]\n};\nfunction pkGroupLabel(g){\n  var p=PK_GROUP_LABELS[g];\n  if(p)return L9(p[0],p[1]);\n  var w=String(g).replace(/-/g," ");\n  return w.charAt(0).toUpperCase()+w.slice(1);\n}', count=1)  # pkGroupLabel map and helper
rep('    if(!pkPool.length||n<1)return{items:[],short:0,pool:0,thin:false};',
    '    if(!pkPool.length||n<1)return{items:[],short:0,pool:0,thin:false};\n    if(typeof PKONLY_GROUPS!=="undefined"&&PKONLY_GROUPS&&PKONLY_GROUPS.length){\n      /* Group-keyed retry draw (Nov 15, 2026): the pool narrows\n         to the missed groups only, so mastered groups contribute\n         nothing. Dealing runs round-robin across the missed\n         groups, each turn preferring the group\'s least-dealt\n         Level 1 or 2 entry, dealt again as a fresh instance when\n         its group is thin, with the check\'s duplicate discipline\n         (regenerate up to 25 times to avoid an identical\n         canonical question). A group whose entries are all\n         Level 3 takes its turn through a single Level 3 question\n         for the whole set, the check\'s filler discipline; if the\n         missed groups are all Level 3, the set is that one\n         question and thin reports the shortfall. thin otherwise\n         reports only a genuine duplicate, as the check reports\n         it. */\n      var rPool=pkPool.filter(function(e){return PKONLY_GROUPS.indexOf(pkGroupOf(e))>=0;});\n      if(rPool.length){\n        var byGroupR={},gOrder=[];\n        rPool.forEach(function(e){var g=pkGroupOf(e);if(!byGroupR[g]){byGroupR[g]=[];gOrder.push(g);}byGroupR[g].push(e);});\n        gOrder=shuffle(gOrder);\n        var itemsR=[],seenRC={},useR={},l3R=0;\n        var dealR=function(g,allowL3){\n          var cands=byGroupR[g].filter(function(e){return allowL3?(e.level>=3&&l3R<1):e.level<3;});\n          if(!cands.length)return false;\n          cands=shuffle(cands).sort(function(a,b){return (useR[a.id]||0)-(useR[b.id]||0);});\n          var e=cands[0];\n          var q=e.gen(),c=canonQ(q),tries=0;\n          while(seenRC[c]&&tries<25){q=e.gen();c=canonQ(q);tries++;}\n          seenRC[c]=1;useR[e.id]=(useR[e.id]||0)+1;if(e.level>=3)l3R++;\n          q._entry=e;itemsR.push(q);return true;\n        };\n        var progressR=true;\n        while(itemsR.length<n&&progressR){\n          progressR=false;\n          for(var gi=0;gi<gOrder.length&&itemsR.length<n;gi++){\n            if(dealR(gOrder[gi],false)||dealR(gOrder[gi],true))progressR=true;\n          }\n        }\n        if(orderMode==="unit")itemsR.sort(function(a,b){return a._entry.unit-b._entry.unit;});\n        else itemsR=shuffle(itemsR);\n        var dupR=false,seenR3={},distinctR={};\n        itemsR.forEach(function(q){var c=canonQ(q);if(seenR3[c])dupR=true;seenR3[c]=1;distinctR[q._entry.id]=1;});\n        return {items:itemsR,reused:itemsR.length-Object.keys(distinctR).length,pool:rPool.length,thin:dupR||itemsR.length<n};\n      }\n    }', count=1)  # drawSet group-keyed retry draw
rep('  var h=\'<div class="summarybox"><h3>\'+L9("Set complete","Série terminée")+\'</h3><p>\'+(FR9?("Tu as obtenu "+correctCount+" sur "+current.length+" aux premières vérifications."):("You scored "+correctCount+" of "+current.length+" on first checks."))+"</p>";\n  if(missed.length){\n    h+="<p><b>"+L9("Indicators to practise more:","Notions à pratiquer davantage :")+"</b></p><ul>"+missed.map(function(c){return "<li>"+c+L9(": "," : ")+(INDICATORS[c]||"")+"</li>";}).join("")+\'</ul><p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';\n  }else{\n    h+="<p>"+L9("Every indicator in this set was answered correctly on its first check. Nice work.","Chaque notion de cette série a été réussie à la première vérification. Beau travail.")+"</p>";\n  }',
    '  var h=\'<div class="summarybox"><h3>\'+L9("Set complete","Série terminée")+\'</h3><p>\'+(FR9?("Tu as obtenu "+correctCount+" sur "+current.length+" aux premières vérifications."):("You scored "+correctCount+" of "+current.length+" on first checks."))+"</p>";\n  if(pkOnlyActive()){\n    /* Group readout (Nov 15, 2026): a check\'s summary names the\n       skill groups it sampled, in plain language, each group\n       solid or needing more practice; a PK item\'s indicator tag\n       is a host tag shared across groups, so indicators are the\n       wrong thing to present or to practise by here. Group\n       status reads setResults exactly as the indicator readout\n       does: a group is missed when any of its questions carries\n       a recorded not-correct result (a prose self-rating of part\n       or missed included). The retry button below keys on these\n       groups. */\n    var gStat={},gList=[];\n    current.forEach(function(q,i){\n      if(!q._entry)return;\n      var g=pkGroupOf(q._entry);\n      if(!gStat[g]){gStat[g]={missed:false};gList.push(g);}\n      if(setResults[i]&&!setResults[i].ok)gStat[g].missed=true;\n    });\n    var anyMissedG=gList.some(function(g){return gStat[g].missed;});\n    h+="<p><b>"+L9("Skills in this check:","Compétences vérifiées :")+"</b></p><ul>"+gList.map(function(g){\n      return "<li>"+pkGroupLabel(g)+L9(": "," : ")+(gStat[g].missed?L9("needs more practice","à pratiquer davantage"):L9("solid","solide"))+"</li>";\n    }).join("")+"</ul>";\n    if(anyMissedG){\n      h+=\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';\n    }else{\n      h+="<p>"+L9("Every skill in this check was answered correctly on its first check. Nice work.","Chaque compétence de cette vérification a été réussie à la première vérification. Beau travail.")+"</p>";\n    }\n  }else if(missed.length){\n    h+="<p><b>"+L9("Indicators to practise more:","Notions à pratiquer davantage :")+"</b></p><ul>"+missed.map(function(c){return "<li>"+c+L9(": "," : ")+(INDICATORS[c]||"")+"</li>";}).join("")+\'</ul><p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';\n  }else{\n    h+="<p>"+L9("Every indicator in this set was answered correctly on its first check. Nice work.","Chaque notion de cette série a été réussie à la première vérification. Beau travail.")+"</p>";\n  }', count=1)  # maybeSummary group readout
rep('function retryMissed(){\n  var missed=[];\n  Object.keys(setResults).forEach(function(k){if(!setResults[k].ok)setResults[k].inds.forEach(function(c){if(missed.indexOf(c)<0)missed.push(c);});});\n  if(!missed.length)return;\n  state.inds=missed;\n  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));\n  _suppressSeedOnce=true;\n  renderIndicators();updatePoolInfo();startOnline();\n}',
    'function retryMissed(){\n  if(pkOnlyActive()){\n    /* Group-keyed retry (Nov 15, 2026): on a check, what was\n       missed is a skill group, not an indicator. The missed\n       groups are stashed for the one draw startOnline drives\n       next; the retry is itself a check set (pkOnly stays\n       active, its link keeps pkonly=1, the formulas panel stays\n       suppressed), dealt at the check size from the missed\n       groups only. */\n    var gMissed=[],gSeen={};\n    current.forEach(function(q,i){\n      if(!q._entry)return;\n      var g=pkGroupOf(q._entry);\n      if(setResults[i]&&!setResults[i].ok&&!gSeen[g]){gSeen[g]=1;gMissed.push(g);}\n    });\n    if(!gMissed.length)return;\n    PKRETRY_GROUPS=gMissed;\n    $("countIn").value=8;\n    _suppressSeedOnce=true;\n    ANALYTICS_RETRY_KIND="pk";\n    updatePoolInfo();startOnline();\n    return;\n  }\n  var missed=[];\n  Object.keys(setResults).forEach(function(k){if(!setResults[k].ok)setResults[k].inds.forEach(function(c){if(missed.indexOf(c)<0)missed.push(c);});});\n  if(!missed.length)return;\n  state.inds=missed;\n  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));\n  _suppressSeedOnce=true;\n  renderIndicators();updatePoolInfo();startOnline();\n}', count=1)  # retryMissed group-keyed path
rep('  PKONLY_DRAW=!!s.pkOnly;\n  var res=withSeed(_sd,function(){return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);});\n  PKONLY_DRAW=false;',
    '  PKONLY_DRAW=!!s.pkOnly;\n  PKONLY_GROUPS=(PKONLY_DRAW&&typeof PKRETRY_GROUPS!=="undefined"&&PKRETRY_GROUPS&&PKRETRY_GROUPS.length)?PKRETRY_GROUPS:null;\n  PKRETRY_GROUPS=null;\n  var res=withSeed(_sd,function(){return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);});\n  PKONLY_DRAW=false;PKONLY_GROUPS=null;', count=1)  # startOnline consumes PKRETRY_GROUPS

# ---------- Scaffold suppression: teacher link toggles and end-mode
# example deferral (Nov 15, 2026) ----------
# Built into the shipped shell and back-ported here in the same pass,
# in the back-port manner: each rep anchors on the shipped text it
# amends. Part 1: beside the shuffle choice in all three teacher
# views, a teacher can turn Hints or Worked examples Off for student
# links (choices persist on the teacher's device as hintPref and
# exPref, like shufPref); a student link minted while a choice is
# Off carries nohint=1 or noex=1, read by applyURL into NO_HINT and
# NO_EX, and renderOnline keys its Hint button, hint box and Worked
# example button on hintsAllowed() and exAllowedQ(), so a suppressed
# scaffold never renders at any materialization point. The teacher
# view is immune (the helpers key the suppression off !TEACHER).
# The resume save carries the flags in its body and its signature,
# so a resumed set never regains a suppressed scaffold, and the
# restore paths guard hint and example state on the same helpers.
# Part 2: exAllowedQ also withholds the Worked example button in
# check-at-the-end mode until grading; gradeAll and the graded
# restore blocks call revealExamples() to insert the deferred
# buttons, and a suppressed example is never revealed.
rep('var SHUFFLE_OPTS=false;\nfunction shufQ(q){',
    'var SHUFFLE_OPTS=false;\n/* Scaffold suppression for shared student links (Jason, Nov 15,\n   2026): the companion toggles to the shuffle choice above, raised\n   by Jason after he found the Worked example button still offered\n   in check-at-the-end mode. A teacher copying a student link can\n   turn Hints or Worked examples Off for that link; the link then\n   carries nohint=1 or noex=1, and a student opening it never sees\n   the suppressed scaffold (no Hint button, no Worked example\n   button) at any materialization point: settings draws, seeded\n   links, teacher-built set links and resume restores alike. The\n   choices default On (today\'s behaviour), persist on the teacher\'s\n   device like shufPref, and teacher links never carry the flags.\n   The teacher\'s own view is immune: with the flags present, a\n   teacher still sees both scaffolds, because hiding a control for\n   students never disables its setting for teachers. Print sheets\n   and Word exports carry no scaffolds, so the flags have no effect\n   on those routes. Separately, in check-at-the-end mode the Worked\n   example button is deferred for students until the set is graded:\n   a worked example is a solved parallel problem, so it follows the\n   worked solutions, which that mode already holds back until\n   grading. Hints are not deferred. A suppressed example never\n   appears, even after grading; a deferred but unsuppressed one\n   appears at grading. */\nvar NO_HINT=false,NO_EX=false;\nfunction hintsAllowed(){return !!(window.__COURSE&&window.__COURSE.hints)&&!(!TEACHER&&NO_HINT);}\nfunction exSuppressed(){return !TEACHER&&NO_EX;}\nfunction exDeferred(){return !TEACHER&&checkMode==="end"&&!endGraded;}\nfunction exAllowedQ(q){return exampleCapable(q&&q._entry)&&!exSuppressed()&&!exDeferred();}\nfunction revealExamples(){\n  if(!current||exSuppressed())return;\n  current.forEach(function(q,i){\n    if(!exampleCapable(q._entry))return;\n    if(document.querySelector(\'[data-ex="\'+i+\'"]\'))return;\n    var solB=document.querySelector(\'[data-sol="\'+i+\'"]\');if(!solB||!solB.parentNode)return;\n    var b=document.createElement("button");\n    b.type="button";b.className="alt";b.setAttribute("data-ex",String(i));\n    b.textContent=L9("See a worked example","Voir un exemple travaillé");\n    b.addEventListener("click",function(){toggleExample(i);});\n    solB.parentNode.insertBefore(b,solB);\n    solB.parentNode.insertBefore(document.createTextNode(" "),solB);\n  });\n}\nfunction shufQ(q){', count=1)  # NO_HINT/NO_EX declarations and scaffold helpers
rep('function tShareURL(teacher){\n  var p=new URLSearchParams(settingsToURL().split("?")[1]||"");\n  p.delete("teacher");p.delete("seed");p.delete("shuf");\n  var shufSel=$("tShufSel");\n  if(shufSel){try{localStorage.setItem("shufPref",shufSel.value);}catch(e){}\n    if(!teacher&&shufSel.value==="shuf")p.set("shuf","1");}',
    'function tHintPref(){try{return localStorage.getItem("hintPref")==="off"?"off":"on";}catch(e){return "on";}}\nfunction tExPref(){try{return localStorage.getItem("exPref")==="off"?"off":"on";}catch(e){return "on";}}\nfunction tScafSelHtml(){\n  var hp=tHintPref(),ep=tExPref();\n  return \' <label class="hint">\'+L9("Hints in student links:","Indices dans les liens des élèves :")+\' <select id="tHintSel"><option value="on"\'+(hp==="on"?" selected":"")+\'>\'+L9("On","Activés")+\'</option><option value="off"\'+(hp==="off"?" selected":"")+\'>\'+L9("Off","Désactivés")+\'</option></select></label>\'\n    +\' <label class="hint">\'+L9("Worked examples in student links:","Exemples travaillés dans les liens des élèves :")+\' <select id="tExSel"><option value="on"\'+(ep==="on"?" selected":"")+\'>\'+L9("On","Activés")+\'</option><option value="off"\'+(ep==="off"?" selected":"")+\'>\'+L9("Off","Désactivés")+\'</option></select></label>\';\n}\nfunction tShareURL(teacher){\n  var p=new URLSearchParams(settingsToURL().split("?")[1]||"");\n  p.delete("teacher");p.delete("seed");p.delete("shuf");\n  var shufSel=$("tShufSel");\n  if(shufSel){try{localStorage.setItem("shufPref",shufSel.value);}catch(e){}\n    if(!teacher&&shufSel.value==="shuf")p.set("shuf","1");}\n  p.delete("nohint");p.delete("noex");\n  var hintSel=$("tHintSel");\n  if(hintSel){try{localStorage.setItem("hintPref",hintSel.value);}catch(e){}\n    if(!teacher&&hintSel.value==="off")p.set("nohint","1");}\n  var exSel=$("tExSel");\n  if(exSel){try{localStorage.setItem("exPref",exSel.value);}catch(e){}\n    if(!teacher&&exSel.value==="off")p.set("noex","1");}', count=1)  # tHintPref/tExPref/tScafSelHtml and tShareURL minting
rep("tShufSelHtml()+' <span",
    "tShufSelHtml()+tScafSelHtml()+' <span", count=3)  # teacher bars: scaffold selects beside the shuffle choice
rep('    html+=\'<p><button type="button" data-check="\'+i+\'">\'+L9("Check","Vérifier")+\'</button> \'+(window.__COURSE&&window.__COURSE.hints?\'<button type="button" class="alt" data-hint="\'+i+\'">\'+L9("Hint","Indice")+\'</button> \':\'\')+(exampleCapable(q._entry)?\'<button type="button" class="alt" data-ex="\'+i+\'">\'+L9("See a worked example","Voir un exemple travaillé")+\'</button> \':\'\')+\'<button type="button" class="alt" data-sol="\'+i+\'">\'+L9("Show worked solution","Voir la solution détaillée")+\'</button></p><div class="fb" id="fb\'+i+\'"></div><div class="fbtext" id="fbt\'+i+\'"></div>\'+(window.__COURSE&&window.__COURSE.hints?\'<div class="hintbox" id="hint\'+i+\'" hidden></div>\':\'\')+\'<div class="exbox" id="ex\'+i+\'" hidden></div><div class="sol" id="sol\'+i+\'"><b>\'+L9("Worked solution:","Solution détaillée :")+\'</b> \'+stepHTML(q.solution)+\'</div>\'',
    '    html+=\'<p><button type="button" data-check="\'+i+\'">\'+L9("Check","Vérifier")+\'</button> \'+(hintsAllowed()?\'<button type="button" class="alt" data-hint="\'+i+\'">\'+L9("Hint","Indice")+\'</button> \':\'\')+(exAllowedQ(q)?\'<button type="button" class="alt" data-ex="\'+i+\'">\'+L9("See a worked example","Voir un exemple travaillé")+\'</button> \':\'\')+\'<button type="button" class="alt" data-sol="\'+i+\'">\'+L9("Show worked solution","Voir la solution détaillée")+\'</button></p><div class="fb" id="fb\'+i+\'"></div><div class="fbtext" id="fbt\'+i+\'"></div>\'+(hintsAllowed()?\'<div class="hintbox" id="hint\'+i+\'" hidden></div>\':\'\')+\'<div class="exbox" id="ex\'+i+\'" hidden></div><div class="sol" id="sol\'+i+\'"><b>\'+L9("Worked solution:","Solution détaillée :")+\'</b> \'+stepHTML(q.solution)+\'</div>\'', count=1)  # renderOnline button row and hint box
rep('  for(var j=0;j<current.length;j++)$("sol"+j).classList.add("show");\n  maybeSummary();',
    '  for(var j=0;j<current.length;j++)$("sol"+j).classList.add("show");\n  revealExamples();\n  maybeSummary();', count=1)  # gradeAll reveals deferred examples
rep('var hb=$("hint"+i);if(hb&&o.hintStage){hb.dataset.stage=String(o.hintStage);if(o.hintShown){hb.innerHTML=o.hintHtml;hb.hidden=false;}}\n    if(o.selfRate||o.srShown)applyRateVisual(i,o.selfRate||"");\n    if(o.exOpen&&o.exq){var xb=$("ex"+i);var exq=advQDes(o.exq);if(xb&&exq){xb.dataset.exn=String(o.exn||0);renderExample(i,exq);setExLabel(i,true);}}',
    'var hb=$("hint"+i);if(hb&&o.hintStage&&hintsAllowed()){hb.dataset.stage=String(o.hintStage);if(o.hintShown){hb.innerHTML=o.hintHtml;hb.hidden=false;}}\n    if(o.selfRate||o.srShown)applyRateVisual(i,o.selfRate||"");\n    if(o.exOpen&&o.exq&&!exSuppressed()){var xb=$("ex"+i);var exq=advQDes(o.exq);if(xb&&exq){xb.dataset.exn=String(o.exn||0);renderExample(i,exq);setExLabel(i,true);}}', count=1)  # advRestoreOnlineState suppression guards
rep('if(endGraded){for(var j=0;j<current.length;j++){var s2=$("sol"+j);if(s2){s2.classList.add("show");setSolLabel(j,true);}}var gb=$("gradeBtn");if(gb){gb.disabled=true;gb.textContent=L9("Answers checked","Réponses vérifiées");}}',
    'if(endGraded){for(var j=0;j<current.length;j++){var s2=$("sol"+j);if(s2){s2.classList.add("show");setSolLabel(j,true);}}var gb=$("gradeBtn");if(gb){gb.disabled=true;gb.textContent=L9("Answers checked","Réponses vérifiées");}revealExamples();}', count=1)  # advRestoreOnlineState graded reveal
rep('if(T.endGraded){endGraded=true;for(var j=0;j<current.length;j++){var s2=$("sol"+j);if(s2)s2.classList.add("show");}var gb=$("gradeBtn");if(gb){gb.disabled=true;gb.textContent=L9("Answers checked","Réponses vérifiées");}}',
    'if(T.endGraded){endGraded=true;for(var j=0;j<current.length;j++){var s2=$("sol"+j);if(s2)s2.classList.add("show");}var gb=$("gradeBtn");if(gb){gb.disabled=true;gb.textContent=L9("Answers checked","Réponses vérifiées");}revealExamples();}', count=1)  # tRestoreOnline graded reveal
rep('  var parts=[(window.__COURSE?window.__COURSE.id:""),view,sessionSeed||""];',
    '  var parts=[(window.__COURSE?window.__COURSE.id:""),view,sessionSeed||"",(NO_HINT?"nh":"")+(NO_EX?"nx":"")];', count=1)  # resumeSig suppression component
rep('results:setResults,checkMode:checkMode,endGraded:!!endGraded}}));',
    'results:setResults,checkMode:checkMode,endGraded:!!endGraded,nohint:NO_HINT?1:0,noex:NO_EX?1:0}}));', count=1)  # resume save body suppression fields
rep('  if(b.checkMode)checkMode=b.checkMode;\n  endGraded=!!b.endGraded;',
    '  if(b.checkMode)checkMode=b.checkMode;\n  endGraded=!!b.endGraded;\n  if(b.nohint)NO_HINT=true;if(b.noex)NO_EX=true;', count=1)  # resumeApplyOnline suppression restore
rep('  if(p.get("shuf")==="1")SHUFFLE_OPTS=true;\n  return touched;',
    '  if(p.get("shuf")==="1")SHUFFLE_OPTS=true;\n  if(p.get("nohint")==="1")NO_HINT=true;\n  if(p.get("noex")==="1")NO_EX=true;\n  return touched;', count=1)  # applyURL flag parsing

# ---------- Retry package: all-Level-3 retry fill, retry checking
# mode, fallback hint wording (Nov 15, 2026) ----------
# Three changes from Jason's rulings of November 15, 2026, built
# into the shipped shell and back-ported here in the same pass.
# Part A: in drawSet's group-keyed retry draw, the one Level 3
# cap relaxes after the round-robin to the extent of a shortfall
# when a missed group is all Level 3 (Unit 5's data-claims is the
# only such group today), so that group repeats as fresh
# instances to fill the retry; the cap otherwise binds, and
# ordinary checks are untouched. Part B: a retry launched from a
# check-at-the-end set runs check-as-you-go by default
# (RETRY_AS_EACH, stashed by retryMissed and consumed by
# startOnline where checkMode is assigned), with a one-line note
# in the summary; the teacher's Retry checking choice beside the
# other student link choices persists as retryPref and mints
# rkeep=1 for student links only, read by applyURL into
# RETRY_KEEP; the teacher's own retries never switch. Part C: the
# generic fallback hint, which points at the worked example,
# uses a variant wording that does not when worked examples are
# suppressed (exSuppressed()).
rep('         canonical question). A group whose entries are all\n         Level 3 takes its turn through a single Level 3 question\n         for the whole set, the check\'s filler discipline; if the\n         missed groups are all Level 3, the set is that one\n         question and thin reports the shortfall. thin otherwise\n         reports only a genuine duplicate, as the check reports\n         it. */',
    '         canonical question). A group whose entries are all\n         Level 3 takes its turn through a single Level 3 question\n         for the whole set, the check\'s filler discipline. If the\n         set is still short after the round-robin, the cap then\n         relaxes for those all-Level-3 groups alone (Jason\'s\n         ruling, Nov 15, 2026): they deal further fresh instances,\n         round-robin among themselves, until the set reaches its\n         size or their variants run out, so a missed data-claims\n         group fills its retry instead of dealing a single\n         question. The relaxation reaches only as far as the\n         shortfall: when the other missed groups fill the set,\n         the cap binds as before, and ordinary checks keep the\n         cap exactly. thin otherwise reports only a genuine\n         duplicate, as the check reports it. */', count=1)  # retry draw comment: the fill rule
rep('        var dealR=function(g,allowL3){\n          var cands=byGroupR[g].filter(function(e){return allowL3?(e.level>=3&&l3R<1):e.level<3;});',
    '        var dealR=function(g,allowL3,fillL3){\n          var cands=byGroupR[g].filter(function(e){return allowL3?(e.level>=3&&(fillL3||l3R<1)):e.level<3;});', count=1)  # dealR fill pass ignores the cap
rep('        var progressR=true;\n        while(itemsR.length<n&&progressR){\n          progressR=false;\n          for(var gi=0;gi<gOrder.length&&itemsR.length<n;gi++){\n            if(dealR(gOrder[gi],false)||dealR(gOrder[gi],true))progressR=true;\n          }\n        }\n        if(orderMode==="unit")itemsR.sort(function(a,b){return a._entry.unit-b._entry.unit;});',
    '        var progressR=true;\n        while(itemsR.length<n&&progressR){\n          progressR=false;\n          for(var gi=0;gi<gOrder.length&&itemsR.length<n;gi++){\n            if(dealR(gOrder[gi],false)||dealR(gOrder[gi],true))progressR=true;\n          }\n        }\n        if(itemsR.length<n){\n          var l3OnlyR=gOrder.filter(function(g){return byGroupR[g].every(function(e){return e.level>=3;});});\n          var progressF=true;\n          while(itemsR.length<n&&progressF&&l3OnlyR.length){\n            progressF=false;\n            for(var fi=0;fi<l3OnlyR.length&&itemsR.length<n;fi++){\n              if(dealR(l3OnlyR[fi],true,true))progressF=true;\n            }\n          }\n        }\n        if(orderMode==="unit")itemsR.sort(function(a,b){return a._entry.unit-b._entry.unit;});', count=1)  # retry fill round-robin over all-Level-3 groups
rep('var NO_HINT=false,NO_EX=false;\nfunction hintsAllowed()',
    'var NO_HINT=false,NO_EX=false;\n/* Retry checking mode (Nov 15, 2026): a retry launched from a\n   check-at-the-end set runs check-as-you-go by default, so a\n   student corrects each mistake as it comes up instead of\n   rehearsing it to the end of another set (Jason\'s ruling, on\n   the feedback-timing evidence: Shute 2008 and the error\n   correction literature). RETRY_KEEP is set by applyURL from\n   rkeep=1, which a student link carries only when the teacher\'s\n   Retry checking choice (beside the other student link choices)\n   is set to Keep the first set\'s mode; teacher links never carry\n   it, and the teacher\'s own retries never switch. RETRY_AS_EACH\n   is the one-draw stash retryMissed sets and startOnline\n   consumes where it assigns checkMode, in the PKRETRY_GROUPS\n   manner. The switched retry\'s mode rides the resume save body\n   like any set\'s, so a resumed retry keeps checking as-you-go. */\nvar RETRY_KEEP=false,RETRY_AS_EACH=false;\nfunction retryWillSwitch(){return !TEACHER&&checkMode==="end"&&!RETRY_KEEP;}\nfunction retryModeNoteHtml(){\n  if(!retryWillSwitch())return "";\n  return "<p>"+L9("This practice set checks each question as you go, so you can correct mistakes as they come up.","Cette série de pratique vérifie chaque question au fur et à mesure, afin que tu puisses corriger tes erreurs dès qu\'elles se présentent.")+"</p>";\n}\nfunction hintsAllowed()', count=1)  # RETRY_KEEP/RETRY_AS_EACH and the switch helpers
rep('    if(anyMissedG){\n      h+=\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';\n    }else{',
    '    if(anyMissedG){\n      h+=retryModeNoteHtml()+\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';\n    }else{', count=1)  # check summary: switch note before the retry button
rep('}).join("")+\'</ul><p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';',
    '}).join("")+\'</ul>\'+retryModeNoteHtml()+\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';', count=1)  # ordinary summary: switch note before the retry button
rep('    if(!gMissed.length)return;\n    PKRETRY_GROUPS=gMissed;\n    $("countIn").value=8;',
    '    if(!gMissed.length)return;\n    PKRETRY_GROUPS=gMissed;\n    if(retryWillSwitch())RETRY_AS_EACH=true;\n    $("countIn").value=8;', count=1)  # retryMissed check path stashes the switch
rep('  if(!missed.length)return;\n  state.inds=missed;\n  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));',
    '  if(!missed.length)return;\n  state.inds=missed;\n  if(retryWillSwitch())RETRY_AS_EACH=true;\n  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));', count=1)  # retryMissed ordinary path stashes the switch
rep('  current=res.items;checkedCount=0;correctCount=0;checkMode=(s.chk==="end")?"end":"each";endGraded=false;setResults={};',
    '  current=res.items;checkedCount=0;correctCount=0;checkMode=(s.chk==="end")?"end":"each";if(RETRY_AS_EACH){checkMode="each";RETRY_AS_EACH=false;}endGraded=false;setResults={};', count=1)  # startOnline consumes the switch stash
rep('function tHintPref(){try{return localStorage.getItem("hintPref")==="off"?"off":"on";}catch(e){return "on";}}\nfunction tExPref(){try{return localStorage.getItem("exPref")==="off"?"off":"on";}catch(e){return "on";}}\nfunction tScafSelHtml(){\n  var hp=tHintPref(),ep=tExPref();',
    'function tHintPref(){try{return localStorage.getItem("hintPref")==="off"?"off":"on";}catch(e){return "on";}}\nfunction tExPref(){try{return localStorage.getItem("exPref")==="off"?"off":"on";}catch(e){return "on";}}\nfunction tRetryPref(){try{return localStorage.getItem("retryPref")==="keep"?"keep":"switch";}catch(e){return "switch";}}\nfunction tScafSelHtml(){\n  var hp=tHintPref(),ep=tExPref(),rp=tRetryPref();', count=1)  # tRetryPref and the third choice's state
rep('    +\' <label class="hint">\'+L9("Worked examples in student links:","Exemples travaillés dans les liens des élèves :")+\' <select id="tExSel"><option value="on"\'+(ep==="on"?" selected":"")+\'>\'+L9("On","Activés")+\'</option><option value="off"\'+(ep==="off"?" selected":"")+\'>\'+L9("Off","Désactivés")+\'</option></select></label>\';\n}',
    '    +\' <label class="hint">\'+L9("Worked examples in student links:","Exemples travaillés dans les liens des élèves :")+\' <select id="tExSel"><option value="on"\'+(ep==="on"?" selected":"")+\'>\'+L9("On","Activés")+\'</option><option value="off"\'+(ep==="off"?" selected":"")+\'>\'+L9("Off","Désactivés")+\'</option></select></label>\'\n    +\' <label class="hint">\'+L9("Retry checking in student links:","Correction des reprises dans les liens des élèves :")+\' <select id="tRetrySel"><option value="switch"\'+(rp==="switch"?" selected":"")+\'>\'+L9("Switch to as-you-go","Passer à la correction au fur et à mesure")+\'</option><option value="keep"\'+(rp==="keep"?" selected":"")+\'>\'+L9("Keep the first set\'s mode","Garder le mode de la première série")+\'</option></select></label>\';\n}', count=1)  # tScafSelHtml: the Retry checking choice
rep('  p.delete("nohint");p.delete("noex");',
    '  p.delete("nohint");p.delete("noex");p.delete("rkeep");', count=1)  # tShareURL clears a stale rkeep
rep('  var exSel=$("tExSel");\n  if(exSel){try{localStorage.setItem("exPref",exSel.value);}catch(e){}\n    if(!teacher&&exSel.value==="off")p.set("noex","1");}',
    '  var exSel=$("tExSel");\n  if(exSel){try{localStorage.setItem("exPref",exSel.value);}catch(e){}\n    if(!teacher&&exSel.value==="off")p.set("noex","1");}\n  var retrySel=$("tRetrySel");\n  if(retrySel){try{localStorage.setItem("retryPref",retrySel.value);}catch(e){}\n    if(!teacher&&retrySel.value==="keep")p.set("rkeep","1");}', count=1)  # tShareURL mints rkeep for student links
rep('  if(p.get("nohint")==="1")NO_HINT=true;\n  if(p.get("noex")==="1")NO_EX=true;\n  return touched;',
    '  if(p.get("nohint")==="1")NO_HINT=true;\n  if(p.get("noex")==="1")NO_EX=true;\n  if(p.get("rkeep")==="1")RETRY_KEEP=true;\n  return touched;', count=1)  # applyURL reads rkeep
rep('  var first=h1?stepHTML(h1):L9("Look at the worked example for this kind of question, then try the same first move here.","Regarde l\'exemple travaillé pour ce type de question, puis essaie le même premier pas ici.");',
    '  var first=h1?stepHTML(h1):(exSuppressed()?L9("Work out the first step this kind of question calls for, and try just that step here.","Trouve le premier pas que ce type de question demande, et essaie seulement ce pas ici."):L9("Look at the worked example for this kind of question, then try the same first move here.","Regarde l\'exemple travaillé pour ce type de question, puis essaie le même premier pas ici."));', count=1)  # fallback hint wording follows example suppression

# ---------- Help tracking and teacher dark panels (Nov 15, 2026) ----------
# Two changes from Jason's rulings of November 15, 2026, built
# into the shipped shell and back-ported here in the same pass.
# Part 1, help tracking: opening a hint so it displays, opening
# the worked example, or opening the worked solution before a
# question's first recorded result marks the question as helped
# (helpUsed, set by noteHelp from the three toggles; the prose
# guard keeps the designed prose reveal, which opens the
# solution directly rather than through the toggle, from ever
# counting). A helped question answered correctly keeps its
# score, but its indicators join the practice list and the
# retryMissed draw on ordinary sets, and its skill group counts
# as needing more practice on a prerequisite check, with a plain
# sentence in the summary (helpNoteHtml) whenever helped-but-
# correct questions exist. The flags ride the resume save body,
# the teacher set capture, and the teacher set sync, the way the
# prose self-rating does, and reset wherever setResults resets.
# Part 2, teacher dark panels: .tctl, .tbar and .tpanel carried
# a hard-coded near-white background with no dark override, so
# their headings and hint text rendered near-white on near-white
# in dark mode; they now take var(--card) in the dark block, the
# bank picker's .tqprompt .opts and .tlist .tid take the muted
# dark ink the picker sample already used, and the teacher
# note's Turn off advanced tools link takes the dark link colour
# the All courses link already used. Light mode is untouched.
rep('  html[data-a11y-theme="dark"] .tpick .tsamp{color:#b9c6cc;}',
    '  html[data-a11y-theme="dark"] .tpick .tsamp{color:#b9c6cc;}\n  html[data-a11y-theme="dark"] .tctl,html[data-a11y-theme="dark"] .tbar,html[data-a11y-theme="dark"] .tpanel{background:var(--card);}\n  html[data-a11y-theme="dark"] .tqprompt .opts{color:#b9c6cc;}\n  html[data-a11y-theme="dark"] .tlist .tid{color:#b9c6cc;}\n  html[data-a11y-theme="dark"] #teacherNote a{color:#5eead4;}\n  html[data-a11y-theme=\"dark\"] .hint a{color:#5eead4;}', count=1)  # dark overrides for the teacher panels, picker text and note link
# Figure plate (Nov 18, 2026): question figures are inline SVGs drawn
# with the fixed dark FIG_INK chosen for white paper, so in dark mode
# they sat at near-zero contrast on the dark card and effectively
# vanished. In dark mode only, .fig gets a light plate so the SVG
# renders exactly as authored. The sheet preview is already white
# paper and is excluded; the print-safety block resets the plate so
# printed sheets and exams are unchanged. Light mode is untouched.
rep('  html[data-a11y-theme=\"dark\"] :focus-visible{outline-color:#ffd166;}',
    '  html[data-a11y-theme=\"dark\"] :focus-visible{outline-color:#ffd166;}\n  /* Figure plate (Nov 18, 2026): question figures are inline SVGs drawn\n     with a fixed dark ink (FIG_INK, #17352a) chosen for white paper, so\n     in dark mode they sit at near-zero contrast on the dark card and\n     effectively vanish, while pale gridlines survive. In dark mode\n     only, every figure sits on a light plate so the SVG renders\n     exactly as authored. Paper surfaces are excluded: the sheet\n     preview is already white, and the print block below resets the\n     plate, so printed sheets and exams stay exactly as they are. */\n  html[data-a11y-theme=\"dark\"] .fig{background:#f7f5ef;padding:10px 12px;border-radius:10px;}\n  html[data-a11y-theme=\"dark\"] .sheetPrev .fig{background:transparent;padding:0;border-radius:0;}', count=1)  # dark-mode figure plate
rep('    html[data-a11y-font=\"reading\"] body{font-family:Verdana,Geneva,sans-serif !important;}',
    '    html[data-a11y-font=\"reading\"] body{font-family:Verdana,Geneva,sans-serif !important;}\n    html[data-a11y-theme=\"dark\"] .fig{background:transparent !important;padding:0 !important;border-radius:0 !important;}', count=1)  # print reset for the figure plate
rep('var setResults={};\n/* Reference panels come from the active course configuration (the',
    'var setResults={};\n/* Help tracking (Nov 15, 2026, Jason\'s ruling): opening a hint so\n   it displays, opening the worked example, or opening the worked\n   solution BEFORE a question\'s first recorded result marks the\n   question as helped. A helped question still scores when it is\n   answered correctly, but it counts as needing practice in the\n   set summary and in the Practice what I missed draw. The flags\n   ride the resume save, the teacher set capture and the teacher\n   set sync, the way the prose self-rating does. The designed\n   prose reveal opens the solution directly rather than through\n   the toggle, so it never lands here, and the prose guard below\n   covers any other route to the solution toggle. */\nvar helpUsed={};\nfunction noteHelp(i,kind){\n  var fb=$("fb"+i);if(!fb||fb.dataset.done)return;\n  if(kind==="sol"&&isProseText(current[i]))return;\n  if(!helpUsed[i])helpUsed[i]={};\n  helpUsed[i][kind]=1;\n  if(!TEACHER)countEvent("help_open",[analyticsCourse(),kind==="ex"?"example":(kind==="sol"?"solution":"hint")]);\n}\n/* Reference panels come from the active course configuration (the', count=1)  # helpUsed and noteHelp
rep('box.dataset.stage="1";}',
    'box.dataset.stage="1";noteHelp(i,"hint");}', count=1)  # showHint stage 1 records help
rep('box.dataset.stage="2";}',
    'box.dataset.stage="2";noteHelp(i,"hint");}', count=1)  # showHint stage 2 records help
rep('function toggleSolution(i){var sol=$("sol"+i);if(!sol)return;var open=sol.classList.toggle("show");setSolLabel(i,open);if(open)closeScaffolding(i);}',
    'function toggleSolution(i){var sol=$("sol"+i);if(!sol)return;var open=sol.classList.toggle("show");setSolLabel(i,open);if(open){closeScaffolding(i);noteHelp(i,"sol");}}', count=1)  # solution toggle records help
rep('  if(box._exq){box.hidden=false;setExLabel(i,true);return;}',
    '  if(box._exq){box.hidden=false;setExLabel(i,true);noteHelp(i,"ex");return;}', count=1)  # example reshow records help
rep('  var exq=dealExample(i,0,null);\n  if(!exq)return;\n  renderExample(i,exq);setExLabel(i,true);',
    '  var exq=dealExample(i,0,null);\n  if(!exq)return;\n  renderExample(i,exq);setExLabel(i,true);noteHelp(i,"ex");', count=1)  # example first show records help
rep('  if(Object.keys(setResults).length<current.length)return;\n  var missed=[];\n  Object.keys(setResults).forEach(function(k){if(!setResults[k].ok)setResults[k].inds.forEach(function(c){if(missed.indexOf(c)<0)missed.push(c);});});',
    '  if(Object.keys(setResults).length<current.length)return;\n  var missed=[];\n  Object.keys(setResults).forEach(function(k){if(!setResults[k].ok)setResults[k].inds.forEach(function(c){if(missed.indexOf(c)<0)missed.push(c);});});\n  /* Help tracking (Nov 15, 2026): a question answered correctly\n     after using help keeps its score, but its indicators join the\n     practice list below, and on a prerequisite check its skill\n     group counts as needing more practice. */\n  var helpedInds=[],anyHelped=false;\n  Object.keys(helpUsed).forEach(function(k){if(setResults[k]&&setResults[k].ok){anyHelped=true;setResults[k].inds.forEach(function(c){if(helpedInds.indexOf(c)<0&&missed.indexOf(c)<0)helpedInds.push(c);});}});\n  var practiceInds=missed.concat(helpedInds);', count=1)  # summary: helped indicators join the practice list
rep('       does: a group is missed when any of its questions carries\n       a recorded not-correct result (a prose self-rating of part\n       or missed included). The retry button below keys on these\n       groups. */',
    '       does: a group is missed when any of its questions carries\n       a recorded not-correct result (a prose self-rating of part\n       or missed included). A group is also marked when any of\n       its questions was answered correctly only after using help\n       (help tracking, Nov 15, 2026). The retry button below keys\n       on these groups. */', count=1)  # check summary comment: helped groups
rep('      if(!gStat[g]){gStat[g]={missed:false};gList.push(g);}\n      if(setResults[i]&&!setResults[i].ok)gStat[g].missed=true;\n    });\n    var anyMissedG=gList.some(function(g){return gStat[g].missed;});',
    '      if(!gStat[g]){gStat[g]={missed:false,helped:false};gList.push(g);}\n      if(setResults[i]&&!setResults[i].ok)gStat[g].missed=true;\n      else if(setResults[i]&&helpUsed[i])gStat[g].helped=true;\n    });\n    var anyMissedG=gList.some(function(g){return gStat[g].missed||gStat[g].helped;});\n    var anyHelpedG=gList.some(function(g){return gStat[g].helped;});', count=1)  # check summary: group help state
rep('(gStat[g].missed?L9("needs more practice","à pratiquer davantage"):L9("solid","solide"))',
    '(gStat[g].missed||gStat[g].helped?L9("needs more practice","à pratiquer davantage"):L9("solid","solide"))', count=1)  # check summary: helped group reads as needing practice
rep('    if(anyMissedG){\n      h+=retryModeNoteHtml()+\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';',
    '    if(anyMissedG){\n      h+=(anyHelpedG?helpNoteHtml():"")+retryModeNoteHtml()+\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';', count=1)  # check summary: help sentence before the retry button
rep('  }else if(missed.length){\n    h+="<p><b>"+L9("Indicators to practise more:","Notions à pratiquer davantage :")+"</b></p><ul>"+missed.map(function(c){return "<li>"+c+L9(": "," : ")+(INDICATORS[c]||"")+"</li>";}).join("")+\'</ul>\'+retryModeNoteHtml()+\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';',
    '  }else if(practiceInds.length){\n    h+="<p><b>"+L9("Indicators to practise more:","Notions à pratiquer davantage :")+"</b></p><ul>"+practiceInds.map(function(c){return "<li>"+c+L9(": "," : ")+(INDICATORS[c]||"")+"</li>";}).join("")+\'</ul>\'+(anyHelped?helpNoteHtml():"")+retryModeNoteHtml()+\'<p><button type="button" id="retryMissedBtn">\'+L9("Practice what I missed","Pratiquer ce que j\'ai manqué")+\'</button></p>\';', count=1)  # ordinary summary: practice list covers helped indicators, with the help sentence
rep('function retryModeNoteHtml(){',
    'function helpNoteHtml(){\n  return \'<p class="thinNote">\'+L9("Some questions were answered correctly after using help (a hint, a worked example or the worked solution). They are worth another round, so they are in this practice list too.","Certaines questions ont été réussies après avoir utilisé de l’aide (un indice, un exemple travaillé ou la solution détaillée). Elles méritent un autre tour, alors elles sont aussi dans cette liste de pratique.")+"</p>";\n}\nfunction retryModeNoteHtml(){', count=1)  # the summary help sentence
rep('      if(setResults[i]&&!setResults[i].ok&&!gSeen[g]){gSeen[g]=1;gMissed.push(g);}',
    '      if(setResults[i]&&(!setResults[i].ok||helpUsed[i])&&!gSeen[g]){gSeen[g]=1;gMissed.push(g);}', count=1)  # check retry draws helped groups
rep('  var missed=[];\n  Object.keys(setResults).forEach(function(k){if(!setResults[k].ok)setResults[k].inds.forEach(function(c){if(missed.indexOf(c)<0)missed.push(c);});});\n  if(!missed.length)return;',
    '  var missed=[];\n  Object.keys(setResults).forEach(function(k){if(!setResults[k].ok||helpUsed[k])setResults[k].inds.forEach(function(c){if(missed.indexOf(c)<0)missed.push(c);});});\n  if(!missed.length)return;', count=1)  # ordinary retry draws helped indicators
rep('      P.checked=checkedCount;P.correct=correctCount;P.results=setResults;',
    '      P.checked=checkedCount;P.correct=correctCount;P.results=setResults;P.help=helpUsed;', count=1)  # teacher set capture carries the flags
rep('    checkedCount=P.checked||0;correctCount=P.correct||0;setResults=P.results||{};',
    '    checkedCount=P.checked||0;correctCount=P.correct||0;setResults=P.results||{};helpUsed=P.help||{};', count=1)  # teacher set restore reads the flags
rep('results:setResults,checkMode:checkMode,endGraded:!!endGraded,nohint:NO_HINT?1:0,noex:NO_EX?1:0',
    'results:setResults,help:helpUsed,checkMode:checkMode,endGraded:!!endGraded,nohint:NO_HINT?1:0,noex:NO_EX?1:0', count=1)  # resume save body carries the flags
rep('  checkedCount=b.checked||0;correctCount=b.correct||0;setResults=b.results||{};',
    '  checkedCount=b.checked||0;correctCount=b.correct||0;setResults=b.results||{};helpUsed=b.help||{};', count=1)  # resume apply reads the flags
rep('endGraded=false;setResults={};sessionSeed="";',
    'endGraded=false;setResults={};helpUsed={};sessionSeed="";', count=1)  # teacher set rebuild resets the flags
rep('    var o={done:false,ok:false,given:null,fb:"",sol:false,exOpen:false,exq:null,exn:0,selfRate:"",srShown:false};',
    '    var o={done:false,ok:false,help:null,given:null,fb:"",sol:false,exOpen:false,exq:null,exn:0,selfRate:"",srShown:false};', count=1)  # teacher sync state gains the help slot
rep('    o.ok=!!(setResults[i]&&setResults[i].ok);',
    '    o.ok=!!(setResults[i]&&setResults[i].ok);\n    o.help=helpUsed[i]||null;', count=1)  # teacher sync copies the flag per question
rep('  checkedCount=0;correctCount=0;setResults={};',
    '  checkedCount=0;correctCount=0;setResults={};helpUsed={};', count=1)  # teacher restore resets, then rebuilds, the flags
rep('    if(o.selfRate||o.srShown)applyRateVisual(i,o.selfRate||"");\n    if(o.exOpen&&o.exq){var exb=$("ex"+i);if(exb){exb.dataset.exn=String(o.exn);renderExample(i,o.exq);setExLabel(i,true);}}',
    '    if(o.help)helpUsed[i]=o.help;\n    if(o.selfRate||o.srShown)applyRateVisual(i,o.selfRate||"");\n    if(o.exOpen&&o.exq){var exb=$("ex"+i);if(exb){exb.dataset.exn=String(o.exn);renderExample(i,o.exq);setExLabel(i,true);}}', count=1)  # teacher restore puts the flag back on the question's new index
rep('endGraded=false;setResults={};\n  lastSettings=s;onlineThin=res.thin;T=null;',
    'endGraded=false;setResults={};helpUsed={};ANALYTICS_FINISHED=false;\n  lastSettings=s;onlineThin=res.thin;T=null;', count=1)  # startOnline resets the flags with the results


# ---------- What's new link and anonymous usage counting (Nov 15, 2026, v1.1.0) ----------
# The picker gains a What's new link to the Releases page and a plain
# disclosure line; the shell gains the countEvent helper and its
# twelve hooks (analytics spec, same date). Late reps: each old text
# is the shipped shell text this pass found, each new text adds the
# hook beside the behaviour it counts, nothing else moves.
rep('detailsEntry:"entry.1416174508"};',
    'detailsEntry:"entry.1416174508"};\n/* Anonymous usage counting (Nov 15, 2026, Jason\'s analytics spec):\n   aggregate counts only, through GoatCounter (site code cdli).\n   countEvent(name, dims) builds a path from the event name and the\n   dimension values the caller passes; every value comes from a\n   closed internal vocabulary (the registry course id, a unit scope,\n   the view, a feature kind), and nothing else is ever sent: no page\n   URL (seeded set links live in it), no referrer, no seed, no\n   answer, no score, no identifier of any kind. The send is\n   fire-and-forget inside a guard: a blocked, failed or slow\n   endpoint changes nothing in the app, and an empty endpoint\n   disables counting entirely. */\nvar ANALYTICS_ENDPOINT="https://cdli.goatcounter.com/count";\nfunction analyticsCourse(){try{var id=new URLSearchParams(location.search).get("course");return (id&&window.COURSES&&window.COURSES[id])?id:null;}catch(e){return null;}}\nfunction analyticsSend(path,isEvent){\n  try{\n    if(!ANALYTICS_ENDPOINT)return;\n    var url=ANALYTICS_ENDPOINT+"?p="+encodeURIComponent(path)+(isEvent?"&e=1":"");\n    if(navigator.sendBeacon&&navigator.sendBeacon(url))return;\n    var img=new Image();img.src=url;\n  }catch(e){}\n}\nfunction countEvent(name,dims){\n  var parts=(dims||[]).filter(function(d){return d!==null&&d!==undefined&&d!=="";});\n  analyticsSend("/event/"+name+(parts.length?"/"+parts.join("/"):""),true);\n}\nfunction countPageview(){analyticsSend("/",false);}\nfunction examPresetName(units){\n  try{\n    var key=units.slice().sort(function(a,b){return a-b;}).join(),C=window.__COURSE;\n    if(C&&C.presets){\n      if(C.presets.mid&&C.presets.mid.units.slice().sort(function(a,b){return a-b;}).join()===key)return "mid";\n      if(C.presets.final&&C.presets.final.units.slice().sort(function(a,b){return a-b;}).join()===key)return "final";\n    }\n  }catch(e){}\n  return "custom";\n}\nvar ANALYTICS_RETRY_KIND=null,ANALYTICS_FINISHED=false,ANALYTICS_TEACHER_SENT=false,ANALYTICS_OPEN_SENT=false;', count=1)  # analytics block
rep('  if(Object.keys(setResults).length<current.length)return;\n  var missed=[];',
    '  if(Object.keys(setResults).length<current.length)return;\n  if(!ANALYTICS_FINISHED){ANALYTICS_FINISHED=true;countEvent("practice_finish",[analyticsCourse(),TEACHER?"teacher":"student"]);}\n  var missed=[];', count=1)  # practice_finish hook
rep('  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));\n  _suppressSeedOnce=true;\n  renderIndicators();updatePoolInfo();startOnline();',
    '  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));\n  _suppressSeedOnce=true;\n  ANALYTICS_RETRY_KIND="ordinary";\n  renderIndicators();updatePoolInfo();startOnline();', count=1)  # retryMissed ordinary kind
rep('  if(!TEACHER&&SHUFFLE_OPTS)current=current.map(shufQ);\n  renderOnline(true);\n}',
    '  if(!TEACHER&&SHUFFLE_OPTS)current=current.map(shufQ);\n  if(current.length){\n    var _ac=analyticsCourse();\n    if(ANALYTICS_RETRY_KIND){countEvent("retry_start",[_ac,ANALYTICS_RETRY_KIND]);}\n    else if(s.pkOnly){countEvent("pkcheck_start",s.units.length===1?[_ac,"u"+s.units[0]]:[_ac]);}\n    else{countEvent("practice_start",[_ac,s.units.length===1?("u"+s.units[0]):"all",TEACHER?"teacher":"student"]);}\n  }\n  ANALYTICS_RETRY_KIND=null;\n  renderOnline(true);\n}', count=1)  # startOnline firing
rep('function tCopyLink(teacher,statusEl){\n  var url=tShareURL(teacher);\n  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}',
    'function tCopyLink(teacher,statusEl){\n  var url=tShareURL(teacher);\n  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}\n  if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);', count=1)  # student_link_copy hook
# Over-long set links fall back to a set code (Jason's report,
# Nov 24, 2026): a set carrying raw-frozen questions (hand-picked
# from the bank browser, or a dealt set adopted into Advanced
# tools) embeds each question's full text and figure in its link,
# which runs to tens of thousands of characters; servers refuse
# it (URI Too Long) and chat tools will not carry it. When a
# share URL passes 7000 characters, tCopyLink instead saves the
# set under a six character set code in the same registry the
# printed set codes use (the registry entry is the share URL's
# own query string, which the home page code box already
# resolves, teacher flag included) and copies the code with its
# instructions. One code is minted per exact set address per
# session, so repeated copies of the same set reuse it.
rep('function tCopyLink(teacher,statusEl){\n'
    '  var url=tShareURL(teacher);\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}\n'
    '  if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '  if(statusEl)statusEl.textContent=teacher?"Teacher link copied: it opens this exact set with the editing controls on. Keep it for yourself.":"Link copied for students: it opens this exact set, with no editing controls.";\n'
    '  if(!teacher){try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}}\n'
    '}',
    'var _linkCodes={};\n'
    'function tLinkCodeFor(url){\n'
    '  var q=url.split("?")[1]||"";\n'
    '  if(!q||q.indexOf("set=")<0)return "";\n'
    '  if(_linkCodes[q])return _linkCodes[q];\n'
    '  try{fetchSheetCodes();fetchSnapshotCodes();}catch(e){}\n'
    '  var code=tCodeRandom(),guard=0;\n'
    '  while(tCodeTaken(code)&&guard<12){code=tCodeRandom();guard++;}\n'
    '  if(tCodeTaken(code))return "";\n'
    '  tMintPost(code,q);\n'
    '  _linkCodes[q]=code;\n'
    '  countEvent("set_code_mint",[analyticsCourse()]);\n'
    '  return code;\n'
    '}\n'
    'function tCopyLink(teacher,statusEl){\n'
    '  var url=tShareURL(teacher);\n'
    '  if(url.length>7000){\n'
    '    var code=tLinkCodeFor(url);\n'
    '    if(code){\n'
    '      var shown=code.slice(0,3)+" "+code.slice(3);\n'
    '      var text=(teacher?"Review Apps teacher set code: ":"Review Apps set code: ")+shown+"\\nOpen "+location.origin+location.pathname+" and type the code on the home page."+(teacher?" It opens this exact set with the editing controls on. Keep it for yourself.":" It opens the exact set your teacher shared.");\n'
    '      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text);}\n'
    '      if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '      if(statusEl)statusEl.textContent=teacher?("This set is too large for a direct link, so it was saved under a teacher set code instead: "+shown+". The code and its instructions are copied. Type the code on the Review Apps home page to reopen this exact set with the editing controls on."):("This set is too large for a direct link, so it was saved under a set code instead: "+shown+". The code and its instructions are copied. Students type the code on the Review Apps home page to open this exact set.");\n'
    '      return;\n'
    '    }\n'
    '  }\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}\n'
    '  if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '  if(statusEl)statusEl.textContent=teacher?"Teacher link copied: it opens this exact set with the editing controls on. Keep it for yourself.":"Link copied for students: it opens this exact set, with no editing controls.";\n'
    '  if(!teacher){try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}}\n'
    '}', count=1)

rep('  sheetState={items:res.items,s:s,thin:res.thin};',
    '  sheetState={items:res.items,s:s,thin:res.thin};\n  countEvent("sheet_generate",[analyticsCourse(),"practice"]);if(s.wantKey)countEvent("sheet_generate",[analyticsCourse(),"key"]);', count=1)  # sheet_generate hook
rep('  sheetState={items:res.items,s:s,thin:res.thin};',
    '  sheetState={items:sheetDefaultSort(res.items),s:s,thin:res.thin};', count=1)  # fresh sheet default order (Dec 16, 2026): MC, then numeric, then constructed response, by first indicator inside a section; sheetDefaultSort lives in snippets/practice3.js.txt and runs only here, at fresh creation in startSheet
rep('  var ex=withSeed(_sd,function(){return composeExam(s.units,s.inds,pkOn);});\n  if(!ex||(!ex.srItems.length&&!ex.crItems.length)){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?L9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection."):L9("Choose at least one unit above, or use the Mid-course review or Final review button, then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence."))+\'</p></div>\';return;}\n  var single=s.units.length===1;',
    '  var ex=withSeed(_sd,function(){return composeExam(s.units,s.inds,pkOn);});\n  if(!ex||(!ex.srItems.length&&!ex.crItems.length)){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?L9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection."):L9("Choose at least one unit above, or use the Mid-course review or Final review button, then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence."))+\'</p></div>\';return;}\n  countEvent("exam_compose",[analyticsCourse(),examPresetName(s.units)]);\n  countEvent("sheet_generate",[analyticsCourse(),"test"]);\n  var single=s.units.length===1;', count=1)  # exam hooks
rep('  if(p.get("teacher")==="1"){TEACHER=true;var tn=$("teacherNote");if(tn)tn.hidden=false;}',
    '  if(p.get("teacher")==="1"){TEACHER=true;var tn=$("teacherNote");if(tn)tn.hidden=false;if(!ANALYTICS_TEACHER_SENT){ANALYTICS_TEACHER_SENT=true;countEvent("teacher_open",[analyticsCourse()]);}}', count=1)  # teacher_open hook
rep('a11yInit();\nvar urlTouched=applyURL();',
    'a11yInit();\nvar urlTouched=applyURL();\nif(window.__COURSE&&!ANALYTICS_OPEN_SENT){ANALYTICS_OPEN_SENT=true;countEvent("course_open",[analyticsCourse()]);}', count=1)  # course_open hook
rep('  /* A set link was opened: the exact set it encodes is on screen. */\n}',
    '  /* A set link was opened: the exact set it encodes is on screen. */\n  var _lu=(typeof T!=="undefined"&&T&&T.scope&&T.scope.units)?T.scope.units:null;\n  countEvent("practice_start",[analyticsCourse(),(_lu&&_lu.length===1)?("u"+_lu[0]):"all",TEACHER?"teacher":"student"]);\n}', count=1)  # set link practice_start
rep('  var groups={};\n  Object.keys(window.COURSES||{}).forEach(function(id){',
    '  var pkWn=document.getElementById("pkWhatsNew");\n  if(pkWn){pkWn.textContent=L9("What\'s new","Nouveautés");pkWn.addEventListener("click",function(){countEvent("whatsnew_click",[]);});}\n  var pkPv=document.getElementById("pkPrivacy");\n  if(pkPv){pkPv.textContent=L9("Anonymous usage counts help us see which courses and features are used. No student information is collected.","Des comptes d\'utilisation anonymes nous aident à voir quels cours et quelles fonctions sont utilisés. Aucun renseignement sur les élèves n\'est recueilli.");}\n  countPageview();\n  var groups={};\n  Object.keys(window.COURSES||{}).forEach(function(id){', count=1)  # picker wiring

# ---------- Band 2 bridge reporting (Nov 16, 2026) ----------
# Bridge items (rollout plan Section 7, first built for the Math
# 3200 tranche): the check summary reports a missed bridge group
# as a starting point for the unit, never as needing more
# practice, and bridge groups are excluded from the group-keyed
# retry. The counting-bridge group label lands in the same pass.
rep(' "conversion":["Converting units","Convertir des unités"],',
    ' "conversion":["Converting units","Convertir des unités"],\n "counting-bridge":["Getting started with counting","Débuter le dénombrement"],', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('       on these groups. */\n    var gStat={},gList=[];',
    '       on these groups. Bridge groups (Nov 16, 2026, rollout plan\n       Section 7) are the exception: their items probe transfer\n       toward content the unit itself teaches first, so a missed\n       bridge group is reported as a starting point for the unit,\n       never as needing more practice, and bridge groups never\n       drive the retry button or the help note. */\n    var gStat={},gList=[],gBridge={};', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('      if(!gStat[g]){gStat[g]={missed:false,helped:false};gList.push(g);}',
    '      if(!gStat[g]){gStat[g]={missed:false,helped:false};gList.push(g);}\n      if(q._entry.pkBridge)gBridge[g]=true;', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('    var anyMissedG=gList.some(function(g){return gStat[g].missed||gStat[g].helped;});\n    var anyHelpedG=gList.some(function(g){return gStat[g].helped;});',
    '    var anyMissedG=gList.some(function(g){return !gBridge[g]&&(gStat[g].missed||gStat[g].helped);});\n    var anyHelpedG=gList.some(function(g){return !gBridge[g]&&gStat[g].helped;});', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('      return "<li>"+pkGroupLabel(g)+L9(": "," : ")+(gStat[g].missed||gStat[g].helped?L9("needs more practice","à pratiquer davantage"):L9("solid","solide"))+"</li>";',
    '      return "<li>"+pkGroupLabel(g)+L9(": "," : ")+(gBridge[g]?(gStat[g].missed||gStat[g].helped?L9("a starting point for this unit","un point de départ pour cette unité"):L9("solid","solide")):(gStat[g].missed||gStat[g].helped?L9("needs more practice","à pratiquer davantage"):L9("solid","solide")))+"</li>";', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('       groups only. */\n    var gMissed=[],gSeen={};',
    '       groups only. Bridge groups (Nov 16, 2026, rollout plan\n       Section 7) are excluded: practice is prescribed only on\n       material that has been taught, and a miss on a bridge item\n       is a starting point, not a deficit. */\n    var gMissed=[],gSeen={},gBridge={};', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('    var gMissed=[],gSeen={},gBridge={};\n    current.forEach(function(q,i){\n      if(!q._entry)return;\n      var g=pkGroupOf(q._entry);',
    '    var gMissed=[],gSeen={},gBridge={};\n    current.forEach(function(q,i){\n      if(!q._entry)return;\n      var g=pkGroupOf(q._entry);\n      if(q._entry.pkBridge)gBridge[g]=true;', count=1)  # Band 2 bridge reporting (Nov 16, 2026)
rep('      if(setResults[i]&&(!setResults[i].ok||helpUsed[i])&&!gSeen[g]){gSeen[g]=1;gMissed.push(g);}\n    });\n    if(!gMissed.length)return;',
    '      if(setResults[i]&&(!setResults[i].ok||helpUsed[i])&&!gSeen[g]){gSeen[g]=1;gMissed.push(g);}\n    });\n    gMissed=gMissed.filter(function(g){return !gBridge[g];});\n    if(!gMissed.length)return;', count=1)  # Band 2 bridge reporting (Nov 16, 2026)

# ---------- Band 2 Math 3200 group labels (Nov 16, 2026) ----------
rep(' "radical-forms":["Mixed and entire radicals","Radicaux mixtes et entiers"],',
    ' "radical-equations":["Solving radical equations","Résoudre des équations avec radicaux"],\n "radical-forms":["Mixed and entire radicals","Radicaux mixtes et entiers"],', count=1)  # Band 2 Math 3200 labels (Nov 16, 2026)
rep(' "ratio-rates":["Ratios and rates","Rapports et taux"],',
    ' "ratio-rates":["Ratios and rates","Rapports et taux"],\n "rational-expressions":["Simplifying rational expressions","Simplifier des expressions rationnelles"],', count=1)  # Band 2 Math 3200 labels (Nov 16, 2026)

# ---------- Band 2 Math 3201 group label (Nov 16, 2026) ----------
rep(' "linear-equations":["Solving linear equations","Résoudre des équations linéaires"],',
    ' "linear-equations":["Solving linear equations","Résoudre des équations linéaires"],\n "listing-outcomes":["Listing outcomes and multiplying counts","Dénombrer les résultats et multiplier les comptes"],', count=1)  # Band 2 Math 3201 label (Nov 16, 2026)

# ---------- Math 1202 bridge follow-up group label (Nov 16, 2026) ----------
rep(' "scale":["Scale diagrams","Dessins à l\'échelle"],',
    ' "scale":["Scale diagrams","Dessins à l\'échelle"],\n "scale-reading-bridge":["Getting started with reading scales","Débuter la lecture d\'échelles"],', count=1)  # Math 1202 bridge follow-up label (Nov 16, 2026)

# ---------- Math 3208 log follow-up group labels (Nov 16, 2026) ----------
rep(' \"listing-outcomes\":[\"Listing outcomes and multiplying counts\",\"D\u00e9nombrer les r\u00e9sultats et multiplier les comptes\"],',
    ' \"listing-outcomes\":[\"Listing outcomes and multiplying counts\",\"D\u00e9nombrer les r\u00e9sultats et multiplier les comptes\"],\n \"log-functions\":[\"Logarithmic functions\",\"Fonctions logarithmiques\"],\n \"log-laws\":[\"Laws of logarithms\",\"Lois des logarithmes\"],', count=1)  # Math 3208 log follow-up labels (Nov 16, 2026)

# ---------- Band 3 Piece 1 fluency strand group labels (Nov 16, 2026) ----------
rep(' "angle-facts":["Angle facts","Faits sur les angles"],',
    ' "addition-subtraction":["Addition and subtraction fluency","Aisance en addition et en soustraction"],\n "angle-facts":["Angle facts","Faits sur les angles"],', count=1)  # Band 3 Piece 1 labels (Nov 16, 2026)
rep(' "break-even":["Setting up and solving equations","Établir et résoudre des équations"],',
    ' "averaging":["Averaging a set of numbers","Moyenne d\'un ensemble de nombres"],\n "below-zero":["Integers in context","Entiers en contexte"],\n "break-even":["Setting up and solving equations","Établir et résoudre des équations"],', count=1)  # Band 3 Piece 1 labels (Nov 16, 2026)
rep(' "domain-range":["Domain and range","Domaine et image"],',
    ' "division-fluency":["Dividing multi-digit numbers","Diviser des nombres à plusieurs chiffres"],\n "domain-range":["Domain and range","Domaine et image"],', count=1)  # Band 3 Piece 1 labels (Nov 16, 2026)
rep(' "number-line-distance":["Distance on a number line","Distance sur une droite numérique"],',
    ' "multiples":["Multiples","Multiples"],\n "multiplication-facts":["Multiplication and division facts","Faits de multiplication et de division"],\n "multiplication-fluency":["Multiplying multi-digit numbers","Multiplier des nombres à plusieurs chiffres"],\n "number-line-distance":["Distance on a number line","Distance sur une droite numérique"],', count=1)  # Band 3 Piece 1 labels (Nov 16, 2026)
rep(' "ordering-numbers":["Ordering numbers on a number line","Ordonner des nombres sur une droite numérique"],',
    ' "order-of-operations":["Order of operations","Ordre des opérations"],\n "ordering-numbers":["Ordering numbers on a number line","Ordonner des nombres sur une droite numérique"],', count=1)  # Band 3 Piece 1 labels (Nov 16, 2026)
rep(' "substitution":["Evaluating expressions by substitution","Évaluer des expressions par substitution"],',
    ' "squares":["Squaring numbers","Élever un nombre au carré"],\n "substitution":["Evaluating expressions by substitution","Évaluer des expressions par substitution"],', count=1)  # Band 3 Piece 1 labels (Nov 16, 2026)

# ---------- Band 3 Piece 2 Unit 4 group labels (Nov 16, 2026) ----------
rep(' "decimal-operations":["Decimal operations and ordering","Opérations sur les décimales et ordre"],',
    ' "decimal-multiplication":["Multiplying decimals","Multiplier des nombres décimaux"],\n "decimal-operations":["Decimal operations and ordering","Opérations sur les décimales et ordre"],', count=1)  # Band 3 Piece 2 labels (Nov 16, 2026)
rep(' "polygon-angles":["Angle sums in polygons","Sommes des angles dans les polygones"],',
    ' "perimeter":["Perimeter","Périmètre"],\n "polygon-angles":["Angle sums in polygons","Sommes des angles dans les polygones"],', count=1)  # Band 3 Piece 2 labels (Nov 16, 2026)
rep(' "repeated-multiplication":["Multiplication facts and repeated multiplication","Faits de multiplication et multiplication répétée"],',
    ' "rectangle-area":["Area of a rectangle","Aire d\'un rectangle"],\n "repeated-multiplication":["Multiplication facts and repeated multiplication","Faits de multiplication et multiplication répétée"],', count=1)  # Band 3 Piece 2 labels (Nov 16, 2026)
rep(' "sample-population":["Samples and populations","Échantillons et populations"],',
    ' "ruler-measurement":["Reading a ruler","Lire une règle"],\n "sample-population":["Samples and populations","Échantillons et populations"],', count=1)  # Band 3 Piece 2 labels (Nov 16, 2026)

# ---------- Band 3 Piece 3 group labels (Nov 16, 2026) ----------
rep(' "below-zero":["Integers in context","Entiers en contexte"],',
    ' "axes-origin":["Axes and the origin","Les axes et l\'origine"],\n "below-zero":["Integers in context","Entiers en contexte"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "decimal-operations":["Decimal operations and ordering","Opérations sur les décimales et ordre"],',
    ' "decimal-operations":["Decimal operations and ordering","Opérations sur les décimales et ordre"],\n "decimal-place-value":["Decimal place value","Valeur de position des décimales"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "equation-solving":["Solving equations","Résoudre des équations"],',
    ' "equality-balance":["Equality as balance","L\'égalité comme balance"],\n "equation-solving":["Solving equations","Résoudre des équations"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "fraction-operations":["Operations with fractions","Opérations sur les fractions"],',
    ' "first-quadrant":["Points in the first quadrant","Points dans le premier quadrant"],\n "fraction-as-decimal":["Fractions as decimals","Fractions en décimales"],\n "fraction-operations":["Operations with fractions","Opérations sur les fractions"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "freq-table":["Frequency tables and the mean","Tableaux de fréquences et la moyenne"],',
    ' "fraction-representation":["Representing fractions","Représenter des fractions"],\n "freq-table":["Frequency tables and the mean","Tableaux de fréquences et la moyenne"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "multiples":["Multiples","Multiples"],',
    ' "mixed-improper":["Mixed numbers and improper fractions","Nombres fractionnaires et fractions impropres"],\n "multiples":["Multiples","Multiples"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "percent-change":["Percent change","Variation en pourcentage"],',
    ' "percent-base":["Percent as part of 100","Le pourcentage comme partie de 100"],\n "percent-change":["Percent change","Variation en pourcentage"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "proof-error":["Spotting errors in a proof","Repérer les erreurs dans une preuve"],',
    ' "protractor":["Measuring angles with a protractor","Mesurer des angles avec un rapporteur"],\n "proof-error":["Spotting errors in a proof","Repérer les erreurs dans une preuve"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "slope":["Slope","Pente"],',
    ' "single-event-probability":["Probability of a single event","Probabilité d\'un événement simple"],\n "slope":["Slope","Pente"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)
rep(' "square-roots":["Squares and square roots","Carrés et racines carrées"],',
    ' "sorting-diagrams":["Venn and Carroll diagrams","Diagrammes de Venn et de Carroll"],\n "square-roots":["Squares and square roots","Carrés et racines carrées"],', count=1)  # Band 3 Piece 3 labels (Nov 16, 2026)

# ---------- Band 3 Piece 1 grp link parameter (Nov 16, 2026) ----------
rep('pk:false,enr:false,pkIn:true,pkOnly:false};',
    'pk:false,enr:false,pkIn:true,pkOnly:false,pkGroups:null};', count=1)  # grp: hidCtl stash (Nov 16, 2026)
rep('function pkOnlyActive(){\n  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.pkOnly:false;\n}',
    'function pkOnlyActive(){\n  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.pkOnly:false;\n}\n/* Fluency strand practice links (Nov 16, 2026, Band 3 Piece 1):\n   the grp link parameter names pkGroup slugs for a pkonly set;\n   applyURL stashes them in hidCtl.pkGroups, settings() carries\n   them only on a pkOnly set, settingsToURL writes them back as\n   grp so the parameter round-trips and a grp set\'s save\n   signature differs from a plain check\'s, and startOnline seeds\n   PKONLY_GROUPS from them when no retry stash is pending, so\n   drawSet\'s group-keyed branch deals the named groups mixed\n   (round-robin across them), or the single named group alone\n   for a repair set. */\nfunction pkGroupsActive(){\n  return (typeof hidCtl!=="undefined"&&hidCtl&&hidCtl.pkGroups&&hidCtl.pkGroups.length)?hidCtl.pkGroups.slice():null;\n}', count=1)  # grp: reader (Nov 16, 2026)
rep('    pkOnly:pkOnlyActive(),',
    '    pkOnly:pkOnlyActive(),\n    pkGroups:pkOnlyActive()?pkGroupsActive():null,', count=1)  # grp: settings (Nov 16, 2026)
rep('  if(s.pkOnly)p.set("pkonly","1");',
    '  if(s.pkOnly)p.set("pkonly","1");\n  if(s.pkOnly&&s.pkGroups&&s.pkGroups.length)p.set("grp",s.pkGroups.join(","));', count=1)  # grp: settingsToURL (Nov 16, 2026)
rep('  if(p.get("pkonly")==="1"){hidCtl.pkOnly=true;}',
    '  if(p.get("pkonly")==="1"){hidCtl.pkOnly=true;}\n  if(p.get("grp")){hidCtl.pkGroups=p.get("grp").split(",").map(function(x){return x.trim();}).filter(function(x){return x;});}', count=1)  # grp: applyURL (Nov 16, 2026)
rep('  PKONLY_GROUPS=(PKONLY_DRAW&&typeof PKRETRY_GROUPS!=="undefined"&&PKRETRY_GROUPS&&PKRETRY_GROUPS.length)?PKRETRY_GROUPS:null;',
    '  PKONLY_GROUPS=(PKONLY_DRAW&&typeof PKRETRY_GROUPS!=="undefined"&&PKRETRY_GROUPS&&PKRETRY_GROUPS.length)?PKRETRY_GROUPS:(PKONLY_DRAW&&s.pkGroups&&s.pkGroups.length?s.pkGroups:null);', count=1)  # grp: startOnline seeding (Nov 16, 2026)
rep('state.finalCap=(cap==="final");hidCtl.pkOnly=false;unitCheckboxes();',
    'state.finalCap=(cap==="final");hidCtl.pkOnly=false;hidCtl.pkGroups=null;unitCheckboxes();', count=1)  # grp: preset clears the stash (Nov 16, 2026)
rep('$("goOnline").addEventListener("click",function(){hidCtl.pkOnly=false;startOnline();});',
    '$("goOnline").addEventListener("click",function(){hidCtl.pkOnly=false;hidCtl.pkGroups=null;startOnline();});', count=1)  # grp: ordinary practice clears the stash (Nov 16, 2026)
rep('b.addEventListener("click",function(){\n  hidCtl.pkOnly=true;',
    'b.addEventListener("click",function(){\n  hidCtl.pkOnly=true;hidCtl.pkGroups=null;', count=1)  # grp: the check action deals the full check (Nov 16, 2026)

# ---------- Word (.docx) images (Nov 18, 2026) ----------
# The Word export's walker skipped SVG outright and had no IMG
# handling, so downloaded Word files dropped every diagram and photo
# (teacher report through Report a Problem, verified on a Math 2201
# set). The export now rasterizes each SVG and IMG in the preview to
# a PNG before the walk (docxPrepareMedia), the walker emits a Word
# drawing at the node's position (docxImagePara), makeWordDocx packs
# the PNGs as media parts with image relationships, and
# downloadWordFile runs the async builder. Long JS blocks ride in raw
# triple-quoted strings so their escapes survive byte for byte.
rep(r'''    var tag=dTag(n);
    if(tag==="SCRIPT"||tag==="STYLE"||tag==="SVG"||tag==="INPUT"||tag==="BUTTON"||tag==="TEXTAREA"||tag==="SELECT")return;
    if(dHas(n,"wshandle"))return;''',
    r'''    var tag=dTag(n);
    if(tag==="SCRIPT"||tag==="STYLE"||tag==="INPUT"||tag==="BUTTON"||tag==="TEXTAREA"||tag==="SELECT")return;
    if(dHas(n,"wshandle"))return;
    if(tag==="SVG"||tag==="IMG"){
      var md=st&&st.mediaByNode?st.mediaByNode.get(n):null;
      if(md)pushBlock(docxImagePara(md,st));
      else fb(st,tag==="SVG"?"svg-noimg":"img-noimg");
      return;
    }''', count=1)  # Word images: walker takes SVG and IMG (Nov 18, 2026)
rep('<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>',
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>', count=1)  # Word images: png content type (Nov 18, 2026)
rep('xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>',
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>', count=1)  # Word images: drawing namespaces (Nov 18, 2026)
rep(r'''function makeWordDocx(rootEl,st){
  var body=docxBodyXml(rootEl,st);
  var enc=new TextEncoder();
  return zipStore([
    {name:"[Content_Types].xml",data:enc.encode(DOCX_CT)},
    {name:"_rels/.rels",data:enc.encode(DOCX_RELS)},
    {name:"word/document.xml",data:enc.encode(docxDocumentXml(body))},
    {name:"word/styles.xml",data:enc.encode(DOCX_STYLES)}
  ]);
}''',
    r'''/* ---- Diagram and photo images in the Word file (Nov 18, 2026) ----
   Question diagrams are inline SVG in the preview and photos are
   <img> elements; the walker used to skip both outright, so the Word
   file carried a question's words and equations but never its
   picture (teacher report through Report a Problem, verified on a
   Math 2201 set the same day). Before the walk, docxPrepareMedia
   rasterizes every SVG and IMG in the preview to a PNG: an SVG is
   redrawn from its vector source at DOCX_IMG_SCALE times its display
   size so it stays sharp in print, and a photo is taken at up to the
   same scale from its natural pixels. The walker emits a Word
   drawing at the node's own position, sized to its display size,
   and makeWordDocx packs the PNGs as media parts with matching
   relationships. An image the browser cannot rasterize (a
   cross-origin photo served without CORS headers taints the canvas;
   a broken image never finishes loading) is left out and counted in
   st.fb as svg-noimg or img-noimg instead of failing the export. */
var DOCX_IMG_SCALE=3,DOCX_MAXW=672;
function docxNodeSize(n){
  var w=0,h=0;
  try{var r=n.getBoundingClientRect?n.getBoundingClientRect():null;if(r&&r.width>0&&r.height>0){w=r.width;h=r.height;}}catch(e){}
  if(!(w>0&&h>0)){
    var aw=parseFloat(n.getAttribute?n.getAttribute("width"):null),ah=parseFloat(n.getAttribute?n.getAttribute("height"):null);
    if(aw>0&&ah>0){w=aw;h=ah;}
  }
  if(!(w>0&&h>0)&&dTag(n)==="SVG"){
    var vb=((n.getAttribute?n.getAttribute("viewBox"):null)||"").split(/[\s,]+/).map(parseFloat);
    if(vb.length===4&&vb[2]>0&&vb[3]>0){w=vb[2];h=vb[3];}
  }
  if(!(w>0&&h>0)&&dTag(n)==="IMG"){
    var nw=n.naturalWidth||0,nh=n.naturalHeight||0;
    if(nw>0&&nh>0){w=Math.min(nw,DOCX_MAXW);h=nh*(w/nw);}
  }
  if(!(w>0)||!(h>0)){w=480;h=300;}
  if(w>DOCX_MAXW){h=h*DOCX_MAXW/w;w=DOCX_MAXW;}
  return {w:Math.max(1,Math.round(w)),h:Math.max(1,Math.round(h))};
}
function docxRasterizeSvgNode(n,w,h){
  return new Promise(function(resolve){
    try{
      var txt=new XMLSerializer().serializeToString(n),head=txt.slice(0,txt.indexOf(">")+1);
      if(head.indexOf("xmlns=")<0)txt=txt.replace(/<svg/,'<svg xmlns="http://www.w3.org/2000/svg"');
      if(!/\swidth=/.test(head))txt=txt.replace(/<svg/,'<svg width="'+w+'" height="'+h+'"');
      if(head.indexOf("font-family")<0)txt=txt.replace(/<svg/,'<svg font-family="Arial, Helvetica, sans-serif"');
      var url=URL.createObjectURL(new Blob([txt],{type:"image/svg+xml;charset=utf-8"}));
      var img=new Image();
      img.onload=function(){
        try{
          var c=document.createElement("canvas");
          c.width=Math.max(1,Math.round(w*DOCX_IMG_SCALE));c.height=Math.max(1,Math.round(h*DOCX_IMG_SCALE));
          var g=c.getContext("2d");
          g.fillStyle="#ffffff";g.fillRect(0,0,c.width,c.height);
          g.drawImage(img,0,0,c.width,c.height);
          URL.revokeObjectURL(url);
          c.toBlob(function(b){
            if(!b){resolve(null);return;}
            b.arrayBuffer().then(function(ab){resolve(new Uint8Array(ab));},function(){resolve(null);});
          },"image/png");
        }catch(e){resolve(null);}
      };
      img.onerror=function(){URL.revokeObjectURL(url);resolve(null);};
      img.src=url;
    }catch(e){resolve(null);}
  });
}
function docxRasterizeImgNode(n,w,h){
  return new Promise(function(resolve){
    var src=n.getAttribute?n.getAttribute("src"):null;
    if(!src){resolve(null);return;}
    try{
      var img=new Image(),done=false;
      var timer=setTimeout(function(){if(!done){done=true;resolve(null);}},8000);
      img.onload=function(){
        if(done)return;done=true;clearTimeout(timer);
        try{
          var nw=img.naturalWidth||0,nh=img.naturalHeight||0;
          if(!(nw>0&&nh>0)){resolve(null);return;}
          var scale=Math.min(1,(w*DOCX_IMG_SCALE)/nw);
          var c=document.createElement("canvas");
          c.width=Math.max(1,Math.round(nw*scale));c.height=Math.max(1,Math.round(nh*scale));
          var g=c.getContext("2d");
          if(/\.svg($|\?)/i.test(src)){g.fillStyle="#ffffff";g.fillRect(0,0,c.width,c.height);}
          g.drawImage(img,0,0,c.width,c.height);
          c.toBlob(function(b){
            if(!b){resolve(null);return;}
            b.arrayBuffer().then(function(ab){resolve(new Uint8Array(ab));},function(){resolve(null);});
          },"image/png");
        }catch(e){resolve(null);}
      };
      img.onerror=function(){if(!done){done=true;clearTimeout(timer);resolve(null);}};
      img.src=src;
    }catch(e){resolve(null);}
  });
}
function docxConvertNode(n){
  var sz=docxNodeSize(n);
  var p=dTag(n)==="SVG"?docxRasterizeSvgNode(n,sz.w,sz.h):docxRasterizeImgNode(n,sz.w,sz.h);
  return p.then(function(bytes){
    if(!bytes)return null;
    return {bytes:bytes,cx:Math.round(sz.w*9525),cy:Math.round(sz.h*9525)};
  });
}
function docxPrepareMedia(rootEl,st){
  st.mediaByNode=new Map();st.mediaOut=[];
  var nodes=[];
  (function scan(n){
    if(!n||n.nodeType!==1)return;
    var t=dTag(n);
    if(t==="SVG"||t==="IMG")nodes.push(n);
    nKids(n).forEach(scan);
  })(rootEl);
  var chain=Promise.resolve();
  nodes.forEach(function(n){
    chain=chain.then(function(){
      return docxConvertNode(n).then(function(m){if(m)st.mediaByNode.set(n,m);});
    });
  });
  return chain.then(function(){return st;});
}
function docxImagePara(m,st){
  if(!st.mediaOut)st.mediaOut=[];
  st.mediaOut.push(m);
  var idx=st.mediaOut.length,rid="rIdImg"+idx;
  return '<w:p><w:pPr><w:spacing w:before="60" w:after="60"/></w:pPr><w:r><w:drawing>'
    +'<wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="'+m.cx+'" cy="'+m.cy+'"/>'
    +'<wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="'+idx+'" name="Image '+idx+'"/>'
    +'<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr>'
    +'<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
    +'<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="0" name="image'+idx+'.png"/><pic:cNvPicPr/></pic:nvPicPr>'
    +'<pic:blipFill><a:blip r:embed="'+rid+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
    +'<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+m.cx+'" cy="'+m.cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>'
    +'</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
}
function makeWordDocxAsync(rootEl){
  var st={fb:{}};
  return docxPrepareMedia(rootEl,st).then(function(){return makeWordDocx(rootEl,st);});
}
function makeWordDocx(rootEl,st){
  st=st||{fb:{}};
  var body=docxBodyXml(rootEl,st);
  var enc=new TextEncoder();
  var files=[
    {name:"[Content_Types].xml",data:enc.encode(DOCX_CT)},
    {name:"_rels/.rels",data:enc.encode(DOCX_RELS)},
    {name:"word/document.xml",data:enc.encode(docxDocumentXml(body))},
    {name:"word/styles.xml",data:enc.encode(DOCX_STYLES)}
  ];
  var media=st.mediaOut||[];
  if(media.length){
    var rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
    media.forEach(function(m,i){
      rels+='<Relationship Id="rIdImg'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image'+(i+1)+'.png"/>';
    });
    rels+="</Relationships>";
    files.push({name:"word/_rels/document.xml.rels",data:enc.encode(rels)});
    media.forEach(function(m,i){files.push({name:"word/media/image"+(i+1)+".png",data:m.bytes});});
  }
  return zipStore(files);
}''', count=1)  # Word images: rasterizer, walker drawing and media parts (Nov 18, 2026)
rep(r'''function downloadWordFile(statusEl){
  var prev=$("sheetPrev");
  if(!prev)return;
  var fn=tSetFileName();if(fn)wordName=fn+".docx";
  try{
    var bytes=makeWordDocx(prev);
    var blob=new Blob([bytes],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
    var url=URL.createObjectURL(blob);
    var a=document.createElement("a");
    a.href=url;a.download=wordName;
    document.body.appendChild(a);a.click();
    setTimeout(function(){if(a.parentNode)a.parentNode.removeChild(a);URL.revokeObjectURL(url);},400);
    if(statusEl)statusEl.textContent=L9("Word file downloaded (","Fichier Word téléchargé (")+wordName+L9("). Open it in Word: every equation in it is a native Word equation, ready to edit or print.","). Ouvre-le dans Word : chaque équation est une équation Word native, prête à modifier ou à imprimer.");
  }catch(e){
    if(statusEl)statusEl.textContent=L9("The Word file could not be built in this browser. You can still edit the sheet here and print it.","Le fichier Word n'a pas pu être créé dans ce navigateur. Tu peux quand même modifier la feuille ici et l'imprimer.");
  }
}''',
    r'''function downloadWordFile(statusEl){
  var prev=$("sheetPrev");
  if(!prev)return;
  var fn=tSetFileName();if(fn)wordName=fn+".docx";
  makeWordDocxAsync(prev).then(function(bytes){
    try{
      var blob=new Blob([bytes],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
      var url=URL.createObjectURL(blob);
      var a=document.createElement("a");
      a.href=url;a.download=wordName;
      document.body.appendChild(a);a.click();
      setTimeout(function(){if(a.parentNode)a.parentNode.removeChild(a);URL.revokeObjectURL(url);},400);
      if(statusEl)statusEl.textContent=L9("Word file downloaded (","Fichier Word téléchargé (")+wordName+L9("). Open it in Word: every equation in it is a native Word equation, ready to edit or print.","). Ouvre-le dans Word : chaque équation est une équation Word native, prête à modifier ou à imprimer.");
    }catch(e){
      if(statusEl)statusEl.textContent=L9("The Word file could not be built in this browser. You can still edit the sheet here and print it.","Le fichier Word n'a pas pu être créé dans ce navigateur. Tu peux quand même modifier la feuille ici et l'imprimer.");
    }
  },function(){
    if(statusEl)statusEl.textContent=L9("The Word file could not be built in this browser. You can still edit the sheet here and print it.","Le fichier Word n'a pas pu être créé dans ce navigateur. Tu peux quand même modifier la feuille ici et l'imprimer.");
  });
}''', count=1)  # Word images: download runs the async builder (Nov 18, 2026)

# ---------- prior knowledge switch in the builder, default off (Nov 18, 2026) ----------
# Jason's ruling, Nov 18, 2026: prior knowledge entries leave ordinary
# practice draws unless the user asks for them. The Nov 13 switch lived
# in the teacher tools bar, where students never saw it, and its
# default was on, so a plain unit selection dealt prior knowledge
# questions unasked (a Math 3201 Unit 3 practice set dealt the
# right-triangle items). The switch now sits in the main builder
# beside the unit and indicator pickers, starts off, and shows only
# when the selected units carry prior knowledge entries:
# - pkInChk renders exactly once, in the builder (the pkInRow row
#   after the indicator box), unchecked in the markup; the teacher
#   bar copy is removed, so one control governs the setting, and
#   tGateStudentUI no longer strips it for students. Its boot
#   capture into the hidCtl stash stays.
# - refreshPkToggle() runs inside updatePoolInfo beside
#   refreshPkCheckBtn and hides the row unless the selected units'
#   pool holds a prior knowledge entry; pkIncluded() reads a hidden
#   row as off, so an invisible control never silently includes
#   prior knowledge, and its no-control fallback is off as well.
#   The #pkInRow[hidden] CSS rule keeps the flex .adv row hidden:
#   the .adv display rule would otherwise beat the hidden attribute.
# - hidCtl.pkIn defaults to false.
# - The link form flips with the default: settingsToURL writes
#   pkin=1 only when the switch is on, and applyURL honours pkin=1
#   and pkin=0. A link with no pkin now means off (before, it meant
#   on); prerequisite check links (pkonly, grp) are untouched.
# - updatePoolInfo counts the pool the switch leaves: with the
#   switch off, the displayed template count and level split exclude
#   prior knowledge entries, so the number matches what a draw can
#   deal. Sheet draws already pass through drawSet's filter, so
#   sheets follow the same switch with no change needed there.
# - The French static table gains the switch label (fr-static
#   snippet, edited alongside this section).
rep('  .adv{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;margin-top:10px;}',
    '  .adv{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;margin-top:10px;}\n'
    '  #pkInRow[hidden]{display:none;}', count=1)  # PK toggle row hidden rule
rep('    <div class="indbox" id="indBox"></div>\n'
    '    <div class="adv">',
    '    <div class="indbox" id="indBox"></div>\n'
    '    <div class="adv" id="pkInRow" hidden>\n'
    '      <label><input type="checkbox" id="pkInChk"> Include prior knowledge questions</label>\n'
    '    </div>\n'
    '    <div class="adv">', count=1)  # PK toggle row in the builder
rep('''+(BANK.some(function(e){return isPK(e);})?'<label><input type="checkbox" id="pkInChk"'+(settings().pkIn?" checked":"")+'> Include prior knowledge questions (practice draws only; tests and exams treat prior knowledge separately)</label>':"")''',
    '', count=1)  # teacher bar loses its PK switch copy
rep('/* Prior knowledge in practice (Nov 13, 2026): PK-coded entries\n'
    '   sit in practice pools by default, the mirror image of\n'
    '   enrichment. pkIncluded() reports the Advanced tools switch\n'
    '   (the checkbox pkInChk when it is on the page, else the\n'
    '   hidCtl stash), defaulting to included: the behaviour the\n'
    '   apps have always had. drawSet filters PK entries out of\n'
    '   the practice pool when the switch is deliberately off;\n'
    '   poolFor is shared with exam composition, whose includePK\n'
    '   scope rule is separate and untouched, so the filter lives\n'
    '   in drawSet, the practice draw funnel, and nowhere else. */',
    '/* Prior knowledge in practice (Nov 13, 2026; moved into the\n'
    '   builder and defaulted off Nov 18, 2026): pkIncluded()\n'
    '   reports the builder switch (the checkbox pkInChk in the\n'
    '   practice builder, else the hidCtl stash), defaulting to\n'
    '   excluded: a practice draw leaves prior knowledge entries\n'
    '   out unless the switch is deliberately on. A switch row\n'
    '   hidden for the current selection reads as off, so an\n'
    '   invisible control never silently includes prior knowledge.\n'
    '   drawSet filters PK entries out of the practice pool when\n'
    '   the switch is off; poolFor is shared with exam composition,\n'
    '   whose includePK scope rule is separate and untouched, so\n'
    '   the filter lives in drawSet, the practice draw funnel, and\n'
    '   nowhere else. */', count=1)  # pkIncluded comment
rep('function pkIncluded(){\n'
    '  var el=null;\n'
    '  try{el=document.getElementById("pkInChk");}catch(err){}\n'
    '  if(el)return !!el.checked;\n'
    '  return (typeof hidCtl!=="undefined"&&hidCtl)?hidCtl.pkIn!==false:true;\n'
    '}',
    'function pkIncluded(){\n'
    '  var el=null;\n'
    '  try{el=document.getElementById("pkInChk");}catch(err){}\n'
    '  if(el){var row=null;try{row=document.getElementById("pkInRow");}catch(err){}\n'
    '    if(row&&row.hidden)return false;\n'
    '    return !!el.checked;}\n'
    '  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.pkIn:false;\n'
    '}', count=1)  # pkIncluded default off, hidden row reads off
rep('  if(show)b.textContent=L9("Start prerequisite check","Commencer la vérification des préalables");\n'
    '}\n'
    'function updatePoolInfo(){refreshFace();refreshPkCheckBtn();',
    '  if(show)b.textContent=L9("Start prerequisite check","Commencer la vérification des préalables");\n'
    '}\n'
    'function refreshPkToggle(){\n'
    '  var row=document.getElementById("pkInRow");\n'
    '  if(!row)return;\n'
    '  var show=poolFor(state.units,[],false).some(function(e){return typeof isPK==="function"&&isPK(e);});\n'
    '  row.hidden=!show;\n'
    '}\n'
    'function updatePoolInfo(){refreshFace();refreshPkCheckBtn();refreshPkToggle();', count=1)  # PK toggle visibility refresh
rep('  var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);\n'
    '  var byL={1:0,2:0,3:0};p.forEach(function(e){byL[e.level]++;});',
    '  var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);\n'
    '  if(!(typeof pkIncluded==="function"&&pkIncluded()))p=p.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n'
    '  var byL={1:0,2:0,3:0};p.forEach(function(e){byL[e.level]++;});', count=1)  # pool count respects the PK switch
rep('/* Teacher-mode UI split (Nov 10, 2026): the level percentage fields,\n'
    '   the paper count fields and the prior knowledge checkbox render only\n'
    '   in teacher mode. Their values are captured at boot, after the URL\n'
    '   parameters have been applied (tGateStudentUI), so settings still\n'
    '   resolve when the controls are absent from the DOM: hiding a control\n'
    '   never disables the setting behind it, and a link a teacher built\n'
    '   composes the identical set for a student. */\n'
    'var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:true,pkOnly:false,pkGroups:null};',
    '/* Teacher-mode UI split (Nov 10, 2026): the level percentage fields\n'
    '   and the paper count fields render only in teacher mode. Their\n'
    '   values are captured at boot, after the URL parameters have been\n'
    '   applied (tGateStudentUI), so settings still resolve when the\n'
    '   controls are absent from the DOM: hiding a control never disables\n'
    '   the setting behind it, and a link a teacher built composes the\n'
    '   identical set for a student. The prior knowledge switch left\n'
    '   this group on Nov 18, 2026: it renders in the main builder for\n'
    '   everyone (see refreshPkToggle), and its stash default is off. */\n'
    'var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:false,pkOnly:false,pkGroups:null};', count=1)  # hidCtl pkIn default off
rep('["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk","pkInChk"]',
    '["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk"]', count=1)  # student UI keeps the builder PK switch
rep('  if(!s.pkIn)p.set("pkin","0");\n'
    '  if(s.pkOnly)p.set("pkonly","1");',
    '  if(s.pkIn)p.set("pkin","1");\n'
    '  if(s.pkOnly)p.set("pkonly","1");', count=1)  # settingsToURL writes pkin=1 when on
rep('  if(p.get("pkin")==="0"){hidCtl.pkIn=false;if($("pkInChk"))$("pkInChk").checked=false;}',
    '  if(p.get("pkin")==="1"){hidCtl.pkIn=true;if($("pkInChk"))$("pkInChk").checked=true;}\n'
    '  if(p.get("pkin")==="0"){hidCtl.pkIn=false;if($("pkInChk"))$("pkInChk").checked=false;}', count=1)  # applyURL honours pkin=1

# ---------- single-test scope (test-shaped practice, Nov 19, 2026) ----------
# Spec-Test-Shaped-Practice-2026-11-19.md (build order, Section 8) and
# Spec-French-Test-Map-2026-11-19.md (decisions D-F1 to D-F5). Courses
# carrying a testMap registry block gain an "A single test" scope in
# the builder: Unit and Test pickers beside the preset row. Choosing a
# test sets the builder's unit and indicator selection to the test's
# own (the registry testMap entry), and startExam then composes with
# the scaled plan from testPlanFor (snippets/composeexam-generic.js.txt)
# instead of the whole unit test: D1 capped targets, D3 topic slices,
# D4 revised (the PK toggle behaves as in every other scope). Any
# later unit, indicator or preset change clears the selection (last
# choice wins), and testSelActive re-validates the selection against
# the live settings wherever it is read, so a stale selection can
# never mislabel a set. Naming (D7): a single-unit paper is a
# "Practice Test" (the kind name in snippets/printcode.js.txt and the
# title/wordName reps above), and the scope label for file names is
# "<Unit name> Test <n>" ("Test de pratique" in French, D-F3), via
# tScopeLabel in the print code snippet. When a test-shaped set deals
# short of its target, one plain line says so in the setup summary
# and on the printed paper.
# The chassis CSS sets .presetrow{display:flex}, an author rule that
# overrides the UA stylesheet's [hidden]{display:none}; the single-test
# row below is hidden by attribute (tTestSelSync) in courses with no
# testMap, so without this guard the row rendered everywhere, its two
# dropdowns empty (seen live in Math 2201 and Biology 2201, Nov 19,
# 2026). Restore the attribute's force for preset rows.
rep('  .presetrow{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;}',
    '  .presetrow{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;}\n'
    '  .presetrow[hidden]{display:none;}', count=1)
rep('    <div class="presetrow">\n'
    '      <button type="button" id="presetMid" class="alt">Mid-course review</button>\n'
    '      <button type="button" id="presetFinal" class="alt">Final review</button>\n'
    '      <button type="button" id="presetAll" class="alt">All units</button>\n'
    '    </div>',
    '    <div class="presetrow">\n'
    '      <button type="button" id="presetMid" class="alt">Mid-course review</button>\n'
    '      <button type="button" id="presetFinal" class="alt">Final review</button>\n'
    '      <button type="button" id="presetAll" class="alt">All units</button>\n'
    '    </div>\n'
    '    <div class="presetrow" id="testScopeRow" hidden>\n'
    '      <label><span id="testScopeLab">A single test</span>\n'
    '        <select id="testUnitSel"></select>\n'
    '      </label>\n'
    '      <label><span id="testNumLab">Test</span>\n'
    '        <select id="testNumSel"></select>\n'
    '      </label>\n'
    '      <span class="hint" id="testScopeNote"></span>\n'
    '    </div>', count=1)
rep('var state={units:[],inds:[],midCap:false,finalCap:false};',
    'var state={units:[],inds:[],midCap:false,finalCap:false,testSel:null};', count=1)
rep('cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;hidCtl.pkOnly=false;readUnits();renderIndicators();updatePoolInfo();});',
    'cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;hidCtl.pkOnly=false;state.testSel=null;tTestSelSync();readUnits();renderIndicators();updatePoolInfo();});', count=1)
rep('cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;readInds();updatePoolInfo();});',
    'cb.addEventListener("change",function(){state.midCap=false;state.finalCap=false;state.testSel=null;tTestSelSync();readInds();updatePoolInfo();});', count=1)
rep('function setPreset(units,cap){state.units=units;state.inds=[];state.midCap=(cap===true);state.finalCap=(cap==="final");hidCtl.pkOnly=false;hidCtl.pkGroups=null;unitCheckboxes();renderIndicators();updatePoolInfo();}',
    'function setPreset(units,cap){state.units=units;state.inds=[];state.midCap=(cap===true);state.finalCap=(cap==="final");hidCtl.pkOnly=false;hidCtl.pkGroups=null;state.testSel=null;tTestSelSync();unitCheckboxes();renderIndicators();updatePoolInfo();}', count=1)
rep('return {units:state.units.slice(),inds:state.inds.slice(),midCap:state.midCap,finalCap:state.finalCap,',
    'return {units:state.units.slice(),inds:state.inds.slice(),midCap:state.midCap,finalCap:state.finalCap,testSel:state.testSel?{unit:state.testSel.unit,test:state.testSel.test}:null,', count=1)
rep('  var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);',
    '  var p=poolFor(state.units,state.inds,state.finalCap?"final":state.midCap);\n'
    '  var _tsa=testSelActive({units:state.units,inds:state.inds,testSel:state.testSel});\n'
    '  if(_tsa&&_tsa.topics)p=p.filter(function(e){return e.indicators.every(function(c){var t=_tsa.topics[c];return !t||e.topic===t;});});', count=1)
rep('else scope=u.map(function(x){return L9("Unit ","Unité ")+x+L9(": "," : ")+UNITS[x];}).join("; ");',
    'else if(state.testSel&&testSelActive({units:state.units,inds:state.inds,testSel:state.testSel}))scope=testScopeLabel(state.testSel);\n'
    '  else scope=u.map(function(x){return L9("Unit ","Unité ")+x+L9(": "," : ")+UNITS[x];}).join("; ");', count=1)
rep('  var pkOn=tPkOn();',
    '  var pkOn=tPkOn();\n'
    '  var _ts=testSelActive(s);var _plan=_ts?testPlanFor(window.__COURSE,_ts.unit,_ts.test):null;', count=1)
rep('  var ex=withSeed(_sd,function(){return composeExam(s.units,s.inds,pkOn);});',
    '  var ex=withSeed(_sd,function(){return _plan?composeExam(s.units,s.inds,pkOn,_plan):composeExam(s.units,s.inds,pkOn);});', count=1)
rep('\n  var wsCrF=(typeof s.wsCr==="number"&&!isNaN(s.wsCr))?s.wsCr:2.3;\n  var scope=single?(L9("Unit ","Unité ")+s.units[0]+" \\u00B7 "+UNITS[s.units[0]]):s.units.map(function(u){return L9("Unit ","Unité ")+u;}).join(", ");',
    '\n  var wsCrF=(typeof s.wsCr==="number"&&!isNaN(s.wsCr))?s.wsCr:2.3;\n  var scope=single?(L9("Unit ","Unité ")+s.units[0]+" \\u00B7 "+UNITS[s.units[0]]+(_ts?(" \\u00B7 "+testNameFor(_ts.test)):"")):s.units.map(function(u){return L9("Unit ","Unité ")+u;}).join(", ");', count=1)
rep('  examState={ex:ex,s:s,single:single,wsCrF:wsCrF,scope:scope,title:title,t0:Date.now()};',
    '  examState={ex:ex,s:s,single:single,wsCrF:wsCrF,scope:scope,title:title,t0:Date.now(),testScope:_ts?{unit:_ts.unit,test:_ts.test}:null};', count=1)
rep('    T={view:"exam",salt:tSalt(),scope:{units:s.units.slice(),inds:s.inds.slice(),includePK:pkOn,examCap:scopeCap(s.units||[])},edited:false,textEdited:false,picker:null};',
    '    T={view:"exam",salt:tSalt(),scope:{units:s.units.slice(),inds:s.inds.slice(),includePK:pkOn,examCap:scopeCap(s.units||[]),test:_ts?{unit:_ts.unit,test:_ts.test}:null},edited:false,textEdited:false,picker:null};', count=1)
rep('  if(T.view==="exam")p=poolFor(T.scope.units,T.scope.inds,T.scope.examCap,function(e){return T.scope.includePK||!isPK(e);});',
    '  if(T.view==="exam"){p=poolFor(T.scope.units,T.scope.inds,T.scope.examCap,function(e){return T.scope.includePK||!isPK(e);});if(T.scope.test){var _tm=testMapList(window.__COURSE,T.scope.test.unit,T.scope.test.test);if(_tm&&_tm.topics)p=p.filter(function(e){return e.indicators.every(function(c){var t=_tm.topics[c];return !t||e.topic===t;});});}}', count=1)
rep("  paper+='<p style=\"font-size:.92rem;\">'+L9(\"Answer all questions.",
    "  if(examState.testScope&&ex.short)paper+='<p style=\"font-size:.92rem;\">'+testShortLine(ex)+'</p>';\n"
    "  paper+='<p style=\"font-size:.92rem;\">'+L9(\"Answer all questions.", count=1)
rep('((ex.short||examShortNow(ex))?\'<p class="thinNote">\'+L9("Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.","Attention : la banque n\'a pas encore pu remplir toutes les places de l\'examen pour cette sélection, alors cette copie est plus courte que le plan complet.")+\'</p>\':"")',
    '((examState.testScope?ex.short:(ex.short||examShortNow(ex)))?\'<p class="thinNote">\'+(examState.testScope?testShortLine(ex):L9("Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.","Attention : la banque n\'a pas encore pu remplir toutes les places de l\'examen pour cette sélection, alors cette copie est plus courte que le plan complet."))+\'</p>\':"")', count=1)
rep('(single?"practice unit test":"practice exam")',
    '(single?"practice test":"practice exam")', count=1)
rep('$("presetAll").addEventListener("click",function(){setPreset(window.__COURSE&&window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number).sort(function(a,b){return a-b;}));});',
    '$("presetAll").addEventListener("click",function(){setPreset(window.__COURSE&&window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number).sort(function(a,b){return a-b;}));});\n'
    '/* ---- single-test scope wiring (Nov 19, 2026) ----\n'
    '   testNameFor and testScopeLabel carry the naming of Section 5\n'
    '   of the spec ("<Unit name> Test <n>"; French "Test de\n'
    '   pratique", decision D-F3); testShortLine is the thin-pool\n'
    '   line of Section 3. tTestSelSync keeps the pickers and the\n'
    '   summary note in step with state.testSel; it is called from\n'
    '   the unit and indicator change handlers and from setPreset\n'
    '   above, which clear the selection, and from the pickers\n'
    '   themselves. The row stays hidden in courses with no\n'
    '   testMap, absent rather than greyed out (spec Section 4.4). */\n'
    'function testNameFor(n){return L9("Test "+n,"Test de pratique "+n);}\n'
    'function testLabelFor(ts){try{var tm=(window.__COURSE&&window.__COURSE.testMap&&window.__COURSE.testMap[ts.unit])||[];for(var k=0;k<tm.length;k++){if(tm[k].test===ts.test)return tm[k].label||\"\";}}catch(e){}return \"\";}\n'
    'function testScopeLabel(ts){var lb=testLabelFor(ts);return (UNITS[ts.unit]||"")+" "+testNameFor(ts.test)+(lb?L9(\": \",\" : \")+lb:\"\");}\n'
    'function testShortLine(ex){var n=ex.srItems.length+ex.crItems.length;return L9("This test\'s practice bank is still growing, so this set has "+n+" questions.","La banque de pratique de ce test est encore en croissance, alors cette série compte "+n+" questions.");}\n'
    'function tTestSelSync(){\n'
    '  var row=$("testScopeRow");if(!row)return;\n'
    '  var C=window.__COURSE;\n'
    '  if(!C||!C.testMap){row.hidden=true;return;}\n'
    '  row.hidden=false;\n'
    '  var us=$("testUnitSel"),ts=$("testNumSel"),note=$("testScopeNote");\n'
    '  var sel=(state.testSel&&testSelActive({units:state.units,inds:state.inds,testSel:state.testSel}))?state.testSel:null;\n'
    '  if(us&&ts){\n'
    '    if(!us.options.length){\n'
    '      us.innerHTML=Object.keys(C.testMap).sort(function(a,b){return a-b;}).map(function(u){return \'<option value="\'+u+\'">\'+L9("Unit ","Unité ")+u+L9(": "," : ")+UNITS[u]+"</option>";}).join("");\n'
    '    }\n'
    '    var u=sel?sel.unit:(us.value?+us.value:+Object.keys(C.testMap)[0]);\n'
    '    us.value=String(u);\n'
    '    var list=C.testMap[u]||[];\n'
    '    ts.innerHTML=\'<option value="">\'+L9("Choose a test","Choisis un test")+"</option>"+list.map(function(t){return \'<option value="\'+t.test+\'">\'+testNameFor(t.test)+(t.label?L9(": "," : ")+t.label:"")+"</option>";}).join("");\n'
    '    ts.value=sel?String(sel.test):"";\n'
    '  }\n'
    '  if(note)note.textContent=sel?L9("Practice set for "+testScopeLabel(sel)+", built from the same indicators that test covers.","Série de pratique pour "+testScopeLabel(sel)+", construite à partir des mêmes notions que couvre ce test."):"";\n'
    '}\n'
    '(function(){\n'
    '  var row=$("testScopeRow");if(!row)return;\n'
    '  var C=window.__COURSE;\n'
    '  if(!C||!C.testMap)return;\n'
    '  var us=$("testUnitSel"),ts=$("testNumSel");\n'
    '  if(!us||!ts)return;\n'
    '  us.addEventListener("change",function(){state.testSel=null;tTestSelSync();});\n'
    '  ts.addEventListener("change",function(){\n'
    '    var u=+us.value,n=+ts.value;\n'
    '    if(!n){state.testSel=null;tTestSelSync();updatePoolInfo();return;}\n'
    '    var e=testMapList(C,u,n);if(!e)return;\n'
    '    state.units=[u];state.inds=e.inds.slice();state.midCap=false;state.finalCap=false;hidCtl.pkOnly=false;hidCtl.pkGroups=null;\n'
    '    state.testSel={unit:u,test:n};\n'
    '    unitCheckboxes();renderIndicators();tTestSelSync();updatePoolInfo();\n'
    '  });\n'
    '  tTestSelSync();\n'
    '})();', count=1)

# ---------- bimodal questions: the dual-form toggle (Nov 19, 2026) ----------
# Spec-Bimodal-Questions-2026-11-19.md. The composer side (bimodalClass,
# stripQ, the pool and draw rules) lives in the composer snippet; this
# section wires the teacher-facing toggle through the chassis machinery:
# the setup control, settings, link persistence, the sheet and online
# draws, and the teacher freeze/pick/token paths, so a stripped item
# never renders options on any surface and a choices-on item never
# occupies Section B.
rep('var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:false,pkOnly:false,pkGroups:null};',
    'var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:false,pkOnly:false,pkGroups:null,bm:"on"};', count=1)
rep('pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk");',
    'pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk"),bm=$("bmIn");', count=1)
rep('  if(pi)hidCtl.pkIn=!!pi.checked;\n',
    '  if(pi)hidCtl.pkIn=!!pi.checked;\n  if(bm)hidCtl.bm=bm.value;\n', count=1)
rep('["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk"]',
    '["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk","bmIn"]', count=1)
rep('        <label>Constructed Response\n'
    '          <input type="number" id="ncCountIn" min="0" max="60" value="5">\n'
    '        </label>',
    '        <label>Constructed Response\n'
    '          <input type="number" id="ncCountIn" min="0" max="60" value="5">\n'
    '        </label>\n'
    '        <label>Dual-form questions\n'
    '          <select id="bmIn">\n'
    '            <option value="on" selected>Answer choices on</option>\n'
    '            <option value="off">Answer choices off</option>\n'
    '          </select>\n'
    '        </label>', count=1)
rep('    ncCount:Math.max(0,Math.min(60,+tCtlVal("ncCountIn",hidCtl.nc)||0)),\n',
    '    ncCount:Math.max(0,Math.min(60,+tCtlVal("ncCountIn",hidCtl.nc)||0)),\n'
    '    bimodal:tCtlVal("bmIn",hidCtl.bm)!=="off",\n', count=1)
rep('  if(s.ncCount!==5)p.set("nc",s.ncCount);\n',
    '  if(s.ncCount!==5)p.set("nc",s.ncCount);\n'
    '  if(!s.bimodal)p.set("bm","0");\n', count=1)
rep('  if(p.get("nc")!==null)$("ncCountIn").value=p.get("nc");\n',
    '  if(p.get("nc")!==null)$("ncCountIn").value=p.get("nc");\n'
    '  if(p.get("bm")==="0"){hidCtl.bm="off";if($("bmIn"))$("bmIn").value="off";}\n', count=1)
rep('    "Constructed Response":"Réponse construite",\n',
    '    "Constructed Response":"Réponse construite",\n'
    '    "Dual-form questions":"Questions à double forme",\n'
    '    "Answer choices on":"Avec les choix de réponses",\n'
    '    "Answer choices off":"Sans les choix de réponses",\n', count=1)
# Class (b) stripped items self-check online whatever their answer length.
rep('function isProseText(q){return !!q&&q.type==="text"&&!!q.answers&&q.answers.length>0&&Math.min.apply(null,q.answers.map(function(a){return String(a).length;}))>PROSE_TEXT_MIN;}',
    'function isProseText(q){return !!q&&q.type==="text"&&((q.selfCheck===true)||(!!q.answers&&q.answers.length>0&&Math.min.apply(null,q.answers.map(function(a){return String(a).length;}))>PROSE_TEXT_MIN));}', count=1)
# Sheets: with the choices off, bimodal entries join the constructed part
# (and leave the multiple-choice part); fixType strips their draws
# instead of redrawing them into another shape.
rep('  var mc=drawSet(s.units,s.inds,s.mcCount,s.mix,s.order,s.finalCap?"final":s.midCap,function(e){return probeType(e)==="mc";});',
    '  var mc=drawSet(s.units,s.inds,s.mcCount,s.mix,s.order,s.finalCap?"final":s.midCap,function(e){return probeType(e)==="mc"&&(!bimodalClass(e)||s.bimodal);});', count=1)
rep('  var nc=drawSet(s.units,s.inds,s.ncCount,s.mix,s.order,s.finalCap?"final":s.midCap,function(e){return probeType(e)!=="mc";});',
    '  var nc=drawSet(s.units,s.inds,s.ncCount,s.mix,s.order,s.finalCap?"final":s.midCap,function(e){return probeType(e)!=="mc"||(!s.bimodal&&!!bimodalClass(e));});', count=1)
rep('  function fixType(q,wantMc){\n'
    '    var tries=0;\n',
    '  function fixType(q,wantMc){\n'
    '    if(!wantMc&&!s.bimodal&&q.type==="mc"&&bimodalClass(q._entry))return stripQ(q);\n'
    '    var tries=0;\n', count=1)
# Online practice: with the choices off, any bimodal draw is stripped.
rep('  lastSettings=s;onlineThin=res.thin;T=null;',
    '  lastSettings=s;onlineThin=res.thin;T=null;\n'
    '  if(!s.bimodal)current=current.map(function(q){return (q.type==="mc"&&bimodalClass(q._entry))?stripQ(q):q;});', count=1)
# Exams: the composer reads the toggle through the BIMODAL_OFF global.
rep('  var ex=withSeed(_sd,function(){return _plan?composeExam(s.units,s.inds,pkOn,_plan):composeExam(s.units,s.inds,pkOn);});',
    '  BIMODAL_OFF=!s.bimodal;\n'
    '  var ex=withSeed(_sd,function(){return _plan?composeExam(s.units,s.inds,pkOn,_plan):composeExam(s.units,s.inds,pkOn);});', count=1)
# Answer keys: a stripped item's key is the correct option's own text.
# Both key lines (practice sheet key, exam Section B key) compute
# their answer through keyAns() (Dec 9, 2026, Jason's report from a
# local bank): esc(correct option) is right for text and LaTeX
# options, but an option that IS a figure (an inline SVG, the shape
# external banks use for "which graph" questions whose options are
# graphs) printed as hundreds of characters of SVG source. House
# banks never hit it: their figure questions carry letter options
# with the panels in q.figure. keyAns keeps the old escaping for
# text, shows figure elements as figures at key size, strips any
# other markup to readable text, and falls back to the answer
# letter alone when nothing readable remains.
rep('var ans=q.type==="mc"?esc(q.options[q.correct]):(q.type==="num"?fmtAns(q.answer):esc(q.answers[0]));',
    'var ans=keyAns(q);', count=2)
rep('function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}',
    'function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}\n'
    'function keyAns(q){\n'
    '  var raw=null;\n'
    '  if(q.answerText!=null)raw=q.answerText;\n'
    '  else if(q.type==="mc"&&q.options&&typeof q.correct==="number")raw=q.options[q.correct];\n'
    '  if(raw==null)return q.type==="num"?fmtAns(q.answer):esc(q.answers[0]);\n'
    '  if(typeof raw==="object")raw=(raw&&raw.t!=null)?raw.t:String(raw);\n'
    '  raw=String(raw);\n'
    '  if(!/<[a-z!/][^>]*>/i.test(raw))return esc(raw);\n'
    '  var figs=[];\n'
    '  var rest=raw.replace(/<svg\\b[\\s\\S]*?<\\/svg\\s*>/gi,function(m){figs.push(m);return " ";})\n'
    '              .replace(/<img\\b[^>]*>/gi,function(m){figs.push(m);return " ";});\n'
    '  var txt=rest.replace(/<[^>]*>/g," ").replace(/&nbsp;/gi," ").replace(/\\s+/g," ").trim();\n'
    '  var out=txt?esc(txt):"";\n'
    '  for(var i=0;i<figs.length;i++)out+=(out?" ":"")+"<span class=\\"keyfig\\">"+figs[i]+"</span>";\n'
    '  if(!out&&q.type==="mc"&&typeof q.correct==="number")out="("+"ABCD"[q.correct]+")";\n'
    '  return out;\n'
    '}', count=1)
rep('.fig{margin:8px 0 4px;}',
    '.fig{margin:8px 0 4px;}\n'
    '  .keyfig{display:inline-block;vertical-align:middle;}\n'
    '  .keyfig svg{height:120px!important;width:auto!important;max-width:70mm;}\n'
    '  .keyfig img{height:120px;width:auto;max-width:70mm;}', count=1)
# Teacher machinery: raw slots carry the stripped answer text and the
# self-check flag; stream candidates for a non-mc slot are stripped at
# the draw, so frozen slots, set codes and number redraws all keep the
# stripped form with the same stream coordinates.
rep('function tRawQ(q){var r={p:q.prompt,t:q.type,s:q.solution};if(q.type==="mc"){r.o=q.options;r.c=q.correct;}else if(q.type==="num"){r.a=q.answer;r.to=q.tol;}else{r.an=q.answers;}if(q.figure)r.f=q.figure;return r;}',
    'function tRawQ(q){var r={p:q.prompt,t:q.type,s:q.solution};if(q.type==="mc"){r.o=q.options;r.c=q.correct;}else if(q.type==="num"){r.a=q.answer;r.to=q.tol;}else{r.an=q.answers;}if(q.answerText)r.at=q.answerText;if(q.selfCheck)r.sc=1;if(q.figure)r.f=q.figure;return r;}', count=1)
rep('function tCanMake(e,type){for(var k=0;k<8;k++){try{var q=e.gen();if(q&&q.type===type)return true;}catch(err){}}return false;}',
    'function tCanMake(e,type){if(type&&type!=="mc"&&bimodalClass(e))return true;for(var k=0;k<8;k++){try{var q=e.gen();if(q&&q.type===type)return true;}catch(err){}}return false;}', count=1)
rep('    var k,cand;\n'
    '    for(k=0;k<60;k++){cand=e.gen();cand._entry=e;\n'
    '      if(wantType&&cand.type!==wantType)continue;\n'
    '      if(avoid&&avoid[canonQ(cand)])continue;\n'
    '      return {q:cand,idx:k};}\n'
    '    for(k=60;k<120;k++){cand=e.gen();cand._entry=e;\n'
    '      if(wantType&&cand.type!==wantType)continue;\n'
    '      return {q:cand,idx:k};}\n'
    '    cand=e.gen();cand._entry=e;return {q:cand,idx:120};',
    '    var k,cand;\n'
    '    for(k=0;k<60;k++){cand=e.gen();cand._entry=e;if(wantType&&wantType!=="mc"&&cand.type==="mc"&&bimodalClass(e))cand=stripQ(cand);\n'
    '      if(wantType&&cand.type!==wantType)continue;\n'
    '      if(avoid&&avoid[canonQ(cand)])continue;\n'
    '      return {q:cand,idx:k};}\n'
    '    for(k=60;k<120;k++){cand=e.gen();cand._entry=e;if(wantType&&wantType!=="mc"&&cand.type==="mc"&&bimodalClass(e))cand=stripQ(cand);\n'
    '      if(wantType&&cand.type!==wantType)continue;\n'
    '      return {q:cand,idx:k};}\n'
    '    cand=e.gen();cand._entry=e;if(wantType&&wantType!=="mc"&&cand.type==="mc"&&bimodalClass(e))cand=stripQ(cand);return {q:cand,idx:120};', count=1)
rep('  var best=null,k,cand;\n'
    '  for(k=0;k<60;k++){cand=e.gen();cand._entry=e;if(wantType&&cand.type!==wantType)continue;if(avoid&&avoid[canonQ(cand)])continue;best=cand;break;}\n'
    '  if(!best){for(k=0;k<60;k++){cand=e.gen();cand._entry=e;if(wantType&&cand.type!==wantType)continue;best=cand;break;}}\n'
    '  if(!best){best=e.gen();best._entry=e;}',
    '  var best=null,k,cand;\n'
    '  for(k=0;k<60;k++){cand=e.gen();cand._entry=e;if(wantType&&wantType!=="mc"&&cand.type==="mc"&&bimodalClass(e))cand=stripQ(cand);if(wantType&&cand.type!==wantType)continue;if(avoid&&avoid[canonQ(cand)])continue;best=cand;break;}\n'
    '  if(!best){for(k=0;k<60;k++){cand=e.gen();cand._entry=e;if(wantType&&wantType!=="mc"&&cand.type==="mc"&&bimodalClass(e))cand=stripQ(cand);if(wantType&&cand.type!==wantType)continue;best=cand;break;}}\n'
    '  if(!best){best=e.gen();best._entry=e;if(wantType&&wantType!=="mc"&&best.type==="mc"&&bimodalClass(e))best=stripQ(best);}', count=1)
rep('        var cand=e.gen();cand._entry=e;\n'
    '        if(!tTypeOk(cand,wantType))continue;',
    '        var cand=e.gen();cand._entry=e;\n'
    '        if(wantType&&wantType!=="mc"&&cand.type==="mc"&&bimodalClass(e))cand=stripQ(cand);\n'
    '        if(!tTypeOk(cand,wantType))continue;', count=1)
rep('function tTypeOk(q,wantType){',
    'function tStripSlot(q){if(!q||q.type!=="mc"||!bimodalClass(q._entry))return q;var s2=stripQ(q);if(s2._ts)s2._ts={n:s2._ts.n,i:s2._ts.i,t:s2.type,raw:s2._ts.raw?tRawQ(s2):null};return s2;}\n'
    'function tTypeOk(q,wantType){', count=1)
rep('  if(raw){q={prompt:raw.p,type:raw.t,solution:raw.s,_entry:e};if(raw.o){q.options=raw.o;q.correct=raw.c;}if(raw.t==="num"){q.answer=raw.a;q.tol=raw.to;}else if(raw.an){q.answers=raw.an;}if(raw.f)q.figure=raw.f;}\n'
    '  else{q=tStreamDraw(e,n,idx,salt);}',
    '  if(raw){q={prompt:raw.p,type:raw.t,solution:raw.s,_entry:e};if(raw.o){q.options=raw.o;q.correct=raw.c;}if(raw.t==="num"){q.answer=raw.a;q.tol=raw.to;}else if(raw.an){q.answers=raw.an;}if(raw.at)q.answerText=raw.at;if(raw.sc)q.selfCheck=true;if(raw.f)q.figure=raw.f;}\n'
    '  else{q=tStreamDraw(e,n,idx,salt);}\n'
    '  var declT=raw?raw.t:(at<0?(tok.slice(-1)==="N"?"num":(tok.slice(-1)==="T"?"text":"mc")):"mc");\n'
    '  if(q.type==="mc"&&declT!=="mc"&&bimodalClass(e))q=stripQ(q);', count=1)
# Teacher picks, swaps and adds into Section B insert bimodal entries
# stripped; online picks follow the set's toggle the same way.
rep('    it.q=tFreezeSlot(e2,section==="sr"?"mc":null,avoid,T.salt);',
    '    it.q=tFreezeSlot(e2,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.q=tStripSlot(it.q);', count=1)
rep('it.q=useQ?tAdoptPicked(e3,useQ,avoid):tFreezeSlot(e3,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.marks=CR_MARKS[e3.id];',
    'it.q=useQ?tAdoptPicked(e3,useQ,avoid):tFreezeSlot(e3,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.q=tStripSlot(it.q);if(section==="cr")it.marks=CR_MARKS[e3.id];', count=1)
rep('  else ex.crItems.push({q:useQ?tAdoptPicked(e,useQ,avoid):tFreezeSlot(e,null,avoid,T.salt),marks:CR_MARKS[e.id]});',
    '  else{var _aq=useQ?tAdoptPicked(e,useQ,avoid):tFreezeSlot(e,null,avoid,T.salt);ex.crItems.push({q:tStripSlot(_aq),marks:CR_MARKS[e.id]});}', count=1)
rep('current[i]=(pickedQ&&pickedQ._entry===e2&&!avoid[canonQ(pickedQ)])?tAdoptPicked(e2,pickedQ,avoid):tFreezeSlot(e2,null,avoid,T.salt);T.edited=true;',
    'current[i]=(pickedQ&&pickedQ._entry===e2&&!avoid[canonQ(pickedQ)])?tAdoptPicked(e2,pickedQ,avoid):tFreezeSlot(e2,null,avoid,T.salt);if(lastSettings&&lastSettings.bimodal===false)current[i]=tStripSlot(current[i]);T.edited=true;', count=1)
rep('  current.push((pickedQ&&pickedQ._entry===e&&!avoid[canonQ(pickedQ)])?tAdoptPicked(e,pickedQ,avoid):tFreezeSlot(e,null,avoid,T.salt));',
    '  current.push((pickedQ&&pickedQ._entry===e&&!avoid[canonQ(pickedQ)])?tAdoptPicked(e,pickedQ,avoid):tFreezeSlot(e,null,avoid,T.salt));if(lastSettings&&lastSettings.bimodal===false)current[current.length-1]=tStripSlot(current[current.length-1]);', count=1)

# ---------- Shell fixes (owner direction, November 20, 2026) ----------
# Three fixes from the owner's review of the live shell the same day.
# 1. The prior knowledge switch in the builder stacked its checkbox
#    above its label, because .adv label lays its contents out as a
#    column. The switch renders exactly once (the builder row; the
#    teacher bar copy was removed on Nov 18, 2026), so one label is
#    affected: it takes the shell's own checkbox-label class (chk,
#    as the accessibility checkboxes use), and a scoped rule lays an
#    .adv checkbox label out as a row, following the .a11yGrid
#    label.chk precedent.
# 2. The course page header was crowded: the All courses pill sat
#    tight under the course title. The Gemini style package's header
#    treatment (Style-Proposal-Analysis-2026-11-20.md) gives the h1
#    30px margins top and bottom; Phase C took the size only, because
#    the base h1 rule also reaches the printed sheets' headings. The
#    margins are now applied scoped to the course page title
#    (#appTitle), so the header stack (logo, title, pill) gets the
#    suggested air and nothing outside the header moves: the picker
#    heading and every printed heading keep the base rule.
# 3. The face card Start button, pressed with no units selected,
#    opened the builder and scrolled it into view, carrying the user
#    down the page. It now opens the builder in place, with no
#    scroll: the builder shows the selection state as it stands (no
#    units checked, the question count untouched) for the user to
#    see and change before proceeding. A selection made by hand, or
#    applied from a seeded link by applyURL, still goes straight to
#    the questions through startOnline, exactly as before.
rep('  .adv label{font-size:.85rem;display:flex;flex-direction:column;gap:4px;}',
    '  .adv label{font-size:.85rem;display:flex;flex-direction:column;gap:4px;}\n'
    '  .adv label.chk{flex-direction:row;align-items:center;gap:6px;}',
    count=1)  # PK switch label lays out as a row
rep('      <label><input type="checkbox" id="pkInChk"> Include prior knowledge questions</label>',
    '      <label class="chk"><input type="checkbox" id="pkInChk"> Include prior knowledge questions</label>',
    count=1)  # PK switch label takes the checkbox-label class
rep('  h1{font-size:1.55rem;margin:0 0 8px;}',
    '  h1{font-size:1.55rem;margin:0 0 8px;}\n'
    '  #appTitle{margin:30px 0 30px;}',
    count=1)  # header air, scoped to the course page title
rep('$("faceStart").addEventListener("click",function(){if(!settings().units.length){var bb=$("builderBox");bb.open=true;bb.scrollIntoView({behavior:scrollBehavior()});return;}startOnline();});',
    '$("faceStart").addEventListener("click",function(){if(!settings().units.length){var bb=$("builderBox");bb.open=true;return;}startOnline();});',
    count=1)  # Start with no selection opens the builder without scrolling

# ---------- Option lettering on sheets and online (owner direction, November 20, 2026) ----------
# The exam and test paper has always lettered its multiple choice
# options (bold A. to D.), and its answer keys cite the letter. The
# practice sheet and the online practice view never did: the sheet
# marked each option with an open circle and the online view showed
# bare radio buttons, so a teacher could not refer to "option B" on
# the two surfaces students use most. The five reps below letter
# every remaining option list in the exam paper's format:
#   1. online practice (renderOnline): the letter follows the radio
#      input; the input, its name and value are untouched, so
#      checking, resume and shuffle behaviour are unchanged. The
#      prerequisite check and the student set view render through
#      this same function, so they are lettered by the same rep.
#   2. the practice sheet (renderSheet): the circle bullet is
#      replaced by the bold letter, character for character the
#      exam paper's label.
#   3. the worked example (renderExample): lettered the same way;
#      the correct option keeps its check mark.
#   4. the teacher question prompt (tQPromptHtml, the question shown
#      in the exam and sheet teacher panels): lettered to match
#      what students see.
#   5. the practice sheet answer key: a multiple choice answer now
#      cites its letter in parentheses before the answer text, as
#      the exam key does; the Word export walker keys its own
#      letter insertion off the answer element's bare text, finds
#      the letter already present and falls back to a plain walk,
#      so the letter lands exactly once in the Word file too.
# The Word and Docs export paths needed no change: the walker's
# optText already strips a leading "A. " prefix as well as the
# circle, and the exam paper has always sent lettered labels
# through the same walker. The walker's circle branch stays: a
# teacher-edited sheet can still carry a hand-typed circle label,
# and the branch letters it in the Word file as before.
rep('      html+=\'<div class="opts">\'+q.options.map(function(o,j){return \'<label><input type="radio" name="opt\'+i+\'" value="\'+j+\'"> <span>\'+o+\'</span></label>\';}).join("")+\'</div>\';',
    '      html+=\'<div class="opts">\'+q.options.map(function(o,j){return \'<label><input type="radio" name="opt\'+i+\'" value="\'+j+\'"> <b>\'+"ABCD"[j]+\'.</b> <span>\'+o+\'</span></label>\';}).join("")+\'</div>\';',
    count=1)  # online practice options carry their letter
rep('    if(q.type==="mc"){html+=\'<div class="opts">\'+q.options.map(function(o){return \'<label style="display:block;margin:4px 0;">\\u25CB \'+o+\'</label>\';}).join("")+\'</div>\';}',
    '    if(q.type==="mc"){html+=\'<div class="opts">\'+q.options.map(function(o,oi){return \'<label style="display:block;margin:4px 0;"><b>\'+"ABCD"[oi]+\'.</b> \'+o+\'</label>\';}).join("")+\'</div>\';}',
    count=1)  # practice sheet options lettered, exam format
rep('  if(exq.type==="mc"){h+=\'<div class="opts">\'+exq.options.map(function(o,j){return "<label>\\u25CB "+o+(j===exq.correct?" <b>\\u2713 "+L9("correct","bonne réponse")+"</b>":"")+"</label>";}).join("")+"</div>";}',
    '  if(exq.type==="mc"){h+=\'<div class="opts">\'+exq.options.map(function(o,j){return "<label><b>"+"ABCD"[j]+".</b> "+o+(j===exq.correct?" <b>\\u2713 "+L9("correct","bonne réponse")+"</b>":"")+"</label>";}).join("")+"</div>";}',
    count=1)  # worked example options lettered
rep('  if(q.type==="mc"&&q.options)h+=\'<div class="opts">\'+q.options.map(function(o){return \'<div>\\u25CB \'+(typeof o==="string"?o:o.t)+\'</div>\';}).join("")+\'</div>\';',
    '  if(q.type==="mc"&&q.options)h+=\'<div class="opts">\'+q.options.map(function(o,oi){return \'<div><b>\'+"ABCD"[oi]+\'.</b> \'+(typeof o==="string"?o:o.t)+\'</div>\';}).join("")+\'</div>\';',
    count=1)  # teacher panel question prompt lettered
rep('    html+=\'<div class="solp"><p><b>\'+(i+1)+\'.</b> \'+L9("Answer: ","Réponse : ")+\'<b>\'+ans+\'</b></p><div style="line-height:1.5;font-size:.92rem;">\'+stepHTML(q.solution)+\'</div></div>\';',
    '    html+=\'<div class="solp"><p><b>\'+(i+1)+\'.</b> \'+L9("Answer: ","Réponse : ")+\'<b>\'+(q.type==="mc"&&typeof q.correct==="number"?"("+"ABCD"[q.correct]+") ":"")+ans+\'</b></p><div style="line-height:1.5;font-size:.92rem;">\'+stepHTML(q.solution)+\'</div></div>\';',
    count=1)  # sheet answer key cites the letter for multiple choice

# ---------- Per-question dual-form flip in the exam teacher panel (owner direction, November 20, 2026) ----------
# In the teacher panel on a composed exam paper, each dual-form
# question now carries a small Choices off or Choices on button
# beside the other per-question controls. Flipping moves the
# question to the other section in the other form, preserving the
# sections convention (Section A selected response first, Section B
# constructed response last): choices off strips the question
# through the existing tStripSlot, so its saved set token records
# the written form exactly as a composed Section B slot does, and
# the question lands in Section B at its CR_MARKS value; choices on
# redraws the slot's own stream candidate, the multiple choice
# question the stripped form came from, so the identical question
# returns to Section A at one mark. A raw-frozen slot (a bank pick,
# or a set adopted from a seed) keeps only its stripped form, so
# choices on there freezes a fresh multiple choice draw of the same
# entry, the same fallback the slot machinery already uses when a
# stored form cannot be redrawn. Section totals and the paper total
# recompute because renderExam recomputes them from the item lists
# on every render. The flip stands down in test scope (a mapped
# test, or a single-unit paper, which is a unit test): there the
# blueprint governs each question's form, the same line the
# composer's bimodal rule and the builder's dual-form toggle
# observe, so no button is rendered there at all. Four reps:
#   1. the helpers after tStripSlot: tFlipStandsDown, tFlipDir,
#      tFlipHtml and tUnstripSlot.
#   2. the exam panel row renders the button between Remove and
#      the move buttons.
#   3. tWireExam wires data-tflip to the new tOpExam op.
#   4. tOpExam gains the flip op: splice from one section, push
#      into the other at the travelling marks, mark edited, render.
rep('function tStripSlot(q){if(!q||q.type!=="mc"||!bimodalClass(q._entry))return q;var s2=stripQ(q);if(s2._ts)s2._ts={n:s2._ts.n,i:s2._ts.i,t:s2.type,raw:s2._ts.raw?tRawQ(s2):null};return s2;}',
    'function tStripSlot(q){if(!q||q.type!=="mc"||!bimodalClass(q._entry))return q;var s2=stripQ(q);if(s2._ts)s2._ts={n:s2._ts.n,i:s2._ts.i,t:s2.type,raw:s2._ts.raw?tRawQ(s2):null};return s2;}\n'
    +'/* Per-question dual-form flip (Nov 20, 2026): see tFlipDir. */\n'
    +'function tFlipStandsDown(){\n'
    +'  if(typeof examState==="undefined"||!examState)return true;\n'
    +'  if(examState.testScope||examState.single)return true;\n'
    +'  if(typeof T!=="undefined"&&T&&T.scope&&T.scope.test)return true;\n'
    +'  return false;\n'
    +'}\n'
    +'function tFlipDir(section,it){\n'
    +'  var q=it&&it.q,e=q&&q._entry;\n'
    +'  if(!e||!bimodalClass(e)||tFlipStandsDown())return null;\n'
    +'  if(section==="sr")return q.type==="mc"?"off":null;\n'
    +'  return q.type==="mc"?null:"on";\n'
    +'}\n'
    +'function tFlipHtml(section,it,i){\n'
    +'  var d=tFlipDir(section,it);if(!d)return "";\n'
    +'  return \'<button type="button" class="alt" data-tflip="\'+section+":"+i+\'">\'+(d==="off"?"Choices off":"Choices on")+"</button>";\n'
    +'}\n'
    +'function tUnstripSlot(q){\n'
    +'  if(!q||q.type==="mc"||!bimodalClass(q._entry))return null;\n'
    +'  var e=q._entry,ts=q._ts;\n'
    +'  if(ts&&!ts.raw&&typeof T!=="undefined"&&T){\n'
    +'    var cand=tStreamDraw(e,ts.n||0,ts.i||0,T.salt);\n'
    +'    if(cand&&cand.type==="mc"){cand._tuid="u"+(++_tUid);cand._ts={n:ts.n||0,i:ts.i||0,t:"mc",raw:null};return cand;}\n'
    +'  }\n'
    +'  if(typeof T==="undefined"||!T||typeof examState==="undefined"||!examState)return null;\n'
    +'  var fq=tFreezeSlot(e,"mc",tAvoidAll(tExamAllQ()),T.salt);\n'
    +'  return (fq&&fq.type==="mc")?fq:null;\n'
    +'}',
    count=1)  # dual-form flip helpers after tStripSlot
rep('data-trem="\'+section+":"+i+\'">Remove</button>\'+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)',
    'data-trem="\'+section+":"+i+\'">Remove</button>\'+tFlipHtml(section,it,i)+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)',
    count=1)  # exam panel row carries the flip button
rep('  wire("data-trem",function(sec,i){tOpExam(sec,"remove",i);});',
    '  wire("data-trem",function(sec,i){tOpExam(sec,"remove",i);});\n'
    +'  wire("data-tflip",function(sec,i){tOpExam(sec,"flip",i);});',
    count=1)  # flip button wiring in the exam panel
rep('  var avoid=tAvoidAll(tExamAllQ());\n  var wantType=section==="sr"?"mc":it.q.type;',
    '  if(op==="flip"){\n'
    +'    var dir=tFlipDir(section,it);if(!dir)return;\n'
    +'    if(dir==="off"){\n'
    +'      var sq=tStripSlot(it.q);if(sq===it.q)return;\n'
    +'      ex.srItems.splice(i,1);\n'
    +'      ex.crItems.push({q:sq,marks:(typeof CR_MARKS!=="undefined"&&CR_MARKS[it.q._entry.id])||2});\n'
    +'    }else{\n'
    +'      var mq=tUnstripSlot(it.q);if(!mq)return;\n'
    +'      ex.crItems.splice(i,1);\n'
    +'      ex.srItems.push({q:mq,marks:1});\n'
    +'    }\n'
    +'    T.edited=true;renderExam();return;\n'
    +'  }\n'
    +'  var avoid=tAvoidAll(tExamAllQ());\n  var wantType=section==="sr"?"mc":it.q.type;',
    count=1)  # the flip op in tOpExam

# ---------- Builder UI: prominent counts, test preset summary and steppers (owner direction, November 20, 2026) ----------
# Two moves in the builder, both presentation-level: the settings
# machinery (ids, settings(), the teacher-gate stash and the URL
# parameters) is untouched, so every existing read resolves exactly
# as before.
#   1. The Multiple choice and Constructed Response count controls
#      and the Dual-form questions select leave the bottom of the
#      "Print a sheet or exam" panel and sit directly under the
#      scope selection (units, then indicators), where a teacher
#      setting up a paper looks first. The print panel keeps only
#      its print-only choices: answer key, set code and QR, and
#      the two working space selectors.
#   2. The single-test scope row gains a preset summary and two
#      steppers. The summary (testPlanSummary) reports what the
#      mapped test composes: it trial-composes the test from the
#      live plan (testPlanFor) at sync time and reports the dealt
#      selected response count, constructed response items and
#      marks and the total, falling back to the plan's own targets
#      when no paper can be dealt yet, so the figures always come
#      from the composition and plan data of the moment, never
#      from constants a later plan change would strand. The
#      steppers (More multiple choice, More written) are teacher
#      controls on the counts pattern: stashed by tGateStudentUI,
#      read by settings() as testXMc and testXCr, carried by the
#      settings URL as txmc and txcr. In startExam, when a mapped
#      test is active and either stepper is above zero,
#      extendTestPaper extends the composed blueprint paper after
#      composition: extra selected response items and extra
#      constructed response items (each at its CR_MARKS value,
#      bimodal entries stripped, as the composer's own test-scope
#      draw deals them) drawn from the same pool the composer
#      built for the test (same units, indicators, scope cap and
#      topic slices), preferring entries the paper has not dealt,
#      with no entry in both sections. The blueprint stays the
#      floor and governs composition itself; the steppers at zero
#      compose exactly the blueprint paper. A shortfall against a
#      stepper flags the paper short, the honest signal the
#      composer already uses. The saved set records the dealt
#      questions as usual, so student links and print show the
#      extended paper with its real totals.
rep('      <div class="adv">\n'
    +'        <label>Multiple choice\n'
    +'          <input type="number" id="mcCountIn" min="0" max="60" value="10">\n'
    +'        </label>\n'
    +'        <label>Constructed Response\n'
    +'          <input type="number" id="ncCountIn" min="0" max="60" value="5">\n'
    +'        </label>\n'
    +'        <label>Dual-form questions\n'
    +'          <select id="bmIn">\n'
    +'            <option value="on" selected>Answer choices on</option>\n'
    +'            <option value="off">Answer choices off</option>\n'
    +'          </select>\n'
    +'        </label>\n'
    +'        <label><input type="checkbox" id="keyChk" checked> Include answer key</label>',
    '      <div class="adv">\n'
    +'        <label><input type="checkbox" id="keyChk" checked> Include answer key</label>',
    count=1)  # counts and dual-form select leave the print panel
rep('    <div class="indbox" id="indBox"></div>\n'
    +'    <div class="adv" id="pkInRow" hidden>',
    '    <div class="indbox" id="indBox"></div>\n'
    +'    <div class="adv">\n'
    +'      <label>Multiple choice\n'
    +'        <input type="number" id="mcCountIn" min="0" max="60" value="10">\n'
    +'      </label>\n'
    +'      <label>Constructed Response\n'
    +'        <input type="number" id="ncCountIn" min="0" max="60" value="5">\n'
    +'      </label>\n'
    +'      <label>Dual-form questions\n'
    +'        <select id="bmIn">\n'
    +'          <option value="on" selected>Answer choices on</option>\n'
    +'          <option value="off">Answer choices off</option>\n'
    +'        </select>\n'
    +'      </label>\n'
    +'    </div>\n'
    +'    <div class="adv" id="pkInRow" hidden>',
    count=1)  # counts and dual-form select sit under the scope selection
rep('      <span class="hint" id="testScopeNote"></span>\n'
    +'    </div>',
    '      <span class="hint" id="testScopeNote"></span>\n'
    +'      <span class="hint" id="testPlanNote"></span>\n'
    +'      <label>More multiple choice\n'
    +'        <input type="number" id="testXMcIn" min="0" max="30" value="0">\n'
    +'      </label>\n'
    +'      <label>More written\n'
    +'        <input type="number" id="testXCrIn" min="0" max="20" value="0">\n'
    +'      </label>\n'
    +'    </div>',
    count=1)  # test row gains the preset summary and the two steppers
rep('    "Dual-form questions":"Questions à double forme",',
    '    "Dual-form questions":"Questions à double forme",\n'
    +'    "More multiple choice":"Plus de choix multiples",\n'
    +'    "More written":"Plus de réponses écrites",',
    count=1)  # French statics for the stepper labels
rep('pkGroups:null,bm:"on"};',
    'pkGroups:null,bm:"on",txmc:0,txcr:0};',
    count=1)  # stepper fallbacks join the teacher-gate stash
rep('pi=$("pkInChk"),bm=$("bmIn");',
    'pi=$("pkInChk"),bm=$("bmIn"),xm=$("testXMcIn"),xc=$("testXCrIn");',
    count=1)  # tGateStudentUI reads the stepper inputs
rep('  if(bm)hidCtl.bm=bm.value;',
    '  if(bm)hidCtl.bm=bm.value;\n'
    +'  if(xm)hidCtl.txmc=xm.value;\n'
    +'  if(xc)hidCtl.txcr=xc.value;',
    count=1)  # stepper values stashed before the student gate
rep('["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk","bmIn"].forEach(function(id){',
    '["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk","bmIn","testXMcIn","testXCrIn"].forEach(function(id){',
    count=1)  # steppers are teacher controls, removed for students
# ---------- sheet question counts visible to everyone (Nov 25, 2026) ----------
# Jason's ruling, Nov 25, 2026, from his drop-in session screenshot of
# the student builder: the practice sheet's number-of-questions boxes
# (Multiple choice / Constructed Response) should show for everyone,
# not only in advanced tools. The online counts were never gated, so
# the sheet counts join them as ordinary builder controls: they leave
# the tGateStudentUI strip list. The boot-time stash of their values
# into hidCtl stays (settings() reads the live controls through
# tCtlVal either way), and applyURL's mc/nc writes now land on live
# controls for students too, as they already did for teachers. The
# level mix, the PK and enrichment switches, the dual-form select and
# the test steppers stay teacher-gated.
rep('["mcCountIn","ncCountIn","lv1","lv2","lv3","pkChk","enrChk","bmIn","testXMcIn","testXCrIn"].forEach(function(id){',
    '["lv1","lv2","lv3","pkChk","enrChk","bmIn","testXMcIn","testXCrIn"].forEach(function(id){',
    count=1)  # sheet counts stay in the student builder
rep('    mcCount:Math.max(0,Math.min(60,+tCtlVal("mcCountIn",hidCtl.mc)||0)),\n'
    +'    ncCount:Math.max(0,Math.min(60,+tCtlVal("ncCountIn",hidCtl.nc)||0)),',
    '    mcCount:Math.max(0,Math.min(60,+tCtlVal("mcCountIn",hidCtl.mc)||0)),\n'
    +'    ncCount:Math.max(0,Math.min(60,+tCtlVal("ncCountIn",hidCtl.nc)||0)),\n'
    +'    testXMc:Math.max(0,Math.min(30,+tCtlVal("testXMcIn",hidCtl.txmc)||0)),\n'
    +'    testXCr:Math.max(0,Math.min(20,+tCtlVal("testXCrIn",hidCtl.txcr)||0)),',
    count=1)  # settings() reads the steppers
rep('  if(s.mcCount!==10)p.set("mc",s.mcCount);\n'
    +'  if(s.ncCount!==5)p.set("nc",s.ncCount);',
    '  if(s.mcCount!==10)p.set("mc",s.mcCount);\n'
    +'  if(s.ncCount!==5)p.set("nc",s.ncCount);\n'
    +'  if(s.testXMc)p.set("txmc",s.testXMc);\n'
    +'  if(s.testXCr)p.set("txcr",s.testXCr);',
    count=1)  # settings URL carries the steppers
rep('  if(p.get("mc")!==null)$("mcCountIn").value=p.get("mc");\n'
    +'  if(p.get("nc")!==null)$("ncCountIn").value=p.get("nc");',
    '  if(p.get("mc")!==null)$("mcCountIn").value=p.get("mc");\n'
    +'  if(p.get("nc")!==null)$("ncCountIn").value=p.get("nc");\n'
    +'  if(p.get("txmc")!==null&&$("testXMcIn"))$("testXMcIn").value=p.get("txmc");\n'
    +'  if(p.get("txcr")!==null&&$("testXCrIn"))$("testXCrIn").value=p.get("txcr");',
    count=1)  # applyURL restores the steppers
rep('  return {unit:s.testSel.unit,test:s.testSel.test,inds:e.inds.slice(),topics:e.topics||null};\n}',
    '  return {unit:s.testSel.unit,test:s.testSel.test,inds:e.inds.slice(),topics:e.topics||null};\n'
    +'}\n'
    +'function testPlanSummary(sel){\n'
    +'  /* What the mapped test composes, read from the live plan\n'
    +'     and a trial composition at sync time (Nov 20, 2026): the\n'
    +'     dealt counts of an actual composeExam paper for the\n'
    +'     test, falling back to the plan targets when no paper can\n'
    +'     be dealt yet (the bank still loading, an empty pool).\n'
    +'     Nothing here is a constant: when the test plan changes,\n'
    +'     the summary follows it. */\n'
    +'  var C=window.__COURSE,plan=testPlanFor(C,sel.unit,sel.test);\n'
    +'  if(!plan)return "";\n'
    +'  var sr=plan.sr,crM=plan.cr,crN=null,tot=plan.sr+plan.cr;\n'
    +'  var act=testSelActive({units:state.units,inds:state.inds,testSel:sel});\n'
    +'  if(act){\n'
    +'    try{\n'
    +'      var ex=composeExam([sel.unit],act.inds,tPkOn(),plan);\n'
    +'      if(ex&&(ex.srItems.length||ex.crItems.length)){sr=ex.srItems.length;crN=ex.crItems.length;crM=ex.crMarks;tot=ex.total;}\n'
    +'    }catch(e){}\n'
    +'  }\n'
    +'  var out=L9("Test plan: ","Plan du test : ")+sr+L9(" selected response, "," réponses choisies, ")+(crN===null?"":crN+" ")+L9("constructed response (","réponses construites (")+crM+L9(" marks), "," points), ")+tot+L9(" marks in total."," points au total.");\n'
    +'  var xm=Math.max(0,Math.min(30,+tCtlVal("testXMcIn",hidCtl.txmc)||0)),xc=Math.max(0,Math.min(20,+tCtlVal("testXCrIn",hidCtl.txcr)||0));\n'
    +'  if(xm>0||xc>0){\n'
    +'    var adds=[];\n'
    +'    if(xm>0)adds.push(xm+L9(" more multiple choice"," choix multiples de plus"));\n'
    +'    if(xc>0)adds.push(xc+L9(" more written"," réponses écrites de plus"));\n'
    +'    out+=L9(" Plus your additions: "," Plus tes ajouts : ")+adds.join(", ")+".";\n'
    +'  }\n'
    +'  return out;\n'
    +'}\n'
    +'function extendTestPaper(ex,s,plan){\n'
    +'  /* Teacher steppers on a mapped test (Nov 20, 2026): extend\n'
    +'     the composed blueprint paper with extra questions drawn\n'
    +'     from the same pool the composer built for the test, the\n'
    +'     composer filters mirrored (scope cap, prior\n'
    +'     knowledge practice rule, enrichment and noCompose out,\n'
    +'     the plans topic slices). Selected response extras are\n'
    +'     single marks; written extras are whole items at their\n'
    +'     CR_MARKS value, bimodal entries stripped, exactly as\n'
    +'     the test-scope draw deals them. An entry the\n'
    +'     paper already deals is not dealt again while undealt\n'
    +'     entries remain, and no entry lands in both sections.\n'
    +'     The blueprint is untouched: at zero the paper is the\n'
    +'     blueprint paper exactly, and a shortfall against a\n'
    +'     stepper flags the paper short rather than inventing\n'
    +'     questions. */\n'
    +'  var xMc=s.testXMc||0,xCr=s.testXCr||0;\n'
    +'  if(xMc<=0&&xCr<=0)return;\n'
    +'  var C=window.__COURSE||{};\n'
    +'  var pool=poolFor(s.units,s.inds,scopeCap(s.units));\n'
    +'  if(C.pkPracticeOnly&&!tPkOn())pool=pool.filter(function(e){return !isPK(e);});\n'
    +'  pool=pool.filter(function(e){return !e.enrich&&!e.noCompose;});\n'
    +'  if(plan&&plan.topics)pool=pool.filter(function(e){return e.indicators.every(function(c){var t=plan.topics[c];return !t||e.topic===t;});});\n'
    +'  var seen={},used={};\n'
    +'  ex.srItems.concat(ex.crItems).forEach(function(it){seen[canonQ(it.q)]=1;used[it.q._entry.id]=1;});\n'
    +'  function genFrom(e){var q=e.gen();q._entry=e;return q;}\n'
    +'  var gotMc=0;\n'
    +'  if(xMc>0){\n'
    +'    var srC=shuffle(pool.filter(function(e){return probeType(e)==="mc"&&!used[e.id];}));\n'
    +'    for(var i=0;i<srC.length&&gotMc<xMc;i++){\n'
    +'      var q=null,c=null,tries=0;\n'
    +'      do{q=genFrom(srC[i]);c=canonQ(q);tries++;}while((q.type!=="mc"||seen[c])&&tries<25);\n'
    +'      if(q.type!=="mc"||seen[c])continue;\n'
    +'      seen[c]=1;used[srC[i].id]=1;ex.srItems.push({q:q,marks:1});gotMc++;\n'
    +'    }\n'
    +'  }\n'
    +'  var gotCr=0;\n'
    +'  if(xCr>0){\n'
    +'    var crC=shuffle(pool.filter(function(e){return typeof CR_MARKS!=="undefined"&&CR_MARKS[e.id]!==undefined&&CR_MARKS[e.id]>=2&&e.level>=2&&!used[e.id];}));\n'
    +'    for(var j=0;j<crC.length&&gotCr<xCr;j++){\n'
    +'      var cq=null,cc=null,t2=0;\n'
    +'      do{cq=genFrom(crC[j]);if(bimodalClass(crC[j]))cq=stripQ(cq);cc=canonQ(cq);t2++;}while(seen[cc]&&t2<25);\n'
    +'      if(seen[cc])continue;\n'
    +'      seen[cc]=1;used[crC[j].id]=1;ex.crItems.push({q:cq,marks:CR_MARKS[crC[j].id]});gotCr++;\n'
    +'    }\n'
    +'  }\n'
    +'  var byUL=function(a,b){return a.q._entry.unit-b.q._entry.unit||a.q._entry.level-b.q._entry.level;};\n'
    +'  ex.srItems.sort(byUL);ex.crItems.sort(byUL);\n'
    +'  ex.srMarks=ex.srItems.length;\n'
    +'  ex.crMarks=ex.crItems.reduce(function(a,it){return a+it.marks;},0);\n'
    +'  ex.l3Marks=ex.crItems.filter(function(it){return it.q._entry.level===3;}).reduce(function(a,it){return a+it.marks;},0);\n'
    +'  ex.total=ex.srMarks+ex.crMarks;\n'
    +'  if(gotMc<xMc||gotCr<xCr)ex.short=true;\n'
    +'}',
    count=1)  # preset summary and paper extension helpers after testSelActive
rep('  var ex=withSeed(_sd,function(){return _plan?composeExam(s.units,s.inds,pkOn,_plan):composeExam(s.units,s.inds,pkOn);});',
    '  var ex=withSeed(_sd,function(){var e0=_plan?composeExam(s.units,s.inds,pkOn,_plan):composeExam(s.units,s.inds,pkOn);if(e0&&_plan&&(s.testXMc>0||s.testXCr>0))extendTestPaper(e0,s,_plan);return e0;});',
    count=1)  # startExam extends a mapped test paper by the steppers
rep('  if(note)note.textContent=sel?L9("Practice set for "+testScopeLabel(sel)+", built from the same indicators that test covers.","Série de pratique pour "+testScopeLabel(sel)+", construite à partir des mêmes notions que couvre ce test."):"";',
    '  if(note)note.textContent=sel?L9("Practice set for "+testScopeLabel(sel)+", built from the same indicators that test covers.","Série de pratique pour "+testScopeLabel(sel)+", construite à partir des mêmes notions que couvre ce test."):"";\n'
    +'  var pn=$("testPlanNote");if(pn)pn.textContent=sel?testPlanSummary(sel):"";',
    count=1)  # the test row sync refreshes the preset summary
rep('    state.testSel={unit:u,test:n};\n'
    +'    unitCheckboxes();renderIndicators();tTestSelSync();updatePoolInfo();\n'
    +'  });\n'
    +'  tTestSelSync();\n'
    +'})();',
    '    state.testSel={unit:u,test:n};\n'
    +'    unitCheckboxes();renderIndicators();tTestSelSync();updatePoolInfo();\n'
    +'  });\n'
    +'  ["testXMcIn","testXCrIn"].forEach(function(id){var el=$(id);if(el)el.addEventListener("change",function(){tTestSelSync();});});\n'
    +'  tTestSelSync();\n'
    +'})();',
    count=1)  # stepper changes refresh the preset summary

# ---------- Test plan: the plan-capped combined rule (Ruling 4, November 20, 2026) ----------
# The mapped-test composition targets in testPlanFor change from the
# lengthening formula of earlier the same day to the plan-capped
# combined rule the owner adopted in the evening rulings, measured
# against the post-registration pools before this change in
# Test-Plan-Remeasure-2026-11-20.md: SR = min(max(10, 5n), 6n, 24)
# at per-entry instance cap 2 for a test blueprinting n indicators
# with n at least 2, the written target held at 12 marks with no
# step-down band, and the written set at most 8 items per paper
# (denominations of 2 marks or more cap a 12-mark set at 6 items by
# construction; the re-measurement dealt at most 6 on every test).
# The eight single-indicator tests are exempt and keep the earlier
# plan exactly. Every reader of the plan (the composer, the preset
# summary and steppers in the builder UI section above, the start
# wiring) reads plan.sr and plan.cr at run time, so the one function
# carries the whole change.
rep('  /* Composition targets for one mapped test, re-baselined\n'
    '     November 20, 2026 (Science-Test-Lengthening-Feasibility-\n'
    '     2026-11-20.md, Section 7; amends Spec-Test-Shaped-Practice-\n'
    '     2026-11-19.md Section 3 decision D1): the mapped tests as\n'
    '     first shipped were too short to read as real tests, so the\n'
    '     target is now set by the number of blueprinted indicators\n'
    '     on the test, not by the test\'s share of the unit test.\n'
    '     SR = min(max(10, 3n), 4n, 18), where n is the number of\n'
    '     indicators on the test (a topic-split indicator counts\n'
    '     once on each test that takes a slice of it): about three\n'
    '     selected-response items per indicator, floored at 10,\n'
    '     capped by what four per indicator gives and by 18 overall.\n'
    '     CR follows its band schedule: 10 marks when SR is 8 or\n'
    '     fewer, 8 marks when SR is 9 to 14, 6 marks when SR is 15\n'
    '     or more. A single-indicator test therefore deals to its\n'
    '     14-mark ceiling (SR 4, CR 10); the owner\'s decision of\n'
    '     November 20, 2026 leaves those tests at the ceiling, with\n'
    '     no folding, merging or whole-unit option. Returns null\n'
    '     when the course maps no such test. */',
    '  /* Composition targets for one mapped test, re-baselined\n'
    '     November 20, 2026 under Ruling 4 of the evening rulings\n'
    '     (Test-Plan-Remeasure-2026-11-20.md; the plan-capped\n'
    '     combined rule of Test-Value-Target-Audit-2026-11-20.md,\n'
    '     with the written item cap at the owner amendment of 8):\n'
    '     for a test blueprinting n indicators with n at least 2,\n'
    '     SR = min(max(10, 5n), 6n, 24), dealt at per-entry\n'
    '     instance cap 2, and the written target is held at 12\n'
    '     marks with no step-down band. The written set is at\n'
    '     most 8 items per paper: written denominations are 2\n'
    '     marks or more, so a 12-mark target can never need more\n'
    '     than 6 items, and the re-measurement dealt at most 6\n'
    '     on every test. The eight single-indicator tests are\n'
    '     exempt and keep the earlier plan exactly (the branch\n'
    '     below): SR = min(max(10, 3n), 4n, 18) with the band\n'
    '     schedule (10 marks when SR is 8 or fewer, 8 when SR is\n'
    '     9 to 14, 6 when SR is 15 or more), which for n = 1\n'
    '     deals SR 4 and CR 10, the 14-mark ceiling the owner\n'
    '     decision of November 20, 2026 leaves those tests at,\n'
    '     with no folding, merging or whole-unit option. A\n'
    '     topic-split indicator counts once on each test that\n'
    '     takes a slice of it. Returns null when the course\n'
    '     maps no such test. */',
    count=1)  # testPlanFor comment: the adopted rule replaces the lengthening note
rep('  var sr=Math.min(Math.max(10,3*n),4*n,18);\n'
    '  var cr=sr<=8?10:(sr>=15?6:8);\n'
    '  return {sr:sr,cr:cr,topics:e.topics||null};',
    '  if(n===1){\n'
    '    var sr1=Math.min(Math.max(10,3*n),4*n,18);\n'
    '    return {sr:sr1,cr:sr1<=8?10:(sr1>=15?6:8),topics:e.topics||null};\n'
    '  }\n'
    '  var sr=Math.min(Math.max(10,5*n),6*n,24);\n'
    '  return {sr:sr,cr:12,topics:e.topics||null};',
    count=1)  # testPlanFor body: plan-capped SR, written target held at 12, n = 1 exempt

# ---------- Builder restructure: mode-first sections (Spec-Builder-Restructure-2026-11-20.md, November 20, 2026) ----------
# The builder is reorganised by the output a teacher or student
# came to make. The shared scope (units, indicators, prior
# knowledge, the review preset buttons as scope shortcuts) stays
# at the top, and the seed block stays shared just above the
# sections: the seed shapes every output, so it is never
# presented as an online-only feature. Three sections follow.
#   Section 1, Practice online: its own Multiple choice and
#   Fill-in counts (the new two-count draw below), the Checking
#   select, and an optional test selector that scopes one online
#   set to a test or exam blueprint's indicators without
#   touching the shared scope. The legacy single count input
#   stays in the section as a hidden field: every existing read
#   and write of it (settings, the face, the prerequisite check,
#   the missed-questions retry, applyURL) resolves exactly as
#   before, and a link carrying only the legacy count disengages
#   the two-count draw (ONLINE_SPLIT), so pre-restructure links,
#   seeded ones above all, compose the sets they always
#   composed. New links carry omc and ofi beside count, which
#   stays the total.
#   Section 2, Build a Practice Test: the single-test selector
#   moves here out of the scope area, with its plan summary and
#   the extension steppers, and the Make a practice exam button
#   beside it; mathematics courses without a test map choose
#   their test by unit alone (mathTestRow). Composing a test or
#   exam now scrolls the paper into view: the copy link step,
#   with the paper previewing.
#   Section 3, Build a Practice Sheet: the Multiple choice and
#   Constructed Response counts move here with the print-only
#   choices.
#   The Dual-form questions select leaves the builder flow for
#   the Advanced tools door (the modebar beside Copy link and
#   the Advanced tools button), where the teacher gate already
#   kept it from students. Its setting and URL parameter are
#   untouched. On a composed exam paper it also acts as a select
#   all beside the per-question flips (tFlipAllBm), standing
#   down exactly where the flip stands down.
rep('''    <div class="presetrow" id="testScopeRow" hidden>
      <label><span id="testScopeLab">A single test</span>
        <select id="testUnitSel"></select>
      </label>
      <label><span id="testNumLab">Test</span>
        <select id="testNumSel"></select>
      </label>
      <span class="hint" id="testScopeNote"></span>
      <span class="hint" id="testPlanNote"></span>
      <label>More multiple choice
        <input type="number" id="testXMcIn" min="0" max="30" value="0">
      </label>
      <label>More written
        <input type="number" id="testXCrIn" min="0" max="20" value="0">
      </label>
    </div>
    <div class="grid" id="unitGrid"></div>''',
    '''    <div class="grid" id="unitGrid"></div>''',
    count=1)  # the test selector leaves the scope area (re-inserted in Build a Practice Test below)
rep('''    <div class="indbox" id="indBox"></div>
    <div class="adv">
      <label>Multiple choice
        <input type="number" id="mcCountIn" min="0" max="60" value="10">
      </label>
      <label>Constructed Response
        <input type="number" id="ncCountIn" min="0" max="60" value="5">
      </label>
      <label>Dual-form questions
        <select id="bmIn">
          <option value="on" selected>Answer choices on</option>
          <option value="off">Answer choices off</option>
        </select>
      </label>
    </div>
    <div class="adv" id="pkInRow" hidden>''',
    '''    <div class="indbox" id="indBox"></div>
    <div class="adv" id="pkInRow" hidden>''',
    count=1)  # the counts row leaves the scope area (counts to the sheet section, dual-form to the Advanced tools door)
rep('''    <div class="group">
      <h3>Practice online</h3>
      <div class="adv">
        <label>Number of questions (online practice)
          <input type="number" id="countIn" min="1" max="60" value="10">
        </label>
        <label>Checking (online practice)
          <select id="chkIn">
            <option value="each">Check each question as I go</option>
            <option value="end">Check everything at the end</option>
          </select>
        </label>
      </div>''',
    '''    <div class="group">
      <h3>Practice online</h3>
      <div class="adv">
        <label>Multiple choice
          <input type="number" id="oMcIn" min="0" max="60" value="7">
        </label>
        <label>Fill-in
          <input type="number" id="oFiIn" min="0" max="60" value="3">
        </label>
        <label>Checking (online practice)
          <select id="chkIn">
            <option value="each">Check each question as I go</option>
            <option value="end">Check everything at the end</option>
          </select>
        </label>
      </div>
      <input type="hidden" id="countIn" value="10">
      <div class="adv">
        <label><span id="oTestLab">Practise for a test (optional)</span>
          <select id="oTestUnitSel"></select>
        </label>
        <label id="oTestNumWrap" hidden><span id="oTestNumLab">Test</span>
          <select id="oTestNumSel"></select>
        </label>
        <span class="hint" id="oTestNote"></span>
      </div>''',
    count=1)  # Practice online: two counts, the legacy count kept hidden, the section's own test selector
rep('''    <div class="group">
      <h3>Print a sheet or exam</h3>
      <div class="adv">
        <label><input type="checkbox" id="keyChk" checked> Include answer key</label>
        <label><input type="checkbox" id="codeChk" checked> Include set code and QR</label>
        <label>Working space for multiple choice
          <select id="wsMcIn">
            <option value="2.3">Extra space</option>
            <option value="1">Full space</option>
            <option value="0.5">Half space</option>
            <option value="0.25">A little space</option>
            <option value="0" selected>None: use your own paper</option>
          </select>
        </label>
        <label>Working space for constructed response
          <select id="wsCrIn">
            <option value="2.3" selected>Extra space</option>
            <option value="1">Full space</option>
            <option value="0.5">Half space</option>
            <option value="0.25">A little space</option>
            <option value="0">None: use your own paper</option>
          </select>
        </label>
      </div>
      <div class="modebar">
        <button type="button" id="goSheet" class="amber">Make a practice sheet</button>
        <button type="button" id="goExam" class="amber">Make a practice exam</button>
      </div>
    </div>''',
    '''    <div class="group">
      <h3>Build a Practice Test</h3>
      <div class="presetrow" id="testScopeRow" hidden>
        <label><span id="testScopeLab">A single test</span>
          <select id="testUnitSel"></select>
        </label>
        <label><span id="testNumLab">Test</span>
          <select id="testNumSel"></select>
        </label>
        <span class="hint" id="testScopeNote"></span>
        <span class="hint" id="testPlanNote"></span>
        <label>More multiple choice
          <input type="number" id="testXMcIn" min="0" max="30" value="0">
        </label>
        <label>More written
          <input type="number" id="testXCrIn" min="0" max="20" value="0">
        </label>
      </div>
      <div class="presetrow" id="mathTestRow" hidden>
        <label><span id="mathTestLab">A single test</span>
          <select id="mathUnitSel"></select>
        </label>
        <span class="hint" id="mathTestNote"></span>
      </div>
      <p class="hint">Tests and exams are built from the scope at the top of the builder, or from a test you choose here.</p>
      <div class="modebar">
        <button type="button" id="goExam" class="amber">Make a practice exam</button>
      </div>
    </div>
    <div class="group">
      <h3>Build a Practice Sheet</h3>
      <div class="adv">
        <label>Multiple choice
          <input type="number" id="mcCountIn" min="0" max="60" value="10">
        </label>
        <label>Constructed Response
          <input type="number" id="ncCountIn" min="0" max="60" value="5">
        </label>
      </div>
      <div class="adv">
        <label><input type="checkbox" id="keyChk" checked> Include answer key</label>
        <label><input type="checkbox" id="codeChk" checked> Include set code and QR</label>
        <label>Working space for multiple choice
          <select id="wsMcIn">
            <option value="2.3">Extra space</option>
            <option value="1">Full space</option>
            <option value="0.5">Half space</option>
            <option value="0.25">A little space</option>
            <option value="0" selected>None: use your own paper</option>
          </select>
        </label>
        <label>Working space for constructed response
          <select id="wsCrIn">
            <option value="2.3" selected>Extra space</option>
            <option value="1">Full space</option>
            <option value="0.5">Half space</option>
            <option value="0.25">A little space</option>
            <option value="0">None: use your own paper</option>
          </select>
        </label>
      </div>
      <div class="modebar">
        <button type="button" id="goSheet" class="amber">Make a practice sheet</button>
      </div>
    </div>''',
    count=1)  # the print panel splits into Build a Practice Test and Build a Practice Sheet
rep('''    <div class="modebar">
      <button type="button" id="copyLink" class="alt">Copy link to these settings</button>
      <button type="button" class="alt" id="advToolsBtn" hidden>Advanced tools</button>
    </div>''',
    '''    <div class="modebar">
      <button type="button" id="copyLink" class="alt">Copy link to these settings</button>
      <button type="button" class="alt" id="advToolsBtn" hidden>Advanced tools</button>
      <label>Dual-form questions
        <select id="bmIn">
          <option value="on" selected>Answer choices on</option>
          <option value="off">Answer choices off</option>
        </select>
      </label>
    </div>''',
    count=1)  # the dual-form select takes its place at the Advanced tools door
rep('''var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:false,pkOnly:false,pkGroups:null,bm:"on",txmc:0,txcr:0};''',
    '''var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:false,pkOnly:false,pkGroups:null,bm:"on",txmc:0,txcr:0,omc:7,ofi:3};
/* Builder restructure state (Nov 20, 2026): ONLINE_SPLIT says
   the Practice online section's two counts govern the next
   online draw. It starts engaged on a fresh visit, is engaged
   by any link carrying omc or ofi, and is disengaged by a link
   carrying only the legacy count, so a pre-restructure link
   (seeded ones above all) composes exactly the set it always
   composed; editing either online count engages it again, and
   the missed-questions retry disengages it so its own count
   governs, as it always has. oTestSel is the online section's
   own test tailoring: null, or {kind:"preset",which},
   {kind:"unit",unit} or {kind:"test",unit,test}; it scopes
   one online set and never touches the shared scope. */
var ONLINE_SPLIT=true;
var oTestSel=null;''',
    count=1)  # restructure state: the split engagement flag and the online test tailoring
rep('''  var mc=$("mcCountIn"),nc=$("ncCountIn"),l1=$("lv1"),l2=$("lv2"),l3=$("lv3"),pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk"),bm=$("bmIn"),xm=$("testXMcIn"),xc=$("testXCrIn");
  if(mc)hidCtl.mc=mc.value;
  if(nc)hidCtl.nc=nc.value;''',
    '''  var mc=$("mcCountIn"),nc=$("ncCountIn"),l1=$("lv1"),l2=$("lv2"),l3=$("lv3"),pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk"),bm=$("bmIn"),xm=$("testXMcIn"),xc=$("testXCrIn"),om=$("oMcIn"),of=$("oFiIn");
  if(mc)hidCtl.mc=mc.value;
  if(nc)hidCtl.nc=nc.value;
  if(om)hidCtl.omc=om.value;
  if(of)hidCtl.ofi=of.value;''',
    count=1)  # the teacher gate stash learns the online counts
rep('''function settings(){
  readUnits();readInds();
  return {units:state.units.slice(),inds:state.inds.slice(),midCap:state.midCap,finalCap:state.finalCap,testSel:state.testSel?{unit:state.testSel.unit,test:state.testSel.test}:null,
    count:Math.max(1,Math.min(60,+$("countIn").value||10)),''',
    '''function settings(){
  readUnits();readInds();
  if(ONLINE_SPLIT&&!pkOnlyActive()){var _om0=$("oMcIn"),_of0=$("oFiIn"),_ci0=$("countIn");if(_om0&&_of0&&_ci0)_ci0.value=(Math.max(0,Math.min(60,+_om0.value||0)))+(Math.max(0,Math.min(60,+_of0.value||0)));}
  return {units:state.units.slice(),inds:state.inds.slice(),midCap:state.midCap,finalCap:state.finalCap,testSel:state.testSel?{unit:state.testSel.unit,test:state.testSel.test}:null,
    count:Math.max(1,Math.min(60,+$("countIn").value||10)),
    oMc:Math.max(0,Math.min(60,+tCtlVal("oMcIn",hidCtl.omc)||0)),
    oFi:Math.max(0,Math.min(60,+tCtlVal("oFiIn",hidCtl.ofi)||0)),
    oSplit:ONLINE_SPLIT,''',
    count=1)  # settings(): the online counts ride along, and the legacy count mirrors their total while the split is engaged
rep('''  p.set("count",s.count);p.set("order",s.order);''',
    '''  p.set("count",s.count);p.set("order",s.order);
  if(s.oSplit){p.set("omc",s.oMc);p.set("ofi",s.oFi);}''',
    count=1)  # settings URLs carry omc and ofi beside count while the split is engaged
rep('''  if(p.get("count"))$("countIn").value=p.get("count");''',
    '''  if(p.get("count"))$("countIn").value=p.get("count");
  if(p.get("omc")!==null||p.get("ofi")!==null){ONLINE_SPLIT=true;if(p.get("omc")!==null&&$("oMcIn"))$("oMcIn").value=p.get("omc");if(p.get("ofi")!==null&&$("oFiIn"))$("oFiIn").value=p.get("ofi");if($("countIn")&&$("oMcIn")&&$("oFiIn"))$("countIn").value=(Math.max(0,Math.min(60,+$("oMcIn").value||0)))+(Math.max(0,Math.min(60,+$("oFiIn").value||0)));}
  else if(p.get("count")!==null)ONLINE_SPLIT=false;''',
    count=1)  # applyURL: omc or ofi engages the split; count alone keeps the legacy draw
rep('''  if(retryWillSwitch())RETRY_AS_EACH=true;
  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));''',
    '''  if(retryWillSwitch())RETRY_AS_EACH=true;
  ONLINE_SPLIT=false;
  $("countIn").value=Math.min(15,Math.max(5,missed.length*2));''',
    count=1)  # the missed-questions retry keeps its own count: the split disengages for its draw
rep('''var lastSettings=null,onlineThin=false;''',
    '''var lastSettings=null,onlineThin=false,onlineNote=null,onlineEffUnits=null;''',
    count=1)  # online draw state: the shortfall note and the effective scope of the last online draw
rep('''function startOnline(){
  tRestoreTitle();''',
    '''/* Online two-count draw (builder restructure, Nov 20, 2026):
   the Practice online section deals its two counts separately,
   the sheet draw discipline carried online. The multiple
   choice part takes the entries that deal as multiple choice;
   the fill-in part takes the entries that deal as fill-in
   (numeric and text answers) plus the dual-form entries,
   stripped. While the dual-form toggle is off, dual-form
   entries serve the fill-in part only, never the multiple
   choice part, as the toggle has always meant. An entry dealt
   in the multiple choice part is never dealt again in the
   fill-in part. Each part honours the level mix on its own
   pool, and a part whose pool cannot supply its count in
   distinct questions deals what it holds and reports the
   shortfall (shortMc and shortFi), following the papers'
   short-flag pattern: the other part is never topped up to
   hide it. */
function drawOnlineSet(s,units,inds,cap){
  var mc=drawSet(units,inds,s.oMc,s.mix,s.order,cap,function(e){return probeType(e)==="mc"&&(!bimodalClass(e)||s.bimodal);});
  var usedMc={};mc.items.forEach(function(q){usedMc[q._entry.id]=1;});
  var fi=drawSet(units,inds,s.oFi,s.mix,s.order,cap,function(e){return !usedMc[e.id]&&(probeType(e)!=="mc"||!!bimodalClass(e));});
  function fixMc(q){var tries=0;while(q.type!=="mc"&&tries<40){var nq=q._entry.gen();nq._entry=q._entry;q=nq;tries++;}return q;}
  function fixFi(q){
    if(q.type==="mc"&&bimodalClass(q._entry))return stripQ(q);
    var tries=0;
    while(q.type==="mc"&&tries<40){var nq=q._entry.gen();nq._entry=q._entry;q=nq;if(q.type==="mc"&&bimodalClass(q._entry))return stripQ(q);tries++;}
    return q;
  }
  var mcItems=mc.items.map(fixMc),fiItems=fi.items.map(fixFi);
  var items=mcItems.concat(fiItems);
  if(s.order==="unit"){items.sort(function(a,b){return a._entry.unit-b._entry.unit;});}
  else{items=shuffle(items);}
  function distinct(list){var seen={};list.forEach(function(q){seen[q._entry.id]=1;});return Object.keys(seen).length;}
  var mcD=distinct(mcItems),fiD=distinct(fiItems);
  return {items:items,thin:mc.thin||fi.thin||items.length<(s.oMc+s.oFi),pool:mc.pool+fi.pool,shortMc:mcD<s.oMc,shortFi:fiD<s.oFi,mcDistinct:mcD,fiDistinct:fiD};
}
function startOnline(){
  tRestoreTitle();''',
    count=1)  # the online two-count draw, ahead of startOnline
rep('''  var res=withSeed(_sd,function(){return drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);});''',
    '''  var _osplit=s.oSplit&&!s.pkOnly;
  if(_osplit&&(s.oMc+s.oFi)<1){$("session").innerHTML='<div class="card"><p>'+L9("Set the Multiple choice and Fill-in counts to at least one question in total, then start again.","Règle les nombres de questions à choix multiple et à réponse courte à au moins une question au total, puis recommence.")+'</p></div>';return;}
  var _ou=s.units,_oi=s.inds,_ocap=s.finalCap?"final":s.midCap;
  if(_osplit&&oTestSel){
    if(oTestSel.kind==="preset"){var _pc=(window.__COURSE&&window.__COURSE.presets)?window.__COURSE.presets[oTestSel.which]:null;if(_pc){_ou=_pc.units.slice();_oi=[];_ocap=oTestSel.which==="final"?"final":(_pc.cap?true:false);}}
    else if(oTestSel.kind==="unit"){_ou=[oTestSel.unit];_oi=[];_ocap=false;}
    else if(oTestSel.kind==="test"){var _te=testMapList(window.__COURSE,oTestSel.unit,oTestSel.test);if(_te){_ou=[oTestSel.unit];_oi=_te.inds.slice();_ocap=false;}}
  }
  onlineEffUnits=_ou;onlineNote=null;
  var res=withSeed(_sd,function(){return _osplit?drawOnlineSet(s,_ou,_oi,_ocap):drawSet(s.units,s.inds,s.count,s.mix,s.order,s.finalCap?"final":s.midCap);});
  if(_osplit&&(res.shortMc||res.shortFi)){
    var _sp=[];
    if(res.shortMc)_sp.push(L9("only "+res.mcDistinct+" different multiple choice questions are available yet, of the "+s.oMc+" you asked for","seulement "+res.mcDistinct+" questions à choix multiple différentes sont disponibles pour le moment, sur les "+s.oMc+" demandées"));
    if(res.shortFi)_sp.push(L9("only "+res.fiDistinct+" different fill-in questions are available yet, of the "+s.oFi+" you asked for","seulement "+res.fiDistinct+" questions à réponse courte différentes sont disponibles pour le moment, sur les "+s.oFi+" demandées"));
    onlineNote=L9("Heads up: ","Attention : ")+_sp.join(L9(" and "," et "))+L9(", so this set repeats some question shapes with new numbers.",", alors cette série répète certaines formes de questions avec de nouveaux nombres.");
  }''',
    count=1)  # startOnline: the split draw, the tailored scope, and the honest shortfall note; the legacy line stands untouched for legacy draws
rep('''  if(!current.length){box.innerHTML='<div class="card"><p>'+(s.units.length?L9("No questions match that selection yet."''',
    '''  if(!current.length){box.innerHTML='<div class="card"><p>'+((onlineEffUnits||s.units).length?L9("No questions match that selection yet."''',
    count=1)  # the empty-set message reads the effective (possibly tailored) scope
rep('''(pkOnlyActive()?"":refPanelsHtml(s.units))''',
    '''(pkOnlyActive()?"":refPanelsHtml(onlineEffUnits||s.units))''',
    count=1)  # reference panels follow the effective scope of the set on screen
rep('''+(res.thin?'<p class="thinNote">'+L9("Heads up: the question bank is still thin for this selection, so this set repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette série répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n'y a pas encore assez de questions différentes pour la remplir.")+'</p>':"")''',
    '''+(onlineNote?'<p class="thinNote">'+onlineNote+'</p>':(res.thin?'<p class="thinNote">'+L9("Heads up: the question bank is still thin for this selection, so this set repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette série répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n'y a pas encore assez de questions différentes pour la remplir.")+'</p>':""))''',
    count=1)  # the specific shortfall note takes the thin note's place when a count ran dry
rep('''function tUnstripSlot(q){''',
    '''/* Dual-form select all (builder restructure, Nov 20, 2026):
   the Dual-form questions control at the Advanced tools door
   acts on a composed exam paper as a select all beside the
   per-question flips. Turning choices off moves every
   dual-form question in Section A into Section B in written
   form; turning them on returns every stripped dual-form
   question in Section B to Section A, through the same strip
   and unstrip primitives, at the same marks, as the
   per-question flip. The caller stands down exactly where the
   flip stands down. */
function tFlipAllBm(off){
  if(typeof examState==="undefined"||!examState||typeof T==="undefined"||!T)return;
  var ex=examState.ex,moved=false;
  if(off){
    for(var i=ex.srItems.length-1;i>=0;i--){
      var it=ex.srItems[i];
      if(!it.q||it.q.type!=="mc"||!bimodalClass(it.q._entry))continue;
      var sq=tStripSlot(it.q);if(sq===it.q)continue;
      ex.srItems.splice(i,1);
      ex.crItems.push({q:sq,marks:(typeof CR_MARKS!=="undefined"&&CR_MARKS[it.q._entry.id])||2});
      moved=true;
    }
  }else{
    for(var j=ex.crItems.length-1;j>=0;j--){
      var it2=ex.crItems[j];
      if(!it2.q||it2.q.type==="mc"||!bimodalClass(it2.q._entry))continue;
      var mq=tUnstripSlot(it2.q);if(!mq)continue;
      ex.crItems.splice(j,1);
      ex.srItems.push({q:mq,marks:1});
      moved=true;
    }
  }
  if(moved){T.edited=true;renderExam();}
}
function tUnstripSlot(q){''',
    count=1)  # tFlipAllBm: the select all behind the relocated dual-form control
rep('''  tPrintFreezeStart("exam");
  renderExam();
}
function renderExam(){''',
    '''  tPrintFreezeStart("exam");
  renderExam();
  var _sb=$("session");if(_sb)_sb.scrollIntoView({behavior:scrollBehavior()});
}
function renderExam(){''',
    count=1)  # composing a test or exam lands on the paper: the copy link step, previewing
rep('''    "Practice online":"Pratique en ligne",''',
    '''    "Practice online":"Pratique en ligne",
    "Fill-in":"Réponse courte",
    "Practise for a test (optional)":"Pratiquer pour un test (facultatif)",
    "Build a Practice Test":"Créer un test de pratique",
    "Build a Practice Sheet":"Créer une feuille d'entraînement",
    "Tests and exams are built from the scope at the top of the builder, or from a test you choose here.":"Les tests et les examens sont construits à partir de la sélection en haut du panneau, ou d'un test choisi ici.",''',
    count=1)  # French statics for the new sections and labels
rep('''state.testSel=null;tTestSelSync();readUnits();renderIndicators();updatePoolInfo();''',
    '''state.testSel=null;tTestSelSync();tMathTestSync();readUnits();renderIndicators();updatePoolInfo();''',
    count=1)  # unit changes re-sync the math test row
rep('''state.testSel=null;tTestSelSync();readInds();updatePoolInfo();''',
    '''state.testSel=null;tTestSelSync();tMathTestSync();readInds();updatePoolInfo();''',
    count=1)  # indicator changes re-sync the math test row
rep('''state.testSel=null;tTestSelSync();unitCheckboxes();renderIndicators();updatePoolInfo();''',
    '''state.testSel=null;tTestSelSync();tMathTestSync();unitCheckboxes();renderIndicators();updatePoolInfo();''',
    count=1)  # presets re-sync the math test row
rep('''$("faceStart").addEventListener("click",function(){if(!settings().units.length){var bb=$("builderBox");bb.open=true;return;}startOnline();});''',
    '''["oMcIn","oFiIn"].forEach(function(id){var el=$(id);if(el)el.addEventListener("input",function(){ONLINE_SPLIT=true;var ci=$("countIn"),a=$("oMcIn"),b=$("oFiIn");if(ci&&a&&b)ci.value=(Math.max(0,Math.min(60,+a.value||0)))+(Math.max(0,Math.min(60,+b.value||0)));refreshFace();});});
(function(){var bm=$("bmIn");if(!bm)return;bm.addEventListener("change",function(){
  /* The dual-form control at the Advanced tools door: on a
     composed exam paper the change is also the select all
     (tFlipAllBm), standing down exactly where the per-question
     flip stands down. Everywhere else it is the setting change
     it has always been, governing the next composition and
     what the teacher editors strip on add. */
  if(!TEACHER||typeof T==="undefined"||!T||T.view!=="exam"||typeof examState==="undefined"||!examState)return;
  if(typeof tFlipStandsDown==="function"&&tFlipStandsDown())return;
  tFlipAllBm(bm.value==="off");
});})();
/* Online test tailoring sync (builder restructure, Nov 20,
   2026): the Practice online section's own selector. Its
   options are the mid-course and final scopes, every unit, and
   (for a mapped course) the tests of the chosen unit. The
   choice lives in oTestSel and scopes one online set; the
   shared scope above is never touched, so the test and sheet
   sections keep working from it, and the section's counts
   still govern the tailored set's size and mix. */
function oTestSync(){
  var us=$("oTestUnitSel"),ns=$("oTestNumSel"),wrap=$("oTestNumWrap"),note=$("oTestNote");
  if(!us||!ns)return;
  var C=window.__COURSE;
  if(!us.options.length){
    var opts=['<option value="">'+L9("Use the scope above","Utiliser la sélection ci-dessus")+"</option>"];
    if(C&&C.presets&&C.presets.mid)opts.push('<option value="preset:mid">'+(C.presets.mid.faceLabel||C.presets.mid.label)+"</option>");
    if(C&&C.presets&&C.presets.final)opts.push('<option value="preset:final">'+(C.presets.final.faceLabel||C.presets.final.label)+"</option>");
    Object.keys(UNITS).map(Number).sort(function(a,b){return a-b;}).forEach(function(u){opts.push('<option value="unit:'+u+'">'+L9("Unit ","Unité ")+u+L9(": "," : ")+UNITS[u]+"</option>");});
    us.innerHTML=opts.join("");
  }
  us.value=oTestSel?(oTestSel.kind==="preset"?("preset:"+oTestSel.which):("unit:"+oTestSel.unit)):"";
  var showNum=false;
  if(oTestSel&&oTestSel.kind!=="preset"&&C&&C.testMap&&C.testMap[oTestSel.unit]){
    var list=C.testMap[oTestSel.unit]||[];
    ns.innerHTML='<option value="">'+L9("Whole unit","Unité entière")+"</option>"+list.map(function(t){return '<option value="'+t.test+'">'+testNameFor(t.test)+(t.label?L9(": "," : ")+t.label:"")+"</option>";}).join("");
    ns.value=oTestSel.kind==="test"?String(oTestSel.test):"";
    showNum=true;
  }
  if(wrap)wrap.hidden=!showNum;
  if(note){
    if(!oTestSel)note.textContent="";
    else if(oTestSel.kind==="preset"){var pc=C.presets[oTestSel.which];note.textContent=L9("Practice set for the ","Série de pratique pour la ")+(pc.faceLabel||pc.label)+L9(", built from the same scope the review covers.",", construite à partir de la même sélection que couvre la révision.");}
    else if(oTestSel.kind==="test")note.textContent=L9("Practice set for "+testScopeLabel(oTestSel)+", built from the same indicators that test covers.","Série de pratique pour "+testScopeLabel(oTestSel)+", construite à partir des mêmes notions que couvre ce test.");
    else note.textContent=L9("Practice set for ","Série de pratique pour ")+(UNITS[oTestSel.unit]||"")+L9(", using every indicator in the unit.",", avec toutes les notions de l'unité.");
  }
}
(function(){
  var us=$("oTestUnitSel"),ns=$("oTestNumSel");if(!us||!ns)return;
  us.addEventListener("change",function(){
    var v=us.value;
    if(!v)oTestSel=null;
    else if(v.indexOf("preset:")===0)oTestSel={kind:"preset",which:v.slice(7)};
    else oTestSel={kind:"unit",unit:+v.slice(5)};
    oTestSync();
  });
  ns.addEventListener("change",function(){
    if(!oTestSel||oTestSel.kind==="preset")return;
    var n=+ns.value;
    oTestSel=n?{kind:"test",unit:oTestSel.unit,test:n}:{kind:"unit",unit:oTestSel.unit};
    oTestSync();
  });
  oTestSync();
})();
/* Math unit test selection (builder restructure, Nov 20,
   2026): a mathematics course with no test map chooses its
   single test by unit alone, in the Build a Practice Test
   section. The choice drives the shared scope to exactly that
   unit, so Make a practice exam composes the unit test
   composition the app already builds. The row mirrors the
   shared scope the way the test row does: any later unit or
   indicator change quietly retires it. */
function tMathTestSync(){
  var row=$("mathTestRow");if(!row)return;
  var C=window.__COURSE;
  var isMath=!!(C&&(C.subject==="Mathematics"||C.subject==="Mathématiques"));
  if(!C||C.testMap||!isMath){row.hidden=true;return;}
  row.hidden=false;
  var sel=$("mathUnitSel");
  if(sel&&!sel.options.length){
    sel.innerHTML='<option value="">'+L9("Choose a unit","Choisis une unité")+"</option>"+Object.keys(UNITS).map(Number).sort(function(a,b){return a-b;}).map(function(u){return '<option value="'+u+'">'+L9("Unit ","Unité ")+u+L9(": "," : ")+UNITS[u]+"</option>";}).join("");
  }
  var whole=state.units.length===1&&!state.inds.length;
  if(sel)sel.value=whole?String(state.units[0]):"";
  var note=$("mathTestNote");
  if(note)note.textContent=whole?L9("Practice test for "+(UNITS[state.units[0]]||"")+", built from the whole unit.","Test de pratique pour "+(UNITS[state.units[0]]||"")+", construit à partir de toute l'unité."):"";
}
(function(){
  var sel=$("mathUnitSel");if(!sel)return;
  sel.addEventListener("change",function(){
    var u=+sel.value;if(!u)return;
    state.units=[u];state.inds=[];state.midCap=false;state.finalCap=false;hidCtl.pkOnly=false;hidCtl.pkGroups=null;state.testSel=null;
    unitCheckboxes();renderIndicators();tMathTestSync();updatePoolInfo();
  });
  tMathTestSync();
})();
$("faceStart").addEventListener("click",function(){if(!settings().units.length){var bb=$("builderBox");bb.open=true;return;}startOnline();});''',
    count=1)  # wiring: online count engagement, the dual-form select all, the online test selector, the math unit test row
rep('''unitCheckboxes();renderIndicators();updatePoolInfo();
if(advSetRestore()){''',
    '''unitCheckboxes();renderIndicators();updatePoolInfo();tMathTestSync();
if(advSetRestore()){''',
    count=1)  # boot: the math test row reflects a scope the URL carried

# ---------- Test plan: SR cap 18 and the single-indicator lift (Rulings 10 and 11, November 20, 2026) ----------
# Two changes to testPlanFor, both owner-ruled on the evening of
# November 20, 2026 after the Ruling 4 plan landed. Ruling 10: the
# selected response cap comes down from 24 to 18, so a mapped test
# models what can reasonably be completed in a class; a teacher who
# wants more coverage can add items in the paper editor. Plan totals
# become 22 (n = 2), 27 (n = 3) and 30 (n = 4 and wider), nothing
# above 30. Ruling 11: the eight single-indicator tests leave the
# exempt 14-mark formula and take the same shape as a two-indicator
# test, SR 10 and CR 12 for 22 marks; a teacher testing one outcome
# would not make the test worth 14 points, and both pools on those
# eight outcomes are deepened with slack in the same build (the
# bank tranche recorded in the build report addendum of
# November 21, 2026). Every reader of the plan reads plan.sr and
# plan.cr at run time, so the one function carries both changes.
rep('  /* Composition targets for one mapped test, re-baselined\n'
    '     November 20, 2026 under Ruling 4 of the evening rulings\n'
    '     (Test-Plan-Remeasure-2026-11-20.md; the plan-capped\n'
    '     combined rule of Test-Value-Target-Audit-2026-11-20.md,\n'
    '     with the written item cap at the owner amendment of 8):\n'
    '     for a test blueprinting n indicators with n at least 2,\n'
    '     SR = min(max(10, 5n), 6n, 24), dealt at per-entry\n'
    '     instance cap 2, and the written target is held at 12\n'
    '     marks with no step-down band. The written set is at\n'
    '     most 8 items per paper: written denominations are 2\n'
    '     marks or more, so a 12-mark target can never need more\n'
    '     than 6 items, and the re-measurement dealt at most 6\n'
    '     on every test. The eight single-indicator tests are\n'
    '     exempt and keep the earlier plan exactly (the branch\n'
    '     below): SR = min(max(10, 3n), 4n, 18) with the band\n'
    '     schedule (10 marks when SR is 8 or fewer, 8 when SR is\n'
    '     9 to 14, 6 when SR is 15 or more), which for n = 1\n'
    '     deals SR 4 and CR 10, the 14-mark ceiling the owner\n'
    '     decision of November 20, 2026 leaves those tests at,\n'
    '     with no folding, merging or whole-unit option. A\n'
    '     topic-split indicator counts once on each test that\n'
    '     takes a slice of it. Returns null when the course\n'
    '     maps no such test. */',
    '  /* Composition targets for one mapped test, re-baselined\n'
    '     November 21, 2026 under Rulings 10 and 11 of the\n'
    '     November 20, 2026 evening rulings: the selected\n'
    '     response cap comes down from 24 to 18, so the tests\n'
    '     model what can reasonably be completed in a class\n'
    '     (a teacher who wants more coverage can add items in\n'
    '     the paper editor), and the eight single-indicator\n'
    '     tests leave their 14-mark exemption. For a test\n'
    '     blueprinting n indicators with n at least 2,\n'
    '     SR = min(max(10, 5n), 6n, 18), dealt at per-entry\n'
    '     instance cap 2, and the written target is held at\n'
    '     12 marks with no step-down band; plan totals run\n'
    '     22 (n = 2), 27 (n = 3) and 30 (n = 4 and wider),\n'
    '     nothing above 30. The written set is at most 8\n'
    '     items per paper: written denominations are 2 marks\n'
    '     or more, so a 12-mark target can never need more\n'
    '     than 6 items. A single-indicator test (the branch\n'
    '     below) takes the same shape as a two-indicator\n'
    '     test, SR 10 and CR 12 for 22 marks: a teacher\n'
    '     testing one outcome would not make the test worth\n'
    '     14 points, and both pools on those eight outcomes\n'
    '     were deepened with slack in the same build so the\n'
    '     plan deals with room to spare. A topic-split\n'
    '     indicator counts once on each test that takes a\n'
    '     slice of it. Returns null when the course maps no\n'
    '     such test. */',
    count=1)  # testPlanFor comment: cap 18 and the single-indicator lift replace the Ruling 4 note
rep('  if(n===1){\n'
    '    var sr1=Math.min(Math.max(10,3*n),4*n,18);\n'
    '    return {sr:sr1,cr:sr1<=8?10:(sr1>=15?6:8),topics:e.topics||null};\n'
    '  }\n'
    '  var sr=Math.min(Math.max(10,5*n),6*n,24);\n'
    '  return {sr:sr,cr:12,topics:e.topics||null};',
    '  if(n===1){\n'
    '    return {sr:10,cr:12,topics:e.topics||null};\n'
    '  }\n'
    '  var sr=Math.min(Math.max(10,5*n),6*n,18);\n'
    '  return {sr:sr,cr:12,topics:e.topics||null};',
    count=1)  # testPlanFor body: SR cap 18; n = 1 takes SR 10, CR 12

# ---------- November 21, 2026 (Ruling 12): the at-least-once indicator floor ----------
# Both composers drew by level band across the whole selection with no
# per-indicator reservation, and the zero-coverage measurement of
# November 20, 2026 priced the result: about a third of feasible custom
# selections and 280 of 19,000 mapped-test papers left a selected or
# blueprinted indicator untouched. The floor reserves one slot per
# indicator before the band draw fills around it:
#   - drawSet gains an optional floorCodes argument and a reservation
#     pass on its main path. The floor set is the caller's codes, or
#     the selection, or the units' registered indicators when no
#     selection is given, restricted
#     to indicators with at least one entry in the draw's own pool:
#     an indicator with no entry in the active pool is excepted
#     silently, so the exception follows the pool and the current
#     settings (prior knowledge codes are floored only when the prior
#     knowledge switch lets their entries in). Reservations occupy
#     real slots and count toward their level bands' shares.
#   - drawOnlineSet and drawSheetSet coordinate the floor across
#     their two parts: the multiple choice part is offered the
#     indicators only it can cover first, the second part is offered
#     whatever the first part left uncovered.
#   - composeExam steers the written set in chooseCombo (an outcome
#     the selected-response section cannot reach must be carried by
#     the written set) and reserves selected-response items per part
#     in drawAll for the floored outcomes the written set does not
#     address, counting them against the part's band plan so section
#     counts and mark totals still land exactly. The fixed-shape
#     sibling branch (Mathematics 1202, 2202, 3202) is unchanged: its
#     papers carry exact level splits and fixed written shapes
#     against whole-unit blueprints larger than the paper, so a
#     whole-blueprint floor is arithmetically out of reach there.
rep('function drawSet(units,inds,n,mix,orderMode,cap,pred){',
    'function drawSet(units,inds,n,mix,orderMode,cap,pred,floorCodes){',
    count=1)  # drawSet: optional floor order from the split draws
# Context cap in the drawSet reuse loops (Dec 16, 2026, Jason's
# set-composition ruling): a registered story entry (CONTEXT manifest,
# isContextual beside bimodalClass in the composer) that is already in
# the set is removed from the reuse sources in both loops. Bare
# entries keep cycling with fresh numbers. If filtering empties the
# source, the loop breaks and the set deals short; the existing thin
# flag (items.length<nAsked) reports the shortfall. First-pass takes
# (floor reservations, level bands, loose backfill) already deal each
# entry at most once, so only the reuse loops need the guard.
rep('    var src=pref.length?pref:gens;\n'
    '    var ec={};chosen.forEach(function(e){ec[e.id]=(ec[e.id]||0)+1;});\n'
    '    var minUse=Math.min.apply(null,src.map(function(e){return ec[e.id]||0;}));',
    '    var src=pref.length?pref:gens;\n'
    '    var ec={};chosen.forEach(function(e){ec[e.id]=(ec[e.id]||0)+1;});\n'
    '    src=src.filter(function(e){return !(ec[e.id]&&typeof isContextual==="function"&&isContextual(e));});\n'
    '    if(!src.length)break;\n'
    '    var minUse=Math.min.apply(null,src.map(function(e){return ec[e.id]||0;}));',
    count=1)  # drawSet reuse loop 1: story entries are not reuse sources
rep('    var ec2={};chosen.forEach(function(e){ec2[e.id]=(ec2[e.id]||0)+1;});\n'
    '    var minUse2=Math.min.apply(null,src.map(function(e){return ec2[e.id]||0;}));',
    '    var ec2={};chosen.forEach(function(e){ec2[e.id]=(ec2[e.id]||0)+1;});\n'
    '    src=src.filter(function(e){return !(ec2[e.id]&&typeof isContextual==="function"&&isContextual(e));});\n'
    '    if(!src.length)break;\n'
    '    var minUse2=Math.min.apply(null,src.map(function(e){return ec2[e.id]||0;}));',
    count=1)  # drawSet reuse loop 2: story entries are not reuse sources
rep('  var pool=poolFor(units,inds,cap,pred);\n'
    '  if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n'
    '  if(!pool.length||n<1)return{items:[],short:0,pool:0,thin:false};\n'
    '  var targets=levelTargets(n,mix);var chosen=[],used={};',
    '  var pool=poolFor(units,inds,cap,pred);\n'
    '  if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n'
    '  if(!pool.length||n<1)return{items:[],short:0,pool:0,thin:false};\n'
    '  var targets=levelTargets(n,mix);var chosen=[],used={};\n'
    '  /* At-least-once indicator floor (Ruling 12, November 21, 2026).\n'
    '     Before the level bands fill the set, one slot is reserved\n'
    '     for every selected indicator that has at least one entry in\n'
    '     this draw pool: an indicator with no entry in the active\n'
    '     pool is excepted silently, so the floor follows the pool\n'
    '     and the current settings (a prior knowledge code is floored\n'
    '     only when the prior knowledge switch lets its entries into\n'
    '     the pool). A reservation is a real entry in the set: it\n'
    '     occupies its slot in the count and counts toward its level\n'
    '     band share, the band targets being reduced by what the\n'
    '     reservations dealt, so the set still deals exactly n. The\n'
    '     order is the caller list when one is passed (the split\n'
    '     draws coordinate their two parts that way); otherwise the\n'
    '     selection, or the units registered indicators when no\n'
    '     selection is given (falling back to every indicator the\n'
    '     pool carries), in seeded shuffle order. A reservation\n'
    '     prefers the entry covering the most still-uncovered floor\n'
    '     indicators, and among those the entry whose level band\n'
    '     still owes the most of its target, so reservations sit in\n'
    '     the bands that can absorb them; one multi-indicator entry\n'
    '     can satisfy several reservations at once. */\n'
    '  var floorWant;\n'
    '  if(floorCodes)floorWant=floorCodes.slice();\n'
    '  else if(inds&&inds.length)floorWant=inds.slice();\n'
    '  else{floorWant=[];var regDW=(typeof window!=="undefined"&&window.__COURSE&&window.__COURSE.unitInd)||null;\n'
    '    if(regDW)units.forEach(function(u){(regDW[u]||[]).forEach(function(c){if(floorWant.indexOf(c)<0)floorWant.push(c);});});\n'
    '    if(!floorWant.length){var seenFW={};pool.forEach(function(e){e.indicators.forEach(function(c){if(!seenFW[c]){seenFW[c]=1;floorWant.push(c);}});});}}\n'
    '  var inPoolF={};pool.forEach(function(e){e.indicators.forEach(function(c){inPoolF[c]=1;});});\n'
    '  floorWant=floorWant.filter(function(c){return inPoolF[c];});\n'
    '  var orderF=floorCodes?floorWant:shuffle(floorWant);\n'
    '  var coveredF={};\n'
    '  var resByLF=[0,0,0];\n'
    '  for(var fi2=0;fi2<orderF.length&&chosen.length<n;fi2++){\n'
    '    var codeF=orderF[fi2];\n'
    '    if(coveredF[codeF])continue;\n'
    '    var bestCovF=-1,bestRoomF=-999,topF=[];\n'
    '    pool.forEach(function(e){\n'
    '      if(used[e.id]||e.indicators.indexOf(codeF)<0)return;\n'
    '      var kF=0;e.indicators.forEach(function(c){if(!coveredF[c]&&floorWant.indexOf(c)>=0)kF++;});\n'
    '      var roomF=targets[e.level-1]-resByLF[e.level-1];\n'
    '      if(kF>bestCovF||(kF===bestCovF&&roomF>bestRoomF)){bestCovF=kF;bestRoomF=roomF;topF=[e];}\n'
    '      else if(kF===bestCovF&&roomF===bestRoomF)topF.push(e);\n'
    '    });\n'
    '    if(!topF.length)continue;\n'
    '    var pickFE=pick(topF);\n'
    '    chosen.push(pickFE);used[pickFE.id]=1;resByLF[pickFE.level-1]++;\n'
    '    pickFE.indicators.forEach(function(c){coveredF[c]=1;});\n'
    '  }\n'
    '  if(chosen.length){\n'
    '    for(var rLF=0;rLF<3;rLF++)targets[rLF]=Math.max(0,targets[rLF]-resByLF[rLF]);\n'
    '    var tSumF=targets[0]+targets[1]+targets[2],tWantF=n-chosen.length;\n'
    '    while(tSumF>tWantF){var bigLF=0;for(var bLF=1;bLF<3;bLF++)if(targets[bLF]>targets[bigLF])bigLF=bLF;if(targets[bigLF]<=0)break;targets[bigLF]--;tSumF--;}\n'
    '    while(tSumF<tWantF){targets[1]++;tSumF++;}\n'
    '  }',
    count=1)  # drawSet: the reservation pass ahead of the band draw
rep('function drawOnlineSet(s,units,inds,cap){\n'
    '  var mc=drawSet(units,inds,s.oMc,s.mix,s.order,cap,function(e){return probeType(e)==="mc"&&(!bimodalClass(e)||s.bimodal);});\n'
    '  var usedMc={};mc.items.forEach(function(q){usedMc[q._entry.id]=1;});\n'
    '  var fi=drawSet(units,inds,s.oFi,s.mix,s.order,cap,function(e){return !usedMc[e.id]&&(probeType(e)!=="mc"||!!bimodalClass(e));});',
    'function drawOnlineSet(s,units,inds,cap){\n'
    '  /* Floor coordination for the two-count split (Ruling 12,\n'
    '     November 21, 2026): the set floor is the selected\n'
    '     indicators with entries in the union of the two parts\n'
    '     pools under the current settings. The multiple choice part\n'
    '     is offered the indicators only it can cover first, then\n'
    '     the rest; the fill-in part is offered whatever the first\n'
    '     part left uncovered. Each part reserves inside its own\n'
    '     count, so both counts stand exactly. */\n'
    '  var mcPredS=function(e){return probeType(e)==="mc"&&(!bimodalClass(e)||s.bimodal);};\n'
    '  var fiBaseS=function(e){return probeType(e)!=="mc"||!!bimodalClass(e);};\n'
    '  var uPoolS=poolFor(units,inds,cap);\n'
    '  if(typeof pkIncluded==="function"&&!pkIncluded())uPoolS=uPoolS.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n'
    '  var allowS=null;\n'
    '  if(!inds||!inds.length){var regOS=(typeof window!=="undefined"&&window.__COURSE&&window.__COURSE.unitInd)||null;\n'
    '    if(regOS){allowS={};units.forEach(function(u){(regOS[u]||[]).forEach(function(c){allowS[c]=1;});});}}\n'
    '  var fCodesS=[],fSeenS={};\n'
    '  uPoolS.forEach(function(e){e.indicators.forEach(function(c){if(!fSeenS[c]&&(!allowS||allowS[c])&&(!inds||!inds.length||inds.indexOf(c)>=0)){fSeenS[c]=1;fCodesS.push(c);}});});\n'
    '  var mcOnlyS=[],restS=[];\n'
    '  fCodesS.forEach(function(c){\n'
    '    var inMcS=uPoolS.some(function(e){return e.indicators.indexOf(c)>=0&&mcPredS(e);});\n'
    '    var inFiS=uPoolS.some(function(e){return e.indicators.indexOf(c)>=0&&fiBaseS(e);});\n'
    '    if(inMcS&&!inFiS)mcOnlyS.push(c);else if(inMcS||inFiS)restS.push(c);\n'
    '  });\n'
    '  var mcFloorS=shuffle(mcOnlyS).concat(shuffle(restS));\n'
    '  var mc=drawSet(units,inds,s.oMc,s.mix,s.order,cap,mcPredS,mcFloorS);\n'
    '  var usedMc={};mc.items.forEach(function(q){usedMc[q._entry.id]=1;});\n'
    '  var covMcS={};mc.items.forEach(function(q){q._entry.indicators.forEach(function(c){covMcS[c]=1;});});\n'
    '  var fiFloorS=fCodesS.filter(function(c){return !covMcS[c];});\n'
    '  var fi=drawSet(units,inds,s.oFi,s.mix,s.order,cap,function(e){return !usedMc[e.id]&&fiBaseS(e);},fiFloorS);',
    count=1)  # drawOnlineSet: floor coordination across the two counts

rep('function drawSheetSet(s){\n'
    '  var mc=drawSet(s.units,s.inds,s.mcCount,s.mix,s.order,s.finalCap?"final":s.midCap,function(e){return probeType(e)==="mc"&&(!bimodalClass(e)||s.bimodal);});\n'
    '  var nc=drawSet(s.units,s.inds,s.ncCount,s.mix,s.order,s.finalCap?"final":s.midCap,function(e){return probeType(e)!=="mc"||(!s.bimodal&&!!bimodalClass(e));});',
    'function drawSheetSet(s){\n'
    '  /* Floor coordination for the sheet two parts (Ruling 12,\n'
    '     November 21, 2026): as in the online split, the multiple\n'
    '     choice part is offered the indicators only it can cover\n'
    '     first, and the written part is offered whatever the first\n'
    '     part left uncovered, each part reserving inside its own\n'
    '     count. */\n'
    '  var capSh=s.finalCap?"final":s.midCap;\n'
    '  var mcPredH=function(e){return probeType(e)==="mc"&&(!bimodalClass(e)||s.bimodal);};\n'
    '  var ncBaseH=function(e){return probeType(e)!=="mc"||(!s.bimodal&&!!bimodalClass(e));};\n'
    '  var uPoolH=poolFor(s.units,s.inds,capSh);\n'
    '  if(typeof pkIncluded==="function"&&!pkIncluded())uPoolH=uPoolH.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n'
    '  var allowH=null;\n'
    '  if(!s.inds||!s.inds.length){var regOH=(typeof window!=="undefined"&&window.__COURSE&&window.__COURSE.unitInd)||null;\n'
    '    if(regOH){allowH={};s.units.forEach(function(u){(regOH[u]||[]).forEach(function(c){allowH[c]=1;});});}}\n'
    '  var fCodesH=[],fSeenH={};\n'
    '  uPoolH.forEach(function(e){e.indicators.forEach(function(c){if(!fSeenH[c]&&(!allowH||allowH[c])&&(!s.inds||!s.inds.length||s.inds.indexOf(c)>=0)){fSeenH[c]=1;fCodesH.push(c);}});});\n'
    '  var mcOnlyH=[],restH=[];\n'
    '  fCodesH.forEach(function(c){\n'
    '    var inMcH=uPoolH.some(function(e){return e.indicators.indexOf(c)>=0&&mcPredH(e);});\n'
    '    var inNcH=uPoolH.some(function(e){return e.indicators.indexOf(c)>=0&&ncBaseH(e);});\n'
    '    if(inMcH&&!inNcH)mcOnlyH.push(c);else if(inMcH||inNcH)restH.push(c);\n'
    '  });\n'
    '  var mcFloorH=shuffle(mcOnlyH).concat(shuffle(restH));\n'
    '  var mc=drawSet(s.units,s.inds,s.mcCount,s.mix,s.order,capSh,mcPredH,mcFloorH);\n'
    '  var covMcH={};mc.items.forEach(function(q){q._entry.indicators.forEach(function(c){covMcH[c]=1;});});\n'
    '  var ncFloorH=fCodesH.filter(function(c){return !covMcH[c];});\n'
    '  var nc=drawSet(s.units,s.inds,s.ncCount,s.mix,s.order,capSh,ncBaseH,ncFloorH);',
    count=1)  # drawSheetSet: floor coordination across the two parts
rep('  function chooseCombo(){\n'
    '    var optLists=parts.map(crOptions);\n'
    '    var combos=[[]];\n'
    '    optLists.forEach(function(list){\n'
    '      var next=[];\n'
    '      combos.forEach(function(c){list.forEach(function(o){next.push(c.concat([o]));});});\n'
    '      combos=next.length>512?shuffle(next).slice(0,512):next;\n'
    '    });\n'
    '    var bestC=null;\n'
    '    combos.forEach(function(opts){\n'
    '      var pl=planFor(opts);\n'
    '      if(!bestC||pl.dev<bestC.dev)bestC={opts:opts,plans:pl.plans,dev:pl.dev,scopeDev:pl.scopeDev};\n'
    '    });\n'
    '    return bestC;\n'
    '  }',
    '  /* Floor reachability per part (Ruling 12, November 21, 2026):\n'
    '     for every blueprinted outcome with entries in the part\n'
    '     pool, the selected-response entries that could carry it.\n'
    '     The blueprint is the caller indicator list, or, with no\n'
    '     list, the part units registered outcomes, falling back to\n'
    '     every code the pool carries: a code an entry happens to\n'
    '     carry outside the registry does not consume reservations.\n'
    '     An outcome with no entry in the pool is excepted silently.\n'
    '     chooseCombo nets the written set claims out of this list\n'
    '     per combo: an outcome the selected-response section cannot\n'
    '     reach, because the written set claimed every entry that\n'
    '     carries it or because it has no selected-response entry at\n'
    '     all, must be carried by the written set itself. */\n'
    '  var bmOffFl=!testScope&&(typeof BIMODAL_OFF!=="undefined"&&!!BIMODAL_OFF);\n'
    '  var floorReach=parts.map(function(part){\n'
    '    var ppoolF=pool.filter(function(e){return part.units.indexOf(e.unit)>=0;});\n'
    '    var poolCodesF={};ppoolF.forEach(function(e){e.indicators.forEach(function(c){poolCodesF[c]=1;});});\n'
    '    var wantFl=(inds&&inds.length)?inds.slice():[];\n'
    '    if(!wantFl.length){var regCF=(typeof window!=="undefined"&&window.__COURSE&&window.__COURSE.unitInd)||null;\n'
    '      if(regCF)part.units.forEach(function(u){(regCF[u]||[]).forEach(function(c){if(wantFl.indexOf(c)<0)wantFl.push(c);});});\n'
    '      if(!wantFl.length)wantFl=Object.keys(poolCodesF);}\n'
    '    var reachF={};\n'
    '    wantFl.forEach(function(c){\n'
    '      if(!poolCodesF[c]||reachF[c])return;\n'
    '      reachF[c]=ppoolF.filter(function(e){return e.indicators.indexOf(c)>=0&&probeType(e)==="mc"&&(!bmOffFl||!bimodalClass(e));}).map(function(e){return e.id;});\n'
    '    });\n'
    '    return reachF;\n'
    '  });\n'
    '  var idLevelOfFl={};\n'
    '  pool.forEach(function(e){idLevelOfFl[e.id]=e.level;});\n'
    '  function chooseCombo(){\n'
    '    var optLists=parts.map(crOptions);\n'
    '    var combos=[[]];\n'
    '    optLists.forEach(function(list){\n'
    '      var next=[];\n'
    '      combos.forEach(function(c){list.forEach(function(o){next.push(c.concat([o]));});});\n'
    '      combos=next.length>512?shuffle(next).slice(0,512):next;\n'
    '    });\n'
    '    var bestC=null;\n'
    '    combos.forEach(function(opts){\n'
    '      var pl=planFor(opts);\n'
    '      var dev=pl.dev;\n'
    '      /* Floor steering: a combo whose written set leaves a\n'
    '         written-only outcome uncovered scores 1000 per such\n'
    '         outcome, so a covering combo wins whenever the option\n'
    '         lists hold one. When no combo covers, the penalty is\n'
    '         uniform across combos and the level plan decides. */\n'
    '      opts.forEach(function(o,pi){\n'
    '        var reachF=floorReach[pi];\n'
    '        var claimedF={},covF={};\n'
    '        o.items.forEach(function(x){claimedF[x.e.id]=1;x.e.indicators.forEach(function(c){covF[c]=1;});});\n'
    '        Object.keys(reachF).forEach(function(c){\n'
    '          if(covF[c])return;\n'
    '          var idsF=reachF[c];\n'
    '          for(var iF=0;iF<idsF.length;iF++)if(!claimedF[idsF[iF]])return;\n'
    '          dev+=1000;\n'
    '        });\n'
    '      });\n'
    '      if(!bestC||dev<bestC.dev)bestC={opts:opts,plans:pl.plans,dev:dev,scopeDev:pl.scopeDev};\n'
    '    });\n'
    '    return bestC;\n'
    '  }',
    count=1)  # composeExam: floor reachability and written-set steering
rep('      opts.forEach(function(o,pi){\n'
    '        var reachF=floorReach[pi];\n'
    '        var claimedF={},covF={};\n'
    '        o.items.forEach(function(x){claimedF[x.e.id]=1;x.e.indicators.forEach(function(c){covF[c]=1;});});\n'
    '        Object.keys(reachF).forEach(function(c){\n'
    '          if(covF[c])return;\n'
    '          var idsF=reachF[c];\n'
    '          for(var iF=0;iF<idsF.length;iF++)if(!claimedF[idsF[iF]])return;\n'
    '          dev+=1000;\n'
    '        });\n'
    '      });',
    '      opts.forEach(function(o,pi){\n'
    '        var reachF=floorReach[pi];\n'
    '        var claimedF={},covF={};\n'
    '        o.items.forEach(function(x){claimedF[x.e.id]=1;x.e.indicators.forEach(function(c){covF[c]=1;});});\n'
    '        Object.keys(reachF).forEach(function(c){\n'
    '          if(covF[c])return;\n'
    '          var idsF=reachF[c];\n'
    '          for(var iF=0;iF<idsF.length;iF++)if(!claimedF[idsF[iF]])return;\n'
    '          dev+=1000;\n'
    '        });\n'
    '        /* Level-fit steering: an outcome the written set\n'
    '           does not cover whose reachable selected-response\n'
    '           entries sit at a single level forces a reservation\n'
    '           at that level. Where the count of such forced\n'
    '           outcomes at a level exceeds the part plan room\n'
    '           there, the overflow displaces the plan by about a\n'
    '           mark per outcome, so the combo scores 3 per\n'
    '           overflow outcome and a combo whose plan leaves\n'
    '           room at the forced levels wins when one exists.\n'
    '           Where every combo overflows, the term is uniform\n'
    '           and the level plan decides as before. */\n'
    '        var forcedF=[0,0,0];\n'
    '        Object.keys(reachF).forEach(function(c){\n'
    '          if(covF[c])return;\n'
    '          var lvF={};\n'
    '          reachF[c].forEach(function(id){if(!claimedF[id]&&idLevelOfFl[id])lvF[idLevelOfFl[id]]=1;});\n'
    '          var ksF=Object.keys(lvF);\n'
    '          if(ksF.length===1)forcedF[+ksF[0]-1]++;\n'
    '        });\n'
    '        for(var lF=0;lF<3;lF++){var overF=forcedF[lF]-(pl.plans[pi][lF]||0);if(overF>0)dev+=3*overF;}\n'
    '      });',
    count=1)  # composeExam: level-fit steering for forced reservations
rep('      var miss=0;for(var L=1;L<=3;L++){miss+=takeSR(L,plan[L-1]);}',
    '      /* Floor reservations (Ruling 12, November 21, 2026): one\n'
    '         selected-response item for every floored outcome of\n'
    '         this part that the chosen written set does not already\n'
    '         address and the selected-response pool can still serve,\n'
    '         most constrained outcome first in a part that can\n'
    '         cover its outcomes (fewest level options, then\n'
    '         scarcest; in a part that cannot, seeded shuffle\n'
    '         order; see the bound-part note below). Among an\n'
    '         outcome\n'
    '         entries, the reservation prefers the level band that\n'
    '         still owes the most of its plan share. Reservations\n'
    '         deal in two passes, plan-fitting first and then a\n'
    '         coverage pass where the part can cover its outcomes;\n'
    '         the note at the reservation loop gives the full rule.\n'
    '         A reservation deals under the same discipline as the\n'
    '         band draw (a fresh canonical\n'
    '         question, the per-indicator cap, the test-scope claim\n'
    '         exclusion) and counts toward its level band share: the\n'
    '         band plan is reduced by what the reservations dealt, so\n'
    '         the part still deals exactly its selected-response\n'
    '         count. Outcomes the written set addresses need no\n'
    '         reservation; outcomes with no reachable entry are left\n'
    '         to the written set, which chooseCombo steered to carry\n'
    '         them. */\n'
    '      var coveredFl={};\n'
    '      combo.opts[pi].items.forEach(function(x){x.e.indicators.forEach(function(c){coveredFl[c]=1;});});\n'
    '      var floorListFl=Object.keys(floorReach[pi]).filter(function(c){return !coveredFl[c];}).map(function(c){\n'
    '        var lvFl={};ppool.forEach(function(e){if(e.indicators.indexOf(c)>=0&&probeType(e)==="mc")lvFl[e.level]=1;});\n'
    '        return {c:c,k:floorReach[pi][c].filter(function(id){return !claimedCR[id];}).length,lv:Object.keys(lvFl).length};\n'
    '      }).filter(function(o){return o.k>0;}).sort(function(a,b){return a.lv-b.lv||a.k-b.k||(a.c<b.c?-1:1);});\n'
    '      var resByLFl=[0,0,0],resTotFl=0;\n'
    '      /* Reservations deal in two passes. The first pass is\n'
    '         plan-fitting: a reservation is dealt only at a level\n'
    '         whose band plan still has room, so the part keeps its\n'
    '         planned level shape and the band adjustment below\n'
    '         stays a pure subtraction. The second pass runs only\n'
    '         in a part that can cover its outcomes (its floored\n'
    '         outcomes do not outnumber its selected-response\n'
    '         slots): outcomes the first pass could not fit, because\n'
    '         their entries sit at levels the plan had already\n'
    '         filled, are dealt at any level, so coverage is not\n'
    '         traded away for shape where coverage is achievable.\n'
    '         In a part that cannot cover its outcomes, the band\n'
    '         draw, not an off-plan reservation, fills the slots\n'
    '         the first pass leaves, and the outcomes are taken in\n'
    '         seeded shuffle order rather than most constrained\n'
    '         first, so\n'
    '         the slots the part does have sample the whole\n'
    '         blueprint instead of clustering on its scarcest\n'
    '         outcomes. In a part that can cover its outcomes, the\n'
    '         order is most constrained first in both passes\n'
    '         (fewest level options, then scarcest). */\n'
    '      var boundFl=floorListFl.length>part.sr;\n'
    '      if(boundFl)floorListFl=shuffle(floorListFl);\n'
    '      function reserveSRFl(code,fitOnly){\n'
    '        var cands=ppool.filter(function(e){return e.indicators.indexOf(code)>=0&&probeType(e)==="mc"&&(!bmSRoff||!bimodalClass(e))&&(!testScope||!claimedCR[e.id])&&indRoom(part,e)&&(!fitOnly||resByLFl[e.level-1]<plan[e.level-1]);});\n'
    '        var tried={},guard=0;\n'
    '        while(guard++<600&&cands.length){\n'
    '          cands=cands.filter(function(e){return indRoom(part,e);});\n'
    '          if(!cands.length)return false;\n'
    '          var bestRoomR=null;\n'
    '          for(var rI=0;rI<cands.length;rI++){var rmR=plan[cands[rI].level-1]-resByLFl[cands[rI].level-1];if(bestRoomR===null||rmR>bestRoomR)bestRoomR=rmR;}\n'
    '          var tierR=cands.filter(function(e){return plan[e.level-1]-resByLFl[e.level-1]===bestRoomR;});\n'
    '          var eR=pickFresh(tierR,tried);tried[eR.id]=(tried[eR.id]||0)+1;\n'
    '          var q=genFrom(eR);var cn=canonQ(q);\n'
    '          if(q.type!=="mc"||seen[cn])continue;\n'
    '          seen[cn]=1;srItems.push({q:q,marks:1});indTake(eR);noteDealt(eR);\n'
    '          eR.indicators.forEach(function(cc){coveredFl[cc]=1;});\n'
    '          resByLFl[eR.level-1]++;resTotFl++;\n'
    '          return true;\n'
    '        }\n'
    '        return false;\n'
    '      }\n'
    '      for(var fi4=0;fi4<floorListFl.length&&resTotFl<part.sr;fi4++){if(!coveredFl[floorListFl[fi4].c])reserveSRFl(floorListFl[fi4].c,true);}\n'
    '      if(!boundFl)for(var fi5=0;fi5<floorListFl.length&&resTotFl<part.sr;fi5++){if(!coveredFl[floorListFl[fi5].c])reserveSRFl(floorListFl[fi5].c,false);}\n'
    '      if(resTotFl){\n'
    '        plan=plan.slice();\n'
    '        for(var pLF=0;pLF<3;pLF++)plan[pLF]=Math.max(0,plan[pLF]-resByLFl[pLF]);\n'
    '        var pSumFl=plan[0]+plan[1]+plan[2],pWantFl=part.sr-resTotFl;\n'
    '        while(pSumFl>pWantFl){var bLF2=0;for(var bF2=1;bF2<3;bF2++)if(plan[bF2]>plan[bLF2])bLF2=bF2;if(plan[bLF2]<=0)break;plan[bLF2]--;pSumFl--;}\n'
    '        while(pSumFl<pWantFl){plan[1]++;pSumFl++;}\n'
    '      }\n'
    '      var miss=0;for(var L=1;L<=3;L++){miss+=takeSR(L,plan[L-1]);}',
    count=1)  # composeExam drawAll: the per-part reservation ahead of the band draw

# ---------- Online Test field hidden guard (owner report, November 21, 2026) ----------
# In Practice online, the Test dropdown's label (#oTestNumWrap)
# carries the hidden attribute, and oTestSync sets wrap.hidden
# correctly: the row shows only when the chosen unit has a testMap
# entry. But the label is an .adv label, and the author rule
# .adv label{display:flex} overrides the UA stylesheet's
# [hidden]{display:none}, so the row rendered on every course with
# no test map, its dropdown empty (seen live in Math 3200, Nov 21,
# 2026). Restore the attribute's force for this row, following the
# #pkInRow[hidden] and .presetrow[hidden] guards above.
rep('  .adv label{font-size:.85rem;display:flex;flex-direction:column;gap:4px;}\n'
    '  .adv label.chk{flex-direction:row;align-items:center;gap:6px;}',
    '  .adv label{font-size:.85rem;display:flex;flex-direction:column;gap:4px;}\n'
    '  .adv label.chk{flex-direction:row;align-items:center;gap:6px;}\n'
    '  #oTestNumWrap[hidden]{display:none;}', count=1)  # Test row hidden guard

# ---------- Resume: the dealt online set rides the save (owner direction, November 21, 2026) ----------
# Jason's approval, Nov 21, 2026 ("I like it - let's do it"): the
# interrupted-set resume stored answers but not questions, so the
# Resume offer could only appear when the identical set was drawn
# again, which holds for seeded and shared sets and effectively
# never for an unseeded random set, the bell-rings case the
# feature exists for. The online save now carries the dealt set
# itself, serialized with advQSer the way the exam save and the
# Advanced tools capture already serialize questions, and it is
# written when the set is dealt, before any answer is entered;
# the interaction saves keep refreshing the answers and states in
# the same save. On return, resumeBootCheck rebuild-validates the
# stored set against the current bank before offering: every
# entry must still exist and every dealt question must
# reconstruct, or the save is dropped silently and the visit
# behaves as if there were no save. The offer itself is unchanged
# in kind: a banner, never an automatic restore; Resume rebuilds
# the exact set verbatim (resumeRebuildOnline, modelled on the
# Advanced tools online restore) and puts the saved answers and
# states back through the existing apply path. Seeded and shared
# sets keep the redraw offer exactly as before, and the exam save
# is untouched. Two recorded choices: if writing the full save
# fails because device storage is full, the save falls back to
# the signature-only form (no stored set) and keeps the redraw
# offer; and the boot validation never runs against an unloaded
# bank, so a bank that failed to load cannot drop a save.
rep('   expire after RESUME_TTL_DAYS days. The sheet view is an output\n'
    '   surface, not an answering surface, and is not covered. */',
    '   expire after RESUME_TTL_DAYS days. The sheet view is an output\n'
    '   surface, not an answering surface, and is not covered.\n'
    '   Stored set (Nov 21, 2026): the online save also carries the\n'
    '   dealt set itself, serialized the way the exam save and the\n'
    '   Advanced tools capture serialize questions, and it is written\n'
    '   when the set is dealt, before any answer is entered. An\n'
    '   unseeded set never redraws identically, so the signature offer\n'
    '   above could never reach the student it was designed for (the\n'
    '   bell-rings case, usually on a phone); the stored set can. On\n'
    '   return, before anything is drawn, the stored set is rebuilt\n'
    '   against the current bank: if every entry still exists and\n'
    '   every dealt question is reconstructed, the banner offers that\n'
    '   exact set at boot, and Resume rebuilds it verbatim with the\n'
    '   saved answers and states in place. If any entry no longer\n'
    '   builds, the save is dropped silently and the visit behaves as\n'
    '   if there were no save. A save whose set could not be stored\n'
    '   (the device storage was full) keeps the signature-only form\n'
    '   and the redraw offer above. */', count=1)  # resume header: the stored set
rep('      var st=resumeCaptureState();\n'
    '      if(!resumeHasProgress(st)){try{store.removeItem(RESUME_KEY);}catch(e){}return;}\n'
    '      var sig=resumeSig("online",current);_resumeLiveSig=sig;\n'
    '      store.setItem(RESUME_KEY,JSON.stringify({v:1,view:"online",ts:Date.now(),sig:sig,body:{state:st,checked:checkedCount,correct:correctCount,results:setResults,help:helpUsed,checkMode:checkMode,endGraded:!!endGraded,nohint:NO_HINT?1:0,noex:NO_EX?1:0}}));',
    '      var st=resumeCaptureState();\n'
    '      var sig=resumeSig("online",current);_resumeLiveSig=sig;\n'
    '      var body={items:current.map(advQSer),state:st,checked:checkedCount,correct:correctCount,results:setResults,help:helpUsed,checkMode:checkMode,endGraded:!!endGraded,nohint:NO_HINT?1:0,noex:NO_EX?1:0,seed:sessionSeed||"",s:lastSettings,thin:!!onlineThin};\n'
    '      try{store.setItem(RESUME_KEY,JSON.stringify({v:1,view:"online",ts:Date.now(),sig:sig,body:body}));}\n'
    '      catch(e2){delete body.items;try{store.setItem(RESUME_KEY,JSON.stringify({v:1,view:"online",ts:Date.now(),sig:sig,body:body}));}catch(e3){}}',
    count=1)  # resumeSaveNow: the dealt set is saved at deal time, progress or not
rep('  }else{\n'
    '    lead=L9("You started this set earlier on this device, and your answers are saved.","Tu as commencé cette série plus tôt sur cet appareil, et tes réponses sont enregistrées.");\n'
    '    detail=L9("Resume puts your saved answers back in place. Start fresh clears the saved work.","Reprendre remet tes réponses enregistrées en place. Recommencer efface le travail enregistré.");\n'
    '  }',
    '  }else if(mode==="onlineBoot"){\n'
    '    if(resumeHasProgress((save.body||{}).state||[])){\n'
    '      lead=L9("You started this set earlier on this device, and your answers are saved.","Tu as commencé cette série plus tôt sur cet appareil, et tes réponses sont enregistrées.");\n'
    '      detail=L9("Resume brings back the same set with your answers in place. Start fresh clears the saved work.","Reprendre ramène la même série avec tes réponses en place. Recommencer efface le travail enregistré.");\n'
    '    }else{\n'
    '      lead=L9("You started this set earlier on this device, and it is saved.","Tu as commencé cette série plus tôt sur cet appareil, et elle est enregistrée.");\n'
    '      detail=L9("Resume brings back the same set. Start fresh clears the saved set.","Reprendre ramène la même série. Recommencer efface la série enregistrée.");\n'
    '    }\n'
    '  }else{\n'
    '    lead=L9("You started this set earlier on this device, and your answers are saved.","Tu as commencé cette série plus tôt sur cet appareil, et tes réponses sont enregistrées.");\n'
    '    detail=L9("Resume puts your saved answers back in place. Start fresh clears the saved work.","Reprendre remet tes réponses enregistrées en place. Recommencer efface le travail enregistré.");\n'
    '  }', count=1)  # resumeShowBanner: boot-offer wording for the stored set
rep('    if(save.view==="online")resumeApplyOnline(save);',
    '    if(save.view==="online"){if(mode==="onlineBoot")resumeRebuildOnline(save);else resumeApplyOnline(save);}',
    count=1)  # banner Resume button: a boot offer rebuilds the stored set
rep('function resumeBootCheck(){\n'
    '  if(!window.__COURSE||_resumeDrawn)return;\n'
    '  if(current&&current.length)return;\n'
    '  if(examState||sheetState)return;\n'
    '  var save=resumeLoad();if(!save||save.view!=="exam")return;\n'
    '  resumeShowBanner(save,"examBoot");\n'
    '}',
    'function resumeStoredItems(save){\n'
    '  var b=save&&save.body;\n'
    '  if(!b||!b.items||!b.items.length)return null;\n'
    '  var items=[];\n'
    '  for(var i=0;i<b.items.length;i++){var q=advQDes(b.items[i]);if(!q)return null;items.push(q);}\n'
    '  return items;\n'
    '}\n'
    'function resumeRebuildOnline(save){\n'
    '  var items=null;try{items=resumeStoredItems(save);}catch(e){items=null;}\n'
    '  if(!items){resumeDrop();resumeHideBanner();return;}\n'
    '  var b=save.body||{};\n'
    '  stopExamTimer();\n'
    '  current=items;sessionSeed=b.seed||"";\n'
    '  lastSettings=b.s||settings();onlineThin=!!b.thin;\n'
    '  checkMode=b.checkMode||((lastSettings&&lastSettings.chk==="end")?"end":"each");endGraded=!!b.endGraded;\n'
    '  if(b.nohint)NO_HINT=true;if(b.noex)NO_EX=true;\n'
    '  if(b.s&&b.s.pkOnly&&typeof hidCtl!=="undefined"&&hidCtl)hidCtl.pkOnly=true;\n'
    '  T=null;\n'
    '  if(TEACHER){T=advTCtx("online",{T:null},lastSettings);current.forEach(advAdopt);}\n'
    '  renderOnline(false);\n'
    '  resumeApplyOnline(save);\n'
    '  _resumeAppliedSig=_resumeLiveSig;\n'
    '}\n'
    'function resumeBootCheck(){\n'
    '  if(!window.__COURSE||_resumeDrawn)return;\n'
    '  if(current&&current.length)return;\n'
    '  if(examState||sheetState)return;\n'
    '  var save=resumeLoad();if(!save)return;\n'
    '  if(save.view==="exam"){resumeShowBanner(save,"examBoot");return;}\n'
    '  if(save.view!=="online")return;\n'
    '  if(!save.body||!save.body.items)return;\n'
    '  if(typeof BANK==="undefined"||!BANK.length)return;\n'
    '  var items=null;try{items=resumeStoredItems(save);}catch(e){items=null;}\n'
    '  if(!items){resumeDrop();return;}\n'
    '  resumeShowBanner(save,"onlineBoot");\n'
    '}', count=1)  # stored-set validation, rebuild and the boot offer

# ---------- set code opening: the payload override (Nov 24, 2026) ----------
# Jason's live check of the over-long link fix found the other
# half of the problem: entering the code navigated to the full
# registered address, so the server refused it with the same URI
# Too Long error. The code route now never navigates to the long
# address. The home page code box stores the resolved address in
# session storage and navigates to a short ?course=..&codeopen=
# address; the machinery below installs the stored address as
# the parameter source for the whole script (the sweep after the
# label sweep points every parameter read at window.__QPAYLOAD
# first). A code address opened without the stored payload (a
# fresh tab, a scanned QR code) resolves through the registries
# and re-runs the set dispatch. EXV PQY and every code already
# minted resolve unchanged: registry entries are untouched.
_machinery = '\n'.join([
'/* ---- set code payload override (Nov 24, 2026) ---- */',
'window.__QPAYLOAD=null;window.__QCODE=null;',
'(function(){',
'  try{',
'    var sp=new URLSearchParams(location.search),co=sp.get("codeopen");',
'    if(!co)return;',
'    window.__QCODE=co;',
'    var raw=null;try{raw=sessionStorage.getItem("raCodePayload");}catch(e){}',
'    if(raw){var o=JSON.parse(raw);if(o&&o.code===co&&o.q)window.__QPAYLOAD=tCodeOpenVia(o.q,sp);}',
'  }catch(e){}',
'})();',
'function tCodeOpenVia(q,sp){',
'  try{var via=sp.get("via");if(via){var p=new URLSearchParams(q);if(!p.get("via")){p.set("via",via);return p.toString();}}}catch(e){}',
'  return q;',
'}',
'function tCodeOpenBoot(){',
'  var touched=applyURL();',
'  if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){tCodeTeacherBar();return;}',
'  if(touched&&new URLSearchParams(location.search).get("nostart")!=="1"&&(new URLSearchParams(location.search).get("unit")||new URLSearchParams(location.search).get("preset")||new URLSearchParams(location.search).get("indicator"))){',
'    var m=new URLSearchParams(location.search).get("mode");',
'    if(m==="sheet"||m==="worksheet")startSheet();else if(m==="exam")startExam();else startOnline();',
'  }',
'  tCodeTeacherBar();',
'}',
'function tCodeOpenFetch(){',
'  var code=window.__QCODE;if(!code||window.__QPAYLOAD)return;',
'  var sp=new URLSearchParams(location.search);',
'  function hit(q){if(!q)return;window.__QPAYLOAD=tCodeOpenVia(q,sp);window.__QCODE=null;tCodeOpenBoot();}',
'  try{var reg=window.PACK_CODES;if(reg&&reg[code]&&reg[code].q){hit(reg[code].q);return;}}catch(e){}',
'  var snapP=(typeof fetchSnapshotCodes==="function")?fetchSnapshotCodes():Promise.resolve({ok:false,codes:{}});',
'  snapP.then(function(snap){',
'    var sq=snap&&snap.codes?snap.codes[code]:null;if(sq){hit(sq);return;}',
'    var fp=(typeof fetchSheetCodes==="function")?fetchSheetCodes():Promise.resolve({ok:false,codes:{}});',
'    fp.then(function(res){var tq=res&&res.codes?res.codes[code]:null;if(tq)hit(tq);});',
'  });',
'}',
'if(window.__QCODE&&!window.__QPAYLOAD){if(document.readyState==="complete")tCodeOpenFetch();else window.addEventListener("load",tCodeOpenFetch);}',
''])
rep('var TEACHER=false;', _machinery + 'var TEACHER=false;', count=1)
rep('function openSet(q,teacher){', 'function openSet(q,teacher,code){', count=1)
rep('location.href=base+"?"+p.toString();',
    'var url=base+"?"+p.toString();'
    'if(url.length>7000){'
    'try{sessionStorage.setItem("raCodePayload",JSON.stringify({code:code||"",q:p.toString()}));}catch(e){}'
    'location.href=base+"?course="+encodeURIComponent(p.get("course")||"")+"&codeopen="+encodeURIComponent(code||"");'
    '}else{location.href=url;}', count=1)
rep('openSet(hit.q,false)', 'openSet(hit.q,false,code)', count=1)
rep('openSet(sq,true)', 'openSet(sq,true,code)', count=1)
rep('openSet(tq,true)', 'openSet(tq,true,code)', count=1)

# ---------- short link copy, code-set via, loading banner (Jason, Nov 24, 2026) ----------
# Over-long sets: the copy buttons now copy the short codeopen
# link itself, not the code with typing instructions (the code
# stays registered, and the status line names it as a fallback).
# A set resolved through the codeopen fetch counts as
# code-opened (via=code) unless it is a teacher set, so the
# codeteach bar shows on cold link opens the same as on code box
# opens. While the fetch is in flight a fixed banner says the
# set is opening; if no registry resolves the code, the banner
# says so instead of leaving a generic page that looks broken.
rep('      var text=(teacher?"Review Apps teacher set code: ":"Review Apps set code: ")+shown+"\\nOpen "+location.origin+location.pathname+" and type the code on the home page."+(teacher?" It opens this exact set with the editing controls on. Keep it for yourself.":" It opens the exact set your teacher shared.");',
    '      var text=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(url.split("?")[1]||"").get("course")||"")+"&codeopen="+code;', count=1)
rep('      if(statusEl)statusEl.textContent=teacher?("This set is too large for a direct link, so it was saved under a teacher set code instead: "+shown+". The code and its instructions are copied. Type the code on the Review Apps home page to reopen this exact set with the editing controls on."):("This set is too large for a direct link, so it was saved under a set code instead: "+shown+". The code and its instructions are copied. Students type the code on the Review Apps home page to open this exact set.");',
    '      if(statusEl)statusEl.textContent=teacher?("This set is too large for its full link, so a short link was copied instead. It opens this exact set with the editing controls on. The set code "+shown+" also works typed on the Review Apps home page."):("This set is too large for its full link, so a short link was copied instead. It opens this exact set. The set code "+shown+" also works typed on the Review Apps home page.");', count=1)
rep('  function hit(q){if(!q)return;window.__QPAYLOAD=tCodeOpenVia(q,sp);window.__QCODE=null;tCodeOpenBoot();}',
    '  function hit(q){if(!q)return;var q2=tCodeOpenVia(q,sp);try{var p=new URLSearchParams(q2);if(!p.get("via")&&!p.get("teacher")){p.set("via","code");q2=p.toString();}}catch(e){}window.__QPAYLOAD=q2;window.__QCODE=null;tCodeOpenBoot();}', count=1)
rep('function tCodeOpenFetch(){',
    'function tCodeOpenBanner(state,code){\n  var b=document.getElementById("codeopen-banner");\n  if(state==="off"){if(b)b.remove();return;}\n  if(!b){\n    b=document.createElement("div");b.id="codeopen-banner";b.setAttribute("role","status");\n    b.style.cssText="position:fixed;top:0;left:0;right:0;z-index:9999;background:#fdf6e0;color:#4a3b00;border-bottom:2px solid #e3b505;padding:10px 14px;font:15px/1.45 system-ui,sans-serif;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.18)";\n    b.innerHTML=\'<div id="codeopen-msg"></div><div style="height:4px;background:#e8dcc0;border-radius:2px;margin-top:8px;overflow:hidden"><div id="codeopen-bar" style="height:100%;width:40%;background:#e3b505;border-radius:2px"></div></div>\';\n    document.body.appendChild(b);\n    if(!document.getElementById("codeopen-style")){var st=document.createElement("style");st.id="codeopen-style";st.textContent="@keyframes codeopen-slide{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}#codeopen-bar{animation:codeopen-slide 1.2s ease-in-out infinite}";document.head.appendChild(st);}\n  }\n  var msg=document.getElementById("codeopen-msg"),bar=document.getElementById("codeopen-bar");\n  if(state==="load"){if(msg)msg.textContent=L9("Opening your set…","Ouverture de ton ensemble…");if(bar)bar.style.display="";}\n  if(state==="miss"){if(msg)msg.innerHTML="<b>"+L9("This set link could not be opened.","Impossible d\'ouvrir ce lien d\'ensemble.")+"</b> "+L9("The code may be wrong, or the set may still be registering. You can also type the code on the home page.","Le code est peut-être erroné, ou l\'ensemble est peut-être encore en cours d\'enregistrement. Tu peux aussi taper le code sur la page d\'accueil.");if(bar)bar.style.display="none";}\n}\nfunction tCodeOpenFetch(){', count=1)
rep('function tCodeOpenFetch(){\n  var code=window.__QCODE;if(!code||window.__QPAYLOAD)return;',
    'function tCodeOpenFetch(){\n  var code=window.__QCODE;if(!code||window.__QPAYLOAD)return;\n  tCodeOpenBanner("load");', count=1)
rep('function tCodeOpenBoot(){\n  var touched=applyURL();',
    'function tCodeOpenBoot(){\n  tCodeOpenBanner("off");\n  /* Seed-alias payloads (Nov 27, 2026): a code that resolves to a settings plus seed address is a student front-door arrival, the same as a code typed in the home page box, so its print mode moves aside to tmode and the seeded set draws as practice. The fetch path used to dispatch mode=sheet straight to the sheet builder, and the applied scope was then clobbered (below), so a seeded code resolved and landed on an empty picker; seeded codes only began resolving at all when the registry validation admitted seed aliases the same day. */\n  try{var qp=new URLSearchParams(window.__QPAYLOAD||"");if(qp.get("seed")&&!qp.get("set")){var qm=qp.get("mode");if(qm==="sheet"||qm==="exam"){qp.set("tmode",qm);qp.delete("mode");window.__QPAYLOAD=qp.toString();}}}catch(e){}\n  var touched=applyURL();\n  /* The start functions read their scope back from the picker form (readUnits and readInds inside settings), which the normal boot syncs from state right after applyURL. This boot runs at fetch resolution, after the picker was rendered, so sync the form here or the applied units are overwritten by the unchecked boxes and the dispatch deals nothing. */\n  try{if(typeof unitCheckboxes==="function")unitCheckboxes();if(typeof renderIndicators==="function")renderIndicators();}catch(e){}', count=1)
rep('    fp.then(function(res){var tq=res&&res.codes?res.codes[code]:null;if(tq)hit(tq);});\n  });',
    '    fp.then(function(res){var tq=res&&res.codes?res.codes[code]:null;if(tq)hit(tq);else if(!window.__QPAYLOAD)tCodeOpenBanner("miss",code);}).catch(function(){if(!window.__QPAYLOAD)tCodeOpenBanner("miss",code);});\n  }).catch(function(){if(!window.__QPAYLOAD)tCodeOpenBanner("miss",code);});', count=1)

# ---------- copy buttons always mint a set code (Jason, Nov 26, 2026) ----------
# Jason's ruling: every copied set link is a short shareable
# link under a minted set code, whatever the full link's length.
# Until now the mint path in tCopyLink ran only past 7000
# characters, so a small teacher-built set (raw-frozen slots
# carrying full question text, a few thousand characters all
# told) still handed the teacher the whole unwieldy string.
# tCopyLink now asks tLinkCodeFor for every share URL: it
# returns "" for a settings-only link (no set token) and on
# mint failure, and both cases fall through to the full-URL
# copy exactly as before. The builder-face Copy link button
# gets the same rule for the set it carries when a set is on
# screen: it mints, stashes the payload the way openSet does,
# and points the copied link, the displayed link and the
# address bar at the short code address; a settings link
# there is untouched. The status lines drop the "too large"
# framing: a short link is now the routine outcome, not the
# exception. In-app navigation (openSet, the Teacher
# print-or-edit bar) is unchanged: it keeps its stash and
# length branch and mints nothing new.
rep('function tCopyLink(teacher,statusEl){\n'
    '  var url=tShareURL(teacher);\n'
    '  if(url.length>7000){\n'
    '    var code=tLinkCodeFor(url);\n'
    '    if(code){\n'
    '      var shown=code.slice(0,3)+" "+code.slice(3);\n'
    '      var text=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(url.split("?")[1]||"").get("course")||"")+"&codeopen="+code;\n'
    '      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text);}\n'
    '      if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '      if(statusEl)statusEl.textContent=teacher?("This set is too large for its full link, so a short link was copied instead. It opens this exact set with the editing controls on. The set code "+shown+" also works typed on the Review Apps home page."):("This set is too large for its full link, so a short link was copied instead. It opens this exact set. The set code "+shown+" also works typed on the Review Apps home page.");\n'
    '      return;\n'
    '    }\n'
    '  }\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}\n'
    '  if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '  if(statusEl)statusEl.textContent=teacher?"Teacher link copied: it opens this exact set with the editing controls on. Keep it for yourself.":"Link copied for students: it opens this exact set, with no editing controls.";\n'
    '  if(!teacher){try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}}\n'
    '}',
    'function tCopyLink(teacher,statusEl){\n'
    '  var url=tShareURL(teacher);\n'
    '  var code=tLinkCodeFor(url);\n'
    '  if(code){\n'
    '    var shown=code.slice(0,3)+" "+code.slice(3);\n'
    '    var text=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(url.split("?")[1]||"").get("course")||"")+"&codeopen="+code;\n'
    '    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text);}\n'
    '    if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '    if(statusEl)statusEl.textContent=teacher?("Short link copied: it opens this exact set with the editing controls on. Keep it for yourself. The set code "+shown+" also works typed on the Review Apps home page."):("Short link copied: it opens this exact set. The set code "+shown+" also works typed on the Review Apps home page.");\n'
    '    return;\n'
    '  }\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}\n'
    '  if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '  if(statusEl)statusEl.textContent=teacher?"Teacher link copied: it opens this exact set with the editing controls on. Keep it for yourself.":"Link copied for students: it opens this exact set, with no editing controls.";\n'
    '  if(!teacher){try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}}\n'
    '}', count=1)
rep('  var url=(T&&T.view)?tShareURL(false):(location.origin+tStripTeacher(settingsToURL()));\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}',
    '  var url=(T&&T.view)?tShareURL(false):(location.origin+tStripTeacher(settingsToURL()));\n'
    '  var code=tLinkCodeFor(url);\n'
    '  if(code){\n'
    '    var q=url.split("?")[1]||"";\n'
    '    try{sessionStorage.setItem("raCodePayload",JSON.stringify({code:code,q:q}));}catch(e){}\n'
    '    url=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(q).get("course")||"")+"&codeopen="+code;\n'
    '  }\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}', count=1)

# ---------- Share this set in the online practice view (Jason, Nov 26, 2026) ----------
# Jason's follow-on ruling the same morning: the set code is
# the shareable artifact for ALL sets, curated by teachers or
# students, because a code can be written on a classroom board
# or said aloud in a small group while everyone types it into
# the home page code box. The copy buttons mint, but they live
# in the teacher panels; a student in an online practice
# session had no share control at all, and even where minting
# happened the code appeared only inside a status line. The
# online practice view now carries one Share this set control,
# rendered with the set and still on screen when the Set
# complete summary lands below it. A tap mints (or reuses, via
# the tLinkCodeFor session cache) the code for the current
# set's student address, displays it as a standing spaced code
# in a share box, and copies the short codeopen link. Minting
# happens only on a tap: dealing a set mints nothing. On mint
# failure the tap copies the full share URL with the existing
# fallback status wording. Settings-stage links (no set dealt)
# still do not mint; the control exists only where a set is on
# screen, which is the deliberate boundary. One gap the control
# had to close: tShareURL embeds a set token only when a
# teacher context exists, and a student session has none, so
# the tap first adopts the dealt questions raw (the adoption
# the printed set code already uses for a restored set) and
# tokenizes them under a temporary online context that is
# restored immediately; the registered address then reopens
# the student's exact set, options in their shown order.
# Every question is adopted raw, even one carrying a stream
# stamp from a set link: a stream stamp redraws under its own
# salt, which a student session does not hold, while the raw
# form is the question exactly as displayed. The temporary
# context carries a fixed salt (raw tokens ignore it) so the
# tokenized address is stable across taps and the session
# cache hands back the same code every time. Follow-on the
# same day: the share box also carries a Copy just the code
# button once a code exists, copying the raw six characters
# (no display space) for the home page code box, Rally's set
# field, a document or a chat; it reuses the minted code and
# never mints, and the fallback state (no code) shows no such
# button.
rep('function renderOnline(scroll){\n  var s=lastSettings;var res={thin:onlineThin};',
    'function shareCurrentSet(){\n'
    '  var out=$("shareOut"),stat=$("shareStat");if(!out||!stat)return;\n'
    '  var url=tShareURL(false);\n'
    '  if(url.indexOf("set=")<0&&typeof current!=="undefined"&&current&&current.length){\n'
    '    /* A student session carries no teacher context, so its\n'
    '       share URL has no set token yet. Adopt the dealt\n'
    '       questions raw (the same adoption the printed set code\n'
    '       uses for a restored set) and tokenize them under a\n'
    '       temporary online context, so the registered address\n'
    '       reopens this exact set; the context is restored\n'
    '       before anything else can see it. */\n'
    '    var av={};\n'
    '    current.forEach(function(q){tAdoptDrawn(q,av);});\n'
    '    var keepT=T;\n'
    '    T={view:"online",salt:"share",scope:null,edited:false,state:{},picker:null};\n'
    '    var sv=tSetValue();\n'
    '    T=keepT;\n'
    '    if(sv){var p=new URLSearchParams(url.split("?")[1]||"");p.set("set",sv);url=url.split("?")[0]+"?"+p.toString();}\n'
    '  }\n'
    '  var code=tLinkCodeFor(url);\n'
    '  if(code){\n'
    '    var shown=code.slice(0,3)+" "+code.slice(3);\n'
    '    var text=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(url.split("?")[1]||"").get("course")||"")+"&codeopen="+code;\n'
    '    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text);}\n'
    '    out.innerHTML=\'<div class="sharecode"><span>\'+L9("Set code","Code de l\'ensemble")+\'</span> <span style="font-size:1.5rem;font-weight:700;letter-spacing:.1em">\'+shown+\'</span></div><p>\'+L9("Anyone can type this code on the Review Apps home page to open this exact set.","N\'importe qui peut taper ce code sur la page d\'accueil des Review Apps pour ouvrir exactement cet ensemble.")+\'</p><p><button type="button" class="alt" id="copyCodeBtn">\'+L9("Copy just the code","Copier seulement le code")+\'</button></p>\';\n'
    '    stat.textContent=L9("Short link copied: it opens this exact set.","Lien court copié : il ouvre exactement cet ensemble.");\n'
    '    var cb=$("copyCodeBtn");\n'
    '    if(cb)cb.addEventListener("click",function(){\n'
    '      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code);}\n'
    '      stat.textContent=L9("Code copied: ","Code copié : ")+shown;\n'
    '    });\n'
    '    return;\n'
    '  }\n'
    '  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}\n'
    '  out.innerHTML="";\n'
    '  stat.textContent=L9("Link copied for students: it opens this exact set, with no editing controls.","Lien copié pour les élèves : il ouvre exactement cet ensemble, sans contrôles de modification.");\n'
    '  try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}\n'
    '}\n'
    'function renderOnline(scroll){\n  var s=lastSettings;var res={thin:onlineThin};', count=1)
rep('</p>\'+tBarHtml()+\'<div id="setSummary"></div></div>\';',
    '</p><div class="sharebox" id="shareBox"><p><button type="button" class="alt" id="shareSetBtn">\'+L9("Share this set","Partager cet ensemble")+\'</button></p><div id="shareOut"></div><p id="shareStat"></p></div>\'+tBarHtml()+\'<div id="setSummary"></div></div>\';', count=1)
rep('$("againBtn").addEventListener("click",startOnline);',
    '$("againBtn").addEventListener("click",startOnline);\n  if($("shareSetBtn"))$("shareSetBtn").addEventListener("click",shareCurrentSet);', count=1)

# ---------- applyURL form writes guarded (Nov 24, 2026) ----------
# applyURL wrote five form values unguarded. Two of the controls
# (mcCountIn, ncCountIn) exist only in the sheet panel, so a set
# address carrying the sheet composition counts (mc, nc) made
# applyURL throw on any other page, and in the codeopen boot the
# exception silently killed the opening: the registry resolved
# the code, the payload installed, and the generic course page
# stayed (JW2GGF, a printed Math 9 sheet set, Nov 24, 2026).
# Every write now checks the control exists, like its neighbours.
rep('if(p.get("count"))$("countIn").value=p.get("count");',
    'if(p.get("count")&&$("countIn"))$("countIn").value=p.get("count");', count=1)
rep('if(p.get("mc")!==null)$("mcCountIn").value=p.get("mc");',
    'if(p.get("mc")!==null&&$("mcCountIn"))$("mcCountIn").value=p.get("mc");', count=1)
rep('if(p.get("nc")!==null)$("ncCountIn").value=p.get("nc");',
    'if(p.get("nc")!==null&&$("ncCountIn"))$("ncCountIn").value=p.get("nc");', count=1)
rep('if(p.get("key")==="0")$("keyChk").checked=false;',
    'if(p.get("key")==="0"&&$("keyChk"))$("keyChk").checked=false;', count=1)
rep('if(p.get("order"))$("orderIn").value=p.get("order");',
    'if(p.get("order")&&$("orderIn"))$("orderIn").value=p.get("order");', count=1)

# ---------- codeopen registry lookups in parallel (Nov 24, 2026) ----------
# The cold codeopen fetch read the snapshot file first and only
# then the registry sheet, serially: a code minted since the
# snapshot (the common case for a fresh print) paid both downloads
# one after another, and a first cold open could sit on the
# generic page past 15 seconds (JW2GGF live retest, Nov 24,
# 2026). Both lookups now start together and the first hit wins;
# the miss banner waits for both to settle.
rep('  var snapP=(typeof fetchSnapshotCodes==="function")?fetchSnapshotCodes():Promise.resolve({ok:false,codes:{}});\n  snapP.then(function(snap){\n    var sq=snap&&snap.codes?snap.codes[code]:null;if(sq){hit(sq);return;}\n    var fp=(typeof fetchSheetCodes==="function")?fetchSheetCodes():Promise.resolve({ok:false,codes:{}});\n    fp.then(function(res){var tq=res&&res.codes?res.codes[code]:null;if(tq)hit(tq);else if(!window.__QPAYLOAD)tCodeOpenBanner("miss",code);}).catch(function(){if(!window.__QPAYLOAD)tCodeOpenBanner("miss",code);});\n  }).catch(function(){if(!window.__QPAYLOAD)tCodeOpenBanner("miss",code);});',
    '  var settled=0,hitDone=false;\n  function fin(){settled++;if(settled>=2&&!hitDone&&!window.__QPAYLOAD)tCodeOpenBanner("miss",code);}\n  function tryHit(q){if(q&&!hitDone){hitDone=true;hit(q);}}\n  var snapP=(typeof fetchSnapshotCodes==="function")?fetchSnapshotCodes():Promise.resolve({ok:false,codes:{}});\n  var sheetP=(typeof fetchSheetCodes==="function")?fetchSheetCodes():Promise.resolve({ok:false,codes:{}});\n  snapP.then(function(snap){tryHit(snap&&snap.codes?snap.codes[code]:null);fin();},function(){fin();});\n  sheetP.then(function(res){tryHit(res&&res.codes?res.codes[code]:null);fin();},function(){fin();});', count=1)

# ---------- teacher bar layout cleanup (Jason, Nov 24, 2026) ----------
# The online teacher bar was one long inline flow: buttons, link
# option labels and their selects wrapped mid-phrase across lines,
# and the Advanced options checkbox labels stacked their checkbox
# above a full-width text line, stranding the box on its own row.
# The bar is now a flex column of rows (actions, student link
# options, exports, advanced options), each label-and-select pair
# is kept together as one inline-flex unit that wraps as a block,
# and checkbox labels in the advanced row run in a row. No control,
# id or behaviour changes; the sheet and exam panels share the
# label rule through .tpanel.
rep('.tbar{margin-top:12px;padding:10px 12px;border:1px solid var(--accent2);border-radius:8px;background:#f4f7fb;}',
    '.tbar{margin-top:12px;padding:10px 12px;border:1px solid var(--accent2);border-radius:8px;background:#f4f7fb;display:flex;flex-direction:column;gap:10px;}\n'
    '.trow{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;}\n'
    '.trow label.hint,.tpanel label.hint,.texports label.hint{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;margin:0;}\n'
    '.texports{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin-top:0;}\n'
    '.adv label:has(input[type=checkbox]){flex-direction:row;align-items:center;max-width:540px;}', count=1)
rep("return '<div class=\"tbar\"><b>Teacher tools:</b> <button type=\"button\" class=\"alt\" id=\"tAddBtn\">",
    "return '<div class=\"tbar\"><div class=\"trow\"><b>Teacher tools:</b><button type=\"button\" class=\"alt\" id=\"tAddBtn\">", count=1)
rep("</button>'+tShufSelHtml()+tScafSelHtml()+' <span class=\"hint\" id=\"tStatus\" role=\"status\"></span>",
    "</button></div><div class=\"trow tlinkopts\">'+tShufSelHtml()+tScafSelHtml()+'</div><span class=\"hint\" id=\"tStatus\" role=\"status\"></span>", count=1)

# ---------- example button label (Jason's ruling, Nov 24, 2026) ----------
# The example toggle reads "See a similar example" (and "Hide
# similar example" while open): the example is a similar problem,
# same shape and skill with different numbers, not a worked
# version of the student's own question, and in courses whose
# entries are not shape-tagged yet it is only guaranteed to be a
# different question from the same set. The example box heading
# and the generic fallback hint follow the same name. Applied as
# a sweep over the built shell so every renderer that offers the
# toggle (practice cards, the deferred reveal in check-at-the-end
# mode, restored sets) carries the one label.
for _old, _new, _want in [
    ('L9("See a worked example","Voir un exemple travaillé")',
     'L9("See a similar example","Voir un exemple similaire")', 3),
    ('L9("Hide worked example","Masquer l\'exemple travaillé")',
     'L9("Hide similar example","Masquer l\'exemple similaire")', 1),
    ('L9("Worked example","Exemple travaillé")',
     'L9("Similar example","Exemple similaire")', 1),
    ("Look at the worked example for this kind of question",
     "Look at the similar example for this kind of question", 1),
    ("Regarde l'exemple travaillé pour ce type de question",
     "Regarde l'exemple similaire pour ce type de question", 1),
]:
    _n = html.count(_old)
    if _n != _want:
        raise SystemExit(f"EXAMPLE LABEL SWEEP COUNT {_n} != {_want}: {_old[:60]!r}")
    html = html.replace(_old, _new)

# ---------- November 25, 2026: the 25-mark floor for mapped-test plans ----------
# Jason's floor (Composer-Level-Flex-and-Specs-Table-Spec-2026-11-25.md):
# a practice test carries at least 25 marks. The November 21, 2026
# testPlanFor re-baseline left the one- and two-indicator plans at 22
# (SR 10, CR 12). The floor lifts Section A: a single-indicator test
# takes SR 13, and the general formula floors SR at 13 as well (the
# 6n spread sizing would otherwise hold a two-indicator test at 12),
# so plan totals run 25 (n = 1 and 2), 27 (n = 3) and 30 (n = 4 and
# wider). The written target stays 12 and the SR cap stays 18.
rep('  if(n===1){\n'
    '    return {sr:10,cr:12,topics:e.topics||null};\n'
    '  }\n'
    '  var sr=Math.min(Math.max(10,5*n),6*n,18);\n'
    '  return {sr:sr,cr:12,topics:e.topics||null};',
    '  if(n===1){\n'
    '    return {sr:13,cr:12,topics:e.topics||null};\n'
    '  }\n'
    '  var sr=Math.min(Math.max(13,5*n),6*n,18);\n'
    '  if(sr<13)sr=13;\n'
    '  return {sr:sr,cr:12,topics:e.topics||null};',
    count=1)  # testPlanFor body: the 25-mark floor lifts SR to 13 on the small plans

# ---------- November 25, 2026: table of specifications on composed papers ----------
# Every composed paper ends with a table of specifications computed
# from the dealt items themselves (Composer-Level-Flex-and-Specs-
# Table-Spec-2026-11-25.md): marks by unit and level, the target mix
# beside the achieved mix when the composer stamped its targets
# (levelsTgt on the composition result), the Section B Level 3 figure
# against its window when one applies (crL3Win), and the indicator
# coverage for the scope. The table is appended to the paper string
# inside renderExam, so it reaches the screen preview, the printed
# paper, the Word download and the Docs copy together. A resumed or
# edited paper carries no stamped targets, so it shows its achieved
# grid only.
rep('function renderExam(){',
    'function specsTableHtml(ex){\n'
    '  var C=window.__COURSE||{};\n'
    '  var units=[],byU={};\n'
    '  function addU(u){if(!byU[u]){byU[u]=[0,0,0];units.push(u);}}\n'
    '  var indsSeen={};\n'
    '  ex.srItems.forEach(function(it){var e=it.q._entry;addU(e.unit);byU[e.unit][e.level-1]+=1;(e.indicators||[]).forEach(function(c){indsSeen[c]=1;});});\n'
    '  ex.crItems.forEach(function(it){var e=it.q._entry;addU(e.unit);byU[e.unit][e.level-1]+=it.marks;(e.indicators||[]).forEach(function(c){indsSeen[c]=1;});});\n'
    '  if(!units.length)return "";\n'
    '  units.sort(function(a,b){return a-b;});\n'
    '  var tot=[0,0,0];\n'
    '  units.forEach(function(u){for(var i=0;i<3;i++)tot[i]+=byU[u][i];});\n'
    '  var grand=tot[0]+tot[1]+tot[2];\n'
    '  var cs="border:1px solid #bbb;padding:4px 10px;";\n'
    '  var h=\'<h2 style="font-size:1.05rem;">\'+L9("Table of Specifications","Tableau des spécifications")+\'</h2>\';\n'
    '  h+=\'<table style="border-collapse:collapse;margin:6px 0;font-size:.9rem;"><thead><tr><th style="\'+cs+\'">\'+L9("Unit","Unité")+\'</th><th style="\'+cs+\'">\'+L9("Level 1","Niveau 1")+\'</th><th style="\'+cs+\'">\'+L9("Level 2","Niveau 2")+\'</th><th style="\'+cs+\'">\'+L9("Level 3","Niveau 3")+\'</th><th style="\'+cs+\'">\'+L9("Total","Total")+\'</th></tr></thead><tbody>\';\n'
    '  units.forEach(function(u){\n'
    '    var nm=(typeof UNITS!=="undefined"&&UNITS[u])?(" "+UNITS[u]):"";\n'
    '    h+=\'<tr><td style="\'+cs+\'">\'+L9("Unit ","Unité ")+u+esc(nm)+\'</td><td style="\'+cs+\'">\'+byU[u][0]+\'</td><td style="\'+cs+\'">\'+byU[u][1]+\'</td><td style="\'+cs+\'">\'+byU[u][2]+\'</td><td style="\'+cs+\'">\'+(byU[u][0]+byU[u][1]+byU[u][2])+\'</td></tr>\';\n'
    '  });\n'
    '  h+=\'<tr><td style="\'+cs+\'"><b>\'+L9("Paper total","Total de la copie")+\'</b></td><td style="\'+cs+\'"><b>\'+tot[0]+\'</b></td><td style="\'+cs+\'"><b>\'+tot[1]+\'</b></td><td style="\'+cs+\'"><b>\'+tot[2]+\'</b></td><td style="\'+cs+\'"><b>\'+grand+\'</b></td></tr>\';\n'
    '  h+=\'</tbody></table>\';\n'
    '  var tgt=ex.levelsTgt;\n'
    '  if(tgt){\n'
    '    h+=\'<p style="font-size:.85rem;color:#555;">\'+L9("Target mix: Level 1 ","Répartition visée : niveau 1 ")+tgt[0]+L9(", Level 2 ",", niveau 2 ")+tgt[1]+L9(", Level 3 ",", niveau 3 ")+tgt[2]+L9(". This paper: Level 1 ",". Cette copie : niveau 1 ")+tot[0]+L9(", Level 2 ",", niveau 2 ")+tot[1]+L9(", Level 3 ",", niveau 3 ")+tot[2]+\'.</p>\';\n'
    '  }\n'
    '  if(ex.crL3Win){\n'
    '    var l3cr=0;ex.crItems.forEach(function(it){if(it.q._entry.level===3)l3cr+=it.marks;});\n'
    '    h+=\'<p style="font-size:.85rem;color:#555;">\'+L9("Section B Level 3: ","Section B, niveau 3 : ")+l3cr+L9(" marks (window "," points (fenêtre ")+ex.crL3Win[0]+\' to \'+ex.crL3Win[1]+\').</p>\';\n'
    '  }\n'
    '  var scopeInds={};\n'
    '  var sUnits=(typeof examState!=="undefined"&&examState&&examState.s&&examState.s.units)?examState.s.units:units;\n'
    '  var selInds=(typeof examState!=="undefined"&&examState&&examState.s&&examState.s.inds&&examState.s.inds.length)?examState.s.inds:null;\n'
    '  if(selInds)selInds.forEach(function(c){scopeInds[c]=1;});\n'
    '  else if(C.unitInd)sUnits.forEach(function(u){(C.unitInd[u]||[]).forEach(function(c){scopeInds[c]=1;});});\n'
    '  var nScope=Object.keys(scopeInds).length;\n'
    '  if(nScope){\n'
    '    var nSeen=0;Object.keys(indsSeen).forEach(function(c){if(scopeInds[c])nSeen++;});\n'
    '    h+=\'<p style="font-size:.85rem;color:#555;">\'+L9("Indicators covered: ","Indicateurs couverts : ")+nSeen+\' / \'+nScope+\'.</p>\';\n'
    '  }\n'
    '  return h;\n'
    '}\n'
    'function renderExam(){',
    count=1)  # specsTableHtml: the table of specifications builder
rep('$("printArea").innerHTML=paper;\n'
    '  $("session").innerHTML=',
    'paper+=specsTableHtml(ex);\n'
    '  $("printArea").innerHTML=paper;\n'
    '  $("session").innerHTML=',
    count=1)  # renderExam: append the table of specifications to the paper

# ---------- link sharing simplification (Jason, Nov 26, 2026) ----------
# Jason's live test of the morning's share work: he shared a
# set as code SCNDW9, opened the short link, clicked Share
# this set on the opened set, and got a NEW code (UZ9VUZ);
# and the builder-face "Copy link to these settings" button
# still copied the plain selections link (a fresh random set
# for every opener) whenever no teacher set was on screen.
# Four changes:
# 1. Opened-code reuse. When a set is rebuilt from a code
#    (the session payload boot, the cold registry fetch, or
#    the home page code box, whose openSet now also stashes
#    the payload on its direct-navigation branch so the
#    landing page can name the code), the boot records the
#    code and a fingerprint of the rebuilt set
#    (tNoteOpenedSet: entry identity, canonical form and
#    displayed option order, per question, in order). Share
#    this set checks the fingerprint first: an unchanged set
#    hands back the very code it was opened under, displayed
#    and copied exactly as a minted one, with no mint and no
#    registry lookup. A new deal or an edit changes the
#    fingerprint and falls through to the normal path.
# 2. Registry dedupe before minting. tResolveLinkCode wraps
#    the synchronous tLinkCodeFor for the share and copy
#    flows: the session cache first, then the pack registry,
#    then the snapshot and the sheet feed in parallel (the
#    code opening resolver's own sources and parsing),
#    reusing the oldest code registered for the exact
#    address; it mints only when no source matches. The
#    lookup is capped at about six seconds and mints on
#    timeout or error, so a slow or unreachable registry
#    never hangs a share tap. Because the flow is now
#    asynchronous, clipboard and status writes happen in the
#    completion callback: if a browser refuses a write that
#    lost its tap gesture, the status line and the share box
#    carry the link (or the code) in plain text to copy by
#    hand, and say so. The printed set code path and in-app
#    navigation keep the synchronous tLinkCodeFor unchanged.
# 3. The builder-face Copy link button is removed (markup
#    and boot handler); Advanced tools stays exactly where
#    it was. The online practice card gains a top control
#    row mirroring the bottom pair (New set of questions,
#    Share this set), and the share box exists at the top as
#    well as the bottom with its own ids; shareCurrentSet
#    renders its result into both boxes, so the code appears
#    beside whichever Share button was tapped.
# 4. The online teacher panel gains an honestly named
#    recipe option beside its copy buttons: "Copy link:
#    different questions for everyone" copies the selections
#    link for the current set's scope (derived from the
#    dealt settings, the picker state as fallback), with no
#    set token and no code, and its status line says every
#    opener gets a different set of questions from the same
#    selections. That preserves, under a plain name, the
#    behaviour the removed face button had by default.
_linkshare_helpers = r'''/* ---- link sharing simplification (Nov 26, 2026) ----
   Opened-code reuse, registry dedupe before minting,
   clipboard writes that survive an await, and the online
   teacher panel's recipe link. See the build note above. */
var _openedSet=null;
function tSetFingerprint(){
  if(typeof current==="undefined"||!current||!current.length)return "";
  var parts=[];
  for(var i=0;i<current.length;i++){
    var q=current[i];if(!q)return "";
    var id=(q._entry&&q._entry.id)?q._entry.id:"?";
    var opts="";
    if(q.type==="mc"&&q.options)opts=q.options.map(function(o){return String(o);}).join("~");
    parts.push(id+"|"+q.type+"|"+canonQ(q)+"|"+opts);
  }
  return parts.join(";;");
}
function tNoteOpenedSet(code){
  if(!code){_openedSet=null;return;}
  var fp=tSetFingerprint();
  _openedSet=fp?{code:code,fp:fp}:null;
}
function tOpenedCodeHere(){
  if(window.__QOPENED)return window.__QOPENED;
  if(window.__QPAYLOAD&&window.__QCODE)return window.__QCODE;
  try{
    var raw=sessionStorage.getItem("raCodePayload");
    if(raw){
      var o=JSON.parse(raw);
      if(o&&o.code&&o.q){
        var eff=window.__QPAYLOAD||location.search.replace(/^\?/,"");
        if(o.q===eff)return o.code;
      }
    }
  }catch(e){}
  return "";
}
function tClipboardWrite(text){
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      var p=navigator.clipboard.writeText(text);
      if(p&&typeof p.then==="function")return p;
      return Promise.resolve();
    }
  }catch(e){return Promise.reject(e);}
  return Promise.reject(new Error("clipboard unavailable"));
}
function tManualCopyText(){
  return L9("Automatic copy was blocked, so nothing was copied. Copy it by hand: ","La copie automatique a été bloquée, alors rien n'a été copié. Copie-le à la main : ");
}
function tResolveLinkCode(url,cb){
  var q=url.split("?")[1]||"";
  if(!q||q.indexOf("set=")<0){cb("");return;}
  if(_linkCodes[q]){cb(_linkCodes[q]);return;}
  try{
    var reg=window.PACK_CODES;
    if(reg){
      var ks=Object.keys(reg);
      for(var i=0;i<ks.length;i++){
        var e=reg[ks[i]];
        var eq=(typeof e==="string")?e:((e&&(e.q||e.set))||"");
        if(eq===q){_linkCodes[q]=ks[i];cb(ks[i]);return;}
      }
    }
  }catch(e){}
  var done=false,timer=null;
  function finish(code){
    if(done)return;done=true;
    if(timer){clearTimeout(timer);timer=null;}
    if(code){_linkCodes[q]=code;cb(code);return;}
    cb(tLinkCodeFor(url));
  }
  var settled=0;
  function source(res){
    if(done)return;
    var codes=(res&&res.ok&&res.codes)?res.codes:null;
    if(codes){
      var ks=Object.keys(codes);
      for(var i=0;i<ks.length;i++){if(codes[ks[i]]===q){finish(ks[i]);return;}}
    }
    settled++;
    if(settled>=2)finish("");
  }
  timer=setTimeout(function(){finish("");},6000);
  var snapP=(typeof fetchSnapshotCodes==="function")?fetchSnapshotCodes():Promise.resolve({ok:false,codes:{}});
  var sheetP=(typeof fetchSheetCodes==="function")?fetchSheetCodes():Promise.resolve({ok:false,codes:{}});
  snapP.then(source,function(){source(null);});
  sheetP.then(source,function(){source(null);});
}
function tRecipeURL(){
  var url=tShareURL(false);
  var p=new URLSearchParams(url.split("?")[1]||"");
  p.delete("set");p.delete("mode");p.delete("teacher");p.delete("seed");
  var s=(typeof lastSettings!=="undefined")?lastSettings:null;
  var C=window.__COURSE;
  if(s&&s.units&&s.units.length){
    var sorted=s.units.slice().sort(function(a,b){return a-b;}).join();
    var mid=(C&&C.presets)?C.presets.mid:null,fin=(C&&C.presets)?C.presets.final:null;
    var midOk=!!(mid&&mid.units&&mid.units.slice().sort(function(a,b){return a-b;}).join()===sorted&&(!mid.cap||s.midCap));
    var finOk=!!(!midOk&&fin&&fin.units&&fin.units.slice().sort(function(a,b){return a-b;}).join()===sorted&&(!fin.cap||s.finalCap));
    p.delete("preset");p.delete("unit");
    if(midOk)p.set("preset","mid");
    else if(finOk)p.set("preset","final");
    else p.set("unit",s.units.join(","));
    if(s.inds&&s.inds.length)p.set("indicator",s.inds.join(","));else p.delete("indicator");
    if(s.count)p.set("count",s.count);
    if(s.order)p.set("order",s.order);
  }
  return location.origin+location.pathname+"?"+p.toString();
}
function tCopyRecipeLink(statusEl){
  var url=tRecipeURL();
  tClipboardWrite(url).then(function(){
    if(statusEl)statusEl.textContent=L9("Selections link copied: everyone who opens it gets a different set of questions from the same selections.","Lien des sélections copié : chaque personne qui l'ouvre reçoit une série de questions différente tirée des mêmes sélections.");
  },function(){
    if(statusEl)statusEl.textContent=tManualCopyText()+url;
  });
}
/* Play this set in Review Rally (Dec 1, 2026, Jason's
   commission): shared machinery for the button's two surfaces,
   the share box and the online teacher bar. A dealt question
   is multiple choice exactly when its type is "mc", the same
   identification the composer counts selected-response
   questions by. */
function tSetHasMc(){
  return (typeof current!=="undefined"&&current)?current.some(function(q){return q&&q.type==="mc";}):false;
}
/* The Rally testing note: one wording for both surfaces,
   built here so the two can never drift. The contact link is
   the app's own Report a Problem form (REPORT_FORM). */
function tRallyNoteHtml(tag){
  var formUrl=(typeof REPORT_FORM!=="undefined"&&REPORT_FORM&&REPORT_FORM.url)?REPORT_FORM.url:"";
  var contact=formUrl?'<a href="'+formUrl+'" target="_blank" rel="noopener">'+L9("contact us","nous contacter")+'</a>':L9("contact us","nous contacter");
  return '<'+tag+' class="hint">'+L9("Review Rally is still being tested. Please ","Review Rally est encore en phase de test. Veuillez ")+contact+L9(" if you experience any issues."," si vous rencontrez des problèmes.")+'</'+tag+'>';
}
/* The teacher bar's Rally launch: resolve the code for the
   set's CURRENT state through exactly the machinery
   shareCurrentSet uses (opened-code reuse by fingerprint,
   registry dedupe, mint as the last resort, over the student
   share address), then open the host page with that code. If
   no code can be produced, no tab opens and the bar's status
   line says so. */
function tRallyLaunch(){
  function go(code){
    if(code){window.open("host.html?set="+code,"_blank");return;}
    var st=$("tStatus");
    if(st)st.textContent=L9("Review Rally could not get a set code for this set, so no game was opened.","Review Rally n'a pas pu obtenir un code d'ensemble pour cet ensemble, alors aucun jeu n'a été ouvert.");
  }
  if(_openedSet&&_openedSet.code&&tSetFingerprint()===_openedSet.fp){go(_openedSet.code);return;}
  var url=tShareURL(false);
  if(url.indexOf("set=")<0&&typeof current!=="undefined"&&current&&current.length){
    var av={};
    current.forEach(function(q){tAdoptDrawn(q,av);});
    var keepT=T;
    T={view:"online",salt:"share",scope:null,edited:false,state:{},picker:null};
    var sv=tSetValue();
    T=keepT;
    if(sv){var p=new URLSearchParams(url.split("?")[1]||"");p.set("set",sv);url=url.split("?")[0]+"?"+p.toString();}
  }
  tResolveLinkCode(url,function(code){go(code||"");});
}
'''
region('function tCopyLink(teacher,statusEl){', 'function tBuildTok(tok,avoid,salt){',
    _linkshare_helpers +
    'function tCopyLink(teacher,statusEl){\n'
    '  var url=tShareURL(teacher);\n'
    '  tResolveLinkCode(url,function(code){\n'
    '    if(code){\n'
    '      var shown=code.slice(0,3)+" "+code.slice(3);\n'
    '      var text=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(url.split("?")[1]||"").get("course")||"")+"&codeopen="+code;\n'
    '      tClipboardWrite(text).then(function(){\n'
    '        if(statusEl)statusEl.textContent=teacher?("Short link copied: it opens this exact set with the editing controls on. Keep it for yourself. The set code "+shown+" also works typed on the Review Apps home page."):("Short link copied: it opens this exact set. The set code "+shown+" also works typed on the Review Apps home page.");\n'
    '      },function(){\n'
    '        if(statusEl)statusEl.textContent=tManualCopyText()+text;\n'
    '      });\n'
    '      if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '      return;\n'
    '    }\n'
    '    tClipboardWrite(url).then(function(){\n'
    '      if(statusEl)statusEl.textContent=teacher?"Teacher link copied: it opens this exact set with the editing controls on. Keep it for yourself.":"Link copied for students: it opens this exact set, with no editing controls.";\n'
    '    },function(){\n'
    '      if(statusEl)statusEl.textContent=tManualCopyText()+url;\n'
    '    });\n'
    '    if(!teacher)countEvent("student_link_copy",[analyticsCourse(),"s"+(tShufPref()==="shuf"?"1":"0")+"-h"+(tHintPref()==="off"?"1":"0")+"-e"+(tExPref()==="off"?"1":"0")+"-k"+(tRetryPref()==="keep"?"1":"0")]);\n'
    '    if(!teacher){try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}}\n'
    '  });\n'
    '}\n')
_sharecurrent_new = r'''function shareCurrentSet(){
  var boxes=[["shareOut","shareStat","copyCodeBtn","rallyBtn","playBtn"],["shareOutTop","shareStatTop","copyCodeBtnTop","rallyBtnTop","playBtnTop"]];
  if(!$("shareOut")&&!$("shareOutTop"))return;
  function eachOut(htmlFor){
    boxes.forEach(function(b){var o=$(b[0]);if(o)o.innerHTML=htmlFor(b);});
  }
  function eachStat(t){
    boxes.forEach(function(b){var s=$(b[1]);if(s)s.textContent=t;});
  }
  function renderCode(code,courseId){
    var shown=code.slice(0,3)+" "+code.slice(3);
    var text=location.origin+location.pathname+"?course="+encodeURIComponent(courseId||"")+"&codeopen="+code;
    /* Play this set in Review Rally (Dec 1, 2026, Jason's
       commission, reversing his Nov 26, 2026 call): when the
       dealt set holds at least one multiple choice question
       (Rally plays multiple choice only; a dealt question is
       multiple choice exactly when its type is "mc", the same
       identification the composer counts selected-response
       questions by), the code state also carries a Rally button
       and Jason's testing note. The button follows the copy-code
       button's lifecycle: it renders only in the code state (so
       the mint-failure fallback, which renders no code, has
       neither button nor note), in both share boxes, reuses
       this box's code without ever minting, and opens the host
       page in a new tab with the raw code in its set parameter,
       which the host page auto-loads. The guard and the note
       are the shared tSetHasMc and tRallyNoteHtml, so the
       teacher bar's Rally button carries the identical note. */
    var hasMc=tSetHasMc();
    eachOut(function(b){
      var h='<div class="sharecode"><span>'+L9("Set code","Code de l'ensemble")+'</span> <span style="font-size:1.5rem;font-weight:700;letter-spacing:.1em">'+shown+'</span></div><p>'+L9("Anyone can type this code on the Review Apps home page to open this exact set.","N'importe qui peut taper ce code sur la page d'accueil des Review Apps pour ouvrir exactement cet ensemble.")+'</p><p><button type="button" class="alt" id="'+b[2]+'">'+L9("Copy just the code","Copier seulement le code")+'</button></p>';
      h+='<p><button type="button" class="alt" id="'+b[4]+'">'+L9("Copy the player link","Copier le lien du lecteur")+'</button> <span class="hint">'+L9("Opens this set in the one-question-at-a-time player, handy for a Brightspace page.","Ouvre cet ensemble dans le lecteur, une question à la fois, pratique pour une page Brightspace.")+'</span></p>';
      if(hasMc){
        h+='<p><button type="button" class="alt" id="'+b[3]+'">'+L9("Play this set in Review Rally","Jouer cet ensemble dans Review Rally")+'</button></p>'
          +tRallyNoteHtml("p");
      }
      return h;
    });
    boxes.forEach(function(b){
      var cb=$(b[2]);
      if(cb)cb.addEventListener("click",function(){
        tClipboardWrite(code).then(function(){
          eachStat(L9("Code copied: ","Code copié : ")+shown);
        },function(){
          eachStat(tManualCopyText()+shown);
        });
      });
      var rb=$(b[3]);
      if(rb)rb.addEventListener("click",function(){
        window.open("host.html?set="+code,"_blank");
      });
      var pb=$(b[4]);
      if(pb)pb.addEventListener("click",function(){
        var playUrl=location.origin+location.pathname.replace(/[^/]*$/,"")+"play.html?set="+code;
        tClipboardWrite(playUrl).then(function(){
          eachStat(L9("Player link copied: it opens this set one question at a time.","Lien du lecteur copié : il ouvre cet ensemble une question à la fois."));
        },function(){
          eachStat(tManualCopyText()+playUrl);
        });
      });
    });
    tClipboardWrite(text).then(function(){
      eachStat(L9("Short link copied: it opens this exact set.","Lien court copié : il ouvre exactement cet ensemble."));
    },function(){
      eachStat(tManualCopyText()+text);
    });
  }
  /* Opened-code reuse (Nov 26, 2026): a set rebuilt from a
     code, and not changed since, shares back the code it was
     opened under. No mint, no registry lookup. */
  if(_openedSet&&_openedSet.code&&tSetFingerprint()===_openedSet.fp){
    renderCode(_openedSet.code,window.__COURSE?window.__COURSE.id:"");
    return;
  }
  var url=tShareURL(false);
  if(url.indexOf("set=")<0&&typeof current!=="undefined"&&current&&current.length){
    /* A student session carries no teacher context, so its
       share URL has no set token yet. Adopt the dealt
       questions raw (the same adoption the printed set code
       uses for a restored set) and tokenize them under a
       temporary online context, so the registered address
       reopens this exact set; the context is restored
       before anything else can see it. */
    var av={};
    current.forEach(function(q){tAdoptDrawn(q,av);});
    var keepT=T;
    T={view:"online",salt:"share",scope:null,edited:false,state:{},picker:null};
    var sv=tSetValue();
    T=keepT;
    if(sv){var p=new URLSearchParams(url.split("?")[1]||"");p.set("set",sv);url=url.split("?")[0]+"?"+p.toString();}
  }
  tResolveLinkCode(url,function(code){
    if(code){renderCode(code,new URLSearchParams(url.split("?")[1]||"").get("course")||"");return;}
    eachOut(function(){return "";});
    tClipboardWrite(url).then(function(){
      eachStat(L9("Link copied for students: it opens this exact set, with no editing controls.","Lien copié pour les élèves : il ouvre exactement cet ensemble, sans contrôles de modification."));
    },function(){
      eachStat(tManualCopyText()+url);
    });
    try{history.replaceState(null,"",url.slice(location.origin.length));}catch(e){}
  });
}
'''
region('function shareCurrentSet(){', 'function renderOnline(scroll){', _sharecurrent_new)
rep('window.__QPAYLOAD=q2;window.__QCODE=null;tCodeOpenBoot();',
    'window.__QPAYLOAD=q2;window.__QOPENED=code;window.__QCODE=null;tCodeOpenBoot();', count=1)
rep('  if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){tCodeTeacherBar();return;}',
    '  if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){tNoteOpenedSet(tOpenedCodeHere());tCodeTeacherBar();return;}', count=1)
rep('else if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){\n  /* A set link was opened: the exact set it encodes is on screen. */',
    'else if(new URLSearchParams(location.search).get("set")&&tRebuildFromURL()){\n  tNoteOpenedSet(tOpenedCodeHere());\n  /* A set link was opened: the exact set it encodes is on screen. */', count=1)
rep('}else{location.href=url;}',
    '}else{if(code){try{sessionStorage.setItem("raCodePayload",JSON.stringify({code:code,q:p.toString()}));}catch(e){}}location.href=url;}', count=1)
rep('      <button type="button" id="copyLink" class="alt">Copy link to these settings</button>\n',
    '', count=1)
rep('''$("copyLink").addEventListener("click",function(){
  /* Hard rule (Jason, Nov 10, 2026): a shared link NEVER carries teacher
     mode. When a teacher set is on screen the link carries the set itself
     (tShareURL with teacher mode stripped); otherwise it is the plain
     settings link, which settingsToURL builds without the flag anyway. */
  var url=(T&&T.view)?tShareURL(false):(location.origin+tStripTeacher(settingsToURL()));
  var code=tLinkCodeFor(url);
  if(code){
    var q=url.split("?")[1]||"";
    try{sessionStorage.setItem("raCodePayload",JSON.stringify({code:code,q:q}));}catch(e){}
    url=location.origin+location.pathname+"?course="+encodeURIComponent(new URLSearchParams(q).get("course")||"")+"&codeopen="+code;
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url);}
  $("poolInfo").textContent=L9("Link copied (or copy it from the address bar): ","Lien copié (ou copie-le depuis la barre d'adresse) : ")+url;
  history.replaceState(null,"",url.slice(location.origin.length));
});
''', '', count=1)
rep('+\'<p class="scoreline" id="score"></p>\';',
    '+\'<p class="scoreline" id="score"></p><p class="setctl"><button type="button" id="againBtnTop">\'+L9("New set of questions","Nouvelle série de questions")+\'</button> <button type="button" class="alt" id="shareSetBtnTop">\'+L9("Share this set","Partager cet ensemble")+\'</button></p><div class="sharebox" id="shareBoxTop"><div id="shareOutTop"></div><p id="shareStatTop"></p></div>\';', count=1)
rep('  if($("shareSetBtn"))$("shareSetBtn").addEventListener("click",shareCurrentSet);',
    '  if($("shareSetBtn"))$("shareSetBtn").addEventListener("click",shareCurrentSet);\n  if($("againBtnTop"))$("againBtnTop").addEventListener("click",startOnline);\n  if($("shareSetBtnTop"))$("shareSetBtnTop").addEventListener("click",shareCurrentSet);', count=1)
rep('<button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button></div><div class="trow tlinkopts">',
    '<button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button><button type="button" class="alt" id="tCopyRecipeBtn">\'+L9("Copy link: different questions for everyone","Copier le lien : des questions différentes pour tout le monde")+\'</button></div><div class="trow tlinkopts">', count=1)
rep('  var ct=$("tCopyTeacherBtn");if(ct)ct.addEventListener("click",function(){tCopyLink(true,$("tStatus"));});',
    '  var ct=$("tCopyTeacherBtn");if(ct)ct.addEventListener("click",function(){tCopyLink(true,$("tStatus"));});\n  var cr=$("tCopyRecipeBtn");if(cr)cr.addEventListener("click",function(){tCopyRecipeLink($("tStatus"));});', count=1)
# ---------- Rally button in the online teacher bar (Dec 1, 2026) ----------
# The same commission as the share-box button, second surface:
# the online teacher bar's first row gains the Rally button and
# the testing note beside the copy buttons, rendered only while
# the current set holds a multiple choice question (tBarHtml
# runs on every render of the bar, so the guard re-evaluates as
# the teacher edits). The exam and sheet teacher panels are
# printed-paper surfaces and stay untouched. The click resolves
# the current set's code through tRallyLaunch (in the link
# sharing helpers above).
rep('<button type="button" class="alt" id="tCopyRecipeBtn">\'+L9("Copy link: different questions for everyone","Copier le lien : des questions différentes pour tout le monde")+\'</button></div><div class="trow tlinkopts">',
    '<button type="button" class="alt" id="tCopyRecipeBtn">\'+L9("Copy link: different questions for everyone","Copier le lien : des questions différentes pour tout le monde")+\'</button>\'+(tSetHasMc()?\'<button type="button" class="alt" id="tRallyBtn">\'+L9("Play this set in Review Rally","Jouer cet ensemble dans Review Rally")+\'</button> \'+tRallyNoteHtml("span"):\'\')+\'</div><div class="trow tlinkopts">', count=1)
rep('  var cr=$("tCopyRecipeBtn");if(cr)cr.addEventListener("click",function(){tCopyRecipeLink($("tStatus"));});',
    '  var cr=$("tCopyRecipeBtn");if(cr)cr.addEventListener("click",function(){tCopyRecipeLink($("tStatus"));});\n  var trb=$("tRallyBtn");if(trb)trb.addEventListener("click",function(){tRallyLaunch();});', count=1)


# ---------- seed word box removal (Nov 26, 2026, Jason's ruling) ----------
# The seed word box in Advanced Tools is retired: copying a set link
# now mints a set code that carries the exact questions, which has
# absorbed the seed's job. The seed machinery stays: seed links
# already shared must keep dealing the same set, printed seeded sets
# keep deriving their stable codes, and the stream draws run on
# seeds throughout. The catch this section handles: the input was
# also the session's storage slot for the seed. applyURL copied an
# incoming seed parameter into the input, and settings() read it
# back out. Removing the box without rewiring those reads would
# silently break every seed link in the wild, so the seed moves to
# a SEEDVAL variable: applyURL stores it, settings() and the face
# line read it. No teacher-facing seed control remains.
# rep('var sessionSeed="";var _suppressSeedOnce=false;',
#     'var sessionSeed="";var _suppressSeedOnce=false;var SEEDVAL="";', count=1)
# rep('    <div class="group">\n      <h3>Same problems for everyone</h3>\n      <div class="adv">\n        <label>Seed word or phrase (optional)\n          <input type="text" id="seedIn" placeholder="e.g. Period 3 Tuesday">\n        </label>\n        <button type="button" id="seedGen" class="alt">Make one up</button>\n      </div>\n      <p class="hint">Set a seed, then use Copy link below: every student who opens the link gets the exact same questions in the same order. Leave it blank and each student gets a fresh set. Students never type the seed word; it only shapes the link the teacher copies.</p>\n    </div>\n',
#     '', count=1)
# rep('  if(p.get("seed")&&$("seedIn"))$("seedIn").value=p.get("seed");',
#     '  if(p.get("seed"))SEEDVAL=String(p.get("seed")).trim();', count=1)
# rep('    seed:($("seedIn")?$("seedIn").value.trim():""),',
#     '    seed:(typeof SEEDVAL!=="undefined"?SEEDVAL:""),', count=1)
# rep('  if($("seedIn")&&$("seedIn").value.trim())d+=L9(" Your teacher picked these problems, so everyone gets the same set."," Ton enseignant a choisi ces problèmes, alors tout le monde a la même série.");',
#     '  if(typeof SEEDVAL!=="undefined"&&SEEDVAL)d+=L9(" Your teacher picked these problems, so everyone gets the same set."," Ton enseignant a choisi ces problèmes, alors tout le monde a la même série.");', count=1)
# rep('$("seedGen").addEventListener("click",function(){var words=["otter","maple","harbour","compass","lantern","meadow","pebble","willow","falcon","juniper","birch","cove"];$("seedIn").value=pick(words)+"-"+ri(10,99);refreshFace();});\n$("seedIn").addEventListener("input",refreshFace);',
#     '', count=1)

# ---------- seed word box phase-out notice (Nov 26, 2026, Jason's ruling) ----------
# The box stays for about a month with an on-screen notice, then it
# is dropped (the removal reps above, kept commented on file, carry
# the SEEDVAL rewiring the drop needs). The notice sits directly
# under the seed help line in the Same problems for everyone group.
rep('<p class="hint">Set a seed, then use Copy link below: every student who opens the link gets the exact same questions in the same order. Leave it blank and each student gets a fresh set. Students never type the seed word; it only shapes the link the teacher copies.</p>',
    '<p class="hint">Set a seed, then use Copy link below: every student who opens the link gets the exact same questions in the same order. Leave it blank and each student gets a fresh set. Students never type the seed word; it only shapes the link the teacher copies.</p>\n      <p class="hint">Being phased out: you no longer need to put a code here. When your questions are dealt, the Share this set button that appears with them does the same work, and gives you a short set code to share instead. Any set already shared using this box will keep working.</p>', count=1)


# ---------- calculus placement test scope (Nov 27, 2026) ----------
# Entries flagged cpt (a property set in the bank module, the
# way enrich and pkFlag are set) are Math 3208's Calculus
# Placement Test pool, mined from released CPT samples. The
# default is out, everywhere: poolFor excludes them unless the
# teacher bank picker is open (PICKER_SCOPE, the mining surface,
# where they are listed and marked) or the CPT-only practice
# scope is active. cptOnlyActive follows pkIncluded's shape:
# the hidCtl stash wins (set from the cpt=1 link parameter by
# applyURL, which also checks the box), else the builder
# checkbox cptChk when its row is visible, else false. In
# CPT-only mode drawSet restricts the practice pool to cpt
# entries (within the units selected on the builder). Composed
# tests and exams filter cpt entries unconditionally, beside
# the enrichment filters. The builder row is static and hidden
# for every course, the way pkInRow is; it is unhidden only
# where the bank carries cpt entries (Math 3208).
rep('    if(e.enrich&&!(typeof enrichIncluded==="function"&&enrichIncluded()))return false;',
    '    if(e.enrich&&!(typeof enrichIncluded==="function"&&enrichIncluded()))return false;\n    if(e.cpt&&!(typeof PICKER_SCOPE!=="undefined"&&PICKER_SCOPE)&&!(typeof cptOnlyActive==="function"&&cptOnlyActive()))return false;', count=1)  # CPT: poolFor cpt exclusion
rep('if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});',
    'if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n  if(typeof cptOnlyActive==="function"&&cptOnlyActive())pool=pool.filter(function(e){return !!e.cpt;});', count=1)  # CPT: drawSet cpt-only filter
rep('pool=pool.filter(function(e){return !e.enrich;});',
    'pool=pool.filter(function(e){return !e.enrich;});\n  pool=pool.filter(function(e){return !e.cpt;});', count=1)  # CPT: exam filter cpt (compose)
rep('pool=pool.filter(function(e){return !e.enrich&&!e.noCompose;});',
    'pool=pool.filter(function(e){return !e.enrich&&!e.cpt&&!e.noCompose;});', count=1)  # CPT: exam filter cpt (teacher pool)
rep('pkIn:false,pkOnly:false,',
    'pkIn:false,pkOnly:false,cptOnly:false,', count=1)  # CPT: hidCtl cptOnly
rep('pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk"),bm=$("bmIn"),xm=$("testXMcIn"),xc=$("testXCrIn"),om=$("oMcIn"),of=$("oFiIn");\n  if(mc)hidCtl.mc=mc.value;\n  if(nc)hidCtl.nc=nc.value;\n  if(om)hidCtl.omc=om.value;\n  if(of)hidCtl.ofi=of.value;\n  if(l1&&l2&&l3)hidCtl.mix=[l1.value,l2.value,l3.value];\n  if(pk)hidCtl.pk=!!pk.checked;\n  if(en)hidCtl.enr=!!en.checked;\n  if(pi)hidCtl.pkIn=!!pi.checked;',
    'pk=$("pkChk"),en=$("enrChk"),pi=$("pkInChk"),bm=$("bmIn"),xm=$("testXMcIn"),xc=$("testXCrIn"),om=$("oMcIn"),of=$("oFiIn"),ct=$("cptChk");\n  if(mc)hidCtl.mc=mc.value;\n  if(nc)hidCtl.nc=nc.value;\n  if(om)hidCtl.omc=om.value;\n  if(of)hidCtl.ofi=of.value;\n  if(l1&&l2&&l3)hidCtl.mix=[l1.value,l2.value,l3.value];\n  if(pk)hidCtl.pk=!!pk.checked;\n  if(en)hidCtl.enr=!!en.checked;\n  if(pi)hidCtl.pkIn=!!pi.checked;\n  if(ct)hidCtl.cptOnly=!!ct.checked;', count=1)  # CPT: settings reader cpt var+stash
rep('pkOnly:pkOnlyActive(),',
    'pkOnly:pkOnlyActive(),\n    cptOnly:cptOnlyActive(),', count=1)  # CPT: settings object cptOnly
rep('if(s.pkOnly)p.set("pkonly","1");',
    'if(s.pkOnly)p.set("pkonly","1");\n  if(s.cptOnly)p.set("cpt","1");', count=1)  # CPT: settingsToURL cpt
rep('if(p.get("pkonly")==="1"){hidCtl.pkOnly=true;}',
    'if(p.get("pkonly")==="1"){hidCtl.pkOnly=true;}\n  if(p.get("cpt")==="1"){hidCtl.cptOnly=true;if($("cptChk"))$("cptChk").checked=true;}', count=1)  # CPT: applyURL cpt
rep('<div class="adv" id="pkInRow" hidden>\n      <label class="chk"><input type="checkbox" id="pkInChk"> Include prior knowledge questions</label>\n    </div>',
    '<div class="adv" id="pkInRow" hidden>\n      <label class="chk"><input type="checkbox" id="pkInChk"> Include prior knowledge questions</label>\n    </div>\n    <div class="adv" id="cptRow" hidden>\n      <label class="chk"><input type="checkbox" id="cptChk"> Calculus Placement Test questions only</label>\n    </div>', count=1)  # CPT: builder cptRow markup
rep('(e.enrich?\' <span class="tag enr">Enrichment</span>\':"")',
    '(e.enrich?\' <span class="tag enr">Enrichment</span>\':"")+(e.cpt?\' <span class="tag cpt">Placement test</span>\':"")', count=1)  # CPT: tags cpt pill
rep('(e.enrich?" \\u00B7 Enrichment":"")',
    '(e.enrich?" \\u00B7 Enrichment":"")+(e.cpt?" \\u00B7 Placement test":"")', count=1)  # CPT: picker list cpt marker
rep('function refreshPkToggle(){\n  var row=document.getElementById("pkInRow");\n  if(!row)return;\n  var show=poolFor(state.units,[],false).some(function(e){return typeof isPK==="function"&&isPK(e);});\n  row.hidden=!show;\n}',
    'function refreshPkToggle(){\n  var row=document.getElementById("pkInRow");\n  if(!row)return;\n  var show=poolFor(state.units,[],false).some(function(e){return typeof isPK==="function"&&isPK(e);});\n  row.hidden=!show;\n}\nfunction refreshCptToggle(){\n  var row=document.getElementById("cptRow");\n  if(!row)return;\n  var show=BANK.some(function(e){return !!e.cpt&&state.units.indexOf(e.unit)>=0;});\n  row.hidden=!show;\n}', count=1)  # CPT: refreshCptToggle definition
rep('function updatePoolInfo(){refreshFace();refreshPkCheckBtn();refreshPkToggle();',
    'function updatePoolInfo(){refreshFace();refreshPkCheckBtn();refreshPkToggle();refreshCptToggle();', count=1)  # CPT: updatePoolInfo calls refreshCptToggle
rep('#pkInRow[hidden]{display:none;}',
    '#pkInRow[hidden]{display:none;}\n  #cptRow[hidden]{display:none;}', count=1)  # CPT: cptRow hidden CSS
rep('function pkIncluded(){\n  var el=null;\n  try{el=document.getElementById("pkInChk");}catch(err){}\n  if(el){var row=null;try{row=document.getElementById("pkInRow");}catch(err){}\n    if(row&&row.hidden)return false;\n    return !!el.checked;}\n  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.pkIn:false;\n}',
    'function pkIncluded(){\n  var el=null;\n  try{el=document.getElementById("pkInChk");}catch(err){}\n  if(el){var row=null;try{row=document.getElementById("pkInRow");}catch(err){}\n    if(row&&row.hidden)return false;\n    return !!el.checked;}\n  return (typeof hidCtl!=="undefined"&&hidCtl)?!!hidCtl.pkIn:false;\n}\nfunction cptOnlyActive(){\n  if((typeof hidCtl!=="undefined"&&hidCtl)&&hidCtl.cptOnly)return true;\n  var el=null;\n  try{el=document.getElementById("cptChk");}catch(err){}\n  if(el){var row=null;try{row=document.getElementById("cptRow");}catch(err){}\n    if(row&&row.hidden)return false;\n    return !!el.checked;}\n  return false;\n}', count=1)  # CPT: cptOnlyActive definition (beside pkIncluded)

# ---------- solution gate (Dec 2, 2026, Jason's commission) ----------
# In student view the "Show worked solution" button renders
# disabled and unlocks only when the question records its first
# attempt: a Check on a multiple choice or numeric question, or a
# submitted written answer. The unlock rides the app's existing
# attempt recording (checkQ's first-check block, the prose reveal
# both written-answer flows open with, the self-rating record, and
# gradeAll in check-at-the-end mode), and the restore paths
# re-unlock from the restored state, so no parallel state is kept.
# Teacher view is exempt: the button renders enabled and the
# toggle never refuses. The Hint and worked example buttons are
# untouched, as are print, set codes, the composer and Rally.
# Side effect, intended by the commission: in student view a
# solution can no longer be opened before the first recorded
# result, so the Nov 15, 2026 help tracking's solution arm
# (noteHelp "sol") can no longer fire for a student; hint and
# example help tracking are unchanged.
rep("'<button type=\"button\" class=\"alt\" data-sol=\"'+i+'\">'+L9(\"Show worked solution\",\"Voir la solution détaillée\")+'</button></p>",
    "'<button type=\"button\" class=\"alt\" data-sol=\"'+i+'\"'+(TEACHER?'':' disabled')+'>'+L9(\"Show worked solution\",\"Voir la solution détaillée\")+'</button></p>", count=1)  # solution gate: student render starts disabled
rep("function toggleSolution(i){var sol=$(\"sol\"+i);if(!sol)return;var open=sol.classList.toggle(\"show\");setSolLabel(i,open);if(open){closeScaffolding(i);noteHelp(i,\"sol\");}}",
    "function toggleSolution(i){var sol=$(\"sol\"+i);if(!sol)return;if(!TEACHER){var sb=document.querySelector('[data-sol=\"'+i+'\"]');if(sb&&sb.disabled)return;}var open=sol.classList.toggle(\"show\");setSolLabel(i,open);if(open){closeScaffolding(i);noteHelp(i,\"sol\");}}\nfunction unlockSol(i){var b=document.querySelector('[data-sol=\"'+i+'\"]');if(b)b.disabled=false;}", count=1)  # solution gate: toggle refuses while locked; unlockSol helper
rep("if(!fb.dataset.done){checkedCount++;if(ok)correctCount++;fb.dataset.done=\"1\";setResults[i]={ok:ok,inds:(q._entry?q._entry.indicators.slice():[])};updateScore();maybeSummary();}",
    "if(!fb.dataset.done){checkedCount++;if(ok)correctCount++;fb.dataset.done=\"1\";setResults[i]={ok:ok,inds:(q._entry?q._entry.indicators.slice():[])};updateScore();maybeSummary();unlockSol(i);}", count=1)  # solution gate: first recorded check unlocks
rep("function proseReveal(i){\n  var sol=$(\"sol\"+i);if(sol&&!sol.classList.contains(\"show\")){sol.classList.add(\"show\");setSolLabel(i,true);}\n  closeScaffolding(i);",
    "function proseReveal(i){\n  var sol=$(\"sol\"+i);if(sol&&!sol.classList.contains(\"show\")){sol.classList.add(\"show\");setSolLabel(i,true);}\n  unlockSol(i);\n  closeScaffolding(i);", count=1)  # solution gate: written-answer reveal unlocks
rep("  setResults[i]={ok:ok,inds:(q._entry?q._entry.indicators.slice():[])};\n  applyRateVisual(i,rate);",
    "  setResults[i]={ok:ok,inds:(q._entry?q._entry.indicators.slice():[])};\n  unlockSol(i);\n  applyRateVisual(i,rate);", count=1)  # solution gate: self-rating record unlocks
rep("for(var j=0;j<current.length;j++)$(\"sol\"+j).classList.add(\"show\");",
    "for(var j=0;j<current.length;j++){$(\"sol\"+j).classList.add(\"show\");unlockSol(j);}", count=1)  # solution gate: gradeAll unlocks every question
rep("    if(o.sol){var sl=$(\"sol\"+i);if(sl)sl.classList.add(\"show\");}",
    "    if(o.sol){var sl=$(\"sol\"+i);if(sl)sl.classList.add(\"show\");}\n    if(o.done||o.sol)unlockSol(i);", count=1)  # solution gate: teacher set restore re-unlocks
rep("if(T.endGraded){endGraded=true;for(var j=0;j<current.length;j++){var s2=$(\"sol\"+j);if(s2)s2.classList.add(\"show\");}",
    "if(T.endGraded){endGraded=true;for(var j=0;j<current.length;j++){var s2=$(\"sol\"+j);if(s2)s2.classList.add(\"show\");unlockSol(j);}", count=1)  # solution gate: teacher graded restore unlocks all
rep("if(endGraded){for(var j=0;j<current.length;j++){var s2=$(\"sol\"+j);if(s2){s2.classList.add(\"show\");setSolLabel(j,true);}}",
    "if(endGraded){for(var j=0;j<current.length;j++){var s2=$(\"sol\"+j);if(s2){s2.classList.add(\"show\");setSolLabel(j,true);}unlockSol(j);}", count=1)  # solution gate: session graded restore unlocks all

# ---------- practice package (Dec 2, 2026, Jason's commission) ----------
# Four changes, practice and sheet paths only; the test/exam
# composer, course presets, test maps and Rally are untouched.
# (1) Topic view: courses whose registry record carries a
# topicMap (Math 2201 today) gain an Indicator view / Topic view
# toggle in the practice picker; topic membership derives from
# the map at run time, no bank entry is retagged, and composed
# tests never see topics. (2) Three counts: the online and sheet
# draws split the old fill-in / constructed-response count into
# numeric and written counts by dealt question type, with
# mixed entries pinned to their part; new online defaults are
# 10 multiple choice, 3 numeric, 0 written. Links carrying the
# old two-count shape (omc/ofi, or mc/nc for sheets) engage a
# legacy mode that runs the pre-change draw verbatim and
# serializes back in the old shape, so an opened set's address,
# and therefore its registry dedupe identity, is preserved.
# (3) The practice level mix default becomes 20/70/10 (a course
# defaultMix other than the old 20/60/20 still governs, and a
# teacher-set mix is respected as set), and drawSet gains loose
# backfill: a band that cannot fill its target deals unused
# entries from the other bands, flex band (Level 2) first,
# before any entry is reused, so the set reaches its count with
# fresh questions instead of repeating a thin band's few.
# (4) Ramp ordering: practice and sheet sets present grouped by
# grain (topics in teaching order in topic view, otherwise units
# in registry order), levels ascending inside the group, shuffled
# inside a level band. The ramp supersedes both the unit sort
# and the shuffle in the practice/sheet draws, including legacy
# draws (order is presentation, not composition); the order
# setting keeps its meaning nowhere else, since these draws were
# its only consumers. Prerequisite-check draws keep their own
# ordering discipline, untouched.
practice3 = (ROOT / "snippets" / "practice3.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep("function drawOnlineSet(s,units,inds,cap){",
    practice3 + "\nfunction drawOnlineSet(s,units,inds,cap){", count=1)  # practice package: helpers, three-part draws, topic picker
rep("function drawOnlineSet(s,units,inds,cap){\n  /* Floor coordination for the two-count split (Ruling 12,",
    "function drawOnlineSet(s,units,inds,cap){\n  /* Three-count split (Dec 2, 2026): unless the settings carry\n     the legacy two-count shape (a pre-change link's omc/ofi),\n     the draw runs as three parts in drawOnlineSet3\n     (snippets/practice3.js.txt). The body below is the legacy\n     two-count draw, kept verbatim so an old link composes\n     exactly the set it always composed. */\n  if(!s.oFiLegacy)return drawOnlineSet3(s,units,inds,cap);\n  /* Floor coordination for the two-count split (Ruling 12,", count=1)  # practice package: online draw dispatch
rep("function drawSheetSet(s){\n  /* Floor coordination for the sheet two parts (Ruling 12,",
    "function drawSheetSet(s){\n  /* Three-count split (Dec 2, 2026): unless the settings carry\n     the legacy combined constructed-response count (a\n     pre-change link's nc), the sheet draw runs as three parts\n     in drawSheetSet3 (snippets/practice3.js.txt). The body\n     below is the legacy two-part draw, kept verbatim. */\n  if(!s.sheetLegacy)return drawSheetSet3(s);\n  /* Floor coordination for the sheet two parts (Ruling 12,", count=1)  # practice package: sheet draw dispatch
rep("        <label>Multiple choice\n          <input type=\"number\" id=\"oMcIn\" min=\"0\" max=\"60\" value=\"7\">\n        </label>\n        <label>Fill-in\n          <input type=\"number\" id=\"oFiIn\" min=\"0\" max=\"60\" value=\"3\">\n        </label>",
    "        <label>Multiple choice\n          <input type=\"number\" id=\"oMcIn\" min=\"0\" max=\"60\" value=\"10\">\n        </label>\n        <label>Numeric\n          <input type=\"number\" id=\"oNumIn\" min=\"0\" max=\"60\" value=\"3\">\n        </label>\n        <label>Written\n          <input type=\"number\" id=\"oWrIn\" min=\"0\" max=\"60\" value=\"0\">\n        </label>", count=1)  # practice package: online counts markup (10 MC, 3 numeric, 0 written)
rep("        <label>Multiple choice\n          <input type=\"number\" id=\"mcCountIn\" min=\"0\" max=\"60\" value=\"10\">\n        </label>\n        <label>Constructed Response\n          <input type=\"number\" id=\"ncCountIn\" min=\"0\" max=\"60\" value=\"5\">\n        </label>",
    "        <label>Multiple choice\n          <input type=\"number\" id=\"mcCountIn\" min=\"0\" max=\"60\" value=\"10\">\n        </label>\n        <label>Numeric\n          <input type=\"number\" id=\"ncNumIn\" min=\"0\" max=\"60\" value=\"2\">\n        </label>\n        <label>Written\n          <input type=\"number\" id=\"ncWrIn\" min=\"0\" max=\"60\" value=\"3\">\n        </label>", count=1)  # practice package: sheet counts markup (CR 5 splits as 2 numeric, 3 written)
rep("    <p class=\"hint\" style=\"margin:10px 0 4px;\">By indicator (optional, leave all unchecked to use every indicator in the units you picked):</p>\n    <div class=\"indbox\" id=\"indBox\"></div>",
    "    <div id=\"viewRow\" style=\"margin:10px 0 2px;\" hidden></div>\n    <p class=\"hint\" id=\"indHint\" style=\"margin:10px 0 4px;\">By indicator (optional, leave all unchecked to use every indicator in the units you picked):</p>\n    <div class=\"indbox\" id=\"indBox\"></div>\n    <p class=\"hint\" id=\"topicHint\" style=\"margin:10px 0 4px;\" hidden></p>\n    <div class=\"indbox\" id=\"topicBox\" hidden></div>", count=1)  # practice package: view toggle and topic box containers
rep("    \"Fill-in\":\"Réponse courte\",",
    "    \"Fill-in\":\"Réponse courte\",\n    \"Numeric\":\"Numérique\",\n    \"Written\":\"Réponse écrite\",", count=1)  # practice package: French labels for the new counts

rep("var state={units:[],inds:[],midCap:false,finalCap:false,testSel:null};",
    "var state={units:[],inds:[],midCap:false,finalCap:false,testSel:null,view:\"ind\",topics:[]};", count=1)  # practice package: picker view state
rep("var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix?window.__COURSE.defaultMix.slice():[20,60,20]),pk:false,enr:false,pkIn:false,pkOnly:false,cptOnly:false,pkGroups:null,bm:\"on\",txmc:0,txcr:0,omc:7,ofi:3};",
    "var hidCtl={mc:10,nc:5,mix:(window.__COURSE&&window.__COURSE.defaultMix&&window.__COURSE.defaultMix.join()!==\"20,60,20\"?window.__COURSE.defaultMix.slice():[20,70,10]),pk:false,enr:false,pkIn:false,pkOnly:false,cptOnly:false,pkGroups:null,bm:\"on\",txmc:0,txcr:0,omc:10,ofi:3,onum:3,owr:0,ncnum:2,ncwr:3};", count=1)  # practice package: stash defaults (mix 20/70/10, counts)
rep("var ONLINE_SPLIT=true;",
    "var ONLINE_SPLIT=true;\nvar OFI_LEGACY=false;\nvar SHEET_LEGACY=false;", count=1)  # practice package: legacy shape flags
rep("  var tot=mix[0]+mix[1]+mix[2];if(tot<=0)mix=[20,60,20],tot=100;",
    "  var tot=mix[0]+mix[1]+mix[2];if(tot<=0)mix=[20,70,10],tot=100;", count=1)  # practice package: levelTargets fallback mix
rep("function readInds(){\n  state.inds=Array.prototype.map.call(document.querySelectorAll(\".indChk:checked\"),function(cb){return cb.value;});\n}",
    "function readInds(){\n  if(state.view===\"topic\"){state.inds=state.topics.length?topicInds():[];return;}\n  state.inds=Array.prototype.map.call(document.querySelectorAll(\".indChk:checked\"),function(cb){return cb.value;});\n}", count=1)  # practice package: topic view derives the indicator scope
rep("  Array.prototype.forEach.call(document.querySelectorAll(\".indChk\"),function(cb){\n    cb.addEventListener(\"change\",function(){state.midCap=false;state.finalCap=false;state.testSel=null;tTestSelSync();tMathTestSync();readInds();updatePoolInfo();});\n  });\n}",
    "  Array.prototype.forEach.call(document.querySelectorAll(\".indChk\"),function(cb){\n    cb.addEventListener(\"change\",function(){state.midCap=false;state.finalCap=false;state.testSel=null;tTestSelSync();tMathTestSync();readInds();updatePoolInfo();});\n  });\n  renderTopicToggle();applyViewVisibility();renderTopics();\n}", count=1)  # practice package: keep the topic picker in step with the indicator picker
rep("  var mc=$(\"mcCountIn\"),nc=$(\"ncCountIn\"),l1=$(\"lv1\"),l2=$(\"lv2\"),l3=$(\"lv3\"),pk=$(\"pkChk\"),en=$(\"enrChk\"),pi=$(\"pkInChk\"),bm=$(\"bmIn\"),xm=$(\"testXMcIn\"),xc=$(\"testXCrIn\"),om=$(\"oMcIn\"),of=$(\"oFiIn\"),ct=$(\"cptChk\");",
    "  var mc=$(\"mcCountIn\"),nc=$(\"ncCountIn\"),l1=$(\"lv1\"),l2=$(\"lv2\"),l3=$(\"lv3\"),pk=$(\"pkChk\"),en=$(\"enrChk\"),pi=$(\"pkInChk\"),bm=$(\"bmIn\"),xm=$(\"testXMcIn\"),xc=$(\"testXCrIn\"),om=$(\"oMcIn\"),of=$(\"oFiIn\"),on=$(\"oNumIn\"),ow=$(\"oWrIn\"),nn=$(\"ncNumIn\"),nw=$(\"ncWrIn\"),ct=$(\"cptChk\");", count=1)  # practice package: teacher gate reads the new count controls
rep("  if(om)hidCtl.omc=om.value;\n  if(of)hidCtl.ofi=of.value;",
    "  if(om)hidCtl.omc=om.value;\n  if(of)hidCtl.ofi=of.value;\n  if(on)hidCtl.onum=on.value;\n  if(ow)hidCtl.owr=ow.value;\n  if(nn)hidCtl.ncnum=nn.value;\n  if(nw)hidCtl.ncwr=nw.value;", count=1)  # practice package: teacher gate stashes the new counts
rep("  if(ONLINE_SPLIT&&!pkOnlyActive()){var _om0=$(\"oMcIn\"),_of0=$(\"oFiIn\"),_ci0=$(\"countIn\");if(_om0&&_of0&&_ci0)_ci0.value=(Math.max(0,Math.min(60,+_om0.value||0)))+(Math.max(0,Math.min(60,+_of0.value||0)));}",
    "  if(ONLINE_SPLIT&&!pkOnlyActive()){var _ci0=$(\"countIn\");if(_ci0)_ci0.value=(Math.max(0,Math.min(60,+tCtlVal(\"oMcIn\",hidCtl.omc)||0)))+(OFI_LEGACY?(Math.max(0,Math.min(60,+hidCtl.ofi||0))):(Math.max(0,Math.min(60,+tCtlVal(\"oNumIn\",hidCtl.onum)||0)))+(Math.max(0,Math.min(60,+tCtlVal(\"oWrIn\",hidCtl.owr)||0))));}", count=1)  # practice package: legacy count mirrors the three counts
rep("    oMc:Math.max(0,Math.min(60,+tCtlVal(\"oMcIn\",hidCtl.omc)||0)),\n    oFi:Math.max(0,Math.min(60,+tCtlVal(\"oFiIn\",hidCtl.ofi)||0)),\n    oSplit:ONLINE_SPLIT,\n    mcCount:Math.max(0,Math.min(60,+tCtlVal(\"mcCountIn\",hidCtl.mc)||0)),\n    ncCount:Math.max(0,Math.min(60,+tCtlVal(\"ncCountIn\",hidCtl.nc)||0)),",
    "    oMc:Math.max(0,Math.min(60,+tCtlVal(\"oMcIn\",hidCtl.omc)||0)),\n    oNum:Math.max(0,Math.min(60,+tCtlVal(\"oNumIn\",hidCtl.onum)||0)),\n    oWr:Math.max(0,Math.min(60,+tCtlVal(\"oWrIn\",hidCtl.owr)||0)),\n    oFi:OFI_LEGACY?Math.max(0,Math.min(60,+hidCtl.ofi||0)):(Math.max(0,Math.min(60,+tCtlVal(\"oNumIn\",hidCtl.onum)||0)))+(Math.max(0,Math.min(60,+tCtlVal(\"oWrIn\",hidCtl.owr)||0))),\n    oFiLegacy:OFI_LEGACY,\n    oSplit:ONLINE_SPLIT,\n    mcCount:Math.max(0,Math.min(60,+tCtlVal(\"mcCountIn\",hidCtl.mc)||0)),\n    ncNum:Math.max(0,Math.min(60,+tCtlVal(\"ncNumIn\",hidCtl.ncnum)||0)),\n    ncWr:Math.max(0,Math.min(60,+tCtlVal(\"ncWrIn\",hidCtl.ncwr)||0)),\n    ncCount:SHEET_LEGACY?Math.max(0,Math.min(60,+hidCtl.nc||0)):(Math.max(0,Math.min(60,+tCtlVal(\"ncNumIn\",hidCtl.ncnum)||0)))+(Math.max(0,Math.min(60,+tCtlVal(\"ncWrIn\",hidCtl.ncwr)||0))),\n    sheetLegacy:SHEET_LEGACY,\n    view:state.view,\n    topics:state.topics.slice(),", count=1)  # practice package: settings carry the three counts and the view

rep("  var missing=0;\n  for(var L=1;L<=3;L++){missing+=take(L,targets[L-1]);}\n  var short=0;",
    "  var missing=0;\n  for(var L=1;L<=3;L++){missing+=take(L,targets[L-1]);}\n  var short=0;\n  if(missing>0){ // loose backfill (Dec 2, 2026): fill the shortfall from\n    // unused entries in the other bands, the flex band (Level 2) first,\n    // before any entry is reused, so a thin band deals fresh questions\n    // from the neighbouring bands instead of repeating its own few.\n    // The indicator floor reservations above already ran, so coverage\n    // still wins over the mix, as the floor build established.\n    var bfPri={2:0,1:1,3:2};\n    var bfRest=shuffle(pool.filter(function(e){return !used[e.id];}));\n    bfRest.sort(function(a,b){return bfPri[a.level]-bfPri[b.level];});\n    var bj=0;while(missing>0&&bj<bfRest.length){chosen.push(bfRest[bj]);used[bfRest[bj].id]=1;bj++;missing--;}\n  }", count=1)  # practice package: loose backfill in drawSet
rep("  if(orderMode===\"unit\"){items.sort(function(a,b){return a._entry.unit-b._entry.unit;});}\n  else{items=shuffle(items);\n    // keep repeats of the same question shape from landing side by side:\n    // place the most-repeated remaining shape first whenever it can go in\n    var spread=[],rest=items.slice();\n    while(rest.length){\n      var lastE=spread.length?spread[spread.length-1]._entry.id:null;\n      var rc={};rest.forEach(function(q){rc[q._entry.id]=(rc[q._entry.id]||0)+1;});\n      var ix=-1,best=-1;\n      rest.forEach(function(q,i){if(q._entry.id!==lastE&&rc[q._entry.id]>best){best=rc[q._entry.id];ix=i;}});\n      if(ix<0)ix=0;\n      spread.push(rest.splice(ix,1)[0]);\n    }\n    items=spread;}",
    "  /* Ramp ordering (Dec 2, 2026): the set presents grouped by\n     grain (units in registry order here), levels ascending\n     inside the group, shuffled inside a level band. The\n     orderMode argument no longer chooses the presentation in\n     this draw; the split draws re-ramp by topic grain when the\n     set was built in topic view. */\n  items=rampSortItems(items,null);", count=1)  # practice package: ramp ordering in drawSet
rep("  var mcItems=mc.items.map(fixMc),fiItems=fi.items.map(fixFi);\n  var items=mcItems.concat(fiItems);\n  if(s.order===\"unit\"){items.sort(function(a,b){return a._entry.unit-b._entry.unit;});}\n  else{items=shuffle(items);}",
    "  var mcItems=mc.items.map(fixMc),fiItems=fi.items.map(fixFi);\n  var items=rampSortItems(mcItems.concat(fiItems),s);", count=1)  # practice package: ramp ordering, legacy online draw
rep("  var items=mc.items.map(function(q){return fixType(q,true);}).concat(nc.items.map(function(q){return fixType(q,false);}));\n  if(s.order===\"unit\"){items.sort(function(a,b){return a._entry.unit-b._entry.unit;});}\n  else{items=shuffle(items);}",
    "  var items=mc.items.map(function(q){return fixType(q,true);}).concat(nc.items.map(function(q){return fixType(q,false);}));\n  items=rampSortItems(items,s);", count=1)  # practice package: ramp ordering, legacy sheet draw
rep("  if(_osplit&&(s.oMc+s.oFi)<1){$(\"session\").innerHTML='<div class=\"card\"><p>'+L9(\"Set the Multiple choice and Fill-in counts to at least one question in total, then start again.\",\"Règle les nombres de questions à choix multiple et à réponse courte à au moins une question au total, puis recommence.\")+'</p></div>';return;}",
    "  if(_osplit&&(s.oMc+s.oFi)<1){$(\"session\").innerHTML='<div class=\"card\"><p>'+L9(\"Set the Multiple choice, Numeric and Written counts to at least one question in total, then start again.\",\"Règle les nombres de questions à choix multiple, numériques et à réponse écrite à au moins une question au total, puis recommence.\")+'</p></div>';return;}", count=1)  # practice package: online zero-count message names the three counts
rep("  if(_osplit&&(res.shortMc||res.shortFi)){\n    var _sp=[];\n    if(res.shortMc)_sp.push(L9(\"only \"+res.mcDistinct+\" different multiple choice questions are available yet, of the \"+s.oMc+\" you asked for\",\"seulement \"+res.mcDistinct+\" questions à choix multiple différentes sont disponibles pour le moment, sur les \"+s.oMc+\" demandées\"));\n    if(res.shortFi)_sp.push(L9(\"only \"+res.fiDistinct+\" different fill-in questions are available yet, of the \"+s.oFi+\" you asked for\",\"seulement \"+res.fiDistinct+\" questions à réponse courte différentes sont disponibles pour le moment, sur les \"+s.oFi+\" demandées\"));",
    "  if(_osplit&&(res.shortMc||res.shortFi||res.shortNum||res.shortWr)){\n    var _sp=[];\n    if(res.shortMc)_sp.push(L9(\"only \"+res.mcDistinct+\" different multiple choice questions are available yet, of the \"+s.oMc+\" you asked for\",\"seulement \"+res.mcDistinct+\" questions à choix multiple différentes sont disponibles pour le moment, sur les \"+s.oMc+\" demandées\"));\n    if(res.shortNum)_sp.push(L9(\"only \"+res.numDistinct+\" different numeric questions are available yet, of the \"+s.oNum+\" you asked for\",\"seulement \"+res.numDistinct+\" questions numériques différentes sont disponibles pour le moment, sur les \"+s.oNum+\" demandées\"));\n    if(res.shortWr)_sp.push(L9(\"only \"+res.wrDistinct+\" different written questions are available yet, of the \"+s.oWr+\" you asked for\",\"seulement \"+res.wrDistinct+\" questions à réponse écrite différentes sont disponibles pour le moment, sur les \"+s.oWr+\" demandées\"));\n    if(res.shortFi)_sp.push(L9(\"only \"+res.fiDistinct+\" different fill-in questions are available yet, of the \"+s.oFi+\" you asked for\",\"seulement \"+res.fiDistinct+\" questions à réponse courte différentes sont disponibles pour le moment, sur les \"+s.oFi+\" demandées\"));", count=1)  # practice package: shortfall notes for the numeric and written parts
rep("  if(s.mcCount+s.ncCount<1){$(\"session\").innerHTML='<div class=\"card\"><p>'+L9(\"Set the Multiple choice and Constructed Response counts to at least one question in total, then make the sheet again.\",\"Règle les nombres de questions à choix multiple et à réponse construite à au moins une question au total, puis refais la feuille.\")+'</p></div>';return;}",
    "  if(s.mcCount+s.ncCount<1){$(\"session\").innerHTML='<div class=\"card\"><p>'+L9(\"Set the Multiple choice, Numeric and Written counts to at least one question in total, then make the sheet again.\",\"Règle les nombres de questions à choix multiple, numériques et à réponse écrite à au moins une question au total, puis refais la feuille.\")+'</p></div>';return;}", count=1)  # practice package: sheet zero-count message names the three counts
rep("Levels follow the course Table of Specifications. The default mix matches the exams: about 20% Level 1 (quick, one or two steps), 60% Level 2 (application: carry out the prescribed method), 20% Level 3 (higher-end thinking: analyse, justify, evaluate, transfer).",
    "Levels follow the course Table of Specifications. The default practice mix is about 20% Level 1 (quick, one or two steps), 70% Level 2 (application: carry out the prescribed method), 10% Level 3 (higher-end thinking: analyse, justify, evaluate, transfer).", count=1)  # practice package: teacher bar mix description matches the new default
rep("  if(s.inds.length)p.set(\"indicator\",s.inds.join(\",\"));",
    "  if(s.inds.length)p.set(\"indicator\",s.inds.join(\",\"));\n  if(s.view===\"topic\"&&s.topics&&s.topics.length)p.set(\"topics\",s.topics.join(\",\"));", count=1)  # practice package: addresses carry the topic selection
rep("  if(s.oSplit){p.set(\"omc\",s.oMc);p.set(\"ofi\",s.oFi);}",
    "  if(s.oSplit){p.set(\"omc\",s.oMc);if(s.oFiLegacy)p.set(\"ofi\",s.oFi);else{p.set(\"onum\",s.oNum);p.set(\"owr\",s.oWr);}}", count=1)  # practice package: addresses carry the three online counts (or the legacy pair)
rep("  if(s.mcCount!==10)p.set(\"mc\",s.mcCount);\n  if(s.ncCount!==5)p.set(\"nc\",s.ncCount);",
    "  if(s.mcCount!==10)p.set(\"mc\",s.mcCount);\n  if(s.sheetLegacy){if(s.ncCount!==5)p.set(\"nc\",s.ncCount);}\n  else{if(s.ncNum!==2)p.set(\"nnum\",s.ncNum);if(s.ncWr!==3)p.set(\"nwr\",s.ncWr);}", count=1)  # practice package: addresses carry the three sheet counts (or the legacy count)
rep("  if(s.mix.join()!==((window.__COURSE&&window.__COURSE.defaultMix)?window.__COURSE.defaultMix.join(\",\"):\"20,60,20\"))p.set(\"levels\",s.mix.join(\",\"));",
    "  if(s.mix.join()!==((window.__COURSE&&window.__COURSE.defaultMix&&window.__COURSE.defaultMix.join()!==\"20,60,20\")?window.__COURSE.defaultMix.join(\",\"):\"20,70,10\"))p.set(\"levels\",s.mix.join(\",\"));", count=1)  # practice package: levels baseline matches the new practice default
rep("  if(p.get(\"omc\")!==null||p.get(\"ofi\")!==null){ONLINE_SPLIT=true;if(p.get(\"omc\")!==null&&$(\"oMcIn\"))$(\"oMcIn\").value=p.get(\"omc\");if(p.get(\"ofi\")!==null&&$(\"oFiIn\"))$(\"oFiIn\").value=p.get(\"ofi\");if($(\"countIn\")&&$(\"oMcIn\")&&$(\"oFiIn\"))$(\"countIn\").value=(Math.max(0,Math.min(60,+$(\"oMcIn\").value||0)))+(Math.max(0,Math.min(60,+$(\"oFiIn\").value||0)));}\n  else if(p.get(\"count\")!==null)ONLINE_SPLIT=false;",
    "  if(p.get(\"onum\")!==null||p.get(\"owr\")!==null){ONLINE_SPLIT=true;OFI_LEGACY=false;if(p.get(\"omc\")!==null&&$(\"oMcIn\"))$(\"oMcIn\").value=p.get(\"omc\");if(p.get(\"onum\")!==null&&$(\"oNumIn\"))$(\"oNumIn\").value=p.get(\"onum\");if(p.get(\"owr\")!==null&&$(\"oWrIn\"))$(\"oWrIn\").value=p.get(\"owr\");if($(\"countIn\")&&$(\"oMcIn\")&&$(\"oNumIn\")&&$(\"oWrIn\"))$(\"countIn\").value=(Math.max(0,Math.min(60,+$(\"oMcIn\").value||0)))+(Math.max(0,Math.min(60,+$(\"oNumIn\").value||0)))+(Math.max(0,Math.min(60,+$(\"oWrIn\").value||0)));}\n  else if(p.get(\"omc\")!==null||p.get(\"ofi\")!==null){ONLINE_SPLIT=true;OFI_LEGACY=true;if(p.get(\"omc\")!==null){hidCtl.omc=p.get(\"omc\");if($(\"oMcIn\"))$(\"oMcIn\").value=p.get(\"omc\");}if(p.get(\"ofi\")!==null)hidCtl.ofi=p.get(\"ofi\");if($(\"countIn\"))$(\"countIn\").value=(Math.max(0,Math.min(60,+hidCtl.omc||0)))+(Math.max(0,Math.min(60,+hidCtl.ofi||0)));}\n  else if(p.get(\"count\")!==null)ONLINE_SPLIT=false;", count=1)  # practice package: links restore the three counts, or the legacy pair in legacy mode
rep("  if(p.get(\"mc\")!==null&&$(\"mcCountIn\"))$(\"mcCountIn\").value=p.get(\"mc\");\n  if(p.get(\"nc\")!==null&&$(\"ncCountIn\"))$(\"ncCountIn\").value=p.get(\"nc\");",
    "  if(p.get(\"mc\")!==null&&$(\"mcCountIn\"))$(\"mcCountIn\").value=p.get(\"mc\");\n  if(p.get(\"nnum\")!==null||p.get(\"nwr\")!==null){SHEET_LEGACY=false;if(p.get(\"nnum\")!==null&&$(\"ncNumIn\"))$(\"ncNumIn\").value=p.get(\"nnum\");if(p.get(\"nwr\")!==null&&$(\"ncWrIn\"))$(\"ncWrIn\").value=p.get(\"nwr\");}\n  else if(p.get(\"nc\")!==null){SHEET_LEGACY=true;hidCtl.nc=p.get(\"nc\");}", count=1)  # practice package: links restore the three sheet counts, or the legacy count in legacy mode
rep("  if(p.get(\"indicator\")){state.inds=p.get(\"indicator\").split(\",\").map(function(x){return x.trim();});touched=true;}",
    "  if(p.get(\"indicator\")){state.inds=p.get(\"indicator\").split(\",\").map(function(x){return x.trim();});touched=true;}\n  if(p.get(\"topics\")&&typeof topicMapOf===\"function\"&&topicMapOf()){state.view=\"topic\";state.topics=p.get(\"topics\").split(\",\").map(function(x){return x.trim();}).filter(function(x){return x;});touched=true;}", count=1)  # practice package: links restore the topic view selection
rep("[\"oMcIn\",\"oFiIn\"].forEach(function(id){var el=$(id);if(el)el.addEventListener(\"input\",function(){ONLINE_SPLIT=true;var ci=$(\"countIn\"),a=$(\"oMcIn\"),b=$(\"oFiIn\");if(ci&&a&&b)ci.value=(Math.max(0,Math.min(60,+a.value||0)))+(Math.max(0,Math.min(60,+b.value||0)));refreshFace();});});",
    "[\"oMcIn\",\"oNumIn\",\"oWrIn\"].forEach(function(id){var el=$(id);if(el)el.addEventListener(\"input\",function(){ONLINE_SPLIT=true;OFI_LEGACY=false;var ci=$(\"countIn\"),a=$(\"oMcIn\"),b=$(\"oNumIn\"),c=$(\"oWrIn\");if(ci&&a&&b&&c)ci.value=(Math.max(0,Math.min(60,+a.value||0)))+(Math.max(0,Math.min(60,+b.value||0)))+(Math.max(0,Math.min(60,+c.value||0)));refreshFace();});});", count=1)  # practice package: editing a count engages the three-count split

# ---------- set code open log (Dec 3, 2026) ----------
# Jason's explicit approval, Dec 3, 2026: the one deliberate
# exception to the Nov 15, 2026 analytics spec, which forbids
# sending codes or URLs to GoatCounter. This log does NOT go
# to GoatCounter. When a teacher set code actually opens, the
# shell posts four fields (code, course, via, opener) to a
# Google Form on Jason's personal account, "CDLI Review Apps:
# Set Code Opens" (form 1q1-jS6xsuwzMcwCYytkSawEjG4NxlAJcqJil0hoC_ks;
# its responses collect in the form and, once Jason links it
# in the Forms UI, in the spreadsheet of the same name,
# 1NGCnFpGi5qXtAWZy0erVq4meOQDh56yH8lYQlbSdODo, the same
# manual link step as the mint registry). His two questions:
# are teachers creating and sharing sets (the registry
# sheet's mints, already collected), and are students
# clicking through to them (this log). Nothing else is
# recorded: no page URL, no answer, no score, no student
# identifier of any kind. Wiring: the home page code box
# logs teacher registry codes only, never printed pack
# codes, with via "typed" and the opener taken from the
# box's own teacher flag, the convention the teacher_code_open
# GoatCounter event beside it already uses; the code-open
# fetch logs a resolved code with via "link", skipping any
# code the printed pack registry claims, with opener
# "teacher" when the resolved address carries the teacher
# view marker and "student" otherwise. One log per code per
# browser session (a sessionStorage guard), so refreshes
# and session restores do not inflate the count, while a
# return on another day logs again. Plain full-address link
# opens, course browsing, Rally host set loads and failed
# code attempts log nothing. The post is fire-and-forget
# inside guards, on the mint post's pattern; a blocked or
# failed post changes nothing in the app.
rep('var ANALYTICS_RETRY_KIND=null,ANALYTICS_FINISHED=false,ANALYTICS_TEACHER_SENT=false,ANALYTICS_OPEN_SENT=false;',
    'var ANALYTICS_RETRY_KIND=null,ANALYTICS_FINISHED=false,ANALYTICS_TEACHER_SENT=false,ANALYTICS_OPEN_SENT=false;\n'
    '/* Set code open log (Dec 3, 2026, Jason\'s explicit approval): the one deliberate exception to the analytics spec above, and it does not go to GoatCounter. When a teacher set code actually opens, logCodeOpen posts four fields (code, course, via, opener) to the "CDLI Review Apps: Set Code Opens" form on Jason\'s account, so he can see whether students click through to shared sets. Nothing else is sent: no page URL, no answer, no score, no identifier of any kind. One log per code per browser session (a sessionStorage guard), so refreshes and restores do not inflate the count. The send is fire-and-forget inside guards, on the mint post\'s pattern; a blocked or failed post changes nothing in the app. */\n'
    'var CODE_OPEN_LOG={formUrl:"https://docs.google.com/forms/d/e/1FAIpQLSftRI_uIP09q10sMqMS2pxNOG1FRxRyKiQA5qqicC43iQDSfg/formResponse",codeEntry:"entry.894457613",courseEntry:"entry.670835729",viaEntry:"entry.1440701505",openerEntry:"entry.310214879"};\n'
    'function logCodeOpen(code,course,via,opener){\n'
    '  try{\n'
    '    if(!code)return;\n'
    '    code=String(code).toUpperCase().replace(/[^A-Z0-9]/g,"");\n'
    '    if(code.length!==6)return;\n'
    '    var key="raCodeOpenLogged:"+code;\n'
    '    try{if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,"1");}catch(e){}\n'
    '    var body=new URLSearchParams();\n'
    '    body.set(CODE_OPEN_LOG.codeEntry,code);\n'
    '    body.set(CODE_OPEN_LOG.courseEntry,course||"");\n'
    '    body.set(CODE_OPEN_LOG.viaEntry,via);\n'
    '    body.set(CODE_OPEN_LOG.openerEntry,opener);\n'
    '    var sent=false;\n'
    '    try{if(typeof navigator!=="undefined"&&navigator.sendBeacon)sent=navigator.sendBeacon(CODE_OPEN_LOG.formUrl,body);}catch(e){}\n'
    '    if(!sent){try{fetch(CODE_OPEN_LOG.formUrl,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body.toString()}).catch(function(){});}catch(e){}}\n'
    '  }catch(e){}\n'
    '}', count=1)  # set code open log: the logger, beside the analytics block
rep('function openSet(q,teacher,code){\n    try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:teacher?"teacher_code_open":"pack_code_open",event:true});}catch(e){}',
    'function openSet(q,teacher,code){\n    try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:teacher?"teacher_code_open":"pack_code_open",event:true});}catch(e){}\n    try{if(teacher&&code&&typeof logCodeOpen==="function")logCodeOpen(code,new URLSearchParams(q).get("course")||"","typed","teacher");}catch(e){}', count=1)  # set code open log: a teacher code typed in the home page box
rep('function hit(q){if(!q)return;var q2=tCodeOpenVia(q,sp);try{var p=new URLSearchParams(q2);if(!p.get("via")&&!p.get("teacher")){p.set("via","code");q2=p.toString();}}catch(e){}window.__QPAYLOAD=q2;window.__QOPENED=code;window.__QCODE=null;tCodeOpenBoot();}',
    'function hit(q){if(!q)return;var q2=tCodeOpenVia(q,sp);try{var p=new URLSearchParams(q2);if(!p.get("via")&&!p.get("teacher")){p.set("via","code");q2=p.toString();}}catch(e){}window.__QPAYLOAD=q2;window.__QOPENED=code;window.__QCODE=null;try{if(typeof logCodeOpen==="function"&&!(window.PACK_CODES&&window.PACK_CODES[code])){var lp=new URLSearchParams(q2);logCodeOpen(code,lp.get("course")||"","link",lp.get("teacher")==="1"?"teacher":"student");}}catch(e){}tCodeOpenBoot();}', count=1)  # set code open log: a code resolved on arrival (short link)

# ---------- set code payload sweep (Nov 24, 2026) ----------
# Every parameter read in the shell consults the code payload
# override first (machinery at var TEACHER=false; above), so a
# set opened by code reads its stored address rather than the
# short address in the location bar. Reads that run before the
# machinery (the bank loader reads course only) fall back to the
# location search unchanged, because the override is null then.
_qn = html.count('new URLSearchParams(location.search)')
if _qn < 15:
    raise SystemExit(f"PAYLOAD SWEEP COUNT {_qn} < 15: parameter reads missing")
html = html.replace('new URLSearchParams(location.search)',
                    'new URLSearchParams(window.__QPAYLOAD||location.search)')
if 'new URLSearchParams(location.search)' in html:
    raise SystemExit("PAYLOAD SWEEP MISS: a direct location.search read remains")

# ---------- readiness checks (Dec 8, 2026, Math 7 Unit 3 pilot) ----------
# Readiness entries (entry.ready, authored in the banks' bank-ready.js
# files) are excluded from every drawn pool: a readiness set is a
# fixed token set played in play.html, never a draw. The course page
# gains a Readiness check button in the mode bar, immediately before
# the prerequisite check button (Jason's placement ruling, Dec 8,
# 2026), shown when exactly one unit is selected and that course and
# unit carry a readiness set; it opens the set in the player.
rep('    if(e.cpt&&!(typeof PICKER_SCOPE!=="undefined"&&PICKER_SCOPE)&&!(typeof cptOnlyActive==="function"&&cptOnlyActive()))return false;',
    '    if(e.cpt&&!(typeof PICKER_SCOPE!=="undefined"&&PICKER_SCOPE)&&!(typeof cptOnlyActive==="function"&&cptOnlyActive()))return false;\n    if(e.ready)return false;', count=1)  # readiness: poolFor exclusion
rep('        <button type="button" id="pkCheckBtn" hidden>Start prerequisite check</button>',
    '        <button type="button" id="rdyBtn" hidden>Readiness check</button>\n        <button type="button" id="pkCheckBtn" hidden>Start prerequisite check</button>', count=1)  # readiness: mode bar button, before the prerequisite check
rep('function updatePoolInfo(){refreshFace();refreshPkCheckBtn();refreshPkToggle();refreshCptToggle();',
    'var READY_SET_CODES={"math-7":{"3":"RDY7U3"},"math-7-fr":{"3":"RDY7F3"}};\nfunction refreshRdyBtn(){\n  var b=$("rdyBtn");if(!b)return;\n  var show=false;\n  if(state.units.length===1&&window.__COURSE&&READY_SET_CODES[window.__COURSE.id]){show=!!READY_SET_CODES[window.__COURSE.id][String(state.units[0])];}\n  b.hidden=!show;\n  if(show)b.textContent=L9("Readiness check","Vérification de préparation");\n}\nfunction updatePoolInfo(){refreshFace();refreshPkCheckBtn();refreshPkToggle();refreshCptToggle();refreshRdyBtn();', count=1)  # readiness: refreshRdyBtn and its updatePoolInfo call
rep('$("goOnline").addEventListener("click",function(){hidCtl.pkOnly=false;hidCtl.pkGroups=null;startOnline();});',
    '$("goOnline").addEventListener("click",function(){hidCtl.pkOnly=false;hidCtl.pkGroups=null;startOnline();});\n(function(){var b=$("rdyBtn");if(!b)return;b.addEventListener("click",function(){\n  if(state.units.length!==1||!window.__COURSE)return;\n  var code=(READY_SET_CODES[window.__COURSE.id]||{})[String(state.units[0])];\n  if(code)window.open("play.html?set="+code,"_blank");\n});})();', count=1)  # readiness: button opens the set in the player

# ---------- local bank no-mint guard (Dec 9, 2026, local-folder pilot) ----------
# A course whose configuration carries noMint (set by the local
# folder loader for local banks, default deny; never set for a
# hosted course, so every guard below is inert on index.html's
# hosted courses) can never produce a set code or a
# question-carrying share link. The guard sits at the minting
# choke points: tLinkCodeFor itself, tMintPost (the registry
# post every mint ends in), tResolveLinkCode (the async wrapper
# the share and copy flows resolve through), and explicit
# refusal branches in shareCurrentSet, tCopyLink,
# tCopyRecipeLink and tRallyLaunch, because those flows fall
# back to copying the long set address when no code comes back,
# and for a noMint course that fallback must not happen either.
# The printed set code path has its own guard in
# snippets/printcode.js.txt (tPrintCodeBlock), the one mint
# surface that does not pass through tLinkCodeFor.
rep('var _linkCodes={};\nfunction tLinkCodeFor(url){\n  var q=url.split("?")[1]||"";',
    'var _linkCodes={};\n'
    '/* Local bank no-mint guard (Dec 9, 2026): tNoMint() reads the\n'
    '   active course only, and no hosted course sets it. */\n'
    'function tNoMint(){return !!(window.__COURSE&&window.__COURSE.noMint);}\n'
    'function tNoMintText(){return L9("This bank is marked for local use only, so set codes and share links are turned off for it.","Cette banque est réservée à l\'usage local seulement, alors les codes d\'ensemble et les liens de partage sont désactivés pour elle.");}\n'
    'function tLinkCodeFor(url){\n  if(tNoMint())return "";\n  var q=url.split("?")[1]||"";', count=1)  # no-mint guard: helpers and the choke point
rep('function tMintPost(code,q){\n  try{',
    'function tMintPost(code,q){\n  if(tNoMint())return;\n  try{', count=1)  # no-mint guard: the registry post itself
rep('function tResolveLinkCode(url,cb){\n  var q=url.split("?")[1]||"";',
    'function tResolveLinkCode(url,cb){\n  if(tNoMint()){cb("");return;}\n  var q=url.split("?")[1]||"";', count=1)  # no-mint guard: the async resolver refuses before any registry read
rep('  /* Opened-code reuse (Nov 26, 2026): a set rebuilt from a\n     code, and not changed since, shares back the code it was\n     opened under. No mint, no registry lookup. */',
    '  if(tNoMint()){\n'
    '    eachOut(function(){return \'<p>\'+tNoMintText()+\'</p>\';});\n'
    '    eachStat(tNoMintText());\n'
    '    return;\n'
    '  }\n'
    '  /* Opened-code reuse (Nov 26, 2026): a set rebuilt from a\n     code, and not changed since, shares back the code it was\n     opened under. No mint, no registry lookup. */', count=1)  # no-mint guard: share box shows the refusal, no code, no Rally button, no fallback link
rep('function tCopyLink(teacher,statusEl){\n  var url=tShareURL(teacher);\n  tResolveLinkCode(url,function(code){',
    'function tCopyLink(teacher,statusEl){\n  var url=tShareURL(teacher);\n  if(tNoMint()){if(statusEl)statusEl.textContent=tNoMintText();return;}\n  tResolveLinkCode(url,function(code){', count=1)  # no-mint guard: copy link refuses before the resolver and the clipboard
rep('function tCopyRecipeLink(statusEl){\n  var url=tRecipeURL();',
    'function tCopyRecipeLink(statusEl){\n  var url=tRecipeURL();\n  if(tNoMint()){if(statusEl)statusEl.textContent=tNoMintText();return;}', count=1)  # no-mint guard: the recipe link is refused too
rep('function tRallyLaunch(){\n  function go(code){',
    'function tRallyLaunch(){\n  if(tNoMint()){var nmst=$("tStatus");if(nmst)nmst.textContent=tNoMintText();return;}\n  function go(code){', count=1)  # no-mint guard: Rally launch refuses (it resolves a code the same way)

# ---------- local mode: online practice off (Dec 9, 2026) ----------
# On local.html with a local course active (window.__LOCAL_COURSE,
# set only by the local boot from a staged folder record, so every
# guard below is inert on index.html), online practice is turned
# off completely: the local build exists for summative bank work,
# composing and printing assessments through Advanced Tools. The
# practice start buttons are hidden with a plain explanation in
# their place, startOnline refuses into the same explanation, and
# set addresses refuse too, except teacher-view exam and sheet set
# addresses, which are the local registry's open surface (the
# composed printable sets). Practice sheets and exams are
# printables and stay available. The no-mint guard above is
# unchanged and stays as defence in depth.
rep('function tLinkCodeFor(url){\n  if(tNoMint())return "";\n',
    'function tLocalPracticeText(){return L9("Online practice is turned off in the local version. Use Advanced Tools to build and print assessments from this bank.","La pratique en ligne est désactivée dans la version locale. Utilisez les outils avancés pour composer et imprimer des évaluations à partir de cette banque.");}\n'
    'function tLocalPracticeOff(){var s=$("session");if(s)s.innerHTML=\'<div class="card"><p>\'+tLocalPracticeText()+\'</p></div>\';}\n'
    'function applyLocalPracticeOff(){\n'
    '  if(!window.__LOCAL_COURSE)return;\n'
    '  ["goOnline","rdyBtn","pkCheckBtn"].forEach(function(id){var b=$(id);if(b)b.hidden=true;});\n'
    '  var n=$("localPracticeNote");if(n){n.textContent=tLocalPracticeText();n.hidden=false;}\n'
    '}\n'
    'function tLinkCodeFor(url){\n  if(tNoMint())return "";\n', count=1)  # local mode: practice-off helpers, beside the no-mint helpers
rep('function startOnline(){\n  tRestoreTitle();\n  stopExamTimer();',
    'function startOnline(){\n  if(window.__LOCAL_COURSE){tLocalPracticeOff();return;}\n  tRestoreTitle();\n  stopExamTimer();', count=1)  # local mode: online practice refuses into the explanation
rep('  var s=settings();\n  if(tCodeVia()&&view!=="p")return tCodePracticeFromSet(view,salt,body,edited,s);',
    '  var s=settings();\n  if(window.__LOCAL_COURSE&&!(TEACHER&&(view==="e"||view==="s"))){tLocalPracticeOff();return false;}\n  if(tCodeVia()&&view!=="p")return tCodePracticeFromSet(view,salt,body,edited,s);', count=1)  # local mode: set addresses refuse except teacher exam/sheet (the local registry surface)
rep('function updatePoolInfo(){refreshFace();refreshPkCheckBtn();',
    'function updatePoolInfo(){applyLocalPracticeOff();refreshFace();refreshPkCheckBtn();', count=1)  # local mode: keep the practice controls off on every pool refresh
rep('  b.hidden=!show;\n  if(show)b.textContent=L9("Start prerequisite check","Commencer la vérification des préalables");',
    '  if(window.__LOCAL_COURSE)show=false;\n  b.hidden=!show;\n  if(show)b.textContent=L9("Start prerequisite check","Commencer la vérification des préalables");', count=1)  # local mode: the prerequisite check button never reappears
rep('  if(state.units.length===1&&window.__COURSE&&READY_SET_CODES[window.__COURSE.id]){show=!!READY_SET_CODES[window.__COURSE.id][String(state.units[0])];}\n  b.hidden=!show;',
    '  if(state.units.length===1&&window.__COURSE&&READY_SET_CODES[window.__COURSE.id]){show=!!READY_SET_CODES[window.__COURSE.id][String(state.units[0])];}\n  if(window.__LOCAL_COURSE)show=false;\n  b.hidden=!show;', count=1)  # local mode: the readiness button never reappears
rep('        <button type="button" id="pkCheckBtn" hidden>Start prerequisite check</button>\n      </div>',
    '        <button type="button" id="pkCheckBtn" hidden>Start prerequisite check</button>\n      </div>\n      <p class="hint" id="localPracticeNote" hidden></p>', count=1)  # local mode: the practice-off explanation sits under the practice buttons
# The address dispatch fall-through: when a set address is
# refused in local mode (or names a sheet or exam in a student
# context), the settings branch of the boot dispatch must not
# then compose a fresh sheet or exam from the same address, or
# the refusal would silently substitute a different set. In
# local mode a student-context sheet/exam auto-start shows the
# practice-off explanation instead; teacher auto-starts and the
# button-driven composers are untouched. Both dispatch sites
# (the boot sequence and the code-open boot) get the same rule.
rep('  var _m=(new URLSearchParams(window.__QPAYLOAD||location.search).get("mode"));if(_m==="sheet"||_m==="worksheet"){startSheet();}else if(_m==="exam"){startExam();}else{startOnline();}',
    '  var _m=(new URLSearchParams(window.__QPAYLOAD||location.search).get("mode"));if(window.__LOCAL_COURSE&&!TEACHER&&(_m==="sheet"||_m==="worksheet"||_m==="exam")){tLocalPracticeOff();}else if(_m==="sheet"||_m==="worksheet"){startSheet();}else if(_m==="exam"){startExam();}else{startOnline();}', count=1)  # local mode: no fresh compose after a refused set address (boot dispatch)
rep('    if(m==="sheet"||m==="worksheet")startSheet();else if(m==="exam")startExam();else startOnline();',
    '    if(window.__LOCAL_COURSE&&!TEACHER&&(m==="sheet"||m==="worksheet"||m==="exam"))tLocalPracticeOff();else if(m==="sheet"||m==="worksheet")startSheet();else if(m==="exam")startExam();else startOnline();', count=1)  # local mode: no fresh compose after a refused set address (code-open boot)

# ---------- teacher panel question rows: two fixed button rows (Jason, Dec 9, 2026) ----------
# In the exam and sheet teacher panels, each question row printed its
# meta line (number, type, unit, indicators, level, entry id) and then
# ran the per-question buttons inline after it, so whether the first
# buttons fit or wrapped depended on the meta text's length and the
# toolbar looked different on every question. The buttons now sit in
# two block containers of their own under the meta line: row 1 is New
# numbers, Another version, Replace (random), Pick from bank, Remove
# (the exam row's Choices on/off flip button, when it renders, stays
# at the end of row 1: it is not a move control), and row 2 is the
# four move buttons only, always starting on a fresh row. Row 1 may
# still wrap inside its own container on a narrow screen; the break
# before the move buttons never moves. The online teacher strip
# (tctlHtml) already renders its buttons inside its own block div
# after the question and has no meta line, so it is untouched. These
# reps run after the Another version and flip button reps above, so
# the strings below are the built forms at this point.
rep('.tlist .tid{color:#555;font-size:.85rem;}',
    '.tlist .tid{color:#555;font-size:.85rem;}\n  .tlist .tbtns{margin-top:2px;}', count=1)  # spacing for the two button row containers
rep('<span class="tid">\'+e.id+\'</span> <button type="button" class="alt" data-tnew="\'+i+\'">',
    '<span class="tid">\'+e.id+\'</span><div class="tbtns"><button type="button" class="alt" data-tnew="\'+i+\'">', count=1)  # sheet row: button row 1 opens under the meta line
rep('data-trem="\'+i+\'">Remove</button>\'+tMoveHtml(i,i,sheetState.items.length)+tQPromptHtml(q)',
    'data-trem="\'+i+\'">Remove</button></div><div class="tbtns">\'+tMoveHtml(i,i,sheetState.items.length)+\'</div>\'+tQPromptHtml(q)', count=1)  # sheet row: row 1 closes, the move buttons get their own row
rep('<span class="tid">\'+e.id+\'</span> <button type="button" class="alt" data-tnew="\'+section+":"+i+\'">',
    '<span class="tid">\'+e.id+\'</span><div class="tbtns"><button type="button" class="alt" data-tnew="\'+section+":"+i+\'">', count=1)  # exam row: button row 1 opens under the meta line
rep('data-trem="\'+section+":"+i+\'">Remove</button>\'+tFlipHtml(section,it,i)+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)+tQPromptHtml(q)',
    'data-trem="\'+section+":"+i+\'">Remove</button>\'+tFlipHtml(section,it,i)+\'</div><div class="tbtns">\'+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)+\'</div>\'+tQPromptHtml(q)', count=1)  # exam row: row 1 closes after the flip button, the move buttons get their own row

# ---------- teacher button availability: grey out what cannot act (Jason, Dec 9, 2026) ----------
# New numbers and Another version carry the disabled attribute (the
# same treatment as the move buttons) on a question they cannot
# change. The probe, tBtnAvail, deals the entry through the same
# seeded stream the two actions walk (tStreamWalk), over the
# same full stream the actions search, and mirrors each action's own
# acceptance rule: a candidate whose canonQ differs from the
# current question's means another version exists, which is what
# tAnotherVersion searches for; New numbers can act only when a
# candidate ALSO shares the current question's shape signature
# (tShapeSig, the digit-masked prompt and options), which is what
# tNumbersOnly requires. The shape condition matters: a fixed
# variant set (the -var entries) deals different questions whose
# shapes all differ, so Another version can act there but New
# numbers cannot, and an earlier content-only probe wrongly left
# New numbers live on those entries (found in the Dec 9 recovery
# verification, fixed the same day). The verdict is cached per
# entry and question type for the session, so an entry is probed
# once, not once per render, and a probe error leaves both
# buttons enabled, as before. The reps below run after the
# Another version, flip and two-row reps, so the button strings
# are the built forms at this point.
rep('/* After a bank pick, take the teacher back to the slot they were working',
    '/* Per-question button availability (Jason, Dec 9, 2026):\n'
    '   tBtnAvail greys out New numbers and Another version on a\n'
    '   question they cannot change. The probe deals the entry\n'
    '   through the same seeded stream the actions walk, capped at\n'
    '   250 type-matching candidates, and mirrors each action\'s own\n'
    '   rule: a different canonQ means another version exists (what\n'
    '   tAnotherVersion searches for); New numbers can act only\n'
    '   when a candidate also shares the current question\'s shape\n'
    '   signature (what tNumbersOnly requires), so a fixed variant\n'
    '   set, whose deals all differ in shape, keeps Another version\n'
    '   live and New numbers greyed. Verdicts cache per entry and\n'
    '   question type for the session. */\n'
    'var _tAvailCache={};\n'
    'function tBtnAvail(e,q){\n'
    '  if(!e||!q||typeof tStreamWalk!=="function")return {nn:true,ver:true};\n'
    '  var key=e.id+"|"+q.type;\n'
    '  if(_tAvailCache[key])return _tAvailCache[key];\n'
    '  var curCanon=canonQ(q),curShape=(typeof tShapeSig==="function")?tShapeSig(q):null,matched=0,res={nn:false,ver:false};\n'
    '  try{\n'
    '    tStreamWalk(e,q.type,(typeof T!=="undefined"&&T)?T.salt:"",function(cand){\n'
    '      if(cand.type!==q.type)return true;\n'
    '      matched++;\n'
    '      if(canonQ(cand)!==curCanon){\n'
    '        res.ver=true;\n'
    '        if(!res.nn&&(curShape===null||tShapeSig(cand)===curShape))res.nn=true;\n'
    '      }\n'
    '      return !(res.ver&&res.nn)&&matched<3025;\n'
    '    });\n'
    '  }catch(err){res={nn:true,ver:true};}\n'
    '  _tAvailCache[key]=res;\n'
    '  return res;\n'
    '}\n'
    '/* After a bank pick, take the teacher back to the slot they were working', count=1)  # button availability probe, ahead of the return-to-slot comment
rep('function tctlHtml(i){\n  if(!TEACHER||!T||T.view!=="online")return "";',
    'function tctlHtml(i){\n  if(!TEACHER||!T||T.view!=="online")return "";\n  var cq=current[i],av=cq?tBtnAvail(cq._entry,cq):{nn:true,ver:true};', count=1)  # online strip: probe the question's entry
rep('<span class="tlab">Teacher:</span><button type="button" class="alt" data-tnew="\'+i+\'">New numbers</button><button type="button" class="alt" data-tver="\'+i+\'">Another version</button>',
    '<span class="tlab">Teacher:</span><button type="button" class="alt" data-tnew="\'+i+\'"\'+(av.nn?"":" disabled")+\'>New numbers</button><button type="button" class="alt" data-tver="\'+i+\'"\'+(av.ver?"":" disabled")+\'>Another version</button>', count=1)  # online strip: disabled state on New numbers and Another version
rep('function row(q,i){var e=q._entry;',
    'function row(q,i){var e=q._entry;var av=tBtnAvail(e,q);', count=1)  # sheet row: probe the question's entry
rep('<div class="tbtns"><button type="button" class="alt" data-tnew="\'+i+\'">New numbers</button><button type="button" class="alt" data-tver="\'+i+\'">Another version</button>',
    '<div class="tbtns"><button type="button" class="alt" data-tnew="\'+i+\'"\'+(av.nn?"":" disabled")+\'>New numbers</button><button type="button" class="alt" data-tver="\'+i+\'"\'+(av.ver?"":" disabled")+\'>Another version</button>', count=1)  # sheet row: disabled state on New numbers and Another version
rep('  function row(section,it,i){\n    var q=it.q,e=q._entry;',
    '  function row(section,it,i){\n    var q=it.q,e=q._entry;var av=tBtnAvail(e,q);', count=1)  # exam row: probe the question's entry
rep('<div class="tbtns"><button type="button" class="alt" data-tnew="\'+section+":"+i+\'">New numbers</button><button type="button" class="alt" data-tver="\'+section+":"+i+\'">Another version</button>',
    '<div class="tbtns"><button type="button" class="alt" data-tnew="\'+section+":"+i+\'"\'+(av.nn?"":" disabled")+\'>New numbers</button><button type="button" class="alt" data-tver="\'+section+":"+i+\'"\'+(av.ver?"":" disabled")+\'>Another version</button>', count=1)  # exam row: disabled state on New numbers and Another version

# ---------- local registry: dark panel and description title (Jason, Dec 9, 2026) ----------
# Two follow-ons from Jason's live testing of the local build.
# (1) The local set registry panel carries the shell's .codeteach
# class, whose background is the hard-coded pale #f4f7fb; the Part 2
# dark block above took .tctl, .tbar and .tpanel to var(--card) but
# missed .codeteach, so in the dark theme the panel stayed
# near-white while its heading inherited the dark theme's
# near-white ink, and the app's dark-styled inputs sat dark inside
# it. .codeteach joins the same dark group here; light is untouched.
# (2) A set saved to the local registry, or opened from it, carries
# the registry description as its printed title: the registry
# stamps the description on the set's own state (__lregTitle) and
# the sheet and exam title lines read it through tRegDocTitle.
# The stamp lives on the state object, so it persists across edits
# of that set, and a freshly composed set, which gets a fresh
# state, keeps its generated title. Hosted sets never carry it.
rep('html[data-a11y-theme="dark"] .tpanel{background:var(--card);}',
    'html[data-a11y-theme="dark"] .tpanel,html[data-a11y-theme="dark"] .codeteach{background:var(--card);}', count=1)  # the codeteach bar and registry panel follow the dark theme like the teacher panels
rep('function renderSheet(){',
    '/* Registry description as the printed title (Dec 9, 2026):\n'
    '   the local-folder registry stamps its description on the\n'
    '   set state (__lregTitle) when a set is opened from the\n'
    '   registry or saved to it, and the sheet and exam title\n'
    '   lines read it through here. Sets without the stamp get\n'
    '   their generated title, exactly as before. */\n'
    'function tRegDocTitle(state,dflt){\n'
    '  var t=state&&state.__lregTitle;\n'
    '  if(!t)return dflt;\n'
    '  return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");\n'
    '}\n'
    'function renderSheet(){', count=1)  # printed-title helper ahead of the sheet renderer
rep('<h1 style="font-size:1.3rem;">\'+(window.__COURSE?window.__COURSE.shortName:"Course")+L9(": Practice Sheet"," : Feuille de pratique")+\'</h1><p>\'',
    '<h1 style="font-size:1.3rem;">\'+tRegDocTitle(sheetState,(window.__COURSE?window.__COURSE.shortName:"Course")+L9(": Practice Sheet"," : Feuille de pratique"))+\'</h1><p>\'', count=1)  # sheet title line reads the registry stamp
rep('<h1 style="font-size:1.3rem;">\'+title+\'</h1><p>\'',
    '<h1 style="font-size:1.3rem;">\'+tRegDocTitle(examState,title)+\'</h1><p>\'', count=1)  # exam title line reads the registry stamp


# ---------- local Advanced Tools: copy links out, Brightspace for the working set (Jason, Dec 9, 2026) ----------
# Two changes from Jason's live use of the local build, both
# gated on window.__LOCAL_COURSE (set only by the local boot,
# so both are inert on index.html and for every hosted course).
# (1) The Copy link for students and Copy teacher link buttons
# leave the three teacher bars (the online set bar, the exam
# panel and the sheet panel): in local mode the no-mint guard
# made them refuse anyway, so they were dead weight in
# Advanced Tools. The bars render the pair only when no local
# course is active; the wiring already null-checks the buttons.
# The pair string is identical in the three bars, so one rep
# with count=3 gates all three.
# (2) The sheet panel gains the Brightspace download the exam
# panel already carries (tBsBtn, wired to the same
# exportBrightspace machinery): a local teacher's working set
# in sheet shape had no Brightspace route at all. The button
# renders only in local mode, with the exam button's exact
# label and classes, and exports sheetState.items, the flat
# question array buildBrightspacePackage already takes from
# the exam and online surfaces. The variant count falls back
# to 10, as it does on the exam surface, which has no variant
# select either. And bsQuizTitle reads the registry stamp:
# a local set saved to the folder registry exports under its
# description, the same title its printed document carries.
rep('<button type="button" class="alt" id="tCopyStudentBtn">Copy link for students</button><button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button>',
    '\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">Copy link for students</button><button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button>\')+\'', count=3)  # local mode: the two copy link buttons leave all three teacher bars
rep('\'+tShufSelHtml()+tScafSelHtml()+\' <span class="hint" id="tSheetStatus" role="status"></span></div>\'',
    '\'+tShufSelHtml()+tScafSelHtml()+(window.__LOCAL_COURSE?\'<button type="button" class="alt" id="tSheetBsBtn">Download for Brightspace</button> \':\'\')+\' <span class="hint" id="tSheetStatus" role="status"></span></div>\'', count=1)  # local mode: the sheet panel gains the Brightspace download button
rep('  var ct=$("tCopyTeacherBtn");if(ct)ct.addEventListener("click",function(){tCopyLink(true,$("tSheetStatus"));});',
    '  var ct=$("tCopyTeacherBtn");if(ct)ct.addEventListener("click",function(){tCopyLink(true,$("tSheetStatus"));});\n  var sb=$("tSheetBsBtn");if(sb)sb.addEventListener("click",function(){exportBrightspace(sheetState.items,$("tSheetStatus"));});', count=1)  # local mode: wire the sheet Brightspace button to the existing exporter
rep('function bsQuizTitle(){return BS_QUIZ_TITLE+(BS_DL_STAMP?(" ("+BS_DL_STAMP+")"):"");}',
    'function bsQuizTitle(){\n  /* Local registry description as the package title (Dec 9, 2026):\n     on a local course, a set stamped with its registry description\n     (__lregTitle, the same stamp the printed title reads through\n     tRegDocTitle) exports under that description, with the usual\n     dated stamp after it. Hosted exports, and local sets with no\n     stamp, keep the generated title exactly as before. */\n  var base=BS_QUIZ_TITLE;\n  if(window.__LOCAL_COURSE){\n    var lt=(typeof sheetState!=="undefined"&&sheetState&&sheetState.__lregTitle)||(typeof examState!=="undefined"&&examState&&examState.__lregTitle);\n    if(lt)base=String(lt).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");\n  }\n  return base+(BS_DL_STAMP?(" ("+BS_DL_STAMP+")"):"");\n}', count=1)  # local mode: the registry description names the Brightspace package
# ---------- local print option: multiple choice answer block at the end of Section A (Jason, Dec 9, 2026) ----------
# Jason supplied a real ExamView-era Math 1201 Test 2 as the model.
# Its Part I multiple choice questions carry no answer spaces beside
# them; at the end of Part I, immediately before Part II, a compact
# block headed "Part I: ANSWER SHEET" carries its own Name line, the
# instruction "Place your answers from Part I in the following
# spaces.", and numbered blanks in rows of five for the student to
# write the letter in. Jason's correction to the first design: the
# answers do not need a sheet of their own, so there are no bubbles,
# no forced page break, and no duplicated document title or Date
# line on the block. The block flows at the end of the multiple
# choice section, on whatever page that is, and that block is the
# page schools scan or collect.
# The option lives on the teacher panels in local mode only
# (window.__LOCAL_COURSE gates both the checkbox and the renderer,
# so the hosted paper is unchanged even if a state object somehow
# carried the flag). Default is off: examState.sepAnsSheet and
# sheetState.sepAnsSheet start unset. When on:
#   exam: the Section A instruction points at the spaces at the
#     end of Section A, the current answer record grid is replaced
#     by the answer block (Section A heading in the paper's own
#     naming, Name line only at the main nameline's width, the
#     sample's instruction, numbered written blanks five to a
#     row), and Section B follows. With no constructed response
#     items the Section B heading and its empty note are skipped,
#     leaving multiple choice plus the block. The answer key is
#     built separately, exactly as before.
#   sheet: a mixed set is rendered from a partitioned item list
#     (multiple choice first, then the rest, each part in its own
#     original relative order), the block sits between the two
#     parts, and the key, when included, follows the same rendered
#     list so its numbers match the paper. A multiple-choice-only
#     sheet gets the block after its questions; a set with no
#     multiple choice gets no block and no empty grid.
# The grid numbers derive from the rendered item list itself
# (mcAnswerEntries is built by walking the very list the paper
# renders, in render order), never from a recount of the bank or
# the settings. The Word download walks the same preview DOM, and
# the blanks are underscore text inside the table cells, so the
# block and its blanks reach the .docx with the paper.
rep('.recGrid{border-collapse:collapse;margin:8px 0 4px;}',
    '.recGrid{border-collapse:collapse;margin:8px 0 4px;}\n'
    '  .mcAnswerBlock{margin-top:18px;}\n'
    '  .mcAnswerBlock .nameline{margin-bottom:8px;}\n'
    '  .mcAnsGrid{border-collapse:separate;border-spacing:12px 9px;margin:2px 0 6px;}\n'
    '  .mcAnsGrid td{white-space:nowrap;padding:2px 3px;font-size:1rem;}\n'
    '  .mcBlank{letter-spacing:-1px;}',
    count=1)  # answer block styles: compact written blanks, no page-break machinery
rep('function renderExam(){',
    '/* Local multiple choice answer block (Dec 9, 2026): the\n'
    '   end-of-Section-A block modelled on Jason\'s Math 1201\n'
    '   Test 2 sample. entries are {q,no} pairs taken from the\n'
    '   rendered item list, so the blank numbers are the paper\'s\n'
    '   own numbers. Name line only, no Date, no document title:\n'
    '   the title stays in the paper\'s main header. */\n'
    'function mcAnswerSheetOn(state){return !!(window.__LOCAL_COURSE&&state&&state.sepAnsSheet);}\n'
    'function mcAnswerBlock(entries){\n'
    '  if(!entries||!entries.length)return "";\n'
    '  var h=\'<div class="mcAnswerBlock"><h2 style="font-size:1.05rem;">\'+L9("Section A: Answer Sheet","Section A : Feuille de réponses")+\'</h2>\';\n'
    '  h+=\'<div class="nameline"><div>\'+L9("Name:","Nom :")+\'<span></span></div></div>\';\n'
    '  h+=\'<p style="font-size:.92rem;">\'+L9("Place your answers from Section A in the following spaces.","Inscris tes réponses de la section A dans les espaces suivants.")+\'</p>\';\n'
    '  h+=\'<table class="mcAnsGrid"><tbody>\';\n'
    '  for(var r=0;r<entries.length;r+=5){h+=\'<tr>\';for(var c=0;c<5;c++){var ix=r+c;if(ix>=entries.length){h+=\'<td></td>\';continue;}h+=\'<td><b>\'+entries[ix].no+\'.</b> <span class="mcBlank">________</span></td>\';}h+=\'</tr>\';}\n'
    '  return h+\'</tbody></table></div>\';\n'
    '}\n'
    'function renderExam(){',
    count=1)  # the answer block builder, ahead of the exam renderer
rep('L9("Answer all questions. In Section A, choose the best answer for each question and record it on the answer record at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, choisis la meilleure réponse pour chaque question et inscris-la dans le relevé de réponses à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question.")',
    '(mcAnswerSheetOn(examState)&&ex.srItems.length?L9("Answer all questions. In Section A, complete each multiple choice item and place the appropriate answer in the spaces provided at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, réponds à chaque question à choix multiple et inscris la réponse appropriée dans les espaces fournis à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question."):L9("Answer all questions. In Section A, choose the best answer for each question and record it on the answer record at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, choisis la meilleure réponse pour chaque question et inscris-la dans le relevé de réponses à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question."))',
    count=1)  # exam instruction points at the end-of-Section-A spaces when the option is on
rep('paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Answer record","Relevé de réponses")+\'</h2><p style="font-size:.92rem;">\'+L9("Circle one letter for each Section A question.","Encercle une lettre pour chaque question de la section A.")+\'</p>\'+recGrid(ex.srItems,false);',
    'paper+=(mcAnswerSheetOn(examState)?mcAnswerBlock(ex.srItems.map(function(it,ix){return {q:it.q,no:ix+1};})):\'<h2 style="font-size:1.05rem;">\'+L9("Answer record","Relevé de réponses")+\'</h2><p style="font-size:.92rem;">\'+L9("Circle one letter for each Section A question.","Encercle une lettre pour chaque question de la section A.")+\'</p>\'+recGrid(ex.srItems,false));',
    count=1)  # exam: the answer block replaces the answer record when the option is on
rep('paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Section B: Constructed Response (","Section B : Réponses construites (")+lv.cr+L9(" marks)"," points)")+\'</h2>\';',
    'if(!mcAnswerSheetOn(examState)||ex.crItems.length)paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Section B: Constructed Response (","Section B : Réponses construites (")+lv.cr+L9(" marks)"," points)")+\'</h2>\';',
    count=1)  # exam: no Section B heading on a multiple-choice-only paper with the option on
rep('if(!ex.crItems.length)paper+=\'<p>\'+L9("No constructed-response questions are available for this selection yet.","Aucune question à réponse construite n\'est disponible pour cette sélection pour le moment.")+\'</p>\';',
    'if(!ex.crItems.length&&!mcAnswerSheetOn(examState))paper+=\'<p>\'+L9("No constructed-response questions are available for this selection yet.","Aucune question à réponse construite n\'est disponible pour cette sélection pour le moment.")+\'</p>\';',
    count=1)  # exam: the empty Section B note also stands down with the option on
rep('  res.items.forEach(function(q,i){\n    var h=Math.round((q._entry.level===3?170:(q.type==="mc"?120:150))*((q.type==="mc")?wsMcF:wsCrF));',
    '  var sepAnsSheet=mcAnswerSheetOn(sheetState);\n'
    '  var mcItems=res.items.filter(function(q){return q.type==="mc";});\n'
    '  var crItems=res.items.filter(function(q){return q.type!=="mc";});\n'
    '  var renderItems=sepAnsSheet?mcItems.concat(crItems):res.items;\n'
    '  var mcEntries=[];renderItems.forEach(function(q,ix){if(q.type==="mc")mcEntries.push({q:q,no:ix+1});});\n'
    '  if(sepAnsSheet&&mcItems.length){\n'
    '    if(crItems.length)html+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A: Multiple Choice","Section A : Choix multiples")+\'</h2>\';\n'
    '    html+=\'<p style="font-size:.92rem;">\'+L9("Complete each multiple choice item and place the appropriate answer in the spaces provided at the end of Section A.","Réponds à chaque question à choix multiple et inscris la réponse appropriée dans les espaces fournis à la fin de la section A.")+\'</p>\';\n'
    '  }\n'
    '  renderItems.forEach(function(q,i){\n'
    '    if(sepAnsSheet&&mcItems.length&&crItems.length&&i===mcItems.length)html+=mcAnswerBlock(mcEntries)+\'<h2 style="font-size:1.05rem;">\'+L9("Section B: Constructed Response","Section B : Réponses construites")+\'</h2>\';\n'
    '    var h=Math.round((q._entry.level===3?170:(q.type==="mc"?120:150))*((q.type==="mc")?wsMcF:wsCrF));',
    count=1)  # sheet: the rendered list partitions when the option is on, and the block lands between the parts
rep('  });\n  html+=\'<p style="font-size:.85rem;color:#555;">\'+L9("Spotted a problem with a question on this sheet?',
    '  });\n'
    '  if(sepAnsSheet&&mcItems.length&&!crItems.length)html+=mcAnswerBlock(mcEntries);\n'
    '  html+=\'<p style="font-size:.85rem;color:#555;">\'+L9("Spotted a problem with a question on this sheet?',
    count=1)  # sheet: a multiple-choice-only sheet gets its block after the questions
rep('  res.items.forEach(function(q,i){\n    var ans=keyAns(q);',
    '  renderItems.forEach(function(q,i){\n    var ans=keyAns(q);',
    count=1)  # sheet: the key follows the rendered list, so its numbers match the paper
rep('+\'<p class="hint" id="tPanelNote" hidden>Free text editing is on for this paper, so the question controls are paused. Make a new paper to use them again.</p>\'',
    '+\'<p class="hint" id="tPanelNote" hidden>Free text editing is on for this paper, so the question controls are paused. Make a new paper to use them again.</p>\'\n'
    '   +(window.__LOCAL_COURSE?\'<p class="hint"><label><input type="checkbox" id="tSepAnsChk"\'+(examState.sepAnsSheet?" checked":"")+\'> \'+L9("Multiple choice answers on an answer sheet at the end of Section A","Réponses aux questions à choix multiple sur une feuille de réponses à la fin de la section A")+\'</label></p>\':"")',
    count=1)  # exam panel: the local print option, default off
rep('+\'<p class="hint" id="tPanelNote" hidden>Free text editing is on for this sheet, so the question controls are paused. Make a new sheet to use them again.</p>\'',
    '+\'<p class="hint" id="tPanelNote" hidden>Free text editing is on for this sheet, so the question controls are paused. Make a new sheet to use them again.</p>\'\n'
    '   +(window.__LOCAL_COURSE?\'<p class="hint"><label><input type="checkbox" id="tSheetSepAnsChk"\'+(sheetState.sepAnsSheet?" checked":"")+\'> \'+L9("Multiple choice answers on an answer sheet at the end of Section A","Réponses aux questions à choix multiple sur une feuille de réponses à la fin de la section A")+\'</label></p>\':"")',
    count=1)  # sheet panel: the local print option, default off
rep('  var bs=$("tBsBtn");if(bs)bs.addEventListener("click",function(){\n    var items=examState.ex.srItems.map(function(it){return it.q;}).concat(examState.ex.crItems.map(function(it){return it.q;}));\n    exportBrightspace(items,$("tExamStatus"));});',
    '  var bs=$("tBsBtn");if(bs)bs.addEventListener("click",function(){\n    var items=examState.ex.srItems.map(function(it){return it.q;}).concat(examState.ex.crItems.map(function(it){return it.q;}));\n    exportBrightspace(items,$("tExamStatus"));});\n'
    '  var sa=$("tSepAnsChk");if(sa)sa.addEventListener("change",function(){examState.sepAnsSheet=!!sa.checked;renderExam();});',
    count=1)  # exam panel: wire the print option
rep('  var sb=$("tSheetBsBtn");if(sb)sb.addEventListener("click",function(){exportBrightspace(sheetState.items,$("tSheetStatus"));});',
    '  var sb=$("tSheetBsBtn");if(sb)sb.addEventListener("click",function(){exportBrightspace(sheetState.items,$("tSheetStatus"));});\n'
    '  var sa2=$("tSheetSepAnsChk");if(sa2)sa2.addEventListener("change",function(){sheetState.sepAnsSheet=!!sa2.checked;renderSheet();});',
    count=1)  # sheet panel: wire the print option
rep('    single:!!examState.single,wsCrF:examState.wsCrF,scope:examState.scope,title:examState.title,\n    s:examState.s,short:!!ex.short,elapsed:Date.now()-(examState.t0||Date.now())};',
    '    single:!!examState.single,wsCrF:examState.wsCrF,scope:examState.scope,title:examState.title,sepAns:!!examState.sepAnsSheet,\n    s:examState.s,short:!!ex.short,elapsed:Date.now()-(examState.t0||Date.now())};',
    count=1)  # the interrupted-set resume capture carries the print option
rep('  examState={ex:exO,s:b.s||settings(),single:!!b.single,wsCrF:(typeof b.wsCrF==="number")?b.wsCrF:2.3,scope:b.scope||"",title:b.title||"",t0:Date.now()-((b.elapsed)||0)};',
    '  examState={ex:exO,s:b.s||settings(),single:!!b.single,wsCrF:(typeof b.wsCrF==="number")?b.wsCrF:2.3,scope:b.scope||"",title:b.title||"",sepAnsSheet:!!b.sepAns,t0:Date.now()-((b.elapsed)||0)};',
    count=1)  # the interrupted-set resume rebuild restores the print option

# ---------- local builder face overhaul (Jason, Dec 9, 2026) ----------
# Six changes from Jason's live use of the local builder, all
# gated on window.__LOCAL_COURSE (set only by the local boot,
# so every one is inert on index.html and for hosted courses):
#   1. The dual-form flip never stands down in local mode.
#      Local banks are summative: the teacher, not the
#      blueprint, decides each question's form, so the
#      per-question Choices on/off button and the paper-wide
#      Dual-form questions control work in test scope and
#      single-section compositions too. The flip's other
#      requirement (the entry must be dual-form) still applies,
#      and hosted compositions stand down exactly as before.
#   2-5. The builder face: the Same problems for everyone card
#      (a student sharing feature; local banks cannot share),
#      the Practice online card (practice is off in local mode;
#      the disabled card and its turned-off note go with it)
#      and the Build a Practice Sheet card leave the local
#      face, and Build a Practice Test is retitled Build an
#      Assessment, its button Make an assessment. One build
#      section remains, on the exam machinery, where the local
#      features live: Section A and B composition with marks,
#      the flip, the answer block option, the registry save,
#      the registry description title and the Brightspace
#      download. The sheet card's Include set code and QR
#      checkbox goes with its card (it was suppressed by the
#      print guard anyway); no other builder surface renders
#      one. A set saved earlier in sheet shape still opens
#      from the local registry into its own panel, which is
#      rendered from state, not from this card.
#      The cards leave the rendered face, not the DOM:
#      settings() and refreshFace() read countIn and chkIn
#      unguarded, and the shell's hidCtl design keeps those
#      controls as state carriers (tGateStudentUI removes only
#      fully guarded controls from a face). The face pass
#      below hides the three cards at the group level on every
#      pool refresh, the hook the practice-off pass uses, and
#      retitles the assessment card through L9. The four cards
#      gain ids here so the pass can find them; the ids are
#      inert on the hosted face.
#   6. Advanced Tools is the default view on a local course:
#      local is a teacher tool, not a student tool. applyURL
#      turns TEACHER on for a plain local landing, meaning an
#      address with no set, mode, tmode or codeopen parameter,
#      so addressed sets keep their own context and the
#      student-context refusals stand untouched. The escape
#      is teacher=0, which is where the Turn off advanced
#      tools link now lands on a local course; the Advanced
#      tools button hides on the same terms as it does for
#      teacher=1. No teacher_open analytics event fires for
#      the default: it is the room the teacher works in, not
#      an opening worth counting.
rep('  if(typeof examState==="undefined"||!examState)return true;\n  if(examState.testScope||examState.single)return true;',
    '  if(typeof examState==="undefined"||!examState)return true;\n'
    '  if(window.__LOCAL_COURSE)return false;\n'
    '  if(examState.testScope||examState.single)return true;', count=1)  # local mode: the dual-form flip never stands down
rep('    <div class="group">\n      <h3>Same problems for everyone</h3>',
    '    <div class="group" id="seedGroup">\n      <h3>Same problems for everyone</h3>', count=1)  # local builder face: the seed card gains an id
rep('    <div class="group">\n      <h3>Practice online</h3>',
    '    <div class="group" id="onlineGroup">\n      <h3>Practice online</h3>', count=1)  # local builder face: the practice card gains an id
rep('    <div class="group">\n      <h3>Build a Practice Test</h3>',
    '    <div class="group" id="examGroup">\n      <h3>Build a Practice Test</h3>', count=1)  # local builder face: the test card gains an id
rep('    <div class="group">\n      <h3>Build a Practice Sheet</h3>',
    '    <div class="group" id="sheetGroup">\n      <h3>Build a Practice Sheet</h3>', count=1)  # local builder face: the sheet card gains an id
rep('  var n=$("localPracticeNote");if(n){n.textContent=tLocalPracticeText();n.hidden=false;}\n}',
    '  var n=$("localPracticeNote");if(n){n.textContent=tLocalPracticeText();n.hidden=false;}\n'
    '}\n'
    'function applyLocalBuilderFace(){\n'
    '  if(!window.__LOCAL_COURSE)return;\n'
    '  ["seedGroup","onlineGroup","sheetGroup"].forEach(function(id){var g=$(id);if(g){g.hidden=true;g.style.display="none";g.setAttribute("aria-hidden","true");}});\n'
    '  var eg=$("examGroup");\n'
    '  if(eg){\n'
    '    var h=eg.querySelector("h3");if(h)h.textContent=L9("Build an Assessment","Créer une évaluation");\n'
    '    var hp=eg.querySelector("p.hint");if(hp)hp.textContent=L9("Assessments are built from the scope at the top of the builder, or from a test you choose here.","Les évaluations sont construites à partir de la sélection en haut du panneau, ou d\'un test choisi ici.");\n'
    '  }\n'
    '  var gb=$("goExam");if(gb)gb.textContent=L9("Make an assessment","Créer une évaluation");\n'
    '}', count=1)  # local builder face: the face pass beside the practice-off pass
rep('function updatePoolInfo(){applyLocalPracticeOff();refreshFace();refreshPkCheckBtn();',
    'function updatePoolInfo(){applyLocalPracticeOff();applyLocalBuilderFace();refreshFace();refreshPkCheckBtn();', count=1)  # local builder face: the pass runs on every pool refresh
rep('  if(p.get("teacher")==="1"){TEACHER=true;var tn=$("teacherNote");if(tn)tn.hidden=false;if(!ANALYTICS_TEACHER_SENT){ANALYTICS_TEACHER_SENT=true;countEvent("teacher_open",[analyticsCourse()]);}}',
    '  if(p.get("teacher")==="1"){TEACHER=true;var tn=$("teacherNote");if(tn)tn.hidden=false;if(!ANALYTICS_TEACHER_SENT){ANALYTICS_TEACHER_SENT=true;countEvent("teacher_open",[analyticsCourse()]);}}\n'
    '  else if(window.__LOCAL_COURSE&&p.get("teacher")!=="0"&&!p.get("set")&&!p.get("mode")&&!p.get("tmode")&&!p.get("codeopen")){TEACHER=true;var tnl=$("teacherNote");if(tnl)tnl.hidden=false;}', count=1)  # local mode: Advanced Tools is the default view on a plain landing
rep('if(new URLSearchParams(window.__QPAYLOAD||location.search).get("teacher")==="1"){__adv.hidden=true;}',
    'if(new URLSearchParams(window.__QPAYLOAD||location.search).get("teacher")==="1"||(window.__LOCAL_COURSE&&new URLSearchParams(window.__QPAYLOAD||location.search).get("teacher")!=="0"&&!new URLSearchParams(window.__QPAYLOAD||location.search).get("set")&&!new URLSearchParams(window.__QPAYLOAD||location.search).get("mode")&&!new URLSearchParams(window.__QPAYLOAD||location.search).get("tmode")&&!new URLSearchParams(window.__QPAYLOAD||location.search).get("codeopen"))){__adv.hidden=true;}', count=1)  # local mode: the Advanced tools button hides where the default already applies
rep('var __off=document.getElementById("advToolsOff");if(__off){__off.addEventListener("click",function(e){e.preventDefault();__saveSpot();var u=settingsToURL();location.href=u+(u.indexOf("?")>=0?"&":"?")+"nostart=1";});}',
    'var __off=document.getElementById("advToolsOff");if(__off){__off.addEventListener("click",function(e){e.preventDefault();__saveSpot();var u=settingsToURL();location.href=u+(u.indexOf("?")>=0?"&":"?")+(window.__LOCAL_COURSE?"teacher=0&nostart=1":"nostart=1");});}', count=1)  # local mode: turning Advanced Tools off lands on teacher=0, so the default does not reapply

# ---------- local teacher UI overhaul, part 1 (Jason, Dec 10, 2026) ----------
# Landing, counts builder, removals and the question toolbar.
# Brightspace export and the print answer block are a later
# serialized pass and are not touched here beyond the panel
# controls named below. Every change is gated on
# window.__LOCAL_COURSE (set only by the local boot) except the
# question toolbar layout, which is a pure layout fix and lands
# on both shells: the button rows become flex rows with a gap,
# and the dual-form flip keeps an unconditional slot at the end
# of the first row, an invisible disabled placeholder with no
# data-tflip where a question has no flip, so rows no longer
# jump when a Choices button appears or a question moves
# section. The hosted flip itself, its stand-down rules and
# every other hosted behaviour are unchanged.
#
# The local landing and dealer live in
# snippets/localassessment.js.txt, inserted beside the Dec 9
# face pass: the student face card leaves, the builder opens
# once, the review presets and the single-test rows go, nothing
# is selected by default, and the one build section carries
# the sheet card's own count and working space controls, moved
# with their ids intact. Make an assessment deals the teacher's
# counts (multiple choice into Section A at 1 mark, numeric and
# written into Section B at the bank's marks or 2), distinct
# entries only, no repeats and no substituted types, the
# shortfall reported on screen and never on the paper. The
# blueprint composer stays address-reachable and untouched;
# only the local button is rewired. Caps an address carries
# stand (a reopened registry set keeps its scope); the
# single-test selection is cleared, and no address encodes one.
#
# Removals in local mode: the student-link selects (answer
# choices, hints, worked examples, retry) render nothing, Copy
# for Google Docs leaves both paper rows, and the printed set
# code block returns nothing on a local course whether or not
# the bank is marked noMint, so a local assessment never
# carries a global code or QR. The copy link buttons already
# left in the Dec 9 pass; the online teacher bar is unreachable
# in local mode (practice is refused), and its selects go
# through the same two functions anyway. Panel and paper prose
# say assessment, the paper footer is plain totals with no
# blueprint claim and no short-of-blueprint warning, and the
# table of specifications stays. The Section B edit pool widens
# locally to every entry in scope that can deal without choices,
# at the bank's marks or 2, with mixed entries refrozen in a
# non-multiple-choice form.
rep('  .tlist .tbtns{margin-top:2px;}',
    '  .tlist .tbtns{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-top:4px;}\n  .tlist .tbtns button{margin:0;}\n  .tlist .tbtns .tflipSlot{min-width:7.5em;}\n  .tlist .tbtns .tflipEmpty{visibility:hidden;}', count=1)  # toolbar rows are flex with a gap, and the flip slot holds its width (both shells, layout only)
rep('function updatePoolInfo(){applyLocalPracticeOff();applyLocalBuilderFace();refreshFace();refreshPkCheckBtn();refreshPkToggle();refreshCptToggle();refreshRdyBtn();',
    'function updatePoolInfo(){applyLocalPracticeOff();applyLocalBuilderFace();refreshFace();refreshPkCheckBtn();refreshPkToggle();refreshCptToggle();refreshRdyBtn();\n  if(window.__LOCAL_COURSE&&!state.units.length){$("poolInfo").textContent=L9("Choose at least one unit to see what this bank holds.","Choisis au moins une unité pour voir ce que contient cette banque.");return;}', count=1)  # local landing: nothing selected, and the pool line says so plainly
rep('function tFlipHtml(section,it,i){\n  var d=tFlipDir(section,it);if(!d)return "";\n  return \'<button type="button" class="alt" data-tflip="\'+section+":"+i+\'">\'+(d==="off"?"Choices off":"Choices on")+"</button>";\n}',
    'function tFlipHtml(section,it,i){\n  var d=tFlipDir(section,it);\n  /* Unconditional flip slot (Dec 10, 2026): a question with\n     no flip keeps an invisible disabled placeholder of the\n     same width, with no data-tflip, so the toolbar rows\n     hold still across questions and across a flip. */\n  if(!d)return \'<button type="button" class="alt tflipSlot tflipEmpty" disabled aria-hidden="true" tabindex="-1">Choices off</button>\';\n  return \'<button type="button" class="alt tflipSlot" data-tflip="\'+section+":"+i+\'">\'+(d==="off"?"Choices off":"Choices on")+"</button>";\n}', count=1)  # the flip slot is unconditional in the exam panel (both shells, layout only)
rep('function tCrPool(){return tScopePool().filter(function(e){return typeof CR_MARKS!=="undefined"&&CR_MARKS[e.id]!==undefined&&CR_MARKS[e.id]>=2&&e.level>=2;});}',
    'function tCrPool(){\n  if(window.__LOCAL_COURSE)return tScopePool().filter(function(e){return tLocalNonMcCapable(e);});\n  return tScopePool().filter(function(e){return typeof CR_MARKS!=="undefined"&&CR_MARKS[e.id]!==undefined&&CR_MARKS[e.id]>=2&&e.level>=2;});\n}', count=1)  # local Section B edit pool: every entry in scope that can deal without choices
rep('  if(typeof tNoMint==="function"&&tNoMint())return "";',
    '  /* Local course, Dec 10, 2026: a local assessment never\n     carries a global set code or QR, whether or not its\n     bank is marked noMint. The folder registry is the\n     local code system. */\n  if(window.__LOCAL_COURSE)return "";\n  if(typeof tNoMint==="function"&&tNoMint())return "";', count=1)  # local print: no global set code or QR, noMint or not
rep('function tShufSelHtml(){',
    'function tShufSelHtml(){\n  if(window.__LOCAL_COURSE)return "";', count=1)  # local panels: no answer-choices-in-student-links select
rep('function tScafSelHtml(){',
    'function tScafSelHtml(){\n  if(window.__LOCAL_COURSE)return "";', count=1)  # local panels: no hints, worked examples or retry student-link selects
rep('  var kindName={sheet:L9("Practice Sheet","Feuille de pratique"),test:L9("Practice Test","Test de pratique"),exam:L9("Practice Exam","Examen de pratique")}[kind]||"";',
    '  var kindName={sheet:L9("Practice Sheet","Feuille de pratique"),test:L9("Practice Test","Test de pratique"),exam:L9("Practice Exam","Examen de pratique")}[kind]||"";\n  if(window.__LOCAL_COURSE&&(kind==="test"||kind==="exam"))kindName=L9("Assessment","Évaluation");', count=1)  # local file and document titles say Assessment
_local_assessment = (ROOT / "snippets" / "localassessment.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('  var gb=$("goExam");if(gb)gb.textContent=L9("Make an assessment","Créer une évaluation");\n}',
    '  var gb=$("goExam");if(gb)gb.textContent=L9("Make an assessment","Créer une évaluation");\n  tLocalBuilderFace2();\n}\n' + _local_assessment, count=1)  # the Dec 10 landing pass and counts dealer, beside the Dec 9 face pass
rep('   +\'<p class="hint">Changes update the paper, the answer key and the totals at once. These controls and the free text editor (Edit the exam) are alternatives: once free text editing is on, the question controls, set links and the Brightspace download pause for this paper, because they work from the question set rather than edited text. Print, Word and Copy below always use the paper exactly as shown.</p>\'',
    '   +(window.__LOCAL_COURSE?\'<p class="hint">Changes update the assessment, the answer key and the totals at once. These controls and the free text editor (Edit the assessment) are alternatives: once free text editing is on, the question controls and the Brightspace download pause for this assessment, because they work from the question set rather than edited text. Print and Word below always use the assessment exactly as shown.</p>\':\'<p class="hint">Changes update the paper, the answer key and the totals at once. These controls and the free text editor (Edit the exam) are alternatives: once free text editing is on, the question controls, set links and the Brightspace download pause for this paper, because they work from the question set rather than edited text. Print, Word and Copy below always use the paper exactly as shown.</p>\')', count=1)  # exam panel hint: assessment wording, no set links, no Copy
rep('   +\'<p class="hint">Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls and set links pause for this sheet, because they work from the question set rather than edited text. Print, Word and Copy below always use the sheet exactly as shown.</p>\'',
    '   +(window.__LOCAL_COURSE?\'<p class="hint">Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls pause for this sheet, because they work from the question set rather than edited text. Print and Word below always use the sheet exactly as shown.</p>\':\'<p class="hint">Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls and set links pause for this sheet, because they work from the question set rather than edited text. Print, Word and Copy below always use the sheet exactly as shown.</p>\')', count=1)  # sheet panel hint: no set links, no Copy, in local mode
rep('    var dir=tFlipDir(section,it);if(!dir)return;\n    if(dir==="off"){\n      var sq=tStripSlot(it.q);if(sq===it.q)return;\n      ex.srItems.splice(i,1);\n      ex.crItems.push({q:sq,marks:(typeof CR_MARKS!=="undefined"&&CR_MARKS[it.q._entry.id])||2});\n    }else{\n      var mq=tUnstripSlot(it.q);if(!mq)return;\n      ex.crItems.splice(i,1);\n      ex.srItems.push({q:mq,marks:1});\n    }\n    T.edited=true;renderExam();return;',
    '    var dir=tFlipDir(section,it);if(!dir)return;\n    var _flipTo=null;\n    if(dir==="off"){\n      var sq=tStripSlot(it.q);if(sq===it.q)return;\n      ex.srItems.splice(i,1);\n      ex.crItems.push({q:sq,marks:(typeof CR_MARKS!=="undefined"&&CR_MARKS[it.q._entry.id])||2});_flipTo="cr:"+(ex.crItems.length-1);\n    }else{\n      var mq=tUnstripSlot(it.q);if(!mq)return;\n      ex.crItems.splice(i,1);\n      ex.srItems.push({q:mq,marks:1});_flipTo="sr:"+(ex.srItems.length-1);\n    }\n    T.edited=true;renderExam();if(window.__LOCAL_COURSE&&_flipTo)tReturnToPick(_flipTo);return;', count=1)  # local flip: scroll to and flash the moved question in its new section
rep('    it.q=tFreezeSlot(e2,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.q=tStripSlot(it.q);\n    if(section==="cr")it.marks=CR_MARKS[e2.id];',
    '    it.q=tFreezeSlot(e2,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.q=tLocalCrSlot(it.q,avoid);\n    if(section==="cr")it.marks=tCrMarksFor(e2.id);', count=1)  # Section B swap: local non-multiple-choice slot, marks or 2
rep('  if(op==="pick"){var e3=tEntryById(entryId);if(!e3)return;var useQ=(pickedQ&&pickedQ._entry===e3&&!avoid[canonQ(pickedQ)]&&(section!=="sr"||pickedQ.type==="mc"))?pickedQ:null;it.q=useQ?tAdoptPicked(e3,useQ,avoid):tFreezeSlot(e3,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.q=tStripSlot(it.q);if(section==="cr")it.marks=CR_MARKS[e3.id];T.edited=true;renderExam();return;}',
    '  if(op==="pick"){var e3=tEntryById(entryId);if(!e3)return;var useQ=(pickedQ&&pickedQ._entry===e3&&!avoid[canonQ(pickedQ)]&&(section!=="sr"||pickedQ.type==="mc"))?pickedQ:null;it.q=useQ?tAdoptPicked(e3,useQ,avoid):tFreezeSlot(e3,section==="sr"?"mc":null,avoid,T.salt);if(section==="cr")it.q=tLocalCrSlot(it.q,avoid);if(section==="cr")it.marks=tCrMarksFor(e3.id);T.edited=true;renderExam();return;}', count=1)  # Section B pick: local non-multiple-choice slot, marks or 2
rep('  else{var _aq=useQ?tAdoptPicked(e,useQ,avoid):tFreezeSlot(e,null,avoid,T.salt);ex.crItems.push({q:tStripSlot(_aq),marks:CR_MARKS[e.id]});}',
    '  else{var _aq=useQ?tAdoptPicked(e,useQ,avoid):tFreezeSlot(e,null,avoid,T.salt);ex.crItems.push({q:tLocalCrSlot(_aq,avoid),marks:tCrMarksFor(e.id)});}', count=1)  # Section B add: local non-multiple-choice slot, marks or 2
rep('  var ex=examState.ex,s=examState.s,single=examState.single,wsCrF=examState.wsCrF,scope=examState.scope,title=examState.title;',
    '  var ex=examState.ex,s=examState.s,single=examState.single,wsCrF=examState.wsCrF,scope=examState.scope,title=examState.title;\n  if(window.__LOCAL_COURSE)title=(window.__COURSE?window.__COURSE.shortName:"Course")+L9(": Assessment"," : Évaluation");', count=1)  # a local exam-shape paper is an Assessment, however it was opened (the registry stamp still wins the printed title)
rep('  paper+=\'<p style="font-size:.92rem;">\'+(mcAnswerSheetOn(examState)&&ex.srItems.length?L9("Answer all questions. In Section A, complete each multiple choice item and place the appropriate answer in the spaces provided at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, réponds à chaque question à choix multiple et inscris la réponse appropriée dans les espaces fournis à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question."):L9("Answer all questions. In Section A, choose the best answer for each question and record it on the answer record at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, choisis la meilleure réponse pour chaque question et inscris-la dans le relevé de réponses à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question."))+\'</p>\';',
    '  paper+=\'<p style="font-size:.92rem;">\'+(window.__LOCAL_COURSE?tLocalExamInstructions(ex):(mcAnswerSheetOn(examState)&&ex.srItems.length?L9("Answer all questions. In Section A, complete each multiple choice item and place the appropriate answer in the spaces provided at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, réponds à chaque question à choix multiple et inscris la réponse appropriée dans les espaces fournis à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question."):L9("Answer all questions. In Section A, choose the best answer for each question and record it on the answer record at the end of Section A. In Section B, show all workings in the space provided; marks are shown beside each question.","Réponds à toutes les questions. Dans la section A, choisis la meilleure réponse pour chaque question et inscris-la dans le relevé de réponses à la fin de la section A. Dans la section B, montre tout ton travail dans l\'espace fourni; les points sont indiqués à côté de chaque question.")))+\'</p>\';', count=1)  # local instructions name only the sections the assessment has
rep('  paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A: Selected Response (","Section A : Réponses choisies (")+lv.sr+L9(" marks)"," points)")+\'</h2>\';',
    '  if(!window.__LOCAL_COURSE||ex.srItems.length)paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A: Selected Response (","Section A : Réponses choisies (")+lv.sr+L9(" marks)"," points)")+\'</h2>\';', count=1)  # local: no Section A heading on an assessment with no multiple choice
rep('  paper+=(mcAnswerSheetOn(examState)?mcAnswerBlock(ex.srItems.map(function(it,ix){return {q:it.q,no:ix+1};})):\'<h2 style="font-size:1.05rem;">\'+L9("Answer record","Relevé de réponses")+\'</h2><p style="font-size:.92rem;">\'+L9("Circle one letter for each Section A question.","Encercle une lettre pour chaque question de la section A.")+\'</p>\'+recGrid(ex.srItems,false));',
    '  paper+=((window.__LOCAL_COURSE&&!ex.srItems.length)?"":(mcAnswerSheetOn(examState)?mcAnswerBlock(ex.srItems.map(function(it,ix){return {q:it.q,no:ix+1};})):\'<h2 style="font-size:1.05rem;">\'+L9("Answer record","Relevé de réponses")+\'</h2><p style="font-size:.92rem;">\'+L9("Circle one letter for each Section A question.","Encercle une lettre pour chaque question de la section A.")+\'</p>\'+recGrid(ex.srItems,false)));', count=1)  # local: no answer record with no multiple choice
rep('  if(!mcAnswerSheetOn(examState)||ex.crItems.length)paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Section B: Constructed Response (","Section B : Réponses construites (")+lv.cr+L9(" marks)"," points)")+\'</h2>\';',
    '  if((!mcAnswerSheetOn(examState)||ex.crItems.length)&&(!window.__LOCAL_COURSE||ex.crItems.length))paper+=\'<h2 style="font-size:1.05rem;">\'+L9("Section B: Constructed Response (","Section B : Réponses construites (")+lv.cr+L9(" marks)"," points)")+\'</h2>\';', count=1)  # local: no Section B heading on a multiple-choice-only assessment
rep('  if(!ex.crItems.length&&!mcAnswerSheetOn(examState))paper+=\'<p>\'+L9("No constructed-response questions are available for this selection yet.","Aucune question à réponse construite n\'est disponible pour cette sélection pour le moment.")+\'</p>\';',
    '  if(!ex.crItems.length&&!mcAnswerSheetOn(examState)&&!window.__LOCAL_COURSE)paper+=\'<p>\'+L9("No constructed-response questions are available for this selection yet.","Aucune question à réponse construite n\'est disponible pour cette sélection pour le moment.")+\'</p>\';', count=1)  # local: no empty Section B note either
rep('  paper+=\'<p style="font-size:.85rem;color:#555;">\'+((T&&T.edited)?("This paper was edited from the blueprint: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks."):(FR9?("Construit selon les tableaux de spécifications 2026-2027, aussi fidèlement que la banque de questions le permet : réponses choisies "+lv.sr+" points, réponses construites "+lv.cr+" points, dont le niveau 3 vaut "+lv.l3+" points."):("Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks.")))+\'</p>\';',
    '  paper+=\'<p style="font-size:.85rem;color:#555;">\'+(window.__LOCAL_COURSE?L9("Section A: "+lv.sr+" marks. Section B: "+lv.cr+" marks. Total: "+lv.total+" marks.","Section A : "+lv.sr+" points. Section B : "+lv.cr+" points. Total : "+lv.total+" points."):((T&&T.edited)?("This paper was edited from the blueprint: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks."):(FR9?("Construit selon les tableaux de spécifications 2026-2027, aussi fidèlement que la banque de questions le permet : réponses choisies "+lv.sr+" points, réponses construites "+lv.cr+" points, dont le niveau 3 vaut "+lv.l3+" points."):("Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks."))))+\'</p>\';', count=1)  # local paper footer: plain totals, never a blueprint claim
rep('  key+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A answers","Réponses de la section A")+\'</h2><p style="font-size:.92rem;">\'+L9("The correct letter for each question, in the same layout as the answer record on the student paper.","La bonne lettre pour chaque question, dans la même disposition que le relevé de réponses sur la copie de l\'élève.")+\'</p>\';',
    '  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A answers","Réponses de la section A")+\'</h2><p style="font-size:.92rem;">\'+L9("The correct letter for each question, in the same layout as the answer record on the student paper.","La bonne lettre pour chaque question, dans la même disposition que le relevé de réponses sur la copie de l\'élève.")+\'</p>\';', count=1)  # local key: no Section A answers heading with no multiple choice
rep('  key+=recGrid(ex.srItems,true);',
    '  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=recGrid(ex.srItems,true);', count=1)  # local key: no empty answer grid
rep('  key+=\'<h2 style="font-size:1.05rem;">\'+L9("Section B: worked solutions","Section B : solutions détaillées")+\'</h2>\';',
    '  if(!window.__LOCAL_COURSE||ex.crItems.length)key+=\'<h2 style="font-size:1.05rem;">\'+L9("Section B: worked solutions","Section B : solutions détaillées")+\'</h2>\';', count=1)  # local key: no Section B heading with no Section B
rep('  key+=\'<h2 style="font-size:1.05rem;">\'+L9("Appendix: Section A worked solutions","Annexe : solutions détaillées de la section A")+\'</h2><div class="solAppendix">\';',
    '  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=\'<h2 style="font-size:1.05rem;">\'+L9("Appendix: Section A worked solutions","Annexe : solutions détaillées de la section A")+\'</h2><div class="solAppendix">\';', count=1)  # local key: no Section A appendix with no multiple choice
rep("  key+='</div>';",
    "  if(!window.__LOCAL_COURSE||ex.srItems.length)key+='</div>';", count=1)  # local key: the appendix close follows its heading
rep('  $("session").innerHTML=\'<div class="card"><p>\'+(FR9?("Ton "+(single?"test de pratique":"examen de pratique")+" est prêt : "+ex.srItems.length+" questions à réponses choisies et "+ex.crItems.length+" questions à réponses construites, "+lv.total+" points au total. La copie d\'examen et le corrigé s\'impriment séparément."):("Your "+(single?"practice test":"practice exam")+" is ready: "+ex.srItems.length+" selected-response questions and "+ex.crItems.length+" constructed-response questions, "+lv.total+" marks in total. The exam paper and the answer key print separately."))+\'</p>\'',
    '  $("session").innerHTML=\'<div class="card"><p>\'+(window.__LOCAL_COURSE?tLocalExamReady(ex,lv):(FR9?("Ton "+(single?"test de pratique":"examen de pratique")+" est prêt : "+ex.srItems.length+" questions à réponses choisies et "+ex.crItems.length+" questions à réponses construites, "+lv.total+" points au total. La copie d\'examen et le corrigé s\'impriment séparément."):("Your "+(single?"practice test":"practice exam")+" is ready: "+ex.srItems.length+" selected-response questions and "+ex.crItems.length+" constructed-response questions, "+lv.total+" marks in total. The exam paper and the answer key print separately.")))+\'</p>\'', count=1)  # local session prose: your assessment is ready
rep('    +((T&&T.edited)?\'<p class="thinNote">You edited this paper: it now has \'+lv.sr+\' selected-response marks and \'+lv.cr+\' constructed-response marks, \'+lv.total+\' marks in total. The paper, the answer key and the totals all follow the edited set.</p>\':((examState.testScope?ex.short:(ex.short||examShortNow(ex)))?\'<p class="thinNote">\'+(examState.testScope?testShortLine(ex):L9("Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.","Attention : la banque n\'a pas encore pu remplir toutes les places de l\'examen pour cette sélection, alors cette copie est plus courte que le plan complet."))+\'</p>\':""))',
    '    +(window.__LOCAL_COURSE?tLocalExamNoticeHtml(lv):((T&&T.edited)?\'<p class="thinNote">You edited this paper: it now has \'+lv.sr+\' selected-response marks and \'+lv.cr+\' constructed-response marks, \'+lv.total+\' marks in total. The paper, the answer key and the totals all follow the edited set.</p>\':((examState.testScope?ex.short:(ex.short||examShortNow(ex)))?\'<p class="thinNote">\'+(examState.testScope?testShortLine(ex):L9("Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.","Attention : la banque n\'a pas encore pu remplir toutes les places de l\'examen pour cette sélection, alors cette copie est plus courte que le plan complet."))+\'</p>\':"")))', count=1)  # local: the counts shortfall note on screen, never the blueprint warning, never on the paper
rep('    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editExamBtn">Edit the exam</button>\':"")+\'<button type="button" id="printPaperBtn">\'+L9("Print the exam paper","Imprimer la copie d\'examen")+\'</button><button type="button" id="printKeyBtn" class="sec">\'+L9("Print the answer key","Imprimer le corrigé")+\'</button><button type="button" id="wordBtn" class="sec">\'+L9("Download Word file","Télécharger le fichier Word")+\'</button><button type="button" id="copyDocsBtn" class="sec">\'+L9("Copy for Google Docs","Copier pour Google Docs")+\'</button></div>\'',
    '    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editExamBtn">\'+(window.__LOCAL_COURSE?"Edit the assessment":"Edit the exam")+\'</button>\':"")+\'<button type="button" id="printPaperBtn">\'+(window.__LOCAL_COURSE?L9("Print the assessment","Imprimer l\'évaluation"):L9("Print the exam paper","Imprimer la copie d\'examen"))+\'</button><button type="button" id="printKeyBtn" class="sec">\'+L9("Print the answer key","Imprimer le corrigé")+\'</button><button type="button" id="wordBtn" class="sec">\'+L9("Download Word file","Télécharger le fichier Word")+\'</button>\'+(window.__LOCAL_COURSE?"":\'<button type="button" id="copyDocsBtn" class="sec">\'+L9("Copy for Google Docs","Copier pour Google Docs")+\'</button>\')+\'</div>\'', count=1)  # local paper row: assessment labels, no Copy for Google Docs
rep('    +\'<p class="hint" id="editHint" hidden>Editing is on: click any text in the exam below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints and what copies.</p>\'',
    '    +(window.__LOCAL_COURSE?\'<p class="hint" id="editHint" hidden>Editing is on: click any text in the assessment below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints.</p>\':\'<p class="hint" id="editHint" hidden>Editing is on: click any text in the exam below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints and what copies.</p>\')', count=1)  # local edit hint: assessment wording
rep('$("editExamBtn").textContent="Edit the exam";',
    '$("editExamBtn").textContent=window.__LOCAL_COURSE?"Edit the assessment":"Edit the exam";', count=1)  # the edit toggle restores the local label
rep('    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editBtn">Edit the sheet</button>\':"")+\'<button type="button" id="wordBtn" class="sec">\'+L9("Download Word file","Télécharger le fichier Word")+\'</button><button type="button" id="copyDocsBtn" class="sec">\'+L9("Copy for Google Docs","Copier pour Google Docs")+\'</button><button type="button" id="printBtn" class="sec">\'+L9("Print / save the sheet","Imprimer / enregistrer la feuille")+\'</button></div>\'',
    '    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editBtn">Edit the sheet</button>\':"")+\'<button type="button" id="wordBtn" class="sec">\'+L9("Download Word file","Télécharger le fichier Word")+\'</button>\'+(window.__LOCAL_COURSE?"":\'<button type="button" id="copyDocsBtn" class="sec">\'+L9("Copy for Google Docs","Copier pour Google Docs")+\'</button>\')+\'<button type="button" id="printBtn" class="sec">\'+L9("Print / save the sheet","Imprimer / enregistrer la feuille")+\'</button></div>\'', count=1)  # local sheet row: no Copy for Google Docs
rep('  $("copyDocsBtn").addEventListener("click",function(){copyFrom($("sheetPrev"),"docs",$("copyStatus"));});',
    '  var _cdb=$("copyDocsBtn");if(_cdb)_cdb.addEventListener("click",function(){copyFrom($("sheetPrev"),"docs",$("copyStatus"));});', count=2)  # the Docs wiring null-checks the button the local rows no longer render
rep('function tTestSelSync(){\n  var row=$("testScopeRow");if(!row)return;',
    'function tTestSelSync(){\n  var row=$("testScopeRow");if(!row)return;\n  if(window.__LOCAL_COURSE){row.hidden=true;return;}', count=1)  # local: the mapped single-test row never syncs back onto the face
rep('function tMathTestSync(){\n  var row=$("mathTestRow");if(!row)return;',
    'function tMathTestSync(){\n  var row=$("mathTestRow");if(!row)return;\n  if(window.__LOCAL_COURSE){row.hidden=true;return;}', count=1)  # local: the math single-test row never syncs back onto the face
rep('$("goExam").addEventListener("click",startExam);',
    '$("goExam").addEventListener("click",function(){if(window.__LOCAL_COURSE)startLocalAssessment();else startExam();});', count=1)  # the local button deals the counts; the blueprint composer keeps every other route


# ---------- local teacher UI overhaul, part 2 (Jason, Dec 10, 2026) ----------
# Brightspace variants and the printed answer section, the two
# things Jason asked for after part 1: "The Download for
# Brightspace should have options for the number of variants in
# each question pool, right?" and "Printed sheets need to have a
# place for the student name and date on each sheet. The answer
# section for Section A on the printed sheet should be formatted
# like the sample I provided, where students place the capital
# letter of each answer choice in the space rather than circling
# an answer."
#
# Brightspace, local only: the exam and sheet panels carry a
# variants-per-pool select (1, 2, 3, 5, 10, 20; default 10, what
# the local download always did, since the export read a selector
# only the online bar rendered). The choice lives on the set
# state, survives panel re-renders, and rides the carried set and
# the local address (bsv), which is what the folder registry
# stores. 1 exports exactly the questions shown. Pools keep the
# type on the paper (a choices-off dual-form question has every
# draw stripped the same way, so no pool mixes multiple choice
# with written work), the try cap scales with the count asked
# for, a run of misses ends a thin question promptly, a throwing
# generator costs a try rather than the pool, short pools are
# counted and named in the download status, the quiz description
# says up to N (exactly as composed at 1), points come from the
# paper (numeric Section B included, which used to export at 1),
# and the registry title stamp follows the view on screen. The
# hosted dealing loop, points, description and online selector
# are the old code untouched behind the local gate.
#
# Print, local only: the sample's letter-blank answer sheet is
# now the default at the end of Section A (only an explicit
# untick or ans=0 brings back the circle-a-letter record), with
# Name and Date on the block as well as the front of the paper,
# the capital letter instruction in bold on the block and in the
# Section A instructions, and break-inside avoid so the block
# never straddles a page (still no forced page break, the Dec 9
# ruling). The choice rides the local address (ans=1 or 0), so a
# registry reopen keeps it and an entry saved before this reopens
# on the new default. Keys match the paper: the registry or
# course title, and the correct letters five to a row in the
# student's own layout. The multiple choice working space select
# is honoured on the local assessment at the sheet heights. In
# Word the answer grid is borderless and the name and date line
# is one paragraph. No running header or page numbers: the name
# and date sit on the first page and on the answer section, and
# a header on every page is a separate spike.
_local_export = (ROOT / "snippets" / "localexport.js.txt").read_text(encoding="utf-8").rstrip("\n")
rep('function bsQuizTitle(){', _local_export + '\nfunction bsQuizTitle(){', count=1)  # the local variants select and key grid helpers, beside the Brightspace machinery
rep('  .mcAnswerBlock{margin-top:18px;}\n',
    '  .mcAnswerBlock{margin-top:18px;page-break-inside:avoid;break-inside:avoid;}\n  .mcKeyLetter{display:inline-block;min-width:3.4em;text-align:center;border-bottom:1px solid #444;font-weight:700;}\n', count=1)  # the answer block never straddles a page break (no forced break, Dec 9 ruling kept); the key letter stands in its space
rep('(examState.sepAnsSheet?" checked":"")',
    '(mcAnswerSheetOn(examState)?" checked":"")', count=1)  # the exam answer block checkbox shows the new default
rep('(sheetState.sepAnsSheet?" checked":"")',
    '(mcAnswerSheetOn(sheetState)?" checked":"")', count=1)  # the sheet answer block checkbox shows the new default
rep('   +\'<div>\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">Copy link for students</button><button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button>\')+\'<button type="button" class="alt" id="tBsBtn">Download for Brightspace</button>\'+tShufSelHtml()+tScafSelHtml()+\' <span class="hint" id="tExamStatus" role="status"></span></div>\'',
    '   +\'<div>\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">Copy link for students</button><button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button>\')+\'<button type="button" class="alt" id="tBsBtn">Download for Brightspace</button>\'+tBsVarsHtml("tBsVarSel",examState)+tShufSelHtml()+tScafSelHtml()+\' <span class="hint" id="tExamStatus" role="status"></span></div>\'', count=1)  # local exam panel: variants-per-pool select beside the Brightspace button (empty string hosted)
rep('   +\'<div><button type="button" class="alt" id="tAddBtn">Add question</button><button type="button" class="alt" id="tAddBankBtn">Add from bank</button>\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">Copy link for students</button><button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button>\')+\'\'+tShufSelHtml()+tScafSelHtml()+(window.__LOCAL_COURSE?\'<button type="button" class="alt" id="tSheetBsBtn">Download for Brightspace</button> \':\'\')+\' <span class="hint" id="tSheetStatus" role="status"></span></div>\'',
    '   +\'<div><button type="button" class="alt" id="tAddBtn">Add question</button><button type="button" class="alt" id="tAddBankBtn">Add from bank</button>\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">Copy link for students</button><button type="button" class="alt" id="tCopyTeacherBtn">Copy teacher link (teacher only)</button>\')+\'\'+tShufSelHtml()+tScafSelHtml()+(window.__LOCAL_COURSE?\'<button type="button" class="alt" id="tSheetBsBtn">Download for Brightspace</button>\'+tBsVarsHtml("tSheetBsVarSel",sheetState)+\' \':\'\')+\' <span class="hint" id="tSheetStatus" role="status"></span></div>\'', count=1)  # local sheet panel: the same variants select beside its Brightspace button
rep('function tPanelPause(panelId){\n  var p=$(panelId);if(!p)return;\n  Array.prototype.forEach.call(p.querySelectorAll("button"),function(b){b.disabled=true;});\n  var n=$("tPanelNote");if(n)n.hidden=false;\n}\n',
    'function tPanelPause(panelId){\n  var p=$(panelId);if(!p)return;\n  Array.prototype.forEach.call(p.querySelectorAll("button"),function(b){b.disabled=true;});\n  if(window.__LOCAL_COURSE)Array.prototype.forEach.call(p.querySelectorAll("select,input"),function(b){b.disabled=true;});\n  var n=$("tPanelNote");if(n)n.hidden=false;\n}\n', count=1)  # free text editing pauses the local selects and checkbox with the buttons
rep('  var bs=$("tBsBtn");if(bs)bs.addEventListener("click",function(){\n    var items=examState.ex.srItems.map(function(it){return it.q;}).concat(examState.ex.crItems.map(function(it){return it.q;}));\n    exportBrightspace(items,$("tExamStatus"));});\n',
    '  tBsWireVars("tBsVarSel",examState);\n  var bs=$("tBsBtn");if(bs)bs.addEventListener("click",function(){\n    /* Local, Dec 10, 2026: the paper marks travel with each\n       question (Section A at 1, Section B at its own marks,\n       numeric included) and the variants choice is passed\n       explicitly. Hosted, the plain questions and no count,\n       exactly as before. */\n    var items=window.__LOCAL_COURSE\n      ?examState.ex.srItems.map(function(it){return {q:it.q,marks:1};}).concat(examState.ex.crItems.map(function(it){return {q:it.q,marks:it.marks};}))\n      :examState.ex.srItems.map(function(it){return it.q;}).concat(examState.ex.crItems.map(function(it){return it.q;}));\n    exportBrightspace(items,$("tExamStatus"),window.__LOCAL_COURSE?tBsVarsOf(examState):undefined);});\n', count=1)  # exam Brightspace wiring: local marks and variants, hosted untouched
rep('  var sb=$("tSheetBsBtn");if(sb)sb.addEventListener("click",function(){exportBrightspace(sheetState.items,$("tSheetStatus"));});\n',
    '  tBsWireVars("tSheetBsVarSel",sheetState);\n  var sb=$("tSheetBsBtn");if(sb)sb.addEventListener("click",function(){exportBrightspace(sheetState.items,$("tSheetStatus"),tBsVarsOf(sheetState));});\n', count=1)  # sheet Brightspace wiring passes the variants choice (the button is local only)
rep('  if(teacher)p.set("teacher","1");\n  return location.origin+location.pathname+"?"+p.toString();',
    '  if(window.__LOCAL_COURSE&&T&&(T.view==="exam"||T.view==="sheet")){\n    /* The local address is what the folder registry stores, so\n       the print and export choices ride it explicitly (Dec 10,\n       2026): ans=1 or 0 for the letter-blank answer sheet,\n       bsv for the Brightspace variants per pool. A registry\n       entry saved before this carries neither and reopens on\n       the new defaults, the answer sheet on and 10 variants. */\n    var _lst=T.view==="exam"?examState:sheetState;\n    if(_lst){p.set("ans",mcAnswerSheetOn(_lst)?"1":"0");p.set("bsv",String(tBsVarsOf(_lst)));}\n  }\n  if(teacher)p.set("teacher","1");\n  return location.origin+location.pathname+"?"+p.toString();', count=1)  # the local share and registry address carries the answer sheet and variants choices
rep('  var set=new URLSearchParams(window.__QPAYLOAD||location.search).get("set");if(!set)return false;\n',
    '  var _qp=new URLSearchParams(window.__QPAYLOAD||location.search);\n  var set=_qp.get("set");if(!set)return false;\n  var _ans=(window.__LOCAL_COURSE&&_qp.get("ans")!==null)?(_qp.get("ans")!=="0"):undefined;\n  var _bsv=(window.__LOCAL_COURSE&&_qp.get("bsv")!==null)?tBsClamp(_qp.get("bsv")):undefined;\n', count=1)  # a reopened local set reads ans and bsv; absent means the new defaults
rep('    examState={ex:exO,s:s,single:single,wsCrF:wsCrF,scope:scope,title:title,t0:Date.now()};\n',
    '    examState={ex:exO,s:s,single:single,wsCrF:wsCrF,scope:scope,title:title,sepAnsSheet:_ans,bsVars:_bsv,t0:Date.now()};\n', count=1)  # the rebuilt exam keeps its print and export choices
rep('    sheetState={items:items3,s:s,thin:false};\n',
    '    sheetState={items:items3,s:s,thin:false,sepAnsSheet:_ans,bsVars:_bsv};\n', count=1)  # the rebuilt sheet keeps its print and export choices
rep('sepAns:!!examState.sepAnsSheet,\n',
    'sepAns:mcAnswerSheetOn(examState),bsVars:(typeof examState.bsVars==="number")?examState.bsVars:undefined,\n', count=1)  # the exam resume save records the answer sheet as shown, and the variants choice
rep('sepAnsSheet:!!b.sepAns,t0:Date.now()-((b.elapsed)||0)};',
    'sepAnsSheet:(typeof b.sepAns==="boolean"?b.sepAns:undefined),bsVars:(typeof b.bsVars==="number")?b.bsVars:undefined,t0:Date.now()-((b.elapsed)||0)};', count=1)  # the exam resume restores both, absent meaning the defaults
rep('function mcAnswerSheetOn(state){return !!(window.__LOCAL_COURSE&&state&&state.sepAnsSheet);}\nfunction mcAnswerBlock(entries){\n  if(!entries||!entries.length)return "";\n  var h=\'<div class="mcAnswerBlock"><h2 style="font-size:1.05rem;">\'+L9("Section A: Answer Sheet","Section A : Feuille de réponses")+\'</h2>\';\n  h+=\'<div class="nameline"><div>\'+L9("Name:","Nom :")+\'<span></span></div></div>\';\n  h+=\'<p style="font-size:.92rem;">\'+L9("Place your answers from Section A in the following spaces.","Inscris tes réponses de la section A dans les espaces suivants.")+\'</p>\';\n  h+=\'<table class="mcAnsGrid"><tbody>\';\n  for(var r=0;r<entries.length;r+=5){h+=\'<tr>\';for(var c=0;c<5;c++){var ix=r+c;if(ix>=entries.length){h+=\'<td></td>\';continue;}h+=\'<td><b>\'+entries[ix].no+\'.</b> <span class="mcBlank">________</span></td>\';}h+=\'</tr>\';}\n  return h+\'</tbody></table></div>\';\n}\n',
    'function mcAnswerSheetOn(state){\n  /* Default on in local mode (Jason, Dec 10, 2026): the Section A\n     answer section is the sample\'s letter-blank block, where the\n     student writes the capital letter of the answer choice in the\n     space rather than circling one. Only an explicit false, the\n     teacher unticking the panel checkbox or an address carrying\n     ans=0, turns it off and brings back the circle-a-letter\n     record. Hosted papers never carry the block. */\n  return !!(window.__LOCAL_COURSE&&state&&state.sepAnsSheet!==false);\n}\nfunction mcAnswerBlock(entries){\n  if(!entries||!entries.length)return "";\n  var h=\'<div class="mcAnswerBlock"><h2 style="font-size:1.05rem;">\'+L9("Section A: Answer Sheet","Section A : Feuille de réponses")+\'</h2>\';\n  h+=\'<div class="nameline"><div>\'+L9("Name:","Nom :")+\'<span></span></div><div>\'+L9("Date:","Date :")+\'<span></span></div></div>\';\n  h+=\'<p style="font-size:.92rem;"><b>\'+L9("Place your answers from Section A in the following spaces. Write the capital letter of your answer choice in each space.","Inscris tes réponses de la section A dans les espaces suivants. Écris la lettre majuscule de ton choix de réponse dans chaque espace.")+\'</b></p>\';\n  h+=\'<table class="mcAnsGrid"><tbody>\';\n  for(var r=0;r<entries.length;r+=5){h+=\'<tr>\';for(var c=0;c<5;c++){var ix=r+c;if(ix>=entries.length){h+=\'<td></td>\';continue;}h+=\'<td><b>\'+entries[ix].no+\'.</b> <span class="mcBlank">________</span></td>\';}h+=\'</tr>\';}\n  return h+\'</tbody></table></div>\';\n}\n', count=1)  # the letter-blank answer sheet is the local default, with Name and Date and the capital letter instruction in bold
rep('    if(q.type==="mc")paper+=\'<div class="opts">\'+q.options.map(function(o,oi){return \'<label style="display:block;margin:4px 0;"><b>\'+"ABCD"[oi]+\'.</b> \'+o+\'</label>\';}).join("")+\'</div>\';\n    paper+=\'</div>\';});\n',
    '    if(q.type==="mc")paper+=\'<div class="opts">\'+q.options.map(function(o,oi){return \'<label style="display:block;margin:4px 0;"><b>\'+"ABCD"[oi]+\'.</b> \'+o+\'</label>\';}).join("")+\'</div>\';\n    if(window.__LOCAL_COURSE&&q.type==="mc"&&s&&typeof s.wsMc==="number"&&s.wsMc>0)paper+=wsBox(Math.round((q._entry.level===3?170:120)*s.wsMc));\n    paper+=\'</div>\';});\n', count=1)  # the local assessment draws the multiple choice working space the builder select asks for, at the sheet heights
rep('  var key=\'<div class="sheetbrand"><img src="cdli-logo.svg" alt="CDLI"></div><h1 style="font-size:1.3rem;">\'+title+L9(": Answer Key"," : Corrigé")+\'</h1><p>\'+scope+\' \\u00B7 \'+L9("Total marks: ","Total des points : ")+lv.total+\'</p>\';\n  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A answers","Réponses de la section A")+\'</h2><p style="font-size:.92rem;">\'+L9("The correct letter for each question, in the same layout as the answer record on the student paper.","La bonne lettre pour chaque question, dans la même disposition que le relevé de réponses sur la copie de l\'élève.")+\'</p>\';\n  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=recGrid(ex.srItems,true);\n',
    '  var key=\'<div class="sheetbrand"><img src="cdli-logo.svg" alt="CDLI"></div><h1 style="font-size:1.3rem;">\'+(window.__LOCAL_COURSE?tRegDocTitle(examState,title):title)+L9(": Answer Key"," : Corrigé")+\'</h1><p>\'+scope+\' \\u00B7 \'+L9("Total marks: ","Total des points : ")+lv.total+\'</p>\';\n  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A answers","Réponses de la section A")+\'</h2><p style="font-size:.92rem;">\'+(mcAnswerSheetOn(examState)?mcKeySentence():L9("The correct letter for each question, in the same layout as the answer record on the student paper.","La bonne lettre pour chaque question, dans la même disposition que le relevé de réponses sur la copie de l\'élève."))+\'</p>\';\n  if(!window.__LOCAL_COURSE||ex.srItems.length)key+=mcAnswerSheetOn(examState)?mcKeyGrid(ex.srItems.map(function(it,ix){return {q:it.q,no:ix+1};})):recGrid(ex.srItems,true);\n', count=1)  # the local exam key carries the registry title and, with the answer sheet on, the letters in the student's own layout
rep('  if(sepAnsSheet&&mcItems.length){\n    if(crItems.length)html+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A: Multiple Choice","Section A : Choix multiples")+\'</h2>\';\n    html+=\'<p style="font-size:.92rem;">\'+L9("Complete each multiple choice item and place the appropriate answer in the spaces provided at the end of Section A.","Réponds à chaque question à choix multiple et inscris la réponse appropriée dans les espaces fournis à la fin de la section A.")+\'</p>\';\n  }\n',
    '  if(sepAnsSheet&&mcItems.length){\n    html+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A: Multiple Choice","Section A : Choix multiples")+\'</h2>\';\n    html+=\'<p style="font-size:.92rem;">\'+L9("Complete each multiple choice item and write the capital letter of your answer choice in the spaces provided at the end of Section A.","Réponds à chaque question à choix multiple et écris la lettre majuscule de ton choix de réponse dans les espaces fournis à la fin de la section A.")+\'</p>\';\n  }\n', count=1)  # a local sheet with multiple choice always heads Section A, multiple choice only included, and says capital letter
rep('  html+=\'<div class="keybreak"><h1 style="font-size:1.3rem;">\'+L9("Answer Key, with worked solutions","Corrigé, avec solutions détaillées")+\'</h1>\';\n',
    '  html+=\'<div class="keybreak"><h1 style="font-size:1.3rem;">\'+(window.__LOCAL_COURSE?tRegDocTitle(sheetState,(window.__COURSE?window.__COURSE.shortName:"Course")+L9(": Practice Sheet"," : Feuille de pratique"))+L9(": Answer Key, with worked solutions"," : Corrigé, avec solutions détaillées"):L9("Answer Key, with worked solutions","Corrigé, avec solutions détaillées"))+\'</h1>\';\n  if(sepAnsSheet&&mcItems.length)html+=\'<h2 style="font-size:1.05rem;">\'+L9("Section A answers","Réponses de la section A")+\'</h2><p style="font-size:.92rem;">\'+mcKeySentence()+\'</p>\'+mcKeyGrid(mcEntries);\n', count=1)  # the local sheet key names its course or registry title and carries the Section A letters grid
rep('    return \'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:left w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:right w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:insideH w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:insideV w:val="single" w:sz="6" w:space="0" w:color="999999"/></w:tblBorders></w:tblPr>\'+rowsXml+"</w:tbl>";\n',
    '    /* The letter-blank answer grid and its key grid print\n       borderless, as they do on the paper; every other table\n       keeps its ruled borders. mcAnsGrid exists only on the\n       local block and key, so hosted Word files are unchanged. */\n    var _bdr=dHas(tbl,"mcAnsGrid")?\'<w:tblBorders>\'+["top","left","bottom","right","insideH","insideV"].map(function(e){return \'<w:\'+e+\' w:val="nil" w:sz="0" w:space="0" w:color="auto"/>\';}).join("")+\'</w:tblBorders>\':\'<w:tblBorders><w:top w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:left w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:right w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:insideH w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:insideV w:val="single" w:sz="6" w:space="0" w:color="999999"/></w:tblBorders>\';\n    return \'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>\'+_bdr+\'</w:tblPr>\'+rowsXml+"</w:tbl>";\n', count=1)  # Word: the answer grid is borderless, other tables keep their borders
rep('    if(dHas(n,"nameline")){\n      flush();\n      nKids(n).forEach(function(c){\n        if(c.nodeType!==1)return;\n        var label=dText(c).replace(/\\s+/g," ").trim();\n        if(label)out.push("<w:p>"+wRun(label+" ",fmt)+wRun("________________________",fmt)+"</w:p>");\n      });\n      return;\n    }\n',
    '    if(dHas(n,"nameline")){\n      flush();\n      if(window.__LOCAL_COURSE){\n        /* One line, as printed: a long Name space and the Date\n           beside it, not two stacked paragraphs. */\n        var _labs=[];\n        nKids(n).forEach(function(c){\n          if(c.nodeType!==1)return;\n          var label=dText(c).replace(/\\s+/g," ").trim();\n          if(label)_labs.push(label);\n        });\n        if(_labs.length)out.push("<w:p>"+_labs.map(function(label,ix){\n          return wRun((ix?"    ":"")+label+" ",fmt)+wRun(ix?"________________":"______________________________",fmt);\n        }).join("")+"</w:p>");\n        return;\n      }\n      nKids(n).forEach(function(c){\n        if(c.nodeType!==1)return;\n        var label=dText(c).replace(/\\s+/g," ").trim();\n        if(label)out.push("<w:p>"+wRun(label+" ",fmt)+wRun("________________________",fmt)+"</w:p>");\n      });\n      return;\n    }\n', count=1)  # Word: the local name and date line is one paragraph with a longer name space
rep('    var lt=(typeof sheetState!=="undefined"&&sheetState&&sheetState.__lregTitle)||(typeof examState!=="undefined"&&examState&&examState.__lregTitle);\n',
    '    /* View aware (Dec 10, 2026): the set on screen names the\n       package, so a stamped sheet left in state can no longer\n       title an exam export, or the other way round. */\n    var _bv=(typeof T!=="undefined"&&T)?T.view:null;\n    var lt=_bv==="exam"?(examState&&examState.__lregTitle):_bv==="sheet"?(sheetState&&sheetState.__lregTitle):((sheetState&&sheetState.__lregTitle)||(examState&&examState.__lregTitle));\n', count=1)  # the Brightspace title stamp follows the view on screen
rep('function bsPoints(q){\n  if(q.type==="text"&&typeof CR_MARKS!=="undefined"&&CR_MARKS[q._entry.id])return CR_MARKS[q._entry.id];\n  return 1;\n}\nfunction bsVariants(q,n){\n  var out=[q],seen={};seen[canonQ(q)]=1;\n  var e=q._entry;if(!e||typeof e.gen!=="function")return out;\n  var tries=0;\n  while(out.length<n&&tries<60){\n    var v;try{v=e.gen();}catch(err){break;}\n    tries++;\n    if(!v||!v.prompt)continue;\n    var c=canonQ(v);if(seen[c])continue;\n    seen[c]=1;v._entry=e;out.push(v);\n  }\n  return out;\n}\n',
    'function bsPoints(q,marks){\n  if(window.__LOCAL_COURSE){\n    /* The paper is the authority (Dec 10, 2026): explicit marks\n       from the composed assessment first, so a numeric Section B\n       question exports at its paper marks instead of 1, then the\n       bank\'s constructed response marks for any non-multiple-\n       choice question, then 1. */\n    if(typeof marks==="number"&&isFinite(marks)&&marks>0)return marks;\n    if(q.type!=="mc"&&typeof CR_MARKS!=="undefined"&&CR_MARKS[q._entry.id])return CR_MARKS[q._entry.id];\n    return 1;\n  }\n  if(q.type==="text"&&typeof CR_MARKS!=="undefined"&&CR_MARKS[q._entry.id])return CR_MARKS[q._entry.id];\n  return 1;\n}\nfunction bsVariants(q,n){\n  var out=[q],seen={};seen[canonQ(q)]=1;\n  var e=q._entry;if(!e||typeof e.gen!=="function"||n<=1)return out;\n  if(!window.__LOCAL_COURSE){\n    var tries0=0;\n    while(out.length<n&&tries0<60){\n      var v0;try{v0=e.gen();}catch(err){break;}\n      tries0++;\n      if(!v0||!v0.prompt)continue;\n      var c0=canonQ(v0);if(seen[c0])continue;\n      seen[c0]=1;v0._entry=e;out.push(v0);\n    }\n    return out;\n  }\n  /* Local pools (Dec 10, 2026). The type on the paper is the type\n     in the pool: a dual-form question flipped to choices off has\n     every fresh draw stripped the same way, and a draw of any\n     other type is passed over, so no pool mixes multiple choice\n     with written work. The try cap scales with the number asked\n     for, a run of misses ends a thin question promptly instead of\n     grinding, and a generator that throws now and then costs a\n     try, not the whole pool; ten throws in a row ends it. A\n     question with fewer versions than asked for contributes as\n     many as it has, and the export says so. */\n  var tries=0,misses=0,throws=0,cap=60+n*30;\n  while(out.length<n&&tries<cap&&misses<150){\n    var v=null;\n    try{v=e.gen();throws=0;}catch(err){throws++;tries++;misses++;if(throws>=10)break;continue;}\n    tries++;\n    if(!v||!v.prompt){misses++;continue;}\n    v._entry=e;\n    if(q.type!=="mc"&&v.type==="mc")v=tStripSlot(v);\n    if(!v||v.type!==q.type){misses++;continue;}\n    var c=canonQ(v);if(seen[c]){misses++;continue;}\n    seen[c]=1;v._entry=e;out.push(v);misses=0;\n  }\n  return out;\n}\n', count=1)  # local pools keep the paper type and marks, thin questions end promptly, hosted dealing byte for byte the old loop
rep("  var desc='&lt;p&gt;This quiz mirrors a practice set built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of '+nVars+' variants of the same question, so learners can see different numbers for the same task. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;';\n",
    "  var desc=window.__LOCAL_COURSE\n    ?(nVars<=1\n      ?'&lt;p&gt;This quiz carries an assessment built in the '+BS_APP_NAME+' app exactly as composed: each question pool holds the one question shown on the paper, so every learner sees the same questions. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;'\n      :'&lt;p&gt;This quiz carries an assessment built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of up to '+nVars+' variants of the same question, so learners can see different numbers for the same task; a question with only a few versions contributes as many as it has. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;')\n    :'&lt;p&gt;This quiz mirrors a practice set built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of '+nVars+' variants of the same question, so learners can see different numbers for the same task. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;';\n", count=1)  # the local quiz description is honest: exactly as composed at 1, up to N above it
rep('function buildBrightspacePackage(items,nVars,rasterFn){\n  BS_FIG_TAG=bsMakeFigTag();\n  var st={pools:0,variants:0,figures:0,figInline:0,degraded:0,numToLA:0,mc:0,num:0,la:0};\n  var files=[],poolsXml="";\n  var chain=Promise.resolve();\n  items.forEach(function(q,idx){\n    if(!q||!q._entry)return;\n    chain=chain.then(function(){\n      var vars=bsVariants(q,nVars),pts=bsPoints(q);\n',
    'function buildBrightspacePackage(items,nVars,rasterFn){\n  BS_FIG_TAG=bsMakeFigTag();\n  nVars=tBsClamp(nVars);\n  var st={pools:0,variants:0,figures:0,figInline:0,degraded:0,numToLA:0,mc:0,num:0,la:0,shortPools:0,shortList:[]};\n  var files=[],poolsXml="";\n  var chain=Promise.resolve();\n  items.forEach(function(_it,idx){\n    /* A local assessment passes {q,marks} so the paper marks\n       reach the package; plain questions pass through as before. */\n    var q=(_it&&_it.q&&_it.q._entry)?_it.q:_it;\n    var _marks=(_it&&_it!==q)?_it.marks:undefined;\n    if(!q||!q._entry)return;\n    chain=chain.then(function(){\n      var vars=bsVariants(q,nVars),pts=bsPoints(q,_marks);\n      if(window.__LOCAL_COURSE&&vars.length<nVars){st.shortPools++;st.shortList.push(idx+1);}\n', count=1)  # the package takes paper marks and counts the pools that came up short
rep('function exportBrightspace(items,statusEl){\n  var now=new Date();BS_DL_STAMP=exportStampTitle(now);\n  var sel=$("bsVarSel"),n=sel?(+sel.value||10):10;\n',
    'function exportBrightspace(items,statusEl,nVars){\n  var now=new Date();BS_DL_STAMP=exportStampTitle(now);\n  /* An explicit count (the local panels) wins, clamped 1 to 20;\n     with none, the hosted online selector reads as it always has. */\n  var sel=$("bsVarSel"),n=(typeof nVars==="number")?tBsClamp(nVars):(sel?(+sel.value||10):10);\n', count=1)  # exportBrightspace takes the local variants count explicitly
rep('    if(st.numToLA)t+=" "+st.numToLA+" numeric question"+(st.numToLA===1?"":"s")+" had a non-numeric answer and became written-response instead.";\n',
    '    if(st.numToLA)t+=" "+st.numToLA+" numeric question"+(st.numToLA===1?"":"s")+" had a non-numeric answer and became written-response instead.";\n    if(window.__LOCAL_COURSE&&st.shortPools)t+=" "+st.shortPools+" question pool"+(st.shortPools===1?"":"s")+" had fewer than "+n+" versions available and contributed as many as "+(st.shortPools===1?"it has":"they have")+" (question"+(st.shortPools===1?" ":"s ")+st.shortList.join(", ")+").";\n', count=1)  # the download status names the pools that came up short
rep('   own numbers. Name line only, no Date, no document title:\n   the title stays in the paper\'s main header. */',
    '   own numbers. Name and Date since Dec 10, 2026, no document\n   title: the title stays in the paper\'s main header. */', count=1)  # the block comment follows the Name and Date change
rep('        cells+=\'<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/></w:tcPr>\'+inner+"</w:tc>";\n',
    '        cells+=\'<w:tc><w:tcPr>\'+(dHas(tbl,"mcAnsGrid")?\'<w:tcW w:w="1800" w:type="dxa"/>\':\'<w:tcW w:w="0" w:type="auto"/>\')+\'</w:tcPr>\'+inner+"</w:tc>";\n', count=1)  # Word answer grid cells carry a real width
rep('    return \'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>\'+_bdr+\'</w:tblPr>\'+rowsXml+"</w:tbl>";\n',
    '    /* Real widths for the answer grid: an all-auto table with no\n       grid collapses to its first column in some readers, which\n       the ruled tables have always risked and a student answer\n       sheet must not. Five fixed columns, as printed. */\n    if(dHas(tbl,"mcAnsGrid"))return \'<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/>\'+_bdr+\'<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>\'+[0,1,2,3,4].map(function(){return \'<w:gridCol w:w="1800"/>\';}).join("")+\'</w:tblGrid>\'+rowsXml+"</w:tbl>";\n    return \'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>\'+_bdr+\'</w:tblPr>\'+rowsXml+"</w:tbl>";\n', count=1)  # Word answer grid: fixed five-column grid, never a collapsed first column

# ---------- Choices toggle in the question body (Jason, Dec 10, 2026) ----------
# The unconditional toolbar flip slot shipped earlier today still
# wrecked the rows in Jason's screenshot: a bimodal question wrapped
# Choices off onto its own row and a non-bimodal question carried a
# visible empty gap where the invisible placeholder sat. Jason's
# ruling: the obvious place for that button is after the question
# stem, before the choices, so the menu items stay the same for all
# questions. The flip button and its placeholder leave the editor
# toolbar entirely, every question's toolbar is identical (New
# numbers, Another version, Replace (random), Pick from bank,
# Remove, then the Move row), and tQPromptHtml takes an optional
# middle block rendered after the stem and any figure belonging to
# it, before the answer choices. The exam panel passes the flip
# there, only where tFlipDir offers one; with choices off the same
# spot holds Choices on, after the stem and figure, where the
# written form shows nothing else in the editor. Flip behaviour is
# untouched: same data-tflip wiring, section movement, local
# scroll-to-and-flash, stand-down rules and registry payloads. The
# button lives only in the teacher panel, which print hides with
# the whole app, and paper, Word and Brightspace output are built
# from the questions, never the panel. The editor is shared, so
# hosted and local move together; no hosted flow puts anything
# else between stem and choices in this panel.
rep('  .tlist .tbtns .tflipSlot{min-width:7.5em;}\n  .tlist .tbtns .tflipEmpty{visibility:hidden;}',
    '  .tqprompt .tflipRow{margin:4px 0;}', count=1)  # no toolbar flip slot; the toggle gets its own quiet row in the question body
rep('function tFlipHtml(section,it,i){\n  var d=tFlipDir(section,it);\n  /* Unconditional flip slot (Dec 10, 2026): a question with\n     no flip keeps an invisible disabled placeholder of the\n     same width, with no data-tflip, so the toolbar rows\n     hold still across questions and across a flip. */\n  if(!d)return \'<button type="button" class="alt tflipSlot tflipEmpty" disabled aria-hidden="true" tabindex="-1">Choices off</button>\';\n  return \'<button type="button" class="alt tflipSlot" data-tflip="\'+section+":"+i+\'">\'+(d==="off"?"Choices off":"Choices on")+"</button>";\n}',
    'function tFlipHtml(section,it,i){\n  var d=tFlipDir(section,it);if(!d)return "";\n  /* In the question body, after the stem and figure, before\n     the choices (Jason, Dec 10, 2026), never in the toolbar,\n     so every question menu is identical. No placeholder: a\n     question with no flip simply shows its choices. */\n  return \'<div class="tflipRow"><button type="button" class="alt" data-tflip="\'+section+":"+i+\'">\'+(d==="off"?"Choices off":"Choices on")+"</button></div>";\n}', count=1)  # the flip toggle leaves the toolbar for the question body
rep('function tQPromptHtml(q){\n  var h=\'<div class="tqprompt"><div class="prompt">\'+stepHTML(q.prompt)+\'</div>\';\n  if(q.figure)h+=\'<div class="fig">\'+q.figure+\'</div>\';\n',
    'function tQPromptHtml(q,mid){\n  var h=\'<div class="tqprompt"><div class="prompt">\'+stepHTML(q.prompt)+\'</div>\';\n  if(q.figure)h+=\'<div class="fig">\'+q.figure+\'</div>\';\n  if(mid)h+=mid;\n', count=1)  # optional middle block after stem and figure, before the choices
rep('data-trem="\'+section+":"+i+\'">Remove</button>\'+tFlipHtml(section,it,i)+\'</div><div class="tbtns">\'+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)+\'</div>\'+tQPromptHtml(q)',
    'data-trem="\'+section+":"+i+\'">Remove</button></div><div class="tbtns">\'+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)+\'</div>\'+tQPromptHtml(q,tFlipHtml(section,it,i))', count=1)  # exam row: identical toolbar for all, flip passed into the question body

# ---------- Specs with the key, three documents (Jason, Dec 10, 2026) ----------
# "The table of Spec should only appear with the teacher answer
# key. Ideally, when teachers create the assignment, they'd be
# able to get three different documents easily, the student pdf,
# the pdf with student assessment and the answer key, and the pdf
# with just the answer key, all clearly labelled differently in
# the file name." Local mode is the commission: the specs table
# moves from the student paper to the end of the answer key, so
# both key-bearing documents carry it and the student document
# never does. Later the same day Jason ruled the same for
# hosted ("move the table of specs off the student paper and
# keep it included with the answer key"), so the one shared
# line now appends the table to the key unconditionally.
# renderExam is its only call site: sheets never carried a
# specs table, and print, preview, Word and copy all derive
# from this paper and key, so no student-only route can show
# the blueprint. The local exam row gains the combined button
# between the two that existed, all three labelled as the PDF
# they save, and tLocalPrintDoc (snippets/localassessment.js.txt)
# sets the distinct document title, keeps the key's page break in
# the combined document, drops it for the key alone, and restores
# the page title. Word keeps working as it did: the whole preview,
# student paper and key together, under the set file name.
rep('  paper+=specsTableHtml(ex);\n',
    '  key+=specsTableHtml(ex);\n', count=1)  # the table of specifications rides with the answer key, never the student paper (Jason, Dec 10, 2026, local then hosted)
rep('\'<button type="button" id="printPaperBtn">\'+(window.__LOCAL_COURSE?L9("Print the assessment","Imprimer l\'évaluation"):L9("Print the exam paper","Imprimer la copie d\'examen"))+\'</button><button type="button" id="printKeyBtn" class="sec">\'+L9("Print the answer key","Imprimer le corrigé")+\'</button>',
    '\'<button type="button" id="printPaperBtn">\'+(window.__LOCAL_COURSE?L9("Student assessment (PDF)","Évaluation de l\'élève (PDF)"):L9("Print the exam paper","Imprimer la copie d\'examen"))+\'</button>\'+(window.__LOCAL_COURSE?\'<button type="button" id="printBothBtn" class="sec">\'+L9("Student and answer key (PDF)","Élève et corrigé (PDF)")+\'</button>\':"")+\'<button type="button" id="printKeyBtn" class="sec">\'+(window.__LOCAL_COURSE?L9("Answer key (PDF)","Corrigé (PDF)"):L9("Print the answer key","Imprimer le corrigé"))+\'</button>', count=1)  # local: three clearly labelled documents in the exam row
rep('  $("printPaperBtn").addEventListener("click",function(){var pp=previewParts();if(pp){$("printArea").innerHTML=pp.paper;}else{$("printArea").innerHTML=paper;typesetMath($("printArea"));}window.print();});\n  $("printKeyBtn").addEventListener("click",function(){var pp=previewParts();if(pp){$("printArea").innerHTML=pp.key;}else{$("printArea").innerHTML=key;typesetMath($("printArea"));}window.print();});\n',
    '  if(window.__LOCAL_COURSE){\n    $("printPaperBtn").addEventListener("click",function(){tLocalPrintDoc("student",paper,key,examState);});\n    $("printBothBtn").addEventListener("click",function(){tLocalPrintDoc("both",paper,key,examState);});\n    $("printKeyBtn").addEventListener("click",function(){tLocalPrintDoc("key",paper,key,examState);});\n  }else{\n  $("printPaperBtn").addEventListener("click",function(){var pp=previewParts();if(pp){$("printArea").innerHTML=pp.paper;}else{$("printArea").innerHTML=paper;typesetMath($("printArea"));}window.print();});\n  $("printKeyBtn").addEventListener("click",function(){var pp=previewParts();if(pp){$("printArea").innerHTML=pp.key;}else{$("printArea").innerHTML=key;typesetMath($("printArea"));}window.print();});\n  }\n', count=1)  # local print routes set distinct document titles; hosted handlers byte for byte

# ---------- CDLI Assessment Builder naming (Jason, Dec 10, 2026) ----------
# The landing and course heading live in the local snippets; these
# two shared lines are the rest of the sweep. The tab title a local
# course returns to names the course and the builder, never the
# manifest's practice title. A Brightspace package from a local
# bank calls itself an assessment from the CDLI Assessment Builder,
# not a Review practice set (a registry description still wins in
# bsQuizTitle). Hosted strings byte for byte. Print and the three
# PDF titles already carry only the course and the assessment; the
# printed code block, the one Review Apps line in print, is empty
# in local mode. Display naming only.
rep('  document.title=(window.__COURSE&&window.__COURSE.title)?window.__COURSE.title:"Review Apps";\n',
    '  document.title=window.__LOCAL_COURSE?(((window.__COURSE&&window.__COURSE.shortName)||"Course")+" - CDLI Assessment Builder"):((window.__COURSE&&window.__COURSE.title)?window.__COURSE.title:"Review Apps");\n', count=1)  # local tab title returns to the builder, not the practice title
rep('BS_QUIZ_TITLE=(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps")+": Practice Set",BS_APP_NAME=(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps");',
    'BS_QUIZ_TITLE=window.__LOCAL_COURSE?(((window.__COURSE&&window.__COURSE.shortName)||"Course")+": Assessment"):((window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps")+": Practice Set"),BS_APP_NAME=window.__LOCAL_COURSE?"CDLI Assessment Builder":(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps");', count=1)  # local Brightspace package names the builder and the assessment

# ---------- typed edits told plainly, resume hole, leftovers (Dec 10, 2026) ----------
# Free text editing edits the rendered paper in the page and
# nothing else. Print and Word carry the typed changes exactly as
# shown (hosted Copy for Google Docs too); the question objects
# underneath never change, so the folder registry, a set link or
# code, a reopening and the resume copy all keep the questions as
# the bank dealt them, and any re-render (the registry title stamp
# after a local save is the standing example) can make typed
# changes vanish from the screen. The registry save stayed enabled
# and silent about all of that. The warning therefore sits at the
# point of editing, in the edit hint itself, in both shells and
# both languages (the hint was English only), with the truths each
# surface actually has: local saving and resuming for the
# assessment, set links and codes hosted, no Copy claim where the
# local rows render no Copy button, and no resume mentioned for a
# sheet, which resume does not cover. Print or download first.
#
# The same pass closes the local resume boot hole (a stored online
# set could be offered at boot on a local course; only assessment
# saves are offered now, matching the after-render refusal) and
# sweeps the practice language a local teacher could still reach:
# the sheet's printed, document and Word titles, its ready line
# and thin note, and the Brightspace section title and category.
# Hosted strings are unchanged in every one of these; the hosted
# edit hints gain the same warning and their French. Left, listed
# in local-pilot-notes.md rather than forced: the blueprint
# address route's practice refusals, the English-only Edit and
# Done editing button labels and panel hints, and the student
# problem-report footer on a local sheet.
rep('    +(window.__LOCAL_COURSE?\'<p class="hint" id="editHint" hidden>Editing is on: click any text in the assessment below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints.</p>\':\'<p class="hint" id="editHint" hidden>Editing is on: click any text in the exam below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints and what copies.</p>\')',
    '    +\'<p class="hint" id="editHint" hidden>\'+(window.__LOCAL_COURSE?L9("Editing is on: click any text in the assessment below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints and what goes into the Word file. These typed changes belong to this copy only: they do not change the bank files, and they are not kept if you save the assessment to the folder, reopen it, or resume it later, because saving keeps the questions as the bank dealt them. Print or download this copy before saving or leaving this page.","La modification est activée : clique sur n\'importe quel texte de l\'évaluation ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas les fichiers de banque, et ils ne sont pas gardés si tu enregistres l\'évaluation dans le dossier, si tu la rouvres, ou si tu la reprends plus tard, car l\'enregistrement garde les questions telles que la banque les a distribuées. Imprime ou télécharge cette copie avant d\'enregistrer ou de quitter cette page."):L9("Editing is on: click any text in the exam below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints, what copies, and what goes into the Word file. These typed changes belong to this copy only: they do not change the question bank, no set link or code carries them, and they are not kept if you reopen or resume this test later, because those bring back the questions as the bank dealt them. Print, copy or download this copy before leaving this page.","La modification est activée : clique sur n\'importe quel texte de l\'examen ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime, ce qui se copie, et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas la banque de questions, aucun lien ni code d\'ensemble ne les porte, et ils ne sont pas gardés si tu rouvres ou reprends ce test plus tard, car ces voies ramènent les questions telles que la banque les a distribuées. Imprime, copie ou télécharge cette copie avant de quitter cette page."))+\'</p>\'', count=1)  # exam edit hint: typed changes belong to this copy only, local and hosted, English and French
rep('    +\'<p class="hint" id="editHint" hidden>Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints and what copies. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.</p>\'',
    '    +\'<p class="hint" id="editHint" hidden>\'+(window.__LOCAL_COURSE?L9("Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints and what goes into the Word file. These typed changes belong to this copy only: they do not change the bank files, and they are not kept if you save the sheet to the folder or reopen it later, because saving keeps the questions as the bank dealt them. Print or download this copy before saving or leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.","La modification est activée : clique sur n\'importe quel texte de la feuille ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas les fichiers de banque, et ils ne sont pas gardés si tu enregistres la feuille dans le dossier ou si tu la rouvres plus tard, car l\'enregistrement garde les questions telles que la banque les a distribuées. Imprime ou télécharge cette copie avant d\'enregistrer ou de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si tu as besoin d\'autres nombres dans l\'une d\'elles, régénère la feuille à la place."):L9("Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints, what copies, and what goes into the Word file. These typed changes belong to this copy only: they do not change the question bank, no set link or code carries them, and they are not kept if you reopen this sheet later, because that brings back the questions as the bank dealt them. Print, copy or download this copy before leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.","La modification est activée : clique sur n\'importe quel texte de la feuille ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime, ce qui se copie, et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas la banque de questions, aucun lien ni code d\'ensemble ne les porte, et ils ne sont pas gardés si tu rouvres cette feuille plus tard, car cette voie ramène les questions telles que la banque les a distribuées. Imprime, copie ou télécharge cette copie avant de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si tu as besoin d\'autres nombres dans l\'une d\'elles, régénère la feuille à la place."))+\'</p>\'', count=1)  # sheet edit hint: same truths, and no false 'what copies' in local mode (a sheet has no resume, so none is promised or warned about)
rep('  if(save.view==="exam"){resumeShowBanner(save,"examBoot");return;}\n  if(save.view!=="online")return;',
    '  if(save.view==="exam"){resumeShowBanner(save,"examBoot");return;}\n  /* Local mode: online practice is off, so a stored online set\n     (the same browser, a course id that later became local, a\n     hand-carried storage record) is never offered at boot. The\n     after-render path already refused it; this was the hole.\n     Only an assessment save is offered here. */\n  if(window.__LOCAL_COURSE)return;\n  if(save.view!=="online")return;', count=1)  # local resume boot: only assessment saves are offered
rep('  if(window.__LOCAL_COURSE&&(kind==="test"||kind==="exam"))kindName=L9("Assessment","Évaluation");',
    '  if(window.__LOCAL_COURSE&&(kind==="test"||kind==="exam"))kindName=L9("Assessment","Évaluation");\n  if(window.__LOCAL_COURSE&&kind==="sheet")kindName=L9("Assessment Sheet","Feuille d\'évaluation");', count=1)  # local sheet file and document titles
rep('L9(": Practice Sheet"," : Feuille de pratique")',
    '(window.__LOCAL_COURSE?L9(": Assessment Sheet"," : Feuille d\'évaluation"):L9(": Practice Sheet"," : Feuille de pratique"))', count=2)  # local sheet printed title and key title
rep('L9(" Practice Sheet.docx"," - Feuille de pratique.docx")',
    '(window.__LOCAL_COURSE?L9(" Assessment Sheet.docx"," - Feuille d\'évaluation.docx"):L9(" Practice Sheet.docx"," - Feuille de pratique.docx"))', count=4)  # local sheet Word file name, every route that sets it
rep('  $("session").innerHTML=\'<div class="card"><p>\'+(FR9?("Ta feuille de pratique est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):("Your practice sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print."))+\'</p>\'',
    '  $("session").innerHTML=\'<div class="card"><p>\'+(window.__LOCAL_COURSE?L9("Your assessment sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print.","Ta feuille d\'évaluation est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):(FR9?("Ta feuille de pratique est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):("Your practice sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print.")))+\'</p>\'', count=1)  # local sheet ready line
rep('    +(res.thin?\'<p class="thinNote">\'+L9("Heads up: the question bank is still thin for this selection, so this sheet repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette feuille répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n\'y a pas encore assez de questions différentes pour la remplir.")+\'</p>\':"")',
    '    +(res.thin?\'<p class="thinNote">\'+(window.__LOCAL_COURSE?L9("Heads up: the question bank is still thin for this selection, so this sheet repeats the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette feuille répète la même forme de question (avec de nouveaux nombres), car il n\'y a pas encore assez de questions différentes pour la remplir."):L9("Heads up: the question bank is still thin for this selection, so this sheet repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette feuille répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n\'y a pas encore assez de questions différentes pour la remplir."))+\'</p>\':"")', count=1)  # local sheet thin note: no practice to repeat
rep('    +\'<category ident="\'+(window.__COURSE?window.__COURSE.storagePrefix.toUpperCase():"APP")+\'REVCAT" d2l_2p0:sortorder="1">\'+(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps")+\'</category>\'',
    '    +\'<category ident="\'+(window.__COURSE?window.__COURSE.storagePrefix.toUpperCase():"APP")+\'REVCAT" d2l_2p0:sortorder="1">\'+(window.__LOCAL_COURSE?((window.__COURSE&&window.__COURSE.shortName)||"Course"):(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps"))+\'</category>\'', count=1)  # local Brightspace category is the course, not a Review app
rep('    +\'<section ident="CONTAINER_SECTION"><section title="Practice set" d2l_2p0:page="1" ident="SECT_BS_MAIN">\'',
    '    +\'<section ident="CONTAINER_SECTION"><section title="\'+(window.__LOCAL_COURSE?L9("Assessment","Évaluation"):"Practice set")+\'" d2l_2p0:page="1" ident="SECT_BS_MAIN">\' ', count=1)  # local Brightspace section title is Assessment, not Practice set

rep('    wordName=examState.single?((window.__COURSE?window.__COURSE.shortName:"Course")+" Practice Test.docx"):((window.__COURSE?window.__COURSE.shortName:"Course")+" Practice Exam.docx");',
    '    wordName=window.__LOCAL_COURSE?((window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Assessment.docx"," - Évaluation.docx")):(examState.single?((window.__COURSE?window.__COURSE.shortName:"Course")+" Practice Test.docx"):((window.__COURSE?window.__COURSE.shortName:"Course")+" Practice Exam.docx"));', count=1)  # local exam Word name on this route too (the set file name usually overwrites it; the fallback should not say practice)
rep('    wordName=single?(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Test.docx"," - Test de pratique.docx"):(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Exam.docx"," - Examen de pratique.docx");',
    '    wordName=window.__LOCAL_COURSE?((window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Assessment.docx"," - Évaluation.docx")):(single?(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Test.docx"," - Test de pratique.docx"):(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Exam.docx"," - Examen de pratique.docx"));', count=1)  # local exam Word name on this route too (the set file name usually overwrites it; the fallback should not say practice)
rep('  wordName=single?(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Test.docx"," - Test de pratique.docx"):(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Exam.docx"," - Examen de pratique.docx");',
    '  wordName=window.__LOCAL_COURSE?((window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Assessment.docx"," - Évaluation.docx")):(single?(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Test.docx"," - Test de pratique.docx"):(window.__COURSE?window.__COURSE.shortName:"Course")+L9(" Practice Exam.docx"," - Examen de pratique.docx"));', count=1)  # local exam Word name on this route too (the set file name usually overwrites it; the fallback should not say practice)


# ---------- prior knowledge and enrichment, one rule (Jason, Dec 10, 2026) ----------
# "pk should never be forced in just to fill out the requested
# number of items, anywhere. Leave pk and enrichment in the
# banks, but they should not be selected by default, and not
# drawn upon unless selected by the teacher to include."
# composeExam (snippets/composeexam-generic.js.txt) excludes PK
# universally and enrichment as before, retiring the per-course
# pkPracticeOnly fence (the courses.js keys are inert now) and
# the dead includePK switch; extendTestPaper steppers match.
# drawSet and the local counts dealer give switch-selected
# extras a share fixed before the course draw
# (splitSelectedExtras), inside the count, outside the level
# mix and indicator floors, never expanded to backfill.
# The picker sees both, marked, because picking is explicit;
# Replace (random) and Add question run on the course pool
# alone. Specifications carry PK and enrichment in their own
# columns. PKONLY, readiness, token/registry/resume reopening
# are untouched: a set already containing either opens exactly.
rep('function cptOnlyActive(){',
    '/* Prior knowledge and enrichment, one rule everywhere (Jason,\n   Dec 10, 2026): "pk should never be forced in just to fill out\n   the requested number of items, anywhere. Leave pk and\n   enrichment in the banks, but they should not be selected by\n   default, and not drawn upon unless selected by the teacher to\n   include." Detection is by registration only (isPK: pkFlag or\n   a PK-coded indicator; e.enrich), never by entry id, so a\n   PK-coded entry without -pk- in its id (Math 2201\n   u3-factor-difference) is still prior knowledge.\n   Automatic exams and test steppers take neither, ever; the\n   teacher picks such a question explicitly from the bank.\n   Where a switch does select them (the builder prior knowledge\n   switch, the enrichment option), splitSelectedExtras fixes\n   their share BEFORE the course draw: each selected kind gets\n   its proportional share of the count asked for (randomized\n   rounding, so the expectation is the pool share and seeded\n   draws stay seeded), inside that count but outside the level\n   mix and the indicator floors, because a prior-knowledge\n   level is provenance, not calibration (Jason, Dec 10, 2026),\n   and enrichment is beyond the named indicators. The share\n   never expands because the course pool is thin: a short pool\n   deals short, or repeats course generators where that surface\n   always did, and says so. The prerequisite check (PKONLY) is\n   the teacher explicitly choosing prior knowledge and stands\n   untouched, Level 3 guard included. A placement-test draw is\n   likewise its own explicit surface. */\nfunction extraKindOf(e){\n  if(!e)return null;\n  if(typeof isPK==="function"&&isPK(e))return "pk";\n  if(e.enrich)return "enrich";\n  return null;\n}\nfunction splitSelectedExtras(pool,n){\n  var course=[],cats={pk:[],enrich:[]};\n  (pool||[]).forEach(function(e){var k=extraKindOf(e);if(k)cats[k].push(e);else course.push(e);});\n  if(!pool||!pool.length||n<1||(!cats.pk.length&&!cats.enrich.length)||(typeof cptOnlyActive==="function"&&cptOnlyActive()))\n    return {course:(typeof cptOnlyActive==="function"&&cptOnlyActive())?(pool||[]).slice():course,chosen:[],total:(pool||[]).length};\n  var chosen=[],cap=course.length?Math.max(0,n-1):n;\n  ["pk","enrich"].forEach(function(k){\n    if(!cats[k].length||chosen.length>=cap)return;\n    var raw=n*cats[k].length/pool.length;\n    var slots=Math.floor(raw)+(Math.random()<(raw-Math.floor(raw))?1:0);\n    slots=Math.min(slots,cats[k].length,cap-chosen.length);\n    if(slots>0)chosen=chosen.concat(shuffle(cats[k]).slice(0,slots));\n  });\n  return {course:course,chosen:chosen,total:pool.length};\n}\nfunction cptOnlyActive(){', count=1)
rep('  var pool=poolFor(units,inds,cap,pred);\n  if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n  if(typeof cptOnlyActive==="function"&&cptOnlyActive())pool=pool.filter(function(e){return !!e.cpt;});\n  if(!pool.length||n<1)return{items:[],short:0,pool:0,thin:false};\n  var targets=levelTargets(n,mix);var chosen=[],used={};',
    '  var pool=poolFor(units,inds,cap,pred);\n  if(typeof pkIncluded==="function"&&!pkIncluded())pool=pool.filter(function(e){return !(typeof isPK==="function"&&isPK(e));});\n  if(typeof cptOnlyActive==="function"&&cptOnlyActive())pool=pool.filter(function(e){return !!e.cpt;});\n  if(!pool.length||n<1)return{items:[],short:0,pool:0,thin:false};\n  /* Switch-selected extras out first, share fixed (see\n     splitSelectedExtras): everything below, floors, bands,\n     backfill and reuse, runs on the course pool alone for the\n     remaining count, so prior knowledge and enrichment can\n     neither satisfy a band or floor nor be reached for when a\n     band is thin. */\n  var _splitX=splitSelectedExtras(pool,n),_extraChosen=_splitX.chosen,_poolTotal=_splitX.total,nAsked=n;\n  pool=_splitX.course;n=Math.max(0,n-_extraChosen.length);\n  var targets=levelTargets(n,mix);var chosen=[],used={};', count=1)
rep('  // generate the questions, with a dedupe guard: a reused entry is redrawn (bounded',
    '  chosen=chosen.concat(_extraChosen);\n  // generate the questions, with a dedupe guard: a reused entry is redrawn (bounded', count=1)
rep('return {items:items,reused:short,pool:pool.length,thin:(dup||items.length<n||short>0)};',
    'return {items:items,reused:short,pool:_poolTotal,thin:(dup||items.length<nAsked||short>0)};', count=1)
rep('var covMcS={};mc.items.forEach(function(q){q._entry.indicators',
    'var covMcS={};mc.items.forEach(function(q){if(extraKindOf(q._entry))return;q._entry.indicators', count=1)
rep('var covMcH={};mc.items.forEach(function(q){q._entry.indicators',
    'var covMcH={};mc.items.forEach(function(q){if(extraKindOf(q._entry))return;q._entry.indicators', count=1)
rep('function tPkOn(){var el=$("pkChk");return el?!!el.checked:!!hidCtl.pk;}',
    'function tPkOn(){return false;} /* Retired Dec 10, 2026: the exam PK checkbox never existed, and automatic composition now excludes prior knowledge universally; the builder switch (pkIncluded) and pick from bank are the explicit routes. Kept as a false stub so scope records and old callers stay shaped the same. */', count=1)
rep('if(T.view==="exam"){p=poolFor(T.scope.units,T.scope.inds,T.scope.examCap,function(e){return T.scope.includePK||!isPK(e);});',
    'if(T.view==="exam"){p=poolFor(T.scope.units,T.scope.inds,T.scope.examCap);', count=1)
rep('function tCrPool(){\n  if(window.__LOCAL_COURSE)return tScopePool().filter(function(e){return tLocalNonMcCapable(e);});\n  return tScopePool().filter(function(e){return typeof CR_MARKS!=="undefined"&&CR_MARKS[e.id]!==undefined&&CR_MARKS[e.id]>=2&&e.level>=2;});\n}',
    'function tCrPool(){\n  if(window.__LOCAL_COURSE)return tScopePool().filter(function(e){return tLocalNonMcCapable(e);});\n  return tScopePool().filter(function(e){return typeof CR_MARKS!=="undefined"&&CR_MARKS[e.id]!==undefined&&CR_MARKS[e.id]>=2&&e.level>=2;});\n}\n/* The picker is deliberate and sees prior knowledge and\n   enrichment, marked; every automatic editor draw (Replace\n   (random), Add question) runs on the course pool alone, so a\n   random replacement can never smuggle either in (Jason,\n   Dec 10, 2026). New numbers and Another version stay on the\n   question already there, whatever it is. */\nfunction tAutoPool(){return tScopePool().filter(function(e){return !extraKindOf(e);});}\nfunction tCrAutoPool(){return tCrPool().filter(function(e){return !extraKindOf(e);});}', count=1)
rep('var cands=tSwapCands(e,q.type,tScopePool());',
    'var cands=tSwapCands(e,q.type,tAutoPool());', count=1)
rep('var pool=tScopePool(),inSet={};',
    'var pool=tAutoPool(),inSet={};', count=1)
rep('var cands=section==="sr"?tScopePool().filter(function(e){return e.id!==it.q._entry.id&&tCanMake(e,"mc");}):tCrPool().filter(function(e){return e.id!==it.q._entry.id;});',
    'var cands=section==="sr"?tAutoPool().filter(function(e){return e.id!==it.q._entry.id&&tCanMake(e,"mc");}):tCrAutoPool().filter(function(e){return e.id!==it.q._entry.id;});', count=1)
rep('var pool2=section==="sr"?tScopePool().filter(function(e){return tCanMake(e,"mc");}):tCrPool();',
    'var pool2=section==="sr"?tAutoPool().filter(function(e){return tCanMake(e,"mc");}):tCrAutoPool();', count=1)
rep('var cands=tSwapCands(q._entry,q.type,tScopePool());',
    'var cands=tSwapCands(q._entry,q.type,tAutoPool());', count=1)
rep('  var mc=items.length?(items[items.length-1].type==="mc"):true;\n  var pool=tScopePool().filter(function(e){return (probeType(e)==="mc")===mc;});',
    '  var mc=items.length?(items[items.length-1].type==="mc"):true;\n  var pool=(fromBank?tScopePool():tAutoPool()).filter(function(e){return (probeType(e)==="mc")===mc;});', count=1)
rep('+(e.enrich?" \\u00B7 Enrichment":"")+(e.cpt?" \\u00B7 Placement test":"")',
    '+(e.enrich?" \\u00B7 Enrichment":"")+((typeof isPK==="function"&&isPK(e))?" \\u00B7 "+L9("Prior knowledge","Connaissances préalables"):"")+(e.cpt?" \\u00B7 Placement test":"")', count=1)
rep('if(C.pkPracticeOnly&&!tPkOn())pool=pool.filter(function(e){return !isPK(e);});',
    'pool=pool.filter(function(e){return !isPK(e);}); /* steppers are automatic: no PK to fill a count (Jason, Dec 10, 2026) */', count=1)
rep('  function addU(u){if(!byU[u]){byU[u]=[0,0,0];units.push(u);}}\n  var indsSeen={};\n  ex.srItems.forEach(function(it){var e=it.q._entry;addU(e.unit);byU[e.unit][e.level-1]+=1;(e.indicators||[]).forEach(function(c){indsSeen[c]=1;});});\n  ex.crItems.forEach(function(it){var e=it.q._entry;addU(e.unit);byU[e.unit][e.level-1]+=it.marks;(e.indicators||[]).forEach(function(c){indsSeen[c]=1;});});',
    '  function addU(u){if(!byU[u]){byU[u]=[0,0,0,0,0];units.push(u);}}\n  var indsSeen={};\n  /* Honest specifications (Jason, Dec 10, 2026): prior knowledge\n     and enrichment a paper carries (picked explicitly, or a\n     legacy paper reopened exactly) sit in their own columns,\n     never inside the level totals, the Level 3 window or the\n     indicators covered. A PK level is provenance, not course\n     calibration. */\n  function addItem(it,marks){var e=it.q._entry;addU(e.unit);var k=extraKindOf(e);\n    if(k==="pk")byU[e.unit][3]+=marks;else if(k==="enrich")byU[e.unit][4]+=marks;\n    else{byU[e.unit][e.level-1]+=marks;(e.indicators||[]).forEach(function(c){indsSeen[c]=1;});}}\n  ex.srItems.forEach(function(it){addItem(it,1);});\n  ex.crItems.forEach(function(it){addItem(it,it.marks);});', count=1)
rep('  var tot=[0,0,0];\n  units.forEach(function(u){for(var i=0;i<3;i++)tot[i]+=byU[u][i];});\n  var grand=tot[0]+tot[1]+tot[2];',
    '  var tot=[0,0,0,0,0];\n  units.forEach(function(u){for(var i=0;i<5;i++)tot[i]+=byU[u][i];});\n  var grand=tot[0]+tot[1]+tot[2]+tot[3]+tot[4];', count=1)
rep('+L9("Level 3","Niveau 3")+\'</th><th style="\'+cs+\'">\'+L9("Total","Total")+\'</th></tr></thead><tbody>\';',
    '+L9("Level 3","Niveau 3")+\'</th>\'+(tot[3]?\'<th style="\'+cs+\'">\'+L9("Prior knowledge","Connaissances préalables")+\'</th>\':"")+(tot[4]?\'<th style="\'+cs+\'">\'+L9("Enrichment","Enrichissement")+\'</th>\':"")+\'<th style="\'+cs+\'">\'+L9("Total","Total")+\'</th></tr></thead><tbody>\';', count=1)
rep('+byU[u][2]+\'</td><td style="\'+cs+\'">\'+(byU[u][0]+byU[u][1]+byU[u][2])+\'</td></tr>\';',
    '+byU[u][2]+\'</td>\'+(tot[3]?\'<td style="\'+cs+\'">\'+byU[u][3]+\'</td>\':"")+(tot[4]?\'<td style="\'+cs+\'">\'+byU[u][4]+\'</td>\':"")+\'<td style="\'+cs+\'">\'+(byU[u][0]+byU[u][1]+byU[u][2]+byU[u][3]+byU[u][4])+\'</td></tr>\';', count=1)
rep('+tot[2]+\'</b></td><td style="\'+cs+\'"><b>\'+grand+\'</b></td></tr>\';',
    '+tot[2]+\'</b></td>\'+(tot[3]?\'<td style="\'+cs+\'"><b>\'+tot[3]+\'</b></td>\':"")+(tot[4]?\'<td style="\'+cs+\'"><b>\'+tot[4]+\'</b></td>\':"")+\'<td style="\'+cs+\'"><b>\'+grand+\'</b></td></tr>\';', count=1)
rep('var l3cr=0;ex.crItems.forEach(function(it){if(it.q._entry.level===3)l3cr+=it.marks;});',
    'var l3cr=0;ex.crItems.forEach(function(it){if(it.q._entry.level===3&&!extraKindOf(it.q._entry))l3cr+=it.marks;});', count=1)
rep('function tAutoPool(){return tScopePool().filter(function(e){return !extraKindOf(e);});}',
    'function tAutoPool(){if(typeof pkOnlyActive==="function"&&pkOnlyActive())return tScopePool().filter(function(e){return isPK(e);});return tScopePool().filter(function(e){return !extraKindOf(e);});} /* a prerequisite check stays inside prior knowledge when replaced */', count=1)
rep('ex.crItems.forEach(function(it){cr+=it.marks;if(it.q._entry.level===3)l3+=it.marks;});',
    'ex.crItems.forEach(function(it){cr+=it.marks;if(it.q._entry.level===3&&!extraKindOf(it.q._entry))l3+=it.marks;});', count=1)  # footer Level 3 agrees with specs: course entries only
rep('  if(selInds)selInds.forEach(function(c){scopeInds[c]=1;});\n  else if(C.unitInd)sUnits.forEach(function(u){(C.unitInd[u]||[]).forEach(function(c){scopeInds[c]=1;});});',
    '  if(selInds)selInds.forEach(function(c){if(String(c).indexOf("PK")!==0)scopeInds[c]=1;});\n  else if(C.unitInd)sUnits.forEach(function(u){(C.unitInd[u]||[]).forEach(function(c){if(String(c).indexOf("PK")!==0)scopeInds[c]=1;});});', count=1)  # PK-coded codes never in coverage denominator


# ---------- French chrome: the teacher's language (Jason, Dec 10, 2026) ----------
# "fix the chrome." Two bugs. (A) The course page had no UI
# language state: FR9/L9 and the static table keyed on the bank,
# so a francophone teacher on an English bank got an English
# builder though most of the French already existed. (B) The
# shared teacher editing chrome was never translated at all
# (a November 2026 decision, now reversed): about 66
# English-only chrome templates and 17 paper or package ones.
# The rulings for this pass: the paper, the key, the
# specifications, file names and the contents of a Brightspace
# package stay in the BANK's language (L9); the on-screen
# chrome follows the TEACHER's choice (T9, snippets/fr-defs,
# where __UIFR and the standing bilingual rule live); the
# export status line is chrome. A hosted course keeps its own
# language for both, so hosted English rendering is unchanged
# and the hosted French teacher panels are French at last.
# This late section re-keys and translates the shell strings
# the earlier reps produced, read surface by surface, never a
# blind L9 replace: snippets carry their own edits
# (localassessment, resume, localexport, advset, localfolder,
# fr-defs, fr-static). Deliberately untouched: QTI and D2L
# machinery, qmd types, idents, and the en-ca manifest
# metadata; the pool title "Question n" reads the same in both
# languages. New teacher strings are vous; existing French
# chrome keeps its tu this pass, a mix noted as an open call
# in local-pilot-notes.md, and the student paper stays tu.
rep('  function pkApplyLang(){\n    window.__PKFR=(pkLang==="fr");',
    '  function pkApplyLang(){\n    window.__PKFR=(pkLang==="fr");window.__UIFR=window.__PKFR;', count=1)  # landing toggle is the UI language
rep('    return \'<label class="chk"><input type="checkbox" class="unitChk" value="\'+u+\'"\'+(state.units.indexOf(+u)>=0?" checked":"")+\'> \'+L9("Unit ","Unité ")+u+L9(": "," : ")+UNITS[u]+"</label>";',
    '    return \'<label class="chk"><input type="checkbox" class="unitChk" value="\'+u+\'"\'+(state.units.indexOf(+u)>=0?" checked":"")+\'> \'+T9("Unit ","Unité ")+u+T9(": "," : ")+UNITS[u]+"</label>";', count=1)  # chrome re-key
rep('    return \'<label><input type="checkbox" class="indChk" value="\'+c+\'"\'+(state.inds.indexOf(c)>=0?" checked":"")+"> <b>"+c+"</b>"+L9(": ",", ")+esc(INDICATORS[c]||"")+"</label>";',
    '    return \'<label><input type="checkbox" class="indChk" value="\'+c+\'"\'+(state.inds.indexOf(c)>=0?" checked":"")+"> <b>"+c+"</b>"+T9(": ",", ")+esc(INDICATORS[c]||"")+"</label>";', count=1)  # chrome re-key
rep('  if(window.__LOCAL_COURSE&&!state.units.length){$("poolInfo").textContent=L9("Choose at least one unit to see what this bank holds.","Choisis au moins une unité pour voir ce que contient cette banque.");return;}',
    '  if(window.__LOCAL_COURSE&&!state.units.length){$("poolInfo").textContent=T9("Choose at least one unit to see what this bank holds.","Choisis au moins une unité pour voir ce que contient cette banque.");return;}', count=1)  # chrome re-key
rep('      L9("Prerequisite check pool for Unit ","Réserve pour la vérification des préalables, unité ")+state.units[0]+L9(": "," : ")+pkp.length+L9(" questions"," questions"):',
    '      T9("Prerequisite check pool for Unit ","Réserve pour la vérification des préalables, unité ")+state.units[0]+T9(": "," : ")+pkp.length+T9(" questions"," questions"):', count=1)  # chrome re-key
rep('      L9("Prerequisite check pool: ","Réserve pour la vérification des préalables : ")+pkp.length+L9(" questions"," questions");',
    '      T9("Prerequisite check pool: ","Réserve pour la vérification des préalables : ")+pkp.length+T9(" questions"," questions");', count=1)  # chrome re-key
rep('  $("poolInfo").textContent=p.length?L9("Question bank for this selection: ","Banque de questions pour cette sélection : ")+p.length+L9(" question templates (Level 1: "," modèles de questions (Niveau 1 : ")+byL[1]+L9(", Level 2: ",", Niveau 2 : ")+byL[2]+L9(", Level 3: ",", Niveau 3 : ")+byL[3]+L9("). Generators make a fresh question every draw.","). Les générateurs créent une nouvelle question à chaque tirage.")+(window.__COURSE&&window.__COURSE.finalNote&&state.units.slice().sort(function(a,b){return a-b;}).join()===(window.__COURSE.presets.final?window.__COURSE.presets.final.units.slice().sort(function(a,b){return a-b;}).join():"none")?" "+window.__COURSE.finalNote:"")+(window.__COURSE&&window.__COURSE.midNote&&state.midCap?" "+window.__COURSE.midNote:""):',
    '  $("poolInfo").textContent=p.length?T9("Question bank for this selection: ","Banque de questions pour cette sélection : ")+p.length+T9(" question templates (Level 1: "," modèles de questions (Niveau 1 : ")+byL[1]+T9(", Level 2: ",", Niveau 2 : ")+byL[2]+T9(", Level 3: ",", Niveau 3 : ")+byL[3]+T9("). Generators make a fresh question every draw.","). Les générateurs créent une nouvelle question à chaque tirage.")+(window.__COURSE&&window.__COURSE.finalNote&&state.units.slice().sort(function(a,b){return a-b;}).join()===(window.__COURSE.presets.final?window.__COURSE.presets.final.units.slice().sort(function(a,b){return a-b;}).join():"none")?" "+window.__COURSE.finalNote:"")+(window.__COURSE&&window.__COURSE.midNote&&state.midCap?" "+window.__COURSE.midNote:""):', count=1)  # chrome re-key
rep('   L9("No questions match that selection yet, try adding a unit or clearing the indicator filter.","Aucune question ne correspond encore à cette sélection, essaie d\'ajouter une unité ou d\'effacer le filtre des indicateurs.");',
    '   T9("No questions match that selection yet, try adding a unit or clearing the indicator filter.","Aucune question ne correspond encore à cette sélection, essaie d\'ajouter une unité ou d\'effacer le filtre des indicateurs.");', count=1)  # chrome re-key
rep('  if(hint)hint.textContent=L9("By topic (optional, leave all unchecked to use every topic in the units you picked):","Par sujet (facultatif : laisse tout décoché pour utiliser tous les sujets des unités choisies) :");',
    '  if(hint)hint.textContent=T9("By topic (optional, leave all unchecked to use every topic in the units you picked):","Par sujet (facultatif : laisse tout décoché pour utiliser tous les sujets des unités choisies) :");', count=1)  # chrome re-key
rep('  box.innerHTML=h||\'<span class="hint">\'+L9("No topics are mapped for those units yet.","Aucun sujet n\'est encore associé à ces unités.")+\'</span>\';',
    '  box.innerHTML=h||\'<span class="hint">\'+T9("No topics are mapped for those units yet.","Aucun sujet n\'est encore associé à ces unités.")+\'</span>\';', count=1)  # chrome re-key
rep('function tNoMintText(){return L9("This bank is marked for local use only, so set codes and share links are turned off for it.","Cette banque est réservée à l\'usage local seulement, alors les codes d\'ensemble et les liens de partage sont désactivés pour elle.");}',
    'function tNoMintText(){return T9("This bank is marked for local use only, so set codes and share links are turned off for it.","Cette banque est réservée à l\'usage local seulement, alors les codes d\'ensemble et les liens de partage sont désactivés pour elle.");}', count=1)  # chrome re-key
rep('function tLocalPracticeText(){return L9("Online practice is turned off in the local version. Use Advanced Tools to build and print assessments from this bank.","La pratique en ligne est désactivée dans la version locale. Utilisez les outils avancés pour composer et imprimer des évaluations à partir de cette banque.");}',
    'function tLocalPracticeText(){return T9("Online practice is turned off in the local version. Use Advanced Tools to build and print assessments from this bank.","La pratique en ligne est désactivée dans la version locale. Utilisez les outils avancés pour composer et imprimer des évaluations à partir de cette banque.");}', count=1)  # chrome re-key
rep('  return \' <label class="hint">\'+L9("Hints in student links:","Indices dans les liens des élèves :")+\' <select id="tHintSel"><option value="on"\'+(hp==="on"?" selected":"")+\'>\'+L9("On","Activés")+\'</option><option value="off"\'+(hp==="off"?" selected":"")+\'>\'+L9("Off","Désactivés")+\'</option></select></label>\'',
    '  return \' <label class="hint">\'+T9("Hints in student links:","Indices dans les liens des élèves :")+\' <select id="tHintSel"><option value="on"\'+(hp==="on"?" selected":"")+\'>\'+T9("On","Activés")+\'</option><option value="off"\'+(hp==="off"?" selected":"")+\'>\'+T9("Off","Désactivés")+\'</option></select></label>\'', count=1)  # chrome re-key
rep('    +\' <label class="hint">\'+L9("Worked examples in student links:","Exemples travaillés dans les liens des élèves :")+\' <select id="tExSel"><option value="on"\'+(ep==="on"?" selected":"")+\'>\'+L9("On","Activés")+\'</option><option value="off"\'+(ep==="off"?" selected":"")+\'>\'+L9("Off","Désactivés")+\'</option></select></label>\'',
    '    +\' <label class="hint">\'+T9("Worked examples in student links:","Exemples travaillés dans les liens des élèves :")+\' <select id="tExSel"><option value="on"\'+(ep==="on"?" selected":"")+\'>\'+T9("On","Activés")+\'</option><option value="off"\'+(ep==="off"?" selected":"")+\'>\'+T9("Off","Désactivés")+\'</option></select></label>\'', count=1)  # chrome re-key
rep('    +\' <label class="hint">\'+L9("Retry checking in student links:","Correction des reprises dans les liens des élèves :")+\' <select id="tRetrySel"><option value="switch"\'+(rp==="switch"?" selected":"")+\'>\'+L9("Switch to as-you-go","Passer à la correction au fur et à mesure")+\'</option><option value="keep"\'+(rp==="keep"?" selected":"")+\'>\'+L9("Keep the first set\'s mode","Garder le mode de la première série")+\'</option></select></label>\';',
    '    +\' <label class="hint">\'+T9("Retry checking in student links:","Correction des reprises dans les liens des élèves :")+\' <select id="tRetrySel"><option value="switch"\'+(rp==="switch"?" selected":"")+\'>\'+T9("Switch to as-you-go","Passer à la correction au fur et à mesure")+\'</option><option value="keep"\'+(rp==="keep"?" selected":"")+\'>\'+T9("Keep the first set\'s mode","Garder le mode de la première série")+\'</option></select></label>\';', count=1)  # chrome re-key
rep('    addItem(L9("Teacher: print or edit this set","Enseignant : imprimer ou modifier cet ensemble"),',
    '    addItem(T9("Teacher: print or edit this set","Enseignant : imprimer ou modifier cet ensemble"),', count=1)  # chrome re-key; the view switch bar (Dec 16, 2026) carries the label in its addItem call
rep('    if(statusEl)statusEl.textContent=L9("Selections link copied: everyone who opens it gets a different set of questions from the same selections.","Lien des sélections copié : chaque personne qui l\'ouvre reçoit une série de questions différente tirée des mêmes sélections.");',
    '    if(statusEl)statusEl.textContent=T9("Selections link copied: everyone who opens it gets a different set of questions from the same selections.","Lien des sélections copié : chaque personne qui l\'ouvre reçoit une série de questions différente tirée des mêmes sélections.");', count=1)  # chrome re-key
rep('      if(statusEl)statusEl.textContent=L9("Word file downloaded (","Fichier Word téléchargé (")+wordName+L9("). Open it in Word: every equation in it is a native Word equation, ready to edit or print.","). Ouvre-le dans Word : chaque équation est une équation Word native, prête à modifier ou à imprimer.");',
    '      if(statusEl)statusEl.textContent=T9("Word file downloaded (","Fichier Word téléchargé (")+wordName+T9("). Open it in Word: every equation in it is a native Word equation, ready to edit or print.","). Ouvre-le dans Word : chaque équation est une équation Word native, prête à modifier ou à imprimer.");', count=1)  # chrome re-key
rep('  function done(ok){if(status)status.textContent=ok?L9("Copied. Open a Google Doc or a Word document and paste (Ctrl+V): the whole sheet lands there as editable text. Edit it there, then print from there.","Copié. Ouvre un document Google Docs ou Word et colle (Ctrl+V) : toute la feuille y arrive comme texte modifiable. Modifie-la là, puis imprime à partir de là."):L9("Copy did not work in this browser. You can still edit right here and print.","La copie n\'a pas fonctionné dans ce navigateur. Tu peux quand même modifier ici et imprimer.");}',
    '  function done(ok){if(status)status.textContent=ok?T9("Copied. Open a Google Doc or a Word document and paste (Ctrl+V): the whole sheet lands there as editable text. Edit it there, then print from there.","Copié. Ouvre un document Google Docs ou Word et colle (Ctrl+V) : toute la feuille y arrive comme texte modifiable. Modifie-la là, puis imprime à partir de là."):T9("Copy did not work in this browser. You can still edit right here and print.","La copie n\'a pas fonctionné dans ce navigateur. Tu peux quand même modifier ici et imprimer.");}', count=1)  # chrome re-key
rep('    +\'<button type="button" class="\'+(state.view==="ind"?"":"alt")+\'" id="viewIndBtn">\'+L9("Indicator view","Vue par indicateur")+\'</button> \'',
    '    +\'<button type="button" class="\'+(state.view==="ind"?"":"alt")+\'" id="viewIndBtn">\'+T9("Indicator view","Vue par indicateur")+\'</button> \'', count=1)  # chrome re-key
rep('    +\'<button type="button" class="\'+(state.view==="topic"?"":"alt")+\'" id="viewTopicBtn">\'+L9("Topic view","Vue par sujet")+\'</button>\';',
    '    +\'<button type="button" class="\'+(state.view==="topic"?"":"alt")+\'" id="viewTopicBtn">\'+T9("Topic view","Vue par sujet")+\'</button>\';', count=1)  # chrome re-key
rep('  row.innerHTML=\'<span class="hint" style="margin-right:8px;">\'+L9("View:","Affichage :")+\'</span>\'',
    '  row.innerHTML=\'<span class="hint" style="margin-right:8px;">\'+T9("View:","Affichage :")+\'</span>\'', count=1)  # chrome re-key
rep('      h+=\'<label\'+(dis?\' style="opacity:.65;"\':"")+\'><input type="checkbox" class="topicChk" value="\'+key+\'"\'+(state.topics.indexOf(key)>=0?" checked":"")+(dis?" disabled":"")+"> <b>"+esc(t.title)+"</b>"+(inds.length?L9(" (indicators: "," (notions : ")+inds.join(", ")+")":(t.note?" "+esc(t.note):""))+"</label>";',
    '      h+=\'<label\'+(dis?\' style="opacity:.65;"\':"")+\'><input type="checkbox" class="topicChk" value="\'+key+\'"\'+(state.topics.indexOf(key)>=0?" checked":"")+(dis?" disabled":"")+"> <b>"+esc(t.title)+"</b>"+(inds.length?T9(" (indicators: "," (notions : ")+inds.join(", ")+")":(t.note?" "+esc(t.note):""))+"</label>";', count=1)  # chrome re-key
rep('L9("Pick at least one unit above."',
    'T9("Pick at least one unit above."', count=2)
rep('L9("Multiple choice answers on an answer sheet',
    'T9("Multiple choice answers on an answer sheet', count=2)  # answer-sheet checkbox, both panels
rep('L9("The Word file could not be built',
    'T9("The Word file could not be built', count=2)  # Word status
rep('L9("Build an Assessment"',
    'T9("Build an Assessment"', count=1)  # local face
rep('L9("Assessments are built from',
    'T9("Assessments are built from', count=1)  # local face
rep('L9("Make an assessment"',
    'T9("Make an assessment"', count=1)  # local face
rep('  if(!ex||(!ex.srItems.length&&!ex.crItems.length)){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?L9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection."):L9("Choose at least one unit above, or use the Mid-course review or Final review button, then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence."))+\'</p></div>\';return;}',
    '  if(!ex||(!ex.srItems.length&&!ex.crItems.length)){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?T9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection."):T9("Choose at least one unit above, or use the Mid-course review or Final review button, then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence."))+\'</p></div>\';return;}', count=1)  # exam refusal
rep('  if(s.mcCount+s.ncCount<1){$("session").innerHTML=\'<div class="card"><p>\'+L9("Set the Multiple choice, Numeric and Written counts to at least one question in total, then make the sheet again.","Règle les nombres de questions à choix multiple, numériques et à réponse écrite à au moins une question au total, puis refais la feuille.")+\'</p></div>\';return;}',
    '  if(s.mcCount+s.ncCount<1){$("session").innerHTML=\'<div class="card"><p>\'+T9("Set the Multiple choice, Numeric and Written counts to at least one question in total, then make the sheet again.","Règle les nombres de questions à choix multiple, numériques et à réponse écrite à au moins une question au total, puis refais la feuille.")+\'</p></div>\';return;}', count=1)  # sheet refusal
rep('  if(!res.items.length){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?L9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection."):L9("Choose at least one unit above ,  or use the Mid-course review or Final review button ,  then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence."))+\'</p></div>\';return;}',
    '  if(!res.items.length){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?T9("No questions match that selection yet.","Aucune question ne correspond encore à cette sélection."):T9("Choose at least one unit above ,  or use the Mid-course review or Final review button ,  then start again.","Choisis au moins une unité ci-dessus, ou utilise le bouton Révision de mi-parcours ou Révision finale, puis recommence."))+\'</p></div>\';return;}', count=1)  # sheet refusal
rep('  if(window.__COURSE&&window.__COURSE.exam&&window.__COURSE.exam.singleOnly&&s.units.length!==1){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?"Practice tests are built one unit at a time, like the unit tests in the course. Choose exactly one unit above, then make the practice test again. To practise across several units, make a practice sheet instead.":"Choose one unit above, then make the practice test.")+\'</p></div>\';return;}',
    '  if(window.__COURSE&&window.__COURSE.exam&&window.__COURSE.exam.singleOnly&&s.units.length!==1){$("session").innerHTML=\'<div class="card"><p>\'+(s.units.length?T9("Practice tests are built one unit at a time, like the unit tests in the course. Choose exactly one unit above, then make the practice test again. To practise across several units, make a practice sheet instead.","Les tests de pratique se composent une unité à la fois, comme les tests d\'unité du cours. Choisissez exactement une unité ci-dessus, puis refaites le test de pratique. Pour pratiquer sur plusieurs unités, composez plutôt une feuille de pratique."):T9("Choose one unit above, then make the practice test.","Choisissez une unité ci-dessus, puis composez le test de pratique."))+\'</p></div>\';return;}', count=1)  # blueprint refusals, English-only until now
rep("'>New numbers</button>",
    '\'>\'+ T9("New numbers","Nouveaux nombres")+\'</button>', count=3)  # panel button: New numbers
rep("'>Another version</button>",
    '\'>\'+ T9("Another version","Autre version")+\'</button>', count=3)  # panel button: Another version
rep('">Replace (random)</button>',
    '">\'+ T9("Replace (random)","Remplacer (au hasard)")+\'</button>', count=3)  # panel button: Replace (random)
rep('">Pick from bank</button>',
    '">\'+ T9("Pick from bank","Choisir dans la banque")+\'</button>', count=3)  # panel button: Pick from bank
rep('">Remove</button>',
    '">\'+ T9("Remove","Retirer")+\'</button>', count=3)  # panel button: Remove
rep('">Add question</button>',
    '">\'+ T9("Add question","Ajouter une question")+\'</button>', count=4)  # panel button: Add question
rep('">Add from bank</button>',
    '">\'+ T9("Add from bank","Ajouter depuis la banque")+\'</button>', count=4)  # panel button: Add from bank
rep('">Download for Brightspace</button>',
    '">\'+ T9("Download for Brightspace","Télécharger pour Brightspace")+\'</button>', count=3)  # panel button: Download for Brightspace
rep('">Copy link for students</button>',
    '">\'+ T9("Copy link for students","Copier le lien pour les élèves")+\'</button>', count=3)  # panel button: Copy link for students
rep('">Copy teacher link (teacher only)</button>',
    '">\'+ T9("Copy teacher link (teacher only)","Copier le lien enseignant (enseignant seulement)")+\'</button>', count=3)  # panel button: Copy teacher link (teacher only)
rep('">Download for Kahoot</button>',
    '">\'+ T9("Download for Kahoot","Télécharger pour Kahoot")+\'</button>', count=1)  # panel button: Download for Kahoot
rep('">Download for Blooket</button>',
    '">\'+ T9("Download for Blooket","Télécharger pour Blooket")+\'</button>', count=1)  # panel button: Download for Blooket
rep("'>Move up</button>'",
    '\'>\'+ T9("Move up","Monter")+\'</button>\'', count=1)  # move button
rep("'>Move down</button>'",
    '\'>\'+ T9("Move down","Descendre")+\'</button>\'', count=1)  # move button
rep("'>Move to top</button>'",
    '\'>\'+ T9("Move to top","Mettre en haut")+\'</button>\'', count=1)  # move button
rep("'>Move to bottom</button>'",
    '\'>\'+ T9("Move to bottom","Mettre en bas")+\'</button>\'', count=1)  # move button
rep('id="tPickClose">Close</button>',
    'id="tPickClose">\'+ T9("Close","Fermer")+\'</button>', count=1)  # picker close
rep('(d==="off"?"Choices off":"Choices on")',
    '(d==="off"?T9("Choices off","Sans les choix"):T9("Choices on","Avec les choix"))', count=1)  # flip button
rep('  return \' <label class="hint">Answer choices in student links: <select id="tShufSel"><option value="sorted"\'+(pref==="sorted"?" selected":"")+\'>Sorted</option><option value="shuf"\'+(pref==="shuf"?" selected":"")+\'>Shuffled per student</option></select></label>\';',
    '  return \' <label class="hint">\'+ T9("Answer choices in student links:","Choix de réponse dans les liens des élèves :")+\' <select id="tShufSel"><option value="sorted"\'+(pref==="sorted"?" selected":"")+\'>\'+ T9("Sorted","Triés")+\'</option><option value="shuf"\'+(pref==="shuf"?" selected":"")+\'>\'+ T9("Shuffled per student","Mélangés par élève")+\'</option></select></label>\';', count=1)  # shuffle select
rep('    return \'<li><b>\'+(section==="sr"?"A":"B")+(i+1)+".</b> Unit "+e.unit+" \\u00B7 "+e.indicators.join(", ")+" \\u00B7 Level "+e.level+(section==="cr"?(" \\u00B7 "+it.marks+" marks"):"")+\' <span class="tid">\'+e.id+\'</span><div class="tbtns"><button type="button" class="alt" data-tnew="\'+section+":"+i+\'"\'+(av.nn?"":" disabled")+\'>\'+ T9("New numbers","Nouveaux nombres")+\'</button><button type="button" class="alt" data-tver="\'+section+":"+i+\'"\'+(av.ver?"":" disabled")+\'>\'+ T9("Another version","Autre version")+\'</button><button type="button" class="alt" data-tswap="\'+section+":"+i+\'">\'+ T9("Replace (random)","Remplacer (au hasard)")+\'</button><button type="button" class="alt" data-tpick="\'+section+":"+i+\'">\'+ T9("Pick from bank","Choisir dans la banque")+\'</button><button type="button" class="alt" data-trem="\'+section+":"+i+\'">\'+ T9("Remove","Retirer")+\'</button></div><div class="tbtns">\'+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)+\'</div>\'+tQPromptHtml(q,tFlipHtml(section,it,i))+\'<span class="hint tqstatus" data-tqstatus="\'+section+":"+i+\'" role="status"></span></li>\';',
    '    return \'<li><b>\'+(section==="sr"?"A":"B")+(i+1)+".</b> "+T9("Unit ","Unité ")+e.unit+" \\u00B7 "+e.indicators.join(", ")+" \\u00B7 "+T9("Level ","Niveau ")+e.level+(section==="cr"?(" \\u00B7 "+it.marks+T9(" marks"," points")):"")+\' <span class="tid">\'+e.id+\'</span><div class="tbtns"><button type="button" class="alt" data-tnew="\'+section+":"+i+\'"\'+(av.nn?"":" disabled")+\'>\'+ T9("New numbers","Nouveaux nombres")+\'</button><button type="button" class="alt" data-tver="\'+section+":"+i+\'"\'+(av.ver?"":" disabled")+\'>\'+ T9("Another version","Autre version")+\'</button><button type="button" class="alt" data-tswap="\'+section+":"+i+\'">\'+ T9("Replace (random)","Remplacer (au hasard)")+\'</button><button type="button" class="alt" data-tpick="\'+section+":"+i+\'">\'+ T9("Pick from bank","Choisir dans la banque")+\'</button><button type="button" class="alt" data-trem="\'+section+":"+i+\'">\'+ T9("Remove","Retirer")+\'</button></div><div class="tbtns">\'+tMoveHtml(section+":"+i,i,section==="sr"?ex.srItems.length:ex.crItems.length)+\'</div>\'+tQPromptHtml(q,tFlipHtml(section,it,i))+\'<span class="hint tqstatus" data-tqstatus="\'+section+":"+i+\'" role="status"></span></li>\';', count=1)  # exam row metadata
rep('    return \'<li><b>\'+(i+1)+\'.</b> \'+(q.type==="mc"?"Multiple choice":"Constructed response")+" \\u00B7 Unit "+e.unit+" \\u00B7 "+e.indicators.join(", ")+" \\u00B7 Level "+e.level+\' <span class="tid">\'+e.id+\'</span><div class="tbtns"><button type="button" class="alt" data-tnew="\'+i+\'"\'+(av.nn?"":" disabled")+\'>\'+ T9("New numbers","Nouveaux nombres")+\'</button><button type="button" class="alt" data-tver="\'+i+\'"\'+(av.ver?"":" disabled")+\'>\'+ T9("Another version","Autre version")+\'</button><button type="button" class="alt" data-tswap="\'+i+\'">\'+ T9("Replace (random)","Remplacer (au hasard)")+\'</button><button type="button" class="alt" data-tpick="\'+i+\'">\'+ T9("Pick from bank","Choisir dans la banque")+\'</button><button type="button" class="alt" data-trem="\'+i+\'">\'+ T9("Remove","Retirer")+\'</button></div><div class="tbtns">\'+tMoveHtml(i,i,sheetState.items.length)+\'</div>\'+tQPromptHtml(q)+\'<span class="hint tqstatus" data-tqstatus="\'+i+\'" role="status"></span></li>\';}',
    '    return \'<li><b>\'+(i+1)+\'.</b> \'+(q.type==="mc"?T9("Multiple choice","Choix multiple"):T9("Constructed response","Réponse construite"))+" \\u00B7 "+T9("Unit ","Unité ")+e.unit+" \\u00B7 "+e.indicators.join(", ")+" \\u00B7 "+T9("Level ","Niveau ")+e.level+\' <span class="tid">\'+e.id+\'</span><div class="tbtns"><button type="button" class="alt" data-tnew="\'+i+\'"\'+(av.nn?"":" disabled")+\'>\'+ T9("New numbers","Nouveaux nombres")+\'</button><button type="button" class="alt" data-tver="\'+i+\'"\'+(av.ver?"":" disabled")+\'>\'+ T9("Another version","Autre version")+\'</button><button type="button" class="alt" data-tswap="\'+i+\'">\'+ T9("Replace (random)","Remplacer (au hasard)")+\'</button><button type="button" class="alt" data-tpick="\'+i+\'">\'+ T9("Pick from bank","Choisir dans la banque")+\'</button><button type="button" class="alt" data-trem="\'+i+\'">\'+ T9("Remove","Retirer")+\'</button></div><div class="tbtns">\'+tMoveHtml(i,i,sheetState.items.length)+\'</div>\'+tQPromptHtml(q)+\'<span class="hint tqstatus" data-tqstatus="\'+i+\'" role="status"></span></li>\';}', count=1)  # sheet row metadata
rep('<span class="tlab">Teacher:</span>',
    '<span class="tlab">\'+ T9("Teacher:","Enseignant :")+\'</span>', count=1)
rep('   +(window.__LOCAL_COURSE?\'<p class="hint">Changes update the assessment, the answer key and the totals at once. These controls and the free text editor (Edit the assessment) are alternatives: once free text editing is on, the question controls and the Brightspace download pause for this assessment, because they work from the question set rather than edited text. Print and Word below always use the assessment exactly as shown.</p>\':\'<p class="hint">Changes update the paper, the answer key and the totals at once. These controls and the free text editor (Edit the exam) are alternatives: once free text editing is on, the question controls, set links and the Brightspace download pause for this paper, because they work from the question set rather than edited text. Print, Word and Copy below always use the paper exactly as shown.</p>\')',
    '   +(window.__LOCAL_COURSE?\'<p class="hint">\'+ T9("Changes update the assessment, the answer key and the totals at once. These controls and the free text editor (Edit the assessment) are alternatives: once free text editing is on, the question controls and the Brightspace download pause for this assessment, because they work from the question set rather than edited text. Print and Word below always use the assessment exactly as shown.","Les changements mettent à jour l\'évaluation, le corrigé et les totaux en même temps. Ces contrôles et l\'éditeur de texte libre (Modifier l\'évaluation) sont des choix qui s\'excluent : une fois la modification en texte libre activée, les contrôles des questions et le téléchargement Brightspace sont en pause pour cette évaluation, car ils travaillent à partir de l\'ensemble de questions plutôt que du texte modifié. L\'impression et le fichier Word ci-dessous utilisent toujours l\'évaluation exactement comme elle est montrée.")+\'</p>\':\'<p class="hint">\'+ T9("Changes update the paper, the answer key and the totals at once. These controls and the free text editor (Edit the exam) are alternatives: once free text editing is on, the question controls, set links and the Brightspace download pause for this paper, because they work from the question set rather than edited text. Print, Word and Copy below always use the paper exactly as shown.","Les changements mettent à jour la copie, le corrigé et les totaux en même temps. Ces contrôles et l\'éditeur de texte libre (Modifier l\'examen) sont des choix qui s\'excluent : une fois la modification en texte libre activée, les contrôles des questions, les liens d\'ensemble et le téléchargement Brightspace sont en pause pour cette copie, car ils travaillent à partir de l\'ensemble de questions plutôt que du texte modifié. L\'impression, le fichier Word et la copie ci-dessous utilisent toujours la copie exactement comme elle est montrée.")+\'</p>\')', count=1)  # exam panel hint, local and hosted, naming the Edit button in each language
rep('   +(window.__LOCAL_COURSE?\'<p class="hint">Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls pause for this sheet, because they work from the question set rather than edited text. Print and Word below always use the sheet exactly as shown.</p>\':\'<p class="hint">Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls and set links pause for this sheet, because they work from the question set rather than edited text. Print, Word and Copy below always use the sheet exactly as shown.</p>\')',
    '   +(window.__LOCAL_COURSE?\'<p class="hint">\'+ T9("Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls pause for this sheet, because they work from the question set rather than edited text. Print and Word below always use the sheet exactly as shown.","Les changements mettent à jour la feuille et son corrigé en même temps. Ces contrôles et l\'éditeur de texte libre (Modifier la feuille) sont des choix qui s\'excluent : une fois la modification en texte libre activée, les contrôles des questions sont en pause pour cette feuille, car ils travaillent à partir de l\'ensemble de questions plutôt que du texte modifié. L\'impression et le fichier Word ci-dessous utilisent toujours la feuille exactement comme elle est montrée.")+\'</p>\':\'<p class="hint">\'+ T9("Changes update the sheet and its answer key at once. These controls and the free text editor (Edit the sheet) are alternatives: once free text editing is on, the question controls and set links pause for this sheet, because they work from the question set rather than edited text. Print, Word and Copy below always use the sheet exactly as shown.","Les changements mettent à jour la feuille et son corrigé en même temps. Ces contrôles et l\'éditeur de texte libre (Modifier la feuille) sont des choix qui s\'excluent : une fois la modification en texte libre activée, les contrôles des questions et les liens d\'ensemble sont en pause pour cette feuille, car ils travaillent à partir de l\'ensemble de questions plutôt que du texte modifié. L\'impression, le fichier Word et la copie ci-dessous utilisent toujours la feuille exactement comme elle est montrée.")+\'</p>\')', count=1)  # sheet panel hint
rep('<b>Teacher tools: edit this paper</b>',
    '<b>\'+ T9("Teacher tools: edit this paper","Outils de l\'enseignant : modifier cette copie")+\'</b>', count=1)  # panel heading
rep('<b>Teacher tools: edit this sheet</b>',
    '<b>\'+ T9("Teacher tools: edit this sheet","Outils de l\'enseignant : modifier cette feuille")+\'</b>', count=1)  # panel heading
rep('<b>Section A: selected response</b>',
    '<b>\'+ T9("Section A: selected response","Section A : réponses choisies")+\'</b>', count=1)  # panel heading
rep('<b>Section B: constructed response</b>',
    '<b>\'+ T9("Section B: constructed response","Section B : réponses construites")+\'</b>', count=1)  # panel heading
rep('hidden>Free text editing is on for this paper, so the question controls are paused. Make a new paper to use them again.</p>',
    'hidden>\'+ T9("Free text editing is on for this paper, so the question controls are paused. Make a new paper to use them again.","La modification en texte libre est activée pour cette copie, alors les contrôles des questions sont en pause. Composez une nouvelle copie pour les utiliser de nouveau.")+\'</p>', count=1)  # free-text paused line
rep('hidden>Free text editing is on for this sheet, so the question controls are paused. Make a new sheet to use them again.</p>',
    'hidden>\'+ T9("Free text editing is on for this sheet, so the question controls are paused. Make a new sheet to use them again.","La modification en texte libre est activée pour cette feuille, alors les contrôles des questions sont en pause. Composez une nouvelle feuille pour les utiliser de nouveau.")+\'</p>', count=1)  # free-text paused line
rep('h+="<h4>Unit "+u+": "+esc(UNITS[u])+"</h4>";',
    'h+="<h4>"+T9("Unit ","Unité ")+u+T9(": "," : ")+esc(UNITS[u])+"</h4>";', count=1)  # picker unit heading
rep('      h+=\'<button type="button" data-tpent="\'+e.id+\'">Unit \'+e.unit+" \\u00B7 "+e.indicators.join(", ")+" \\u00B7 Level "+e.level+(e.enrich?" \\u00B7 Enrichment":"")+((typeof isPK==="function"&&isPK(e))?" \\u00B7 "+L9("Prior knowledge","Connaissances préalables"):"")+(e.cpt?" \\u00B7 Placement test":"")+": "+esc(desc)+\' <span class="tid">\'+e.id+"</span>"+(samp?\'<span class="tsamp">Sample: \'+samp+"</span>":"")+"</button>";',
    '      h+=\'<button type="button" data-tpent="\'+e.id+\'">\'+ T9("Unit ","Unité ")+e.unit+" \\u00B7 "+e.indicators.join(", ")+" \\u00B7 "+T9("Level ","Niveau ")+e.level+(e.enrich?" \\u00B7 "+T9("Enrichment","Enrichissement"):"")+((typeof isPK==="function"&&isPK(e))?" \\u00B7 "+T9("Prior knowledge","Connaissances préalables"):"")+(e.cpt?" \\u00B7 "+T9("Placement test","Test de classement"):"")+": "+esc(desc)+\' <span class="tid">\'+e.id+"</span>"+(samp?\'<span class="tsamp">\'+ T9("Sample: ","Exemple : ")+samp+"</span>":"")+"</button>";', count=1)  # picker row metadata
rep('"Replace question "+(i+1)+" from the bank"',
    'T9("Replace question "+(i+1)+" from the bank","Remplacer la question "+(i+1)+" depuis la banque")', count=2)  # picker title
rep('"Add a question from the bank"',
    'T9("Add a question from the bank","Ajouter une question depuis la banque")', count=2)  # picker title
rep('"Replace "+(section==="sr"?"Section A":"Section B")+" question "+(i+1)+" from the bank"',
    'T9("Replace "+(section==="sr"?"Section A":"Section B")+" question "+(i+1)+" from the bank","Remplacer la question "+(i+1)+" de la "+(section==="sr"?"section A":"section B")+" depuis la banque")', count=1)  # picker title
rep('section==="sr"?"Add a selected-response question from the bank":"Add a constructed-response question from the bank"',
    'section==="sr"?T9("Add a selected-response question from the bank","Ajouter une question à réponse choisie depuis la banque"):T9("Add a constructed-response question from the bank","Ajouter une question à réponse construite depuis la banque")', count=1)  # picker title
rep('+" can\'t just change its numbers. Try swap, or pick from the bank."',
    '+T9(" can\'t just change its numbers. Try Replace (random), or pick from the bank."," ne peut pas simplement changer ses nombres. Essayez Remplacer (au hasard), ou choisissez dans la banque.")', count=3)  # operation status, Try swap fixed in both languages
rep('+" has only one version. Try swap, or pick from the bank."',
    '+T9(" has only one version. Try Replace (random), or pick from the bank."," n\'a qu\'une seule version. Essayez Remplacer (au hasard), ou choisissez dans la banque.")', count=3)  # operation status
rep('"No other question of this kind is available in the current scope to swap in."',
    'T9("No other question of this kind is available in the current scope to swap in.","Aucune autre question de ce type n\'est disponible dans la sélection actuelle pour la remplacer.")', count=2)  # operation status
rep('"No other question is available in the current scope to swap in."',
    'T9("No other question is available in the current scope to swap in.","Aucune autre question n\'est disponible dans la sélection actuelle pour la remplacer.")', count=1)  # operation status
rep('"The bank has no questions in the current scope to add."',
    'T9("The bank has no questions in the current scope to add.","La banque n\'a aucune question dans la sélection actuelle à ajouter.")', count=2)  # operation status
rep('"The bank has no questions of that kind in the current scope to add."',
    'T9("The bank has no questions of that kind in the current scope to add.","La banque n\'a aucune question de ce type dans la sélection actuelle à ajouter.")', count=1)  # operation status
rep('  return \'<div class="tbar"><div class="trow"><b>Teacher tools:</b><button type="button" class="alt" id="tAddBtn">\'+ T9("Add question","Ajouter une question")+\'</button><button type="button" class="alt" id="tAddBankBtn">\'+ T9("Add from bank","Ajouter depuis la banque")+\'</button>\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">\'+ T9("Copy link for students","Copier le lien pour les élèves")+\'</button><button type="button" class="alt" id="tCopyTeacherBtn">\'+ T9("Copy teacher link (teacher only)","Copier le lien enseignant (enseignant seulement)")+\'</button>\')+\'<button type="button" class="alt" id="tCopyRecipeBtn">\'+L9("Copy link: different questions for everyone","Copier le lien : des questions différentes pour tout le monde")+\'</button>\'+(tSetHasMc()?\'<button type="button" class="alt" id="tRallyBtn">\'+L9("Play this set in Review Rally","Jouer cet ensemble dans Review Rally")+\'</button> \'+tRallyNoteHtml("span"):\'\')+\'</div><div class="trow tlinkopts">\'+tShufSelHtml()+tScafSelHtml()+\'</div><span class="hint" id="tStatus" role="status"></span><div class="texports"><button type="button" class="alt" data-kahoot="1">\'+ T9("Download for Kahoot","Télécharger pour Kahoot")+\'</button><button type="button" class="alt" data-blooket="1">\'+ T9("Download for Blooket","Télécharger pour Blooket")+\'</button><button type="button" class="alt" data-brightspace="1">\'+ T9("Download for Brightspace","Télécharger pour Brightspace")+\'</button> <label class="hint">Variants per question <select id="bsVarSel"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option></select></label> <span class="hint" id="gameStatus" role="status"></span></div><div style="margin-top:10px;"><b>Advanced options:</b> <span class="hint">Levels follow the course Table of Specifications. The default practice mix is about 20% Level 1 (quick, one or two steps), 70% Level 2 (application: carry out the prescribed method), 10% Level 3 (higher-end thinking: analyse, justify, evaluate, transfer).</span><div class="adv"><label>Level 1 %<input type="number" id="lv1" min="0" max="100" value="\'+settings().mix[0]+\'"></label><label>Level 2 %<input type="number" id="lv2" min="0" max="100" value="\'+settings().mix[1]+\'"></label><label>Level 3 %<input type="number" id="lv3" min="0" max="100" value="\'+settings().mix[2]+\'"></label><label><input type="checkbox" id="timerChk"\'+(settings().timer?" checked":"")+\'> Show the exam timer on practice exams (it counts up; \'+(window.__COURSE&&window.__COURSE.timerNote?("the real exam allows "+window.__COURSE.timerNote):"it is a guide only and never locks you out")+\')</label>\'+(BANK.some(function(e){return !!e.enrich;})?\'<label><input type="checkbox" id="enrChk"\'+(settings().enr?" checked":"")+\'> Include enrichment questions (beyond the named indicators; practice draws only, never in composed tests or exams)</label>\':"")+\'</div></div><div id="tPicker" hidden></div></div>\';',
    '  return \'<div class="tbar"><div class="trow"><b>\'+ T9("Teacher tools:","Outils de l\'enseignant :")+\'</b><button type="button" class="alt" id="tAddBtn">\'+ T9("Add question","Ajouter une question")+\'</button><button type="button" class="alt" id="tAddBankBtn">\'+ T9("Add from bank","Ajouter depuis la banque")+\'</button>\'+(window.__LOCAL_COURSE?\'\':\'<button type="button" class="alt" id="tCopyStudentBtn">\'+ T9("Copy link for students","Copier le lien pour les élèves")+\'</button><button type="button" class="alt" id="tCopyTeacherBtn">\'+ T9("Copy teacher link (teacher only)","Copier le lien enseignant (enseignant seulement)")+\'</button>\')+\'<button type="button" class="alt" id="tCopyRecipeBtn">\'+T9("Copy link: different questions for everyone","Copier le lien : des questions différentes pour tout le monde")+\'</button>\'+(tSetHasMc()?\'<button type="button" class="alt" id="tRallyBtn">\'+T9("Play this set in Review Rally","Jouer cet ensemble dans Review Rally")+\'</button> \'+tRallyNoteHtml("span"):\'\')+\'</div><div class="trow tlinkopts">\'+tShufSelHtml()+tScafSelHtml()+\'</div><span class="hint" id="tStatus" role="status"></span><div class="texports"><button type="button" class="alt" data-kahoot="1">\'+ T9("Download for Kahoot","Télécharger pour Kahoot")+\'</button><button type="button" class="alt" data-blooket="1">\'+ T9("Download for Blooket","Télécharger pour Blooket")+\'</button><button type="button" class="alt" data-brightspace="1">\'+ T9("Download for Brightspace","Télécharger pour Brightspace")+\'</button> <label class="hint">\'+ T9("Variants per question","Variantes par question")+\' <select id="bsVarSel"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option></select></label> <span class="hint" id="gameStatus" role="status"></span></div><div style="margin-top:10px;"><b>\'+ T9("Advanced options:","Options avancées :")+\'</b> <span class="hint">\'+ T9("Levels follow the course Table of Specifications. The default practice mix is about 20% Level 1 (quick, one or two steps), 70% Level 2 (application: carry out the prescribed method), 10% Level 3 (higher-end thinking: analyse, justify, evaluate, transfer).","Les niveaux suivent le tableau des spécifications du cours. La répartition de pratique par défaut est d\'environ 20 % de niveau 1 (rapide, une ou deux étapes), 70 % de niveau 2 (application : exécuter la méthode prescrite), 10 % de niveau 3 (réflexion plus poussée : analyser, justifier, évaluer, transférer).")+\'</span><div class="adv"><label>\'+ T9("Level 1 %","Niveau 1 %")+\'<input type="number" id="lv1" min="0" max="100" value="\'+settings().mix[0]+\'"></label><label>\'+ T9("Level 2 %","Niveau 2 %")+\'<input type="number" id="lv2" min="0" max="100" value="\'+settings().mix[1]+\'"></label><label>\'+ T9("Level 3 %","Niveau 3 %")+\'<input type="number" id="lv3" min="0" max="100" value="\'+settings().mix[2]+\'"></label><label><input type="checkbox" id="timerChk"\'+(settings().timer?" checked":"")+\'> \'+ T9("Show the exam timer on practice exams (it counts up; ","Montrer le minuteur d\'examen sur les examens de pratique (il compte vers le haut; ")+(window.__COURSE&&window.__COURSE.timerNote?(T9("the real exam allows ","l\'examen réel accorde ")+window.__COURSE.timerNote):T9("it is a guide only and never locks you out","c\'est un guide seulement et il ne vous bloque jamais"))+\')</label>\'+(BANK.some(function(e){return !!e.enrich;})?\'<label><input type="checkbox" id="enrChk"\'+(settings().enr?" checked":"")+\'> \'+ T9("Include enrichment questions (beyond the named indicators; practice draws only, never in composed tests or exams)","Inclure les questions d\'enrichissement (au-delà des indicateurs nommés; tirages de pratique seulement, jamais dans les tests ou examens composés)")+\'</label>\':"")+\'</div></div><div id="tPicker" hidden></div></div>\';', count=1)  # online teacher bar
rep('    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editExamBtn">\'+(window.__LOCAL_COURSE?"Edit the assessment":"Edit the exam")+\'</button>\':"")+\'<button type="button" id="printPaperBtn">\'+(window.__LOCAL_COURSE?L9("Student assessment (PDF)","Évaluation de l\'élève (PDF)"):L9("Print the exam paper","Imprimer la copie d\'examen"))+\'</button>\'+(window.__LOCAL_COURSE?\'<button type="button" id="printBothBtn" class="sec">\'+L9("Student and answer key (PDF)","Élève et corrigé (PDF)")+\'</button>\':"")+\'<button type="button" id="printKeyBtn" class="sec">\'+(window.__LOCAL_COURSE?L9("Answer key (PDF)","Corrigé (PDF)"):L9("Print the answer key","Imprimer le corrigé"))+\'</button><button type="button" id="wordBtn" class="sec">\'+L9("Download Word file","Télécharger le fichier Word")+\'</button>\'+(window.__LOCAL_COURSE?"":\'<button type="button" id="copyDocsBtn" class="sec">\'+L9("Copy for Google Docs","Copier pour Google Docs")+\'</button>\')+\'</div>\'',
    '    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editExamBtn">\'+(window.__LOCAL_COURSE?T9("Edit the assessment","Modifier l\'évaluation"):T9("Edit the exam","Modifier l\'examen"))+\'</button>\':"")+\'<button type="button" id="printPaperBtn">\'+(window.__LOCAL_COURSE?T9("Student assessment (PDF)","Évaluation de l\'élève (PDF)"):T9("Print the exam paper","Imprimer la copie d\'examen"))+\'</button>\'+(window.__LOCAL_COURSE?\'<button type="button" id="printBothBtn" class="sec">\'+T9("Student and answer key (PDF)","Élève et corrigé (PDF)")+\'</button>\':"")+\'<button type="button" id="printKeyBtn" class="sec">\'+(window.__LOCAL_COURSE?T9("Answer key (PDF)","Corrigé (PDF)"):T9("Print the answer key","Imprimer le corrigé"))+\'</button><button type="button" id="wordBtn" class="sec">\'+T9("Download Word file","Télécharger le fichier Word")+\'</button>\'+(window.__LOCAL_COURSE?"":\'<button type="button" id="copyDocsBtn" class="sec">\'+T9("Copy for Google Docs","Copier pour Google Docs")+\'</button>\')+\'</div>\'', count=1)  # exam document buttons are chrome; file names stay bank
rep('    +\'<p class="hint" id="editHint" hidden>\'+(window.__LOCAL_COURSE?L9("Editing is on: click any text in the assessment below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints and what goes into the Word file. These typed changes belong to this copy only: they do not change the bank files, and they are not kept if you save the assessment to the folder, reopen it, or resume it later, because saving keeps the questions as the bank dealt them. Print or download this copy before saving or leaving this page.","La modification est activée : clique sur n\'importe quel texte de l\'évaluation ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas les fichiers de banque, et ils ne sont pas gardés si tu enregistres l\'évaluation dans le dossier, si tu la rouvres, ou si tu la reprends plus tard, car l\'enregistrement garde les questions telles que la banque les a distribuées. Imprime ou télécharge cette copie avant d\'enregistrer ou de quitter cette page."):L9("Editing is on: click any text in the exam below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints, what copies, and what goes into the Word file. These typed changes belong to this copy only: they do not change the question bank, no set link or code carries them, and they are not kept if you reopen or resume this test later, because those bring back the questions as the bank dealt them. Print, copy or download this copy before leaving this page.","La modification est activée : clique sur n\'importe quel texte de l\'examen ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime, ce qui se copie, et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas la banque de questions, aucun lien ni code d\'ensemble ne les porte, et ils ne sont pas gardés si tu rouvres ou reprends ce test plus tard, car ces voies ramènent les questions telles que la banque les a distribuées. Imprime, copie ou télécharge cette copie avant de quitter cette page."))+\'</p>\'',
    '    +\'<p class="hint" id="editHint" hidden>\'+(window.__LOCAL_COURSE?T9("Editing is on: click any text in the assessment below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints and what goes into the Word file. These typed changes belong to this copy only: they do not change the bank files, and they are not kept if you save the assessment to the folder, reopen it, or resume it later, because saving keeps the questions as the bank dealt them. Print or download this copy before saving or leaving this page.","La modification est activée : clique sur n\'importe quel texte de l\'évaluation ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas les fichiers de banque, et ils ne sont pas gardés si tu enregistres l\'évaluation dans le dossier, si tu la rouvres, ou si tu la reprends plus tard, car l\'enregistrement garde les questions telles que la banque les a distribuées. Imprime ou télécharge cette copie avant d\'enregistrer ou de quitter cette page."):T9("Editing is on: click any text in the exam below and type to change it, or delete a question you do not want. Drag the bar at the bottom of a Section B answer box to make that box taller or shorter. What you see is what prints, what copies, and what goes into the Word file. These typed changes belong to this copy only: they do not change the question bank, no set link or code carries them, and they are not kept if you reopen or resume this test later, because those bring back the questions as the bank dealt them. Print, copy or download this copy before leaving this page.","La modification est activée : clique sur n\'importe quel texte de l\'examen ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime, ce qui se copie, et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas la banque de questions, aucun lien ni code d\'ensemble ne les porte, et ils ne sont pas gardés si tu rouvres ou reprends ce test plus tard, car ces voies ramènent les questions telles que la banque les a distribuées. Imprime, copie ou télécharge cette copie avant de quitter cette page."))+\'</p>\'', count=1)  # exam edit hint
rep('    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editBtn">Edit the sheet</button>\':"")+\'<button type="button" id="wordBtn" class="sec">\'+L9("Download Word file","Télécharger le fichier Word")+\'</button>\'+(window.__LOCAL_COURSE?"":\'<button type="button" id="copyDocsBtn" class="sec">\'+L9("Copy for Google Docs","Copier pour Google Docs")+\'</button>\')+\'<button type="button" id="printBtn" class="sec">\'+L9("Print / save the sheet","Imprimer / enregistrer la feuille")+\'</button></div>\'',
    '    +\'<div class="row">\'+(TEACHER?\'<button type="button" id="editBtn">\'+ T9("Edit the sheet","Modifier la feuille")+\'</button>\':"")+\'<button type="button" id="wordBtn" class="sec">\'+T9("Download Word file","Télécharger le fichier Word")+\'</button>\'+(window.__LOCAL_COURSE?"":\'<button type="button" id="copyDocsBtn" class="sec">\'+T9("Copy for Google Docs","Copier pour Google Docs")+\'</button>\')+\'<button type="button" id="printBtn" class="sec">\'+T9("Print / save the sheet","Imprimer / enregistrer la feuille")+\'</button></div>\'', count=1)  # sheet document buttons
rep('    +\'<p class="hint" id="editHint" hidden>\'+(window.__LOCAL_COURSE?L9("Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints and what goes into the Word file. These typed changes belong to this copy only: they do not change the bank files, and they are not kept if you save the sheet to the folder or reopen it later, because saving keeps the questions as the bank dealt them. Print or download this copy before saving or leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.","La modification est activée : clique sur n\'importe quel texte de la feuille ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas les fichiers de banque, et ils ne sont pas gardés si tu enregistres la feuille dans le dossier ou si tu la rouvres plus tard, car l\'enregistrement garde les questions telles que la banque les a distribuées. Imprime ou télécharge cette copie avant d\'enregistrer ou de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si tu as besoin d\'autres nombres dans l\'une d\'elles, régénère la feuille à la place."):L9("Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints, what copies, and what goes into the Word file. These typed changes belong to this copy only: they do not change the question bank, no set link or code carries them, and they are not kept if you reopen this sheet later, because that brings back the questions as the bank dealt them. Print, copy or download this copy before leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.","La modification est activée : clique sur n\'importe quel texte de la feuille ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime, ce qui se copie, et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas la banque de questions, aucun lien ni code d\'ensemble ne les porte, et ils ne sont pas gardés si tu rouvres cette feuille plus tard, car cette voie ramène les questions telles que la banque les a distribuées. Imprime, copie ou télécharge cette copie avant de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si tu as besoin d\'autres nombres dans l\'une d\'elles, régénère la feuille à la place."))+\'</p>\'',
    '    +\'<p class="hint" id="editHint" hidden>\'+(window.__LOCAL_COURSE?T9("Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints and what goes into the Word file. These typed changes belong to this copy only: they do not change the bank files, and they are not kept if you save the sheet to the folder or reopen it later, because saving keeps the questions as the bank dealt them. Print or download this copy before saving or leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.","La modification est activée : clique sur n\'importe quel texte de la feuille ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas les fichiers de banque, et ils ne sont pas gardés si tu enregistres la feuille dans le dossier ou si tu la rouvres plus tard, car l\'enregistrement garde les questions telles que la banque les a distribuées. Imprime ou télécharge cette copie avant d\'enregistrer ou de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si tu as besoin d\'autres nombres dans l\'une d\'elles, régénère la feuille à la place."):T9("Editing is on: click any text in the sheet below and type to change it, or delete a question you do not want. Drag the bar at the bottom of an answer box to make that box taller or shorter. What you see is what prints, what copies, and what goes into the Word file. These typed changes belong to this copy only: they do not change the question bank, no set link or code carries them, and they are not kept if you reopen this sheet later, because that brings back the questions as the bank dealt them. Print, copy or download this copy before leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, regenerate the sheet instead.","La modification est activée : clique sur n\'importe quel texte de la feuille ci-dessous et tape pour le changer, ou supprime une question que tu ne veux pas. Glisse la barre au bas d\'une case de réponse pour rendre cette case plus haute ou plus courte. Ce que tu vois est ce qui s\'imprime, ce qui se copie, et ce qui va dans le fichier Word. Ces changements tapés appartiennent à cette copie seulement : ils ne changent pas la banque de questions, aucun lien ni code d\'ensemble ne les porte, et ils ne sont pas gardés si tu rouvres cette feuille plus tard, car cette voie ramène les questions telles que la banque les a distribuées. Imprime, copie ou télécharge cette copie avant de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si tu as besoin d\'autres nombres dans l\'une d\'elles, régénère la feuille à la place."))+\'</p>\'', count=1)  # sheet edit hint
rep('$("editExamBtn").textContent=window.__LOCAL_COURSE?"Edit the assessment":"Edit the exam";',
    '$("editExamBtn").textContent=window.__LOCAL_COURSE?T9("Edit the assessment","Modifier l\'évaluation"):T9("Edit the exam","Modifier l\'examen");', count=1)
rep('$("editBtn").textContent="Edit the sheet";',
    '$("editBtn").textContent=T9("Edit the sheet","Modifier la feuille");', count=1)
rep('.textContent="Done editing";',
    '.textContent=T9("Done editing","Terminer la modification");', count=2)  # Done editing, both editors
rep('  $("session").innerHTML=\'<div class="card"><p>\'+(window.__LOCAL_COURSE?L9("Your assessment sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print.","Ta feuille d\'évaluation est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):(FR9?("Ta feuille de pratique est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):("Your practice sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print.")))+\'</p>\'',
    '  $("session").innerHTML=\'<div class="card"><p>\'+(window.__LOCAL_COURSE?T9("Your assessment sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print.","Ta feuille d\'évaluation est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):(FR9?("Ta feuille de pratique est prête ("+res.items.length+" questions"+(s.wantKey?", avec le corrigé sur ses propres pages à la fin":"")+"). Elle est montrée ci-dessous, exactement comme elle s\'imprimera."):("Your practice sheet is ready ("+res.items.length+" questions"+(s.wantKey?", with the answer key on its own pages at the end":"")+"). It is shown below, exactly as it will print.")))+\'</p>\'', count=1)  # sheet ready line, local branch
rep('  var html=\'<div class="card\'+(checkMode==="end"?" endmode":"")+\'"><h2>\'+L9("Online practice","Pratique en ligne")+\'</h2>\'+(pkOnlyActive()?"":refPanelsHtml(onlineEffUnits||s.units))+(onlineNote?\'<p class="thinNote">\'+onlineNote+\'</p>\':(res.thin?\'<p class="thinNote">\'+L9("Heads up: the question bank is still thin for this selection, so this set repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette série répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n\'y a pas encore assez de questions différentes pour la remplir.")+\'</p>\':""))+\'<p class="scoreline" id="score"></p><p class="setctl"><button type="button" id="againBtnTop">\'+L9("New set of questions","Nouvelle série de questions")+\'</button> <button type="button" class="alt" id="shareSetBtnTop">\'+L9("Share this set","Partager cet ensemble")+\'</button></p><div class="sharebox" id="shareBoxTop"><div id="shareOutTop"></div><p id="shareStatTop"></p></div>\';',
    '  var html=\'<div class="card\'+(checkMode==="end"?" endmode":"")+\'"><h2>\'+T9("Online practice","Pratique en ligne")+\'</h2>\'+(pkOnlyActive()?"":refPanelsHtml(onlineEffUnits||s.units))+(onlineNote?\'<p class="thinNote">\'+onlineNote+\'</p>\':(res.thin?\'<p class="thinNote">\'+T9("Heads up: the question bank is still thin for this selection, so this set repeats practice on the same question shape (with new numbers) because there are not yet enough different questions to fill it.","Attention : la banque de questions est encore mince pour cette sélection, alors cette série répète la pratique sur la même forme de question (avec de nouveaux nombres), car il n\'y a pas encore assez de questions différentes pour la remplir.")+\'</p>\':""))+\'<p class="scoreline" id="score"></p><p class="setctl"><button type="button" id="againBtnTop">\'+T9("New set of questions","Nouvelle série de questions")+\'</button> <button type="button" class="alt" id="shareSetBtnTop">\'+T9("Share this set","Partager cet ensemble")+\'</button></p><div class="sharebox" id="shareBoxTop"><div id="shareOutTop"></div><p id="shareStatTop"></p></div>\';', count=1)  # sheet thin note
rep('    +(window.__LOCAL_COURSE?tLocalExamNoticeHtml(lv):((T&&T.edited)?\'<p class="thinNote">You edited this paper: it now has \'+lv.sr+\' selected-response marks and \'+lv.cr+\' constructed-response marks, \'+lv.total+\' marks in total. The paper, the answer key and the totals all follow the edited set.</p>\':((examState.testScope?ex.short:(ex.short||examShortNow(ex)))?\'<p class="thinNote">\'+(examState.testScope?testShortLine(ex):L9("Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.","Attention : la banque n\'a pas encore pu remplir toutes les places de l\'examen pour cette sélection, alors cette copie est plus courte que le plan complet."))+\'</p>\':"")))',
    '    +(window.__LOCAL_COURSE?tLocalExamNoticeHtml(lv):((T&&T.edited)?\'<p class="thinNote">\'+T9("You edited this paper: it now has "+lv.sr+" selected-response marks and "+lv.cr+" constructed-response marks, "+lv.total+" marks in total. The paper, the answer key and the totals all follow the edited set.","Vous avez modifié cette copie : elle compte maintenant "+lv.sr+" points de réponses choisies et "+lv.cr+" points de réponses construites, "+lv.total+" points au total. La copie, le corrigé et les totaux suivent tous l\'ensemble modifié.")+\'</p>\':((examState.testScope?ex.short:(ex.short||examShortNow(ex)))?\'<p class="thinNote">\'+(examState.testScope?testShortLine(ex):T9("Heads up: the bank could not fill every exam slot for this selection yet, so this paper runs short of the full blueprint.","Attention : la banque n\'a pas encore pu remplir toutes les places de l\'examen pour cette sélection, alors cette copie est plus courte que le plan complet."))+\'</p>\':"")))', count=1)  # exam edited notice
rep('\'<div class="sheetPrev" id="sheetPrev">\'+paper',
    '\'<div class="sheetPrev" id="sheetPrev" lang="\'+(FR9?"fr":"en")+\'">\'+paper', count=1)  # paper lang
rep('\'<div class="sheetPrev" id="sheetPrev">\'+html',
    '\'<div class="sheetPrev" id="sheetPrev" lang="\'+(FR9?"fr":"en")+\'">\'+html', count=1)  # paper lang
rep('+" - CDLI Assessment Builder")',
    '+" - "+T9("CDLI Assessment Builder","Créateur d\'évaluations du CDLI"))', count=1)  # tab title, tRestoreTitle
rep("'Show all workings in the space provided.'",
    'L9("Show all workings in the space provided.","Montre tout ton travail dans l\'espace fourni.")', count=1)  # sheet workings default
rep("'Show all workings on your own paper.'",
    'L9("Show all workings on your own paper.","Montre tout ton travail sur ton propre papier.")', count=1)
rep("+ex.crL3Win[0]+' to '+ex.crL3Win[1]",
    '+ex.crL3Win[0]+L9(" to "," à ")+ex.crL3Win[1]', count=1)  # specs Level 3 window
rep('aria-label="Diagram: parallel lines AB and CD with diagonals crossing at E, forming two triangles">',
    'aria-label="\'+ L9("Diagram: parallel lines AB and CD with diagonals crossing at E, forming two triangles","Figure : les droites parallèles AB et CD avec des diagonales qui se croisent en E, formant deux triangles")+\'">', count=1)  # shell figure aria-label
rep('aria-label="Triangle diagram">',
    'aria-label="\'+ L9("Triangle diagram","Figure de triangle")+\'">', count=1)  # shell figure aria-label
rep('aria-label="Two triangles sharing a diagonal">',
    'aria-label="\'+ L9("Two triangles sharing a diagonal","Deux triangles qui partagent une diagonale")+\'">', count=1)  # shell figure aria-label
rep('aria-label="Parallel lines cut by a transversal">',
    'aria-label="\'+ L9("Parallel lines cut by a transversal","Des droites parallèles coupées par une sécante")+\'">', count=1)  # shell figure aria-label
rep('aria-label="Normal distribution curve">',
    'aria-label="\'+ L9("Normal distribution curve","Courbe de distribution normale")+\'">', count=1)  # shell figure aria-label
rep('aria-label="Polygon with \'+n+\' sides">',
    'aria-label="\'+ L9("Polygon with "+n+" sides","Polygone à "+n+" côtés")+\'">', count=1)  # shell figure aria-label
rep('var BS_QUIZ_FILE="quiz_d2l_"+(window.__COURSE?window.__COURSE.storagePrefix.toUpperCase():"APP")+"BS.xml",BS_QUIZ_TITLE=window.__LOCAL_COURSE?(((window.__COURSE&&window.__COURSE.shortName)||"Course")+": Assessment"):((window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps")+": Practice Set"),BS_APP_NAME=window.__LOCAL_COURSE?"CDLI Assessment Builder":(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps");',
    'var BS_QUIZ_FILE="quiz_d2l_"+(window.__COURSE?window.__COURSE.storagePrefix.toUpperCase():"APP")+"BS.xml",BS_QUIZ_TITLE=window.__LOCAL_COURSE?(((window.__COURSE&&window.__COURSE.shortName)||"Course")+L9(": Assessment"," : Évaluation")):((window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps")+L9(": Practice Set"," : Ensemble de pratique")),BS_APP_NAME=window.__LOCAL_COURSE?L9("CDLI Assessment Builder","Créateur d\'évaluations du CDLI"):(window.__COURSE?((window.__COURSE.appName)||(window.__COURSE.shortName+" Review")):"Review Apps");', count=1)  # quiz title and builder name in the package
rep('return m?m[1]:"Diagram";',
    'return m?m[1]:L9("Diagram","Figure");', count=1)  # diagram alt fallback
rep('"<p>Correct.</p>"',
    '"<p>"+L9("Correct.","Exact.")+"</p>"', count=1)
rep('"Not quite. The correct answer is: "',
    'L9("Not quite. The correct answer is: ","Pas tout à fait. La bonne réponse est : ")', count=1)
rep('    var exp=q.answers&&q.answers.length?(\'<p>Expected answer: <b>\'+xesc(q.answers[0])+\'</b>\'+(q.answers.length>1?(" (also accepted: "+q.answers.slice(1).map(xesc).join(", ")+")"):"")+\'</p>\'):"";',
    '    var exp=q.answers&&q.answers.length?(\'<p>\'+ L9("Expected answer: ","Réponse attendue : ")+\'<b>\'+xesc(q.answers[0])+\'</b>\'+(q.answers.length>1?(L9(" (also accepted: "," (aussi acceptées : ")+q.answers.slice(1).map(xesc).join(", ")+")"):"")+\'</p>\'):"";', count=1)  # package expected answer
rep("      ?'&lt;p&gt;This quiz carries an assessment built in the '+BS_APP_NAME+' app exactly as composed: each question pool holds the one question shown on the paper, so every learner sees the same questions. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;'",
    "      ?L9('&lt;p&gt;This quiz carries an assessment built in the '+BS_APP_NAME+' app exactly as composed: each question pool holds the one question shown on the paper, so every learner sees the same questions. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;','&lt;p&gt;Ce questionnaire contient une évaluation composée dans l\\'application '+BS_APP_NAME+' exactement comme elle a été composée : chaque groupe de questions contient la seule question montrée sur la copie, alors chaque élève voit les mêmes questions. La solution détaillée de chaque question est enregistrée comme rétroaction de cette question.&lt;/p&gt;')", count=1)  # local quiz description, exact questions
rep("      :'&lt;p&gt;This quiz carries an assessment built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of up to '+nVars+' variants of the same question, so learners can see different numbers for the same task; a question with only a few versions contributes as many as it has. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;')",
    "      :L9('&lt;p&gt;This quiz carries an assessment built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of up to '+nVars+' variants of the same question, so learners can see different numbers for the same task; a question with only a few versions contributes as many as it has. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;','&lt;p&gt;Ce questionnaire contient une évaluation composée dans l\\'application '+BS_APP_NAME+'. Chaque question est tirée au hasard dans un groupe d\\'au plus '+nVars+' variantes de la même question, alors les élèves peuvent voir des nombres différents pour la même tâche; une question qui n\\'a que quelques versions en fournit autant qu\\'elle en a. La solution détaillée de chaque question est enregistrée comme rétroaction de cette question.&lt;/p&gt;'))", count=1)  # local quiz description, variants
rep("    :'&lt;p&gt;This quiz mirrors a practice set built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of '+nVars+' variants of the same question, so learners can see different numbers for the same task. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;';",
    "    :L9('&lt;p&gt;This quiz mirrors a practice set built in the '+BS_APP_NAME+' app. Each question is drawn at random from a pool of '+nVars+' variants of the same question, so learners can see different numbers for the same task. The worked solution for every question is stored as that question\\'s feedback.&lt;/p&gt;','&lt;p&gt;Ce questionnaire reprend un ensemble de pratique composé dans l\\'application '+BS_APP_NAME+'. Chaque question est tirée au hasard dans un groupe de '+nVars+' variantes de la même question, alors les élèves peuvent voir des nombres différents pour la même tâche. La solution détaillée de chaque question est enregistrée comme rétroaction de cette question.&lt;/p&gt;');", count=1)  # hosted quiz description
rep('function exportStampTitle(d){var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];var h=d.getHours(),ap=h<12?"AM":"PM";h=h%12;if(h===0)h=12;var m=d.getMinutes();return M[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear()+", "+h+":"+(m<10?"0":"")+m+" "+ap;}',
    'function exportStampTitle(d){var m=d.getMinutes(),mm=(m<10?"0":"")+m;if(FR9){var MF=["janv.","févr.","mars","avr.","mai","juin","juill.","août","sept.","oct.","nov.","déc."];return d.getDate()+" "+MF[d.getMonth()]+" "+d.getFullYear()+", "+d.getHours()+" h "+mm;}var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];var h=d.getHours(),ap=h<12?"AM":"PM";h=h%12;if(h===0)h=12;return M[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear()+", "+h+":"+mm+" "+ap;}', count=1)  # quiz title stamp, bank language, 24 h in French
rep('function exportBrightspace(items,statusEl,nVars){\n  var now=new Date();BS_DL_STAMP=exportStampTitle(now);\n  /* An explicit count (the local panels) wins, clamped 1 to 20;\n     with none, the hosted online selector reads as it always has. */\n  var sel=$("bsVarSel"),n=(typeof nVars==="number")?tBsClamp(nVars):(sel?(+sel.value||10):10);\n  if(statusEl)statusEl.textContent="Building the Brightspace package...";\n  buildBrightspacePackage(items,n,bsRasterizeBrowser).then(function(res){\n    downloadBlob((window.__COURSE?window.__COURSE.shortName:"Course")+" for Brightspace - "+exportStampFile(now)+".zip",new Blob([res.bytes],{type:"application/zip"}));\n    var st=res.stats,t="Brightspace package downloaded: one quiz with "+st.pools+" question pools and "+st.variants+" variants. Import it with Course Admin, Import/Export/Copy Components, Import Components.";\n    if(st.figures)t+=" "+st.figures+" diagram"+(st.figures===1?"":"s")+" included as image files.";\n    if(st.figInline)t+=" "+st.figInline+" diagram"+(st.figInline===1?"":"s")+" could not be converted to an image and were embedded as drawings instead.";\n    if(st.degraded)t+=" "+st.degraded+" math segment"+(st.degraded===1?"":"s")+" could not be converted to MathML and were left as plain text.";\n    if(st.numToLA)t+=" "+st.numToLA+" numeric question"+(st.numToLA===1?"":"s")+" had a non-numeric answer and became written-response instead.";\n    if(window.__LOCAL_COURSE&&st.shortPools)t+=" "+st.shortPools+" question pool"+(st.shortPools===1?"":"s")+" had fewer than "+n+" versions available and contributed as many as "+(st.shortPools===1?"it has":"they have")+" (question"+(st.shortPools===1?" ":"s ")+st.shortList.join(", ")+").";\n    if(statusEl)statusEl.textContent=t;\n  },function(e){if(statusEl)statusEl.textContent="The Brightspace export did not finish: "+e.message;});\n}\n',
    'function exportBrightspace(items,statusEl,nVars){\n  var now=new Date();BS_DL_STAMP=exportStampTitle(now);\n  /* An explicit count (the local panels) wins, clamped 1 to 20;\n     with none, the hosted online selector reads as it always has.\n     The status line is chrome (Dec 10, 2026): whole sentences in\n     the teacher\'s language, counts and plurals inside each, while\n     the file name and everything in the package stay in the\n     bank\'s language. The import path keeps Brightspace\'s English\n     menu names inside the French sentence and says the menus may\n     differ: inventing French Brightspace labels we have not seen\n     would send a teacher hunting for words that are not there. */\n  var sel=$("bsVarSel"),n=(typeof nVars==="number")?tBsClamp(nVars):(sel?(+sel.value||10):10);\n  if(statusEl)statusEl.textContent=T9("Building the Brightspace package...","Préparation de l\'ensemble Brightspace...");\n  buildBrightspacePackage(items,n,bsRasterizeBrowser).then(function(res){\n    downloadBlob((window.__COURSE?window.__COURSE.shortName:"Course")+L9(" for Brightspace - "," pour Brightspace - ")+exportStampFile(now)+".zip",new Blob([res.bytes],{type:"application/zip"}));\n    var st=res.stats;\n    var t=T9("Brightspace package downloaded: one quiz with "+st.pools+" question pools and "+st.variants+" variants. Import it with Course Admin, Import/Export/Copy Components, Import Components.",\n      "Ensemble Brightspace téléchargé : un questionnaire avec "+st.pools+" groupes de questions et "+st.variants+" variantes. Importez-le par Course Admin, Import/Export/Copy Components, Import Components (les noms de menus peuvent différer si votre Brightspace est en français).");\n    if(st.figures)t+=" "+T9(st.figures+" diagram"+(st.figures===1?"":"s")+" included as image files.",\n      st.figures+" figure"+(st.figures===1?" incluse":"s incluses")+" comme fichiers image.");\n    if(st.figInline)t+=" "+T9(st.figInline+" diagram"+(st.figInline===1?"":"s")+" could not be converted to an image and were embedded as drawings instead.",\n      st.figInline+" figure"+(st.figInline===1?" n\'a":"s n\'ont")+" pas pu être convertie"+(st.figInline===1?"":"s")+" en image et "+(st.figInline===1?"a":"ont")+" été intégrée"+(st.figInline===1?"":"s")+" comme dessin à la place.");\n    if(st.degraded)t+=" "+T9(st.degraded+" math segment"+(st.degraded===1?"":"s")+" could not be converted to MathML and were left as plain text.",\n      st.degraded+" segment"+(st.degraded===1?"":"s")+" de mathématiques "+(st.degraded===1?"n\'a":"n\'ont")+" pas pu être converti"+(st.degraded===1?"":"s")+" en MathML et "+(st.degraded===1?"est resté":"sont restés")+" en texte simple.");\n    if(st.numToLA)t+=" "+T9(st.numToLA+" numeric question"+(st.numToLA===1?"":"s")+" had a non-numeric answer and became written-response instead.",\n      st.numToLA+" question"+(st.numToLA===1?" numérique avait":"s numériques avaient")+" une réponse non numérique et "+(st.numToLA===1?"est devenue une question":"sont devenues des questions")+" à réponse écrite à la place.");\n    if(window.__LOCAL_COURSE&&st.shortPools)t+=" "+T9(st.shortPools+" question pool"+(st.shortPools===1?"":"s")+" had fewer than "+n+" versions available and contributed as many as "+(st.shortPools===1?"it has":"they have")+" (question"+(st.shortPools===1?" ":"s ")+st.shortList.join(", ")+").",\n      st.shortPools+" groupe"+(st.shortPools===1?"":"s")+" de questions "+(st.shortPools===1?"avait":"avaient")+" moins de "+n+" versions disponibles et en "+(st.shortPools===1?"a fourni autant qu\'il en a":"ont fourni autant qu\'ils en ont")+" (question"+(st.shortPools===1?" ":"s ")+st.shortList.join(", ")+").");\n    if(statusEl)statusEl.textContent=t;\n  },function(e){if(statusEl)statusEl.textContent=T9("The Brightspace export did not finish: ","L\'exportation Brightspace ne s\'est pas terminée : ")+e.message;});\n}\n', count=1)  # export status whole sentences; English unchanged
rep('"This set has no multiple choice questions to export."',
    'T9("This set has no multiple choice questions to export.","Cet ensemble n\'a aucune question à choix multiple à exporter.")', count=2)
rep('"The export did not finish: "',
    'T9("The export did not finish: ","L\'exportation ne s\'est pas terminée : ")', count=1)
rep('tCodeTeacherBar();\nresumeBootCheck();',
    '/* The builder language toggle (Jason, Dec 10, 2026), local\n   course pages only, beside All courses, labelled in the other\n   language. It reloads through the Advanced tools carry exactly:\n   __saveSpot captures the set on screen (questions, marks, order,\n   the registry stamp, the dealt counts, and the typed-on preview\n   when there is one) and the scroll spot, and the address carries\n   the builder settings, teacher as it stands, nostart, local, and\n   the registry code when the page was opened under one. The paper\n   does not change language: it is the bank\'s. What does not\n   survive, plainly: a Check this bank report (it is a run, not a\n   document; run it again), status lines, and an open picker. If\n   typed edits exist but the preview would not fit session\n   storage, the toggle asks before going rather than eating them\n   silently. */\nwindow.__tUiLangAddress=function(){\n  var u=settingsToURL();\n  var lreg=new URLSearchParams(window.__QPAYLOAD||location.search).get("lreg");\n  return u+(u.indexOf("?")>=0?"&":"?")+"teacher="+(TEACHER?"1":"0")+"&nostart=1&local=1"+(lreg?("&lreg="+encodeURIComponent(lreg)):"");\n};\n(function(){\n  if(!window.__LOCAL_COURSE)return;\n  var row=document.querySelector(".allcourses");\n  if(!row||document.getElementById("uiLangBtn"))return;\n  var b=document.createElement("button");\n  b.type="button";b.className="alt";b.id="uiLangBtn";b.style.marginLeft="14px";\n  b.textContent=window.__UIFR?"English":"Français";\n  b.addEventListener("click",function(){\n    __saveSpot();\n    if(typeof T!=="undefined"&&T&&T.textEdited){\n      var carried=null;\n      try{carried=JSON.parse(sessionStorage.getItem("advSet")||"null");}catch(e){}\n      if(!carried||!carried.previewHtml){\n        if(!window.confirm(T9("The text you typed directly on this paper is too large to carry across a language switch, so switching would lose those typed changes. The questions themselves carry across. Switch anyway?",\n          "Le texte que vous avez tapé directement sur cette copie est trop gros pour traverser un changement de langue, alors changer de langue perdrait ces changements tapés. Les questions elles-mêmes traversent. Changer quand même ?")))return;\n      }\n    }\n    try{window.localStorage.setItem("app-lang-v1",window.__UIFR?"en":"fr");}catch(e){}\n    location.href=window.__tUiLangAddress();\n  });\n  row.appendChild(b);\n})();\ntCodeTeacherBar();\nresumeBootCheck();', count=1)  # language toggle

# ---------- typed edits reminder at Done (Dec 10, 2026) ----------
# Jason: "If there are any on-screen edits, another warning when
# they're done editing might be ok." Snapshot detection, because
# textEdited is set on entering edit mode whether anything changed
# or not. Both editors (exam/assessment and sheet, hosted and local
# share them), no save-time block.
rep("function setHandles(root){",
    '/* A reminder when typed editing ends (Jason, Dec 10, 2026: "If\n   there are any on-screen edits, another warning when they\'re done\n   editing might be ok"). The edit hint already warns before typing;\n   this one speaks at Done editing, only when the copy actually\n   changed. Detection is a snapshot of the preview taken as editing\n   opens, compared as it closes, so typing, deleting a question and\n   dragging an answer box taller (an explicit style height) all\n   count, and merely opening and closing the editor does not. The\n   standing textEdited flag cannot do this: it is set on entering\n   edit mode, edits or not. Not a block and not at save time: one\n   dismissible note, replaced rather than stacked if a later editing\n   session changes the copy again, and silent when a session changes\n   nothing. Chrome, so T9: the paper stays in the bank\'s language,\n   the reminder follows the teacher. */\nfunction tEditSnapshot(prev){if(prev)prev._editBefore=prev.innerHTML;}\nfunction tEditDoneWarn(prev){\n  if(!prev||prev._editBefore==null)return;\n  var changed=prev.innerHTML!==prev._editBefore;\n  prev._editBefore=null;\n  if(!changed)return;\n  var old=document.getElementById("editDoneWarn");if(old)old.remove();\n  var w=document.createElement("p");\n  w.className="thinNote";w.id="editDoneWarn";w.setAttribute("role","status");\n  w.textContent=window.__LOCAL_COURSE\n    ?T9("You changed this copy directly on screen. Those typed changes are in this copy only: they do not change the bank files, and saving or reopening brings back the questions as the bank dealt them. Print or download this copy before saving or leaving this page.",\n        "Vous avez changé cette copie directement à l\'écran. Ces changements tapés sont dans cette copie seulement : ils ne changent pas les fichiers de banque, et enregistrer ou rouvrir ramène les questions telles que la banque les a distribuées. Imprimez ou téléchargez cette copie avant d\'enregistrer ou de quitter cette page.")\n    :T9("You changed this copy directly on screen. Those typed changes are in this copy only: they do not change the question bank, and no set link, code, reopening or resume carries them. Print, copy or download this copy before leaving this page.",\n        "Vous avez changé cette copie directement à l\'écran. Ces changements tapés sont dans cette copie seulement : ils ne changent pas la banque de questions, et aucun lien, code, réouverture ou reprise ne les porte. Imprimez, copiez ou téléchargez cette copie avant de quitter cette page.");\n  var b=document.createElement("button");\n  b.type="button";b.className="alt";b.style.marginLeft="10px";\n  b.textContent=T9("Dismiss","Masquer");\n  b.addEventListener("click",function(){w.remove();});\n  w.appendChild(b);\n  var hint=document.getElementById("editHint");\n  if(hint&&hint.parentNode)hint.parentNode.insertBefore(w,hint.nextSibling);\n  else if(prev.parentNode)prev.parentNode.insertBefore(w,prev);\n}\n' + "function setHandles(root){", count=1)  # snapshot, compare, one dismissible note
rep('$("editHint").hidden=true;}\n    else{prev.setAttribute("contenteditable","true");prev.classList.add("editing");$("editExamBtn").textContent=T9("Done editing","Terminer la modification");$("editHint").hidden=false;setHandles(prev);prev.focus();',
    '$("editHint").hidden=true;tEditDoneWarn(prev);}\n    else{prev.setAttribute("contenteditable","true");prev.classList.add("editing");$("editExamBtn").textContent=T9("Done editing","Terminer la modification");$("editHint").hidden=false;setHandles(prev);tEditSnapshot(prev);prev.focus();', count=1)  # exam and assessment editor
rep('$("editHint").hidden=true;}\n    else{prev.setAttribute("contenteditable","true");prev.classList.add("editing");$("editBtn").textContent=T9("Done editing","Terminer la modification");$("editHint").hidden=false;setHandles(prev);prev.focus();',
    '$("editHint").hidden=true;tEditDoneWarn(prev);}\n    else{prev.setAttribute("contenteditable","true");prev.classList.add("editing");$("editBtn").textContent=T9("Done editing","Terminer la modification");$("editHint").hidden=false;setHandles(prev);tEditSnapshot(prev);prev.focus();', count=1)  # sheet editor

# ---------- specifications footer with the key (Dec 10, 2026) ----------
# Decision-sheet item 26, approved by Jason in the Pile B batch:
# the table of specifications already rides with the answer key
# (item 33), but the hosted student paper still ended with the
# blueprint sentence and its Level 3 total. One rule everywhere:
# a student paper carries only its own Section A, Section B and
# total marks, exactly as the local paper already did. The hosted
# blueprint sentence, unedited and edited forms, moves to the
# answer key directly before the table. The edited form gains the
# French it never had on the student paper. Local keys gain no
# blueprint claim: a teacher's counts are not a table of
# specifications. Word and Google Docs copy the same paper and key
# strings, so they follow; Brightspace exports questions only.
rep('  paper+=\'<p style="font-size:.85rem;color:#555;">\'+(window.__LOCAL_COURSE?L9("Section A: "+lv.sr+" marks. Section B: "+lv.cr+" marks. Total: "+lv.total+" marks.","Section A : "+lv.sr+" points. Section B : "+lv.cr+" points. Total : "+lv.total+" points."):((T&&T.edited)?("This paper was edited from the blueprint: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks."):(FR9?("Construit selon les tableaux de spécifications 2026-2027, aussi fidèlement que la banque de questions le permet : réponses choisies "+lv.sr+" points, réponses construites "+lv.cr+" points, dont le niveau 3 vaut "+lv.l3+" points."):("Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks."))))+\'</p>\';',
    '  paper+=\'<p style="font-size:.85rem;color:#555;">\'+L9("Section A: "+lv.sr+" marks. Section B: "+lv.cr+" marks. Total: "+lv.total+" marks.","Section A : "+lv.sr+" points. Section B : "+lv.cr+" points. Total : "+lv.total+" points.")+\'</p>\';', count=1)  # student paper: its own totals only, hosted and local
rep('  key+=specsTableHtml(ex);\n',
    '  if(!window.__LOCAL_COURSE)key+=\'<p style="font-size:.85rem;color:#555;">\'+((T&&T.edited)?L9("This paper was edited from the blueprint: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks.","Cette copie a été modifiée à partir du plan : réponses choisies "+lv.sr+" points, réponses construites "+lv.cr+" points, dont le niveau 3 vaut "+lv.l3+" points."):L9("Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response "+lv.sr+" marks, constructed response "+lv.cr+" marks, of which Level 3 carries "+lv.l3+" marks.","Construit selon les tableaux de spécifications 2026-2027, aussi fidèlement que la banque de questions le permet : réponses choisies "+lv.sr+" points, réponses construites "+lv.cr+" points, dont le niveau 3 vaut "+lv.l3+" points."))+\'</p>\';' + '\n  key+=specsTableHtml(ex);\n', count=1)  # blueprint sentence with the table, on the key

# ---------- figkit: the shell diagram kit (Dec 10, 2026) ----------
# snippets/figkit.js.txt (figSVG envelope, figEsc, figText and the
# line/arrow/rect/dot/circle/poly/arc/dimension primitives, plus
# whatever builders later promotion stages add inside its markers)
# is injected into the helper block, just before the curriculum map,
# so index.html and local.html carry it byte for byte and every bank
# (hosted or local teacher) can call it. The same block is synced
# into play.html at the end of this build: the player loads bank
# files against its own copy of the helper block, so a kit that lived
# only in the shell would break every figure there. The other pages
# need no copy: host.html deals through index.html in a hidden frame,
# and game, sort, cycle, custom and studymate load no bank file.
_figkit = (ROOT / "snippets" / "figkit.js.txt").read_text(encoding="utf-8").rstrip("\n")
if _figkit.count("figkit BEGIN") != 1 or _figkit.count("figkit END") != 1:
    raise SystemExit("FIGKIT: snippet markers missing or doubled")
# Stage 2A (Dec 10, 2026): the promoted math builders ride in a
# sibling snippet, snippets/figmath.js.txt, injected right after the
# kit and synced into play.html with it as one span, so a builder
# landed once is callable from every page that loads a bank. Later
# stages add their own sibling the same way and widen the span.
_figmath = (ROOT / "snippets" / "figmath.js.txt").read_text(encoding="utf-8").rstrip("\n")
if _figmath.count("figmath BEGIN") != 1 or _figmath.count("figmath END") != 1:
    raise SystemExit("FIGMATH: snippet markers missing or doubled")
_figkit = _figkit + "\n\n" + _figmath
# Stage 3 (Dec 10, 2026): the promoted science builders ride in a
# third sibling, snippets/figscience.js.txt, the same way and in the
# same synced span (data and physics graphs, condensed and Lewis
# structures, potential energy, collinear vectors, free body with a
# true diagonal, food chain and web, circuits, junior bars and line,
# heating curve, galvanic cell, spring, Bohr levels).
_figscience = (ROOT / "snippets" / "figscience.js.txt").read_text(encoding="utf-8").rstrip("\n")
if _figscience.count("figscience BEGIN") != 1 or _figscience.count("figscience END") != 1:
    raise SystemExit("FIGSCIENCE: snippet markers missing or doubled")
_figkit = _figkit + "\n\n" + _figscience

# triSVG learns o.rot (stage 2A): the math-2201 bank triRotSVG folded
# into the shell builder instead of copied beside it. triSVG itself
# lives in the chassis source, so the fold is this one-line patch,
# applied to the built shell here and to play.html in the sync below
# (its helper copy carries the same triSVG body). Rotation happens
# on the layout points before _fit, exactly as triRotSVG did, so a
# rotated call emits the bank bytes; o.ext is drawn from the fitted
# points and so keeps working after rotation, which triRotSVG never
# supported. No o.rot, no rotation call at all, so every unrotated
# figure is untouched. _rotPts is in figmath.
_TRI_OLD = "  var pts=triLayout(a,b,c),W=330,H=215;\n  var T=_fit(pts,W,H,42),P=pts.map(T);"
_TRI_NEW = ("  var pts=triLayout(a,b,c),W=330,H=215;\n"
            "  if(o.rot)pts=_rotPts(pts,o.rot); /* o.rot degrees, stage 2A: triRotSVG folded in; see build-shell.py */\n"
            "  var T=_fit(pts,W,H,42),P=pts.map(T);")
def _patch_tri_rot(text, where):
    if text.count(_TRI_NEW) == 1:
        return text
    if text.count(_TRI_OLD) != 1:
        raise SystemExit(f"FIGMATH: triSVG layout line not found exactly once in {where}")
    return text.replace(_TRI_OLD, _TRI_NEW, 1)
html = _patch_tri_rot(html, "the built shell")

# twoTriSVG becomes a wrapper (stage 2B): the math-2201 chain builder
# is promoted into figmath as chainedTrianglesSVG, with null-able
# angle slots, and twoTriSVG lives there as its old labelling. The
# chassis body has to go or two function declarations would compete
# in one script block and the winner would be an accident of order.
# Anchored on the signature and the transversalSVG that follows it in
# both the chassis and play.html's helper copy (their bodies differ
# only in the aria language); loud if neither the body nor the
# removal note is found exactly once.
_TWOTRI_NOTE = "/* twoTriSVG: chassis body removed in stage 2B; the wrapper on chainedTrianglesSVG is in figmath below. See build-shell.py. */\n"
_TWOTRI_RE = re.compile(
    r"function twoTriSVG\(AB,BC,angB,AC,CD,AD,angDAC,angD\)\{.*?\n\}\n"
    r"(?=function transversalSVG\()", re.S)
def _drop_two_tri(text, where):
    if text.count(_TWOTRI_NOTE) == 1 and not _TWOTRI_RE.search(text):
        return text
    hits = _TWOTRI_RE.findall(text)
    if len(hits) != 1:
        raise SystemExit(f"FIGMATH: chassis twoTriSVG body not found exactly once in {where} ({len(hits)})")
    return _TWOTRI_RE.sub(lambda m: _TWOTRI_NOTE, text, count=1)
html = _drop_two_tri(html, "the built shell")

# transversalSVG rebuilt honest (stage 2C): the chassis body drew one
# fixed 42.5 degree wedge whatever number was printed, interior
# positions only, and always parallel marks plus a parallel aria,
# including on the deals where a decision question's key was no
# (fig-honesty-A fault 3, fig-honesty-B leaks 8 and 9). The general
# builder lives in figmath (stated angle, eight positions, marks off
# unless parallel is stated, second line tilted from the dealt
# numbers), so the chassis body goes the way twoTriSVG's did, for
# the same one-declaration reason. Anchored on the signature and the
# polySVG that follows it in both the chassis and play.html's helper
# copy; loud if neither the body nor the removal note is found
# exactly once. Runs after _drop_two_tri, whose anchor is this
# signature.
_TRANSV_NOTE = "/* transversalSVG: chassis body removed in stage 2C; the honest general builder is in figmath below. See build-shell.py. */\n"
_TRANSV_RE = re.compile(
    r"function transversalSVG\(givenPos,givenText,askPos,askText\)\{.*?\n\}\n"
    r"(?=function polySVG\()", re.S)
def _drop_transversal(text, where):
    if text.count(_TRANSV_NOTE) == 1 and not _TRANSV_RE.search(text):
        return text
    hits = _TRANSV_RE.findall(text)
    if len(hits) != 1:
        raise SystemExit(f"FIGMATH: chassis transversalSVG body not found exactly once in {where} ({len(hits)})")
    return _TRANSV_RE.sub(lambda m: _TRANSV_NOTE, text, count=1)
html = _drop_transversal(html, "the built shell")
_map_anchor = "/* ============ curriculum map (from the active course configuration) ============ */"
if html.count(_map_anchor) != 1:
    raise SystemExit("FIGKIT: curriculum map anchor not found exactly once in the built shell")
html = html.replace(_map_anchor, _figkit + "\n\n" + _map_anchor, 1)

# ---------- editor pass: the opened code, and the free text lock
# (Jason, Dec 11, 2026, Parts 1 and 2) ----------
# Part 1 lives in snippets/printcode.js.txt (tOpenedPrintHere, the
# ocode the teacher link carries, and tCodeChangeNoteHtml); here
# the sheet and exam sessions render its one on-screen line beside
# the teacher panel, outside the paper string, so print, PDF,
# Word and the Google Docs copy never carry the old code.
rep('    +tExamPanelHtml()\n', '    +tExamPanelHtml()+tCodeChangeNoteHtml()\n', count=1)  # code change note, exam, on screen only
rep('    +tSheetPanelHtml()\n', '    +tSheetPanelHtml()+tCodeChangeNoteHtml()\n', count=1)  # code change note, sheet, on screen only
# Part 2: the free text lock gets the right trigger and an exit.
# Until now, entering the editor set textEdited and paused the
# whole panel before any keystroke, and nothing in the session
# unlocked it: a teacher who opened the editor to look, or typed
# one word and thought better of it, lost the question controls,
# the links and the Brightspace download until a re-deal or a
# reload threw the curation away too. Now the panel pauses while
# typing is in progress (so a question control can never
# overwrite in-progress typing), Done editing compares the copy
# against the clean render it started from, and only a copy that
# really carries typed changes stays locked. The paused note
# carries the exit: discard what was typed, re-render from the
# set state, curation intact. Links and Brightspace stay paused
# with the controls rather than going live with a warning: they
# would not destroy the typed edits, but they would silently
# produce a set or a quiz that is not the copy on screen, and a
# predictable pause with a named exit beats a live button whose
# output quietly differs from what the teacher is looking at.
# The wording is Jason's Dec 11 ruling at the point of action:
# type edits only after every other change, and typed edits
# change only the documents made from this copy, named accurately
# per surface (Copy for Google Docs exists hosted only; the
# hosted sheet has no Brightspace download to name; local saving
# keeps the questions as the bank dealt them). Chrome, so T9.
def _editor_line(marker, also, new, label):
    global html
    lines = html.split('\n')
    hits = [i for i, l in enumerate(lines) if marker in l and also in l]
    if len(hits) != 1:
        raise SystemExit(f"EDITOR PASS: {label} line found {len(hits)} times, not once")
    lines[hits[0]] = new
    html = '\n'.join(lines)
_editor_line('Changes update the assessment', 'answer key and the totals',
             '   +tPanelIntroHtml("exam")', 'exam panel intro')
_editor_line('Changes update the sheet and its answer key', 'free text editor (Edit the sheet)',
             '   +tPanelIntroHtml("sheet")', 'sheet panel intro')
_editor_line('id="tPanelNote"', 'Free text editing is on for this paper',
             '   +\'<p class="hint" id="tPanelNote" hidden></p>\'', 'exam paused note seat')
_editor_line('id="tPanelNote"', 'Free text editing is on for this sheet',
             '   +\'<p class="hint" id="tPanelNote" hidden></p>\'', 'sheet paused note seat')
_editor_line('id="editHint"', 'Section B answer box',
             '    +tEditHintHtml("exam")', 'exam edit hint')
_editor_line('id="editHint"', 'typeset expressions are rendered',
             '    +tEditHintHtml("sheet")', 'sheet edit hint')
_editor_machinery = r'''/* ---- the free text lock: right trigger, and an exit (Dec 11, 2026) ----
   Three states, one panel. Typing in progress: the panel is
   paused so no question control can re-render the paper out from
   under the teacher's typing, and the note says exactly that.
   Done editing with nothing changed: the panel comes straight
   back, each control to the disabled state it was rendered with
   (a spent New numbers button stays spent), because the pause
   records what it found. Done editing with typed changes: the
   panel stays paused, links and Brightspace with it, because
   they work from the questions themselves and would leave the
   typed changes out without saying so, and the note carries the
   exit. Detection is the clean render: the first time the editor
   opens on a preview that carries no typed changes, the preview
   as rendered is kept on the element itself, so a re-render
   after a question change starts a fresh baseline on its fresh
   element, typing a change and typing it back out again reads
   as unchanged, and a dragged answer box (an explicit style
   height) reads as a change. A preview restored with typed
   changes already on it (the Advanced tools carry) has no clean
   baseline to compare against, so it stays locked until the
   discard, which is the honest answer there. textEdited follows
   the typing live as well as at Done, and tTypedPresent answers
   for the carries (the Advanced tools switch, the builder
   language toggle) even mid-typing, so moving pages can never
   quietly eat typed work the old on-entry flag used to protect. */
function tPanelControls(p){
  var out=Array.prototype.slice.call(p.querySelectorAll("button"));
  if(window.__LOCAL_COURSE)out=out.concat(Array.prototype.slice.call(p.querySelectorAll("select,input")));
  return out.filter(function(b){return b.id!=="tDiscardTypedBtn";});
}
function tPanelPausedWhat(panelId){
  /* What is paused, named for the panel actually on screen: the
     hosted sheet has no Brightspace download, and local panels
     have no set links. */
  if(window.__LOCAL_COURSE)return {en:"the question controls and the Brightspace download",fr:"les contrôles des questions et le téléchargement Brightspace"};
  if(panelId==="tSheetPanel")return {en:"the question controls and the set links",fr:"les contrôles des questions et les liens d'ensemble"};
  return {en:"the question controls, the set links and the Brightspace download",fr:"les contrôles des questions, les liens d'ensemble et le téléchargement Brightspace"};
}
function tTypedDocs(){
  return window.__LOCAL_COURSE
    ?{en:"Print or PDF and the Word file",fr:"L'impression ou le PDF et le fichier Word"}
    :{en:"Print or PDF, the Word file, and Copy for Google Docs",fr:"L'impression ou le PDF, le fichier Word et Copier pour Google Docs"};
}
function tPanelPause(panelId,state){
  var p=$(panelId);if(!p)return;
  tPanelControls(p).forEach(function(b){
    if(b._tPauseWas===undefined)b._tPauseWas=!!b.disabled;
    b.disabled=true;
  });
  var n=$("tPanelNote");if(!n)return;
  n.hidden=false;n.innerHTML="";
  if(state==="typing"){
    n.textContent=T9("The question controls are paused while you type, so nothing here can overwrite your typing. If you change nothing, Done editing brings them straight back.",
      "Les contrôles des questions sont en pause pendant que vous tapez, alors rien ici ne peut écraser ce que vous tapez. Si vous ne changez rien, Terminer la modification les ramène tout de suite.");
    return;
  }
  var what=tPanelPausedWhat(panelId),docs=tTypedDocs();
  n.textContent=T9("You typed changes directly on this copy, so "+what.en+" are paused: they work from the questions themselves, so they would leave your typed changes out. "+docs.en+" use this copy exactly as shown. ",
    "Vous avez tapé des changements directement sur cette copie, alors "+what.fr+" sont en pause : ils travaillent à partir des questions elles-mêmes, alors ils laisseraient vos changements tapés de côté. "+docs.fr+" utilisent cette copie exactement comme elle est montrée. ");
  var b=document.createElement("button");
  b.type="button";b.className="alt";b.id="tDiscardTypedBtn";
  b.textContent=T9("Discard what I typed and unlock the question controls","Abandonner ce que j'ai tapé et déverrouiller les contrôles des questions");
  b.addEventListener("click",function(){tDiscardTyped();});
  n.appendChild(b);
}
function tPanelUnpause(panelId){
  var p=$(panelId);if(!p)return;
  tPanelControls(p).forEach(function(b){
    if(b._tPauseWas!==undefined){b.disabled=b._tPauseWas;delete b._tPauseWas;}
  });
  var n=$("tPanelNote");if(n){n.hidden=true;n.innerHTML="";}
}
function tDiscardTyped(){
  if(!T||(T.view!=="exam"&&T.view!=="sheet"))return;
  if(typeof window.confirm==="function"&&!window.confirm(T9(
    "Discard everything you typed directly on this copy? The questions, their order, and every change you made with the question controls stay exactly as they are.",
    "Abandonner tout ce que vous avez tapé directement sur cette copie ? Les questions, leur ordre et tous les changements que vous avez faits avec les contrôles des questions restent exactement comme ils sont.")))return;
  T.textEdited=false;
  if(T.view==="exam")renderExam();else renderSheet();
}
function tTypedPresent(){
  var prev=document.getElementById("sheetPrev");
  if(prev&&prev._cleanHtml!=null)return prev.innerHTML!==prev._cleanHtml;
  if(prev&&prev._editBefore!=null&&prev.innerHTML!==prev._editBefore)return true;
  return !!(typeof T!=="undefined"&&T&&T.textEdited);
}
function tEditBegin(prev,view){
  if(!T||T.view!==view||!prev)return;
  if(prev._cleanHtml==null&&!T.textEdited)prev._cleanHtml=prev.innerHTML;
  if(!prev._tEditWired){
    prev._tEditWired=true;
    prev.addEventListener("input",function(){
      if(T&&prev._cleanHtml!=null)T.textEdited=prev.innerHTML!==prev._cleanHtml;
    });
  }
  tPanelPause(view==="exam"?"tExamPanel":"tSheetPanel","typing");
}
function tEditDone(prev){
  if(!prev)return;
  var changed=prev._editBefore!=null&&prev.innerHTML!==prev._editBefore;
  prev._editBefore=null;
  if(T&&(T.view==="exam"||T.view==="sheet")){
    if(prev._cleanHtml!=null)T.textEdited=prev.innerHTML!==prev._cleanHtml;
    else if(changed)T.textEdited=true;
    var pid=T.view==="exam"?"tExamPanel":"tSheetPanel";
    if(T.textEdited)tPanelPause(pid,"typed");
    else{
      tPanelUnpause(pid);
      var w=document.getElementById("editDoneWarn");if(w)w.remove();
    }
  }
  if(changed&&(!T||T.textEdited))tEditDoneWarn(prev,true);
}
function tPanelIntroHtml(view){
  var t;
  if(view==="exam"&&window.__LOCAL_COURSE)t=T9(
    "Changes update the assessment, the answer key and the totals at once. Make every change here first, and type edits last: opening Edit the assessment pauses nothing, but as soon as typed changes exist, these question controls and the Brightspace download pause, because they work from the questions themselves and would leave your typed changes out. The paused note can discard what you typed and unlock them again. Print or PDF and Word below always use the assessment exactly as shown.",
    "Les changements mettent à jour l'évaluation, le corrigé et les totaux en même temps. Faites d'abord tous les changements ici, et tapez vos modifications en dernier : ouvrir Modifier l'évaluation ne met rien en pause, mais dès qu'il existe des changements tapés, ces contrôles des questions et le téléchargement Brightspace se mettent en pause, car ils travaillent à partir des questions elles-mêmes et laisseraient vos changements tapés de côté. La note de pause peut abandonner ce que vous avez tapé et les déverrouiller. L'impression ou le PDF et le fichier Word ci-dessous utilisent toujours l'évaluation exactement comme elle est montrée.");
  else if(view==="exam")t=T9(
    "Changes update the paper, the answer key and the totals at once. Make every change here first, and type edits last: opening Edit the exam pauses nothing, but as soon as typed changes exist, these question controls, the set links and the Brightspace download pause, because they work from the questions themselves and would leave your typed changes out. The paused note can discard what you typed and unlock them again. Print or PDF, Word and Copy for Google Docs below always use the paper exactly as shown.",
    "Les changements mettent à jour la copie, le corrigé et les totaux en même temps. Faites d'abord tous les changements ici, et tapez vos modifications en dernier : ouvrir Modifier l'examen ne met rien en pause, mais dès qu'il existe des changements tapés, ces contrôles des questions, les liens d'ensemble et le téléchargement Brightspace se mettent en pause, car ils travaillent à partir des questions elles-mêmes et laisseraient vos changements tapés de côté. La note de pause peut abandonner ce que vous avez tapé et les déverrouiller. L'impression ou le PDF, le fichier Word et Copier pour Google Docs ci-dessous utilisent toujours la copie exactement comme elle est montrée.");
  else if(window.__LOCAL_COURSE)t=T9(
    "Changes update the sheet and its answer key at once. Make every change here first, and type edits last: opening Edit the sheet pauses nothing, but as soon as typed changes exist, these question controls and the Brightspace download pause, because they work from the questions themselves and would leave your typed changes out. The paused note can discard what you typed and unlock them again. Print or PDF and Word below always use the sheet exactly as shown.",
    "Les changements mettent à jour la feuille et son corrigé en même temps. Faites d'abord tous les changements ici, et tapez vos modifications en dernier : ouvrir Modifier la feuille ne met rien en pause, mais dès qu'il existe des changements tapés, ces contrôles des questions et le téléchargement Brightspace se mettent en pause, car ils travaillent à partir des questions elles-mêmes et laisseraient vos changements tapés de côté. La note de pause peut abandonner ce que vous avez tapé et les déverrouiller. L'impression ou le PDF et le fichier Word ci-dessous utilisent toujours la feuille exactement comme elle est montrée.");
  else t=T9(
    "Changes update the sheet and its answer key at once. Make every change here first, and type edits last: opening Edit the sheet pauses nothing, but as soon as typed changes exist, these question controls and the set links pause, because they work from the questions themselves and would leave your typed changes out. The paused note can discard what you typed and unlock them again. Print or PDF, Word and Copy for Google Docs below always use the sheet exactly as shown.",
    "Les changements mettent à jour la feuille et son corrigé en même temps. Faites d'abord tous les changements ici, et tapez vos modifications en dernier : ouvrir Modifier la feuille ne met rien en pause, mais dès qu'il existe des changements tapés, ces contrôles des questions et les liens d'ensemble se mettent en pause, car ils travaillent à partir des questions elles-mêmes et laisseraient vos changements tapés de côté. La note de pause peut abandonner ce que vous avez tapé et les déverrouiller. L'impression ou le PDF, le fichier Word et Copier pour Google Docs ci-dessous utilisent toujours la feuille exactement comme elle est montrée.");
  return '<p class="hint">'+t+'</p>';
}
function tEditHintHtml(view){
  var t;
  if(view==="exam"&&window.__LOCAL_COURSE)t=T9(
    "Editing is on. Type your edits only after you have made every other change. Typed edits change only the documents you make from this copy: print or PDF, and the Word file. They never go into the Brightspace download or a saved, reopened or resumed assessment, and they do not change the bank files, because saving keeps the questions as the bank dealt them. While you type, the question controls are paused so nothing can overwrite your typing. If you change nothing, Done editing brings them straight back. Click any text below and type, delete a question you do not want, or drag the bar at the bottom of a Section B answer box to make that box taller or shorter. Print or download this copy before saving or leaving this page.",
    "La modification est activée. Tapez vos modifications seulement après avoir fait tous les autres changements. Les modifications tapées changent seulement les documents que vous faites à partir de cette copie : l'impression ou le PDF, et le fichier Word. Elles ne vont jamais dans le téléchargement Brightspace ni dans une évaluation enregistrée, rouverte ou reprise, et elles ne changent pas les fichiers de banque, car l'enregistrement garde les questions telles que la banque les a distribuées. Pendant que vous tapez, les contrôles des questions sont en pause, alors rien ne peut écraser ce que vous tapez. Si vous ne changez rien, Terminer la modification les ramène tout de suite. Cliquez sur n'importe quel texte ci-dessous et tapez, supprimez une question que vous ne voulez pas, ou glissez la barre au bas d'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Imprimez ou téléchargez cette copie avant d'enregistrer ou de quitter cette page.");
  else if(view==="exam")t=T9(
    "Editing is on. Type your edits only after you have made every other change. Typed edits change only the documents you make from this copy: print or PDF, the Word file, and Copy for Google Docs. They never go into set codes, links, the Brightspace download, or a reopened or resumed set, and they do not change the question bank. While you type, the question controls are paused so nothing can overwrite your typing. If you change nothing, Done editing brings them straight back. Click any text below and type, delete a question you do not want, or drag the bar at the bottom of a Section B answer box to make that box taller or shorter. Print, copy or download this copy before leaving this page.",
    "La modification est activée. Tapez vos modifications seulement après avoir fait tous les autres changements. Les modifications tapées changent seulement les documents que vous faites à partir de cette copie : l'impression ou le PDF, le fichier Word et Copier pour Google Docs. Elles ne vont jamais dans les codes d'ensemble, les liens, le téléchargement Brightspace, ni dans un ensemble rouvert ou repris, et elles ne changent pas la banque de questions. Pendant que vous tapez, les contrôles des questions sont en pause, alors rien ne peut écraser ce que vous tapez. Si vous ne changez rien, Terminer la modification les ramène tout de suite. Cliquez sur n'importe quel texte ci-dessous et tapez, supprimez une question que vous ne voulez pas, ou glissez la barre au bas d'une case de réponse de la section B pour rendre cette case plus haute ou plus courte. Imprimez, copiez ou téléchargez cette copie avant de quitter cette page.");
  else if(window.__LOCAL_COURSE)t=T9(
    "Editing is on. Type your edits only after you have made every other change. Typed edits change only the documents you make from this copy: print or PDF, and the Word file. They never go into the Brightspace download or a saved or reopened sheet, and they do not change the bank files, because saving keeps the questions as the bank dealt them. While you type, the question controls are paused so nothing can overwrite your typing. If you change nothing, Done editing brings them straight back. Click any text below and type, delete a question you do not want, or drag the bar at the bottom of an answer box to make that box taller or shorter. Print or download this copy before saving or leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, use the question controls instead, before typing.",
    "La modification est activée. Tapez vos modifications seulement après avoir fait tous les autres changements. Les modifications tapées changent seulement les documents que vous faites à partir de cette copie : l'impression ou le PDF, et le fichier Word. Elles ne vont jamais dans le téléchargement Brightspace ni dans une feuille enregistrée ou rouverte, et elles ne changent pas les fichiers de banque, car l'enregistrement garde les questions telles que la banque les a distribuées. Pendant que vous tapez, les contrôles des questions sont en pause, alors rien ne peut écraser ce que vous tapez. Si vous ne changez rien, Terminer la modification les ramène tout de suite. Cliquez sur n'importe quel texte ci-dessous et tapez, supprimez une question que vous ne voulez pas, ou glissez la barre au bas d'une case de réponse pour rendre cette case plus haute ou plus courte. Imprimez ou téléchargez cette copie avant d'enregistrer ou de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si vous avez besoin d'autres nombres dans l'une d'elles, utilisez les contrôles des questions à la place, avant de taper.");
  else t=T9(
    "Editing is on. Type your edits only after you have made every other change. Typed edits change only the documents you make from this copy: print or PDF, the Word file, and Copy for Google Docs. They never go into set codes, links, or a reopened sheet, and they do not change the question bank. While you type, the question controls are paused so nothing can overwrite your typing. If you change nothing, Done editing brings them straight back. Click any text below and type, delete a question you do not want, or drag the bar at the bottom of an answer box to make that box taller or shorter. Print, copy or download this copy before leaving this page. Most math is regular text and can be changed directly; typeset expressions are rendered, so if you need different numbers in one of those, use the question controls instead, before typing.",
    "La modification est activée. Tapez vos modifications seulement après avoir fait tous les autres changements. Les modifications tapées changent seulement les documents que vous faites à partir de cette copie : l'impression ou le PDF, le fichier Word et Copier pour Google Docs. Elles ne vont jamais dans les codes d'ensemble, les liens, ni dans une feuille rouverte, et elles ne changent pas la banque de questions. Pendant que vous tapez, les contrôles des questions sont en pause, alors rien ne peut écraser ce que vous tapez. Si vous ne changez rien, Terminer la modification les ramène tout de suite. Cliquez sur n'importe quel texte ci-dessous et tapez, supprimez une question que vous ne voulez pas, ou glissez la barre au bas d'une case de réponse pour rendre cette case plus haute ou plus courte. Imprimez, copiez ou téléchargez cette copie avant de quitter cette page. La plupart des mathématiques sont du texte ordinaire et peuvent être changées directement; les expressions composées sont rendues, alors si vous avez besoin d'autres nombres dans l'une d'elles, utilisez les contrôles des questions à la place, avant de taper.");
  return '<p class="hint" id="editHint" hidden>'+t+'</p>';
}
'''
rep('function tPanelPause(panelId){\n  var p=$(panelId);if(!p)return;\n  Array.prototype.forEach.call(p.querySelectorAll("button"),function(b){b.disabled=true;});\n  if(window.__LOCAL_COURSE)Array.prototype.forEach.call(p.querySelectorAll("select,input"),function(b){b.disabled=true;});\n  var n=$("tPanelNote");if(n)n.hidden=false;\n}\n',
    _editor_machinery, count=1)  # the lock machinery where the old pause sat
# The editors: entry pauses for the typing only, Done decides.
rep('if(T&&T.view==="exam"){T.textEdited=true;tPanelPause("tExamPanel");}',
    'tEditBegin(prev,"exam");', count=1)  # exam editor entry
rep('if(T&&T.view==="sheet"){T.textEdited=true;tPanelPause("tSheetPanel");}',
    'tEditBegin(prev,"sheet");', count=1)  # sheet editor entry
rep('tEditDoneWarn(prev);}', 'tEditDone(prev);}', count=2)  # both editors close through the comparison
# The Dec 10 reminder keeps its words and its one-note manners; the
# comparison that feeds it now lives in tEditDone, which also knows
# whether the copy still carries typed changes at all.
rep('function tEditDoneWarn(prev){\n  if(!prev||prev._editBefore==null)return;\n  var changed=prev.innerHTML!==prev._editBefore;\n  prev._editBefore=null;\n  if(!changed)return;\n',
    'function tEditDoneWarn(prev,changed){\n  if(!prev||!changed)return;\n', count=1)  # reminder fed by tEditDone
# The builder language toggle asks the copy, not the flag, so typed
# work still in progress is protected exactly as it was when the
# flag was set on entry.
rep('    if(typeof T!=="undefined"&&T&&T.textEdited){\n',
    '    if(typeof T!=="undefined"&&T&&(typeof tTypedPresent==="function"?tTypedPresent():T.textEdited)){\n', count=1)  # language toggle: typed present, not merely flagged

# ---------- editor pass Part 3: the Word page-break standard, and
# the set code block's wrapping (Jason, Dec 11, 2026) ----------
# Print (PDF) has carried the standard all along, in five CSS rules:
# .pq and .solp break-inside avoid, .mcAnswerBlock the same, h1/h2
# break-after avoid, and .keybreak page-break-before always. The
# Word walker carried none of it (measured on a baseline export,
# Dec 11: zero keepNext, keepLines, cantSplit, widowControl or
# pageBreakBefore in document.xml), so Word split a question from
# its answer box at whatever page end it reached, and the codebox,
# a float on paper, stacked full width at the top left with the QR
# code orphaned above the logo and title. The walker now knows the
# preview's roles and says the same things in Word's own properties.
# Same standard, not same pages: Word reflows in its own fonts and
# margins, and a block taller than a page still splits, at a seam
# chosen here rather than wherever Word gives up. No new
# user-visible strings: every word in the code block is read back
# out of the preview, so both languages and any typed edits ride.
_word_machinery = r'''/* ---- Word page breaks: the print standard in Word's properties
   (Dec 11, 2026) ----
   The print CSS is the standard and this mirrors it role by role:
   a question (.pq) and a worked solution (.solp) are kept together
   (keepLines on their paragraphs, keepNext from each block to the
   next, widow control), the Section A answer block the same, a
   heading is never left at a page foot and its intro lines are
   chained to the first question, table, or answer block under it,
   every table row is cantSplit with a real header row repeated,
   a small table (the answer record, the specifications) is kept
   whole, and the answer key starts on its own page by
   pageBreakBefore on its first paragraph rather than an empty
   break paragraph, which could strand a blank page when the paper
   ended at a page foot. Widow control is also the document
   default, for every paragraph no role claims.
   Heights are estimated from the emitted XML, never measured on
   screen, so the export decides the same way in every browser:
   a working box and an image know their own height exactly, text
   is lines of about ninety characters at the paragraph's size,
   and DOCX_PAGE_IN leaves headroom under the 9.5 inches a page
   holds between these margins, because an estimate that is a
   little wrong should choose a seam, not promise a fit. A region
   that cannot fit a page is not chained whole anyway, which is
   what makes Word leave half-page gaps and then break where it
   pleases: a question keeps its stem, figure and choices together
   and seams before a working box too tall to join them, a long
   worked solution keeps its answer line with the working under it
   and a figure with the line that introduces it, and anything
   else seams into page-sized chunks. A single paragraph taller
   than about six inches drops keepLines for widow control alone,
   and a working box taller than a page is drawn as equal bordered
   segments, since one exact-height paragraph that tall cannot
   split in Word at all. */
var DOCX_PAGE_IN=9.0;
function docxParaKeep(xml,p){
  /* Set or clear the keep properties on one paragraph, merged with
     whatever it already carries and emitted in schema order
     (keepNext, keepLines, pageBreakBefore, widowControl, then the
     rest of the paragraph properties as they stood). A field left
     out of p keeps its current answer, so marking is idempotent
     and a later, wider role can re-decide an earlier one. */
  if(xml.indexOf("<w:p/>")===0)xml="<w:p></w:p>"+xml.slice(6);
  if(xml.indexOf("<w:p>")!==0)return xml;
  var m=/^<w:p><w:pPr>([\s\S]*?)<\/w:pPr>/.exec(xml);
  var old=m?m[1]:"";
  var have={next:old.indexOf("<w:keepNext/>")>=0,lines:old.indexOf("<w:keepLines/>")>=0,
            brk:old.indexOf("<w:pageBreakBefore/>")>=0,widow:old.indexOf("<w:widowControl/>")>=0};
  ["next","lines","brk","widow"].forEach(function(k){if(p[k]!=null)have[k]=!!p[k];});
  var ppr=(have.next?"<w:keepNext/>":"")+(have.lines?"<w:keepLines/>":"")
         +(have.brk?"<w:pageBreakBefore/>":"")+(have.widow?"<w:widowControl/>":"")
         +old.replace(/<w:(?:keepNext|keepLines|pageBreakBefore|widowControl)\/>/g,"");
  return "<w:p>"+(ppr?"<w:pPr>"+ppr+"</w:pPr>":"")+xml.slice(m?m[0].length:5);
}
function docxXmlText(xml){
  var s="",re=/<w:t[^>]*>([^<]*)<\/w:t>|<m:t[^>]*>([^<]*)<\/m:t>/g,m;
  while((m=re.exec(xml)))s+=(m[1]!=null?m[1]:m[2]);
  return s;
}
function docxIsWsBox(xml){return xml.indexOf("<w:pBdr>")>=0&&xml.indexOf('w:lineRule="exact"')>=0;}
function docxEstIn(xml,cpl){
  /* Estimated height in inches of one emitted block. An estimate
     with a job, not a layout engine: it only has to tell "fits a
     page together" from "needs a seam", with headroom. */
  cpl=cpl||90;
  if(xml.indexOf("<w:tbl>")===0){
    var rows=xml.match(/<w:tr>[\s\S]*?<\/w:tr>/g)||[],total=0;
    rows.forEach(function(row){
      var cells=row.match(/<w:tc>[\s\S]*?<\/w:tc>/g)||[row];
      var cellCpl=Math.max(14,Math.round(90/cells.length)-4),rh=0.30;
      cells.forEach(function(cell){
        var ch=0;
        (cell.match(/<w:p\/>|<w:p>[\s\S]*?<\/w:p>/g)||[]).forEach(function(p){ch+=docxEstIn(p,cellCpl);});
        if(ch>rh)rh=ch;
      });
      total+=rh;
    });
    return total+0.10;
  }
  var exact=/w:line="(\d+)" w:lineRule="exact"/.exec(xml);
  if(exact)return (+exact[1])/1440+0.08;
  var h=0,re=/<wp:extent cx="\d+" cy="(\d+)"/g,m,imgs=0;
  while((m=re.exec(xml))){h+=(+m[1])/914400;imgs++;}
  if(imgs)return h+0.14*imgs;
  var sz=22;
  (xml.match(/<w:sz w:val="(\d+)"/g)||[]).forEach(function(s){
    var v=+(/"(\d+)"/.exec(s)[1]);if(v>sz)sz=v;
  });
  var pt=sz/2,text=docxXmlText(xml);
  var lines=Math.max(1,Math.ceil(text.length/Math.max(12,cpl*11/pt)))
           +((xml.match(/<w:br\/>/g)||[]).length);
  var before=/<w:spacing[^>]*w:before="(\d+)"/.exec(xml);
  var after=/<w:spacing[^>]*w:after="(\d+)"/.exec(xml);
  h=lines*pt*1.22/72+((before?+before[1]:0)+(after?+after[1]:120))/1440;
  if(xml.indexOf("<m:oMathPara>")>=0)h=Math.max(h,0.42);
  return h;
}
function docxTableKeep(xml,mode){
  /* Word has no keep-this-table property: a table is kept by
     keepNext on the paragraphs in its cells, every row to hold it
     to what follows, every row but the last to hold it whole.
     Rows themselves are cantSplit where the table is built. */
  var rows=xml.match(/<w:tr>[\s\S]*?<\/w:tr>/g)||[],seen=0;
  return xml.replace(/<w:tr>[\s\S]*?<\/w:tr>/g,function(row){
    var ix=seen++;
    var next=mode==="next"||(mode==="together"&&ix<rows.length-1);
    return row.replace(/<w:p\/>|<w:p>[\s\S]*?<\/w:p>/g,function(p){
      return docxParaKeep(p,{next:next,lines:true,widow:true});
    });
  });
}
function docxTableWidths(tbl){
  /* Real column widths for every table (Dec 11, 2026). The ruled
     tables went out all-auto with no grid, which Word distributes
     and other readers collapse to the first column: the answer
     record showed one column of three and the specifications
     table its unit names alone, measured in a rendered sample.
     The widths are the preview's own, cell by cell, scaled only
     when the table is wider than the page; a table that was never
     laid out (no rectangles to read) shares the page evenly. The
     letter-blank answer grid keeps its own five fixed columns. */
  var rows=[];
  (function scan(n){
    nKids(n).forEach(function(c){
      var t=dTag(c);
      if(t==="TR")rows.push(nKids(c).filter(function(td){return dTag(td)==="TD"||dTag(td)==="TH";}));
      else if(t==="TBODY"||t==="THEAD"||t==="TFOOT")scan(c);
    });
  })(tbl);
  var cols=0;rows.forEach(function(r){if(r.length>cols)cols=r.length;});
  if(!cols)return [];
  var full=rows.filter(function(r){return r.length===cols;})[0]||[];
  var ws=full.map(function(td){
    try{var r=td.getBoundingClientRect?td.getBoundingClientRect():null;return r&&r.width>0?r.width*15:0;}
    catch(e){return 0;}
  });
  var total=ws.reduce(function(a,b){return a+b;},0);
  if(ws.length!==cols||ws.some(function(w){return !(w>0);}))
    return Array.apply(null,Array(cols)).map(function(){return Math.floor(10080/cols);});
  if(total>10080)ws=ws.map(function(w){return w*10080/total;});
  return ws.map(function(w){return Math.max(480,Math.round(w));});
}
function docxBlockKeep(xml,linkNext,keepTable){
  if(xml.indexOf("<w:tbl>")===0)
    return docxTableKeep(xml,linkNext?"next":(keepTable?"together":"none"));
  var lines=docxIsWsBox(xml)||xml.indexOf("<w:drawing>")>=0||docxEstIn(xml)<=6;
  return docxParaKeep(xml,{next:!!linkNext,lines:lines,widow:true});
}
function docxSeamChunks(hs,links){
  /* Seam wherever a chained chunk would outgrow a page, honouring
     seams already chosen (a working box's, above all). */
  var chunk=hs[0]||0,i;
  for(i=1;i<hs.length;i++){
    if(!links[i-1]){chunk=hs[i];continue;}
    if(chunk+hs[i]>DOCX_PAGE_IN){links[i-1]=false;chunk=hs[i];}
    else chunk+=hs[i];
  }
}
function docxKeepRegion(out,s,e,kind){
  if(e-s<1)return;
  var hs=[],total=0,i;
  for(i=s;i<e;i++){hs.push(docxEstIn(out[i]));total+=hs[hs.length-1];}
  var links=hs.slice(1).map(function(){return true;});
  if(total>DOCX_PAGE_IN){
    var wsAt=[];
    for(i=s;i<e;i++)if(docxIsWsBox(out[i]))wsAt.push(i-s);
    if(wsAt.length){
      /* The clean seam on a tall question is above the answer box:
         stem, figure and choices stay one piece, the box takes the
         next page whole, and no chain promises more than a page. */
      wsAt.forEach(function(ix){if(ix>0)links[ix-1]=false;});
      docxSeamChunks(hs,links);
    }else if(kind==="solp"){
      /* A worked solution longer than a page fills pages the way
         print lets it, with two promises kept: the answer line is
         never stranded from the working under it, and a figure is
         never stranded from the line that introduces it. */
      links=links.map(function(_,ix){
        return ix===0||out[s+ix+1].indexOf("<w:drawing>")>=0;
      });
    }else docxSeamChunks(hs,links);
  }
  for(i=s;i<e;i++)
    out[i]=docxBlockKeep(out[i],i<e-1&&links[i-s],total<=DOCX_PAGE_IN||hs[i-s]<=4.5);
}
function docxKeepChain(out,s,blockS,blockE,lastHead){
  /* A heading and the lines under it, chained to the first block
     they introduce: the whole title block when it fits with that
     block's first unseamed chunk, otherwise from the last heading
     (the title and instructions go free, the section heading
     still travels with its first question), and when even that
     cannot fit, no chain beyond the headings' own keepNext, so
     Word is never handed a promise taller than a page. */
  if(s<0||s>=blockS||blockS>=blockE)return;
  var chunk=0,i;
  for(i=blockS;i<blockE;i++){
    chunk+=docxEstIn(out[i]);
    if(out[i].indexOf("<w:keepNext/>")<0)break;
  }
  var from=-1;
  [s,lastHead].forEach(function(cand){
    if(from>=0||cand<s||cand>=blockS)return;
    var h=0;for(i=cand;i<blockS;i++)h+=docxEstIn(out[i]);
    if(h+chunk<=DOCX_PAGE_IN)from=cand;
  });
  if(from<0)return;
  for(i=from;i<blockS;i++)out[i]=docxBlockKeep(out[i],true,true);
}
/* ---- the set code block in Word: beside the title, as on paper
   (Dec 11, 2026) ----
   On paper the block floats at the top right, 54 mm wide with a
   46 mm QR code, and the logo, name line, title and scope wrap
   beside it. A floated text box is Word's literal equivalent and
   a poor one: awkward for a teacher to edit around, and readers
   disagree about its wrapping. A borderless two-column table is
   the robust version of the same layout: one cantSplit row, so
   the code can never be orphaned from the title it belongs to,
   the title block in the wide cell exactly as the walker emits it
   (typed edits included), the label, code, QR code and hint
   centred in the narrow one, and the instructions full width
   under the table, where the float would have let them run in any
   case. The QR code is drawn at 1.75 inches (44 mm, a shade under
   paper's 46) whatever size the screen happened to render it, with
   white cell around it for the quiet zone a scanner needs. Every
   word is read out of the preview's own block, so the French
   label and hint, and anything a teacher typed over them, ride
   unchanged; a block a teacher has added lines to keeps them,
   under the hint. A code block found anywhere but the head of the
   paper (a teacher moved it, or the title is gone) still exports
   as the same tidy block, right aligned on its own. */
var DOCX_CODE_TW=3020,DOCX_PAGE_TW=10080;
function docxNilBorders(){
  return "<w:tblBorders>"+["top","left","bottom","right","insideH","insideV"].map(function(e){
    return '<w:'+e+' w:val="nil" w:sz="0" w:space="0" w:color="auto"/>';
  }).join("")+"</w:tblBorders>";
}
function docxCenterPara(runs,spacing){
  return '<w:p><w:pPr><w:spacing '+spacing+'/><w:jc w:val="center"/></w:pPr>'+runs+"</w:p>";
}
function docxCodeCell(n,st){
  var label="",code="",hint="",qr=null,extras=[];
  nKids(n).forEach(function(c){
    if(c.nodeType!==1){if((c.nodeValue||"").trim())extras.push(c);return;}
    if(dHas(c,"codelabel"))label=dText(c).replace(/\s+/g," ").trim();
    else if(dHas(c,"code"))code=dText(c).replace(/\s+/g," ").trim();
    else if(dHas(c,"codehint"))hint=dText(c).replace(/\s+/g," ").trim();
    else{
      var img=dFind(c,function(e){return dTag(e)==="SVG"||dTag(e)==="IMG";});
      if(img&&!qr)qr=img;else extras.push(c);
    }
  });
  if(!qr)qr=dFind(n,function(e){return dTag(e)==="SVG"||dTag(e)==="IMG";});
  var paras=[];
  if(label)paras.push(docxCenterPara(wRun(label.toUpperCase(),{sz:18}),'w:before="0" w:after="40"'));
  if(code)paras.push(docxCenterPara(wRun(code,{b:true,sz:32}),'w:before="0" w:after="80"'));
  var m=qr&&st&&st.mediaByNode?st.mediaByNode.get(qr):null;
  if(m){
    m.cx=m.cy=1600200;   /* 1.75 inches square, whatever the screen rendered */
    paras.push(docxImagePara(m,st).replace("</w:pPr>",'<w:jc w:val="center"/></w:pPr>'));
  }else if(qr)fb(st,"qr-noimg");
  if(hint)paras.push(docxCenterPara(wRun(hint,{sz:17}),'w:before="80" w:after="0"'));
  if(extras.length){
    var sub=makeWalker(st);
    extras.forEach(function(c){sub.walk(c,{});});
    paras=paras.concat(sub.finish());
  }
  if(!paras.length)paras.push("<w:p/>");
  return paras.map(function(p,ix){
    return p.indexOf("<w:tbl>")===0?p:docxParaKeep(p,{next:ix<paras.length-1,lines:true,widow:true});
  }).join("");
}
function docxCodeTable(codeNode,headNodes,st){
  var right='<w:tc><w:tcPr><w:tcW w:w="'+DOCX_CODE_TW+'" w:type="dxa"/>'
    +'<w:tcMar><w:left w:w="40" w:type="dxa"/><w:right w:w="40" w:type="dxa"/></w:tcMar>'
    +'<w:vAlign w:val="top"/></w:tcPr>'+docxCodeCell(codeNode,st)+"</w:tc>";
  var cellMar='<w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/>'
    +'<w:bottom w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar>';
  if(!headNodes||!headNodes.length)
    return '<w:tbl><w:tblPr><w:tblW w:w="'+DOCX_CODE_TW+'" w:type="dxa"/><w:jc w:val="right"/>'
      +docxNilBorders()+'<w:tblLayout w:type="fixed"/>'+cellMar+"</w:tblPr>"
      +'<w:tblGrid><w:gridCol w:w="'+DOCX_CODE_TW+'"/></w:tblGrid>'
      +'<w:tr><w:trPr><w:cantSplit/></w:trPr>'+right+"</w:tr></w:tbl>";
  var sub=makeWalker(st);
  headNodes.forEach(function(n){sub.walk(n,{});});
  var left=sub.finish().join("")||"<w:p/>";
  var textTw=DOCX_PAGE_TW-DOCX_CODE_TW;
  return '<w:tbl><w:tblPr><w:tblW w:w="'+DOCX_PAGE_TW+'" w:type="dxa"/>'
    +docxNilBorders()+'<w:tblLayout w:type="fixed"/>'+cellMar+"</w:tblPr>"
    +'<w:tblGrid><w:gridCol w:w="'+textTw+'"/><w:gridCol w:w="'+DOCX_CODE_TW+'"/></w:tblGrid>'
    +'<w:tr><w:trPr><w:cantSplit/></w:trPr>'
    +'<w:tc><w:tcPr><w:tcW w:w="'+textTw+'" w:type="dxa"/>'
    +'<w:tcMar><w:right w:w="320" w:type="dxa"/></w:tcMar><w:vAlign w:val="top"/></w:tcPr>'
    +left+"</w:tc>"+right+"</w:tr></w:tbl>";
}
'''
rep('function makeWalker(st){\n', _word_machinery + 'function makeWalker(st){\n', count=1)  # the Word page-break and code-block machinery, ahead of the walker
# The walker's own seats: a pending heading chain, regions that
# mark themselves when they close, and rows that never split.
rep('  var qOpts=[],inKey=false,optIdx=0,pendLetter=null;\n',
    '  var qOpts=[],inKey=false,optIdx=0,pendLetter=null;\n'
    '  var headAt=-1,headLast=-1;   /* a heading chain waiting for the block it introduces */\n',
    count=1)  # heading chain state
rep('  function pushBlock(xml){flush();out.push(xml);}\n',
    '  function pushBlock(xml){flush();out.push(xml);}\n'
    '  function chainStart(){flush();if(headAt<0)headAt=out.length;}\n'
    '  function closeChain(bs,be){\n'
    '    if(headAt>=0)docxKeepChain(out,headAt,bs,be,headLast);\n'
    '    headAt=-1;headLast=-1;\n'
    '  }\n'
    '  function region(n,fmt,kind,before){\n'
    '    /* One kept role (.pq, .solp, the answer block): walk it as\n'
    '       always, then mark what it emitted, then chain whatever\n'
    '       heading was waiting to it. Headings inside the region\n'
    '       (the answer block carries its own) are the region\'s\n'
    '       business, never the next question\'s. */\n'
    '    flush();\n'
    '    var s=out.length,hs=headAt,hl=headLast;headAt=-1;headLast=-1;\n'
    '    if(before)before();\n'
    '    nKids(n).forEach(function(c){walk(c,fmt);});\n'
    '    flush();\n'
    '    docxKeepRegion(out,s,out.length,kind);\n'
    '    headAt=-1;headLast=-1;\n'
    '    if(hs>=0)docxKeepChain(out,hs,s,out.length,hl);\n'
    '  }\n',
    count=1)  # chain and region helpers
# Display mathematics: schema order in the paragraph properties,
# so the keep properties land ahead of a well-formed rest.
rep("return '<w:p><w:pPr><w:jc w:val=\"center\"/><w:spacing w:before=\"80\" w:after=\"80\"/></w:pPr>",
    "return '<w:p><w:pPr><w:spacing w:before=\"80\" w:after=\"80\"/><w:jc w:val=\"center\"/></w:pPr>",
    count=1)  # math paragraph property order
# Table rows: cantSplit everywhere, and a header row (the
# specifications table's thead, any row of th cells) repeated on
# every page the table reaches.
rep('    function doRow(tr){\n', '    function doRow(tr,head){\n', count=1)  # row header flag
rep('      if(cells)rowsXml+="<w:tr>"+cells+"</w:tr>";\n',
    '      if(cells)rowsXml+="<w:tr><w:trPr><w:cantSplit/>"+(head?"<w:tblHeader/>":"")+"</w:trPr>"+cells+"</w:tr>";\n',
    count=1)  # cantSplit and repeated header rows
rep('''    (function scan(n){
      nKids(n).forEach(function(c){
        var t=dTag(c);
        if(t==="TR")doRow(c);
        else if(t==="TBODY"||t==="THEAD"||t==="TFOOT")scan(c);
      });
    })(tbl);
''',
    '''    (function scan(n,head){
      nKids(n).forEach(function(c){
        var t=dTag(c);
        if(t==="TR")doRow(c,head||nKids(c).some(function(td){return dTag(td)==="TH";}));
        else if(t==="THEAD")scan(c,true);
        else if(t==="TBODY"||t==="TFOOT")scan(c,false);
      });
    })(tbl,false);
''', count=1)  # thead rows are header rows
# And real column widths, the preview's own: an all-auto table
# with no grid collapses to its first column in some readers,
# which the answer record and the specifications table both did
# in the Dec 11 sample render.
rep('  function tableXml(tbl){\n    var rowsXml="";\n',
    '  function tableXml(tbl){\n    var rowsXml="",_tws=docxTableWidths(tbl);\n',
    count=1)  # measured table widths
rep('''      var cells="";
      nKids(tr).forEach(function(td){
        var t=dTag(td);
        if(t!=="TD"&&t!=="TH")return;
        var inner=cellXml(td);
        if(!inner)inner="<w:p/>";
        cells+='<w:tc><w:tcPr>'+(dHas(tbl,"mcAnsGrid")?'<w:tcW w:w="1800" w:type="dxa"/>':'<w:tcW w:w="0" w:type="auto"/>')+'</w:tcPr>'+inner+"</w:tc>";
      });
''',
    '''      var cells="",_ci=0;
      nKids(tr).forEach(function(td){
        var t=dTag(td);
        if(t!=="TD"&&t!=="TH")return;
        var inner=cellXml(td);
        if(!inner)inner="<w:p/>";
        var _w=dHas(tbl,"mcAnsGrid")?1800:(_tws[_ci]||1200);_ci++;
        cells+='<w:tc><w:tcPr><w:tcW w:w="'+_w+'" w:type="dxa"/></w:tcPr>'+inner+"</w:tc>";
      });
''', count=1)  # cell widths from the preview
rep('''    return '<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>'+_bdr+'</w:tblPr>'+rowsXml+"</w:tbl>";
''',
    '''    var _tw=_tws.reduce(function(a,b){return a+b;},0)||10080;
    return '<w:tbl><w:tblPr><w:tblW w:w="'+_tw+'" w:type="dxa"/>'+_bdr+'<w:tblLayout w:type="autofit"/></w:tblPr><w:tblGrid>'+_tws.map(function(w){return '<w:gridCol w:w="'+w+'"/>';}).join("")+'</w:tblGrid>'+rowsXml+"</w:tbl>";
''', count=1)  # a grid every reader can honour
# A working box taller than a page becomes equal bordered
# segments: one exact-height paragraph that tall cannot split in
# Word, and a sliver segment would be sillier than equal ones.
rep('''        var tw=Math.max(240,Math.round(px*15));
        pushBlock('<w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:left w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:right w:val="single" w:sz="6" w:space="0" w:color="999999"/></w:pBdr><w:spacing w:line="'+tw+'" w:lineRule="exact"/></w:pPr></w:p>');
''',
    '''        var tw=Math.max(240,Math.round(px*15));
        var segs=Math.max(1,Math.ceil(tw/12672)),seg=Math.ceil(tw/segs);
        for(var si=0;si<segs;si++)
          pushBlock('<w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:left w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:bottom w:val="single" w:sz="6" w:space="0" w:color="999999"/><w:right w:val="single" w:sz="6" w:space="0" w:color="999999"/></w:pBdr><w:spacing w:line="'+seg+'" w:lineRule="exact"/></w:pPr></w:p>');
''', count=1)  # working boxes taller than a page, in segments
# The answer key starts its own page the print way, by
# pageBreakBefore on its first paragraph.
rep('''    if(dHas(n,"keybreak")){
      inKey=true;
      pushBlock('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
      nKids(n).forEach(function(c){walk(c,fmt);});
      flush();
      return;
    }
''',
    '''    if(dHas(n,"keybreak")){
      flush();
      inKey=true;headAt=-1;headLast=-1;
      var ks=out.length;
      nKids(n).forEach(function(c){walk(c,fmt);});
      flush();
      if(ks<out.length&&out[ks].indexOf("<w:p")===0)out[ks]=docxParaKeep(out[ks],{brk:true});
      else if(ks<out.length)out.splice(ks,0,'<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
      headAt=-1;headLast=-1;
      return;
    }
''', count=1)  # answer key page break
# A code block the head-of-paper route did not claim, a table kept
# whole when it is small enough to promise, headings that start a
# chain, and the brand line that opens the title block.
rep('    if(tag==="TABLE"){pushBlock(tableXml(n));return;}\n',
    '    if(dHas(n,"codebox")){pushBlock(docxCodeTable(n,null,st));return;}\n'
    '    if(tag==="TABLE"){\n'
    '      flush();\n'
    '      var ts=out.length;out.push(tableXml(n));\n'
    '      out[ts]=docxBlockKeep(out[ts],false,docxEstIn(out[ts])<=4.5);\n'
    '      closeChain(ts,ts+1);\n'
    '      return;\n'
    '    }\n'
    '    if(dHas(n,"sheetbrand")){\n'
    '      chainStart();\n'
    '      nKids(n).forEach(function(c){walk(c,fmt);});\n'
    '      flush();\n'
    '      return;\n'
    '    }\n',
    count=1)  # stray code block, kept tables, the title block opens
rep('''    if(tag==="H1"||tag==="H2"){
      flush();
      cur={runs:[],ppr:'<w:spacing w:before="'+(tag==="H1"?"0":"240")+'" w:after="160"/>'};
''',
    '''    if(tag==="H1"||tag==="H2"){
      chainStart();headLast=out.length;
      cur={runs:[],ppr:'<w:keepNext/><w:keepLines/><w:widowControl/><w:spacing w:before="'+(tag==="H1"?"0":"240")+'" w:after="160"/>'};
''', count=1)  # headings keep with what follows, and chain
# The kept roles themselves. The question keeps its option
# recording exactly where it was, inside the region.
rep('''    if(dHas(n,"pq")){
      optIdx=0;
      if(!inKey)qOpts.push(qOptions(n));
    }
''',
    '''    if(dHas(n,"pq")){
      region(n,fmt,"pq",function(){
        optIdx=0;
        if(!inKey)qOpts.push(qOptions(n));
      });
      return;
    }
    if(dHas(n,"solp")){region(n,fmt,"solp",null);return;}
    if(dHas(n,"mcAnswerBlock")){region(n,fmt,"block",null);return;}
''', count=1)  # questions, solutions and the answer block, kept
# Widow control for every paragraph no role claims.
rep('<w:pPrDefault><w:pPr><w:spacing w:after="120"',
    '<w:pPrDefault><w:pPr><w:widowControl/><w:spacing w:after="120"',
    count=1)  # document widow control
# The head of the paper: the code block beside the title block.
# The title block is what the renders put there, the brand, the
# name line, the h1 and the scope line under it, claimed only
# when that shape is really present; anything else walks as it
# always has, with the code block tidy on its own.
rep('''function docxBodyXml(rootEl,st){
  st=st||{fb:{}};
  var w=makeWalker(st);
  nKids(rootEl).forEach(function(c){w.walk(c,{});});
  return w.finish().join("");
}
''',
    '''function docxBodyXml(rootEl,st){
  st=st||{fb:{}};
  var w=makeWalker(st),kids=nKids(rootEl),i=0;
  while(i<kids.length&&kids[i].nodeType!==1&&!(kids[i].nodeValue||"").trim())i++;
  if(i<kids.length&&kids[i].nodeType===1&&dHas(kids[i],"codebox")){
    var head=[],j=i+1,seenH1=false;
    for(;j<kids.length&&j<i+10;j++){
      var n=kids[j];
      if(n.nodeType!==1){if((n.nodeValue||"").trim())head.push(n);continue;}
      if(dHas(n,"pq")||dHas(n,"keybreak")||dTag(n)==="H2")break;
      head.push(n);
      if(dTag(n)==="H1")seenH1=true;
      else if(seenH1&&dTag(n)==="P"){j++;break;}
    }
    if(seenH1){w.pushBlock(docxCodeTable(kids[i],head,st));i=j;}
  }
  for(;i<kids.length;i++)w.walk(kids[i],{});
  return w.finish().join("");
}
''', count=1)  # code block beside the title at the head of the paper



# ---------- similar example suppression (Jason, Dec 11, 2026) ----------
# Jason, verbatim: "I think if we can't feed it something we know
# is close to the actual, we just suppress it." The shape-tag sweep
# the same day found roughly 1,300 conceptual fixed varsets where
# every variant is a unique fact, so the old entry-level rule
# (generators always, varsets with more than one variant) offered
# a different fact with its answer and called it similar. It also
# fell back across shapes when no same-shape example turned up,
# and cycled back to the question itself when nothing differed.
#
# The rule is now question-level and evidence-first: the button
# renders only when a qualifying example has actually been found
# and cached for that exact question. Qualifying means a
# different question (canonical form and prompt-plus-figure both
# differ, so a dual-form question stripped of its choices cannot
# be handed itself back with the choices restored), the same
# shape whenever the question carries one, and, for a varset,
# the same variant: a variant that generates fresh instances is
# the same question with fresh numbers or context, while a fixed
# variant has no close example in its set, however many other
# facts the set holds. The one widening is a shaped varset whose
# own variant is fixed: another variant carrying the same shape
# tag is known-close by the tag, so it may serve. Generators keep
# the sweep's judgement (untagged means one method or a decision
# whose variety is the point), but a generator that can only deal
# the question on screen, or a shaped arm with one instance, now
# suppresses instead of crossing. Entries the sweep proved are
# starved mixes in generator dress (one drawn graph, a different
# ask per case, no shape machinery can tell from inside) carry
# e.noExample in their bank source; local banks may use the same
# flag. Teacher view gets the same suppression: the button is a
# claim about closeness, not a student scaffold setting, and the
# worked solution is always there. The face card and the generic
# hint stop promising an example on every question.
#
# varset therefore records which variant dealt the question and
# keeps the variant list. _variant rides serialization (resume,
# Advanced tools) because it is an ordinary question field; a
# question restored from before this pass has none, so the finder
# locates its variant by exact canonical match or suppresses.
# Probing is bounded and cached per question object in a WeakMap,
# so rendering, revealing after grading, and the click itself all
# spend the search once, and the example shown is the example
# that justified the button. "Show another example" renders only
# when another qualifying example is already in hand.
_VARSET_OLD = 'function varset(list){var g=function(){var f=pick(list);return f();};g.variantCount=list.length;return g;}'
_VARSET_NEW = ('function varset(list){var g=function(){var i=Math.floor(Math.random()*list.length);'
               'var q=list[i]();if(q&&typeof q==="object")q._variant=i;return q;};'
               'g.variantCount=list.length;g.variants=list;return g;}'
               ' /* variant index and list kept for similar-example suppression, Dec 11, 2026; see build-shell.py */')
def _patch_varset(text, where):
    if text.count(_VARSET_NEW) == 1:
        return text
    if text.count(_VARSET_OLD) != 1:
        raise SystemExit(f"EXAMPLE SUPPRESSION: varset line not found exactly once in {where}")
    return text.replace(_VARSET_OLD, _VARSET_NEW, 1)
html = _patch_varset(html, "the built shell")

rep('''function exampleCapable(e){
  // A worked example only helps when the entry can deal a question that
  // differs from the one on screen. Generator entries always can; a var
  // entry can only when its variant set holds more than one variant;
  // anything else (single-variant sets, CR prompts) would hand the
  // student their own question back as its own "example", answer and
  // all, so no example is offered for those.
  if(!e)return false;
  if(e.kind==="gen")return true;
  if(e.kind==="var")return ((e.gen&&e.gen.variantCount)||1)>1;
  return false;
}
function dealExample(i,n,prev){
  var q=current[i];if(!q||!q._entry)return null;
  var e=q._entry;
  var sd=sessionSeed?(sessionSeed+"|example|"+e.id+"|"+n):"";
  return withSeed(sd,function(){var c=canonQ(q),pc=prev?canonQ(prev):null,t=null,first=null,fallback=null;
    var key=(q._p&&q._p.shape)||null,cap=key?40:12;
    for(var k=0;k<cap;k++){var cand=e.gen();cand._entry=e;if(!first)first=cand;var cc=canonQ(cand);if(cc===c||cc===pc)continue;if(!fallback)fallback=cand;if(!key||(cand._p&&cand._p.shape===key)){t=cand;break;}}
    if(t)return t;
    if(fallback)return fallback; // no same-shape example turned up: any different instance
    return first;}); // nothing different turned up: cycle back to the first instance
}
''',
'''var _exCache=(typeof WeakMap==="function")?new WeakMap():null;
function _exIdentity(q){
  // Prompt plus figure, beside canonQ: canonQ excludes the figure and
  // changes spelling when a dual-form question is stripped of its
  // choices, so identity is what stops the same stem and diagram
  // coming back as their own example, while a fixed stem over a fresh
  // diagram still counts as a different question.
  return String(q&&q.prompt||"").replace(/\\s+/g," ").trim()+" || "+String(q&&q.figure||"");
}
function _exFind(q,n,prev){
  // The one search behind the button, the click, and "another": a
  // qualifying example or null, never a fallback across shapes,
  // variants, or back to the question itself (Jason, Dec 11, 2026).
  var e=q&&q._entry;if(!e||e.noExample||typeof e.gen!=="function")return null;
  var pc=null;try{pc=prev?canonQ(prev):null;}catch(err){return null;}
  var cacheKey=n+"|"+(pc||""),bag=null;
  if(_exCache){bag=_exCache.get(q);if(!bag){bag={};_exCache.set(q,bag);}if(cacheKey in bag)return bag[cacheKey];}
  var sd=sessionSeed?(sessionSeed+"|example|"+e.id+"|"+n):"";
  var found=withSeed(sd,function(){
    var c,ident,pident=prev?_exIdentity(prev):null;
    try{c=canonQ(q);ident=_exIdentity(q);}catch(err){return null;}
    var shape=(q._p&&q._p.shape)||null;
    function ok(cand){
      if(!cand||typeof cand!=="object"||!cand.prompt)return false;
      if(shape&&!(cand._p&&cand._p.shape===shape))return false;
      var cc;try{cc=canonQ(cand);}catch(err){return false;}
      if(cc===c||cc===pc)return false;
      var id=_exIdentity(cand);if(id===ident||id===pident)return false;
      cand._entry=e;return true;
    }
    function draw(fn,cap){
      for(var k=0;k<cap;k++){var cand=null;try{cand=fn();}catch(err){continue;}if(ok(cand))return cand;}
      return null;
    }
    if(e.kind==="var"){
      var vs=(e.gen&&e.gen.variants)||null;if(!vs||!vs.length)return null;
      var idx=(typeof q._variant==="number"&&vs[q._variant])?q._variant:null;
      if(idx===null&&!shape){
        // Restored from before variants were stamped: locate the
        // variant by exact canonical match or by prompt skeleton
        // (numbers collapsed, since a dynamic variant rarely redeals
        // the exact instance), keeping the first qualifying instance
        // seen on the way, or suppress.
        var skel=function(x){return String(x.prompt||"").replace(/<[^>]*>/g," ").replace(/-?\\d[\\d,.]*/g,"#").replace(/\s+/g," ").trim().toLowerCase();};
        var qskel=skel(q);
        for(var j=0;j<vs.length;j++){
          var spare=null,hit=false;
          for(var k2=0;k2<32;k2++){var c2=null;try{c2=vs[j]();}catch(err){continue;}
            if(!c2||!c2.prompt)continue;
            var cc2;try{cc2=canonQ(c2);}catch(err){continue;}
            if((cc2===c&&_exIdentity(c2)===ident)||skel(c2)===qskel){hit=true;if(cc2!==c&&!spare&&ok(c2))spare=c2;if(spare)break;}
            else if(!spare&&ok(c2))spare=c2;
            if(hit&&spare)break;}
          if(hit){if(spare)spare._variant=j;return spare;}
        }
        return null;
      }
      if(idx!==null){
        var t=draw(vs[idx],64);if(t){t._variant=idx;return t;}
        if(!shape)return null; // a fixed variant has no close example
      }
      // Shaped, and the own variant could not serve: the same shape
      // tag on another variant is known-close by the tag itself.
      for(var m=0;m<vs.length;m++){if(m===idx)continue;var t2=draw(vs[m],24);if(t2){t2._variant=m;return t2;}}
      return null;
    }
    if(e.kind==="gen")return draw(e.gen,shape?160:64);
    return null;
  });
  if(bag)bag[cacheKey]=found;
  return found;
}
function exampleCapable(e,q){
  // Question-level, not entry-level: true only when a qualifying
  // similar example has actually been found for this question.
  // Callers that hold only the entry get the question on screen for
  // that entry, which is the question the button would sit under.
  if(!e||e.noExample)return false;
  if(!q&&typeof current!=="undefined"&&current)q=current.filter(function(x){return x&&x._entry===e;})[0]||null;
  if(!q)return false;
  return !!_exFind(q,0,null);
}
function dealExample(i,n,prev){
  var q=current[i];if(!q||!q._entry)return null;
  return _exFind(q,n,prev);
}
''', count=1)  # similar example: qualifying example in hand, or no button
rep('function exAllowedQ(q){return exampleCapable(q&&q._entry)&&!exSuppressed()&&!exDeferred();}',
    'function exAllowedQ(q){return exampleCapable(q&&q._entry,q)&&!exSuppressed()&&!exDeferred();}', count=1)
rep('    if(!exampleCapable(q._entry))return;',
    '    if(!exampleCapable(q._entry,q))return;', count=1)
# "Show another example" only when another is already in hand, and a
# restored example from before suppression does not render under a
# question that no longer qualifies.
rep('''function renderExample(i,exq){
  var box=$("ex"+i);if(!box)return;''',
'''function renderExample(i,exq){
  var box=$("ex"+i);if(!box)return;
  var q0=current[i];if(!q0||!exampleCapable(q0._entry,q0))return;''', count=1)
rep('''  h+='<p><button type="button" class="alt" data-exanother="'+i+'">'+L9("Show another example","Voir un autre exemple")+'</button></p>';''',
'''  if(dealExample(i,(+(box.dataset.exn||0))+1,exq))h+='<p><button type="button" class="alt" data-exanother="'+i+'">'+L9("Show another example","Voir un autre exemple")+'</button></p>';''', count=1)
# The generic hint must not point at a button that is not there:
# suppressed by closeness, by a teacher link, or deferred to grading.
rep('(exSuppressed()?L9("Work out the first step',
    '(!exAllowedQ(q)?L9("Work out the first step', count=1)
# The face card promises what is true: a full solution always, a
# similar example where a close one exists.
rep('d=FR9?(n+" questions de pratique, "+chk+", avec un indice, un exemple travaillé et une solution détaillée complète pour chaque question."):(n+" practice questions, "+chk+". Every question has "+(window.__COURSE&&window.__COURSE.hints?"a hint, ":"")+"a worked example and a full worked solution.");',
    'd=FR9?(n+" questions de pratique, "+chk+". Chaque question a un indice et une solution détaillée complète, et un exemple similaire quand il en existe un de vraiment semblable."):(n+" practice questions, "+chk+". Every question has "+(window.__COURSE&&window.__COURSE.hints?"a hint and ":"")+"a full worked solution, and a similar example where a truly similar one exists.");', count=1)


# ---------- practice or sheet: one loaded set, either view (Dec 16, 2026) ----------
# Jason's question, queued as this shell pass: when a set is
# loaded, can a teacher click into either the online practice or
# the sheet version? The frozen set behind a code is one list of
# questions either way, so the rendering becomes a choice the
# address carries: view=online or view=sheet, on a codeopen
# address or a direct set address. The helpers, the sheet
# conversion, the switch bar and the opened-code reuse for a
# sheet rendering of a practice or exam set live in
# snippets/printcode.js.txt; the My Sets row actions live in
# snippets/mysets.js.txt. The reps here are the wiring into
# machinery the snippets cannot reach: the set rebuild routing,
# the codeopen payload propagation, and the seeded dispatch.
# With no view choice every route is byte for byte the behaviour
# it was: code entry lands on practice, a shared set link keeps
# the view its set value names, the player is untouched. The
# local Assessment Builder ignores the choice whole.
rep('  if(window.__LOCAL_COURSE&&!(TEACHER&&(view==="e"||view==="s"))){tLocalPracticeOff();return false;}\n  if(tCodeVia()&&view!=="p")return tCodePracticeFromSet(view,salt,body,edited,s);',
    '  if(window.__LOCAL_COURSE&&!(TEACHER&&(view==="e"||view==="s"))){tLocalPracticeOff();return false;}\n'
    '  var _vc=window.__LOCAL_COURSE?"":tViewChoice();\n'
    '  if(_vc==="sheet")return tCodeSheetFromSet(view,salt,body,edited,s);\n'
    '  if(_vc==="online"&&view!=="p")return tCodePracticeFromSet(view,salt,body,edited,s);\n'
    '  if(tCodeVia()&&view!=="p")return tCodePracticeFromSet(view,salt,body,edited,s);', count=1)
# The codeopen address carries the choice outside the registered
# payload, so the payload propagation copies view, teacher=1 and
# ocode in beside via: the landing boot then reads one address,
# whether the payload came from session storage or the registry
# fetch. Only a valid view and a code-shaped ocode propagate,
# and teacher only ever propagates on, never off: a teacher
# code's payload keeps its flag whatever the outer address says.
rep('''function tCodeOpenVia(q,sp){
  try{var via=sp.get("via");if(via){var p=new URLSearchParams(q);if(!p.get("via")){p.set("via",via);return p.toString();}}}catch(e){}
  return q;
}''',
    '''function tCodeOpenVia(q,sp){
  try{
    var p=new URLSearchParams(q),changed=false,via=sp.get("via");
    if(via&&!p.get("via")){p.set("via",via);changed=true;}
    var vw=sp.get("view");
    if((vw==="sheet"||vw==="online")&&p.get("view")!==vw){p.set("view",vw);changed=true;}
    if(sp.get("teacher")==="1"&&p.get("teacher")!=="1"){p.set("teacher","1");changed=true;}
    var oc=String(sp.get("ocode")||"").toUpperCase();
    if(/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(oc)&&p.get("ocode")!==oc){p.set("ocode",oc);changed=true;}
    if(changed)return p.toString();
  }catch(e){}
  return q;
}''', count=1)
# A seed-derived code under a view choice: view=sheet keeps the
# seeded sheet dispatch (the mode is set, not moved aside) and
# view=online draws the seeded practice set, in both the
# codeopen boot and the direct boot dispatch. No choice keeps
# the Nov 27, 2026 rule exactly: a seeded code is a student
# front-door arrival and draws as practice.
rep('if(qp.get("seed")&&!qp.get("set")){var qm=qp.get("mode");if(qm==="sheet"||qm==="exam"){qp.set("tmode",qm);qp.delete("mode");window.__QPAYLOAD=qp.toString();}}',
    'if(qp.get("seed")&&!qp.get("set")){var qm=qp.get("mode");var qv=(typeof tViewChoice==="function")?tViewChoice():"";'
    'if(qv==="sheet"&&!window.__LOCAL_COURSE){if(qm==="sheet"||qm==="exam")qp.set("tmode",qm);qp.set("mode","sheet");window.__QPAYLOAD=qp.toString();}'
    'else if(qm==="sheet"||qm==="exam"){qp.set("tmode",qm);qp.delete("mode");window.__QPAYLOAD=qp.toString();}}', count=1)
rep('  var _m=(new URLSearchParams(window.__QPAYLOAD||location.search).get("mode"));if(window.__LOCAL_COURSE&&!TEACHER&&(_m==="sheet"||_m==="worksheet"||_m==="exam")){tLocalPracticeOff();}else if(_m==="sheet"||_m==="worksheet"){startSheet();}else if(_m==="exam"){startExam();}else{startOnline();}',
    '  var _m=(new URLSearchParams(window.__QPAYLOAD||location.search).get("mode"));'
    'if(!window.__LOCAL_COURSE&&tViewChoice()==="sheet"&&new URLSearchParams(window.__QPAYLOAD||location.search).get("seed")&&!new URLSearchParams(window.__QPAYLOAD||location.search).get("set")){startSheet();}'
    'else if(window.__LOCAL_COURSE&&!TEACHER&&(_m==="sheet"||_m==="worksheet"||_m==="exam")){tLocalPracticeOff();}else if(_m==="sheet"||_m==="worksheet"){startSheet();}else if(_m==="exam"){startExam();}else{startOnline();}', count=1)


# ---------- em dash sweep (Jason's global rule: no em dashes anywhere) ----------
# The chassis carries six UI strings with a \u2014 escape; convert them in the
# built shell so the unified app ships clean. Label separators become colons,
# prose separators become commas.
html = html.replace("</b> \\u2014 ", "</b>: ")
html = html.replace("e.level+\" \\u2014 ", "e.level+\": ")
html = html.replace(" \\u2014 ", ", ")
if "\\u2014" in html:
    raise SystemExit("EM DASH SWEEP MISS: a \\u2014 sequence remains in the built shell")

# ---------- My Sets: hosted only (Dec 11, 2026) ----------
# The browser-local drawer for hosted practice codes and its
# share files (snippets/mysets.js.txt), appended after every
# shell function it hooks at the edges. The marked block is
# stripped whole from local.html below, with an assertion: the
# Assessment Builder keeps its own folder registry, and no
# My Sets entry point exists there to invite an assessment code in.
_mysets = (ROOT / "snippets" / "mysets.js.txt").read_text(encoding="utf-8").rstrip("\n")
if _mysets.count("My Sets BEGIN") != 1 or _mysets.count("My Sets END") != 1:
    raise SystemExit("MY SETS: snippet markers not found exactly once")
if html.count('</body>') != 1:
    raise SystemExit("MY SETS: expected exactly one </body> in the built shell")
html = html.replace('</body>', '<script>\n' + _mysets + '\n</script>\n</body>', 1)

out = ROOT / "index.html"
out.write_text(html, encoding="utf-8")
print(f"wrote {out} ({len(html)} chars) serving courses: {', '.join(sorted(COURSES))}")

# ---------- local-folder pilot variant: local.html (Dec 9, 2026) ----------
# local.html is the built shell with three surgical differences,
# never a hand-maintained fork:
#   1. The boot snippet is replaced by the local boot
#      (snippets/localboot.js.txt), which also resolves a local
#      course staged in sessionStorage by the folder loader.
#   2. The bank loader gains a first branch: when the boot found
#      staged bank texts (window.__LOCAL_BANKTEXT), it writes
#      them into the page in place of the hosted bank module,
#      followed by the same manifest assignments, plus a unitInd
#      derivation from the bank entries when the local course
#      configuration carries none.
#   3. The folder loader (snippets/localfolder.js.txt) is
#      appended before </body>; it renders the bank selector
#      landing on the picker and the local registry panel on a
#      local course page.
_local_boot = (ROOT / "snippets" / "localboot.js.txt").read_text(encoding="utf-8").rstrip("\n")
_local_loader = (ROOT / "snippets" / "localfolder.js.txt").read_text(encoding="utf-8").rstrip("\n")
_local_reg_apply = (ROOT / "snippets" / "localregapply.js.txt").read_text(encoding="utf-8").rstrip("\n")
lh = html
#   0. My Sets is removed whole, markers and script tags included,
#      and the absence is asserted rather than assumed.
_ms_start = '<script>\n/* ============ My Sets BEGIN'
_ms_end = '/* ============ My Sets END ============ */\n</script>\n'
if lh.count(_ms_start) != 1 or lh.count(_ms_end) != 1:
    raise SystemExit("MY SETS FENCE: hosted block not found exactly once before local strip")
_i = lh.index(_ms_start)
_j = lh.index(_ms_end, _i) + len(_ms_end)
lh = lh[:_i] + lh[_j:]
for _ms_token in ("__MYSETS", "ra-my-sets-v1", "msRenderPanel", "msImportData", "My Sets BEGIN"):
    if _ms_token in lh:
        raise SystemExit(f"MY SETS FENCE: {_ms_token} remains in local.html")
_bs = '<script>\n/* Unified shell boot:'
_i = lh.index(_bs)
_j = lh.index('</script>', _i)
lh = lh[:_i] + '<script>\n' + _local_boot + '\n' + lh[_j:]
_bl_start = 'if(window.__COURSE){document.write(\'<script src="banks/\'+window.__COURSE.bankFile+\'"><\\/script>\');'
_bl_end = 'window.LEVELBASIS=window.__BANK_LEVELBASIS||{};<\\/script>\');}'
_i = lh.index(_bl_start)
_j = lh.index(_bl_end, _i) + len(_bl_end)
_orig_block = lh[_i:_j]
_local_block = (
    'if(window.__COURSE&&window.__LOCAL_BANKTEXT){\n'
    '  document.write(\'<script>\'+window.__LOCAL_BANKTEXT.replace(/<\\/script/gi,"<\\\\/script")+\'<\\/script>\');\n'
    # Comment registrations (Dec 10, 2026), between the bank code
    # and the map assignments, so the apply step sees exactly what
    # the code registered and fills only the keys it left absent.
    '  document.write(\'<script>\' + ' + json.dumps(_local_reg_apply) + ' + \'<\\/script>\');\n'
    '  document.write(\'<script>window.CR_MARKS=window.__BANK_CRMARKS||{};<\\/script>\');\n'
    '  document.write(\'<script>window.BIMODAL=window.__BANK_BIMODAL||{};<\\/script>\');\n'
    '  document.write(\'<script>window.CONTEXT=window.__BANK_CONTEXT||{};<\\/script>\');\n'
    '  document.write(\'<script>window.LEVELBASIS=window.__BANK_LEVELBASIS||{};<\\/script>\');\n'
    '  document.write(\'<script>if(window.__COURSE&&!window.__COURSE.unitInd){var __lui={};BANK.forEach(function(e){var __u=String(e.unit);var __l=(__lui[__u]=__lui[__u]||[]);(e.indicators||[]).forEach(function(x){if(__l.indexOf(x)<0)__l.push(x);});});window.__COURSE.unitInd=__lui;UNIT_IND=__lui;}<\\/script>\');\n'
    '}else ' + _orig_block)
lh = lh[:_i] + _local_block + lh[_j:]
if lh.count('</body>') != 1:
    raise SystemExit("LOCAL VARIANT: expected exactly one </body> in the built shell")
lh = lh.replace('</body>', '<script>\n' + _local_loader + '\n</script>\n</body>', 1)
#   4. The All courses link points back at local.html, not at the
#      site root: on local.html "./" resolves to the hosted
#      index.html and ejects the teacher from local mode entirely.
#      The local picker (hosted list plus the folder selector) is
#      the right landing. index.html keeps "./" untouched.
if lh.count('<a href="./">&larr; All courses</a>') != 1:
    raise SystemExit("LOCAL VARIANT: All courses link not found exactly once in the built shell")
lh = lh.replace('<a href="./">&larr; All courses</a>', '<a href="local.html">&larr; All courses</a>', 1)
lout = ROOT / "local.html"
lout.write_text(lh, encoding="utf-8")
print(f"wrote {lout} ({len(lh)} chars) local-folder pilot variant")

# ---------- figkit sync into play.html (Dec 10, 2026) ----------
# play.html is hand maintained and carries its own copy of the helper
# block, then loads banks/<course>.js directly. Keep its figkit block
# identical to the shell's: replace between the markers when they
# exist, otherwise insert before its curriculum map comment, the same
# seat the shell uses. Idempotent; nothing else in play.html is touched.
_play = ROOT / "play.html"
_ph = _play.read_text(encoding="utf-8")
_begin = "/* ============ figkit BEGIN"
_end = "/* ============ figscience END ============ */"
if _end not in _ph:  # first build after stage 3: the span ends at figmath
    _end = "/* ============ figmath END ============ */"
if _end not in _ph:  # first build after stage 2A: only the kit is there
    _end = "/* ============ figkit END ============ */"
if _begin in _ph:
    _i = _ph.index(_begin)
    _j = _ph.index(_end, _i) + len(_end)
    _ph = _ph[:_i] + _figkit + _ph[_j:]
else:
    if _ph.count(_map_anchor) != 1:
        raise SystemExit("FIGKIT: curriculum map anchor not found exactly once in play.html")
    _ph = _ph.replace(_map_anchor, _figkit + "\n\n" + _map_anchor, 1)
_ph = _patch_tri_rot(_ph, "play.html")
_ph = _drop_two_tri(_ph, "play.html")
_ph = _drop_transversal(_ph, "play.html")
_ph = _patch_varset(_ph, "play.html")  # variant stamp rides play too, Dec 11, 2026
_play.write_text(_ph, encoding="utf-8")
print(f"synced figkit into {_play} ({len(_figkit)} chars)")
