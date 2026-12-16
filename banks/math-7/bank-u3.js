// Math 7 Unit 3 Fractions, Decimals and Percents question bank
// Cut verbatim from the standalone bank source
// (math-7-review/bank-src.js, lines 847 to 1623).
// CRMARKS: u3-cr-add-sub=3
// CRMARKS: u3-cr-mult=3
// CRMARKS: u3-cr-div=2
// CRMARKS: u3-cr-repeating-frac=2
// CRMARKS: u3-cr-percent=3
// CRMARKS: u3-cr-order-ops=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-order-mixed=2
// CRMARKS: u3-numberline-place=2
// CRMARKS: u3-numberline-mixed=2
// CRMARKS: u3-misplaced=2
// CRMARKS: u3-percent-convert=2
// CRMARKS: u3-frac-to-decimal=2
// CRMARKS: u3-repeating-predict=2
// CRMARKS: u3-decimal-to-fraction=2
// CRMARKS: u3-repeating-to-fraction=3
// CRMARKS: u3-add-sub-decimals=2
// CRMARKS: u3-frontend-sum=2
// CRMARKS: u3-mult-decimals=2
// CRMARKS: u3-frontend-prod-quot=2
// CRMARKS: u3-div-decimals=2
// CRMARKS: u3-tech-multdiv=3
// Level 2 depth build, December 7, 2026.
// CRMARKS: u3-predict-compare=2
// CRMARKS: u3-mixed-to-fraction=2
// CRMARKS: u3-approx-identify=2
// CRMARKS: u3-tech-two-step=3
// CRMARKS: u3-order-ops-dec=3
// CRMARKS: u3-percent-of=2
// CRMARKS: u3-tax-total=3
// CRMARKS: u3-reasonableness=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-order-mixed=a
// BIMODAL: u3-numberline-place=a
// BIMODAL: u3-numberline-mixed=a
// BIMODAL: u3-misplaced=a
// BIMODAL: u3-percent-convert=a
// BIMODAL: u3-frac-to-decimal=a
// BIMODAL: u3-repeating-predict=a
// BIMODAL: u3-decimal-to-fraction=a
// BIMODAL: u3-repeating-to-fraction=a
// BIMODAL: u3-add-sub-decimals=a
// BIMODAL: u3-frontend-sum=a
// BIMODAL: u3-mult-decimals=a
// BIMODAL: u3-frontend-prod-quot=a
// BIMODAL: u3-div-decimals=a
// BIMODAL: u3-tech-multdiv=a
// Level 2 depth build, December 7, 2026.
// BIMODAL: u3-predict-compare=b
// BIMODAL: u3-mixed-to-fraction=a
// BIMODAL: u3-approx-identify=b
// BIMODAL: u3-tech-two-step=a
// BIMODAL: u3-order-ops-dec=a
// BIMODAL: u3-percent-of=a
// BIMODAL: u3-tax-total=a
// BIMODAL: u3-reasonableness=b
/* ===== Unit 3 ===== */
/* Math 7 Unit 3: Fractions, Decimals and Percents. Helpers prefixed u3. */
function u3gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u3simp(n,d){var g=u3gcd(n,d);return [n/g,d/g];}
function u3fr(n,d){var s=u3simp(n,d);return "\\("+FR(s[0],s[1])+"\\)";}
function u3isRep(n,d){var s=u3simp(n,d),x=s[1];while(x%2===0)x/=2;while(x%5===0)x/=5;return x>1;}
/* Repetend length of n/d (November 26, 2026, ruling 6 on audit finding B7):
   0 when the decimal terminates, otherwise the multiplicative order of 10
   modulo the denominator with its factors 2 and 5 stripped. */
