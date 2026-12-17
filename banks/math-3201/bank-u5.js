// Math 3201 Unit 5 Logarithmic Functions question bank
// CRMARKS: u5-approx-change-base=2
// CRMARKS: u5-catch-up=3
// CRMARKS: u5-condense-log=2
// CRMARKS: u5-context-model=2
// CRMARKS: u5-context-solve=3
// CRMARKS: u5-convert-binomial=2
// CRMARKS: u5-convert-form=1
// CRMARKS: u5-data-fit-best=3
// CRMARKS: u5-data-fit-log=2
// CRMARKS: u5-eq-char=1
// CRMARKS: u5-eq-char-pair=2
// CRMARKS: u5-estimate-log=1
// CRMARKS: u5-evaluate-common-base=2
// CRMARKS: u5-evaluate-log=1
// CRMARKS: u5-evaluate-mixed=1
// CRMARKS: u5-expand-log=2
// CRMARKS: u5-graph-char=1
// CRMARKS: u5-graph-char-pair=2
// CRMARKS: u5-growth-time=2
// CRMARKS: u5-interpret-change=2
// CRMARKS: u5-interpret-graph=1
// CRMARKS: u5-law-numeric=2
// CRMARKS: u5-match-graph=2
// CRMARKS: u5-ph-scale=2
// CRMARKS: u5-richter-decibel=2
// CRMARKS: u5-scale-factor=2
// CRMARKS: u5-simplify-eval=2
// CRMARKS: u5-solve-condense=3
// CRMARKS: u5-solve-log-basic=1
// CRMARKS: u5-solve-with-logs=2
// CRMARKS: u5-two-bases=3
// CRMARKS: u5-which-law=1
// BIMODAL: u5-two-bases=a
// BIMODAL: u5-solve-with-logs=a
// BIMODAL: u5-match-graph=b
// BIMODAL: u5-expand-log=b
// BIMODAL: u5-condense-log=b
// Conversion registration, December 16, 2026: u5-law-numeric and
// u5-simplify-eval were converted from typed-number forms under Jason's
// equivalent-expression standing rule (class b, like the expansion and
// condensing entries above), and u5-evaluate-common-base was converted
// with its single fraction value as the answer (class a).
// BIMODAL: u5-law-numeric=b
// BIMODAL: u5-simplify-eval=b
// BIMODAL: u5-evaluate-common-base=a
// BIMODAL: u5-convert-binomial=b
// BIMODAL: u5-data-fit-best=b
// BIMODAL: u5-graph-char-pair=b
// BIMODAL: u5-eq-char-pair=b
/* ================= Unit 5: Logarithmic Functions ================= */
/* Bank-local helpers for Units 5 to 9. lgS builds a log string; a compound
   argument (a sum or difference at the top level) is wrapped in parentheses
   so it cannot be read as the log of the first term alone, while arguments
   already wrapped by the caller are left as given; dis3 / dis3s build three distractors guaranteed distinct
   from the correct answer and from each other (numeric and string forms). */
function lgS(b,arg){var s=String(arg);if(s.indexOf("\\left(")!==0){var t=s.replace(/\{[^{}]*\}/g,"");if(/[+\-\u2212]/.test(t))s="\\left("+s+"\\right)";}return "\\log_{"+b+"} "+s;}
function dis3(correct,cands){
  var out=[],seen={},c=String(correct);seen[c]=1;
  for(var i=0;i<cands.length&&out.length<3;i++){var s=String(cands[i]);if(!seen[s]){seen[s]=1;out.push(s);}}
  var offs=[2,-2,3,-3,4,-4,5,-5,6,-6,8,-8,10,-10,15,-15,20,-20],oi=0;
  while(out.length<3&&oi<offs.length){var s2=String(Number(correct)+offs[oi]);oi++;if(!seen[s2]){seen[s2]=1;out.push(s2);}}
  return out;
}
function dis3s(correct,cands,fallbacks){
  var out=[],seen={},c=String(correct);seen[c]=1;
  var all=cands.concat(fallbacks||[]);
  for(var i=0;i<all.length&&out.length<3;i++){var s=String(all[i]);if(!seen[s]){seen[s]=1;out.push(s);}}
  return out;
}

/* --- converting and evaluating (1.1, 1.2) --- */
// LEVELBASIS: u5-convert-form=one cued step
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u5-context-model
// CONTEXT: u5-context-solve
// CONTEXT: u5-growth-time
// CONTEXT: u5-catch-up
// CONTEXT: u5-ph-scale
// CONTEXT: u5-data-fit-best
// CONTEXT: u5-interpret-change
// CONTEXT: u5-richter-decibel
// CONTEXT: u5-scale-factor
E("u5-convert-form",5,["1.1"],1,"gen",function(){
  var pairs=[[2,3],[2,5],[3,2],[3,4],[3,5],[4,3],[4,5],[5,2],[5,3],[5,4],[6,2],[6,3],[6,4],[7,2],[7,3],[7,4],[8,2],[8,3],[8,4],[9,2],[9,3],[9,4],[10,2],[10,3],[10,4],[10,5],[12,2],[12,3]];
  var pr=pick(pairs),b=pr[0],e=pr[1],v=Math.pow(b,e),toExp=Math.random()<0.5;
  var lg=lgS(b,""+v)+" = "+e, ex=b+"^{"+e+"} = "+v;
  if(toExp){
    return mcq("Which exponential equation is equivalent to \\("+lg+"\\)?",
      MV(ex),
      [MV(e+"^{"+b+"} = "+v),MV(b+"^{"+v+"} = "+e),MV(v+"^{"+b+"} = "+e)],
      "In \\("+lg+"\\), the base is \\("+b+"\\), the logarithm itself is the exponent, and the argument \\("+v+"\\) is the result of the power: \\("+ex+"\\). The distractors move the exponent onto the wrong base or swap the exponent with the result.",
      {b:b,e:e,toExp:1,shape:"to-exponential"});
  }
  return mcq("Which logarithmic equation is equivalent to \\("+ex+"\\)?",
    MV(lg),
    [MV(lgS(b,""+e)+" = "+v),MV(lgS(v,""+b)+" = "+e),MV(lgS(e,""+v)+" = "+b)],
    "The base of the power stays the base of the logarithm, the exponent \\("+e+"\\) becomes the value of the logarithm, and the result \\("+v+"\\) becomes the argument: \\("+lg+"\\). The distractors swap the argument with the exponent, or use the wrong base.",
    {b:b,e:e,toExp:0,shape:"to-logarithmic"});
});
// LEVELBASIS: u5-solve-log-basic=one cued step
E("u5-solve-log-basic",5,["1.1"],1,"gen",function(){
  var shape=ri(1,3);
  if(shape===1){
    var b=pick([2,3,4,5,6,7,8,9]),e=pick([-1,2,2,3]),ans=e<0?1/b:Math.pow(b,e);
    return numq("Solve for \\(x\\): \\("+lgS(b,"x")+" = "+e+"\\)",
      ans,0.01,
      "Rewrite in exponential form: \\(x = "+b+"^{"+e+"}\\). "+(e<0?"A negative exponent gives the reciprocal, so \\(x = \\frac{1}{"+b+"}\\).":"So \\(x = "+ans+"\\)."),
      {shape:shape,b:b,e:e});
  }
  if(shape===2){
    var b2=pick([2,3,4,5,6,7,8,9]),e2=pick([2,3]),s=ri(1,9),ans2=Math.pow(b2,e2)+s;
    return numq("Solve for \\(x\\): \\("+lgS(b2,linS(1,-s))+" = "+e2+"\\)",
      ans2,0.01,
      "Rewrite in exponential form, then undo the shift: \\[ \\begin{aligned} "+linS(1,-s)+" &= "+b2+"^{"+e2+"} \\\\ x &= "+Math.pow(b2,e2)+" + "+s+" \\\\ &= "+ans2+" \\end{aligned} \\] The conversion comes first; the shift is undone afterwards.",
      {shape:shape,b:b2,e:e2,s:s});
  }
  var m=pick([2,3,4,5,6,7,8,9]),e3=pick([2,3]),a=Math.pow(m,e3);
  return numq("Solve for \\(x\\): \\("+lgS("x",""+a)+" = "+e3+"\\)",
    m,0.01,
    "Rewrite in exponential form: \\(x^{"+e3+"} = "+a+"\\). Taking the "+(e3===2?"square":"cube")+" root gives \\(x = "+m+"\\) (the base of a logarithm must be positive, so the negative root is not allowed).",
    {shape:shape,m:m,e:e3});
});
// LEVELBASIS: u5-evaluate-log=direct recall
E("u5-evaluate-log",5,["1.2"],1,"gen",function(){
  var shape=pick(["int","int","int","neg","half","threehalf","neghalf","zero"]);
  var b,arg,ans;
  if(shape==="int"){b=pick([2,3,4,5,6,7,8,9,10]);var k=pick([2,3]);ans=k;arg=""+Math.pow(b,k);}
  else if(shape==="neg"){b=pick([2,3,4,5,6,7,8,9,10]);var k2=pick([1,2,3]);ans=-k2;arg=FR("1",""+Math.pow(b,k2));}
  else if(shape==="half"){b=pick([4,9,16,25,36]);ans=0.5;arg="\\sqrt{"+b+"}";}
  else if(shape==="threehalf"){b=pick([4,9,16,25]);ans=1.5;arg=""+Math.pow(Math.sqrt(b),3);}
  else if(shape==="neghalf"){b=pick([4,9,16,25,36]);ans=-0.5;arg=FR("1","\\sqrt{"+b+"}");}
  else{b=pick([2,3,4,5,6,7,8,9,10]);ans=0;arg="1";}
  return numq("Without technology, determine the value of \\("+lgS(b,arg)+"\\)",
    ans,0.01,
    "Ask what power of \\("+b+"\\) gives the argument: \\("+b+"^{"+fmt(ans)+"}\\) equals the argument"+(shape==="zero"?", since any base to the power 0 is 1":"")+", so \\("+lgS(b,arg)+" = "+fmt(ans)+"\\) by the definition of a logarithm.",
    {shape:shape,b:b});
});
// LEVELBASIS: u5-evaluate-mixed=direct recall
E("u5-evaluate-mixed",5,["1.2"],1,"gen",function(){
  var shape=pick(["power","logpower","one","recip","root"]);
  var b=pick([2,3,4,5,6,7,8,9]),m=pick([2,3,4,5,6,7,8,9,10,11,12]),t=0;
  while(m===b&&t<40){m=pick([2,3,4,5,6,7,8,9,10,11,12]);t++;}
  if(shape==="power"){
    return mcq("What is the value of \\("+b+"^{"+lgS(b,""+m)+"}\\)?",
      ""+m,dis3(m,[b,m+b,m*b]),
      "A base raised to its own logarithm returns the argument: \\("+b+"^{"+lgS(b,""+m)+"} = "+m+"\\). The power and the logarithm undo each other exactly.",
      {shape:shape,b:b,m:m});
  }
  if(shape==="logpower"){
    return mcq("What is the value of \\("+lgS(b,b+"^{"+m+"}")+"\\)?",
      ""+m,dis3(m,[b,m+b,0]),
      "The logarithm asks for the exponent on \\("+b+"\\), and the exponent is sitting in the argument: \\("+lgS(b,b+"^{"+m+"}")+" = "+m+"\\).",
      {shape:shape,b:b,m:m});
  }
  if(shape==="one"){
    return mcq("What is the value of \\("+lgS(b,"1")+"\\)?",
      "0",dis3(0,[1,b,-1]),
      "Every base to the power 0 equals 1, so the exponent that produces 1 is 0: \\("+lgS(b,"1")+" = 0\\) for any base.",
      {shape:shape,b:b});
  }
  if(shape==="recip"){
    return mcq("What is the value of \\("+lgS(b,FR("1",b+"^{"+m+"}"))+"\\)?",
      ""+(-m),dis3(-m,[m,0,-b]),
      "The argument is \\("+b+"^{-"+m+"}\\), a reciprocal power, so the exponent on \\("+b+"\\) is negative: \\("+lgS(b,FR("1",b+"^{"+m+"}"))+" = -"+m+"\\).",
      {shape:shape,b:b,m:m});
  }
function normOpts(key,ds){
  function dp(s){var m=String(s).match(/^(-?\d+(?:\.(\d+))?)(%?)$/);return m?(m[2]?m[2].length:0):null;}
  function pad(s,t){var m=String(s).match(/^(-?\d+(?:\.(\d+))?)(%?)$/);if(!m)return s;var cur=m[2]?m[2].length:0;if(cur>=t)return s;var base=m[1];if(cur===0)base+=".";for(var i=cur;i<t;i++)base+="0";return base+(m[3]||"");}
  var all=[key].concat(ds),guard=0;
  while(guard++<12){
    var dps=all.map(dp);if(dps.some(function(d){return d===null;}))break;
    var cnt={};dps.forEach(function(d){cnt[d]=(cnt[d]||0)+1;});
    var sing=Object.keys(cnt).filter(function(k){return cnt[k]===1;}).map(Number);
    if(!sing.length)break;
    var s=Math.max.apply(null,sing),cand=-1,candDp=-1,i;
    for(i=1;i<all.length;i++){if(dps[i]<s&&dps[i]>candDp){cand=i;candDp=dps[i];}}
    if(cand<0){for(i=0;i<all.length;i++){if(dps[i]<s&&dps[i]>candDp){cand=i;candDp=dps[i];}}}
    if(cand<0){var idxS=dps.indexOf(s),above=dps.filter(function(d){return d>s;});if(!above.length)break;all[idxS]=pad(all[idxS],Math.min.apply(null,above));}
    else{all[cand]=pad(all[cand],s);}
  }
  return [all[0],all.slice(1)];
}
  var nopts=normOpts("0.5",dis3(0.5,[2,1,b]));
  return mcq("What is the value of \\("+lgS(b,"\\sqrt{"+b+"}")+"\\)?",
    nopts[0],nopts[1],
    "A square root is the power \\(\\frac{1}{2}\\): \\(\\sqrt{"+b+"} = "+b+"^{1/2}\\), so the exponent, and therefore the logarithm, is \\(\\frac{1}{2}\\).",
    {shape:shape,b:b});
});
// LEVELBASIS: u5-which-law=recognition test
E("u5-which-law",5,["1.3"],1,"var",varset([
  function(){return mcq("A student checks a law of logarithms with numbers and writes \\("+lgS(2,"32")+" = "+lgS(2,"8")+" + "+lgS(2,"4")+"\\). Which law does this illustrate?",
    "The product law: \\(\\log_b(mn) = \\log_b m + \\log_b n\\)",
    ["The quotient law: \\(\\log_b\\left(\\frac{m}{n}\\right) = \\log_b m - \\log_b n\\)","The power law: \\(\\log_b(m^n) = n \\log_b m\\)","The sum law: \\(\\log_b(m + n) = \\log_b m + \\log_b n\\)"],
    "Check the numbers: \\(8 \\times 4 = 32\\), and \\(5 = 3 + 2\\). A product inside the logarithm became a sum of logarithms, which is the product law, coming from \\(2^3 \\times 2^2 = 2^5\\). There is no sum law: the last option is the classic false version.",{});},
  function(){return mcq("A student checks a law of logarithms with numbers and writes \\("+lgS(3,"27")+" - "+lgS(3,"9")+" = "+lgS(3,"3")+"\\). Which law does this illustrate?",
    "The quotient law: \\(\\log_b\\left(\\frac{m}{n}\\right) = \\log_b m - \\log_b n\\)",
    ["The product law: \\(\\log_b(mn) = \\log_b m + \\log_b n\\)","The power law: \\(\\log_b(m^n) = n \\log_b m\\)","The difference law: \\(\\log_b(m - n) = \\log_b m - \\log_b n\\)"],
    "Check the numbers: \\(27 \\div 9 = 3\\), and \\(3 - 2 = 1\\). A quotient inside the logarithm became a difference of logarithms, the quotient law, coming from \\(3^3 \\div 3^2 = 3^1\\). The last option is false: a difference inside a logarithm does not split.",{});},
  function(){return mcq("A student checks a law of logarithms with numbers and writes \\(2"+lgS(10,"5")+" = "+lgS(10,"25")+"\\). Which law does this illustrate?",
    "The power law: \\(\\log_b(m^n) = n \\log_b m\\)",
    ["The product law: \\(\\log_b(mn) = \\log_b m + \\log_b n\\)","The quotient law: \\(\\log_b\\left(\\frac{m}{n}\\right) = \\log_b m - \\log_b n\\)","The coefficient law: \\(\\log_b(m^n) = (\\log_b m)^n\\)"],
    "Check the numbers: \\(5^2 = 25\\), so \\(\\log_{10} 25 = 2 \\times \\log_{10} 5\\). An exponent inside the logarithm moved out front as a multiplier, which is the power law. The last option raises the whole logarithm to a power, which is a different and false statement.",{});}
]));

