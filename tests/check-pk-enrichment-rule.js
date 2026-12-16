/* Jason, Dec 10, 2026: PK never forced to fill a count, anywhere;
   PK/enrichment default out, drawn only on explicit selection. */
const fs=require("fs"),cp=require("child_process"),ROOT=__dirname+"/..";
let pass=0,fail=0;function ok(c,m){if(c){pass++;console.log(" PASS",m)}else{fail++;console.log(" FAIL",m)}}
if(!process.argv[2]){
  const courses=["math-9-fr","chem-3202","physics-2204","math-8-fr","math-2201","math-9"];
  let bad=0;
  for(const c of courses){const r=cp.spawnSync(process.execPath,[__filename,c],{encoding:"utf8"});process.stdout.write(r.stdout);process.stderr.write(r.stderr);if(r.status)bad++;}
  const html=fs.readFileSync(ROOT+"/index.html","utf8"),local=fs.readFileSync(ROOT+"/snippets/localassessment.js.txt","utf8"),rally=fs.readFileSync(ROOT+"/rally-host.js","utf8");
  ok(html.includes("function tAutoPool()")&&!html.includes("tSwapCands(e,q.type,tScopePool())")&&!html.includes("tSwapCands(q._entry,q.type,tScopePool())"),"random replace/add use course-only auto pools");
  ok(html.includes('L9("Prior knowledge","Connaissances préalables")')&&html.includes("p=poolFor(T.scope.units,T.scope.inds,T.scope.examCap);"),"picker sees PK, marked");
  ok(local.includes("splitSelectedExtras(eligible,n)")&&local.includes("!e.enrich&&!e.noCompose"),"local dealer: PK share fixed, enrichment picker-only");
  ok(!html.includes("pkPracticeOnly&&"),"per-course fence no longer read");
  // Rally scopeEntries, evaluated
  let BANK=[{id:"c",unit:1,level:2,indicators:["1.1"]},{id:"x",unit:1,level:2,indicators:["PK.2"]},{id:"e",unit:1,level:2,indicators:["1.1"],enrich:1},{id:"r",unit:1,level:2,indicators:["1.1"],ready:1},{id:"p",unit:1,level:2,indicators:["1.1"],cpt:1}];
  const seg=rally.slice(rally.indexOf("function isPK"),rally.indexOf("/* Deal one fresh"));
  eval(seg);
  ok(scopeEntries([1],[2],false).map(e=>e.id).join()==="c","Rally default course only");
  ok(scopeEntries([1],[1],true).some(e=>e.id==="x")&&!scopeEntries([1],[1],true).some(e=>e.enrich),"Rally PK toggle explicit, provenance level exempt, enrichment out");
  console.log(`check-pk-enrichment-rule: ${pass} passed, ${fail} failed, course children bad=${bad}`);
  process.exit(fail||bad?1:0);
}
const CID=process.argv[2];
global.window={};eval(fs.readFileSync(ROOT+"/courses.js","utf8"));window.__COURSE=window.COURSES[CID];
const html=fs.readFileSync(ROOT+"/index.html","utf8");
const blocks=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
eval(blocks.find(b=>b.includes("function mcq")).replace(/"use strict";/g,""));
var BANK=[];
function E(id,unit,indicators,level,kind,gen,hints){const e={id,unit,indicators,level,kind,gen};if(hints){e.hint1=hints[0]||"";e.hint2=hints[1]||"";}BANK.push(e);}
eval(fs.readFileSync(ROOT+"/banks/"+window.__COURSE.bankFile,"utf8"));
var CR_MARKS=window.__BANK_CRMARKS,_probeCache={},UNITS=window.__COURSE.units;
function L9(a,b){return a} function esc(s){return String(s)}
function extractFn(src,name){const s=src.indexOf("function "+name+"(");if(s<0)throw Error(name);let i=src.indexOf("{",s),d=0;for(let j=i;j<src.length;j++){if(src[j]==="{")d++;else if(src[j]==="}"){d--;if(!d)return src.slice(s,j+1);}}}
for(const n of ["poolFor","scopeCap","levelTargets","canonQ","probeType","subsetSumMarks","bimodalClass","isContextual","stripQ","composeExam","isPK","drawSet","extraKindOf","splitSelectedExtras","specsTableHtml"])eval(extractFn(html,n));
var PKONLY_DRAW=false,PKONLY_GROUPS=null,PICKER_SCOPE=false,examState=null;
let PKIN=false,ENR=false;function rampSortItems(x){return x}function pkIncluded(){return PKIN}function enrichIncluded(){return PICKER_SCOPE||ENR}function cptOnlyActive(){return false}
const C=window.__COURSE,pk=BANK.filter(isPK),en=BANK.filter(e=>e.enrich&&!isPK(e));
console.log(`\n== ${CID} PK=${pk.length} enrich=${en.length} pkPracticeOnly=${!!C.pkPracticeOnly}`);
if(CID==="math-2201")ok(isPK(BANK.find(e=>e.id==="u3-factor-difference")),"u3-factor-difference is PK by registration, not id");
// Exams: PK units, presets, all; includePK argument true must be ignored
const scopes=[];
[...new Set(pk.concat(en).map(e=>e.unit))].forEach(u=>scopes.push([u]));
if(C.presets)for(const k of ["mid","final"])if(C.presets[k])scopes.push(C.presets[k].units);
scopes.push(Object.keys(C.units).map(Number));
let papers=0,flagged=0,short=0,totals={};
for(const u of scopes)for(let t=0;t<25;t++){const r=composeExam(u,[],t%2===0);if(!r)continue;papers++;
  const items=r.srItems.concat(r.crItems);flagged+=items.filter(it=>extraKindOf(it.q._entry)).length;
  if(r.short)short++;const key=u.join(",")+":"+r.total+"/"+r.srMarks+"/"+r.crMarks;totals[key]=(totals[key]||0)+1;}