function u3repLen(n,d){var s=u3simp(n,d),x=s[1];while(x%2===0)x/=2;while(x%5===0)x/=5;if(x===1)return 0;var r=1,len=0;do{r=(r*10)%x;len++;}while(r!==1&&len<100);return len;}
function u3decStr(v){return "0."+v+"...";}
function u3repStr(n,d){
  if(d===9)return "0."+n+""+n+""+n+"...";
  if(d===3){var g=n*3;return "0."+g+""+g+""+g+"...";}
  if(d===6)return n===1?"0.1666...":"0.8333...";
  var p=9*n;var ps=(p<10?"0":"")+p;return "0."+ps+ps+"...";
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-add-sub-decimals
// CONTEXT: u3-mult-decimals
// CONTEXT: u3-div-decimals
// CONTEXT: u3-tech-multdiv
// CONTEXT: u3-tax-total
// CONTEXT: u3-cr-add-sub
// CONTEXT: u3-cr-mult
// CONTEXT: u3-cr-div
// CONTEXT: u3-cr-percent
// CONTEXT: u3-tech-two-step
// CONTEXT: u3-percent-of
// CONTEXT: u3-mixed-to-fraction
E("u3-order-mixed", 3, ["3.3","3.2","3.4"], 2, "gen", function(){
  var vals=[],guard=0;
  while(vals.length<4&&guard++<200){var v=ri(12,96);if(vals.indexOf(v)<0)vals.push(v);}
  if(vals.length<4)vals=[24,45,63,88];
  var forms=["dec","fra","pct","raw"];
  var rend=function(v,f){
    if(f==="dec")return fmt(v/100);
    if(f==="fra")return u3simp(v,100)[0]+"/"+u3simp(v,100)[1];
    if(f==="pct")return v+"%";
    return v+"/100";
  };
  var items=vals.map(function(v,i){return {v:v,s:rend(v,forms[i])};});
  var asc=items.slice().sort(function(a,b){return a.v-b.v;});
  var join=function(arr){return arr.map(function(x){return x.s;}).join(", ");};
  var correct=join(asc);
  var desc=asc.slice().reverse();
  var sw1=[asc[1],asc[0],asc[2],asc[3]];
  var sw2=[asc[0],asc[1],asc[3],asc[2]];
  var sol="Write each number as a decimal: "+asc.map(function(x){return x.s+" = "+fmt(x.v/100);}).join(", ")+". In ascending order: <b>"+correct+"</b>.";
  return mcq("Write the numbers in ascending order (smallest to largest): "+join(items)+".",
    {t:correct, fb:"Correct: converting each to a decimal gives the order shown."},
    [{t:join(desc), fb:"That is descending order (largest first); the question asks for ascending."},
     {t:join(sw1), fb:"The first two numbers are swapped: compare their decimal values."},
     {t:join(sw2), fb:"The last two numbers are swapped: compare their decimal values."}],
    sol, {vals:vals});
}, ["Convert every number to the same form, such as decimals, before comparing.", "Start by writing each fraction and percent as a decimal."]);

E("u3-numberline-place", 3, ["3.1","3.4"], 1, "gen", function(){
  var dens=[3,4,5,6,7,8,9,10,11,12];
  var d=pick(dens), n=ri(1,d-1), p=n/d;
  var cx=30+270*p;
  var fig='<svg viewBox="0 0 330 78" width="330" height="78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line from 0 to 1 with a dot marked">'
    +'<line x1="30" y1="42" x2="300" y2="42" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="30" y1="36" x2="30" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="165" y1="36" x2="165" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="300" y1="36" x2="300" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<circle cx="'+fmt(cx,1)+'" cy="42" r="5" fill="'+FIG_ACC+'"/>'
    +_txt(30,64,"0",12,false)+_txt(165,64,"1/2",12,false)+_txt(300,64,"1",12,false)
    +_txt(cx,18,"?",13,true)+'</svg>';
  var cand=[[n+1,d],[n-1,d],[d-n,d],[n,d+1],[n+1,d+2],[1,d],[n+2,d]];
  var seenV={}; seenV[fmt(p,6)]=1; var ds=[];
  for(var i=0;i<cand.length&&ds.length<3;i++){
    var cn=cand[i][0],cd=cand[i][1];
    if(cn<=0||cd<=0)continue;
    var cv=cn/cd, key=fmt(cv,6);
    if(seenV[key])continue; seenV[key]=1;
    ds.push({t:"\\("+FR(cn,cd)+"\\)", fb:"That fraction marks a different point: compare its size with the benchmarks 0, 1/2 and 1."});
  }
  var q=mcq("The dot on the number line marks a number. Which fraction is at the dot?",
    {t:"\\("+FR(n,d)+"\\)", fb:"Yes: the dot sits at "+n+" of the "+d+" equal parts between 0 and 1."},
    ds,
    "The line from 0 to 1 is split into "+d+" equal parts and the dot is on part "+n+", so the dot marks "+u3fr(n,d)+". The answer is <b>"+u3fr(n,d)+"</b>.",
    {n:n,d:d});
  q.figure=fig;
  return q;
}, ["Use the benchmarks 0, 1/2 and 1 to narrow down where the dot sits.", "Start by deciding which half of the line the dot is in, then count equal parts."]);

E("u3-numberline-mixed", 3, ["3.2","3.1"], 2, "gen", function(){
  var dens=[2,3,4,5,6,8,10,12];
  var d=pick(dens), w=ri(1,2), n=ri(1,d-1), val=w+n/d;
  var cx=25+93.3*val;
  var fig='<svg viewBox="0 0 330 78" width="330" height="78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line from 0 to 3 with a dot marked">'
    +'<line x1="25" y1="42" x2="305" y2="42" stroke="'+FIG_INK+'" stroke-width="2"/>';
  [0,1,2,3].forEach(function(k){fig+='<line x1="'+fmt(25+93.3*k,1)+'" y1="36" x2="'+fmt(25+93.3*k,1)+'" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'+_txt(25+93.3*k,64,String(k),12,false);});
  fig+='<circle cx="'+fmt(cx,1)+'" cy="42" r="5" fill="'+FIG_ACC+'"/>'+_txt(cx,18,"?",13,true)+'</svg>';
  function mt(ww,nn,dd){return "\\("+ww+FR(nn,dd)+"\\)";}
  var cand=[{t:mt(w,n+1,d),v:w+(n+1)/d},{t:mt(w+1,n,d),v:w+1+n/d},{t:mt(w,d-n,d),v:w+(d-n)/d},{t:"\\("+(w+1)+"\\)",v:w+1},{t:mt(w,n,d+2),v:w+n/(d+2)}];
  var seenV={}; seenV[fmt(val,6)]=1; var ds=[];
  for(var i=0;i<cand.length&&ds.length<3;i++){
    var key=fmt(cand[i].v,6);
    if(seenV[key])continue; seenV[key]=1;
    ds.push({t:cand[i].t, fb:"That number marks a different point: check the whole-number part first, then the fraction part."});
  }
  var q=mcq("The dot on the number line marks a number. Which number is at the dot?",
    {t:mt(w,n,d), fb:"Yes: the dot is past "+w+" by "+n+" of the "+d+" equal parts in one unit."},
    ds,
    "The dot lies between "+w+" and "+(w+1)+", at "+n+" of the "+d+" equal parts of that unit, so it marks \\("+w+FR(n,d)+"\\). The answer is <b>\\("+w+FR(n,d)+"\\)</b>.",
    {w:w,n:n,d:d});
  q.figure=fig;
  return q;
}, ["First find which two whole numbers the dot sits between.", "Start with the whole-number part, then count the equal parts inside that unit."]);

E("u3-between", 3, ["3.5","3.3"], 1, "gen", function(){
  if(ri(0,1)===0){
    var t=ri(1,8), a=t/10+ri(0,3)/100, step=ri(3,6)/100, b=a+step;
    var c=a+ri(1,Math.round(step*100)-1)/100;
    var sol="Any number greater than "+fmtF(a,2)+" and less than "+fmtF(b,2)+" works. "+fmtF(c,2)+" sits between them. The answer is <b>"+fmtF(c,2)+"</b>.";
    return mcq("Which number lies between "+fmtF(a,2)+" and "+fmtF(b,2)+"?",
      {t:fmtF(c,2), fb:"Yes: "+fmtF(c,2)+" is greater than "+fmtF(a,2)+" and less than "+fmtF(b,2)+"."},
      [{t:fmtF(a-0.02,2), fb:"That number is smaller than "+fmtF(a,2)+", so it is outside the pair."},
       {t:fmtF(b+0.02,2), fb:"That number is larger than "+fmtF(b,2)+", so it is outside the pair."},
       {t:fmtF(b+0.07,2), fb:"That number is larger than "+fmtF(b,2)+", so it is outside the pair."}],
      sol, {mode:"dec",shape:"dec", a:a, b:b});
  }
  var dens=[4,5,6,8,10], d=pick(dens), n=ri(1,d-2);
  var lo=[n,d], hi=[n+1,d], mid=u3simp(2*n+1,2*d);
  var below=u3simp(2*n-1,2*d), above=u3simp(2*n+3,2*d);
  var sol2="Use a common denominator of "+(2*d)+": the numbers are "+u3fr(2*n,2*d)+" and "+u3fr(2*n+2,2*d)+", so "+u3fr(mid[0],mid[1])+" lies between them. The answer is <b>"+u3fr(mid[0],mid[1])+"</b>.";
  return mcq("Which fraction lies between \\("+FR(lo[0],lo[1])+"\\) and \\("+FR(hi[0],hi[1])+"\\)?",
    {t:u3fr(mid[0],mid[1]), fb:"Yes: with denominator "+(2*d)+" it falls between the two given fractions."},
    [{t:u3fr(below[0],below[1]), fb:"That fraction is smaller than the first given fraction."},
     {t:u3fr(above[0],above[1]), fb:"That fraction is larger than the second given fraction."},
     {t:u3fr(lo[0],lo[1]), fb:"That is the endpoint itself, not a number between the pair."}],
    sol2, {mode:"frac",shape:"frac", n:n, d:d});
}, ["A number between two numbers is larger than the smaller one and smaller than the larger one.", "Start by comparing each choice with both given numbers."]);

E("u3-misplaced", 3, ["3.6","3.3"], 2, "var", varset([
  function(){ return mcq("The numbers 0.3, \\("+FR(2,5)+"\\), 0.35, \\("+FR(3,4)+"\\) were meant to be in ascending order. Which number is incorrectly placed?",
    {t:"0.35", fb:"Yes: 0.35 is less than 2/5 = 0.4, so it should come before 2/5."},
    [{t:"0.30", fb:"0.3 is the smallest value, so it belongs first."},
     {t:"\\("+FR(2,5)+"\\)", fb:"2/5 = 0.4 belongs after 0.35 and before 0.75; it is not the misplaced one."},
     {t:"\\("+FR(3,4)+"\\)", fb:"3/4 = 0.75 is the largest value, so it belongs last."}],
    "As decimals the values are 0.3, 0.4, 0.35, 0.75. The value 0.35 drops below the one before it, so <b>0.35</b> is incorrectly placed.", {s:1}); },
  function(){ return mcq("The numbers \\("+FR(1,4)+"\\), 0.3, \\("+FR(3,5)+"\\), 0.55 were meant to be in ascending order. Which number is incorrectly placed?",
    {t:"0.55", fb:"Yes: 0.55 is less than 3/5 = 0.6, so it should come before 3/5."},
    [{t:"\\("+FR(1,4)+"\\)", fb:"1/4 = 0.25 is the smallest value, so it belongs first."},
     {t:"0.30", fb:"0.3 sits between 0.25 and 0.6, so its place is fine."},
     {t:"\\("+FR(3,5)+"\\)", fb:"3/5 = 0.6 belongs before 0.55 in a correct list; the error is 0.55 after it."}],
    "As decimals the values are 0.25, 0.3, 0.6, 0.55. The value 0.55 drops below the one before it, so <b>0.55</b> is incorrectly placed.", {s:2}); },
  function(){ return mcq("The numbers 0.15, \\("+FR(1,5)+"\\), 0.28, \\("+FR(1,4)+"\\) were meant to be in ascending order. Which number is incorrectly placed?",
    {t:"\\("+FR(1,4)+"\\)", fb:"Yes: 1/4 = 0.25 is less than 0.28, so it should come before 0.28."},
    [{t:"0.15", fb:"0.15 is the smallest value, so it belongs first."},
     {t:"\\("+FR(1,5)+"\\)", fb:"1/5 = 0.2 sits between 0.15 and 0.28, so its place is fine."},
     {t:"0.28", fb:"0.28 belongs before 1/4 in a correct list; the error is 1/4 after it."}],
    "As decimals the values are 0.15, 0.2, 0.28, 0.25. The value 0.25 drops below the one before it, so <b>1/4</b> is incorrectly placed.", {s:3}); },
  function(){ return mcq("The numbers \\("+FR(3,8)+"\\), 0.42, \\("+FR(1,2)+"\\), 0.48 were meant to be in ascending order. Which number is incorrectly placed?",
    {t:"0.48", fb:"Yes: 0.48 is less than 1/2 = 0.5, so it should come before 1/2."},
    [{t:"\\("+FR(3,8)+"\\)", fb:"3/8 = 0.375 is the smallest value, so it belongs first."},
     {t:"0.42", fb:"0.42 sits between 0.375 and 0.5, so its place is fine."},
     {t:"\\("+FR(1,2)+"\\)", fb:"1/2 = 0.5 belongs before 0.48 in a correct list; the error is 0.48 after it."}],
    "As decimals the values are 0.375, 0.42, 0.5, 0.48. The value 0.48 drops below the one before it, so <b>0.48</b> is incorrectly placed.", {s:4}); },
  function(){ return mcq("The numbers 0.62, \\("+FR(7,10)+"\\), 0.68, \\("+FR(4,5)+"\\) were meant to be in ascending order. Which number is incorrectly placed?",
    {t:"0.68", fb:"Yes: 0.68 is less than 7/10 = 0.7, so it should come before 7/10."},
    [{t:"0.62", fb:"0.62 is the smallest value, so it belongs first."},
     {t:"\\("+FR(7,10)+"\\)", fb:"7/10 = 0.7 belongs before 0.68 in a correct list; the error is 0.68 after it."},
     {t:"\\("+FR(4,5)+"\\)", fb:"4/5 = 0.8 is the largest value, so it belongs last."}],
    "As decimals the values are 0.62, 0.7, 0.68, 0.8. The value 0.68 drops below the one before it, so <b>0.68</b> is incorrectly placed.", {s:5}); },
  function(){ return mcq("The numbers 0.9, \\("+FR(4,5)+"\\), 0.85, \\("+FR(1,2)+"\\) were meant to be in descending order. Which number is incorrectly placed?",
    {t:"0.85", fb:"Yes: in descending order 0.85 should come before 4/5 = 0.8, not after it."},
    [{t:"0.90", fb:"0.9 is the largest value, so it belongs first in descending order."},
     {t:"\\("+FR(4,5)+"\\)", fb:"4/5 = 0.8 belongs after 0.85 in a correct list; the error is 0.85 after it."},
     {t:"\\("+FR(1,2)+"\\)", fb:"1/2 = 0.5 is the smallest value, so it belongs last."}],
    "As decimals the values are 0.9, 0.8, 0.85, 0.5. In descending order each value should drop, but 0.85 rises above 0.8, so <b>0.85</b> is incorrectly placed.", {s:6}); }
]), ["Convert each number to a decimal and watch for the place where the order breaks.", "Start by writing the decimal value of each fraction in the list."]);

E("u3-percent-convert", 3, ["3.7"], 1, "gen", function(){
  var p=ri(2,98);
  if(ri(0,1)===0){
    var s=u3simp(p,100);
    var pool=[[p,100],[100-p,100],[p,10],[p+100,100],[100,p]];
    var seen={}; seen[fmt(p/100,6)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var cv=pool[i][0]/pool[i][1], key=fmt(cv,6);
      if(seen[key])continue; seen[key]=1;
      var ss=u3simp(pool[i][0],pool[i][1]);
      ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"That fraction has a different value: a percent is a part out of 100, then simplify."});
    }
    return mcq("Write "+p+"% as a fraction in lowest terms.",
      {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Yes: "+p+"% = "+p+"/100, which simplifies to the fraction shown."},
      ds,
      "\\[ \\begin{aligned} "+p+"\\% &= "+FR(p,100)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] The answer is <b>\\("+FR(s[0],s[1])+"\\)</b>.",
      {mode:"frac",shape:"frac", p:p});
  }
  var cor=p/100;
  var pool2=[p/10,p/1000,(100+p)/100,p,cor+0.1];
  var seen2={}; seen2[fmt(cor,6)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    var key2=fmt(pool2[j],6);
    if(seen2[key2])continue; seen2[key2]=1;
    ds2.push({t:fmt(pool2[j],3), fb:"That decimal shifts the percent by the wrong number of places: divide by 100."});
  }
  ds2=precPair(fmt(cor),ds2);
  return mcq("Write "+p+"% as a decimal.",
    {t:fmt(cor), fb:"Yes: dividing "+p+" by 100 moves the decimal point two places left."},
    ds2,
    "A percent is out of 100, so \\("+p+"\\% = "+p+" \\div 100 = "+fmt(cor)+"\\). The answer is <b>"+fmt(cor)+"</b>.",
    {mode:"dec",shape:"dec", p:p});
}, ["Percent means out of 100.", "Start by writing the percent over 100, then simplify or divide."]);