/* --- laws of logarithms (1.3, 1.4) --- */
// Level audit Nov 25, 2026: retagged 1 to 2. The target must be decomposed with the laws (a quotient and a power in the richest deals) and the given values combined; parity with u5-simplify-eval at Level 2 (Webb DOK 2).
// LEVELBASIS: u5-law-numeric=taught procedure, multi-step
/* Converted December 16, 2026 under Jason's equivalent-expression standing
   rule: the earlier form graded only the approximate value, while the
   assessed skill is the expansion itself (splitting the argument with
   the laws of logarithms). The item now asks for the equivalent
   expression, with distractors from the named law errors and exclusion
   recomputed on every deal from the given log values. It is registered
   bimodal (class b) so its CR marks still serve written papers. */
E("u5-law-numeric",5,["1.3"],2,"gen",function(){
  var LV={2:0.3010,3:0.4771,5:0.6990,7:0.8451},LVS={2:"0.3010",3:"0.4771",5:"0.6990",7:"0.8451"};
  var pr=pick([[2,3],[2,5],[2,7],[3,5],[3,7],[5,7]]),p=pr[0],q=pr[1],lps=LVS[p],lqs=LVS[q];
  function T(c,b){return (c===1?"":c)+"\\log_{10} "+b;}
  function exprOf(ts){return ts.map(function(t,i){return (i===0?"":(t.s<0?" - ":" + "))+T(t.c,t.b);}).join("");}
  function valOf(ts){var v=0;ts.forEach(function(t){v+=t.s*t.c*LV[t.b];});return v;}
  function nexpOf(ts){return ts.map(function(t,i){return (i===0?"":(t.s<0?" - ":" + "))+(t.c===1?LVS[t.b]:t.c+"("+LVS[t.b]+")");}).join("");}
  function clone(ts){return ts.map(function(t){return {c:t.c,b:t.b,s:t.s};});}
  var forms=[
    {disp:""+(p*q),terms:[{c:1,b:p,s:1},{c:1,b:q,s:1}]},
    {disp:FR(""+p,""+q),terms:[{c:1,b:p,s:1},{c:1,b:q,s:-1}]},
    {disp:FR(""+q,""+p),terms:[{c:1,b:q,s:1},{c:1,b:p,s:-1}]},
    {disp:""+(p*p),terms:[{c:2,b:p,s:1}]},
    {disp:""+(q*q),terms:[{c:2,b:q,s:1}]},
    {disp:""+(p*p*q),terms:[{c:2,b:p,s:1},{c:1,b:q,s:1}]},
    {disp:""+(p*q*q),terms:[{c:1,b:p,s:1},{c:2,b:q,s:1}]},
    {disp:FR(""+(p*p),""+q),terms:[{c:2,b:p,s:1},{c:1,b:q,s:-1}]},
    {disp:FR(""+(q*q),""+p),terms:[{c:2,b:q,s:1},{c:1,b:p,s:-1}]},
    {disp:""+(p*p*q*q),terms:[{c:2,b:p,s:1},{c:2,b:q,s:1}]}
  ];
  var f=pick(forms),terms=f.terms,keyE=exprOf(terms),keyV=valOf(terms);
  var pool=[];
  function addC(e,v){if(e!==keyE&&Math.abs(v-keyV)>1e-9)pool.push(MV(e));}
  if(terms.length===2){
    var fl=clone(terms);fl[1].s=-fl[1].s;addC(exprOf(fl),valOf(fl));
    var dc=clone(terms);dc.forEach(function(t){t.c=1;});addC(exprOf(dc),valOf(dc));
    var sc=clone(terms);var tc=sc[0].c;sc[0].c=sc[1].c;sc[1].c=tc;addC(exprOf(sc),valOf(sc));
    var rv=clone(terms);var tb=rv[0].b;rv[0].b=rv[1].b;rv[1].b=tb;addC(exprOf(rv),valOf(rv));
    addC("\\log_{10} "+(p+q),Math.log10(p+q));
    if(terms[0].s>0&&terms[1].s>0){
      var mv=1;terms.forEach(function(t){mv*=t.c*LV[t.b];});
      addC(T(terms[0].c,terms[0].b)+" \\times "+T(terms[1].c,terms[1].b),mv);
    }
  } else {
    var b0=terms[0].b;
    addC("\\left(\\log_{10} "+b0+"\\right)^2",LV[b0]*LV[b0]);
    addC("\\frac{1}{2}\\log_{10} "+b0,LV[b0]/2);
    addC("\\log_{10} "+b0,LV[b0]);
  }
  return mcq("Given \\(\\log_{10} "+p+" \\approx "+lps+"\\) and \\(\\log_{10} "+q+" \\approx "+lqs+"\\), which expression is equivalent to \\(\\log_{10} "+f.disp+"\\)?",
    MV(keyE),pool.slice(0,3),
    "Split the argument into the two given values using the laws of logarithms: \\[ \\begin{aligned} \\log_{10} "+f.disp+" &= "+keyE+" \\\\ &= "+nexpOf(terms)+" \\\\ &= "+fmt(keyV,4)+" \\end{aligned} \\] Products become sums, quotients become differences, and powers become multipliers. The equivalent expression is <b>\\("+keyE+"\\)</b>.",
    {p:p,q:q});
});
// LEVELBASIS: u5-expand-log=taught procedure, multi-step
E("u5-expand-log",5,["1.4"],2,"gen",function(){
  var b=pick([2,3,5,10]),shape=pick(["prod","quot","three","root"]);
  var m=ri(2,5),n=ri(2,5),t=0;while(n===m&&t<40){n=ri(2,5);t++;}
  var p=ri(2,5);
  var T=function(coef,v){return (coef==="1"?"":coef+" ")+"\\log_{"+b+"} "+v;};
  var parts,arg;
  if(shape==="prod"){parts=[{c:""+m,v:"x",s:"+"},{c:""+n,v:"y",s:"+"}];arg="x^{"+m+"} y^{"+n+"}";}
  else if(shape==="quot"){parts=[{c:""+m,v:"x",s:"+"},{c:""+n,v:"y",s:"-"}];arg=FR("x^{"+m+"}","y^{"+n+"}");}
  else if(shape==="three"){parts=[{c:""+m,v:"x",s:"+"},{c:""+n,v:"y",s:"+"},{c:""+p,v:"z",s:"-"}];arg=FR("x^{"+m+"} y^{"+n+"}","z^{"+p+"}");}
  else{parts=[{c:""+n,v:"y",s:"+"},{c:"\\frac{1}{2}",v:"x",s:"+"}];arg="y^{"+n+"} \\sqrt{x}";}
  var join=function(ps,flipLast,dropC,swapC){
    var cs=ps.map(function(o){return o.c;});
    if(swapC&&cs.length>1){var tmp=cs[0];cs[0]=cs[1];cs[1]=tmp;}
    return ps.map(function(o,i){
      var s=o.s;if(flipLast&&i===ps.length-1)s=(s==="-"?"+":"-");
      var sgn=i===0?"":(s==="-"?" - ":" + ");
      return sgn+T(dropC?"1":cs[i],o.v);
    }).join("");
  };
  var corr=join(parts,false,false,false);
  return mcq("Which expression is equivalent to \\("+lgS(b,arg)+"\\)?",
    MV(corr),
    [MV(join(parts,true,false,false)),MV(join(parts,false,true,false)),MV(join(parts,false,false,true))],
    "The product law turns multiplication into addition, the quotient law turns division into subtraction, and the power law brings each exponent out front as a coefficient: the expansion is <b>\\("+corr+"\\)</b>. The distractors flip the sign of the last term, drop the coefficients, or attach the coefficients to the wrong variables.",
    {b:b,shape:shape});
});
// LEVELBASIS: u5-condense-log=taught procedure, multi-step
E("u5-condense-log",5,["1.4"],2,"gen",function(){
  var b=pick([2,3,5,10]),shape=pick(["prod","quot","three","root"]);
  var m=ri(2,5),n=ri(2,5),t=0;while(n===m&&t<40){n=ri(2,5);t++;}
  var p=ri(2,5);
  var expanded,num,den,argAll,argDrop;
  if(shape==="prod"){
    expanded=m+"\\log_{"+b+"} x + "+n+"\\log_{"+b+"} y";
    num="x^{"+m+"} y^{"+n+"}";den=null;argDrop="x y";
    argAll=null;
  } else if(shape==="quot"){
    expanded=m+"\\log_{"+b+"} x - "+n+"\\log_{"+b+"} y";
    num="x^{"+m+"}";den="y^{"+n+"}";argDrop=FR("x","y");
  } else if(shape==="three"){
    expanded=m+"\\log_{"+b+"} x + "+n+"\\log_{"+b+"} y - "+p+"\\log_{"+b+"} z";
    num="x^{"+m+"} y^{"+n+"}";den="z^{"+p+"}";argDrop=FR("x y","z");
  } else {
    expanded=n+"\\log_{"+b+"} y + \\frac{1}{2}\\log_{"+b+"} x";
    num="y^{"+n+"} \\sqrt{x}";den=null;argDrop="x y";
  }
  var corrArg=den?FR(num,den):num;
  var d1,d2,d3;
  if(shape==="prod"){d1=MV(lgS(b,FR("x^{"+m+"}","y^{"+n+"}")));d2=MV(lgS(b,argDrop));d3=MV(lgS(b,"\\left(x y\\right)^{"+(m+n)+"}"));}
  else if(shape==="root"){d1=MV(lgS(b,FR("y^{"+n+"}","\\sqrt{x}")));d2=MV(lgS(b,argDrop));d3=MV("\\frac{1}{2} "+lgS(b,"x y^{"+n+"}"));}
  else{d1=MV(lgS(b,num+" "+(den||"")));d2=MV(lgS(b,den?FR(den,num):num));d3=MV(lgS(b,argDrop));}
  return mcq("Which single logarithm is equivalent to \\("+expanded+"\\)?",
    MV(lgS(b,corrArg)),
    [d1,d2,d3],
    "Run the laws in reverse: each coefficient becomes an exponent (the power law), addition combines into a product (the product law), and subtraction combines into a quotient (the quotient law): the result is <b>\\("+lgS(b,corrArg)+"\\)</b>. The distractors put a subtracted term in the numerator, turn the quotient upside down, or drop the exponents.",
    {b:b,shape:shape});
});
// LEVELBASIS: u5-simplify-eval=taught procedure, multi-step
/* Converted December 16, 2026 under Jason's equivalent-expression standing
   rule: the earlier form graded only the exact value, while the assessed
   skill is combining the logarithms into a single logarithm with the
   laws. The item now asks for the single logarithm itself, with
   distractors from the named combining errors and exclusion recomputed
   on every deal. It is registered bimodal (class b) so its CR marks
   still serve written papers, like u5-condense-log. */