console.log(" exam totals",JSON.stringify(totals),"short",short);
ok(papers>0&&flagged===0,`${CID} automatic exams ${papers} papers, zero PK/enrichment (retired includePK ignored)`);
// drawSet default and explicit
const units=[...new Set(pk.concat(en).map(e=>e.unit))].length?[...new Set(pk.concat(en).map(e=>e.unit))]:[1];
let dflag=0;PKIN=false;ENR=false;
for(let t=0;t<80;t++){const r=drawSet(units,[],15,[20,70,10],"unit",false);dflag+=r.items.filter(q=>extraKindOf(q._entry)).length;}
ok(dflag===0,`${CID} default practice/sheet draws zero flagged`);
if(pk.length){PKIN=true;let got=0,max=0,courseLevelsOk=true;
  for(let t=0;t<120;t++){const r=drawSet(units,[],15,[20,70,10],"unit",false);const p=r.items.filter(q=>isPK(q._entry));got+=p.length;max=Math.max(max,p.length);
    if(r.items.length!==15)courseLevelsOk=false;}
  console.log(` explicit PK: ${got} PK items/120 sets, max ${max}/set`);
  ok(got>0&&max<=8&&courseLevelsOk,`${CID} explicit PK appears inside count, bounded share`);PKIN=false;}
// Specs legacy honesty
const course=BANK.find(e=>!extraKindOf(e));
const mk=e=>({q:{_entry:e},marks:2});
const ex={srItems:[{q:{_entry:course},marks:1}],crItems:[pk[0]?mk(pk[0]):null,en[0]?mk(en[0]):null].filter(Boolean),levelsTgt:[1,0,0],crL3Win:null};
const sh=specsTableHtml(ex);
ok((!pk.length||(sh.includes("Prior knowledge")||sh.includes("Connaissances")))&&(!en.length||(sh.includes("Enrichment")||sh.includes("Enrichissement"))),`${CID} specs own columns for legacy/picked flagged marks`);
// Synthetic: share fixed, never backfills
const syn=[];for(let i=0;i<2;i++)syn.push({id:"c"+i,indicators:["1.1"],level:2});
for(let i=0;i<2;i++)syn.push({id:"p"+i,indicators:["PK.1"],level:2});
let over=0;for(let t=0;t<200;t++){const s=splitSelectedExtras(syn,4);if(s.chosen.length>2)over++;}
ok(over===0,"synthetic split never expands PK beyond its fixed share");
console.log(`${CID}: ${pass} passed, ${fail} failed`);process.exit(fail?1:0);