E("u3-frac-to-decimal", 3, ["3.11"], 1, "gen", function(){
  var dens=[2,4,5,8,10,20,25,40,50];
  var d=pick(dens), w=ri(0,2), n=ri(1,d-1);
  var v=(w*d+n)/d;
  var pool=[v+0.1,v-0.1,v+0.02,v-0.02,v+1,v+0.5];
  var seen={}; seen[fmt(v,4)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(pool[i]<=0)continue;
    var key=fmt(pool[i],4);
    if(seen[key])continue; seen[key]=1;
    ds.push({t:fmt(pool[i],3), fb:"That decimal has a different value: divide the numerator by the denominator to check."});
  }
  ds=precPair(fmt(v,3),ds);
  var num=w*d+n;
  return mcq("Write \\("+FR(num,d)+"\\) as a decimal.",
    {t:fmt(v,3), fb:"Yes: "+num+" divided by "+d+" gives this decimal."},
    ds,
    "\\[ \\begin{aligned} "+FR(num,d)+" &= "+num+" \\div "+d+" \\\\ &= "+fmt(v,3)+" \\end{aligned} \\] The answer is <b>"+fmt(v,3)+"</b>.",
    {num:num, d:d});
}, ["A fraction is a division: numerator divided by denominator.", "Start by dividing the top number by the bottom number."]);

E("u3-repeating-predict", 3, ["3.8","3.11"], 1, "gen", function(){
  var mode=ri(0,2);
  if(mode===0){
    var k=ri(3,10), dig=9*k, ds=(dig<10?"0":"")+dig;
    var d1=9*(k+1), d2=9*(k-1);
    return mcq("Patterns: \\("+FR(1,11)+"\\) = 0.0909..., \\("+FR(2,11)+"\\) = 0.1818.... Using the pattern, what is \\("+FR(k,11)+"\\) as a decimal?",
      {t:"0."+ds+ds+"...", fb:"Yes: the repeating block is 9 times "+k+", written as two digits."},
      [{t:"0."+((d1<10?"0":"")+d1)+((d1<10?"0":"")+d1)+"...", fb:"That block is 9 times "+(k+1)+": one step too far in the pattern."},
       {t:"0."+((d2<10?"0":"")+d2)+((d2<10?"0":"")+d2)+"...", fb:"That block is 9 times "+(k-1)+": one step short in the pattern."},
       {t:"0."+k+""+k+"...", fb:"That repeats the numerator itself; the block for elevenths is 9 times the numerator."}],
      "Each numerator adds another 0.0909..., so the repeating block for \\("+FR(k,11)+"\\) is \\(9 \\times "+k+" = "+dig+"\\), written with two digits. The answer is <b>0."+ds+ds+"...</b>.",
      {mode:"p11",shape:"p11", k:k});
  }
  if(mode===1){
    var m=ri(12,96);
    return mcq("Patterns: \\("+FR(1,99)+"\\) = 0.0101..., \\("+FR(2,99)+"\\) = 0.0202.... Using the pattern, what is \\("+FR(m,99)+"\\) as a decimal?",
      {t:"0."+m+""+m+"...", fb:"Yes: for ninety-ninths the numerator itself repeats as a two-digit block."},
      [{t:"0."+(m+1)+""+(m+1)+"...", fb:"That block is one more than the numerator: copy the numerator exactly."},
       {t:"0."+(m-1)+""+(m-1)+"...", fb:"That block is one less than the numerator: copy the numerator exactly."},
       {t:"0."+m+"...", fb:"That shows the block only once with no repeat shown; a repeating decimal keeps going."}],
      "For ninety-ninths, the two-digit numerator repeats: \\("+FR(m,99)+"\\) = 0."+m+""+m+".... The answer is <b>0."+m+""+m+"...</b>.",
      {mode:"p99",shape:"p99", m:m});
  }
  var pairs=[[1,9],[2,9],[4,9],[5,9],[7,9],[8,9],[1,3],[2,3],[1,6],[5,6],[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11]];
  var pr=pick(pairs), n=pr[0], d=pr[1], cor=u3repStr(n,d);
  var alt1=cor.replace(/3/g,"4").replace(/6/g,"7");
  var ds3=[alt1, "0."+n+"...", "0."+n+""+d+"..."].filter(function(x){return x!==cor;});
  var seen3={}; var out=[];
  ds3.forEach(function(x){if(!seen3[x]){seen3[x]=1;out.push(x);}});
  while(out.length<3)out.push("0."+(n+1)+""+(n+1)+"...");
  return mcq("Write \\("+FR(n,d)+"\\) as a decimal.",
    {t:cor, fb:"Yes: dividing "+n+" by "+d+" gives this repeating decimal."},
    out.slice(0,3).map(function(x){return {t:x, fb:"That decimal has different repeating digits: divide the numerator by the denominator to check."};}),
    "\\("+FR(n,d)+" = "+n+" \\div "+d+" = "+cor+"\\), and the digits keep repeating. The answer is <b>"+cor+"</b>.",
    {mode:"direct",shape:"direct", n:n, d:d});
}, ["Look at how the repeating block changes as the numerator grows.", "Start by checking the pattern for the smallest numerators, then extend it."]);

E("u3-match-decimals", 3, ["3.9","3.11"], 2, "var", varset([
  function(){ return mcq("Which matching of a fraction to its decimal is correct?",
    {t:"\\("+FR(3,8)+"\\) = 0.375", fb:"Yes: 3 divided by 8 is 0.375."},
    [{t:"\\("+FR(1,4)+"\\) = 0.14", fb:"1/4 = 0.25: the digits of the fraction are not its decimal."},
     {t:"\\("+FR(2,5)+"\\) = 0.25", fb:"2/5 = 0.4: the digits of the fraction are not its decimal."},
     {t:"\\("+FR(5,8)+"\\) = 0.58", fb:"5/8 = 0.625: the digits of the fraction are not its decimal."}],
    "Divide each numerator by its denominator: 1/4 = 0.25, 3/8 = 0.375, 2/5 = 0.4, 5/8 = 0.625. Only <b>3/8 = 0.375</b> matches.", {s:1}); },
  function(){ return mcq("Which matching of a fraction to its decimal is correct?",
    {t:"\\("+FR(1,3)+"\\) = 0.333...", fb:"Yes: 1 divided by 3 gives 0.333..., repeating."},
    [{t:"\\("+FR(1,6)+"\\) = 0.6", fb:"1/6 = 0.1666...: the denominator is not the decimal."},
     {t:"\\("+FR(2,3)+"\\) = 0.23", fb:"2/3 = 0.666...: the digits of the fraction are not its decimal."},
     {t:"\\("+FR(5,6)+"\\) = 0.56", fb:"5/6 = 0.8333...: the digits of the fraction are not its decimal."}],
    "Divide each numerator by its denominator: 1/6 = 0.1666..., 1/3 = 0.333..., 2/3 = 0.666..., 5/6 = 0.8333.... Only <b>1/3 = 0.333...</b> matches.", {s:2}); },
  function(){ return mcq("Which matching of a fraction to its decimal is correct?",
    {t:"\\("+FR(7,10)+"\\) = 0.7", fb:"Yes: 7 divided by 10 is 0.7."},
    [{t:"\\("+FR(3,4)+"\\) = 0.34", fb:"3/4 = 0.75: the digits of the fraction are not its decimal."},
     {t:"\\("+FR(9,20)+"\\) = 0.92", fb:"9/20 = 0.45: the digits of the fraction are not its decimal."},
     {t:"\\("+FR(1,8)+"\\) = 0.18", fb:"1/8 = 0.125: the digits of the fraction are not its decimal."}],
    "Divide each numerator by its denominator: 7/10 = 0.7, 3/4 = 0.75, 9/20 = 0.45, 1/8 = 0.125. Only <b>7/10 = 0.7</b> matches.", {s:3}); },
  function(){ return mcq("Which matching of a fraction to its decimal is correct?",
    {t:"\\("+FR(4,11)+"\\) = 0.3636...", fb:"Yes: 4 divided by 11 gives 0.3636..., with 36 repeating."},
    [{t:"\\("+FR(2,11)+"\\) = 0.211", fb:"2/11 = 0.1818...: check by dividing."},
     {t:"\\("+FR(5,9)+"\\) = 0.59", fb:"5/9 = 0.555...: check by dividing."},
     {t:"\\("+FR(5,11)+"\\) = 0.511", fb:"5/11 = 0.4545...: check by dividing."}],
    "Divide each numerator by its denominator: 2/11 = 0.1818..., 4/11 = 0.3636..., 5/9 = 0.555..., 5/11 = 0.4545.... Only <b>4/11 = 0.3636...</b> matches.", {s:4}); },
  function(){ return mcq("Which matching of a fraction to its decimal is correct?",
    {t:"\\("+FR(5,6)+"\\) = 0.8333...", fb:"Yes: 5 divided by 6 gives 0.8333..., with 3 repeating."},
    [{t:"\\("+FR(4,9)+"\\) = 0.49", fb:"4/9 = 0.444...: the digits of the fraction are not its decimal."},
     {t:"\\("+FR(7,12)+"\\) = 0.712", fb:"7/12 = 0.58333...: check by dividing."},
     {t:"\\("+FR(7,11)+"\\) = 0.711", fb:"7/11 = 0.6363...: check by dividing."}],
    "Divide each numerator by its denominator: 5/6 = 0.8333..., 4/9 = 0.444..., 7/12 = 0.58333..., 7/11 = 0.6363.... Only <b>5/6 = 0.8333...</b> matches.", {s:5}); },
  function(){ return mcq("Which matching of a fraction to its decimal is correct?",
    {t:"\\("+FR(1,9)+"\\) = 0.111...", fb:"Yes: 1 divided by 9 gives 0.111..., repeating."},
    [{t:"\\("+FR(3,10)+"\\) = 0.31", fb:"3/10 = 0.3 exactly: check the place values."},
     {t:"\\("+FR(5,12)+"\\) = 0.512", fb:"5/12 = 0.41666...: check by dividing."},
     {t:"\\("+FR(7,8)+"\\) = 0.78", fb:"7/8 = 0.875: the digits of the fraction are not its decimal."}],
    "Divide each numerator by its denominator: 1/9 = 0.111..., 3/10 = 0.3, 5/12 = 0.41666..., 7/8 = 0.875. Only <b>1/9 = 0.111...</b> matches.", {s:6}); }
]), ["Divide the numerator by the denominator for each pairing.", "Start by testing the pairing whose decimal you can check fastest, such as tenths."]);