E("u5-simplify-eval",5,["1.4"],2,"gen",function(){
  function argText(v){
    if(Math.abs(v-Math.round(v))<1e-9)return ""+Math.round(v);
    if(Math.abs(1/v-Math.round(1/v))<1e-9)return FR("1",""+Math.round(1/v));
    return null;
  }
  function buildDs(b,keyText,keyVal,candVals){
    var out=[],seen={};seen[keyText]=1;
    for(var i=0;i<candVals.length&&out.length<3;i++){
      var av=candVals[i];
      if(Math.abs(Math.log(av)/Math.log(b)-keyVal)<1e-9)continue;
      var tx=argText(av);if(tx===null)continue;
      var s=lgS(b,tx);if(seen[s])continue;seen[s]=1;out.push(MV(s));
    }
    return out;
  }
  var shape=pick(["sum","sum","diff","diff","power"]);
  if(shape==="sum"){
    var b=pick([2,3,5,10]),r=pick([2,3,4]),P=Math.pow(b,r),divs=[];
    for(var d=2;d<P;d++){if(P%d===0)divs.push([d,P/d]);}
    var pr=pick(divs),A=pr[0],B=pr[1];
    var keyS=lgS(b,""+P);
    var cands=[A+B,P*b,P/b,Math.pow(B,A),P*P];if(A!==B)cands.push(Math.abs(A-B));
    return mcq("Which single logarithm is equivalent to \\("+lgS(b,""+A)+" + "+lgS(b,""+B)+"\\)?",
      MV(keyS),buildDs(b,keyS,r,cands),
      "Combine with the product law: \\[ \\begin{aligned} "+lgS(b,""+A)+" + "+lgS(b,""+B)+" &= \\log_{"+b+"} "+P+" \\end{aligned} \\] The single logarithm is <b>\\("+keyS+"\\)</b> (its value is \\("+r+"\\), because \\("+b+"^{"+r+"} = "+P+"\\).",
      {shape:shape,b:b,A:A,B:B});
  }
  if(shape==="diff"){
    var b2=pick([2,3,5,10]),sgn=Math.random()<0.5?1:-1,r2=pick([1,2]),base=pick([2,3,4,5,6,8,10,12]);
    var A2,B2;if(sgn>0){B2=base;A2=base*Math.pow(b2,r2);}else{A2=base;B2=base*Math.pow(b2,r2);}
    var argV=Math.pow(b2,sgn*r2),keyS2=lgS(b2,argText(argV));
    var cands2=[A2+B2,A2*B2,1/argV,argV*b2,argV/b2];
    return mcq("Which single logarithm is equivalent to \\("+lgS(b2,""+A2)+" - "+lgS(b2,""+B2)+"\\)?",
      MV(keyS2),buildDs(b2,keyS2,sgn*r2,cands2),
      "Combine with the quotient law: \\[ \\begin{aligned} "+lgS(b2,""+A2)+" - "+lgS(b2,""+B2)+" &= \\log_{"+b2+"} "+(sgn>0?(""+Math.pow(b2,r2)):FR("1",""+Math.pow(b2,r2)))+" \\end{aligned} \\] The single logarithm is <b>\\("+keyS2+"\\)</b> (its value is \\("+(sgn*r2)+"\\), because the quotient of the arguments is \\("+b2+"^{"+(sgn*r2)+"}\\).",
      {shape:shape,b:b2,A:A2,B:B2});
  }
  var tp=pick([[2,4,3],[2,8,2],[2,4,2],[2,16,2],[3,9,2],[3,27,2],[4,16,2],[5,25,2],[9,27,2],[10,100,2],[2,2,5],[3,3,4]]);
  var bb=tp[0],AA=tp[1],kk=tp[2],rr=Math.round(Math.log(Math.pow(AA,kk))/Math.log(bb));
  var P3=Math.pow(AA,kk),keyS3=lgS(bb,""+P3);
  var cands3=[AA+kk,AA*kk,P3*bb,AA,P3*P3];
  return mcq("Which single logarithm is equivalent to \\("+kk+lgS(bb,""+AA)+"\\)?",
    MV(keyS3),buildDs(bb,keyS3,rr,cands3),
    "Bring the coefficient inside with the power law: \\[ \\begin{aligned} "+kk+lgS(bb,""+AA)+" &= \\log_{"+bb+"} "+P3+" \\end{aligned} \\] The single logarithm is <b>\\("+keyS3+"\\)</b> (its value is \\("+rr+"\\), because \\("+bb+"^{"+rr+"} = "+P3+"\\).",
    {shape:shape,b:bb,A:AA,k:kk});
});
var U5SC=null;
// LEVELBASIS: u5-solve-condense=taught procedure, multi-step
E("u5-solve-condense",5,["1.4"],2,"gen",function(){
  if(!U5SC){
    U5SC=[];
    [2,3,4,5,6,10].forEach(function(b){
      for(var e=2;Math.pow(b,e)<=10000;e++){
        var P=Math.pow(b,e);
        for(var x0=3;x0<P;x0++){
          if(P%x0===0){var k=P/x0;if(k>=2&&k!==x0)U5SC.push({b:b,e:e,P:P,x0:x0,k:k,s:Math.abs(x0-k),fam:k<x0?"A":"B"});}
        }
      }
    });
  }
  var tr=pick(U5SC),sgn=tr.fam==="A"?-1:1,arg2=linS(1,sgn*tr.s);
  return numq("Solve for \\(x\\): \\("+lgS(tr.b,"x")+" + "+lgS(tr.b,arg2)+" = "+tr.e+"\\)",
    tr.x0,0.001,
    "Condense with the product law, convert to exponential form, and solve the quadratic: \\[ \\begin{aligned} \\log_{"+tr.b+"} \\left[ x\\left("+arg2+"\\right) \\right] &= "+tr.e+" \\\\ x\\left("+arg2+"\\right) &= "+tr.P+" \\\\ \\left(x - "+tr.x0+"\\right)\\left(x + "+tr.k+"\\right) &= 0 \\end{aligned} \\] The roots are \\(x = "+tr.x0+"\\) and \\(x = -"+tr.k+"\\). The negative root is rejected, because "+(tr.fam==="A"?"it would make the argument \\("+arg2+"\\) negative":"it would make the argument \\(x\\) itself negative")+", and a logarithm's argument must be positive. Only \\(x = "+tr.x0+"\\) works.",
    {b:tr.b,e:tr.e,x0:tr.x0});
});