E("u3-sort-repeat-term", 3, ["3.10","3.11"], 2, "gen", function(){
  var wantRep=ri(0,1)===0, guard=0;
  /* Constraint, November 26, 2026 (ruling 6 on audit finding B7): the guide
     limits assessed repeating decimals to 1 or 2 repeating digits, so a
     repeating draw is accepted only when its repetend length is 1 or 2. */
  function drawFrac(rep){
    for(var t=0;t<300;t++){
      var d=ri(3,40), n=ri(1,d-1);
      if(rep){ if(u3isRep(n,d)&&u3repLen(n,d)<=2)return [n,d]; }
      else if(!u3isRep(n,d))return [n,d];
    }
    return rep?[1,3]:[1,4];
  }
  var opts=[], seenT={};
  var rk=function(f){var r=u3simp(f[0],f[1]);return r[0]+"/"+r[1];};
  var target=drawFrac(wantRep); opts.push(target); seenT[rk(target)]=1;
  while(opts.length<4&&guard++<50){
    var f=drawFrac(!wantRep), key=rk(f);
    if(seenT[key])continue; seenT[key]=1; opts.push(f);
  }
  while(opts.length<4){var fb2=wantRep?[1,4]:[1,3]; if(!seenT[rk(fb2)]){opts.push(fb2); seenT[rk(fb2)]=1;} else break;}
  var mk=function(f,ok){
    return {t:"\\("+FR(f[0],f[1])+"\\)", fb:ok?("Yes: in lowest terms the denominator is "+u3simp(f[0],f[1])[1]+", which has a prime factor other than 2 or 5 (repeating) or only 2s and 5s (terminating)."):("That fraction is the other type: simplify it, then check the prime factors of its denominator.")};
  };
  var cor=mk(target,true);
  var ds=opts.slice(1).map(function(f){return mk(f,false);});
  var sol="Simplify each fraction and factor its denominator. A decimal terminates when the denominator has only 2s and 5s as prime factors; any other prime factor means it repeats. Only "+u3fr(target[0],target[1])+" is the "+(wantRep?"repeating":"terminating")+" one. The answer is <b>"+u3fr(target[0],target[1])+"</b>.";
  return mcq(wantRep?"Which fraction has a repeating decimal?":"Which fraction has a terminating decimal?",
    cor, ds, sol, {wantRep:wantRep});
}, ["Simplify the fraction first, then look at the prime factors of the denominator.", "Start by reducing one fraction and checking whether its denominator factors into only 2s and 5s."]);

E("u3-decimal-to-fraction", 3, ["3.12"], 1, "gen", function(){
  var pl=pick([1,2,3]), max=Math.pow(10,pl)-1, lo=(pl===1?1:11);
  var m=ri(lo,max); while(m%10===0)m=ri(lo,max);
  var den=Math.pow(10,pl), s=u3simp(m,den), corV=m/den;
  var pool=[[m,den],[den,m],[m,10],[m,1000],[m+den,den],[m,den*10]];
  var seen={}; seen[fmt(corV,6)]=1; var seenT={}; seenT[s[0]+"/"+s[1]]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var cv=pool[i][0]/pool[i][1], ss=u3simp(pool[i][0],pool[i][1]), tk=ss[0]+"/"+ss[1];
    if(seen[fmt(cv,6)]||seenT[tk])continue;
    seen[fmt(cv,6)]=1; seenT[tk]=1;
    ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"That fraction has a different value: count the decimal places to choose the denominator."});
  }
  return mcq("Write "+fmt(corV,3)+" as a fraction in lowest terms.",
    {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Yes: the decimal has "+pl+" decimal place(s), so write it over "+den+" and simplify."},
    ds,
    "\\[ \\begin{aligned} "+fmt(corV,3)+" &= "+FR(m,den)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] The answer is <b>\\("+FR(s[0],s[1])+"\\)</b>.",
    {m:m, pl:pl});
}, ["The number of decimal places tells you the denominator: tenths, hundredths or thousandths.", "Start by writing the decimal as a fraction over 10, 100 or 1000."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught conversion rule (the repeating block over 9 or 99, chosen by the block's length) plus simplification to lowest terms: a two-part taught procedure. Indicator-wording ceiling.
// LEVELBASIS: u3-repeating-to-fraction=convert a repeating decimal to a fraction in lowest terms (3.13)
E("u3-repeating-to-fraction", 3, ["3.13"], 2, "gen", function(){
  var pool, corS, disp;
  if(ri(0,1)===0){
    var a=ri(2,8); corS=u3simp(a,9); disp="0."+a+""+a+""+a+"...";
    pool=[[a,10],[a,99],[a+1,9],[a,90]];
  } else {
    var m=ri(12,97); while(m%10===0||m%11===0)m=ri(12,97);
    corS=u3simp(m,99); disp="0."+m+""+m+"...";
    pool=[[m,100],[m,90],[m,9],[m+9,99]];
  }
  var corV=corS[0]/corS[1];
  var seen={}; seen[fmt(corV,6)]=1; var seenT={}; seenT[corS[0]+"/"+corS[1]]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var ss=u3simp(pool[i][0],pool[i][1]), tk=ss[0]+"/"+ss[1], cv=pool[i][0]/pool[i][1];
    if(seen[fmt(cv,6)]||seenT[tk])continue;
    seen[fmt(cv,6)]=1; seenT[tk]=1;
    ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"That fraction has a different value: the denominator for a repeating block is 9 or 99, not a power of 10."});
  }
  return mcq("Write "+disp+" as a fraction in lowest terms.",
    {t:"\\("+FR(corS[0],corS[1])+"\\)", fb:"Yes: put the repeating block over 9 (one digit) or 99 (two digits), then simplify."},
    ds,
    "The repeating block goes over 9 for one repeating digit or 99 for two, giving \\("+FR(corS[0],corS[1])+"\\) after simplifying. The answer is <b>\\("+FR(corS[0],corS[1])+"\\)</b>.",
    {disp:disp});
}, ["A repeating block of one digit sits over 9; a block of two digits sits over 99.", "Start by writing the repeating digits as the numerator over 9 or 99."]);

E("u3-approx-example", 3, ["3.14","3.11"], 1, "var", varset([
  function(){ return mcq("Which statement gives an example where a decimal is used as an approximation of the exact value of a fraction?",
    {t:"A recipe uses 0.33 of a cup for \\("+FR(1,3)+"\\) of a cup, since 0.33 is close to but not exactly \\("+FR(1,3)+"\\)", fb:"Yes: 1/3 = 0.333..., so 0.33 is a rounded approximation."},
    [{t:"A recipe uses 0.25 of a cup for \\("+FR(1,4)+"\\) of a cup of flour when the cook measures the ingredients for a cake", fb:"0.25 is exactly 1/4, so nothing is approximated."},
     {t:"A ribbon is cut at 0.5 m for \\("+FR(1,2)+"\\) of a metre of ribbon for the border of a quilt", fb:"0.5 is exactly 1/2, so nothing is approximated."},
     {t:"A tank holds 0.4 L for \\("+FR(2,5)+"\\) of a litre of water when the tank is filled to that mark on the side", fb:"0.4 is exactly 2/5, so nothing is approximated."}],
    "Only \\("+FR(1,3)+"\\) has a decimal that never ends (0.333...), so writing 0.33 rounds it. The others are exact. The answer is <b>the recipe statement using 0.33</b>.", {s:1}); },
  function(){ return mcq("Which statement gives an example where a decimal is used as an approximation of the exact value of a fraction?",
    {t:"A report says about 0.67 of the class for \\("+FR(2,3)+"\\) of the class, since 0.67 is close to but not exactly \\("+FR(2,3)+"\\)", fb:"Yes: 2/3 = 0.666..., so 0.67 is a rounded approximation."},
    [{t:"A report says 0.75 of the class for \\("+FR(3,4)+"\\) of the class took part in the survey about lunchtime activities", fb:"0.75 is exactly 3/4, so nothing is approximated."},
     {t:"A report says 0.2 of the class for \\("+FR(1,5)+"\\) of the class chose the same answer in the survey of the whole grade", fb:"0.2 is exactly 1/5, so nothing is approximated."},
     {t:"A report says 0.6 of the class for \\("+FR(3,5)+"\\) of the class picked that option when the class was surveyed in June", fb:"0.6 is exactly 3/5, so nothing is approximated."}],
    "Only \\("+FR(2,3)+"\\) has a decimal that never ends (0.666...), so writing 0.67 rounds it. The others are exact. The answer is <b>the report statement using 0.67</b>.", {s:2}); },
  function(){ return mcq("Which statement gives an example where a decimal is used as an approximation of the exact value of a fraction?",
    {t:"A trail sign rounds \\("+FR(1,6)+"\\) of the route to 0.17, since the exact decimal keeps going", fb:"Yes: 1/6 = 0.1666..., so 0.17 is a rounded approximation."},
    [{t:"A trail sign marks \\("+FR(3,10)+"\\) of the route as 0.3 of the way from the trailhead to the lake", fb:"0.3 is exactly 3/10, so nothing is approximated."},
     {t:"A trail sign marks \\("+FR(5,8)+"\\) of the route as 0.625 to the lake lookout", fb:"0.625 is exactly 5/8, so nothing is approximated."},
     {t:"A trail sign marks \\("+FR(7,20)+"\\) of the route as 0.35 of the way from the trailhead", fb:"0.35 is exactly 7/20, so nothing is approximated."}],
    "Only \\("+FR(1,6)+"\\) has a decimal that never ends (0.1666...), so writing 0.17 rounds it. The others are exact. The answer is <b>the trail sign statement using 0.17</b>.", {s:3}); },
  function(){ return mcq("Which statement gives an example where a decimal is used as an approximation of the exact value of a fraction?",
    {t:"A weather report gives \\("+FR(5,6)+"\\) of the day as about 0.83, since the exact decimal keeps going", fb:"Yes: 5/6 = 0.8333..., so 0.83 is a rounded approximation."},
    [{t:"A weather report gives \\("+FR(1,8)+"\\) of the day as 0.125 spent outdoors in the sunshine", fb:"0.125 is exactly 1/8, so nothing is approximated."},
     {t:"A weather report gives \\("+FR(9,10)+"\\) of the day as 0.9 spent outdoors in the sunshine and the rain", fb:"0.9 is exactly 9/10, so nothing is approximated."},
     {t:"A weather report gives \\("+FR(3,20)+"\\) of the day as 0.15 spent outdoors during the day", fb:"0.15 is exactly 3/20, so nothing is approximated."}],
    "Only \\("+FR(5,6)+"\\) has a decimal that never ends (0.8333...), so writing 0.83 rounds it. The others are exact. The answer is <b>the weather statement using 0.83</b>.", {s:4}); },
  function(){ return mcq("Which statement gives an example where a decimal is used as an approximation of the exact value of a fraction?",
    {t:"A gardener waters \\("+FR(1,7)+"\\) of a bed and records it as about 0.14, since the exact decimal keeps going", fb:"Yes: 1/7 = 0.142857..., so 0.14 is a rounded approximation."},
    [{t:"A gardener waters \\("+FR(2,8)+"\\) of a bed and records it as 0.25 with the watering can on a dry morning in July", fb:"0.25 is exactly 2/8 = 1/4, so nothing is approximated."},
     {t:"A gardener waters \\("+FR(4,10)+"\\) of a bed and records it as 0.4 with the watering can on a dry morning", fb:"0.4 is exactly 4/10, so nothing is approximated."},
     {t:"A gardener waters \\("+FR(6,20)+"\\) of a bed and records it as 0.3 with the watering can early in the morning", fb:"0.3 is exactly 6/20, so nothing is approximated."}],
    "Only \\("+FR(1,7)+"\\) has a decimal that never ends (0.142857...), so writing 0.14 rounds it. The others are exact. The answer is <b>the gardener statement using 0.14</b>.", {s:5}); }
]), ["An approximation happens when the exact decimal never ends, so a rounded decimal is used.", "Start by checking which fraction has a repeating decimal."]);