/* --- estimating, data, graphs and models (1.5, 4.2, 4.4, 4.6) --- */
// LEVELBASIS: u5-estimate-log=one cued step
E("u5-estimate-log",5,["1.5"],1,"gen",function(){
  var b=pick([2,2,3,3,10]),n,tv,fl,tries=0;
  do{
    n=b===2?ri(5,150):b===3?ri(4,120):ri(15,90000);
    tv=Math.log(n)/Math.log(b);fl=Math.floor(tv);tries++;
  }while((Math.pow(b,fl)===n||Math.pow(b,fl+1)===n)&&tries<60);
  var corr=fmtF(tv,1);
  var ds=dis3s(corr,[fmtF(tv+0.5,1),fmtF(tv-0.5,1),fmtF(fl,1),fmtF(tv+1,1)],[fmtF(tv-1,1),fmtF(tv+1.5,1)]);
  return mcq("Without technology, which is the <b>best approximation</b> of \\("+lgS(b,""+n)+"\\)?",
    corr,ds,
    "Bracket the argument between consecutive powers of \\("+b+"\\): \\("+b+"^{"+fl+"} = "+Math.pow(b,fl)+"\\) and \\("+b+"^{"+(fl+1)+"} = "+Math.pow(b,fl+1)+"\\), so the logarithm lies between \\("+fl+"\\) and \\("+(fl+1)+"\\) \\((\\log_{"+b+"} "+n+" \\approx "+fmt(tv,2)+")\\). Of the choices, only \\("+corr+"\\) sits in that bracket at the right distance from the ends.",
    {b:b,n:n});
});
// LEVELBASIS: u5-data-fit-log=direct recall
E("u5-data-fit-log",5,["4.2"],1,"gen",function(){
  var mode=pick(["ten","two","five"]),base=mode==="ten"?10:mode==="two"?2:5;
  var xs=mode==="ten"?[1,10,100,1000]:mode==="two"?[1,2,4,8,16]:[1,5,25,125];
  var c=ri(1,9),d=mode==="ten"?pick([2,3,4,5]):mode==="two"?pick([2,3]):pick([2,3,4]),t=0;
  while(d===c&&t<40){c=ri(1,9);t++;}
  var ys=xs.map(function(x,i){return c+d*i;});
  var lt="\\log_{"+base+"} x",tbl=tblHTML(xs,ys,"x","y");
  var corr="y = "+c+" + "+d+lt;
  return mcq("Data that follows a logarithmic model is shown in the table: "+tbl+" Which function best models the data?",
    MV(corr),
    [MV("y = "+d+" + "+c+lt),MV("y = "+c+"("+d+")^x"),MV("y = "+c+" + "+lt)],
    "Each time \\(x\\) is multiplied by \\("+base+"\\), \\(y\\) increases by exactly \\("+d+"\\): a constant increase per multiplication is the signature of a logarithmic model (an exponential model would multiply \\(y\\) instead). At \\(x = 1\\) the logarithm is 0, so the constant term is \\("+c+"\\), and the per-step increase is the coefficient of the logarithm: \\("+corr+"\\).",
    {mode:mode,c:c,d:d});
});
// LEVELBASIS: u5-interpret-graph=direct recall
E("u5-interpret-graph",5,["4.4"],1,"gen",function(){
  var bg=pick([{b:2,x1:16,gx:2},{b:3,x1:27,gx:3},{b:10,x1:120,gx:10}]),b=bg.b,k=pick([-1,0,1,2]);
  var fn=function(x){return Math.log(x)/Math.log(b)+k;};
  var feats=["valueAt","factor","domain"];if(k>=-1&&k<=1)feats.push("xint");
  var feat=pick(feats),q;
  var fig=function(pts){return functionPlotSVG(fn,0.02,bg.x1,-4,6,{gx:bg.gx,gy:1,labelX:true,labelY:true,points:pts||[]});};
  if(feat==="valueAt"){
    var m=pick(b===10?[1,2]:[1,2,3]),xv=Math.pow(b,m),yv=m+k;
    q=mcq("A quantity \\(y\\) is modelled against an input \\(x\\) by the logarithmic function graphed below, with a point marked on the curve. What is the value of \\(y\\) when \\(x = "+xv+"\\)?",
      ""+yv,dis3(yv,[m,k,yv+1]),
      "The marked point sits over \\(x = "+xv+"\\). Since \\("+xv+" = "+b+"^{"+m+"}\\), the logarithm contributes \\("+m+"\\) and the vertical shift contributes \\("+k+"\\), so \\(y = "+m+" + "+(k<0?"("+k+")":k)+" = "+yv+"\\). Reading the height of the marked point off the grid confirms it.",
      {feat:feat, shape:"feat-"+(feat),b:b,k:k,m:m});
    q.figure=fig([[xv,yv]]);
    return q;
  }
  if(feat==="factor"){
    q=mcq("A quantity \\(y\\) is modelled against an input \\(x\\) by the logarithmic function graphed below. When the input \\(x\\) is multiplied by \\("+b+"\\), what happens to \\(y\\)?",
      "It increases by exactly 1",
      ["It increases by "+b+" too","It is multiplied by "+b+" as well","It stays the same throughout"],
      "Multiplying the argument of a logarithm by its base raises the logarithm by exactly 1: \\(\\log_{"+b+"}("+b+"x) = \\log_{"+b+"} x + 1\\). Read it off the graph: equal multiplications of \\(x\\) always produce the same increase of 1 in \\(y\\), which is the defining behaviour of this model.",
      {feat:feat, shape:"feat-"+(feat),b:b,k:k});
    q.figure=fig([]);
    return q;
  }
  if(feat==="domain"){
    q=mcq("A quantity \\(y\\) is modelled against an input \\(x\\) by the logarithmic function graphed below. Which statement describes the possible inputs for this model?",
      MV("x > 0"),
      [MV("x \\ge 0"),"All real numbers",MV("x > 1")],
      "The curve has a vertical asymptote at \\(x = 0\\) and exists only to the right of it, because a logarithm is defined only for positive arguments: the inputs satisfy \\(x > 0\\). The outputs, by contrast, run over all real numbers.",
      {feat:feat, shape:"feat-"+(feat),b:b,k:k});
    q.figure=fig([]);
    return q;
  }
  var corr=k===0?"1":k===1?FR("1",""+b):""+b;
  var dsx=k===0?["0",""+b,FR("1",""+b)]:k===1?[""+b,"1",FR("1",""+(b*b))]:["1",FR("1",""+b),""+(b*b)];
  q=mcq("A quantity \\(y\\) is modelled against an input \\(x\\) by the logarithmic function graphed below. At what value of \\(x\\) does the graph cross the x-axis?",
    MV(corr),dsx.map(function(s){return MV(s);}),
    "The crossing has \\(y = 0\\), so the logarithm part must equal \\("+(0-k)+"\\): \\(\\log_{"+b+"} x = "+(0-k)+"\\), giving \\(x = "+b+"^{"+(0-k)+"} = "+corr+"\\). The shift moves the crossing away from the unshifted position \\(x = 1\\).",
    {feat:feat, shape:"feat-"+(feat),b:b,k:k});
  q.figure=fig([]);
  return q;
});
// LEVELBASIS: u5-context-model=one cued step
E("u5-context-model",5,["4.6"],1,"var",varset([
  function(){return mcq("The sound level of a noise, in decibels, is modelled by \\(L = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)\\), where \\(I\\) is the intensity of the sound and \\(I_0\\) is a reference intensity. A factory machine produces a sound with intensity \\(I = 10^{7} I_0\\). What is its sound level?",
    "70 dB",
    ["7 dB","17 dB","700 dB"],
    "Substitute: the ratio \\(\\frac{I}{I_0} = 10^{7}\\), and \\(\\log_{10} 10^{7} = 7\\), so \\(L = 10 \\times 7 = 70\\) dB. The 7 dB option stops after the logarithm and forgets the factor of 10 in the model.",{});},
  function(){return mcq("In a training program, the number of tasks a worker completes per hour after \\(t\\) practice sessions is modelled by \\(N = 25 + 5\\log_{2} t\\). How many tasks per hour does the model give after 32 sessions?",
    "50",
    ["30","185","45"],
    "Substitute \\(t = 32\\): \\(\\log_{2} 32 = 5\\), because \\(2^5 = 32\\). Then \\(N = 25 + 5 \\times 5 = 50\\). The 185 option multiplies 5 by 32 without taking the logarithm; the 45 option uses \\(\\log_{2} 32 = 4\\).",{});},
  function(){return mcq("A memory experiment models the percent of a word list a student recalls \\(t\\) days later as \\(R = 100 - 20\\log_{10} t\\). What percent does the model give after 100 days?",
    "60%",
    ["80%","96%","20%"],
    "Substitute \\(t = 100\\): \\(\\log_{10} 100 = 2\\), so \\(R = 100 - 20 \\times 2 = 60\\)%. The 80% option treats the logarithm as 1; the model subtracts 20 for every factor of 10 in the time, and 100 days is two factors of 10 past day 1.",{});}
]));
/* --- solving with logarithms (4.8) and applications (4.9) --- */
// LEVELBASIS: u5-solve-with-logs=taught procedure, multi-step
E("u5-solve-with-logs",5,["4.8"],2,"gen",function(){
  var shape=pick(["plain","plain","isolate","double","half"]);
  var b=pick([2,3,5,6,7,10]),c,tries=0;
  do{c=ri(15,400);tries++;}while((Math.pow(b,Math.round(Math.log(c)/Math.log(b)))===c||c===b)&&tries<60);
  if(shape==="plain"){
    return mcq("What is the solution of \\("+b+"^{x} = "+c+"\\)?",
      MV("x = "+FR("\\log "+c,"\\log "+b)),
      [MV("x = "+FR("\\log "+b,"\\log "+c)),MV("x = \\log "+FR(""+c,""+b)),MV("x = "+FR("\\log "+c,""+b))],
      "The bases cannot be matched, so take the logarithm of both sides and bring the exponent down with the power law: \\[ \\begin{aligned} "+b+"^{x} &= "+c+" \\\\ x \\log "+b+" &= \\log "+c+" \\\\ x &= "+FR("\\log "+c,"\\log "+b)+" \\end{aligned} \\] Any logarithm base works here, by the change-of-base formula. Dividing inside the logarithm, or forgetting to log the base, are the planted errors.",
      {shape:shape,b:b,c:c});
  }
  if(shape==="isolate"){
    var a=pick([2,3,4,5,6,7,8,9]),m=ri(12,90);tries=0;
    while(Math.pow(b,Math.round(Math.log(m)/Math.log(b)))===m&&tries<60){m=ri(12,90);tries++;}
    var cc=a*m;
    return mcq("What is the solution of \\("+a+" \\times "+b+"^{x} = "+cc+"\\)?",
      MV("x = "+FR("\\log "+m,"\\log "+b)),
      [MV("x = "+FR("\\log "+cc,"\\log "+b)),MV("x = "+FR("\\log "+b,"\\log "+m)),MV("x = "+FR("\\log "+(cc-a),"\\log "+b))],
      "Isolate the power first, then take logarithms of both sides: \\[ \\begin{aligned} "+a+" \\times "+b+"^{x} &= "+cc+" \\\\ "+b+"^{x} &= "+m+" \\\\ x \\log "+b+" &= \\log "+m+" \\\\ x &= "+FR("\\log "+m,"\\log "+b)+" \\end{aligned} \\] The coefficient is divided away, never subtracted, and skipping the isolation is the first distractor's error.",
      {shape:shape,b:b,a:a,m:m});
  }
  if(shape==="double"){
    return mcq("What is the solution of \\("+b+"^{2x} = "+c+"\\)?",
      MV("x = "+FR("\\log "+c,"2\\log "+b)),
      [MV("x = "+FR("\\log "+c,"\\log "+b)),MV("x = "+FR("2\\log "+c,"\\log "+b)),MV("x = "+FR("\\log "+b,"\\log "+c))],
      "Take logarithms of both sides; the power law brings the whole exponent \\(2x\\) down: \\[ \\begin{aligned} "+b+"^{2x} &= "+c+" \\\\ 2x \\log "+b+" &= \\log "+c+" \\\\ x &= "+FR("\\log "+c,"2\\log "+b)+" \\end{aligned} \\] The factor of 2 stays with the logarithm of the base; dropping it is the first distractor's error.",
      {shape:shape,b:b,c:c});
  }
  return mcq("What is the solution of \\("+b+"^{\\frac{x}{2}} = "+c+"\\)?",
    MV("x = "+FR("2\\log "+c,"\\log "+b)),
    [MV("x = "+FR("\\log "+c,"\\log "+b)),MV("x = "+FR("\\log "+c,"2\\log "+b)),MV("x = "+FR("\\log "+b,"\\log "+c))],
    "Take logarithms of both sides; the exponent here is \\(\\frac{x}{2}\\): \\[ \\begin{aligned} "+b+"^{\\frac{x}{2}} &= "+c+" \\\\ \\frac{x}{2} \\log "+b+" &= \\log "+c+" \\\\ x &= "+FR("2\\log "+c,"\\log "+b)+" \\end{aligned} \\] Solving for \\(x\\) doubles the logarithm ratio; halving it instead is the second distractor's error.",
    {shape:shape,b:b,c:c});
});
// LEVELBASIS: u5-two-bases=taught procedure, multi-step
E("u5-two-bases",5,["4.8"],2,"gen",function(){
  var shape=Math.random()<0.45?"twoexp":"coeff";
  if(shape==="twoexp"){
    var pr=pick([[3,2],[5,2],[5,3],[4,2],[10,2],[10,3]]),b1=pr[0],b2=pr[1],s=pick([1,2]);
    var num=(s===1?"\\log "+b2:s+"\\log "+b2),den="\\log "+b1+" - \\log "+b2;
    return mcq("What is the solution of \\("+b1+"^{x} = "+b2+"^{x + "+s+"}\\)?",
      MV("x = "+FR(num,den)),
      [MV("x = "+FR(num,"\\log "+b1+" + \\log "+b2)),MV("x = "+FR((s===1?"\\log "+b1:s+"\\log "+b1),den)),MV("x = "+FR(den,num))],
      "Take logarithms of both sides, expand, and collect the terms containing \\(x\\): \\[ \\begin{aligned} x \\log "+b1+" &= x \\log "+b2+" + "+num+" \\\\ x\\left("+den+"\\right) &= "+num+" \\\\ x &= "+FR(num,den)+" \\end{aligned} \\] The unknown sits in both exponents, so no common-base rewrite exists; the collection step is what makes the problem. Adding the logarithms in the denominator, or collecting on the wrong base, are the planted errors.",
      {shape:shape,b1:b1,b2:b2,s:s});
  }
  var pr2=pick([[3,2],[5,2],[5,3],[4,3],[10,5],[10,2]]),bb=pr2[0],dd=pr2[1];
  var a=pick([2,3,4,5,6,7,8,9]),m=pick([3,4,5,6,7,8,9,10,12,14,15]),cc=a*m,den2="\\log "+bb+" - \\log "+dd;
  return mcq("What is the solution of \\("+a+" \\times "+bb+"^{x} = "+cc+" \\times "+dd+"^{x}\\)?",
    MV("x = "+FR("\\log "+m,den2)),
    [MV("x = "+FR("\\log "+m,"\\log "+bb+" + \\log "+dd)),MV("x = "+FR("\\log "+cc,den2)),MV("x = "+FR(den2,"\\log "+m))],
    "Take logarithms of both sides and collect the terms containing \\(x\\); the constants combine into \\(\\log "+m+"\\) because \\(\\frac{"+cc+"}{"+a+"} = "+m+"\\): \\[ \\begin{aligned} x \\log "+bb+" - x \\log "+dd+" &= \\log "+m+" \\\\ x\\left("+den2+"\\right) &= \\log "+m+" \\\\ x &= "+FR("\\log "+m,den2)+" \\end{aligned} \\] Two different bases with the unknown in both exponents is exactly the situation logarithms are needed for.",
    {shape:shape,b:bb,d:dd,a:a,m:m});
});