E("u3-add-sub-decimals", 3, ["6.5","6.6"], 1, "gen", function(){
  var ctxs=[
    {add:true, s:"Maya buys a notebook for $%A and a pen for $%B. How much does she spend in total?"},
    {add:true, s:"A trail has two parts: %A km and %B km. What is the total length of the trail?"},
    {add:true, s:"Three ribbons measure %A m, %B m and %C m. What is their total length?"},
    {add:false, s:"Jonah has $%A and spends $%B on lunch. How much money does he have left?"},
    {add:false, s:"A tank holds %A L of water. A family uses %B L. How much water is left?"},
    {add:false, s:"A board is %A m long. A piece %B m long is cut off. How long is the piece that remains?"}
  ];
  var c=pick(ctxs);
  var A=ri(120,4800)/100, B=ri(110,2900)/100;
  if(!c.add&&B>A){var tmp=A;A=B;B=tmp;}
  var parts=[A,B], ans=A+B;
  if(c.add&&c.s.indexOf("%C")>=0){var C=ri(105,1500)/100; parts.push(C); ans+=C;}
  if(!c.add)ans=A-B;
  var prompt=c.s.replace("%A",fmtF(A,2)).replace("%B",fmtF(B,2));
  if(parts.length===3)prompt=prompt.replace("%C",fmtF(parts[2],2));
  var pool=[ans+0.1,ans-0.1,ans+1,ans-1,ans+0.01,ans+10];
  var seen={}; seen[fmtF(ans,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(pool[i]<=0)continue;
    var k=fmtF(pool[i],2);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:"$"+k.replace(/^\$/,""), fb:"Check the place values: line up the decimal points and add or subtract column by column."});
  }
  ds=ds.map(function(o){return {t:(c.s.indexOf("$")>=0?"$":"")+o.t.replace(/^\$/,""), fb:o.fb};});
  var corT=(c.s.indexOf("$")>=0?"$":"")+fmtF(ans,2);
  ds.forEach(function(o){if(o.t.indexOf("$")!==0&&corT.indexOf("$")===0)o.t="$"+o.t;});
  var steps=parts.map(function(x){return fmtF(x,2);}).join(c.add?" + ":"");
  var sol=c.add
    ? "\\[ \\begin{aligned} &"+parts.map(function(x){return fmtF(x,2);}).join(" + ")+" \\\\ &= "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+corT+"</b>."
    : "\\[ \\begin{aligned} "+fmtF(A,2)+" - "+fmtF(B,2)+" &= "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+corT+"</b>.";
  return mcq(prompt,
    {t:corT, fb:"Yes: lining up the decimal points and working column by column gives this value."},
    ds, sol, {mode:c.add?"add":"sub",shape:(c.add?"add":"sub"), A:A, B:B});
}, ["Line up the decimal points before adding or subtracting.", "Start by rewriting the numbers with the decimal points in one column."]);

E("u3-frontend-sum", 3, ["6.1","6.4"], 2, "gen", function(){
  var A=ri(2,9)+ri(1,9)/10;
  var B=ri(1,9)/10+ri(1,99)/100;
  var C=ri(120,480)+ri(1,999)/1000;
  var isSum=ri(0,1)===0;
  var val=isSum?A+B+C:C-A;
  var milli=Math.round(val*1000), digits=String(milli);
  var decPos=digits.length-3;
  function place(pos){
    if(pos<=0)return "0."+("000".slice(0,-pos))+digits;
    if(pos>=digits.length)return digits+("000".slice(0,pos-digits.length));
    return digits.slice(0,pos)+"."+digits.slice(pos);
  }
  var posns=[decPos,decPos-1,decPos+1,decPos-2,decPos+2];
  var seen={}; var ds=[];
  var corStr=place(decPos); seen[corStr]=1;
  for(var i=1;i<posns.length&&ds.length<3;i++){
    var s2=place(posns[i]);
    if(seen[s2])continue; seen[s2]=1;
    ds.push({t:s2, fb:"Front-end estimation puts the value near "+fmt(Math.round(val))+", so that decimal placement is the wrong size."});
  }
  ds=precPair(corStr,ds);
  var expr=isSum?(fmt(A,1)+" + "+fmt(B,2)+" + "+fmt(C,3)):(fmt(C,3)+" - "+fmt(A,1));
  // FIX Nov 26, 2026 (Report a Problem, Nov 25): B can reach 1.89, so its front end is not always 0;
  // use floor(B) so a B of 1.49 reads "3 + 1 + 250", matching how front-end estimation is taught.
  var fe=isSum?("the front ends are about "+Math.floor(A)+" + "+Math.floor(B)+" + "+Math.floor(C)):("the front ends are about "+Math.floor(C)+" - "+Math.floor(A));
  return mcq("The digits of the answer to "+expr+" are "+digits+". Using front-end estimation, where does the decimal point belong?",
    {t:corStr, fb:"Yes: "+fe+", which matches this placement."},
    ds,
    "Front-end estimation: "+fe+", so the answer is in the "+(val>=100?"hundreds":val>=10?"tens":"ones")+" range. Placing the decimal point to give "+corStr+" matches. The answer is <b>"+corStr+"</b>.",
    {mode:isSum?"sum":"diff",shape:(isSum?"sum":"diff")});
}, ["Front-end estimation uses the leading digits to judge the size of the answer.", "Start by adding or subtracting just the whole-number front ends."]);

E("u3-mult-decimals", 3, ["6.7"], 1, "gen", function(){
  var mode=ri(0,1), ans, prompt, work;
  if(mode===0){
    var p=ri(125,1999)/100, q=ri(12,48);
    ans=p*q;
    prompt="Fabric costs $"+fmtF(p,2)+" per metre. How much do "+q+" metres cost?";
    work="\\[ \\begin{aligned} "+fmtF(p,2)+" \\times "+q+" &= "+fmt(ans,2)+" \\end{aligned} \\]";
  } else {
    var a=ri(115,999)/100, b=ri(12,35)/10;
    ans=a*b;
    prompt="A garden bed is "+fmt(a,2)+" m long and "+fmt(b,1)+" m wide. What is its area, in square metres?";
    work="\\[ \\begin{aligned} "+fmt(a,2)+" \\times "+fmt(b,1)+" &= "+fmt(ans,3)+" \\end{aligned} \\]";
  }
  var pool=[ans*10,ans/10,ans+a||ans+1,ans+(mode===0?p:a),ans- (mode===0?p:a)];
  var seen={}; seen[fmt(ans,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(!(pool[i]>0))continue;
    var k=fmt(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:(mode===0?"$":"")+k, fb:"Check the decimal placement: count the total decimal places in the factors, or estimate the size first."});
  }
  var corT=(mode===0?"$":"")+fmt(ans,3);
  ds.forEach(function(o){if(mode===0&&o.t.indexOf("$")!==0)o.t="$"+o.t;});
  ds=precPair(corT,ds);
  return mcq(prompt,
    {t:corT, fb:"Yes: the multiplication and decimal placement are both right."},
    ds,
    work+" Multiply as with whole numbers, then place the decimal point using the total number of decimal places in the factors. The answer is <b>"+corT+"</b>.",
    {mode:mode});
}, ["Multiply as if the numbers were whole, then place the decimal point.", "Start by estimating the size of the product so a misplaced decimal stands out."]);

E("u3-frontend-prod-quot", 3, ["6.2","6.3"], 2, "gen", function(){
  var isProd=ri(0,1)===0;
  var digits, decPos, prompt, feText, val;
  if(isProd){
    var P=ri(205,1999)/100, M=ri(21,49)/10;
    val=P*M;
    var milli=Math.round(val*1000); digits=String(milli); decPos=digits.length-3;
    prompt="The digits of the product $"+fmtF(P,2)+" x "+fmt(M,1)+" are "+digits+". Using front-end estimation, where does the decimal point belong in the product?";
    feText="the front ends give about $"+Math.floor(P)+" x "+Math.floor(M)+" = $"+(Math.floor(P)*Math.floor(M));
  } else {
    var q=ri(15,35)+ri(1,9)/10, dv=ri(21,49)/10, dvd=q*dv;
    val=q;
    digits=String(Math.round(q*10)); decPos=digits.length-1;
    prompt="The digits of the quotient "+fmt(dvd,2)+" / "+fmt(dv,1)+" are "+digits+". Using front-end estimation, where does the decimal point belong in the quotient?";
    feText="the front ends give about "+fmt(Math.round(dvd))+" / "+Math.floor(dv)+", roughly "+fmt(Math.round(dvd)/Math.floor(dv),0);
  }
  function place(pos){
    if(pos<=0)return "0."+("000".slice(0,-pos))+digits;
    if(pos>=digits.length)return digits+("000".slice(0,pos-digits.length));
    return digits.slice(0,pos)+"."+digits.slice(pos);
  }
  var corStr=place(decPos);
  var posns=[decPos-1,decPos+1,decPos-2,decPos+2];
  var seen={}; seen[corStr]=1; var ds=[];
  for(var i=0;i<posns.length&&ds.length<3;i++){
    var s2=place(posns[i]);
    if(seen[s2])continue; seen[s2]=1;
    ds.push({t:s2, fb:"Front-end estimation gives a different size: "+feText+"."});
  }
  ds=precPair(corStr,ds);
  return mcq(prompt,
    {t:corStr, fb:"Yes: "+feText+", which matches this placement."},
    ds,
    "Front-end estimation: "+feText+", so the answer must be that size. Only "+corStr+" fits. The answer is <b>"+corStr+"</b>.",
    {mode:isProd?"prod":"quot",shape:(isProd?"prod":"quot")});
}, ["Front-end estimation uses the leading digits to judge the size of the answer.", "Start by multiplying or dividing just the front-end whole numbers."]);