// LEVELBASIS: u5-growth-time=taught procedure, multi-step
E("u5-growth-time",5,["4.9"],2,"gen",function(){
  if(Math.random()<0.5){
    var r=pick([2,3,4]),rw={2:"doubles",3:"triples",4:"quadruples"}[r],m=pick([3,4,5,6]);
    var A=pick([120,150,200,240,300,320,400,480,500,600,750,900]),T=A*Math.pow(r,m),k=pick([2,3,4,5,6]);
    var ctx=pick([
      {q:"A bacteria culture starts with "+A+" cells and "+rw+" every "+k+" hours. After how many hours will the culture contain "+T+" cells?",u:"hours"},
      {q:"A pond's trout population starts at "+A+" fish and "+rw+" every "+k+" years. After how many years will the population reach "+T+" fish?",u:"years"},
      {q:"An algae mat covers "+A+" square centimetres, and the covered area "+rw+" every "+k+" days. After how many days will it cover "+T+" square centimetres?",u:"days"}
    ]);
    return numq(ctx.q,
      m*k,0.01,
      "Model the amount as \\(P(t) = "+A+" \\times "+r+"^{t/"+k+"}\\) and set it equal to "+T+": \\[ \\begin{aligned} "+A+" \\times "+r+"^{t/"+k+"} &= "+T+" \\\\ "+r+"^{t/"+k+"} &= "+Math.pow(r,m)+" \\\\ \\frac{t}{"+k+"} &= "+m+" \\\\ t &= "+(m*k)+" \\end{aligned} \\] The third step is the logarithm step: with equal bases, the exponents must be equal.",
      {r:r,m:m,k:k});
  }
  var m2=pick([3,4,5,6]),A2=pick([64,128,192,256,320,384,448,512,640,768,896,960]),T2=A2/Math.pow(2,m2),k2=pick([3,4,5,6,8,10]);
  var ctx2=pick([
    {q:"A sample of a radioactive isotope starts with "+A2+" g and has a half-life of "+k2+" days. After how many days will only "+T2+" g remain?"},
    {q:"A patient is given "+A2+" mg of a medication. The amount in the bloodstream halves every "+k2+" hours. After how many hours will only "+T2+" mg remain?"},
    {q:"A rock sample contains "+A2+" g of a radioactive element with a half-life of "+k2+" years. After how many years will only "+T2+" g remain?"}
  ]);
  return numq(ctx2.q,
    m2*k2,0.01,
    "Model the amount as \\(P(t) = "+A2+" \\times \\left(\\frac{1}{2}\\right)^{t/"+k2+"}\\) and set it equal to "+T2+": \\[ \\begin{aligned} "+A2+" \\times \\left(\\frac{1}{2}\\right)^{t/"+k2+"} &= "+T2+" \\\\ \\left(\\frac{1}{2}\\right)^{t/"+k2+"} &= "+FR("1",""+Math.pow(2,m2))+" \\\\ \\frac{t}{"+k2+"} &= "+m2+" \\\\ t &= "+(m2*k2)+" \\end{aligned} \\] The amount must halve "+m2+" times, and each halving takes one half-life.",
    {m:m2,k:k2});
});
// LEVELBASIS: u5-catch-up=taught procedure, multi-step
E("u5-catch-up",5,["4.9"],2,"gen",function(){
  var f=pick([2,3]),k=pick([2,3,4]),s=pick([30,40,50,60,100,120,200,250,300,500]),B0=s*Math.pow(f,k);
  var ctx=pick([
    {pre:"Two bacteria colonies grow in identical tanks. Colony A starts with ",o:"Colony B",thing:" cells",us:"hour",up:"hours"},
    {pre:"Two chain messages spread through a school. Message A starts with ",o:"Message B",thing:" students",us:"day",up:"days"},
    {pre:"Two algae mats grow in a pond. Mat A starts with ",o:"Mat B",thing:" square centimetres",us:"day",up:"days"}
  ]);
  var other=ctx.o;
  return numq(ctx.pre+s+ctx.thing+" and multiplies by "+(f*f)+" every "+ctx.us+". "+other+" starts with "+B0+ctx.thing+" and multiplies by "+f+" every "+ctx.us+". After how many "+ctx.up+" are the two amounts equal?",
    k,0.001,
    "Set the two models equal, then rewrite both with the common base \\("+f+"\\) (taking \\(\\log_{"+f+"}\\) of both sides does the same job): \\[ \\begin{aligned} "+s+" \\times "+(f*f)+"^{t} &= "+B0+" \\times "+f+"^{t} \\\\ "+f+"^{2t} &= "+f+"^{"+k+" + t} \\\\ 2t &= "+k+" + t \\\\ t &= "+k+" \\end{aligned} \\] The faster grower starts behind by a factor of \\("+f+"^{"+k+"}\\) and gains one extra factor of \\("+f+"\\) per "+ctx.us+", so it needs exactly "+k+" "+ctx.up+" to draw level. Neither model alone shows this; the catch-up time appears only when the two are set equal.",
    {f:f,k:k,s:s});
});
/* --- logarithmic scales (4.10) --- */
// LEVELBASIS: u5-ph-scale=direct recall
E("u5-ph-scale",5,["4.10"],1,"gen",function(){
  var CTX={2:["lemon juice","vinegar"],3:["orange juice","apple juice"],4:["tomato juice","a carbonated soft drink"],5:["black coffee","rainwater"],6:["milk","human saliva"],7:["pure water","distilled water"],8:["seawater","a baking soda solution"],9:["a soap solution","a laundry detergent solution"]};
  var shape=pick(["findpH","findpH","findConc","compare","vsWater"]);
  if(shape==="findpH"){
    var p=pick([2,3,4,5,6,7,8,9]),ctx=pick(CTX[p]);
    return numq("A sample of "+ctx+" has a hydrogen ion concentration of \\(10^{-"+p+"}\\) mol/L. What is its pH?",
      p,0.001,
      "The pH is defined by \\(\\text{pH} = -\\log_{10}[H^{+}]\\). With \\([H^{+}] = 10^{-"+p+"}\\), the logarithm is \\(-"+p+"\\) and the negative sign in the definition gives \\(\\text{pH} = "+p+"\\). Each unit on the pH scale is a factor of 10 in the concentration.",
      {shape:shape,p:p});
  }
  if(shape==="findConc"){
    var p2=pick([2,3,4,5,6,7,8,9]),ctx2=pick(CTX[p2]);
    return mcq("A sample of "+ctx2+" has a pH of "+p2+". What is its hydrogen ion concentration, in mol/L?",
      MV("10^{-"+p2+"}"),
      [MV("10^{"+p2+"}"),MV("-10^{"+p2+"}"),MV(FR("1",""+p2))],
      "Invert the definition: \\([H^{+}] = 10^{-\\text{pH}} = 10^{-"+p2+"}\\) mol/L. The exponent carries the negative sign from the pH definition; dropping it is the first distractor's error.",
      {shape:shape,p:p2});
  }
  if(shape==="compare"){
    var p1=pick([2,3,4,5,6,7]),d=pick([1,2,3]),pB=p1+d;
    return numq("Solution A has a pH of "+p1+" and solution B has a pH of "+pB+". How many times as acidic is solution A as solution B?",
      Math.pow(10,d),0.001,
      "Acidity is the hydrogen ion concentration, and each pH unit is a factor of 10 in concentration. The pH values differ by \\("+d+"\\), so the concentrations differ by a factor of \\(10^{"+d+"} = "+Math.pow(10,d)+"\\). A lower pH means a higher concentration.",
      {shape:shape,p1:p1,d:d});
  }
  var p3=pick([2,3,4,5,6]),ctx3=pick(CTX[p3]);
  return numq("How many times as acidic is "+ctx3+" (pH "+p3+") as pure water (pH 7)?",
    Math.pow(10,7-p3),0.001,
    "Compare concentrations through the pH gap: \\(7 - "+p3+" = "+(7-p3)+"\\) pH units, and each unit is a factor of 10, so the concentration is \\(10^{"+(7-p3)+"} = "+Math.pow(10,7-p3)+"\\) times as large.",
    {shape:shape,p:p3});
});
// LEVELBASIS: u5-richter-decibel=one cued step
E("u5-richter-decibel",5,["4.10"],1,"gen",function(){
  var shape=pick(["db","db","richter","concept"]);
  if(shape==="db"){
    var L=[40,50,60,70,80,90,100,110,120],prs=[];
    L.forEach(function(x){L.forEach(function(y){if(y>x&&y-x<=60)prs.push([x,y]);});});
    var pr=pick(prs),L1=pr[0],L2=pr[1],dd=(L2-L1)/10;
    return numq("One sound measures "+L1+" dB and another measures "+L2+" dB. How many times as intense is the louder sound?",
      Math.pow(10,dd),0.001,
      "On the decibel scale, every increase of 10 dB multiplies the intensity by 10. The sounds differ by \\("+(L2-L1)+"\\) dB, which is \\("+dd+"\\) steps of 10 dB, so the intensity ratio is \\(10^{"+dd+"} = "+Math.pow(10,dd)+"\\).",
      {shape:shape,L1:L1,L2:L2});
  }
  if(shape==="richter"){
    var M1=pick([3.5,4,4.5,5,5.5,6,6.5,7,7.5]),d=pick([1,2,3]),M2=M1+d;
    return numq("An earthquake of magnitude "+fmt(M2,1)+" has how many times the amplitude of an earthquake of magnitude "+fmt(M1,1)+"?",
      Math.pow(10,d),0.001,
      "On the Richter scale, one full magnitude unit multiplies the amplitude by 10. The magnitudes differ by \\("+d+"\\), so the amplitudes differ by a factor of \\(10^{"+d+"} = "+Math.pow(10,d)+"\\). A magnitude "+fmt(M2,1)+" quake is far more than a little stronger than a magnitude "+fmt(M1,1)+" one.",
      {shape:shape,M1:M1,d:d});
  }
  if(Math.random()<0.5){
    var J=pick([10,20,30,40]),fac=Math.pow(10,J/10);
    return mcq("A sound's level increases by "+J+" dB. By what factor does its intensity increase?",
      ""+fac,dis3(fac,[J,J/10,fac*10]),
      "Every 10 dB is one factor of 10 in intensity. An increase of "+J+" dB is "+(J/10)+" such steps, so the intensity is multiplied by \\(10^{"+(J/10)+"} = "+fac+"\\), not by "+J+".",
      {shape:shape,J:J});
  }
  var d2=pick([1,2,3]),fac2=Math.pow(10,d2);
  return mcq("One earthquake has a magnitude "+d2+" units higher than another. By what factor is its amplitude greater?",
    ""+fac2,dis3(fac2,[10*d2,d2,fac2*10]),
    "Each Richter magnitude unit multiplies the amplitude by 10, so "+d2+" units multiply it by \\(10^{"+d2+"} = "+fac2+"\\). The scale is logarithmic: the factor grows by powers of 10, not by "+(10*d2)+".",
    {shape:shape,d:d2});
});
/* --- matching and characteristics (4.11, 4.14, 4.15) --- */
function pvStr(b,e){var v=powVal(b,1,e);return valStr(v[0],v[1]);}
// LEVELBASIS: u5-match-graph=taught procedure, multi-step
E("u5-match-graph",5,["4.11"],2,"gen",function(){
  var BS=[{b:2,d:"2",rec:"\\frac{1}{2}"},{b:3,d:"3",rec:"\\frac{1}{3}"},{b:4,d:"4",rec:"\\frac{1}{4}"},{b:10,d:"10",rec:"\\frac{1}{10}"},{b:0.5,d:"\\frac{1}{2}",rec:"2"},{b:1/3,d:"\\frac{1}{3}",rec:"3"},{b:0.25,d:"\\frac{1}{4}",rec:"4"}];
  var B=pick(BS),b=B.b,form=Math.random()<0.55?"k":"h";
  var expBase=b<1?"\\left("+B.d+"\\right)":B.d;
  if(form==="k"){
    var k=pick([-2,-1,0,1,2]),sh=function(v){return v>0?" + "+v:v<0?" - "+(-v):"";};
    var fn=function(x){return Math.log(x)/Math.log(b)+k;};
    var corr="y = "+lgS(B.d,"x")+sh(k);
    var q=mcq("Which equation matches the graphed function?",
      MV(corr),
      [MV("y = "+expBase+"^x"+sh(k)),MV("y = "+lgS(B.rec,"x")+sh(k)),MV("y = "+lgS(B.d,"x")+sh(k+1))],
      "The curve is "+(b>1?"increasing":"decreasing")+", has a vertical asymptote at \\(x = 0\\), and passes through \\((1, "+k+")\\): that fixes a logarithm with base \\("+B.d+"\\) and a vertical shift of \\("+k+"\\), namely \\("+corr+"\\). The exponential option has a horizontal asymptote instead, the reciprocal-base option runs the opposite way, and the last option shifts the graph one unit too far.",
      {form:form,b:B.d,k:k});
    q.figure=functionPlotSVG(fn,0.02,b===10?60:12,-5,5,{gx:b===10?10:(b===3||b===1/3?3:2),gy:1,labelX:true,labelY:true});
    return q;
  }
  var h=pick([-2,-1,1,2]),argS=linS(1,-h);
  var fn2=function(x){return Math.log(x-h)/Math.log(b);};
  var corr2="y = "+lgS(B.d,"\\left("+argS+"\\right)");
  var q2=mcq("Which equation matches the graphed function?",
    MV(corr2),
    [MV("y = "+lgS(B.d,"x")),MV("y = "+lgS(B.rec,"\\left("+argS+"\\right)")),MV("y = "+lgS(B.d,"\\left("+linS(1,-(h+1))+"\\right)"))],
    "The curve is "+(b>1?"increasing":"decreasing")+" with its vertical asymptote at \\(x = "+h+"\\), and it passes through \\(("+(h+1)+", 0)\\): the argument must be \\("+argS+"\\) with base \\("+B.d+"\\), namely \\("+corr2+"\\). The unshifted option puts the asymptote at 0, the reciprocal-base option runs the opposite way, and the last option shifts one unit too far.",
    {form:form,b:B.d,h:h});
  q2.figure=functionPlotSVG(fn2,h+0.02,(b===10?60:12)+Math.max(h,0),-5,5,{gx:b===10?10:(b===3||b===1/3?3:2),gy:1,labelX:true,labelY:true});
  return q2;
});
// LEVELBASIS: u5-graph-char=direct recall
E("u5-graph-char",5,["4.14"],1,"gen",function(){
  var form=Math.random()<0.5?"A":"B",b=pick([2,3]),q;
  if(form==="A"){
    var h=pick([-3,-2,-1,1,2,3]);
    var fn=function(x){return Math.log(x-h)/Math.log(b);};
    var feat=pick(["asymp","domain","xint"]);
    var figA=functionPlotSVG(fn,h+0.02,h+(b===2?10:12),-4,4,{gx:b===2?2:3,gy:1,labelX:true,labelY:true});
    if(feat==="asymp"){
      q=mcq("The graph shows a logarithmic function. What is the equation of its <b>vertical asymptote</b>?",
        MV("x = "+h),[MV("x = "+(-h)),MV("y = "+h),MV("x = "+(h+1))],
        "The curve climbs without bound as \\(x\\) approaches \\("+h+"\\) from the right, and it does not exist to the left: the argument of the logarithm reaches 0 at \\(x = "+h+"\\), so the vertical asymptote is \\(x = "+h+"\\).",
        {form:form,feat:feat, shape:"feat-"+(feat),b:b,h:h});
    } else if(feat==="domain"){
      q=mcq("The graph shows a logarithmic function. What is its <b>domain</b>?",
        MV("x > "+h),[MV("x > "+(-h)),MV("x < "+h),"All real numbers"],
        "The graph exists only for \\(x\\) greater than \\("+h+"\\), because the argument of a logarithm must be positive and the asymptote at \\(x = "+h+"\\) bounds the curve. The domain is \\(x > "+h+"\\); the range, not the domain, is all real numbers.",
        {form:form,feat:feat, shape:"feat-"+(feat),b:b,h:h});
    } else {
      q=mcq("The graph shows a logarithmic function. What is its <b>x-intercept</b>?",
        ""+(h+1),dis3(h+1,[h-1,1-h,h+3]),
        "The graph crosses the x-axis one unit to the right of its asymptote: a logarithm equals 0 when its argument is 1, and here the argument reaches 1 at \\(x = "+(h+1)+"\\).",
        {form:form,feat:feat, shape:"feat-"+(feat),b:b,h:h});
    }
    q.figure=figA;
    return q;
  }
  var k=pick([-2,-1,1,2]);
  var fn2=function(x){return Math.log(x)/Math.log(b)+k;};
  var feat2=pick(["xint","valueAt","range"]);
  var figB=functionPlotSVG(fn2,0.02,b===2?12:15,-4,4,{gx:b===2?2:3,gy:1,labelX:true,labelY:true});
  if(feat2==="xint"){
    var corr=pvStr(b,-k);
    q=mcq("The graph shows a logarithmic function. What is its <b>x-intercept</b>?",
      MV(corr),dis3s(corr,[pvStr(b,k),"1",pvStr(b,-k+(k>0?-1:1))],["0",""+(b+1),"2"]).map(function(s){return MV(s);}),
      "The crossing has \\(y = 0\\), and the graph is a logarithm of base \\("+b+"\\) shifted by \\("+k+"\\), so the logarithm part must equal \\("+(0-k)+"\\): the intercept is \\(x = "+b+"^{"+(0-k)+"} = "+corr+"\\). Reading where the curve crosses the axis confirms it.",
      {form:form,feat:feat2, shape:"feat-"+(feat2),b:b,k:k});
  } else if(feat2==="valueAt"){
    q=mcq("The graph shows a logarithmic function. What is the value of \\(y\\) when \\(x = "+b+"\\)?",
      ""+(1+k),dis3(1+k,[k,1,1-k]),
      "At \\(x = "+b+"\\) the logarithm of its own base contributes exactly 1, and the vertical shift adds \\("+k+"\\), so \\(y = 1 + "+(k<0?"("+k+")":k)+" = "+(1+k)+"\\), which matches the height of the curve over \\(x = "+b+"\\) on the graph.",
      {form:form,feat:feat2, shape:"feat-"+(feat2),b:b,k:k});
  } else {
    q=mcq("The graph shows a logarithmic function. What is its <b>range</b>?",
      "All real numbers",
      ["All y-values greater than "+k,"All y-values greater than 0",MV("x > 0")],
      "The curve rises through every height: as \\(x\\) grows the values climb without bound, and near the asymptote at \\(x = 0\\) they fall without bound. So the range is all real numbers; it is the domain that is restricted, to \\(x > 0\\).",
      {form:form,feat:feat2, shape:"feat-"+(feat2),b:b,k:k});
  }
  q.figure=figB;
  return q;
});
// LEVELBASIS: u5-eq-char=direct recall
E("u5-eq-char",5,["4.15"],1,"gen",function(){
  var form=pick(["a","k","h"]),b=pick([2,3,5,10]),eq,feat;
  if(form==="a"){
    var av=pick([2,3,-1,-2,-3]);
    eq="y = "+(av===-1?"-":av)+"\\log_{"+b+"} x";
    feat=pick(["xint","domain","valueAt","direction"]);
    if(feat==="xint")return mcq("Consider the function \\("+eq+"\\). What is its <b>x-intercept</b>?",
      "1",dis3s("1",["0",""+b,"-1"],["2"]),
      "The intercept has \\(y = 0\\), and the coefficient \\("+av+"\\) is not zero, so the logarithm itself must be 0: \\(\\log_{"+b+"} x = 0\\) at \\(x = 1\\), whatever the base and coefficient. The intercept is 1.",
      {form:form,feat:feat, shape:"feat-"+(feat),b:b,av:av});
    if(feat==="domain")return mcq("Consider the function \\("+eq+"\\). What is its <b>domain</b>?",
      MV("x > 0"),[MV("x \\ge 0"),MV("x < 0"),"All real numbers"],
      "A logarithm is defined only for positive arguments, and multiplying by the coefficient \\("+av+"\\) does not change that: the domain is \\(x > 0\\). It is the range that covers all real numbers.",
      {form:form,feat:feat, shape:"feat-"+(feat),b:b,av:av});
    if(feat==="valueAt")return mcq("Consider the function \\("+eq+"\\). What is the value of \\(y\\) when \\(x = "+(b*b)+"\\)?",
      ""+(2*av),dis3(2*av,[av,2,-2*av]),
      "At \\(x = "+(b*b)+" = "+b+"^2\\), the logarithm is 2, and the coefficient multiplies it: \\(y = "+av+" \\times 2 = "+(2*av)+"\\). The distractors forget the coefficient or forget the power in the argument.",
      {form:form,feat:feat, shape:"feat-"+(feat),b:b,av:av});
    return mcq("Consider the function \\("+eq+"\\). Which statement describes the function?",
      av>0?"It is increasing":"It is decreasing",
      [av>0?"It is decreasing":"It is increasing","It is constant","It has a maximum value"],
      "The base \\("+b+"\\) is greater than 1, so the logarithm itself increases; the coefficient \\("+av+"\\) is "+(av>0?"positive, which preserves the increase":"negative, which flips the graph and makes it decrease")+". So the function is "+(av>0?"increasing":"decreasing")+", with no maximum.",
      {form:form,feat:feat, shape:"feat-"+(feat),b:b,av:av});
  }
  if(form==="k"){
    var k=pick([-2,-1,1,2]);
    eq="y = \\log_{"+b+"} x"+(k>0?" + "+k:" - "+(-k));
    feat=pick(["xint","valueAt1","asymp"]);
    if(feat==="xint"){
      var corr=pvStr(b,-k);
      return mcq("Consider the function \\("+eq+"\\). What is its <b>x-intercept</b>?",
        MV(corr),dis3s(corr,[pvStr(b,k),"1",pvStr(b,-k+(k>0?-1:1))],["0","2"]).map(function(s){return MV(s);}),
        "Set \\(y = 0\\): the logarithm must equal \\("+(0-k)+"\\), so \\(x = "+b+"^{"+(0-k)+"} = "+corr+"\\). The vertical shift moves the intercept away from the unshifted value of 1.",
        {form:form,feat:feat, shape:"feat-"+(feat),b:b,k:k});
    }
    if(feat==="valueAt1")return mcq("Consider the function \\("+eq+"\\). What is the value of \\(y\\) when \\(x = 1\\)?",
      ""+k,dis3(k,[0,1,-k]),
      "Every logarithm is 0 at \\(x = 1\\), so only the shift survives: \\(y = 0 + "+(k<0?"("+k+")":k)+" = "+k+"\\).",
      {form:form,feat:feat, shape:"feat-"+(feat),b:b,k:k});
    return mcq("Consider the function \\("+eq+"\\). What is the equation of its <b>vertical asymptote</b>?",
      MV("x = 0"),[MV("y = "+k),MV("x = "+k),MV("y = 0")],
      "The shift is vertical, so it moves the graph up or down but not sideways: the argument still reaches 0 at \\(x = 0\\), and the vertical asymptote stays at \\(x = 0\\).",
      {form:form,feat:feat, shape:"feat-"+(feat),b:b,k:k});
  }
  var h=pick([-3,-2,-1,1,2,3]);
  eq="y = \\log_{"+b+"} \\left("+linS(1,-h)+"\\right)";
  feat=pick(["asymp","domain","xint"]);
  if(feat==="asymp")return mcq("Consider the function \\("+eq+"\\). What is the equation of its <b>vertical asymptote</b>?",
    MV("x = "+h),[MV("x = "+(-h)),MV("y = "+h),MV("x = "+(h+1))],
    "The asymptote sits where the argument is 0: \\("+linS(1,-h)+" = 0\\) gives \\(x = "+h+"\\). The shift inside the argument moves the asymptote sideways with it.",
    {form:form,feat:feat, shape:"feat-"+(feat),b:b,h:h});
  if(feat==="domain")return mcq("Consider the function \\("+eq+"\\). What is its <b>domain</b>?",
    MV("x > "+h),[MV("x > "+(-h)),MV("x < "+h),"All real numbers"],
    "The argument must be positive: \\("+linS(1,-h)+" > 0\\) means \\(x > "+h+"\\). The domain is \\(x > "+h+"\\); the range is all real numbers.",
    {form:form,feat:feat, shape:"feat-"+(feat),b:b,h:h});
  return mcq("Consider the function \\("+eq+"\\). What is its <b>x-intercept</b>?",
    ""+(h+1),dis3(h+1,[h-1,1-h,h+3]),
    "A logarithm is 0 when its argument is 1: \\("+linS(1,-h)+" = 1\\) gives \\(x = "+(h+1)+"\\), one unit to the right of the asymptote.",
    {form:form,feat:feat, shape:"feat-"+(feat),b:b,h:h});
});