E("u3-div-decimals", 3, ["6.8"], 1, "gen", function(){
  /* Fix, November 26, 2026 (dealt-quality item noted in the Math 7 guide
     audit): the decimal-divisor mode used to borrow the count contexts
     below, dealing nonsense such as "cut into 0.6 equal pieces". A decimal
     divisor is a size, not a count, so that mode now has its own contexts
     and a whole-number count answer; the whole-number-divisor mode and its
     three contexts are unchanged. */
  var ctxs=[
    {s:"A rope %D m long is cut into %V equal pieces. How long is each piece, in metres?"},
    {s:"A group pays $%D for a van rental, split equally among %V friends. How much does each friend pay?"},
    {s:"A jug holds %D L of juice, poured equally into %V bottles. How many litres are in each bottle?"}
  ];
  var decCtxs=[
    {s:"A rope %D m long is cut into pieces that are each %V m long. How many pieces are cut?"},
    {s:"A jug holds %D L of juice. It is poured into bottles that each hold %V L. How many bottles are filled?"}
  ];
  var useDecDiv=ri(0,1)===0;
  var dv=useDecDiv?ri(3,9)/10:ri(3,9);
  var q=useDecDiv?ri(4,30):ri(125,2400)/100;
  var dvd=q*dv;
  var c=pick(useDecDiv?decCtxs:ctxs);
  var prompt=c.s.replace("%D",fmt(dvd,3)).replace("%V",fmt(dv,1));
  var money=c.s.indexOf("$")>=0;
  var pool=[q*10,q/10,q+dv,q- dv];
  var seen={}; seen[fmt(q,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(!(pool[i]>0))continue;
    var k=fmt(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:(money?"$":"")+k, fb:"Check by multiplying your answer by the divisor: it should return the starting amount."});
  }
  var corT=(money?"$":"")+fmt(q,3);
  ds.forEach(function(o){if(money&&o.t.indexOf("$")!==0)o.t="$"+o.t;});
  ds=precPair(corT,ds);
  return mcq(prompt,
    {t:corT, fb:"Yes: "+fmt(q,3)+" times "+fmt(dv,1)+" gives back "+fmt(dvd,3)+"."},
    ds,
    "\\[ \\begin{aligned} "+fmt(dvd,3)+" \\div "+fmt(dv,1)+" &= "+fmt(q,3)+" \\end{aligned} \\] Check: \\("+fmt(q,3)+" \\times "+fmt(dv,1)+" = "+fmt(dvd,3)+"\\). The answer is <b>"+corT+"</b>.",
    {dv:dv, q:q});
}, ["Division undoes multiplication: answer times divisor should give the starting amount.", "Start by estimating: how many groups of the divisor fit into the starting amount?"]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Level 1 boundary. One multiplication or division performed with technology, exactly as 6.9 frames the work; the division mode's rounding is cued in the stem (to the nearest cent). One operation finishes the question, and the options differ by place value or by the rounding.
// LEVELBASIS: u3-tech-multdiv=multiply or divide decimals using technology (6.9)
E("u3-tech-multdiv", 3, ["6.9"], 1, "gen", function(){
  if(ri(0,1)===0){
    var n=ri(105,390), p=ri(125,975)/100, total=n*p;
    var pool=[total-p,total+10,total/10,total+p*2];
    var seen={}; seen[fmtF(total,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var k=fmtF(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:"$"+k, fb:"Multiply the price by the full count of items: check each digit of the three-digit multiplier was used."});
    }
    return mcq("A school orders "+n+" workbooks at $"+fmtF(p,2)+" each. Using technology for the three-digit multiplication, what is the total cost?",
      {t:"$"+fmtF(total,2), fb:"Yes: "+n+" x $"+fmtF(p,2)+" = $"+fmtF(total,2)+"."},
      ds,
      "\\[ \\begin{aligned} "+n+" \\times "+fmtF(p,2)+" &= "+fmtF(total,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(total,2)+"</b>.",
      {mode:"mult",shape:"mult", n:n, p:p});
  }
  var T=ri(40000,90000)/100, nv=ri(3,9);
  var each=Math.round(T/nv*100)/100;
  var pool2=[each+0.37,each-0.37,each+1.5,each*2];
  var seen2={}; seen2[fmtF(each,2)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    if(!(pool2[j]>0))continue;
    var k2=fmtF(pool2[j],2);
    if(seen2[k2])continue; seen2[k2]=1;
    ds2.push({t:"$"+k2, fb:"Divide the total by "+nv+" and round to the nearest cent: check that "+nv+" shares rebuild the total."});
  }
  return mcq("A prize of $"+fmtF(T,2)+" is shared equally among "+nv+" students. Using technology, how much does each student get, to the nearest cent?",
    {t:"$"+fmtF(each,2), fb:"Yes: $"+fmtF(T,2)+" divided by "+nv+" rounds to $"+fmtF(each,2)+"."},
    ds2,
    "\\[ \\begin{aligned} "+fmtF(T,2)+" \\div "+nv+" &= "+fmt(T/nv,4)+" \\approx "+fmtF(each,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(each,2)+"</b>.",
    {mode:"div",shape:"div", T:T, n:nv});
}, ["Break the calculation into a setup (what operation, which numbers) before using technology for the arithmetic.", "Start by writing the multiplication or division the problem describes."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. A two-to-three operation decimal evaluation under order of operations: the performance 6.10 names, executed in the taught order. Indicator-wording ceiling.
// LEVELBASIS: u3-order-ops-dec=evaluate a decimal expression using order of operations (6.10)
E("u3-order-ops-dec", 3, ["6.10"], 2, "gen", function(){
  var tpl=ri(0,2), ans, wrong, prompt, work;
  if(tpl===0){
    var a=ri(12,89)/10, b=ri(11,49)/10, c=ri(2,9);
    ans=a+b*c; wrong=(a+b)*c;
    prompt="Evaluate: "+fmt(a,1)+" + "+fmt(b,1)+" x "+c;
    work="\\[ \\begin{aligned} "+fmt(a,1)+" + "+fmt(b,1)+" \\times "+c+" &= "+fmt(a,1)+" + "+fmt(b*c,1)+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\]";
  } else if(tpl===1){
    var a2=ri(12,59)/10, b2=ri(11,39)/10, c2=ri(2,9);
    ans=(a2+b2)*c2; wrong=a2+b2*c2;
    prompt="Evaluate: ("+fmt(a2,1)+" + "+fmt(b2,1)+") x "+c2;
    work="\\[ \\begin{aligned} ("+fmt(a2,1)+" + "+fmt(b2,1)+") \\times "+c2+" &= "+fmt(a2+b2,1)+" \\times "+c2+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\]";
  } else {
    var d=pick([2,4,5,8]), cq=ri(12,96)/10, c3=cq*d, a3=ri(21,59)/10, b3=ri(2,9);
    ans=a3*b3-cq; wrong=(a3*b3-c3)/d;
    prompt="Evaluate: "+fmt(a3,1)+" x "+b3+" - "+fmt(c3,1)+" / "+d;
    work="\\[ \\begin{aligned} "+fmt(a3,1)+" \\times "+b3+" - "+fmt(c3,1)+" \\div "+d+" &= "+fmt(a3*b3,1)+" - "+fmt(cq,1)+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\]";
  }
  var pool=[wrong,ans+1,ans-1,ans+0.5];
  var seen={}; seen[fmt(ans,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmt(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k, fb:i===0?"That works strictly left to right: brackets first, then multiply and divide, then add and subtract.":"That value comes from an arithmetic slip: redo each operation in order."});
  }
  ds=precPair(fmt(ans,3),ds);
  return mcq(prompt,
    {t:fmt(ans,3), fb:"Yes: brackets first, then multiplication and division, then addition and subtraction."},
    ds,
    work+" The answer is <b>"+fmt(ans,3)+"</b>.",
    {tpl:tpl});
}, ["Follow the order of operations: brackets, then multiply and divide, then add and subtract.", "Start by finding any brackets and doing that part first."]);

E("u3-percent-of", 3, ["6.11","3.7"], 1, "gen", function(){
  if(ri(0,1)===0){
    var Ns=[40,50,60,80,90,120,150,200,240,250,300,400];
    var N=pick(Ns), p=pick([5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
    var ans=N*p/100;
    var ctxs=["What is "+p+"% of "+N+"?","A school has "+N+" students and "+p+"% of them take the bus. How many students take the bus?","A test is out of "+N+" marks. A student scores "+p+"%. How many marks is that?","Of "+N+" beads, "+p+"% are red. How many beads are red?"];
    var pool=[p,ans+N*0.05,ans-N*0.05,ans*2,100-p,ans+N*0.1,ans*3,ans/2,p+10];
    var seen={}; seen[fmt(ans,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      if(!(pool[i]>0))continue;
      var k=fmt(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k, fb:"Convert the percent to a decimal first ("+p+"% = "+fmt(p/100)+"), then multiply by "+N+"."});
    }
    ds=precPair(fmt(ans,2),ds);
    return mcq(pick(ctxs),
      {t:fmt(ans,2), fb:"Yes: "+p+"% = "+fmt(p/100)+", and "+fmt(p/100)+" of "+N+" is "+fmt(ans,2)+"."},
      ds,
      "\\[ \\begin{aligned} "+p+"\\% \\text{ of } "+N+" &= "+fmt(p/100)+" \\times "+N+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\] The answer is <b>"+fmt(ans,2)+"</b>.",
      {mode:"of",shape:"of", N:N, p:p});
  }
  var Ns2=[40,50,60,80,100,120,150,200,240,300];
  var N2=pick(Ns2), k2=pick([5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
  var part=N2*k2/100;
  var pool3=[k2+10,k2-10,100-k2,k2+25,k2+5,k2-5,k2+15,k2-15];
  var seen3={}; seen3[k2+"%"]=1; var ds3=[];
  for(var j=0;j<pool3.length&&ds3.length<3;j++){
    if(pool3[j]<=0||pool3[j]>100)continue;
    var kk=pool3[j]+"%";
    if(seen3[kk])continue; seen3[kk]=1;
    ds3.push({t:kk, fb:"Write the part over the whole as a fraction, then convert to a percent."});
  }
  return mcq(fmt(part,1)+" out of "+N2+" students passed a quiz. What percent passed?",
    {t:k2+"%", fb:"Yes: "+fmt(part,1)+"/"+N2+" = "+fmt(k2/100)+", which is "+k2+"%."},
    ds3,
    "\\[ \\begin{aligned} "+FR(Math.round(part*10),N2*10)+" &= "+fmt(k2/100)+" \\\\ &= "+k2+"\\% \\end{aligned} \\] The answer is <b>"+k2+"%</b>.",
    {mode:"find",shape:"find", N:N2, k:k2});
}, ["Percent of a number: convert the percent to a decimal and multiply.", "Start by writing the percent as a decimal (divide by 100)."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Percent of the price, then add it on: the two taught steps of the tax problem 6.12 names. Indicator-wording ceiling.
// LEVELBASIS: u3-tax-total=calculate a total cost with tax added (6.12)
E("u3-tax-total", 3, ["6.12"], 2, "gen", function(){
  var price=ri(450,9999)/100;
  var tax=Math.round(price*0.15*100)/100;
  var total=Math.round((price+tax)*100)/100;
  var alt1=Math.round(price*1.05*100)/100, alt2=tax, alt3=Math.round((price+tax+1)*100)/100;
  var pool=[alt1,alt2,alt3];
  var seen={}; seen[fmtF(total,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmtF(pool[i],2);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:"$"+k, fb:i===1?"That is the tax alone: the total is price plus tax.":"That uses the wrong rate or an extra amount: HST in Newfoundland and Labrador is 15%."});
  }
  return mcq("A jacket costs $"+fmtF(price,2)+" before tax. With 15% HST added, what is the total cost, to the nearest cent?",
    {t:"$"+fmtF(total,2), fb:"Yes: tax is $"+fmtF(tax,2)+", and price plus tax gives this total."},
    ds,
    "\\[ \\begin{aligned} \\text{tax} &= 0.15 \\times "+fmtF(price,2)+" = "+fmtF(tax,2)+" \\\\ \\text{total} &= "+fmtF(price,2)+" + "+fmtF(tax,2)+" = "+fmtF(total,2)+" \\end{aligned} \\] Money is rounded to the nearest cent because cents are the smallest unit paid. The answer is <b>$"+fmtF(total,2)+"</b>.",
    {price:price});
}, ["Find the tax first (15% of the price), then add it to the price.", "Start by multiplying the price by 0.15 to get the tax."]);

E("u3-reasonableness", 3, ["6.4"], 1, "gen", function(){
  var mode=ri(0,2);
  if(mode===0){
    var a=ri(32,68), b=ri(3,9), cor=a*b, given=cor/10, est=Math.round(a/10)*10*b;
    return mcq("Kofi calculates "+a+" x "+b+" = "+fmt(given,1)+". Which check shows whether his answer is reasonable?",
      {t:"Estimate "+Math.round(a/10)*10+" x "+b+" = "+est+"; the answer should be near "+est+", so "+fmt(given,1)+" is too small", fb:"Yes: the estimate exposes a misplaced decimal point."},
      [{t:"The answer is reasonable because "+a+" x "+b+" has no decimal points in it", fb:"Whole-number factors can still give an answer of the wrong size: estimate to check."},
       {t:"Estimate "+Math.round(a/10)*10+" x "+b+" = "+est+"; since "+fmt(given,1)+" is a whole number it must be right", fb:"The estimate says the product should be near "+est+", far from the given value."},
       {t:"Add "+a+" + "+b+" = "+(a+b)+" to check the multiplication, using the same two numbers", fb:"Adding does not check a product: use a rounded multiplication estimate."}],
      "Estimate with rounded numbers: "+Math.round(a/10)*10+" x "+b+" = "+est+". The true product is "+cor+", so "+fmt(given,1)+" is far too small. The answer is <b>the estimate check</b>.",
      {mode:"mult",shape:"mult"});
  }
  if(mode===1){
    var x=ri(210,480)+ri(1,99)/100, y=ri(110,290)+ri(1,99)/100, s=x+y, giv=Math.round(s)+100;
    var est2=Math.round(x)+Math.round(y);
    return mcq("Aisha calculates "+fmt(x,2)+" + "+fmt(y,2)+" = "+fmt(giv,2)+". Which check shows whether her answer is reasonable?",
      {t:"Estimate "+Math.round(x)+" + "+Math.round(y)+" = "+est2+"; the answer should be near "+est2+", so "+fmt(giv,2)+" is too large", fb:"Yes: rounding each addend exposes the error."},
      [{t:"The answer is reasonable because the cents digits add up correctly", fb:"Correct cents do not guarantee the whole-number part: estimate the full size."},
       {t:"Estimate "+Math.round(x)+" + "+Math.round(y)+" = "+est2+"; since the given answer ends in .00 it must be right", fb:"The estimate says the sum should be near "+est2+", far from the given value."},
       {t:"Multiply the two numbers to check the addition, with the same two numbers", fb:"Multiplication does not check an addition: use a rounded addition estimate."}],
      "Estimate with rounded numbers: "+Math.round(x)+" + "+Math.round(y)+" = "+est2+". The true sum is "+fmt(s,2)+", so "+fmt(giv,2)+" is too large. The answer is <b>the estimate check</b>.",
      {mode:"add",shape:"add"});
  }
  var T=ri(120,360), n=ri(4,8), per=T/n, giv2=per*10, est3=Math.round(T/10)*10/n;
  return mcq("Ravi calculates "+T+" / "+n+" = "+fmt(giv2,1)+". Which check shows whether his answer is reasonable?",
    {t:"Estimate "+Math.round(T/10)*10+" / "+n+" = "+fmt(est3,1)+"; the answer should be near "+fmt(est3,1)+", so "+fmt(giv2,1)+" is too large", fb:"Yes: the estimate exposes a misplaced decimal point."},
    [{t:"The answer is reasonable because "+n+" is a small divisor for a division question", fb:"A small divisor does not guarantee the size: estimate to check."},
     {t:"Estimate "+Math.round(T/10)*10+" / "+n+" = "+fmt(est3,1)+"; since "+fmt(giv2,1)+" beats a tenth of "+T+" it must be right", fb:"The estimate says the quotient should be near "+fmt(est3,1)+", far from the given value."},
     {t:"Subtract "+n+" from "+T+" to check the division, rather than estimating the quotient", fb:"Subtraction does not check a quotient: use a rounded division estimate."}],
    "Estimate with rounded numbers: "+Math.round(T/10)*10+" / "+n+" = "+fmt(est3,1)+". The true quotient is "+fmt(per,2)+", so "+fmt(giv2,1)+" is too large. The answer is <b>the estimate check</b>.",
    {mode:"div",shape:"div"});
}, ["A quick estimate with rounded numbers tells you the size the answer should be.", "Start by rounding each number to a friendly value and redoing the operation."]);

E("u3-cr-add-sub", 3, ["6.5","6.6"], 2, "gen", function(){
  var i1=ri(250,1899)/100, i2=ri(150,1299)/100, i3=ri(110,899)/100;
  var bills=[20,50], bill=pick(bills);
  var total=i1+i2+i3; if(total>=bill){bill=50;}
  if(total>=bill){i1=ri(250,999)/100; i2=ri(150,899)/100; i3=ri(110,699)/100; total=i1+i2+i3;}
  var change=Math.round((bill-total)*100)/100;
  return numq("Sam buys a game for $"+fmtF(i1,2)+", a snack for $"+fmtF(i2,2)+" and a drink for $"+fmtF(i3,2)+". He pays with a $"+bill+" bill. How much change does he get? Give your answer in dollars.",
    change, 0.01,
    "\\[ \\begin{aligned} \\text{total} &= "+fmtF(i1,2)+" + "+fmtF(i2,2)+" + "+fmtF(i3,2)+" = "+fmtF(total,2)+" \\\\ \\text{change} &= "+bill+".00 - "+fmtF(total,2)+" = "+fmtF(change,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(change,2)+"</b>.",
    {i1:i1, i2:i2, i3:i3, bill:bill});
}, ["Add the three costs first, then subtract from the amount paid.", "Start by finding the total cost of the three items."]);

E("u3-cr-mult", 3, ["6.7"], 1, "gen", function(){
  var p=ri(275,1575)/100, L=ri(24,96)/10;
  var total=Math.round(p*L*100)/100;
  return numq("Ribbon costs $"+fmtF(p,2)+" per metre. How much do "+fmt(L,1)+" metres cost? Give your answer in dollars.",
    total, 0.01,
    "\\[ \\begin{aligned} "+fmtF(p,2)+" \\times "+fmt(L,1)+" &= "+fmt(p*L,3)+" \\\\ &\\approx "+fmtF(total,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(total,2)+"</b>.",
    {p:p, L:L});
}, ["Multiply the price per metre by the number of metres.", "Start by multiplying as with whole numbers, then place the decimal point."]);

E("u3-cr-div", 3, ["6.8"], 1, "gen", function(){
  var n=pick([3,4,5,6,8]), q=ri(225,1875)/100, total=q*n;
  return numq("A taxi ride costs $"+fmtF(total,2)+" in total, split equally among "+n+" friends. How much does each friend pay? Give your answer in dollars.",
    q, 0.01,
    "\\[ \\begin{aligned} "+fmtF(total,2)+" \\div "+n+" &= "+fmtF(q,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(q,2)+"</b>.",
    {n:n, q:q});
}, ["Divide the total cost by the number of friends.", "Start by sharing the total into equal groups."]);

E("u3-cr-repeating-frac", 3, ["3.13"], 2, "gen", function(){
  var m=ri(11,98); while(m%10===0)m=ri(11,98);
  var s=u3simp(m,99);
  var simpStr=s[0]+"/"+s[1];
  return textq("Write 0."+m+""+m+"... as a fraction in lowest terms. Type your answer like 4/11.",
    [simpStr, m+"/99"],
    "A two-digit repeating block goes over 99: \\("+FR(m,99)+"\\) = \\("+FR(s[0],s[1])+"\\) in lowest terms. The answer is <b>"+simpStr+"</b>.",
    {m:m});
}, ["A two-digit repeating block sits over 99.", "Start by writing the repeating digits over 99, then simplify."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Discount, then tax on the sale price: the canonical two-step percent chain for 6.11 and 6.12, assembled the same way every deal. Indicator-wording ceiling.
// LEVELBASIS: u3-cr-percent=apply a discount and then tax in sequence (6.11, 6.12)
E("u3-cr-percent", 3, ["6.11","6.12"], 2, "gen", function(){
  var price=pick([60,80,100,120,140,160,180,200,240,280,320]);
  var off=pick([10,20,25,30,40,50]);
  var sale=price*(100-off)/100;
  var total=Math.round(sale*1.15*100)/100;
  return numq("A bike is priced at $"+price+". It is on sale for "+off+"% off, and 15% HST is added to the sale price. What is the final cost? Give your answer in dollars.",
    total, 0.01,
    "\\[ \\begin{aligned} \\text{sale price} &= "+price+" \\times "+fmt((100-off)/100)+" = "+fmtF(sale,2)+" \\\\ \\text{final cost} &= "+fmtF(sale,2)+" \\times 1.15 = "+fmtF(total,2)+" \\end{aligned} \\] The tax is rounded to the nearest cent because money is paid in cents. The answer is <b>$"+fmtF(total,2)+"</b>.",
    {price:price, off:off});
}, ["Take the discount off first, then add tax to the sale price.", "Start by finding the sale price after the percent off."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written form of the 6.10 order of operations chain: brackets, multiply, subtract, in the taught order. Indicator-wording ceiling.
// LEVELBASIS: u3-cr-order-ops=evaluate a decimal expression using order of operations (6.10)
E("u3-cr-order-ops", 3, ["6.10"], 2, "gen", function(){
  var a=ri(15,45)/10, b=ri(12,38)/10, c=ri(2,6), e=ri(11,29)/10;
  var ans=Math.round((a*(b+c)-e)*100)/100;
  return numq("Evaluate: "+fmt(a,1)+" x ("+fmt(b,1)+" + "+c+") - "+fmt(e,1)+".",
    ans, 0.01,
    "\\[ \\begin{aligned} "+fmt(a,1)+" \\times ("+fmt(b,1)+" + "+c+") - "+fmt(e,1)+" &= "+fmt(a,1)+" \\times "+fmt(b+c,1)+" - "+fmt(e,1)+" \\\\ &= "+fmt(a*(b+c),2)+" - "+fmt(e,1)+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\] The answer is <b>"+fmt(ans,2)+"</b>.",
    {a:a, b:b, c:c, e:e});
}, ["Brackets first, then multiply, then subtract.", "Start by adding inside the brackets."]);

// Level 2 depth build, December 7, 2026: one new Level 2 entry for each
// fragile Unit 3 code whose only regular carrier was Level 1 in the
// December 3, 2026 depth census (3.8, 3.12, 3.14, 6.9). The Unit 3 gap
// codes 6.5, 6.6, 6.7 and 6.8 are the settled November 27, 2026
// prior-knowledge ruling and are not targets.
// LEVELBASIS: u3-predict-compare=predict a repeating decimal from the elevenths pattern, then compare it with a given decimal (3.8)
E("u3-predict-compare", 3, ["3.8"], 2, "gen", function(){
  var k=ri(4,10), block=9*k, bs=(block<10?"0":"")+block;
  var rep="0."+bs+bs+"...", up=ri(0,1)===0;
  var cmp=(up?block+3:block-3)/100, cmpS=fmt(cmp,2);
  var fracName="\\("+FR(k,11)+"\\)";
  var keyClaim=up?cmpS+" is larger":fracName+" is larger";
  var otherClaim=up?fracName+" is larger":cmpS+" is larger";
  return mcq("Patterns: \\("+FR(1,11)+"\\) = 0.0909..., \\("+FR(2,11)+"\\) = 0.1818.... Using the pattern, compare \\("+FR(k,11)+"\\) with "+cmpS+". Which statement is correct?",
    {t:keyClaim+": the pattern gives "+fracName+" = "+rep, fb:"Yes: the repeating block is 9 times "+k+", and comparing the digits settles which is larger."},
    [{t:otherClaim+": the pattern gives "+fracName+" = "+rep, fb:"Compare digit by digit: "+rep+" against "+cmpS+"."},
     {t:"They are equal: the pattern gives "+fracName+" = "+rep, fb:rep+" keeps going past two decimal places, so it cannot equal "+cmpS+"."},
     {t:"The pattern cannot be used: it works only for the two fractions shown above", fb:"The pattern works for every numerator: the repeating block is 9 times the numerator."}],
    "The repeating block for elevenths is 9 times the numerator: \\[ 9 \\times "+k+" = "+block+" \\] So \\("+FR(k,11)+" = "+rep+"\\). Comparing "+rep+" with "+cmpS+" digit by digit, the answer is <b>"+keyClaim+"</b>.",
    {k:k, cmp:cmpS});
}, ["Use the pattern first: the repeating block is 9 times the numerator.", "Start by predicting the decimal for the fraction, then compare the two decimals."]);

// LEVELBASIS: u3-mixed-to-fraction=express a decimal greater than 1 as a fraction in lowest terms (3.12)
E("u3-mixed-to-fraction", 3, ["3.12"], 2, "gen", function(){
  var w=ri(1,6), m=ri(12,98); while(m%10===0)m=ri(12,98);
  var num=w*100+m, val=w+m/100, s=u3simp(num,100);
  var thing=pick([["board","m"],["ribbon","m"],["rope","m"],["trail section","km"]]);
  var pool=[[num,1000],[m,100],[num+100,100],[num,10]];
  var seen={}; seen[fmt(val,6)]=1; var seenT={}; seenT[s[0]+"/"+s[1]]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var cv=pool[i][0]/pool[i][1], ss=u3simp(pool[i][0],pool[i][1]), tk=ss[0]+"/"+ss[1];
    if(seen[fmt(cv,6)]||seenT[tk])continue;
    seen[fmt(cv,6)]=1; seenT[tk]=1;
    ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"That fraction has a different value: keep the whole-number part and use both decimal places."});
  }
  return mcq("A "+thing[0]+" measures "+fmt(val,2)+" "+thing[1]+". Write this measurement as a fraction in lowest terms.",
    {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Yes: the two decimal places give hundredths, and the fraction simplifies."},
    ds,
    "\\[ \\begin{aligned} "+fmt(val,2)+" &= "+FR(num,100)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] The answer is <b>\\("+FR(s[0],s[1])+"\\)</b>.",
    {w:w, m:m});
}, ["The two decimal places mean hundredths: write the whole measurement over 100 first.", "Start by writing the decimal as a fraction with denominator 100, then simplify."]);

// LEVELBASIS: u3-approx-identify=identify the statement where a decimal is an approximation of a fraction's exact value (3.14)
E("u3-approx-identify", 3, ["3.14"], 2, "gen", function(){
  var sc=pick([
    {key:"A fuel gauge records \\("+FR(7,12)+"\\) of a tank as about 0.58, since the exact decimal keeps going",
     kfb:"Yes: 7/12 = 0.58333..., so 0.58 is a rounded approximation.",
     ds:[["A fuel gauge records \\("+FR(3,8)+"\\) of a tank as 0.375 when the tank is filled at the depot in the morning","0.375 is exactly 3/8, so nothing is approximated."],
         ["A fuel gauge records \\("+FR(7,10)+"\\) of a tank as 0.7 when the tank is filled at the depot in the morning","0.7 is exactly 7/10, so nothing is approximated."],
         ["A fuel gauge records \\("+FR(9,20)+"\\) of a tank as 0.45 when the tank is filled at the depot in the morning","0.45 is exactly 9/20, so nothing is approximated."]],
     sol:"Only \\("+FR(7,12)+"\\) has a decimal that never ends (0.58333...), so writing 0.58 rounds it. The others are exact. The answer is <b>the fuel gauge statement using 0.58</b>."},
    {key:"A battery display records \\("+FR(5,6)+"\\) of a charge as about 0.83, since the exact decimal keeps going",
     kfb:"Yes: 5/6 = 0.8333..., so 0.83 is a rounded approximation.",
     ds:[["A battery display records \\("+FR(5,8)+"\\) of a charge as 0.625 after the device is used for the whole school day","0.625 is exactly 5/8, so nothing is approximated."],
         ["A battery display records \\("+FR(3,4)+"\\) of a charge as 0.75 after the device is used for the whole school day","0.75 is exactly 3/4, so nothing is approximated."],
         ["A battery display records \\("+FR(11,20)+"\\) of a charge as 0.55 after the device is used for the school day","0.55 is exactly 11/20, so nothing is approximated."]],
     sol:"Only \\("+FR(5,6)+"\\) has a decimal that never ends (0.8333...), so writing 0.83 rounds it. The others are exact. The answer is <b>the battery statement using 0.83</b>."},
    {key:"A survey report records \\("+FR(4,9)+"\\) of the students as about 0.44, since the exact decimal keeps going",
     kfb:"Yes: 4/9 = 0.444..., so 0.44 is a rounded approximation.",
     ds:[["A survey report records \\("+FR(2,5)+"\\) of the students as 0.4 in the report on the school survey this spring","0.4 is exactly 2/5, so nothing is approximated."],
         ["A survey report records \\("+FR(13,20)+"\\) of the students as 0.65 in the report on the school survey this spring","0.65 is exactly 13/20, so nothing is approximated."],
         ["A survey report records \\("+FR(7,8)+"\\) of the students as 0.875 in the report on the school survey this spring","0.875 is exactly 7/8, so nothing is approximated."]],
     sol:"Only \\("+FR(4,9)+"\\) has a decimal that never ends (0.444...), so writing 0.44 rounds it. The others are exact. The answer is <b>the survey statement using 0.44</b>."},
    {key:"A recipe card records \\("+FR(5,11)+"\\) of a litre as about 0.45, since the exact decimal keeps going",
     kfb:"Yes: 5/11 = 0.4545..., so 0.45 is a rounded approximation.",
     ds:[["A recipe card records \\("+FR(1,4)+"\\) of a litre as 0.25 for the soup that the class is making for lunch today","0.25 is exactly 1/4, so nothing is approximated."],
         ["A recipe card records \\("+FR(3,10)+"\\) of a litre as 0.3 for the soup that the class is making for lunch today","0.3 is exactly 3/10, so nothing is approximated."],
         ["A recipe card records \\("+FR(17,20)+"\\) of a litre as 0.85 for the soup that the class is making for lunch today","0.85 is exactly 17/20, so nothing is approximated."]],
     sol:"Only \\("+FR(5,11)+"\\) has a decimal that never ends (0.4545...), so writing 0.45 rounds it. The others are exact. The answer is <b>the recipe statement using 0.45</b>."}
  ]);
  return mcq("In which statement is a decimal used as an approximation of the exact value of a fraction?",
    {t:sc.key, fb:sc.kfb},
    sc.ds.map(function(d){return {t:d[0], fb:d[1]};}),
    sc.sol,
    {sc:sc.key.slice(0,24)});
}, ["An approximation happens when the exact decimal never ends, so a rounded decimal is used.", "Start by checking which fraction has a repeating decimal."]);

// LEVELBASIS: u3-tech-two-step=solve a two-step problem with a three-digit multiplication and a one-digit division using technology (6.9)
E("u3-tech-two-step", 3, ["6.9"], 2, "gen", function(){
  var n=ri(105,390), p=ri(125,975)/100, total=n*p, m=ri(3,8);
  var each=Math.round(total/m*100)/100;
  var pool=[total, Math.round(total/(m+1)*100)/100, each*2, total/10];
  var seen={}; seen[fmtF(each,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var kk=fmtF(pool[i],2);
    if(seen[kk])continue; seen[kk]=1;
    ds.push({t:"$"+kk, fb:"Two steps are needed: find the total cost first, then split it equally among the "+m+" classes."});
  }
  return mcq("A school orders "+n+" workbooks at $"+fmtF(p,2)+" each and splits the total cost equally among "+m+" classes. Using technology, how much does each class pay, to the nearest cent?",
    {t:"$"+fmtF(each,2), fb:"Yes: the total is split equally among the "+m+" classes."},
    ds,
    "\\[ \\begin{aligned} "+n+" \\times "+fmtF(p,2)+" &= "+fmtF(total,2)+" \\\\ "+fmtF(total,2)+" \\div "+m+" &\\approx "+fmtF(each,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(each,2)+"</b>.",
    {n:n, p:p, m:m});
}, ["Break the problem into its two calculations before using technology for the arithmetic.", "Start by finding the total cost of the order, then divide it into equal shares."]);