/* --- Level 2 depth build, December 4, 2026: one new Level 2 entry for
   each Unit 5 indicator that was fragile (depth 1) or carried no
   Level 2 entry: 1.1, 1.2, 1.5, 4.2, 4.4, 4.6, 4.10, 4.14, 4.15.
   Each entry is single-coded and its worked solution performs only
   its own indicator's work. --- */
/* --- converting with a binomial or a fractional exponent (1.1) --- */
// LEVELBASIS: u5-convert-binomial=taught procedure, multi-step
E("u5-convert-binomial",5,["1.1"],2,"gen",function(){
  var shape=pick(["arg","exp","frac"]);
  if(shape==="arg"){
    var b=pick([2,3,4,5,6,7,8,9,10]),s=ri(1,9)*(Math.random()<0.5?1:-1),e=pick([2,3].filter(function(x){return x!==b;}));
    var arg=linS(1,-s),pow=b+"^{"+e+"}";
    return mcq("Which exponential equation is equivalent to \\("+lgS(b,arg)+" = "+e+"\\)?",
      MV(pow+" = "+arg),
      [MV(e+"^{"+b+"} = "+arg),MV(b+"^{"+arg+"} = "+e),MV(pow+" = "+linS(1,s))],
      "The base of the logarithm stays the base of the power, the value of the logarithm, \\("+e+"\\), becomes the exponent, and the whole argument, \\("+arg+"\\), becomes the result. The distractors swap the base with the exponent, put the argument up in the exponent, or drop the sign inside the argument. The equivalent exponential equation is <b>\\("+pow+" = "+arg+"\\)</b>.",
      {shape:shape,b:b,s:s,e:e});
  }
  if(shape==="exp"){
    var b2=pick([2,3,4,5,6,7,8,9,10]),s2=ri(1,9)*(Math.random()<0.5?1:-1),v=ri(11,99),t=0;
    while((v===b2||Math.pow(b2,Math.round(Math.log(v)/Math.log(b2)))===v)&&t<60){v=ri(11,99);t++;}
    var ex=linS(1,s2),lg=lgS(b2,""+v);
    return mcq("Which logarithmic equation is equivalent to \\("+b2+"^{"+ex+"} = "+v+"\\)?",
      MV(lg+" = "+ex),
      [MV(lgS(v,""+b2)+" = "+ex),MV(lg+" = "+linS(1,-s2)),MV(lgS(b2,ex)+" = "+v)],
      "The base of the power stays the base of the logarithm, the result \\("+v+"\\) becomes the argument, and the whole exponent, \\("+ex+"\\), becomes the value of the logarithm. The distractors use the result as the base, drop the sign inside the exponent, or put the exponent inside the logarithm instead. The equivalent logarithmic equation is <b>\\("+lg+" = "+ex+"\\)</b>.",
      {shape:shape,b:b2,s:s2,v:v});
  }
  var pr=pick([[4,32,5,2],[4,8,3,2],[9,27,3,2],[8,16,4,3],[25,125,3,2],[16,32,5,4],[32,16,4,5],[27,9,2,3],[9,3,1,2],[4,2,1,2],[8,4,2,3],[16,8,3,4],[25,5,1,2],[36,216,3,2],[100,1000,3,2],[8,32,5,3]]);
  var bb=pr[0],vv=pr[1],pp=pr[2],qq=pr[3],fr=FR(pp,qq),rfr=FR(qq,pp);
  if(Math.random()<0.5){
    return mcq("Which exponential equation is equivalent to \\("+lgS(bb,""+vv)+" = "+fr+"\\)?",
      MV(bb+"^{"+fr+"} = "+vv),
      [MV(fr+"^{"+bb+"} = "+vv),MV(bb+"^{"+vv+"} = "+fr),MV(vv+"^{"+fr+"} = "+bb)],
      "The base \\("+bb+"\\) stays the base of the power, the value of the logarithm, \\("+fr+"\\), becomes the exponent, and the argument \\("+vv+"\\) becomes the result. The distractors move the fractional exponent onto the wrong base or swap it with the argument. The equivalent exponential equation is <b>\\("+bb+"^{"+fr+"} = "+vv+"\\)</b>.",
      {shape:shape,b:bb,v:vv,p:pp,q:qq});
  }
  return mcq("Which logarithmic equation is equivalent to \\("+bb+"^{"+fr+"} = "+vv+"\\)?",
    MV(lgS(bb,""+vv)+" = "+fr),
    [MV(lgS(bb,fr)+" = "+vv),MV(lgS(vv,""+bb)+" = "+fr),MV(lgS(bb,""+vv)+" = "+rfr)],
    "The base \\("+bb+"\\) stays the base of the logarithm, the result \\("+vv+"\\) becomes the argument, and the fractional exponent \\("+fr+"\\) becomes the value of the logarithm. The distractors put the exponent inside the logarithm, use the result as the base, or flip the fractional exponent. The equivalent logarithmic equation is <b>\\("+lgS(bb,""+vv)+" = "+fr+"\\)</b>.",
    {shape:shape,b:bb,v:vv,p:pp,q:qq});
});
/* --- evaluating through a common base (1.2) --- */
// LEVELBASIS: u5-evaluate-common-base=taught procedure, multi-step
/* Converted December 16, 2026 under Jason's equivalent-expression standing
   rule: the assessed skill is rewriting the base and the argument as
   powers of a common base, and the options are the exponent fractions
   that rewriting produces, with distractors from the named errors
   (inverting the fraction, multiplying the exponents, losing the sign
   of the argument's exponent). It is registered bimodal (class a): the
   stripped written form keeps the single fraction as its answer. */
E("u5-evaluate-common-base",5,["1.2"],2,"gen",function(){
  var tr=pick([[2,2,5],[2,2,7],[2,2,-5],[2,2,-7],[3,2,5],[3,2,7],[3,2,-5],[3,2,-7],[5,2,5],[5,2,7],[5,2,-5],[2,4,3],[2,4,5],[2,4,7],[2,4,-3],[2,4,-5],[3,4,3],[3,4,5],[3,4,-3],[2,5,2],[2,5,3],[2,5,4],[2,5,6],[2,5,7],[2,5,-2],[2,5,-3],[2,5,-4]]);
  var c=tr[0],p=tr[1],q=tr[2],B=Math.pow(c,p),A=Math.pow(c,Math.abs(q));
  var argS=q>0?(""+A):FR("1",""+A);
  function frS(n,d){if(d<0){n=-n;d=-d;}var g=gcd2(n,d);n/=g;d/=g;return d===1?(""+n):FR(""+n,""+d);}
  var fs=frS(q,p);
  var argPow=q>0?(""+A+" = "+c+"^{"+q+"}"):("\\frac{1}{"+A+"} = "+c+"^{"+q+"}");
  return mcq("Without technology, determine the value of \\("+lgS(B,argS)+"\\)",
    MV(fs),
    [MV(frS(p,q)),MV(""+(q*p)),MV(frS(-q,p))],
    "Rewrite the base and the argument as powers of \\("+c+"\\): \\("+B+" = "+c+"^{"+p+"}\\) and \\("+argPow+"\\). The logarithm is the exponent \\(y\\) that satisfies \\[ \\begin{aligned} \\left("+c+"^{"+p+"}\\right)^{y} &= "+c+"^{"+q+"} \\\\ "+p+"y &= "+q+" \\\\ y &= "+fs+" \\end{aligned} \\] So the value is <b>\\("+lgS(B,argS)+" = "+fs+"\\)</b>.",
    {c:c,p:p,q:q});
});
/* --- approximating with technology, change of base (1.5) --- */
// LEVELBASIS: u5-approx-change-base=taught procedure, multi-step
E("u5-approx-change-base",5,["1.5"],2,"gen",function(){
  var b=pick([2,3,4,5,6,7,8,9,11,12]),n,tries=0;
  do{
    n=ri(Math.ceil(Math.pow(b,1.3)),Math.floor(Math.pow(b,5.5)));tries++;
  }while(Math.pow(b,Math.round(Math.log(n)/Math.log(b)))===n&&tries<80);
  var tv=Math.log(n)/Math.log(b),fl=Math.floor(tv),key=Math.round(tv*100)/100;
  return numq("Determine the approximate value of \\("+lgS(b,""+n)+"\\) with technology, to the nearest hundredth",
    key,0.006,
    "First bracket the value: \\("+b+"^{"+fl+"} = "+Math.pow(b,fl)+"\\) and \\("+b+"^{"+(fl+1)+"} = "+Math.pow(b,fl+1)+"\\), and \\("+n+"\\) lies between them, so the logarithm lies between \\("+fl+"\\) and \\("+(fl+1)+"\\). Now set the value equal to \\(x\\), rewrite in exponential form, and take the common logarithm of both sides: \\[ \\begin{aligned} "+b+"^{x} &= "+n+" \\\\ x &= \\frac{\\log "+n+"}{\\log "+b+"} \\\\ &= \\frac{"+fmt(Math.log10(n),4)+"}{"+fmt(Math.log10(b),4)+"} \\\\ &\\approx "+fmtF(key,2)+" \\end{aligned} \\] So the approximate value is <b>\\("+lgS(b,""+n)+" \\approx "+fmtF(key,2)+"\\)</b>.",
    {b:b,n:n});
});
/* --- best-fitting logarithmic model for near data (4.2) --- */
// LEVELBASIS: u5-data-fit-best=taught procedure, multi-step
E("u5-data-fit-best",5,["4.2"],2,"gen",function(){
  var mode=pick(["two","ten"]),B=mode==="two"?2:10;
  var steps=mode==="two"?[0,1,2,3,4,5]:[0,1,2,3];
  var xs=steps.map(function(i){return Math.pow(B,i);});
  var c=ri(2,9),d=pick([2,3,4]),t=0;while(d===c&&t<40){c=ri(2,9);t++;}
  var noise=[0].concat(steps.slice(1).map(function(){return pick([-0.3,-0.2,-0.1,0,0.1,0.2,0.3]);}));
  var ys=steps.map(function(i){return Math.round((c+d*i+noise[i])*10)/10;});
  var lt="\\log_{"+B+"} x",tbl=tblHTML(xs,ys,"x","y");
  var corr="y = "+c+" + "+d+lt,other=B===2?10:2,imax=steps.length-1;
  var ctx=mode==="two"?"A seedling's height, in centimetres, is recorded \\(x\\) weeks after planting. The measurements are shown in the table: ":"A wide tank is filled in stages. When \\(x\\) litres of water have been added, the depth of the water, in centimetres, is \\(y\\). The measurements are shown in the table: ";
  var lastErr=Math.abs(ys[imax]-(c+d*imax)),fitNote=lastErr<0.05?("matches the measured \\("+fmt(ys[imax],1)+"\\) exactly"):("lands within \\("+fmt(lastErr,1)+"\\) of the measured \\("+fmt(ys[imax],1)+"\\)");
  var q=mcq(ctx+tbl+" Which logarithmic function best models the data?",
    MV(corr),
    [MV("y = "+d+" + "+c+lt),MV("y = "+c+" + "+d+"\\log_{"+other+"} x"),MV("y = "+c+" + "+(d+1)+lt)],
    "Compare each candidate with the data, as a regression check does. At \\(x = 1\\) the logarithm is 0, so each model gives its constant term: the data start at \\("+fmt(ys[0],1)+"\\), which matches the constant \\("+c+"\\), not \\("+d+"\\) (the swapped option). Each time \\(x\\) is multiplied by \\("+B+"\\), the data rise by about \\("+d+"\\) (they climb from \\("+fmt(ys[0],1)+"\\) to \\("+fmt(ys[imax],1)+"\\) over \\("+imax+"\\) multiplications), so the coefficient of the logarithm is \\("+d+"\\) on base \\("+B+"\\): at \\(x = "+xs[imax]+"\\), the model \\("+corr+"\\) gives \\("+c+" + "+d+" \\times "+imax+" = "+(c+d*imax)+"\\), which "+fitNote+", while the base \\("+other+"\\) and coefficient \\("+(d+1)+"\\) options drift far from the later measurements. The best model is <b>\\("+corr+"\\)</b>.",
    {mode:mode,c:c,d:d});
  q.figure=functionPlotSVG(null,0,mode==="two"?34:1050,0,Math.ceil(c+d*imax+2),{gx:mode==="two"?4:100,gy:2,labelX:true,labelY:true,points:xs.map(function(x,i){return [x,ys[i]];})});
  return q;
});
/* --- reading a change off a graphed model (4.4) --- */
// LEVELBASIS: u5-interpret-change=taught procedure, multi-step
E("u5-interpret-change",5,["4.4"],2,"gen",function(){
  var b=pick([2,3]),k=pick([-1,0,1,2]);
  var fn=function(x){return Math.log(x)/Math.log(b)+k;};
  var CTX=[
    {q1:"The graph models the typing speed, in words per minute, of a student after \\(t\\) hours of practice.",yv:"speed",u:"words per minute",inp:"hours of practice"},
    {q1:"The graph models the height, in centimetres, of a tomato plant \\(t\\) weeks after it is planted.",yv:"height",u:"centimetres",inp:"weeks"}
  ];
  var cx=pick(CTX),feat=pick(["increase","increase","timeTo"]);
  var fig=function(pts){return functionPlotSVG(fn,0.02,Math.pow(b,4)+6,-4,7,{gx:b===2?2:3,gy:1,labelX:true,labelY:true,points:pts});};
  if(feat==="increase"){
    var m1=pick([1,2]),m2=m1+pick([2,3]);if(m2>4)m2=4;
    var x1=Math.pow(b,m1),x2=Math.pow(b,m2),y1=m1+k,y2=m2+k;
    var q=numq(cx.q1+" How many more "+cx.u+" does the model give after "+x2+" "+cx.inp+" than after "+x1+"?",
      y2-y1,0.01,
      "Read the two marked points off the graph: after \\("+x1+" "+cx.inp+"\\) the value is \\("+y1+" "+cx.u+"\\), and after \\("+x2+" "+cx.inp+"\\) it is \\("+y2+" "+cx.u+"\\). The increase is \\("+y2+" - "+y1+" = "+(y2-y1)+" "+cx.u+"\\). This is the behaviour the graph is showing: multiplying the time by \\("+Math.pow(b,m2-m1)+"\\) added "+(y2-y1)+" "+cx.u+"\\), and any equal multiplication of the time adds the same amount on a logarithmic model. The increase is <b>"+(y2-y1)+" "+cx.u+"</b>.",
      {feat:feat, shape:"feat-"+(feat),b:b,k:k,m1:m1,m2:m2});
    q.figure=fig([[x1,y1],[x2,y2]]);
    return q;
  }
  var m=pick([2,3,4]),xv=Math.pow(b,m),yv=m+k;
  var q2=numq(cx.q1+" After how many "+cx.inp+" does the model give a "+cx.yv+" of "+yv+" "+cx.u+"?",
    xv,0.01,
    "Find \\("+yv+"\\) on the vertical axis, move across to the curve, and then down to the horizontal axis: the marked point at that height is \\(("+xv+", "+yv+")\\), so the model reaches a "+cx.yv+" of \\("+yv+" "+cx.u+"\\) at \\(t = "+xv+"\\). The time is <b>"+xv+" "+cx.inp+"</b>.",
    {feat:feat, shape:"feat-"+(feat),b:b,k:k,m:m});
  q2.figure=fig([[xv,yv]]);
  return q2;
});
/* --- solving a logarithmic model for its input (4.6) --- */
// LEVELBASIS: u5-context-solve=taught procedure, multi-step
E("u5-context-solve",5,["4.6"],2,"gen",function(){
  var shape=pick(["learn","memory","vocab"]);
  if(shape==="learn"){
    var half=Math.random()<0.4;
    var A=pick([15,20,25,30]),B=half?pick([4,6]):pick([4,5,6]);
    var r=half?pick([3,4])+0.5:pick([3,4,5]);
    var T=A+B*r,t=Math.pow(2,r),key=half?Math.round(t):t;
    return numq("In a training program, the number of tasks a worker completes per hour after \\(t\\) practice sessions is modelled by \\(N = "+A+" + "+B+"\\log_{2} t\\). After how many sessions does the model give "+T+" tasks per hour"+(half?", to the nearest whole number":"")+"?",
      key,half?0.5:0.01,
      "Set the model equal to the target and solve for \\(t\\), using technology for the final power: \\[ \\begin{aligned} "+A+" + "+B+"\\log_{2} t &= "+T+" \\\\ \\log_{2} t &= "+fmt(r,1)+" \\\\ t &= 2^{"+fmt(r,1)+"} "+(half?("\\approx "+fmt(t,2)):("= "+t))+" \\end{aligned} \\] "+(half?"To the nearest whole number, the model gives "+T+" tasks per hour after ":"So the model gives "+T+" tasks per hour after ")+"<b>"+key+" sessions</b>.",
      {shape:shape,A:A,B:B,r:r});
  }
  if(shape==="memory"){
    var half2=Math.random()<0.4;
    var A2=pick([85,90,92,95]),B2=pick([15,18,20]);
    var r2=half2?pick([1,2])+0.5:pick([1,2,3]);
    var T2=A2-B2*r2,t2=Math.pow(10,r2),key2=half2?Math.round(t2):t2;
    return numq("A memory experiment models the percent of a word list a student recalls \\(t\\) days later as \\(R = "+A2+" - "+B2+"\\log_{10} t\\). After how many days does the model give a recall of "+fmt(T2,1)+"%"+(half2?", to the nearest whole number":"")+"?",
      key2,half2?0.5:0.01,
      "Set the model equal to the target and solve for \\(t\\), using technology for the final power: \\[ \\begin{aligned} "+A2+" - "+B2+"\\log_{10} t &= "+fmt(T2,1)+" \\\\ \\log_{10} t &= "+fmt(r2,1)+" \\\\ t &= 10^{"+fmt(r2,1)+"} "+(half2?("\\approx "+fmt(t2,1)):("= "+t2))+" \\end{aligned} \\] "+(half2?"To the nearest whole number, the model gives a recall of "+fmt(T2,1)+"% after ":"So the model gives a recall of "+fmt(T2,1)+"% after ")+"<b>"+key2+" days</b>.",
      {shape:shape,A:A2,B:B2,r:r2});
  }
  var A3=pick([200,300,400,500]),B3=pick([120,150,200,250]),r3=pick([2,3]);
  var T3=A3+B3*r3,t3=Math.pow(10,r3);
  return numq("A language app models the number of words a student can recognize after \\(t\\) days of study as \\(W = "+A3+" + "+B3+"\\log_{10} t\\). After how many days does the model give "+T3+" words?",
    t3,0.01,
    "Set the model equal to the target and solve for \\(t\\): \\[ \\begin{aligned} "+A3+" + "+B3+"\\log_{10} t &= "+T3+" \\\\ \\log_{10} t &= "+r3+" \\\\ t &= 10^{"+r3+"} = "+t3+" \\end{aligned} \\] So the model gives "+T3+" words after <b>"+t3+" days</b>.",
    {shape:shape,A:A3,B:B3,r:r3});
});
/* --- logarithmic scales with non-integer steps (4.10) --- */
// LEVELBASIS: u5-scale-factor=taught procedure, multi-step
E("u5-scale-factor",5,["4.10"],2,"gen",function(){
  var shape=pick(["ph","dbFactor","dbLevels"]);
  if(shape==="ph"){
    var p1=ri(25,60)/10,g=ri(12,28)/10,p2=p1+g;
    var ratio=Math.pow(10,g),key=Math.round(ratio);
    return numq("Solution A has a pH of "+fmt(p1,1)+" and solution B has a pH of "+fmt(p2,1)+". How many times as acidic is solution A as solution B? Give your answer to the nearest whole number.",
      key,0.5,
      "Acidity is the hydrogen ion concentration, and the pH definition gives \\([H^{+}] = 10^{-\\text{pH}}\\). Form the ratio of the two concentrations and subtract the exponents: \\[ \\frac{[H^{+}]_A}{[H^{+}]_B} = \\frac{10^{-"+fmt(p1,1)+"}}{10^{-"+fmt(p2,1)+"}} = 10^{"+fmt(p2,1)+" - "+fmt(p1,1)+"} = 10^{"+fmt(g,1)+"} \\approx "+fmt(ratio,1)+" \\] So solution A is about <b>"+key+" times</b> as acidic as solution B.",
      {shape:shape,p1:p1,g:g});
  }
  if(shape==="dbFactor"){
    var F=pick([40,60,80,150,250,400,600,800]),db=10*Math.log10(F),key2=Math.round(db);
    return numq("A sound's intensity is multiplied by "+F+". By how many decibels does its sound level increase? Give your answer to the nearest decibel.",
      key2,0.5,
      "On the decibel scale, multiplying the intensity by a factor \\(r\\) changes the level by \\(10\\log_{10} r\\) decibels. With \\(r = "+F+"\\), technology gives \\[ 10\\log_{10} "+F+" \\approx 10 \\times "+fmt(Math.log10(F),3)+" = "+fmt(db,1)+" \\] So the sound level increases by about <b>"+key2+" dB</b>.",
      {shape:shape,F:F});
  }
  var L1=ri(35,60),D=pick([23,29,34,36,41,43]),L2=L1+D,ratio2=Math.pow(10,D/10),key3=Math.round(ratio2);
  return numq("One sound measures "+L1+" dB and another measures "+L2+" dB. How many times as intense is the louder sound? Give your answer to the nearest whole number.",
    key3,0.5,
    "The levels differ by \\("+D+"\\) dB. Every 10 dB multiplies the intensity by 10, so a difference of \\("+D+"\\) dB multiplies the intensity by \\[ 10^{"+D+"/10} = 10^{"+fmt(D/10,1)+"} \\approx "+fmt(ratio2,0)+" \\] So the louder sound is about <b>"+key3+" times</b> as intense.",
    {shape:shape,L1:L1,D:D});
});
/* --- a pair of characteristics from a graph (4.14) --- */
// LEVELBASIS: u5-graph-char-pair=taught procedure, multi-step
E("u5-graph-char-pair",5,["4.14"],2,"gen",function(){
  var b=pick([2,3]),h=pick([-2,-1,1,2,3]),k=pick([-1,1]);
  var fn=function(x){return Math.log(x-h)/Math.log(b)+k;};
  var xiKey=k<0?(""+(h+b)):frN(h*b+1,b),xiWrong=k<0?frN(h*b+1,b):(""+(h+b));
  var stmt=function(dom,xi){return "The domain is \\(x > "+dom+"\\), and the x-intercept is \\("+xi+"\\)";};
  var eqS=lgS(b,linS(1,-h))+(k>0?" + "+k:" - "+(-k));
  var termS=k<0?(""+b):FR("1",""+b);
  var q=mcq("The graph shows a logarithmic function. Which statement gives its <b>domain</b> and its <b>x-intercept</b>?",
    stmt(h,xiKey),
    [stmt(-h,xiKey),stmt(h,xiWrong),stmt(h,""+(h+1))],
    "The curve climbs without bound as \\(x\\) approaches \\("+h+"\\) from the right and does not exist to the left, so its vertical asymptote is \\(x = "+h+"\\) and its domain is \\(x > "+h+"\\). Reading the shift off the graph, the function is \\(y = "+eqS+"\\): it crosses \\(y = "+k+"\\) at \\(x = "+(h+1)+"\\), where the logarithm is 0. For the x-intercept, set \\(y = 0\\): the logarithm must equal \\("+(0-k)+"\\), so \\("+linS(1,-h)+" = "+b+"^{"+(0-k)+"} = "+termS+"\\) and \\(x = "+xiKey+"\\). The statement is <b>"+stmt(h,xiKey)+"</b>.",
    {b:b,h:h,k:k});
  q.figure=functionPlotSVG(fn,h+0.02,h+(b===2?12:15),-4,5,{gx:1,gy:1,labelX:true,labelY:true});
  return q;
});
/* --- a pair of characteristics from an equation (4.15) --- */
// LEVELBASIS: u5-eq-char-pair=taught procedure, multi-step
E("u5-eq-char-pair",5,["4.15"],2,"gen",function(){
  var a=pick([1,-1,2]),b=pick([2,3,5,10]),h=pick([-3,-2,-1,1,2,3]);
  var k=a===2?pick([-2,2]):pick([-2,-1,1,2]);
  var e0=-k/a,arg=linS(1,-h),aTex=a===1?"":(a===-1?"-":""+a);
  var shiftS=k>0?" + "+k:" - "+(-k);
  var eq="y = "+aTex+lgS(b,arg)+shiftS;
  var termS=e0>0?(""+Math.pow(b,e0)):FR("1",""+Math.pow(b,-e0));
  var xi=e0>0?(""+(h+Math.pow(b,e0))):frN(h*Math.pow(b,-e0)+1,Math.pow(b,-e0));
  var xiWrong=e0>0?frN(h*Math.pow(b,e0)+1,Math.pow(b,e0)):(""+(h+Math.pow(b,-e0)));
  var stmt=function(asym,xiV){return "The vertical asymptote is \\(x = "+asym+"\\), and the x-intercept is \\("+xiV+"\\)";};
  return mcq("Consider the function \\("+eq+"\\). Which statement gives its <b>vertical asymptote</b> and its <b>x-intercept</b>?",
    stmt(h,xi),
    [stmt(-h,xi),stmt(h,xiWrong),stmt(h,""+(h+1))],
    "The asymptote sits where the argument is 0: \\("+arg+" = 0\\) gives \\(x = "+h+"\\). For the x-intercept, set \\(y = 0\\), move the constant across, and divide by the coefficient: \\[ \\begin{aligned} "+aTex+lgS(b,arg)+" &= "+(0-k)+" \\\\ "+lgS(b,arg)+" &= "+e0+" \\\\ "+arg+" &= "+b+"^{"+e0+"} = "+termS+" \\\\ x &= "+xi+" \\end{aligned} \\] The statement is <b>"+stmt(h,xi)+"</b>.",
    {a:a,b:b,h:h,k:k});
});
