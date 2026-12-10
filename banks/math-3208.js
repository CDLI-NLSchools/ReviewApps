/* Math 3208 bank module for the unified review app shell.
   Assembled by assemble-bank.py from banks/math-3208/; edit the
   per-unit sources there, not this file. Entries register through
   the shell's E(id, unit, indicators, level, kind, gen). */

/* ----- bank-helpers.js ----- */
// Math 3208 shared bank helpers, carried verbatim from the standalone
// app's bank source (bank-src.js): the FR helper defined at the head
// of that file, which the unit entries rely on.
/* Math 3208 Review bank source. Tranche 1 (Units 1 to 4) assembled November 6,
   2026 from tranche1/unit1.js to unit4.js; tranche 2 (Units 5 to 8) assembled
   the same day from tranche2/unit5.js to unit8.js. FR returns the raw \frac fragment
   for use INSIDE math delimiters (the Math 3201 chassis convention); the 2200
   chassis dropped the helper, so it is defined here for the entries that use
   it. CR_MARKS stays at the end of this file and must be carried over
   verbatim at every assembly. */
function FR(n,d){return "\\frac{"+n+"}{"+d+"}";}

/* ----- bank-u1.js ----- */
// Math 3208 Unit 1 Pre-Calculus question bank
// CRMARKS: u1-write-operation=2
// CRMARKS: u1-evaluate-operation=1
// CRMARKS: u1-compose-value=2
// CRMARKS: u1-quotient-restrictions=2
// CRMARKS: u1-range-product=2
// CRMARKS: u1-compose-equation=2
// CRMARKS: u1-decompose=2
// CRMARKS: u1-graph-operation=2
// CRMARKS: u1-compound-inequality=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-domain-combined=2
// CRMARKS: u1-compose-domain-range=2
// CRMARKS: u1-compose-params=3
// CRMARKS: u1-add-graph-sum-point=2
// BIMODAL: u1-range-product=a
// BIMODAL: u1-quotient-restrictions=a
// BIMODAL: u1-compound-inequality=a
// BIMODAL: u1-compose-equation=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-domain-combined=b
// BIMODAL: u1-compose-domain-range=b
// BIMODAL: u1-add-graph-sum-point=a
// LEVELBASIS: u1-compose-params=two-unknown design form: parameters solved across both component functions against a target composite plus an anchor condition; the guide names determining a composite and recovering originals from a given composition, not the two-parameter design form (Route 2 Sketch 1, approved by Jason, Nov 30, 2026)
/* ================= Unit 1: Pre-Calculus ================= */
/* Indicators: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7. Types follow the Mauger
   Chapter 1 material (operations on functions, compositions in both
   directions, domains of quotients and composites, graph-based values),
   reviewed only to gauge the expected depth and range of treatment;
   the entries were written new with original functions and values. Fractions are written
   directly as \frac inside the delimiters. */

function u1poly(terms){var out="";for(var i=0;i<terms.length;i++){var c=terms[i][0],v=terms[i][1];if(c===0)continue;var mag=(v!==""&&Math.abs(c)===1)?v:""+Math.abs(c)+v;if(out==="")out=(c<0?"-":"")+mag;else out+=(c<0?" - ":" + ")+mag;}return out===""?"0":out;}
function u1lin(a,b){return u1poly([[a,"x"],[b,""]]);}
function u1quad(a,b,c){return u1poly([[a,"x^2"],[b,"x"],[c,""]]);}
function u1nz(a,b){var v=0;do{v=ri(a,b);}while(v===0);return v;}
function u1sgnT(n){return n>0?" + "+n:(n<0?" - "+(-n):"");}
function u1par(n){return n<0?"("+n+")":""+n;}
function u1frac(n,d){return "\\(\\frac{"+n+"}{"+d+"}\\)";}
function u1mult(a,p){return a===1?"("+p+")":(a===-1?"-("+p+")":""+a+"("+p+")");}

E("u1-write-operation",1,["1.1"],1,"gen",function(){
  var a1=0,a2=0,b1=0,b2=0,op=1,f="",g="",correct="",ds=[],res="",tries=0;
  function u1gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
  /* Dec 10, 2026 (GCF ruling retest): the stem asks for a single
     SIMPLIFIED expression, so the quotient mode may not key an
     unreduced fraction. Reject proportional linears (a1*b2 = a2*b1,
     a common polynomial factor, e.g. (2x + 2)/(x + 1)) and a common
     integer factor of the two contents (e.g. (-5x - 5)/(-5x + 5)).
     a1*b2 + a2*b1 = 0 is also rejected: the two sign-flip distractors
     are then the same rational function in different dress. */
  function quotBad(){return op===4&&(a1*b2===a2*b1||u1gcd(u1gcd(a1,b1),u1gcd(a2,b2))>1||a1*b2+a2*b1===0);}
  do{
    a1=u1nz(-5,5);a2=u1nz(-5,5);b1=ri(-8,8);b2=u1nz(-7,7);op=ri(1,4);
    f=u1lin(a1,b1);g=u1lin(a2,b2);
    if(op===1){res=u1lin(a1+a2,b1+b2);correct="\\("+res+"\\)";ds=["\\("+u1lin(a1+a2,b1-b2)+"\\)","\\("+u1lin(a1-a2,b1+b2)+"\\)","\\("+u1lin(a1*a2,b1+b2)+"\\)"];}
    else if(op===2){res=u1lin(a1-a2,b1-b2);correct="\\("+res+"\\)";ds=["\\("+u1lin(a1-a2,b1+b2)+"\\)","\\("+u1lin(a2-a1,b2-b1)+"\\)","\\("+u1lin(a1+a2,b1-b2)+"\\)"];}
    else if(op===3){var A=a1*a2,M=a1*b2+a2*b1,C=b1*b2;res=u1quad(A,M,C);correct="\\("+res+"\\)";ds=["\\("+u1quad(A,a1*b2,C)+"\\)","\\("+u1quad(A,M,b1+b2)+"\\)","\\("+u1quad(a1+a2,M,C)+"\\)"];}
    else{correct=u1frac(f,g);ds=[u1frac(g,f),u1frac(f,u1lin(a2,-b2)),u1frac(u1lin(a1,-b1),g)];}
    tries++;
  }while((new Set([correct].concat(ds)).size<4||quotBad())&&tries<300);
  var opName=["","(f + g)(x)","(f - g)(x)","(fg)(x)","(f/g)(x)"][op],sol;
  if(op===1)sol="Add the two functions term by term: \\[ \\begin{aligned} (f + g)(x) &= ("+f+") + ("+g+") \\\\ &= "+res+" \\end{aligned} \\] So \\((f + g)(x) = \\) <b>"+correct+"</b>.";
  else if(op===2)sol="Subtract the second function, changing the sign of each of its terms: \\[ \\begin{aligned} (f - g)(x) &= ("+f+") - ("+g+") \\\\ &= "+res+" \\end{aligned} \\] So \\((f - g)(x) = \\) <b>"+correct+"</b>.";
  else if(op===3)sol="Multiply term by term, each term of the first function times each term of the second: \\[ \\begin{aligned} (fg)(x) &= ("+f+")("+g+") \\\\ &= "+res+" \\end{aligned} \\] So \\((fg)(x) = \\) <b>"+correct+"</b>.";
  else sol="By definition, the quotient function divides the first function by the second: \\((f/g)(x) = \\) <b>"+correct+"</b>, wherever \\(g(x) \\ne 0\\).";
  return mcq("Let \\(f(x) = "+f+"\\) and \\(g(x) = "+g+"\\). Write \\("+opName+"\\) as a single simplified expression.",correct,ds,sol,{a1:a1,b1:b1,a2:a2,b2:b2,op:op});
});
E("u1-evaluate-operation",1,["1.1"],1,"gen",function(){
  var shape=ri(1,3),p=ri(-4,4);
  if(shape===3){
    var a1=0,a2=0,b1=0,b2=0,fv=0,gv=0,tries=0;
    do{a1=u1nz(-5,5);a2=u1nz(-5,5);b1=ri(-8,8);b2=ri(-8,8);p=ri(-4,4);fv=a1*p+b1;gv=a2*p+b2;tries++;}
    while((gv===0||(fv*100)%gv!==0)&&tries<200);
    if(gv===0||(fv*100)%gv!==0){a1=2;a2=1;b1=1;b2=3;p=2;fv=5;gv=5;}
    var ans=fv/gv;
    return numq("Let \\(f(x) = "+u1lin(a1,b1)+"\\) and \\(g(x) = "+u1lin(a2,b2)+"\\). Evaluate \\((f/g)("+p+")\\).",ans,0.011,
      "Evaluate each function at \\(x = "+p+"\\), then divide: \\[ \\begin{aligned} f("+p+") &= "+u1mult(a1,p)+u1sgnT(b1)+" = "+fv+" \\\\ g("+p+") &= "+u1mult(a2,p)+u1sgnT(b2)+" = "+gv+" \\\\ (f/g)("+p+") &= \\frac{"+fv+"}{"+gv+"} = "+fmt(ans)+" \\end{aligned} \\] So \\((f/g)("+p+") = \\) <b>"+fmt(ans)+"</b>.",
      {a1:a1,b1:b1,a2:a2,b2:b2,p:p,shape:shape});
  }
  var op=pick(["+","-","*"]),opName=op==="+"?"(f + g)":(op==="-"?"(f - g)":"(fg)"),fv2,gv2,ans2,fStr,gStr,fLine,comb;
  var c1=u1nz(-5,5),d1=ri(-8,8),c2=u1nz(-5,5),d2=ri(-8,8);
  gStr=u1lin(c2,d2);gv2=c2*p+d2;
  if(shape===1){fStr=u1lin(c1,d1);fv2=c1*p+d1;fLine="f("+p+") &= "+u1mult(c1,p)+u1sgnT(d1)+" = "+fv2;}
  else{var qb=ri(-6,6),qc=ri(-8,8);fStr=u1quad(1,qb,qc);fv2=p*p+qb*p+qc;fLine="f("+p+") &= ("+p+")^2"+u1sgnT(qb*p)+u1sgnT(qc)+" = "+fv2;}
  if(op==="+"){ans2=fv2+gv2;comb=fv2+" + "+u1par(gv2);}
  else if(op==="-"){ans2=fv2-gv2;comb=fv2+" - "+u1par(gv2);}
  else{ans2=fv2*gv2;comb=fv2+" \\cdot "+u1par(gv2);}
  return numq("Let \\(f(x) = "+fStr+"\\) and \\(g(x) = "+gStr+"\\). Evaluate \\("+opName+"("+p+")\\).",ans2,0.011,
    "Evaluate each function at \\(x = "+p+"\\), then combine the two values: \\[ \\begin{aligned} "+fLine+" \\\\ g("+p+") &= "+u1mult(c2,p)+u1sgnT(d2)+" = "+gv2+" \\\\ "+opName+"("+p+") &= "+comb+" = "+ans2+" \\end{aligned} \\] So \\("+opName+"("+p+") = \\) <b>"+ans2+"</b>.",
    {shape:shape,p:p,op:op,c1:c1,d1:d1,c2:c2,d2:d2,qb:(shape===2?qb:0),qc:(shape===2?qc:0)});
});
E("u1-compose-value",1,["1.4"],2,"gen",function(){
  var shape=ri(1,4);
  if(shape===1){
    var a1=u1nz(-4,4),b1=ri(-6,6),a2=u1nz(-4,4),b2=ri(-6,6),a=ri(-4,4),dir=ri(1,3);
    var F=function(x){return a1*x+b1;},G=function(x){return a2*x+b2;};
    var inF="f("+a+") &= "+u1mult(a1,a)+u1sgnT(b1)+" = "+F(a),inG="g("+a+") &= "+u1mult(a2,a)+u1sgnT(b2)+" = "+G(a),comp,inner,ans,line1,line2;
    if(dir===1){comp="(f \\circ g)";inner=G(a);ans=F(inner);line1=inG;line2="f("+inner+") &= "+u1mult(a1,inner)+u1sgnT(b1)+" = "+ans;}
    else if(dir===2){comp="(g \\circ f)";inner=F(a);ans=G(inner);line1=inF;line2="g("+inner+") &= "+u1mult(a2,inner)+u1sgnT(b2)+" = "+ans;}
    else{comp="(f \\circ f)";inner=F(a);ans=F(inner);line1=inF;line2="f("+inner+") &= "+u1mult(a1,inner)+u1sgnT(b1)+" = "+ans;}
    return numq("Let \\(f(x) = "+u1lin(a1,b1)+"\\) and \\(g(x) = "+u1lin(a2,b2)+"\\). Evaluate \\("+comp+"("+a+")\\).",ans,0.011,
      "Work from the inside out: \\[ \\begin{aligned} "+line1+" \\\\ "+line2+" \\end{aligned} \\] So \\("+comp+"("+a+") = \\) <b>"+ans+"</b>.",
      {a1:a1,b1:b1,a2:a2,b2:b2,a:a,dir:dir,shape:shape});
  }
  if(shape===2){
    var c=ri(-6,6),a3=u1nz(-4,4),b3=ri(-6,6),a4=0,gv3=0,tries=0,dir2=pick([1,2]);
    do{a4=ri(-3,3);gv3=a3*a4+b3;tries++;}while(Math.abs(gv3)>7&&tries<100);
    var fa=a4*a4+c,ans3,lineA,lineB,comp3;
    if(dir2===1){comp3="(f \\circ g)";ans3=gv3*gv3+c;lineA="g("+a4+") &= "+u1mult(a3,a4)+u1sgnT(b3)+" = "+gv3;lineB="f("+gv3+") &= ("+gv3+")^2"+u1sgnT(c)+" = "+ans3;}
    else{comp3="(g \\circ f)";ans3=a3*fa+b3;lineA="f("+a4+") &= ("+a4+")^2"+u1sgnT(c)+" = "+fa;lineB="g("+fa+") &= "+u1mult(a3,fa)+u1sgnT(b3)+" = "+ans3;}
    return numq("Let \\(f(x) = "+u1quad(1,0,c)+"\\) and \\(g(x) = "+u1lin(a3,b3)+"\\). Evaluate \\("+comp3+"("+a4+")\\).",ans3,0.011,
      "Work from the inside out: \\[ \\begin{aligned} "+lineA+" \\\\ "+lineB+" \\end{aligned} \\] So \\("+comp3+"("+a4+") = \\) <b>"+ans3+"</b>.",
      {c:c,a3:a3,b3:b3,a4:a4,dir:dir2,shape:shape});
  }
  if(shape===3){
    var k=ri(0,6),sub=pick([1,2]);
    if(sub===1){
      var t=ri(1,6),m=pick([-2,-1,1,2]),a5=ri(-4,4),b5=t*t-k-m*a5,inner5=m*a5+b5;
      return numq("Let \\(f(x) = \\sqrt{"+u1lin(1,k)+"}\\) and \\(g(x) = "+u1lin(m,b5)+"\\). Evaluate \\((f \\circ g)("+a5+")\\).",t,0.011,
        "Work from the inside out: \\[ \\begin{aligned} g("+a5+") &= "+u1mult(m,a5)+u1sgnT(b5)+" = "+inner5+" \\\\ f("+inner5+") &= \\sqrt{"+inner5+u1sgnT(k)+"} = \\sqrt{"+(t*t)+"} = "+t+" \\end{aligned} \\] So \\((f \\circ g)("+a5+") = \\) <b>"+t+"</b>.",
        {k:k,t:t,m:m,a5:a5,b5:b5,shape:shape,sub:sub});
    }
    var t2=ri(2,5),k2=ri(0,9),a6=t2*t2-k2;
    if(a6<-4||a6>16){t2=3;k2=1;a6=8;}
    var m2=u1nz(-3,3),b6=ri(-6,6),ans6=m2*t2+b6;
    return numq("Let \\(f(x) = \\sqrt{"+u1lin(1,k2)+"}\\) and \\(g(x) = "+u1lin(m2,b6)+"\\). Evaluate \\((g \\circ f)("+a6+")\\).",ans6,0.011,
      "Work from the inside out: \\[ \\begin{aligned} f("+a6+") &= \\sqrt{"+a6+u1sgnT(k2)+"} = \\sqrt{"+(t2*t2)+"} = "+t2+" \\\\ g("+t2+") &= "+u1mult(m2,t2)+u1sgnT(b6)+" = "+ans6+" \\end{aligned} \\] So \\((g \\circ f)("+a6+") = \\) <b>"+ans6+"</b>.",
      {k:k2,t:t2,m:m2,a6:a6,b6:b6,shape:shape,sub:sub});
  }
  var mm=u1nz(-3,3),bb=ri(-6,6),aa=ri(-4,4),gvv=mm*aa+bb,h=ri(-6,6);
  if(h===gvv)h=gvv+3;
  var dd=gvv-h,mlt=u1nz(-6,6),cc=mlt*dd;
  return numq("Let \\(f(x) = \\)"+u1frac(""+cc,u1lin(1,-h))+" and \\(g(x) = "+u1lin(mm,bb)+"\\). Evaluate \\((f \\circ g)("+aa+")\\).",mlt,0.011,
    "Work from the inside out: \\[ \\begin{aligned} g("+aa+") &= "+u1mult(mm,aa)+u1sgnT(bb)+" = "+gvv+" \\\\ f("+gvv+") &= \\frac{"+cc+"}{"+gvv+u1sgnT(-h)+"} = \\frac{"+cc+"}{"+dd+"} = "+mlt+" \\end{aligned} \\] So \\((f \\circ g)("+aa+") = \\) <b>"+mlt+"</b>.",
    {mm:mm,bb:bb,aa:aa,h:h,cc:cc,shape:shape});
});
E("u1-quotient-restrictions",1,["1.1","1.3"],2,"gen",function(){
  var shape=ri(1,3);
  if(shape===1){
    var r=u1nz(-9,9),aN=pick([-2,-1,1,2]),s0=0,tries=0;
    do{s0=ri(-8,8);tries++;}while((s0===r||s0===-r)&&tries<100);
    var num=u1lin(aN,-aN*s0),den=u1lin(1,-r);
    return mcq("Determine the restrictions on \\(x\\) for the function \\(h(x) = \\)"+u1frac(num,den)+".",
      "\\(x \\ne "+r+"\\)",
      ["\\(x \\ne "+(-r)+"\\)","\\(x \\ne "+s0+"\\)","There are no restrictions"],
      "A quotient is defined only where its denominator is not zero. Setting the denominator to zero, \\("+den+" = 0\\), gives \\(x = "+r+"\\). The numerator does not restrict \\(x\\), so the restriction is <b>\\(x \\ne "+r+"\\)</b>.",
      {r:r,s0:s0,shape:shape});
  }
  if(shape===2){
    var r1=0,r2=0,tries2=0;
    do{r1=ri(-8,7);r2=r1+ri(1,8);tries2++;}while((r2>8||r1+r2===0)&&tries2<100);
    if(r2>8||r1+r2===0){r1=-5;r2=2;}
    var den2="("+u1lin(1,-r1)+")("+u1lin(1,-r2)+")",num2=u1lin(u1nz(-3,3),ri(-6,6));
    return mcq("Determine the restrictions on \\(x\\) for the function \\(h(x) = \\)"+u1frac(num2,den2)+".",
      "\\(x \\ne "+r1+"\\) and \\(x \\ne "+r2+"\\)",
      ["\\(x \\ne "+r1+"\\)","\\(x \\ne "+r2+"\\)","\\(x \\ne "+(-r1)+"\\) and \\(x \\ne "+(-r2)+"\\)"],
      "A quotient is defined only where its denominator is not zero. The denominator \\("+den2+"\\) is zero at \\(x = "+r1+"\\) and at \\(x = "+r2+"\\), and both values must be excluded: <b>\\(x \\ne "+r1+"\\) and \\(x \\ne "+r2+"\\)</b>.",
      {r1:r1,r2:r2,shape:shape});
  }
  var t=ri(2,9),d=t*t,den3=u1quad(1,0,-d),num3=u1lin(u1nz(-4,4),ri(-6,6));
  return mcq("Determine the restrictions on \\(x\\) for the function \\(h(x) = \\)"+u1frac(num3,den3)+".",
    "\\(x \\ne "+(-t)+"\\) and \\(x \\ne "+t+"\\)",
    ["\\(x \\ne "+t+"\\)","\\(x \\ne "+(-t)+"\\)","\\(x \\ne "+d+"\\)"],
    "A quotient is defined only where its denominator is not zero. Solving \\("+den3+" = 0\\) gives \\(x^2 = "+d+"\\), so \\(x = "+t+"\\) or \\(x = "+(-t)+"\\). Both values must be excluded: <b>\\(x \\ne "+(-t)+"\\) and \\(x \\ne "+t+"\\)</b>.",
    {t:t,shape:shape});
});
E("u1-domain-combined",1,["1.3"],2,"gen",function(){
  var shape=ri(1,3);
  if(shape===1){
    var s=ri(-6,4),r=s+ri(2,7);
    return mcq("Determine the domain of the function \\(h(x) = \\sqrt{"+u1lin(1,-s)+"} + \\)"+u1frac("1",u1lin(1,-r))+".",
      "All real numbers \\(x\\) with \\(x \\ge "+s+"\\) and \\(x \\ne "+r+"\\)",
      ["All real numbers \\(x\\) with \\(x \\ge "+s+"\\) and no other restriction",
       "All real numbers \\(x\\) with \\(x \\ne "+r+"\\) and no lower bound",
       "All real numbers \\(x\\) with \\(x > "+s+"\\) and \\(x \\ne "+r+"\\)"],
      "Both parts of the sum must be defined at the same time. The square root needs \\(x - "+u1par(s)+" \\ge 0\\), that is \\(x \\ge "+s+"\\) (equality is allowed, since \\(\\sqrt{0} = 0\\)). The fraction needs a nonzero denominator, so \\(x \\ne "+r+"\\). The domain is <b>all real numbers \\(x\\) with \\(x \\ge "+s+"\\) and \\(x \\ne "+r+"\\)</b>.",
      {s:s,r:r,shape:shape});
  }
  if(shape===2){
    var s2=ri(-6,3),t2=s2+ri(3,9);
    return mcq("Determine the domain of the function \\(h(x) = \\sqrt{"+u1lin(1,-s2)+"} + \\sqrt{"+u1lin(-1,t2)+"}\\).",
      "All real numbers \\(x\\) with \\("+s2+" \\le x \\le "+t2+"\\)",
      ["All real numbers \\(x\\) with \\(x \\ge "+s2+"\\) and no upper bound",
       "All real numbers \\(x\\) with \\(x \\le "+t2+"\\) and no lower bound",
       "All real numbers \\(x\\) with \\("+s2+" < x < "+t2+"\\)"],
      "Each square root needs a non-negative inside. The first gives \\(x \\ge "+s2+"\\) and the second gives \\(x \\le "+t2+"\\); both endpoints are included because \\(\\sqrt{0} = 0\\) is defined. The domain is <b>all real numbers \\(x\\) with \\("+s2+" \\le x \\le "+t2+"\\)</b>.",
      {s:s2,t:t2,shape:shape});
  }
  var rB=ri(-3,6),q=rB-ri(2,7);
  return mcq("Determine the domain of the function \\(h(x) = \\)"+u1frac("\\sqrt{"+u1lin(-1,rB)+"}",u1lin(1,-q))+".",
    "All real numbers \\(x\\) with \\(x \\le "+rB+"\\) and \\(x \\ne "+q+"\\)",
    ["All real numbers \\(x\\) with \\(x \\le "+rB+"\\) and no other restriction",
     "All real numbers \\(x\\) with \\(x \\ne "+q+"\\) and no upper bound",
     "All real numbers \\(x\\) with \\(x < "+rB+"\\) and \\(x \\ne "+q+"\\)"],
    "Both the root and the fraction must be defined. The square root needs \\("+rB+" - x \\ge 0\\), that is \\(x \\le "+rB+"\\) (equality is allowed). The fraction needs a nonzero denominator, so \\(x \\ne "+q+"\\), and \\("+q+"\\) lies inside the range set by the root, so it must still be excluded. The domain is <b>all real numbers \\(x\\) with \\(x \\le "+rB+"\\) and \\(x \\ne "+q+"\\)</b>.",
    {rB:rB,q:q,shape:shape});
});
E("u1-range-product",1,["1.3"],2,"gen",function(){
  var shape=ri(1,2);
  if(shape===1){
    var r1=ri(-6,5),gap=ri(1,7),r2=r1+gap,xv=(r1+r2)/2,hv=(xv-r1)*(xv-r2);
    var f=u1lin(1,-r1),g=u1lin(1,-r2);
    return mcq("Let \\(f(x) = "+f+"\\) and \\(g(x) = "+g+"\\), and let \\(h(x) = (fg)(x)\\). Determine the range of \\(h\\).",
      "\\(y \\ge "+fmt(hv)+"\\)",
      ["\\(y \\le "+fmt(hv)+"\\)","\\(y \\ge "+fmt(-hv)+"\\)","\\(y \\ge "+fmt(2*hv)+"\\)"],
      "Expanding, \\[ \\begin{aligned} h(x) &= ("+f+")("+g+") \\\\ &= "+u1quad(1,-(r1+r2),r1*r2)+" \\end{aligned} \\] The zeros of \\(h\\) are \\("+r1+"\\) and \\("+r2+"\\), so the vertex is midway between them, at \\(x = "+fmt(xv)+"\\). There, \\(h("+fmt(xv)+") = ("+fmt(xv-r1)+")("+fmt(xv-r2)+") = "+fmt(hv)+"\\). The parabola opens upward, so \\("+fmt(hv)+"\\) is its lowest value and the range is <b>\\(y \\ge "+fmt(hv)+"\\)</b>.",
      {r1:r1,r2:r2,shape:shape});
  }
  var a=ri(1,9),b=ri(1,9);
  if((a+b)%2!==0)b+=1;
  var M=(a+b)*(a+b)/4,xv2=(a-b)/2,f2=u1lin(-1,a),g2=u1lin(1,b);
  return mcq("Let \\(f(x) = "+f2+"\\) and \\(g(x) = "+g2+"\\), and let \\(h(x) = (fg)(x)\\). Determine the range of \\(h\\).",
    "\\(y \\le "+M+"\\)",
    ["\\(y \\ge "+M+"\\)","\\(y \\le "+(4*M)+"\\)","\\(y \\le "+(-M)+"\\)"],
    "Expanding, \\[ \\begin{aligned} h(x) &= ("+f2+")("+g2+") \\\\ &= "+u1quad(-1,a-b,a*b)+" \\end{aligned} \\] The zeros of \\(h\\) are \\("+a+"\\) and \\("+(0-b)+"\\), so the vertex is midway between them, at \\(x = "+fmt(xv2)+"\\). There, \\(h("+fmt(xv2)+") = ("+fmt((a+b)/2)+")("+fmt((a+b)/2)+") = "+M+"\\). The parabola opens downward, so \\("+M+"\\) is its highest value and the range is <b>\\(y \\le "+M+"\\)</b>.",
    {a:a,b:b,shape:shape});
});
E("u1-compose-equation",1,["1.5"],2,"gen",function(){
  var shape=ri(1,4);
  if(shape<=2){
    var c=u1nz(-9,9),a=u1nz(-4,4),b=u1nz(-7,7);
    var P=u1quad(1,0,c),L=u1lin(a,b);
    var PoL=u1quad(a*a,2*a*b,b*b+c),LoP=u1quad(a,0,a*c+b);
    if(shape===1){
      return mcq("Let \\(f(x) = "+P+"\\) and \\(g(x) = "+L+"\\). Determine \\((f \\circ g)(x)\\), in simplified form.",
        "\\("+PoL+"\\)",
        ["\\("+LoP+"\\)","\\("+u1quad(a*a,-2*a*b,b*b+c)+"\\)","\\("+u1quad(a*a,2*a*b,c)+"\\)"],
        "Substitute \\(g(x)\\) into \\(f\\), then expand: \\[ \\begin{aligned} (f \\circ g)(x) &= f(g(x)) \\\\ &= ("+L+")^2"+u1sgnT(c)+" \\\\ &= "+PoL+" \\end{aligned} \\] So \\((f \\circ g)(x) = \\) <b>\\("+PoL+"\\)</b>.",
        {c:c,a:a,b:b,shape:shape});
    }
    return mcq("Let \\(f(x) = "+L+"\\) and \\(g(x) = "+P+"\\). Determine \\((f \\circ g)(x)\\), in simplified form.",
      "\\("+LoP+"\\)",
      ["\\("+PoL+"\\)","\\("+u1quad(a,0,a*c-b)+"\\)","\\("+u1quad(-a,0,a*c+b)+"\\)"],
      "Substitute \\(g(x)\\) into \\(f\\): \\[ \\begin{aligned} (f \\circ g)(x) &= f(g(x)) \\\\ &= "+a+"("+P+")"+u1sgnT(b)+" \\\\ &= "+LoP+" \\end{aligned} \\] So \\((f \\circ g)(x) = \\) <b>\\("+LoP+"\\)</b>.",
      {c:c,a:a,b:b,shape:shape});
  }
  if(shape===3){
    var c3=u1nz(-5,9),a3=ri(1,4),b3=(a3===1)?u1nz(-7,7):ri(-7,7);
    /* Dec 10, 2026 (GCF ruling retest): "in simplified form" may not
       key a perfect-square common factor left under the root
       (sqrt(4x + 8) for 2 sqrt(x + 2)); a3 = 4 is the only slope
       that can produce one, so reroll the intercept then. */
    while(a3===4&&(b3+c3)%4===0)b3=ri(-7,7);
    var f3="\\sqrt{"+u1lin(1,c3)+"}",g3=u1lin(a3,b3);
    var corr3="\\(\\sqrt{"+u1lin(a3,b3+c3)+"}\\)";
    var gof3="\\("+(a3===1?"":a3)+"\\sqrt{"+u1lin(1,c3)+"}"+u1sgnT(b3)+"\\)";
    var out3="\\(\\sqrt{"+u1lin(a3,b3)+"}"+u1sgnT((a3===1&&b3===c3)?-c3:c3)+"\\)";
    var slip3="\\(\\sqrt{"+u1lin(a3,b3-c3)+"}\\)";
    return mcq("Let \\(f(x) = "+f3+"\\) and \\(g(x) = "+g3+"\\). Determine \\((f \\circ g)(x)\\), in simplified form.",
      corr3,[gof3,out3,slip3],
      "Substitute \\(g(x)\\) into \\(f\\): the whole of \\(g(x)\\) goes inside the square root: \\[ \\begin{aligned} (f \\circ g)(x) &= f(g(x)) \\\\ &= \\sqrt{("+g3+") + ("+c3+")} \\\\ &= \\sqrt{"+u1lin(a3,b3+c3)+"} \\end{aligned} \\] So \\((f \\circ g)(x) = \\) <b>"+corr3+"</b>.",
      {c:c3,a:a3,b:b3,shape:shape});
  }
  var h=u1nz(-6,6),a4=u1nz(-4,4),b4=(a4===1)?u1nz(-7,7):ri(-7,7);
  var g4=u1lin(a4,b4);
  var corr4=u1frac("1",u1lin(a4,b4-h));
  var gof4=u1frac(u1lin(b4,a4-b4*h),u1lin(1,-h));
  var slip4=u1frac("1",u1lin(a4,b4+h));
  var third4=(b4===0||b4===h)?u1frac("1",u1lin(-a4,b4-h)):u1frac("1",u1lin(a4,h-b4));
  return mcq("Let \\(f(x) = \\)"+u1frac("1",u1lin(1,-h))+" and \\(g(x) = "+g4+"\\). Determine \\((f \\circ g)(x)\\), in simplified form.",
    corr4,[gof4,slip4,third4],
    "Substitute \\(g(x)\\) into \\(f\\): the whole of \\(g(x)\\) replaces \\(x\\) in the denominator: \\[ \\begin{aligned} (f \\circ g)(x) &= f(g(x)) \\\\ &= \\frac{1}{("+g4+") - "+u1par(h)+"} \\\\ &= \\frac{1}{"+u1lin(a4,b4-h)+"} \\end{aligned} \\] So \\((f \\circ g)(x) = \\) <b>"+corr4+"</b>.",
    {h:h,a:a4,b:b4,shape:shape});
});
E("u1-compose-domain-range",1,["1.6"],2,"gen",function(){
  var shape=ri(1,4);
  if(shape===1){
    var r1=ri(-7,6),r2=r1+ri(1,8);
    if(r2>8)r2=8;
    var gq=u1quad(1,-(r1+r2),r1*r2);
    return mcq("Let \\(f(x) = \\sqrt{x}\\) and \\(g(x) = "+gq+"\\). Determine the domain of \\((f \\circ g)(x)\\).",
      "All real numbers \\(x\\) with \\(x \\le "+r1+"\\) or \\(x \\ge "+r2+"\\)",
      ["All real numbers \\(x\\) with \\("+r1+" \\le x \\le "+r2+"\\)",
       "All real numbers \\(x\\) with \\(x \\ge "+r1+"\\)",
       "All real numbers \\(x\\), with no restriction of any kind"],
      "The composite is \\((f \\circ g)(x) = \\sqrt{"+gq+"}\\), so the inside of the root must be non-negative. The quadratic \\("+gq+"\\) is an upward parabola with zeros \\("+r1+"\\) and \\("+r2+"\\); it is non-negative outside those zeros, not between them. The domain is <b>all real numbers \\(x\\) with \\(x \\le "+r1+"\\) or \\(x \\ge "+r2+"\\)</b>.",
      {r1:r1,r2:r2,shape:shape});
  }
  if(shape===2){
    var s=ri(-5,5),h=ri(1,4),q=s+h*h;
    return mcq("Let \\(f(x) = \\)"+u1frac("1",u1lin(1,-h))+" and \\(g(x) = \\sqrt{"+u1lin(1,-s)+"}\\). Determine the domain of \\((f \\circ g)(x)\\).",
      "All real numbers \\(x\\) with \\(x \\ge "+s+"\\) and \\(x \\ne "+q+"\\)",
      ["All real numbers \\(x\\) with \\(x \\ge "+s+"\\) and no other restriction",
       "All real numbers \\(x\\) with \\(x \\ne "+q+"\\) and no lower bound",
       "All real numbers \\(x\\) with \\(x > "+s+"\\) and \\(x \\ne "+q+"\\)"],
      "The composite is \\((f \\circ g)(x) = \\frac{1}{\\sqrt{"+u1lin(1,-s)+"} - "+h+"}\\). The root needs \\(x \\ge "+s+"\\). The denominator also cannot be zero: \\(\\sqrt{"+u1lin(1,-s)+"} = "+h+"\\) when \\(x - "+u1par(s)+" = "+(h*h)+"\\), that is at \\(x = "+q+"\\), so that value is excluded as well. The domain is <b>all real numbers \\(x\\) with \\(x \\ge "+s+"\\) and \\(x \\ne "+q+"\\)</b>.",
      {s:s,h:h,shape:shape});
  }
  if(shape===3){
    var a=ri(1,5),b=ri(-9,9);
    return mcq("Let \\(f(x) = \\sqrt{x}\\) and \\(g(x) = "+u1lin(a,b)+"\\). Determine the range of \\((f \\circ g)(x)\\).",
      "All real numbers \\(y\\) with \\(y \\ge 0\\)",
      ["All real numbers \\(y\\) with \\(y > 0\\)",
       "All real numbers \\(y\\), with no restriction",
       "All real numbers \\(y\\) with \\(y \\le 0\\)"],
      "The composite is \\((f \\circ g)(x) = \\sqrt{"+u1lin(a,b)+"}\\). A square root is never negative, and \\(0\\) does occur (where the inside is zero), while every positive value occurs as well. The range is <b>all real numbers \\(y\\) with \\(y \\ge 0\\)</b>.",
      {a:a,b:b,shape:shape});
  }
  var c=ri(-9,9),a2=u1nz(-4,4),b2=ri(-7,7);
  return mcq("Let \\(f(x) = "+u1quad(1,0,c)+"\\) and \\(g(x) = "+u1lin(a2,b2)+"\\). Determine the range of \\((f \\circ g)(x)\\).",
    "All real numbers \\(y\\) with \\(y \\ge "+c+"\\)",
    ["All real numbers \\(y\\) with \\(y > "+c+"\\)",
     "All real numbers \\(y\\) with \\(y \\le "+c+"\\)",
     "All real numbers \\(y\\), with no restriction"],
    "The composite is \\((f \\circ g)(x) = ("+u1lin(a2,b2)+")^2"+u1sgnT(c)+"\\). A square is never negative and reaches \\(0\\), and as \\(x\\) varies the inside takes every real value, so the smallest output is \\("+c+"\\) and every larger value occurs. The range is <b>all real numbers \\(y\\) with \\(y \\ge "+c+"\\)</b>.",
    {c:c,a2:a2,b2:b2,shape:shape});
});
E("u1-decompose",1,["1.7"],1,"var",varset([
  function(){return mcq("The function \\(h(x) = \\sqrt{7 - 3x}\\) can be written as \\(h(x) = f(g(x))\\), where \\(f(x) = \\sqrt{x}\\). What is \\(g(x)\\)?",
    "\\(7 - 3x\\)",
    ["\\(3x - 7\\)","\\(7 + 3x\\)","\\((7 - 3x)^2\\)"],
    "In \\(f(g(x))\\), the inner function is whatever sits inside the outer function's operation. Here the outer function takes a square root, and inside the root is \\(7 - 3x\\). Check: \\(f(g(x)) = \\sqrt{7 - 3x} = h(x)\\). So \\(g(x) = \\) <b>\\(7 - 3x\\)</b>.",
    {v:1});},
  function(){return mcq("The function \\(h(x) = (2x + 5)^3\\) can be written as \\(h(x) = f(g(x))\\), where \\(g(x) = 2x + 5\\). What is \\(f(x)\\)?",
    "\\(x^3\\)",
    ["\\((x + 5)^3\\)","\\(x^3 + 5\\)","\\((2x)^3\\)"],
    "The inner function \\(g(x) = 2x + 5\\) is the quantity being cubed, so the outer function just cubes its input. Check: \\(f(g(x)) = (2x + 5)^3 = h(x)\\). So \\(f(x) = \\) <b>\\(x^3\\)</b>.",
    {v:2});},
  function(){return mcq("The function \\(h(x) = \\)"+u1frac("1","3x - 4")+" can be written as \\(h(x) = f(g(x))\\), where \\(f(x) = \\)"+u1frac("1","x")+". What is \\(g(x)\\)?",
    "\\(3x - 4\\)",
    ["\\(4 - 3x\\)","\\(3x + 4\\)","\\(\\frac{1}{3x - 4}\\)"],
    "The outer function takes a reciprocal, so the inner function is the quantity in the denominator. Check: \\(f(g(x)) = \\)"+u1frac("1","3x - 4")+"\\(= h(x)\\). So \\(g(x) = \\) <b>\\(3x - 4\\)</b>.",
    {v:3});},
  function(){return mcq("The function \\(h(x) = (x^2 - 6)^5\\) can be written as \\(h(x) = f(g(x))\\), where \\(g(x) = x^2 - 6\\). What is \\(f(x)\\)?",
    "\\(x^5\\)",
    ["\\((x - 6)^5\\)","\\(x^5 - 6\\)","\\((x^2)^5\\)"],
    "The inner function \\(g(x) = x^2 - 6\\) is the quantity being raised to the fifth power, so the outer function just raises its input to the fifth power. Check: \\(f(g(x)) = (x^2 - 6)^5 = h(x)\\). So \\(f(x) = \\) <b>\\(x^5\\)</b>.",
    {v:4});}
]));
E("u1-graph-operation",1,["1.2"],1,"gen",function(){
  var xs=[-2,-1,0,1,2],fv={},gv={},i;
  for(i=0;i<xs.length;i++){fv[xs[i]]=pick(xs);gv[xs[i]]=pick(xs);}
  function pts(map){return xs.map(function(xx){return "("+xx+", "+map[xx]+")";}).join(", ");}
  var p=pick(xs),ask=ri(1,5),ans,comp,sol;
  if(ask===1){ans=fv[p]+gv[p];comp="(f + g)("+p+")";sol="From the listed points, \\(f("+p+") = "+fv[p]+"\\) and \\(g("+p+") = "+gv[p]+"\\). So \\((f + g)("+p+") = "+fv[p]+" + "+u1par(gv[p])+" = \\) <b>"+ans+"</b>.";}
  else if(ask===2){ans=fv[p]-gv[p];comp="(f - g)("+p+")";sol="From the listed points, \\(f("+p+") = "+fv[p]+"\\) and \\(g("+p+") = "+gv[p]+"\\). So \\((f - g)("+p+") = "+fv[p]+" - "+u1par(gv[p])+" = \\) <b>"+ans+"</b>.";}
  else if(ask===3){ans=fv[p]*gv[p];comp="(fg)("+p+")";sol="From the listed points, \\(f("+p+") = "+fv[p]+"\\) and \\(g("+p+") = "+gv[p]+"\\). So \\((fg)("+p+") = "+fv[p]+" \\cdot "+u1par(gv[p])+" = \\) <b>"+ans+"</b>.";}
  else if(ask===4){ans=fv[gv[p]];comp="(f \\circ g)("+p+")";sol="From the listed points, \\(g("+p+") = "+gv[p]+"\\). Then read off \\(f("+gv[p]+") = "+ans+"\\). So \\((f \\circ g)("+p+") = \\) <b>"+ans+"</b>.";}
  else{ans=gv[fv[p]];comp="(g \\circ f)("+p+")";sol="From the listed points, \\(f("+p+") = "+fv[p]+"\\). Then read off \\(g("+fv[p]+") = "+ans+"\\). So \\((g \\circ f)("+p+") = \\) <b>"+ans+"</b>.";}
  return numq("The graphs of two functions \\(f\\) and \\(g\\) pass through the points listed. For \\(f\\): "+pts(fv)+". For \\(g\\): "+pts(gv)+". Determine \\("+comp+"\\).",ans,0.011,sol,{p:p,ask:ask,fv:fv,gv:gv});
});

/* Pure Math review addition, November 13, 2026 (scan build order step 3):
   compound quadratic inequalities in interval notation, reviewed in the
   St. Pat's Math 31 precalculus material and written new. The app config
   carries no inequality-specific indicator for Unit 1; the entry is
   filed under 1.3 because it asks for the set of inputs whose outputs
   land in a stated range, a domain determination. */
function u1ivl(a,clA,b,clB){var l=(a==="-inf")?"-\\infty":(""+a),r=(b==="inf")?"\\infty":(""+b);return (clA?"[":"(")+l+", "+r+(clB?"]":")");}
function u1u2(p1,p2){return "\\("+p1+" \\cup "+p2+"\\)";}
E("u1-compound-inequality",1,["1.3"],2,"gen",function(){
  var mode=pick(["chain0","chainL","single"]);
  var cand=null,tries=0;
  while(!cand&&tries<300){
    tries++;
    var r1=ri(-6,4),r2=r1+ri(2,7);
    if(r2>6)continue;
    var d1=(mode==="chainL")?ri(2,3):ri(1,3);
    var t1=r1-d1,t2=(r1+r2)-t1,M=(t1-r1)*(t1-r2);
    var q=u1quad(1,-(r1+r2),r1*r2);
    var fq="\\(\\left("+u1lin(1,-r1)+"\\right)\\left("+u1lin(1,-r2)+"\\right)\\)";
    var key,ds,sol,prompt,sig;
    if(mode==="chain0"){
      key=u1u2(u1ivl(t1,false,r1,false),u1ivl(r2,false,t2,false));
      ds=[u1u2(u1ivl("-inf",false,r1,false),u1ivl(r2,false,"inf",false)),
          "\\("+u1ivl(t1,false,t2,false)+"\\)",
          u1u2(u1ivl(t1,true,r1,true),u1ivl(r2,true,t2,true))];
      sol="Solve the two conditions separately, then keep only the values that satisfy both. The quadratic factors as "+fq+". It is positive outside its roots \\("+r1+"\\) and \\("+r2+"\\), which handles the left condition \\(0 < "+q+"\\): \\(x < "+r1+"\\) or \\(x > "+r2+"\\). For the right condition, \\("+q+" - "+M+" = \\left("+u1lin(1,-t1)+"\\right)\\left("+u1lin(1,-t2)+"\\right)\\), which is negative between its roots: \\("+t1+" < x < "+t2+"\\). A chain is an AND, so the answer is the overlap of the two sets: <b>"+key+"</b>. Every endpoint is excluded, because both inequalities are strict.";
      prompt="Solve the inequality \\(0 < "+q+" < "+M+"\\). Give the solution set in interval notation.";
      sig={mode:mode,r1:r1,r2:r2,t1:t1,t2:t2,M:M,L:0,w1:null,w2:null,sub:"",strict:true};
    }else if(mode==="chainL"){
      var w1=t1+ri(1,d1-1),w2=(r1+r2)-w1,L=(w1-r1)*(w1-r2);
      key=u1u2(u1ivl(t1,false,w1,false),u1ivl(w2,false,t2,false));
      ds=[u1u2(u1ivl("-inf",false,w1,false),u1ivl(w2,false,"inf",false)),
          "\\("+u1ivl(t1,false,t2,false)+"\\)",
          u1u2(u1ivl(t1,true,w1,true),u1ivl(w2,true,t2,true))];
      sol="Solve the two conditions separately, then keep only the values that satisfy both. For the left condition, \\("+q+" - "+L+" = \\left("+u1lin(1,-w1)+"\\right)\\left("+u1lin(1,-w2)+"\\right)\\), which is positive outside its roots: \\(x < "+w1+"\\) or \\(x > "+w2+"\\). For the right condition, \\("+q+" - "+M+" = \\left("+u1lin(1,-t1)+"\\right)\\left("+u1lin(1,-t2)+"\\right)\\), which is negative between its roots: \\("+t1+" < x < "+t2+"\\). A chain is an AND, so the answer is the overlap: <b>"+key+"</b>. Every endpoint is excluded, because both inequalities are strict.";
      prompt="Solve the inequality \\("+L+" < "+q+" < "+M+"\\). Give the solution set in interval notation.";
      sig={mode:mode,r1:r1,r2:r2,t1:t1,t2:t2,M:M,L:L,w1:w1,w2:w2,sub:"",strict:true};
    }else{
      var sub=pick(["gtM","ltM","gt0","lt0"]),strict=ri(0,1)===0,sym;
      if(sub==="gtM"||sub==="ltM"){
        var rays=u1u2(u1ivl("-inf",false,t1,!strict),u1ivl(t2,!strict,"inf",false));
        var intv="\\("+u1ivl(t1,!strict,t2,!strict)+"\\)";
        var raysF=u1u2(u1ivl("-inf",false,t1,strict),u1ivl(t2,strict,"inf",false));
        var intvF="\\("+u1ivl(t1,strict,t2,strict)+"\\)";
        var raysR=u1u2(u1ivl("-inf",false,-t2,!strict),u1ivl(-t1,!strict,"inf",false));
        var intvR="\\("+u1ivl(-t2,!strict,-t1,!strict)+"\\)";
        if(sub==="gtM"){key=rays;ds=[intv,raysF,raysR];}else{key=intv;ds=[rays,intvF,intvR];}
        sym=strict?(sub==="gtM"?">":"<"):(sub==="gtM"?"\\geq":"\\leq");
        sol="The expression \\("+q+" - "+M+"\\) factors as \\(\\left("+u1lin(1,-t1)+"\\right)\\left("+u1lin(1,-t2)+"\\right)\\), an upward parabola in disguise: it is negative between its roots \\("+t1+"\\) and \\("+t2+"\\) and positive outside them. So \\("+q+"\\) is "+(sub==="gtM"?"above":"below")+" \\("+M+"\\) "+(sub==="gtM"?"outside that pair of points":"between them")+". The endpoints are "+(strict?"excluded, because the inequality is strict":"included, because the inequality allows equality")+". The solution set is <b>"+key+"</b>.";
        prompt="Solve the inequality \\("+q+" "+sym+" "+M+"\\). Give the solution set in interval notation.";
        sig={mode:mode,r1:r1,r2:r2,t1:t1,t2:t2,M:M,L:0,w1:null,w2:null,sub:sub,strict:strict};
      }else{
        var rays0=u1u2(u1ivl("-inf",false,r1,!strict),u1ivl(r2,!strict,"inf",false));
        var intv0="\\("+u1ivl(r1,!strict,r2,!strict)+"\\)";
        var rays0F=u1u2(u1ivl("-inf",false,r1,strict),u1ivl(r2,strict,"inf",false));
        var intv0F="\\("+u1ivl(r1,strict,r2,strict)+"\\)";
        var rays0R=u1u2(u1ivl("-inf",false,-r2,!strict),u1ivl(-r1,!strict,"inf",false));
        var intv0R="\\("+u1ivl(-r2,!strict,-r1,!strict)+"\\)";
        if(sub==="gt0"){key=rays0;ds=[intv0,rays0F,rays0R];}else{key=intv0;ds=[rays0,intv0F,intv0R];}
        sym=strict?(sub==="gt0"?">":"<"):(sub==="gt0"?"\\geq":"\\leq");
        sol="The quadratic factors as "+fq+", an upward parabola with roots \\("+r1+"\\) and \\("+r2+"\\). It is positive outside its roots and negative between them. So \\("+q+" "+sym+" 0\\) holds "+(sub==="gt0"?"outside the roots":"between the roots")+". The endpoints are "+(strict?"excluded, because the inequality is strict":"included, because the inequality allows equality")+". The solution set is <b>"+key+"</b>.";
        prompt="Solve the inequality \\("+q+" "+sym+" 0\\). Give the solution set in interval notation.";
        sig={mode:mode,r1:r1,r2:r2,t1:t1,t2:t2,M:M,L:0,w1:null,w2:null,sub:sub,strict:strict};
      }
    }
    if(new Set([key].concat(ds)).size===4)cand=mcq(prompt,key,ds,sol,sig);
  }
  if(!cand){
    var k2=u1u2(u1ivl(-3,false,-1,false),u1ivl(1,false,3,false));
    cand=mcq("Solve the inequality \\(0 < x^2 - 1 < 8\\). Give the solution set in interval notation.",
      k2,["\\("+u1ivl(-3,false,3,false)+"\\)",u1u2(u1ivl("-inf",false,-1,false),u1ivl(1,false,"inf",false)),u1u2(u1ivl(-3,true,-1,true),u1ivl(1,true,3,true))],
      "The quadratic \\(x^2 - 1\\) is positive outside its roots \\(-1\\) and \\(1\\), and \\(x^2 - 1 < 8\\) means \\(x^2 < 9\\), that is \\(-3 < x < 3\\). Both conditions at once give <b>"+k2+"</b>.",
      {mode:"chain0",r1:-1,r2:1,t1:-3,t2:3,M:8,L:0,w1:null,w2:null,sub:"",strict:true});
  }
  return cand;
});


/* Bimodal build additions (Nov 19, 2026): one selected-response entry for Unit 1 on indicator 1.2, the thinnest indicator in the unit, reading combined values off two graphs. SME-flagged for the specialist pass. */
E("u1-add-graph-sum-point",1,["1.2"],2,"gen",function(){
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
  function frS(n,d){var g=gcd(n,d);n/=g;d/=g;if(d===1)return ""+n;return "\\frac{"+n+"}{"+d+"}";}
  var p=ri(-3,4), A=ri(2,7), B=ri(2,6);
  if(B===A)B=A+1;
  var ops=[
    {nm:"(f + g)(x)",sym:"+",vs:""+(A+B),ph:"adding the value of \\(g\\) to the value of \\(f\\)"},
    {nm:"(f - g)(x)",sym:"-",vs:""+(A-B),ph:"subtracting the value of \\(g\\) from the value of \\(f\\)"},
    {nm:"(fg)(x)",sym:"\\cdot",vs:""+(A*B),ph:"multiplying the value of \\(f\\) by the value of \\(g\\)"},
    {nm:"(f/g)(x)",sym:"\\div",vs:frS(A,B),ph:"dividing the value of \\(f\\) by the value of \\(g\\)"}
  ];
  var oi=ri(0,3), op=ops[oi];
  function stmt(o){return "At \\(x = "+p+"\\), the graph of \\(h\\) passes through the point \\(\\left("+p+", "+o.vs+"\\right)\\), found by "+o.ph;}
  var key=stmt(op);
  var ds=ops.filter(function(o,j){return j!==oi;}).map(stmt);
  var sol="Read the two values from the graphs at \\(x = "+p+"\\), then combine them as the definition of \\(h\\) directs: \\[ \\begin{aligned} f("+p+") &= "+A+" \\\\ g("+p+") &= "+B+" \\\\ h("+p+") &= "+A+" "+op.sym+" "+B+" = "+op.vs+" \\end{aligned} \\] The correct statement is <b>"+key+"</b>.";
  return mcq("The graphs of two functions \\(f\\) and \\(g\\) are given. At \\(x = "+p+"\\), the graph of \\(f\\) passes through \\(\\left("+p+", "+A+"\\right)\\) and the graph of \\(g\\) passes through \\(\\left("+p+", "+B+"\\right)\\). Let \\(h(x) = "+op.nm+"\\). Which statement correctly describes the graph of \\(h\\) at \\(x = "+p+"\\)?",key,ds,sol,{p:p,A:A,B:B,oi:oi});
});

/* Route 2 extension build, December 1, 2026 (Math 3208 Sketch 1,
   "Pick the pair that composes to the target", approved by Jason on
   November 30, 2026): f and g are given in parameter form, and the
   student determines both parameters from a target composite plus one
   anchor value. The target alone fixes only one combination of the
   two parameters (a + b in one direction, ma + b in the other), so
   the anchor is load-bearing in every deal; the composition direction
   deals both ways and the parameters vary in sign. */
E("u1-compose-params",1,["1.5","1.7"],3,"gen",function(){
  function par(v){return v<0?"("+v+")":""+v;}
  function linT(m,c){var s=(m===1?"x":(m===-1?"-x":m+"x"));if(c>0)s+=" + "+c;else if(c<0)s+=" - "+(-c);return s;}
  function symG(m){return (m===1?"x":(m===-1?"-x":m+"x"))+" + b";}
  var dir=Math.random()<0.5?"fg":"gf";
  var m=pick([2,3,4,-2,-3]), a=ri(-6,6), b=ri(-6,6), x0=pick([-2,-1,0,1,2,3]), t, v, prompt, sol;
  var answers=["a = "+a+" and b = "+b,"a = "+a+", b = "+b,"b = "+b+" and a = "+a,"b = "+b+", a = "+a];
  if(dir==="fg"){
    t=a+b; v=m*x0+b;
    prompt="Let \\(f(x) = x + a\\) and \\(g(x) = "+symG(m)+"\\), where \\(a\\) and \\(b\\) are constants. It is known that \\((f \\circ g)(x) = "+linT(m,t)+"\\) and that \\(g("+x0+") = "+v+"\\). Determine the values of \\(a\\) and \\(b\\), and verify your answer by composing the two functions. (3 marks)";
    sol="Use the anchor first: \\(g("+x0+") = "+m+" \\cdot "+par(x0)+" + b = "+v+"\\), so \\(b = "+v+" - "+(m*x0)+" = "+b+"\\) (1 mark). The target composite gives the second condition: \\((f \\circ g)(x) = g(x) + a = "+linT(m,b)+" + a\\), and matching it against \\("+linT(m,t)+"\\) gives \\(b + a = "+t+"\\), so \\(a = "+t+" - "+par(b)+" = "+a+"\\) (1 mark). The target alone could not have decided the pair, since it fixes only the sum \\(a + b\\); the anchor is what separates them. Verification: with \\(a = "+a+"\\) and \\(b = "+b+"\\), \\((f \\circ g)(x) = ("+linT(m,b)+") + "+par(a)+" = "+linT(m,t)+"\\), exactly the target (1 mark). The values are <b>\\(a = "+a+"\\) and \\(b = "+b+"\\)</b>.";
  } else {
    t=m*a+b; v=x0+a;
    prompt="Let \\(f(x) = x + a\\) and \\(g(x) = "+symG(m)+"\\), where \\(a\\) and \\(b\\) are constants. It is known that \\((g \\circ f)(x) = "+linT(m,t)+"\\) and that \\(f("+x0+") = "+v+"\\). Determine the values of \\(a\\) and \\(b\\), and verify your answer by composing the two functions. (3 marks)";
    sol="Use the anchor first: \\(f("+x0+") = "+x0+" + a = "+v+"\\), so \\(a = "+v+" - "+par(x0)+" = "+a+"\\) (1 mark). The target composite gives the second condition: \\((g \\circ f)(x) = "+m+"(x + a) + b = "+linT(m,m*a)+" + b\\), and matching it against \\("+linT(m,t)+"\\) gives \\("+m+"a + b = "+t+"\\), so \\(b = "+t+" - "+par(m*a)+" = "+b+"\\) (1 mark). The target alone could not have decided the pair, since it fixes only the combination \\("+m+"a + b\\); the anchor is what separates them. Verification: with \\(a = "+a+"\\) and \\(b = "+b+"\\), \\((g \\circ f)(x) = "+m+"(x + "+par(a)+") + "+par(b)+" = "+linT(m,t)+"\\), exactly the target (1 mark). The values are <b>\\(a = "+a+"\\) and \\(b = "+b+"\\)</b>.";
  }
  return textq(prompt, answers, sol, {dir:dir, m:m, a:a, b:b, x0:x0, t:t, v:v});
});

/* ----- bank-u2.js ----- */
// Math 3208 Unit 2 Limits and Continuity question bank
// CRMARKS: u2-limit-table=1
// CRMARKS: u2-limit-substitution=1
// CRMARKS: u2-limit-properties=1
// CRMARKS: u2-limit-existence=1
// CRMARKS: u2-limit-graph=3
// CRMARKS: u2-reciprocal-limit=1
// CRMARKS: u2-limit-factor-cancel=2
// CRMARKS: u2-limit-conjugate=2
// CRMARKS: u2-limit-complex-fraction=2
// CRMARKS: u2-limit-infinite=2
// CRMARKS: u2-limit-at-infinity=2
// CRMARKS: u2-horizontal-asymptote=1
// CRMARKS: u2-oblique-asymptote=2
// CRMARKS: u2-continuity-definition=3
// CRMARKS: u2-removable-redefine=3
// CRMARKS: u2-limit-absvalue=2
// CRMARKS: u2-sequence-convergence=1
// CRMARKS: u2-repeating-decimal=2
// CRMARKS: u2-limit-argument-cr=3
// CRMARKS: u2-limit-undetermined=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u2-asymptote-behaviour=2
// CRMARKS: u2-discontinuity-type=2
// CRMARKS: u2-continuity-interval=3
// BIMODAL: u2-repeating-decimal=a
// BIMODAL: u2-oblique-asymptote=b
// BIMODAL: u2-limit-graph=a
// BIMODAL: u2-limit-factor-cancel=a
// BIMODAL: u2-limit-conjugate=a
// BIMODAL: u2-limit-complex-fraction=a
// BIMODAL: u2-limit-absvalue=a
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u2-asymptote-behaviour=a
// BIMODAL: u2-discontinuity-type=a
// BIMODAL: u2-continuity-interval=a
/* Math 3208 Review, Unit 2 (Limits and Continuity) entries. Helpers carry the
   u2q prefix so they cannot collide with other units when files are assembled. */
function u2qGcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u2qFracRaw(n,d){if(d<0){n=-n;d=-d;}if(n===0)return "0";var g=u2qGcd(n,d);n/=g;d/=g;if(d===1)return ""+n;return (n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";}
function u2qFrac(n,d){return "\\("+u2qFracRaw(n,d)+"\\)";}
function u2qFracS(n,dStr){return (n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+dStr+"}";}
function u2qLin(m,b){var s=(m===1?"x":m===-1?"-x":m+"x");if(b>0)s+=" + "+b;else if(b<0)s+=" - "+(-b);return s;}
function u2qDen(r){return r>0?"x - "+r:(r<0?"x + "+(-r):"x");}
function u2qPoly(cf){var n=cf.length-1,parts=[];for(var i=0;i<cf.length;i++){var c=cf[i],p=n-i;if(c===0)continue;var mag=Math.abs(c),term;if(p===0)term=""+mag;else{var cs=mag===1?"":(""+mag);term=cs+(p===1?"x":"x^"+p);}parts.push({neg:c<0,term:term});}if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
function u2qJoin(nums){var s=""+nums[0];for(var i=1;i<nums.length;i++)s+=nums[i]<0?" - "+(-nums[i]):" + "+nums[i];return s;}
function u2qF3(v){var r=Math.round(v*1000)/1000;if(r===Math.round(r))return ""+Math.round(r);var s=r.toFixed(3);while(s.charAt(s.length-1)==="0")s=s.slice(0,-1);return s;}

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u2-continuity-definition=equate the two branches at the point and solve for k; the taught continuity-definition exercise
// LEVELBASIS: u2-continuity-interval=three taught continuity checks (value, blow-up, one-sided limits) bundled into one verdict statement
// LEVELBASIS: u2-removable-redefine=factor, cancel and evaluate the limit; the performance indicator 2.18 names
// LEVELBASIS: u2-limit-absvalue=one-sided sign analysis of the absolute-value quotient; the taught limit routine
// LEVELBASIS: u2-limit-error-analysis=error diagnosis; the limit-value variants can be settled by computing the limit and matching
// LEVELBASIS: u2-limit-argument-cr=error diagnosis of a shown limit argument in written form; the errors are the commonly taught errors to avoid, so grading the argument is a taught routine (Jason's ruling, Nov 30, 2026)
// LEVELBASIS: u2-limit-undetermined=information sufficiency for limits: deciding what a set of given limit values does and does not determine, with non-determination proved by exhibiting two function pairs that fit the givens; the guide's 2.6 names the properties of limits and their hypotheses only (Route 2 Sketch 2B, approved by Jason, Nov 30, 2026)
E("u2-limit-table",2,["2.4"],1,"gen",function(){
  var mode=pick(["cancel","cubic","quad"]);
  var offs=pick([[0.5,0.1,0.01],[0.2,0.05,0.005],[0.1,0.01,0.001],[0.25,0.05,0.01]]);
  var a,key,ds,f,note;
  if(mode==="cancel"){
    a=ri(-6,6);while(a===0)a=ri(-6,6);
    f=function(x){return x+a;};key=2*a;
    var slip=pick([2*a+1,2*a-1,-2*a].filter(function(v){return v!==a;}));
    ds=["\\("+a+"\\)","\\("+slip+"\\)","\\(\\text{does not exist}\\)"];
    note="The values close in on the same number from both sides, even though the underlying expression is undefined at the point itself. A limit describes the approach, not the value at the point.";
  }else if(mode==="cubic"){
    a=pick([-3,-2,-1,1,2,3]);
    f=function(x){return x*x+a*x+a*a;};key=3*a*a;
    ds=["\\("+(a*a)+"\\)","\\("+(2*a*a)+"\\)","\\(\\text{does not exist}\\)"];
    note="The values close in on the same number from the left and from the right, so the two-sided limit is that number.";
  }else{
    a=ri(-5,5);var c=ri(-6,6);while(c===0)c=ri(-6,6);
    f=function(x){return x*x+c;};key=a*a+c;
    ds=["\\("+(a*a-c)+"\\)","\\("+((a+1)*(a+1)+c)+"\\)","\\(\\text{does not exist}\\)"];
    note="The values close in on the same number from both sides of the point, so the limit is that number.";
  }
  var xs=[a-offs[0],a-offs[1],a-offs[2],a+offs[2],a+offs[1],a+offs[0]];
  var row1=xs.map(function(x){return u2qF3(x);}).join(", ");
  var row2=xs.map(function(x){return u2qF3(f(x));}).join(", ");
  return mcq("The table shows values of \\(f(x)\\) for \\(x\\) close to \\("+a+"\\).<br>\\(x\\): "+row1+"<br>\\(f(x)\\): "+row2+"<br>What value does \\(f(x)\\) approach as \\(x\\) approaches \\("+a+"\\)?",
    "\\("+key+"\\)",ds,
    "Reading across the table, as the \\(x\\)-values close in on \\("+a+"\\) from both sides, the \\(f(x)\\)-values close in on \\("+key+"\\). "+note+" The limit is <b>\\("+key+"\\)</b>.",
    {mode:mode,a:a,offs:offs.join("/")});
});
E("u2-limit-substitution",2,["2.7"],1,"gen",function(){
  var mode=pick(["poly","rational","sqrt"]);
  for(var tries=0;tries<90;tries++){
    if(mode==="poly"){
      var A=pick([1,2,3,-1,-2]),B=ri(-6,6),C=ri(-8,8),a=ri(-4,4);
      var key=A*a*a+B*a+C;
      var o=["\\("+key+"\\)","\\("+(A*a*a+B*a-C)+"\\)","\\("+(A*a*a-B*a+C)+"\\)","\\("+(A*a+B*a+C)+"\\)"];
      if(new Set(o).size===4){
        return mcq("Evaluate \\(\\lim_{x \\to "+a+"} \\left("+u2qPoly([A,B,C])+"\\right)\\).",
          o[0],[o[1],o[2],o[3]],
          "The function is a polynomial, so the limit is found by direct substitution.\\[ \\begin{aligned} \\lim_{x \\to "+a+"} \\left("+u2qPoly([A,B,C])+"\\right) &= "+u2qJoin([A*a*a,B*a,C])+" \\\\ &= "+key+" \\end{aligned} \\] The limit is <b>\\("+key+"\\)</b>.",
          {mode:mode,A:A,B:B,C:C,a:a});
      }
    }else if(mode==="rational"){
      var p=ri(-5,5),q=ri(-5,5),a2=ri(-4,4);
      if(p===0||q===0||a2+q===0||a2+p===0||a2-q===0)continue;
      var o2=[u2qFrac(a2+p,a2+q),u2qFrac(a2-p,a2+q),u2qFrac(a2+p,a2-q),u2qFrac(a2+q,a2+p)];
      if(new Set(o2).size===4){
        return mcq("Evaluate \\(\\lim_{x \\to "+a2+"} \\frac{"+u2qLin(1,p)+"}{"+u2qLin(1,q)+"}\\).",
          o2[0],[o2[1],o2[2],o2[3]],
          "The denominator is not zero at \\(x = "+a2+"\\), so substitute directly.\\[ \\begin{aligned} \\lim_{x \\to "+a2+"} \\frac{"+u2qLin(1,p)+"}{"+u2qLin(1,q)+"} &= \\frac{"+(a2+p)+"}{"+(a2+q)+"} \\\\ &= "+u2qFracRaw(a2+p,a2+q)+" \\end{aligned} \\] The limit is <b>"+o2[0]+"</b>.",
          {mode:mode,p:p,q:q,a:a2});
      }
    }else{
      var r=pick([2,3,4,5]),a3=ri(-4,6),k=r*r-a3;
      return mcq("Evaluate \\(\\lim_{x \\to "+a3+"} \\sqrt{"+u2qLin(1,k)+"}\\).",
        "\\("+r+"\\)",["\\("+(r+1)+"\\)","\\("+(r*r)+"\\)","\\("+(r-1)+"\\)"],
        "The expression under the root is positive at \\(x = "+a3+"\\), so substitute directly.\\[ \\begin{aligned} \\lim_{x \\to "+a3+"} \\sqrt{"+u2qLin(1,k)+"} &= \\sqrt{"+(a3+k)+"} \\\\ &= "+r+" \\end{aligned} \\] The limit is <b>\\("+r+"\\)</b>.",
        {mode:mode,r:r,a:a3});
    }
  }
});
E("u2-limit-properties",2,["2.6"],1,"gen",function(){
  var mode=pick(["sum","diff","prod","quot","pow","root","combo"]);
  var a=ri(-4,4),Lf,Lg,expr,key,ds,rule;
  if(mode==="quot"){
    Lg=pick([-4,-3,-2,-1,1,2,3,4]);var kk=ri(-4,4);while(kk===0)kk=ri(-4,4);Lf=kk*Lg;
    expr="\\frac{f(x)}{g(x)}";key=kk;rule="Quotient Rule";
    var qall=[key,Lf+Lg,Lf-Lg,-kk];
    for(var qi=1;qi<4;qi++){var qguard=0;while(qall.indexOf(qall[qi])!==qi&&qguard<40){qall[qi]+=7;qguard++;}}
    var qo=qall.map(function(v){return "\\("+v+"\\)";});
    return mcq("Suppose \\(\\lim_{x \\to "+a+"} f(x) = "+Lf+"\\) and \\(\\lim_{x \\to "+a+"} g(x) = "+Lg+"\\). Evaluate \\(\\lim_{x \\to "+a+"} "+expr+"\\).",
      qo[0],[qo[1],qo[2],qo[3]],
      "By the "+rule+", divide the two limits: \\(\\frac{"+Lf+"}{"+Lg+"} = "+key+"\\). The limit is <b>\\("+key+"\\)</b>.",
      {mode:mode,a:a,Lf:Lf,Lg:Lg});
  }
  Lf=ri(-6,8);while(Lf===0)Lf=ri(-6,8);Lg=ri(-6,8);while(Lg===0)Lg=ri(-6,8);
  if(mode==="sum"){expr="\\left[f(x) + g(x)\\right]";key=Lf+Lg;ds=[Lf-Lg,Lf*Lg,-(Lf+Lg)];rule="Sum Rule";}
  else if(mode==="diff"){expr="\\left[f(x) - g(x)\\right]";key=Lf-Lg;ds=[Lg-Lf,Lf+Lg,Lf*Lg];rule="Difference Rule";}
  else if(mode==="prod"){expr="\\left[f(x) \\cdot g(x)\\right]";key=Lf*Lg;ds=[Lf+Lg,Lf-Lg,-(Lf*Lg)];rule="Product Rule";}
  else if(mode==="pow"){while(Lf===0||Lf===1||Lf===2)Lf=ri(-6,8);expr="\\left[f(x)\\right]^2";key=Lf*Lf;ds=[2*Lf,Lf,-(Lf*Lf)];rule="Power Rule";}
  else if(mode==="root"){Lf=pick([4,9,16,25,36]);expr="\\sqrt{f(x)}";key=Math.sqrt(Lf);ds=[Lf,key+1,2*key];rule="Power Rule (root form)";}
  else{var cf=pick([2,3]),cg=pick([2,3]);expr="\\left["+cf+"f(x) - "+cg+"g(x)\\right]";key=cf*Lf-cg*Lg;ds=[cf*Lf+cg*Lg,cf*Lg-cg*Lf,Lf-Lg];rule="Constant Multiple and Difference Rules";}
  var all=[key].concat(ds);
  for(var i=1;i<4;i++){var guard=0;while(all.indexOf(all[i])!==i&&guard<40){all[i]+=7;guard++;}}
  var opts=all.map(function(v){return "\\("+v+"\\)";});
  var arith=(mode==="combo")?(""+cf+"("+Lf+") - "+cg+"("+Lg+") = "+key):(mode==="pow"||mode==="root")?("applied to the limit of \\(f\\) alone gives "+key):("combining "+Lf+" and "+Lg+" gives "+key);
  return mcq("Suppose \\(\\lim_{x \\to "+a+"} f(x) = "+Lf+"\\) and \\(\\lim_{x \\to "+a+"} g(x) = "+Lg+"\\). Evaluate \\(\\lim_{x \\to "+a+"} "+expr+"\\).",
    opts[0],[opts[1],opts[2],opts[3]],
    "By the "+rule+", "+arith+". The limit is <b>\\("+key+"\\)</b>.",
    {mode:mode,a:a,Lf:Lf,Lg:Lg});
});
E("u2-limit-existence",2,["2.3"],1,"var",varset([
  function(){return mcq("For a function \\(f\\), the values of \\(f(x)\\) approach \\(3\\) as \\(x\\) approaches \\(2\\) from the left, and approach \\(3\\) as \\(x\\) approaches \\(2\\) from the right. The value of the function at the point is \\(f(2) = 5\\). What is \\(\\lim_{x \\to 2} f(x)\\)?",
    "\\(3\\)",["\\(5\\)","\\(2\\)","\\(\\text{does not exist}\\)"],
    "A two-sided limit depends only on the values approached from each side. Both sides approach \\(3\\), so the limit exists and equals \\(3\\); the function value \\(f(2) = 5\\) does not affect it. The limit is <b>\\(3\\)</b>.",
    {v:1});},
  function(){return mcq("For a function \\(f\\), the values of \\(f(x)\\) approach \\(-2\\) as \\(x\\) approaches \\(-1\\) from the left, and approach \\(4\\) as \\(x\\) approaches \\(-1\\) from the right. The value of the function at the point is \\(f(-1) = 0\\). What is \\(\\lim_{x \\to -1} f(x)\\)?",
    "\\(\\text{does not exist}\\)",["\\(-2\\)","\\(4\\)","\\(1\\)"],
    "The left-hand limit is \\(-2\\) and the right-hand limit is \\(4\\). A two-sided limit exists only when the two one-sided limits agree, and here they do not. The limit <b>does not exist</b>.",
    {v:2});},
  function(){return mcq("Let \\(f(x) = \\begin{cases} x + 3, & x < 1 \\\\ 5 - x, & x \\ge 1 \\end{cases}\\). What is \\(\\lim_{x \\to 1} f(x)\\)?",
    "\\(4\\)",["\\(1\\)","\\(5\\)","\\(\\text{does not exist}\\)"],
    "From the left, the first branch gives \\(1 + 3 = 4\\). From the right, the second branch gives \\(5 - 1 = 4\\). The one-sided limits agree, so the two-sided limit is <b>\\(4\\)</b>.",
    {v:3});},
  function(){return mcq("For a function \\(f\\), the values of \\(f(x)\\) approach \\(0\\) as \\(x\\) approaches \\(0\\) from both sides, but \\(f(0)\\) is undefined. What is \\(\\lim_{x \\to 0} f(x)\\)?",
    "\\(0\\)",["\\(1\\)","\\(\\text{does not exist}\\)","\\(\\text{undefined}\\)"],
    "Both one-sided approaches head to \\(0\\), so the limit is \\(0\\). A function does not need to be defined at the point for its limit there to exist. The limit is <b>\\(0\\)</b>.",
    {v:4});}
]));

E("u2-limit-graph",2,["2.1","2.4","2.5"],2,"gen",function(){
  var a=ri(-3,3);
  var m1=pick([1,2,-1,-2,3]),m2=pick([1,2,-1,-2]);
  var Lv=ri(-5,5);
  var match=ri(0,1)===0;
  var Rv=match?Lv:ri(-5,5);while(!match&&Rv===Lv)Rv=ri(-5,5);
  var b1=Lv-m1*a,b2=Rv-m2*a;
  var favMode=pick(["third","left","right","none"]);
  var fav=null;
  if(favMode==="third"){fav=ri(-6,6);while(fav===Lv||fav===Rv)fav=ri(-6,6);}
  else if(favMode==="left")fav=Lv;
  else if(favMode==="right")fav=Rv;
  var L=u2qLin(m1,b1),R=u2qLin(m2,b2),piece;
  if(favMode==="third")piece="\\(f(x) = \\begin{cases} "+L+", & x < "+a+" \\\\ "+fav+", & x = "+a+" \\\\ "+R+", & x > "+a+" \\end{cases}\\)";
  else if(favMode==="left")piece="\\(f(x) = \\begin{cases} "+L+", & x \\le "+a+" \\\\ "+R+", & x > "+a+" \\end{cases}\\)";
  else if(favMode==="right")piece="\\(f(x) = \\begin{cases} "+L+", & x < "+a+" \\\\ "+R+", & x \\ge "+a+" \\end{cases}\\)";
  else piece="\\(f(x) = \\begin{cases} "+L+", & x < "+a+" \\\\ "+R+", & x > "+a+" \\end{cases}\\), with \\(f("+a+")\\) undefined";
  var DNE="\\(\\text{does not exist}\\)",UND="\\(\\text{undefined}\\)";
  var favDisp=(fav===null)?null:"\\("+fav+"\\)";
  function takeDs(cands,keyStr){var out=[];for(var i=0;i<cands.length;i++){var c=cands[i];if(c!==null&&c!==keyStr&&out.indexOf(c)<0)out.push(c);}return out.slice(0,3);}
  var q=pick(["left","right","two","value"]),key,ds,sol;
  if(q==="left"){
    key="\\("+Lv+"\\)";
    ds=takeDs(["\\("+Rv+"\\)",favDisp,DNE,"\\("+(Lv+2)+"\\)","\\("+(Lv-2)+"\\)"],key);
    sol="For \\(x\\) just below \\("+a+"\\), the first branch applies.\\[ \\begin{aligned} \\lim_{x \\to "+a+"^-} f(x) &= "+u2qJoin([m1*a,b1])+" \\\\ &= "+Lv+" \\end{aligned} \\] The left-hand limit is <b>\\("+Lv+"\\)</b>.";
  }else if(q==="right"){
    key="\\("+Rv+"\\)";
    ds=takeDs(["\\("+Lv+"\\)",favDisp,DNE,"\\("+(Rv+2)+"\\)","\\("+(Rv-2)+"\\)"],key);
    sol="For \\(x\\) just above \\("+a+"\\), the second branch applies.\\[ \\begin{aligned} \\lim_{x \\to "+a+"^+} f(x) &= "+u2qJoin([m2*a,b2])+" \\\\ &= "+Rv+" \\end{aligned} \\] The right-hand limit is <b>\\("+Rv+"\\)</b>.";
  }else if(q==="two"){
    if(match){
      key="\\("+Lv+"\\)";
      ds=takeDs([favDisp,"\\("+(Lv+2)+"\\)","\\("+(Lv-3)+"\\)",DNE],key);
      sol="The left-hand limit is \\("+Lv+"\\) and the right-hand limit is \\("+Rv+"\\). They agree, so the two-sided limit exists and equals that common value, whatever the function value at the join happens to be. The limit is <b>\\("+Lv+"\\)</b>.";
    }else{
      key=DNE;
      ds=takeDs(["\\("+Lv+"\\)","\\("+Rv+"\\)",favDisp,"\\(0\\)","\\("+(Lv+4)+"\\)","\\("+(Lv-4)+"\\)","\\("+(Rv+4)+"\\)","\\("+(Rv-4)+"\\)"],key);
      sol="The left-hand limit is \\("+Lv+"\\) and the right-hand limit is \\("+Rv+"\\). They are different numbers, so no single value is approached from both sides. The limit <b>does not exist</b>.";
    }
  }else{
    if(fav===null){
      key=UND;
      ds=takeDs(["\\("+Lv+"\\)","\\("+Rv+"\\)",DNE,"\\("+(Lv+3)+"\\)","\\("+(Rv-3)+"\\)"],key);
      sol="Neither branch includes \\(x = "+a+"\\), and the problem states the value there is undefined. So \\(f("+a+")\\) is <b>undefined</b>, even though the one-sided limits are \\("+Lv+"\\) and \\("+Rv+"\\)";
    }else{
      key="\\("+fav+"\\)";
      ds=takeDs(["\\("+Lv+"\\)","\\("+Rv+"\\)",DNE,"\\("+(fav+2)+"\\)","\\("+(fav-3)+"\\)"],key);
      sol="The function value at the join is the value assigned to \\(x = "+a+"\\) by the definition, which is \\("+fav+"\\). It need not equal either one-sided limit. So \\(f("+a+") = \\)<b>\\("+fav+"\\)</b>.";
    }
  }
  var qtext=(q==="left")?("Find \\(\\lim_{x \\to "+a+"^-} f(x)\\)."):(q==="right")?("Find \\(\\lim_{x \\to "+a+"^+} f(x)\\)."):(q==="two")?("Find \\(\\lim_{x \\to "+a+"} f(x)\\)."):("Find \\(f("+a+")\\).");
  return mcq("Let "+piece+". "+qtext,key,ds,sol,{a:a,m1:m1,b1:b1,m2:m2,b2:b2,Lv:Lv,Rv:Rv,favMode:favMode,q:q});
});

E("u2-reciprocal-limit",2,["2.2"],1,"gen",function(){
  var mode=pick(["pos","neg","shiftpos","shiftneg"]);
  var DNE="\\(\\text{does not exist}\\)";
  if(mode==="pos"||mode==="neg"){
    var k=pick([2,3,4,5,6,7,8,9,-2,-3,-4,-5]);
    var dir=(mode==="pos")?"\\infty":"-\\infty";
    var opp=(mode==="pos")?"\\(-\\infty\\)":"\\(\\infty\\)";
    return mcq("Evaluate \\(\\lim_{x \\to "+dir+"} "+u2qFracS(k,"x")+"\\).",
      "\\(0\\)",["\\("+k+"\\)",opp,DNE],
      "As \\(x\\) grows without bound, the numerator stays fixed while the denominator grows, so the fraction shrinks toward zero. This is the basic reciprocal fact: \\(\\frac{1}{x}\\) (and any constant multiple of it) tends to \\(0\\) at infinity. The limit is <b>\\(0\\)</b>.",
      {mode:mode,k:k});
  }
  var c=ri(-8,8);while(c===0)c=ri(-8,8);
  var k2=pick([2,3,4,5,6,7,8,9]),p=pick([1,2]);
  var dShift=[c+k2,c-k2,2*c].filter(function(v){return v!==0&&v!==c;})[0];
  var dir2=(mode==="shiftpos")?"\\infty":"-\\infty";
  var opp2=(mode==="shiftpos")?"\\(\\infty\\)":"\\(-\\infty\\)";
  return mcq("Evaluate \\(\\lim_{x \\to "+dir2+"} \\left("+c+" + "+u2qFracS(k2,p===1?"x":"x^2")+"\\right)\\).",
    "\\("+c+"\\)",["\\(0\\)","\\("+dShift+"\\)",opp2],
    "The reciprocal term tends to \\(0\\) as \\(x\\) grows without bound, since its denominator grows while its numerator stays fixed. That leaves only the constant term. The limit is <b>\\("+c+"\\)</b>.",
    {mode:mode,c:c,k:k2,p:p});
});
E("u2-limit-factor-cancel",2,["2.7"],2,"gen",function(){
  var mode=pick(["sq","quad","cube","both"]);
  if(mode==="sq"){
    var r=ri(-6,6);while(r===0)r=ri(-6,6);
    return mcq("Evaluate \\(\\lim_{x \\to "+r+"} \\frac{x^2 - "+(r*r)+"}{"+u2qDen(r)+"}\\).",
      "\\("+(2*r)+"\\)",["\\("+r+"\\)","\\(0\\)","\\("+(-2*r)+"\\)"],
      "Substitution gives \\(\\frac{0}{0}\\), so factor first.\\[ \\begin{aligned} \\lim_{x \\to "+r+"} \\frac{x^2 - "+(r*r)+"}{"+u2qDen(r)+"} &= \\lim_{x \\to "+r+"} \\frac{\\left("+u2qDen(r)+"\\right)\\left("+u2qDen(-r)+"\\right)}{"+u2qDen(r)+"} \\\\ &= \\lim_{x \\to "+r+"} \\left("+u2qDen(-r)+"\\right) \\\\ &= "+(2*r)+" \\end{aligned} \\] The limit is <b>\\("+(2*r)+"\\)</b>.",
      {mode:mode,r:r,key:2*r});
  }
  if(mode==="quad"){
    var r2=ri(-6,6),s=ri(-6,6);while(s===r2)s=ri(-6,6);
    var num=u2qPoly([1,-(r2+s),r2*s]),key=r2-s;
    var candQ=[r2+s,s-r2,0,key+4,key-4],dsQ=[];
    for(var ci=0;ci<candQ.length;ci++){var cv="\\("+candQ[ci]+"\\)";if(candQ[ci]!==key&&dsQ.indexOf(cv)<0)dsQ.push(cv);}
    return mcq("Evaluate \\(\\lim_{x \\to "+r2+"} \\frac{"+num+"}{"+u2qDen(r2)+"}\\).",
      "\\("+key+"\\)",dsQ.slice(0,3),
      "Substitution gives \\(\\frac{0}{0}\\), so factor the numerator and cancel the common factor.\\[ \\begin{aligned} \\lim_{x \\to "+r2+"} \\frac{"+num+"}{"+u2qDen(r2)+"} &= \\lim_{x \\to "+r2+"} \\frac{\\left("+u2qDen(r2)+"\\right)\\left("+u2qDen(s)+"\\right)}{"+u2qDen(r2)+"} \\\\ &= \\lim_{x \\to "+r2+"} \\left("+u2qDen(s)+"\\right) \\\\ &= "+key+" \\end{aligned} \\] The limit is <b>\\("+key+"\\)</b>.",
      {mode:mode,r:r2,s:s,key:key});
  }
  if(mode==="cube"){
    var r3=pick([2,3,4,5]),sgn=pick(["minus","plus"]),key3=3*r3*r3;
    var top=(sgn==="minus")?("x^3 - "+(r3*r3*r3)):("x^3 + "+(r3*r3*r3));
    var bot=(sgn==="minus")?u2qDen(r3):u2qDen(-r3);
    var pt=(sgn==="minus")?r3:(-r3);
    var fac=(sgn==="minus")?("\\left("+u2qDen(r3)+"\\right)\\left("+u2qPoly([1,r3,r3*r3])+"\\right)"):("\\left("+u2qDen(-r3)+"\\right)\\left("+u2qPoly([1,-r3,r3*r3])+"\\right)");
    var rem=(sgn==="minus")?u2qPoly([1,r3,r3*r3]):u2qPoly([1,-r3,r3*r3]);
    return mcq("Evaluate \\(\\lim_{x \\to "+pt+"} \\frac{"+top+"}{"+bot+"}\\).",
      "\\("+key3+"\\)",["\\("+(r3*r3)+"\\)","\\("+(2*r3*r3)+"\\)","\\(0\\)"],
      "Substitution gives \\(\\frac{0}{0}\\). Factor the numerator as a difference (or sum) of cubes and cancel.\\[ \\begin{aligned} \\lim_{x \\to "+pt+"} \\frac{"+top+"}{"+bot+"} &= \\lim_{x \\to "+pt+"} "+rem+" \\\\ &= "+key3+" \\end{aligned} \\] The limit is <b>\\("+key3+"\\)</b>.",
      {mode:mode,r:r3,sgn:sgn,key:key3});
  }
  var r4=ri(-5,5),s4=ri(-5,5),t4=ri(-5,5);
  while(s4===r4||t4===r4||s4===t4||2*r4===s4+t4){r4=ri(-5,5);s4=ri(-5,5);t4=ri(-5,5);}
  var numB=u2qPoly([1,-(r4+s4),r4*s4]),denB=u2qPoly([1,-(r4+t4),r4*t4]);
  var keyB=u2qFrac(r4-s4,r4-t4);
  return mcq("Evaluate \\(\\lim_{x \\to "+r4+"} \\frac{"+numB+"}{"+denB+"}\\).",
    keyB,[u2qFrac(r4-t4,r4-s4),"\\(1\\)",u2qFrac(s4-r4,r4-t4)],
    "Both parts factor, and the factor \\(\\left("+u2qDen(r4)+"\\right)\\) is common.\\[ \\begin{aligned} \\lim_{x \\to "+r4+"} \\frac{"+numB+"}{"+denB+"} &= \\lim_{x \\to "+r4+"} \\frac{\\left("+u2qDen(s4)+"\\right)}{\\left("+u2qDen(t4)+"\\right)} \\\\ &= "+u2qFracRaw(r4-s4,r4-t4)+" \\end{aligned} \\] The limit is <b>"+keyB+"</b>.",
    {mode:mode,r:r4,s:s4,t:t4});
});
E("u2-limit-conjugate",2,["2.7"],2,"gen",function(){
  var mode=pick(["atzero","atpoint","flipped"]);
  if(mode==="atzero"){
    var k=pick([2,3,4,5,6]);
    return mcq("Evaluate \\(\\lim_{x \\to 0} \\frac{\\sqrt{x + "+(k*k)+"} - "+k+"}{x}\\).",
      u2qFrac(1,2*k),[u2qFrac(1,k),"\\("+(2*k)+"\\)","\\(0\\)"],
      "Substitution gives \\(\\frac{0}{0}\\). Multiply by the conjugate of the numerator.\\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sqrt{x + "+(k*k)+"} - "+k+"}{x} &= \\lim_{x \\to 0} \\frac{x}{x\\left(\\sqrt{x + "+(k*k)+"} + "+k+"\\right)} \\\\ &= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + "+(k*k)+"} + "+k+"} \\\\ &= \\frac{1}{"+(2*k)+"} \\end{aligned} \\] The limit is <b>"+u2qFrac(1,2*k)+"</b>.",
      {mode:mode,k:k});
  }
  var s=pick([2,3,4,5]),r=ri(1,9),c=s*s-r;
  var rootArg=u2qLin(1,c);
  if(mode==="atpoint"){
    return mcq("Evaluate \\(\\lim_{x \\to "+r+"} \\frac{\\sqrt{"+rootArg+"} - "+s+"}{"+u2qDen(r)+"}\\).",
      u2qFrac(1,2*s),[u2qFrac(1,s),"\\("+(2*s)+"\\)","\\(0\\)"],
      "Substitution gives \\(\\frac{0}{0}\\), since the root equals \\("+s+"\\) at \\(x = "+r+"\\). Multiply by the conjugate.\\[ \\begin{aligned} \\lim_{x \\to "+r+"} \\frac{\\sqrt{"+rootArg+"} - "+s+"}{"+u2qDen(r)+"} &= \\lim_{x \\to "+r+"} \\frac{"+u2qDen(r)+"}{\\left("+u2qDen(r)+"\\right)\\left(\\sqrt{"+rootArg+"} + "+s+"\\right)} \\\\ &= \\frac{1}{"+s+" + "+s+"} \\\\ &= "+u2qFracRaw(1,2*s)+" \\end{aligned} \\] The limit is <b>"+u2qFrac(1,2*s)+"</b>.",
      {mode:mode,s:s,r:r});
  }
  return mcq("Evaluate \\(\\lim_{x \\to "+r+"} \\frac{"+u2qDen(r)+"}{\\sqrt{"+rootArg+"} - "+s+"}\\).",
    "\\("+(2*s)+"\\)",["\\("+s+"\\)",u2qFrac(1,2*s),"\\(0\\)"],
    "Substitution gives \\(\\frac{0}{0}\\). Multiply top and bottom by the conjugate of the denominator; the root terms then produce a factor of \\("+u2qDen(r)+"\\) that cancels.\\[ \\begin{aligned} \\lim_{x \\to "+r+"} \\frac{"+u2qDen(r)+"}{\\sqrt{"+rootArg+"} - "+s+"} &= \\lim_{x \\to "+r+"} \\frac{\\left("+u2qDen(r)+"\\right)\\left(\\sqrt{"+rootArg+"} + "+s+"\\right)}{"+u2qDen(r)+"} \\\\ &= "+s+" + "+s+" \\\\ &= "+(2*s)+" \\end{aligned} \\] The limit is <b>\\("+(2*s)+"\\)</b>.",
    {mode:mode,s:s,r:r});
});

E("u2-limit-complex-fraction",2,["2.6","2.7"],2,"gen",function(){
  var mode=pick(["shift","point","scaled","recip"]);
  if(mode==="shift"){
    var a=pick([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);
    var inner="\\frac{1}{"+u2qDen(-a)+"} "+(a>0?("- \\frac{1}{"+a+"}"):("+ \\frac{1}{"+(-a)+"}"));
    var aDisp=(a>0)?(""+a):("\\left("+a+"\\right)");
    var denProd=aDisp+"\\left("+u2qDen(-a)+"\\right)";
    return mcq("Evaluate \\(\\lim_{x \\to 0} \\frac{"+inner+"}{x}\\).",
      u2qFrac(-1,a*a),[u2qFrac(1,a*a),u2qFrac(-1,a),"\\(0\\)"],
      "Combine the fractions in the numerator over a common denominator, then cancel the factor of \\(x\\).\\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{"+inner+"}{x} &= \\lim_{x \\to 0} \\frac{\\frac{-x}{"+denProd+"}}{x} \\\\ &= \\lim_{x \\to 0} \\frac{-1}{"+denProd+"} \\\\ &= \\frac{-1}{\\left("+a+"\\right)^2} \\\\ &= "+u2qFracRaw(-1,a*a)+" \\end{aligned} \\] The limit is <b>"+u2qFrac(-1,a*a)+"</b>.",
      {mode:mode,a:a,key:u2qFracRaw(-1,a*a)});
  }
  if(mode==="point"){
    var r=pick([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);
    var inner2="\\frac{1}{x} "+(r>0?("- \\frac{1}{"+r+"}"):("+ \\frac{1}{"+(-r)+"}"));
    return mcq("Evaluate \\(\\lim_{x \\to "+r+"} \\frac{"+inner2+"}{"+u2qDen(r)+"}\\).",
      u2qFrac(-1,r*r),[u2qFrac(1,r*r),u2qFrac(-1,r),"\\(0\\)"],
      "Combine the fractions in the numerator, then cancel the common factor.\\[ \\begin{aligned} \\lim_{x \\to "+r+"} \\frac{"+inner2+"}{"+u2qDen(r)+"} &= \\lim_{x \\to "+r+"} \\frac{\\frac{"+r+" - x}{"+r+"x}}{"+u2qDen(r)+"} \\\\ &= \\lim_{x \\to "+r+"} \\frac{-1}{"+r+"x} \\\\ &= \\frac{-1}{\\left("+r+"\\right)^2} \\\\ &= "+u2qFracRaw(-1,r*r)+" \\end{aligned} \\] The limit is <b>"+u2qFrac(-1,r*r)+"</b>.",
      {mode:mode,r:r,key:u2qFracRaw(-1,r*r)});
  }
  if(mode==="scaled"){
    var a3=pick([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);
    var inner3="\\frac{"+a3+"}{"+u2qDen(-a3)+"} - 1";
    return mcq("Evaluate \\(\\lim_{x \\to 0} \\frac{"+inner3+"}{x}\\).",
      u2qFrac(-1,a3),[u2qFrac(1,a3),(a3>0?"\\(-1\\)":"\\(1\\)"),"\\(0\\)"],
      "Write the numerator over a common denominator; the constants cancel and a factor of \\(x\\) remains.\\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{"+inner3+"}{x} &= \\lim_{x \\to 0} \\frac{\\frac{-x}{"+u2qDen(-a3)+"}}{x} \\\\ &= \\lim_{x \\to 0} \\frac{-1}{"+u2qDen(-a3)+"} \\\\ &= "+u2qFracRaw(-1,a3)+" \\end{aligned} \\] The limit is <b>"+u2qFrac(-1,a3)+"</b>.",
      {mode:mode,a:a3,key:u2qFracRaw(-1,a3)});
  }
  var a4=pick([2,3,4,5,6,7,8,9]);
  var inner4="\\frac{1}{"+a4+" - x} - \\frac{1}{"+a4+"}";
  return mcq("Evaluate \\(\\lim_{x \\to 0} \\frac{"+inner4+"}{x}\\).",
    u2qFrac(1,a4*a4),[u2qFrac(-1,a4*a4),u2qFrac(1,a4),"\\(0\\)"],
    "Combine the fractions in the numerator over a common denominator, then cancel the factor of \\(x\\).\\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{"+inner4+"}{x} &= \\lim_{x \\to 0} \\frac{\\frac{x}{"+a4+"\\left("+a4+" - x\\right)}}{x} \\\\ &= \\lim_{x \\to 0} \\frac{1}{"+a4+"\\left("+a4+" - x\\right)} \\\\ &= "+u2qFracRaw(1,a4*a4)+" \\end{aligned} \\] The limit is <b>"+u2qFrac(1,a4*a4)+"</b>.",
    {mode:mode,a:a4,key:u2qFracRaw(1,a4*a4)});
});
E("u2-limit-infinite",2,["2.8"],1,"gen",function(){
  var form=pick(["pow","lin"]);
  var a=ri(-5,5),side=pick(["+","-"]);
  var DNE="\\(\\text{does not exist}\\)";
  var key,opp,ds,sol;
  if(form==="pow"){
    var p=pick([1,2]),c=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
    var denSign=(side==="+")?1:(p===1?-1:1);
    var vs=(c>0?1:-1)*denSign;
    key=(vs>0)?"\\(\\infty\\)":"\\(-\\infty\\)";
    opp=(vs>0)?"\\(-\\infty\\)":"\\(\\infty\\)";
    ds=[opp,"\\(0\\)",DNE];
    sol="As \\(x\\) approaches \\("+a+"\\) from the "+(side==="+"?"right":"left")+", the denominator shrinks toward \\(0\\) while the numerator stays at \\("+c+"\\), so the values grow without bound. The denominator is "+((p===2)?"positive on both sides, since it is a square":(side==="+"?"positive just right of the point":"negative just left of the point"))+", and the numerator is "+(c>0?"positive":"negative")+", which fixes the sign. The limit is <b>"+key+"</b>.";
    return mcq("Find \\(\\lim_{x \\to "+a+"^"+side+"} f(x)\\) for \\(f(x) = "+FR(""+c,"("+u2qDen(a)+")"+(p===2?"^2":""))+"\\).",
      key,ds,sol,{form:form,a:a,side:side,p:p,c:c});
  }
  var b=ri(-7,7);while(a+b===0)b=ri(-7,7);
  var nv=a+b;
  var denSign2=(side==="+")?1:-1;
  var vs2=(nv>0?1:-1)*denSign2;
  key=(vs2>0)?"\\(\\infty\\)":"\\(-\\infty\\)";
  opp=(vs2>0)?"\\(-\\infty\\)":"\\(\\infty\\)";
  ds=[opp,"\\("+nv+"\\)",DNE];
  sol="As \\(x\\) approaches \\("+a+"\\) from the "+(side==="+"?"right":"left")+", the numerator approaches \\("+nv+"\\) while the denominator shrinks to \\(0\\), "+(side==="+"?"staying positive":"staying negative")+" on that side. A fixed nonzero numerator over a shrinking denominator grows without bound, with the sign set by the two signs. The limit is <b>"+key+"</b>.";
  return mcq("Find \\(\\lim_{x \\to "+a+"^"+side+"} f(x)\\) for \\(f(x) = "+FR(u2qLin(1,b),u2qDen(a))+"\\).",
    key,ds,sol,{form:form,a:a,side:side,b:b});
});

E("u2-asymptote-behaviour",2,["2.9"],2,"gen",function(){
  var form=pick(["simple","linear"]);
  var a=ri(-5,5),s,fr;
  if(form==="simple"){
    var c=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
    s=(c>0)?1:-1;fr=FR(""+c,u2qDen(a));
  }else{
    var b=ri(-7,7);while(a+b===0)b=ri(-7,7);
    s=(a+b>0)?1:-1;fr=FR(u2qLin(1,b),u2qDen(a));
  }
  function inf(v){return v>0?"\\infty":"-\\infty";}
  function stmt(L,R){return "As \\(x \\to "+a+"^-\\), \\(f(x) \\to "+inf(L)+"\\), and as \\(x \\to "+a+"^+\\), \\(f(x) \\to "+inf(R)+"\\)";}
  var key=stmt(-s,s);
  var ds=[stmt(s,-s),stmt(s,s),stmt(-s,-s)];
  return mcq("Let \\(f(x) = "+fr+"\\). Which statement describes the behaviour of \\(f\\) near \\(x = "+a+"\\)?",
    key,ds,
    "The denominator is zero at \\(x = "+a+"\\) while the numerator is not, so there is a vertical asymptote there. Just right of the point the denominator is a small positive number and the numerator keeps the sign it has at the point, giving "+(s>0?"positive":"negative")+" infinity; just left of the point the denominator is a small negative number, which flips the sign. So the two sides head to opposite infinities: <b>down on the "+(s>0?"left":"right")+" side and up on the other</b>, matching the key statement.",
    {form:form,a:a,formSign:s});
});
E("u2-limit-at-infinity",2,["2.10"],1,"gen",function(){
  var mode=pick(["less","equal","greater1","greater2"]);
  var dir=pick(["\\infty","-\\infty"]);
  var dirNeg=(dir.charAt(0)==="-");
  var key,ds,num,den,degN,degD,sol;
  function infStr(v){return v>0?"\\(\\infty\\)":"\\(-\\infty\\)";}
  if(mode==="less"){
    var A=pick([1,2,3,4,-1,-2,-3]),B=ri(-8,8),C=pick([1,2,3,-1,-2]),D=ri(-6,6),E2=ri(-6,6);
    num=u2qPoly([A,B]);den=u2qPoly([C,D,E2]);degN=1;degD=2;
    key="\\(0\\)";
    var d1=u2qFrac(A,C),d2=u2qFrac(C,A);
    ds=[d1,"\\(\\infty\\)",(d1===d2)?"\\(-\\infty\\)":d2];
    sol="The denominator has the higher degree, so it outgrows the numerator and the fraction shrinks to zero. (Dividing top and bottom by \\(x^2\\) sends every term to \\(0\\).) The limit is <b>\\(0\\)</b>.";
  }else if(mode==="equal"){
    var A2=pick([1,2,3,4,5,-1,-2,-3]),B2=ri(-8,8),C2=ri(-8,8),D2=pick([1,2,3,4,-1,-2,-3]),E3=ri(-6,6),F=ri(-6,6);
    while(Math.abs(A2)===Math.abs(D2))D2=pick([1,2,3,4,-1,-2,-3]);
    num=u2qPoly([A2,B2,C2]);den=u2qPoly([D2,E3,F]);degN=2;degD=2;
    key=u2qFrac(A2,D2);
    ds=[u2qFrac(D2,A2),"\\(0\\)","\\(\\infty\\)"];
    sol="The degrees are equal, so the limit is the ratio of the leading coefficients.\\[ \\begin{aligned} \\lim_{x \\to "+dir+"} \\frac{"+num+"}{"+den+"} &= \\frac{"+A2+"}{"+D2+"} \\\\ &= "+u2qFracRaw(A2,D2)+" \\end{aligned} \\] The limit is <b>"+key+"</b>.";
  }else{
    var odd=(mode==="greater1");
    var A3=pick([1,2,3,-1,-2]),B3=ri(-6,6),C3=ri(-6,6),D3=pick([1,2,-1,-2]),E4=ri(-6,6);
    if(odd){num=u2qPoly([A3,B3,C3]);degN=2;}
    else{num=u2qPoly([A3,B3,C3,ri(-6,6)]);degN=3;}
    den=u2qPoly([D3,E4]);degD=1;
    var lead=(A3*D3>0)?1:-1;
    var sgn=odd?(lead*(dirNeg?-1:1)):lead;
    key=infStr(sgn);ds=[infStr(-sgn),"\\(0\\)",u2qFrac(A3,D3)];
    sol="The numerator has the higher degree, so the fraction grows without bound. Its end behaviour matches the ratio of the leading terms, \\("+u2qFracRaw(A3,D3)+"x^{"+(degN-degD)+"}\\), whose sign "+(dirNeg?"as \\(x \\to -\\infty\\)":"as \\(x \\to \\infty\\)")+" is "+(sgn>0?"positive":"negative")+". The limit is <b>"+key+"</b>.";
  }
  return mcq("Evaluate \\(\\lim_{x \\to "+dir+"} \\frac{"+num+"}{"+den+"}\\).",
    key,ds,sol,{mode:mode,dir:dir});
});
E("u2-horizontal-asymptote",2,["2.11"],1,"gen",function(){
  var mode=pick(["less","equal","greater"]);
  var NONE="\\(\\text{no horizontal asymptote}\\)";
  var key,ds,num,den,sol;
  if(mode==="less"){
    var A=pick([1,2,3,4,-1,-2,-3]),B=ri(-8,8),C=pick([1,2,3,-1,-2]),D=ri(-6,6),E2=ri(-6,6);
    num=u2qPoly([A,B]);den=u2qPoly([C,D,E2]);
    key="\\(y = 0\\)";
    var o1="\\(y = "+u2qFracRaw(A,C)+"\\)",o2="\\(y = "+u2qFracRaw(C,A)+"\\)";
    ds=[o1,(o1===o2)?("\\(y = "+u2qFracRaw(2*A,C)+"\\)"):o2,NONE];
    sol="The degree of the denominator is larger, so the limit at both infinities is \\(0\\), and the graph flattens toward the line \\(y = 0\\). The horizontal asymptote is <b>\\(y = 0\\)</b>.";
  }else if(mode==="equal"){
    var A2=pick([1,2,3,4,5,-1,-2,-3]),B2=ri(-8,8),C2=ri(-8,8),D2=pick([1,2,3,4,-1,-2,-3]),E3=ri(-6,6),F=ri(-6,6);
    while(Math.abs(A2)===Math.abs(D2))D2=pick([1,2,3,4,-1,-2,-3]);
    num=u2qPoly([A2,B2,C2]);den=u2qPoly([D2,E3,F]);
    key="\\(y = "+u2qFracRaw(A2,D2)+"\\)";
    ds=["\\(y = 0\\)","\\(y = "+u2qFracRaw(D2,A2)+"\\)",NONE];
    sol="The degrees are equal, so both end limits equal the ratio of the leading coefficients, \\("+u2qFracRaw(A2,D2)+"\\). The horizontal asymptote is <b>\\(y = "+u2qFracRaw(A2,D2)+"\\)</b>.";
  }else{
    var A3=pick([1,2,3,-1,-2]),B3=ri(-6,6),C3=ri(-6,6),D3=pick([1,2,-1,-2]),E4=ri(-6,6);
    while(Math.abs(A3)===Math.abs(D3))D3=pick([1,2,-1,-2]);
    num=u2qPoly([A3,B3,C3]);den=u2qPoly([D3,E4]);
    key=NONE;
    ds=["\\(y = 0\\)","\\(y = "+u2qFracRaw(A3,D3)+"\\)","\\(y = "+u2qFracRaw(D3,A3)+"\\)"];
    sol="The degree of the numerator is larger, so the values grow without bound at both ends instead of settling to a constant. There is <b>no horizontal asymptote</b> (the end behaviour is described by an oblique asymptote instead).";
  }
  return mcq("What is the horizontal asymptote of the graph of \\(f(x) = \\frac{"+num+"}{"+den+"}\\)?",
    key,ds,sol,{mode:mode});
});
E("u2-oblique-asymptote",2,["2.12"],2,"gen",function(){
  var A=pick([1,2,3,-1,-2]),r=ri(-5,5);while(r===0)r=ri(-5,5);
  var B=ri(-6,6),C=ri(-9,9);
  var key,ds;
  for(var tries=0;tries<60;tries++){
    var q=B+A*r;
    key="\\(y = "+u2qLin(A,q)+"\\)";
    ds=["\\(y = "+u2qLin(A,B)+"\\)","\\(y = "+u2qLin(A,B-A*r)+"\\)","\\(y = "+u2qLin(q,A)+"\\)"];
    if(new Set([key].concat(ds)).size===4)break;
    B++;
  }
  var q2=B+A*r,rem=C+q2*r;
  var numP=u2qPoly([A,B,C]);
  return mcq("Find the oblique (slant) asymptote of the graph of \\(f(x) = "+FR(numP,u2qDen(r))+"\\).",
    key,ds,
    "Divide the numerator by the denominator.\\[ \\begin{aligned} "+numP+" &= \\left("+u2qDen(r)+"\\right)\\left("+u2qLin(A,q2)+"\\right) + "+rem+" \\end{aligned} \\] So \\(f(x) = "+u2qLin(A,q2)+" + "+FR(""+rem,u2qDen(r))+"\\), and the fraction term tends to \\(0\\) as \\(x\\) grows. The graph approaches the line given by the quotient. The oblique asymptote is <b>\\(y = "+u2qLin(A,q2)+"\\)</b>.",
    {A:A,B:B,C:C,r:r});
});
E("u2-discontinuity-type",2,["2.13","2.14"],1,"var",varset([
  function(){return mcq("The graph of \\(f(x) = \\frac{x^2 - 16}{x - 4}\\) is a straight line with a single break at \\(x = 4\\), where the function is undefined; the graph approaches the same height from both sides of the break. What type of discontinuity occurs at \\(x = 4\\)?",
    "A removable discontinuity",["A jump discontinuity","An infinite discontinuity","An oscillating discontinuity"],
    "The two-sided limit at \\(x = 4\\) exists (it is \\(8\\)), but the function is not defined there. A missing point that could be filled by defining the value is a removable discontinuity. The type is <b>a removable discontinuity</b>.",
    {v:1});},
  function(){return mcq("Let \\(f(x) = \\begin{cases} x + 2, & x < 1 \\\\ 5 - x, & x \\ge 1 \\end{cases}\\). The graph approaches \\(3\\) from the left at \\(x = 1\\) and \\(4\\) from the right. What type of discontinuity occurs at \\(x = 1\\)?",
    "A jump discontinuity",["A removable discontinuity","An infinite discontinuity","An oscillating discontinuity"],
    "Both one-sided limits exist as finite numbers, but they differ (\\(3\\) from the left, \\(4\\) from the right), so the graph leaps from one height to another. The type is <b>a jump discontinuity</b>.",
    {v:2});},
  function(){return mcq("For \\(f(x) = \\frac{3}{(x + 2)^2}\\), the values of \\(f(x)\\) grow without bound as \\(x\\) approaches \\(-2\\) from either side. What type of discontinuity occurs at \\(x = -2\\)?",
    "An infinite discontinuity",["A removable discontinuity","A jump discontinuity","An oscillating discontinuity"],
    "The function values blow up to positive infinity on both sides of \\(x = -2\\), where the graph has a vertical asymptote. The type is <b>an infinite discontinuity</b>.",
    {v:3});},
  function(){return mcq("The graph of \\(f(x) = \\sin\\left(\\frac{1}{x}\\right)\\) swings between \\(-1\\) and \\(1\\) faster and faster as \\(x\\) approaches \\(0\\), never settling toward any value. What type of discontinuity occurs at \\(x = 0\\)?",
    "An oscillating discontinuity",["A removable discontinuity","A jump discontinuity","An infinite discontinuity"],
    "The function keeps oscillating between fixed bounds as the point is approached, so no limit exists, yet the values stay bounded (ruling out an infinite discontinuity). The type is <b>an oscillating discontinuity</b>.",
    {v:4});},
  function(){return mcq("For \\(f(x) = \\frac{|x - 2|}{x - 2}\\), the values equal \\(-1\\) for every \\(x\\) just left of \\(2\\) and \\(1\\) for every \\(x\\) just right of \\(2\\). What type of discontinuity occurs at \\(x = 2\\)?",
    "A jump discontinuity",["A removable discontinuity","An infinite discontinuity","An oscillating discontinuity"],
    "The left-hand limit is \\(-1\\) and the right-hand limit is \\(1\\): both exist and are finite, but they are unequal, so the graph jumps. The type is <b>a jump discontinuity</b>.",
    {v:5});}
]));

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Equating the two branches at the point and solving for k is the canonical taught exercise for the definition of continuity; one equation, one unknown, every deal.
E("u2-continuity-definition",2,["2.15","2.16"],2,"gen",function(){
  var form=pick(["linleft","quadleft","quadk"]);
  if(form==="linleft"){
    var k0=ri(-4,4),a=ri(-3,3);while(a===0)a=ri(-3,3);
    var b=ri(-6,6),m=pick([1,2,-1,-2,3]);
    var Rv=k0*a+b,n=Rv-m*a;
    var left="kx"+(b>0?" + "+b:(b<0?" - "+(-b):""));
    var piece="\\(f(x) = \\begin{cases} "+left+", & x \\le "+a+" \\\\ "+u2qLin(m,n)+", & x > "+a+" \\end{cases}\\)";
    return numq("Let "+piece+". Find the value of \\(k\\) that makes \\(f\\) continuous at \\(x = "+a+"\\).",
      k0,0.011,
      "Continuity at \\(x = "+a+"\\) requires the two one-sided limits to agree with the function value there, which comes from the first branch.\\[ \\begin{aligned} \\lim_{x \\to "+a+"^-} f(x) &= "+a+"k"+(b>0?" + "+b:(b<0?" - "+(-b):""))+" \\\\ \\lim_{x \\to "+a+"^+} f(x) &= "+Rv+" \\end{aligned} \\] Setting them equal: \\("+a+"k"+(b>0?" + "+b:(b<0?" - "+(-b):""))+" = "+Rv+"\\), so \\(k = "+k0+"\\). The value is <b>\\("+k0+"\\)</b>.",
      {form:form,a:a,k:k0});
  }
  if(form==="quadleft"){
    var a2=ri(-3,3),m2=pick([1,2,-1,-2,3]),n2=ri(-6,6);
    var k2=m2*a2+n2-a2*a2;
    var piece2="\\(f(x) = \\begin{cases} x^2 + k, & x < "+a2+" \\\\ "+u2qLin(m2,n2)+", & x \\ge "+a2+" \\end{cases}\\)";
    return numq("Let "+piece2+". Find the value of \\(k\\) that makes \\(f\\) continuous at \\(x = "+a2+"\\).",
      k2,0.011,
      "Continuity at \\(x = "+a2+"\\) requires the left-hand limit to equal the function value, which comes from the second branch.\\[ \\begin{aligned} \\lim_{x \\to "+a2+"^-} f(x) &= "+(a2*a2)+" + k \\\\ f\\left("+a2+"\\right) &= "+(m2*a2+n2)+" \\end{aligned} \\] Setting them equal: \\("+(a2*a2)+" + k = "+(m2*a2+n2)+"\\), so \\(k = "+k2+"\\). The value is <b>\\("+k2+"\\)</b>.",
      {form:form,a:a2,k:k2});
  }
  var k3=ri(-3,3);while(k3===0)k3=ri(-3,3);
  var a3=ri(-3,3);while(a3===0)a3=ri(-3,3);
  var b3=ri(-6,6),Rv3=k3*a3*a3+b3;
  var left3="kx^2"+(b3>0?" + "+b3:(b3<0?" - "+(-b3):""));
  var piece3="\\(f(x) = \\begin{cases} "+left3+", & x \\le "+a3+" \\\\ "+Rv3+", & x > "+a3+" \\end{cases}\\)";
  return numq("Let "+piece3+". Find the value of \\(k\\) that makes \\(f\\) continuous at \\(x = "+a3+"\\).",
    k3,0.011,
    "Continuity at \\(x = "+a3+"\\) requires the two one-sided limits to agree with the function value there, which comes from the first branch.\\[ \\begin{aligned} \\lim_{x \\to "+a3+"^-} f(x) &= "+(a3*a3)+"k"+(b3>0?" + "+b3:(b3<0?" - "+(-b3):""))+" \\\\ \\lim_{x \\to "+a3+"^+} f(x) &= "+Rv3+" \\end{aligned} \\] Setting them equal: \\("+(a3*a3)+"k"+(b3>0?" + "+b3:(b3<0?" - "+(-b3):""))+" = "+Rv3+"\\), so \\(k = "+k3+"\\). The value is <b>\\("+k3+"\\)</b>.",
    {form:form,a:a3,k:k3});
});
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Mixed: the statement options are verdicts that cannot be settled without checking all three points, but each check is the taught definition routine of indicator 2.17, whose wording names the performance.
E("u2-continuity-interval",2,["2.17"],2,"gen",function(){
  var a=pick([-3,-2,-1]),b=pick([3,4,5]),c=pick([0,1,2]);
  while(!(a<c&&c<b)){c=pick([0,1,2]);a=pick([-3,-2,-1]);b=pick([3,4,5]);}
  var p=ri(-4,4);while(a*a+p===0)p=ri(-4,4);
  var V=a*a+p,q=V*(a-c);
  var Lb=q/(b-c);
  var W=Number.isInteger(Lb)?(Lb+2):(Math.round(Lb)+1);
  var m=pick([1,2,-1]),n=W-m*b;
  var piece="\\(f(x) = \\begin{cases} "+u2qPoly([1,0,p])+", & x \\le "+a+" \\\\ \\frac{"+q+"}{"+u2qDen(c)+"}, & "+a+" < x < "+b+" \\\\ "+u2qLin(m,n)+", & x \\ge "+b+" \\end{cases}\\)";
  var key="\\(f\\) is continuous at \\(x = "+a+"\\), has an infinite discontinuity at \\(x = "+c+"\\), and a jump discontinuity at \\(x = "+b+"\\)";
  var ds=[
    "\\(f\\) is continuous at \\(x = "+a+"\\) and at \\(x = "+b+"\\), and has an infinite discontinuity at \\(x = "+c+"\\) as its only break",
    "\\(f\\) has a discontinuity at each of the three points \\(x = "+a+"\\), \\(x = "+c+"\\), and \\(x = "+b+"\\) on the interval",
    "\\(f\\) is continuous at \\(x = "+a+"\\) and at \\(x = "+b+"\\), and has a removable discontinuity at \\(x = "+c+"\\) as its only break"];
  return mcq("Let "+piece+". Which statement about the continuity of \\(f\\) is correct?",
    key,ds,
    "Check each special point with the definition of continuity. At \\(x = "+a+"\\): the value is \\(f("+a+") = "+V+"\\), and the limit from the right is \\(\\frac{"+q+"}{"+a+" - "+c+"} = "+V+"\\), matching the value from the left branch, so \\(f\\) is continuous there. At \\(x = "+c+"\\): the middle branch has denominator \\(0\\) with numerator \\("+q+"\\), so the values blow up: an infinite discontinuity. At \\(x = "+b+"\\): the limit from the left is \\("+u2qFracRaw(q,b-c)+"\\) but \\(f("+b+") = "+W+"\\), so the graph jumps. Away from these points each branch is continuous on its own interval. The correct statement is the one naming <b>continuity at \\("+a+"\\), an infinite discontinuity at \\("+c+"\\), and a jump at \\("+b+"\\)</b>.",
    {a:a,b:b,c:c,p:p,q:q});
});
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 2.18 names this performance (rewrite a removable discontinuity by modifying the function); as delivered it is factor, cancel, evaluate the limit.
E("u2-removable-redefine",2,["2.18"],2,"gen",function(){
  var mode=pick(["quad","sq","both"]);
  if(mode==="quad"){
    var r=ri(-6,6),s=ri(-6,6);while(s===r)s=ri(-6,6);
    var num=u2qPoly([1,-(r+s),r*s]),ans=r-s;
    return numq("The function \\(f(x) = \\frac{"+num+"}{"+u2qDen(r)+"}\\) is undefined at \\(x = "+r+"\\), and the discontinuity there is removable. The function is redefined by setting \\(f("+r+") = m\\), which makes the redefined function continuous at \\(x = "+r+"\\). Find \\(m\\).",
      ans,0.011,
      "To remove the discontinuity, the new value must equal the limit at the point. Factor and cancel first.\\[ \\begin{aligned} \\lim_{x \\to "+r+"} \\frac{"+num+"}{"+u2qDen(r)+"} &= \\lim_{x \\to "+r+"} \\left("+u2qDen(s)+"\\right) \\\\ &= "+ans+" \\end{aligned} \\] So the redefined value must be <b>\\("+ans+"\\)</b>.",
      {mode:mode,r:r,s:s,ans:ans});
  }
  if(mode==="sq"){
    var r2=ri(-6,6);while(r2===0)r2=ri(-6,6);
    var ans2=2*r2;
    return numq("The function \\(f(x) = \\frac{x^2 - "+(r2*r2)+"}{"+u2qDen(r2)+"}\\) is undefined at \\(x = "+r2+"\\), and the discontinuity there is removable. The function is redefined by setting \\(f("+r2+") = m\\), which makes the redefined function continuous at \\(x = "+r2+"\\). Find \\(m\\).",
      ans2,0.011,
      "To remove the discontinuity, the new value must equal the limit at the point. Factor as a difference of squares and cancel.\\[ \\begin{aligned} \\lim_{x \\to "+r2+"} \\frac{x^2 - "+(r2*r2)+"}{"+u2qDen(r2)+"} &= \\lim_{x \\to "+r2+"} \\left("+u2qDen(-r2)+"\\right) \\\\ &= "+ans2+" \\end{aligned} \\] So the redefined value must be <b>\\("+ans2+"\\)</b>.",
      {mode:mode,r:r2,ans:ans2});
  }
  var r3=ri(-4,4),d1=pick([1,2,4,-1,-2,-4]),kk=ri(-4,4);while(kk===0)kk=ri(-4,4);
  var t=r3-d1,s3=r3-kk*d1;
  var numB=u2qPoly([1,-(r3+s3),r3*s3]),denB=u2qPoly([1,-(r3+t),r3*t]);
  return numq("The function \\(f(x) = \\frac{"+numB+"}{"+denB+"}\\) is undefined at \\(x = "+r3+"\\), and the discontinuity there is removable. The function is redefined by setting \\(f("+r3+") = m\\), which makes the redefined function continuous at \\(x = "+r3+"\\). Find \\(m\\).",
    kk,0.011,
    "To remove the discontinuity, the new value must equal the limit at the point. Both parts share the factor \\(\\left("+u2qDen(r3)+"\\right)\\); cancel it and substitute.\\[ \\begin{aligned} \\lim_{x \\to "+r3+"} \\frac{"+numB+"}{"+denB+"} &= \\lim_{x \\to "+r3+"} \\frac{"+u2qDen(s3)+"}{"+u2qDen(t)+"} \\\\ &= "+u2qFracRaw(r3-s3,r3-t)+" \\\\ &= "+kk+" \\end{aligned} \\] So the redefined value must be <b>\\("+kk+"\\)</b>.",
    {mode:mode,r:r3,t:t,ans:kk});
});
// Level 3 audit Nov 29, 2026: retagged 3 to 2. One-sided sign analysis of an absolute-value quotient is the taught manipulation for this limit family; a single routine finishes every mode.
E("u2-limit-absvalue",2,["2.7","2.8"],2,"gen",function(){
  var mode=pick(["sign","oneside","square"]);
  var DNE="\\(\\text{does not exist}\\)";
  if(mode==="sign"){
    var a=ri(-6,6);while(a===0)a=ri(-6,6);
    return mcq("Evaluate \\(\\lim_{x \\to "+a+"} \\frac{|"+u2qDen(a)+"|}{"+u2qDen(a)+"}\\).",
      DNE,["\\(1\\)","\\(-1\\)","\\(0\\)"],
      "The quotient is a sign ratio: for \\(x\\) just right of \\("+a+"\\) the expression inside the absolute value is positive, so the quotient equals \\(1\\); for \\(x\\) just left of \\("+a+"\\) it is negative, so the quotient equals \\(-1\\). The one-sided limits disagree, so the two-sided limit <b>does not exist</b>.",
      {mode:mode,a:a});
  }
  if(mode==="oneside"){
    var a2=ri(-6,6);while(a2===0)a2=ri(-6,6);
    var side=pick(["+","-"]),kv=(side==="+")?1:-1;
    return mcq("Evaluate \\(\\lim_{x \\to "+a2+"^"+side+"} \\frac{|"+u2qDen(a2)+"|}{"+u2qDen(a2)+"}\\).",
      "\\("+kv+"\\)",["\\("+(-kv)+"\\)","\\(0\\)",DNE],
      "On the "+(side==="+"?"right":"left")+" side of \\("+a2+"\\), the expression inside the absolute value is "+(side==="+"?"positive":"negative")+" throughout, so the absolute value can be removed with a "+(side==="+"?"plus":"minus")+" sign and the quotient is constantly \\("+kv+"\\) there. The limit is <b>\\("+kv+"\\)</b>.",
      {mode:mode,a:a2,side:side});
  }
  var a3=pick([-5,-4,-3,-2,2,3,4,5]);
  var ask=pick(["right","left","two"]);
  var key3,ds3,sol3;
  var disp="\\frac{\\left|x^2 - "+(a3*a3)+"\\right|}{"+u2qDen(a3)+"}";
  if(ask==="two"){
    key3=DNE;ds3=["\\("+(2*a3)+"\\)","\\("+(-2*a3)+"\\)","\\(0\\)"];
    sol3="Split by cases. Just right of \\("+a3+"\\), \\(x^2 - "+(a3*a3)+"\\) is "+(a3>0?"positive":"negative")+", and just left of \\("+a3+"\\) it has the opposite sign, so removing the absolute value gives two different simplified forms: the one-sided limits are \\("+(2*Math.abs(a3))+"\\) and \\("+(-2*Math.abs(a3))+"\\) . Since they disagree, the two-sided limit <b>does not exist</b>.";
  }else{
    var kv3=(ask==="right")?(2*Math.abs(a3)):(-2*Math.abs(a3));
    key3="\\("+kv3+"\\)";
    var candA=["\\("+(-kv3)+"\\)","\\("+(2*a3)+"\\)",DNE,"\\(0\\)","\\("+a3+"\\)"];
    ds3=candA.filter(function(v,ix){return v!==key3&&candA.indexOf(v)===ix;}).slice(0,3);
    var posSide=((ask==="right")&&(a3>0))||((ask==="left")&&(a3<0));
    var formStr=posSide?("\\("+u2qLin(1,a3)+"\\)"):("\\(-\\left("+u2qLin(1,a3)+"\\right)\\)");
    sol3="Work by cases on the side requested. Just "+ask+" of \\("+a3+"\\), \\(x^2 - "+(a3*a3)+"\\) is "+(posSide?"positive, so the absolute value comes off unchanged":"negative, so the absolute value negates it")+", and the quotient simplifies to "+formStr+". Substituting \\(x = "+a3+"\\) then gives the value. The limit is <b>\\("+kv3+"\\)</b>.";
  }
    return mcq("Evaluate \\(\\lim_{x \\to "+a3+((ask==="right")?"^+":(ask==="left")?"^-":"")+"} "+disp+"\\).",
    key3,ds3,sol3,{mode:mode,a:a3,ask:ask});
});
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Mixed: the continuity variant is a genuine judgement (a limit existing does not make f(1) exist), but the 0/0 and infinity variants can be settled by computing the limit and matching the option that carries it, so the varset splits.
E("u2-limit-error-analysis",2,["2.7","2.16"],2,"var",varset([
  function(){return mcq("A student is asked for \\(\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}\\). The student substitutes \\(x = 2\\), gets \\(\\frac{0}{0}\\), and writes: the limit does not exist, because the expression is undefined at \\(x = 2\\) and \\(\\frac{0}{0}\\) has no value. Which statement best describes the student's work?",
    "The conclusion is wrong: \\(\\frac{0}{0}\\) is an indeterminate form, and factoring the numerator first shows the limit is 4",
    ["The work is correct: a limit cannot exist at a point where the function itself is undefined, just as it is here",
     "The only error is arithmetic: substituting \\(x = 2\\) actually gives \\(\\frac{0}{4}\\), which equals 0, so the limit is 0",
     "The method is the problem: limits must be read from a graph or a table, never found algebraically in this way"],
    "Getting \\(\\frac{0}{0}\\) means the method has stalled, not that the limit fails to exist. Factoring, \\(x^2 - 4 = (x - 2)(x + 2)\\), and cancelling gives \\(x + 2\\), whose limit is \\(4\\). The first statement is the accurate one: <b>the conclusion is wrong, and the limit is 4</b>.",
    {v:1});},
  function(){return mcq("A student checks whether \\(f(x) = \\frac{x^2 - 1}{x - 1}\\) is continuous at \\(x = 1\\). The student factors, cancels, computes the limit \\(2\\), and writes: the limit exists, so the function is continuous at \\(x = 1\\). Which statement best describes the student's work?",
    "Finding the limit is not enough: \\(f(1)\\) does not exist, so \\(f\\) cannot be continuous at \\(x = 1\\) (the discontinuity is removable)",
    ["The work is correct: the limit exists and equals 2, and that is all continuity at a point requires, so nothing more needs checking",
     "The only error is the limit value: factoring gives \\(x - 1\\) after cancelling, so the limit is 0, not 2",
     "The error is in the factoring step: \\(x^2 - 1\\) cannot be factored as the student did, so the limit does not exist"],
    "Continuity at a point needs three things: the limit exists, the function value exists, and the two agree. Here \\(f(1)\\) is undefined because the denominator vanishes, so continuity fails no matter what the limit is. The first statement is the accurate one: <b>the limit alone is not enough, and \\(f(1)\\) does not exist</b>.",
    {v:2});},
  function(){return mcq("A student is asked for \\(\\lim_{x \\to \\infty} \\frac{3x^2 + 1}{x^2 - 5}\\). The student keeps only the constant terms and writes: the limit is \\(-\\frac{1}{5}\\). Which statement best describes the student's work?",
    "The wrong terms were kept: as \\(x \\to \\infty\\) the lower terms become negligible, and the leading terms give a limit of 3",
    ["The work is correct: in a limit at infinity only the constant terms survive, so \\(-\\frac{1}{5}\\) is right in the end",
     "The only error is the sign: keeping the constant terms gives \\(\\frac{1}{5}\\), not \\(-\\frac{1}{5}\\), and nothing else is wrong",
     "The method is the problem: a limit at infinity must be found by substituting larger and larger numbers"],
    "In a limit at infinity the highest-degree terms dominate; the constants are the terms that matter least, not the ones that survive. The leading terms give \\(\\frac{3x^2}{x^2} = 3\\). The first statement is the accurate one: <b>the wrong terms were kept, and the limit is 3</b>.",
    {v:3});},
  function(){return mcq("A student writes: since \\(\\frac{1}{0.001} = 1000\\) is large and positive, \\(\\lim_{x \\to 0} \\frac{1}{x} = \\infty\\). Which statement best describes the student's work?",
    "Only the right side was considered: from the left the values are large and negative, so the two-sided limit does not exist",
    ["The work is correct: the values grow without bound near 0, so the limit is \\(\\infty\\) from both sides of 0, exactly as the student found",
     "The only error is arithmetic: \\(\\frac{1}{0.001}\\) equals 100, not 1000, so the reasoning collapses completely",
     "The error is using a decimal: limits at a point must be checked with fractions, never with a decimal value like this one"],
    "The number \\(0.001\\) tests only the right side of \\(0\\). From the left, values such as \\(\\frac{1}{-0.001} = -1000\\) are large and negative, so the two sides disagree completely. The first statement is the accurate one: <b>only the right side was considered, and the two-sided limit does not exist</b>.",
    {v:4});}
]));

/* Written companion to u2-limit-error-analysis, November 30, 2026
   (Route 2 extension, Math 3208 Sketch 2, built at Level 2 on Jason's
   ruling of the same day): the sketch's shown-argument grading does
   not pass at Level 3, because the errors it turns on are the commonly
   taught errors to avoid, but Jason approved the written form at
   Level 2 on one condition: its equations must not mimic the
   selected-response entry's. None of the five variants reuses an SR
   equation or a near copy of one, and no (x^2 - a^2)/(x - a) shape
   appears at all. The variants are a cubic over a linear factor whose
   0/0 is declared equal to 0, a square root split across the sum
   inside it, an absolute-value quotient sampled from the right side
   only, a radical quotient whose 0/0 is declared equal to 1, and a
   fully correct conjugate argument as the control, so the item cannot
   be beaten by always answering "invalid". */
E("u2-limit-argument-cr",2,["2.6","2.7"],2,"var",varset([
  function(){return textq("A student evaluates \\(\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}\\) in three steps. Step 1: substituting \\(x = 1\\) gives \\(\\frac{0}{0}\\). Step 2: \\(\\frac{0}{0} = 0\\). Step 3: therefore the limit is \\(0\\). State whether the argument is valid. If it is not valid, identify the invalid step, explain why it is invalid, and give the correct value of the limit. (3 marks)",
    ["invalid; step 2; 0/0 is indeterminate; the limit is 3","the argument is invalid and the limit is 3","invalid, the limit is 3"],
    "The argument is invalid (1 mark). Step 1 is a correct substitution, but the invalid step is Step 2: \\(\\frac{0}{0}\\) is an indeterminate form, not a number, so it cannot be set equal to \\(0\\); it means the method has stalled and the expression must be rewritten before the limit can be found (1 mark). Factoring gives \\(x^3 - 1 = (x - 1)(x^2 + x + 1)\\), and cancelling the common factor, which is legitimate because the limit concerns \\(x \\ne 1\\), leaves \\(x^2 + x + 1\\), whose value at \\(x = 1\\) is \\(3\\) (1 mark). The argument is <b>invalid, and the limit is \\(3\\)</b>.",
    {v:1});},
  function(){return textq("A student evaluates \\(\\lim_{x \\to 4} \\sqrt{x + 5}\\) in three steps. Step 1: \\(\\sqrt{x + 5} = \\sqrt{x} + \\sqrt{5}\\). Step 2: substituting \\(x = 4\\) gives \\(\\sqrt{4} + \\sqrt{5} = 2 + \\sqrt{5}\\). Step 3: therefore the limit is \\(2 + \\sqrt{5}\\). State whether the argument is valid. If it is not valid, identify the invalid step, explain why it is invalid, and give the correct value of the limit. (3 marks)",
    ["invalid; step 1; a square root does not split over a sum; the limit is 3","the argument is invalid and the limit is 3","invalid, the limit is 3"],
    "The argument is invalid (1 mark). The invalid step is Step 1: a square root does not distribute over a sum, so \\(\\sqrt{x + 5} \\ne \\sqrt{x} + \\sqrt{5}\\) in general; the root law for limits applies to the whole radicand at once, \\(\\lim_{x \\to 4} \\sqrt{x + 5} = \\sqrt{\\lim_{x \\to 4} (x + 5)}\\) (1 mark). That gives \\(\\sqrt{9} = 3\\) (1 mark). The argument is <b>invalid, and the limit is \\(3\\)</b>.",
    {v:2});},
  function(){return textq("A student evaluates \\(\\lim_{x \\to -3} \\frac{|x + 3|}{x + 3}\\) in three steps. Step 1: at \\(x = -2.99\\), the quotient is \\(\\frac{0.01}{0.01} = 1\\). Step 2: at \\(x = -2.9\\), the quotient is \\(\\frac{0.1}{0.1} = 1\\). Step 3: the values are both \\(1\\), so the limit is \\(1\\). State whether the argument is valid. If it is not valid, identify the invalid step, explain why it is invalid, and give the correct value of the limit. (3 marks)",
    ["invalid; only values to the right of -3 were tested; the limit does not exist","the argument is invalid and the limit does not exist","invalid, the limit does not exist"],
    "The argument is invalid (1 mark). The invalid step is the sampling in Steps 1 and 2: both test values lie to the right of \\(-3\\), so only the right-hand behaviour was examined, and a two-sided limit cannot be settled from one side (1 mark). For \\(x < -3\\), \\(|x + 3| = -(x + 3)\\), so the quotient is \\(-1\\) on the whole left side, while it is \\(1\\) on the right; the one-sided limits disagree, so the two-sided limit does not exist (1 mark). The argument is <b>invalid, and the limit does not exist</b>.",
    {v:3});},
  function(){return textq("A student evaluates \\(\\lim_{x \\to 0} \\frac{\\sqrt{x + 16} - 4}{x}\\) in three steps. Step 1: substituting \\(x = 0\\) gives \\(\\frac{4 - 4}{0} = \\frac{0}{0}\\). Step 2: \\(\\frac{0}{0} = 1\\). Step 3: therefore the limit is \\(1\\). State whether the argument is valid. If it is not valid, identify the invalid step, explain why it is invalid, and give the correct value of the limit. (3 marks)",
    ["invalid; step 2; 0/0 is indeterminate; the limit is 1/8","the argument is invalid and the limit is 1/8","invalid, the limit is \\(\\frac{1}{8}\\)"],
    "The argument is invalid (1 mark). Step 1 is a correct substitution, but the invalid step is Step 2: \\(\\frac{0}{0}\\) is an indeterminate form, not a number, so it cannot be set equal to \\(1\\); the expression must be rewritten before the limit can be found (1 mark). Multiplying the numerator and the denominator by the conjugate \\(\\sqrt{x + 16} + 4\\) turns the numerator into \\((x + 16) - 16 = x\\), so the quotient is \\(\\frac{x}{x\\left(\\sqrt{x + 16} + 4\\right)} = \\frac{1}{\\sqrt{x + 16} + 4}\\) for \\(x \\ne 0\\), which gives \\(\\frac{1}{4 + 4} = \\frac{1}{8}\\) at \\(x = 0\\) (1 mark). The argument is <b>invalid, and the limit is \\(\\frac{1}{8}\\)</b>.",
    {v:4});},
  function(){return textq("A student evaluates \\(\\lim_{x \\to 5} \\frac{\\sqrt{x + 4} - 3}{x - 5}\\) in four steps. Step 1: multiply the numerator and the denominator by \\(\\sqrt{x + 4} + 3\\). Step 2: the numerator becomes \\((x + 4) - 9 = x - 5\\), so the quotient is \\(\\frac{x - 5}{(x - 5)\\left(\\sqrt{x + 4} + 3\\right)}\\). Step 3: cancelling \\(x - 5\\) leaves \\(\\frac{1}{\\sqrt{x + 4} + 3}\\). Step 4: substituting \\(x = 5\\) gives \\(\\frac{1}{3 + 3} = \\frac{1}{6}\\). State whether the argument is valid, and give the correct value of the limit. (3 marks)",
    ["valid; the limit is 1/6","the argument is valid and the limit is 1/6","valid, the limit is \\(\\frac{1}{6}\\)"],
    "The argument is valid (1 mark). Every step is legitimate: multiplying by the conjugate \\(\\sqrt{x + 4} + 3\\) is multiplying by a form of \\(1\\), the numerator simplifies to \\(x - 5\\) as stated, and cancelling \\(x - 5\\) is legitimate because the limit concerns \\(x \\ne 5\\) (1 mark). The simplified expression is continuous at \\(x = 5\\), so substituting there is valid and gives \\(\\frac{1}{\\sqrt{9} + 3} = \\frac{1}{6}\\) (1 mark). The argument is <b>valid, and the limit is \\(\\frac{1}{6}\\)</b>.",
    {v:5});}
]));

/* Pure Math review additions, November 13, 2026 (scan build order step 3):
   sequence convergence identification and the repeating decimal as the
   limit of an infinite geometric series, both reviewed in the St. Pat's
   Math 31 limits material and written new. Helpers carry the u2s prefix. */
function u2sPoly(cf){var n=cf.length-1,parts=[];for(var i=0;i<cf.length;i++){var c=cf[i],p=n-i;if(c===0)continue;var mag=Math.abs(c),term;if(p===0)term=""+mag;else{var cs=mag===1?"":(""+mag);term=cs+(p===1?"n":"n^"+p);}parts.push({neg:c<0,term:term});}if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
function u2sFr(n,d){return (n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";}
E("u2-sequence-convergence",2,["2.10"],1,"gen",function(){
  function nz(lo,hi){var v=0;do{v=ri(lo,hi);}while(v===0);return v;}
  function ratT(num,den){return "\\frac{"+u2sPoly(num)+"}{"+u2sPoly(den)+"}";}
  function denOK(den){for(var n=1;n<=80;n++){var v=0;for(var i=0;i<den.length;i++)v=v*n+den[i];if(v===0)return false;}return true;}
  function build(fam){
    var i;
    if(fam==="cr"){var a=nz(-6,6),b=ri(-8,8),c=nz(-6,6),d=ri(-8,8);
      return {fam:fam,tex:"\\("+ratT([a,b],[c,d])+"\\)",prm:{num:[a,b],den:[c,d]},
        note:"\\("+ratT([a,b],[c,d])+"\\): the numerator and denominator grow at the same rate, so the terms settle at the ratio of the leading coefficients, \\("+u2qFracRaw(a,c)+"\\)"};}
    if(fam==="cd"){var a2=nz(-6,6),b2=ri(-8,8),c2=nz(-3,3),d2=ri(-6,6),e2=ri(-6,6);
      return {fam:fam,tex:"\\("+ratT([a2,b2],[c2,d2,e2])+"\\)",prm:{num:[a2,b2],den:[c2,d2,e2]},
        note:"\\("+ratT([a2,b2],[c2,d2,e2])+"\\): the denominator is a degree higher and outgrows the numerator, so the terms shrink toward \\(0\\)"};}
    if(fam==="cg"){var k=ri(2,7),bs=pick([[1,2],[1,3],[2,3],[-1,2],[-2,3],[1,4],[3,4],[-3,4],[2,5],[-1,3]]),p=bs[0],q=bs[1];
      return {fam:fam,tex:"\\("+k+"\\left("+u2sFr(p,q)+"\\right)^n\\)",prm:{k:k,p:p,q:q},
        note:"\\("+k+"\\left("+u2sFr(p,q)+"\\right)^n\\): each term is the one before it multiplied by \\("+u2sFr(p,q)+"\\), whose absolute value is less than \\(1\\), so the terms shrink toward \\(0\\)"};}
    if(fam==="ca"){var c3=ri(1,9),m3=ri(1,9);
      return {fam:fam,tex:"\\(\\frac{(-1)^n"+(c3===1?"":" \\cdot "+c3)+"}{"+u2sPoly([1,m3])+"}\\)",prm:{c:c3,m:m3},
        note:"\\(\\frac{(-1)^n"+(c3===1?"":" \\cdot "+c3)+"}{"+u2sPoly([1,m3])+"}\\): the sign alternates, but the size of the terms shrinks toward \\(0\\), so the terms still settle at \\(0\\)"};}
    if(fam==="dg"){var a4=nz(-4,4),b4=ri(-6,6),c4=ri(-6,6),d4=nz(-3,3),e4=ri(-6,6);
      return {fam:fam,tex:"\\("+ratT([a4,b4,c4],[d4,e4])+"\\)",prm:{num:[a4,b4,c4],den:[d4,e4]},
        note:"\\("+ratT([a4,b4,c4],[d4,e4])+"\\): the numerator is a degree higher and outgrows the denominator, so the terms grow without bound"};}
    if(fam==="de"){var k5=ri(1,6),bs5=pick([[3,2],[5,4],[2,1],[3,1],[5,3],[4,3]]),p5=bs5[0],q5=bs5[1];
      var base5=q5===1?(""+p5):("\\frac{"+p5+"}{"+q5+"}");
      return {fam:fam,tex:"\\("+(k5===1?"":k5)+"\\left("+base5+"\\right)^n\\)",prm:{k:k5,p:p5,q:q5},
        note:"\\("+(k5===1?"":k5)+"\\left("+base5+"\\right)^n\\): each term is the one before it multiplied by a number greater than \\(1\\), so the terms grow without bound"};}
    if(fam==="dob"){var a6=nz(-6,6),b6=ri(-8,8),c6=nz(-6,6),d6=ri(-8,8);
      return {fam:fam,tex:"\\((-1)^n \\cdot "+ratT([a6,b6],[c6,d6])+"\\)",prm:{num:[a6,b6],den:[c6,d6]},
        note:"\\((-1)^n \\cdot "+ratT([a6,b6],[c6,d6])+"\\): the factor \\((-1)^n\\) flips the sign at every step while the size of the fraction approaches \\("+u2qFracRaw(Math.abs(a6),Math.abs(c6))+"\\), so the terms keep jumping between two different values and never settle"};}
    var k7=ri(1,5),bs7=pick([[-3,2],[-5,4],[-2,1],[-3,1],[-5,3],[-4,3]]),p7=bs7[0],q7=bs7[1];
    var base7=q7===1?(""+p7):u2sFr(p7,q7);
    return {fam:fam,tex:"\\("+(k7===1?"":k7)+"\\left("+base7+"\\right)^n\\)",prm:{k:k7,p:p7,q:q7},
      note:"\\("+(k7===1?"":k7)+"\\left("+base7+"\\right)^n\\): the terms alternate in sign and each one is larger in size than the one before, so they grow without settling anywhere"};
  }
  var convFam=pick(["cr","cd","cg","ca"]);
  var divFams=shuffle(["dg","de","dob","dou"]).slice(0,3);
  var items=[],tries=0;
  do{
    items=[build(convFam)];
    for(var j=0;j<3;j++)items.push(build(divFams[j]));
    tries++;
  }while((new Set(items.map(function(x){return x.tex;})).size<4||items.some(function(x){return x.prm.den&&!denOK(x.prm.den);})||(convFam==="cr"&&items[0].prm.num[0]*items[0].prm.den[1]===items[0].prm.num[1]*items[0].prm.den[0]))&&tries<200);
  var conv=items[0],divs=items.slice(1);
  var sol="A sequence converges when its terms settle toward a single finite number as \\(n\\) grows. Check each one. "+conv.note+", so this sequence converges. The other three diverge: "+divs.map(function(x){return x.note;}).join("; ")+". The convergent sequence is <b>"+conv.tex+"</b>.";
  return mcq("Which one of the following sequences converges?",
    conv.tex,divs.map(function(x){return x.tex;}),sol,
    {conv:{fam:convFam,prm:conv.prm},divs:divs.map(function(x){return {fam:x.fam,prm:x.prm};})});
});
E("u2-repeating-decimal",2,["2.10"],2,"gen",function(){
  function red(n,d){var g=u2qGcd(n,d);return [n/g,d/g];}
  function pairStr(pr){return "\\("+u2qFracRaw(pr[0],pr[1])+"\\)";}
  var W,h,p,head,block,H,B,pH,pP,key,e1,e2,e3,tries=0;
  do{
    W=ri(0,9);h=ri(1,2);p=ri(1,3);head="";block="";
    for(var i1=0;i1<h;i1++)head+=""+ri(0,9);
    for(var i2=0;i2<p;i2++)block+=""+ri(0,9);
    H=parseInt(head,10);B=parseInt(block,10);
    pH=Math.pow(10,h);pP=Math.pow(10,p);
    key=red((W*pH+H)*(pP-1)+B,pH*(pP-1));
    e1=red((W*pH+H)*(pP*10-1)+B,pH*(pP*10-1));
    e2=red(W*(pH*pP-1)+(H*pP+B),pH*pP-1);
    e3=red((W*pH+H)*(pP-1)+B*pH,pH*(pP-1));
    tries++;
  }while((/^0+$/.test(block)||/^9+$/.test(block)||new Set([key,e1,e2,e3].map(function(pr){return pr[0]+"/"+pr[1];})).size<4)&&tries<200);
  var S1=H*pP+B,den=pH*pP-pH;
  var sol="Work with the repeating part. Let \\(y = 0."+head+"\\overline{"+block+"}\\). Multiplying by \\(10^{"+(h+p)+"}\\) moves the decimal point past the head and one full repeat: \\(10^{"+(h+p)+"} y = "+S1+".\\overline{"+block+"}\\). Multiplying by \\(10^{"+h+"}\\) moves it just past the head: \\(10^{"+h+"} y = "+H+".\\overline{"+block+"}\\). Subtracting removes the repeating tail: \\[ \\left(10^{"+(h+p)+"} - 10^{"+h+"}\\right) y = "+S1+" - "+H+" = "+(S1-H)+" \\] So \\(y = \\frac{"+(S1-H)+"}{"+den+"}\\), and adding back the whole part \\("+W+"\\) and reducing gives \\(x = \\) <b>"+pairStr(key)+"</b>. (The repeating tail is an infinite geometric series with ratio \\(10^{-"+p+"}\\), and the subtraction is its sum formula in disguise.)";
  return mcq("Express the repeating decimal \\("+W+"."+head+"\\overline{"+block+"}\\) as a fraction in lowest terms.",
    pairStr(key),[pairStr(e1),pairStr(e2),pairStr(e3)],sol,
    {W:W,head:head,block:block,h:h,p:p});
});

/* Prior knowledge flags (Nov 13, 2026): the entries named
   below assess a Math 2200 outcome (the sum of an infinite geometric series, indicator 4.71), and nothing on this
   course's indicator list (Jason's assessed-target standard;
   see the prior knowledge audit and its re-test). The pkFlag
   property is set here in the bank module the way the enrich
   flags are set in Math 2201's bank-u7.js; assembly carries
   it into banks/math-3208.js verbatim, and the shell's isPK
   reads it alongside PK-coded indicators. Flagged entries
   stay in practice pools by default and leave them only
   when a teacher turns prior knowledge off in Advanced
   tools. */
BANK.forEach(function(e){if(["u2-repeating-decimal"].indexOf(e.id)>=0)e.pkFlag=true;});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key. Entries carry the
   cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them.
   Sample 2's continuity pair shared a piecewise function carried in
   the Classroom set as an image, which the exported JSON does not
   contain; the function used here is a reconstruction that produces
   exactly the sample's keyed behaviour (jump at x = 3, vertical
   asymptote at x = -3, k = -7/6 for continuity at x = 5). */
// CRMARKS: cpt-c-continuity-x2=3
// CRMARKS: cpt-c-continuity-k=6
// CRMARKS: cpt-c-create-discontinuity=2
E("cpt-c-limit-abs",2,["2.3","2.7"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to 4} \\frac{|x - 4|}{x^2 - 2x - 8}\\)",
    "\\(\\text{does not exist}\\)",
    ["\\(-\\frac{1}{6}\\)","\\(\\frac{1}{6}\\)","\\(0\\)"],
    "Factor the denominator: \\(x^2 - 2x - 8 = (x - 4)(x + 2)\\). From the left, \\(|x - 4| = -(x - 4)\\), so \\(\\lim_{x \\to 4^-} \\frac{|x - 4|}{x^2 - 2x - 8} = \\lim_{x \\to 4^-} \\frac{-1}{x + 2} = -\\frac{1}{6}\\). From the right, \\(|x - 4| = x - 4\\), so \\(\\lim_{x \\to 4^+} \\frac{|x - 4|}{x^2 - 2x - 8} = \\lim_{x \\to 4^+} \\frac{1}{x + 2} = \\frac{1}{6}\\). The one-sided limits are finite but unequal, so the limit <b>does not exist</b>.",
    {src:"CPT-C Q1A"});}
]));
E("cpt-c-limit-conjugate",2,["2.7"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to 2} \\frac{\\sqrt{x + 7} - 3}{6 - 3x}\\)",
    "\\(-\\frac{1}{18}\\)",
    ["\\(\\frac{1}{18}\\)","\\(-\\frac{1}{6}\\)","\\(\\frac{1}{6}\\)"],
    "Rationalize the numerator by multiplying by the conjugate \\(\\sqrt{x + 7} + 3\\): \\[ \\lim_{x \\to 2} \\frac{(x + 7) - 9}{(6 - 3x)(\\sqrt{x + 7} + 3)} = \\lim_{x \\to 2} \\frac{x - 2}{-3(x - 2)(\\sqrt{x + 7} + 3)} = \\lim_{x \\to 2} \\frac{-1}{3(\\sqrt{x + 7} + 3)} \\] At \\(x = 2\\) this is \\(\\frac{-1}{3(3 + 3)} = -\\frac{1}{18}\\). The limit is <b>\\(-\\frac{1}{18}\\)</b>.",
    {src:"CPT-C Q1B"});}
]));
E("cpt-c-limit-infinity",2,["2.10"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to -\\infty} \\frac{5x + 3}{2x - \\sqrt{9x^2 + 4}}\\)",
    "\\(1\\)",
    ["\\(0\\)","\\(-5\\)","\\(\\frac{5}{2}\\)"],
    "For \\(x \\to -\\infty\\), \\(\\sqrt{9x^2 + 4} = |x|\\sqrt{9 + \\frac{4}{x^2}} = -x\\sqrt{9 + \\frac{4}{x^2}}\\), since \\(|x| = -x\\) when \\(x < 0\\). Dividing the numerator and the denominator by \\(x\\): \\[ \\lim_{x \\to -\\infty} \\frac{5 + \\frac{3}{x}}{2 + \\sqrt{9 + \\frac{4}{x^2}}} = \\frac{5}{2 + 3} = 1 \\] The limit is <b>\\(1\\)</b>.",
    {src:"CPT-C Q1D"});}
]));
E("cpt-s-limit-abs",2,["2.3","2.7"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to 6} \\frac{|x - 6|}{x^2 - 4x - 12}\\)",
    "\\(\\text{does not exist}\\)",
    ["\\(-\\frac{1}{8}\\)","\\(\\frac{1}{8}\\)","\\(0\\)"],
    "Factor the denominator: \\(x^2 - 4x - 12 = (x - 6)(x + 2)\\). From the left, \\(|x - 6| = -(x - 6)\\), so the limit is \\(\\lim_{x \\to 6^-} \\frac{-1}{x + 2} = -\\frac{1}{8}\\). From the right, \\(|x - 6| = x - 6\\), so the limit is \\(\\lim_{x \\to 6^+} \\frac{1}{x + 2} = \\frac{1}{8}\\). The one-sided limits are finite but unequal, so the limit <b>does not exist</b>.",
    {src:"CPT-S P1"});}
]));
E("cpt-s-limit-conjugate",2,["2.7"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to 7} \\frac{\\sqrt{x + 9} - 4}{14 - 2x}\\)",
    "\\(-\\frac{1}{16}\\)",
    ["\\(\\frac{1}{16}\\)","\\(-\\frac{1}{8}\\)","\\(\\text{does not exist}\\)"],
    "Rationalize the numerator by multiplying by the conjugate \\(\\sqrt{x + 9} + 4\\): \\[ \\lim_{x \\to 7} \\frac{(x + 9) - 16}{(14 - 2x)(\\sqrt{x + 9} + 4)} = \\lim_{x \\to 7} \\frac{x - 7}{-2(x - 7)(\\sqrt{x + 9} + 4)} = \\lim_{x \\to 7} \\frac{-1}{2(\\sqrt{x + 9} + 4)} \\] At \\(x = 7\\) this is \\(\\frac{-1}{2(4 + 4)} = -\\frac{1}{16}\\). The limit is <b>\\(-\\frac{1}{16}\\)</b>.",
    {src:"CPT-S P2"});}
]));
E("cpt-s-limit-infinity",2,["2.10"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to -\\infty} \\frac{8x - 5}{3x - \\sqrt{25x^2 + 7}}\\)",
    "\\(1\\)",
    ["\\(-8\\)","\\(0\\)","\\(\\frac{8}{3}\\)"],
    "For \\(x \\to -\\infty\\), \\(\\sqrt{25x^2 + 7} = |x|\\sqrt{25 + \\frac{7}{x^2}} = -x\\sqrt{25 + \\frac{7}{x^2}}\\), since \\(|x| = -x\\) when \\(x < 0\\). Dividing the numerator and the denominator by \\(x\\): \\[ \\lim_{x \\to -\\infty} \\frac{8 - \\frac{5}{x}}{3 + \\sqrt{25 + \\frac{7}{x^2}}} = \\frac{8}{3 + 5} = 1 \\] The limit is <b>\\(1\\)</b>.",
    {src:"CPT-S P3"});}
]));
E("cpt-c-continuity-x2",2,["2.16","2.14"],2,"var",varset([
  function(){
    var piece="\\(f(x) = \\begin{cases} \\frac{x - 2}{x^2 - 4}, & x < 2 \\\\ \\frac{3x - 6}{2}, & 2 \\le x < 4 \\\\ k - 1, & x = 4 \\\\ \\frac{x^2 - 16}{x - 4} - 5, & x > 4 \\end{cases}\\)";
    return textq("Consider the function "+piece+". (a) Use the definition of continuity to determine whether \\(f\\) is continuous at \\(x = 2\\). If it is not, state whether the discontinuity is removable or non-removable. (3 marks)",
      ["not continuous at x = 2, non-removable jump discontinuity","discontinuous at x = 2, jump, non-removable"],
      "Continuity at \\(x = 2\\) requires \\(\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = f(2)\\). From the left, \\(\\lim_{x \\to 2^-} \\frac{x - 2}{x^2 - 4} = \\lim_{x \\to 2^-} \\frac{1}{x + 2} = \\frac{1}{4}\\) (1 mark). The function value comes from the second piece: \\(f(2) = \\frac{3(2) - 6}{2} = 0\\), and the right-hand limit agrees with it, \\(\\lim_{x \\to 2^+} f(x) = 0\\) (1 mark). Since the one-sided limits are finite and unequal, \\(\\frac{1}{4} \\ne 0\\), the two-sided limit does not exist and \\(f\\) is not continuous at \\(x = 2\\); no single redefined value can repair a jump, so the discontinuity is non-removable (1 mark). The answer is <b>\\(f\\) is not continuous at \\(x = 2\\); the discontinuity is a non-removable (jump) discontinuity</b>.",
      {src:"CPT-C Q3a"});
  }
]));
E("cpt-c-continuity-k",2,["2.16","2.14"],2,"var",varset([
  function(){
    var piece="\\(f(x) = \\begin{cases} \\frac{x - 2}{x^2 - 4}, & x < 2 \\\\ \\frac{3x - 6}{2}, & 2 \\le x < 4 \\\\ k - 1, & x = 4 \\\\ \\frac{x^2 - 16}{x - 4} - 5, & x > 4 \\end{cases}\\)";
    return textq("Consider the function "+piece+". (b) Use the definition of continuity to determine the value of \\(k\\) that makes \\(f\\) continuous at \\(x = 4\\). Then determine all other points at which \\(f\\) is not continuous, and classify each discontinuity as removable or non-removable. (6 marks)",
      ["k = 4"],
      "At \\(x = 4\\), the left-hand limit comes from the second piece: \\(\\lim_{x \\to 4^-} \\frac{3x - 6}{2} = \\frac{12 - 6}{2} = 3\\) (1 mark). The right-hand limit comes from the fourth piece: \\(\\lim_{x \\to 4^+} \\left(\\frac{x^2 - 16}{x - 4} - 5\\right) = \\lim_{x \\to 4^+} \\left((x + 4) - 5\\right) = 8 - 5 = 3\\) (1 mark). Continuity requires \\(f(4)\\) to equal this common limit: \\(k - 1 = 3\\), so \\(k = 4\\) (1 mark). For the remaining points, the only other place a piece is undefined is \\(x = -2\\), where the first piece's denominator \\(x^2 - 4\\) is zero (1 mark). There \\(\\lim_{x \\to -2} \\frac{x - 2}{x^2 - 4} = \\lim_{x \\to -2} \\frac{1}{x + 2}\\), which is infinite (1 mark), so \\(x = -2\\) is a non-removable (infinite) discontinuity (1 mark). The answers are <b>\\(k = 4\\); the only other discontinuity is at \\(x = -2\\), and it is non-removable (infinite)</b>.",
      {src:"CPT-C Q3b"});
  }
]));
E("cpt-c-create-discontinuity",2,["2.14","2.18"],2,"var",varset([
  function(){return textq("Create a function that has a removable discontinuity at \\(x = 3\\) and an infinite discontinuity at \\(x = -2\\). (2 marks)",
    ["(x - 3)/((x - 3)(x + 2))","f(x) = (x-3)/((x-3)(x+2))"],
    "One example is \\(f(x) = \\frac{x - 3}{(x - 3)(x + 2)}\\). At \\(x = 3\\) the factor \\((x - 3)\\) appears in both the numerator and the denominator and cancels, leaving \\(\\frac{1}{x + 2}\\), so the limit there is the finite value \\(\\frac{1}{5}\\) while \\(f(3)\\) is undefined: a removable discontinuity (a hole) (1 mark). At \\(x = -2\\) the factor \\((x + 2)\\) appears only in the denominator and does not cancel, so the function values grow without bound: an infinite discontinuity (1 mark). Any rational function with a cancelled \\((x - 3)\\) factor and an uncancelled \\((x + 2)\\) denominator factor works. One answer is <b>\\(f(x) = \\frac{x - 3}{(x - 3)(x + 2)}\\)</b>.",
    {src:"CPT-C Q5"});}
]));
E("cpt-s-continuity-x3",2,["2.16","2.14"],2,"var",varset([
  function(){
    var piece="\\(f(x) = \\begin{cases} \\frac{x + 1}{x + 3}, & x < 3 \\\\ \\frac{7 - x}{2}, & 3 \\le x < 5 \\\\ kx + \\frac{41}{6}, & x \\ge 5 \\end{cases}\\)";
    return mcq("Consider the function "+piece+". Use the definition of continuity to determine whether \\(f\\) is continuous at \\(x = 3\\). If it is not, is the discontinuity removable or non-removable?",
      "\\(f\\) is not continuous at \\(x = 3\\); the discontinuity is non-removable (a jump)",
      ["\\(f\\) is not continuous at \\(x = 3\\); the discontinuity is removable",
       "\\(f\\) is continuous at \\(x = 3\\)",
       "\\(f\\) is not continuous at \\(x = 3\\); \\(x = 3\\) is a vertical asymptote"],
      "From the left, \\(\\lim_{x \\to 3^-} \\frac{x + 1}{x + 3} = \\frac{4}{6} = \\frac{2}{3}\\). The function value and the right-hand limit come from the second piece: \\(f(3) = \\frac{7 - 3}{2} = 2\\). Since \\(\\frac{2}{3} \\ne 2\\), the two-sided limit does not exist, so \\(f\\) is not continuous at \\(x = 3\\). Both one-sided limits are finite, so this is a jump, and a jump cannot be repaired by redefining a single value. The answer is <b>\\(f\\) is not continuous at \\(x = 3\\); the discontinuity is non-removable (a jump)</b>.",
      {src:"CPT-S P10 (function reconstructed; see header note)"});
  }
]));
E("cpt-s-continuity-k",2,["2.16","2.14"],2,"var",varset([
  function(){
    var piece="\\(f(x) = \\begin{cases} \\frac{x + 1}{x + 3}, & x < 3 \\\\ \\frac{7 - x}{2}, & 3 \\le x < 5 \\\\ kx + \\frac{41}{6}, & x \\ge 5 \\end{cases}\\)";
    return mcq("Consider the function "+piece+". Use the definition of continuity to determine the value of \\(k\\) that makes \\(f\\) continuous at \\(x = 5\\), and classify any other discontinuity of \\(f\\).",
      "\\(k = -\\frac{7}{6}\\); the only other discontinuity is \\(x = -3\\), which is non-removable (infinite)",
      ["\\(k = \\frac{7}{6}\\); the only other discontinuity is \\(x = -3\\), which is non-removable (infinite)",
       "No value of \\(k\\) makes \\(f\\) continuous at \\(x = 5\\); the only other discontinuity is \\(x = -3\\), which is non-removable (infinite)",
       "\\(k = -\\frac{7}{6}\\); the only other discontinuity is \\(x = -3\\), which is removable"],
      "At \\(x = 5\\), the left-hand limit comes from the second piece: \\(\\lim_{x \\to 5^-} \\frac{7 - x}{2} = 1\\). Continuity requires \\(f(5)\\) to equal it: \\(5k + \\frac{41}{6} = 1\\), so \\(5k = -\\frac{35}{6}\\) and \\(k = -\\frac{7}{6}\\). The only other point where a piece is undefined is \\(x = -3\\), the zero of the first piece's denominator; the limit there is infinite, so that discontinuity is non-removable (infinite). The answer is <b>\\(k = -\\frac{7}{6}\\); the only other discontinuity is \\(x = -3\\), which is non-removable (infinite)</b>.",
      {src:"CPT-S P11 (function reconstructed; see header note)"});
  }
]));
/* Route 2 extension build, December 1, 2026 (Math 3208 Sketch 2B,
   "What the given limits do not tell you", approved by Jason on
   November 30, 2026): the student is given the limits of f, g and h
   at a point, with no formulas, and judges four combination limits.
   Three are settled by the limit laws, one of them only after the
   quotient rule's hypothesis is checked; the fourth, in standard
   deals, is not determined by the information, and the verdict earns
   its marks only with two exhibited function pairs that fit the
   givens and give different results. Per Jason's approved amendment,
   the undetermined quotient rotates between the 0/0 form (f/g, whose
   scenarios give two different finite values) and the
   non-zero-over-0 form (h/g, whose scenarios differ in sign
   behaviour) across deals, and in control deals (two in five) the
   denominator's given limit is non-zero, so every target is
   determined and "not determined" cannot be a default answer. */
E("u2-limit-undetermined",2,["2.6","2.7"],3,"gen",function(){
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
  function frT(n,d){if(d<0){n=-n;d=-d;}var g=gcd(n,d);n/=g;d/=g;return d===1?""+n:"\\frac{"+n+"}{"+d+"}";}
  function frP(n,d){if(d<0){n=-n;d=-d;}var g=gcd(n,d);n/=g;d/=g;return d===1?""+n:(n+"/"+d);}
  function fac(r){return r===0?"x":(r>0?"(x - "+r+")":"(x + "+(-r)+")");}
  var c=pick([-3,-2,-1,0,1,2,3]);
  var H=pick([3,4,5,6,-3,-4,-5]);
  var control=Math.random()<0.4;
  var M=control?pick([2,-2,4,-4]):0;
  var poolS=[
    {tex:"h(x) f(x)", val:0, why:"the product rule applies, since both limits exist: \\("+H+" \\cdot 0 = 0\\)"},
    {tex:"h(x) + g(x)", val:H, why:"the sum rule applies: \\("+H+" + 0 = "+H+"\\)"},
    {tex:"h(x) - g(x)", val:H, why:"the difference rule applies: \\("+H+" - 0 = "+H+"\\)"},
    {tex:"f(x) + g(x)", val:0, why:"the sum rule applies: \\(0 + 0 = 0\\)"},
    {tex:"h(x) + f(x)", val:H, why:"the sum rule applies: \\("+H+" + 0 = "+H+"\\)"},
    {tex:"g(x) h(x)", val:0, why:"the product rule applies, since both limits exist: \\(0 \\cdot "+H+" = 0\\)"}
  ];
  var poolC=[
    {tex:"h(x) f(x)", val:0, why:"the product rule applies, since both limits exist: \\("+H+" \\cdot 0 = 0\\)"},
    {tex:"h(x) + g(x)", val:H+M, why:"the sum rule applies: \\("+H+" + "+M+" = "+(H+M)+"\\)"},
    {tex:"h(x) - g(x)", val:H-M, why:"the difference rule applies: \\("+H+" - "+par2(M)+" = "+(H-M)+"\\)"},
    {tex:"f(x) + g(x)", val:M, why:"the sum rule applies: \\(0 + "+M+" = "+M+"\\)"},
    {tex:"h(x) + f(x)", val:H, why:"the sum rule applies: \\("+H+" + 0 = "+H+"\\)"},
    {tex:"g(x) h(x)", val:M*H, why:"the product rule applies, since both limits exist: \\("+M+" \\cdot "+H+" = "+(M*H)+"\\)"}
  ];
  function par2(v){return v<0?"("+v+")":""+v;}
  var pool=shuffle(control?poolC:poolS), mid=[pool[0],pool[1]];
  var form=control?"control":(Math.random()<0.5?"fg":"hg");
  var parts=[
    {label:"a", tex:"\\frac{f(x)}{h(x)}", valT:"0", valP:"0",
     why:"the quotient rule applies, and its hypothesis must be checked first: \\(\\lim_{x \\to "+c+"} h(x) = "+H+" \\ne 0\\), so the rule gives \\(\\frac{0}{"+H+"} = 0\\)"},
    {label:"b", tex:mid[0].tex, valT:""+mid[0].val, valP:""+mid[0].val, why:mid[0].why},
    {label:"c", tex:mid[1].tex, valT:""+mid[1].val, valP:""+mid[1].val, why:mid[1].why}
  ];
  var dWhy, dValT, dValP, dTex;
  if(form==="fg"){
    dTex="\\frac{f(x)}{g(x)}";
    dWhy="the quotient rule cannot be applied, because its hypothesis fails: \\(\\lim_{x \\to "+c+"} g(x) = 0\\). The information does not determine this limit (1 mark). First pair: \\(f(x) = "+fac(c)+"\\) and \\(g(x) = "+fac(c)+"\\); both have limit \\(0\\) at \\(x = "+c+"\\), as given, and their quotient is \\(1\\) for every \\(x \\ne "+c+"\\), so the limit is \\(1\\). Second pair: \\(f(x) = "+fac(c)+"^2\\) and \\(g(x) = "+fac(c)+"\\); both again have limit \\(0\\) at \\(x = "+c+"\\), and their quotient is \\("+fac(c)+"\\) for \\(x \\ne "+c+"\\), so the limit is \\(0\\). Two pairs of functions fit the same given information and give different values, so the given limits cannot determine this one (1 mark)";
    dValT="not determined"; dValP="not determined";
  } else if(form==="hg"){
    dTex="\\frac{h(x)}{g(x)}";
    var sInf=H>0?"+\\infty":"-\\infty", sOpp=H>0?"-\\infty":"+\\infty";
    dWhy="the quotient rule cannot be applied, because its hypothesis fails: \\(\\lim_{x \\to "+c+"} g(x) = 0\\). The information does not determine this limit (1 mark). Take \\(h(x) = "+H+"\\) throughout, which fits the given limit. First pair: with \\(g(x) = "+fac(c)+"^2\\), which has limit \\(0\\) at \\(x = "+c+"\\), the quotient \\(\\frac{"+H+"}{"+fac(c)+"^2}\\) tends to \\("+sInf+"\\) from both sides. Second pair: with \\(g(x) = "+fac(c)+"\\), the same quotient tends to \\("+sOpp+"\\) on the left of \\(x = "+c+"\\) and \\("+sInf+"\\) on the right, so the two-sided limit does not exist at all. The same given information allows both behaviours, so the given limits cannot determine this one (1 mark)";
    dValT="not determined"; dValP="not determined";
  } else {
    dTex="\\frac{h(x)}{g(x)}";
    dWhy="the quotient rule applies, and its hypothesis must be checked first: \\(\\lim_{x \\to "+c+"} g(x) = "+M+" \\ne 0\\), so the rule gives \\(\\frac{"+H+"}{"+M+"}\\)"+(frT(H,M)===("\\frac{"+H+"}{"+M+"}")?"":" = \\("+frT(H,M)+"\\)");
    dValT=frT(H,M); dValP=frP(H,M);
  }
  parts.push({label:"d", tex:dTex, valT:dValT, valP:dValP, why:dWhy});
  var prompt="As \\(x \\to "+c+"\\), the limits of three functions are known, but the functions themselves are not given: \\[ \\lim_{x \\to "+c+"} f(x) = 0, \\qquad \\lim_{x \\to "+c+"} g(x) = "+(control?M:0)+", \\qquad \\lim_{x \\to "+c+"} h(x) = "+H+". \\] For each of the following limits, state its value, or state that the given information does not determine it. If a limit is not determined, support your answer by giving two explicit pairs of functions that satisfy the given limits but produce different results for that limit. (a) \\(\\lim_{x \\to "+c+"} "+parts[0].tex+"\\) (b) \\(\\lim_{x \\to "+c+"} "+parts[1].tex+"\\) (c) \\(\\lim_{x \\to "+c+"} "+parts[2].tex+"\\) (d) \\(\\lim_{x \\to "+c+"} "+parts[3].tex+"\\) (4 marks)";
  var sol="(a) Here "+parts[0].why+" (1 mark, including the check of the quotient rule's hypothesis). (b) Here "+parts[1].why+". (c) Here "+parts[2].why+" (1 mark for (b) and (c) together). (d) Here "+parts[3].why+(form==="control"?" (1 mark for the value, and 1 mark for the check of the quotient rule's hypothesis).":".")+" The four limits are <b>(a) \\("+parts[0].valT+"\\), (b) \\("+parts[1].valT+"\\), (c) \\("+parts[2].valT+"\\), (d) "+(form==="control"?"\\("+dValT+"\\)":dValT)+"</b>.";
  var answers=["(a) "+parts[0].valP+", (b) "+parts[1].valP+", (c) "+parts[2].valP+", (d) "+dValP,
               "(a) "+parts[0].valP+" (b) "+parts[1].valP+" (c) "+parts[2].valP+" (d) "+dValP,
               parts[0].valP+", "+parts[1].valP+", "+parts[2].valP+", "+dValP];
  return textq(prompt, answers, sol, {control:control, form:form, c:c, H:H, M:M,
    midTex:[mid[0].tex, mid[1].tex], midVal:[mid[0].val, mid[1].val]});
});

/* CPT flag for this file's placement test entries (Nov 27, 2026),
   set the way the pkFlag is set above. */
BANK.forEach(function(e){if(["cpt-c-limit-abs","cpt-c-limit-conjugate","cpt-c-limit-infinity","cpt-s-limit-abs","cpt-s-limit-conjugate","cpt-s-limit-infinity","cpt-c-continuity-x2","cpt-c-continuity-k","cpt-c-create-discontinuity","cpt-s-continuity-x3","cpt-s-continuity-k"].indexOf(e.id)>=0)e.cpt=true;});

/* ----- bank-u3.js ----- */
// Math 3208 Unit 3 Rational Functions question bank
// CRMARKS: u3-end-behaviour=2
// CRMARKS: u3-hole-or-asymptote=1
// CRMARKS: u3-near-npv=2
// CRMARKS: u3-hole-coordinates=3
// CRMARKS: u3-features-basic=2
// CRMARKS: u3-asymptote-set=3
// CRMARKS: u3-sketch-features=3
// CRMARKS: u3-build-from-features=2
// CRMARKS: u3-inequality-integers=2
// CRMARKS: u3-behaviour-written-cr=5
// CRMARKS: u3-rational-application-cr=5
// CRMARKS: u3-rational-to-spec=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-add-intercept-asymptote-pair=2
// CRMARKS: u3-add-double-factor-classify=2
// BIMODAL: u3-hole-coordinates=a
// BIMODAL: u3-asymptote-set=a
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-add-intercept-asymptote-pair=b
// BIMODAL: u3-add-double-factor-classify=b
// LEVELBASIS: u3-rational-to-spec=construction inverted: building a rational function to a feature specification (a hole, a vertical asymptote, a horizontal asymptote) with each feature justified from the factors; the guide names determining the features of a given function, not constructing one to spec (Route 2 Sketch 3, provenance checked against the 2200 and 3200 guides and approved by Jason, Nov 30, 2026)
/* ================= Unit 3: Rational Functions (MA3208.1.8 to 1.10) =================
   Tranche 1, mid scope. All functions, values and statements are original.
   Helpers are prefixed u3; entries register through E(...). */

/* ---------- u3 helpers ---------- */
function u3Gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a||1; }
function u3FracS(num,den){ /* reduced fraction as LaTeX content (no delimiters); den != 0 */
  if(den<0){ num=-num; den=-den; }
  var g=u3Gcd(num,den); num/=g; den/=g;
  if(den===1) return ""+num;
  return (num<0?"-":"")+"\\frac{"+Math.abs(num)+"}{"+den+"}";
}
function u3FacS(r){ /* factor (x - r) as a string, for a root r */
  if(r===0) return "x";
  return r>0?"(x - "+r+")":"(x + "+(-r)+")";
}
function u3BinS(r){ /* binomial content for a root r: x - r, x + |r|, or x */
  if(r===0) return "x";
  return r>0?"x - "+r:"x + "+(-r);
}
function u3PS(cf){ /* coefficients, highest degree first, to a polynomial string in x */
  var out="", first=true, n=cf.length-1, i, c, p, term, base;
  for(i=0;i<cf.length;i++){ c=cf[i]; p=n-i; if(c===0) continue;
    base=(p===0?"":(p===1?"x":"x^"+p));
    term=(p===0?""+Math.abs(c):(Math.abs(c)===1?base:Math.abs(c)+base));
    if(first){ out=(c<0?"-":"")+term; first=false; }
    else out+=(c<0?" - ":" + ")+term;
  }
  return out===""?"0":out;
}
function u3Cands(key,cands){ /* first 3 candidate strings distinct from the key and each other */
  var out=[], seen={}; seen[key]=1;
  for(var i=0;i<cands.length;i++){ var s=String(cands[i]);
    if(!seen[s]){ seen[s]=1; out.push(s); if(out.length===3) break; } }
  return out;
}
function u3Distinct(n,lo,hi,noZero){ /* n distinct integers in [lo,hi] */
  var out=[], guard=0;
  while(out.length<n && guard++<500){ var v=ri(lo,hi);
    if(noZero && v===0) continue;
    if(out.indexOf(v)<0) out.push(v); }
  return out;
}
function u3SideSt(a,L,R){ /* one-sided behaviour statement at a; L, R are +1 or -1 */
  return "As \\(x \\to "+a+"^-\\), \\(f(x) \\to "+(L>0?"+\\infty":"-\\infty")+"\\); as \\(x \\to "+a+"^+\\), \\(f(x) \\to "+(R>0?"+\\infty":"-\\infty")+"\\)"; 
}
function u3SideDis(a,key){ /* the other three sign-combination statements */
  var combos=[[1,1],[1,-1],[-1,1],[-1,-1]], out=[];
  for(var i=0;i<combos.length;i++){ var s=u3SideSt(a,combos[i][0],combos[i][1]);
    if(s!==key) out.push(s); }
  return out;
}

/* ---------- u3-end-behaviour (1.8, Level 1) ---------- */
E("u3-end-behaviour",3,["1.8"],1,"gen",function(){
  var mode=ri(0,2), a=ri(2,6), d=ri(2,5);
  if(a===d) d=(d===5?4:d+1);
  var b=ri(-6,6), c=ri(-6,6), e=ri(-6,6), g=ri(-6,6);
  var ratio=u3FracS(a,d), inv=u3FracS(d,a);
  var obl="As \\(x \\to \\infty\\), \\(f(x)\\) grows without bound along an oblique asymptote";
  function fin(V){ return "As \\(x \\to \\infty\\), \\(f(x) \\to "+V+"\\), so the graph approaches the line \\(y = "+V+"\\)"; }
  var num, den, key, dis, sol;
  if(mode===0){
    num=u3PS([a,b]); den=u3PS([d,e,g]);
    key=fin("0"); dis=[fin(ratio), fin(inv), obl];
    sol="The numerator has degree \\(1\\) and the denominator has degree \\(2\\). The denominator grows faster, so the values of \\(f(x)\\) shrink toward \\(0\\) as \\(x \\to \\infty\\). The graph approaches the line <b>\\(y = 0\\)</b>.";
  } else if(mode===1){
    num=u3PS([a,b,c]); den=u3PS([d,e,g]);
    key=fin(ratio); dis=[fin("0"), fin(inv), obl];
    sol="The numerator and denominator have the same degree, \\(2\\), so the end behaviour is set by the ratio of the leading coefficients: \\[ \\frac{"+a+"}{"+d+"} = "+ratio+" \\] The graph approaches the line <b>\\(y = "+ratio+"\\)</b>.";
  } else {
    num=u3PS([a,b,c]); den=u3PS([d,e]);
    key=obl; dis=[fin("0"), fin(ratio), fin(inv)];
    sol="The numerator has degree \\(2\\) and the denominator has degree \\(1\\). Since the numerator's degree is exactly one more, there is no horizontal asymptote: the graph follows an <b>oblique asymptote</b> and \\(f(x)\\) grows without bound.";
  }
  return mcq("Which statement describes the end behaviour of the graph of \\(f(x) = \\frac{"+num+"}{"+den+"}\\)?",
    key, dis, sol, {mode:mode});
});

/* ---------- u3-hole-or-asymptote (1.9, Level 1) ---------- */
E("u3-hole-or-asymptote",3,["1.9"],1,"gen",function(){
  var vs=u3Distinct(4,-6,6,false), a=vs[0], b=vs[1], c=vs[2], w=vs[3];
  var hole=Math.random()<0.5, k=pick([1,1,2,3]);
  var denS=u3FacS(a)+u3FacS(c);
  var numS=(k>1?""+k:"")+(hole?u3FacS(a)+u3FacS(b):u3FacS(b)+u3FacS(w));
  var holeOpt="A hole: the factor "+u3FacS(a)+" cancels, so the discontinuity is removable there";
  var asymOpt="A vertical asymptote: the denominator is \\(0\\) at that value while the numerator is not";
  var noneOpt="No break at all: the function is defined and continuous at that value";
  var intOpt="An \\(x\\)-intercept: the graph crosses the horizontal axis at that value, as at every intercept";
  var key, dis, sol;
  if(hole){
    key=holeOpt; dis=[asymOpt, noneOpt, intOpt];
    sol="At \\(x = "+a+"\\), both the numerator and the denominator contain the factor "+u3FacS(a)+". Cancelling that common factor leaves a function that is defined at \\(x = "+a+"\\), so the original graph has a <b>hole</b> there rather than an asymptote.";
  } else {
    var nv=k*(a-b)*(a-w);
    key=asymOpt; dis=[holeOpt, noneOpt, intOpt];
    sol="At \\(x = "+a+"\\), the denominator is \\(0\\), but the numerator is \\("+nv+"\\), which is not zero, and no factor cancels. The function values grow without bound near \\(x = "+a+"\\), so the graph has a <b>vertical asymptote</b> there.";
  }
  return mcq("Consider \\(f(x) = "+FR(numS,denS)+"\\) What does the graph of \\(f\\) have at \\(x = "+a+"\\)?",
    key, dis, sol, {a:a, hole:hole});
});

/* ---------- u3-near-npv (1.8, Level 2) ---------- */
E("u3-near-npv",3,["1.8"],1,"gen",function(){
  var a=ri(-6,6), b;
  do{ b=ri(-6,6); }while(b===a);
  var m=pick([-5,-4,-3,-2,-1,1,2,3,4,5]), p=pick([1,2]);
  var numS=(m===1?"":m===-1?"-":""+m)+u3FacS(b);
  var denS=u3FacS(a)+(p===2?"^2":"");
  var rs=(m>0?1:-1)*((a-b)>0?1:-1);
  var ls=(p===1)?-rs:rs;
  var key=u3SideSt(a,ls,rs), dis=u3SideDis(a,key);
  var sol="Close to \\(x = "+a+"\\), the factor "+u3FacS(b)+" keeps one sign, since \\(x\\) is nowhere near \\("+b+"\\); at \\(x = "+a+"\\) it equals \\("+(a-b)+"\\). "
    +"The denominator factor "+u3FacS(a)+(p===2?" is squared, so it stays positive on both sides":" changes sign at \\(x = "+a+"\\)")+". "
    +"Combining the signs, \\(f(x) \\to "+(ls>0?"+\\infty":"-\\infty")+"\\) from the left and \\(f(x) \\to "+(rs>0?"+\\infty":"-\\infty")+"\\) from the right. "
    +"The behaviour near \\(x = "+a+"\\) is <b>"+"\\(f(x) \\to "+(ls>0?"+\\infty":"-\\infty")+"\\) on the left and \\(f(x) \\to "+(rs>0?"+\\infty":"-\\infty")+"\\) on the right</b>.";
  return mcq("Consider \\(f(x) = "+FR(numS,denS)+"\\) Which statement describes the behaviour of \\(f(x)\\) for values of \\(x\\) near \\(x = "+a+"\\)?",
    key, dis, sol, {a:a, b:b, m:m, p:p});
});

/* ---------- u3-hole-coordinates (1.9, Level 2) ---------- */
E("u3-hole-coordinates",3,["1.9"],2,"gen",function(){
  var vs=u3Distinct(3,-6,6,false), h=vs[0], b=vs[1], c=vs[2];
  var k=pick([1,2,3]);
  var numS=(k>1?""+k:"")+u3FacS(h)+u3FacS(b), denS=u3FacS(h)+u3FacS(c);
  var Ln=k*(h-b), Ld=h-c, L=u3FracS(Ln,Ld);
  function coord(x,y){ return "\\(\\left("+x+", "+y+"\\right)\\)"; }
  var candY=[u3FracS(Ld,Ln), u3FracS(-Ln,Ld), "0", u3FracS(Ln+Ld,Ld), u3FracS(Ln-Ld,Ld), u3FracS(2*Ln,Ld)];
  var dis=u3Cands(L,candY).map(function(y){ return coord(h,y); });
  function subS(x,y){ return y>=0?x+" - "+y:x+" + "+(-y); }
  var sol="The factor "+u3FacS(h)+" is common to the numerator and the denominator, so \\(x = "+h+"\\) is the location of the hole. "
    +"Cancelling it gives \\(f(x) = "+FR((k>1?""+k:"")+u3FacS(b), u3FacS(c))+"\\) for \\(x \\ne "+h+"\\). "
    +"The \\(y\\)-value of the hole is the value of the reduced function at \\(x = "+h+"\\): "
    +"\\[ \\frac{"+(k>1?k+"("+subS(h,b)+")":"("+subS(h,b)+")")+"}{"+subS(h,c)+"} = "+L+" \\] "
    +"The hole is at <b>\\(\\left("+h+", "+L+"\\right)\\)</b>.";
  return mcq("The graph of \\(f(x) = "+FR(numS,denS)+"\\) has a hole at exactly one point. What are the coordinates of the hole?",
    coord(h,L), dis, sol, {h:h, b:b, c:c, k:k});
});

/* ---------- u3-features-basic (1.10, Level 2) ---------- */
E("u3-features-basic",3,["1.10"],1,"gen",function(){
  var mode=ri(0,1);
  var vs=u3Distinct(2,-6,6,true), a=vs[0], b=vs[1];
  var k=pick([1,2,3]);
  var denS=u3FacS(a)+u3FacS(b);
  var numS, key, dis, sol;
  if(mode===0){
    var r;
    do{ r=ri(-6,6); }while(r===0||r===a||r===b);
    numS=(k>1?""+k:"")+u3FacS(r);
    var yS=u3FracS(-k*r, a*b), yFlip=u3FracS(k*r, a*b);
    function st(xi,yi,v1,v2){ return "\\(x\\)-intercept \\("+xi+"\\); \\(y\\)-intercept \\("+yi+"\\); vertical asymptotes \\(x = "+v1+"\\) and \\(x = "+v2+"\\)"; }
    key=st(r,yS,a,b);
    dis=[st(-r,yS,a,b), st(r,yFlip,a,b), st(r,yS,r,b)];
    sol="The \\(x\\)-intercept comes from the numerator: "+u3FacS(r)+" is zero at \\(x = "+r+"\\). "
      +"The \\(y\\)-intercept is \\(f(0)\\): \\[ f(0) = \\frac{"+(k>1?k+"(0 - "+r+")":"(0 - "+r+")")+"}{(0 - "+a+")(0 - "+b+")} = "+yS+" \\] "
      +"The denominator is zero at \\(x = "+a+"\\) and \\(x = "+b+"\\), and neither value makes the numerator zero, so both give vertical asymptotes. "
      +"The features are <b>\\(x\\)-intercept \\("+r+"\\), \\(y\\)-intercept \\("+yS+"\\), asymptotes \\(x = "+a+"\\) and \\(x = "+b+"\\)</b>.";
  } else {
    numS=""+k;
    var yS2=u3FracS(k, a*b), yFlip2=u3FracS(-k, a*b);
    function st0(pre,yi,v1,v2){ return pre+" \\(y\\)-intercept \\("+yi+"\\); vertical asymptotes \\(x = "+v1+"\\) and \\(x = "+v2+"\\)"; }
    key=st0("No \\(x\\)-intercept;", yS2, a, b);
    dis=[st0("\\(x\\)-intercept \\("+a+"\\);", yS2, a, b),
         st0("No \\(x\\)-intercept;", yFlip2, a, b),
         st0("No \\(x\\)-intercept;", yS2, -a, b)];
    sol="The numerator is the constant \\("+k+"\\), which is never zero, so there is <b>no \\(x\\)-intercept</b>. "
      +"The \\(y\\)-intercept is \\(f(0) = \\frac{"+k+"}{"+(a*b)+"}\\), which is \\("+yS2+"\\). "
      +"The denominator is zero at \\(x = "+a+"\\) and \\(x = "+b+"\\), and neither value makes the numerator zero, so both give vertical asymptotes.";
  }
  return mcq("Which list gives the intercepts and vertical asymptotes of \\(f(x) = "+FR(numS,denS)+"\\)?",
    key, dis, sol, {mode:mode, a:a, b:b});
});

/* ---------- u3-asymptote-set (1.10, Level 2) ---------- */
E("u3-asymptote-set",3,["1.10"],2,"gen",function(){
  var mode=ri(0,2), key, dis, sol, fS;
  if(mode===0){
    var vs=u3Distinct(2,-6,6,false), p=vs[0], q=vs[1];
    var A=pick([1,2,3]), B;
    do{ B=ri(-6,6); }while(A*p+B===0||A*q+B===0);
    fS=FR(u3PS([A,B]), u3PS([1,-(p+q),p*q]));
    var va="Vertical asymptotes \\(x = "+p+"\\) and \\(x = "+q+"\\)";
    key=va+"; horizontal asymptote \\(y = 0\\)";
    dis=[va+"; horizontal asymptote \\(y = "+A+"\\)",
         "Vertical asymptote \\(x = "+p+"\\) only; horizontal asymptote \\(y = 0\\)",
         va+"; an oblique asymptote and no horizontal asymptote"];
    sol="The denominator factors as "+u3FacS(p)+u3FacS(q)+", and neither root makes the numerator zero, so both \\(x = "+p+"\\) and \\(x = "+q+"\\) are vertical asymptotes. "
      +"The numerator has degree \\(1\\) and the denominator degree \\(2\\), so \\(f(x) \\to 0\\) at both ends: the horizontal asymptote is <b>\\(y = 0\\)</b>.";
  } else if(mode===1){
    var a2=ri(-6,6), m=pick([-3,-2,-1,1,2,3]), n, r;
    do{ n=ri(-5,5); }while(n===0);
    do{ r=ri(-6,6); }while(r===0);
    var numS2=u3PS([m, n-m*a2, r-n*a2]), denS2=u3BinS(a2), line=u3PS([m,n]);
    fS=FR(numS2, denS2);
    key="Vertical asymptote \\(x = "+a2+"\\); oblique asymptote \\(y = "+line+"\\); no horizontal asymptote";
    dis=["Vertical asymptote \\(x = "+a2+"\\); horizontal asymptote \\(y = "+m+"\\)",
         "Vertical asymptote \\(x = "+a2+"\\); oblique asymptote \\(y = "+u3PS([m,-n])+"\\); no horizontal asymptote",
         "Oblique asymptote \\(y = "+line+"\\); no vertical asymptote"];
    sol="Dividing the numerator by the denominator: \\[ \\frac{"+numS2+"}{"+denS2+"} = "+line+" + \\frac{"+r+"}{"+denS2+"} \\] "
      +"The fraction term shrinks to \\(0\\) as \\(x\\) grows, so the graph follows the oblique asymptote \\(y = "+line+"\\). "
      +"The denominator is zero at \\(x = "+a2+"\\) while the numerator there is \\("+r+"\\), not zero, giving a vertical asymptote. The asymptote set is <b>\\(x = "+a2+"\\) and \\(y = "+line+"\\)</b>.";
  } else {
    var vs2=u3Distinct(2,-6,6,false), p2=vs2[0], q2=vs2[1];
    var A2=pick([2,3,4,5]), B2=ri(-6,6), C2=ri(-6,6), guard=0;
    while((A2*p2*p2+B2*p2+C2===0||A2*q2*q2+B2*q2+C2===0)&&guard++<50) C2+=1;
    fS=FR(u3PS([A2,B2,C2]), u3PS([1,-(p2+q2),p2*q2]));
    var va2="Vertical asymptotes \\(x = "+p2+"\\) and \\(x = "+q2+"\\)";
    key=va2+"; horizontal asymptote \\(y = "+A2+"\\)";
    dis=[va2+"; horizontal asymptote \\(y = 0\\)",
         va2+"; horizontal asymptote \\(y = "+u3FracS(1,A2)+"\\)",
         "Vertical asymptote \\(x = "+p2+"\\) only; horizontal asymptote \\(y = "+A2+"\\)"];
    sol="The denominator factors as "+u3FacS(p2)+u3FacS(q2)+", and neither root makes the numerator zero, so both are vertical asymptotes. "
      +"Numerator and denominator both have degree \\(2\\), so the horizontal asymptote comes from the leading coefficients: \\(y = \\frac{"+A2+"}{1} = "+A2+"\\). "
      +"The asymptote set is <b>\\(x = "+p2+"\\), \\(x = "+q2+"\\) and \\(y = "+A2+"\\)</b>.";
  }
  return mcq("Which statement gives all the asymptotes of \\(f(x) = "+fS+"\\)?",
    key, dis, sol, {mode:mode});
});

/* ---------- u3-sketch-features (1.10, Level 2) ---------- */
E("u3-sketch-features",3,["1.10"],1,"gen",function(){
  var h, a, r, vs, guard=0;
  do{ vs=u3Distinct(3,-6,6,true); h=vs[0]; a=vs[1]; r=vs[2]; }
  while(Math.abs(h-r)===Math.abs(h-a) && guard++<200);
  var fS=FR(u3FacS(h)+u3FacS(r), u3FacS(h)+u3FacS(a));
  var L=u3FracS(h-r, h-a), yS=u3FracS(r, a);
  function full(hx, hy, va, xi, yi){
    return "Domain: all real numbers except \\(x = "+h+"\\) and \\(x = "+a+"\\); hole at \\(\\left("+hx+", "+hy+"\\right)\\); vertical asymptote \\(x = "+va+"\\); \\(x\\)-intercept \\("+xi+"\\); \\(y\\)-intercept \\("+yi+"\\)";
  }
  var key=full(h, L, a, r, yS);
  var dis=[full(a, u3FracS(a-r, a-h), h, r, yS),
           full(h, u3FracS(h-a, h-r), a, r, yS),
           full(h, L, a, r, u3FracS(-r, a))];
  var sol="The non-permissible values are \\(x = "+h+"\\) and \\(x = "+a+"\\), so the domain excludes both. "
    +"The factor "+u3FacS(h)+" cancels, so \\(x = "+h+"\\) is a hole; its height is the reduced function at \\(x = "+h+"\\): \\[ \\frac{("+h+") - ("+r+")}{("+h+") - ("+a+")} = "+L+" \\] "
    +"The factor "+u3FacS(a)+" does not cancel, so \\(x = "+a+"\\) is a vertical asymptote. "
    +"The numerator's other factor gives the \\(x\\)-intercept \\("+r+"\\), and \\(f(0) = "+yS+"\\) is the \\(y\\)-intercept. "
    +"The sketch features are <b>the domain above, a hole at \\(\\left("+h+", "+L+"\\right)\\), asymptote \\(x = "+a+"\\), intercepts \\("+r+"\\) and \\("+yS+"\\)</b>.";
  return mcq("Which feature list would you use to sketch the graph of \\(f(x) = "+fS+"\\)?",
    key, dis, sol, {h:h, a:a, r:r});
});

/* ---------- u3-behaviour-analysis (1.8, 1.9, Level 2) ---------- */
E("u3-behaviour-analysis",3,["1.8","1.9"],2,"gen",function(){
  var vs=u3Distinct(3,-6,6,false), h=vs[0], s=vs[1], a=vs[2];
  var fS=FR(u3FacS(h)+u3FacS(s), u3FacS(h)+u3FacS(a));
  var mode=ri(0,2), key, dis, sol, prompt;
  if(mode===0){
    prompt="Consider \\(f(x) = "+fS+"\\) Which statement correctly describes what happens at each non-permissible value?";
    key="\\(x = "+h+"\\) gives a hole, because its factor cancels; \\(x = "+a+"\\) gives a vertical asymptote, because its factor does not cancel";
    dis=["\\(x = "+a+"\\) gives a hole, because its factor cancels; \\(x = "+h+"\\) gives a vertical asymptote, because its factor does not cancel",
         "Both values give holes, because every value that makes the denominator zero is a removable discontinuity",
         "Both values give vertical asymptotes, because every value that makes the denominator zero is an asymptote"];
    sol="The denominator is zero at \\(x = "+h+"\\) and at \\(x = "+a+"\\). The factor "+u3FacS(h)+" also appears in the numerator and cancels, so \\(x = "+h+"\\) is a <b>hole</b>. "
      +"The factor "+u3FacS(a)+" has no matching factor in the numerator, so \\(x = "+a+"\\) is a <b>vertical asymptote</b>.";
  } else if(mode===1){
    prompt="Consider \\(f(x) = "+fS+"\\) What is \\(\\lim_{x \\to "+h+"} f(x)\\)?";
    var Ln=h-s, Ld=h-a, L=u3FracS(Ln,Ld);
    key="\\("+L+"\\)";
    var candO=["\\("+u3FracS(Ld,Ln)+"\\)", "\\("+u3FracS(-Ln,Ld)+"\\)", "\\(\\text{the limit does not exist}\\)", "\\("+u3FracS(Ln+Ld,Ld)+"\\)"];
    dis=u3Cands(key,candO);
    sol="As \\(x \\to "+h+"\\), the common factor "+u3FacS(h)+" can be cancelled, since the limit looks at values near \\("+h+"\\) rather than at \\("+h+"\\) itself. "
      +"The reduced function at \\(x = "+h+"\\) is \\[ \\frac{("+h+") - ("+s+")}{("+h+") - ("+a+")} = "+L+" \\] "
      +"So the limit exists and equals <b>\\("+L+"\\)</b>, even though \\(f("+h+")\\) is undefined.";
  } else {
    prompt="Consider \\(f(x) = "+fS+"\\) Which statement describes the behaviour of \\(f(x)\\) for values of \\(x\\) near \\(x = "+a+"\\)?";
    var rs=(a-s)>0?1:-1, ls=-rs;
    key=u3SideSt(a,ls,rs);
    dis=u3SideDis(a,key);
    sol="Near \\(x = "+a+"\\), the numerator is close to \\(("+a+" - "+h+")("+a+" - "+s+")\\) and the factor "+u3FacS(h)+" in the denominator is close to \\("+(a-h)+"\\); these combine so that \\(f(x)\\) behaves like \\(\\frac{"+(a-s)+"}{"+u3BinS(a)+"}\\) near \\(x = "+a+"\\). "
      +"So \\(f(x) \\to "+(ls>0?"+\\infty":"-\\infty")+"\\) from the left and \\(f(x) \\to "+(rs>0?"+\\infty":"-\\infty")+"\\) from the right. "
      +"The behaviour near \\(x = "+a+"\\) is <b>"+"\\(f(x) \\to "+(ls>0?"+\\infty":"-\\infty")+"\\) on the left and \\(f(x) \\to "+(rs>0?"+\\infty":"-\\infty")+"\\) on the right</b>.";
  }
  return mcq(prompt, key, dis, sol, {mode:mode, h:h, s:s, a:a});
});

/* ================= authored CR items (Nov 13, 2026) =================
   Replacement Level 2 constructed-response items, commissioned by
   Jason after ruling 46 moved u3-near-npv, u3-features-basic and
   u3-sketch-features to Level 1 and left the Unit 3 exam-eligible
   CR pool at 15 marks whose denominations {3, 3, 2, 3, 2, 2} cannot
   sum to the 14 a single-unit test needs (Unit 3 tests composed at
   24 of 25 marks, flagged short). Each new entry is a varset
   returning textq, as in the CR items of the sibling banks: the
   chained work is shown in the solution and only the final result
   is typed. Neither entry re-covers the read-off work that moved
   down: the first works backwards from stated features to the
   function, the second runs a full sign chart. */

/* ---------- helpers for the authored CR items ---------- */
function u3FracP(num,den){ /* reduced fraction as plain text, for figure labels */
  if(den<0){ num=-num; den=-den; }
  var g=u3Gcd(num,den); num/=g; den/=g;
  return den===1?""+num:num+"/"+den;
}
function u3Par(n){ /* an integer, parenthesized when negative */
  return n<0?"("+n+")":""+n;
}
function u3FeatSVG(o){ /* coordinate plane showing stated features only:
   dashed asymptote lines with their equations, an open circle for a
   hole whose height is given, a filled dot for a given point. No
   curve is drawn, so nothing about the answer is shown. */
  var W=300,H=300,pad=30,xMin=-8,xMax=8,yMin=-8,yMax=8;
  function X(x){ return pad+(x-xMin)/(xMax-xMin)*(W-2*pad); }
  function Y(y){ return H-pad-(y-yMin)/(yMax-yMin)*(H-2*pad); }
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coordinate plane showing the stated features of a rational function">';
  out+='<line x1="'+fmt(X(xMin),1)+'" y1="'+fmt(Y(0),1)+'" x2="'+fmt(X(xMax),1)+'" y2="'+fmt(Y(0),1)+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';
  out+='<line x1="'+fmt(X(0),1)+'" y1="'+fmt(Y(yMin),1)+'" x2="'+fmt(X(0),1)+'" y2="'+fmt(Y(yMax),1)+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';
  out+=_txt(X(xMax)-4,Y(0)-8,"x",12,false,"end");
  out+=_txt(X(0)+6,Y(yMin)+14,"y",12,false);
  out+='<line x1="'+fmt(X(o.va),1)+'" y1="'+fmt(Y(yMin),1)+'" x2="'+fmt(X(o.va),1)+'" y2="'+fmt(Y(yMax),1)+'" stroke="'+FIG_ACC+'" stroke-width="1.6" stroke-dasharray="5 4"/>';
  out+=_txt(X(o.va)+(o.va>=0?-6:6),Y(yMax)+14,"x = "+o.va,12,false,o.va>=0?"end":"start");
  out+='<line x1="'+fmt(X(xMin),1)+'" y1="'+fmt(Y(o.ha),1)+'" x2="'+fmt(X(xMax),1)+'" y2="'+fmt(Y(o.ha),1)+'" stroke="'+FIG_ACC+'" stroke-width="1.6" stroke-dasharray="5 4"/>';
  out+=_txt(X(xMax)-4,Y(o.ha)-6,"y = "+o.ha,12,false,"end");
  if(o.hole){
    out+='<circle cx="'+fmt(X(o.hole.x),1)+'" cy="'+fmt(Y(o.hole.y),1)+'" r="4.5" fill="#ffffff" stroke="'+FIG_INK+'" stroke-width="2"/>';
    out+=_txt(X(o.hole.x)+(o.hole.x>=3?-8:8),Y(o.hole.y)-8,"("+o.hole.x+", "+o.hole.yLabel+")",12,false,o.hole.x>=3?"end":"start");
  }
  if(o.point){
    out+='<circle cx="'+fmt(X(o.point.x),1)+'" cy="'+fmt(Y(o.point.y),1)+'" r="4" fill="'+FIG_ACC+'"/>';
    out+=_txt(X(o.point.x)+(o.point.x>=3?-8:8),Y(o.point.y)-8,"("+o.point.x+", "+o.point.yLabel+")",12,false,o.point.x>=3?"end":"start");
  }
  return out+'</svg>';
}

/* ---------- u3-build-from-features (1.9, 1.10, Level 2, var text, CR 2) ----------
   The features are stated and the function must be built backwards:
   the horizontal asymptote fixes the leading coefficient of the
   reduced form, and the hole's height (or a point on the graph)
   then determines the remaining unknown through a linear solve.
   The typed result is the x-intercept, the unknown the whole
   construction turns on. */
function u3BuildFeat(mode){
  var a=0,h=0,r=0,m=2,gN=0,gD=1,gX=0,tries=0,ok=false;
  while(!ok&&tries++<400){
    var vs=u3Distinct(2,-5,5,true); a=vs[0]; h=vs[1];
    r=ri(-6,6); if(r===a||r===h) continue;
    m=pick([2,3,-2,-3]);
    if(mode==="hole"){
      gN=m*(h-r); gD=h-a;
      if(gN===0||Math.abs(gN)>6*Math.abs(gD)) continue;
    } else {
      gX=ri(-6,6); if(gX===a||gX===h||gX===r) continue;
      gN=m*(gX-r); gD=gX-a;
      if(gN===0||Math.abs(gN)>6*Math.abs(gD)) continue;
    }
    ok=true;
  }
  var given=u3FracS(gN,gD), givenP=u3FracP(gN,gD);
  var mfac=""+m;
  var built=FR(mfac+u3FacS(r)+u3FacS(h), u3FacS(a)+u3FacS(h));
  var stem, sol, fig;
  if(mode==="hole"){
    stem="A rational function \\(f\\) is a quotient of two quadratic polynomials. The graph of \\(f\\) has a hole at \\(\\left("+h+", "+given+"\\right)\\), a vertical asymptote \\(x = "+a+"\\), and a horizontal asymptote \\(y = "+m+"\\). What is the \\(x\\)-intercept of the graph of \\(f\\)?";
    sol="Cancelling the common factor leaves a reduced form \\(g(x) = \\dfrac{A(x - r)}{"+u3FacS(a)+"}\\), where \\(r\\) is the \\(x\\)-intercept. "
      +"The degrees are equal, so the horizontal asymptote is the ratio of the leading coefficients and \\(A = "+m+"\\). "
      +"The height of the hole is the reduced function's value at \\(x = "+h+"\\): \\[ \\frac{"+m+"("+h+" - r)}{"+u3Par(h-a)+"} = "+given+" \\] "
      +"Cross-multiplying gives \\("+m+"("+h+" - r) = "+gN+"\\), so \\("+h+" - r = "+(h-r)+"\\) and \\(r = "+r+"\\). "
      +"The function is \\(f(x) = "+built+"\\). Its numerator is zero at \\(x = "+r+"\\); the other numerator zero, \\(x = "+h+"\\), is the hole, not an intercept. "
      +"The \\(x\\)-intercept is <b>\\("+r+"\\)</b>.";
    fig=u3FeatSVG({va:a, ha:m, hole:{x:h, y:gN/gD, yLabel:givenP}});
    var q1=textq(stem, [""+r, "x = "+r, "("+r+", 0)"], sol, {mode:mode, a:a, h:h, m:m, r:r, gN:gN, gD:gD});
    q1.figure=fig;
    return q1;
  }
  stem="A rational function \\(f\\) is a quotient of two quadratic polynomials. The graph of \\(f\\) has a hole at \\(x = "+h+"\\), a vertical asymptote \\(x = "+a+"\\), a horizontal asymptote \\(y = "+m+"\\), and passes through the point \\(\\left("+gX+", "+given+"\\right)\\). What is the \\(x\\)-intercept of the graph of \\(f\\)?";
  sol="Cancelling the common factor leaves a reduced form \\(g(x) = \\dfrac{A(x - r)}{"+u3FacS(a)+"}\\), where \\(r\\) is the \\(x\\)-intercept. "
    +"The degrees are equal, so the horizontal asymptote is the ratio of the leading coefficients and \\(A = "+m+"\\). "
    +"The given point lies on the reduced function as well, since \\("+gX+"\\) is not the hole: \\[ \\frac{"+m+"("+gX+" - r)}{"+u3Par(gX-a)+"} = "+given+" \\] "
    +"Cross-multiplying gives \\("+m+"("+gX+" - r) = "+gN+"\\), so \\("+gX+" - r = "+(gX-r)+"\\) and \\(r = "+r+"\\). "
    +"The function is \\(f(x) = "+built+"\\). Its numerator is zero at \\(x = "+r+"\\); the other numerator zero, \\(x = "+h+"\\), is the hole, not an intercept. "
    +"The \\(x\\)-intercept is <b>\\("+r+"\\)</b>.";
  fig=u3FeatSVG({va:a, ha:m, point:{x:gX, y:gN/gD, yLabel:givenP}});
  var q2=textq(stem, [""+r, "x = "+r, "("+r+", 0)"], sol, {mode:mode, a:a, h:h, m:m, r:r, gX:gX, gN:gN, gD:gD});
  q2.figure=fig;
  return q2;
}
E("u3-build-from-features",3,["1.9","1.10"],2,"var",varset([
  function(){ return u3BuildFeat("hole"); },
  function(){ return u3BuildFeat("point"); }
]));

/* ---------- u3-inequality-integers (1.10, Level 2, var text, CR 2) ----------
   A rational inequality solved in full: critical values from the
   numerator's zeros and the non-permissible values, a sign chart
   across the four intervals, the solution set, and finally the
   count of integers in the stated range that satisfy it. Only the
   count is typed. */
function u3IneqCount(shape){
  var k=1, sense=0, crits=[], numS="", denS="", tries=0, ok=false, ints=[], regionSign=[0,0,0,0];
  while(!ok&&tries++<400){
    k=pick([1,-1]); sense=ri(0,3);
    var vs=u3Distinct(3,-6,6,false);
    if(shape==="den2"){
      numS=(k===1?"":"-")+u3FacS(vs[0]); denS=u3FacS(vs[1])+u3FacS(vs[2]);
      crits=[{v:vs[0],t:"z"},{v:vs[1],t:"n"},{v:vs[2],t:"n"}];
    } else {
      numS=(k===1?"":"-")+u3FacS(vs[0])+u3FacS(vs[1]); denS=u3FacS(vs[2]);
      crits=[{v:vs[0],t:"z"},{v:vs[1],t:"z"},{v:vs[2],t:"n"}];
    }
    crits.sort(function(p,q){ return p.v-q.v; });
    regionSign=[-k, k, -k, k];
    ints=[];
    for(var n=-8;n<=8;n++){
      var isN=false, isZ=false, ci;
      for(ci=0;ci<3;ci++){ if(crits[ci].v===n){ if(crits[ci].t==="n") isN=true; else isZ=true; } }
      if(isN) continue;
      if(isZ){ if(sense===1||sense===3) ints.push(n); continue; }
      var reg=n<crits[0].v?0:(n<crits[1].v?1:(n<crits[2].v?2:3));
      var pos=regionSign[reg]>0;
      if((sense>=2)===pos) ints.push(n);
    }
    if(ints.length>=2&&ints.length<=15) ok=true;
  }
  var strict=(sense===0||sense===2);
  var senseTex=(sense===0?"<":(sense===1?"\\le":(sense===2?">":"\\ge")));
  function regionOk(i){ return (sense>=2)===(regionSign[i]>0); }
  /* solution set, in interval notation, built from the chart */
  var items=[], i, cur=null;
  function closeCur(){ if(cur){ items.push(cur); cur=null; } }
  for(i=0;i<4;i++){
    if(!regionOk(i)){ closeCur(); continue; }
    var loC=i===0?null:crits[i-1], hiC=i===3?null:crits[i];
    if(cur&&loC&&loC.t==="z"&&!strict){ cur.hiC=hiC; }
    else { closeCur(); cur={loC:loC, hiC:hiC, key:loC?loC.v:-Infinity}; }
  }
  closeCur();
  var setParts=items.map(function(it){
    var l=it.loC?(""+it.loC.v):"-\\infty", lb=(!it.loC)?"(":((it.loC.t==="z"&&!strict)?"[":"(");
    var rr=it.hiC?(""+it.hiC.v):"+\\infty", rb=(!it.hiC)?")":((it.hiC.t==="z"&&!strict)?"]":")");
    return {key:it.key, s:lb+l+", "+rr+rb};
  });
  for(var zi=0;zi<3;zi++){
    if(crits[zi].t!=="z"||strict) continue;
    var covL=zi>0&&regionOk(zi-1), covR=regionOk(zi);
    if(!covL&&!covR) setParts.push({key:crits[zi].v, s:"\\{"+crits[zi].v+"\\}"});
  }
  setParts.sort(function(p,q){ return p.key-q.key; });
  var setStr=setParts.map(function(p){ return p.s; }).join(" \\cup ");
  var zeros=crits.filter(function(c){ return c.t==="z"; }).map(function(c){ return ""+c.v; });
  var npvs=crits.filter(function(c){ return c.t==="n"; }).map(function(c){ return ""+c.v; });
  var c1=crits[0].v, c2=crits[1].v, c3=crits[2].v;
  function sgn(v){ return v>0?"+":"-"; }
  var stem="Let \\(f(x) = "+FR(numS,denS)+"\\). How many integers \\(x\\) with \\(-8 \\le x \\le 8\\) satisfy \\(f(x) "+senseTex+" 0\\)?";
  var sol="The numerator is zero at \\(x = "+zeros.join("\\) and \\(x = ")+"\\), and \\(f\\) is undefined at \\(x = "+npvs.join("\\) and \\(x = ")+"\\). "
    +"These critical values split the number line into four intervals; the sign of \\(f\\) on each interval is "
    +"\\[ \\begin{array}{c|cccc} \\text{interval} & x < "+c1+" & "+c1+" < x < "+c2+" & "+c2+" < x < "+c3+" & x > "+c3+" \\\\ \\hline \\text{sign of } f(x) & "+sgn(regionSign[0])+" & "+sgn(regionSign[1])+" & "+sgn(regionSign[2])+" & "+sgn(regionSign[3])+" \\end{array} \\] "
    +"So \\(f(x) "+senseTex+" 0\\) exactly when \\(x \\in "+setStr+"\\) (the non-permissible values are never included). "
    +"Within \\(-8 \\le x \\le 8\\), the integers in the solution set are \\("+ints.join(", ")+"\\), which is <b>"+ints.length+"</b> integers.";
  return textq(stem, [""+ints.length], sol,
    {shape:shape, k:k, sense:sense, crits:crits, regionSign:regionSign, count:ints.length, ints:ints});
}
E("u3-inequality-integers",3,["1.10"],2,"var",varset([
  function(){ return u3IneqCount("den2"); },
  function(){ return u3IneqCount("num2"); }
]));

/* Bimodal build additions (Nov 19, 2026): two selected-response entries for Unit 3, placed on the thinnest indicators first, 1.10 then 1.9. SME-flagged for the specialist pass. */
E("u3-add-intercept-asymptote-pair",3,["1.10"],2,"gen",function(){
  var cand=null,tries=0;
  while(!cand&&tries++<200){
    var mode=ri(0,1), a=ri(2,6), b=0, c=ri(2,5), d=ri(-6,6), e=ri(-6,6);
    do{b=ri(-6,6);}while(b===0);
    var fS,ha,yi,key,ds,sol;
    if(mode===0){
      if(d===0)continue;
      fS=FR(u3PS([a,b]),u3PS([c,d]));
      ha=u3FracS(a,c); yi=u3FracS(b,d);
      key="Horizontal asymptote \\(y = "+ha+"\\); \\(y\\)-intercept \\("+yi+"\\)";
      ds=["Horizontal asymptote \\(y = "+u3FracS(c,a)+"\\); \\(y\\)-intercept \\("+yi+"\\)",
          "Horizontal asymptote \\(y = "+ha+"\\); \\(y\\)-intercept \\("+u3FracS(d,b)+"\\)",
          "Horizontal asymptote \\(y = "+u3FracS(-a,c)+"\\); \\(y\\)-intercept \\("+u3FracS(-b,d)+"\\)"];
      sol="For a quotient of two linear functions, the horizontal asymptote comes from the ratio of the leading coefficients, and the \\(y\\)-intercept is the value at \\(x = 0\\): \\[ \\begin{aligned} y &= \\frac{"+a+"}{"+c+"} = "+ha+" \\\\ f(0) &= \\frac{"+b+"}{"+d+"} = "+yi+" \\end{aligned} \\] The pair is <b>"+key+"</b>.";
    } else {
      if(e===0)continue;
      fS=FR(u3PS([a,b]),u3PS([c,d,e]));
      ha="0"; yi=u3FracS(b,e);
      key="Horizontal asymptote \\(y = 0\\); \\(y\\)-intercept \\("+yi+"\\)";
      ds=["Horizontal asymptote \\(y = "+u3FracS(a,c)+"\\); \\(y\\)-intercept \\("+yi+"\\)",
          "Horizontal asymptote \\(y = 0\\); \\(y\\)-intercept \\("+u3FracS(e,b)+"\\)",
          "Horizontal asymptote \\(y = 0\\); \\(y\\)-intercept \\("+u3FracS(-b,e)+"\\)"];
      sol="The numerator has degree \\(1\\) and the denominator has degree \\(2\\), so the values shrink toward \\(0\\) at both ends, and the \\(y\\)-intercept is the value at \\(x = 0\\): \\[ \\begin{aligned} y &= 0 \\\\ f(0) &= \\frac{"+b+"}{"+e+"} = "+yi+" \\end{aligned} \\] The pair is <b>"+key+"</b>.";
    }
    if(new Set([key].concat(ds)).size===4)cand=mcq("Which pair gives the horizontal asymptote and the \\(y\\)-intercept of \\(f(x) = "+fS+"\\)?",key,ds,sol,{mode:mode,a:a,b:b,c:c,d:d,e:e});
  }
  if(!cand){
    var fk="Horizontal asymptote \\(y = \\frac{1}{2}\\); \\(y\\)-intercept \\(\\frac{3}{5}\\)";
    cand=mcq("Which pair gives the horizontal asymptote and the \\(y\\)-intercept of \\(f(x) = "+FR("2x + 3","4x + 5")+"\\)?",fk,
      ["Horizontal asymptote \\(y = 2\\); \\(y\\)-intercept \\(\\frac{3}{5}\\)","Horizontal asymptote \\(y = \\frac{1}{2}\\); \\(y\\)-intercept \\(\\frac{5}{3}\\)","Horizontal asymptote \\(y = -\\frac{1}{2}\\); \\(y\\)-intercept \\(-\\frac{3}{5}\\)"],
      "For a quotient of two linear functions, the horizontal asymptote comes from the ratio of the leading coefficients, and the \\(y\\)-intercept is the value at \\(x = 0\\): \\[ \\begin{aligned} y &= \\frac{2}{4} = \\frac{1}{2} \\\\ f(0) &= \\frac{3}{5} \\end{aligned} \\] The pair is <b>"+fk+"</b>.",{mode:0,a:2,b:3,c:4,d:5,e:0});
  }
  return cand;
});
E("u3-add-double-factor-classify",3,["1.9"],2,"gen",function(){
  var vs=u3Distinct(3,-5,5,true), h=vs[0], b=vs[1], c=vs[2], k=pick([1,2,3]);
  var numS=(k>1?""+k:"")+u3FacS(b)+u3FacS(h);
  var denS=u3FacS(h)+"^2"+u3FacS(c);
  var suffix=", after the factors common to the numerator and the denominator are compared at each of the two values in turn";
  function st(t1,t2){return "At \\(x = "+h+"\\) the graph has "+t1+", and at \\(x = "+c+"\\) the graph has "+t2+suffix;}
  var key=st("a vertical asymptote","a vertical asymptote");
  var ds=[st("a hole","a vertical asymptote"),st("a vertical asymptote","a hole"),st("a hole","a hole")];
  var red=FR((k>1?""+k:"")+u3FacS(b), u3FacS(h)+u3FacS(c));
  var sol="Cancel one copy of the common factor and inspect what remains: \\[ \\begin{aligned} f(x) &= "+FR(numS,denS)+" \\\\ &= "+red+", \\quad x \\ne "+h+", "+c+" \\end{aligned} \\] In the reduced form the denominator is still zero at \\(x = "+h+"\\) and at \\(x = "+c+"\\), while the numerator is not zero at either value, so the function values grow without bound near both. The correct statement is <b>"+key+"</b>.";
  return mcq("Consider \\(f(x) = "+FR(numS,denS)+"\\) What does the graph of \\(f\\) have at \\(x = "+h+"\\) and at \\(x = "+c+"\\)?",key,ds,sol,{h:h,b:b,c:c,k:k});
});

/* Phase B tranche, November 20, 2026: two written (constructed
   response) entries that backfill the Math 3208 Unit 3 constructed
   response pool for the compose gate's pooled Units 2+3 paper. The
   earlier removal of u3-behaviour-analysis from the written pool
   left that paper short of its 50 marks; these two 5-mark entries
   close the gap, the first as the genuine written counterpart of
   the behaviour analysis theme and the second as a rational model
   in context. This tranche is SME-flagged for the specialist pass. */

/* ---------- u3-behaviour-written-cr (1.8, 1.9, Level 2, var text, CR 5) ----------
   A rational function whose numerator and denominator share exactly
   one factor, giving a hole, and whose denominator has one further
   non-cancelling factor, giving a vertical asymptote. The written
   work classifies both non-permissible values from the factors,
   states the limit at the hole, and describes the one-sided
   behaviour at the vertical asymptote. */
function u3BehavWrittenQ(h,s,a,k){
  var numS=(k>1?""+k:"")+u3FacS(h)+u3FacS(s), denS=u3FacS(h)+u3FacS(a);
  var fS=FR(numS,denS);
  var Ln=k*(h-s), Ld=h-a, L=u3FracS(Ln,Ld);
  var ln=Ln, ld=Ld; if(ld<0){ ln=-ln; ld=-ld; }
  var g=u3Gcd(ln,ld); ln/=g; ld/=g;
  var Lp=(ld===1?""+ln:ln+"/"+ld);
  var rs=(k*(a-s)>0)?1:-1, ls=-rs;
  var leftW=(ls>0?"+\\infty":"-\\infty"), rightW=(rs>0?"+\\infty":"-\\infty");
  var prompt="Consider \\(f(x) = "+fS+"\\). (a) State both non-permissible values of \\(f\\), and classify each one as a hole or a vertical asymptote. Give the reason for each classification in terms of the factors of the numerator and the denominator. (2 marks) (b) State \\(\\lim_{x \\to "+h+"} f(x)\\). (1 mark) (c) Describe the behaviour of \\(f(x)\\) as \\(x\\) approaches \\("+a+"\\) from the left and as \\(x\\) approaches \\("+a+"\\) from the right. (2 marks)";
  var sol="(a) (2 marks) The denominator is zero at \\(x = "+h+"\\) and at \\(x = "+a+"\\), so these are the two non-permissible values. The factor "+u3FacS(h)+" appears in both the numerator and the denominator and cancels, so \\(x = "+h+"\\) is a hole. The factor "+u3FacS(a)+" appears only in the denominator and does not cancel, so \\(x = "+a+"\\) is a vertical asymptote. One mark is for the hole with its cancelling reason, and one mark is for the vertical asymptote with its non-cancelling reason. "
    +"(b) (1 mark) The limit at the hole is the value of the reduced function there, since the limit depends on the values near \\(x = "+h+"\\) rather than on the value at \\(x = "+h+"\\) itself: \\[ \\begin{aligned} \\lim_{x \\to "+h+"} f(x) &= "+(k>1?"\\frac{"+k+"("+h+" - ("+s+"))}{"+h+" - ("+a+")":"\\frac{"+h+" - ("+s+")}{"+h+" - ("+a+")")+"} \\\\ &= "+L+" \\end{aligned} \\] "
    +"(c) (2 marks) Near \\(x = "+a+"\\), the reduced function \\(f(x) = "+FR((k>1?""+k:"")+u3FacS(s), u3FacS(a))+"\\) has a numerator close to \\("+(k*(a-s))+"\\) while its denominator is close to \\(0\\), so the function values grow without bound. The denominator is negative just to the left of \\(x = "+a+"\\) and positive just to the right, which fixes the two signs. One mark is for each side: \\(f(x) \\to "+leftW+"\\) as \\(x \\to "+a+"^-\\), and \\(f(x) \\to "+rightW+"\\) as \\(x \\to "+a+"^+\\). "
    +"The answers are <b>\\(x = "+h+"\\) is a hole and \\(x = "+a+"\\) is a vertical asymptote; \\(\\lim_{x \\to "+h+"} f(x) = "+L+"\\); as \\(x \\to "+a+"^-\\), \\(f(x) \\to "+leftW+"\\), and as \\(x \\to "+a+"^+\\), \\(f(x) \\to "+rightW+"\\)</b>.";
  var ans="x = "+h+" hole, x = "+a+" vertical asymptote, limit "+Lp+", left "+(ls>0?"+":"-")+"infinity, right "+(rs>0?"+":"-")+"infinity";
  return textq(prompt, [ans], sol, {h:h, s:s, a:a, k:k, limit:Lp, ls:ls, rs:rs});
}
E("u3-behaviour-written-cr",3,["1.8","1.9"],2,"var",varset([
  function(){ return u3BehavWrittenQ(2,-1,5,1); },
  function(){ return u3BehavWrittenQ(-3,1,2,2); },
  function(){ return u3BehavWrittenQ(4,0,-2,1); },
  function(){ return u3BehavWrittenQ(-1,3,-4,1); }
]));

/* ---------- u3-rational-application-cr (1.10, Level 2, var text, CR 5) ----------
   A rational model in context, in three settings: an average cost,
   a concentration under flushing, and an average score. Each variant
   evaluates the model at a given input, solves the rational equation
   for a stated target value, and states and interprets the
   horizontal asymptote. */
E("u3-rational-application-cr",3,["1.10"],2,"var",varset([
  function(){
    var fS=FR(u3PS([15,2400]),"x");
    var prompt="A workshop makes wooden stools. The total cost of making \\(x\\) stools is \\((15x + 2400)\\) dollars, so the average cost per stool, in dollars, is \\(A(x) = "+fS+"\\), where \\(x > 0\\). (a) Find the average cost per stool when \\(100\\) stools are made. (1 mark) (b) How many stools must be made for the average cost per stool to be \\(19\\) dollars? (2 marks) (c) State the horizontal asymptote of the graph of \\(A\\) and interpret it in this context. (2 marks)";
    var sol="(a) (1 mark) Substitute \\(x = 100\\) into the model: \\[ \\begin{aligned} A(100) &= \\frac{15(100) + 2400}{100} \\\\ &= \\frac{3900}{100} \\\\ &= 39 \\end{aligned} \\] The average cost is \\(39\\) dollars per stool. "
      +"(b) (2 marks) Set the average cost equal to \\(19\\) and solve the rational equation. One mark is for clearing the fraction correctly, and one mark is for the correct number of stools: \\[ \\begin{aligned} \\frac{15x + 2400}{x} &= 19 \\\\ 15x + 2400 &= 19x \\\\ 2400 &= 4x \\\\ x &= 600 \\end{aligned} \\] So \\(600\\) stools must be made. "
      +"(c) (2 marks) The numerator and the denominator have the same degree, so the horizontal asymptote is the ratio of the leading coefficients, \\(y = 15\\) (1 mark). In this context, as more and more stools are made, the fixed cost of \\(2400\\) dollars is spread over more stools, so the average cost per stool falls toward \\(15\\) dollars, the cost in materials and labour for each additional stool. The average cost approaches this floor as production grows, but stays above it (1 mark). "
      +"The answers are <b>\\(A(100) = 39\\) dollars per stool, \\(x = 600\\) stools, and the horizontal asymptote \\(y = 15\\)</b>.";
    return textq(prompt, ["a(100) = 39 dollars per stool, x = 600 stools, horizontal asymptote y = 15"], sol, {ctx:"cost", x0:100, val:39, target:19, xt:600, ha:15});
  },
  function(){
    var fS=FR("8t + 120","t + 10");
    var prompt="A tank of nutrient solution is flushed with a weaker solution whose concentration is \\(8\\) milligrams per litre. The concentration in the tank, in milligrams per litre, \\(t\\) hours after flushing begins is \\(C(t) = "+fS+"\\), where \\(t \\ge 0\\). (a) Find the concentration in the tank after \\(10\\) hours. (1 mark) (b) After how many hours will the concentration in the tank be \\(9\\) milligrams per litre? (2 marks) (c) State the horizontal asymptote of the graph of \\(C\\) and interpret it in this context. (2 marks)";
    var sol="(a) (1 mark) Substitute \\(t = 10\\) into the model: \\[ \\begin{aligned} C(10) &= \\frac{8(10) + 120}{10 + 10} \\\\ &= \\frac{200}{20} \\\\ &= 10 \\end{aligned} \\] The concentration is \\(10\\) milligrams per litre. "
      +"(b) (2 marks) Set the concentration equal to \\(9\\) and solve the rational equation. One mark is for clearing the fraction correctly, and one mark is for the correct time: \\[ \\begin{aligned} \\frac{8t + 120}{t + 10} &= 9 \\\\ 8t + 120 &= 9t + 90 \\\\ 30 &= t \\end{aligned} \\] So the concentration reaches \\(9\\) milligrams per litre after \\(30\\) hours. "
      +"(c) (2 marks) The numerator and the denominator have the same degree, so the horizontal asymptote is the ratio of the leading coefficients, \\(y = 8\\) (1 mark). In this context, as flushing continues over a long time, the concentration in the tank falls toward \\(8\\) milligrams per litre, the concentration of the solution flowing in. The concentration approaches this level but stays above it (1 mark). "
      +"The answers are <b>\\(C(10) = 10\\) milligrams per litre, \\(t = 30\\) hours, and the horizontal asymptote \\(y = 8\\)</b>.";
    return textq(prompt, ["c(10) = 10 milligrams per litre, t = 30 hours, horizontal asymptote y = 8"], sol, {ctx:"concentration", x0:10, val:10, target:9, xt:30, ha:8});
  },
  function(){
    var fS=FR(u3PS([90,320]),u3PS([1,4]));
    var prompt="A student has written \\(4\\) quizzes so far, with a total score of \\(320\\). The student scores \\(90\\) on each further quiz. After \\(x\\) further quizzes, the student's average score is \\(A(x) = "+fS+"\\). (a) Find the average score after \\(6\\) further quizzes. (1 mark) (b) How many further quizzes are needed for the average score to reach \\(88\\)? (2 marks) (c) State the horizontal asymptote of the graph of \\(A\\) and interpret it in this context. (2 marks)";
    var sol="(a) (1 mark) Substitute \\(x = 6\\) into the model: \\[ \\begin{aligned} A(6) &= \\frac{90(6) + 320}{6 + 4} \\\\ &= \\frac{860}{10} \\\\ &= 86 \\end{aligned} \\] The average score is \\(86\\). "
      +"(b) (2 marks) Set the average score equal to \\(88\\) and solve the rational equation. One mark is for clearing the fraction correctly, and one mark is for the correct number of quizzes: \\[ \\begin{aligned} \\frac{90x + 320}{x + 4} &= 88 \\\\ 90x + 320 &= 88x + 352 \\\\ 2x &= 32 \\\\ x &= 16 \\end{aligned} \\] So \\(16\\) further quizzes are needed. "
      +"(c) (2 marks) The numerator and the denominator have the same degree, so the horizontal asymptote is the ratio of the leading coefficients, \\(y = 90\\) (1 mark). In this context, as the student writes more and more quizzes, the average score rises toward \\(90\\), the score earned on each new quiz. The average approaches \\(90\\) but stays below it, since the earlier lower scores always count in the total (1 mark). "
      +"The answers are <b>\\(A(6) = 86\\), \\(x = 16\\) further quizzes, and the horizontal asymptote \\(y = 90\\)</b>.";
    return textq(prompt, ["a(6) = 86, x = 16 further quizzes, horizontal asymptote y = 90"], sol, {ctx:"average score", x0:6, val:86, target:88, xt:16, ha:90});
  }
]));

/* Route 2 extension build, December 1, 2026 (Math 3208 Sketch 3,
   "Build the rational function to spec", approved by Jason on
   November 30, 2026 after the provenance check recorded in the plan):
   the student constructs a rational function meeting a stated
   specification (a hole at one value, a vertical asymptote at
   another, a stated horizontal asymptote) and justifies each feature
   from the factors. In zero deals the horizontal asymptote is y = 0,
   engineered by the denominator's higher degree; in ratio deals it
   is y = k with k non-zero, engineered by equal degrees with leading
   coefficient ratio k. The hole and asymptote values are always
   distinct. */
E("u3-rational-to-spec",3,["1.8","1.9","1.10"],3,"gen",function(){
  var h0=0, v=0, tries=0;
  do{ h0=ri(-4,4); v=ri(-4,4); tries++; }while(h0===v&&tries<50);
  var form=Math.random()<0.6?"zero":"ratio";
  var k=0, r=null, numT="", denT="", numP="", denP="", haWhy="";
  if(form==="zero"){
    numT=u3FacS(h0); denT=u3FacS(h0)+u3FacS(v);
    numP=u3FacS(h0); denP=u3FacS(h0)+u3FacS(v);
    haWhy="The numerator has degree \\(1\\) and the denominator degree \\(2\\), so for large \\(|x|\\) the function behaves like a constant over \\(x\\) and approaches \\(0\\): the horizontal asymptote is \\(y = 0\\) (1 mark)";
  } else {
    k=pick([2,3,-2,-3]); tries=0;
    do{ r=ri(-4,4); tries++; }while((r===h0||r===v)&&tries<50);
    var lead=(k===-1?"-":""+k);
    numT=lead+u3FacS(h0)+u3FacS(r); denT=u3FacS(h0)+u3FacS(v);
    numP=lead+u3FacS(h0)+u3FacS(r); denP=u3FacS(h0)+u3FacS(v);
    haWhy="The numerator and the denominator have the same degree, \\(2\\), and the ratio of their leading coefficients is \\(\\frac{"+k+"}{1} = "+k+"\\), so the horizontal asymptote is \\(y = "+k+"\\) (1 mark)";
  }
  var fT="\\frac{"+numT+"}{"+denT+"}";
  var prompt="Write a rational function \\(f(x)\\) that has a hole at \\(x = "+h0+"\\), a vertical asymptote at \\(x = "+v+"\\), and the horizontal asymptote \\(y = "+(form==="zero"?0:k)+"\\). Justify each of the three features from the factors of your function. (4 marks)";
  var sol="One such function is \\[ f(x) = "+fT+" \\] (the function meeting the specification is not unique). The factor \\("+u3BinS(h0)+"\\) appears in both the numerator and the denominator, so it cancels for \\(x \\ne "+h0+"\\), leaving a removable discontinuity: a hole at \\(x = "+h0+"\\) (1 mark). After that cancellation the factor \\("+u3BinS(v)+"\\) remains in the denominator and is not a factor of the numerator, so the function is undefined at \\(x = "+v+"\\) and grows without bound near it: a vertical asymptote at \\(x = "+v+"\\) (1 mark). "+haWhy+". With all three features verified against the construction (1 mark), the function is <b>\\(f(x) = "+fT+"\\)</b>.";
  var answers=["f(x) = ("+numP+")/("+denP+")","f(x) = "+numP+"/"+denP];
  return textq(prompt, answers, sol, {form:form, h0:h0, v:v, k:k, r:r, num:numT, den:denT});
});

/* ----- bank-u4.js ----- */
// Math 3208 Unit 4 Derivatives question bank
// CRMARKS: u4-average-rate=1
// CRMARKS: u4-instantaneous-concept=1
// CRMARKS: u4-definition-point=2
// CRMARKS: u4-first-principles=2
// CRMARKS: u4-basic-derivatives=2
// CRMARKS: u4-product-quotient=3
// CRMARKS: u4-higher-derivatives=2
// CRMARKS: u4-chain-rule=2
// CRMARKS: u4-tangent-normal=2
// CRMARKS: u4-motion=2
// CRMARKS: u4-implicit-second=3
// CRMARKS: u4-tangent-parameter=3
// CRMARKS: u4-chain-values=2
// CRMARKS: u4-average-rate-context=1
// CRMARKS: u4-definition-h-form=2
// CRMARKS: u4-tangent-point-slope=2
// CRMARKS: u4-derivative-zero-points=1
// CRMARKS: u4-derivative-extremum-x=2
// CRMARKS: u4-basic-derivatives-value=1
// CRMARKS: u4-implicit-second-hyperbola=3
// CRMARKS: u4-differentiable-params=3
// CRMARKS: u4-abs-value-claim=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u4-secant-tangent=2
// CRMARKS: u4-notation=2
// CRMARKS: u4-first-principles-pick=2
// CRMARKS: u4-differentiability-why=2
// CRMARKS: u4-derivative-graph-features=2
// CRMARKS: u4-sketch-from-derivative=3
// CRMARKS: u4-average-rate-secant-slope=2
// CRMARKS: u4-instantaneous-estimate=2
// CRMARKS: u4-instantaneous-meaning=2
// CRMARKS: u4-definition-identify=2
// CRMARKS: u4-first-principles-setup=2
// CRMARKS: u4-notation-convert=2
// CRMARKS: u4-differentiable-values=2
// CRMARKS: u4-quotient-rule-setup=2
// CRMARKS: u4-derivative-roots-form=2
// CRMARKS: u4-higher-derivative-expression=2
// CRMARKS: u4-chain-rule-power-fraction=2
// CRMARKS: u4-implicit-expression=3
// CRMARKS: u4-differentiability-point=2
// CRMARKS: u4-product-rule-derive=2
// CRMARKS: u4-motion-direction=2
// BIMODAL: u4-tangent-normal=b
// BIMODAL: u4-product-quotient=b
// BIMODAL: u4-first-principles=b
// BIMODAL: u4-chain-rule=b
// BIMODAL: u4-basic-derivatives=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u4-secant-tangent=b
// BIMODAL: u4-notation=b
// BIMODAL: u4-first-principles-pick=b
// BIMODAL: u4-differentiability-why=b
// BIMODAL: u4-derivative-graph-features=b
// BIMODAL: u4-sketch-from-derivative=b
// BIMODAL: u4-average-rate-secant-slope=a
// BIMODAL: u4-instantaneous-estimate=a
// BIMODAL: u4-instantaneous-meaning=b
// BIMODAL: u4-definition-identify=b
// BIMODAL: u4-first-principles-setup=b
// BIMODAL: u4-notation-convert=a
// BIMODAL: u4-differentiable-values=b
// BIMODAL: u4-quotient-rule-setup=b
// BIMODAL: u4-derivative-roots-form=b
// BIMODAL: u4-higher-derivative-expression=b
// BIMODAL: u4-chain-rule-power-fraction=b
// BIMODAL: u4-implicit-expression=b
// BIMODAL: u4-differentiability-point=b
// BIMODAL: u4-product-rule-derive=b
// BIMODAL: u4-motion-direction=a
/* Math 3208 Review, Unit 4 (Derivatives), tranche 1 entries.
   Format per brief-common.md. Fractions are written as literal \frac strings
   (this chassis does not define an FR helper). */

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u4-sketch-from-derivative=sign-chart translation of f' into monotonicity and extrema; the taught reading
// LEVELBASIS: u4-implicit=implicit differentiation at a point; the performance indicator 3.18 names
// LEVELBASIS: u4-implicit-second=second derivative by implicit differentiation; the performance indicator 3.20 names
// LEVELBASIS: u4-tangent-parameter=tangency parameter from the two taught conditions, slope match and shared point
// LEVELBASIS: u4-chain-values=chain rule on tabulated values; one taught move
// LEVELBASIS: u4-derivative-extremum-x=sign test on a factored derivative; the taught reading
// LEVELBASIS: u4-implicit-expression=implicit differentiation in expression form; the performance indicator 3.18 names
// LEVELBASIS: u4-implicit-second-hyperbola=second derivative by implicit differentiation; the performance indicator 3.20 names
// LEVELBASIS: u4-differentiable-params=the two taught differentiability conditions, continuity and derivative match, solved together for the parameters against a claim; Jason's ruling, Nov 30, 2026: fine at Level 2, since the displayed unknowns hand the student the checklist in order
// LEVELBASIS: u4-abs-value-claim=settling a universal claim about |f| at a zero of f, by a counterexample, a confirming case and the deciding condition; it holds at Level 3 because the deciding condition, that |f| is differentiable at a zero a of f exactly when f'(a) = 0, is not taught (Jason's condition on approval, Nov 30, 2026)
E("u4-secant-tangent",4,["3.1"],1,"var",varset([
  function(){return mcq("Which statement best describes a secant line to the graph of \\( y = f(x) \\)?",
    "It is a line through two points on the graph, and its slope is the average rate of change between them",
    ["It is a line through one point on the graph, and its slope is the instantaneous rate of change there",
     "It is a line through one point on the graph, perpendicular to the curve's tangent line at that point",
     "It is a line through two points on the graph, and its slope is the instantaneous rate of change there"],
    "A secant line joins two points on the graph of the function. Its slope is the change in the function values divided by the change in \\( x \\), which is the average rate of change between the two points. A line through a single point carrying the curve's own slope there is a tangent line. The secant line is <b>the line through two points on the graph, whose slope is the average rate of change between them</b>.",{});},
  function(){return mcq("Which statement best describes the tangent line to the graph of \\( y = f(x) \\) at \\( x = a \\)?",
    "It touches the graph at \\( (a, f(a)) \\) and has slope equal to the derivative of \\( f \\) at \\( a \\)",
    ["It joins \\( (a, f(a)) \\) to a second point on the graph and has slope equal to an average rate of change",
     "It touches the graph at \\( (a, f(a)) \\) and runs perpendicular to the secant line through that point",
     "It crosses the graph at two points and has slope equal to the derivative of \\( f \\) at \\( a \\)"],
    "The tangent line touches the graph at the single point \\( (a, f(a)) \\) and points in the direction of the curve there, so its slope is the instantaneous rate of change \\( f'(a) \\). A line joining two points of the graph is a secant line. The tangent line is <b>the line touching the graph at \\( (a, f(a)) \\) with slope \\( f'(a) \\)</b>.",{});},
  function(){return mcq("The slope of the secant line through \\( (a, f(a)) \\) and \\( (a + h, f(a + h)) \\) is",
    "\\( \\frac{f(a + h) - f(a)}{h} \\)",
    ["\\( \\frac{f(a + h) - f(a)}{a} \\)",
     "\\( \\frac{f(h) - f(a)}{h} \\)",
     "\\( \\frac{f(a) - f(a + h)}{h} \\)"],
    "Slope is rise over run. The rise is the change in function values, \\( f(a + h) - f(a) \\), and the run is the change in \\( x \\), from \\( a \\) to \\( a + h \\), which is \\( h \\). The slope of the secant line is <b>\\( \\frac{f(a + h) - f(a)}{h} \\)</b>.",{});},
  function(){return mcq("As \\( h \\) shrinks toward 0, the secant lines through \\( (a, f(a)) \\) and \\( (a + h, f(a + h)) \\) approach",
    "the tangent line at \\( x = a \\), whose slope is \\( f'(a) \\)",
    ["the normal line at \\( x = a \\), whose slope is \\( -\\frac{1}{f'(a)} \\)",
     "a vertical line, whose slope is undefined",
     "a horizontal line through \\( (a, f(a)) \\), whose slope is 0"],
    "As \\( h \\) shrinks, the second point slides along the graph toward \\( (a, f(a)) \\) and the secant lines settle onto the line that just touches the curve there. That limiting line is the tangent line, and its slope is the derivative. The secants approach <b>the tangent line at \\( x = a \\), whose slope is \\( f'(a) \\)</b>.",{});}
]));

E("u4-average-rate",4,["3.2"],1,"gen",function(){
  function P(cs,vn){if(vn===undefined)vn="x";var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?vn:vn+"^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  function par(v){return v<0?"("+v+")":""+v;}
  var mode=ri(0,3), p=ri(0,3), span=ri(1,4), q=p+span, a, b, c0, F, fp, fq, avg, prompt, unit;
  if(mode===0){ a=pick([-3,-2,-1,1,2,3,4]); b=ri(-6,9); c0=ri(-8,8); F="f";
    fp=a*p*p+b*p+c0; fq=a*q*q+b*q+c0; avg=a*(p+q)+b; unit="";
    prompt="For \\( f(x) = "+P([a,b,c0])+" \\), find the average rate of change of \\( f \\) over the interval \\( ["+p+", "+q+"] \\).";
  } else if(mode===1){ a=pick([1,2,3]); b=ri(0,8); c0=0; F="s";
    fp=a*p*p+b*p; fq=a*q*q+b*q; avg=a*(p+q)+b; unit=" metres per second";
    prompt="A particle moves along a line with position \\( s(t) = "+P([a,b,0],"t")+" \\) metres after \\( t \\) seconds. Find its average velocity, in metres per second, over the time interval \\( ["+p+", "+q+"] \\).";
  } else if(mode===2){ a=pick([1,2]); b=ri(7,13); c0=ri(2,10); F="T"; p=ri(0,2); span=ri(1,3); q=p+span;
    fp=-a*p*p+b*p+c0; fq=-a*q*q+b*q+c0; avg=-a*(p+q)+b; unit=" degrees Celsius per hour";
    prompt="The temperature on a spring day is modelled by \\( T(t) = "+P([-a,b,c0],"t")+" \\) degrees Celsius, where \\( t \\) is the number of hours after 8:00 AM. Find the average rate of change of the temperature, in degrees Celsius per hour, from \\( t = "+p+" \\) to \\( t = "+q+" \\).";
  } else { a=pick([1,2,3]); b=ri(2,9); c0=ri(25,80); F="P";
    fp=a*p*p+b*p+c0; fq=a*q*q+b*q+c0; avg=a*(p+q)+b; unit=" thousand people per year";
    prompt="A town's population is modelled by \\( P(t) = "+P([a,b,c0],"t")+" \\), where \\( P \\) is in thousands of people and \\( t \\) is the number of years since 2020. Find the average rate of change of the population, in thousands of people per year, between \\( t = "+p+" \\) and \\( t = "+q+" \\).";
  }
  var sol="The average rate of change is the total change in the function divided by the change in the input. \\[ \\begin{aligned} \\frac{"+F+"("+q+") - "+F+"("+p+")}{"+q+" - "+p+"} &= \\frac{"+par(fq)+" - "+par(fp)+"}{"+span+"} \\\\ &= "+avg+" \\end{aligned} \\] The average rate of change is <b>"+avg+unit+"</b>.";
  return numq(prompt, avg, 0.011, sol, {mode:mode});
});

function balDp(keyStr,ds){
  function dpOf(s){var m=/^-?\d+(?:\.(\d+))?$/.exec(s);if(!m)return null;return m[1]?m[1].length:0;}
  function padTo(s,dp){var cur=dpOf(s);if(cur===null||dp<=cur)return s;if(s.indexOf(".")<0)return s+"."+Array(dp+1).join("0");return s+Array(dp-cur+1).join("0");}
  var all=[keyStr].concat(ds),dps=all.map(dpOf);
  if(dps.some(function(d){return d===null;}))return ds;
  function ok(list){var c={};list.forEach(function(d){c[d]=(c[d]||0)+1;});return Object.keys(c).every(function(k){return c[k]!==1;});}
  if(ok(dps))return ds;
  var cap=Math.max.apply(null,dps)+2,best=null,bestCost=1e9;
  for(var a=dps[1];a<=cap;a++)for(var b=dps[2];b<=cap;b++)for(var c2=dps[3];c2<=cap;c2++){
    var cand=[dps[0],a,b,c2];
    if(!ok(cand))continue;
    var cost=(a-dps[1])+(b-dps[2])+(c2-dps[3]);
    if(cost<bestCost){bestCost=cost;best=[a,b,c2];}
  }
  if(!best)return ds;
  return ds.map(function(s,i){return padTo(s,best[i]);});
}


E("u4-instantaneous-concept",4,["3.3"],1,"gen",function(){
  var hs=pick([[1,0.1,0.01],[1,0.5,0.25],[2,1,0.5],[0.5,0.25,0.05]]);
  var a=ri(1,6), c=pick([-3,-2,-1,0,1,2,3,4]), L=2*a+c, formula=Math.random()<0.5;
  var vals=hs.map(function(h){return fmt(L+h);});
  var fstr = c===0 ? "x^2" : (c>0 ? "x^2 + "+c+"x" : "x^2 - "+(-c)+"x");
  var prompt;
  if(formula){
    prompt="For \\( f(x) = "+fstr+" \\), the average rates of change over \\( ["+a+", "+a+" + h] \\) when \\( h = "+hs[0]+" \\), \\( h = "+hs[1]+" \\), and \\( h = "+hs[2]+" \\) are "+vals[0]+", "+vals[1]+", and "+vals[2]+", respectively. What is the instantaneous rate of change of \\( f \\) at \\( x = "+a+" \\)?";
  } else {
    prompt="Average rates of change of a function \\( g \\) over intervals that start at \\( x = "+a+" \\) are computed for shrinking widths \\( h \\). When \\( h = "+hs[0]+" \\) the average rate is "+vals[0]+"; when \\( h = "+hs[1]+" \\) it is "+vals[1]+"; when \\( h = "+hs[2]+" \\) it is "+vals[2]+". What is the instantaneous rate of change of \\( g \\) at \\( x = "+a+" \\)?";
  }
  var sol="As the interval shrinks, the average rates of change settle closer and closer to one value: "+vals[0]+", then "+vals[1]+", then "+vals[2]+", closing in on "+L+". The instantaneous rate of change is that limiting value of the average rates. The instantaneous rate of change is <b>"+L+"</b>.";
  return mcq(prompt, ""+L, balDp(""+L,[""+fmt(L+hs[2]), ""+fmt(L+hs[0]), ""+(L-1)]), sol, {});
});

E("u4-notation",4,["3.7"],1,"var",varset([
  function(){return mcq("Which expression represents the derivative of \\( y \\) with respect to \\( x \\)?",
    "\\( \\frac{dy}{dx} \\)",
    ["\\( \\frac{\\Delta y}{\\Delta x} \\)","\\( \\frac{dx}{dy} \\)","\\( \\frac{y}{x} \\)"],
    "The symbol \\( \\frac{dy}{dx} \\) is Leibniz notation for the derivative of \\( y \\) with respect to \\( x \\). The expression \\( \\frac{\\Delta y}{\\Delta x} \\) is an average rate of change, a difference quotient before any limit is taken, and \\( \\frac{dx}{dy} \\) reverses the roles of the variables. The derivative is <b>\\( \\frac{dy}{dx} \\)</b>.",{});},
  function(){return mcq("For \\( f(x) = x^3 - 2x \\), the symbol \\( f'(2) \\) represents",
    "the value of the derivative of \\( f \\) when \\( x = 2 \\)",
    ["the value of the function \\( f \\) when \\( x = 2 \\), which is 4",
     "the second derivative of \\( f \\) when \\( x = 2 \\)",
     "the value of the derivative of \\( f \\) when \\( x = 2 \\), which is 4"],
    "The prime marks the derivative function, and the 2 is the input at which that derivative is evaluated: \\( f'(x) = 3x^2 - 2 \\), so \\( f'(2) = 10 \\). The value 4 is \\( f(2) \\), the function's own value, not its derivative. The symbol represents <b>the value of the derivative of \\( f \\) when \\( x = 2 \\)</b>.",{});},
  function(){return mcq("Which notation means the same as \\( \\frac{d}{dx}\\left[ g(x) \\right] \\)?",
    "\\( g'(x) \\)",
    ["\\( \\frac{dx}{dg} \\)","\\( g^{-1}(x) \\)","\\( \\frac{\\Delta g}{\\Delta x} \\)"],
    "The operator \\( \\frac{d}{dx} \\) says: take the derivative with respect to \\( x \\). Applied to \\( g(x) \\), the result is written in prime notation as \\( g'(x) \\). The symbol \\( g^{-1}(x) \\) is the inverse function, and \\( \\frac{\\Delta g}{\\Delta x} \\) is an average rate of change. The equivalent notation is <b>\\( g'(x) \\)</b>.",{});},
  function(){return mcq("A position function is given by \\( s(t) \\). Which expression gives the velocity at time \\( t \\)?",
    "\\( s'(t) \\)",
    ["\\( \\frac{s(t)}{t} \\)","\\( s(t + 1) - s(t) \\)","\\( \\frac{\\Delta s}{\\Delta t} \\)"],
    "Velocity is the instantaneous rate of change of position, which is the derivative \\( s'(t) \\). The expressions \\( \\frac{s(t)}{t} \\) and \\( \\frac{\\Delta s}{\\Delta t} \\) are average rates of change, and \\( s(t + 1) - s(t) \\) is a change in position over one unit of time. The velocity is <b>\\( s'(t) \\)</b>.",{});}
]));

E("u4-definition-point",4,["3.4"],2,"gen",function(){
  function sgt(v){return v>=0 ? "+ "+v : "- "+(-v);}
  if(Math.random()<0.55){
    var a=pick([-3,-2,2,3,4]), b=ri(-7,7), c0=ri(-6,6), p=ri(-3,4), ans=2*a*p+b;
    var xs = p>=0 ? "x - "+p : "x + "+(-p);
    var xp = p>=0 ? "x + "+p : "x - "+(-p);
    function P2(cs){var n=cs.length-1,parts=[],i,c,pp,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;pp=n-i;if(pp===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(pp===1?"x":"x^{"+pp+"}");parts.push({neg:c<0,term:t});}
      if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
    var prompt="Use the limit definition to find \\( f'("+p+") \\) for \\( f(x) = "+P2([a,b,c0])+" \\).";
    var sol="Apply the definition of the derivative at a point and simplify before taking the limit. \\[ \\begin{aligned} f'("+p+") &= \\lim_{x \\to "+p+"} \\frac{f(x) - f("+p+")}{"+xs+"} \\\\ &= \\lim_{x \\to "+p+"} \\frac{"+a+"\\left(x^2 - "+(p*p)+"\\right) "+sgt(b)+" \\left("+xs+"\\right)}{"+xs+"} \\\\ &= \\lim_{x \\to "+p+"} \\left( "+a+"\\left("+xp+"\\right) "+sgt(b)+" \\right) \\\\ &= "+a+"\\left("+(2*p)+"\\right) "+sgt(b)+" = "+ans+" \\end{aligned} \\] The derivative at the point is <b>"+ans+"</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"quad"});
  }
  var s=pick([2,3,4,5,6,10]), c=ri(-4,9), a0=s*s-c, guard=0;
  while((a0<1||a0>45)&&guard<40){ c=ri(-4,9); a0=s*s-c; guard++; }
  var rad = c===0 ? "x" : (c>0 ? "x + "+c : "x - "+(-c));
  var ansR=1/(2*s);
  var promptR="Use the limit definition to find \\( f'("+a0+") \\) for \\( f(x) = \\sqrt{"+rad+"} \\).";
  var solR="Apply the \\( h \\) form of the definition and multiply by the conjugate to remove the square roots from the numerator. \\[ \\begin{aligned} f'("+a0+") &= \\lim_{h \\to 0} \\frac{\\sqrt{"+(s*s)+" + h} - "+s+"}{h} \\\\ &= \\lim_{h \\to 0} \\frac{h}{h\\left( \\sqrt{"+(s*s)+" + h} + "+s+" \\right)} \\\\ &= \\frac{1}{"+s+" + "+s+"} = "+fmt(ansR)+" \\end{aligned} \\] The derivative at the point is <b>"+fmt(ansR)+"</b>.";
  return numq(promptR, ansR, 0.011, solR, {mode:"root"});
});

E("u4-first-principles",4,["3.6"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  function T(v,base){var av=Math.abs(v);if(base==="")return ""+av;return av===1?base:av+base;}
  function J(v,base,first){if(v===0)return "";var cf=T(v,base);if(first)return (v<0?"-":"")+cf;return (v<0?" - ":" + ")+cf;}
  if(Math.random()<0.6){
    var a=pick([-3,-2,2,3,4]), b=pick([-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8]), c0=ri(-9,9);
    var prompt="Using the limit definition, find \\( f'(x) \\) for \\( f(x) = "+P([a,b,c0])+" \\).";
    var num = J(a,"(x + h)^2",true)+J(b,"(x + h)",false)+J(c0,"",false);
    var num0 = J(a,"x^2",true)+J(b,"x",false)+J(c0,"",false);
    var exp1 = J(2*a,"xh",true)+J(a,"h^2",false)+J(b,"h",false);
    var exp2 = J(2*a,"x",true)+J(a,"h",false)+J(b,"",false);
    var sol="Substitute into the limit definition, expand, and cancel the factor \\( h \\) before letting \\( h \\to 0 \\). \\[ \\begin{aligned} f'(x) &= \\lim_{h \\to 0} \\frac{"+num+" - \\left( "+num0+" \\right)}{h} \\\\ &= \\lim_{h \\to 0} \\frac{"+exp1+"}{h} \\\\ &= \\lim_{h \\to 0} \\left( "+exp2+" \\right) \\\\ &= "+P([2*a,b])+" \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+P([2*a,b])+" \\)</b>.";
    return mcq(prompt, "\\( "+P([2*a,b])+" \\)", ["\\( "+P([a,b])+" \\)","\\( "+P([2*a,-b])+" \\)","\\( "+P([2*a,0])+" \\)"], sol, {mode:"quad"});
  }
  var b2=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]), c2=ri(-9,9);
  var prompt2="Using the limit definition, find \\( f'(x) \\) for \\( f(x) = "+P([1,0,b2,c2])+" \\).";
  var expn = "3x^2h + 3xh^2 + h^3"+J(b2,"h",false);
  var exps = "3x^2 + 3xh + h^2"+J(b2,"",false);
  var sol2="Substitute into the limit definition. The cube expands as \\( (x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3 \\); cancel \\( h \\) and let \\( h \\to 0 \\). \\[ \\begin{aligned} f'(x) &= \\lim_{h \\to 0} \\frac{"+expn+"}{h} \\\\ &= \\lim_{h \\to 0} \\left( "+exps+" \\right) \\\\ &= "+P([3,0,b2])+" \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+P([3,0,b2])+" \\)</b>.";
  return mcq(prompt2, "\\( "+P([3,0,b2])+" \\)", ["\\( "+P([3,0,-b2])+" \\)","\\( "+P([1,0,b2])+" \\)","\\( "+P([3,b2,0])+" \\)"], sol2, {mode:"cubic"});
});

E("u4-first-principles-pick",4,["3.6"],2,"var",varset([
  function(){return mcq("A student starts a first-principles calculation for \\( f(x) = x^2 + 3x \\): \\[ f'(x) = \\lim_{h \\to 0} \\frac{(x + h)^2 + 3(x + h) - (x^2 + 3x)}{h} \\] Which continuation and result are correct?",
    "Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + h^2 + 3h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 2x + 3 \\)",
    ["Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + h^2 + 3xh}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 5x \\)",
     "Setting \\( h = 0 \\) at the start makes the numerator and denominator both 0, so the derivative does not exist",
     "Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + h^2}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 2x \\)"],
    "Expanding, \\( (x + h)^2 + 3(x + h) - (x^2 + 3x) = 2xh + h^2 + 3h \\). Every term carries a factor of \\( h \\); cancelling it and letting \\( h \\to 0 \\) leaves \\( 2x + 3 \\). The correct continuation gives <b>\\( f'(x) = 2x + 3 \\)</b>.",{});},
  function(){return mcq("A student starts a first-principles calculation for \\( f(x) = 2x^2 - x \\): \\[ f'(x) = \\lim_{h \\to 0} \\frac{2(x + h)^2 - (x + h) - (2x^2 - x)}{h} \\] Which continuation and result are correct?",
    "Expanding gives \\( \\lim_{h \\to 0} \\frac{4xh + 2h^2 - h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 4x - 1 \\)",
    ["Expanding gives \\( \\lim_{h \\to 0} \\frac{4xh + 2h^2 + h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 4x + 1 \\)",
     "Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + 2h^2 - h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 2x - 1 \\)",
     "Setting \\( h = 0 \\) at the start makes the numerator and denominator both 0, so the derivative does not exist"],
    "Expanding, \\( 2(x + h)^2 - (x + h) - (2x^2 - x) = 4xh + 2h^2 - h \\). Cancelling the common factor \\( h \\) and letting \\( h \\to 0 \\) leaves \\( 4x - 1 \\). The correct continuation gives <b>\\( f'(x) = 4x - 1 \\)</b>.",{});},
  function(){return mcq("A student starts a first-principles calculation for \\( f(x) = x^2 - 5x + 2 \\): \\[ f'(x) = \\lim_{h \\to 0} \\frac{(x + h)^2 - 5(x + h) + 2 - (x^2 - 5x + 2)}{h} \\] Which continuation and result are correct?",
    "Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + h^2 - 5h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 2x - 5 \\)",
    ["Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + h^2 + 5h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 2x + 5 \\)",
     "Expanding gives \\( \\lim_{h \\to 0} \\frac{2xh + h^2}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 2x \\)",
     "Setting \\( h = 0 \\) at the start makes the numerator and denominator both 0, so the derivative does not exist"],
    "Expanding, \\( (x + h)^2 - 5(x + h) + 2 - (x^2 - 5x + 2) = 2xh + h^2 - 5h \\); the constant 2 cancels and every remaining term has a factor of \\( h \\). Cancelling and letting \\( h \\to 0 \\) leaves \\( 2x - 5 \\). The correct continuation gives <b>\\( f'(x) = 2x - 5 \\)</b>.",{});},
  function(){return mcq("A student starts a first-principles calculation for \\( f(x) = 3x^2 + 2x \\): \\[ f'(x) = \\lim_{h \\to 0} \\frac{3(x + h)^2 + 2(x + h) - (3x^2 + 2x)}{h} \\] Which continuation and result are correct?",
    "Expanding gives \\( \\lim_{h \\to 0} \\frac{6xh + 3h^2 + 2h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 6x + 2 \\)",
    ["Expanding gives \\( \\lim_{h \\to 0} \\frac{6xh + 3h^2 - 2h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 6x - 2 \\)",
     "Expanding gives \\( \\lim_{h \\to 0} \\frac{3xh + 3h^2 + 2h}{h} \\); cancelling \\( h \\) and letting \\( h \\to 0 \\) gives \\( f'(x) = 3x + 2 \\)",
     "Setting \\( h = 0 \\) at the start makes the numerator and denominator both 0, so the derivative does not exist"],
    "Expanding, \\( 3(x + h)^2 + 2(x + h) - (3x^2 + 2x) = 6xh + 3h^2 + 2h \\). Cancelling the common factor \\( h \\) and letting \\( h \\to 0 \\) leaves \\( 6x + 2 \\). The correct continuation gives <b>\\( f'(x) = 6x + 2 \\)</b>.",{});}
]));

E("u4-basic-derivatives",4,["3.14"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var mode=ri(0,2);
  if(mode===0){
    var a=pick([-3,-2,2,3,4,5]), b=pick([-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9]), c=ri(-9,9), d=ri(-9,9);
    var prompt="Find \\( f'(x) \\) for \\( f(x) = "+P([a,b,c,d])+" \\).";
    var sol="Differentiate term by term with the power rule: bring the exponent down as a multiplier and reduce the exponent by 1. The constant term differentiates to 0. \\[ \\begin{aligned} f'(x) &= "+P([3*a,2*b,c])+" \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+P([3*a,2*b,c])+" \\)</b>.";
    return mcq(prompt, "\\( "+P([3*a,2*b,c])+" \\)", ["\\( "+P([3*a,-2*b,c])+" \\)","\\( "+P([a,b,c])+" \\)","\\( "+P([6*a,2*b,c])+" \\)"], sol, {mode:"poly"});
  }
  if(mode===1){
    var combos=[[6,2,3],[9,2,3],[12,2,3],[4,3,2],[8,3,4],[10,1,2],[5,4,5],[6,5,3],[15,2,5],[7,3,7],[14,3,7],[9,4,3]];
    var cb=pick(combos), A=cb[0], pp=cb[1], qq=cb[2], k=A*pp/qq;
    function ex(num,den){ if(den===1) return "^{"+num+"}"; return num<0 ? "^{-"+(-num)+"/"+den+"}" : "^{"+num+"/"+den+"}"; }
    var prompt="Find \\( f'(x) \\) for \\( f(x) = "+A+"x^{"+pp+"/"+qq+"} \\).";
    var sol="Apply the power rule with the fractional exponent: multiply by the exponent and reduce the exponent by 1. \\[ \\begin{aligned} f'(x) &= "+A+" \\cdot \\frac{"+pp+"}{"+qq+"} x^{"+pp+"/"+qq+" - 1} \\\\ &= "+k+"x"+ex(pp-qq,qq)+" \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+k+"x"+ex(pp-qq,qq)+" \\)</b>.";
    return mcq(prompt, "\\( "+k+"x"+ex(pp-qq,qq)+" \\)", ["\\( "+A+"x"+ex(pp-qq,qq)+" \\)","\\( "+k+"x"+ex(pp,qq)+" \\)","\\( "+(-k)+"x"+ex(pp-qq,qq)+" \\)"], sol, {mode:"power"});
  }
  var A2=ri(2,9), n=pick([2,3,4,5]);
  var prompt="Find \\( f'(x) \\) for \\( f(x) = \\frac{"+A2+"}{x^{"+n+"}} \\).";
  var sol="Rewrite the function as a negative power, \\( f(x) = "+A2+"x^{-"+n+"} \\), then apply the power rule: multiply by the exponent and reduce the exponent by 1. \\[ \\begin{aligned} f'(x) &= "+(-A2*n)+"x^{-"+(n+1)+"} \\\\ &= \\frac{"+(-A2*n)+"}{x^{"+(n+1)+"}} \\end{aligned} \\] The derivative is <b>\\( f'(x) = \\frac{"+(-A2*n)+"}{x^{"+(n+1)+"}} \\)</b>.";
  return mcq(prompt, "\\( \\frac{"+(-A2*n)+"}{x^{"+(n+1)+"}} \\)", ["\\( \\frac{"+(A2*n)+"}{x^{"+(n+1)+"}} \\)","\\( \\frac{"+(-A2)+"}{x^{"+(n+1)+"}} \\)","\\( \\frac{"+(-A2*n)+"}{x^{"+n+"}} \\)"], sol, {mode:"negpower"});
});

E("u4-product-quotient",4,["3.13","3.14"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  function L(p,q){var s="";if(p!==0)s+=(p===1?"x":p===-1?"-x":p+"x");if(q!==0){if(s)s+=(q>0?" + ":" - ")+Math.abs(q);else s=""+q;}if(!s)s="0";return s;}
  /* Dec 10, 2026: solution-only alternate form on reducible quotient
     deals (constructed response shows both forms); keys and options
     are untouched. The product modes end in an expanded polynomial,
     whose coefficient common factor is not treated as unsimplified. */
  function G(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
  var mode=pick([0,0,1,1,2,3]);
  if(mode===0){
    var a=ri(1,4), b=ri(-6,6), c=ri(1,4), d=ri(-6,6);
    var prompt="Find \\( f'(x) \\) for \\( f(x) = \\left( "+L(a,b)+" \\right) \\left( "+P([c,0,d])+" \\right) \\).";
    var sol="Use the product rule: \\( (uv)' = u'v + uv' \\). Here the derivative of the first factor is \\( "+a+" \\) and the derivative of the second is \\( "+(2*c)+"x \\). \\[ \\begin{aligned} f'(x) &= "+a+" \\left( "+P([c,0,d])+" \\right) + \\left( "+L(a,b)+" \\right) \\left( "+(2*c)+"x \\right) \\\\ &= "+P([3*a*c,2*b*c,a*d])+" \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+P([3*a*c,2*b*c,a*d])+" \\)</b>.";
    return mcq(prompt, "\\( "+P([3*a*c,2*b*c,a*d])+" \\)", ["\\( "+P([2*a*c,0])+" \\)","\\( "+P([2*a*c,2*b*c,0])+" \\)","\\( "+P([a*c,0,a*d])+" \\)"], sol, {mode:"prodA"});
  }
  if(mode===1){
    var a=ri(1,4), b=ri(-6,6), c=ri(1,4), d=ri(-6,6);
    var prompt="Find \\( f'(x) \\) for \\( f(x) = \\left( "+P([a,0,b])+" \\right) \\left( "+L(c,d)+" \\right) \\).";
    var sol="Use the product rule: \\( (uv)' = u'v + uv' \\). Here the derivative of the first factor is \\( "+(2*a)+"x \\) and the derivative of the second is \\( "+c+" \\). \\[ \\begin{aligned} f'(x) &= "+(2*a)+"x \\left( "+L(c,d)+" \\right) + \\left( "+P([a,0,b])+" \\right) \\left( "+c+" \\right) \\\\ &= "+P([3*a*c,2*a*d,b*c])+" \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+P([3*a*c,2*a*d,b*c])+" \\)</b>.";
    return mcq(prompt, "\\( "+P([3*a*c,2*a*d,b*c])+" \\)", ["\\( "+P([2*a*c,0])+" \\)","\\( "+P([a*c,0,b*c])+" \\)","\\( "+P([2*a*c,2*a*d,0])+" \\)"], sol, {mode:"prodB"});
  }
  if(mode===2){
    var a=ri(1,5), b=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]), c=ri(1,5), d=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]), guard=0;
    while(a*d-b*c===0&&guard<40){ b=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]); d=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]); guard++; }
    var num=a*d-b*c, den="("+L(c,d)+")^2";
    var g=G(c,d), both="";
    if(g>1&&num!==0){var h=G(num,g*g), k=g*g/h;
      both=" This can also be written as \\( f'(x) = \\frac{"+(num/h)+"}{"+(k===1?"":k)+"("+L(c/g,d/g)+")^2} \\), and either form is acceptable as a final answer.";}
    var prompt="Find \\( f'(x) \\) for \\( f(x) = \\frac{"+L(a,b)+"}{"+L(c,d)+"} \\).";
    var sol="Use the quotient rule: the derivative of the top times the bottom, minus the top times the derivative of the bottom, over the bottom squared. \\[ \\begin{aligned} f'(x) &= \\frac{"+a+" \\left( "+L(c,d)+" \\right) - "+c+" \\left( "+L(a,b)+" \\right)}{"+den+"} \\\\ &= \\frac{"+num+"}{"+den+"} \\end{aligned} \\] The derivative is <b>\\( f'(x) = \\frac{"+num+"}{"+den+"} \\)</b>."+both;
    return mcq(prompt, "\\( \\frac{"+num+"}{"+den+"} \\)", ["\\( \\frac{"+(-num)+"}{"+den+"} \\)","\\( \\frac{"+(a*d+b*c)+"}{"+den+"} \\)","\\( \\frac{"+a+"}{"+c+"} \\)"], sol, {mode:"quot"});
  }
  var prompt="The product rule is derived from the definition \\( (fg)'(x) = \\lim_{h \\to 0} \\frac{f(x + h)g(x + h) - f(x)g(x)}{h} \\). Which step makes the derivation work?";
  var sol="The numerator involves both functions at once. Adding and subtracting the mixed term \\( f(x + h)g(x) \\) splits it into two pieces: \\( g(x) \\) times the difference quotient of \\( f \\), plus \\( f(x + h) \\) times the difference quotient of \\( g \\). Taking the limit then gives \\( (fg)' = f'g + fg' \\). The key step is <b>adding and subtracting \\( f(x + h)g(x) \\) in the numerator and regrouping into two difference quotients</b>.";
  return mcq(prompt,
    "Add and subtract \\( f(x + h)g(x) \\) in the numerator, then regroup into two difference quotients",
    ["Replace \\( g(x + h) \\) by \\( g(x) \\) in the numerator, since \\( h \\) is close to 0 anyway",
     "Factor \\( h \\) out of the numerator, then cancel it with the \\( h \\) in the denominator",
     "Set \\( h = 0 \\) in the numerator first, then divide the result by the remaining denominator"],
    sol, {mode:"proof"});
});

E("u4-higher-derivatives",4,["3.15"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var a4=pick([1,2,3]), b3=ri(-5,5), c2=ri(-6,6), d1=ri(-8,8), e0=ri(-9,9), t=ri(-3,3), order=pick([2,3]);
  var f1=P([4*a4,3*b3,2*c2,d1]), f2=P([12*a4,6*b3,2*c2]), f3=P([24*a4,6*b3]);
  var ans = order===2 ? 12*a4*t*t+6*b3*t+2*c2 : 24*a4*t+6*b3;
  var sym = order===2 ? "f''" : "f'''";
  var prompt="For \\( f(x) = "+P([a4,b3,c2,d1,e0])+" \\), find \\( "+sym+"("+t+") \\).";
  var steps="\\[ \\begin{aligned} f'(x) &= "+f1+" \\\\ f''(x) &= "+f2+" \\end{aligned} \\]";
  if(order===3) steps="\\[ \\begin{aligned} f'(x) &= "+f1+" \\\\ f''(x) &= "+f2+" \\\\ f'''(x) &= "+f3+" \\end{aligned} \\]";
  var sol="Differentiate repeatedly with the power rule, then substitute \\( x = "+t+" \\). "+steps+" Evaluating at \\( x = "+t+" \\) gives <b>\\( "+sym+"("+t+") = "+ans+" \\)</b>.";
  return numq(prompt, ans, 0.011, sol, {order:order});
});

E("u4-chain-rule",4,["3.16"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  function L(p,q){var s="";if(p!==0)s+=(p===1?"x":p===-1?"-x":p+"x");if(q!==0){if(s)s+=(q>0?" + ":" - ")+Math.abs(q);else s=""+q;}if(!s)s="0";return s;}
  /* Dec 10, 2026: solution-only alternate form on reducible deals
     (a common factor in the powered bracket, a cancellation or a
     common factor under the root, or a factor of 2 in the last
     bracket); keys and options are untouched. */
  function G(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
  function BF(r){return " This can also be written as \\( f'(x) = "+r+" \\), and either form is acceptable as a final answer.";}
  var mode=ri(0,2);
  if(mode===0){
    var a=ri(2,5), b=ri(-8,8), n=pick([3,4,5,6]);
    var g=G(a,b), both="";
    if(g>1) both=BF((n*a*Math.pow(g,n-1))+" "+(b===0?"x^{"+(n-1)+"}":"\\left( "+L(a/g,b/g)+" \\right)^{"+(n-1)+"}"));
    var prompt="Find \\( f'(x) \\) for \\( f(x) = \\left( "+L(a,b)+" \\right)^{"+n+"} \\).";
    var sol="Use the chain rule: apply the power rule to the outer function, then multiply by the derivative of the inside, \\( "+L(a,b)+" \\), which is \\( "+a+" \\). \\[ \\begin{aligned} f'(x) &= "+n+" \\left( "+L(a,b)+" \\right)^{"+(n-1)+"} \\cdot "+a+" \\\\ &= "+(n*a)+" \\left( "+L(a,b)+" \\right)^{"+(n-1)+"} \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+(n*a)+" \\left( "+L(a,b)+" \\right)^{"+(n-1)+"} \\)</b>."+both;
    return mcq(prompt, "\\( "+(n*a)+" \\left( "+L(a,b)+" \\right)^{"+(n-1)+"} \\)",
      ["\\( "+n+" \\left( "+L(a,b)+" \\right)^{"+(n-1)+"} \\)","\\( "+(n*a)+" \\left( "+L(a,b)+" \\right)^{"+n+"} \\)","\\( \\left( "+L(a,b)+" \\right)^{"+(n-1)+"} \\)"], sol, {mode:"powerlin"});
  }
  if(mode===1){
    /* Dec 10, 2026 (later ruling): a perfect-square quadratic under
       the root (b^2 = 4ac, ten of the 324 combinations, 2x^2 + 4x + 2
       and 3x^2 + 6x + 3 included) is a degenerate item, the root of a
       square being an absolute value, so it is redrawn. */
    var a, b, c;
    do{ a=pick([1,2,3]); b=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]); c=ri(1,9); }while(b*b===4*a*c);
    var g=G(G(a,b),c), both="";
    if(g>1){var h=G(2*a,b), t=G(h,2*g), p=h/t, q=2*g/t;
      both=BF("\\frac{"+(p===1?"":p)+"\\sqrt{"+g+"} \\left( "+L(2*a/h,b/h)+" \\right)}{"+(q===1?"":q)+"\\sqrt{"+P([a/g,b/g,c/g])+"}}");}
    else if(b%2===0) both=BF("\\frac{"+L(a,b/2)+"}{\\sqrt{"+P([a,b,c])+"}}");
    var prompt="Find \\( f'(x) \\) for \\( f(x) = \\sqrt{"+P([a,b,c])+"} \\).";
    var sol="Write the root as a power, \\( f(x) = \\left( "+P([a,b,c])+" \\right)^{1/2} \\), and use the chain rule with the derivative of the inside, \\( "+L(2*a,b)+" \\). \\[ \\begin{aligned} f'(x) &= \\frac{1}{2\\sqrt{"+P([a,b,c])+"}} \\cdot \\left( "+L(2*a,b)+" \\right) \\\\ &= \\frac{"+L(2*a,b)+"}{2\\sqrt{"+P([a,b,c])+"}} \\end{aligned} \\] The derivative is <b>\\( f'(x) = \\frac{"+L(2*a,b)+"}{2\\sqrt{"+P([a,b,c])+"}} \\)</b>."+both;
    return mcq(prompt, "\\( \\frac{"+L(2*a,b)+"}{2\\sqrt{"+P([a,b,c])+"}} \\)",
      ["\\( \\frac{"+L(2*a,b)+"}{\\sqrt{"+P([a,b,c])+"}} \\)","\\( \\frac{1}{2\\sqrt{"+P([a,b,c])+"}} \\)","\\( \\frac{"+L(2*a,-b)+"}{2\\sqrt{"+P([a,b,c])+"}} \\)"], sol, {mode:"root"});
  }
  /* Dec 10, 2026 (later ruling): a perfect-square inside (4c = b^2:
     b = +-2, c = 1 and b = +-4, c = 4) makes the function a plain
     power in disguise, (x + 1)^6 and the like, so it is redrawn; the
     collapse case in the both-forms line below can no longer occur. */
  var b, c;
  do{ b=pick([-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7]); c=ri(-8,8); }while(4*c===b*b);
  var n=pick([3,4,5]);
  var both="";
  if(4*c===b*b) both=BF((2*n)+" \\left( "+L(1,b/2)+" \\right)^{"+(2*n-1)+"}");
  else if(b%2===0) both=BF((2*n)+" \\left( "+P([1,b,c])+" \\right)^{"+(n-1)+"} \\left( "+L(1,b/2)+" \\right)");
  var prompt="Find \\( f'(x) \\) for \\( f(x) = \\left( "+P([1,b,c])+" \\right)^{"+n+"} \\).";
  var sol="Use the chain rule: apply the power rule to the outer function, then multiply by the derivative of the inside, \\( "+P([1,b,c])+" \\), which is \\( "+L(2,b)+" \\). \\[ \\begin{aligned} f'(x) &= "+n+" \\left( "+P([1,b,c])+" \\right)^{"+(n-1)+"} \\left( "+L(2,b)+" \\right) \\end{aligned} \\] The derivative is <b>\\( f'(x) = "+n+" \\left( "+P([1,b,c])+" \\right)^{"+(n-1)+"} \\left( "+L(2,b)+" \\right) \\)</b>."+both;
  return mcq(prompt, "\\( "+n+" \\left( "+P([1,b,c])+" \\right)^{"+(n-1)+"} \\left( "+L(2,b)+" \\right) \\)",
    ["\\( "+n+" \\left( "+P([1,b,c])+" \\right)^{"+(n-1)+"} \\)","\\( "+n+" \\left( "+P([1,b,c])+" \\right)^{"+(n-1)+"} \\left( "+L(2,-b)+" \\right) \\)","\\( "+n+" \\left( "+P([1,b,c])+" \\right)^{"+n+"} \\left( "+L(2,b)+" \\right) \\)"], sol, {mode:"powerquad"});
});

E("u4-tangent-normal",4,["3.5","3.19"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  function lineStr(num,den,icpt){ var s="y = ";
    if(num!==0){ var an=Math.abs(num); var xt = den===1 ? (an===1?"x":an+"x") : "\\frac{"+an+"}{"+den+"}x"; s += (num<0?"-":"")+xt; }
    if(icpt!==0){ s += (num!==0 ? (icpt>0?" + ":" - ") : (icpt>0?"":"-")) + Math.abs(icpt); }
    else if(num===0){ s += "0"; }
    return "\\( "+s+" \\)"; }
  if(Math.random()<0.35){
    var triples=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[24,7,25],[9,12,15],[20,21,29],[21,20,29]];
    var tr=pick(triples), sx=pick([-1,1]), sy=pick([-1,1]);
    var x0=sx*tr[0], y0=sy*tr[1], r=tr[2];
    function tv(cx,cy,rhs){ var s=""; var ax=Math.abs(cx), ay=Math.abs(cy);
      s += (cx<0?"-":"") + (ax===1?"x":ax+"x");
      s += (cy<0?" - ":" + ") + (ay===1?"y":ay+"y");
      return s+" = "+rhs; }
    /* Dec 10, 2026 (later ruling, replacing the morning's
       solution-only alternate form): lowest terms is the taught
       convention for a line equation, so the key is reduced on every
       deal, 6x + 8y = 100 keying as 3x + 4y = 50. Each distractor is
       reduced by its own common factor too, so the key does not stand
       out; the polynomial modes key y = mx + b, where the coefficient
       of y is already 1. */
    function G(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
    function red(cx,cy,rhs){var d=G(G(cx,cy),rhs);return tv(cx/d,cy/d,rhs/d);}
    var g=G(G(x0,y0),r*r);
    var prompt="Find the equation of the tangent line to the circle \\( x^2 + y^2 = "+(r*r)+" \\) at the point \\( ("+x0+", "+y0+") \\).";
    var sol="Differentiate the relation implicitly: \\( 2x + 2y \\frac{dy}{dx} = 0 \\), so \\( \\frac{dy}{dx} = -\\frac{x}{y} \\). At \\( ("+x0+", "+y0+") \\) the slope is \\( -\\frac{"+x0+"}{"+y0+"} \\). Using this slope with the point gives \\[ \\begin{aligned} y - ("+y0+") &= -\\frac{"+x0+"}{"+y0+"} \\left( x - ("+x0+") \\right) \\\\ "+tv(x0,y0,r*r)+" \\end{aligned} \\] "
      +(g>1?"Dividing through by \\( "+g+" \\) puts the equation in lowest terms, which is how a line equation is usually left. The tangent line is <b>\\( "+red(x0,y0,r*r)+" \\)</b>. The unreduced equation \\( "+tv(x0,y0,r*r)+" \\) names the same line."
           :"The tangent line is <b>\\( "+red(x0,y0,r*r)+" \\)</b>.");
    return mcq(prompt, "\\( "+red(x0,y0,r*r)+" \\)", ["\\( "+red(y0,x0,r*r)+" \\)","\\( "+red(x0,-y0,r*r)+" \\)","\\( "+red(x0,y0,r)+" \\)"], sol, {mode:"implicit"});
  }
  var askNormal = Math.random()<0.45, ok=false, tries=0, m, x0, a, b, c, y0, ti, ni, nnum, nden, correct, cands;
  while(!ok&&tries<80){ tries++;
    m=pick([-5,-4,-3,-2,-1,1,2,3,4,5]); x0=ri(-3,3); a=pick([1,2,3]); b=m-2*a*x0; c=ri(-6,6);
    y0=a*x0*x0+b*x0+c; ti=y0-m*x0;
    nnum = m>0 ? -1 : 1; nden = Math.abs(m);
    if(x0 % m === 0) ni = y0 + x0/m; else ni = null;
    if(askNormal){ if(ni===null||ni===0) continue; correct=lineStr(nnum,nden,ni);
      cands=[lineStr(m,1,ti), lineStr(nnum,nden,-ni), lineStr(nnum,nden,0), lineStr(nnum,nden,ti)];
    } else { if(ti===0) continue; correct=lineStr(m,1,ti);
      cands=[lineStr(m,1,-ti), lineStr(m,1,0), lineStr(m,1,y0+m*x0)];
      if(ni!==null) cands.push(lineStr(nnum,nden,ni));
    }
    var seen={}, dists=[];
    cands.forEach(function(s){ if(s!==correct&&!seen[s]){ seen[s]=1; dists.push(s); } });
    if(dists.length>=3) ok=true;
  }
  var prompt="Find the equation of the "+(askNormal?"normal":"tangent")+" line to the graph of \\( f(x) = "+P([a,b,c])+" \\) at \\( x = "+x0+" \\).";
  var sol;
  if(askNormal){
    sol="The point on the graph is \\( ("+x0+", "+y0+") \\) and \\( f'(x) = "+P([2*a,b])+" \\) gives the tangent slope \\( f'("+x0+") = "+m+" \\). The normal line is perpendicular to the tangent, so its slope is the negative reciprocal, and it passes through \\( ("+x0+", "+y0+") \\). The normal line is <b>"+correct+"</b>.";
  } else {
    sol="The point on the graph is \\( ("+x0+", "+y0+") \\) and \\( f'(x) = "+P([2*a,b])+" \\) gives the slope \\( f'("+x0+") = "+m+" \\). A line with this slope through \\( ("+x0+", "+y0+") \\) has equation \\( y = "+m+"x + "+ti+" \\) after rearranging. The tangent line is <b>"+correct+"</b>.";
  }
  return mcq(prompt, correct, dists.slice(0,3), sol, {mode:askNormal?"normal":"tangent"});
});

E("u4-motion",4,["3.17"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"t":"t^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var mode=pick([0,0,1,2]);
  if(mode===2){
    var pairs=[[1,3],[1,5],[1,7],[1,9],[2,4],[2,6],[2,8],[3,5],[3,7],[3,9],[4,6],[4,8],[5,7],[5,9],[6,8]];
    var pr=pick(pairs), r1=pr[0], r2=pr[1], S=r1+r2, Pp=r1*r2;
    var prompt="A particle moves along a straight line with position \\( s(t) = "+P([1,-3*S/2,3*Pp,0])+" \\) metres after \\( t \\) seconds. The particle is momentarily at rest at two times with \\( t > 0 \\). Find the later of these two times, in seconds.";
    var sol="Velocity is the derivative of position. \\[ \\begin{aligned} v(t) = s'(t) &= "+P([3,-3*S,3*Pp])+" \\\\ &= 3 \\left( t - "+r1+" \\right) \\left( t - "+r2+" \\right) \\end{aligned} \\] The particle is at rest when \\( v(t) = 0 \\), at \\( t = "+r1+" \\) and \\( t = "+r2+" \\). The later time is <b>"+r2+" seconds</b>.";
    return numq(prompt, r2, 0.011, sol, {mode:"rest"});
  }
  var a3=pick([-2,-1,1,2,3]), b2=ri(-6,6), c1=ri(-9,9), d0=ri(0,20), t0=ri(1,5);
  var v=P([3*a3,2*b2,c1]), acc=P([6*a3,2*b2]);
  if(mode===0){
    var ansV=3*a3*t0*t0+2*b2*t0+c1;
    var prompt="A particle moves along a straight line with position \\( s(t) = "+P([a3,b2,c1,d0])+" \\) metres after \\( t \\) seconds. Find its velocity, in metres per second, at \\( t = "+t0+" \\).";
    var sol="Velocity is the derivative of position. \\[ \\begin{aligned} v(t) = s'(t) &= "+v+" \\\\ v("+t0+") &= "+ansV+" \\end{aligned} \\] The velocity is <b>"+ansV+" metres per second</b>.";
    return numq(prompt, ansV, 0.011, sol, {mode:"vel"});
  }
  var ansA=6*a3*t0+2*b2;
  var prompt="A particle moves along a straight line with position \\( s(t) = "+P([a3,b2,c1,d0])+" \\) metres after \\( t \\) seconds. Find its acceleration, in metres per second squared, at \\( t = "+t0+" \\).";
  var sol="Acceleration is the derivative of velocity, the second derivative of position. \\[ \\begin{aligned} v(t) &= "+v+" \\\\ a(t) &= "+acc+" \\\\ a("+t0+") &= "+ansA+" \\end{aligned} \\] The acceleration is <b>"+ansA+" metres per second squared</b>.";
  return numq(prompt, ansA, 0.011, sol, {mode:"acc"});
});

E("u4-differentiability-why",4,["3.8","3.9"],1,"var",varset([
  function(){return mcq("Consider \\( f(x) = |x - 2| \\). Why is \\( f \\) not differentiable at \\( x = 2 \\)?",
    "The graph has a corner there: the slope from the left is \\( -1 \\) and the slope from the right is \\( 1 \\), so no single tangent slope exists",
    ["The graph has a cusp there: the slopes from the two sides grow without bound in opposite directions at that point",
     "The function is not continuous there, and a function must be continuous at a point to be differentiable there, so this alone rules out a derivative",
     "The tangent line there is vertical: the slope grows without bound, so the derivative is not a finite number at that point"],
    "The graph of \\( |x - 2| \\) is a V with its vertex at \\( x = 2 \\). The function is continuous there, but the left-hand slope is \\( -1 \\) while the right-hand slope is \\( 1 \\); the two one-sided derivatives disagree, which is a corner. The function is not differentiable at \\( x = 2 \\) because <b>the graph has a corner there, with different slopes from the left and from the right</b>.",{});},
  function(){return mcq("Consider \\( f(x) = x^{2/3} \\). Why is \\( f \\) not differentiable at \\( x = 0 \\)?",
    "The graph has a cusp there: the slopes from the two sides grow without bound in opposite directions",
    ["The graph has a corner there: the slope from the left and the slope from the right are two different finite numbers",
     "The function is not continuous there, and a function must be continuous to be differentiable there",
     "The tangent line there is vertical: the slope grows without bound in the same direction from both sides"],
    "The derivative \\( f'(x) = \\frac{2}{3}x^{-1/3} \\) blows up as \\( x \\to 0 \\): it tends to \\( -\\infty \\) from the left and \\( +\\infty \\) from the right. The two branches of the graph meet in a sharp point with oppositely directed tangents, which is a cusp. The function is not differentiable at \\( x = 0 \\) because <b>the graph has a cusp there</b>.",{});},
  function(){return mcq("Consider \\( f(x) = \\begin{cases} x + 1, & x < 1 \\\\ x + 3, & x \\ge 1 \\end{cases} \\). Why is \\( f \\) not differentiable at \\( x = 1 \\)?",
    "The function is not continuous there, and a function must be continuous at a point to be differentiable there",
    ["The graph has a corner there: the slope from the left and the slope from the right are two different finite numbers",
     "The graph has a cusp there: the slopes from the two sides grow without bound in opposite directions",
     "The tangent line there is vertical: the slope grows without bound, so the derivative is not a finite number"],
    "From the left, the function values approach \\( 1 + 1 = 2 \\), but \\( f(1) = 1 + 3 = 4 \\): there is a jump, so \\( f \\) is not continuous at \\( x = 1 \\). Differentiability requires continuity, so the derivative cannot exist there. The function is not differentiable at \\( x = 1 \\) because <b>it is not continuous there</b>.",{});},
  function(){return mcq("Consider \\( f(x) = \\sqrt[3]{x} \\). Why is \\( f \\) not differentiable at \\( x = 0 \\)?",
    "The tangent line there is vertical: the slope grows without bound, so the derivative is not a finite number",
    ["The graph has a corner there: the slope from the left and the slope from the right are two different finite numbers",
     "The graph has a cusp there: the slopes from the two sides grow without bound in opposite directions",
     "The function is not continuous there, and a function must be continuous at a point to be differentiable there"],
    "The derivative \\( f'(x) = \\frac{1}{3}x^{-2/3} \\) tends to \\( +\\infty \\) as \\( x \\to 0 \\) from both sides. The graph is continuous and smooth through the point, but its tangent line is the vertical line \\( x = 0 \\), which has no finite slope. The function is not differentiable at \\( x = 0 \\) because <b>the tangent line there is vertical</b>.",{});},
  function(){return mcq("Consider \\( f(x) = \\begin{cases} 2x, & x \\le 1 \\\\ x + 1, & x > 1 \\end{cases} \\). Why is \\( f \\) not differentiable at \\( x = 1 \\)?",
    "The graph has a corner there: the slope from the left is \\( 2 \\) and the slope from the right is \\( 1 \\), so no single tangent slope exists",
    ["The function is not continuous there, and a function must be continuous at a point to be differentiable there, so this alone rules out a derivative",
     "The graph has a cusp there: the slopes from the two sides grow without bound in opposite directions at that point",
     "The tangent line there is vertical: the slope grows without bound, so the derivative is not a finite number at that point"],
    "Both pieces give the value 2 at \\( x = 1 \\), so the function is continuous there. But the left piece has slope 2 and the right piece has slope 1, so the graph changes direction abruptly: a corner. The function is not differentiable at \\( x = 1 \\) because <b>the graph has a corner there, with different slopes from the left and from the right</b>.",{});}
]));

E("u4-derivative-graph-features",4,["3.10","3.11"],2,"gen",function(){
  if(Math.random()<0.5){
    var p=ri(-4,4), c=ri(-9,9);
    function P(cs){var n=cs.length-1,parts=[],i,cc,pp,t;for(i=0;i<cs.length;i++){cc=cs[i];if(cc===0)continue;pp=n-i;if(pp===0)t=""+Math.abs(cc);else t=(Math.abs(cc)===1?"":Math.abs(cc))+(pp===1?"x":"x^{"+pp+"}");parts.push({neg:cc<0,term:t});}
      if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
    var prompt="For \\( f(x) = "+P([1,-2*p,c])+" \\), which statement describes \\( f'(x) \\) correctly?";
    var correct="\\( f'(x) < 0 \\) for \\( x < "+p+" \\), \\( f'(x) = 0 \\) at \\( x = "+p+" \\), and \\( f'(x) > 0 \\) for \\( x > "+p+" \\)";
    var d1="\\( f'(x) > 0 \\) for \\( x < "+p+" \\), \\( f'(x) = 0 \\) at \\( x = "+p+" \\), and \\( f'(x) < 0 \\) for \\( x > "+p+" \\)";
    var d2="\\( f'(x) < 0 \\) for \\( x < "+p+" \\), \\( f'(x) \\) does not exist at \\( x = "+p+" \\), and \\( f'(x) > 0 \\) for \\( x > "+p+" \\)";
    var d3="\\( f'(x) > 0 \\) for every \\( x \\ne "+p+" \\), and \\( f'(x) = 0 \\) at \\( x = "+p+" \\)";
    var sol="Here \\( f'(x) = "+(2*p>=0 ? "2x - "+(2*p) : "2x + "+(-2*p))+" = 2 \\left( x - ("+p+") \\right) \\), a linear function with a zero at \\( x = "+p+" \\). It is negative to the left of its zero and positive to the right, and it exists everywhere since the parabola is smooth. The correct description is <b>"+correct+"</b>.";
    return mcq(prompt, correct, [d1,d2,d3], sol, {mode:"parabola"});
  }
  var p=ri(-5,5);
  var absStr = p>=0 ? "|x - "+p+"|" : "|x + "+(-p)+"|";
  var prompt="For \\( f(x) = "+absStr+" \\), which statement describes \\( f'(x) \\) correctly?";
  var correct="\\( f'(x) = -1 \\) for \\( x < "+p+" \\), \\( f'(x) = 1 \\) for \\( x > "+p+" \\), and \\( f'(x) \\) does not exist at \\( x = "+p+" \\)";
  var d1="\\( f'(x) = 1 \\) for \\( x < "+p+" \\), \\( f'(x) = -1 \\) for \\( x > "+p+" \\), and \\( f'(x) \\) does not exist at \\( x = "+p+" \\)";
  var d2="\\( f'(x) = -1 \\) for \\( x < "+p+" \\), \\( f'(x) = 1 \\) for \\( x > "+p+" \\), and \\( f'(x) = 0 \\) at \\( x = "+p+" \\)";
  var d3="\\( f'(x) = 1 \\) for \\( x < "+p+" \\) and for \\( x > "+p+" \\), and \\( f'(x) \\) does not exist at \\( x = "+p+" \\)";
  var sol="The graph is a V with its vertex at \\( x = "+p+" \\). To the left of the vertex the graph falls with slope \\( -1 \\); to the right it rises with slope \\( 1 \\). At the vertex the two slopes disagree, so the derivative does not exist there. The correct description is <b>"+correct+"</b>.";
  return mcq(prompt, correct, [d1,d2,d3], sol, {mode:"abs"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Translating a sign pattern of f' into monotonicity and extrema is the taught first-derivative reading; each option falls to the same sign-chart routine.
E("u4-sketch-from-derivative",4,["3.12"],2,"gen",function(){
  var p=ri(-6,3), q=p+ri(2,6), pattern=pick([0,1]);
  var prompt, correct, d1, d2, d3, sol;
  if(pattern===0){
    prompt="The derivative of a function \\( f \\) satisfies: \\( f'(x) > 0 \\) on \\( (-\\infty, "+p+") \\), \\( f'(x) < 0 \\) on \\( ("+p+", "+q+") \\), \\( f'(x) > 0 \\) on \\( ("+q+", \\infty) \\), and \\( f'("+p+") = f'("+q+") = 0 \\). Which statement describes \\( f \\)?";
    correct="\\( f \\) is increasing on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\), decreasing on \\( ("+p+", "+q+") \\), with a local maximum at \\( x = "+p+" \\) and a local minimum at \\( x = "+q+" \\)";
    d1="\\( f \\) is increasing on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\), decreasing on \\( ("+p+", "+q+") \\), with a local minimum at \\( x = "+p+" \\) and a local maximum at \\( x = "+q+" \\)";
    d2="The graph of \\( f \\) lies above the \\( x \\)-axis on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\) and below it on \\( ("+p+", "+q+") \\), crossing the axis at \\( x = "+p+" \\) and \\( x = "+q+" \\)";
    d3="\\( f \\) is decreasing on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\), increasing on \\( ("+p+", "+q+") \\), with a local minimum at \\( x = "+p+" \\) and a local maximum at \\( x = "+q+" \\)";
    sol="A positive derivative means the function is increasing, and a negative derivative means it is decreasing. The derivative changes from positive to negative at \\( x = "+p+" \\), so \\( f \\) has a local maximum there; it changes from negative to positive at \\( x = "+q+" \\), so \\( f \\) has a local minimum there. Nothing in the sign of \\( f' \\) says where the graph of \\( f \\) itself sits relative to the axis. The correct description is <b>"+correct+"</b>.";
  } else {
    prompt="The derivative of a function \\( f \\) satisfies: \\( f'(x) < 0 \\) on \\( (-\\infty, "+p+") \\), \\( f'(x) > 0 \\) on \\( ("+p+", "+q+") \\), \\( f'(x) < 0 \\) on \\( ("+q+", \\infty) \\), and \\( f'("+p+") = f'("+q+") = 0 \\). Which statement describes \\( f \\)?";
    correct="\\( f \\) is decreasing on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\), increasing on \\( ("+p+", "+q+") \\), with a local minimum at \\( x = "+p+" \\) and a local maximum at \\( x = "+q+" \\)";
    d1="\\( f \\) is decreasing on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\), increasing on \\( ("+p+", "+q+") \\), with a local maximum at \\( x = "+p+" \\) and a local minimum at \\( x = "+q+" \\)";
    d2="The graph of \\( f \\) lies below the \\( x \\)-axis on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\) and above it on \\( ("+p+", "+q+") \\), crossing the axis at \\( x = "+p+" \\) and \\( x = "+q+" \\)";
    d3="\\( f \\) is increasing on \\( (-\\infty, "+p+") \\) and \\( ("+q+", \\infty) \\), decreasing on \\( ("+p+", "+q+") \\), with a local maximum at \\( x = "+p+" \\) and a local minimum at \\( x = "+q+" \\)";
    sol="A negative derivative means the function is decreasing, and a positive derivative means it is increasing. The derivative changes from negative to positive at \\( x = "+p+" \\), so \\( f \\) has a local minimum there; it changes from positive to negative at \\( x = "+q+" \\), so \\( f \\) has a local maximum there. Nothing in the sign of \\( f' \\) says where the graph of \\( f \\) itself sits relative to the axis. The correct description is <b>"+correct+"</b>.";
  }
  return mcq(prompt, correct, [d1,d2,d3], sol, {pattern:pattern});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 3.18 names the performance (determine the derivative of an implicit relation); differentiate, solve for dy/dx, substitute the point, identically every deal.
E("u4-implicit",4,["3.18"],2,"gen",function(){
  var mode=ri(0,2);
  if(mode===0){
    var triples=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[24,7,25],[9,12,15],[20,21,29]];
    var tr=pick(triples), x0=pick([-1,1])*tr[0], y0=pick([-1,1])*tr[1], r=tr[2], ans=-x0/y0;
    var prompt="For the circle \\( x^2 + y^2 = "+(r*r)+" \\), find \\( \\frac{dy}{dx} \\) at the point \\( ("+x0+", "+y0+") \\).";
    var sol="Differentiate both sides with respect to \\( x \\), treating \\( y \\) as a function of \\( x \\). \\[ \\begin{aligned} 2x + 2y \\frac{dy}{dx} &= 0 \\\\ \\frac{dy}{dx} &= -\\frac{x}{y} \\\\ &= \\frac{"+(-x0)+"}{"+y0+"} = "+fmt(ans)+" \\end{aligned} \\] At the point, <b>\\( \\frac{dy}{dx} = "+fmt(ans)+" \\)</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"circle"});
  }
  if(mode===1){
    var x0=ri(-4,4), y0=ri(-4,4), guard=0;
    while((x0+2*y0===0||(x0===0&&y0===0))&&guard<60){ x0=ri(-4,4); y0=ri(-4,4); guard++; }
    var K=x0*x0+x0*y0+y0*y0, ans=-(2*x0+y0)/(x0+2*y0);
    var prompt="For the curve \\( x^2 + xy + y^2 = "+K+" \\), find \\( \\frac{dy}{dx} \\) at the point \\( ("+x0+", "+y0+") \\).";
    var sol="Differentiate term by term, using the product rule on the \\( xy \\) term and the chain rule on terms in \\( y \\). \\[ \\begin{aligned} 2x + y + x \\frac{dy}{dx} + 2y \\frac{dy}{dx} &= 0 \\\\ \\frac{dy}{dx} \\left( x + 2y \\right) &= - \\left( 2x + y \\right) \\\\ \\frac{dy}{dx} &= -\\frac{2x + y}{x + 2y} \\\\ &= -\\frac{"+(2*x0+y0)+"}{"+(x0+2*y0)+"} = "+fmt(ans)+" \\end{aligned} \\] At the point, <b>\\( \\frac{dy}{dx} = "+fmt(ans)+" \\)</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"curve"});
  }
  var a=pick([2,3,4,5,9]), K=ri(10,60);
  var prompt="Find \\( \\frac{dy}{dx} \\) for the relation \\( x^2 + "+a+"y^2 = "+K+" \\).";
  var sol="Differentiate both sides with respect to \\( x \\), applying the chain rule to the term in \\( y \\), then solve for \\( \\frac{dy}{dx} \\). \\[ \\begin{aligned} 2x + "+(2*a)+"y \\frac{dy}{dx} &= 0 \\\\ \\frac{dy}{dx} &= \\frac{-2x}{"+(2*a)+"y} = \\frac{-x}{"+a+"y} \\end{aligned} \\] The derivative is <b>\\( \\frac{dy}{dx} = \\frac{-x}{"+a+"y} \\)</b>.";
  return mcq(prompt, "\\( \\frac{-x}{"+a+"y} \\)", ["\\( \\frac{x}{"+a+"y} \\)","\\( \\frac{-"+a+"y}{x} \\)","\\( \\frac{-x}{y} \\)"], sol, {mode:"expr"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 3.20 names the performance (second derivative by implicit differentiation); a longer chain, but the taught one.
E("u4-implicit-second",4,["3.20"],2,"gen",function(){
  if(Math.random()<0.5){
    var pairs=[[5,3],[5,4],[10,6],[10,8],[13,5],[13,12],[17,8],[17,15],[25,7],[25,24],[26,10],[26,24],[29,20],[29,21],[15,9],[15,12],[20,12],[20,16]];
    var pr=pick(pairs), r=pr[0], ya=pr[1], xa=Math.sqrt(r*r-ya*ya);
    var x0=pick([-1,1])*xa, y0=pick([-1,1])*ya, ans=-(r*r)/(y0*y0*y0);
    var prompt="For the circle \\( x^2 + y^2 = "+(r*r)+" \\), find \\( \\frac{d^2y}{dx^2} \\) at the point \\( ("+x0+", "+y0+") \\).";
    var sol="First, implicit differentiation gives \\( \\frac{dy}{dx} = -\\frac{x}{y} \\). Differentiate again, using the quotient rule and then substituting \\( \\frac{dy}{dx} \\) back in. \\[ \\begin{aligned} \\frac{d^2y}{dx^2} &= -\\frac{y - x \\frac{dy}{dx}}{y^2} \\\\ &= -\\frac{y + \\frac{x^2}{y}}{y^2} \\\\ &= -\\frac{x^2 + y^2}{y^3} \\\\ &= \\frac{"+(-(r*r))+"}{"+(y0*y0*y0)+"} = "+fmt(ans)+" \\end{aligned} \\] At the point, <b>\\( \\frac{d^2y}{dx^2} = "+fmt(ans)+" \\)</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"circle"});
  }
  var x0=pick([-5,-4,-3,-2,-1,1,2,3,4,5]), y0=pick([-4,-3,-2,-1,1,2,3,4]), k=x0*y0, ans=2*y0/(x0*x0);
  var prompt="For the curve \\( xy = "+k+" \\), find \\( \\frac{d^2y}{dx^2} \\) at the point \\( ("+x0+", "+y0+") \\).";
  var sol="Differentiate implicitly, using the product rule on the left side. \\[ \\begin{aligned} y + x \\frac{dy}{dx} &= 0 \\\\ \\frac{dy}{dx} &= -\\frac{y}{x} \\end{aligned} \\] Differentiate the first equation again and substitute \\( \\frac{dy}{dx} = -\\frac{y}{x} \\). \\[ \\begin{aligned} 2 \\frac{dy}{dx} + x \\frac{d^2y}{dx^2} &= 0 \\\\ \\frac{d^2y}{dx^2} &= -\\frac{2}{x} \\cdot \\frac{dy}{dx} = \\frac{2y}{x^2} \\\\ &= \\frac{"+(2*y0)+"}{"+(x0*x0)+"} = "+fmt(ans)+" \\end{aligned} \\] At the point, <b>\\( \\frac{d^2y}{dx^2} = "+fmt(ans)+" \\)</b>.";
  return numq(prompt, ans, 0.011, sol, {mode:"hyperbola"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Finding the parameter for tangency runs the taught two-condition template (slope match and shared point, or discriminant zero); it is the standard method for this named problem type.
E("u4-tangent-parameter",4,["3.17"],2,"gen",function(){
  function L(p,q){var s="";if(p!==0)s+=(p===1?"x":p===-1?"-x":p+"x");if(q!==0){if(s)s+=(q>0?" + ":" - ")+Math.abs(q);else s=""+q;}if(!s)s="0";return s;}
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  function sg(v){return v>0 ? " + "+v : (v<0 ? " - "+(-v) : "");}
  if(Math.random()<0.6){
    var m=ri(-4,6), dE=pick([-8,-6,-4,-2,0,2,4,6,8]), b=m+dE, c=ri(-6,6), k=c+dE*dE/4;
    var prompt="Find the value of \\( k \\) for which the line \\( y = "+L(m,c)+" \\) is tangent to the parabola \\( y = "+P([1,b,0])+" + k \\).";
    var sol="At a point of tangency the line and the parabola meet in exactly one point, so setting them equal must give a repeated root. \\[ \\begin{aligned} x^2 + \\left( "+(b-m)+" \\right) x + \\left( k - ("+c+") \\right) &= 0 \\\\ \\left( "+(b-m)+" \\right)^2 - 4 \\left( k - ("+c+") \\right) &= 0 \\\\ k &= "+c+" + \\frac{"+((b-m)*(b-m))+"}{4} = "+k+" \\end{aligned} \\] The discriminant of the combined equation must be zero, which forces <b>\\( k = "+k+" \\)</b>.";
    return numq(prompt, k, 0.011, sol, {mode:"line"});
  }
  var s=pick([2,3,4,5,6]), b=ri(-6,6), c=b+s*s, a=2*s;
  var prompt="Find the positive value of \\( a \\) for which the line \\( y = ax"+sg(b)+" \\) is tangent to the parabola \\( y = x^2"+sg(c)+" \\).";
  var sol="Let the point of tangency be \\( x_0 \\). Matching slopes there gives \\( a = 2x_0 \\), and the point lies on both graphs. \\[ \\begin{aligned} x_0^2 + ("+c+") &= a x_0 + ("+b+") \\\\ \\frac{a^2}{4} + ("+c+") &= \\frac{a^2}{2} + ("+b+") \\\\ \\frac{a^2}{4} &= "+(c-b)+" \\\\ a &= "+a+" \\end{aligned} \\] The positive value is <b>\\( a = "+a+" \\)</b>.";
  return numq(prompt, a, 0.011, sol, {mode:"slope"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. The chain rule applied to table values is one taught move (outer derivative at the inner value, times the inner derivative); the extra tabulated values are decoration.
E("u4-chain-values",4,["3.16"],2,"gen",function(){
  function nz(){ return pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]); }
  var a0=pick([1,2,3]), v=pick([1,2,3,4]), w=pick([2,3,4,5]);
  while(v===a0) v=pick([1,2,3,4]);
  while(w===a0) w=pick([2,3,4,5]);
  var gpA=nz(), fpV=nz(), fpA=nz(), gpW=nz();
  var values="\\( f("+a0+") = "+w+" \\), \\( g("+a0+") = "+v+" \\), \\( f'("+a0+") = "+fpA+" \\), \\( g'("+a0+") = "+gpA+" \\), \\( f'("+v+") = "+fpV+" \\), and \\( g'("+w+") = "+gpW+" \\)";
  if(Math.random()<0.5){
    var ans=fpV*gpA;
    var prompt="Values of two differentiable functions and their derivatives are given: "+values+". If \\( h(x) = f(g(x)) \\), find \\( h'("+a0+") \\).";
    var sol="By the chain rule, \\( h'(x) = f'(g(x)) \\cdot g'(x) \\). Read off the needed values: \\( g("+a0+") = "+v+" \\), so \\( f'(g("+a0+")) = f'("+v+") = "+fpV+" \\), and \\( g'("+a0+") = "+gpA+" \\). \\[ \\begin{aligned} h'("+a0+") &= "+fpV+" \\cdot "+gpA+" \\\\ &= "+ans+" \\end{aligned} \\] The value is <b>\\( h'("+a0+") = "+ans+" \\)</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"fog"});
  }
  var ans=gpW*fpA;
  var prompt="Values of two differentiable functions and their derivatives are given: "+values+". If \\( h(x) = g(f(x)) \\), find \\( h'("+a0+") \\).";
  var sol="By the chain rule, \\( h'(x) = g'(f(x)) \\cdot f'(x) \\). Read off the needed values: \\( f("+a0+") = "+w+" \\), so \\( g'(f("+a0+")) = g'("+w+") = "+gpW+" \\), and \\( f'("+a0+") = "+fpA+" \\). \\[ \\begin{aligned} h'("+a0+") &= "+gpW+" \\cdot "+fpA+" \\\\ &= "+ans+" \\end{aligned} \\] The value is <b>\\( h'("+a0+") = "+ans+" \\)</b>.";
  return numq(prompt, ans, 0.011, sol, {mode:"gof"});
});

/* ============ External drafting pilot tranche (November 18, 2026) ============
   Nineteen entries drafted externally (Gemini) under the External
   Authoring Pack against the Math 3208 Unit 4 pilot assignment, and
   integrated after the intake sweep: 3,000 draws per entry with every
   key recomputed independently from the dealt parameters, plus the
   distractor length scan and the bank overlap check. Four entries
   carry intake repairs, each listed in the pilot intake report
   (Pilot-Intake-Report-Math-3208-Gemini-2026-11-18, review apps goal
   files). Three assigned entries were rejected from this tranche at
   intake (u4-product-rule-derive, u4-differentiability-point and
   u4-motion-direction); they appear at the end of this file in the
   swap tranche of November 18, 2026, in their ChatGPT versions. */

E("u4-average-rate-secant-slope",4,["3.2"],1,"gen",function(){
  function gcd(x,y){x=Math.abs(x);y=Math.abs(y);while(y){var u=y;y=x%y;x=u;}return x||1;}
  function fr(n,d){if(d<0){n=-n;d=-d;}var g=gcd(n,d);n/=g;d/=g;return d===1?""+n:"\\frac{"+n+"}{"+d+"}";}
  var a,b,c,xs,ys,i1,i2,x1,x2,y1,y2,dy,dx,key,ds,tries=0;
  do{
    tries++;
    a=pick([-2,-1,1,2]);b=ri(-3,3);c=ri(-4,6);
    var start=ri(-2,1);
    xs=[start,start+1,start+2,start+3,start+4];
    ys=xs.map(function(x){return a*x*x+b*x+c;});
    i1=ri(0,2);i2=ri(i1+1,4);
    x1=xs[i1];x2=xs[i2];y1=ys[i1];y2=ys[i2];
    dy=y2-y1;dx=x2-x1;
    if(dy===0||Math.abs(dy)===dx){ds=null;continue;}
    key="\\("+fr(dy,dx)+"\\)";
    var cands=["\\("+fr(-dy,dx)+"\\)","\\("+fr(dx,dy)+"\\)","\\("+dy+"\\)","\\("+fr(-dx,dy)+"\\)"];
    ds=[];
    for(var i=0;i<cands.length&&ds.length<3;i++){if(cands[i]!==key&&ds.indexOf(cands[i])<0)ds.push(cands[i]);}
    if(ds.length<3)ds=null;
  }while(!ds&&tries<80);
  var rowX="\\(x\\): "+xs.map(function(v){return "\\("+v+"\\)";}).join(", ");
  var rowY="\\(f(x)\\): "+ys.map(function(v){return "\\("+v+"\\)";}).join(", ");
  return mcq("A table of values for a function \\(f\\) is given below:<br>"+rowX+"<br>"+rowY+"<br>Find the average rate of change of \\(f\\) over the interval \\(["+x1+", "+x2+"]\\).",
    key,ds,
    "The average rate of change over \\(["+x1+", "+x2+"]\\) is \\[\\frac{f("+x2+") - f("+x1+")}{"+x2+" - ("+x1+")} = \\frac{"+y2+" - ("+y1+")}{"+dx+"} = "+fr(dy,dx)+".\\]The average rate of change is <b>"+key+"</b>.",
    {a:a,b:b,c:c,x1:x1,x2:x2,y1:y1,y2:y2});
});

E("u4-average-rate-context",4,["3.2"],2,"gen",function(){
  var ctx=ri(0,2);
  var t1,t2,v1,v2,ans,prompt,sol,params;
  if(ctx===0){
    var v0=pick([16,20,24,28]),h0=ri(1,5);
    t1=ri(0,1);t2=t1+ri(1,2);
    v1=-5*t1*t1+v0*t1+h0;v2=-5*t2*t2+v0*t2+h0;
    ans=(v2-v1)/(t2-t1);
    prompt="The height \\(h\\) (in metres) of a ball thrown upward after \\(t\\) seconds is given by \\(h(t) = -5t^2 + "+v0+"t + "+h0+"\\). Find the average velocity of the ball, in \\(\\text{m/s}\\), from \\(t = "+t1+"\\) to \\(t = "+t2+"\\).";
    sol="Evaluate \\(h(t)\\) at the endpoints: \\(h("+t1+") = "+v1+"\\) and \\(h("+t2+") = "+v2+"\\). The average velocity is \\[\\frac{h("+t2+") - h("+t1+")}{"+t2+" - "+t1+"} = \\frac{"+v2+" - "+v1+"}{"+(t2-t1)+"} = "+ans+"\\text{ m/s}.\\]The average velocity is <b>\\("+ans+"\\)</b> \\(\\text{m/s}\\).";
    params={ctx:ctx,v0:v0,h0:h0,t1:t1,t2:t2};
  }else if(ctx===1){
    var a=pick([-1,1]),b=ri(2,6),c=ri(4,12);
    t1=ri(0,2);t2=t1+ri(2,4);
    v1=a*t1*t1+b*t1+c;v2=a*t2*t2+b*t2+c;
    ans=(v2-v1)/(t2-t1);
    var quad=(a===1?"t^2":"-t^2")+" + "+b+"t + "+c;
    prompt="The air temperature \\(T\\) (in \\(^\\circ\\text{C}\\)) \\(t\\) hours after sunrise is modelled by \\(T(t) = "+quad+"\\). Find the average rate of change of temperature, in \\(^\\circ\\text{C/h}\\), from \\(t = "+t1+"\\) to \\(t = "+t2+"\\).";
    sol="Evaluate \\(T(t)\\) at the endpoints: \\(T("+t1+") = "+v1+"\\) and \\(T("+t2+") = "+v2+"\\). The average rate of change is \\[\\frac{T("+t2+") - T("+t1+")}{"+t2+" - "+t1+"} = \\frac{"+v2+" - "+v1+"}{"+(t2-t1)+"} = "+ans+"^\\circ\\text{C/h}.\\]The average rate of change is <b>\\("+ans+"\\)</b> \\(^\\circ\\text{C/h}\\).";
    params={ctx:ctx,a:a,b:b,c:c,t1:t1,t2:t2};
  }else{
    var a2=pick([-2,-1]),b2=ri(8,14),c2=ri(10,25);
    t1=ri(0,1);t2=t1+ri(1,3);
    v1=a2*t1*t1+b2*t1+c2;v2=a2*t2*t2+b2*t2+c2;
    ans=(v2-v1)/(t2-t1);
    prompt="The depth \\(d\\) (in centimetres) of water in a tank \\(t\\) minutes after a valve opens is given by \\(d(t) = "+a2+"t^2 + "+b2+"t + "+c2+"\\). Find the average rate of change of the water depth, in \\(\\text{cm/min}\\), over \\(["+t1+", "+t2+"]\\).";
    sol="Evaluate \\(d(t)\\) at the endpoints: \\(d("+t1+") = "+v1+"\\) and \\(d("+t2+") = "+v2+"\\). The average rate of change is \\[\\frac{d("+t2+") - d("+t1+")}{"+t2+" - "+t1+"} = \\frac{"+v2+" - "+v1+"}{"+(t2-t1)+"} = "+ans+"\\text{ cm/min}.\\]The average rate of change is <b>\\("+ans+"\\)</b> \\(\\text{cm/min}\\).";
    params={ctx:ctx,a:a2,b:b2,c:c2,t1:t1,t2:t2};
  }
  return numq(prompt,ans,0.011,sol,params);
});

E("u4-instantaneous-estimate",4,["3.3"],2,"gen",function(){
  var a=ri(-3,4);
  var k=pick([-4,-3,-2,2,3,4,5]);
  var L=pick([-12,-9,-6,-4,-3,3,4,6,8,9,12,15]);
  var r1=L+k,r2=L+0.1*k,r3=L+0.01*k;
  var mean=Math.round(((r1+r2+r3)/3)*100)/100;
  var over=L-k;
  var key="\\("+L+"\\)";
  var ds=["\\("+fmt(r1,2)+"\\)","\\("+fmt(mean,2)+"\\)","\\("+over+"\\)"];
  return mcq("For a function \\(f\\), the average rates of change over intervals \\(["+a+", "+a+" + h]\\) are recorded as \\(h\\) approaches \\(0\\):<br>\\(h = 1\\): \\("+fmt(r1,2)+"\\)<br>\\(h = 0.1\\): \\("+fmt(r2,2)+"\\)<br>\\(h = 0.01\\): \\("+fmt(r3,2)+"\\)<br>Based on this trend, estimate the instantaneous rate of change of \\(f\\) at \\(x = "+a+"\\).",
    key,ds,
    "As \\(h\\) shrinks toward \\(0\\) through \\(1, 0.1, 0.01\\), the average rates \\("+fmt(r1,2)+", "+fmt(r2,2)+", "+fmt(r3,2)+"\\) approach \\("+L+"\\). The instantaneous rate of change at \\(x = "+a+"\\) is the limiting value of these average rates, which is <b>"+key+"</b>.",
    {a:a,k:k,L:L,r1:r1,r2:r2,r3:r3});
});

E("u4-instantaneous-meaning",4,["3.3"],1,"gen",function(){
  var mode=ri(0,2);
  var t0,rate,key,ds,prompt,sol;
  if(mode===0){
    t0=ri(2,8);rate=ri(4,15);
    prompt="Water flows into a storage tank so that \\(V(t)\\) gives the volume in litres after \\(t\\) minutes. If the instantaneous rate of change at \\(t = "+t0+"\\) is \\("+rate+"\\), what does this value represent?";
    key="The tank is filling at \\("+rate+"\\text{ L/min}\\) at \\(t = "+t0+"\\text{ min}\\)";
    ds=[
      "The tank is filling at \\("+rate+"\\text{ min/L}\\) at \\(t = "+t0+"\\text{ min}\\)",
      "The tank contains a total of \\("+rate+"\\text{ L}\\) at \\(t = "+t0+"\\text{ min}\\)",
      "The tank filled at an average of \\("+rate+"\\text{ L/min}\\) over \\("+t0+"\\text{ min}\\)"
    ];
    sol="The derivative \\(V'("+t0+") = "+rate+"\\) measures the instantaneous rate of change of volume with respect to time at the single moment \\(t = "+t0+"\\), with units \\(\\text{L/min}\\). Thus, <b>"+key+"</b>.";
  }else if(mode===1){
    t0=ri(1,5);rate=ri(50,95);
    prompt="A car travels along a highway so that \\(s(t)\\) gives its distance in kilometres after \\(t\\) hours. If the instantaneous rate of change at \\(t = "+t0+"\\) is \\("+rate+"\\), what does this value represent?";
    key="The car is travelling at \\("+rate+"\\text{ km/h}\\) at \\(t = "+t0+"\\text{ h}\\)";
    ds=[
      "The car is travelling at \\("+rate+"\\text{ h/km}\\) at \\(t = "+t0+"\\text{ h}\\)",
      "The car has travelled a total of \\("+rate+"\\text{ km}\\) at \\(t = "+t0+"\\text{ h}\\)",
      "The car averaged \\("+rate+"\\text{ km/h}\\) over the first \\("+t0+"\\text{ h}\\)"
    ];
    sol="The derivative \\(s'("+t0+") = "+rate+"\\) measures the instantaneous speed at the exact moment \\(t = "+t0+"\\), with units \\(\\text{km/h}\\). Thus, <b>"+key+"</b>.";
  }else{
    t0=ri(3,10);rate=ri(2,9);
    prompt="A bakery produces loaves of bread where \\(C(x)\\) is the total cost in dollars of baking \\(x\\) hundred loaves. If the instantaneous rate of change at \\(x = "+t0+"\\) is \\("+rate+"\\), what does this value represent?";
    key="Cost is rising at \\(\\$"+rate+"\\) per hundred loaves at \\(x = "+t0+"\\)";
    ds=[
      "Output is rising at \\("+rate+"\\) hundred loaves per dollar at \\(x = "+t0+"\\)",
      "The total cost of baking \\("+t0+"\\) hundred loaves is \\(\\$"+rate+"\\)",
      "The average cost across all \\("+t0+"\\) hundred loaves is \\(\\$"+rate+"\\)"
    ];
    sol="The derivative \\(C'("+t0+") = "+rate+"\\) gives the instantaneous rate of change of cost per unit of output at \\(x = "+t0+"\\). Thus, <b>"+key+"</b>.";
  }
  return mcq(prompt,key,ds,sol,{mode:mode,t0:t0,rate:rate});
});

E("u4-definition-h-form",4,["3.4"],2,"gen",function(){
  function P(a,b,c){
    var s="";
    if(a!==0)s+=(a===1?"":a===-1?"-":a)+"x^2";
    if(b!==0)s+=(s?(b>0?" + ":" - "):(b<0?"-":""))+(Math.abs(b)===1?"":Math.abs(b))+"x";
    if(c!==0)s+=(s?(c>0?" + ":" - "):(c<0?"-":""))+Math.abs(c);
    return s||"0";
  }
  var a=pick([-3,-2,-1,1,2,3]),b=ri(-5,5),c=ri(-6,6),x0=ri(-3,3);
  var ans=2*a*x0+b;
  var fx0=a*x0*x0+b*x0+c;
  var lin=2*a*x0+b;
  var numClean=lin===0?(""+a+"h^2"):((lin===1?"":lin===-1?"-":lin)+"h")+(a>0?" + "+a+"h^2":" - "+Math.abs(a)+"h^2");
  /* The numerator is displayed with its greatest common factor out front,
     numeric part included (Dec 10, 2026 ruling): 15h - 3h^2 is
     3h(5 - h), not h(15 - 3h). A lone h^2 term keeps the h extraction
     that the cancellation needs. */
  function gcdH(u,v){ u=Math.abs(u); v=Math.abs(v); while(v){ var t=u%v; u=v; v=t; } return u||1; }
  var gH=lin===0?1:gcdH(lin,a), linR=lin/gH, aR=a/gH;
  var factored=lin===0?("h("+a+"h)"):((gH>1?gH:"")+"h("+linR+(aR>0?" + "+(aR===1?"h":aR+"h"):" - "+(Math.abs(aR)===1?"h":Math.abs(aR)+"h"))+")");
  return numq("Use the limit definition \\(f'("+x0+") = \\lim_{h \\to 0} \\frac{f("+x0+" + h) - f("+x0+")}{h}\\) to find \\(f'("+x0+")\\) for \\(f(x) = "+P(a,b,c)+"\\).",
    ans,0.011,
    "First find \\(f("+x0+") = "+fx0+"\\) and expand \\(f("+x0+" + h)\\):\\[\\begin{aligned}f("+x0+" + h) &= "+a+"("+x0+" + h)^2"+(b>=0?" + "+b:" - "+Math.abs(b))+"("+x0+" + h)"+(c>=0?" + "+c:" - "+Math.abs(c))+" \\\\ &= "+fx0+(lin>=0?" + "+lin:" - "+Math.abs(lin))+"h"+(a>0?" + "+a:" - "+Math.abs(a))+"h^2.\\end{aligned}\\]Substitute into the limit definition and cancel \\(h\\):\\[\\begin{aligned}f'("+x0+") &= \\lim_{h \\to 0} \\frac{("+fx0+(lin>=0?" + "+lin:" - "+Math.abs(lin))+"h"+(a>0?" + "+a:" - "+Math.abs(a))+"h^2) - ("+fx0+")}{h} \\\\ &= \\lim_{h \\to 0} \\frac{"+numClean+"}{h} = \\lim_{h \\to 0} \\frac{"+factored+"}{h} = \\lim_{h \\to 0} ("+lin+(a>0?" + "+a:" - "+Math.abs(a))+"h) = "+ans+".\\end{aligned}\\]Therefore, \\(f'("+x0+") = \\) <b>\\("+ans+"\\)</b>.",
    {a:a,b:b,c:c,x0:x0});
});

E("u4-definition-identify",4,["3.4"],2,"gen",function(){
  var a,b,x0,fx0,der,expr,key,ds,tries=0;
  do{
    tries++;
    a=pick([2,3,4]);b=pick([-5,-4,-3,-2,2,3,4,5]);x0=pick([-3,-2,-1,1,2,3]);
    fx0=a*x0*x0+b*x0;
    der=2*a*x0+b;
    if(x0===der||x0===-x0){ds=null;continue;}
    var bStr=b>0?" + "+b+"x":" - "+Math.abs(b)+"x";
    var bAlt=b>0?" - "+b+"x":" + "+Math.abs(b)+"x";
    var fx0Str=fx0>=0?" - "+fx0:" + "+Math.abs(fx0);
    expr="\\lim_{h \\to 0} \\frac{"+a+"("+x0+" + h)^2"+(b>0?" + "+b:" - "+Math.abs(b))+"("+x0+" + h)"+fx0Str+"}{h}";
    key="\\(f(x) = "+a+"x^2"+bStr+"\\) at \\(x = "+x0+"\\)";
    var cands=[
      "\\(f(x) = "+a+"x^2"+bStr+"\\) at \\(x = "+(-x0)+"\\)",
      "\\(f(x) = "+a+"x^2"+bStr+"\\) at \\(x = "+der+"\\)",
      "\\(f(x) = "+b+"x^2 + "+a+"x\\) at \\(x = "+x0+"\\)",
      "\\(f(x) = "+a+"x^2"+bAlt+"\\) at \\(x = "+x0+"\\)"
    ];
    ds=[];
    for(var i=0;i<cands.length&&ds.length<3;i++){if(cands[i]!==key&&ds.indexOf(cands[i])<0)ds.push(cands[i]);}
    if(ds.length<3)ds=null;
  }while(!ds&&tries<80);
  var bStr2=b>0?" + "+b+"x":" - "+Math.abs(b)+"x";
  return mcq("The limit expression \\["+expr+"\\] represents \\(f'(a)\\) for which function \\(f\\) and value \\(x = a\\)?",
    key,ds,
    "Compare the numerator with \\(f(a + h) - f(a)\\). Replacing \\("+x0+" + h\\) with \\(x\\) in the first two terms gives \\(f(x) = "+a+"x^2"+bStr2+"\\), and checking \\(f("+x0+") = "+a+"("+x0+")^2"+(b>0?" + "+b:" - "+Math.abs(b))+"("+x0+") = "+fx0+"\\) confirms \\(a = "+x0+"\\). The limit represents <b>"+key+"</b>.",
    {a:a,b:b,x0:x0});
});

E("u4-tangent-point-slope",4,["3.5"],2,"gen",function(){
  function P(a,b,c,d){
    var s="";
    if(a!==0)s+=(a===1?"":a===-1?"-":a)+"x^3";
    if(b!==0)s+=(s?(b>0?" + ":" - "):(b<0?"-":""))+(Math.abs(b)===1?"":Math.abs(b))+"x^2";
    if(c!==0)s+=(s?(c>0?" + ":" - "):(c<0?"-":""))+(Math.abs(c)===1?"":Math.abs(c))+"x";
    if(d!==0)s+=(s?(d>0?" + ":" - "):(d<0?"-":""))+Math.abs(d);
    return s||"0";
  }
  var a,b,c,d,x0,y0,m,ans,tries=0;
  var isNormal=Math.random()<0.5;
  do{
    tries++;
    a=pick([-1,1]);b=ri(-3,3);c=ri(-4,4);d=ri(-5,5);
    x0=pick([-2,-1,1,2]);
    y0=a*x0*x0*x0+b*x0*x0+c*x0+d;
    m=3*a*x0*x0+2*b*x0+c;
    if(isNormal&&(m===0||x0%m!==0))continue;
    ans=isNormal?(y0+x0/m):(y0-m*x0);
    break;
  }while(tries<120);
  var lineType=isNormal?"normal line":"tangent line";
  var mLine=isNormal?(-1/m):m;
  var mStr=isNormal?(m>0?"-\\frac{1}{"+m+"}":"\\frac{1}{"+(-m)+"}"):""+m;
  return numq("Find the \\(y\\)-intercept of the "+lineType+" to the graph of \\(f(x) = "+P(a,b,c,d)+"\\) at \\(x = "+x0+"\\).",
    ans,0.011,
    "First find the point on the curve: \\(f("+x0+") = "+y0+"\\), giving \\(("+x0+", "+y0+")\\). Differentiate to find the tangent slope:\\[f'(x) = "+(3*a)+"x^2"+(2*b>=0?" + "+(2*b):" - "+Math.abs(2*b))+"x"+(c>=0?" + "+c:" - "+Math.abs(c))+",\\quad f'("+x0+") = "+m+".\\]"+(isNormal?"The normal slope is the negative reciprocal, \\(m_{\\perp} = "+mStr+"\\). ":"")+"Using point-slope form \\(y - ("+y0+") = "+mStr+"(x - ("+x0+"))\\) and setting \\(x = 0\\) gives \\(y = "+y0+" - ("+mLine+")("+x0+") = "+ans+"\\). The \\(y\\)-intercept is <b>\\("+ans+"\\)</b>.",
    {a:a,b:b,c:c,d:d,x0:x0,isNormal:isNormal});
});

E("u4-first-principles-setup",4,["3.6"],2,"gen",function(){
  var a=pick([2,3,4,5]),b=pick([2,3,4,5,6]),c=pick([1,2,3,4,5]);
  var x0=pick([1,2,3]);
  var bStr=" + "+b+"x",cStr=" + "+c;
  var key="\\(\\lim_{h \\to 0} \\frac{"+a+"(x + h)^2 + "+b+"(x + h) + "+c+" - ("+a+"x^2 + "+b+"x + "+c+")}{h}\\)";
  var ds=[
    "\\(\\lim_{h \\to 0} \\frac{"+a+"(x + h)^2 + "+b+"(x + h) + "+c+" - "+a+"x^2 + "+b+"x + "+c+"}{h}\\)",
    "\\(\\lim_{h \\to 0} \\frac{"+a+"("+x0+" + h)^2 + "+b+"("+x0+" + h) + "+c+" - ("+a+"("+x0+")^2 + "+b+"("+x0+") + "+c+")}{h}\\)",
    "\\(\\lim_{h \\to 0} \\frac{"+a+"x^2 + "+b+"x + "+c+" + h - ("+a+"x^2 + "+b+"x + "+c+")}{h}\\)"
  ];
  return mcq("Which limit expression correctly sets up the derivative \\(f'(x)\\) from first principles for \\(f(x) = "+a+"x^2"+bStr+cStr+"\\) before expanding?",
    key,ds,
    "By definition, \\(f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}\\). Substituting \\(x + h\\) into every \\(x\\) in \\(f(x)\\) gives \\("+a+"(x + h)^2 + "+b+"(x + h) + "+c+"\\), and subtracting the entire function \\(f(x)\\) requires brackets around \\(("+a+"x^2 + "+b+"x + "+c+")\\). The correct setup is <b>"+key+"</b>.",
    {a:a,b:b,c:c,x0:x0});
});

E("u4-notation-convert",4,["3.7"],1,"gen",function(){
  var x0=ri(-3,5),m=pick([-6,-4,-3,-2,2,3,4,5,7]);
  if(m===x0)m=7;
  var mode=ri(0,2);
  var prompt,key,ds,sol;
  if(mode===0){
    prompt="The slope of the tangent line to the curve \\(y = f(x)\\) at \\(x = "+x0+"\\) is \\("+m+"\\). Which statement expresses this in Leibniz notation?";
    key="\\(\\left.\\frac{dy}{dx}\\right|_{x="+x0+"} = "+m+"\\)";
    ds=[
      "\\(\\left.\\frac{d^2y}{dx^2}\\right|_{x="+x0+"} = "+m+"\\)",
      "\\(\\left.\\frac{dx}{dy}\\right|_{x="+x0+"} = "+m+"\\)",
      "\\(\\left.y(x)\\right|_{x="+x0+"} = "+m+"\\)"
    ];
    sol="The derivative \\(\\frac{dy}{dx}\\) evaluated at \\(x = "+x0+"\\) gives the tangent slope at that point, written \\(\\left.\\frac{dy}{dx}\\right|_{x="+x0+"} = "+m+"\\). The equivalent statement is <b>"+key+"</b>.";
  }else if(mode===1){
    prompt="Given \\(\\left.\\frac{dy}{dx}\\right|_{x="+x0+"} = "+m+"\\) for \\(y = f(x)\\), which statement is equivalent in prime notation?";
    key="\\(f'("+x0+") = "+m+"\\)";
    ds=[
      "\\(f("+x0+") = "+m+"\\)",
      "\\(f''("+x0+") = "+m+"\\)",
      "\\(f'("+m+") = "+x0+"\\)"
    ];
    sol="Leibniz notation \\(\\left.\\frac{dy}{dx}\\right|_{x="+x0+"}\\) and Lagrange prime notation \\(f'("+x0+")\\) both denote the first derivative of \\(f\\) at \\(x = "+x0+"\\). The equivalent statement is <b>"+key+"</b>.";
  }else{
    prompt="Which limit statement is equivalent to \\(f'("+x0+") = "+m+"\\)?";
    key="\\(\\lim_{h \\to 0} \\frac{f("+x0+" + h) - f("+x0+")}{h} = "+m+"\\)";
    ds=[
      "\\(\\lim_{h \\to 0} \\frac{f("+x0+" + h) + f("+x0+")}{h} = "+m+"\\)",
      "\\(\\lim_{h \\to 0} \\frac{f("+m+" + h) - f("+m+")}{h} = "+x0+"\\)",
      "\\(\\lim_{x \\to "+x0+"} f(x) = "+m+"\\)"
    ];
    sol="By the limit definition of the derivative at a point, \\(f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}\\). With \\(a = "+x0+"\\), this gives <b>"+key+"</b>.";
  }
  return mcq(prompt,key,ds,sol,{mode:mode,x0:x0,m:m});
});


E("u4-differentiable-values",4,["3.10"],2,"gen",function(){
  var a=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var k=pick([1,2,3]);
  var b=pick([-4,-3,-2,2,3,4]);
  var c=ri(-6,6);
  var other=pick([-5,-4,-3,-2,-1,1,2,3,4,5].filter(function(v){return v!==a;}));
  var absInner=a>0?"x - "+a:"x + "+(-a);
  var fStr="|"+absInner+"| + "+(k===1?"":k)+"x^2"+(b>0?" + "+b:" - "+Math.abs(b))+"x"+(c>=0?" + "+c:" - "+Math.abs(c));
  var key="All real numbers except \\(x = "+a+"\\)";
  var ds=[
    "All real numbers \\(\\mathbb{R}\\)",
    "All real numbers except \\(x = "+a+"\\) and \\(x = "+other+"\\)",
    "Only \\(x = "+a+"\\)"
  ];
  return mcq("For which values of \\(x\\) is the function \\(f(x) = "+fStr+"\\) differentiable?",
    key,ds,
    "The polynomial part \\("+(k===1?"":k)+"x^2"+(b>0?" + "+b:" - "+Math.abs(b))+"x"+(c>=0?" + "+c:" - "+Math.abs(c))+"\\) is differentiable for all real numbers. The absolute value term \\(|"+absInner+"|\\) is differentiable everywhere except at its corner where \\("+absInner+" = 0\\), namely \\(x = "+a+"\\). Thus, \\(f\\) is differentiable for <b>"+key+"</b>.",
    {a:a,k:k,b:b,c:c,other:other});
});

E("u4-derivative-zero-points",4,["3.10"],2,"gen",function(){
  var a=pick([-3,-2,-1,1,2,3]);
  var x0=ri(-6,6);
  var b=-2*a*x0;
  var c=ri(-9,9);
  var fStr=(a===1?"":a===-1?"-":a)+"x^2"+(b===0?"":(b>0?" + "+b:" - "+Math.abs(b))+"x")+(c===0?"":(c>0?" + "+c:" - "+Math.abs(c)));
  return numq("Find the value of \\(x\\) at which the derivative of \\(f(x) = "+fStr+"\\) is equal to zero.",
    x0,0.011,
    "Differentiate term by term: \\(f'(x) = "+(2*a)+"x"+(b===0?"":(b>0?" + "+b:" - "+Math.abs(b)))+"\\). Setting \\(f'(x) = 0\\) gives \\("+(2*a)+"x = "+(-b)+"\\), so \\(x = "+x0+"\\). The derivative is zero at \\(x = \\) <b>\\("+x0+"\\)</b>.",
    {a:a,b:b,c:c,x0:x0});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Reading the local minimum off a factored f' is the taught sign test in its simplest form.
E("u4-derivative-extremum-x",4,["3.12"],2,"gen",function(){
  var r1=ri(-5,3);
  var r2=ri(r1+2,6);
  var lead=pick([-3,-2,-1,1,2,3]);
  var ans=lead>0?r2:r1;
  var f1="(x "+(r1>0?"- "+r1:r1<0?"+ "+(-r1):"+ 0")+")";
  if(r1===0)f1="x";
  var f2="(x "+(r2>0?"- "+r2:r2<0?"+ "+(-r2):"+ 0")+")";
  if(r2===0)f2="x";
  var leadStr=lead===1?"":lead===-1?"-":""+lead;
  var signLeft=lead>0?"+":"-";
  var signMid=lead>0?"-":"+";
  var signRight=lead>0?"+":"-";
  return numq("The derivative of a function \\(f\\) is \\(f'(x) = "+leadStr+f1+f2+"\\). Find the \\(x\\)-coordinate of the local minimum of \\(f\\).",
    ans,0.011,
    "Setting \\(f'(x) = 0\\) gives critical numbers \\(x = "+r1+"\\) and \\(x = "+r2+"\\). Test the sign of \\(f'(x)\\) on each interval:<br>&bull; For \\(x < "+r1+"\\): \\(f'(x)\\) has sign \\("+signLeft+"\\).<br>&bull; For \\("+r1+" < x < "+r2+"\\): \\(f'(x)\\) has sign \\("+signMid+"\\).<br>&bull; For \\(x > "+r2+"\\): \\(f'(x)\\) has sign \\("+signRight+"\\).<br>A local minimum occurs where \\(f'(x)\\) changes from negative to positive, which happens at \\(x = "+ans+"\\). The \\(x\\)-coordinate of the local minimum is <b>\\("+ans+"\\)</b>.",
    {lead:lead,r1:r1,r2:r2});
});


E("u4-quotient-rule-setup",4,["3.13"],2,"gen",function(){
  var a=pick([2,3,4,5]),b=pick([1,2,3,4,5]),c=pick([2,3,4]),d=pick([1,2,3,4,5]);
  var u="("+a+"x^2 + "+b+")";
  var du="("+(2*a)+"x)";
  var v="("+c+"x - "+d+")";
  var dv="("+c+")";
  var key="\\(\\frac{"+du+v+" - "+u+dv+"}{"+v+"^2}\\)";
  var ds=[
    "\\(\\frac{"+u+dv+" - "+du+v+"}{"+v+"^2}\\)",
    "\\(\\frac{"+du+v+" - "+u+dv+"}{"+v+"}\\)",
    "\\(\\frac{"+du+v+" + "+u+dv+"}{"+v+"^2}\\)"
  ];
  return mcq("Which expression correctly sets up \\(f'(x)\\) using the Quotient Rule for \\(f(x) = \\frac{"+a+"x^2 + "+b+"}{"+c+"x - "+d+"}\\) before simplifying?",
    key,ds,
    "With numerator \\(u(x) = "+a+"x^2 + "+b+"\\) (\\(u'(x) = "+(2*a)+"x\\)) and denominator \\(v(x) = "+c+"x - "+d+"\\) (\\(v'(x) = "+c+"\\)), the Quotient Rule \\(\\frac{u'(x)v(x) - u(x)v'(x)}{[v(x)]^2}\\) gives <b>"+key+"</b>.",
    {a:a,b:b,c:c,d:d});
});

E("u4-basic-derivatives-value",4,["3.14"],2,"gen",function(){
  function P(a,b,c,d,e){
    var s="";
    if(a!==0)s+=(a===1?"":a===-1?"-":a)+"x^4";
    if(b!==0)s+=(s?(b>0?" + ":" - "):(b<0?"-":""))+(Math.abs(b)===1?"":Math.abs(b))+"x^3";
    if(c!==0)s+=(s?(c>0?" + ":" - "):(c<0?"-":""))+(Math.abs(c)===1?"":Math.abs(c))+"x^2";
    if(d!==0)s+=(s?(d>0?" + ":" - "):(d<0?"-":""))+(Math.abs(d)===1?"":Math.abs(d))+"x";
    if(e!==0)s+=(s?(e>0?" + ":" - "):(e<0?"-":""))+Math.abs(e);
    return s||"0";
  }
  var a=pick([-1,0,1,2]),b=pick([-2,-1,1,2,3]),c=ri(-4,4),d=ri(-5,5),e=ri(-6,6);
  var x0=pick([-2,-1,1,2]);
  var ans=4*a*x0*x0*x0+3*b*x0*x0+2*c*x0+d;
  var dp=P(0,4*a,3*b,2*c,d);
  return numq("Find \\(f'("+x0+")\\) for \\(f(x) = "+P(a,b,c,d,e)+"\\).",
    ans,0.011,
    "Apply the Power, Constant Multiple, and Sum/Difference Rules term by term:\\[f'(x) = "+dp+".\\]Substitute \\(x = "+x0+"\\):\\[f'("+x0+") = "+(4*a)+"("+x0+")^3 + ("+(3*b)+")("+x0+")^2 + ("+(2*c)+")("+x0+") + ("+d+") = "+ans+".\\]Thus, \\(f'("+x0+") = \\) <b>\\("+ans+"\\)</b>.",
    {a:a,b:b,c:c,d:d,e:e,x0:x0});
});

E("u4-derivative-roots-form",4,["3.14"],2,"gen",function(){
  var a=pick([2,4,6,8]),b=pick([3,6,9]),c=pick([2,3,4,5]);
  var ha=a/2,tb=b/3;
  var key="\\("+ha+"x^{-1/2} + "+tb+"x^{-2/3} - "+c+"x^{-2}\\)";
  var ds=[
    "\\("+ha+"x^{1/2} + "+tb+"x^{2/3} - "+c+"x^{-2}\\)",
    "\\("+a+"x^{-1/2} + "+b+"x^{-2/3} - "+c+"x^{-2}\\)",
    "\\("+ha+" + "+tb+" - "+c+"x^{-2}\\)"
  ];
  return mcq("Differentiate \\(f(x) = "+a+"\\sqrt{x} + "+b+"\\sqrt[3]{x} + \\frac{"+c+"}{x}\\).",
    key,ds,
    "Rewrite each term using rational and negative exponents: \\(f(x) = "+a+"x^{1/2} + "+b+"x^{1/3} + "+c+"x^{-1}\\). Applying the Power Rule to each term gives\\[f'(x) = "+a+"\\left(\\frac{1}{2}\\right)x^{-1/2} + "+b+"\\left(\\frac{1}{3}\\right)x^{-2/3} + "+c+"(-1)x^{-2} = "+ha+"x^{-1/2} + "+tb+"x^{-2/3} - "+c+"x^{-2}.\\]The derivative is <b>"+key+"</b>.",
    {a:a,b:b,c:c});
});

E("u4-higher-derivative-expression",4,["3.15"],2,"gen",function(){
  function P(a,b,c,d,e){
    var s="";
    if(a!==0)s+=(a===1?"":a===-1?"-":a)+"x^4";
    if(b!==0)s+=(s?(b>0?" + ":" - "):(b<0?"-":""))+(Math.abs(b)===1?"":Math.abs(b))+"x^3";
    if(c!==0)s+=(s?(c>0?" + ":" - "):(c<0?"-":""))+(Math.abs(c)===1?"":Math.abs(c))+"x^2";
    if(d!==0)s+=(s?(d>0?" + ":" - "):(d<0?"-":""))+(Math.abs(d)===1?"":Math.abs(d))+"x";
    if(e!==0)s+=(s?(e>0?" + ":" - "):(e<0?"-":""))+Math.abs(e);
    return s||"0";
  }
  var a=pick([1,2,3]),b=pick([-3,-2,-1,1,2,3]),c=pick([-5,-4,-3,-2,2,3,4,5]),d=ri(-6,6),e=ri(-6,6);
  var key="\\("+P(0,0,12*a,6*b,2*c)+"\\)";
  var ds=[
    "\\("+P(0,4*a,3*b,2*c,d)+"\\)",
    "\\("+P(0,0,0,24*a,6*b)+"\\)",
    "\\("+P(0,0,12*a,6*b,c)+"\\)"
  ];
  return mcq("Find the second derivative \\(f''(x)\\) of \\(f(x) = "+P(a,b,c,d,e)+"\\).",
    key,ds,
    "First differentiate \\(f(x)\\) to find \\(f'(x)\\):\\[f'(x) = "+P(0,4*a,3*b,2*c,d)+".\\]Differentiate \\(f'(x)\\) once more to obtain \\(f''(x)\\):\\[f''(x) = "+P(0,0,12*a,6*b,2*c)+".\\]Therefore, \\(f''(x) = \\) <b>"+key+"</b>.",
    {a:a,b:b,c:c,d:d,e:e});
});

E("u4-chain-rule-power-fraction",4,["3.16"],2,"gen",function(){
  var a=pick([2,3,4,5]),b=pick([1,2,3,4,5,7]);
  var mode=ri(0,1);
  var inner=a+"x + "+b;
  var prompt,key,ds,sol;
  /* Dec 10, 2026: solution-only alternate form when the inside of
     the root or power has a common factor, with that factor brought
     out front (a square root of it stays when it is not a square);
     keys and options are untouched. */
  function G(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
  var g=G(a,b), both="";
  if(g>1){var s=Math.round(Math.sqrt(g)); if(s*s!==g)s=1;
    var r=g/(s*s), li=(a/g===1?"x":(a/g)+"x")+" + "+(b/g), red;
    if(mode===0){var t=G(a,2*s*r), p=a/t, q=2*s*r/t;
      red="\\frac{"+(p===1&&r>1?"":p)+(r>1?"\\sqrt{"+r+"}":"")+"}{"+(q===1?"":q)+"\\sqrt{"+li+"}}";}
    else{var m=3*a*s, t2=G(m,2), p2=m/t2, q2=2/t2,
        coef=r>1?(p2===1?"\\sqrt{"+r+"}":p2+"\\sqrt{"+r+"}"):p2;
      red=(q2===1?coef:"\\frac{"+coef+"}{"+q2+"}")+"("+li+")^{1/2}";}
    both=" This can also be written as \\( f'(x) = "+red+" \\), and either form is acceptable as a final answer.";}
  if(mode===0){
    var mult=a%2===0?"\\frac{"+(a/2)+"}{\\sqrt{"+inner+"}}":"\\frac{"+a+"}{2\\sqrt{"+inner+"}}";
    var noChain=a%2===0?"\\frac{1}{2\\sqrt{"+inner+"}}":"\\frac{1}{2\\sqrt{"+inner+"}}";
    var noDrop=a%2===0?"\\frac{"+(a/2)+"}{("+inner+")^{3/2}}":"\\frac{"+a+"}{2("+inner+")^{3/2}}";
    var twice=a%2===0?"\\frac{"+(a*a/2)+"}{\\sqrt{"+inner+"}}":"\\frac{"+(a*a)+"}{2\\sqrt{"+inner+"}}";
    prompt="Differentiate \\(f(x) = \\sqrt{"+inner+"}\\).";
    key="\\("+mult+"\\)";
    ds=["\\("+noChain+"\\)","\\("+noDrop+"\\)","\\("+twice+"\\)"];
    sol="Write \\(f(x) = ("+inner+")^{1/2}\\). By the Power and Chain Rules, \\[f'(x) = \\frac{1}{2}("+inner+")^{-1/2} \\cdot "+a+" = "+mult+".\\]The derivative is <b>"+key+"</b>.";
  }else{
    var coef=a%2===0?(3*(a/2))+"("+inner+")^{1/2}":"\\frac{"+(3*a)+"}{2}("+inner+")^{1/2}";
    var noChain2="\\frac{3}{2}("+inner+")^{1/2}";
    var noDrop2=a%2===0?(3*(a/2))+"("+inner+")^{3/2}":"\\frac{"+(3*a)+"}{2}("+inner+")^{3/2}";
    var twice2=a%2===0?(3*(a*a/2))+"("+inner+")^{1/2}":"\\frac{"+(3*a*a)+"}{2}("+inner+")^{1/2}";
    prompt="Differentiate \\(f(x) = ("+inner+")^{3/2}\\).";
    key="\\("+coef+"\\)";
    ds=["\\("+noChain2+"\\)","\\("+noDrop2+"\\)","\\("+twice2+"\\)"];
    sol="Applying the Power and Chain Rules gives \\[f'(x) = \\frac{3}{2}("+inner+")^{1/2} \\cdot "+a+" = "+coef+".\\]The derivative is <b>"+key+"</b>.";
  }
  sol+=both;
  return mcq(prompt,key,ds,sol,{mode:mode,a:a,b:b});
});


// Level 3 audit Nov 29, 2026: retagged 3 to 2. Same routine as u4-implicit: indicator 3.18 names the performance, and the options are the candidate results of carrying it out.
E("u4-implicit-expression",4,["3.18"],2,"gen",function(){
  /* Dec 10, 2026 (later ruling): 4ac = b^2 is the degenerate case,
     the relation a perfect square and dy/dx a constant. In these
     ranges it is (2,4,2) alone, 2x^2 + 4xy + 2y^2 = 2(x + y)^2 with
     dy/dx = -1, so it is redrawn. */
  var a,b,c;
  do{ a=pick([2,3,4,5]); b=pick([2,3,4,5]); c=pick([2,3,4]); }while(4*a*c===b*b);
  var k=ri(5,20);
  var key="\\(\\frac{dy}{dx} = \\frac{-"+(2*a)+"x - "+b+"y}{"+b+"x + "+(2*c)+"y}\\)";
  var ds=[
    "\\(\\frac{dy}{dx} = \\frac{"+(2*a)+"x + "+b+"y}{"+b+"x + "+(2*c)+"y}\\)",
    "\\(\\frac{dy}{dx} = \\frac{-"+(2*a)+"x - "+b+"}{"+(2*c)+"y}\\)",
    "\\(\\frac{dy}{dx} = -"+(2*a)+"x - "+b+"y - "+b+"x\\frac{dy}{dx} - "+(2*c)+"y\\)"
  ];
  /* Dec 10, 2026: solution-only alternate form when the numerator
     and denominator share a divisor, or the same linear factor
     (2x^2 + 4xy + 2y^2, where the quotient is -1); keys and options
     are untouched. */
  function G(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
  function XY(p,q){var s=(p<0?"-":"")+(Math.abs(p)===1?"x":Math.abs(p)+"x");
    return s+(q<0?" - ":" + ")+(Math.abs(q)===1?"y":Math.abs(q)+"y");}
  var g=G(G(2*a,b),2*c), both="";
  if(4*a*c===b*b){var t=G(2*a,b);
    both=" This can also be written as \\( \\frac{dy}{dx} = "+(b/t===1?-(2*a/t):"-\\frac{"+(2*a/t)+"}{"+(b/t)+"}")+" \\), and either form is acceptable as a final answer.";}
  else if(g>1) both=" This can also be written as \\( \\frac{dy}{dx} = \\frac{"+XY(-2*a/g,-b/g)+"}{"+XY(b/g,2*c/g)+"} \\), and either form is acceptable as a final answer.";
  return mcq("Use implicit differentiation to find \\(\\frac{dy}{dx}\\) for the relation \\("+a+"x^2 + "+b+"xy + "+c+"y^2 = "+k+"\\).",
    key,ds,
    "Differentiate both sides with respect to \\(x\\), applying the Product Rule to \\("+b+"xy\\) and the Chain Rule to \\("+c+"y^2\\):\\[\\begin{aligned}"+(2*a)+"x + "+b+"y + "+b+"x\\frac{dy}{dx} + "+(2*c)+"y\\frac{dy}{dx} &= 0 \\\\ ("+b+"x + "+(2*c)+"y)\\frac{dy}{dx} &= -"+(2*a)+"x - "+b+"y \\\\ \\frac{dy}{dx} &= \\frac{-"+(2*a)+"x - "+b+"y}{"+b+"x + "+(2*c)+"y}.\\end{aligned}\\]Therefore, <b>"+key+"</b>."+both,
    {a:a,b:b,c:c,k:k});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Same routine as u4-implicit-second: indicator 3.20 names the performance.
E("u4-implicit-second-hyperbola",4,["3.20"],2,"gen",function(){
  var triples=[[5,3,4],[5,4,3],[10,6,8],[10,8,6],[13,5,12],[13,12,5]];
  var tr=pick(triples);
  var x0=tr[0]*(Math.random()<0.5?1:-1);
  var y0=tr[1]*(Math.random()<0.5?1:-1);
  var k=tr[2]*tr[2];
  var ans=Math.round((-k/(y0*y0*y0))*10000)/10000;
  return numq("Consider the hyperbola \\(x^2 - y^2 = "+k+"\\). Use implicit differentiation to find \\(\\frac{d^2y}{dx^2}\\) at the point \\(("+x0+", "+y0+")\\). Round your answer to two decimal places if necessary.",
    ans,0.011,
    "Differentiate \\(x^2 - y^2 = "+k+"\\) implicitly with respect to \\(x\\):\\[2x - 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{x}{y}.\\]Differentiate a second time using the Quotient Rule:\\[\\frac{d^2y}{dx^2} = \\frac{y(1) - x\\frac{dy}{dx}}{y^2} = \\frac{y - x\\left(\\frac{x}{y}\\right)}{y^2} = \\frac{y^2 - x^2}{y^3} = \\frac{-"+k+"}{y^3}.\\]At \\(("+x0+", "+y0+")\\), \\(\\frac{d^2y}{dx^2} = \\frac{-"+k+"}{("+y0+")^3} = "+fmt(ans,4)+"\\). The second derivative is <b>\\("+fmt(ans,4)+"\\)</b>.",
    {x0:x0,y0:y0,k:k});
});

/* ============ External drafting pilot swap tranche (November 18, 2026) ============
   Three entries drafted externally (ChatGPT) under the same External
   Authoring Pack and Math 3208 Unit 4 pilot assignment, completing the
   pilot unit at the full 22 assigned entries. These are the three
   entries rejected from the Gemini tranche above; the ChatGPT versions
   passed the comparison intake sweep (3,000 draws per entry, keys
   recomputed independently, zero defects), and Jason approved the
   swap on November 18, 2026. Two mechanical integration repairs: the
   restated key is wrapped in bold at the end of the two generator
   solutions (the variant set keeps the pack worked example's
   unwrapped style), and u4-motion-direction's option wording is
   aligned to its prompt (forward and backward). Intake report:
   Pilot-Intake-Report-Math-3208-ChatGPT-2026-11-18 (review apps goal
   files). */

E("u4-differentiability-point", 4, ["3.8"], 2, "gen", function () {
  const a = pick([-4, -3, -2, 1, 2, 3, 4]), y = ri(2, 9), leftSlope = ri(2, 5);
  const A = pick([-3, -2, 2, 3]), mode = pick(["smooth", "corner", "jump"]);
  const rightSlope = mode === "corner" ? leftSlope + ri(1, 3) : leftSlope;
  const rightValue = mode === "jump" ? y + ri(1, 3) : y;
  const shifted = "(x" + (a < 0 ? "+" : "-") + Math.abs(a) + ")";
  function P(A, B, C) { return (A ? A + shifted + "^2+" : "") + B + shifted + "+" + C; }
  const options = [
    "Yes. The branches meet at the join and have equal slopes there.",
    "No. The branches meet at the join but have unequal slopes there.",
    "No. The branches approach different values at their join point.",
    "Yes. The two branches approach different values at the join point."
  ];
  const index = { smooth: 0, corner: 1, jump: 2 }[mode];
  return mcq(
    "Is \\(f\\) differentiable at \\(x=" + a + "\\), and why? " +
      "\\[f(x)=\\begin{cases}" + P(0, leftSlope, y) + ",&x\\lt " + a + "\\\\" +
      P(A, rightSlope, rightValue) + ",&x\\ge " + a + ".\\end{cases}\\]",
    options[index], options.filter((_, i) => i !== index),
    "At \\(x=" + a + "\\), the left-hand limit is \\(" + y + "\\), and the right-hand limit and \\(f(" + a +
      ")\\) equal \\(" + rightValue + "\\). " +
      (mode === "jump" ? "The limits differ, so \\(f\\) is discontinuous there. Differentiability requires continuity. " :
        "The limits agree with the function value, so \\(f\\) is continuous. The left branch has slope \\(" +
        leftSlope + "\\). The derivative of the right branch is \\(" + 2 * A + shifted + "+" + rightSlope +
        "\\), which gives a right-hand slope of \\(" + rightSlope + "\\) at the join. ") + "<b>" + options[index] + "</b>",
    { a, y, leftSlope, A, rightSlope, rightValue, mode }
  );
});

E("u4-product-rule-derive", 4, ["3.13"], 2, "var", varset([
  function () {
    return mcq(
      "Let \\(u=x^3+2\\) and \\(v=x^2+4\\). Using \\(u'\\) and \\(v'\\) for their derivatives, " +
        "which expression gives \\((uv)'\\) before substitution or simplification?",
      "\\((u')v+u(v')\\)",
      ["\\((u')(v')\\)", "\\((u')+(v')\\)", "\\((u')v-u(v')\\)"],
      "Differentiate the first factor and keep the second to get \\((u')v\\). Keep the first factor and " +
        "differentiate the second to get \\(u(v')\\). Add the two terms. The unsimplified rule is \\((u')v+u(v')\\).",
      { variant: "unsimplified", uCoefficients: [1, 0, 0, 2], vCoefficients: [1, 0, 4] }
    );
  },
  function () {
    const key = "\\(U_h\\frac{V_h-V}{h}+V\\frac{U_h-U}{h}\\)";
    return mcq(
      "For differentiable functions \\(u\\) and \\(v\\), write \\(U=u(x)\\), \\(V=v(x)\\), \\(U_h=u(x+h)\\), " +
        "and \\(V_h=v(x+h)\\). The product-rule derivation starts with \\(\\lim_{h\\to0}\\frac{U_hV_h-UV}{h}\\). " +
        "Insert \\(-U_hV+U_hV\\) in the numerator. Which expression is the next line inside the limit after regrouping?",
      key,
      ["\\(\\frac{U_h-U}{h}\\cdot\\frac{V_h-V}{h}\\)", "\\(\\frac{U_h-U}{h}+\\frac{V_h-V}{h}\\)",
        "\\(U_h\\frac{V_h-V}{h}-V\\frac{U_h+U}{h}\\)"],
      "Group the numerator as \\((U_hV_h-U_hV)+(U_hV-UV)\\). Factor \\(U_h\\) from the first group " +
        "and \\(V\\) from the second, then divide each group by \\(h\\). The next line inside the limit is " + key + ".",
      { variant: "insert-u-shifted-v", insertedTerm: "U_h V" }
    );
  },
  function () {
    const key = "\\(V_h\\frac{U_h-P}{h}+P\\frac{V_h-Q}{h}\\)";
    return mcq(
      "Suppose \\(p\\) and \\(q\\) are differentiable at \\(x=a\\). Write \\(P=p(a)\\), \\(Q=q(a)\\), " +
        "\\(U_h=p(a+h)\\), and \\(V_h=q(a+h)\\). To derive \\((pq)'(a)\\), start with " +
        "\\(\\lim_{h\\to0}\\frac{U_hV_h-PQ}{h}\\) and split the numerator into two groups using \\(PV_h\\). " +
        "Which expression goes inside the limit after factoring each group?",
      key,
      ["\\(\\frac{U_h-P}{h}\\cdot\\frac{V_h-Q}{h}\\)", "\\(\\frac{U_h-P}{h}+\\frac{V_h-Q}{h}\\)",
        "\\(V_h\\frac{U_h-P}{h}-P\\frac{V_h+Q}{h}\\)"],
      "Subtract \\(PV_h\\) in the first group and add it back in the second. This gives " +
        "\\((U_hV_h-PV_h)+(PV_h-PQ)\\). Factoring the first group by \\(V_h\\) and the second by \\(P\\), " +
        "then dividing by \\(h\\), gives \\(V_h\\frac{U_h-P}{h}+P\\frac{V_h-Q}{h}\\).",
      { variant: "insert-p-q-shifted-at-a", insertedTerm: "P V_h" }
    );
  }
]));

E("u4-motion-direction", 4, ["3.17"], 2, "gen", function () {
  const a = ri(2, 5), A = pick([-3, -2, 2, 3]);
  const mode = pick(["forward", "backward", "rest"]);
  const targetVelocity = mode === "forward" ? ri(2, 8) : mode === "backward" ? ri(-8, -2) : 0;
  const targetPosition = mode === "forward" ? ri(-9, -2) : mode === "backward" ? ri(10, 19) : ri(2, 9);
  const B = targetVelocity - 2 * A * a, C = targetPosition - A * a ** 2 - B * a;
  function term(value, variable) {
    return value === 0 ? "" : (value < 0 ? "-" : "+") + Math.abs(value) + variable;
  }
  function P() { return A + "t^2" + term(B, "t") + term(C, ""); }
  function option(value, direction) {
    const motion = { forward: "moving forward", backward: "moving backward", rest: "momentarily at rest" };
    return "\\(v(" + a + ")=" + value + "\\), so the particle is " + motion[direction] + ".";
  }
  const velocity = 2 * A * a + B, position = A * a ** 2 + B * a + C;
  const key = option(velocity, mode);
  return mcq(
    "A particle moves on a straight line. Its position is \\(s(t)=" + P() + "\\) metres, where \\(t\\) is in seconds " +
      "and the positive direction is forward. Which statement gives its velocity in metres per second and describes its " +
      "motion at \\(t=" + a + "\\)?",
    key,
    [option(velocity, mode === "forward" ? "rest" : "forward"), option(position, "forward"), option(position, "backward")],
    "Velocity is the derivative of position, so \\(v(t)=s'(t)=" + 2 * A + "t" + term(B, "") +
      "\\). At \\(t=" + a + "\\), \\(v(" + a + ")=" + "(" + 2 * A + ")(" + a + ")" + term(B, "") +
      "=" + velocity + "\\). A positive velocity means forward, a negative velocity means backward, and zero velocity " +
      "means instantaneous rest. Here <b>" + key + "</b>",
    { A, B, C, a, mode, targetVelocity, targetPosition }
  );
});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key. Entries carry the
   cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them. */
// CRMARKS: cpt-c-deriv-definition=7
// CRMARKS: cpt-c-tangent-line=4
// BIMODAL: cpt-c-deriv-definition=a
// BIMODAL: cpt-c-tangent-line=a
E("cpt-c-deriv-product-trig",4,["3.14","3.16"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = x^4 \\cos(x^3)\\)",
    "\\(x^3\\left[4\\cos(x^3) - 3x^3\\sin(x^3)\\right]\\)",
    ["\\(-12x^5\\sin(x^3)\\)","\\(x^3\\left[4\\cos(x^3) + 3x^3\\sin(x^3)\\right]\\)","\\(4x^3\\left[\\cos(x^3) - x^3\\sin(x^3)\\right]\\)"],
    "Use the product rule, with the chain rule on \\(\\cos(x^3)\\): \\[ y' = 4x^3\\cos(x^3) + x^4\\left(-\\sin(x^3)\\right)(3x^2) = 4x^3\\cos(x^3) - 3x^6\\sin(x^3) \\] Factoring out \\(x^3\\) gives <b>\\(x^3\\left[4\\cos(x^3) - 3x^3\\sin(x^3)\\right]\\)</b>.",
    {src:"CPT-C Q2A"});}
]));
E("cpt-c-deriv-quotient-radical",4,["3.14","3.16"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\frac{4x}{\\sqrt{x^2 + 3}}\\)",
    "\\(\\frac{12}{(x^2 + 3)^{3/2}}\\)",
    ["\\(\\frac{4(2x^2 + 3)}{(x^2 + 3)^{3/2}}\\)","\\(\\frac{4(x^2 - 3)}{(x^2 + 3)^{3/2}}\\)","\\(\\frac{6}{(x^2 + 3)^{3/2}}\\)"],
    "Write \\(y = 4x(x^2 + 3)^{-1/2}\\) and use the product rule with the chain rule: \\[ y' = 4(x^2 + 3)^{-1/2} + 4x\\left(-\\tfrac{1}{2}\\right)(x^2 + 3)^{-3/2}(2x) = \\frac{4(x^2 + 3) - 4x^2}{(x^2 + 3)^{3/2}} = \\frac{12}{(x^2 + 3)^{3/2}} \\] The derivative is <b>\\(\\frac{12}{(x^2 + 3)^{3/2}}\\)</b>.",
    {src:"CPT-C Q2B"});}
]));
E("cpt-c-deriv-implicit",4,["3.18"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(x^2 y^5 = \\cos(4y)\\)",
    "\\(\\frac{-2xy^5}{5x^2 y^4 + 4\\sin(4y)}\\)",
    ["\\(\\frac{2xy^5}{5x^2 y^4 - 4\\sin(4y)}\\)","\\(\\frac{-2xy^5}{5x^2 y^4 - 4\\sin(4y)}\\)","\\(\\frac{2xy^5}{5x^2 y^4 + 4\\sin(4y)}\\)"],
    "Differentiate both sides with respect to \\(x\\), treating \\(y\\) as a function of \\(x\\): \\[ 2xy^5 + 5x^2 y^4 y' = -4\\sin(4y)\\, y' \\] Collect the \\(y'\\) terms: \\(y'\\left(5x^2 y^4 + 4\\sin(4y)\\right) = -2xy^5\\), so <b>\\(y' = \\frac{-2xy^5}{5x^2 y^4 + 4\\sin(4y)}\\)</b>.",
    {src:"CPT-C Q2D"});}
]));
E("cpt-c-deriv-definition",4,["3.6"],2,"var",varset([
  function(){return mcq("Use the definition of the derivative to differentiate \\(f(x) = \\frac{3x - 4}{3 - x}\\)",
    "\\(\\frac{5}{(3 - x)^2}\\)",
    ["\\(\\frac{-5}{(3 - x)^2}\\)","\\(\\frac{5}{3 - x}\\)","\\(\\frac{1}{(3 - x)^2}\\)"],
    "By the definition, \\[ f'(x) = \\lim_{h \\to 0} \\frac{1}{h}\\left[\\frac{3(x + h) - 4}{3 - (x + h)} - \\frac{3x - 4}{3 - x}\\right] \\] Putting the difference over the common denominator \\((3 - x - h)(3 - x)\\), the numerator simplifies to \\(5h\\): \\[ f'(x) = \\lim_{h \\to 0} \\frac{5h}{h(3 - x - h)(3 - x)} = \\lim_{h \\to 0} \\frac{5}{(3 - x - h)(3 - x)} = \\frac{5}{(3 - x)^2} \\] The derivative is <b>\\(\\frac{5}{(3 - x)^2}\\)</b>.",
    {src:"CPT-C Q4a"});}
]));
E("cpt-c-tangent-line",4,["3.5"],2,"var",varset([
  function(){return mcq("Find the equation of the tangent line to the curve \\(f(x) = \\frac{3x - 4}{3 - x}\\) at the point \\(x = 2\\)",
    "\\(y = 5x - 8\\)",
    ["\\(y = 5x + 8\\)","\\(y = -5x - 8\\)","\\(y = 5x - 2\\)"],
    "The point: \\(f(2) = \\frac{3(2) - 4}{3 - 2} = 2\\). The slope: \\(f'(x) = \\frac{5}{(3 - x)^2}\\), so \\(f'(2) = \\frac{5}{1} = 5\\). The tangent line is \\(y - 2 = 5(x - 2)\\), which simplifies to <b>\\(y = 5x - 8\\)</b>.",
    {src:"CPT-C Q4b"});}
]));
E("cpt-s-deriv-product-trig",4,["3.14","3.16"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = x^5 \\sin(x^4)\\)",
    "\\(x^4\\left[5\\sin(x^4) + 4x^4\\cos(x^4)\\right]\\)",
    ["\\(20x^7\\cos(x^4)\\)","\\(x^4\\left[5\\sin(x^4) - 4x^4\\cos(x^4)\\right]\\)","\\(5x^4\\left[\\sin(x^4) + x^4\\cos(x^4)\\right]\\)"],
    "Use the product rule, with the chain rule on \\(\\sin(x^4)\\): \\[ y' = 5x^4\\sin(x^4) + x^5\\cos(x^4)(4x^3) = 5x^4\\sin(x^4) + 4x^8\\cos(x^4) \\] Factoring out \\(x^4\\) gives <b>\\(x^4\\left[5\\sin(x^4) + 4x^4\\cos(x^4)\\right]\\)</b>.",
    {src:"CPT-S P5"});}
]));
E("cpt-s-deriv-quotient-radical",4,["3.14","3.16"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\frac{5x}{\\sqrt{x^4 + 2}}\\)",
    "\\(\\frac{5(2 - x^4)}{(x^4 + 2)^{3/2}}\\)",
    ["\\(\\frac{5(3x^4 + 2)}{(x^4 + 2)^{3/2}}\\)","\\(\\frac{5(x^4 - 2)}{(x^4 + 2)^{3/2}}\\)","\\(\\frac{10}{(x^4 + 2)^{3/2}}\\)"],
    "Write \\(y = 5x(x^4 + 2)^{-1/2}\\) and use the product rule with the chain rule: \\[ y' = 5(x^4 + 2)^{-1/2} + 5x\\left(-\\tfrac{1}{2}\\right)(x^4 + 2)^{-3/2}(4x^3) = \\frac{5(x^4 + 2) - 10x^4}{(x^4 + 2)^{3/2}} = \\frac{5(2 - x^4)}{(x^4 + 2)^{3/2}} \\] The derivative is <b>\\(\\frac{5(2 - x^4)}{(x^4 + 2)^{3/2}}\\)</b>.",
    {src:"CPT-S P6"});}
]));
E("cpt-s-deriv-implicit",4,["3.18"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(x^4 y^3 = \\sin(5y)\\)",
    "\\(\\frac{-4x^3 y^3}{3x^4 y^2 - 5\\cos(5y)}\\)",
    ["\\(\\frac{4x^3 y^3}{3x^4 y^2 - 5\\cos(5y)}\\)","\\(\\frac{-4x^3 y^3}{3x^4 y^2 + 5\\cos(5y)}\\)","\\(\\frac{4x^3 y^3}{3x^4 y^2 + 5\\cos(5y)}\\)"],
    "Differentiate both sides with respect to \\(x\\), treating \\(y\\) as a function of \\(x\\): \\[ 4x^3 y^3 + 3x^4 y^2 y' = 5\\cos(5y)\\, y' \\] Collect the \\(y'\\) terms: \\(y'\\left(3x^4 y^2 - 5\\cos(5y)\\right) = -4x^3 y^3\\), so <b>\\(y' = \\frac{-4x^3 y^3}{3x^4 y^2 - 5\\cos(5y)}\\)</b>.",
    {src:"CPT-S P8"});}
]));
E("cpt-s-deriv-definition",4,["3.6"],2,"var",varset([
  function(){return mcq("Use the definition of the derivative to find \\(f'(x)\\) if \\(f(x) = \\frac{4x - 7}{4 - x}\\)",
    "\\(\\frac{9}{(4 - x)^2}\\)",
    ["\\(\\frac{-9}{(4 - x)^2}\\)","\\(\\frac{23}{(4 - x)^2}\\)","\\(\\frac{9}{4 - x}\\)"],
    "By the definition, \\[ f'(x) = \\lim_{h \\to 0} \\frac{1}{h}\\left[\\frac{4(x + h) - 7}{4 - (x + h)} - \\frac{4x - 7}{4 - x}\\right] \\] Putting the difference over the common denominator \\((4 - x - h)(4 - x)\\), the numerator simplifies to \\(9h\\): \\[ f'(x) = \\lim_{h \\to 0} \\frac{9h}{h(4 - x - h)(4 - x)} = \\lim_{h \\to 0} \\frac{9}{(4 - x - h)(4 - x)} = \\frac{9}{(4 - x)^2} \\] The derivative is <b>\\(\\frac{9}{(4 - x)^2}\\)</b>.",
    {src:"CPT-S P12"});}
]));
E("cpt-s-tangent-line",4,["3.5"],2,"var",varset([
  function(){return mcq("Find the equation of the tangent line to the curve \\(f(x) = \\frac{4x - 7}{4 - x}\\) at \\(x = 3\\)",
    "\\(y - 5 = 9(x - 3)\\)",
    ["\\(y - 5 = 11(x - 3)\\)","\\(y - 5 = -3(x - 3)\\)","\\(y - 5 = -9(x - 3)\\)"],
    "The point: \\(f(3) = \\frac{4(3) - 7}{4 - 3} = 5\\). The slope: \\(f'(x) = \\frac{9}{(4 - x)^2}\\), so \\(f'(3) = \\frac{9}{1} = 9\\). The tangent line is <b>\\(y - 5 = 9(x - 3)\\)</b>.",
    {src:"CPT-S P13"});}
]));
/* Route 2 extension build, November 30, 2026 (Math 3208 Sketch 4,
   "Make it differentiable", built at Level 2 on Jason's ruling of the
   same day): the sketch does not pass at Level 3, because with the
   parameters written in the open as the unknowns the work is the
   taught differentiability checklist at the join, continuity and
   matching derivatives, applied in the taught order; Jason approved
   it at Level 2. The bank has no twin: u4-differentiability-point
   judges a given piecewise function as smooth, corner or jump, and
   u4-differentiability-why is graph-based; neither chooses parameters
   to force differentiability. The left-hand piece and the join point
   vary from deal to deal, and the claimed values are built to satisfy
   at most one of the two conditions (the slope only, continuity only,
   or neither), except in control deals, about two in five, where the
   claim is fully correct, so always answering "incorrect" fails. */
E("u4-differentiable-params",4,["3.8","3.9"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var k=1;k<parts.length;k++)s+=parts[k].neg?" - "+parts[k].term:" + "+parts[k].term;return s;}
  function ev(cs,x){var v=0;for(var i=0;i<cs.length;i++)v=v*x+cs[i];return v;}
  function dv(cs){var n=cs.length-1,out=[];for(var i=0;i<cs.length-1;i++)out.push(cs[i]*(n-i));return out;}
  function par(v){return v<0?"("+v+")":""+v;}
  var j=pick([-2,-1,1,2,3]), cs;
  if(Math.random()<0.25){ j=pick([-2,-1,1,2]); cs=[1,0,pick([-3,0,3]),0]; }
  else cs=[pick([1,1,2,3,-1]),pick([-3,-2,-1,0,1,2,3]),pick([-4,-3,-2,-1,0,1,2,3,4])];
  var Lj=ev(cs,j), dj=ev(dv(cs),j), aT=dj, bT=Lj-aT*j;
  var type=pick(["control","control","slope","cont","neither"]), aC, bC;
  if(type==="control"){ aC=aT; bC=bT; }
  else if(type==="slope"){ aC=aT; bC=bT+pick([-3,-2,-1,1,2,3]); }
  else if(type==="cont"){ aC=aT+pick([-2,-1,1,2]); bC=Lj-aC*j; }
  else { aC=aT+pick([-2,-1,1,2]); do{ bC=bT+pick([-3,-2,-1,1,2,3]); }while(aC*j+bC===Lj); }
  var der=P(dv(cs)), claimVal=aC*j+bC, sol, answers;
  var prompt="The function \\(f\\) is defined by \\[f(x) = \\begin{cases} "+P(cs)+", & x \\le "+j+" \\\\ ax + b, & x \\gt "+j+". \\end{cases}\\] A classmate claims that with \\(a = "+aC+"\\) and \\(b = "+bC+"\\), the function \\(f\\) is differentiable at \\(x = "+j+"\\). State whether the claim is correct. Determine the values of \\(a\\) and \\(b\\) that make \\(f\\) differentiable at \\(x = "+j+"\\), and explain why both conditions for differentiability at the join are needed. (3 marks)";
  if(type==="control"){
    sol="The claim is correct (1 mark). Check the two conditions for differentiability at \\(x = "+j+"\\). Continuity: the right branch at \\(x = "+j+"\\) is \\("+aC+" \\cdot "+par(j)+" + "+par(bC)+" = "+Lj+"\\), which equals the left branch's value \\(f("+j+") = "+Lj+"\\), so the branches meet there. Derivatives: the left branch has \\(f'(x) = "+der+"\\), giving \\("+dj+"\\) at \\(x = "+j+"\\), and the right branch has slope \\(a = "+aC+"\\), so the slopes agree (1 mark). Both conditions are needed in general: continuity alone would still allow a corner where the slopes differ, and matching slopes alone would still allow a jump where the branches fail to meet. Here the claimed values satisfy both conditions, so the values that make \\(f\\) differentiable at \\(x = "+j+"\\) are <b>\\(a = "+aT+"\\) and \\(b = "+bT+"\\)</b>, exactly as claimed (1 mark).";
    answers=["correct; a = "+aT+" and b = "+bT,"the claim is correct; a = "+aT+" and b = "+bT,"correct, a = "+aT+", b = "+bT];
  } else if(type==="slope"){
    sol="The claim is incorrect (1 mark). The derivative condition holds: the left branch has \\(f'(x) = "+der+"\\), so matching slopes at \\(x = "+j+"\\) requires \\(a = "+dj+"\\), and the claim does have \\(a = "+aC+"\\). But the continuity condition fails: the right branch at \\(x = "+j+"\\) is \\("+aC+" \\cdot "+par(j)+" + "+par(bC)+" = "+claimVal+"\\), while the left branch's value is \\(f("+j+") = "+Lj+"\\). The branches do not meet, so \\(f\\) is not continuous at \\(x = "+j+"\\), and a function that is not continuous at a point cannot be differentiable there; the failed condition is continuity (1 mark). Solving the continuity condition \\(a \\cdot "+par(j)+" + b = "+Lj+"\\) with \\(a = "+aT+"\\) gives \\(b = "+bT+"\\). Matching the slope alone is not enough: a line with the correct slope can still sit at the wrong height and leave a jump at the join. The values that make \\(f\\) differentiable at \\(x = "+j+"\\) are <b>\\(a = "+aT+"\\) and \\(b = "+bT+"\\)</b> (1 mark).";
    answers=["incorrect; a = "+aT+" and b = "+bT,"the claim is incorrect; a = "+aT+" and b = "+bT,"incorrect, a = "+aT+", b = "+bT];
  } else if(type==="cont"){
    sol="The claim is incorrect (1 mark). The continuity condition holds: the right branch at \\(x = "+j+"\\) is \\("+aC+" \\cdot "+par(j)+" + "+par(bC)+" = "+Lj+"\\), matching the left branch's value \\(f("+j+") = "+Lj+"\\), so the branches meet there. But the derivative condition fails: the left branch has \\(f'(x) = "+der+"\\), giving slope \\("+dj+"\\) at \\(x = "+j+"\\), while the right branch has slope \\(a = "+aC+"\\). The branches meet at different angles, so the graph has a corner at the join and \\(f\\) is not differentiable there; the failed condition is matching derivatives (1 mark). Taking \\(a = "+aT+"\\) and solving the continuity condition \\(a \\cdot "+par(j)+" + b = "+Lj+"\\) gives \\(b = "+bT+"\\). Continuity alone is not enough: branches that meet can still form a corner. The values that make \\(f\\) differentiable at \\(x = "+j+"\\) are <b>\\(a = "+aT+"\\) and \\(b = "+bT+"\\)</b> (1 mark).";
    answers=["incorrect; a = "+aT+" and b = "+bT,"the claim is incorrect; a = "+aT+" and b = "+bT,"incorrect, a = "+aT+", b = "+bT];
  } else {
    sol="The claim is incorrect (1 mark). In fact both conditions fail. Continuity: the right branch at \\(x = "+j+"\\) is \\("+aC+" \\cdot "+par(j)+" + "+par(bC)+" = "+claimVal+"\\), not the left branch's value \\(f("+j+") = "+Lj+"\\), so the branches do not even meet there. Derivatives: the left branch has \\(f'(x) = "+der+"\\), giving slope \\("+dj+"\\) at \\(x = "+j+"\\), not the claimed \\(a = "+aC+"\\) (1 mark). Solving the two conditions, \\(a = "+dj+"\\) from matching derivatives and then \\(a \\cdot "+par(j)+" + b = "+Lj+"\\) from continuity, gives \\(b = "+bT+"\\). Neither condition can be dropped: continuity alone allows a corner, and matching slopes alone allows a jump. The values that make \\(f\\) differentiable at \\(x = "+j+"\\) are <b>\\(a = "+aT+"\\) and \\(b = "+bT+"\\)</b> (1 mark).";
    answers=["incorrect; a = "+aT+" and b = "+bT,"the claim is incorrect; a = "+aT+" and b = "+bT,"incorrect, a = "+aT+", b = "+bT];
  }
  return textq(prompt, answers, sol, {mode:type, join:j, coeffs:cs, a:aT, b:bT, aClaim:aC, bClaim:bC});
});

/* Route 2 extension build, December 1, 2026 (Math 3208 Sketch 4B,
   "Settle the claim about |f|", approved by Jason on November 30,
   2026): the student is handed a universal claim and no function, so
   the taught differentiability checklist cannot start until the
   student builds the functions that test the claim. In universal
   deals the settlement needs a counterexample, a confirming case and
   the deciding condition; in specific deals the claim is made about
   one named function and point and is true in about half of them, so
   "always false" fails. Every named example is a polynomial whose
   one-sided derivatives for |f| at the point are computed in the
   model answer. Per Jason's condition on approval, the LEVELBASIS
   line for this entry records that it holds because the deciding
   condition is not taught. */
E("u4-abs-value-claim",4,["3.8","3.9"],3,"gen",function(){
  var FAIL=[
    {tex:"x", a:0, coeffs:[1,0], fp:1, why:"\\(|f(x)| = |x|\\), the standard corner: the left-hand derivative of \\(|f|\\) at \\(0\\) is \\(-1\\) and the right-hand derivative is \\(1\\)"},
    {tex:"2x", a:0, coeffs:[2,0], fp:2, why:"\\(|f(x)| = 2|x|\\), so the left-hand derivative of \\(|f|\\) at \\(0\\) is \\(-2\\) and the right-hand derivative is \\(2\\)"},
    {tex:"x - 1", a:1, coeffs:[1,-1], fp:1, why:"\\(|f(x)| = |x - 1|\\), so the left-hand derivative of \\(|f|\\) at \\(1\\) is \\(-1\\) and the right-hand derivative is \\(1\\)"},
    {tex:"x^2 + x", a:0, coeffs:[1,1,0], fp:1, why:"near \\(0\\), \\(f(x) = x(x + 1)\\) has the sign of \\(x\\), so \\(|f| = -f\\) on the left of \\(0\\) and \\(|f| = f\\) on the right; since \\(f'(0) = 1\\), the left-hand derivative of \\(|f|\\) at \\(0\\) is \\(-1\\) and the right-hand derivative is \\(1\\)"}
  ];
  var HOLD=[
    {tex:"x^2", a:0, coeffs:[1,0,0], fp:0, why:"\\(x^2 \\ge 0\\) everywhere, so \\(|f| = f\\), and \\(|f|\\) is differentiable at \\(0\\) with derivative \\(0\\): the one-sided derivatives agree"},
    {tex:"x^3", a:0, coeffs:[1,0,0,0], fp:0, why:"on the left of \\(0\\), \\(|f| = -x^3\\), whose derivative \\(-3x^2\\) tends to \\(0\\); on the right, \\(|f| = x^3\\), whose derivative \\(3x^2\\) tends to \\(0\\); the one-sided derivatives agree at \\(0\\)"},
    {tex:"(x - 1)^2", a:1, coeffs:[1,-2,1], fp:0, why:"\\((x - 1)^2 \\ge 0\\) everywhere, so \\(|f| = f\\), whose derivative \\(2(x - 1)\\) is \\(0\\) at \\(x = 1\\): the one-sided derivatives agree"},
    {tex:"(x + 2)^2", a:-2, coeffs:[1,4,4], fp:0, why:"\\((x + 2)^2 \\ge 0\\) everywhere, so \\(|f| = f\\), whose derivative \\(2(x + 2)\\) is \\(0\\) at \\(x = -2\\): the one-sided derivatives agree"}
  ];
  function osd(ex){ return ex.fp===0?{left:0,right:0}:{left:-Math.abs(ex.fp),right:Math.abs(ex.fp)}; }
  var mode=Math.random()<0.55?"universal":"specific", prompt, sol, answers;
  if(mode==="universal"){
    var F=pick(FAIL), Hd=pick(HOLD), fo=osd(F);
    prompt="A claim is made: \"If \\(f\\) is differentiable everywhere and \\(f(a) = 0\\), then \\(|f|\\) is differentiable at \\(a\\).\" (a) State whether the claim is true or false. (b) Give one example of a function for which the conclusion fails and one for which it holds, justifying each with the one-sided derivatives of \\(|f|\\) at the point. (c) State the condition on \\(f\\) that decides which case occurs. (4 marks)";
    sol="The claim is false (1 mark). A failing example: \\(f(x) = "+F.tex+"\\) at \\(a = "+F.a+"\\), where \\(f("+F.a+") = 0\\). There "+F.why+", so the one-sided derivatives differ and \\(|f|\\) is not differentiable at \\(a = "+F.a+"\\) (1 mark). A holding example: \\(f(x) = "+Hd.tex+"\\) at \\(a = "+Hd.a+"\\), where \\(f("+Hd.a+") = 0\\). There "+Hd.why+", so \\(|f|\\) is differentiable at \\(a = "+Hd.a+"\\) (1 mark). The deciding condition: at a zero \\(a\\) of a differentiable function \\(f\\), \\(|f|\\) is differentiable at \\(a\\) exactly when \\(f'(a) = 0\\), that is, when the graph of \\(f\\) touches the \\(x\\)-axis at \\(a\\) rather than crossing it; the failing example has \\(f'("+F.a+") = "+F.fp+" \\ne 0\\), and the holding example has \\(f'("+Hd.a+") = 0\\) (1 mark). The claim is <b>false; \\(|f|\\) is differentiable at a zero \\(a\\) of \\(f\\) exactly when \\(f'(a) = 0\\)</b>.";
    answers=["false","the claim is false","false; |f| is differentiable at a exactly when f'(a) = 0"];
    return textq(prompt, answers, sol, {mode:mode, fail:{coeffs:F.coeffs, a:F.a, fp:F.fp, left:fo.left, right:fo.right}, hold:{coeffs:Hd.coeffs, a:Hd.a, fp:0, left:0, right:0}});
  }
  var ex=Math.random()<0.5?pick(FAIL):pick(HOLD), o=osd(ex), truth=ex.fp===0;
  prompt="For the function \\(f(x) = "+ex.tex+"\\), a classmate claims that \\(|f|\\) is differentiable at \\(x = "+ex.a+"\\), where \\(f("+ex.a+") = 0\\). (a) State whether the claim is correct. (b) Justify your answer using the one-sided derivatives of \\(|f|\\) at \\(x = "+ex.a+"\\). (c) State the condition on \\(f'("+ex.a+")\\) that decides questions of this kind. (4 marks)";
  if(truth){
    sol="The claim is correct (1 mark). For this function, "+ex.why+" (2 marks). The deciding condition: at a zero \\(a\\) of a differentiable function \\(f\\), \\(|f|\\) is differentiable at \\(a\\) exactly when \\(f'(a) = 0\\); here \\(f'("+ex.a+") = 0\\), so the holding case occurs (1 mark). The claim is <b>correct; \\(|f|\\) is differentiable at \\(x = "+ex.a+"\\) because \\(f'("+ex.a+") = 0\\)</b>.";
    answers=["correct","the claim is correct","correct; f'("+ex.a+") = 0"];
  } else {
    sol="The claim is incorrect (1 mark). For this function, "+ex.why+", so the one-sided derivatives of \\(|f|\\) at \\(x = "+ex.a+"\\) are \\("+o.left+"\\) and \\("+o.right+"\\), which differ, and \\(|f|\\) is not differentiable there (2 marks). The deciding condition: at a zero \\(a\\) of a differentiable function \\(f\\), \\(|f|\\) is differentiable at \\(a\\) exactly when \\(f'(a) = 0\\); here \\(f'("+ex.a+") = "+ex.fp+" \\ne 0\\), so the failing case occurs (1 mark). The claim is <b>incorrect; \\(|f|\\) is not differentiable at \\(x = "+ex.a+"\\) because \\(f'("+ex.a+") = "+ex.fp+" \\ne 0\\)</b>.";
    answers=["incorrect","the claim is incorrect","incorrect; f'("+ex.a+") = "+ex.fp];
  }
  return textq(prompt, answers, sol, {mode:mode, spec:{coeffs:ex.coeffs, a:ex.a, fp:ex.fp, left:o.left, right:o.right, truth:truth}});
});

/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-deriv-product-trig","cpt-c-deriv-quotient-radical","cpt-c-deriv-implicit","cpt-c-deriv-definition","cpt-c-tangent-line","cpt-s-deriv-product-trig","cpt-s-deriv-quotient-radical","cpt-s-deriv-implicit","cpt-s-deriv-definition","cpt-s-tangent-line"].indexOf(e.id)>=0)e.cpt=true;});

/* ----- bank-u5.js ----- */
// Math 3208 Unit 5 Applications of Derivatives question bank
// CRMARKS: u5-poly-intervals=2
// CRMARKS: u5-rr-ladder=3
// CRMARKS: u5-rr-cone=3
// CRMARKS: u5-rr-separation=2
// CRMARKS: u5-rr-tracking=3
// CRMARKS: u5-opt-setup=2
// CRMARKS: u5-opt-solve-a=3
// CRMARKS: u5-opt-solve-b=2
// CRMARKS: u5-opt-endpoint=4
// CRMARKS: u5-opt-charter=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u5-concavity-meaning=2
// CRMARKS: u5-rr-interpret=2
// BIMODAL: u5-poly-intervals=a
// BIMODAL: u5-opt-setup=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u5-concavity-meaning=b
// BIMODAL: u5-rr-interpret=b
/* ================= Unit 5: Applications of Derivatives (MA3208.3.21 to 3.34) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 5 (Applications of Derivatives), tranche 2 entries.
   Format per brief-common.md. Fractions are written as literal \frac strings
   inside math delimiters. All scenarios and values are original. */

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u5-given-deriv=extrema and inflection read off the given f' and f''; the identifications indicators 3.21 and 3.22 name
// LEVELBASIS: u5-rat-arc=full rational-curve description from the given derivatives; taught readings plus one division
// LEVELBASIS: u5-rr-tracking=related rates on the tangent relation; the taught template
// LEVELBASIS: u5-opt-charter=vertex of the discount-tier revenue quadratic; the capacity and tier checks never bind as generated
E("u5-crit-quadratic",5,["3.21"],1,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var a=pick([-4,-3,-2,-1,1,2,3,4]), x0=ri(-5,5), b=-2*a*x0, c=ri(-12,12);
  var prompt="Find the critical number of the function \\( f(x) = "+P([a,b,c])+" \\).";
  var sol="The critical number is where the derivative equals zero. \\[ \\begin{aligned} f'(x) &= "+P([2*a,b])+" \\\\ 0 &= "+(2*a)+"x "+(b>=0?"+ ":"- ")+Math.abs(b)+" \\\\ x &= "+x0+" \\end{aligned} \\] The critical number is <b>"+x0+"</b>.";
  return numq(prompt, x0, 0.011, sol, {a:a});
});

E("u5-poly-features",5,["3.24"],1,"gen",function(){
  function fac(r){ if(r===0) return "x"; return r>0 ? "(x - "+r+")" : "(x + "+(-r)+")"; }
  var mode=ri(0,2);
  if(mode===0){
    var roots=[]; while(roots.length<3){ var r=ri(-6,6); if(roots.indexOf(r)<0) roots.push(r); }
    roots.sort(function(u,v){return u-v;});
    while(roots[1]===0 && roots[0]===-roots[2]){ roots=[]; while(roots.length<3){ var r2=ri(-6,6); if(roots.indexOf(r2)<0) roots.push(r2); } roots.sort(function(u,v){return u-v;}); }
    var p=roots[0], q=roots[1], w=roots[2];
    var prompt="What are the \\( x \\)-intercepts of the graph of \\( f(x) = "+fac(p)+fac(q)+fac(w)+" \\)?";
    var key="\\( x = "+p+" \\), \\( x = "+q+" \\), and \\( x = "+w+" \\)";
    var flips=[[p,q,-w],[p,-q,w],[-p,q,w],[-p,-q,w],[-p,q,-w],[p,-q,-w],[-p,-q,-w]];
    var chosen=[];
    for(var i=0;i<flips.length && chosen.length<2;i++){
      var t=flips[i];
      if(t[0]===p && t[1]===q && t[2]===w) continue;
      var dup=false;
      for(var j=0;j<chosen.length;j++){ if(chosen[j][0]===t[0] && chosen[j][1]===t[1] && chosen[j][2]===t[2]) dup=true; }
      if(!dup) chosen.push(t);
    }
    var d1="\\( x = "+chosen[0][0]+" \\), \\( x = "+chosen[0][1]+" \\), and \\( x = "+chosen[0][2]+" \\)";
    var d2="\\( x = "+p+" \\) and \\( x = "+q+" \\) only";
    var d3="\\( x = "+chosen[1][0]+" \\), \\( x = "+chosen[1][1]+" \\), and \\( x = "+chosen[1][2]+" \\)";
    var sol="A factor \\( (x - r) \\) makes the function zero at \\( x = r \\), and a factor \\( (x + r) \\) makes it zero at \\( x = -r \\). Reading the three factors gives zeros at \\( "+p+" \\), \\( "+q+" \\), and \\( "+w+" \\). The \\( x \\)-intercepts are <b>"+key+"</b>.";
    return mcq(prompt, key, [d1,d2,d3], sol, {mode:"zeros"});
  }
  if(mode===1){
    var roots=[]; while(roots.length<3){ var r=ri(-6,6); if(roots.indexOf(r)<0) roots.push(r); }
    var p=roots[0], q=roots[1], w=roots[2], ans=-p*q*w;
    var prompt="What is the \\( y \\)-intercept of the graph of \\( f(x) = "+fac(p)+fac(q)+fac(w)+" \\)?";
    var sol="The \\( y \\)-intercept is the value at \\( x = 0 \\): each factor contributes its constant term. \\[ \\begin{aligned} f(0) &= ("+(-p)+")("+(-q)+")("+(-w)+") \\\\ &= "+ans+" \\end{aligned} \\] The \\( y \\)-intercept is <b>"+ans+"</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"yint3"});
  }
  var a=pick([1,2,3]), p2=pick([-5,-4,-3,-2,-1,1,2,3,4,5]), q2=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  while(q2===p2) q2=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var lead = a===1 ? "" : ""+a;
  var prompt="What is the \\( y \\)-intercept of the graph of \\( f(x) = "+lead+fac(p2)+fac(q2)+" \\)?";
  var ans=a*p2*q2;
  var sol="The \\( y \\)-intercept is the value at \\( x = 0 \\): each factor contributes its constant term. \\[ \\begin{aligned} f(0) &= "+a+"("+(-p2)+")("+(-q2)+") \\\\ &= "+ans+" \\end{aligned} \\] The \\( y \\)-intercept is <b>"+ans+"</b>.";
  return numq(prompt, ans, 0.011, sol, {mode:"yint2"});
});

E("u5-concavity-meaning",5,["3.22"],1,"var",varset([
  function(){return mcq("On an interval where \\( f''(x) > 0 \\) for every \\( x \\), the graph of \\( f \\) is",
    "concave up on the interval",
    ["concave down on the interval","increasing on the interval","decreasing on the interval"],
    "A positive second derivative means the slopes of the tangent lines are increasing, so the graph bends upward: it is concave up. Concavity describes the bending of the graph, not whether the function values rise or fall. The graph is <b>concave up on the interval</b>.",{});},
  function(){return mcq("A point of inflection of the graph of \\( f \\) is a point where",
    "the concavity changes and the graph has a tangent line",
    ["the derivative is zero and the function has an extremum",
     "the function crosses the \\( x \\)-axis and changes sign there",
     "the second derivative is undefined for every nearby value"],
    "A point of inflection is a point on the graph where the bending switches, from concave up to concave down or the reverse, with a tangent line present. A zero of the second derivative alone is not enough: the concavity must actually change. A point of inflection is a point where <b>the concavity changes and the graph has a tangent line</b>.",{});},
  function(){return mcq("The hypercritical numbers of a function \\( f \\) are the \\( x \\)-values where",
    "\\( f''(x) \\) equals zero or \\( f''(x) \\) does not exist",
    ["\\( f'(x) \\) equals zero or \\( f'(x) \\) does not exist",
     "\\( f(x) \\) equals zero or \\( f(x) \\) does not exist",
     "\\( f'(x) \\) changes sign from positive to negative"],
    "Just as critical numbers come from the first derivative, hypercritical numbers come from the second: they are the values where \\( f''(x) = 0 \\) or where \\( f''(x) \\) does not exist. They are the candidates for points of inflection. The hypercritical numbers are where <b>\\( f''(x) \\) equals zero or \\( f''(x) \\) does not exist</b>.",{});},
  function(){return mcq("If \\( f''(c) = 0 \\) and \\( f'' \\) changes sign at \\( x = c \\), then at \\( x = c \\) the graph of \\( f \\) has",
    "a point of inflection",
    ["a local maximum value","a local minimum value","a vertical tangent line"],
    "The second derivative test for inflection asks for a sign change of \\( f'' \\), and a sign change means the concavity reverses at \\( c \\). Extrema are decided by the first derivative, not by \\( f'' \\) alone. At \\( x = c \\) the graph has <b>a point of inflection</b>.",{});},
  function(){return mcq("If \\( f''(x) < 0 \\) on an interval, then on that interval \\( f'(x) \\) is",
    "decreasing",
    ["increasing","negative","positive"],
    "The second derivative is the derivative of the first derivative. Where \\( f''(x) < 0 \\), the quantity \\( f'(x) \\) is falling, whatever its sign happens to be. On that interval \\( f'(x) \\) is <b>decreasing</b>.",{});}
]));

E("u5-rat-features",5,["3.28"],1,"gen",function(){
  var a=pick([1,2,3]), h=ri(-5,5), x0=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  while(x0===h) x0=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  var b=-a*x0;
  var numStr=(a===1?"x":a+"x")+(b===0?"":(b>0?" + "+b:" - "+(-b)));
  var denStr= h===0 ? "x" : (h>0 ? "x - "+h : "x + "+(-h));
  var fstr="\\frac{"+numStr+"}{"+denStr+"}";
  var mode=ri(0,2);
  if(mode===0){
    var prompt="The vertical asymptote of the graph of \\( f(x) = "+fstr+" \\) is the line \\( x = k \\). What is \\( k \\)?";
    var sol="The function is undefined where its denominator is zero, at \\( x = "+h+" \\), and the numerator is not zero there, so the graph shoots off to infinity on at least one side. The vertical asymptote is <b>\\( x = "+h+" \\)</b>.";
    return numq(prompt, h, 0.011, sol, {mode:"va"});
  }
  if(mode===1){
    var prompt="The horizontal asymptote of the graph of \\( f(x) = "+fstr+" \\) is the line \\( y = k \\). What is \\( k \\)?";
    var sol="The numerator and denominator have the same degree, so the horizontal asymptote is the ratio of the leading coefficients, \\( y = \\frac{"+a+"}{1} = "+a+" \\). The horizontal asymptote is <b>\\( y = "+a+" \\)</b>.";
    return numq(prompt, a, 0.011, sol, {mode:"ha"});
  }
  var prompt="What is the \\( x \\)-intercept of the graph of \\( f(x) = "+fstr+" \\)?";
  var sol="The \\( x \\)-intercept is where the numerator is zero: \\( "+numStr+" = 0 \\) gives \\( x = "+x0+" \\), and this value does not make the denominator zero. The \\( x \\)-intercept is <b>"+x0+"</b>.";
  return numq(prompt, x0, 0.011, sol, {mode:"xint"});
});

E("u5-poly-critical",5,["3.21"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var r1, r2, tries=0;
  do { r1=ri(-6,1); r2=ri(-1,6); tries++; } while((r1>=r2 || (r1+r2)%2!==0 || r1+r2===0) && tries<80);
  var s=r1+r2, d=r1*r2, c=ri(-9,9);
  var fstr=P([1,-3*s/2,3*d,c]);
  var mode=ri(0,2);
  if(mode===0){
    var key="\\( x = "+r1+" \\) and \\( x = "+r2+" \\)";
    var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
    var sol="Differentiate and factor. \\[ \\begin{aligned} f'(x) &= 3x^2 "+( -3*s>=0?"+ ":"- ")+Math.abs(3*s)+"x "+(3*d>=0?"+ ":"- ")+Math.abs(3*d)+" \\\\ &= 3(x - ("+r1+"))(x - ("+r2+")) \\end{aligned} \\] The derivative is zero at \\( x = "+r1+" \\) and at \\( x = "+r2+" \\), and it exists everywhere. The critical numbers are <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( x = "+r1+" \\) only","\\( x = "+r2+" \\) only","\\( x = "+(-r1)+" \\) and \\( x = "+(-r2)+" \\)"], sol, {mode:"crit"});
  }
  if(mode===1){
    var prompt="For \\( f(x) = "+fstr+" \\), at what value of \\( x \\) does \\( f \\) have a local maximum?";
    var sol="The derivative factors as \\( f'(x) = 3(x - ("+r1+"))(x - ("+r2+")) \\). Its sign is positive before \\( "+r1+" \\), negative between \\( "+r1+" \\) and \\( "+r2+" \\), and positive after \\( "+r2+" \\). So \\( f \\) rises, then falls, then rises: the change from increasing to decreasing happens at \\( x = "+r1+" \\). The local maximum occurs at <b>\\( x = "+r1+" \\)</b>.";
    return numq(prompt, r1, 0.011, sol, {mode:"max"});
  }
  var prompt="For \\( f(x) = "+fstr+" \\), at what value of \\( x \\) does \\( f \\) have a local minimum?";
  var sol="The derivative factors as \\( f'(x) = 3(x - ("+r1+"))(x - ("+r2+")) \\). Its sign is positive before \\( "+r1+" \\), negative between \\( "+r1+" \\) and \\( "+r2+" \\), and positive after \\( "+r2+" \\). So \\( f \\) falls, then rises, starting at \\( x = "+r2+" \\): the change from decreasing to increasing happens there. The local minimum occurs at <b>\\( x = "+r2+" \\)</b>.";
  return numq(prompt, r2, 0.011, sol, {mode:"min"});
});

E("u5-poly-intervals",5,["3.21"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var r1, r2, tries=0;
  do { r1=ri(-6,1); r2=ri(-1,6); tries++; } while((r1>=r2 || (r1+r2)%2!==0) && tries<80);
  var s=r1+r2, d=r1*r2, c=ri(-9,9);
  var fstr=P([1,-3*s/2,3*d,c]);
  var signSol="The derivative factors as \\( f'(x) = 3(x - ("+r1+"))(x - ("+r2+")) \\). It is positive outside the roots and negative between them, since the parabola \\( f' \\) opens upward.";
  if(Math.random()<0.5){
    var key="\\( ("+r1+", "+r2+") \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) decreasing?";
    var sol=signSol+" A function decreases where its derivative is negative, which here is between the two critical numbers. The function is decreasing on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (-\\infty, "+r1+") \\)","\\( ("+r2+", \\infty) \\)","\\( (-\\infty, "+r2+") \\)"], sol, {mode:"dec"});
  }
  var key="\\( (-\\infty, "+r1+") \\cup ("+r2+", \\infty) \\)";
  var prompt="On which intervals is \\( f(x) = "+fstr+" \\) increasing?";
  var sol=signSol+" A function increases where its derivative is positive, which here is outside the two critical numbers. The function is increasing on <b>"+key+"</b>.";
  return mcq(prompt, key, ["\\( ("+r1+", "+r2+") \\)","\\( ("+r1+", \\infty) \\)","\\( (-\\infty, "+r2+") \\)"], sol, {mode:"inc"});
});

E("u5-poly-second",5,["3.22"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var m=ri(-5,5), b=pick([-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9]), c=ri(-9,9);
  var fstr=P([1,3*m,b,c]), infl=-m;
  var mode=ri(0,2);
  if(mode===0){
    var prompt="Find the \\( x \\)-coordinate of the point of inflection of \\( f(x) = "+fstr+" \\).";
    var sol="Differentiate twice. \\[ \\begin{aligned} f'(x) &= "+P([3,6*m,b])+" \\\\ f''(x) &= 6x "+(6*m>=0?"+ ":"- ")+Math.abs(6*m)+" \\end{aligned} \\] Setting \\( f''(x) = 0 \\) gives \\( x = "+infl+" \\), and \\( f'' \\) changes sign there, so the concavity reverses. The point of inflection has \\( x \\)-coordinate <b>"+infl+"</b>.";
    return numq(prompt, infl, 0.011, sol, {mode:"inflx"});
  }
  if(mode===1){
    var key="\\( ("+infl+", \\infty) \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave up?";
    var sol="The second derivative is \\( f''(x) = 6x "+(6*m>=0?"+ ":"- ")+Math.abs(6*m)+" = 6(x - ("+infl+")) \\), which is positive when \\( x > "+infl+" \\). The graph is concave up where the second derivative is positive. The function is concave up on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (-\\infty, "+infl+") \\)","\\( (-\\infty, \\infty) \\)","\\( ("+(infl-2)+", "+(infl+2)+") \\)"], sol, {mode:"up"});
  }
  var yv=2*m*m*m-b*m+c;
  var prompt="Find the \\( y \\)-coordinate of the point of inflection of \\( f(x) = "+fstr+" \\).";
  var sol="The second derivative \\( f''(x) = 6x "+(6*m>=0?"+ ":"- ")+Math.abs(6*m)+" \\) is zero at \\( x = "+infl+" \\), and it changes sign there, so the inflection point sits above \\( x = "+infl+" \\). \\[ \\begin{aligned} f("+infl+") &= "+yv+" \\end{aligned} \\] The point of inflection has \\( y \\)-coordinate <b>"+yv+"</b>.";
  return numq(prompt, yv, 0.011, sol, {mode:"infly"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. With f' and f'' handed over in factored form, each option is settled by the taught readings (roots and leading sign, f'' root); indicators 3.21 and 3.22 name those identifications.
E("u5-given-deriv",5,["3.21","3.22","3.23"],2,"gen",function(){
  var p=ri(-6,3), gap=pick([2,4,6,8]), q=p+gap, m=(p+q)/2, sgn=Math.random()<0.5?1:-1;
  var fp = sgn===1 ? "(x - ("+p+"))(x - ("+q+"))" : "- (x - ("+p+"))(x - ("+q+"))";
  var cst = p+q;
  var fs;
  if(sgn===1){ fs = cst===0 ? "2x" : (cst>0 ? "2x - "+cst : "2x + "+(-cst)); }
  else { fs = cst===0 ? "- 2x" : ""+cst+" - 2x"; }
  var mx = sgn===1 ? p : q, mn = sgn===1 ? q : p;
  var key="\\( f \\) has a local maximum at \\( x = "+mx+" \\), a local minimum at \\( x = "+mn+" \\), and a point of inflection at \\( x = "+m+" \\)";
  var d1="\\( f \\) has a local maximum at \\( x = "+mn+" \\), a local minimum at \\( x = "+mx+" \\), and a point of inflection at \\( x = "+m+" \\)";
  var d2="\\( f \\) has a local maximum at \\( x = "+mx+" \\), a local minimum at \\( x = "+mn+" \\), and a point of inflection at \\( x = "+p+" \\)";
  var d3="\\( f \\) has a local maximum at \\( x = "+mx+" \\), a local minimum at \\( x = "+mn+" \\), and a point of inflection at \\( x = "+q+" \\)";
  var prompt="A function \\( f \\) has derivatives \\( f'(x) = "+fp+" \\) and \\( f''(x) = "+fs+" \\). Which statement describes the graph of \\( f \\)?";
  var sol="Read the features off the signs of the derivatives. The first derivative is zero at \\( x = "+p+" \\) and \\( x = "+q+" \\); its sign pattern makes \\( f \\) switch from increasing to decreasing at \\( x = "+mx+" \\) and from decreasing to increasing at \\( x = "+mn+" \\). The second derivative is zero at \\( x = "+m+" \\) and changes sign there, so the concavity reverses at that point, which is neither of the critical numbers. The correct description is <b>"+key+"</b>.";
  return mcq(prompt, key, [d1,d2,d3], sol, {sgn:sgn});
});

E("u5-rat-critical",5,["3.25"],2,"gen",function(){
  var fam=Math.random();
  if(fam<0.4){
    var h=ri(-8,8);
    var numS = h===0 ? "x^2" : (h>0 ? "(x - "+h+")^2" : "(x + "+(-h)+")^2");
    var denS = (h+1)===0 ? "x" : (h+1>0 ? "x - "+(h+1) : "x + "+(-(h+1)));
    var fstr="\\frac{"+numS+"}{"+denS+"}";
    if(Math.random()<0.5){
      var key="\\( x = "+h+" \\) and \\( x = "+(h+2)+" \\)";
      var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
      var sol="Substitute \\( u = x - ("+h+") \\) to see the shape, or differentiate directly: \\( f'(x) = \\frac{(x - ("+h+"))(x - ("+(h+2)+"))}{("+denS+")^2} \\). The numerator is zero at \\( x = "+h+" \\) and \\( x = "+(h+2)+" \\), and the derivative exists at both points since the denominator only fails at \\( x = "+(h+1)+" \\). The critical numbers are <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( x = "+h+" \\) only","\\( x = "+(h+2)+" \\) only","\\( x = "+(h+1)+" \\) and \\( x = "+(h+2)+" \\)"], sol, {mode:"critA"});
    }
    var key2="a local maximum at \\( x = "+h+" \\) and a local minimum at \\( x = "+(h+2)+" \\)";
    var prompt="For \\( f(x) = "+fstr+" \\), which statement about its extrema is correct?";
    var sol="The derivative \\( f'(x) = \\frac{(x - ("+h+"))(x - ("+(h+2)+"))}{("+denS+")^2} \\) has the sign of its numerator away from the asymptote \\( x = "+(h+1)+" \\): positive before \\( "+h+" \\), negative from \\( "+h+" \\) to \\( "+(h+2)+" \\) on both sides of the asymptote, and positive after \\( "+(h+2)+" \\). So \\( f \\) switches from increasing to decreasing at \\( x = "+h+" \\) and back at \\( x = "+(h+2)+" \\). The function has <b>"+key2+"</b>.";
    return mcq(prompt, key2, ["a local minimum at \\( x = "+h+" \\) and a local maximum at \\( x = "+(h+2)+" \\)","a local maximum at \\( x = "+(h+1)+" \\) and a local minimum at \\( x = "+(h+2)+" \\)","a local maximum at \\( x = "+h+" \\) and a local minimum at \\( x = "+(h+1)+" \\)"], sol, {mode:"classA"});
  }
  if(fam<0.7){
  var k=pick([4,9,16,25,36]), r=Math.sqrt(k);
  var fstr="\\frac{x^2 + "+k+"}{x}";
  var bmode=ri(0,2);
  if(bmode===0){
    var key="\\( x = "+(-r)+" \\) and \\( x = "+r+" \\)";
    var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\), so \\( f'(x) = 1 - \\frac{"+k+"}{x^2} = \\frac{x^2 - "+k+"}{x^2} \\). The numerator is zero at \\( x = \\pm "+r+" \\), and the derivative exists at both points since the denominator only fails at \\( x = 0 \\). The critical numbers are <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( x = "+r+" \\) only","\\( x = "+(-r)+" \\) only","\\( x = "+(-k)+" \\) and \\( x = "+k+" \\)"], sol, {mode:"critB"});
  }
  if(bmode===1){
    var prompt="For \\( f(x) = "+fstr+" \\), find the local minimum value of \\( f \\).";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\), so \\( f'(x) = 1 - \\frac{"+k+"}{x^2} = \\frac{x^2 - "+k+"}{x^2} \\). The critical numbers are \\( x = \\pm "+r+" \\); on the right branch the derivative changes from negative to positive at \\( x = "+r+" \\), giving the local minimum. \\[ \\begin{aligned} f("+r+") &= \\frac{"+(r*r)+" + "+k+"}{"+r+"} = "+(2*r)+" \\end{aligned} \\] The local minimum value is <b>"+(2*r)+"</b>.";
    return numq(prompt, 2*r, 0.011, sol, {mode:"minB"});
  }
  var prompt="For \\( f(x) = "+fstr+" \\), find the local maximum value of \\( f \\).";
  var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\), so \\( f'(x) = 1 - \\frac{"+k+"}{x^2} = \\frac{x^2 - "+k+"}{x^2} \\). The critical numbers are \\( x = \\pm "+r+" \\); on the left branch the derivative changes from positive to negative at \\( x = "+(-r)+" \\), giving the local maximum. \\[ \\begin{aligned} f("+(-r)+") &= \\frac{"+(r*r)+" + "+k+"}{"+(-r)+"} = "+(-2*r)+" \\end{aligned} \\] The local maximum value is <b>"+(-2*r)+"</b>.";
  return numq(prompt, -2*r, 0.011, sol, {mode:"maxB"});
  }
  var h=ri(-4,4), m=ri(Math.abs(h)+1,6), a=m*m-h*h;
  var denC = h===0 ? "x" : (h>0 ? "x - "+h : "x + "+(-h));
  var fstr="\\frac{x^2 + "+a+"}{"+denC+"}";
  var cmode=ri(0,2);
  if(cmode===0){
    var key="\\( x = "+(h-m)+" \\) and \\( x = "+(h+m)+" \\)";
    var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
    var sol="The quotient rule gives \\( f'(x) = \\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+denC+")^2} \\). The numerator is zero at \\( x = "+(h-m)+" \\) and \\( x = "+(h+m)+" \\), and the derivative exists at both points since the denominator only fails at \\( x = "+h+" \\). The critical numbers are <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( x = "+(h-m)+" \\) only","\\( x = "+(h+m)+" \\) only","\\( x = "+h+" \\) and \\( x = "+(h+m)+" \\)"], sol, {mode:"critC"});
  }
  if(cmode===1){
    var prompt="For \\( f(x) = "+fstr+" \\), find the local maximum value of \\( f \\).";
    var sol="The derivative \\( f'(x) = \\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+denC+")^2} \\) has the sign of its numerator: positive, then negative, then positive, so the local maximum is at \\( x = "+(h-m)+" \\). \\[ \\begin{aligned} f("+(h-m)+") &= "+(2*h-2*m)+" \\end{aligned} \\] The local maximum value is <b>"+(2*h-2*m)+"</b>.";
    return numq(prompt, 2*h-2*m, 0.011, sol, {mode:"maxCv"});
  }
  var prompt="For \\( f(x) = "+fstr+" \\), find the local minimum value of \\( f \\).";
  var sol="The derivative \\( f'(x) = \\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+denC+")^2} \\) has the sign of its numerator: positive, then negative, then positive, so the local minimum is at \\( x = "+(h+m)+" \\). \\[ \\begin{aligned} f("+(h+m)+") &= "+(2*h+2*m)+" \\end{aligned} \\] The local minimum value is <b>"+(2*h+2*m)+"</b>.";
  return numq(prompt, 2*h+2*m, 0.011, sol, {mode:"minCv"});
});

E("u5-rat-second",5,["3.26"],2,"gen",function(){
  if(Math.random()<0.55){
    var h=ri(-9,9), a1=h+1;
    var numS = h===0 ? "x^2" : (h>0 ? "(x - "+h+")^2" : "(x + "+(-h)+")^2");
    var denS = (h+1)===0 ? "x" : (h+1>0 ? "x - "+(h+1) : "x + "+(-(h+1)));
    var fstr="\\frac{"+numS+"}{"+denS+"}";
    var mode=ri(0,2);
    if(mode===0){
      var key="\\( ("+a1+", \\infty) \\)";
      var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave up?";
      var sol="The second derivative is \\( f''(x) = \\frac{2}{("+denS+")^3} \\). Its sign is the sign of \\( "+denS+" \\): negative before \\( x = "+a1+" \\) and positive after it. The graph is concave up where the second derivative is positive. The function is concave up on <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( (-\\infty, "+a1+") \\)","\\( ("+h+", "+(h+2)+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"up"});
    }
    if(mode===1){
      var key="\\( (-\\infty, "+a1+") \\)";
      var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave down?";
      var sol="The second derivative is \\( f''(x) = \\frac{2}{("+denS+")^3} \\). Its sign is the sign of \\( "+denS+" \\): negative before \\( x = "+a1+" \\) and positive after it. The graph is concave down where the second derivative is negative. The function is concave down on <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( ("+a1+", \\infty) \\)","\\( ("+h+", "+(h+2)+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"down"});
    }
    var key="There is no point of inflection: the concavity changes across the asymptote \\( x = "+a1+" \\), where \\( f \\) is undefined";
    var prompt="Which statement about points of inflection of \\( f(x) = "+fstr+" \\) is correct?";
    var sol="The second derivative \\( f''(x) = \\frac{2}{("+denS+")^3} \\) is never zero; it only fails to exist at \\( x = "+a1+" \\), where the function itself is undefined and the graph has its vertical asymptote. Concavity does reverse there, from down to up, but a point of inflection must be a point on the graph. The correct statement is: <b>"+key+"</b>.";
    return mcq(prompt, key, ["There is a point of inflection at \\( x = "+a1+" \\), where the concavity changes from down to up across the vertical asymptote","There is a point of inflection at \\( x = "+h+" \\), the location of the local maximum of \\( f \\) on its graph","There is a point of inflection at \\( x = "+(h+2)+" \\), the location of the local minimum of \\( f \\) on its graph"], sol, {mode:"infl"});
  }
  var k=pick([4,9,16,25,36]), r=Math.sqrt(k);
  var fstr="\\frac{x^2 + "+k+"}{x}";
  var mode=ri(0,2);
  if(mode===0){
    var key="\\( (0, \\infty) \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave up?";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\); then \\( f'(x) = 1 - \\frac{"+k+"}{x^2} \\) and \\( f''(x) = \\frac{"+(2*k)+"}{x^3} \\). The sign of \\( f'' \\) is the sign of \\( x \\): positive for \\( x > 0 \\). The function is concave up on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (-\\infty, 0) \\)","\\( (-"+r+", "+r+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"up"});
  }
  if(mode===1){
    var key="\\( (-\\infty, 0) \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave down?";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\); then \\( f'(x) = 1 - \\frac{"+k+"}{x^2} \\) and \\( f''(x) = \\frac{"+(2*k)+"}{x^3} \\). The sign of \\( f'' \\) is the sign of \\( x \\): negative for \\( x < 0 \\). The function is concave down on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (0, \\infty) \\)","\\( (-"+r+", "+r+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"down"});
  }
  var key="There is no point of inflection: the concavity changes across the asymptote \\( x = 0 \\), where \\( f \\) is undefined";
  var prompt="Which statement about points of inflection of \\( f(x) = "+fstr+" \\) is correct?";
  var sol="The second derivative \\( f''(x) = \\frac{"+(2*k)+"}{x^3} \\) is never zero; it only fails to exist at \\( x = 0 \\), where the function itself is undefined and the graph has its vertical asymptote. Concavity does reverse there, from down to up, but a point of inflection must be a point on the graph. The correct statement is: <b>"+key+"</b>.";
  return mcq(prompt, key, ["There is a point of inflection at \\( x = 0 \\), where the concavity changes from down to up across the vertical asymptote","There is a point of inflection at \\( x = "+r+" \\), the location of the local minimum of \\( f \\) on its graph","There is a point of inflection at \\( x = "+(-r)+" \\), the location of the local maximum of \\( f \\) on its graph"], sol, {mode:"infl"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Mixed: the oblique asymptote must be produced by division and the inflection-at-the-asymptote option is a real judgement, but with f' and f'' given the rest is the taught readings of indicators 3.25 to 3.28.
E("u5-rat-arc",5,["3.25","3.26","3.27","3.28"],2,"gen",function(){
  function lin(v){ return v===0 ? "x" : (v>0 ? "x - "+v : "x + "+(-v)); }
  if(Math.random()<0.5){
    var h=ri(-5,5), m=ri(Math.abs(h)+1,7), a=m*m-h*h;
    var fstr="\\frac{x^2 + "+a+"}{"+lin(h)+"}";
    var fpstr="\\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+lin(h)+")^2}";
    var fsstr="\\frac{"+(2*m*m)+"}{("+lin(h)+")^3}";
    var mx=h-m, mn=h+m, mxv=2*h-2*m, mnv=2*h+2*m;
    var oblA = h===0 ? "x" : (h>0 ? "x + "+h : "x - "+(-h));
    var extClause="local maximum value "+mxv+" at \\( x = "+mx+" \\) and local minimum value "+mnv+" at \\( x = "+mn+" \\)";
    var extSwap="local maximum value "+mnv+" at \\( x = "+mx+" \\) and local minimum value "+mxv+" at \\( x = "+mn+" \\)";
    var concClause="concave down for \\( x < "+h+" \\) and up for \\( x > "+h+" \\)";
    var key="Vertical asymptote \\( x = "+h+" \\), oblique asymptote \\( y = "+oblA+" \\); "+extClause+"; "+concClause+", with no point of inflection";
    var d1="Vertical asymptote \\( x = "+h+" \\), oblique asymptote \\( y = "+oblA+" \\); "+extSwap+"; "+concClause+", with no point of inflection";
    var d2="Vertical asymptote \\( x = "+h+" \\), oblique asymptote \\( y = "+oblA+" \\); "+extClause+"; "+concClause+", with a point of inflection at \\( x = "+h+" \\)";
    var d3="Vertical asymptote \\( x = "+h+" \\), horizontal asymptote \\( y = 1 \\); "+extClause+"; "+concClause+", with no point of inflection";
    var prompt="Let \\( f(x) = "+fstr+" \\), with \\( f'(x) = "+fpstr+" \\) and \\( f''(x) = "+fsstr+" \\). Which statement gives a complete and correct description of the graph of \\( f \\)?";
    var sol="Work through the features one at a time. The denominator vanishes at \\( x = "+h+" \\), a vertical asymptote, and division gives \\( f(x) = "+oblA+" + \\frac{"+(m*m)+"}{"+lin(h)+"} \\), which shows the oblique asymptote \\( y = "+oblA+" \\) (there is no horizontal asymptote, since the numerator has the higher degree). The zeros of \\( f' \\) are \\( x = "+mx+" \\) and \\( x = "+mn+" \\); the sign of \\( f' \\) makes the first a local maximum, with value \\( f("+mx+") = "+mxv+" \\), and the second a local minimum, with value \\( f("+mn+") = "+mnv+" \\). The sign of \\( f'' \\) is the sign of \\( "+lin(h)+" \\), so the graph is concave down before the asymptote and up after it; since \\( f \\) is undefined at \\( x = "+h+" \\), there is no point of inflection. The complete description is <b>"+key+"</b>.";
    return mcq(prompt, key, [d1,d2,d3], sol, {mode:"arcA"});
  }
  var h=ri(-8,8), a1=h+1;
  var numS = h===0 ? "x^2" : (h>0 ? "(x - "+h+")^2" : "(x + "+(-h)+")^2");
  var denS = (h+1)===0 ? "x" : (h+1>0 ? "x - "+(h+1) : "x + "+(-(h+1)));
  var fstr="\\frac{"+numS+"}{"+denS+"}";
  var fpstr="\\frac{(x - ("+h+"))(x - ("+(h+2)+"))}{("+denS+")^2}";
  var fsstr="\\frac{2}{("+denS+")^3}";
  var obl = (1-h)===0 ? "x" : ((1-h)>0 ? "x + "+(1-h) : "x - "+(h-1));
  var key="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 0 \\) at \\( x = "+h+" \\) and local minimum value \\( 4 \\) at \\( x = "+(h+2)+" \\); concave down for \\( x < "+a1+" \\) and up for \\( x > "+a1+" \\), with no point of inflection";
  var d1="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 4 \\) at \\( x = "+h+" \\) and local minimum value \\( 0 \\) at \\( x = "+(h+2)+" \\); concave down for \\( x < "+a1+" \\) and up for \\( x > "+a1+" \\), with no point of inflection";
  var d2="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 0 \\) at \\( x = "+h+" \\) and local minimum value \\( 4 \\) at \\( x = "+(h+2)+" \\); concave up for \\( x < "+a1+" \\) and down for \\( x > "+a1+" \\), with no point of inflection";
  var d3="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 0 \\) at \\( x = "+h+" \\) and local minimum value \\( 4 \\) at \\( x = "+(h+2)+" \\); concave down for \\( x < "+a1+" \\) and up for \\( x > "+a1+" \\), with a point of inflection at \\( x = "+a1+" \\)";
  var prompt="Let \\( f(x) = "+fstr+" \\), with \\( f'(x) = "+fpstr+" \\) and \\( f''(x) = "+fsstr+" \\). Which statement gives a complete and correct description of the graph of \\( f \\)?";
  var sol="Work through the features one at a time. The denominator vanishes at \\( x = "+a1+" \\), a vertical asymptote, and division shows the oblique asymptote \\( y = "+obl+" \\). The zeros of \\( f' \\) are \\( x = "+h+" \\) and \\( x = "+(h+2)+" \\); the sign of \\( f' \\) makes the first a local maximum, with value \\( f("+h+") = 0 \\), and the second a local minimum, with value \\( f("+(h+2)+") = 4 \\). The sign of \\( f'' \\) is the sign of \\( "+denS+" \\), so the graph is concave down before the asymptote and up after it; since \\( f \\) is undefined at \\( x = "+a1+" \\), there is no point of inflection. The complete description is <b>"+key+"</b>.";
  return mcq(prompt, key, [d1,d2,d3], sol, {mode:"arcB"});
});

E("u5-rr-ladder",5,["3.29"],2,"gen",function(){
  var triples=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[9,12,15],[12,9,15],[12,16,20],[16,12,20],[7,24,25],[24,7,25],[20,21,29],[21,20,29]];
  var tr=pick(triples), x=tr[0], y=tr[1], L=tr[2];
  var v=pick([0.5,1,1.5,2,2.5,3]);
  if(Math.random()<0.5){
    var ans=-(x*v)/y;
    var prompt="A ladder \\( "+L+" \\) m long leans against a vertical wall. The foot of the ladder is \\( "+x+" \\) m from the wall and is being pulled away from the wall at \\( "+fmt(v)+" \\) m/s. At this instant, how fast is the top of the ladder sliding down the wall, in metres per second? (Give a negative value for a downward rate.)";
    var sol="The foot distance \\( x \\), the height \\( y \\) of the top, and the ladder length satisfy \\( x^2 + y^2 = "+(L*L)+" \\). Differentiating with respect to time and solving for the unknown rate: \\[ \\begin{aligned} 2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} &= 0 \\\\ \\frac{dy}{dt} &= -\\frac{x}{y} \\frac{dx}{dt} = -\\frac{"+x+"}{"+y+"} \\left( "+fmt(v)+" \\right) = "+fmt(ans)+" \\end{aligned} \\] The top of the ladder is sliding at <b>"+fmt(ans)+" metres per second</b>, the negative sign showing the height is decreasing.";
    return numq(prompt, ans, 0.011, sol, {mode:"top"});
  }
  var w=pick([0.5,1,1.5,2,2.5,3]);
  var ans=(y*w)/x;
  var prompt="A ladder \\( "+L+" \\) m long leans against a vertical wall. The foot of the ladder is \\( "+x+" \\) m from the wall, and the top is sliding down the wall at \\( "+fmt(w)+" \\) m/s. At this instant, how fast is the foot moving away from the wall, in metres per second?";
  var sol="The foot distance \\( x \\), the height \\( y \\) of the top, and the ladder length satisfy \\( x^2 + y^2 = "+(L*L)+" \\), with \\( y = "+y+" \\) at this instant. Differentiating with respect to time, with \\( \\frac{dy}{dt} = "+(-w)+" \\): \\[ \\begin{aligned} 2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} &= 0 \\\\ \\frac{dx}{dt} &= -\\frac{y}{x} \\frac{dy}{dt} = -\\frac{"+y+"}{"+x+"} \\left( "+(-w)+" \\right) = "+fmt(ans)+" \\end{aligned} \\] The foot is moving away from the wall at <b>"+fmt(ans)+" metres per second</b>.";
  return numq(prompt, ans, 0.011, sol, {mode:"foot"});
});

E("u5-rr-cone",5,["3.29"],2,"gen",function(){
  var dims=pick([[3,9],[2,6],[4,8],[3,6],[5,10],[6,9],[4,12],[2,8],[6,12],[5,15]]);
  var R=dims[0], H=dims[1], h0=ri(2,H-1), Q=ri(2,12), mode=ri(0,2);
  var dh=Q*H*H/(Math.PI*R*R*h0*h0);
  var ratio=R/H;
  var tank="A conical tank with radius \\( "+R+" \\) m and height \\( "+H+" \\) m is oriented with its vertex down.";
  if(mode===0){
    var prompt=tank+" Water is being pumped into the tank at \\( "+Q+" \\) cubic metres per minute. How fast is the water depth increasing, in metres per minute, when the depth is \\( "+h0+" \\) m? (Use \\( \\pi \\approx 3.14159 \\).)";
    var sol="By similar triangles the surface radius is \\( r = \\frac{"+R+"}{"+H+"} h \\), so the volume in terms of the depth alone is \\( V = \\frac{\\pi "+(R*R)+"}{"+(3*H*H)+"} h^3 \\). Differentiating and solving for the depth rate at \\( h = "+h0+" \\): \\[ \\begin{aligned} \\frac{dV}{dt} &= \\frac{\\pi "+(R*R)+"}{"+(H*H)+"} h^2 \\frac{dh}{dt} \\\\ \\frac{dh}{dt} &= \\frac{"+Q+" \\times "+(H*H)+"}{\\pi \\times "+(R*R)+" \\times "+(h0*h0)+"} \\approx "+fmt(dh)+" \\end{aligned} \\] The depth is increasing at about <b>"+fmt(dh)+" metres per minute</b>.";
    return numq(prompt, dh, 0.011, sol, {mode:"fill"});
  }
  if(mode===1){
    var prompt=tank+" Water is draining from the tank at \\( "+Q+" \\) cubic metres per minute. How fast is the water depth changing, in metres per minute, when the depth is \\( "+h0+" \\) m? (Use \\( \\pi \\approx 3.14159 \\). Give a negative value for a decreasing depth.)";
    var sol="By similar triangles the surface radius is \\( r = \\frac{"+R+"}{"+H+"} h \\), so \\( V = \\frac{\\pi "+(R*R)+"}{"+(3*H*H)+"} h^3 \\). The volume is decreasing, so \\( \\frac{dV}{dt} = -"+Q+" \\). Differentiating and solving at \\( h = "+h0+" \\): \\[ \\begin{aligned} \\frac{dh}{dt} &= \\frac{-"+Q+" \\times "+(H*H)+"}{\\pi \\times "+(R*R)+" \\times "+(h0*h0)+"} \\approx "+fmt(-dh)+" \\end{aligned} \\] The depth is changing at about <b>"+fmt(-dh)+" metres per minute</b>.";
    return numq(prompt, -dh, 0.011, sol, {mode:"drain"});
  }
  var dr=ratio*dh;
  var prompt=tank+" Water is being pumped into the tank at \\( "+Q+" \\) cubic metres per minute. How fast is the radius of the water surface increasing, in metres per minute, when the depth is \\( "+h0+" \\) m? (Use \\( \\pi \\approx 3.14159 \\).)";
  var sol="Similar triangles give \\( r = \\frac{"+R+"}{"+H+"} h \\) at every instant, and the depth rate at \\( h = "+h0+" \\) comes from the volume relation \\( V = \\frac{\\pi "+(R*R)+"}{"+(3*H*H)+"} h^3 \\): it is \\( \\frac{dh}{dt} \\approx "+fmt(dh)+" \\) metres per minute. Differentiating the similarity relation: \\[ \\begin{aligned} \\frac{dr}{dt} &= \\frac{"+R+"}{"+H+"} \\frac{dh}{dt} \\approx "+fmt(dr)+" \\end{aligned} \\] The surface radius is increasing at about <b>"+fmt(dr)+" metres per minute</b>.";
  return numq(prompt, dr, 0.011, sol, {mode:"radius"});
});

E("u5-rr-separation",5,["3.29"],2,"gen",function(){
  var bases=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[15,20,25],[7,24,25]];
  var speeds=[20,30,40,50,60,70,80,90];
  var tr, vx, vy, ok=false, tries=0;
  while(!ok && tries<200){ tries++;
    tr=pick(bases); vx=pick(speeds); vy=pick(speeds);
    if((tr[0]*vx+tr[1]*vy)%tr[2]===0) ok=true;
  }
  var x=tr[0]*10, y=tr[1]*10, z=tr[2]*10;
  var dz=(tr[0]*vx+tr[1]*vy)/tr[2];
  var pair=pick([["car","north","east"],["boat","east","north"],["cyclist","north","east"],["hiker","east","north"]]);
  if(Math.random()<0.5){
    var prompt="Two vehicles leave the same intersection at the same time, one travelling "+pair[1]+" and the other travelling "+pair[2]+" along straight roads. At a certain instant the first is \\( "+x+" \\) km from the intersection and moving at \\( "+vx+" \\) km/h, and the second is \\( "+y+" \\) km from the intersection and moving at \\( "+vy+" \\) km/h. At that instant, how fast is the distance between them increasing, in kilometres per hour?";
    var sol="Their distances \\( x \\) and \\( y \\) from the intersection and the separation \\( z \\) form a right triangle: \\( z^2 = x^2 + y^2 \\), with \\( z = "+z+" \\) km at this instant. Differentiating and solving: \\[ \\begin{aligned} 2z \\frac{dz}{dt} &= 2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} \\\\ \\frac{dz}{dt} &= \\frac{"+x+" \\times "+vx+" + "+y+" \\times "+vy+"}{"+z+"} = "+dz+" \\end{aligned} \\] The distance between them is increasing at <b>"+dz+" kilometres per hour</b>.";
    return numq(prompt, dz, 0.011, sol, {mode:"sep"});
  }
  var prompt="Two vehicles leave the same intersection at the same time, one travelling "+pair[1]+" and the other travelling "+pair[2]+" along straight roads. At a certain instant the first is \\( "+x+" \\) km from the intersection and the second is \\( "+y+" \\) km from the intersection, the second moving at \\( "+vy+" \\) km/h, and the distance between them is increasing at \\( "+dz+" \\) km/h. How fast is the first vehicle moving, in kilometres per hour?";
  var sol="With separation \\( z = "+z+" \\) km at this instant, the relation \\( z^2 = x^2 + y^2 \\) differentiates to \\( z \\frac{dz}{dt} = x \\frac{dx}{dt} + y \\frac{dy}{dt} \\). Solving for the unknown speed: \\[ \\begin{aligned} \\frac{dx}{dt} &= \\frac{"+z+" \\times "+dz+" - "+y+" \\times "+vy+"}{"+x+"} = "+vx+" \\end{aligned} \\] The first vehicle is moving at <b>"+vx+" kilometres per hour</b>.";
  return numq(prompt, vx, 0.011, sol, {mode:"one"});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. The tracking-camera setup is the unit's related-rates template (tangent relation, differentiate, solve for the unknown rate); only the direction of the unknown changes between deals.
E("u5-rr-tracking",5,["3.29"],2,"gen",function(){
  var skins=[
    {obj:"A rocket is launched vertically from a launch pad", cam:"A tracking camera is mounted at ground level", unit:"km", tunit:"km per minute"},
    {obj:"A weather balloon rises vertically from a release site", cam:"A tracking camera is mounted at ground level", unit:"km", tunit:"km per minute"}
  ];
  var sk=pick(skins);
  var pr=pick([[3,4],[4,3],[6,8],[8,6]]);
  var d=pr[0], hh=pr[1], vh=pick([0.5,0.75,1,1.25,1.5,1.75,2,2.5,3]);
  while(((d*vh*100)%(d*d+hh*hh))!==0) vh=pick([0.5,0.75,1,1.25,1.5,1.75,2,2.5,3]);
  var dth=d*vh/(d*d+hh*hh);
  if(Math.random()<0.5){
    var prompt=sk.obj+". "+sk.cam+" \\( "+d+" \\) "+sk.unit+" from the launch point and tracks the object as it rises. When the object is \\( "+hh+" \\) "+sk.unit+" above the ground, it is climbing at \\( "+fmt(vh)+" \\) "+sk.tunit+". At that instant, how fast is the camera's angle of elevation changing, in radians per minute?";
    var sol="Let \\( \\theta \\) be the angle of elevation and \\( h \\) the height. The geometry gives \\( \\tan \\theta = \\frac{h}{"+d+"} \\), but the height itself is not the given rate's variable until it is substituted: the current height \\( h = "+hh+" \\) fixes both \\( \\sec^2 \\theta = 1 + \\frac{"+(hh*hh)+"}{"+(d*d)+"} \\) and the derivative. Differentiating the relation: \\[ \\begin{aligned} \\sec^2 \\theta \\, \\frac{d\\theta}{dt} &= \\frac{1}{"+d+"} \\frac{dh}{dt} \\\\ \\frac{d\\theta}{dt} &= \\frac{"+d+" \\times "+fmt(vh)+"}{"+(d*d)+" + "+(hh*hh)+"} = "+fmt(dth,3)+" \\end{aligned} \\] The angle of elevation is changing at <b>"+fmt(dth,3)+" radians per minute</b>.";
    return numq(prompt, dth, 0.005, sol, {mode:"angle"});
  }
  var prompt=sk.obj+". "+sk.cam+" \\( "+d+" \\) "+sk.unit+" from the launch point and tracks the object as it rises. When the object is \\( "+hh+" \\) "+sk.unit+" above the ground, the camera's angle of elevation is increasing at \\( "+fmt(dth,3)+" \\) radians per minute. At that instant, how fast is the object climbing, in "+sk.tunit+"?";
  var sol="Let \\( \\theta \\) be the angle of elevation and \\( h \\) the height, so \\( \\tan \\theta = \\frac{h}{"+d+"} \\). Differentiating and using the current height \\( h = "+hh+" \\): \\[ \\begin{aligned} \\sec^2 \\theta \\, \\frac{d\\theta}{dt} &= \\frac{1}{"+d+"} \\frac{dh}{dt} \\\\ \\frac{dh}{dt} &= \\frac{"+(d*d+hh*hh)+"}{"+d+"} \\times "+fmt(dth,3)+" = "+fmt(vh)+" \\end{aligned} \\] The object is climbing at <b>"+fmt(vh)+" "+sk.tunit+"</b>.";
  return numq(prompt, vh, 0.011, sol, {mode:"climb"});
});

E("u5-rr-interpret",5,["3.30"],1,"var",varset([
  function(){return mcq("A ladder slides down a wall, with \\( x \\) the distance from the wall to the foot and \\( y \\) the height of the top. A student finds \\( \\frac{dy}{dt} = -2.4 \\) m/s at an instant when \\( \\frac{dx}{dt} = 1.8 \\) m/s. The negative sign means",
    "the top of the ladder is moving down the wall at \\( 2.4 \\) m/s",
    ["the top of the ladder is moving down the wall at \\( 1.8 \\) m/s",
     "the height of the top of the ladder is \\( -2.4 \\) m at that instant",
     "the top of the ladder is moving up the wall at \\( 2.4 \\) m/s"],
    "A rate of change carries a direction in its sign: \\( y \\) measures height, so a negative value of \\( \\frac{dy}{dt} \\) means the height is shrinking, at \\( 2.4 \\) m/s. The value \\( 1.8 \\) m/s belongs to the foot, and a height itself cannot be negative here. The negative sign means <b>the top of the ladder is moving down the wall at \\( 2.4 \\) m/s</b>.",{});},
  function(){return mcq("For the same ladder, the foot is pulled away from the wall at a constant rate. As the ladder slides, the value of \\( \\frac{dy}{dt} \\)",
    "changes as the ladder slides, because the ratio \\( x/y \\) in the rate relation changes",
    ["stays constant, because \\( \\frac{dx}{dt} \\) is constant throughout the motion from start to finish",
     "becomes zero when the ladder reaches the ground, then turns positive as it keeps sliding",
     "depends only on the length of the ladder and not on its position"],
    "The rate relation is \\( \\frac{dy}{dt} = -\\frac{x}{y} \\frac{dx}{dt} \\). Even with \\( \\frac{dx}{dt} \\) fixed, the factor \\( x/y \\) grows as the ladder flattens, so the top falls faster and faster. The value of \\( \\frac{dy}{dt} \\) <b>changes as the ladder slides, because the ratio \\( x/y \\) in the rate relation changes</b>.",{});},
  function(){return mcq("Water drains from a conical tank. A calculation gives \\( \\frac{dh}{dt} = -0.35 \\), with \\( h \\) in metres and \\( t \\) in minutes. The correct conclusion is",
    "the water depth is decreasing at \\( 0.35 \\) metres per minute",
    ["the water depth is increasing at \\( 0.35 \\) metres per minute",
     "the water volume is decreasing at \\( 0.35 \\) cubic metres per minute",
     "the water depth is decreasing at \\( 0.35 \\) metres per second"],
    "The differentiated variable is \\( h \\), the depth, so the rate describes the depth, not the volume; the negative sign says the depth is falling, and the time unit is minutes. The correct conclusion is <b>the water depth is decreasing at \\( 0.35 \\) metres per minute</b>.",{});},
  function(){return mcq("A person walks away from a streetlight at \\( 1.5 \\) m/s, and a calculation shows the tip of the person's shadow moving at \\( 2.5 \\) m/s. This result is",
    "reasonable: the tip of a shadow can move faster than the person casting it",
    ["impossible: a rate produced by the motion cannot exceed \\( 1.5 \\) m/s",
     "reasonable: the tip of a shadow always moves at exactly twice the speed",
     "impossible: the tip of a shadow cannot move at a constant speed at all"],
    "Similar triangles amplify the motion: the shadow lengthens as the person walks, and the lengthening adds to the walking speed, so the tip can outpace the person. There is no rule capping a derived rate at the given rate. The result is <b>reasonable: the tip of a shadow can move faster than the person casting it</b>.",{});},
  function(){return mcq("Air is pumped into a spherical balloon, and both \\( \\frac{dV}{dt} \\) and \\( \\frac{dr}{dt} \\) are positive. A classmate claims \\( \\frac{dS}{dt} \\), the rate for the surface area, must be negative because the same air spreads over a larger surface. The claim is",
    "incorrect: \\( S = 4\\pi r^2 \\) grows as \\( r \\) grows, so \\( \\frac{dS}{dt} \\) is positive as well",
    ["correct: a growing radius makes the surface area decrease",
     "incorrect: \\( \\frac{dS}{dt} \\) is zero because the surface area stays constant while the balloon inflates",
     "correct: \\( \\frac{dS}{dt} \\) has the opposite sign of \\( \\frac{dV}{dt} \\) for a sphere, as the two rates trade off"],
    "Surface area is an increasing function of the radius, \\( S = 4\\pi r^2 \\), so \\( \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} > 0 \\) whenever the radius grows. Spreading thinner describes thickness, not area. The claim is <b>incorrect: \\( S = 4\\pi r^2 \\) grows as \\( r \\) grows, so \\( \\frac{dS}{dt} \\) is positive as well</b>.",{});}
]));

E("u5-opt-setup",5,["3.31","3.32"],2,"gen",function(){
  var mode=ri(0,5);
  if(mode===0){
    var A=pick([12,16,20,24,30,36,40]), B=pick([10,14,18,22,26,34,38]);
    var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a \\( "+A+" \\) cm by \\( "+B+" \\) cm sheet of cardboard and folding up the sides. Which function gives the volume of the box in terms of \\( x \\)?";
    var key="\\( V(x) = x("+A+" - 2x)("+B+" - 2x) \\)";
    var sol="Each cut removes \\( x \\) from both ends of each side, so the base measures \\( "+A+" - 2x \\) by \\( "+B+" - 2x \\), and the height is \\( x \\). Volume is height times base area. The volume function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( V(x) = x("+A+" - x)("+B+" - x) \\)","\\( V(x) = ("+A+" - 2x)("+B+" - 2x) \\)","\\( V(x) = x("+A+" - 2x)("+B+" - x) \\)"], sol, {mode:"box"});
  }
  if(mode===1){
    var F=pick([40,48,60,80,96,100,120]);
    var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, so the fence covers three sides. With \\( x \\) the length of each side perpendicular to the wall, which function gives the area of the pen in terms of \\( x \\)?";
    var key="\\( A(x) = x("+F+" - 2x) \\)";
    var sol="The two sides of length \\( x \\) use \\( 2x \\) of the fence, leaving \\( "+F+" - 2x \\) for the side parallel to the wall. Area is the product of the two side lengths. The area function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( A(x) = x("+F+" - x) \\)","\\( A(x) = x("+F+" - 4x) \\)","\\( A(x) = (x + 2)("+F+" - 2x) \\)"], sol, {mode:"fence"});
  }
  if(mode===2){
    var V0=pick([250,400,500,640,750,1000]);
    var prompt="A closed cylindrical can must hold \\( "+V0+" \\) cubic centimetres. Which equation expresses the height \\( h \\) of the can in terms of its radius \\( r \\)?";
    var key="\\( h = \\frac{"+V0+"}{\\pi r^2} \\)";
    var sol="The volume constraint is \\( \\pi r^2 h = "+V0+" \\). Solving the constraint for \\( h \\) gives the parameter equation. The height is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( h = \\frac{"+V0+"}{2\\pi r} \\)","\\( h = "+V0+"\\pi r^2 \\)","\\( h = \\frac{\\pi r^2}{"+V0+"} \\)"], sol, {mode:"canparam"});
  }
  if(mode===3){
    var V0=pick([250,400,500,640,750,1000]);
    var prompt="A closed cylindrical can must hold \\( "+V0+" \\) cubic centimetres. Which function gives the surface area of the can in terms of its radius \\( r \\) alone?";
    var key="\\( S(r) = 2\\pi r^2 + \\frac{"+(2*V0)+"}{r} \\)";
    var sol="The constraint gives \\( h = \\frac{"+V0+"}{\\pi r^2} \\). The surface area is two caps plus the lateral area: \\( S = 2\\pi r^2 + 2\\pi r h \\), and substituting the constraint turns the second term into \\( \\frac{"+(2*V0)+"}{r} \\). The surface area function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( S(r) = 2\\pi r^2 + \\frac{"+V0+"}{r} \\)","\\( S(r) = \\pi r^2 + \\frac{"+(2*V0)+"}{r} \\)","\\( S(r) = 2\\pi r^2 + "+(2*V0)+"r \\)"], sol, {mode:"canobj"});
  }
  if(mode===5){
    /* Scenario arm added Nov 13, 2026 (build order step 9): the tiered
       charter pricing setup from the Math 31 applications files. */
    var P0=pick([60,75,80,90,100,120]), T=pick([20,25,30,40,50]), d=pick([1,2]);
    var key="\\( R(n) = n("+(P0+d*T)+" - "+(d===1?"n":d+"n")+") \\)";
    var prompt="A tour boat charges "+P0+" dollars per person when at most "+T+" people board. If more than "+T+" people board, the fare for every passenger drops by "+d+(d===1?" dollar":" dollars")+" for each passenger beyond "+T+". For \\( n > "+T+" \\), which function gives the total revenue \\( R(n) \\) in dollars?";
    var sol="With \\( n > "+T+" \\) passengers, each passenger beyond "+T+" lowers every fare by "+d+(d===1?" dollar":" dollars")+", so the fare per person is \\( "+P0+" - "+d+"(n - "+T+") = "+(P0+d*T)+" - "+d+"n \\) dollars. Revenue is the number of passengers times the fare each one pays. The revenue function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( R(n) = n("+P0+" - "+(d===1?"n":d+"n")+") \\)","\\( R(n) = "+P0+"n - "+d+"(n - "+T+") \\)","\\( R(n) = n("+(P0+d*T)+" + "+(d===1?"n":d+"n")+") \\)"], sol, {mode:"charter",P0:P0,T:T,d:d});
  }
  var P=pick([24,32,40,48,60,80,100]), half=P/2;
  var prompt="A rectangular garden plot is to be enclosed with \\( "+P+" \\) m of fencing on all four sides. With \\( x \\) one side length, which function gives the area in terms of \\( x \\)?";
  var key="\\( A(x) = x("+half+" - x) \\)";
  var sol="The perimeter constraint \\( 2x + 2y = "+P+" \\) gives the other side as \\( y = "+half+" - x \\). Area is the product of the sides. The area function is <b>"+key+"</b>.";
  return mcq(prompt, key, ["\\( A(x) = x("+P+" - x) \\)","\\( A(x) = x("+half+" - 2x) \\)","\\( A(x) = (x + 1)("+half+" - x) \\)"], sol, {mode:"perim"});
});

E("u5-opt-solve-a",5,["3.33"],2,"gen",function(){
  var mode=ri(0,3);
  if(mode===0){
    var a=pick([12,15,18,21,24,27,30,33,36,42,48]), x=a/6, V=2*a*a*a/27, base=2*a/3;
    /* V'(x) = (a - 2x)(a - 6x), displayed with the greatest common factor
       of each binomial out front (Dec 10, 2026 ruling): for example
       a = 24 gives 12(12 - x)(4 - x), not (24 - 2x)(24 - 6x). */
    function gcd5(u,v){ u=Math.abs(u); v=Math.abs(v); while(v){ var t=u%v; u=v; v=t; } return u||1; }
    var g1=gcd5(a,2), g2=gcd5(a,6);
    function fac5(c,m){ return "("+c+" - "+(m===1?"x":m+"x")+")"; }
    var vpS=(g1*g2)+fac5(a/g1,2/g1)+fac5(a/g2,6/g2);
    var ask=ri(0,2);
    if(ask===0){
      var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a square sheet of cardboard \\( "+a+" \\) cm by \\( "+a+" \\) cm and folding up the sides. Find the value of \\( x \\), in centimetres, that maximizes the volume.";
      var sol="The volume is \\( V(x) = x("+a+" - 2x)^2 \\) for \\( 0 < x < "+(a/2)+" \\). Differentiating: \\[ \\begin{aligned} V'(x) &= "+vpS+" \\end{aligned} \\] The interior critical value is \\( x = \\frac{"+a+"}{6} = "+fmt(x)+" \\) (the other zero, \\( x = "+(a/2)+" \\), is the endpoint where the volume is zero), and \\( V' \\) changes from positive to negative there, so it gives the maximum. The maximizing cut is <b>"+fmt(x)+" centimetres</b>.";
      return numq(prompt, x, 0.011, sol, {mode:"boxsqx"});
    }
    if(ask===1){
      var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a square sheet of cardboard \\( "+a+" \\) cm by \\( "+a+" \\) cm and folding up the sides. Find the maximum volume of the box, in cubic centimetres.";
      var sol="The volume is \\( V(x) = x("+a+" - 2x)^2 \\), with \\( V'(x) = "+vpS+" \\). The maximum occurs at \\( x = "+fmt(x)+" \\), where the base side is \\( "+a+" - 2x = "+fmt(base)+" \\) cm. \\[ \\begin{aligned} V("+fmt(x)+") &= "+fmt(x)+" \\times "+fmt(base)+"^2 = "+V+" \\end{aligned} \\] The maximum volume is <b>"+V+" cubic centimetres</b>.";
      return numq(prompt, V, 0.011, sol, {mode:"boxsqV"});
    }
    var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a square sheet of cardboard \\( "+a+" \\) cm by \\( "+a+" \\) cm and folding up the sides. When the volume is maximized, what is the side length of the square base, in centimetres?";
    var sol="The volume is \\( V(x) = x("+a+" - 2x)^2 \\), maximized at \\( x = "+fmt(x)+" \\) from \\( V'(x) = "+vpS+" = 0 \\). The base side is \\( "+a+" - 2x \\). \\[ \\begin{aligned} "+a+" - 2 \\times "+fmt(x)+" &= "+fmt(base)+" \\end{aligned} \\] The base side at the maximum is <b>"+fmt(base)+" centimetres</b>.";
    return numq(prompt, base, 0.011, sol, {mode:"boxsqbase"});
  }
  if(mode===1){
    var rects=[[10,16,2,144],[15,24,3,486],[25,40,5,2250],[30,48,6,3888]];
    var rc=pick(rects), A=rc[0], B=rc[1], xx=rc[2], VV=rc[3];
    if(Math.random()<0.5){
      var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a \\( "+A+" \\) cm by \\( "+B+" \\) cm sheet of cardboard and folding up the sides. Find the value of \\( x \\), in centimetres, that maximizes the volume.";
      var sol="The volume is \\( V(x) = x("+A+" - 2x)("+B+" - 2x) \\). Its derivative \\( V'(x) = "+(A*B)+" - "+(4*(A+B))+"x + 12x^2 \\) factors with zeros at \\( x = "+xx+" \\) and at a value beyond the feasible range \\( 0 < x < "+(A/2)+" \\); the sign change of \\( V' \\) at \\( x = "+xx+" \\) is from positive to negative. The maximizing cut is <b>"+xx+" centimetres</b>.";
      return numq(prompt, xx, 0.011, sol, {mode:"boxrect"});
    }
    var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a \\( "+A+" \\) cm by \\( "+B+" \\) cm sheet of cardboard and folding up the sides. Find the maximum volume of the box, in cubic centimetres.";
    var sol="The volume is \\( V(x) = x("+A+" - 2x)("+B+" - 2x) \\), and \\( V'(x) = "+(A*B)+" - "+(4*(A+B))+"x + 12x^2 \\) is zero in the feasible range at \\( x = "+xx+" \\), where the base measures \\( "+(A-2*xx)+" \\) cm by \\( "+(B-2*xx)+" \\) cm. \\[ \\begin{aligned} V("+xx+") &= "+xx+" \\times "+(A-2*xx)+" \\times "+(B-2*xx)+" = "+VV+" \\end{aligned} \\] The maximum volume is <b>"+VV+" cubic centimetres</b>.";
    return numq(prompt, VV, 0.011, sol, {mode:"boxrectV"});
  }
  if(mode===2){
    var F=pick([24,32,40,48,60,80,100,120,160,200]), ask=ri(0,2);
    var xs=F/4, par=F/2, Amax=F*F/8;
    if(ask===0){
      var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, the fence covering three sides. Find the length, in metres, of each side perpendicular to the wall that maximizes the area.";
      var sol="With \\( x \\) the perpendicular side, the area is \\( A(x) = x("+F+" - 2x) \\). \\[ \\begin{aligned} A'(x) &= "+F+" - 4x \\\\ x &= \\frac{"+F+"}{4} = "+xs+" \\end{aligned} \\] The derivative changes from positive to negative there, so this is the maximum. The perpendicular sides should be <b>"+xs+" metres</b>.";
      return numq(prompt, xs, 0.011, sol, {mode:"fencex"});
    }
    if(ask===1){
      var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, the fence covering three sides. Find the maximum area of the pen, in square metres.";
      var sol="With \\( x \\) the perpendicular side, \\( A(x) = x("+F+" - 2x) \\) and \\( A'(x) = "+F+" - 4x \\), so the maximum is at \\( x = "+xs+" \\), where the parallel side is \\( "+F+" - 2 \\times "+xs+" = "+par+" \\) m. \\[ \\begin{aligned} A("+xs+") &= "+xs+" \\times "+par+" = "+Amax+" \\end{aligned} \\] The maximum area is <b>"+Amax+" square metres</b>.";
      return numq(prompt, Amax, 0.011, sol, {mode:"fenceA"});
    }
    var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, the fence covering three sides. When the area is maximized, how long is the side parallel to the wall, in metres?";
    var sol="With \\( x \\) the perpendicular side, \\( A(x) = x("+F+" - 2x) \\) is maximized at \\( x = "+xs+" \\) (where \\( A'(x) = "+F+" - 4x = 0 \\)). The parallel side is what remains of the fence: \\[ \\begin{aligned} "+F+" - 2 \\times "+xs+" &= "+par+" \\end{aligned} \\] The parallel side is <b>"+par+" metres</b>.";
    return numq(prompt, par, 0.011, sol, {mode:"fencepar"});
  }
  var P=pick([16,20,24,28,32,36,40,48,56,60,80,100]);
  if(Math.random()<0.5){
    var prompt="A rectangular plot is enclosed with \\( "+P+" \\) m of fencing on all four sides. Find the side length, in metres, of the plot of maximum area.";
    var sol="With side \\( x \\), the other side is \\( "+(P/2)+" - x \\) and \\( A(x) = x("+ (P/2) +" - x) \\). Then \\( A'(x) = "+(P/2)+" - 2x = 0 \\) gives \\( x = "+(P/4)+" \\), a maximum by the sign change of \\( A' \\). The maximum-area plot is a square with side <b>"+(P/4)+" metres</b>.";
    return numq(prompt, P/4, 0.011, sol, {mode:"perimx"});
  }
  var prompt="A rectangular plot is enclosed with \\( "+P+" \\) m of fencing on all four sides. Find the maximum area, in square metres.";
  var sol="With side \\( x \\), \\( A(x) = x("+(P/2)+" - x) \\), maximized at \\( x = "+(P/4)+" \\) where \\( A'(x) = "+(P/2)+" - 2x = 0 \\). Both sides are then \\( "+(P/4)+" \\) m. \\[ \\begin{aligned} A &= "+(P/4)+" \\times "+(P/4)+" = "+(P*P/16)+" \\end{aligned} \\] The maximum area is <b>"+(P*P/16)+" square metres</b>.";
  return numq(prompt, P*P/16, 0.011, sol, {mode:"perimA"});
});

E("u5-opt-solve-b",5,["3.33"],2,"gen",function(){
  var mode=ri(0,5);
  if(mode===0){
    var m=pick([1,2,3,4,5,6]), V0=2*m*m*m;
    if(Math.random()<0.5){
      var prompt="A closed cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the radius of the can, in centimetres.";
      var sol="With \\( h = \\frac{"+V0+"}{r^2} \\) from the volume constraint (the \\( \\pi \\) cancels), the surface area is \\( S(r) = 2\\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\). \\[ \\begin{aligned} S'(r) &= 4\\pi r - \\frac{"+(2*V0)+"\\pi}{r^2} = 0 \\\\ r^3 &= \\frac{"+V0+"}{2} = "+(m*m*m)+" \\\\ r &= "+m+" \\end{aligned} \\] The derivative changes from negative to positive there, so the material is minimized. The radius is <b>"+m+" centimetres</b>.";
      return numq(prompt, m, 0.011, sol, {mode:"canr"});
    }
    var prompt="A closed cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the height of the can, in centimetres.";
    var sol="Minimizing \\( S(r) = 2\\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\) gives \\( r^3 = "+(m*m*m)+" \\), so \\( r = "+m+" \\) cm. The constraint \\( \\pi r^2 h = "+V0+"\\pi \\) then gives the height. \\[ \\begin{aligned} h &= \\frac{"+V0+"}{"+(m*m)+"} = "+(2*m)+" \\end{aligned} \\] The height is <b>"+(2*m)+" centimetres</b>, twice the radius.";
    return numq(prompt, 2*m, 0.011, sol, {mode:"canh"});
  }
  if(mode===1){
    var m=pick([1,2,3,4,5,6]), V0=m*m*m;
    if(Math.random()<0.5){
      var prompt="An open-top cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the radius of the can, in centimetres.";
      var sol="With \\( h = \\frac{"+V0+"}{r^2} \\) from the volume constraint, the material is one base plus the lateral area: \\( S(r) = \\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\). \\[ \\begin{aligned} S'(r) &= 2\\pi r - \\frac{"+(2*V0)+"\\pi}{r^2} = 0 \\\\ r^3 &= "+V0+" \\\\ r &= "+m+" \\end{aligned} \\] The derivative changes from negative to positive there, so the material is minimized. The radius is <b>"+m+" centimetres</b>.";
      return numq(prompt, m, 0.011, sol, {mode:"ocanr"});
    }
    var prompt="An open-top cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the height of the can, in centimetres.";
    var sol="Minimizing \\( S(r) = \\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\) gives \\( r^3 = "+V0+" \\), so \\( r = "+m+" \\) cm. The constraint \\( \\pi r^2 h = "+V0+"\\pi \\) then gives \\[ \\begin{aligned} h &= \\frac{"+V0+"}{"+(m*m)+"} = "+m+" \\end{aligned} \\] The height is <b>"+m+" centimetres</b>, equal to the radius.";
    return numq(prompt, m, 0.011, sol, {mode:"ocanh"});
  }
  if(mode===2){
    var m=pick([2,3,4,5,6]), V0=m*m*m/2;
    var ask=ri(0,2), Smin=3*m*m, hh=m/2;
    if(ask===0){
      var prompt="An open-top box with a square base must hold \\( "+fmt(V0)+" \\) cubic metres and use the least possible material. Find the side length of the base, in metres.";
      var sol="With base side \\( x \\), the height is \\( h = \\frac{"+fmt(V0)+"}{x^2} \\) and the material is \\( S(x) = x^2 + \\frac{"+(4*V0)+"}{x} \\). \\[ \\begin{aligned} S'(x) &= 2x - \\frac{"+(4*V0)+"}{x^2} = 0 \\\\ x^3 &= "+(2*V0)+" \\\\ x &= "+m+" \\end{aligned} \\] The derivative changes from negative to positive there. The base side is <b>"+m+" metres</b>.";
      return numq(prompt, m, 0.011, sol, {mode:"boxx"});
    }
    if(ask===1){
      var prompt="An open-top box with a square base must hold \\( "+fmt(V0)+" \\) cubic metres and use the least possible material. Find the height of the box, in metres.";
      var sol="Minimizing \\( S(x) = x^2 + \\frac{"+(4*V0)+"}{x} \\) gives \\( x^3 = "+(2*V0)+" \\), so the base side is \\( x = "+m+" \\) m. The height follows from the volume: \\[ \\begin{aligned} h &= \\frac{"+fmt(V0)+"}{"+(m*m)+"} = "+fmt(hh)+" \\end{aligned} \\] The height is <b>"+fmt(hh)+" metres</b>.";
      return numq(prompt, hh, 0.011, sol, {mode:"boxh"});
    }
    var prompt="An open-top box with a square base must hold \\( "+fmt(V0)+" \\) cubic metres. Find the least possible amount of material, in square metres.";
    var sol="Minimizing \\( S(x) = x^2 + \\frac{"+(4*V0)+"}{x} \\) gives the base side \\( x = "+m+" \\) m and height \\( h = "+fmt(hh)+" \\) m. The material is the base plus four sides: \\[ \\begin{aligned} S &= "+(m*m)+" + 4 \\times "+m+" \\times "+fmt(hh)+" = "+Smin+" \\end{aligned} \\] The least possible material is <b>"+Smin+" square metres</b>.";
    return numq(prompt, Smin, 0.011, sol, {mode:"boxS"});
  }
  if(mode===3){
    var mg=pick([[3,2,96,12,8,24],[1,2,72,6,12,32],[2,1,50,10,5,18],[5,2,90,15,6,10],[2,3,96,8,12,24],[4,2,72,12,6,8]]);
    var sm=mg[0], tm=mg[1], A0=mg[2], w=mg[3], hg=mg[4], pr=mg[5], ask=ri(0,2);
    var setup="A poster has area \\( "+A0+" \\) square centimetres, with margins of \\( "+tm+" \\) cm at the top and bottom and \\( "+sm+" \\) cm at the sides. The printed area is maximized.";
    if(ask===0){
      var prompt=setup+" Find the width of the poster, in centimetres.";
      var sol="With width \\( w \\), the height is \\( \\frac{"+A0+"}{w} \\) and the printed area is \\( P(w) = (w - "+(2*sm)+") \\left( \\frac{"+A0+"}{w} - "+(2*tm)+" \\right) = "+A0+" - "+(2*tm)+"w - \\frac{"+(2*sm*A0)+"}{w} + "+(4*sm*tm)+" \\). \\[ \\begin{aligned} P'(w) &= -"+(2*tm)+" + \\frac{"+(2*sm*A0)+"}{w^2} = 0 \\\\ w^2 &= "+(w*w)+" \\\\ w &= "+w+" \\end{aligned} \\] The poster width is <b>"+w+" centimetres</b>.";
      return numq(prompt, w, 0.011, sol, {mode:"postw"});
    }
    if(ask===1){
      var prompt=setup+" Find the height of the poster, in centimetres.";
      var sol="Maximizing the printed area \\( P(w) = "+A0+" - "+(2*tm)+"w - \\frac{"+(2*sm*A0)+"}{w} + "+(4*sm*tm)+" \\) gives the width \\( w = "+w+" \\) cm (from \\( P'(w) = 0 \\)). The height is \\( \\frac{"+A0+"}{"+w+"} = "+hg+" \\) cm. The poster height is <b>"+hg+" centimetres</b>.";
      return numq(prompt, hg, 0.011, sol, {mode:"posth"});
    }
    var prompt=setup+" Find the maximum printed area, in square centimetres.";
    var sol="The printed area is maximized at poster width \\( w = "+w+" \\) cm and height \\( "+hg+" \\) cm. Removing the margins leaves a printed region of \\( "+w+" - "+(2*sm)+" = "+(w-2*sm)+" \\) cm by \\( "+hg+" - "+(2*tm)+" = "+(hg-2*tm)+" \\) cm. \\[ \\begin{aligned} P &= "+(w-2*sm)+" \\times "+(hg-2*tm)+" = "+pr+" \\end{aligned} \\] The maximum printed area is <b>"+pr+" square centimetres</b>.";
    return numq(prompt, pr, 0.011, sol, {mode:"postP"});
  }
  if(mode===5){
    /* Scenario arm added Nov 13, 2026 (build order step 9): the
       fixed-sum number problems from the Math 31 applications files. */
    var S=pick([12,16,20,24,30,36,40,48,60]), half2=S/2, fam=pick(["sumsq","prod"]), askN=ri(0,1);
    if(fam==="sumsq"){
      var minV=S*S/2;
      if(askN===0){
        var prompt="Two positive numbers add to "+S+". Find the minimum possible value of the sum of their squares.";
        var sol="Let one number be \\( x \\); the other is \\( "+S+" - x \\). The sum of the squares is \\( Q(x) = x^2 + ("+S+" - x)^2 = 2x^2 - "+(2*S)+"x + "+(S*S)+" \\). \\[ \\begin{aligned} Q'(x) &= 4x - "+(2*S)+" = 0 \\\\ x &= "+half2+" \\end{aligned} \\] The second derivative is positive, so this is the minimum, reached when both numbers equal \\( "+half2+" \\). \\[ \\begin{aligned} Q("+half2+") &= "+half2+"^2 + "+half2+"^2 = "+minV+" \\end{aligned} \\] The minimum sum of squares is <b>"+minV+"</b>.";
        return numq(prompt, minV, 0.011, sol, {mode:"numsumsq",S:S,ask:"value",ans:minV});
      }
      var prompt="Two positive numbers add to "+S+". The sum of their squares is as small as possible. What is the value of each number?";
      var sol="With the numbers \\( x \\) and \\( "+S+" - x \\), the sum of the squares is \\( Q(x) = 2x^2 - "+(2*S)+"x + "+(S*S)+" \\), and \\( Q'(x) = 4x - "+(2*S)+" = 0 \\) gives \\( x = "+half2+" \\). The other number is \\( "+S+" - "+half2+" = "+half2+" \\) as well: the sum of squares is least when the total is split evenly. Each number is <b>"+half2+"</b>.";
      return numq(prompt, half2, 0.011, sol, {mode:"numsumsq",S:S,ask:"each",ans:half2});
    }
    var maxV=half2*half2;
    if(askN===0){
      var prompt="Two positive numbers add to "+S+". Find the maximum possible value of their product.";
      var sol="Let one number be \\( x \\); the other is \\( "+S+" - x \\). The product is \\( P(x) = x("+S+" - x) = "+S+"x - x^2 \\). \\[ \\begin{aligned} P'(x) &= "+S+" - 2x = 0 \\\\ x &= "+half2+" \\end{aligned} \\] The second derivative is negative, so this is the maximum, reached when both numbers equal \\( "+half2+" \\). \\[ \\begin{aligned} P("+half2+") &= "+half2+" \\times "+half2+" = "+maxV+" \\end{aligned} \\] The maximum product is <b>"+maxV+"</b>.";
      return numq(prompt, maxV, 0.011, sol, {mode:"numprod",S:S,ask:"value",ans:maxV});
    }
    var prompt="Two positive numbers add to "+S+". Their product is as large as possible. What is the value of each number?";
    var sol="With the numbers \\( x \\) and \\( "+S+" - x \\), the product is \\( P(x) = "+S+"x - x^2 \\), and \\( P'(x) = "+S+" - 2x = 0 \\) gives \\( x = "+half2+" \\). The other number is \\( "+S+" - "+half2+" = "+half2+" \\) as well: the product is greatest when the total is split evenly. Each number is <b>"+half2+"</b>.";
    return numq(prompt, half2, 0.011, sol, {mode:"numprod",S:S,ask:"each",ans:half2});
  }
  var A0=pick([36,64,100,144,225,400,900]), sd=Math.sqrt(A0);
  if(Math.random()<0.5){
    var prompt="A rectangular enclosure must have area \\( "+A0+" \\) square metres and use the least possible fencing on all four sides. Find the side length, in metres, of the enclosure.";
    var sol="With sides \\( x \\) and \\( \\frac{"+A0+"}{x} \\), the fencing is \\( P(x) = 2x + \\frac{"+(2*A0)+"}{x} \\). \\[ \\begin{aligned} P'(x) &= 2 - \\frac{"+(2*A0)+"}{x^2} = 0 \\\\ x^2 &= "+A0+" \\\\ x &= "+sd+" \\end{aligned} \\] The derivative changes from negative to positive there. The enclosure is a square with side <b>"+sd+" metres</b>.";
    return numq(prompt, sd, 0.011, sol, {mode:"minside"});
  }
  var prompt="A rectangular enclosure must have area \\( "+A0+" \\) square metres. Find the least possible amount of fencing, in metres, needed on all four sides.";
  var sol="Minimizing \\( P(x) = 2x + \\frac{"+(2*A0)+"}{x} \\) gives \\( x = "+sd+" \\) m, and the other side is also \\( \\frac{"+A0+"}{"+sd+"} = "+sd+" \\) m. \\[ \\begin{aligned} P &= 4 \\times "+sd+" = "+(4*sd)+" \\end{aligned} \\] The least possible fencing is <b>"+(4*sd)+" metres</b>.";
  return numq(prompt, 4*sd, 0.011, sol, {mode:"minper"});
});

E("u5-opt-endpoint",5,["3.33","3.34"],3,"gen",function(){
  var F, W, tries=0;
  do { F=ri(60,160); W=ri(16,60); tries++; } while((F%2!==0 || W%2!==0 || W>=F/2) && tries<120);
  var x=(F-W)/2, Amax=W*(F-W)/2, xstar=F/4, parstar=F-2*xstar;
  var skin=pick(["wall","hedge"]);
  var bound = skin==="wall" ? "an existing wall that is only \\( "+W+" \\) m long" : "an existing hedge that is only \\( "+W+" \\) m long";
  if(Math.random()<0.5){
    var prompt="A rectangular pen is built against "+bound+", using \\( "+F+" \\) m of fencing for the other three sides. Because the side parallel to the boundary cannot exceed \\( "+W+" \\) m, find the maximum area of the pen, in square metres.";
    var sol="With \\( x \\) the side perpendicular to the boundary, the parallel side is \\( "+F+" - 2x \\) and the area is \\( A(x) = x("+F+" - 2x) \\). The constraint \\( "+F+" - 2x \\le "+W+" \\) forces \\( x \\ge "+x+" \\). The unconstrained critical point \\( x = "+xstar+" \\) (from \\( A'(x) = "+F+" - 4x = 0 \\)) would need a parallel side of \\( "+parstar+" \\) m, longer than the boundary allows, so it is not available. On the feasible interval \\( A'(x) = "+F+" - 4x \\) stays negative, so the area is largest at the left endpoint \\( x = "+x+" \\), where the parallel side uses the full \\( "+W+" \\) m. \\[ \\begin{aligned} A("+x+") &= "+x+" \\times "+W+" = "+Amax+" \\end{aligned} \\] The maximum area is <b>"+Amax+" square metres</b>, attained at the boundary of the feasible region, not at the critical point.";
    return numq(prompt, Amax, 0.011, sol, {mode:"area"});
  }
  var prompt="A rectangular pen is built against "+bound+", using \\( "+F+" \\) m of fencing for the other three sides. Find the length, in metres, of each side perpendicular to the boundary in the pen of maximum area.";
  var sol="With \\( x \\) the perpendicular side, \\( A(x) = x("+F+" - 2x) \\) and \\( A'(x) = "+F+" - 4x \\). The critical point \\( x = "+xstar+" \\) would force the parallel side to be \\( "+parstar+" \\) m, exceeding the \\( "+W+" \\) m boundary, so it is infeasible. The constraint \\( "+F+" - 2x \\le "+W+" \\) gives \\( x \\ge "+x+" \\), and \\( A \\) is decreasing throughout that feasible interval, so the maximum sits at its left endpoint. The perpendicular sides are <b>"+x+" metres</b> each.";
  return numq(prompt, x, 0.011, sol, {mode:"side"});
});

/* Tiered charter pricing (3.33, L3, CR 3). New entry added Nov 13, 2026
   (build order step 9): the tiered charter problem from the Math 31
   applications files, rewritten. The optimum nStar is chosen first and
   the base fare is read off it (P0 = d(2 nStar - T)), so the vertex of
   the discount-tier revenue sits exactly at nStar, the fare there is
   exactly d*nStar, and the maximum revenue is exactly d*nStar^2. */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Build the discount-tier revenue and read the vertex: the drilled optimization template. As generated, the vertex always lands inside the tier and within capacity, so the tier and capacity conditions never change the answer.
E("u5-opt-charter",5,["3.33"],2,"gen",function(){
  var skins=[
    {biz:"A whale-watching company",veh:"tour boat",loc:"out of Bay Bulls",capWord:"passengers"},
    {biz:"A harbour cruise company",veh:"cruise boat",loc:"in St. John's harbour",capWord:"passengers"},
    {biz:"A fishing charter company",veh:"charter boat",loc:"out of Petty Harbour",capWord:"passengers"},
    {biz:"A bus company",veh:"charter bus",loc:"for a school trip to Gros Morne",capWord:"passengers"}
  ];
  var sk=pick(skins);
  var d,T,Cap,nStar,P0,t=0;
  do{
    d=pick([1,2]);T=pick([20,24,25,30,32,40]);Cap=pick([60,64,70,75,80,90,100]);
    var lo=Math.max(T+3,Math.floor(Cap/2)+1);
    nStar=ri(lo,Cap-2);P0=d*(2*nStar-T);t++;
  }while(t<300&&(P0<45||P0>180));
  if(t>=300){d=1;T=30;Cap=80;nStar=45;P0=60;}
  var fareStar=d*nStar, revStar=d*nStar*nStar, revT=P0*T;
  var terms="The "+sk.veh+" holds at most "+Cap+" "+sk.capWord+". The fare is "+P0+" dollars per person when at most "+T+" people board. If more than "+T+" people board, the fare for every person drops by "+d+(d===1?" dollar":" dollars")+" for each person beyond "+T+".";
  var ask=ri(0,2);
  var dc=(d===1?"":d);
  var deriv="For \\( n > "+T+" \\) the fare per person is \\( "+P0+" - "+d+"(n - "+T+") = "+(P0+d*T)+" - "+dc+"n \\), so the revenue is \\[ \\begin{aligned} R(n) &= n("+(P0+d*T)+" - "+dc+"n) = -"+dc+"n^2 + "+(P0+d*T)+"n \\\\ R'(n) &= "+(P0+d*T)+" - "+(2*d)+"n \\end{aligned} \\] Setting \\( R'(n) = 0 \\) gives \\( n = "+nStar+" \\), and \\( R''(n) = -"+(2*d)+" < 0 \\), so this critical point is a maximum of the discount-tier revenue. It lies inside the tier (\\( "+nStar+" > "+T+" \\)) and within capacity (\\( "+nStar+" \\le "+Cap+" \\)). For comparison, the best revenue with no discount is at \\( n = "+T+" \\): \\( "+P0+" \\times "+T+" = "+revT+" \\) dollars, less than the discount-tier maximum of "+revStar+" dollars.";
  if(ask===0){
    return numq(sk.biz+" runs a "+sk.veh+" "+sk.loc+". "+terms+" How many people must board for the revenue to be as large as possible?",
      nStar,0.011,deriv+" The revenue is maximized with <b>"+nStar+" people</b> aboard.",
      {mode:"count",skin:sk.biz,P0:P0,d:d,T:T,Cap:Cap,nStar:nStar,ans:nStar});
  }
  if(ask===1){
    return numq(sk.biz+" runs a "+sk.veh+" "+sk.loc+". "+terms+" What is the greatest possible revenue, in dollars?",
      revStar,0.011,deriv+" At \\( n = "+nStar+" \\) the fare per person is \\( "+(P0+d*T)+" - "+d+" \\times "+nStar+" = "+fareStar+" \\) dollars, so the greatest revenue is \\( "+nStar+" \\times "+fareStar+" = \\) <b>"+revStar+" dollars</b>.",
      {mode:"revenue",skin:sk.biz,P0:P0,d:d,T:T,Cap:Cap,nStar:nStar,ans:revStar});
  }
  return numq(sk.biz+" runs a "+sk.veh+" "+sk.loc+". "+terms+" When the revenue is as large as possible, what is the fare paid by each person, in dollars?",
    fareStar,0.011,deriv+" At \\( n = "+nStar+" \\) the fare per person is \\( "+(P0+d*T)+" - "+d+" \\times "+nStar+" = \\) <b>"+fareStar+" dollars</b>.",
    {mode:"fare",skin:sk.biz,P0:P0,d:d,T:T,Cap:Cap,nStar:nStar,ans:fareStar});
});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key, with one exception:
   Sample 2's concavity item prints the inflection point's y-coordinate
   as 77/25 in all five of its options, including its key; the correct
   value is 77/45, and cpt-s-curve-concavity uses 77/45. Entries carry
   the cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them. */
// CRMARKS: cpt-c-curve-intercepts=2
// CRMARKS: cpt-c-curve-monotonic=4
// CRMARKS: cpt-c-curve-concavity=4
// CRMARKS: cpt-c-asymptotes-vertical=4
// CRMARKS: cpt-c-asymptotes-horizontal=4
// CRMARKS: cpt-c-related-rates=7
// CRMARKS: cpt-c-optimization=7
// BIMODAL: cpt-c-curve-intercepts=a
// BIMODAL: cpt-c-curve-monotonic=a
// BIMODAL: cpt-c-curve-concavity=a
// BIMODAL: cpt-c-asymptotes-vertical=a
// BIMODAL: cpt-c-asymptotes-horizontal=a
// BIMODAL: cpt-c-related-rates=a
// BIMODAL: cpt-c-optimization=a
E("cpt-c-curve-intercepts",5,["3.28","3.24"],1,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{x^2 - 4}{(x - 1)^2}\\), with derivatives \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) and \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\). (a) Determine the \\(x\\)- and \\(y\\)-intercepts of the graph of \\(f(x)\\), if any.",
    "\\(x\\)-intercepts \\((-2, 0)\\) and \\((2, 0)\\); \\(y\\)-intercept \\((0, -4)\\)",
    ["\\(x\\)-intercepts \\((-2, 0)\\) and \\((2, 0)\\); \\(y\\)-intercept \\((0, 4)\\)",
     "\\(x\\)-intercept \\((2, 0)\\) only; \\(y\\)-intercept \\((0, -4)\\)",
     "\\(x\\)-intercepts \\((-2, 0)\\), \\((2, 0)\\) and \\((1, 0)\\); \\(y\\)-intercept \\((0, -4)\\)"],
    "The \\(x\\)-intercepts occur where the numerator is zero: \\(x^2 - 4 = 0\\) gives \\(x = \\pm 2\\), and both values are in the domain. (The value \\(x = 1\\) makes the denominator zero, so it is a vertical asymptote, not an intercept.) The \\(y\\)-intercept is \\(f(0) = \\frac{-4}{1} = -4\\). The intercepts are <b>\\((-2, 0)\\) and \\((2, 0)\\); \\((0, -4)\\)</b>.",
    {src:"CPT-C Q8a"});}
]));
E("cpt-c-curve-monotonic",5,["3.25"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{x^2 - 4}{(x - 1)^2}\\), with derivatives \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) and \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\). (b) Determine the intervals on which \\(f(x)\\) is increasing or decreasing, and classify any relative (local) extrema.",
    "Increasing on \\((1, 4)\\); decreasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); relative maximum at \\(\\left(4, \\frac{4}{3}\\right)\\)",
    ["Increasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); decreasing on \\((1, 4)\\); relative minimum at \\(\\left(4, \\frac{4}{3}\\right)\\)",
     "Increasing on \\((1, 4)\\); decreasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); relative minimum at \\(\\left(4, \\frac{4}{3}\\right)\\)",
     "Increasing on \\((-\\infty, 4)\\); decreasing on \\((4, \\infty)\\); relative maximum at \\(\\left(4, \\frac{4}{3}\\right)\\)"],
    "The derivative \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) is zero at \\(x = 4\\) and undefined at the asymptote \\(x = 1\\). Checking the sign of \\(f'\\) on each interval: negative on \\((-\\infty, 1)\\), positive on \\((1, 4)\\), and negative on \\((4, \\infty)\\). So \\(f\\) decreases, then increases, then decreases, and \\(f(4) = \\frac{16 - 4}{9} = \\frac{4}{3}\\) is a relative maximum. The answer is <b>increasing on \\((1, 4)\\); decreasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); relative maximum at \\(\\left(4, \\frac{4}{3}\\right)\\)</b>.",
    {src:"CPT-C Q8b"});}
]));
E("cpt-c-curve-concavity",5,["3.26"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{x^2 - 4}{(x - 1)^2}\\), with derivatives \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) and \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\). (c) Determine the intervals on which \\(f(x)\\) is concave upward or concave downward, and identify any points of inflection.",
    "Concave downward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)",
    ["Concave upward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave downward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)",
     "Concave downward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); no points of inflection",
     "Concave downward on \\(\\left(-\\infty, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)"],
    "The second derivative \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\) has a positive denominator wherever it is defined, so its sign follows \\(4x - 22\\): negative for \\(x < \\frac{11}{2}\\) and positive for \\(x > \\frac{11}{2}\\). The graph is therefore concave downward on both sides of the asymptote \\(x = 1\\) up to \\(\\frac{11}{2}\\), and concave upward after it. Concavity changes at \\(x = \\frac{11}{2}\\), where the point \\(f\\left(\\frac{11}{2}\\right) = \\frac{\\frac{121}{4} - 4}{\\frac{81}{4}} = \\frac{105}{81} = \\frac{35}{27}\\) is on the graph, so it is a point of inflection. The answer is <b>concave downward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)</b>.",
    {src:"CPT-C Q8c"});}
]));
E("cpt-c-asymptotes-vertical",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{3x^3 - 3x^2 - 18x}{x^3 - 9x}\\). (a) Find the vertical asymptotes of the graph of \\(f(x)\\), if any.",
    "\\(x = -3\\)",
    ["\\(x = 0\\) and \\(x = 3\\)","\\(x = 0\\), \\(x = 3\\) and \\(x = -3\\)","There are no vertical asymptotes"],
    "Factor the numerator and the denominator: \\(f(x) = \\frac{3x(x - 3)(x + 2)}{x(x - 3)(x + 3)} = \\frac{3(x + 2)}{x + 3}\\) for \\(x \\ne 0, 3\\). The factors \\(x\\) and \\((x - 3)\\) cancel, so \\(x = 0\\) and \\(x = 3\\) are holes, not asymptotes. The reduced denominator is zero at \\(x = -3\\), where the function grows without bound. The vertical asymptote is <b>\\(x = -3\\)</b>.",
    {src:"CPT-C Q9a"});}
]));
E("cpt-c-asymptotes-horizontal",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{3x^3 - 3x^2 - 18x}{x^3 - 9x}\\). (b) Find the horizontal asymptotes of the graph of \\(f(x)\\), if any.",
    "\\(y = 3\\)",
    ["\\(y = 0\\)","\\(y = 1\\)","There is no horizontal asymptote"],
    "Using the reduced form \\(f(x) = \\frac{3(x + 2)}{x + 3}\\) (for \\(x \\ne 0, 3\\)), the end behaviour is \\(\\lim_{x \\to \\pm\\infty} \\frac{3(x + 2)}{x + 3} = 3\\), the ratio of the leading coefficients. The horizontal asymptote is <b>\\(y = 3\\)</b>.",
    {src:"CPT-C Q9b"});}
]));
E("cpt-c-related-rates",5,["3.29","3.30"],2,"var",varset([
  function(){return mcq("A spotlight on the ground is shining on a vertical wall \\(12\\) m away. A person who is \\(1.8\\) m tall walks from the spotlight directly toward the wall at a speed of \\(1.5\\) m/s. How fast is the height of the person's shadow on the wall decreasing when the person is \\(4\\) m from the wall?",
    "The shadow height is decreasing at \\(\\frac{81}{160}\\) m/s",
    ["The shadow height is decreasing at \\(\\frac{27}{160}\\) m/s","The shadow height is decreasing at \\(\\frac{81}{80}\\) m/s","The shadow height is increasing at \\(\\frac{81}{160}\\) m/s"],
    "Let \\(x\\) be the person's distance from the spotlight and \\(H\\) the height of the shadow on the wall. By similar triangles, \\(\\frac{H}{1.8} = \\frac{12}{x}\\), so \\(H = \\frac{21.6}{x}\\). Differentiating with respect to time: \\(\\frac{dH}{dt} = -\\frac{21.6}{x^2} \\cdot \\frac{dx}{dt}\\). When the person is \\(4\\) m from the wall, \\(x = 12 - 4 = 8\\) m and \\(\\frac{dx}{dt} = 1.5\\) m/s, so \\(\\frac{dH}{dt} = -\\frac{21.6}{64}(1.5) = -\\frac{81}{160}\\) m/s. The negative sign means the height is shrinking: <b>the shadow height is decreasing at \\(\\frac{81}{160}\\) m/s</b>.",
    {src:"CPT-C Q6"});}
]));
E("cpt-c-optimization",5,["3.31","3.33"],2,"var",varset([
  function(){return mcq("An open-top rectangular box with a square base has a volume of \\(32\\) cm\\(^3\\). Find the dimensions of the box that minimize the amount of material used.",
    "\\(4 \\text{ cm} \\times 4 \\text{ cm} \\times 2 \\text{ cm}\\)",
    ["\\(2 \\text{ cm} \\times 2 \\text{ cm} \\times 8 \\text{ cm}\\)","\\(4 \\text{ cm} \\times 2 \\text{ cm} \\times 4 \\text{ cm}\\)","\\(8 \\text{ cm} \\times 8 \\text{ cm} \\times 0.5 \\text{ cm}\\)"],
    "Let the square base have side \\(x\\) and the height be \\(h\\). The volume gives \\(x^2 h = 32\\), so \\(h = \\frac{32}{x^2}\\). The material used is the base plus the four sides: \\(S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}\\). Setting \\(S'(x) = 2x - \\frac{128}{x^2} = 0\\) gives \\(x^3 = 64\\), so \\(x = 4\\) cm, and \\(h = \\frac{32}{16} = 2\\) cm. (The second derivative is positive there, confirming a minimum.) The dimensions are <b>\\(4 \\text{ cm} \\times 4 \\text{ cm} \\times 2 \\text{ cm}\\)</b>.",
    {src:"CPT-C Q7"});}
]));
E("cpt-s-curve-intercepts",5,["3.28"],1,"var",varset([
  function(){return mcq("Determine the \\(x\\)- and \\(y\\)-intercepts of the graph of \\(f(x) = \\frac{x^2 - 9}{(x - 2)^2}\\).",
    "\\(x\\)-intercepts \\((-3, 0)\\) and \\((3, 0)\\); \\(y\\)-intercept \\(\\left(0, -\\frac{9}{4}\\right)\\)",
    ["\\(x\\)-intercepts \\((-3, 0)\\), \\((3, 0)\\) and \\((2, 0)\\); \\(y\\)-intercept \\(\\left(0, -\\frac{9}{4}\\right)\\)",
     "\\(x\\)-intercepts \\((-3, 0)\\) and \\((3, 0)\\); \\(y\\)-intercept \\((0, -9)\\)",
     "\\(x\\)-intercepts \\((-3, 0)\\) and \\((3, 0)\\); \\(y\\)-intercept \\(\\left(0, \\frac{9}{4}\\right)\\)"],
    "The \\(x\\)-intercepts occur where the numerator is zero: \\(x^2 - 9 = 0\\) gives \\(x = \\pm 3\\), and both are in the domain. (The value \\(x = 2\\) makes the denominator zero, so it is a vertical asymptote, not an intercept.) The \\(y\\)-intercept is \\(f(0) = \\frac{-9}{4}\\). The intercepts are <b>\\((-3, 0)\\) and \\((3, 0)\\); \\(\\left(0, -\\frac{9}{4}\\right)\\)</b>.",
    {src:"CPT-S P14"});}
]));
E("cpt-s-curve-monotonic",5,["3.25"],2,"var",varset([
  function(){return mcq("Identify the intervals on which the function \\(f(x) = \\frac{x^2 - 9}{(x - 2)^2}\\) is increasing or decreasing, and classify any relative extrema.",
    "Increasing on \\(\\left(2, \\frac{9}{2}\\right)\\); decreasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); relative maximum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)",
    ["Increasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); decreasing on \\(\\left(2, \\frac{9}{2}\\right)\\); relative minimum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)",
     "Increasing on \\(\\left(2, \\frac{9}{2}\\right)\\); decreasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); relative minimum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)",
     "Increasing on \\((2, \\infty)\\); decreasing on \\((-\\infty, 2)\\); no relative extrema"],
    "The quotient rule gives \\(f'(x) = \\frac{2x(x - 2) - 2(x^2 - 9)}{(x - 2)^3} = \\frac{18 - 4x}{(x - 2)^3}\\), which is zero at \\(x = \\frac{9}{2}\\) and undefined at the asymptote \\(x = 2\\). Checking the sign of \\(f'\\): negative on \\((-\\infty, 2)\\), positive on \\(\\left(2, \\frac{9}{2}\\right)\\), and negative on \\(\\left(\\frac{9}{2}, \\infty\\right)\\). So \\(f\\) increases only between the asymptote and \\(\\frac{9}{2}\\), and \\(f\\left(\\frac{9}{2}\\right) = \\frac{\\frac{81}{4} - 9}{\\frac{25}{4}} = \\frac{45}{25} = \\frac{9}{5}\\) is a relative maximum. The answer is <b>increasing on \\(\\left(2, \\frac{9}{2}\\right)\\); decreasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); relative maximum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)</b>.",
    {src:"CPT-S P15"});}
]));
E("cpt-s-curve-concavity",5,["3.26"],2,"var",varset([
  function(){return mcq("Identify the intervals on which \\(f(x) = \\frac{x^2 - 9}{(x - 2)^2}\\) is concave up or concave down, and identify any points of inflection.",
    "Concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{45}\\right)\\)",
    ["Concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{25}\\right)\\)",
     "Concave down on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave up on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{45}\\right)\\)",
     "Concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); no points of inflection"],
    "Differentiating \\(f'(x) = \\frac{18 - 4x}{(x - 2)^3}\\) gives \\(f''(x) = \\frac{8x - 46}{(x - 2)^4}\\). The denominator is positive wherever it is defined, so the sign of \\(f''\\) follows \\(8x - 46\\): negative for \\(x < \\frac{23}{4}\\) and positive for \\(x > \\frac{23}{4}\\). Concavity changes at \\(x = \\frac{23}{4}\\), where \\(f\\left(\\frac{23}{4}\\right) = \\frac{\\frac{529}{16} - 9}{\\frac{225}{16}} = \\frac{385}{225} = \\frac{77}{45}\\), so that point is a point of inflection. The answer is <b>concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{45}\\right)\\)</b>.",
    {src:"CPT-S P16 (key corrected; see header note)"});}
]));
E("cpt-s-asymptotes-vertical",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{4x^3 - 4x^2 - 24x}{x^3 - 3x^2}\\). Determine the vertical asymptote(s) of the graph of \\(f(x)\\).",
    "\\(x = 0\\)",
    ["\\(x = 0\\) and \\(x = 3\\)","\\(x = 3\\)","\\(x = -3\\)"],
    "Factor the numerator and the denominator: \\(f(x) = \\frac{4x(x - 3)(x + 2)}{x^2(x - 3)} = \\frac{4(x + 2)}{x}\\) for \\(x \\ne 3\\). The factor \\((x - 3)\\) cancels, so \\(x = 3\\) is a hole, not an asymptote. The reduced denominator is zero at \\(x = 0\\), where the function grows without bound. The vertical asymptote is <b>\\(x = 0\\)</b>.",
    {src:"CPT-S P17"});}
]));
E("cpt-s-asymptotes-horizontal",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{4x^3 - 4x^2 - 24x}{x^3 - 3x^2}\\). Determine the horizontal asymptote(s) of the graph of \\(f(x)\\).",
    "\\(y = 4\\)",
    ["\\(y = 0\\)","\\(y = -4\\)","\\(y = 0\\) and \\(y = 3\\)"],
    "Using the reduced form \\(f(x) = \\frac{4(x + 2)}{x}\\) (for \\(x \\ne 3\\)), the end behaviour is \\(\\lim_{x \\to \\pm\\infty} \\frac{4(x + 2)}{x} = 4\\), the ratio of the leading coefficients. The horizontal asymptote is <b>\\(y = 4\\)</b>.",
    {src:"CPT-S P18"});}
]));
E("cpt-s-related-rates",5,["3.29","3.30"],2,"var",varset([
  function(){return mcq("A spotlight on the ground is shining on a vertical wall \\(15\\) m away. A person who is \\(2\\) m tall walks from the spotlight directly toward the wall at a speed of \\(1.2\\) m/s. How fast is the height of the person's shadow on the wall changing when the person is \\(5\\) m from the wall?",
    "The shadow height is decreasing at \\(\\frac{9}{25}\\) m/s",
    ["The shadow height is increasing at \\(\\frac{9}{25}\\) m/s","The shadow height is decreasing at \\(\\frac{36}{25}\\) m/s","The shadow height is decreasing at \\(\\frac{1}{4}\\) m/s"],
    "Let \\(x\\) be the person's distance from the spotlight and \\(H\\) the height of the shadow on the wall. By similar triangles, \\(\\frac{H}{2} = \\frac{15}{x}\\), so \\(H = \\frac{30}{x}\\). Differentiating with respect to time: \\(\\frac{dH}{dt} = -\\frac{30}{x^2} \\cdot \\frac{dx}{dt}\\). When the person is \\(5\\) m from the wall, \\(x = 15 - 5 = 10\\) m and \\(\\frac{dx}{dt} = 1.2\\) m/s, so \\(\\frac{dH}{dt} = -\\frac{30}{100}(1.2) = -\\frac{9}{25}\\) m/s. The negative sign means the height is shrinking: <b>the shadow height is decreasing at \\(\\frac{9}{25}\\) m/s</b>.",
    {src:"CPT-S P19"});}
]));
E("cpt-s-optimization",5,["3.31","3.33"],2,"var",varset([
  function(){return mcq("An open-top rectangular box with the length \\(2\\) times the width has a volume of \\(36\\) cm\\(^3\\). What are the dimensions of the box that minimize the amount of material used?",
    "\\(3 \\text{ cm} \\times 6 \\text{ cm} \\times 2 \\text{ cm}\\)",
    ["\\(4 \\text{ cm} \\times 2 \\text{ cm} \\times 4.5 \\text{ cm}\\)","\\(12 \\text{ cm} \\times 3 \\text{ cm} \\times 1 \\text{ cm}\\)","\\(3 \\text{ cm} \\times 1.5 \\text{ cm} \\times 8 \\text{ cm}\\)"],
    "Let the width be \\(w\\), so the length is \\(2w\\), and let the height be \\(h\\). The volume gives \\(2w^2 h = 36\\), so \\(h = \\frac{18}{w^2}\\). The material used is the base plus the four sides: \\(S(w) = 2w^2 + 2(2w)h + 2wh = 2w^2 + 6wh = 2w^2 + \\frac{108}{w}\\). Setting \\(S'(w) = 4w - \\frac{108}{w^2} = 0\\) gives \\(w^3 = 27\\), so \\(w = 3\\) cm, the length is \\(6\\) cm, and \\(h = \\frac{18}{9} = 2\\) cm. The dimensions are <b>\\(3 \\text{ cm} \\times 6 \\text{ cm} \\times 2 \\text{ cm}\\)</b> (width \\(\\times\\) length \\(\\times\\) height).",
    {src:"CPT-S P20"});}
]));
/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-curve-intercepts","cpt-c-curve-monotonic","cpt-c-curve-concavity","cpt-c-asymptotes-vertical","cpt-c-asymptotes-horizontal","cpt-c-related-rates","cpt-c-optimization","cpt-s-curve-intercepts","cpt-s-curve-monotonic","cpt-s-curve-concavity","cpt-s-asymptotes-vertical","cpt-s-asymptotes-horizontal","cpt-s-related-rates","cpt-s-optimization"].indexOf(e.id)>=0)e.cpt=true;});

/* ----- bank-u6.js ----- */
// Math 3208 Unit 6 Calculus of Trigonometry question bank
// CRMARKS: u6-inv-exact=1
// CRMARKS: u6-inv-compose=2
// CRMARKS: u6-trig-limit=2
// CRMARKS: u6-trig-deriv=3
// CRMARKS: u6-invderiv=2
// CRMARKS: u6-angle-rate=2
// CRMARKS: u6-limit-param=2
// CRMARKS: u6-wcr-tangent-slope-tan=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-inv-relate=2
// CRMARKS: u6-std-limits=2
// CRMARKS: u6-inv-restrict=2
// CRMARKS: u6-inv-graph=2
// CRMARKS: u6-deriv-proof=2
// CRMARKS: u6-invderiv-derive=2
// BIMODAL: u6-trig-deriv=b
// BIMODAL: u6-limit-param=a
// BIMODAL: u6-invderiv=b
// BIMODAL: u6-inv-compose=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-inv-relate=a
// BIMODAL: u6-std-limits=b
// BIMODAL: u6-inv-restrict=b
// BIMODAL: u6-inv-graph=a
// BIMODAL: u6-deriv-proof=b
// BIMODAL: u6-invderiv-derive=b
/* ================= Unit 6: Calculus of Trigonometry (MA3208.1.12 to 1.15, 2.19 to 2.20, 3.35 to 3.40) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 6 (Calculus of Trigonometry), tranche 2 entries.
   Format per brief-common.md. Fractions are written as literal \frac strings
   inside math delimiters. All trigonometry is in radians. All scenarios and
   values are original. */

function u6gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u6fr(p,q){var g=u6gcd(p,q);p/=g;q/=g;if(q===1)return ""+p;if(p<0)return "-\\frac{"+(-p)+"}{"+q+"}";return "\\frac{"+p+"}{"+q+"}";}
function u6powS(e){return e===1?"x":"x^"+e;}
function u6pick3(pool,key){var c=pool.filter(function(s){return s!==key;}),out=[];while(out.length<3){var s=pick(c);if(out.indexOf(s)<0)out.push(s);}return out;}

var U6ANG=[["-\\frac{\\pi}{2}",-Math.PI/2],["-\\frac{\\pi}{3}",-Math.PI/3],["-\\frac{\\pi}{4}",-Math.PI/4],["-\\frac{\\pi}{6}",-Math.PI/6],["0",0],["\\frac{\\pi}{6}",Math.PI/6],["\\frac{\\pi}{4}",Math.PI/4],["\\frac{\\pi}{3}",Math.PI/3],["\\frac{\\pi}{2}",Math.PI/2],["\\frac{2\\pi}{3}",2*Math.PI/3],["\\frac{3\\pi}{4}",3*Math.PI/4],["\\frac{5\\pi}{6}",5*Math.PI/6],["\\pi",Math.PI]];
var U6PAIRS=[[6,3],[6,2],[8,2],[8,4],[9,3],[4,2],[10,5],[3,6],[2,8],[4,8],[5,10],[10,2],[12,4],[12,3]];

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u6-extrema-trig=extrema of a sin x + b cos x by the standard derivative procedure
// LEVELBASIS: u6-angle-rate=related rates on the tangent relation; the taught template
// LEVELBASIS: u6-limit-param=one standard-limit fact inverted to recover the parameter
E("u6-inv-exact",6,["1.15"],1,"gen",function(){
  var RS="\\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right]", RC="[0, \\pi]", RT="\\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)";
  var ROWS=[
    {f:"\\arcsin",w:"sine",rng:RS,a:"0",av:0,ai:4},
    {f:"\\arcsin",w:"sine",rng:RS,a:"\\frac{1}{2}",av:0.5,ai:5},
    {f:"\\arcsin",w:"sine",rng:RS,a:"\\frac{\\sqrt{2}}{2}",av:Math.SQRT1_2,ai:6},
    {f:"\\arcsin",w:"sine",rng:RS,a:"\\frac{\\sqrt{3}}{2}",av:Math.sqrt(3)/2,ai:7},
    {f:"\\arcsin",w:"sine",rng:RS,a:"1",av:1,ai:8},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-\\frac{1}{2}",av:-0.5,ai:3},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-\\frac{\\sqrt{2}}{2}",av:-Math.SQRT1_2,ai:2},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-\\frac{\\sqrt{3}}{2}",av:-Math.sqrt(3)/2,ai:1},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-1",av:-1,ai:0},
    {f:"\\arccos",w:"cosine",rng:RC,a:"1",av:1,ai:4},
    {f:"\\arccos",w:"cosine",rng:RC,a:"\\frac{\\sqrt{3}}{2}",av:Math.sqrt(3)/2,ai:5},
    {f:"\\arccos",w:"cosine",rng:RC,a:"\\frac{\\sqrt{2}}{2}",av:Math.SQRT1_2,ai:6},
    {f:"\\arccos",w:"cosine",rng:RC,a:"\\frac{1}{2}",av:0.5,ai:7},
    {f:"\\arccos",w:"cosine",rng:RC,a:"0",av:0,ai:8},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-\\frac{1}{2}",av:-0.5,ai:9},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-\\frac{\\sqrt{2}}{2}",av:-Math.SQRT1_2,ai:10},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-\\frac{\\sqrt{3}}{2}",av:-Math.sqrt(3)/2,ai:11},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-1",av:-1,ai:12},
    {f:"\\arctan",w:"tangent",rng:RT,a:"0",av:0,ai:4},
    {f:"\\arctan",w:"tangent",rng:RT,a:"\\frac{\\sqrt{3}}{3}",av:1/Math.sqrt(3),ai:5},
    {f:"\\arctan",w:"tangent",rng:RT,a:"1",av:1,ai:6},
    {f:"\\arctan",w:"tangent",rng:RT,a:"\\sqrt{3}",av:Math.sqrt(3),ai:7},
    {f:"\\arctan",w:"tangent",rng:RT,a:"-1",av:-1,ai:2},
    {f:"\\arctan",w:"tangent",rng:RT,a:"-\\sqrt{3}",av:-Math.sqrt(3),ai:1},
    {f:"\\arctan",w:"tangent",rng:RT,a:"-\\frac{\\sqrt{3}}{3}",av:-1/Math.sqrt(3),ai:3}
  ];
  var r=pick(ROWS), pool=[], ds=[];
  for(var i=0;i<U6ANG.length;i++){ if(i!==r.ai) pool.push(i); }
  while(ds.length<3){ var j=pick(pool); if(ds.indexOf(j)<0) ds.push(j); }
  var key="\\( "+U6ANG[r.ai][0]+" \\)";
  var distract=ds.map(function(j){return "\\( "+U6ANG[j][0]+" \\)";});
  var prompt=pick(["What is the exact value of ","Evaluate ","Determine the exact value of "])+"\\( "+r.f+" \\left( "+r.a+" \\right) \\)?";
  var sol="The value \\( "+r.f+" v \\) is the angle in the interval \\( "+r.rng+" \\) whose "+r.w+" equals \\( v \\). The angle in that interval whose "+r.w+" is \\( "+r.a+" \\) is \\( "+U6ANG[r.ai][0]+" \\). The exact value is <b>"+key+"</b>.";
  return mcq(prompt, key, distract, sol, {f:r.f, av:r.av, ai:r.ai});
});

E("u6-inv-relate",6,["1.12"],1,"var",varset([
  function(){return mcq("If \\( y = \\arcsin x \\), which statement is true?",
    "\\( \\sin y = x \\) and \\( -\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2} \\)",
    ["\\( \\sin y = x \\) and \\( 0 \\leq y \\leq \\pi \\)",
     "\\( \\cos y = x \\) and \\( -\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2} \\)",
     "\\( \\sin y = x \\) and \\( -\\pi \\leq y \\leq \\pi \\)"],
    "An inverse function undoes the original: \\( y = \\arcsin x \\) means \\( \\sin y = x \\). The outputs of \\( \\arcsin \\) are exactly the restricted domain of sine, the interval \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\). The true statement is <b>\\( \\sin y = x \\) and \\( -\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2} \\)</b>.",{});},
  function(){return mcq("The graph of \\( y = \\arccos x \\) is obtained from the graph of \\( y = \\cos x \\) on \\( [0, \\pi] \\) by reflecting across",
    "the line \\( y = x \\)",
    ["the \\( x \\)-axis","the \\( y \\)-axis","the line \\( y = -x \\)"],
    "Inverse functions swap the roles of input and output, which interchanges the coordinates of every point. Interchanging coordinates is reflection across the line \\( y = x \\). The reflection is across <b>the line \\( y = x \\)</b>.",{});},
  function(){return mcq("What is the domain of the function \\( y = \\arctan x \\)?",
    "all real numbers",
    ["\\( [-1, 1] \\)","\\( [0, \\pi] \\)","\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)"],
    "On the interval \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) the tangent function takes every real value, so its inverse accepts every real number as an input. The interval listed among the choices is the range of \\( \\arctan \\), not its domain. The domain is <b>all real numbers</b>.",{});},
  function(){return mcq("The equation \\( \\arcsin(\\sin x) = x \\) holds exactly when",
    "\\( x \\) lies in \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",
    ["\\( x \\) lies in \\( [0, \\pi] \\)","\\( x \\) lies in \\( [-\\pi, \\pi] \\)","\\( x \\) is any real number"],
    "The outer function \\( \\arcsin \\) can only return values in its range, the interval \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\). Outside that interval the composition returns the equivalent angle inside the range instead. The equation holds exactly when <b>\\( x \\) lies in \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)</b>.",{});},
  function(){return mcq("For \\( -1 \\leq x \\leq 1 \\), the value of \\( \\arcsin x + \\arccos x \\) is",
    "\\( \\frac{\\pi}{2} \\)",
    ["\\( 0 \\)","\\( \\pi \\)","\\( \\frac{3\\pi}{2} \\)"],
    "Let \\( \\theta = \\arcsin x \\). Then \\( \\arccos x \\) is the complementary angle \\( \\frac{\\pi}{2} - \\theta \\), since sine and cosine swap roles on complementary angles. The two terms therefore always add to the same constant. The value is <b>\\( \\frac{\\pi}{2} \\)</b>.",{});}
]));

E("u6-std-limits",6,["2.19"],1,"var",varset([
  function(){return mcq("What is \\( \\lim_{x \\to 0} \\frac{\\sin x}{x} \\)?",
    "\\( 1 \\)",
    ["\\( 0 \\)","\\( -1 \\)","the limit does not exist"],
    "This is one of the standard trigonometric limits. Squeezing \\( \\frac{\\sin x}{x} \\) between \\( \\cos x \\) and \\( 1 \\), both of which approach \\( 1 \\) as \\( x \\to 0 \\), forces the quotient to the same value. The limit is <b>\\( 1 \\)</b>.",{});},
  function(){return mcq("What is \\( \\lim_{x \\to 0} \\frac{\\cos x - 1}{x} \\)?",
    "\\( 0 \\)",
    ["\\( 1 \\)","\\( -1 \\)","the limit does not exist"],
    "Multiply the numerator and denominator by \\( \\cos x + 1 \\): the quotient becomes \\( -\\frac{\\sin x}{x} \\cdot \\frac{\\sin x}{\\cos x + 1} \\), which approaches \\( -1 \\times \\frac{0}{2} = 0 \\). The limit is <b>\\( 0 \\)</b>.",{});},
  function(){return mcq("A table of values of \\( \\frac{\\sin x}{x} \\) at \\( x = \\pm 0.1 \\), \\( \\pm 0.01 \\) and \\( \\pm 0.001 \\) gives values approaching \\( 1 \\) from below on both sides. This table is informal evidence that",
    "\\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\), with the expression undefined at \\( 0 \\) itself",
    ["\\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 0 \\), with the expression undefined at \\( 0 \\) itself",
     "the expression has the value \\( 1 \\) at \\( x = 0 \\), so no limit statement is needed",
     "the values approach \\( 1 \\) from the right only, so the two-sided limit does not exist"],
    "Values taken at points closing in on \\( 0 \\) from both sides settle toward \\( 1 \\), which is exactly the informal meaning of the limit statement. The expression itself is still undefined at \\( x = 0 \\), since it divides by \\( x \\). The table is evidence that <b>\\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\), with the expression undefined at \\( 0 \\) itself</b>.",{});},
  function(){return mcq("For small positive \\( x \\), the inequalities \\( \\cos x < \\frac{\\sin x}{x} < 1 \\) hold. Since \\( \\cos x \\to 1 \\) as \\( x \\to 0 \\), the squeeze theorem gives",
    "\\( \\frac{\\sin x}{x} \\to 1 \\) as \\( x \\to 0 \\)",
    ["\\( \\frac{\\sin x}{x} \\to 0 \\) as \\( x \\to 0 \\)",
     "\\( \\frac{\\sin x}{x} \\to \\cos x \\) as \\( x \\to 0 \\)",
     "\\( \\frac{\\sin x}{x} \\) has no limit as \\( x \\to 0 \\)"],
    "The quotient is trapped between two quantities that both approach \\( 1 \\), so the squeeze theorem forces the quotient to approach \\( 1 \\) as well. The conclusion is <b>\\( \\frac{\\sin x}{x} \\to 1 \\) as \\( x \\to 0 \\)</b>.",{});},
  function(){return mcq("What is \\( \\lim_{x \\to 0} \\frac{\\sin 5x}{5x} \\)?",
    "\\( 1 \\)",
    ["\\( 5 \\)","\\( \\frac{1}{5} \\)","\\( 0 \\)"],
    "Substitute \\( u = 5x \\). As \\( x \\to 0 \\), also \\( u \\to 0 \\), and the expression becomes the standard limit \\( \\lim_{u \\to 0} \\frac{\\sin u}{u} = 1 \\). The limit is <b>\\( 1 \\)</b>.",{});}
]));

E("u6-inv-restrict",6,["1.13"],1,"var",varset([
  function(){return mcq("A trigonometric function must have its domain restricted before an inverse can be defined because, on its full domain, the function",
    "is not one-to-one, and only one-to-one functions have inverses",
    ["is not bounded, and only bounded functions have inverses",
     "is not continuous, and only continuous functions have inverses",
     "is not one-to-one, and only one-to-one functions have derivatives"],
    "An inverse must assign exactly one output to each input, which is possible only when the original function never repeats an output value. Sine, cosine and tangent all repeat their values across their full domains, so a restriction that keeps just one copy of each value is needed first. The reason is that the function <b>is not one-to-one, and only one-to-one functions have inverses</b>.",{});},
  function(){return mcq("The interval \\( [0, \\pi] \\) is the standard restriction for defining \\( \\arccos \\). On this interval, cosine",
    "is one-to-one and takes every value from \\( -1 \\) to \\( 1 \\)",
    ["is one-to-one and takes every value from \\( 0 \\) to \\( 1 \\)",
     "is increasing and takes every value from \\( -1 \\) to \\( 1 \\)",
     "is periodic and takes every value from \\( -1 \\) to \\( 1 \\)"],
    "Cosine falls steadily from \\( 1 \\) to \\( -1 \\) across \\( [0, \\pi] \\), hitting each value in between exactly once. That makes it one-to-one with the full range of cosine, which is what an inverse needs. On this interval, cosine <b>is one-to-one and takes every value from \\( -1 \\) to \\( 1 \\)</b>.",{});},
  function(){return mcq("Suppose \\( \\arcsin \\) were instead defined using the restriction of sine to \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\). The resulting inverse would",
    "still be a function, with range \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\)",
    ["still be a function, with range \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",
     "fail to be a function, because sine is undefined on that interval",
     "fail to be a function, because sine is increasing on that interval"],
    "Sine decreases from \\( 1 \\) to \\( -1 \\) across \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\), so it is one-to-one there and an inverse exists. The range of any inverse is the restricted domain it was built from. The inverse would <b>still be a function, with range \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\)</b>.",{});},
  function(){return mcq("The interval \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) works as the restriction for defining \\( \\arctan \\) because, on this interval, tangent",
    "is one-to-one and takes every real value",
    ["is one-to-one and takes every value from \\( -1 \\) to \\( 1 \\)",
     "is decreasing and takes every real value",
     "is one-to-one and takes every positive value"],
    "Tangent climbs from \\( -\\infty \\) to \\( \\infty \\) across \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) without repeating a value, so it is one-to-one and its range is all real numbers. On this interval, tangent <b>is one-to-one and takes every real value</b>.",{});},
  function(){return mcq("A student claims that \\( \\arcsin \\frac{1}{2} \\) equals both \\( \\frac{\\pi}{6} \\) and \\( \\frac{5\\pi}{6} \\), since sine takes the value \\( \\frac{1}{2} \\) at both angles. The claim is incorrect because",
    "\\( \\frac{5\\pi}{6} \\) lies outside the range of \\( \\arcsin \\), so it cannot be one of its outputs",
    ["\\( \\frac{5\\pi}{6} \\) lies outside the domain of \\( \\arcsin \\), so it cannot be one of its outputs",
     "sine does not take the value \\( \\frac{1}{2} \\) at the angle \\( \\frac{5\\pi}{6} \\)",
     "\\( \\arcsin \\) returns the larger of the possible angles, which is \\( \\frac{5\\pi}{6} \\)"],
    "Sine does equal \\( \\frac{1}{2} \\) at both angles, but \\( \\arcsin \\) is a function: it returns the single angle inside its range \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\). The angle \\( \\frac{5\\pi}{6} \\) is outside that range, so it can never be an output. The claim fails because <b>\\( \\frac{5\\pi}{6} \\) lies outside the range of \\( \\arcsin \\), so it cannot be one of its outputs</b>.",{});}
]));

var U6FEATS=["\\( [-1, 1] \\)","\\( [0, \\pi] \\)","\\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)","\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)","\\( [0, 2\\pi] \\)","\\( [-\\pi, \\pi] \\)","all real numbers"];
var U6FNS=[
  {n:"\\arcsin",dom:"\\( [-1, 1] \\)",rng:"\\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",mono:"increasing",pt:"\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)",pd:["\\( \\left( -1, \\frac{\\pi}{2} \\right) \\)","\\( \\left( 0, \\frac{\\pi}{2} \\right) \\)","\\( (1, 0) \\)"]},
  {n:"\\arccos",dom:"\\( [-1, 1] \\)",rng:"\\( [0, \\pi] \\)",mono:"decreasing",pt:"\\( (1, 0) \\)",pd:["\\( (-1, 0) \\)","\\( (0, 0) \\)","\\( (1, \\pi) \\)"]},
  {n:"\\arctan",dom:"all real numbers",rng:"\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)",mono:"increasing",pt:"\\( (0, 0) \\)",pd:["\\( (1, 0) \\)","\\( \\left( 0, \\frac{\\pi}{4} \\right) \\)","\\( \\left( -1, \\frac{\\pi}{4} \\right) \\)"]}
];

E("u6-inv-graph",6,["1.14"],1,"gen",function(){
  var fn=pick(U6FNS), mode=ri(0,9), F="\\( y = "+fn.n+" x \\)";
  var PTS={
    "\\arcsin":{t:["\\( \\left( -1, -\\frac{\\pi}{2} \\right) \\)","\\( (0, 0) \\)","\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)"],f:["\\( \\left( -1, \\frac{\\pi}{2} \\right) \\)","\\( \\left( 0, \\frac{\\pi}{2} \\right) \\)","\\( (1, 0) \\)","\\( \\left( 1, -\\frac{\\pi}{2} \\right) \\)","\\( (-1, \\pi) \\)"],sym:"It is symmetric about the origin",pair:"\\( [-1, 1] \\) and \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",yint:"\\( 0 \\)",xint:"\\( 0 \\)",hi:"\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)",lo:"\\( \\left( -1, -\\frac{\\pi}{2} \\right) \\)"},
    "\\arccos":{t:["\\( (-1, \\pi) \\)","\\( \\left( 0, \\frac{\\pi}{2} \\right) \\)","\\( (1, 0) \\)"],f:["\\( (-1, 0) \\)","\\( (0, 0) \\)","\\( (1, \\pi) \\)","\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)","\\( \\left( -1, \\frac{\\pi}{2} \\right) \\)"],sym:"It is symmetric about the point \\( \\left( 0, \\frac{\\pi}{2} \\right) \\)",pair:"\\( [-1, 1] \\) and \\( [0, \\pi] \\)",yint:"\\( \\frac{\\pi}{2} \\)",xint:"\\( 1 \\)",hi:"\\( (-1, \\pi) \\)",lo:"\\( (1, 0) \\)"},
    "\\arctan":{t:["\\( \\left( -1, -\\frac{\\pi}{4} \\right) \\)","\\( (0, 0) \\)","\\( \\left( 1, \\frac{\\pi}{4} \\right) \\)"],f:["\\( (1, 0) \\)","\\( \\left( 0, \\frac{\\pi}{4} \\right) \\)","\\( \\left( -1, \\frac{\\pi}{4} \\right) \\)","\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)","\\( (0, 1) \\)"],sym:"It is symmetric about the origin",pair:"all real numbers and \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)",yint:"\\( 0 \\)",xint:"\\( 0 \\)",hi:null,lo:null}
  };
  var D=PTS[fn.n], VP=["\\( 0 \\)","\\( 1 \\)","\\( -1 \\)","\\( \\frac{\\pi}{2} \\)","\\( \\pi \\)","\\( -\\frac{\\pi}{2} \\)"];
  function sample3(pool,key){var c=pool.filter(function(s){return s!==key;}),out=[];while(out.length<3){var s=pick(c);if(out.indexOf(s)<0)out.push(s);}return out;}
  if(mode===0){
    var key=fn.rng, ph=pick(["What is the range of the function ","The range of ","Which interval gives all output values of "]);
    var prompt=ph+F+(ph.charAt(0)==="W"?"?":" is");
    if(ph.indexOf("Which")===0) prompt=ph+F+"?";
    var sol="The range of an inverse function is the restricted domain of the original function. For "+F+" that interval is "+key+". The range is <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(U6FEATS, key), sol, {fn:fn.n, mode:mode});
  }
  if(mode===1){
    var key=fn.dom, ph=pick(["What is the domain of the function ","The domain of ","The function ","defined for "]);
    var prompt, sol;
    if(ph==="defined for "){ prompt="The function "+F+" is defined for \\( x \\) in which set?"; }
    else if(ph==="The function "){ prompt="The domain of "+F+" is"; }
    else prompt=ph+F+(ph.charAt(0)==="W"?"?":" is");
    sol="The domain of an inverse function is the range of the original function. For "+F+" the accepted inputs are "+key+". The domain is <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(U6FEATS, key), sol, {fn:fn.n, mode:mode});
  }
  if(mode===2){
    var others=U6FNS.filter(function(g){return g.n!==fn.n;}).map(function(g){return PTS[g.n].pair;});
    var swap=fn.n==="\\arctan" ? "\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) and all real numbers" : fn.rng+" and "+fn.dom;
    var key=D.pair;
    var prompt=Math.random()<0.5 ? "Which pair gives, in order, the domain and range of "+F+"?" : "The domain and range of "+F+" are, in order,";
    var sol="Swap the roles of input and output: the domain of "+F+" is "+fn.dom+" and its range is "+fn.rng+". The pair, in order, is <b>"+key+"</b>.";
    return mcq(prompt, key, others.concat([swap]), sol, {fn:fn.n, mode:mode});
  }
  if(mode===3){
    var key="It is "+fn.mono+" on its whole domain";
    var prompt="Which statement about the graph of "+F+" is true?";
    var sol="The inverse keeps the direction of the restricted original function, so across its whole domain the graph of "+F+" moves in one direction only. The true statement is: <b>"+key+"</b>.";
    return mcq(prompt, key, ["It is "+(fn.mono==="increasing"?"decreasing":"increasing")+" on its whole domain","It is periodic with period \\( 2\\pi \\)","It has a vertical asymptote at a point of its domain"], sol, {fn:fn.n, mode:mode});
  }
  if(mode===4){
    var prompt="On its whole domain, the function "+F+" is";
    var sol="Reading the direction of the graph from left to right across its whole domain, "+F+" is "+fn.mono+" throughout. The function is <b>"+fn.mono+"</b>.";
    return mcq(prompt, fn.mono, [fn.mono==="increasing"?"decreasing":"increasing","periodic","constant"], sol, {fn:fn.n, mode:mode});
  }
  if(mode===5 || mode===9){
    var key=pick(D.t);
    var prompt=mode===5 ? "Which point lies on the graph of "+F+"?" : "The graph of "+F+" passes through which point?";
    var sol="The point comes straight off the graph of the inverse function: "+F+" passes through "+key+". The point is <b>"+key+"</b>.";
    return mcq(prompt, key, sample3(D.f, null), sol, {fn:fn.n, mode:mode});
  }
  if(mode===6){
    var isY=Math.random()<0.5, key=isY?D.yint:D.xint;
    var prompt="What is the \\( "+(isY?"y":"x")+" \\)-intercept of the graph of "+F+"?";
    var sol="The \\( "+(isY?"y":"x")+" \\)-intercept is read off the graph where it crosses the \\( "+(isY?"y":"x")+" \\)-axis, at the value "+key+". The intercept is <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(VP, key), sol, {fn:fn.n, mode:mode});
  }
  if(mode===7){
    var key=D.sym;
    var prompt="Which symmetry does the graph of "+F+" have?";
    var sol="Like the restricted original it came from, the graph of "+F+" has the symmetry stated in the correct choice. <b>"+key+"</b>.";
    return mcq(prompt, key, ["It is symmetric about the \\( y \\)-axis","It is symmetric about the \\( x \\)-axis", fn.n==="\\arccos" ? "It is symmetric about the origin" : "It is symmetric about the point \\( \\left( 0, \\frac{\\pi}{2} \\right) \\)"], sol, {fn:fn.n, mode:mode});
  }
  if(fn.n==="\\arctan"){
    var sub=ri(0,2);
    if(sub===0){
      var key="\\( y = \\frac{\\pi}{2} \\) and \\( y = -\\frac{\\pi}{2} \\)";
      var prompt="What are the horizontal asymptotes of the graph of \\( y = \\arctan x \\)?";
      var sol="As \\( x \\) grows without bound, \\( \\arctan x \\) closes in on \\( \\frac{\\pi}{2} \\), and as \\( x \\) falls without bound it closes in on \\( -\\frac{\\pi}{2} \\); the graph approaches both lines but never reaches them. The horizontal asymptotes are <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( y = \\frac{\\pi}{2} \\) only","\\( x = \\frac{\\pi}{2} \\) and \\( x = -\\frac{\\pi}{2} \\)","It has no horizontal asymptotes"], sol, {fn:fn.n, mode:mode});
    }
    var pos=sub===1, key=pos?"\\( \\frac{\\pi}{2} \\)":"\\( -\\frac{\\pi}{2} \\)";
    var prompt="As \\( x \\to "+(pos?"\\infty":"-\\infty")+" \\), the values of \\( \\arctan x \\) approach";
    var sol="The graph of \\( \\arctan x \\) levels off toward its horizontal asymptote on that side, the line \\( y = "+(pos?"\\frac{\\pi}{2}":"-\\frac{\\pi}{2}")+" \\). The values approach <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(VP, key), sol, {fn:fn.n, mode:mode});
  }
  var hiQ=Math.random()<0.5, key=hiQ?D.hi:D.lo;
  var prompt="The graph of "+F+" reaches its "+(hiQ?"highest":"lowest")+" point at which point?";
  var sol="The extreme point of the graph of "+F+" sits at an endpoint of its domain, at "+key+". The point is <b>"+key+"</b>.";
  return mcq(prompt, key, sample3(D.f, null), sol, {fn:fn.n, mode:mode});
});
var U6TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
var U6CF=[
  {o:"\\sin",i:"\\arccos",ifn:"\\cos",arg:function(a,b,c){return [a,c];},res:function(a,b,c){return [b,c];}},
  {o:"\\cos",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [a,c];},res:function(a,b,c){return [b,c];}},
  {o:"\\tan",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [a,c];},res:function(a,b,c){return [a,b];}},
  {o:"\\sin",i:"\\arctan",ifn:"\\tan",arg:function(a,b,c){return [a,b];},res:function(a,b,c){return [a,c];}},
  {o:"\\cos",i:"\\arctan",ifn:"\\tan",arg:function(a,b,c){return [a,b];},res:function(a,b,c){return [b,c];}},
  {o:"\\tan",i:"\\arccos",ifn:"\\cos",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [a,b];}},
  {o:"\\sin",i:"\\arccos",ifn:"\\cos",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [a,c];}},
  {o:"\\cos",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [a,c];}},
  {o:"\\tan",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [b,a];}},
  {o:"\\tan",i:"\\arcsin",ifn:"\\sin",neg:true,arg:function(a,b,c){return [-a,c];},res:function(a,b,c){return [-a,b];}},
  {o:"\\cos",i:"\\arcsin",ifn:"\\sin",neg:true,arg:function(a,b,c){return [-a,c];},res:function(a,b,c){return [b,c];}},
  {o:"\\sin",i:"\\arctan",ifn:"\\tan",neg:true,arg:function(a,b,c){return [-a,b];},res:function(a,b,c){return [-a,c];}}
];
var U6CE=[
  {p:"\\sin \\left( \\arccos x \\right)",key:"\\sqrt{1 - x^2}",d:["\\sqrt{1 + x^2}","1 - x^2","\\frac{1}{\\sqrt{1 - x^2}}"],sol:"Let \\( \\theta = \\arccos x \\), so \\( \\cos \\theta = x \\). In a right triangle with hypotenuse \\( 1 \\) and adjacent side \\( x \\), the opposite side is \\( \\sqrt{1 - x^2} \\), and \\( \\sin \\theta \\) is that side divided by the hypotenuse."},
  {p:"\\cos \\left( \\arcsin x \\right)",key:"\\sqrt{1 - x^2}",d:["\\sqrt{1 + x^2}","\\frac{x}{\\sqrt{1 - x^2}}","1 - x^2"],sol:"Let \\( \\theta = \\arcsin x \\), so \\( \\sin \\theta = x \\). In a right triangle with hypotenuse \\( 1 \\) and opposite side \\( x \\), the adjacent side is \\( \\sqrt{1 - x^2} \\), and \\( \\cos \\theta \\) is that side divided by the hypotenuse."},
  {p:"\\tan \\left( \\arcsin x \\right)",key:"\\frac{x}{\\sqrt{1 - x^2}}",d:["\\sqrt{1 - x^2}","\\frac{\\sqrt{1 - x^2}}{x}","\\frac{x}{\\sqrt{1 + x^2}}"],sol:"Let \\( \\theta = \\arcsin x \\), so \\( \\sin \\theta = x \\). The right triangle with hypotenuse \\( 1 \\) and opposite side \\( x \\) has adjacent side \\( \\sqrt{1 - x^2} \\), and \\( \\tan \\theta \\) is the opposite side divided by the adjacent side."},
  {p:"\\sin \\left( \\arctan x \\right)",key:"\\frac{x}{\\sqrt{1 + x^2}}",d:["\\frac{1}{\\sqrt{1 + x^2}}","\\frac{x}{\\sqrt{1 - x^2}}","\\sqrt{1 + x^2}"],sol:"Let \\( \\theta = \\arctan x \\), so \\( \\tan \\theta = x \\). The right triangle with opposite side \\( x \\) and adjacent side \\( 1 \\) has hypotenuse \\( \\sqrt{1 + x^2} \\), and \\( \\sin \\theta \\) is the opposite side divided by the hypotenuse."},
  {p:"\\cos \\left( \\arctan x \\right)",key:"\\frac{1}{\\sqrt{1 + x^2}}",d:["\\frac{x}{\\sqrt{1 + x^2}}","\\frac{1}{\\sqrt{1 - x^2}}","\\sqrt{1 + x^2}"],sol:"Let \\( \\theta = \\arctan x \\), so \\( \\tan \\theta = x \\). The right triangle with opposite side \\( x \\) and adjacent side \\( 1 \\) has hypotenuse \\( \\sqrt{1 + x^2} \\), and \\( \\cos \\theta \\) is the adjacent side divided by the hypotenuse."},
  {p:"\\tan \\left( \\arccos x \\right)",key:"\\frac{\\sqrt{1 - x^2}}{x}",d:["\\frac{x}{\\sqrt{1 - x^2}}","\\sqrt{1 - x^2}","\\frac{\\sqrt{1 + x^2}}{x}"],sol:"Let \\( \\theta = \\arccos x \\), so \\( \\cos \\theta = x \\). The right triangle with hypotenuse \\( 1 \\) and adjacent side \\( x \\) has opposite side \\( \\sqrt{1 - x^2} \\), and \\( \\tan \\theta \\) is the opposite side divided by the adjacent side."}
];

E("u6-inv-compose",6,["1.15"],2,"gen",function(){
  if(Math.random()<0.35){
    var ei=ri(0,U6CE.length-1), ce=U6CE[ei];
    var key="\\( "+ce.key+" \\)";
    var prompt="Which expression equals \\( "+ce.p+" \\) for \\( x \\) in the appropriate domain?";
    var sol=ce.sol+" The expression equals <b>"+key+"</b>.";
    return mcq(prompt, key, ce.d.map(function(s){return "\\( "+s+" \\)";}), sol, {mode:"expr", form:ei});
  }
  var tr=pick(U6TRIPLES), a=tr[0], b=tr[1], c=tr[2], fi=ri(0,U6CF.length-1), f=U6CF[fi];
  var argPQ=f.arg(a,b,c), resPQ=f.res(a,b,c), argS=u6fr(argPQ[0],argPQ[1]), resS=u6fr(resPQ[0],resPQ[1]);
  var pool=[[a,b],[a,c],[b,a],[b,c],[c,a],[c,b]];
  if(f.neg) pool=[[-b,c],[a,b],[-a,c],[b,a],[a,c],[c,a],[c,b],[-a,b]];
  var seen={}, ds=[];
  for(var i=0;i<pool.length && ds.length<3;i++){
    var s=u6fr(pool[i][0],pool[i][1]);
    if(s!==resS && !seen[s]){ seen[s]=1; ds.push("\\( "+s+" \\)"); }
  }
  var key="\\( "+resS+" \\)";
  var prompt="What is the exact value of \\( "+f.o+" \\left( "+f.i+" "+argS+" \\right) \\)?";
  var sol="Let \\( \\theta = "+f.i+" "+argS+" \\), so \\( "+f.ifn+" \\theta = "+argS+" \\). Build the right triangle for \\( \\theta \\): its sides are "+a+", "+b+" and "+c+", a Pythagorean triple, with hypotenuse "+c+"."+(f.neg?" The angle lies in the fourth quadrant, so the adjacent side stays positive while the opposite side is negative.":"")+" Reading the requested ratio off the triangle gives \\( "+f.o+" \\theta = "+resS+" \\). The exact value is <b>"+key+"</b>.";
  return mcq(prompt, key, ds, sol, {mode:"val", form:fi, a:a, b:b, c:c, kv:resPQ[0]/resPQ[1]});
});

E("u6-trig-limit",6,["2.20"],2,"gen",function(){
  var mode=ri(0,9), prompt, sol, ans, prm={mode:mode};
  if(mode===0){
    var k=ri(2,9); ans=k; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\).";
    sol="Rescale so the standard limit applies: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} &= "+k+" \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+k+"x} \\\\ &= "+k+" \\times 1 = "+k+" \\end{aligned} \\] The limit is <b>"+k+"</b>.";
  } else if(mode===1){
    var k=ri(2,9); ans=k; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{x} \\).";
    sol="Write the tangent as a quotient and use the standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x \\cos "+k+"x} \\\\ &= "+k+" \\times \\frac{1}{1} = "+k+" \\end{aligned} \\] The limit is <b>"+k+"</b>.";
  } else if(mode===2){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; ans=k/m; prm.k=k; prm.m=m;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+m+"x} \\).";
    sol="Factor out the ratio of the coefficients and apply the standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+m+"x} &= "+u6fr(k,m)+" \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+k+"x} \\\\ &= "+u6fr(k,m)+" \\times 1 = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===3){
    var k=pick([1,2,3]), ks=k===1?"":""+k; ans=k*k/2; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{1 - \\cos "+ks+"x}{x^2} \\).";
    sol="Multiply the numerator and denominator by \\( 1 + \\cos "+ks+"x \\) to reach a sine square: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{1 - \\cos "+ks+"x}{x^2} &= \\lim_{x \\to 0} \\frac{\\sin^2 "+ks+"x}{x^2 \\left( 1 + \\cos "+ks+"x \\right)} \\\\ &= "+(k*k)+" \\times \\frac{1}{2} = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===4){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; ans=k/m; prm.k=k; prm.m=m;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{\\sin "+m+"x} \\).";
    sol="Divide the numerator and denominator by \\( x \\) and use the standard limit twice: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{\\sin "+m+"x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\cdot \\frac{x}{\\sin "+m+"x} \\\\ &= \\frac{"+k+"}{"+m+"} = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===5){
    var av=pick([1,2,3,-1,4]), k=ri(2,6), sh=av>=0?"x - "+av:"x + "+(-av); ans=k; prm.k=k; prm.a=av;
    prompt="Evaluate \\( \\lim_{x \\to "+av+"} \\frac{\\sin \\left( "+k+"("+sh+") \\right)}{"+sh+"} \\).";
    sol="Substitute \\( u = "+sh+" \\); as \\( x \\to "+av+" \\), also \\( u \\to 0 \\), and the expression becomes a rescaled standard limit: \\[ \\begin{aligned} \\lim_{x \\to "+av+"} \\frac{\\sin \\left( "+k+"("+sh+") \\right)}{"+sh+"} &= "+k+" \\lim_{u \\to 0} \\frac{\\sin "+k+"u}{"+k+"u} \\\\ &= "+k+" \\times 1 = "+k+" \\end{aligned} \\] The limit is <b>"+k+"</b>.";
  } else if(mode===6){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; ans=k/m; prm.k=k; prm.m=m;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{\\sin "+m+"x} \\).";
    sol="Write the tangent as a quotient, divide through by \\( x \\), and use the standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{\\sin "+m+"x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\cdot \\frac{x}{\\sin "+m+"x} \\cdot \\frac{1}{\\cos "+k+"x} \\\\ &= \\frac{"+k+"}{"+m+"} \\times 1 = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===7){
    var k=pick([2,4,5,10]); ans=1/k; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{x}{\\sin "+k+"x} \\).";
    sol="This is the reciprocal of a rescaled standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{x}{\\sin "+k+"x} &= \\frac{1}{"+k+"} \\lim_{x \\to 0} \\frac{"+k+"x}{\\sin "+k+"x} \\\\ &= \\frac{1}{"+k+"} \\times 1 = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===8){
    var sub=ri(0,1); ans=-1; prm.sub=sub;
    if(sub===0){
      prompt="Evaluate \\( \\lim_{x \\to \\pi} \\frac{\\sin x}{x - \\pi} \\).";
      sol="Substitute \\( u = x - \\pi \\). Since \\( \\sin x = \\sin(u + \\pi) = -\\sin u \\), the limit becomes \\[ \\begin{aligned} \\lim_{x \\to \\pi} \\frac{\\sin x}{x - \\pi} &= \\lim_{u \\to 0} \\frac{-\\sin u}{u} \\\\ &= -1 \\end{aligned} \\] The limit is <b>-1</b>.";
    } else {
      prompt="Evaluate \\( \\lim_{x \\to \\frac{\\pi}{2}} \\frac{\\cos x}{x - \\frac{\\pi}{2}} \\).";
      sol="Substitute \\( u = x - \\frac{\\pi}{2} \\). Since \\( \\cos x = \\cos \\left( u + \\frac{\\pi}{2} \\right) = -\\sin u \\), the limit becomes \\[ \\begin{aligned} \\lim_{x \\to \\frac{\\pi}{2}} \\frac{\\cos x}{x - \\frac{\\pi}{2}} &= \\lim_{u \\to 0} \\frac{-\\sin u}{u} \\\\ &= -1 \\end{aligned} \\] The limit is <b>-1</b>.";
    }
  } else {
    var k=ri(2,6); ans=0; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{1 - \\cos "+k+"x}{x} \\).";
    sol="Multiply the numerator and denominator by \\( 1 + \\cos "+k+"x \\) and split the result into two standard pieces: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{1 - \\cos "+k+"x}{x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\cdot \\frac{\\sin "+k+"x}{1 + \\cos "+k+"x} \\\\ &= "+k+" \\times \\frac{0}{2} = 0 \\end{aligned} \\] The limit is <b>0</b>.";
  }
  return numq(prompt, ans, 0.011, sol, prm);
});

E("u6-deriv-proof",6,["3.35"],1,"var",varset([
  function(){return mcq("The derivative of \\( \\sin x \\) is derived from the definition \\( \\lim_{h \\to 0} \\frac{\\sin(x + h) - \\sin x}{h} \\). Applying the sum identity for sine rewrites the numerator as",
    "\\( \\sin x \\cos h + \\cos x \\sin h - \\sin x \\)",
    ["\\( \\sin x \\cos h - \\cos x \\sin h - \\sin x \\)",
     "\\( \\sin x \\sin h + \\cos x \\cos h - \\sin x \\)",
     "\\( \\sin x \\cos h + \\cos x \\sin h + \\sin x \\)"],
    "The sum identity gives \\( \\sin(x + h) = \\sin x \\cos h + \\cos x \\sin h \\), and the numerator subtracts the final \\( \\sin x \\) from the definition. The numerator becomes <b>\\( \\sin x \\cos h + \\cos x \\sin h - \\sin x \\)</b>.",{});},
  function(){return mcq("Continuing the derivation, the difference quotient for \\( \\sin x \\) regroups as \\( \\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h} \\). Using the standard limits as \\( h \\to 0 \\), the derivative of \\( \\sin x \\) is",
    "\\( \\cos x \\)",
    ["\\( -\\cos x \\)","\\( \\sin x \\)","\\( -\\sin x \\)"],
    "As \\( h \\to 0 \\), the factor \\( \\frac{\\cos h - 1}{h} \\) approaches \\( 0 \\), which wipes out the first term, while \\( \\frac{\\sin h}{h} \\) approaches \\( 1 \\), leaving \\( \\cos x \\) untouched. The derivative of \\( \\sin x \\) is <b>\\( \\cos x \\)</b>.",{});},
  function(){return mcq("To derive the derivative of \\( \\cos x \\) from the definition, the sum identity gives \\( \\cos(x + h) = \\cos x \\cos h - \\sin x \\sin h \\). Regrouping the difference quotient and using the standard limits, the derivative of \\( \\cos x \\) is",
    "\\( -\\sin x \\)",
    ["\\( \\sin x \\)","\\( \\cos x \\)","\\( -\\cos x \\)"],
    "The regrouped quotient is \\( \\cos x \\cdot \\frac{\\cos h - 1}{h} - \\sin x \\cdot \\frac{\\sin h}{h} \\). The first term vanishes and the second gives \\( -\\sin x \\times 1 \\). The derivative of \\( \\cos x \\) is <b>\\( -\\sin x \\)</b>.",{});},
  function(){return mcq("Writing \\( \\tan x = \\frac{\\sin x}{\\cos x} \\) and applying the quotient rule, the numerator of the derivative is \\( \\cos x \\cos x - \\sin x (-\\sin x) = \\cos^2 x + \\sin^2 x = 1 \\). The derivative of \\( \\tan x \\) is therefore",
    "\\( \\sec^2 x \\)",
    ["\\( \\csc^2 x \\)","\\( -\\sec^2 x \\)","\\( \\sec x \\tan x \\)"],
    "With numerator \\( 1 \\) over the squared denominator \\( \\cos^2 x \\), the derivative is \\( \\frac{1}{\\cos^2 x} \\), which is the definition of \\( \\sec^2 x \\). The derivative of \\( \\tan x \\) is <b>\\( \\sec^2 x \\)</b>.",{});},
  function(){return mcq("Since \\( \\sec x = \\frac{1}{\\cos x} \\), applying the chain rule to \\( (\\cos x)^{-1} \\) gives the derivative of \\( \\sec x \\) as",
    "\\( \\sec x \\tan x \\)",
    ["\\( -\\sec x \\tan x \\)","\\( \\sec^2 x \\)","\\( -\\csc x \\cot x \\)"],
    "The chain rule gives \\( -(\\cos x)^{-2}(-\\sin x) = \\frac{\\sin x}{\\cos^2 x} \\), which splits as \\( \\frac{1}{\\cos x} \\cdot \\frac{\\sin x}{\\cos x} = \\sec x \\tan x \\). The derivative of \\( \\sec x \\) is <b>\\( \\sec x \\tan x \\)</b>.",{});}
]));

E("u6-trig-deriv",6,["3.36"],2,"gen",function(){
  var mode=ri(0,6), chkX=0.9, chkVal, prompt, key, ds, sol, prm={mode:mode, chkX:chkX};
  if(mode===0){
    var a=ri(2,5), b=ri(2,6); prm.a=a; prm.b=b;
    chkVal=a*b*Math.cos(b*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\sin "+b+"x \\).";
    key="\\( "+(a*b)+" \\cos "+b+"x \\)";
    ds=["\\( "+a+" \\cos "+b+"x \\)","\\( -"+(a*b)+" \\cos "+b+"x \\)","\\( "+(a*b)+" \\sin "+b+"x \\)"];
    sol="The derivative of \\( \\sin "+b+"x \\) brings out the chain-rule factor \\( "+b+" \\): \\[ \\begin{aligned} f'(x) &= "+a+" \\times "+b+" \\cos "+b+"x \\\\ &= "+(a*b)+" \\cos "+b+"x \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===1){
    var a=ri(2,5), b=ri(2,6), c=ri(2,5), n=pick([2,3]); prm.a=a; prm.b=b; prm.c=c; prm.n=n;
    chkVal=-a*b*Math.sin(b*chkX)+c*n*Math.pow(chkX,n-1);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\cos "+b+"x + "+c+"x^"+n+" \\).";
    key="\\( -"+(a*b)+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\)";
    ds=["\\( "+(a*b)+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\)","\\( -"+a+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\)","\\( -"+(a*b)+" \\sin "+b+"x + "+c+"x^"+n+" \\)"];
    sol="Differentiate term by term, with the chain rule on the cosine term: \\[ \\begin{aligned} f'(x) &= -"+a+" \\times "+b+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\\\ &= -"+(a*b)+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===2){
    var n=pick([2,3,4]); prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)*Math.sin(chkX)+Math.pow(chkX,n)*Math.cos(chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = x^"+n+" \\sin x \\).";
    key="\\( "+n+u6powS(n-1)+" \\sin x + x^"+n+" \\cos x \\)";
    ds=["\\( "+n+u6powS(n-1)+" \\cos x \\)","\\( x^"+n+" \\cos x \\)","\\( "+n+u6powS(n-1)+" \\sin x - x^"+n+" \\cos x \\)"];
    /* Dec 10, 2026: solution-only factored form (the two terms always
       have a power of x in common); keys and options are untouched. */
    sol="Use the product rule, differentiating each factor in turn: \\[ \\begin{aligned} f'(x) &= "+n+u6powS(n-1)+" \\sin x + x^"+n+" \\cos x \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>. This can also be written as \\( f'(x) = "+u6powS(n-1)+" \\left( "+n+" \\sin x + x \\cos x \\right) \\), and either form is acceptable as a final answer.";
  } else if(mode===3){
    var b=ri(2,6), c=ri(2,6); while(c===b) c=ri(2,6); prm.b=b; prm.c=c;
    chkVal=b*Math.cos(b*chkX)-c*Math.sin(c*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\sin "+b+"x + \\cos "+c+"x \\).";
    key="\\( "+b+" \\cos "+b+"x - "+c+" \\sin "+c+"x \\)";
    ds=["\\( "+b+" \\cos "+b+"x + "+c+" \\sin "+c+"x \\)","\\( \\cos "+b+"x - \\sin "+c+"x \\)","\\( "+c+" \\cos "+b+"x - "+b+" \\sin "+c+"x \\)"];
    sol="Each term takes its own chain-rule factor: the sine term contributes \\( "+b+" \\cos "+b+"x \\) and the cosine term contributes \\( -"+c+" \\sin "+c+"x \\). So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===4){
    var b=ri(2,6); prm.b=b;
    chkVal=b/Math.pow(Math.cos(b*chkX),2);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\tan "+b+"x \\).";
    key="\\( "+b+" \\sec^2 "+b+"x \\)";
    ds=["\\( \\sec^2 "+b+"x \\)","\\( "+b+" \\sec "+b+"x \\tan "+b+"x \\)","\\( -"+b+" \\csc^2 "+b+"x \\)"];
    sol="The derivative of \\( \\tan u \\) is \\( \\sec^2 u \\) times the derivative of the inside, here \\( "+b+" \\): \\[ \\begin{aligned} f'(x) &= "+b+" \\sec^2 "+b+"x \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===5){
    prm.mode=5;
    chkVal=(chkX*Math.cos(chkX)-Math.sin(chkX))/(chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\frac{\\sin x}{x} \\).";
    key="\\( \\frac{x \\cos x - \\sin x}{x^2} \\)";
    ds=["\\( \\frac{x \\cos x + \\sin x}{x^2} \\)","\\( \\frac{\\cos x - \\sin x}{x^2} \\)","\\( \\frac{\\sin x - x \\cos x}{x^2} \\)"];
    sol="Use the quotient rule, keeping the order of the numerator terms as top derivative times bottom, minus top times bottom derivative: \\[ \\begin{aligned} f'(x) &= \\frac{\\cos x \\cdot x - \\sin x \\cdot 1}{x^2} \\\\ &= \\frac{x \\cos x - \\sin x}{x^2} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else {
    var n=pick([2,3]); prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)*Math.cos(Math.pow(chkX,n));
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\sin \\left( x^"+n+" \\right) \\).";
    key="\\( "+n+u6powS(n-1)+" \\cos \\left( x^"+n+" \\right) \\)";
    ds=["\\( \\cos \\left( x^"+n+" \\right) \\)","\\( "+n+u6powS(n-1)+" \\sin \\left( x^"+n+" \\right) \\)","\\( -"+n+u6powS(n-1)+" \\cos \\left( x^"+n+" \\right) \\)"];
    sol="The chain rule multiplies by the derivative of the inside function \\( x^"+n+" \\), which is \\( "+n+u6powS(n-1)+" \\): \\[ \\begin{aligned} f'(x) &= "+n+u6powS(n-1)+" \\cos \\left( x^"+n+" \\right) \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  }
  prm.chkVal=chkVal;
  return mcq(prompt, key, ds, sol, prm);
});

var U6SA=[
  {x:"0",xv:0,sv:0,cv:1,sS:"0",cS:"1",secS:"1"},
  {x:"\\frac{\\pi}{6}",xv:Math.PI/6,sv:0.5,cv:Math.sqrt(3)/2,sS:"\\frac{1}{2}",cS:"\\frac{\\sqrt{3}}{2}",secS:"\\frac{4}{3}"},
  {x:"\\frac{\\pi}{4}",xv:Math.PI/4,sv:Math.SQRT1_2,cv:Math.SQRT1_2,sS:"\\frac{\\sqrt{2}}{2}",cS:"\\frac{\\sqrt{2}}{2}",secS:"2"},
  {x:"\\frac{\\pi}{3}",xv:Math.PI/3,sv:Math.sqrt(3)/2,cv:0.5,sS:"\\frac{\\sqrt{3}}{2}",cS:"\\frac{1}{2}",secS:"4"},
  {x:"\\frac{\\pi}{2}",xv:Math.PI/2,sv:1,cv:0,sS:"1",cS:"0",secS:""},
  {x:"\\frac{2\\pi}{3}",xv:2*Math.PI/3,sv:Math.sqrt(3)/2,cv:-0.5,sS:"\\frac{\\sqrt{3}}{2}",cS:"-\\frac{1}{2}",secS:"4"},
  {x:"\\frac{3\\pi}{4}",xv:3*Math.PI/4,sv:Math.SQRT1_2,cv:-Math.SQRT1_2,sS:"\\frac{\\sqrt{2}}{2}",cS:"-\\frac{\\sqrt{2}}{2}",secS:"2"},
  {x:"\\frac{5\\pi}{6}",xv:5*Math.PI/6,sv:0.5,cv:-Math.sqrt(3)/2,sS:"\\frac{1}{2}",cS:"-\\frac{\\sqrt{3}}{2}",secS:"\\frac{4}{3}"}
];
var U6TL=[
  {f:"\\cos x",fn:"cos",px:"\\frac{\\pi}{2}",pxv:Math.PI/2,py:0,slope:-1,key:"\\( y = -x + \\frac{\\pi}{2} \\)",d:["\\( y = x - \\frac{\\pi}{2} \\)","\\( y = -x - \\frac{\\pi}{2} \\)","\\( y = x + \\frac{\\pi}{2} \\)"],dp:"f'(x) = -\\sin x",dv:"-\\sin \\frac{\\pi}{2} = -1"},
  {f:"\\sin x",fn:"sin",px:"0",pxv:0,py:0,slope:1,key:"\\( y = x \\)",d:["\\( y = -x \\)","\\( y = x + 1 \\)","\\( y = 1 \\)"],dp:"f'(x) = \\cos x",dv:"\\cos 0 = 1"},
  {f:"\\sin x",fn:"sin",px:"\\pi",pxv:Math.PI,py:0,slope:-1,key:"\\( y = -x + \\pi \\)",d:["\\( y = x - \\pi \\)","\\( y = -x - \\pi \\)","\\( y = -x + 2\\pi \\)"],dp:"f'(x) = \\cos x",dv:"\\cos \\pi = -1"},
  {f:"\\tan x",fn:"tan",px:"\\frac{\\pi}{4}",pxv:Math.PI/4,py:1,slope:2,key:"\\( y = 2x + 1 - \\frac{\\pi}{2} \\)",d:["\\( y = 2x + 1 + \\frac{\\pi}{2} \\)","\\( y = 2x - 1 - \\frac{\\pi}{2} \\)","\\( y = x + 1 - \\frac{\\pi}{4} \\)"],dp:"f'(x) = \\sec^2 x",dv:"\\sec^2 \\frac{\\pi}{4} = 2"}
];

E("u6-tangent-trig",6,["3.37"],2,"gen",function(){
  if(Math.random()<0.35){
    var r=pick(U6TL);
    var prompt="Which line is tangent to the graph of \\( f(x) = "+r.f+" \\) at \\( x = "+r.px+" \\)?";
    var sol="The point of tangency is \\( \\left( "+r.px+", "+r.py+" \\right) \\) and \\( "+r.dp+" \\) gives the slope \\( "+r.dv+" \\). Point-slope form: \\[ \\begin{aligned} y - "+r.py+" &= "+r.slope+" \\left( x - "+r.px+" \\right) \\end{aligned} \\] which simplifies to the line <b>"+r.key+"</b>.";
    return mcq(prompt, r.key, r.d.slice(), sol, {mode:1, fn:r.fn, a:1, x0:r.pxv, slope:r.slope});
  }
  var fn=pick(["sin","cos","tan"]), a, ang, slope, fstr, sol;
  if(fn==="tan"){
    a=pick([1,2]); ang=U6SA[ri(0,3)]; slope=a/(ang.cv*ang.cv);
    fstr=(a===1?"":a)+"\\tan x";
    sol="Differentiate: \\( f'(x) = "+(a===1?"":a)+"\\sec^2 x \\). At \\( x = "+ang.x+" \\), \\( \\sec^2 \\left( "+ang.x+" \\right) = "+ang.secS+" \\), so the slope is \\( "+(a===1?"":a+" \\times "+ang.secS+" = ")+fmt(slope,3)+" \\). The slope of the tangent line is <b>"+fmt(slope,3)+"</b>.";
  } else {
    a=ri(1,4); ang=pick(U6SA); slope=fn==="sin"?a*ang.cv:-a*ang.sv;
    fstr=(a===1?"":a)+"\\"+fn+" x";
    var base=fn==="sin"?ang.cS:(ang.sv===0?"0":"-"+ang.sS);
    sol="Differentiate: \\( f'(x) = "+(a===1?"":a)+(fn==="sin"?"\\cos x":"-\\sin x")+" \\). At \\( x = "+ang.x+" \\) this is \\( "+(a===1?"":""+a+" \\times ")+"\\left( "+base+" \\right) = "+fmt(slope,3)+" \\). The slope of the tangent line is <b>"+fmt(slope,3)+"</b>.";
  }
  var prompt="What is the slope of the tangent line to the graph of \\( f(x) = "+fstr+" \\) at \\( x = "+ang.x+" \\)?";
  return numq(prompt, slope, 0.011, sol, {mode:0, fn:fn, a:a, x0:ang.xv});
});

E("u6-invderiv-derive",6,["3.38"],1,"var",varset([
  function(){return mcq("To derive the derivative of \\( \\arcsin x \\), set \\( y = \\arcsin x \\), so that \\( \\sin y = x \\). Differentiating both sides with respect to \\( x \\) gives",
    "\\( \\cos y \\, \\frac{dy}{dx} = 1 \\)",
    ["\\( \\sin y \\, \\frac{dy}{dx} = 1 \\)","\\( \\cos y \\, \\frac{dy}{dx} = 0 \\)","\\( -\\sin y \\, \\frac{dy}{dx} = 1 \\)"],
    "Implicit differentiation treats \\( y \\) as a function of \\( x \\): the derivative of \\( \\sin y \\) is \\( \\cos y \\) times \\( \\frac{dy}{dx} \\) by the chain rule, and the derivative of \\( x \\) is \\( 1 \\). Differentiating gives <b>\\( \\cos y \\, \\frac{dy}{dx} = 1 \\)</b>.",{});},
  function(){return mcq("Continuing the derivation, \\( \\cos y = \\sqrt{1 - \\sin^2 y} = \\sqrt{1 - x^2} \\), with the positive root because \\( y \\) lies in the range of \\( \\arcsin \\). The derivative of \\( \\arcsin x \\) is",
    "\\( \\frac{1}{\\sqrt{1 - x^2}} \\)",
    ["\\( -\\frac{1}{\\sqrt{1 - x^2}} \\)","\\( \\frac{1}{\\sqrt{1 + x^2}} \\)","\\( \\sqrt{1 - x^2} \\)"],
    "From \\( \\cos y \\, \\frac{dy}{dx} = 1 \\), divide by \\( \\cos y = \\sqrt{1 - x^2} \\). The positive root is the right one on the range of \\( \\arcsin \\), where cosine is nonnegative. The derivative is <b>\\( \\frac{1}{\\sqrt{1 - x^2}} \\)</b>.",{});},
  function(){return mcq("To derive the derivative of \\( \\arctan x \\), set \\( y = \\arctan x \\), so \\( \\tan y = x \\). Implicit differentiation gives \\( \\sec^2 y \\, \\frac{dy}{dx} = 1 \\), and \\( \\sec^2 y \\) can be rewritten, using \\( \\tan y = x \\), as",
    "\\( 1 + x^2 \\)",
    ["\\( 1 - x^2 \\)","\\( \\sqrt{1 + x^2} \\)","\\( \\frac{1}{1 + x^2} \\)"],
    "The identity \\( \\sec^2 y = 1 + \\tan^2 y \\) with \\( \\tan y = x \\) gives \\( \\sec^2 y = 1 + x^2 \\), which is what produces the denominator of the final derivative. The rewrite is <b>\\( 1 + x^2 \\)</b>.",{});},
  function(){return mcq("The derivative of \\( \\arccos x \\) is the negative of the derivative of \\( \\arcsin x \\). The reason is that",
    "\\( \\arccos x = \\frac{\\pi}{2} - \\arcsin x \\), and the derivative of the constant \\( \\frac{\\pi}{2} \\) is \\( 0 \\)",
    ["\\( \\arccos x = \\frac{\\pi}{2} + \\arcsin x \\), and the derivative of the constant \\( \\frac{\\pi}{2} \\) is \\( 0 \\)",
     "\\( \\arccos x = \\pi - \\arcsin x \\), and the derivative of the constant \\( \\pi \\) is \\( 0 \\)",
     "\\( \\arccos x = -\\arcsin x \\), and differentiating a negative gives the negative"],
    "The two inverse functions are complementary: \\( \\arcsin x + \\arccos x = \\frac{\\pi}{2} \\) for every \\( x \\) in the domain. Differentiating \\( \\arccos x = \\frac{\\pi}{2} - \\arcsin x \\) then gives the negative of the arcsine derivative. The reason is that <b>\\( \\arccos x = \\frac{\\pi}{2} - \\arcsin x \\), and the derivative of the constant \\( \\frac{\\pi}{2} \\) is \\( 0 \\)</b>.",{});},
  function(){return mcq("By the inverse function rule, the derivative of an inverse function at a point is the reciprocal of the derivative of the original function at the corresponding point. Applied to \\( \\arcsin \\), this rule says \\( \\frac{d}{dx} \\arcsin x \\) equals",
    "\\( \\frac{1}{\\cos(\\arcsin x)} \\)",
    ["\\( \\frac{1}{\\sin(\\arcsin x)} \\)","\\( \\cos(\\arcsin x) \\)","\\( \\frac{1}{\\arccos x} \\)"],
    "The original function behind \\( \\arcsin \\) is sine, whose derivative is cosine. The rule evaluates that derivative at the corresponding point, which is \\( \\arcsin x \\) itself, and takes the reciprocal. The derivative equals <b>\\( \\frac{1}{\\cos(\\arcsin x)} \\)</b>.",{});}
]));

E("u6-invderiv",6,["3.39"],2,"gen",function(){
  var mode=ri(0,9), chkX=0.9, chkVal, prompt, key, ds, sol, prm={mode:mode};
  if(mode===0){
    var b=ri(2,7); chkX=0.1; prm.b=b;
    chkVal=b/Math.sqrt(1-b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arcsin("+b+"x) \\).";
    key="\\( \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( \\frac{"+b+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( -\\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)"];
    sol="The derivative of \\( \\arcsin u \\) is \\( \\frac{1}{\\sqrt{1 - u^2}} \\), and the chain rule multiplies by the derivative of \\( "+b+"x \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+b+"}{\\sqrt{1 - ("+b+"x)^2}} = \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===1){
    var b=ri(2,7); chkX=0.1; prm.b=b;
    chkVal=-b/Math.sqrt(1-b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arccos("+b+"x) \\).";
    key="\\( -\\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)";
    ds=["\\( \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( -\\frac{1}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( -\\frac{"+b+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)"];
    sol="The derivative of \\( \\arccos u \\) is \\( -\\frac{1}{\\sqrt{1 - u^2}} \\), and the chain rule multiplies by the derivative of \\( "+b+"x \\): \\[ \\begin{aligned} f'(x) &= -\\frac{"+b+"}{\\sqrt{1 - ("+b+"x)^2}} = -\\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===2){
    var b=ri(2,7); prm.b=b;
    chkVal=b/(1+b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arctan("+b+"x) \\).";
    key="\\( \\frac{"+b+"}{1 + "+(b*b)+"x^2} \\)";
    ds=["\\( \\frac{1}{1 + "+(b*b)+"x^2} \\)","\\( \\frac{"+b+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( \\frac{"+b+"}{1 - "+(b*b)+"x^2} \\)"];
    sol="The derivative of \\( \\arctan u \\) is \\( \\frac{1}{1 + u^2} \\), and the chain rule multiplies by the derivative of \\( "+b+"x \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+b+"}{1 + ("+b+"x)^2} = \\frac{"+b+"}{1 + "+(b*b)+"x^2} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===3){
    var b=ri(2,7); prm.b=b;
    chkVal=b/(chkX*chkX+b*b);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arctan \\left( \\frac{x}{"+b+"} \\right) \\).";
    key="\\( \\frac{"+b+"}{x^2 + "+(b*b)+"} \\)";
    ds=["\\( \\frac{1}{x^2 + "+(b*b)+"} \\)","\\( \\frac{"+b+"}{\\sqrt{x^2 + "+(b*b)+"}} \\)","\\( \\frac{"+b+"}{x^2 - "+(b*b)+"} \\)"];
    sol="With \\( u = \\frac{x}{"+b+"} \\), the chain rule gives \\[ \\begin{aligned} f'(x) &= \\frac{1}{1 + \\left( \\frac{x}{"+b+"} \\right)^2} \\cdot \\frac{1}{"+b+"} = \\frac{"+b+"}{x^2 + "+(b*b)+"} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===4){
    var b=ri(2,7); prm.b=b;
    chkVal=1/Math.sqrt(b*b-chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arcsin \\left( \\frac{x}{"+b+"} \\right) \\).";
    key="\\( \\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{"+(b*b)+" + x^2}} \\)","\\( \\frac{"+b+"}{\\sqrt{"+(b*b)+" - x^2}} \\)","\\( -\\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)"];
    sol="With \\( u = \\frac{x}{"+b+"} \\), the chain rule gives \\[ \\begin{aligned} f'(x) &= \\frac{1}{\\sqrt{1 - \\left( \\frac{x}{"+b+"} \\right)^2}} \\cdot \\frac{1}{"+b+"} = \\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===5){
    var b=ri(2,7); prm.b=b;
    chkVal=-1/Math.sqrt(b*b-chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arccos \\left( \\frac{x}{"+b+"} \\right) \\).";
    key="\\( -\\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)","\\( -\\frac{1}{\\sqrt{"+(b*b)+" + x^2}} \\)","\\( -\\frac{"+b+"}{\\sqrt{"+(b*b)+" - x^2}} \\)"];
    sol="With \\( u = \\frac{x}{"+b+"} \\), the chain rule gives \\[ \\begin{aligned} f'(x) &= -\\frac{1}{\\sqrt{1 - \\left( \\frac{x}{"+b+"} \\right)^2}} \\cdot \\frac{1}{"+b+"} = -\\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===6){
    var n=pick([2,3]); prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)/(1+Math.pow(chkX,2*n));
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arctan \\left( x^"+n+" \\right) \\).";
    key="\\( \\frac{"+n+u6powS(n-1)+"}{1 + x^"+(2*n)+"} \\)";
    ds=["\\( \\frac{1}{1 + x^"+(2*n)+"} \\)","\\( \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 + x^"+(2*n)+"}} \\)","\\( \\frac{"+n+u6powS(n-1)+"}{1 - x^"+(2*n)+"} \\)"];
    sol="The derivative of \\( \\arctan u \\) is \\( \\frac{1}{1 + u^2} \\), and the chain rule multiplies by the derivative of \\( x^"+n+" \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+n+u6powS(n-1)+"}{1 + \\left( x^"+n+" \\right)^2} = \\frac{"+n+u6powS(n-1)+"}{1 + x^"+(2*n)+"} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===7){
    var n=pick([2,3]); chkX=0.6; prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)/Math.sqrt(1-Math.pow(chkX,2*n));
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arcsin \\left( x^"+n+" \\right) \\).";
    key="\\( \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - x^"+(2*n)+"}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{1 - x^"+(2*n)+"}} \\)","\\( \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 + x^"+(2*n)+"}} \\)","\\( -\\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - x^"+(2*n)+"}} \\)"];
    sol="The derivative of \\( \\arcsin u \\) is \\( \\frac{1}{\\sqrt{1 - u^2}} \\), and the chain rule multiplies by the derivative of \\( x^"+n+" \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - \\left( x^"+n+" \\right)^2}} = \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - x^"+(2*n)+"}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===8){
    var a=ri(2,4), b=ri(2,5); prm.a=a; prm.b=b;
    chkVal=a*b/(1+b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\arctan("+b+"x) \\).";
    key="\\( \\frac{"+(a*b)+"}{1 + "+(b*b)+"x^2} \\)";
    ds=["\\( \\frac{"+b+"}{1 + "+(b*b)+"x^2} \\)","\\( \\frac{"+(a*b)+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( \\frac{"+(a*b)+"}{1 - "+(b*b)+"x^2} \\)"];
    sol="The constant multiple \\( "+a+" \\) stays in front, and the chain rule supplies the factor \\( "+b+" \\) from the inside: \\[ \\begin{aligned} f'(x) &= "+a+" \\times \\frac{"+b+"}{1 + ("+b+"x)^2} = \\frac{"+(a*b)+"}{1 + "+(b*b)+"x^2} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else {
    var a=ri(2,4), b=ri(2,5); chkX=0.1; prm.a=a; prm.b=b;
    chkVal=a*b/Math.sqrt(1-b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\arcsin("+b+"x) \\).";
    key="\\( \\frac{"+(a*b)+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)";
    ds=["\\( \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( \\frac{"+(a*b)+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( -\\frac{"+(a*b)+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)"];
    sol="The constant multiple \\( "+a+" \\) stays in front, and the chain rule supplies the factor \\( "+b+" \\) from the inside: \\[ \\begin{aligned} f'(x) &= "+a+" \\times \\frac{"+b+"}{\\sqrt{1 - ("+b+"x)^2}} = \\frac{"+(a*b)+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  }
  prm.chkX=chkX; prm.chkVal=chkVal;
  return mcq(prompt, key, ds, sol, prm);
});

var U6AB=[[3,4],[4,3],[6,8],[8,6],[5,12],[12,5],[9,12],[12,9],[8,15],[15,8],[7,24],[24,7],[20,21],[21,20],[12,16],[16,12]];

// Level 3 audit Nov 29, 2026: retagged 3 to 2. The extrema of a sin x + b cos x come from the standard procedure (derivative, critical point, evaluate) and the value is always the amplitude at an interior point; a rehearsed chain, however many steps.
E("u6-extrema-trig",6,["3.37"],2,"gen",function(){
  var pr=pick(U6AB), a=pr[0], b=pr[1], R=Math.sqrt(a*a+b*b), sgn=Math.random()<0.5?1:-1, mode=ri(0,3);
  var fstr=a+" \\sin x "+(sgn>0?"+ ":"- ")+b+" \\cos x";
  var dstr=sgn>0 ? a+" \\cos x - "+b+" \\sin x" : a+" \\cos x + "+b+" \\sin x";
  var prm={a:a, b:b, sgn:sgn, mode:mode, R:R};
  if(mode===3){
    var key="The maximum value is \\( "+R+" \\), attained at a critical point inside the interval";
    var prompt="Let \\( f(x) = "+fstr+" \\) on the interval \\( [0, 2\\pi] \\). Which statement about its maximum is correct?";
    var sol="The derivative \\( f'(x) = "+dstr+" \\) vanishes at points where the function reaches \\( \\sqrt{"+a+"^2 + "+b+"^2} = "+R+" \\); the endpoint values are \\( f(0) = "+(sgn>0?b:-b)+" \\) and \\( f(2\\pi) = "+(sgn>0?b:-b)+" \\), both smaller. A sum of a sine and a cosine reaches its peak once per period, at a critical point strictly inside the interval. The correct statement is: <b>"+key+"</b>.";
    return mcq(prompt, key, ["The maximum value is \\( "+R+" \\), attained at an endpoint of the interval","The maximum value is \\( "+(a+b)+" \\), attained at a critical point inside the interval","The maximum value is \\( "+R+" \\), attained at two critical points in the interval"], sol, prm);
  }
  var wantMax=mode!==1, ivl=mode===2?"[0, \\pi]":"[0, 2\\pi]", ans=wantMax?R:-R;
  var prompt="Find the "+(wantMax?"maximum":"minimum")+" value of \\( f(x) = "+fstr+" \\) on the interval \\( "+ivl+" \\).";
  var pt=sgn>0
    ? (wantMax?"the first-quadrant critical point, where \\( \\sin x = "+u6fr(a,R)+" \\) and \\( \\cos x = "+u6fr(b,R)+" \\)":"the third-quadrant critical point, where \\( \\sin x = -"+u6fr(a,R)+" \\) and \\( \\cos x = -"+u6fr(b,R)+" \\)")
    : (wantMax?"the second-quadrant critical point, where \\( \\sin x = "+u6fr(a,R)+" \\) and \\( \\cos x = -"+u6fr(b,R)+" \\)":"the fourth-quadrant critical point, where \\( \\sin x = -"+u6fr(a,R)+" \\) and \\( \\cos x = "+u6fr(b,R)+" \\)");
  var sol="Differentiate and locate the critical points: \\[ \\begin{aligned} f'(x) &= "+dstr+" \\end{aligned} \\] The extreme value on the interval occurs at "+pt+". Substituting those sine and cosine values gives \\( f = "+(wantMax?R:-R)+" \\), and the endpoint values, \\( "+(sgn>0?b:-b)+" \\) and \\( "+(mode===2?(sgn>0?-b:b):(sgn>0?b:-b))+" \\), do not beat it. The "+(wantMax?"maximum":"minimum")+" value is <b>"+ans+"</b>.";
  return numq(prompt, ans, 0.011, sol, prm);
});

var U6SK=[
  {pre:"A camera is mounted at ground level ", mid:" from a straight road and tracks a car travelling along the road. Let \\( \\theta \\) be the angle between the camera's line of sight and the perpendicular from the camera to the road, and let \\( x \\) be the distance from the car to the point of the road closest to the camera.", thing:"car", pairs:[[30,40],[40,30],[60,80],[80,60]]},
  {pre:"A searchlight is placed ", mid:" from a straight running track and shines on a runner moving along the track. Let \\( \\theta \\) be the angle between the beam and the perpendicular from the searchlight to the track, and let \\( x \\) be the distance from the runner to the point of the track closest to the searchlight.", thing:"runner", pairs:[[15,20],[20,15],[9,12],[12,9]]},
  {pre:"An observer on a dock is ", mid:" from the straight path of a boat travelling parallel to the shore and watches the boat through binoculars. Let \\( \\theta \\) be the angle between the observer's line of sight and the perpendicular from the dock to the boat's path, and let \\( x \\) be the distance from the boat to the point of its path closest to the dock.", thing:"boat", pairs:[[30,40],[45,60],[60,45],[36,48]]}
];

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Same related-rates template as u5-rr-tracking, with the angle as the unknown rate.
E("u6-angle-rate",6,["3.40"],2,"gen",function(){
  var sk=pick(U6SK), pr=pick(sk.pairs), d=pr[0], x=pr[1], den=d*d+x*x, v=0, tries=0;
  do { v=ri(2,12); tries++; } while(((d*v*1000)%den)!==0 && tries<200);
  var rate=d*v/den, mode=ri(0,1);
  var head=sk.pre+"\\( "+d+" \\) m"+sk.mid;
  var block="\\[ \\begin{aligned} \\tan \\theta &= \\frac{x}{"+d+"} \\\\ \\sec^2 \\theta \\, \\frac{d\\theta}{dt} &= \\frac{1}{"+d+"} \\frac{dx}{dt} \\\\ \\frac{d\\theta}{dt} &= \\frac{"+d+"}{"+den+"} \\frac{dx}{dt} \\end{aligned} \\]";
  if(mode===0){
    var prompt=head+" At the instant when \\( x = "+x+" \\) m, the "+sk.thing+" is moving at \\( "+v+" \\) m/s. At what rate is \\( \\theta \\) changing at that instant, in radians per second?";
    var sol="The angle is tied to the position by an inverse trigonometric relation, \\( \\theta = \\arctan \\frac{x}{"+d+"} \\). Differentiating with respect to time: "+block+" Substituting \\( \\frac{dx}{dt} = "+v+" \\) gives \\( \\frac{d\\theta}{dt} = \\frac{"+d+" \\times "+v+"}{"+den+"} = "+fmt(rate,3)+" \\). The angle is changing at <b>"+fmt(rate,3)+" radians per second</b>.";
    return numq(prompt, rate, 0.011, sol, {d:d, x:x, v:v, mode:mode});
  }
  var prompt=head+" At the instant when \\( x = "+x+" \\) m, the angle \\( \\theta \\) is changing at \\( "+fmt(rate,3)+" \\) radians per second. How fast is the "+sk.thing+" moving at that instant, in metres per second?";
  var sol="The angle is tied to the position by \\( \\theta = \\arctan \\frac{x}{"+d+"} \\). Differentiating with respect to time: "+block+" Solving for the speed with \\( \\frac{d\\theta}{dt} = "+fmt(rate,3)+" \\): \\( \\frac{dx}{dt} = \\frac{"+den+"}{"+d+"} \\times "+fmt(rate,3)+" = "+v+" \\). The "+sk.thing+" is moving at <b>"+v+" metres per second</b>.";
  return numq(prompt, v, 0.011, sol, {d:d, x:x, v:v, mode:mode});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Each mode inverts a single standard-limit fact (sin kx over mx, or 1 - cos kx over x squared) in one step; the parameter falls out of the memorized ratio.
E("u6-limit-param",6,["2.20"],2,"gen",function(){
  var mode=ri(0,3), prompt, sol, key, ds, prm={mode:mode};
  function opts(ansV, cands){
    var seen={}, out=[];
    function push(v, str){ if(Math.abs(v-ansV)<1e-9 || seen[v]) return; seen[v]=1; out.push("\\( "+str+" \\)"); }
    for(var i=0;i<cands.length && out.length<3;i++) push(cands[i][0], cands[i][1]);
    return out;
  }
  if(mode===0){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; prm.k=k; prm.m=m; prm.ans=k/m;
    prompt="The function \\( f(x) = \\frac{\\sin "+k+"x}{"+m+"x} \\) for \\( x \\neq 0 \\) is made continuous at \\( x = 0 \\) by defining \\( f(0) = L \\). What is \\( L \\)?";
    sol="Continuity at \\( x = 0 \\) requires the defined value to equal the limit: \\[ \\begin{aligned} L &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+m+"x} = "+u6fr(k,m)+" \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+k+"x} \\\\ &= "+u6fr(k,m)+" = "+fmt(k/m,3)+" \\end{aligned} \\] So \\( L = \\) <b>"+fmt(k/m,3)+"</b>.";
    key="\\( "+u6fr(k,m)+" \\)";
    ds=opts(k/m, [[m/k, u6fr(m,k)], [(k+m)/m, u6fr(k+m,m)], [k/(2*m), u6fr(k,2*m)]]);
  } else if(mode===1){
    var b=ri(2,5), L=ri(2,4), a=b*L; prm.b=b; prm.a=a; prm.L=L; prm.ans=a;
    prompt="Find the value of \\( a \\) such that \\( \\lim_{x \\to 0} \\frac{\\sin(ax)}{"+b+"x} = "+L+" \\).";
    sol="The standard limit gives \\( \\lim_{x \\to 0} \\frac{\\sin(ax)}{"+b+"x} = \\frac{a}{"+b+"} \\). Setting this equal to \\( "+L+" \\) gives \\( a = "+b+" \\times "+L+" = "+a+" \\). The value is <b>"+a+"</b>.";
    key="\\( "+a+" \\)";
    ds=opts(a, [[L,""+L],[b,""+b],[a-b,""+(a-b)],[a+L,""+(a+L)],[a+1,""+(a+1)],[a-1,""+(a-1)],[a+2,""+(a+2)]]);
  } else if(mode===2){
    var rows=[[1,"0.5"],[2,"2"],[3,"4.5"],[4,"8"],[5,"12.5"]], rw=pick(rows), k=rw[0]; prm.k=k; prm.c=k*k/2; prm.ans=k;
    prompt="Find the positive value of \\( k \\) such that \\( \\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = "+rw[1]+" \\).";
    sol="The standard limits give \\( \\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k^2}{2} \\). Setting \\( \\frac{k^2}{2} = "+rw[1]+" \\) gives \\( k^2 = "+(k*k)+" \\), and the positive value is \\( k = "+k+" \\). The value is <b>"+k+"</b>.";
    key="\\( "+k+" \\)";
    ds=opts(k, [[k*k/2, rw[1]],[2*k, rw[1].indexOf(".")>=0 ? (2*k).toFixed(1) : ""+(2*k)],[k+1,""+(k+1)],[k+2,""+(k+2)],[k-1,""+(k-1)]]);
  } else {
    var b=ri(1,6), c=ri(b+2,b+8), a=c-b; prm.b=b; prm.a=a; prm.c=c; prm.ans=a;
    prompt="Find the value of \\( a \\) such that \\( \\lim_{x \\to 0} \\frac{\\sin(ax) + "+b+"x}{x} = "+c+" \\).";
    sol="Split the quotient and use the standard limit: \\( \\lim_{x \\to 0} \\frac{\\sin(ax) + "+b+"x}{x} = a + "+b+" \\). Setting this equal to \\( "+c+" \\) gives \\( a = "+c+" - "+b+" = "+a+" \\). The value is <b>"+a+"</b>.";
    key="\\( "+a+" \\)";
    ds=opts(a, [[c,""+c],[b,""+b],[a+1,""+(a+1)],[a-1,""+(a-1)],[a+2,""+(a+2)]]);
  }
  return mcq(prompt, key, ds, sol, prm);
});

/* Bimodal build additions (Nov 19, 2026): one written-form entry for Unit 6 on indicators 3.36 and 3.37, which each carry only one written entry, evaluating a trigonometric derivative at a special angle. SME-flagged for the specialist pass. */
E("u6-wcr-tangent-slope-tan",6,["3.36","3.37"],2,"gen",function(){
  var c=ri(2,5), a=ri(2,6), d=0;
  do{d=ri(-6,6);}while(d===0);
  var th=pick([{s:"0",sec:1},{s:"\\frac{\\pi}{4}",sec:2},{s:"\\frac{\\pi}{3}",sec:4}]);
  var x0=(th.sec===1?"0":(th.sec===2?"\\frac{\\pi}{"+(4*a)+"}":"\\frac{\\pi}{"+(3*a)+"}"));
  var ans=c*a*th.sec+d;
  var dTerm=(d>0?"+ "+d:"- "+(-d));
  var fS=c+" \\tan "+a+"x "+(d>0?"+ "+d+"x":"- "+(-d)+"x");
  var sol="Differentiate term by term. The derivative of \\(\\tan "+a+"x\\) is \\("+a+" \\sec^2 "+a+"x\\) by the chain rule, and the derivative of the linear term is its coefficient: \\[ \\begin{aligned} f'(x) &= "+(c*a)+" \\sec^2 "+a+"x "+dTerm+" \\\\ f'\\left("+x0+"\\right) &= "+(c*a)+" \\sec^2\\left("+th.s+"\\right) "+dTerm+" \\\\ &= "+(c*a)+" \\times "+th.sec+" "+dTerm+" = "+ans+" \\end{aligned} \\] The value is <b>"+ans+"</b>.";
  return numq("Let \\(f(x) = "+fS+"\\). Find \\(f'\\left("+x0+"\\right)\\).",ans,0.011,sol,{c:c,a:a,d:d,sec:th.sec});
});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key. Entries carry the
   cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them. */
// CRMARKS: cpt-s-proof-sine-derivative=3
E("cpt-c-limit-trig",6,["2.20"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to 0} \\frac{x \\sin(6x)}{\\tan^2(3x)}\\)",
    "\\(\\frac{2}{3}\\)",
    ["\\(1\\)","\\(2\\)","\\(\\text{does not exist}\\)"],
    "Rewrite the expression using the standard limits \\(\\lim_{t \\to 0} \\frac{\\sin t}{t} = 1\\) and \\(\\lim_{t \\to 0} \\frac{\\tan t}{t} = 1\\): \\[ \\frac{x \\sin(6x)}{\\tan^2(3x)} = \\frac{\\sin(6x)}{6x} \\cdot \\frac{2}{3} \\cdot \\left(\\frac{3x}{\\tan(3x)}\\right)^2 \\] Each factor approaches \\(1\\), \\(\\frac{2}{3}\\) and \\(1\\) respectively, so the limit is <b>\\(\\frac{2}{3}\\)</b>.",
    {src:"CPT-C Q1C"});}
]));
E("cpt-s-limit-trig",6,["2.20"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{\\theta \\to 0} \\frac{\\theta \\sin(8\\theta)}{\\tan^2(4\\theta)}\\)",
    "\\(\\frac{1}{2}\\)",
    ["\\(1\\)","\\(2\\)","\\(4\\)"],
    "Rewrite the expression using the standard limits \\(\\lim_{t \\to 0} \\frac{\\sin t}{t} = 1\\) and \\(\\lim_{t \\to 0} \\frac{\\tan t}{t} = 1\\): \\[ \\frac{\\theta \\sin(8\\theta)}{\\tan^2(4\\theta)} = \\frac{\\sin(8\\theta)}{8\\theta} \\cdot \\frac{1}{2} \\cdot \\left(\\frac{4\\theta}{\\tan(4\\theta)}\\right)^2 \\] Each factor approaches \\(1\\), \\(\\frac{1}{2}\\) and \\(1\\) respectively, so the limit is <b>\\(\\frac{1}{2}\\)</b>.",
    {src:"CPT-S P4"});}
]));
E("cpt-c-deriv-chain-trig-exp",6,["3.36"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\sin^5(e^{2x})\\)",
    "\\(10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)",
    ["\\(5e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)","\\(-10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)","\\(10 \\sin^4(e^{2x}) \\cos(e^{2x})\\)"],
    "Apply the chain rule three times: the power, then the sine, then the exponential. \\[ y' = 5\\sin^4(e^{2x}) \\cdot \\cos(e^{2x}) \\cdot e^{2x} \\cdot 2 = 10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x}) \\] The derivative is <b>\\(10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)</b>.",
    {src:"CPT-C Q2C"});}
]));
E("cpt-s-deriv-chain-trig-exp",6,["3.36"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\cos^6(e^{4x})\\)",
    "\\(-24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)",
    ["\\(24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)","\\(-6e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)","\\(-24 \\cos^5(e^{4x}) \\sin(e^{4x})\\)"],
    "Apply the chain rule three times: the power, then the cosine, then the exponential. \\[ y' = 6\\cos^5(e^{4x}) \\cdot \\left(-\\sin(e^{4x})\\right) \\cdot e^{4x} \\cdot 4 = -24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x}) \\] The derivative is <b>\\(-24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)</b>.",
    {src:"CPT-S P7"});}
]));
E("cpt-s-proof-sine-derivative",6,["3.35"],2,"var",varset([
  function(){return textq("Use the definition of the derivative and the trigonometric identity \\(\\sin(u + v) = \\sin u \\cos v + \\cos u \\sin v\\) to prove that \\(\\frac{d}{dx}[\\sin x] = \\cos x\\). (3 marks)",
    ["cos x"],
    "By the definition of the derivative, \\[ f'(x) = \\lim_{h \\to 0} \\frac{\\sin(x + h) - \\sin x}{h} \\] Expand \\(\\sin(x + h)\\) with the addition identity (1 mark): \\[ f'(x) = \\lim_{h \\to 0} \\frac{\\sin x \\cos h + \\cos x \\sin h - \\sin x}{h} = \\lim_{h \\to 0} \\left[\\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h}\\right] \\] (1 mark). Now apply the two standard trigonometric limits, \\(\\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = 0\\) and \\(\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1\\) (1 mark): \\[ f'(x) = \\sin x \\cdot 0 + \\cos x \\cdot 1 = \\cos x \\] The derivative is <b>\\(\\cos x\\)</b>.",
    {src:"CPT-S P21"});}
]));
/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-limit-trig","cpt-s-limit-trig","cpt-c-deriv-chain-trig-exp","cpt-s-deriv-chain-trig-exp","cpt-s-proof-sine-derivative"].indexOf(e.id)>=0)e.cpt=true;});

/* ----- bank-u7.js ----- */
// Math 3208 Unit 7 Calculus of Exponential, Logarithmic, and Hyperbolic Trigonometric Functions question bank
// CRMARKS: u7-exponential-limit=1
// CRMARKS: u7-deriv-exponential=2
// CRMARKS: u7-deriv-log=2
// CRMARKS: u7-growth-decay=2
// CRMARKS: u7-hyperbolic-values=2
// CRMARKS: u7-interpret-derivative=2
// CRMARKS: u7-hyperbolic-solve=3
// CRMARKS: u7-wcr-hyperbolic-derivative-point=5
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-exp-log-features=2
// CRMARKS: u7-derivation-next-step=2
// CRMARKS: u7-add-hyperbolic-definition=2
// BIMODAL: u7-interpret-derivative=b
// BIMODAL: u7-hyperbolic-values=a
// BIMODAL: u7-hyperbolic-solve=a
// BIMODAL: u7-growth-decay=a
// BIMODAL: u7-deriv-log=b
// BIMODAL: u7-deriv-exponential=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-exp-log-features=b
// BIMODAL: u7-derivation-next-step=b
// BIMODAL: u7-add-hyperbolic-definition=b
/* ================= Unit 7: Calculus of Exponential, Logarithmic, and Hyperbolic Trigonometric Functions (MA3208.1.11, 2.21, 3.41 to 3.48) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 7 (Calculus of Exponential, Logarithmic, and
   Hyperbolic Trigonometric Functions), tranche 2 entries.
   Format per brief-common.md. FR(n, d) from the bank source returns the raw
   \frac fragment and is used only inside math delimiters. */

function u7gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u7fracR(n,d){if(d<0){n=-n;d=-d;}var g=u7gcd(n,d);n/=g;d/=g;if(d===1)return ""+n;return (n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";}
function u7lin(a,b){var s=(a===1?"x":a===-1?"-x":a+"x");if(b>0)s+=" + "+b;else if(b<0)s+=" - "+(-b);return s;}
function u7poly(terms){var out="";for(var i=0;i<terms.length;i++){var c=terms[i][0],p=terms[i][1];if(c===0)continue;var mag;if(p===0)mag=""+Math.abs(c);else mag=(Math.abs(c)===1?"":Math.abs(c))+"x"+(p>1?"^"+p:"");if(out==="")out=(c<0?"-":"")+mag;else out+=(c<0?" - ":" + ")+mag;}return out===""?"0":out;}

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u7-interpret-derivative=interpretation of a derivative value as an instantaneous rate; the taught meaning
// LEVELBASIS: u7-hyperbolic-solve=one hyperbolic identity applied per deal; the taught routine
E("u7-exp-log-features",7,["1.11"],1,"var",varset([
  function(){return mcq("Which statement describes the graph of \\( y = e^x \\)?",
    "It increases on its whole domain, passes through \\( (0, 1) \\), and approaches the \\( x \\)-axis as a horizontal asymptote",
    ["It increases on its whole domain, passes through \\( (1, 0) \\), and approaches the \\( x \\)-axis as a horizontal asymptote",
     "It decreases on its whole domain, passes through \\( (0, 1) \\), and approaches the \\( x \\)-axis as a horizontal asymptote",
     "It increases on its whole domain, passes through \\( (0, 1) \\), and approaches the \\( y \\)-axis as a vertical asymptote"],
    "The graph of \\( y = e^x \\) is defined for every real \\( x \\). Its values are always positive, it passes through \\( (0, 1) \\) because \\( e^0 = 1 \\), it rises throughout its domain, and on the left it settles toward the \\( x \\)-axis without ever reaching it. The correct description is the one naming <b>an increasing graph through \\( (0, 1) \\) with the \\( x \\)-axis as a horizontal asymptote</b>.",{});},
  function(){return mcq("Which statement describes the graph of \\( y = \\ln x \\)?",
    "It is defined only for \\( x > 0 \\), passes through \\( (1, 0) \\), and approaches the \\( y \\)-axis as a vertical asymptote",
    ["It is defined for every real \\( x \\), passes through \\( (1, 0) \\), and approaches the \\( y \\)-axis as a vertical asymptote",
     "It is defined only for \\( x > 0 \\), passes through \\( (0, 1) \\), and approaches the \\( y \\)-axis as a vertical asymptote",
     "It is defined only for \\( x > 0 \\), passes through \\( (1, 0) \\), and approaches the \\( x \\)-axis as a horizontal asymptote"],
    "The logarithm accepts only positive inputs, so the domain of \\( y = \\ln x \\) is \\( x > 0 \\). Since \\( \\ln 1 = 0 \\), the graph passes through \\( (1, 0) \\), and as \\( x \\) shrinks toward 0 the values fall without bound, making the \\( y \\)-axis a vertical asymptote. The correct description is the one naming <b>a domain of \\( x > 0 \\), the point \\( (1, 0) \\), and the \\( y \\)-axis as a vertical asymptote</b>.",{});},
  function(){return mcq("The graph of \\( y = \\ln x \\) is the reflection of the graph of \\( y = e^x \\) in the line \\( y = x \\). Which statement follows from this?",
    "A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (b, a) \\) is on the graph of \\( y = \\ln x \\)",
    ["A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (a, b) \\) is on the graph of \\( y = \\ln x \\)",
     "A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (-a, -b) \\) is on the graph of \\( y = \\ln x \\)",
     "A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (b, a) \\) is on the graph of \\( y = e^x \\)"],
    "Reflecting in the line \\( y = x \\) swaps the two coordinates of every point. So each point \\( (a, b) \\) on the exponential graph corresponds to the point \\( (b, a) \\) on the logarithmic graph, which is exactly the statement that the two functions are inverses of each other. The statement that follows is <b>the one where the coordinates swap between the two graphs</b>.",{});},
  function(){return mcq("Which statement about the functions \\( y = e^x \\) and \\( y = \\ln x \\) is true?",
    "The range of \\( y = e^x \\) is \\( y > 0 \\), and that is exactly the domain of \\( y = \\ln x \\)",
    ["The range of \\( y = e^x \\) is all real numbers, and that is exactly the domain of \\( y = \\ln x \\)",
     "The range of \\( y = \\ln x \\) is \\( y > 0 \\), and that is exactly the domain of \\( y = e^x \\)",
     "The domain of \\( y = \\ln x \\) is all real numbers, and its range is \\( y > 0 \\) as well"],
    "Inverse functions swap domain and range. The exponential \\( y = e^x \\) has domain all real numbers and range \\( y > 0 \\), so its inverse \\( y = \\ln x \\) has domain \\( y > 0 \\) (that is, \\( x > 0 \\) as an input) and range all real numbers. The true statement is <b>the one giving the range of \\( e^x \\) as \\( y > 0 \\) and matching it to the domain of \\( \\ln x \\)</b>.",{});}
]));

E("u7-exponential-limit",7,["2.21"],1,"gen",function(){
  var k=pick([-3,-2,-1,1,2,3,4]);
  var form=pick(["A","B"]);
  var side=pick([1,-1]);
  var hs=pick([[0.1,0.01,0.001],[0.2,0.02,0.002],[0.5,0.05,0.005],[0.25,0.025,0.0025]]);
  var expStr=(k===1?"h":(k===-1?"-h":k+"h"));
  var vals=hs.map(function(h){var hh=side*h;var v=(Math.exp(k*hh)-1)/(form==="A"?hh:k*hh);return fmt(v,3);});
  var expr="\\frac{e^{"+expStr+"} - 1}{"+(form==="A"?"h":expStr)+"}";
  var lim=(form==="A"?k:1);
  var pool=[0,1,-1,k,-k,k+1,k-1,2*k], ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){if(pool[i]!==lim&&ds.indexOf(pool[i])<0)ds.push(pool[i]);}
  var prompt="The values of \\( "+expr+" \\) when \\( h = "+fmt(side*hs[0],4)+" \\), \\( h = "+fmt(side*hs[1],4)+" \\), and \\( h = "+fmt(side*hs[2],4)+" \\) are "+vals[0]+", "+vals[1]+", and "+vals[2]+". As \\( h \\) approaches 0, the values approach";
  var sol="As \\( h \\) shrinks toward 0, the values "+vals[0]+", "+vals[1]+", "+vals[2]+" settle closer and closer to one number. This is the informal way the exponential limit is established: the quotient tends to a definite value rather than growing or oscillating. The values approach <b>"+lim+"</b>.";
  return mcq(prompt,""+lim,ds.map(function(v){return ""+v;}),sol,{k:k,form:form,side:side,hs:hs});
});

E("u7-derivation-next-step",7,["3.41"],1,"var",varset([
  function(){return mcq("To derive the derivative of \\( y = a^x \\), the first step rewrites it as \\( y = e^{x \\ln a} \\). Applying the chain rule to that form gives",
    "\\( a^x \\ln a \\)",
    ["\\( x a^{x - 1} \\)","\\( e^{x \\ln a} \\)","\\( \\frac{a^x}{\\ln a} \\)"],
    "In the form \\( y = e^{x \\ln a} \\), the exponent is \\( x \\ln a \\) and \\( \\ln a \\) is a constant. The chain rule gives the exponential itself times the derivative of its exponent, which is \\( \\ln a \\). Since \\( e^{x \\ln a} = a^x \\), the derivative is <b>\\( a^x \\ln a \\)</b>.",{});},
  function(){return mcq("Starting from the limit definition, the derivative of \\( y = \\ln x \\) comes from \\( \\lim_{h \\to 0} \\frac{\\ln(x + h) - \\ln x}{h} \\). Working that limit through gives the derivative",
    "\\( \\frac{1}{x} \\)",
    ["\\( \\ln x \\)","\\( \\frac{\\ln x}{x} \\)","\\( \\frac{1}{\\ln x} \\)"],
    "Combining the logarithms turns the numerator into \\( \\ln \\left( 1 + \\frac{h}{x} \\right) \\), and the standard exponential limit then reduces the whole expression to \\( \\frac{1}{x} \\). The derivative of \\( \\ln x \\) is <b>\\( \\frac{1}{x} \\)</b>.",{});},
  function(){return mcq("The function \\( y = \\log_a x \\) is rewritten with natural logarithms as \\( y = \\frac{\\ln x}{\\ln a} \\). Its derivative is",
    "\\( \\frac{1}{x \\ln a} \\)",
    ["\\( \\frac{1}{x} \\)","\\( \\frac{\\ln a}{x} \\)","\\( \\frac{1}{a \\ln x} \\)"],
    "Because \\( \\ln a \\) is a constant, \\( y = \\frac{\\ln x}{\\ln a} \\) is just \\( \\frac{1}{\\ln a} \\) times \\( \\ln x \\). Differentiating \\( \\ln x \\) gives \\( \\frac{1}{x} \\), and the constant factor stays. The derivative is <b>\\( \\frac{1}{x \\ln a} \\)</b>.",{});},
  function(){return mcq("The derivative of \\( y = e^x \\) turns out to equal the function itself because, in the limit definition of the derivative, the factor that remains is",
    "the limit \\( \\lim_{h \\to 0} \\frac{e^h - 1}{h} \\), whose value is exactly 1",
    ["the limit \\( \\lim_{h \\to 0} \\frac{e^h - 1}{h} \\), whose value is exactly \\( e \\)",
     "the factor \\( e^{xh} \\), whose limiting value is \\( x \\)",
     "the factor \\( e^h \\), whose limiting value is 0"],
    "Factoring \\( e^x \\) out of the difference quotient leaves \\( e^x \\) times the quotient \\( \\frac{e^h - 1}{h} \\). The number \\( e \\) is exactly the base for which that quotient approaches 1, so the derivative comes out as \\( e^x \\) itself. The remaining factor is <b>the limit of \\( \\frac{e^h - 1}{h} \\), whose value is exactly 1</b>.",{});}
]));

E("u7-deriv-exponential",7,["3.42"],2,"gen",function(){
  var mode=ri(1,4), X0=0.7;
  if(mode===1){
    var a=pick([-4,-3,-2,2,3,4,5]), b=ri(-5,5), u=u7lin(a,b);
    var key={t:"\\( "+a+"e^{"+u+"} \\)",f:function(x){return a*Math.exp(a*x+b);}};
    var ds=[
      {t:"\\( e^{"+u+"} \\)",f:function(x){return Math.exp(a*x+b);}},
      {t:"\\( "+(-a)+"e^{"+u+"} \\)",f:function(x){return -a*Math.exp(a*x+b);}},
      {t:"\\( \\left( "+u+" \\right) e^{"+u+"} \\)",f:function(x){return (a*x+b)*Math.exp(a*x+b);}}];
    var sol="The derivative of \\( e^{u} \\) is \\( e^{u} \\) times the derivative of the exponent. Here the exponent is \\( "+u+" \\), whose derivative is \\( "+a+" \\). \\[ \\begin{aligned} f(x) &= e^{"+u+"} \\\\ f'(x) &= "+a+"e^{"+u+"} \\end{aligned} \\] The derivative is <b>\\( "+a+"e^{"+u+"} \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = e^{"+u+"} \\).",key.t,ds.map(function(d){return d.t;}),sol,{mode:1,a:a,b:b,x0:X0});
  }
  if(mode===2){
    var A=pick([2,3,4,5,10]), b2=pick([-3,-2,-1,2,3]);
    var exp=(b2===1?"x":b2===-1?"-x":b2+"x"), expM1=(b2===1?"x - 1":b2===-1?"-x - 1":b2+"x - 1");
    var key2={t:"\\( "+b2+" \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\)",f:function(x){return b2*Math.log(A)*Math.pow(A,b2*x);}};
    var ds2=[
      {t:"\\( \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\)",f:function(x){return Math.log(A)*Math.pow(A,b2*x);}},
      {t:"\\( "+b2+" \\cdot "+A+"^{"+exp+"} \\)",f:function(x){return b2*Math.pow(A,b2*x);}},
      {t:"\\( "+b2+"x \\cdot "+A+"^{"+expM1+"} \\)",f:function(x){return b2*x*Math.pow(A,b2*x-1);}}];
    var sol2="Write \\( "+A+"^{"+exp+"} \\) as \\( e^{"+exp+" \\ln "+A+"} \\) and use the chain rule: the result is the function itself times \\( \\ln "+A+" \\) times the derivative of the exponent, which is \\( "+b2+" \\). \\[ \\begin{aligned} f(x) &= "+A+"^{"+exp+"} \\\\ f'(x) &= "+b2+" \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\end{aligned} \\] The derivative is <b>\\( "+b2+" \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = "+A+"^{"+exp+"} \\).",key2.t,ds2.map(function(d){return d.t;}),sol2,{mode:2,A:A,b:b2,x0:X0});
  }
  if(mode===3){
    var n=pick([2,3]), a3=pick([-3,-2,-1,1,2,3]);
    var ax=(a3===1?"x":a3===-1?"-x":a3+"x");
    function P3(terms){return u7poly(terms);}
    var keyP=P3([[a3,n],[n,n-1]]), d1P=P3([[n,n-1]]), d2P=P3([[a3,n]]), d3P=P3([[a3,n],[-n,n-1]]);
    var key3={t:"\\( e^{"+ax+"} \\left( "+keyP+" \\right) \\)",f:function(x){return Math.exp(a3*x)*(a3*Math.pow(x,n)+n*Math.pow(x,n-1));}};
    var ds3=[
      {t:"\\( e^{"+ax+"} \\left( "+d1P+" \\right) \\)",f:function(x){return Math.exp(a3*x)*n*Math.pow(x,n-1);}},
      {t:"\\( e^{"+ax+"} \\left( "+d2P+" \\right) \\)",f:function(x){return Math.exp(a3*x)*a3*Math.pow(x,n);}},
      {t:"\\( e^{"+ax+"} \\left( "+d3P+" \\right) \\)",f:function(x){return Math.exp(a3*x)*(a3*Math.pow(x,n)-n*Math.pow(x,n-1));}}];
    /* Dec 10, 2026: solution-only factored form (the bracket always
       has a power of x in common, and sometimes a number as well);
       keys and options are untouched. */
    var g3=u7gcd(a3,n), both3=" This can also be written as \\( f'(x) = "+(g3===1?"":g3)+(n===2?"x":"x^"+(n-1))+" e^{"+ax+"} \\left( "+u7lin(a3/g3,n/g3)+" \\right) \\), and either form is acceptable as a final answer.";
    var sol3="Use the product rule: differentiate each factor in turn and add. The derivative of \\( x^{"+n+"} \\) is \\( "+n+"x^{"+(n-1)+"} \\), and the derivative of \\( e^{"+ax+"} \\) is \\( "+a3+"e^{"+ax+"} \\). \\[ \\begin{aligned} f'(x) &= "+n+"x^{"+(n-1)+"} e^{"+ax+"} + x^{"+n+"} \\cdot "+a3+"e^{"+ax+"} \\\\ &= e^{"+ax+"} \\left( "+keyP+" \\right) \\end{aligned} \\] The derivative is <b>\\( e^{"+ax+"} \\left( "+keyP+" \\right) \\)</b>."+both3;
    return mcq("Find the derivative of \\( f(x) = x^{"+n+"} e^{"+ax+"} \\).",key3.t,ds3.map(function(d){return d.t;}),sol3,{mode:3,n:n,a:a3,x0:X0});
  }
  var b4=pick([-4,-3,-2,-1,1,2,3,4]);
  var quad=u7poly([[1,2],[b4,1]]), du=u7lin(2,b4);
  var key4={t:"\\( \\left( "+du+" \\right) e^{"+quad+"} \\)",f:function(x){return (2*x+b4)*Math.exp(x*x+b4*x);}};
  var ds4=[
    {t:"\\( e^{"+quad+"} \\)",f:function(x){return Math.exp(x*x+b4*x);}},
    {t:"\\( 2x e^{"+quad+"} \\)",f:function(x){return 2*x*Math.exp(x*x+b4*x);}},
    {t:"\\( \\left( "+du+" \\right) e^{"+du+"} \\)",f:function(x){return (2*x+b4)*Math.exp(2*x+b4);}}];
  var both4=b4%2===0?" This can also be written as \\( f'(x) = 2 \\left( "+u7lin(1,b4/2)+" \\right) e^{"+quad+"} \\), and either form is acceptable as a final answer.":"";
  var sol4="The exponent is the quadratic \\( "+quad+" \\), whose derivative is \\( "+du+" \\). The chain rule multiplies the exponential by that derivative. \\[ \\begin{aligned} f(x) &= e^{"+quad+"} \\\\ f'(x) &= \\left( "+du+" \\right) e^{"+quad+"} \\end{aligned} \\] The derivative is <b>\\( \\left( "+du+" \\right) e^{"+quad+"} \\)</b>."+both4;
  return mcq("Find the derivative of \\( f(x) = e^{"+quad+"} \\).",key4.t,ds4.map(function(d){return d.t;}),sol4,{mode:4,b:b4,x0:X0});
});

E("u7-deriv-log",7,["3.44"],2,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var a=pick([-4,-3,-2,-1,2,3,4]), b=ri(-6,6), u=u7lin(a,b);
    var x0=null, cand=[2,-2,3,-3,5,-5,8,-8];
    for(var i=0;i<cand.length;i++){if(a*cand[i]+b>0.4){x0=cand[i];break;}}
    var key="\\( "+FR(a,u)+" \\)";
    var ds=["\\( "+FR(1,u)+" \\)","\\( "+FR(u,""+a)+" \\)","\\( "+a+" \\left( "+u+" \\right) \\)"];
    /* Dec 10, 2026: solution-only alternate form when the numerator
       and the denominator share a divisor (signs settled so the
       denominator leads positive); keys and options are untouched. */
    var g=u7gcd(a,b), both="";
    if(g>1){var ra=a/g, rb=b/g; if(ra<0){ra=-ra;rb=-rb;}
      both=" This can also be written as \\( f'(x) = "+FR(ra,u7lin(ra,rb))+" \\), and either form is acceptable as a final answer.";}
    var sol="For \\( \\ln(u) \\), the derivative is \\( \\frac{u'}{u} \\). Here \\( u = "+u+" \\) with \\( u' = "+a+" \\). \\[ \\begin{aligned} f(x) &= \\ln \\left( "+u+" \\right) \\\\ f'(x) &= "+FR(a,u)+" \\end{aligned} \\] The derivative is <b>\\( "+FR(a,u)+" \\)</b>."+both;
    return mcq("Find the derivative of \\( f(x) = \\ln \\left( "+u+" \\right) \\).",key,ds,sol,{mode:1,a:a,b:b,x0:x0});
  }
  if(mode===2){
    var b2=pick([-3,-2,-1,0,1,2,3]), c2=pick([3,5,6]);
    var quad=u7poly([[1,2],[b2,1],[c2,0]]), du=u7lin(2,b2), X0=1.5;
    var key2="\\( "+FR(du,quad)+" \\)";
    var ds2=["\\( "+FR("1",quad)+" \\)","\\( "+du+" \\)","\\( "+FR(quad,du)+" \\)"];
    var sol2="For \\( \\ln(u) \\), the derivative is \\( \\frac{u'}{u} \\). Here \\( u = "+quad+" \\) with \\( u' = "+du+" \\). \\[ \\begin{aligned} f(x) &= \\ln \\left( "+quad+" \\right) \\\\ f'(x) &= "+FR(du,quad)+" \\end{aligned} \\] The derivative is <b>\\( "+FR(du,quad)+" \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = \\ln \\left( "+quad+" \\right) \\).",key2,ds2,sol2,{mode:2,b:b2,c:c2,x0:X0});
  }
  if(mode===3){
    var A=pick([2,3,5,10]);
    var key3="\\( "+FR("1","x \\ln "+A)+" \\)";
    var ds3=["\\( "+FR("1","x")+" \\)","\\( "+FR("\\ln "+A,"x")+" \\)","\\( "+FR("1",A+"x")+" \\)"];
    var sol3="Rewrite with the change of base formula: \\( \\log_{"+A+"} x = \\frac{\\ln x}{\\ln "+A+"} \\). The factor \\( \\frac{1}{\\ln "+A+"} \\) is a constant, and the derivative of \\( \\ln x \\) is \\( \\frac{1}{x} \\). \\[ \\begin{aligned} f(x) &= \\log_{"+A+"} x \\\\ f'(x) &= "+FR("1","x \\ln "+A)+" \\end{aligned} \\] The derivative is <b>\\( "+FR("1","x \\ln "+A)+" \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = \\log_{"+A+"} x \\).",key3,ds3,sol3,{mode:3,A:A,x0:2});
  }
  var sub=pick(["xlnx","lnsq"]);
  if(sub==="xlnx"){
    var key4="\\( \\ln x + 1 \\)";
    var ds4=["\\( \\ln x \\)","\\( "+FR("1","x")+" \\)","\\( \\ln x + x \\)"];
    var sol4="Use the product rule on \\( x \\cdot \\ln x \\): the first factor contributes \\( \\ln x \\) and the second contributes \\( x \\cdot \\frac{1}{x} = 1 \\). \\[ \\begin{aligned} f(x) &= x \\ln x \\\\ f'(x) &= \\ln x + 1 \\end{aligned} \\] The derivative is <b>\\( \\ln x + 1 \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = x \\ln x \\).",key4,ds4,sol4,{mode:4,sub:sub,x0:2});
  }
  var key5="\\( "+FR("2 \\ln x","x")+" \\)";
  var ds5=["\\( "+FR("2","x")+" \\)","\\( 2 \\ln x \\)","\\( "+FR("\\ln x","x")+" \\)"];
  var sol5="Treat \\( (\\ln x)^2 \\) as a square and use the chain rule: the derivative is 2 times \\( \\ln x \\) times the derivative of \\( \\ln x \\), which is \\( \\frac{1}{x} \\). \\[ \\begin{aligned} f(x) &= (\\ln x)^2 \\\\ f'(x) &= "+FR("2 \\ln x","x")+" \\end{aligned} \\] The derivative is <b>\\( "+FR("2 \\ln x","x")+" \\)</b>.";
  return mcq("Find the derivative of \\( f(x) = (\\ln x)^2 \\).",key5,ds5,sol5,{mode:4,sub:sub,x0:2});
});

E("u7-tangent-extremum",7,["3.43"],2,"gen",function(){
  var mode=ri(1,3);
  if(mode===1){
    var c=pick([2,3,4]), a=pick([-3,-2,2,3,4]);
    var ex=(a===-1?"-x":a===1?"x":a+"x");
    var key="\\( y = "+u7lin(a*c,c)+" \\)";
    var ds=["\\( y = "+u7lin(a,c)+" \\)","\\( y = "+u7lin(a*c,-c)+" \\)","\\( y = "+u7lin(c,a*c)+" \\)"];
    var sol="At \\( x = 0 \\) the point on the curve is \\( (0, "+c+") \\) because \\( e^0 = 1 \\). The derivative is \\( y' = "+(a*c)+"e^{"+ex+"} \\), so the slope there is \\( "+(a*c)+" \\). \\[ \\begin{aligned} y &= "+u7lin(a*c,c)+" \\end{aligned} \\] The tangent line is <b>\\( y = "+u7lin(a*c,c)+" \\)</b>.";
    return mcq("Find the equation of the tangent line to \\( y = "+c+"e^{"+ex+"} \\) at \\( x = 0 \\).",key,ds,sol,{mode:1,c:c,a:a});
  }
  if(mode===2){
    var a2=pick([2,3,4,5]), d=pick([-2,-1,1,2]);
    var dstr=(d>0?" + "+d:" - "+(-d));
    var key2="\\( y = "+u7lin(a2,d-a2)+" \\)";
    var ds2=["\\( y = "+u7lin(1,d-1)+" \\)","\\( y = "+u7lin(a2,d)+" \\)","\\( y = "+u7lin(a2+1,d-a2)+" \\)"];
    var sol2="At \\( x = 1 \\) the point on the curve is \\( (1, "+d+") \\) because \\( \\ln 1 = 0 \\). The derivative is \\( y' = \\frac{"+a2+"}{x} \\), so the slope at \\( x = 1 \\) is \\( "+a2+" \\). \\[ \\begin{aligned} y - "+d+" &= "+a2+"(x - 1) \\\\ y &= "+u7lin(a2,d-a2)+" \\end{aligned} \\] The tangent line is <b>\\( y = "+u7lin(a2,d-a2)+" \\)</b>.";
    return mcq("Find the equation of the tangent line to \\( y = "+a2+" \\ln x"+dstr+" \\) at \\( x = 1 \\).",key2,ds2,sol2,{mode:2,a:a2,d:d});
  }
  var b=ri(-4,4), c3=pick([1,2,-1]);
  var ex3=(c3===1?"x":c3===-1?"-x":c3+"x");
  var xs=-b-1/c3, kind=(c3>0?"minimum":"maximum");
  var fs="\\left( "+u7lin(1,b)+" \\right) e^{"+ex3+"}";
  var dInner=u7poly([[c3,1],[c3*b+1,0]]);
  var sol3="Differentiate with the product rule. \\[ \\begin{aligned} f'(x) &= e^{"+ex3+"} + "+c3+" \\left( "+u7lin(1,b)+" \\right) e^{"+ex3+"} \\\\ &= e^{"+ex3+"} \\left( "+dInner+" \\right) \\end{aligned} \\] The exponential factor is always positive, so \\( f'(x) = 0 \\) where \\( "+dInner+" = 0 \\), giving \\( x = "+fmt(xs)+" \\). The sign of \\( f' \\) changes from "+(c3>0?"negative to positive":"positive to negative")+" there, so this is the "+kind+" point. The \\( x \\)-coordinate is <b>"+fmt(xs)+"</b>.";
  return numq("Find the \\( x \\)-coordinate of the "+kind+" point on the graph of \\( f(x) = "+fs+" \\).",xs,0.011,sol3,{mode:3,b:b,c:c3});
});

E("u7-growth-decay",7,["3.43"],2,"gen",function(){
  var mode=pick([1,2]);
  if(mode===1){
    var pair=pick([[200,4],[300,5],[500,5],[250,5],[400,4],[150,3],[600,4],[450,3]]);
    var N0=pair[0], T=pair[1], tt=pick([1,2]), t=tt*T, Nt=N0*Math.pow(2,tt), coef=Nt/T;
    var key="\\( "+coef+" \\ln 2 \\)";
    var ds=["\\( "+coef+" \\)","\\( "+(N0/T)+" \\ln 2 \\)","\\( "+coef+" \\ln "+T+" \\)"];
    var sol="Since \\( 2^{t/"+T+"} = e^{(\\ln 2) t / "+T+"} \\), the derivative is \\( N'(t) = N(t) \\cdot \\frac{\\ln 2}{"+T+"} \\). At \\( t = "+t+" \\), the culture has \\( N("+t+") = "+N0+" \\cdot 2^{"+tt+"} = "+Nt+" \\) bacteria. \\[ \\begin{aligned} N'("+t+") &= "+Nt+" \\cdot \\frac{\\ln 2}{"+T+"} \\\\ &= "+coef+" \\ln 2 \\end{aligned} \\] The exact rate of growth is <b>\\( "+coef+" \\ln 2 \\) bacteria per hour</b>.";
    return mcq("A bacteria culture is modelled by \\( N(t) = "+N0+" \\cdot 2^{t/"+T+"} \\), where \\( N \\) is the number of bacteria and \\( t \\) is in hours. The exact rate of growth, in bacteria per hour, at \\( t = "+t+" \\) is",key,ds,sol,{mode:1,N0:N0,T:T,tt:tt});
  }
  var trip=pick([[192,3],[192,4],[192,6],[192,8],[384,3],[384,4],[384,6],[384,8],[256,4],[256,8],[512,4],[512,8],[240,5],[240,3],[480,5],[480,6]]);
  var A0=trip[0], T2=trip[1], hl=pick([1,2,3]), t2=hl*T2, At=A0/Math.pow(2,hl), coef2=At/T2;
  var key2="\\( "+coef2+" \\ln 2 \\)";
  var ds2=["\\( "+coef2+" \\)","\\( "+(A0/T2)+" \\ln 2 \\)","\\( "+coef2+" \\ln "+T2+" \\)"];
  var sol2="Since \\( \\left( \\frac{1}{2} \\right)^{t/"+T2+"} = e^{-(\\ln 2) t / "+T2+"} \\), the derivative is \\( A'(t) = -A(t) \\cdot \\frac{\\ln 2}{"+T2+"} \\). At \\( t = "+t2+" \\), the sample has \\( A("+t2+") = "+A0+" \\cdot \\left( \\frac{1}{2} \\right)^{"+hl+"} = "+At+" \\) grams. \\[ \\begin{aligned} A'("+t2+") &= -"+At+" \\cdot \\frac{\\ln 2}{"+T2+"} \\\\ &= -"+coef2+" \\ln 2 \\end{aligned} \\] The negative sign shows the mass is dropping, and the exact rate at which it is decreasing is <b>\\( "+coef2+" \\ln 2 \\) grams per hour</b>.";
  return mcq("A radioactive sample has mass \\( A(t) = "+A0+" \\left( \\frac{1}{2} \\right)^{t/"+T2+"} \\) grams after \\( t \\) hours. The exact rate at which the mass is decreasing, in grams per hour, at \\( t = "+t2+" \\) is",key2,ds2,sol2,{mode:2,A0:A0,T:T2,hl:hl});
});

E("u7-log-diff-compute",7,["3.45"],2,"gen",function(){
  var mode=pick([1,2]);
  if(mode===1){
    var m=pick([1,2,3,4]), n=pick([1,2,3]);
    var base=(m===1?"x":m+"x"), expn=(n===1?"x":n+"x");
    var fstr=(m===1?"x^{"+expn+"}":"\\left( "+base+" \\right)^{"+expn+"}");
    var baseIn=(m===1?"x":"\\left( "+base+" \\right)");
    var lead=(n>1?n+" \\cdot ":"");
    var key, ds, solBody;
    if(m===1&&n===1){
      key="\\( x^x \\left( \\ln x + 1 \\right) \\)";
      ds=["\\( x^x \\ln x \\)","\\( x \\cdot x^{x - 1} \\)","\\( \\ln x + 1 \\)"];
      solBody="\\( \\ln y = x \\ln x \\), and differentiating gives \\( \\frac{y'}{y} = \\ln x + 1 \\) by the product rule.";
    } else {
      key="\\( "+lead+fstr.replace("^{","^{")+" \\left( \\ln "+baseIn+" + 1 \\right) \\)";
      var d1="\\( "+lead+fstr+" \\left( \\ln "+baseIn+" \\right) \\)";
      var d2=(n>1)?("\\( "+fstr+" \\left( \\ln "+baseIn+" + 1 \\right) \\)"):("\\( "+fstr+" \\cdot \\frac{1}{x} \\)");
      var d3="\\( "+lead+fstr+" \\left( \\ln "+baseIn+" - 1 \\right) \\)";
      ds=[d1,d2,d3];
      solBody="\\( \\ln y = "+(n>1?n+"x \\ln "+baseIn:"x \\ln "+baseIn)+" \\), and differentiating gives \\( \\frac{y'}{y} = "+(n>1?n+" \\ln "+baseIn+" + "+n:"\\ln "+baseIn+" + 1")+" \\) by the product rule.";
    }
    var sol="Take the natural logarithm of both sides and differentiate. "+solBody+" Multiplying both sides by \\( y \\) gives the derivative. The derivative is <b>"+key+"</b>.";
    return mcq("Use logarithmic differentiation to find the derivative of \\( y = "+fstr+" \\).",key,ds,sol,{mode:1,m:m,n:n,x0:2});
  }
  var a=pick([2,3,4]), c=pick([1,2,3]), d=pick([1,2,3]), pt=pick([1,2]);
  var ans=(function(){var y=Math.pow(pt,a-1)*Math.pow(pt+c,d-1)*(a*(pt+c)+d*pt);return y;})();
  var yv=Math.pow(pt,a)*Math.pow(pt+c,d);
  var ratio=FR(a*(pt+c)+d*pt,""+(pt*(pt+c)));
  var fac=(d===1?"\\left( x + "+c+" \\right)":"\\left( x + "+c+" \\right)^{"+d+"}");
  var sol2="Take the natural logarithm of both sides, then differentiate. \\[ \\begin{aligned} \\ln y &= "+a+" \\ln x + "+d+" \\ln(x + "+c+") \\\\ \\frac{y'}{y} &= \\frac{"+a+"}{x} + \\frac{"+d+"}{x + "+c+"} \\end{aligned} \\] At \\( x = "+pt+" \\), \\( \\frac{y'}{y} = "+ratio+" \\) and \\( y = "+yv+" \\), so \\( y' = "+yv+" \\cdot "+ratio+" = "+ans+" \\). The value is <b>"+ans+"</b>.";
  return numq("Let \\( y = x^{"+a+"} "+fac+" \\). Use logarithmic differentiation to find \\( y'("+pt+") \\).",ans,0.011,sol2,{mode:2,a:a,c:c,d:d,pt:pt});
});

E("u7-hyperbolic-values",7,["3.46","3.47","3.48"],2,"gen",function(){
  if(Math.random()<0.65){
    var fn=pick(["sinh","cosh","tanh","sech","csch","coth"]);
    var n=pick([2,3,4,5,6,7,8]);
    function fracFor(f){switch(f){
      case "sinh": return [n*n-1,2*n];
      case "cosh": return [n*n+1,2*n];
      case "tanh": return [n*n-1,n*n+1];
      case "sech": return [2*n,n*n+1];
      case "csch": return [2*n,n*n-1];
      default: return [n*n+1,n*n-1];}}
    function fnTex(f){return (f==="sinh"||f==="cosh"||f==="tanh")?"\\"+f:"\\operatorname{"+f+"}";}
    var kf=fracFor(fn), key="\\( "+u7fracR(kf[0],kf[1])+" \\)";
    var sibs=shuffle(["sinh","cosh","tanh","sech","csch","coth"].filter(function(f){return f!==fn;}));
    var ds=[], usedV={}; usedV[kf[0]/kf[1]]=1;
    for(var i=0;i<sibs.length&&ds.length<3;i++){var sf=fracFor(sibs[i]);var v=sf[0]/sf[1];if(usedV[v])continue;usedV[v]=1;ds.push("\\( "+u7fracR(sf[0],sf[1])+" \\)");}
    var sol="Use the exponential definitions with \\( e^{\\ln "+n+"} = "+n+" \\) and \\( e^{-\\ln "+n+"} = \\frac{1}{"+n+"} \\). For \\( "+fnTex(fn)+"(\\ln "+n+") \\), substituting those values and simplifying the fraction gives \\( "+u7fracR(kf[0],kf[1])+" \\). The exact value is <b>\\( "+u7fracR(kf[0],kf[1])+" \\)</b>.";
    return mcq("What is the exact value of \\( "+fnTex(fn)+"(\\ln "+n+") \\)?",key,ds,sol,{mode:"val",fn:fn,n:n});
  }
  var fn2=pick(["sinh","cosh","tanh"]), a=pick([2,3,4,5]), arg=a+"x";
  var key2, ds2;
  if(fn2==="sinh"){
    key2="\\( "+a+" \\cosh("+arg+") \\)";
    ds2=["\\( \\cosh("+arg+") \\)","\\( "+a+" \\sinh("+arg+") \\)","\\( "+a+" \\cosh(x) \\)"];
  } else if(fn2==="cosh"){
    key2="\\( "+a+" \\sinh("+arg+") \\)";
    ds2=["\\( \\sinh("+arg+") \\)","\\( "+a+" \\cosh("+arg+") \\)","\\( "+a+" \\sinh(x) \\)"];
  } else {
    key2="\\( "+a+" \\operatorname{sech}^2("+arg+") \\)";
    ds2=["\\( \\operatorname{sech}^2("+arg+") \\)","\\( -"+a+" \\operatorname{sech}^2("+arg+") \\)","\\( "+a+" \\operatorname{sech}^2(x) \\)"];
  }
  var sol2="The derivatives of the hyperbolic functions mirror the circular ones, with \\( \\sinh \\) and \\( \\cosh \\) trading places and \\( \\tanh \\) giving \\( \\operatorname{sech}^2 \\). The chain rule then multiplies by the derivative of the inside, which is \\( "+a+" \\). The derivative is <b>"+key2+"</b>.";
  return mcq("Find the derivative of \\( y = \\"+fn2+"("+arg+") \\).",key2,ds2,sol2,{mode:"der",fn:fn2,a:a,x0:0.7});
});

E("u7-log-diff-error",7,["3.45"],3,"var",varset([
  function(){return mcq("A student differentiates \\( y = x^x \\) by logarithmic differentiation: \\[ \\ln y = x \\ln x \\] \\[ \\frac{y'}{y} = \\ln x \\] \\[ y' = x^x \\ln x \\] Which statement identifies the error in the student's work?",
    "The derivative of \\( x \\ln x \\) is \\( \\ln x + 1 \\) by the product rule, so the second line drops a term and the final answer is too small",
    ["The first line is wrong, because \\( \\ln(x^x) \\) cannot be simplified with the power law for logarithms at all",
     "The third line is wrong, because getting \\( y' \\) from \\( y'/y \\) requires dividing by \\( x^x \\), not multiplying by it, as the student did",
     "The method itself is wrong, because logarithmic differentiation only works when the base is a constant throughout"],
    "Taking logarithms is legitimate here, and so is the last step. The slip is in the middle line: \\( x \\ln x \\) is a product, and the product rule gives \\( \\ln x + x \\cdot \\frac{1}{x} = \\ln x + 1 \\). The correct derivative is \\( x^x (\\ln x + 1) \\). The error is <b>the dropped term in the derivative of \\( x \\ln x \\)</b>.",{});},
  function(){return mcq("A student differentiates \\( y = \\left( x^2 + 1 \\right)^x \\) by writing \\[ y' = x \\left( x^2 + 1 \\right)^{x - 1} \\cdot 2x \\] Which statement identifies the error in the student's work?",
    "The power rule applies only when the exponent is constant; here the exponent \\( x \\) varies, so logarithmic differentiation is needed",
    ["The chain rule factor is wrong, because the derivative of \\( x^2 + 1 \\) is \\( 2 \\), not \\( 2x \\), so the answer comes out too large",
     "The exponent in the answer should be \\( x + 1 \\) rather than \\( x - 1 \\) when the power rule is applied this way to the base",
     "The work is correct as written, because the base \\( x^2 + 1 \\) is a polynomial and polynomials follow the power rule in every such case"],
    "The formula \\( n u^{n - 1} u' \\) treats the exponent as a fixed number \\( n \\). In \\( \\left( x^2 + 1 \\right)^x \\) both the base and the exponent change with \\( x \\), so no single power rule or exponential rule applies; taking \\( \\ln y = x \\ln(x^2 + 1) \\) and differentiating is the correct route. The error is <b>using the power rule on a varying exponent</b>.",{});},
  function(){return mcq("A student differentiates \\( y = (2x)^{3x} \\) by logarithmic differentiation: \\[ \\ln y = 3x \\ln(2x) \\] \\[ \\frac{y'}{y} = 3 \\ln(2x) + 3x \\cdot \\frac{1}{2x} = 3 \\ln(2x) + \\frac{3}{2} \\] Which statement identifies the error in the student's work?",
    "The derivative of \\( \\ln(2x) \\) is \\( \\frac{1}{x} \\), not \\( \\frac{1}{2x} \\), so the last term should be \\( 3 \\), not \\( \\frac{3}{2} \\)",
    ["The first line is wrong, because \\( \\ln \\left( (2x)^{3x} \\right) \\) simplifies to \\( 3x \\ln 2 + \\ln x \\) instead",
     "The product rule was skipped: the derivative of \\( 3x \\ln(2x) \\) is just \\( 3 \\ln(2x) \\) with nothing added at all",
     "The arithmetic at the end is wrong, because \\( 3x \\cdot \\frac{1}{2x} \\) equals \\( \\frac{3}{4} \\), not \\( \\frac{3}{2} \\)"],
    "By the chain rule, \\( \\frac{d}{dx} \\ln(2x) = \\frac{2}{2x} = \\frac{1}{x} \\). So the product rule on \\( 3x \\ln(2x) \\) gives \\( 3 \\ln(2x) + 3x \\cdot \\frac{1}{x} = 3 \\ln(2x) + 3 \\). The error is <b>the derivative used for \\( \\ln(2x) \\)</b>.",{});},
  function(){return mcq("A student differentiates \\( y = x^2 (x + 1)^3 \\) by logarithmic differentiation: \\[ \\ln y = 2 \\ln x + 3 \\ln(x + 1) \\] \\[ \\frac{y'}{y} = \\frac{2}{x} + \\frac{3}{x + 1} \\] \\[ y' = \\frac{2}{x} + \\frac{3}{x + 1} \\] Which statement identifies the error in the student's work?",
    "The work is right until the last line: \\( y' \\) equals \\( y \\) times \\( y'/y \\), so the answer must be multiplied by \\( x^2 (x + 1)^3 \\)",
    ["The first line is wrong, because the logarithm of a product must be written as a product of logarithms, not kept as one logarithm of the whole product",
     "The second line is wrong, because the derivative of \\( 3 \\ln(x + 1) \\) is \\( \\frac{3}{x} \\), not \\( \\frac{3}{x + 1} \\) as written",
     "The last line is right, because \\( y \\) cancels when both sides of the equation are divided through by it in the end"],
    "Logarithmic differentiation produces \\( \\frac{y'}{y} \\), and the final step is always to multiply by \\( y \\) itself. Here that multiplication never happens, so the stated \\( y' \\) is really only \\( \\frac{y'}{y} \\). The error is <b>the missing multiplication by \\( y \\) in the last line</b>.",{});}
]));

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Interpreting f'(a) as an instantaneous rate is the taught meaning of the derivative value; the same three-way discrimination (value, total change, average rate) decides every variant.
E("u7-interpret-derivative",7,["3.43"],2,"var",varset([
  function(){return mcq("A town's population \\( t \\) years from now is modelled by \\( P(t) \\). Given that \\( P'(5) = 240 \\), interpret what this value says about the town's population.",
    "At \\( t = 5 \\), the population is increasing at a rate of 240 people per year",
    ["Over the first 5 years, the population increased by a total of 240 people altogether",
     "The average rate of growth over the first 5 years is 240 people per year",
     "At \\( t = 5 \\), the population of the town is exactly 240 people in total"],
    "A derivative is an instantaneous rate of change, measured at one moment, in units of people per year. It says nothing directly about the total change over the five years, the average rate, or the population size itself. The correct interpretation is <b>that at \\( t = 5 \\) the population is increasing at 240 people per year</b>.",{});},
  function(){return mcq("A drink cools so that its temperature \\( T(t) \\) after \\( t \\) minutes, in degrees Celsius, satisfies \\( T'(12) = -1.8 \\). Interpret what this value says about the drink's temperature.",
    "At the 12-minute mark, the temperature is dropping at a rate of 1.8 degrees Celsius per minute",
    ["At the 12-minute mark, the temperature of the drink is exactly \\( -1.8 \\) degrees Celsius at that moment",
     "During the first 12 minutes, the temperature dropped by a total of 1.8 degrees Celsius in all",
     "The average rate of cooling over the first 12 minutes is 1.8 degrees Celsius per minute"],
    "The negative sign shows the temperature is decreasing, and the size of the derivative gives the speed of that decrease at the single instant \\( t = 12 \\), in degrees per minute. It is not the temperature itself, nor a total or average over the interval. The correct interpretation is <b>that at 12 minutes the temperature is dropping at 1.8 degrees Celsius per minute</b>.",{});},
  function(){return mcq("The concentration of a medication in the blood is \\( C(t) \\) milligrams per litre, \\( t \\) hours after a dose. Given that \\( C'(3) = -0.4 \\), interpret what this value says about the concentration.",
    "Three hours after the dose, the concentration is decreasing at a rate of 0.4 milligrams per litre per hour",
    ["Three hours after the dose, the concentration has fallen by a total of 0.4 milligrams per litre",
     "The average rate of change of the concentration over the first 3 hours is 0.4 milligrams per litre per hour",
     "Three hours after the dose, the concentration in the blood is 0.4 milligrams per litre"],
    "As with any derivative, \\( C'(3) \\) is the instantaneous rate at \\( t = 3 \\): its sign says the concentration is falling, and its size gives the speed, with units of milligrams per litre per hour. The correct interpretation is <b>that at 3 hours the concentration is decreasing at 0.4 milligrams per litre per hour</b>.",{});},
  function(){return mcq("A bacteria colony is modelled by \\( N(t) = 500 e^{0.3t} \\), with \\( t \\) in hours, and \\( N'(0) = 150 \\). Interpret what this value says about the colony.",
    "At the start, the colony is growing at a rate of 150 bacteria per hour",
    ["At the start, the colony contains exactly 150 bacteria in total",
     "During the first hour, the colony grows by exactly 150 bacteria",
     "The average rate of growth during the first hour is 150 bacteria per hour"],
    "The value \\( N'(0) \\) is a rate at the single instant \\( t = 0 \\), in bacteria per hour. The size of the colony at the start is \\( N(0) = 500 \\), and the growth over the first hour is a total change, which the derivative alone does not give. The correct interpretation is <b>that the colony is initially growing at 150 bacteria per hour</b>.",{});}
]));

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Each mode applies one hyperbolic identity (with a rigged Pythagorean triple) or the exponential definition, by the taught routine.
E("u7-hyperbolic-solve",7,["3.46"],2,"gen",function(){
  var tl=[[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[3,2],[4,3],[5,2],[5,3],[7,2],[7,3],[5,4],[7,4],[8,3],[9,2]];
  var pr=pick(tl), p=pr[0], q=pr[1], mode=ri(1,3);
  var F=[p*p-q*q,2*p*q], C=[p*p+q*q,2*p*q], Tv=[p*p-q*q,p*p+q*q];
  var lnArg=(q===1?""+p:"\\frac{"+p+"}{"+q+"}");
  if(mode===1){
    var key="\\( \\ln "+lnArg+" \\)";
    var d1arg=(q===1?"\\frac{1}{"+p+"}":"\\frac{"+q+"}{"+p+"}");
    var ds=["\\( \\ln "+d1arg+" \\)","\\( \\ln "+(p*p)+" \\)","\\( \\ln "+(p+q)+" \\)"];
    var twoF=u7fracR(p*p-q*q,p*q);
    var sol="Write \\( \\sinh x \\) with exponentials and multiply through by \\( 2e^x \\) to clear the negative power. \\[ \\begin{aligned} \\frac{e^x - e^{-x}}{2} &= "+u7fracR(F[0],F[1])+" \\\\ e^{2x} - "+twoF+" e^x - 1 &= 0 \\\\ e^x &= "+u7fracR(F[0],F[1])+" + \\sqrt{\\left( "+u7fracR(F[0],F[1])+" \\right)^2 + 1} = "+u7fracR(F[0],F[1])+" + "+u7fracR(C[0],C[1])+" = "+lnArg+" \\end{aligned} \\] The other root is negative and \\( e^x \\) is always positive, so it is rejected. Taking logarithms gives \\( x = \\ln "+lnArg+" \\). The solution is <b>\\( \\ln "+lnArg+" \\)</b>.";
    return mcq("Solve the equation \\( \\sinh x = "+u7fracR(F[0],F[1])+" \\) for \\( x \\).",key,ds,sol,{mode:1,p:p,q:q});
  }
  if(mode===2){
    var pos=Math.random()<0.5, sgn=pos?1:-1;
    var key2="\\( "+u7fracR(sgn*F[0],F[1])+" \\)";
    var ds2=["\\( "+u7fracR(-sgn*F[0],F[1])+" \\)","\\( "+u7fracR(Tv[0],Tv[1])+" \\)","\\( "+u7fracR(C[0],C[1])+" \\)"];
    var sol2="Use the identity \\( \\cosh^2 x - \\sinh^2 x = 1 \\). Then \\( \\sinh^2 x = \\cosh^2 x - 1 = \\left( "+u7fracR(C[0],C[1])+" \\right)^2 - 1 = \\left( "+u7fracR(F[0],F[1])+" \\right)^2 \\), so \\( \\sinh x = \\pm "+u7fracR(F[0],F[1])+" \\). Since \\( x "+(pos?">":"<")+" 0 \\) and \\( \\sinh \\) has the same sign as its input, the "+(pos?"positive":"negative")+" value is the one that fits. The value is <b>\\( "+u7fracR(sgn*F[0],F[1])+" \\)</b>.";
    return mcq("If \\( \\cosh x = "+u7fracR(C[0],C[1])+" \\) and \\( x "+(pos?">":"<")+" 0 \\), what is the exact value of \\( \\sinh x \\)?",key2,ds2,sol2,{mode:2,p:p,q:q,sgn:sgn});
  }
  var key3="\\( "+u7fracR(C[0],C[1])+" \\)";
  var ds3=["\\( "+u7fracR(F[0],F[1])+" \\)","\\( "+u7fracR(C[0],F[0])+" \\)","\\( "+u7fracR(2*p*q,C[0])+" \\)"];
  var sol3="Use \\( \\operatorname{sech}^2 x = 1 - \\tanh^2 x \\), the reciprocal form of the main identity. Then \\( \\cosh^2 x = \\frac{1}{1 - \\tanh^2 x} = \\frac{1}{1 - \\left( "+u7fracR(Tv[0],Tv[1])+" \\right)^2} = \\left( "+u7fracR(C[0],C[1])+" \\right)^2 \\). Since \\( \\cosh x \\) is always positive, the positive root is taken. The value is <b>\\( "+u7fracR(C[0],C[1])+" \\)</b>.";
  return mcq("If \\( \\tanh x = "+u7fracR(Tv[0],Tv[1])+" \\), what is the exact value of \\( \\cosh x \\)?",key3,ds3,sol3,{mode:3,p:p,q:q});
});

/* Bimodal build additions (Nov 19, 2026): one written-form entry for Unit 7 on indicator 3.48, which carries only one written entry, and one selected-response entry on indicator 3.47, which carries only one entry in total. SME-flagged for the specialist pass. */
E("u7-wcr-hyperbolic-derivative-point",7,["3.48"],2,"gen",function(){
  var fam=pick(["sinh","cosh"]), a=ri(2,5), c=ri(2,4), n=ri(2,9);
  var isSinh=(fam==="sinh");
  var derFn=isSinh?"cosh":"sinh";
  var num=isSinh?(n*n+1):(n*n-1);
  var den=2*n;
  var ansNum=c*a*num, ansDen=den;
  var ans=ansNum/ansDen;
  var exact=u7fracR(ansNum,ansDen);
  var valAt=u7fracR(num,den);
  var fS=c+" \\"+fam+"("+a+"x)";
  var x0="\\frac{\\ln "+n+"}{"+a+"}";
  var sol="Differentiate with the chain rule, then use the exponential definition of the hyperbolic function at the point, where \\(e^{\\ln "+n+"} = "+n+"\\) and \\(e^{-\\ln "+n+"} = \\frac{1}{"+n+"}\\), so \\(\\"+derFn+"(\\ln "+n+") = "+valAt+"\\): \\[ \\begin{aligned} f'(x) &= "+(c*a)+" \\"+derFn+"("+a+"x) \\\\ f'\\left("+x0+"\\right) &= "+(c*a)+" \\"+derFn+"\\left(\\ln "+n+"\\right) \\\\ &= "+(c*a)+" \\times "+valAt+" = "+exact+" \\end{aligned} \\] The value, to two decimal places, is <b>"+fmt(ans)+"</b>.";
  return numq("Let \\(f(x) = "+fS+"\\). Find \\(f'\\left("+x0+"\\right)\\). Give your answer to two decimal places.",ans,0.011,sol,{fam:fam,a:a,c:c,n:n});
});
E("u7-add-hyperbolic-definition",7,["3.47"],2,"gen",function(){
  var v=pick(["x","t","u"]), a=ri(2,9);
  var arg=a+v;
  function fr(nn,dd){return "\\frac{"+nn+"}{"+dd+"}";}
  var exprs={
    tanh:fr("\\sinh("+arg+")","\\cosh("+arg+")"),
    coth:fr("\\cosh("+arg+")","\\sinh("+arg+")"),
    sech:fr("1","\\cosh("+arg+")"),
    csch:fr("1","\\sinh("+arg+")")
  };
  var names={tanh:"\\tanh",coth:"\\operatorname{coth}",sech:"\\operatorname{sech}",csch:"\\operatorname{csch}"};
  var fn=pick(["tanh","coth","sech","csch"]);
  var key="\\( "+exprs[fn]+" \\)";
  var ds=["tanh","coth","sech","csch"].filter(function(z){return z!==fn;}).map(function(z){return "\\( "+exprs[z]+" \\)";});
  var sol="The remaining hyperbolic functions are defined from \\(\\sinh\\) and \\(\\cosh\\) by ratios and reciprocals: \\[ \\begin{aligned} "+names[fn]+"("+arg+") &= "+exprs[fn]+" \\end{aligned} \\] The expression is <b>"+key+"</b>.";
  return mcq("By definition, in terms of \\(\\sinh\\) and \\(\\cosh\\), the value of \\("+names[fn]+"("+arg+")\\) is",key,ds,sol,{fn:fn,a:a,v:v});
});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key. Entries carry the
   cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them. */
E("cpt-c-deriv-log-diff",7,["3.45"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\left(\\cos(3x^2)\\right)^{\\ln x}\\)",
    "\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x}\\)",
    ["\\(\\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x}\\)",
     "\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) + 6x^2 \\ln x \\tan(3x^2)}{x}\\)",
     "\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\cot(3x^2)}{x}\\)"],
    "Use logarithmic differentiation. Taking the natural logarithm of both sides: \\(\\ln y = \\ln x \\cdot \\ln\\left(\\cos(3x^2)\\right)\\). Differentiating, with the product rule on the right: \\[ \\frac{y'}{y} = \\frac{1}{x} \\ln\\left(\\cos(3x^2)\\right) + \\ln x \\cdot \\frac{-\\sin(3x^2)}{\\cos(3x^2)} \\cdot 6x = \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x} \\] Multiplying by \\(y\\) gives <b>\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x}\\)</b>.",
    {src:"CPT-C Q2E"});}
]));
E("cpt-s-deriv-log-diff",7,["3.45"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\left(\\sin(5x^2)\\right)^{\\ln x}\\)",
    "\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x}\\)",
    ["\\(\\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x}\\)",
     "\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) - 10x^2 \\ln x \\cot(5x^2)}{x}\\)",
     "\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\tan(5x^2)}{x}\\)"],
    "Use logarithmic differentiation. Taking the natural logarithm of both sides: \\(\\ln y = \\ln x \\cdot \\ln\\left(\\sin(5x^2)\\right)\\). Differentiating, with the product rule on the right: \\[ \\frac{y'}{y} = \\frac{1}{x} \\ln\\left(\\sin(5x^2)\\right) + \\ln x \\cdot \\frac{\\cos(5x^2)}{\\sin(5x^2)} \\cdot 10x = \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x} \\] Multiplying by \\(y\\) gives <b>\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x}\\)</b>.",
    {src:"CPT-S P9"});}
]));
/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-deriv-log-diff","cpt-s-deriv-log-diff"].indexOf(e.id)>=0)e.cpt=true;});

/* ----- bank-u8.js ----- */
// Math 3208 Unit 8 Antidifferentiation and Integration question bank
// CRMARKS: u8-general-antiderivative=3
// CRMARKS: u8-particular-solution=2
// CRMARKS: u8-motion-velocity=2
// CRMARKS: u8-motion-acceleration=3
// CRMARKS: u8-area-estimate=1
// CRMARKS: u8-riemann-convert=2
// CRMARKS: u8-definite-eval=2
// CRMARKS: u8-area-under=2
// CRMARKS: u8-area-between=3
// CRMARKS: u8-wcr-integral-properties-value=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u8-antiderivative-meaning=2
// CRMARKS: u8-notation=2
// CRMARKS: u8-properties=2
// CRMARKS: u8-add-general-antiderivative-power=2
// CRMARKS: u8-add-notation-correct-equation=2
// CRMARKS: u8-add-antiderivative-linear-combination=2
// CRMARKS: u8-add-particular-constant=2
// CRMARKS: u8-add-estimate-expression=2
// BIMODAL: u8-riemann-convert=b
// BIMODAL: u8-general-antiderivative=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u8-antiderivative-meaning=b
// BIMODAL: u8-notation=b
// BIMODAL: u8-properties=b
// BIMODAL: u8-add-general-antiderivative-power=b
// BIMODAL: u8-add-notation-correct-equation=b
// BIMODAL: u8-add-antiderivative-linear-combination=b
// BIMODAL: u8-add-particular-constant=b
// BIMODAL: u8-add-estimate-expression=b
/* ================= Unit 8: Antidifferentiation and Integration (MA3208.4.1 to 4.12) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 8 (Antidifferentiation and Integration), tranche 2 entries.
   Format per brief-common.md. FR(n,d) is defined in the bank source and returns
   the raw \frac fragment; it is used only inside math segments.
   Term objects used by the antiderivative generator and carried in params so
   keys can be verified by differentiating them:
     {k:'p', c, n} = c*x^n    {k:'r', c} = c/x      {k:'q', c} = c/x (output form)
     {k:'e', c, b} = c*e^(bx) {k:'s', c, b} = c*sin(bx)   {k:'c', c, b} = c*cos(bx)
     {k:'l', c} = c*ln|x|                                                          */

/* ---------- shared helpers (u8-prefixed, top level) ---------- */
function u8P(cs, vn){ // polynomial from coefficients, highest degree first
  if(vn===undefined)vn="x";
  var n=cs.length-1, parts=[], i, c, p, t;
  for(i=0;i<cs.length;i++){ c=cs[i]; if(c===0)continue; p=n-i;
    if(p===0) t=""+Math.abs(c);
    else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?vn:vn+"^{"+p+"}");
    parts.push({neg:c<0, term:t});
  }
  if(!parts.length) return "0";
  var s=parts[0].neg?"-"+parts[0].term:parts[0].term;
  for(var j=1;j<parts.length;j++) s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;
  return s;
}
function u8FracMag(v){ // magnitude of a coefficient as integer or \frac string
  var a=Math.abs(v);
  if(Math.abs(a-Math.round(a))<1e-9) return ""+Math.round(a);
  var dens=[2,3,4,6,8], d, num;
  for(var i=0;i<dens.length;i++){ d=dens[i]; num=a*d; if(Math.abs(num-Math.round(num))<1e-9) return FR(""+Math.round(num), ""+d); }
  return fmt(a);
}
function u8PFr(cs, vn){ // polynomial whose coefficients may be simple fractions
  if(vn===undefined)vn="x";
  var n=cs.length-1, parts=[], i, c, p, mag, t;
  for(i=0;i<cs.length;i++){ c=cs[i]; if(Math.abs(c)<1e-12)continue; p=n-i; mag=u8FracMag(c);
    if(p===0) t=mag;
    else { var base=(p===1?vn:vn+"^{"+p+"}"); t=(mag==="1"?"":mag)+base; if(mag==="1") t=base; }
    parts.push({neg:c<0, term:t});
  }
  if(!parts.length) return "0";
  var s=parts[0].neg?"-"+parts[0].term:parts[0].term;
  for(var j=1;j<parts.length;j++) s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;
  return s;
}
function u8TermParts(t, vn){
  var a=Math.abs(t.c), body;
  if(t.k==='p'){
    if(t.n===0) body=""+a;
    else { var base=(t.n===1?vn:vn+"^{"+t.n+"}"); body=(a===1?"":a)+base; }
  } else if(t.k==='r' || t.k==='q'){
    body=(a===1?FR("1",vn):FR(""+a,vn));
  } else if(t.k==='l'){
    body=(a===1?"":a)+"\\ln|"+vn+"|";
  } else if(t.k==='e'){
    body=(a===1?"":a)+"e^{"+(t.b===1?vn:t.b+vn)+"}";
  } else if(t.k==='s'){
    body=(a===1?"":a)+"\\sin"+(t.b===1?" "+vn:"("+t.b+vn+")");
  } else if(t.k==='c'){
    body=(a===1?"":a)+"\\cos"+(t.b===1?" "+vn:"("+t.b+vn+")");
  }
  return {neg:t.c<0, body:body};
}
function u8JoinTerms(terms, vn){
  var parts=terms.map(function(t){return u8TermParts(t, vn);});
  if(!parts.length) return "0";
  var s=parts[0].neg?"-"+parts[0].body:parts[0].body;
  for(var j=1;j<parts.length;j++) s+=parts[j].neg?" - "+parts[j].body:" + "+parts[j].body;
  return s;
}
function u8Anti(t){ // antiderivative of one term (coefficients integral by construction)
  if(t.k==='p') return (t.n===-2) ? {k:'q', c:-t.c} : {k:'p', c:t.c/(t.n+1), n:t.n+1};
  if(t.k==='r') return {k:'l', c:t.c};
  if(t.k==='e') return {k:'e', c:t.c/t.b, b:t.b};
  if(t.k==='s') return {k:'c', c:-t.c/t.b, b:t.b};
  if(t.k==='c') return {k:'s', c:t.c/t.b, b:t.b};
  return t;
}
function u8Deriv(t){ // derivative of one term, or null if it vanishes
  if(t.k==='p'){ if(t.n===0) return null; return {k:'p', c:t.c*t.n, n:t.n-1}; }
  if(t.k==='r') return {k:'p', c:-t.c, n:-2};
  if(t.k==='e') return {k:'e', c:t.c*t.b, b:t.b};
  if(t.k==='s') return {k:'c', c:t.c*t.b, b:t.b};
  if(t.k==='c') return {k:'s', c:-t.c*t.b, b:t.b};
  return t;
}
function u8ErrAnti(t){ // the designated-term error: antiderivative with the division skipped
  if(t.k==='p') return {k:'p', c:t.c*(t.n+1), n:t.n+1};
  if(t.k==='e') return {k:'e', c:t.c, b:t.b};
  if(t.k==='s') return {k:'c', c:-t.c, b:t.b};
  if(t.k==='c') return {k:'s', c:t.c, b:t.b};
  return u8Anti(t);
}

/* ---------- 4.1: meaning of antiderivative (L1, var) ---------- */
// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u8-riemann-convert=Riemann sum read as a definite integral; the conversion indicator 4.9 names
// LEVELBASIS: u8-area-between=intersections, then integrate top minus bottom; the performance indicator 4.12 names
E("u8-antiderivative-meaning",8,["4.1"],1,"var",varset([
  function(){return mcq("Which statement explains what it means to say that \\( F(x) = x^3 - 4x \\) is an antiderivative of \\( f(x) = 3x^2 - 4 \\)?",
    "Differentiating \\( F \\) gives \\( f \\), because the derivative of \\( x^3 - 4x \\) is \\( 3x^2 - 4 \\)",
    ["Differentiating \\( f \\) gives \\( F \\), because the derivative of \\( 3x^2 - 4 \\) is \\( x^3 - 4x \\)",
     "Multiplying \\( F \\) by \\( f \\) gives a constant, because the two functions undo each other",
     "Substituting \\( F \\) into \\( f \\) gives zero, because the two functions cancel each other"],
    "An antiderivative is found by reversing differentiation: \\( F \\) is an antiderivative of \\( f \\) exactly when \\( F'(x) = f(x) \\). Differentiating \\( x^3 - 4x \\) gives \\( 3x^2 - 4 \\), which is \\( f \\). The relationship is that <b>differentiating \\( F \\) gives \\( f \\)</b>.",{});},
  function(){return mcq("If \\( F \\) and \\( G \\) are both antiderivatives of the same continuous function \\( f \\) on an interval, how are \\( F \\) and \\( G \\) related?",
    "They differ by a constant: \\( G(x) = F(x) + C \\) for some constant \\( C \\)",
    ["They are equal at every point: \\( G(x) = F(x) \\) for every value of \\( x \\)",
     "One is the derivative of the other: \\( G(x) = F'(x) \\) at every point",
     "Their product is a constant: \\( F(x) \\cdot G(x) = C \\) for some constant \\( C \\)"],
    "Two functions with the same derivative everywhere on an interval can only differ by a constant, since the derivative of their difference is zero. So <b>\\( F \\) and \\( G \\) differ by a constant</b>, which is why the general antiderivative is written with a \\( + C \\).",{});},
  function(){return mcq("To check that \\( F(x) = \\left( x^2 + 1 \\right)^3 \\) is an antiderivative of \\( f(x) = 6x \\left( x^2 + 1 \\right)^2 \\), what should you do?",
    "Differentiate \\( F(x) \\) and confirm that the result is \\( f(x) \\)",
    ["Differentiate \\( f(x) \\) and confirm that the result is \\( F(x) \\)",
     "Evaluate \\( F(x) \\) and \\( f(x) \\) at \\( x = 0 \\) and confirm they agree",
     "Evaluate \\( F(x) \\) and \\( f(x) \\) at \\( x = 1 \\) and confirm they agree"],
    "The defining property of an antiderivative is \\( F'(x) = f(x) \\), and the chain rule gives \\( \\frac{d}{dx} \\left( x^2 + 1 \\right)^3 = 3 \\left( x^2 + 1 \\right)^2 (2x) = 6x \\left( x^2 + 1 \\right)^2 \\). Checking an antiderivative always means <b>differentiating it and confirming the result is the original function</b>.",{});},
  function(){return mcq("Every antiderivative of \\( f(x) = 2x \\) has the form",
    "\\( x^2 + C \\), where \\( C \\) is any constant",
    ["\\( x^2 \\), with the constant already fixed at 0",
     "\\( 2x^2 + C \\), where \\( C \\) is any constant",
     "\\( 2 + C \\), where \\( C \\) is any constant"],
    "An antiderivative of \\( 2x \\) is \\( x^2 \\), since the derivative of \\( x^2 \\) is \\( 2x \\). Because adding a constant never changes a derivative, every constant gives another antiderivative, so the full family is <b>\\( x^2 + C \\)</b>.",{});},
  function(){return mcq("Saying that \\( F \\) is an antiderivative of \\( f \\) on an interval means that",
    "\\( F'(x) = f(x) \\) at every point of the interval",
    ["\\( F(x) = f'(x) \\) at every point of the interval",
     "\\( F(x) = f(x) + C \\) at every point of the interval",
     "\\( F'(x) = f'(x) \\) at every point of the interval"],
    "The phrase is a statement about derivatives: \\( F \\) earns the name antiderivative of \\( f \\) because differentiating \\( F \\) returns \\( f \\) everywhere on the interval. The meaning is <b>\\( F'(x) = f(x) \\) at every point of the interval</b>.",{});}
]));

/* ---------- 4.3: notation (L1, var) ---------- */
E("u8-notation",8,["4.3"],1,"var",varset([
  function(){return mcq("In the statement \\( \\int 4x^3 \\, dx = x^4 + C \\), the symbol \\( dx \\) indicates",
    "the variable with respect to which the antidifferentiation is performed",
    ["a constant whose value is determined later from extra conditions",
     "a factor that is multiplied by the integrand before antidifferentiating",
     "the value at which the antiderivative is to be evaluated afterwards"],
    "The differential \\( dx \\) names the variable of integration: it says the antidifferentiation is with respect to \\( x \\). It is not a factor to multiply and not a value to substitute. The symbol indicates <b>the variable with respect to which the antidifferentiation is performed</b>.",{});},
  function(){return mcq("The notation \\( \\int \\cos x \\, dx \\) stands for",
    "the family of all possible antiderivatives of \\( \\cos x \\)",
    ["the derivative of \\( \\cos x \\) with respect to \\( x \\)",
     "the single function \\( \\sin x \\), with no other possibilities",
     "the area under \\( \\cos x \\) between two stated limits"],
    "An indefinite integral, written with the integral sign and no limits, names the whole family of antiderivatives; for \\( \\cos x \\) that family is \\( \\sin x + C \\). The notation stands for <b>the family of all antiderivatives of \\( \\cos x \\)</b>. Areas use a definite integral, which carries limits.",{});},
  function(){return mcq("A student writes \\( \\int x^2 \\, dx = \\frac{x^3}{3} \\). What is missing from the result?",
    "The constant of integration: the result should end with \\( + C \\)",
    ["The differential: the result should end with the symbol \\( dx \\)",
     "The limits of integration: the result should carry limits on the sign",
     "The denominator: the result should divide by 2 instead of by 3"],
    "The antiderivative \\( \\frac{x^3}{3} \\) is only one member of the family; every constant added to it has the same derivative, so the indefinite integral is incomplete until the constant of integration appears. What is missing is <b>the \\( + C \\)</b>. The denominator 3 is correct, and limits belong to definite integrals.",{});},
  function(){return mcq("The \\( + C \\) in \\( \\int f(x) \\, dx = F(x) + C \\) is needed because",
    "differentiation removes constants, so every constant gives an antiderivative",
    ["antidifferentiation adds a constant, so the constant appears once in each term",
     "integration is done in stages, so one constant is added at the end of each stage",
     "the integral sign represents a sum, so a constant is added as the final term"],
    "A constant term differentiates to zero, so \\( F(x) + C \\) has derivative \\( f(x) \\) for every value of \\( C \\). The indefinite integral must allow all of them at once. The \\( + C \\) is needed because <b>differentiation removes constants, so every constant gives an antiderivative</b>.",{});},
  function(){return mcq("Which statement uses antiderivative notation correctly?",
    "\\( \\int 6x \\, dx = 3x^2 + C \\), since \\( 3x^2 \\) differentiates back to \\( 6x \\)",
    ["\\( \\int 6x \\, dx = 6 + C \\), since \\( 6x \\) differentiates to the constant \\( 6 \\)",
     "\\( \\int 6x \\, dx = 3x^2 \\), since one antiderivative is enough for the notation",
     "\\( \\int 6x \\, dx = \\frac{6x^2}{2x} \\), since the \\( dx \\) cancels with the \\( x \\)"],
    "Notation for an indefinite integral must give the family of functions whose derivative is the integrand, constant included. Since \\( \\frac{d}{dx} \\left( 3x^2 + C \\right) = 6x \\), the correct statement is <b>\\( \\int 6x \\, dx = 3x^2 + C \\)</b>.",{});}
]));

/* ---------- 4.4: properties (L1, var) ---------- */
E("u8-properties",8,["4.4"],1,"var",varset([
  function(){return mcq("If \\( \\int g(x) \\, dx = G(x) + C \\), then \\( \\int 5g(x) \\, dx \\) equals",
    "\\( 5G(x) + C \\)",
    ["\\( G(5x) + C \\)",
     "\\( 5G(5x) + C \\)",
     "\\( \\frac{G(x)}{5} + C \\)"],
    "A constant factor passes through antidifferentiation unchanged: differentiating \\( 5G(x) \\) gives \\( 5g(x) \\). So \\( \\int 5g(x) \\, dx \\) equals <b>\\( 5G(x) + C \\)</b>.",{});},
  function(){return mcq("If \\( F \\) is an antiderivative of \\( f \\) and \\( G \\) is an antiderivative of \\( g \\), then an antiderivative of \\( f(x) + g(x) \\) is",
    "\\( F(x) + G(x) \\)",
    ["\\( F(x) \\cdot G(x) \\)",
     "\\( F(x) - G(x) \\)",
     "\\( F \\left( G(x) \\right) \\)"],
    "The derivative of a sum is the sum of the derivatives, so antidifferentiation also works term by term: differentiating \\( F(x) + G(x) \\) gives \\( f(x) + g(x) \\). An antiderivative of the sum is <b>\\( F(x) + G(x) \\)</b>.",{});},
  function(){return mcq("Which statement about antidifferentiation is correct?",
    "The antiderivative of a sum is the sum of the antiderivatives of each term",
    ["The antiderivative of a product is the product of the antiderivatives",
     "The power rule for antidifferentiation also works for the exponent \\( -1 \\)",
     "Antidifferentiating a constant multiple means dividing by that constant"],
    "Antidifferentiation distributes over sums and differences, and constant multiples factor out. There is no product rule for antiderivatives, and the power rule cannot be used at exponent \\( -1 \\) (that case gives a logarithm). The correct statement is that <b>the antiderivative of a sum is the sum of the antiderivatives</b>.",{});},
  function(){return mcq("There is no product rule for antidifferentiation. To antidifferentiate \\( (x + 1)(x + 2) \\), you should first",
    "expand the product into a polynomial, then antidifferentiate term by term",
    ["antidifferentiate each factor separately, then multiply the two results",
     "antidifferentiate each factor separately, then add the two results together",
     "divide the antiderivative of the first factor by the second factor"],
    "Since products cannot be antidifferentiated factor by factor, the product must be turned into a sum first: \\( (x + 1)(x + 2) = x^2 + 3x + 2 \\), and polynomials antidifferentiate term by term. You should first <b>expand the product into a polynomial</b>.",{});}
]));

/* ---------- 4.2: general antiderivative (L2, gen) ---------- */
E("u8-general-antiderivative",8,["4.2"],2,"gen",function(){
  function nz(a,b){ var v=0; while(v===0) v=ri(a,b); return v; }
  function attempt(){
    var mode=ri(0,3), terms=[], desig=0, i;
    if(mode===0){ // polynomial
      var n1=pick([2,3]), c1=(n1+1)*nz(-3,3);
      terms.push({k:'p', c:c1, n:n1}); desig=0;
      terms.push({k:'p', c:2*nz(-4,4), n:1});
      if(Math.random()<0.6) terms.push({k:'p', c:nz(-9,9), n:0});
      if(Math.random()<0.4) terms.push({k:'p', c:nz(-6,6), n:-2});
    } else if(mode===1){ // trig pair
      terms.push({k:'s', c:2*nz(-4,4), b:2}); desig=0;
      var b2=pick([1,2]); terms.push({k:'c', c:(b2===2?2*nz(-4,4):nz(-6,6)), b:b2});
      if(Math.random()<0.5) terms.push({k:'p', c:nz(-6,6), n:0});
    } else if(mode===2){ // exponential plus polynomial term
      var b1=pick([2,3]); terms.push({k:'e', c:b1*nz(-3,3), b:b1}); desig=0;
      var n2=pick([1,2]); terms.push({k:'p', c:(n2+1)*nz(-3,3), n:n2});
      if(Math.random()<0.5) terms.push({k:'p', c:nz(-9,9), n:0});
    } else { // reciprocal plus polynomial term
      terms.push({k:'r', c:nz(-6,6)});
      var n3=pick([1,2]); terms.push({k:'p', c:(n3+1)*nz(-3,3), n:n3}); desig=1;
      if(Math.random()<0.5) terms.push({k:'p', c:nz(-9,9), n:0});
    }
    var keyT=terms.map(u8Anti);
    var derT=terms.map(u8Deriv).filter(function(t){return t!==null;});
    var flipT=keyT.map(function(t,i){ return i===0 ? {k:t.k, c:-t.c, b:t.b, n:t.n} : t; });
    var errT=keyT.map(function(t,i){ return i===desig ? u8ErrAnti(terms[desig]) : t; });
    var ks=u8JoinTerms(keyT,"x"), d1=u8JoinTerms(derT,"x"), d2=u8JoinTerms(flipT,"x"), d3=u8JoinTerms(errT,"x");
    var all=[ks,d1,d2,d3];
    if(new Set(all).size!==4) return null;
    return {terms:terms, keyT:keyT, derT:derT, flipT:flipT, errT:errT, ks:ks, d1:d1, d2:d2, d3:d3, mode:mode};
  }
  var A=null, guard=0;
  while(!A && guard<60){ A=attempt(); guard++; }
  var fStr=u8JoinTerms(A.terms,"x");
  var useInt=Math.random()<0.5;
  var prompt=useInt
    ? "Evaluate \\( \\int \\left( "+fStr+" \\right) \\, dx \\)."
    : "Find the general antiderivative of \\( f(x) = "+fStr+" \\).";
  var sol="Antidifferentiate term by term: raise each power by 1 and divide by the new power, divide by the coefficient of \\( x \\) inside each sine, cosine, or exponential, and give \\( \\frac{1}{x} \\) a logarithm. \\[ \\begin{aligned} \\int \\left( "+fStr+" \\right) \\, dx &= "+A.ks+" + C \\end{aligned} \\] Differentiating the result term by term returns the integrand, which confirms it. The general antiderivative is <b>\\( "+A.ks+" + C \\)</b>.";
  return mcq(prompt, "\\( "+A.ks+" + C \\)",
    ["\\( "+A.d1+" + C \\)", "\\( "+A.d2+" + C \\)", "\\( "+A.d3+" + C \\)"],
    sol, {mode:A.mode, terms:A.terms, keyT:A.keyT, d1T:A.derT, d2T:A.flipT, d3T:A.errT});
});

/* ---------- 4.5: particular solution (L2, gen, numq) ---------- */
E("u8-particular-solution",8,["4.5"],2,"gen",function(){
  var a=3*pick([-2,-1,1,2]), b=2*ri(-4,4), c=ri(-6,6);
  var x0=pick([-1,0,1,2]), x1=x0+pick([-3,-2,2,3]);
  function F(x, C){ return a/3*x*x*x + b/2*x*x + c*x + C; }
  var Cval=ri(-8,8), B=F(x0, Cval), ans=F(x1, Cval);
  var fCs=[a,b,c], FCs=[a/3, b/2, c];
  var given=Math.random()<0.5;
  var prompt, solHead;
  if(given){
    prompt="The general antiderivative of \\( f(x) = "+u8P(fCs)+" \\) is \\( F(x) = "+u8P(FCs.concat([0])).replace(/ \+ 0$/,"")+" + C \\). Given that \\( F("+x0+") = "+B+" \\), find \\( F("+x1+") \\).";
    solHead="Use the condition to pin down the constant, then evaluate.";
  } else {
    prompt="A function \\( f \\) satisfies \\( f'(x) = "+u8P(fCs)+" \\) and \\( f("+x0+") = "+B+" \\). Find \\( f("+x1+") \\).";
    solHead="Antidifferentiate to get the family, use the condition to pin down the constant, then evaluate.";
  }
  var sol=solHead+" \\[ \\begin{aligned} F(x) &= "+u8PFr(FCs.concat([0]))+" + C \\\\ F("+x0+") &= "+F(x0,0)+" + C = "+B+" \\\\ C &= "+Cval+" \\\\ F("+x1+") &= "+ans+" \\end{aligned} \\] The value is <b>"+ans+"</b>.";
  return numq(prompt, ans, 0.011, sol, {coeffs:fCs, x0:x0, B:B, x1:x1});
});

/* ---------- 4.6: motion from velocity (L2, gen, numq) ---------- */
E("u8-motion-velocity",8,["4.6"],2,"gen",function(){
  var a=3*pick([-2,-1,1,2]), b=2*ri(-4,4), c=ri(-5,5);
  var T=pick([2,3,4]), s0=ri(-6,9);
  function v(t){ return a*t*t + b*t + c; }
  function S(t){ return a/3*t*t*t + b/2*t*t + c*t + s0; }
  var disp=S(T)-s0, pos=S(T), askPos=Math.random()<0.5;
  var vStr=u8P([a,b,c],"t");
  var prompt, ans, sol;
  if(askPos){
    prompt="A particle moves along a line with velocity \\( v(t) = "+vStr+" \\) metres per second, where \\( t \\) is in seconds. Its position at \\( t = 0 \\) is \\( s(0) = "+s0+" \\) metres. Find its position, in metres, at \\( t = "+T+" \\).";
    ans=pos;
    sol="Position is the antiderivative of velocity, fixed by the initial position. \\[ \\begin{aligned} s(t) &= "+u8PFr([a/3,b/2,c,s0],"t")+" \\\\ s("+T+") &= "+pos+" \\end{aligned} \\] The position at \\( t = "+T+" \\) is <b>"+pos+" metres</b>.";
  } else {
    prompt="A particle moves along a line with velocity \\( v(t) = "+vStr+" \\) metres per second, where \\( t \\) is in seconds. Find its displacement, in metres, over the interval \\( [0, "+T+"] \\).";
    ans=disp;
    sol="Displacement is the definite integral of velocity over the interval. \\[ \\begin{aligned} \\int_{0}^{"+T+"} \\left( "+vStr+" \\right) \\, dt &= \\left[ "+u8PFr([a/3,b/2,c,0],"t")+" \\right]_{0}^{"+T+"} \\\\ &= "+disp+" \\end{aligned} \\] The displacement is <b>"+disp+" metres</b>.";
  }
  return numq(prompt, ans, 0.011, sol, {coeffs:[a,b,c], s0:s0, T:T, askPos:askPos});
});

/* ---------- 4.6: motion from acceleration (L2, gen, numq) ---------- */
E("u8-motion-acceleration",8,["4.6"],2,"gen",function(){
  var p=6*pick([-2,-1,1,2]), q=2*ri(-4,4);
  var v0=ri(-5,8), s0=ri(-4,10), T=pick([2,3]);
  function acc(t){ return p*t + q; }
  function vel(t){ return p/2*t*t + q*t + v0; }
  function pos(t){ return p/6*t*t*t + q/2*t*t + v0*t + s0; }
  var askV=Math.random()<0.5, ans=askV?vel(T):pos(T);
  var aStr=u8P([p,q],"t");
  var prompt="A particle moves along a line with acceleration \\( a(t) = "+aStr+" \\) metres per second squared, where \\( t \\) is in seconds. Its initial velocity is \\( v(0) = "+v0+" \\) metres per second and its initial position is \\( s(0) = "+s0+" \\) metres. Find its "+(askV?"velocity, in metres per second,":"position, in metres,")+" at \\( t = "+T+" \\).";
  var sol="Antidifferentiate twice, using the initial velocity after the first step and the initial position after the second. \\[ \\begin{aligned} v(t) &= "+u8PFr([p/2,q,v0],"t")+" \\\\ s(t) &= "+u8PFr([p/6,q/2,v0,s0],"t")+" \\\\ "+(askV?"v("+T+")":"s("+T+")")+" &= "+ans+" \\end{aligned} \\] The "+(askV?"velocity":"position")+" at \\( t = "+T+" \\) is <b>"+ans+(askV?" metres per second":" metres")+"</b>.";
  return numq(prompt, ans, 0.011, sol, {pq:[p,q], v0:v0, s0:s0, T:T, askV:askV});
});

/* ---------- 4.7: finite-sum area estimate (L2, gen, numq) ---------- */
E("u8-area-estimate",8,["4.7"],1,"gen",function(){
  var quad, h, f, xs=[], vs=[], al, be, ga, okVals=false, guardV=0;
  while(!okVals && guardV<80){
    guardV++;
    quad=Math.random()<0.6;
    if(quad){ al=pick([-1,1,2]); be=ri(-2,3); ga=ri(2,6); h=pick([1,2]); f=function(x){return al*x*x+be*x+ga;}; }
    else { al=0; be=pick([-2,-1,1,2,3]); ga=ri(3,9); h=pick([0.5,1]); f=function(x){return be*x+ga;}; }
    xs=[]; vs=[];
    for(var i=0;i<=4;i++){ xs.push(i*h); vs.push(f(i*h)); }
    okVals=vs.every(function(v){ return v>=1; }); // the stem says "area under the graph": table values stay positive
  }
  var method=pick(["left","right","trap"]);
  var ans;
  if(method==="left") ans=h*(vs[0]+vs[1]+vs[2]+vs[3]);
  else if(method==="right") ans=h*(vs[1]+vs[2]+vs[3]+vs[4]);
  else ans=h*((vs[0]+vs[4])/2 + vs[1]+vs[2]+vs[3]);
  var table=xs.map(function(x,i){ return "\\( f("+fmt(x)+") = "+fmt(vs[i])+" \\)"; }).join(", ");
  var mName=(method==="left"?"left-endpoint":(method==="right"?"right-endpoint":"trapezoidal"));
  var prompt="Values of a continuous function \\( f \\) are given by "+table+". Use the "+mName+" sum with four subintervals to estimate the area under the graph of \\( f \\) from \\( x = 0 \\) to \\( x = "+fmt(4*h)+" \\), in square units.";
  var sumStr;
  if(method==="left") sumStr=fmt(h)+" \\left( "+vs.slice(0,4).map(fmt).join(" + ")+" \\right)";
  else if(method==="right") sumStr=fmt(h)+" \\left( "+vs.slice(1,5).map(fmt).join(" + ")+" \\right)";
  else sumStr=fmt(h)+" \\left( "+fmt((vs[0]+vs[4])/2)+" + "+vs.slice(1,4).map(fmt).join(" + ")+" \\right)";
  var sol="Each subinterval has width \\( \\Delta x = "+fmt(h)+" \\). The "+mName+" sum multiplies the width by the chosen function values and adds. \\[ \\begin{aligned} A &\\approx "+sumStr+" \\\\ &= "+fmt(ans)+" \\end{aligned} \\] The estimated area is <b>"+fmt(ans)+" square units</b>.";
  return numq(prompt, ans, 0.011, sol, {vals:vs, h:h, method:method, coeffs:[al,be,ga]});
});

/* ---------- 4.8, 4.9: Riemann sum to definite integral (L3, gen) ---------- */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 4.9 names this conversion outright; reading delta x and the sample points off the sum is the taught translation.
E("u8-riemann-convert",8,["4.8","4.9"],2,"gen",function(){
  var forms=[
    {id:"sq",   g:function(u){return "\\left( "+u+" \\right)^2";},      gx:"x^2"},
    {id:"cube", g:function(u){return "\\left( "+u+" \\right)^3";},      gx:"x^3"},
    {id:"quart", g:function(u){return "\\left( "+u+" \\right)^4";},     gx:"x^4"},
    {id:"sin",  g:function(u){return "\\sin\\left( "+u+" \\right)";},   gx:"\\sin x"},
    {id:"cos",  g:function(u){return "\\cos\\left( "+u+" \\right)";},   gx:"\\cos x"},
    {id:"exp",  g:function(u){return "e^{"+u+"}";},                     gx:"e^{x}"},
    {id:"sqrt", g:function(u){return "\\sqrt{"+u+"}";},                 gx:"\\sqrt{x}"},
    {id:"rec",  g:function(u){return FR("1",u);},                       gx:FR("1","x")}
  ];
  var fo=pick(forms);
  var a=(fo.id==="rec") ? pick([1,2,3]) : pick([0,1,2,3]);
  var w=pick([1,2,3,4,5]), b=a+w;
  var iw=(w===1 ? "i" : w+"i");
  var u=(a===0) ? FR(iw,"n") : a+" + "+FR(iw,"n");
  var sumStr="\\lim_{n \\to \\infty} \\sum_{i=1}^{n} "+fo.g(u)+" \\cdot "+FR(""+w,"n");
  var prompt="The area under a graph is computed as the limit of a sum: \\[ "+sumStr+" \\] Which definite integral gives this area?";
  function integ(lo, hi, gxx){ return "\\( \\int_{"+lo+"}^{"+hi+"} "+gxx+" \\, dx \\)"; }
  var key=integ(a, b, fo.gx);
  var d1=integ(a, b+w, fo.gx);
  var d2=integ(a+w, b+w, fo.gx);
  var d3=integ(b, a, fo.gx);
  var sol="The sum uses \\( n \\) subintervals of width \\( \\Delta x = \\frac{"+w+"}{n} \\), so the total width covered is \\( "+w+" \\). The sample points start at \\( x = "+a+" \\) and step by \\( \\Delta x \\), so the interval is \\( ["+a+", "+b+"] \\) and the integrand is the same expression with \\( x \\) in place of the sample point. The definite integral is <b>"+key+"</b>.";
  return mcq(prompt, key, [d1, d2, d3], sol, {a:a, b:b, w:w, fid:fo.id});
});

/* ---------- 4.11: definite integral evaluation (L2, gen, numq) ---------- */
E("u8-definite-eval",8,["4.11"],2,"gen",function(){
  var roll=Math.random();
  if(roll<0.5){ // polynomial FTC
    var deg=pick([2,3]);
    var cs=[]; for(var i=0;i<=deg;i++) cs.push(ri(-5,5));
    if(cs[0]===0) cs[0]=pick([-3,-2,2,3]);
    var a=pick([-2,-1,0,1]), b=a+pick([1,2,3]);
    function F(x){ var s=0; for(var i=0;i<cs.length;i++) s+=cs[i]/(cs.length-i)*Math.pow(x, cs.length-i); return s; }
    var ans=F(b)-F(a);
    var FCs=cs.map(function(c,i){ return c/(cs.length-i); }).concat([0]); // trailing constant: u8PFr reads degree from length, and the antiderivative is one degree higher
    var prompt="Evaluate \\( \\int_{"+a+"}^{"+b+"} \\left( "+u8P(cs)+" \\right) \\, dx \\). Give your answer to two decimal places.";
    var sol="Apply the Fundamental Theorem of Calculus: antidifferentiate, then subtract the values at the limits. \\[ \\begin{aligned} \\int_{"+a+"}^{"+b+"} \\left( "+u8P(cs)+" \\right) \\, dx &= \\left[ "+u8PFr(FCs)+" \\right]_{"+a+"}^{"+b+"} \\\\ &= "+fmt(F(b))+" - \\left( "+fmt(F(a))+" \\right) \\\\ &= "+fmt(ans)+" \\end{aligned} \\] The value of the integral is <b>"+fmt(ans)+"</b>.";
    return numq(prompt, ans, 0.011, sol, {kind:"poly", coeffs:cs, a:a, b:b});
  }
  if(roll<0.78){ // property mode on a quadratic with clean values
    var A=3*pick([-2,-1,1,2]), B=2*ri(-3,3);
    var lo=0, mid=pick([1,2]), hi=mid+pick([1,2]);
    function Fp(x){ return A/3*x*x*x + B/2*x*x; }
    var V=Fp(hi)-Fp(lo), W=Fp(mid)-Fp(lo), part=V-W;
    var fStr=u8P([A,B,0]);
    var which=Math.random()<0.5;
    var promptP, ansP, solP;
    if(which){
      promptP="For \\( f(x) = "+fStr+" \\), it is given that \\( \\int_{"+lo+"}^{"+hi+"} f(x) \\, dx = "+V+" \\) and \\( \\int_{"+lo+"}^{"+mid+"} f(x) \\, dx = "+W+" \\). Find \\( \\int_{"+mid+"}^{"+hi+"} f(x) \\, dx \\).";
      ansP=part;
      solP="A definite integral splits at any interior point: the integral over the whole interval is the sum of the integrals over the parts. \\[ \\begin{aligned} \\int_{"+mid+"}^{"+hi+"} f(x) \\, dx &= \\int_{"+lo+"}^{"+hi+"} f(x) \\, dx - \\int_{"+lo+"}^{"+mid+"} f(x) \\, dx \\\\ &= "+V+" - "+(W<0?"\\left( "+W+" \\right)":""+W)+" \\\\ &= "+part+" \\end{aligned} \\] The value is <b>"+part+"</b>.";
    } else {
      promptP="For \\( f(x) = "+fStr+" \\), it is given that \\( \\int_{"+lo+"}^{"+hi+"} f(x) \\, dx = "+V+" \\). Find \\( \\int_{"+hi+"}^{"+lo+"} f(x) \\, dx \\).";
      ansP=-V;
      solP="Reversing the limits of a definite integral negates its value, since the antiderivative is then subtracted in the opposite order. \\[ \\begin{aligned} \\int_{"+hi+"}^{"+lo+"} f(x) \\, dx &= -\\int_{"+lo+"}^{"+hi+"} f(x) \\, dx \\\\ &= -\\left( "+V+" \\right) = "+(-V)+" \\end{aligned} \\] The value is <b>"+(-V)+"</b>.";
    }
    return numq(promptP, ansP, 0.011, solP, {kind:"prop", coeffs:[A,B,0], lo:lo, mid:mid, hi:hi, which:which});
  }
  // curated trig / exponential / reciprocal cases
  var cases=[
    {fid:"sin", s:"\\sin x",        a:0, b:Math.PI,   as:"0", bs:"\\pi",               val:2},
    {fid:"cos", s:"\\cos x",        a:0, b:Math.PI/2, as:"0", bs:FR("\\pi","2"),       val:1},
    {fid:"sin", s:"\\sin x",        a:0, b:Math.PI/2, as:"0", bs:FR("\\pi","2"),       val:1},
    {fid:"cos", s:"\\cos x",        a:0, b:Math.PI,   as:"0", bs:"\\pi",               val:0},
    {fid:"sec2", s:"\\sec^2 x",     a:0, b:Math.PI/4, as:"0", bs:FR("\\pi","4"),       val:1},
    {fid:"sin", s:"\\sin x",        a:Math.PI/6, b:Math.PI/2, as:FR("\\pi","6"), bs:FR("\\pi","2"), val:Math.cos(Math.PI/6)},
    {fid:"exp", s:"e^{x}",          a:0, b:Math.log(2), as:"0", bs:"\\ln 2",           val:1},
    {fid:"rec", s:FR("1","x"),      a:1, b:Math.E,    as:"1", bs:"e",                  val:1},
    {fid:"rec", s:FR("1","x"),      a:1, b:Math.E*Math.E, as:"1", bs:"e^2",            val:2}
  ];
  var C=pick(cases);
  var antiStr={sin:"-\\cos x", cos:"\\sin x", sec2:"\\tan x", exp:"e^{x}", rec:"\\ln|x|"}[C.fid];
  var prompt2="Evaluate \\( \\int_{"+C.as+"}^{"+C.bs+"} "+C.s+" \\, dx \\). Give your answer to two decimal places.";
  var sol2="Antidifferentiate and apply the Fundamental Theorem of Calculus. \\[ \\begin{aligned} \\int_{"+C.as+"}^{"+C.bs+"} "+C.s+" \\, dx &= \\left[ "+antiStr+" \\right]_{"+C.as+"}^{"+C.bs+"} \\\\ &= "+fmt(C.val)+" \\end{aligned} \\] The value of the integral is <b>"+fmt(C.val)+"</b>.";
  return numq(prompt2, C.val, 0.011, sol2, {kind:"cur", fid:C.fid, a:C.a, b:C.b});
});

/* ---------- 4.10, 4.11: area under a polynomial (L2, gen, numq) ---------- */
E("u8-area-under",8,["4.10","4.11"],2,"gen",function(){
  var mode=ri(0,2), cs, a, b;
  if(mode===0){ var c0=pick([1,2,3,4,5,8]); cs=[1,0,c0]; a=pick([-2,-1,0]); b=a+pick([2,3,4]); }
  else if(mode===1){ var hh=pick([-1,0,1]), kk=pick([1,2,3]); cs=[1,-2*hh,hh*hh+kk]; a=hh-1; b=hh+pick([2,3,4]); }
  else { var m=pick([1,2]), c1=pick([1,2,3]); cs=[m,c1]; a=pick([0,1,2]); b=a+pick([2,3]); }
  function f(x){ var s=0; for(var i=0;i<cs.length;i++) s+=cs[i]*Math.pow(x, cs.length-1-i); return s; }
  function F(x){ var s=0; for(var i=0;i<cs.length;i++) s+=cs[i]/(cs.length-i)*Math.pow(x, cs.length-i); return s; }
  var ans=F(b)-F(a);
  var FCs=cs.map(function(c,i){ return c/(cs.length-i); }).concat([0]); // trailing constant: u8PFr reads degree from length, and the antiderivative is one degree higher
  var prompt="Find the area, in square units, under the graph of \\( f(x) = "+u8P(cs)+" \\) from \\( x = "+a+" \\) to \\( x = "+b+" \\). Give your answer to two decimal places.";
  var sol="The function is positive on the whole interval, so the area is the definite integral of \\( f \\). \\[ \\begin{aligned} A &= \\int_{"+a+"}^{"+b+"} \\left( "+u8P(cs)+" \\right) \\, dx \\\\ &= \\left[ "+u8PFr(FCs)+" \\right]_{"+a+"}^{"+b+"} \\\\ &= "+fmt(ans)+" \\end{aligned} \\] The area is <b>"+fmt(ans)+" square units</b>.";
  return numq(prompt, ans, 0.011, sol, {coeffs:cs, a:a, b:b});
});

/* ---------- 4.12: area between two polynomials (L3, gen, numq) ---------- */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 4.12 names the performance; find the intersections and integrate the difference is the taught chain, identical every deal.
E("u8-area-between",8,["4.12"],2,"gen",function(){
  var combos=[[2,3],[3,1],[3,2],[4,3],[3,4]];
  var combo=pick(combos), wdt=combo[0], k=combo[1];
  var r1=pick([-3,-2,-1,0]), r2=r1+wdt;
  var gMode=ri(0,2), gCs;
  if(gMode===0) gCs=[pick([-2,-1,1,2]), pick([-4,-2,0,2,4])];           // linear bottom
  else if(gMode===1) gCs=[pick([2,3,4,5])];                              // positive constant bottom
  else gCs=[1, pick([-2,0,2]), pick([-3,0,3])];                          // quadratic bottom
  // difference d(x) = k*(x - r1)*(r2 - x) = -k x^2 + k(r1+r2) x - k r1 r2
  var dCs=[-k, k*(r1+r2), -k*r1*r2];
  function pad(cs){ while(cs.length<3) cs=[0].concat(cs); return cs; }
  var gp=pad(gCs.slice());
  var fCs=[gp[0]+dCs[0], gp[1]+dCs[1], gp[2]+dCs[2]];
  var area=k*Math.pow(wdt,3)/6;
  var prompt="Find the area, in square units, of the region enclosed by the graphs of \\( f(x) = "+u8P(fCs)+" \\) and \\( g(x) = "+u8P(gCs)+" \\). Give your answer to two decimal places.";
  var sol="The curves meet where \\( f(x) = g(x) \\), that is, where \\( "+u8P(dCs)+" = 0 \\), giving \\( x = "+r1+" \\) and \\( x = "+r2+" \\). Between those points \\( f \\) lies above \\( g \\), so the area is the integral of the difference. \\[ \\begin{aligned} A &= \\int_{"+r1+"}^{"+r2+"} \\left( "+u8P(dCs)+" \\right) \\, dx \\\\ &= "+fmt(area)+" \\end{aligned} \\] The enclosed area is <b>"+fmt(area)+" square units</b>.";
  return numq(prompt, area, 0.011, sol, {fCs:fCs, gCs:gCs, r1:r1, r2:r2});
});

/* Bimodal build additions (Nov 19, 2026): one written-form entry for Unit 8 on indicators 4.4 and 4.11, which carry no written entry and one written entry respectively, and five selected-response entries placed one each on the thinnest indicators 4.2, 4.3, 4.4, 4.5 and 4.7. SME-flagged for the specialist pass. */
E("u8-wcr-integral-properties-value",8,["4.4","4.11"],2,"gen",function(){
  var a0=ri(-2,1), c0=a0+ri(1,3), b0=c0+ri(1,3);
  var al=ri(2,5), be=ri(2,5);
  var F1=ri(-9,12), F2=ri(-9,12), G1=ri(-9,12);
  var part1=al*(F1-F2), part2=-be*G1, ans=part1+part2;
  function par(n){return n<0?"\\left("+n+"\\right)":""+n;}
  var expr="\\int_{"+c0+"}^{"+b0+"} "+al+" f(x) \\, dx + \\int_{"+b0+"}^{"+a0+"} "+be+" g(x) \\, dx";
  var sol="A constant factor moves outside an integral, an integral splits at an interior point, and reversing the limits changes the sign: \\[ \\begin{aligned} "+expr+" &= "+al+"\\left( "+F1+" - "+par(F2)+" \\right) - "+be+" \\times "+par(G1)+" \\\\ &= "+part1+" + "+par(part2)+" \\\\ &= "+ans+" \\end{aligned} \\] The value is <b>"+ans+"</b>.";
  return numq("It is given that \\(\\int_{"+a0+"}^{"+b0+"} f(x) \\, dx = "+F1+"\\), \\(\\int_{"+a0+"}^{"+c0+"} f(x) \\, dx = "+F2+"\\), and \\(\\int_{"+a0+"}^{"+b0+"} g(x) \\, dx = "+G1+"\\). Evaluate \\("+expr+"\\).",ans,0.011,sol,{a0:a0,c0:c0,b0:b0,al:al,be:be,F1:F1,F2:F2,G1:G1});
});
E("u8-add-general-antiderivative-power",8,["4.2"],2,"gen",function(){
  var n=pick([2,3,4]), m=0;
  do{m=ri(-4,5);}while(m===0);
  var A=(n+1)*m, B=0;
  do{B=ri(-9,9);}while(B===0);
  var fT=[{k:'p',c:A,n:n},{k:'p',c:B,n:0}];
  var keyT=[{k:'p',c:m,n:n+1},{k:'p',c:B,n:1}];
  var d1T=[{k:'p',c:A*n,n:n-1}];
  var d2T=[{k:'p',c:-m,n:n+1},{k:'p',c:B,n:1}];
  var d3T=[{k:'p',c:A,n:n+1},{k:'p',c:B,n:1}];
  function opt(T){return "\\( "+u8JoinTerms(T,"x")+" + C \\)";}
  var key=opt(keyT), ds=[opt(d1T),opt(d2T),opt(d3T)];
  var fS=u8JoinTerms(fT,"x");
  var bTerm=(B>0?"+ "+B+"x":"- "+(-B)+"x");
  var sol="Raise each power by \\(1\\) and divide by the new power; a constant term gains a factor of \\(x\\): \\[ \\begin{aligned} \\int \\left( "+fS+" \\right) \\, dx &= \\frac{"+A+"}{"+(n+1)+"}x^{"+(n+1)+"} "+bTerm+" + C \\\\ &= "+u8JoinTerms(keyT,"x")+" + C \\end{aligned} \\] The general antiderivative is <b>"+key+"</b>.";
  return mcq("Find the general antiderivative of \\(f(x) = "+fS+"\\).",key,ds,sol,{n:n,m:m,B:B});
});
E("u8-add-notation-correct-equation",8,["4.3"],2,"gen",function(){
  var a=pick([3,6,9]), b=pick([-6,-4,-2,2,4,6]), c0=ri(-9,9);
  var gT=[{k:'p',c:a,n:2},{k:'p',c:b,n:1}];
  if(c0!==0)gT.push({k:'p',c:c0,n:0});
  var GT=[{k:'p',c:a/3,n:3},{k:'p',c:b/2,n:2}];
  if(c0!==0)GT.push({k:'p',c:c0,n:1});
  var gpT=[{k:'p',c:2*a,n:1},{k:'p',c:b,n:0}];
  var negGT=GT.map(function(t){return {k:'p',c:-t.c,n:t.n};});
  var gS=u8JoinTerms(gT,"x"), GS=u8JoinTerms(GT,"x"), gpS=u8JoinTerms(gpT,"x"), negGS=u8JoinTerms(negGT,"x");
  function eq(rhs){return "\\( \\int \\left( "+gS+" \\right) \\, dx = "+rhs+" \\)";}
  var key=eq(GS+" + C");
  var ds=[eq(GS),eq(gpS+" + C"),eq(negGS+" + C")];
  var sol="Indefinite integral notation must name the whole family of antiderivatives, constant included. Differentiating the stated result returns the integrand: \\[ \\begin{aligned} \\frac{d}{dx} \\left( "+GS+" + C \\right) &= "+gS+" \\end{aligned} \\] The statement that uses the notation correctly is <b>"+key+"</b>.";
  return mcq("Which statement uses antiderivative notation correctly?",key,ds,sol,{a:a,b:b,c0:c0});
});
E("u8-add-antiderivative-linear-combination",8,["4.4"],2,"gen",function(){
  var v=pick(["x","t","u"]), al=ri(2,6), be=ri(2,6);
  if(al===be){be=(al===6?al-1:al+1);}
  var minus=(Math.random()<0.5), sgn=minus?"-":"+";
  function form(c1,c2,sg){return "\\( "+c1+"F("+v+") "+sg+" "+c2+"G("+v+") + C \\)";}
  var key=form(al,be,sgn);
  var ds=[form(al,be,minus?"+":"-"),form(be,al,sgn),"\\( "+FR("F("+v+")",""+al)+" "+sgn+" "+FR("G("+v+")",""+be)+" + C \\)"];
  var sol="A constant factor passes through antidifferentiation unchanged, and the antiderivative of a sum or difference is the sum or difference of the antiderivatives: \\[ \\begin{aligned} \\int \\left( "+al+" f("+v+") "+sgn+" "+be+" g("+v+") \\right) \\, d"+v+" &= "+al+" \\int f("+v+") \\, d"+v+" "+sgn+" "+be+" \\int g("+v+") \\, d"+v+" \\\\ &= "+al+"F("+v+") "+sgn+" "+be+"G("+v+") + C \\end{aligned} \\] The result is <b>"+key+"</b>.";
  return mcq("It is given that \\(\\int f("+v+") \\, d"+v+" = F("+v+") + C\\) and \\(\\int g("+v+") \\, d"+v+" = G("+v+") + C\\). What is \\(\\int \\left( "+al+" f("+v+") "+sgn+" "+be+" g("+v+") \\right) \\, d"+v+"\\)?",key,ds,sol,{v:v,al:al,be:be,minus:minus});
});
E("u8-add-particular-constant",8,["4.5"],2,"gen",function(){
  var A=pick([-6,-4,-2,2,4,6]), B=ri(-6,6), x0=pick([-2,-1,1,2,3]), C=0;
  do{C=ri(-8,8);}while(C===0);
  function F0(x){return (A/2)*x*x + B*x;}
  var Bval=F0(x0)+C;
  var polyT=[{k:'p',c:A/2,n:2}];
  if(B!==0)polyT.push({k:'p',c:B,n:1});
  var polyS=u8JoinTerms(polyT,"x");
  var fT=[{k:'p',c:A,n:1}];
  if(B!==0)fT.push({k:'p',c:B,n:0});
  var fS=u8JoinTerms(fT,"x");
  function optF(cv){var T=polyT.slice();if(cv!==0)T.push({k:'p',c:cv,n:0});return "\\(F(x) = "+u8JoinTerms(T,"x")+" \\)";}
  var cands=[Bval+F0(x0),Bval-F0(-x0),-C], dsC=[], i, extra=3;
  for(i=0;i<cands.length;i++){if(cands[i]!==C&&dsC.indexOf(cands[i])<0)dsC.push(cands[i]);}
  while(dsC.length<3){var cv=C+extra;extra+=4;if(cv!==C&&dsC.indexOf(cv)<0)dsC.push(cv);}
  var key=optF(C), ds=dsC.map(optF);
  function par(n){return n<0?"\\left("+n+"\\right)":""+n;}
  var sol="Antidifferentiate, then use the condition to pin down the constant: \\[ \\begin{aligned} F(x) &= "+polyS+" + C \\\\ F("+x0+") &= "+F0(x0)+" + C = "+Bval+" \\\\ C &= "+Bval+" - "+par(F0(x0))+" = "+C+" \\end{aligned} \\] So the function is <b>"+key+"</b>.";
  return mcq("A function \\(F\\) is an antiderivative of \\(f(x) = "+fS+"\\), and \\(F("+x0+") = "+Bval+"\\). Which function is \\(F\\)?",key,ds,sol,{A:A,B:B,x0:x0,C:C});
});
E("u8-add-estimate-expression",8,["4.7"],2,"gen",function(){
  var h=pick([1,2]), m=ri(1,3), q=ri(2,6), method=pick(["left","right","trap"]);
  var vs=[], i;
  for(i=0;i<=4;i++)vs.push(m*(i*h)+q);
  function sumStr(list){return list.map(function(z){return ""+z;}).join(" + ");}
  var paren={
    left:sumStr(vs.slice(0,4)),
    right:sumStr(vs.slice(1,5)),
    trap:"\\frac{"+vs[0]+" + "+vs[4]+"}{2} + "+sumStr(vs.slice(1,4))
  };
  var exprs={
    left:""+h+" \\left( "+paren.left+" \\right)",
    right:""+h+" \\left( "+paren.right+" \\right)",
    trap:""+h+" \\left( "+paren.trap+" \\right)"
  };
  var sums={left:vs[0]+vs[1]+vs[2]+vs[3],right:vs[1]+vs[2]+vs[3]+vs[4],trap:(vs[0]+vs[4])/2+vs[1]+vs[2]+vs[3]};
  var ans=h*sums[method];
  function stmt(e){return "With four subintervals of width \\( "+h+" \\), the area estimate is \\( "+e+" \\) square units";}
  var key=stmt(exprs[method]);
  var others=["left","right","trap"].filter(function(z){return z!==method;});
  var ds=[stmt(exprs[others[0]]),stmt(exprs[others[1]]),stmt(""+(2*h)+" \\left( "+paren[method]+" \\right)")];
  var mName=(method==="left"?"left-endpoint":(method==="right"?"right-endpoint":"trapezoidal"));
  var table=vs.map(function(val,j){return "\\(f("+fmt(j*h)+") = "+val+"\\)";}).join(", ");
  var sol="Each subinterval has width \\(\\Delta x = "+h+"\\). The "+mName+" sum uses the stated function values with that width: \\[ \\begin{aligned} \\Delta x &= "+h+" \\\\ A &\\approx "+exprs[method]+" \\\\ &= "+fmt(ans)+" \\end{aligned} \\] The correct statement is <b>"+key+"</b>.";
  return mcq("Values of a continuous function \\(f\\) at equally spaced points are given by "+table+". Which statement gives the "+mName+" estimate, using four subintervals, of the area under the graph of \\(f\\) from \\(x = 0\\) to \\(x = "+fmt(4*h)+"\\)?",key,ds,sol,{h:h,m:m,q:q,method:method,vs:vs});
});

/* ----- bank-fix.js ----- */
// Math 3208 Unit 1 and 3 pool fix additions, carried verbatim from the
// standalone app's bank source (bank-src.js), where they follow Unit 8.
// CRMARKS: u1-compose-solve-cr=3
// CRMARKS: u1-domain-count-cr=2
// CRMARKS: u1-decompose-cr=2
// CRMARKS: u1-compose-value-cr=3
// CRMARKS: u1-operation-value-cr=3
// CRMARKS: u1-compose-equation-cr=2
// CRMARKS: u3-hole-value-cr=3
// CRMARKS: u3-asymptote-value-cr=2
// CRMARKS: u3-rational-equation-cr=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-compose-justify=3
// CRMARKS: u3-rational-justify=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-compose-justify=b
// BIMODAL: u3-rational-justify=a
/* Unit test pool fix additions, November 9, 2026 (additions only).
   Units 1 and 3 had no Level 3 layer at all.
   Unit 1: one Level 3 MC generator; Level 3 CR at 3, 2 and 2 marks;
   Level 2 CR at 3, 3 and 2 marks.
   Unit 3: one Level 3 MC generator; Level 3 CR at 3, 2 and 2 marks. */

/* U1 MC. Build the composite and judge its domain (1.5, 1.6, L3) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Despite the name, the delivered item is composition as indicator 1.5 names it (substitute and simplify), with the excluded value tracked in the rational mode.
// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u1-compose-justify=composition by substitution; the performance indicator 1.5 names
// LEVELBASIS: u1-compose-solve-cr=compose, then solve the quadratic; a fixed chain
// LEVELBASIS: u1-domain-count-cr=domain of a composite by one taught routine per mode
// LEVELBASIS: u1-decompose-cr=decomposition with g given; read off f and evaluate
// LEVELBASIS: u3-rational-justify=cancel the common factor and evaluate; the determination indicator 1.9 names
// LEVELBASIS: u3-hole-value-cr=cancel and evaluate at the hole; one taught move
// LEVELBASIS: u3-asymptote-value-cr=ratio of the leading coefficients; one recalled rule
// LEVELBASIS: u3-rational-equation-cr=rational equation solve; the count mode turns on the taught non-permissible-value check
E("u1-compose-justify",1,["1.5","1.6"],2,"gen",function(){
  var mode=ri(1,2);
  if(mode===1){
    var c=ri(-3,4),d=ri(-4,4); if(d===0)d=3;
    var ex=c-d;
    var key="\\((f \\circ g)(x) = "+FR(1,"x "+u1sgnT(-ex))+"\\), and \\(x = "+ex+"\\) is excluded from its domain";
    var ds=["\\((f \\circ g)(x) = "+FR(1,"x "+u1sgnT(-c))+"\\), and \\(x = "+c+"\\) is excluded from its domain",
      "\\((g \\circ f)(x) = "+FR(1,"x "+u1sgnT(-ex))+"\\), and \\(x = "+ex+"\\) is excluded from its domain",
      "\\((f \\circ g)(x) = "+FR("x "+u1sgnT(d),"x "+u1sgnT(-c))+"\\), and no value is excluded from its domain"];
    return mcq("Let \\(f(x) = "+FR(1,"x "+u1sgnT(-c))+"\\) and \\(g(x) = x "+u1sgnT(d)+"\\). Which statement about the composite function is correct?",
      key,ds,
      "Compose in the stated order: \\((f \\circ g)(x) = f(g(x)) = "+FR(1,"\\left(x "+u1sgnT(d)+"\\right) "+u1sgnT(-c))+" = "+FR(1,"x "+u1sgnT(-ex))+"\\). The denominator is zero when \\(x = "+ex+"\\), so that value is excluded. The correct statement is <b>"+key+"</b>.",
      {mode:mode,c:c,d:d,ex:ex});
  }
  var p=ri(2,9),dd=u1nz(-5,5);
  var key2="\\(x^2 "+u1sgnT(-p)+" "+u1sgnT(dd)+"\\)";
  var ds2=["\\(x^2 + "+(2*dd)+"x + "+(dd*dd-p)+" \\)",
    "\\(x^2 "+u1sgnT(-p)+" "+u1sgnT(-dd)+"\\)",
    "\\(\\left(x "+u1sgnT(dd)+"\\right)^2 "+u1sgnT(-p)+"\\)"];
  return mcq("Let \\(f(x) = x^2 "+u1sgnT(-p)+"\\) and \\(g(x) = x "+u1sgnT(dd)+"\\). What is \\((g \\circ f)(x)\\)?",
    key2,ds2,
    "In \\((g \\circ f)(x)\\) the outer function is \\(g\\), which adds "+dd+" to its input: \\((g \\circ f)(x) = f(x) "+u1sgnT(dd)+" = x^2 "+u1sgnT(-p)+" "+u1sgnT(dd)+"\\). The squared expansion belongs to \\((f \\circ g)(x)\\), the other order. The composite is <b>"+key2+"</b>.",
    {mode:mode,p:p,dd:dd});
});

/* U1 CR3. Solve for the input of a composite (1.5, L3, CR 3) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Compose, then solve the resulting quadratic and take the positive root: a fixed two-step chain.
E("u1-compose-solve-cr",1,["1.5"],2,"gen",function(){
  var p=ri(-3,4),q=pick([2,3]),r=ri(-4,4),x0=pick([2,3,4,5,6]);
  var V=q*x0*x0+q*p+r;
  return numq("Let \\(f(x) = "+u1quad(1,0,p)+"\\) and \\(g(x) = "+u1lin(q,r)+"\\). Given that \\((g \\circ f)(x) = "+V+"\\), what is the positive value of \\(x\\)?",
    x0,0.01,
    "Build the composite first: \\((g \\circ f)(x) = "+q+"\\left(x^2 "+u1sgnT(p)+"\\right) "+u1sgnT(r)+" = "+q+"x^2 "+u1sgnT(q*p+r)+"\\). Set it equal to "+V+": \\[ "+q+"x^2 = "+(q*x0*x0)+" \\quad\\Rightarrow\\quad x^2 = "+(x0*x0)+" \\quad\\Rightarrow\\quad x = \\pm "+x0+" \\] The positive value is <b>"+x0+"</b>.",
    {p:p,q:q,r:r,ans:x0});
});

/* U1 CR2a. Domain of a composite, counted or bounded (1.3, 1.6, L3, CR 2) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 1.6 names the domain of a composite; each mode is one domain routine after composing (solve x squared = s squared, or read the radicand bound).
E("u1-domain-count-cr",1,["1.3","1.6"],2,"gen",function(){
  var mode=ri(1,2);
  if(mode===1){
    var s=pick([2,3,4,5]);
    return numq("Let \\(f(t) = "+FR(1,"t - "+(s*s))+"\\) and \\(g(x) = x^2\\). How many real numbers are excluded from the domain of \\((f \\circ g)(x)\\)?",
      2,0.01,
      "The composite is \\((f \\circ g)(x) = "+FR(1,"x^2 - "+(s*s))+"\\). It fails where the denominator is zero: \\(x^2 = "+(s*s)+"\\), which happens at \\(x = "+s+"\\) and \\(x = "+(-s)+"\\). That is <b>2</b> excluded numbers.",
      {mode:mode,s:s,ans:2});
  }
  var c=ri(3,9),d=ri(-3,5),ans=c-d;
  return numq("Let \\(f(t) = \\sqrt{t "+u1sgnT(-c)+"}\\) and \\(g(x) = x "+u1sgnT(d)+"\\). What is the smallest integer in the domain of \\((f \\circ g)(x)\\)?",
    ans,0.01,
    "The composite is \\((f \\circ g)(x) = \\sqrt{x "+u1sgnT(d)+" "+u1sgnT(-c)+"}\\). A square root needs its radicand to be at least zero: \\(x "+u1sgnT(d-c)+" \\geq 0\\), so \\(x \\geq "+ans+"\\). The smallest integer in the domain is <b>"+ans+"</b>.",
    {mode:mode,c:c,d:d,ans:ans});
});

/* U1 CR2b. Recover the outer function of a decomposition (1.7, L3, CR 2) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 1.7 names decomposition, and the stem hands over g, so the work is reading off f and evaluating it once.
E("u1-decompose-cr",1,["1.7"],2,"gen",function(){
  var a=u1nz(-4,4),b=ri(-5,5),c0=ri(-6,6),mode=ri(1,2);
  var gs=u1lin(a,b);
  if(mode===1){
    var v=pick([2,3,4,5,6]),ans=v*v+c0;
    return numq("The function \\(h(x) = \\left("+gs+"\\right)^2 "+u1sgnT(c0)+"\\) can be written as \\(h(x) = f(g(x))\\) with \\(g(x) = "+gs+"\\). What is the value of \\(f("+v+")\\)?",
      ans,0.01,
      "The inner function is \\(g(x) = "+gs+"\\), so the outer function squares its input and then adds "+c0+": \\(f(t) = t^2 "+u1sgnT(c0)+"\\). Then \\(f("+v+") = "+v+"^2 "+u1sgnT(c0)+" = "+ans+"\\). The value is <b>"+ans+"</b>.",
      {mode:mode,v:v,ans:ans});
  }
  var v2=pick([2,3,4]),ans2=v2*v2*v2-c0;
  return numq("The function \\(h(x) = \\left("+gs+"\\right)^3 "+u1sgnT(-c0)+"\\) can be written as \\(h(x) = f(g(x))\\) with \\(g(x) = "+gs+"\\). What is the value of \\(f("+v2+")\\)?",
    ans2,0.01,
    "The inner function is \\(g(x) = "+gs+"\\), so the outer function cubes its input and then subtracts "+c0+": \\(f(t) = t^3 "+u1sgnT(-c0)+"\\). Then \\(f("+v2+") = "+v2+"^3 "+u1sgnT(-c0)+" = "+ans2+"\\). The value is <b>"+ans2+"</b>.",
    {mode:mode,v:v2,ans:ans2});
});

/* U1 CR3b. Composition value with a rational outer function (1.4, L2, CR 3) */
E("u1-compose-value-cr",1,["1.4"],2,"gen",function(){
  var a=pick([2,3,4,5]),b=ri(1,6),w=a*a-b,m=pick([2,3,4]),k=1,tries=0;
  do{k=ri(1,9);tries++;}while((w+k)%m!==0&&tries<90);
  var ans=(w+k)/m;
  return numq("Let \\(f(x) = "+u1quad(1,0,-b)+"\\) and \\(g(x) = "+FR("x + "+k,""+m)+"\\). Evaluate \\((g \\circ f)("+a+")\\).",
    ans,0.01,
    "Work from the inside out: \\[ f("+a+") = "+a+"^2 - "+b+" = "+w+" \\] \\[ g("+w+") = \\frac{"+w+" + "+k+"}{"+m+"} = \\frac{"+(w+k)+"}{"+m+"} = "+ans+" \\] So \\((g \\circ f)("+a+") = \\) <b>"+ans+"</b>.",
    {a:a,b:b,k:k,m:m,ans:ans});
});

/* U1 CR3c. Value of a combined operation at a point (1.1, L2, CR 3) */
E("u1-operation-value-cr",1,["1.1"],2,"gen",function(){
  var mode=ri(1,2);
  if(mode===1){
    var a1=u1nz(-4,4),b1=ri(-6,6),a2=u1nz(-4,4),b2=ri(-6,6),x0=ri(-3,4);
    var fv=a1*x0+b1,gv=a2*x0+b2,ans=fv*gv;
    return numq("Let \\(f(x) = "+u1lin(a1,b1)+"\\) and \\(g(x) = "+u1lin(a2,b2)+"\\). Evaluate \\((fg)("+x0+")\\).",
      ans,0.01,
      "The product function multiplies the two values at the point: \\[ f("+x0+") = "+fv+" \\qquad g("+x0+") = "+gv+" \\] \\[ (fg)("+x0+") = "+fv+" \\times "+u1par(gv)+" = "+ans+" \\] So \\((fg)("+x0+") = \\) <b>"+ans+"</b>.",
      {mode:mode,x0:x0,ans:ans});
  }
  var x1=ri(-3,4),a3=u1nz(-4,4),b3=ri(-6,6),gv2=a3*x1+b3,tries2=0;
  if(gv2===0){b3+=1;gv2=a3*x1+b3;}
  var t=pick([2,3,-2,-3,4]),p2=u1nz(-4,4),q2=gv2*t-p2*x1;
  var fv2=p2*x1+q2,ans2=t;
  return numq("Let \\(f(x) = "+u1lin(p2,q2)+"\\) and \\(g(x) = "+u1lin(a3,b3)+"\\). Evaluate \\(\\left(\\frac{f}{g}\\right)("+x1+")\\).",
    ans2,0.01,
    "The quotient function divides the two values at the point: \\[ f("+x1+") = "+fv2+" \\qquad g("+x1+") = "+gv2+" \\] \\[ \\left(\\frac{f}{g}\\right)("+x1+") = \\frac{"+fv2+"}{"+u1par(gv2)+"} = "+ans2+" \\] So the value is <b>"+ans2+"</b>.",
    {mode:mode,x0:x1,ans:ans2});
});

/* U1 CR2c. The composite equation in a stated form (1.5, L2, CR 2) */
E("u1-compose-equation-cr",1,["1.5"],2,"gen",function(){
  var a=u1nz(-5,5),b=ri(-7,7),mode=ri(1,2);
  if(mode===1){
    var ans=a+b;
    return numq("Let \\(f(x) = "+u1lin(a,b)+"\\) and \\(g(x) = x^2\\). The composite \\((f \\circ g)(x)\\) can be written in the form \\(px^2 + q\\). What is the value of \\(p + q\\)?",
      ans,0.01,
      "Substitute \\(g(x)\\) into \\(f\\): \\((f \\circ g)(x) = "+a+"\\left(x^2\\right) "+u1sgnT(b)+" = "+a+"x^2 "+u1sgnT(b)+"\\). So \\(p = "+a+"\\) and \\(q = "+b+"\\), giving \\(p + q = "+a+" + "+u1par(b)+" = "+ans+"\\). The value is <b>"+ans+"</b>.",
      {mode:mode,ans:ans});
  }
  var c=ri(-5,5),ans2=a+a*c+b;
  return numq("Let \\(f(x) = "+u1lin(a,b)+"\\) and \\(g(x) = "+u1quad(1,0,c)+"\\). The composite \\((f \\circ g)(x)\\) can be written in the form \\(px^2 + q\\). What is the value of \\(p + q\\)?",
    ans2,0.01,
    "Substitute \\(g(x)\\) into \\(f\\): \\((f \\circ g)(x) = "+a+"\\left(x^2 "+u1sgnT(c)+"\\right) "+u1sgnT(b)+" = "+a+"x^2 "+u1sgnT(a*c+b)+"\\). So \\(p = "+a+"\\) and \\(q = "+(a*c+b)+"\\), giving \\(p + q = "+ans2+"\\). The value is <b>"+ans2+"</b>.",
    {mode:mode,ans:ans2});
});

/* U3 MC. Judge the hole and the asymptote of one rational function (1.8, 1.9, L3) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Indicator 1.9 names the determination (asymptote or hole at a non-permissible value); cancel the common factor and evaluate for the hole's height, the taught analysis.
E("u3-rational-justify",3,["1.8","1.9"],2,"gen",function(){
  var vs=u3Distinct(3,-5,5,false),h=vs[0],bb=vs[1],cc=vs[2];
  var k=pick([1,2,3]),tries=0,Ln,Ld;
  do{vs=u3Distinct(3,-5,5,false);h=vs[0];bb=vs[1];cc=vs[2];Ln=k*(h-bb);Ld=h-cc;tries++;}while((Ld===0||Ln===0||Math.abs(Ln)===Math.abs(Ld))&&tries<90);
  var L=u3FracS(Ln,Ld),Lbad=u3FracS(Ld,Ln);
  var numS=(k>1?""+k:"")+u3FacS(h)+u3FacS(bb),denS=u3FacS(h)+u3FacS(cc);
  var key="A hole at \\(x = "+h+"\\) with \\(y = "+L+"\\), and a vertical asymptote at \\(x = "+cc+"\\)";
  var ds=["A vertical asymptote at \\(x = "+h+"\\), and a hole at \\(x = "+cc+"\\) with \\(y = "+L+"\\)",
    "A hole at \\(x = "+h+"\\) with \\(y = "+Lbad+"\\), and a vertical asymptote at \\(x = "+cc+"\\)",
    "No hole: both \\(x = "+h+"\\) and \\(x = "+cc+"\\) are vertical asymptotes"];
  return mcq("For the graph of \\(f(x) = "+FR(numS,denS)+"\\), which statement is correct?",
    key,ds,
    "The factor "+u3FacS(h)+" appears in both the numerator and the denominator, so \\(x = "+h+"\\) gives a hole, not an asymptote. Cancelling it, the reduced function at \\(x = "+h+"\\) is \\(\\frac{"+k+"("+h+" "+(bb<0?"+ "+(-bb):"- "+bb)+")}{"+h+" "+(cc<0?"+ "+(-cc):"- "+cc)+"} = "+L+"\\). The remaining denominator factor "+u3FacS(cc)+" gives the vertical asymptote at \\(x = "+cc+"\\). The correct statement is <b>"+key+"</b>.",
    {h:h,bb:bb,cc:cc,k:k});
});

/* U3 CR3. The y-value of a hole (1.9, L3, CR 3) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. The stem gives the hole and its x-coordinate; cancel and evaluate is the whole item.
E("u3-hole-value-cr",3,["1.9"],2,"gen",function(){
  var vs=u3Distinct(3,-6,6,false),h=vs[0],bb=vs[1],cc=vs[2],k=pick([1,2,3]),tries=0,val;
  do{vs=u3Distinct(3,-6,6,false);h=vs[0];bb=vs[1];cc=vs[2];val=k*(h-bb)/(h-cc);tries++;}while((!isFinite(val)||Math.abs(val*2-Math.round(val*2))>1e-9||val===0)&&tries<120);
  var numS=(k>1?""+k:"")+u3FacS(h)+u3FacS(bb),denS=u3FacS(h)+u3FacS(cc);
  return numq("The graph of \\(f(x) = "+FR(numS,denS)+"\\) has a hole at \\(x = "+h+"\\). What is the y-coordinate of the hole?",
    val,0.01,
    "The factor "+u3FacS(h)+" is common to the numerator and the denominator, which is why the hole sits at \\(x = "+h+"\\). Cancel it and evaluate the reduced function there: \\[ y = \\frac{"+k+"("+h+" "+(bb<0?"+ "+(-bb):"- "+bb)+")}{"+h+" "+(cc<0?"+ "+(-cc):"- "+cc)+"} = "+u3FracS(k*(h-bb),h-cc)+" \\] The y-coordinate of the hole is <b>"+u3FracS(k*(h-bb),h-cc)+"</b>.",
    {h:h,bb:bb,cc:cc,k:k,ans:val});
});

/* U3 CR2a. A horizontal or oblique asymptote value (1.10, L3, CR 2) */
// Level 3 audit Nov 29, 2026: retagged 3 to 1. Both modes are one recalled rule (the ratio of the leading coefficients) and one division; the stem names which asymptote, so no degree decision remains.
E("u3-asymptote-value-cr",3,["1.10"],1,"gen",function(){
  var mode=ri(1,2);
  if(mode===1){
    var q=pick([1,2]),mult=pick([1,2,3,-1,-2]),p=q*mult;
    var b=ri(-6,6),c=ri(-6,6),d=ri(-5,5),e=ri(-6,6);
    return numq("The graph of \\(f(x) = "+FR(u1quad(p,b,c),u1quad(q,d,e))+"\\) has a horizontal asymptote \\(y = k\\). What is the value of \\(k\\)?",
      mult,0.01,
      "The numerator and denominator have the same degree, so the horizontal asymptote comes from the ratio of the leading coefficients: \\[ k = \\frac{"+p+"}{"+q+"} = "+mult+" \\] The value is <b>"+mult+"</b>.",
      {mode:mode,ans:mult});
  }
  var p2=pick([2,3,-2]),b2=ri(-6,6),c2=ri(-6,6),d2=ri(-5,5),e2=ri(-6,6);
  var numS2=""+p2+"x^3"+(b2!==0?u1sgnT(b2)+"x^2":"")+(c2!==0?u1sgnT(c2)+"x":"");
  return numq("The graph of \\(f(x) = "+FR(numS2,u1quad(1,d2,e2))+"\\) has an oblique asymptote with slope \\(m\\). What is the value of \\(m\\)?",
    p2,0.01,
    "The numerator has degree one more than the denominator, so the oblique asymptote comes from the ratio of the leading terms: \\[ m = \\frac{"+p2+"x^3}{x^2} \\text{ gives slope } "+p2+" \\] More precisely, dividing the leading coefficients, \\(m = "+p2+"\\). The slope is <b>"+p2+"</b>.",
    {mode:mode,ans:p2});
});

/* U3 CR2b. Solve a rational equation, checking the non-permissible value (1.8, 1.9, L3, CR 2) */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Mixed: the count mode turns on rejecting the candidate that equals the non-permissible value, but that rejection is the unit's standard taught check, and the solve mode is a routine solve whose check always passes as generated.
E("u3-rational-equation-cr",3,["1.8","1.9"],2,"gen",function(){
  var mode=ri(1,2);
  if(mode===1){
    var a=ri(-5,5),p=ri(-6,6),kk=pick([2,3,4]),x,tries=0;
    do{x=(kk*a+p)/(kk-1);tries++;}while((!Number.isInteger(x)||x===a)&&tries<90);
    if(!Number.isInteger(x)){x=2*a+p;kk=2;}
    return numq("Solve the equation \\("+FR("x + "+p,"x "+u1sgnT(-a))+" = "+kk+"\\). What is the solution?",
      x,0.01,
      "The non-permissible value is \\(x = "+a+"\\). Multiply both sides by the denominator: \\(x + "+p+" = "+kk+"\\left(x "+u1sgnT(-a)+"\\right)\\), so \\(x + "+p+" = "+kk+"x "+u1sgnT(-kk*a)+"\\). Collecting terms: \\("+(p+kk*a)+" = "+(kk-1)+"x\\), giving \\(x = "+x+"\\), which is not the non-permissible value, so it stands. The solution is <b>"+x+"</b>.",
      {mode:mode,a:a,p:p,kk:kk,ans:x});
  }
  var vs=u3Distinct(2,-5,5,false),aa=vs[0],bb2=vs[1];
  var extra=pick([true,false]);
  var v=extra?aa-bb2:aa-bb2+pick([1,2,3]);
  var cnt=extra?0:1;
  return numq("How many solutions does the equation \\("+FR(u3FacS(aa)+u3FacS(bb2),u3FacS(aa))+" = "+v+"\\) have?",
    cnt,0.01,
    "The non-permissible value is \\(x = "+aa+"\\). Cancelling the common factor "+u3FacS(aa)+", the equation reduces to \\(x "+(bb2<0?"+ "+(-bb2):"- "+bb2)+" = "+v+"\\), giving \\(x = "+(v+bb2)+"\\). "+(extra?"That value is exactly the non-permissible value, so it must be rejected, and no solution remains. The equation has <b>0</b> solutions.":"That value is permitted, so the equation has <b>1</b> solution."),
    {mode:mode,aa:aa,bb2:bb2,ans:cnt});
});

/* ----- bank-pk.js ----- */
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-pk-simplify-basic=2
// CRMARKS: u1-pk-npv-basic=2
// CRMARKS: u1-pk-defined-values=2
// CRMARKS: u2-pk-simplify-trinomial=2
// CRMARKS: u2-pk-geo-ratio=2
// CRMARKS: u2-pk-converge-check=2
// CRMARKS: u2-pk-infinite-sum=2
// CRMARKS: u3-pk-npv-quadratic=2
// CRMARKS: u3-pk-lcd=2
// CRMARKS: u3-pk-recip-features=2
// CRMARKS: u4-pk-slope-rise-run=2
// CRMARKS: u4-pk-eq-slope-point=2
// CRMARKS: u4-pk-eq-two-points=2
// CRMARKS: u4-pk-factor-common=2
// CRMARKS: u5-pk-characteristics=2
// CRMARKS: u6-pk-exact-values=2
// CRMARKS: u6-pk-solve-equation=2
// CRMARKS: u6-pk-point-ratios=2
// CRMARKS: u6-pk-reflection-points=3
// CRMARKS: u7-pk-product-law=2
// CRMARKS: u7-pk-convert-form=2
// CRMARKS: u7-pk-sketch-log=2
// CRMARKS: u7-pk-laws-equivalent=2
// CRMARKS: u7-pk-inverse-graph=3
// CRMARKS: u8-pk-area-triangle=2
// CRMARKS: u8-pk-area-parallelogram=2
// CRMARKS: u8-pk-multiply-monomial=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-pk-simplify-basic=b
// BIMODAL: u1-pk-npv-basic=b
// BIMODAL: u1-pk-defined-values=b
// BIMODAL: u2-pk-simplify-trinomial=b
// BIMODAL: u2-pk-geo-ratio=a
// BIMODAL: u2-pk-converge-check=b
// BIMODAL: u2-pk-infinite-sum=a
// BIMODAL: u3-pk-npv-quadratic=a
// BIMODAL: u3-pk-lcd=b
// BIMODAL: u3-pk-recip-features=b
// BIMODAL: u4-pk-slope-rise-run=a
// BIMODAL: u4-pk-eq-slope-point=a
// BIMODAL: u4-pk-eq-two-points=a
// BIMODAL: u4-pk-factor-common=b
// BIMODAL: u5-pk-characteristics=a
// BIMODAL: u6-pk-exact-values=a
// BIMODAL: u6-pk-solve-equation=b
// BIMODAL: u6-pk-point-ratios=a
// BIMODAL: u6-pk-reflection-points=a
// BIMODAL: u7-pk-product-law=a
// BIMODAL: u7-pk-convert-form=b
// BIMODAL: u7-pk-sketch-log=a
// BIMODAL: u7-pk-laws-equivalent=b
// BIMODAL: u7-pk-inverse-graph=a
// BIMODAL: u8-pk-area-triangle=a
// BIMODAL: u8-pk-area-parallelogram=a
// BIMODAL: u8-pk-multiply-monomial=b
/* ============================================================
   PRIOR KNOWLEDGE TRANCHE (Band 2, November 16, 2026)
   Mathematics 3208 prerequisite checks. Every entry here is
   flagged pkFlag by the PKT table at the end of this file and
   carries pkSrc (its feeder source), pkFor (the host indicators
   it supports) and pkGroup (its skill group). 35 entries are
   borrowed verbatim from the Mathematics 2200, Mathematics 1201,
   Mathematics 9 and Mathematics 8 banks (only the id, the unit
   and the host indicator tag differ); the thirty-sixth flagged
   entry, u2-repeating-decimal, already lives in bank-u2.js and
   only its tranche metadata is recorded here. Settlements follow
   the Prior Knowledge Map for Mathematics 3208 (2026-11-14):
   readiness for natural exponentials, natural logarithms, log
   laws and inverse functions settles at zero entries because no
   in-stream feeder outcome names them; it is recorded as a
   flagged settlement in the tranche build report.
   ============================================================ */

function u5gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u5frac(n,d){return "\\frac{"+n+"}{"+d+"}";}
function u5cp(c,e){if(e===0)return ""+c;var p=u5pow(e);return c===1?p:c+p;}
function u5wrap(s){return "\\("+s+"\\)";}
function u5dis(correct,cands,n){var out=[],seen={};seen[String(correct)]=1;for(var i=0;i<cands.length&&out.length<n;i++){var s=String(cands[i]);if(!seen[s]){seen[s]=1;out.push(s);}}return out;}
function u5twoRoots(){var r1=pick(U5NZ),r2=pick(U5NZ),t=0;while(r2===r1&&t<60){r2=pick(U5NZ);t++;}return [r1,r2];}
function u5par(a,b){return "("+u5lin(a,b)+")";}
function u5lin(a,b){if(a===0)return ""+b;var s=(a===1?"x":(a===-1?"-x":a+"x"));if(b>0)s+=" + "+b;else if(b<0)s+=" - "+(-b);return s;}
function u5npvStr(vals){var v=vals.slice().sort(function(x,y){return x-y;});return v.map(function(z){return "x \\ne "+z;}).join(", ");}
function u5pow(e){return e===0?"":(e===1?"x":"x^{"+e+"}");}
var U5NZ=[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6];
function u4sgn(n){return n>0?" + "+n:(n<0?" - "+(-n):"");}
function u5quad(a,b,c){var s=(a===1?"x^2":(a===-1?"-x^2":a+"x^2"));if(b>0)s+=" + "+(b===1?"x":b+"x");else if(b<0)s+=" - "+(b===-1?"x":(-b)+"x");if(c>0)s+=" + "+c;else if(c<0)s+=" - "+(-c);return s;}
function u5fr(n,d){if(d<0){n=-n;d=-d;}if(n===0)return "0";var g=u5gcd(n,d);n/=g;d/=g;var s=n<0?"-":"";n=Math.abs(n);if(d===1)return s+n;return s+"\\frac{"+n+"}{"+d+"}";}
function u9geoTerms(t1, rn, rd, count) { /* formatted first `count` terms of a geometric sequence with integer first term */
  var out = [], num = t1, den = 1;
  for (var k = 0; k < count; k++) {
    out.push(u9fr(num, den));
    num *= rn; den *= rd;
    var g = u9gcd(num, den); num /= g; den /= g;
  }
  return out;
}
function u9fr(n, d) { /* signed reduced fraction as a KaTeX body (no delimiters) */
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  var g = u9gcd(n, d); n /= g; d /= g;
  var s = n < 0 ? "-" : ""; n = Math.abs(n);
  if (d === 1) return s + n;
  return s + "\\frac{" + n + "}{" + d + "}";
}
function u9dist3(correct, cands) { /* first three candidate strings that differ from the key and each other */
  var out = [];
  for (var i = 0; i < cands.length; i++) {
    var c = cands[i];
    if (c !== null && c !== undefined && c !== correct && out.indexOf(c) < 0) out.push(c);
    if (out.length === 3) break;
  }
  return out;
}
function u9gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u6Lin(a,b){ /* ax + b as a string */
  var s=(a===1?"x":a===-1?"-x":a+"x");
  if(b>0) s+=" + "+b; else if(b<0) s+=" - "+(-b);
  return s;
}
function u6Quad(a,b,c){ /* ax^2 + bx + c as a string */
  var s=(a===1?"x^2":a===-1?"-x^2":a+"x^2");
  if(b!==0) s+=(b>0?" + ":" - ")+(Math.abs(b)===1?"x":Math.abs(b)+"x");
  if(c!==0) s+=(c>0?" + ":" - ")+Math.abs(c);
  return s;
}
function u6Pt(x,y){ return "("+fmt(x)+", "+fmt(y)+")"; }
function u3PolyS(cf){ /* coefficients, highest degree first, to a polynomial string in x */
  var out="", first=true, n=cf.length-1, i, c, p, term;
  for(i=0;i<cf.length;i++){ c=cf[i]; p=n-i; if(c===0) continue;
    if(p===0) term=""+Math.abs(c);
    else { var base=(p===1?"x":"x^"+p); term=(Math.abs(c)===1?base:Math.abs(c)+base); }
    if(first){ out=(c<0?"-":"")+term; first=false; }
    else out+=(c<0?" - ":" + ")+term;
  }
  return out===""?"0":out;
}
function u3Opts(key,cands){ /* first 3 candidate strings distinct from the key and each other */
  var out=[], seen={}; seen[key]=1;
  for(var i=0;i<cands.length;i++){ var s=String(cands[i]);
    if(!seen[s]){ seen[s]=1; out.push(s); if(out.length===3) break; } }
  return out;
}
function u2Std(a,b,c){ /* ax^2 + bx + c as a string */
  var s=(a===1?"x^2":a===-1?"-x^2":a+"x^2");
  if(b!==0) s+=(b>0?" + ":" - ")+(Math.abs(b)===1?"x":Math.abs(b)+"x");
  if(c!==0) s+=(c>0?" + ":" - ")+Math.abs(c);
  return s;
}
function parSVG(a,b,c,o){
  o=o||{};
  var W=340,H=252;
  var showVals=o.labels==="values";
  var mL=showVals?38:16,mR=14,mT=14,mB=o.xLab?36:26;
  var iw=W-mL-mR,ih=H-mT-mB;
  var f=function(x){return a*x*x+b*x+c;};
  var hv=-b/(2*a),kv=f(hv);
  var D=b*b-4*a*c,roots=[];
  if(D>0.000001){var sq=Math.sqrt(D);roots=[(-b-sq)/(2*a),(-b+sq)/(2*a)];}
  else if(D>=-0.000001){roots=[hv];}
  var x0,x1,y0,y1;
  if(o.traj){
    x0=0;
    var pr=roots.filter(function(r){return r>0;});
    x1=pr.length?pr[0]*1.06:hv*2.2;
    if(!(x1>0))x1=10;
    y1=Math.max(kv,c,1)*1.14+0.5;
    if(o.hline!==undefined)y1=Math.max(y1,o.hline*1.06);
    y0=-0.07*y1;
  }else if(o.xrange){
    x0=o.xrange[0];x1=o.xrange[1];
    var lo2=Math.min(kv,0,c),hi2=Math.max(kv,0,c),pd2=(hi2-lo2)*0.16+0.7;
    y0=lo2-pd2;y1=hi2+pd2;
  }else{
    var xs=[hv,0].concat(roots);
    var lo=Math.min.apply(null,xs),hi=Math.max.apply(null,xs),sp=Math.max(hi-lo,4);
    x0=lo-sp*0.30-0.5;x1=hi+sp*0.30+0.5;
    var lo3=Math.min(kv,0),hi3=Math.max(kv,0),sp3=Math.max(hi3-lo3,3);
    if(c>=lo3-sp3*0.9-3&&c<=hi3+sp3*0.9+3){lo3=Math.min(lo3,c);hi3=Math.max(hi3,c);}
    var pd3=(hi3-lo3)*0.16+0.7;
    y0=lo3-pd3;y1=hi3+pd3;
  }
  function X(x){return mL+(x-x0)/(x1-x0)*iw;}
  function Y(y){return mT+(y1-y)/(y1-y0)*ih;}
  function stepFor(s){return s<=13?1:(s<=32?2:(s<=75?5:10));}
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(o.aria||"Graph of a parabola")+'">';
  var sx=stepFor(x1-x0),sy=stepFor(y1-y0),g;
  for(g=Math.ceil(x0/sx)*sx;g<=x1+1e-9;g+=sx){
    if(Math.abs(g)<1e-9)continue;
    out+='<line x1="'+fmt(X(g),1)+'" y1="'+mT+'" x2="'+fmt(X(g),1)+'" y2="'+(mT+ih)+'" stroke="#d8e2dc" stroke-width="1"/>';
    if(showVals)out+=_txt(X(g),mT+ih+13,_parNum(g),10.5,false);
  }
  for(g=Math.ceil(y0/sy)*sy;g<=y1+1e-9;g+=sy){
    if(Math.abs(g)<1e-9)continue;
    out+='<line x1="'+mL+'" y1="'+fmt(Y(g),1)+'" x2="'+(mL+iw)+'" y2="'+fmt(Y(g),1)+'" stroke="#d8e2dc" stroke-width="1"/>';
    if(showVals)out+=_txt(mL-5,Y(g),_parNum(g),10.5,false,"end");
  }
  var yAx=(y0<0&&y1>0)?Y(0):(mT+ih),xAx=(x0<0&&x1>0)?X(0):mL;
  out+='<line x1="'+mL+'" y1="'+fmt(yAx,1)+'" x2="'+(mL+iw)+'" y2="'+fmt(yAx,1)+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+='<polygon points="'+(mL+iw)+','+fmt(yAx,1)+' '+(mL+iw-8)+','+fmt(yAx-3.4,1)+' '+(mL+iw-8)+','+fmt(yAx+3.4,1)+'" fill="'+FIG_INK+'"/>';
  out+='<line x1="'+fmt(xAx,1)+'" y1="'+mT+'" x2="'+fmt(xAx,1)+'" y2="'+(mT+ih)+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+='<polygon points="'+fmt(xAx,1)+','+mT+' '+fmt(xAx-3.4,1)+','+(mT+8)+' '+fmt(xAx+3.4,1)+','+(mT+8)+'" fill="'+FIG_INK+'"/>';
  if(showVals&&(x0<0&&x1>0)&&(y0<0&&y1>0))out+=_txt(X(0)-7,Y(0)+12,"0",10.5,false);
  if(o.vline!==undefined&&o.vline>x0&&o.vline<x1)
    out+='<line x1="'+fmt(X(o.vline),1)+'" y1="'+mT+'" x2="'+fmt(X(o.vline),1)+'" y2="'+(mT+ih)+'" stroke="'+FIG_ALT+'" stroke-width="1.5" stroke-dasharray="6 4"/>';
  if(o.hline!==undefined&&o.hline>y0&&o.hline<y1)
    out+='<line x1="'+mL+'" y1="'+fmt(Y(o.hline),1)+'" x2="'+(mL+iw)+'" y2="'+fmt(Y(o.hline),1)+'" stroke="'+FIG_ALT+'" stroke-width="1.5" stroke-dasharray="6 4"/>';
  var d="",pen=false,i,x,y;
  for(i=0;i<=90;i++){
    x=x0+(x1-x0)*i/90;y=f(x);
    if(y<y0||y>y1){pen=false;continue;}
    d+=(pen?"L":"M")+fmt(X(x),1)+" "+fmt(Y(y),1);pen=true;
  }
  out+='<path d="'+d+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2.2"/>';
  var marks=(o.marks||[]).slice();
  if(o.traj&&c>0)marks.push({x:0,y:c});
  marks.forEach(function(mk){
    if(mk.x<x0||mk.x>x1||mk.y<y0||mk.y>y1)return;
    out+='<circle cx="'+fmt(X(mk.x),1)+'" cy="'+fmt(Y(mk.y),1)+'" r="3.6" fill="'+FIG_ACC+'" stroke="#ffffff" stroke-width="1.2"/>';
    if(mk.label)out+=_txt(X(mk.x),Y(mk.y)-13,mk.label,11.5,true);
  });
  if(o.xLab)out+=_txt(mL+iw,H-4,o.xLab,12,false,"end");
  if(o.yLab)out+='<text x="13" y="'+fmt(mT+ih/2,1)+'" font-size="12" fill="'+FIG_INK+'" text-anchor="middle" dominant-baseline="central" transform="rotate(-90 13 '+fmt(mT+ih/2,1)+')">'+o.yLab+'</text>';
  return out+'</svg>';
}
function _parNum(v){var r=Math.round(v*10)/10;return (r===Math.round(r))?(""+Math.round(r)):(""+r);}
function u1exact(kind, deg) { /* {s, v}: exact string and value of sin/cos/tan at a special degree, or null */
  var th = deg * Math.PI / 180, sv = Math.sin(th), cv = Math.cos(th), v;
  if (kind === "sin") v = sv;
  else if (kind === "cos") v = cv;
  else { if (Math.abs(cv) < 1e-9) return null; v = sv / cv; }
  var mag = u1mag(kind, Math.abs(v));
  if (mag === null) return null;
  return { s: (v < 0 && mag !== "0" ? "-" : "") + mag, v: v };
}
function u1refOf(deg) { var p = ((deg % 360) + 360) % 360; return p <= 90 ? p : p <= 180 ? 180 - p : p <= 270 ? p - 180 : 360 - p; }
function u1dist3(correct, cands) { /* first three candidate strings that differ from the key and each other */
  var out = [];
  for (var i = 0; i < cands.length; i++) {
    var c = cands[i];
    if (c !== null && c !== undefined && c !== correct && out.indexOf(c) < 0) out.push(c);
    if (out.length === 3) break;
  }
  return out;
}
function u1quadOf(deg) { var p = ((deg % 360) + 360) % 360; return p < 90 ? 1 : p < 180 ? 2 : p < 270 ? 3 : 4; }
function u1mag(kind, av) { /* exact magnitude string for a special-angle ratio value */
  var table;
  if (kind === "sin" || kind === "cos") table = [[0, "0"], [0.5, "\\frac{1}{2}"], [0.7071, "\\frac{\\sqrt{2}}{2}"], [0.866, "\\frac{\\sqrt{3}}{2}"], [1, "1"]];
  else table = [[0, "0"], [0.5774, "\\frac{\\sqrt{3}}{3}"], [1, "1"], [1.7321, "\\sqrt{3}"]];
  for (var i = 0; i < table.length; i++) if (Math.abs(av - table[i][0]) < 0.01) return table[i][1];
  return null;
}
function u1fr(n, d) { /* signed reduced fraction as a KaTeX body (no delimiters) */
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  var g = u1gcd(n, d); n /= g; d /= g;
  var s = n < 0 ? "-" : ""; n = Math.abs(n);
  if (d === 1) return s + n;
  return s + "\\frac{" + n + "}{" + d + "}";
}
function u1gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u4lin(m,b){
  var s=u4term(m);
  if(b>0)s+=" + "+b; else if(b<0)s+=" - "+Math.abs(b);
  return s;
}
function u4num(n){var v=Math.round(n*100)/100;return ""+v;}
function u4term(m){
  if(m===1)return "x"; if(m===-1)return "-x";
  return u4num(m)+"x";
}
function u5pt(x,y){return "("+x+", "+y+")";}
function u5red(n,d){var g=u5gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return [n,d];}
function u5fs(n,d){var r=u5red(n,d);if(r[1]===1)return ""+r[0];if(r[0]<0)return "-"+FR(-r[0],r[1]);return FR(r[0],r[1]);}
function u5pickS3(ans,cands){
  var out=[],seen={};seen[ans]=1;
  for(var i=0;i<cands.length&&out.length<3;i++){var c=cands[i];if(typeof c==="string"&&c!==ans&&!seen[c]){seen[c]=1;out.push(c);}}
  var k=0;while(out.length<3){k++;var c2=ans+" (form "+k+")";if(!seen[c2]){seen[c2]=1;out.push(c2);}}
  return out;
}
function u4pairS(x,y){return "("+u4num(x)+", "+u4num(y)+")";}
function u5pickSlope(){return pick(u5slopes());}
function u5ybOpt(mN,mD,b){return "\\("+u5ybRaw(mN,mD,b)+"\\)";}
function u5eqCands(keyT,candTs){
  var seen={},out=[];seen[keyT.join("/")]=1;
  for(var i=0;i<candTs.length&&out.length<3;i++){var r=u5red(candTs[i][0],candTs[i][1]);var t=[r[0],r[1],candTs[i][2]];var k=t.join("/");if(!seen[k]){seen[k]=1;out.push(u5ybOpt(t[0],t[1],t[2]));}}
  var d=2;while(out.length<3){out.push(u5ybOpt(keyT[0],keyT[1],keyT[2]+d));d++;}
  return out;
}
function u5slopes(){return [[1,2],[2,3],[3,2],[2,1],[3,1],[1,3],[4,3],[3,4],[5,2],[1,4],[5,4],[4,5],[-1,2],[-2,3],[-3,2],[-2,1],[-3,1],[-1,3],[-4,3],[-3,4],[-5,2],[-1,4],[-5,4],[-4,5]];}
function u5ybRaw(mN,mD,b){var r=u5red(mN,mD);if(r[0]===0)return "y = "+b;var s="y = "+u5coef(r[0],r[1],"x");if(b>0)s+=" + "+b;else if(b<0)s+=" - "+(-b);return s;}
function u5coef(n,d,v){var r=u5red(n,d);if(r[0]===0)return "0";if(r[1]===1){if(r[0]===1)return v;if(r[0]===-1)return "-"+v;return r[0]+v;}return u5fs(r[0],r[1])+v;}
function u4boxSVG(l,w,h){
  var s='<svg viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg">';
  s+='<polygon points="70,75 120,37 230,37 180,75" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="180,75 230,37 230,117 180,155" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="70" y="75" width="110" height="80" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="120" y1="37" x2="120" y2="117" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+=_txt(125,172,l+" cm",13,false);
  s+=_txt(56,115,h+" cm",13,false);
  s+=_txt(212,26,w+" cm",13,false);
  return s+"</svg>";
}
function u4r1(x){return Math.round(x*10)/10;}
function u4cylSVG(r,h,useD){
  var s='<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">';
  s+='<ellipse cx="150" cy="52" rx="56" ry="16" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<path d="M 94 52 L 94 148 A 56 16 0 0 0 206 148 L 206 52" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(useD){
    s+='<line x1="94" y1="52" x2="206" y2="52" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+=_txt(150,30,(2*r)+" cm",13,false);
  } else {
    s+='<line x1="150" y1="52" x2="206" y2="52" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+=_txt(178,40,r+" cm",13,false);
  }
  s+=_txt(224,104,h+" cm",13,false);
  return s+"</svg>";
}
function u3PowDist(a, correctExp, pairs) {
  var out = [], seen = {};
  seen[String(correctExp)] = 1;
  for (var i = 0; i < pairs.length && out.length < 3; i++) {
    var e = pairs[i].v;
    if (!seen[String(e)]) { seen[String(e)] = 1; out.push({ t: "\\(" + a + "^{" + e + "}\\)", fb: pairs[i].fb }); }
  }
  return out;
}
function u2gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u2radS(idx,rad){return idx===2?("\\sqrt{"+rad+"}"):("\\sqrt["+idx+"]{"+rad+"}");}
function solRectPair(o) {
  var mx = Math.max(o.w1, o.w2), mh = Math.max(o.h1, o.h2);
  var sc = Math.min(125 / Math.max(mx, 0.01), 105 / Math.max(mh, 0.01));
  function rect(x0, yBase, w, h, wLab, hLab, cap) {
    var fw = w * sc, fh = h * sc, out = "";
    out += solPoly([[x0, yBase - fh], [x0 + fw, yBase - fh], [x0 + fw, yBase], [x0, yBase]], FIG_SHADE);
    out += solT(x0 + fw / 2, yBase - fh - 12, wLab, 12, false);
    out += solT(x0 + fw + 14, yBase - fh / 2, hLab, 12, false);
    if (cap) out += solT(x0 + fw / 2, yBase + 16, cap, 12, true);
    return out;
  }
  var out = rect(28, 168, o.w1, o.h1, o.wLab1, o.hLab1, o.cap1);
  out += rect(185, 168, o.w2, o.h2, o.wLab2, o.hLab2, o.cap2);
  return solSvg(340, 205, out, o.aria);
}
function solPoly(pts, fill, dash) {
  return '<polygon points="' + solPts(pts) + '" fill="' + (fill || "none") + '" stroke="' + FIG_INK + '" stroke-width="2"' + (dash ? ' stroke-dasharray="5 4"' : "") + '/>';
}
function solT(x, y, str, size, bold) {
  return '<text x="' + fmt(x, 1) + '" y="' + fmt(y, 1) + '" font-size="' + (size || 12) + '" fill="' + FIG_INK + '" stroke="#ffffff" stroke-width="3.5" style="paint-order:stroke" stroke-linejoin="round" text-anchor="middle" dominant-baseline="central"' + (bold ? ' font-weight="bold"' : "") + '>' + str + '</text>';
}
function solSvg(W, H, body, aria) {
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + '</svg>';
}
function solShadowFig(items, aria) {
  var maxS = 0, maxH = 0, totS = 0;
  items.forEach(function (it) { maxS = Math.max(maxS, it.s); maxH = Math.max(maxH, it.h); totS += it.s; });
  var sc = Math.min(290 / Math.max(totS, 0.01), 118 / Math.max(maxH, 0.01));
  var y0 = 188, x = (340 - totS * sc) / 2, out = "";
  out += solLine([18, y0], [322, y0], false, 2);
  items.forEach(function (it) {
    var w = it.s * sc, hh = it.h * sc;
    out += solPoly([[x, y0], [x + w, y0], [x, y0 - hh]], FIG_SHADE);
    if (it.name) out += solT(x + 4, y0 - hh - 11, it.name, 11, true);
    out += solT(x - 12, y0 - hh / 2, it.hLab, 11, false);
    out += solT(x + w / 2, y0 + 14, it.sLab, 11, false);
    x += w + 8;
  });
  return solSvg(340, 215, out, aria);
}
function solPts(pts) { return pts.map(function (p) { return fmt(p[0], 1) + "," + fmt(p[1], 1); }).join(" "); }
function solLine(p, q, dash, w) {
  return '<line x1="' + fmt(p[0], 1) + '" y1="' + fmt(p[1], 1) + '" x2="' + fmt(q[0], 1) + '" y2="' + fmt(q[1], 1) + '" stroke="' + FIG_INK + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="5 4"' : "") + '/>';
}
function u4nz(a,b){var v=ri(a,b),g=0;while(v===0&&g<60){v=ri(a,b);g++;}return v===0?2:v;}
function u4m(a,b,c){return "\\("+u4p(a,b,c)+"\\)";}
function u4ok(c,ds){var all=[c];for(var i=0;i<ds.length;i++){if(all.indexOf(ds[i].t)>=0)return false;all.push(ds[i].t);}return true;}
function u4p(a,b,c){return u4expr([[a,"x^{2}"],[b,"x"],[c,""]]);}
function u4expr(terms){var s="",first=true;for(var i=0;i<terms.length;i++){var cf=terms[i][0],v=terms[i][1];if(cf===0)continue;var mag;if(v===""){mag=fmt(Math.abs(cf));}else if(Math.abs(cf)===1){mag=v;}else{mag=fmt(Math.abs(cf))+v;}if(first){s+=(cf<0?"-":"")+mag;first=false;}else{s+=(cf<0?"-":"+")+mag;}}return s===""?"0":s;}
// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u5-pk-indirect-measure=one scale factor or similar-triangle proportion; prior knowledge
// LEVELBASIS: u6-pk-reflection-points=one recalled unit-circle or reference-angle fact per deal
// LEVELBASIS: u7-pk-inverse-graph=one recalled fact about inverse function pairs per deal
E("u1-pk-simplify-basic",1,["1.1"],1,"gen",function(){
  var mode=pick(["mono","binom"]);
  if(mode==="mono"){
    var g0=pick([2,3]),a1=ri(2,7),b1=ri(2,7),t=0;
    while((a1===b1||u5gcd(a1,b1)!==1)&&t<80){a1=ri(2,7);b1=ri(2,7);t++;}
    var a=g0*a1,b=g0*b1,m=ri(3,6),n=ri(1,m-1),e=m-n;
    var expr=u5frac(u5cp(a,m),u5cp(b,n));
    var cor=(b1===1)?u5cp(a1,e):u5frac(u5cp(a1,e),""+b1);
    var cands=[u5frac(u5cp(a1,e),""+b),
      (b1===1)?u5cp(a1,m+n):u5frac(u5cp(a1,m+n),""+b1),
      u5frac(u5cp(b1,e),""+a1),
      u5frac(u5cp(a,e),""+b1)];
    return mcq("Simplify \\("+expr+"\\) to lowest terms.",
      u5wrap(cor),u5dis(cor,cands,3).map(u5wrap),
      "Divide the numerator and denominator by their common factors: the coefficients share a factor of \\("+g0+"\\), and the powers combine by subtracting exponents, \\(x^{"+m+"} \\div x^{"+n+"} = x^{"+e+"}\\): \\[ \\begin{aligned} "+expr+" &= \\frac{"+a1+"x^{"+m+"}}{"+b1+"x^{"+n+"}} \\\\ &= "+cor+" \\end{aligned} \\] The simplified form is <b>\\("+cor+"\\)</b>, for \\(x \\ne 0\\).",
      {mode:mode,a:a,b:b,m:m,n:n});
  }
  var k=ri(2,6),rs=u5twoRoots(),r=rs[0],s=rs[1];
  var expr2=u5frac(""+k+u5par(1,-r),u5par(1,-r)+u5par(1,-s));
  var cor2=u5frac(""+k,u5lin(1,-s));
  var cands2=[u5frac(""+k,u5lin(1,-r)),
    u5frac("1",u5lin(1,-s)),
    u5frac(u5par(1,-r),u5lin(1,-s)),
    u5frac(""+k,u5lin(1,-r)+u5par(1,-s))];
  return mcq("Simplify \\("+expr2+"\\) to lowest terms.",
    u5wrap(cor2),u5dis(cor2,cands2,3).map(u5wrap),
    "The factor \\("+u5par(1,-r)+"\\) appears in both the numerator and the denominator, so it divides out: \\[ \\begin{aligned} "+expr2+" &= "+cor2+" \\end{aligned} \\] The simplified form is <b>\\("+cor2+"\\)</b>, for \\("+u5npvStr([r,s])+"\\).",
    {mode:mode,k:k,r:r,s:s});
});
E("u1-pk-npv-basic",1,["1.1"],1,"gen",function(){
  var shape=pick(["mono","binom","factored","factored3"]);
  if(shape==="mono"){
    var a=ri(2,6),c=ri(2,9),tc=0;
    while(c===a&&tc<40){c=ri(2,9);tc++;}
    var cor="x \\ne 0";
    return mcq("State the non-permissible value of the rational expression \\("+u5frac(c,a+"x")+"\\).",
      u5wrap(cor),u5dis(cor,["x \\ne "+a,"x \\ne "+(-a),"x \\ne "+c,"x \\ne "+(a+2)],3).map(u5wrap),
      "A value is non-permissible when it makes the denominator zero. Here \\("+a+"x = 0\\) when \\(x = 0\\), so the non-permissible value is <b>\\(x \\ne 0\\)</b>.",
      {shape:shape,roots:[0]});
  }
  if(shape==="binom"){
    var r=pick(U5NZ),c2=ri(2,9);
    var cor2="x \\ne "+r;
    return mcq("State the non-permissible value of the rational expression \\("+u5frac(c2,u5lin(1,-r))+"\\).",
      u5wrap(cor2),u5dis(cor2,["x \\ne "+(-r),"x \\ne 0","x \\ne "+(r+(r>0?2:-2))],3).map(u5wrap),
      "Set the denominator equal to zero and solve: \\[ \\begin{aligned} "+u5lin(1,-r)+" &= 0 \\\\ x &= "+r+" \\end{aligned} \\] So the non-permissible value is <b>\\(x \\ne "+r+"\\)</b>.",
      {shape:shape,roots:[r]});
  }
  var rs=u5twoRoots(),r1=rs[0],r2=rs[1],c3=ri(2,9);
  if(shape==="factored"){
    var cor3=u5npvStr([r1,r2]);
    return mcq("State the non-permissible values of the rational expression \\("+u5frac(c3,u5par(1,-r1)+u5par(1,-r2))+"\\).",
      u5wrap(cor3),u5dis(cor3,[u5npvStr([r1]),u5npvStr([r2]),u5npvStr([-r1,-r2]),u5npvStr([r1,-r2])],3).map(u5wrap),
      "The denominator is zero when either factor is zero: \\("+u5lin(1,-r1)+" = 0\\) gives \\(x = "+r1+"\\), and \\("+u5lin(1,-r2)+" = 0\\) gives \\(x = "+r2+"\\). So the non-permissible values are <b>\\("+cor3+"\\)</b>.",
      {shape:shape,roots:[r1,r2]});
  }
  var r3=pick(U5NZ),t3=0;while((r3===r1||r3===r2)&&t3<60){r3=pick(U5NZ);t3++;}
  var cor4=u5npvStr([r1,r2,r3]);
  return mcq("State the non-permissible values of the rational expression \\("+u5frac(c3,u5par(1,-r1)+u5par(1,-r2)+u5par(1,-r3))+"\\).",
    u5wrap(cor4),u5dis(cor4,[u5npvStr([r1,r2]),u5npvStr([-r1,-r2,-r3]),u5npvStr([r1,r3]),u5npvStr([r2,r3])],3).map(u5wrap),
    "The denominator is zero when any one of its factors is zero: \\(x = "+r1+"\\), \\(x = "+r2+"\\), or \\(x = "+r3+"\\). So the non-permissible values are <b>\\("+cor4+"\\)</b>.",
    {shape:shape,roots:[r1,r2,r3]});
});
E("u1-pk-defined-values",1,["1.1"],1,"gen",function(){
  var shape=pick(["pos","pos","neg","denom"]);
  var c0=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  if(shape==="pos"){
    var a=pick([1,2,3,4]);
    var rad="\\sqrt{"+(a===1?"x":a+"x")+u4sgn(-a*c0)+"}";
    var steps=(a===1)?("x"+u4sgn(-a*c0)+" &\\geq 0 \\\\ x &\\geq "+c0)
      :((a+"x")+u4sgn(-a*c0)+" &\\geq 0 \\\\ "+a+"x &\\geq "+(a*c0)+" \\\\ x &\\geq "+c0);
    return mcq("For which values of \\(x\\) is the expression \\("+rad+"\\) defined?",
      "\\(x \\geq "+c0+"\\)",
      ["\\(x \\leq "+c0+"\\)","\\(x \\geq "+(-c0)+"\\)","\\(x > "+c0+"\\)"],
      "A square root is defined when its radicand is non-negative: \\[ \\begin{aligned} "+steps+" \\end{aligned} \\] So the expression is defined for <b>\\(x \\geq "+c0+"\\)</b>. The endpoint is included because a square root of zero is zero.",
      {a:a,c0:c0,shape:shape});
  }
  if(shape==="neg"){
    var a2=pick([1,2,3,4]);
    var rad2="\\sqrt{"+(a2*c0)+(a2===1?" - x":" - "+a2+"x")+"}";
    var steps2=(a2===1)?((a2*c0)+" - x &\\geq 0 \\\\ -x &\\geq "+(-a2*c0)+" \\\\ x &\\leq "+c0)
      :((a2*c0)+" - "+a2+"x &\\geq 0 \\\\ -"+a2+"x &\\geq "+(-a2*c0)+" \\\\ x &\\leq "+c0);
    return mcq("For which values of \\(x\\) is the expression \\("+rad2+"\\) defined?",
      "\\(x \\leq "+c0+"\\)",
      ["\\(x \\geq "+c0+"\\)","\\(x \\leq "+(-c0)+"\\)","\\(x < "+c0+"\\)"],
      "The radicand must be non-negative. Dividing by a negative number reverses the inequality: \\[ \\begin{aligned} "+steps2+" \\end{aligned} \\] So the expression is defined for <b>\\(x \\leq "+c0+"\\)</b>.",
      {a:a2,c0:c0,shape:shape});
  }
  var n=ri(2,9);
  var expr="\\frac{"+n+"}{\\sqrt{x"+u4sgn(-c0)+"}}";
  return mcq("For which values of \\(x\\) is the expression \\("+expr+"\\) defined?",
    "\\(x > "+c0+"\\)",
    ["\\(x \\geq "+c0+"\\)","\\(x < "+c0+"\\)","\\(x > "+(-c0)+"\\)"],
    "The radicand sits in a denominator, so it must be strictly positive: zero would make the denominator zero, and a negative radicand has no real square root. \\[ \\begin{aligned} x"+u4sgn(-c0)+" &> 0 \\\\ x &> "+c0+" \\end{aligned} \\] So the expression is defined for <b>\\(x > "+c0+"\\)</b>.",
    {n:n,c0:c0,shape:shape});
});
E("u1-pk-eval-function",1,["1.1"],1,"gen",function(){
  var fn=pick(["f","g","h"]);
  var m=pick([-4,-3,-2,-1,1,2,3,4,5]),b=ri(-9,10),x0=ri(-5,8);
  var ans=m*x0+b;
  return numq("A linear function is given by \\("+fn+"(x) = "+u4lin(m,b)+"\\). What is the value of \\("+fn+"("+x0+")\\)?",
    ans,0.011,
    "Substitute the given domain value into the function and simplify: \\[ \\begin{aligned} "+fn+"("+x0+") &= "+u4num(m)+"("+x0+") + ("+b+") \\\\ &= "+u4num(m*x0)+" + ("+b+") \\\\ &= "+ans+" \\end{aligned} \\] The value is <b>\\("+ans+"\\)</b>.",
    {fn:fn,m:m,b:b,x0:x0,ans:ans});
});
E("u1-pk-solve-input",1,["1.1"],2,"gen",function(){
  var fn=pick(["f","g","h"]);
  var m=pick([-4,-3,-2,-1,1,2,3,4,5]),b=ri(-9,10),xAns=ri(-6,9);
  var target=m*xAns+b;
  return numq("A linear function is given by \\("+fn+"(x) = "+u4lin(m,b)+"\\). For what domain value is \\("+fn+"(x) = "+target+"\\)?",
    xAns,0.011,
    "Set the function equal to the given range value and solve for the input: \\[ \\begin{aligned} "+u4lin(m,b)+" &= "+target+" \\\\ "+u4num(m)+"x &= "+(target-b)+" \\\\ x &= "+xAns+" \\end{aligned} \\] The domain value is <b>\\("+xAns+"\\)</b>.",
    {fn:fn,m:m,b:b,target:target,ans:xAns});
});
E("u2-pk-simplify-trinomial",2,["2.1"],2,"gen",function(){
  var mode=pick(["both","binomialDen"]);
  var r=pick(U5NZ),s=pick(U5NZ),tt=pick(U5NZ),t=0;
  while((s===r||tt===r||tt===s)&&t<80){s=pick(U5NZ);tt=pick(U5NZ);t++;}
  var numQ=u5quad(1,-(r+s),r*s);
  if(mode==="both"){
    var denQ=u5quad(1,-(r+tt),r*tt);
    var cor=u5frac(u5lin(1,-s),u5lin(1,-tt));
    var cands=[u5frac(u5lin(1,-tt),u5lin(1,-s)),
      u5frac(u5lin(1,-r),u5lin(1,-tt)),
      u5fr(s,tt),
      u5frac(u5lin(1,-s),u5lin(1,-r))];
    return mcq("Simplify \\("+u5frac(numQ,denQ)+"\\) to lowest terms.",
      u5wrap(cor),u5dis(cor,cands,3).map(u5wrap),
      "Factor both polynomials. The numerator is \\("+u5par(1,-r)+u5par(1,-s)+"\\) and the denominator is \\("+u5par(1,-r)+u5par(1,-tt)+"\\), so the common factor \\("+u5par(1,-r)+"\\) divides out: \\[ \\begin{aligned} "+u5frac(numQ,denQ)+" &= "+u5frac(u5par(1,-r)+u5par(1,-s),u5par(1,-r)+u5par(1,-tt))+" \\\\ &= "+cor+" \\end{aligned} \\] The simplified form is <b>\\("+cor+"\\)</b>, for \\("+u5npvStr([r,tt])+"\\). Only factors divide out; the terms of the trinomials cannot be cancelled.",
      {mode:mode,r:r,s:s,t:tt});
  }
  var k=pick([2,3,4]);
  var cor2=u5frac(u5lin(1,-s),""+k);
  var cands2=[u5frac(u5lin(1,-tt),""+k),
    u5frac(u5lin(1,-s),u5lin(1,-r)),
    u5fr(s,k),
    u5frac(u5lin(1,-r),""+k)];
  return mcq("Simplify \\("+u5frac(numQ,""+k+u5par(1,-r))+"\\) to lowest terms.",
    u5wrap(cor2),u5dis(cor2,cands2,3).map(u5wrap),
    "Factor the numerator: \\("+numQ+" = "+u5par(1,-r)+u5par(1,-s)+"\\). The factor \\("+u5par(1,-r)+"\\) also appears in the denominator, so it divides out: \\[ \\begin{aligned} "+u5frac(numQ,""+k+u5par(1,-r))+" &= "+u5frac(u5par(1,-r)+u5par(1,-s),""+k+u5par(1,-r))+" \\\\ &= "+cor2+" \\end{aligned} \\] The simplified form is <b>\\("+cor2+"\\)</b>, for \\(x \\ne "+r+"\\).",
    {mode:mode,r:r,s:s,t:tt,k:k});
});
E("u2-pk-geo-ratio",2,["2.1"], 1, "gen", function () {
  var RT = [
    { rn: 2, rd: 1, t1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }, { rn: 3, rd: 1, t1: [1, 2, 3, 4, 5, 6, 7, 8] },
    { rn: 4, rd: 1, t1: [1, 2, 3, 4, 5] }, { rn: 5, rd: 1, t1: [2, 3, 4] },
    { rn: -2, rd: 1, t1: [2, 3, 4, 5, 6, 7, 8, 9] }, { rn: -3, rd: 1, t1: [1, 2, 3, 4, 5] },
    { rn: 1, rd: 2, t1: [16, 24, 32, 48, 64, 96, 128] }, { rn: 1, rd: 3, t1: [27, 54, 81, 108] },
    { rn: 2, rd: 3, t1: [54, 81, 162, 243] }, { rn: -1, rd: 2, t1: [16, 32, 48, 64, 96] }
  ];
  var c = pick(RT), t1 = pick(c.t1);
  var terms = u9geoTerms(t1, c.rn, c.rd, 5);
  var key = "\\(" + u9fr(c.rn, c.rd) + "\\)";
  var cands = [[c.rd, c.rn], [-c.rn, c.rd], [c.rn + c.rd, c.rd], [2 * c.rn, c.rd], [c.rn, c.rd + c.rn]]
    .map(function (p) { return "\\(" + u9fr(p[0], p[1]) + "\\)"; });
  var dis = u9dist3(key, cands);
  var prompt = "A geometric sequence begins \\(" + terms.join(", ") + ", \\ldots\\) What is the common ratio?";
  var sol = "The common ratio is the quotient of two consecutive terms:"
    + "\\[ \\begin{aligned} r &= \\frac{t_2}{t_1} \\\\ &= \\frac{" + terms[1] + "}{" + terms[0] + "} \\\\ &= " + u9fr(c.rn, c.rd) + " \\end{aligned} \\]"
    + "Dividing any term by the term before it gives the same quotient, so the common ratio is \\(" + u9fr(c.rn, c.rd) + "\\).";
  return mcq(prompt, key, dis, sol, { t1: t1, rn: c.rn, rd: c.rd });
});
E("u2-pk-converge-check",2,["2.1"], 1, "gen", function () {
  var CASES = [
    { rn: 1, rd: 2, t1: [8, 12, 16, 24, 40], cat: "conv" }, { rn: 3, rd: 4, t1: [64, 128], cat: "conv" },
    { rn: 2, rd: 3, t1: [81], cat: "conv" }, { rn: 1, rd: 3, t1: [54], cat: "conv" },
    { rn: -1, rd: 2, t1: [24, 32], cat: "convNeg" }, { rn: -3, rd: 4, t1: [64], cat: "convNeg" },
    { rn: -2, rd: 3, t1: [81], cat: "convNeg" }, { rn: -1, rd: 5, t1: [125], cat: "convNeg" },
    { rn: 3, rd: 2, t1: [8, 16], cat: "divPos" }, { rn: 5, rd: 4, t1: [64], cat: "divPos" },
    { rn: 4, rd: 3, t1: [81], cat: "divPos" }, { rn: 2, rd: 1, t1: [3, 4, 5, 6, 7, 8, 9], cat: "divPos" },
    { rn: -2, rd: 1, t1: [2, 3, 4, 5, 6, 7, 8], cat: "divNeg" }, { rn: -4, rd: 3, t1: [81], cat: "divNeg" },
    { rn: 1, rd: 1, t1: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cat: "one" },
    { rn: -1, rd: 1, t1: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cat: "negOne" }
  ];
  var OPTS = {
    conv: { key: "It converges, because \\(|r| < 1\\): the partial sums approach one fixed value.",
      dis: ["It diverges, because a series with infinitely many terms cannot settle on a finite sum.",
            "It diverges, because the ratio must be a whole number for a sum to exist.",
            "It converges, because every ratio below 1 produces a sum for the series."] },
    convNeg: { key: "It converges, because \\(|r| < 1\\), even though the terms alternate in sign.",
      dis: ["It diverges, because the terms alternate in sign as the series goes on.",
            "It diverges, because the common ratio is negative, so no sum can exist.",
            "It converges, because every negative ratio produces a sum for the series."] },
    divPos: { key: "It diverges, because \\(|r| > 1\\): the terms grow in size, so the partial sums never approach a value.",
      dis: ["It converges, because the common ratio is positive, so the terms keep the same sign throughout.",
            "It converges, because each term is built from the one before it by the same rule, from the first term onward.",
            "It diverges, because the first term is positive and the terms grow steadily from there."] },
    divNeg: { key: "It diverges, because \\(|r| > 1\\): the terms grow in size as they alternate in sign.",
      dis: ["It converges, because the positive and negative terms cancel each other out.",
            "It converges, because the common ratio is less than 1, so the terms shrink.",
            "It diverges, because every negative ratio produces a diverging series, whatever its size."] },
    one: { key: "It diverges, because \\(r = 1\\): the partial sums grow by the same amount every step.",
      dis: ["It converges, because the terms are constant, so the sum settles quickly.",
            "It converges to the value of the first term, since the terms never change from term to term.",
            "It diverges, because the ratio must be a fraction for a sum to exist at all."] },
    negOne: { key: "It diverges, because \\(r = -1\\): the partial sums alternate between two values and never settle.",
      dis: ["It converges to 0, because the terms cancel in pairs as they are added up, one after another.",
            "It converges, because the size of the ratio is not greater than 1 in this case.",
            "It diverges, because every negative ratio produces a diverging series in the end, whatever the terms are."] }
  };
  var c = pick(CASES), t1 = pick(c.t1);
  var terms = u9geoTerms(t1, c.rn, c.rd, 4);
  var o = OPTS[c.cat];
  var prompt = "A geometric series begins \\(" + terms.join(", ") + ", \\ldots\\) and continues with the same pattern forever. Which statement about the series is correct?";
  var sol = "The common ratio is \\(r = \\dfrac{t_2}{t_1} = " + u9fr(c.rn, c.rd) + "\\), so \\(|r| = " + u9fr(Math.abs(c.rn), c.rd) + "\\). "
    + (c.cat === "conv" || c.cat === "convNeg"
      ? "Since \\(|r| < 1\\), the terms shrink toward 0 and the partial sums approach one fixed value: the series converges."
      : c.cat === "one"
        ? "With \\(r = 1\\) every term equals the first, so each partial sum is larger than the last: the series diverges."
        : c.cat === "negOne"
          ? "With \\(r = -1\\) the partial sums alternate between \\(" + terms[0] + "\\) and 0, never settling on one value: the series diverges."
          : "Since \\(|r| > 1\\), the terms grow in size instead of shrinking toward 0, so the partial sums never approach a value: the series diverges.")
    + " The correct statement is: <b>" + o.key + "</b>";
  return mcq(prompt, o.key, o.dis, sol, { t1: t1, rn: c.rn, rd: c.rd, cat: c.cat });
});
E("u2-pk-infinite-sum",2,["2.1"], 2, "gen", function () {
  var RT = [
    { rn: 1, rd: 2, t1: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }, { rn: 1, rd: 3, t1: [4, 6, 8, 10, 12, 14, 16] },
    { rn: 2, rd: 3, t1: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }, { rn: 1, rd: 4, t1: [6, 9, 12, 15] },
    { rn: 3, rd: 4, t1: [2, 3, 4, 5, 6, 7, 8, 9, 10] }, { rn: -1, rd: 2, t1: [6, 9, 12, 15] },
    { rn: -1, rd: 3, t1: [8, 12, 16] }, { rn: 2, rd: 5, t1: [6, 9, 12] },
    { rn: -2, rd: 3, t1: [10, 15] }, { rn: 1, rd: 5, t1: [8, 12, 16] }
  ];
  var c = pick(RT), t1 = pick(c.t1);
  var rBody = u9fr(c.rn, c.rd);
  var Sn = t1 * c.rd, Sd = c.rd - c.rn;
  if (Math.random() < 0.55) {
    var key = "\\(" + u9fr(Sn, Sd) + "\\)";
    var cands = [
      "\\(" + u9fr(t1 * c.rd, c.rd + c.rn) + "\\)",
      "\\(" + u9fr(-Sn, Sd) + "\\)",
      "\\(" + u9fr(t1 * c.rn, Sd) + "\\)",
      "\\(" + u9fr(2 * Sn, Sd) + "\\)"
    ];
    var dis = u9dist3(key, cands);
    var first3 = u9geoTerms(t1, c.rn, c.rd, 3);
    var promptA = "Find the sum of the infinite geometric series \\(" + first3.join(" + ") + " + \\ldots\\)";
    var solA = "The first term is \\(" + t1 + "\\) and the common ratio is \\(r = " + rBody + "\\). Since \\(|r| < 1\\), the series converges, and"
      + "\\[ S_\\infty = \\frac{t_1}{1 - r} = \\frac{" + t1 + "}{1 - \\left(" + rBody + "\\right)} = " + u9fr(Sn, Sd) + " \\]";
    return mcq(promptA, key, dis, solA, { mode: "findS", t1: t1, rn: c.rn, rd: c.rd, Sn: Sn, Sd: Sd });
  }
  var S = ri(6, 40);
  var t1n = S * (c.rd - c.rn), t1d = c.rd;
  var keyB = "\\(" + u9fr(t1n, t1d) + "\\)";
  var candsB = [
    "\\(" + u9fr(S * (c.rd + c.rn), c.rd) + "\\)",
    "\\(" + S + "\\)",
    "\\(" + u9fr(S * c.rd, c.rd - c.rn) + "\\)",
    "\\(" + u9fr(-t1n, t1d) + "\\)"
  ];
  var disB = u9dist3(keyB, candsB);
  var promptB = "An infinite geometric series with common ratio \\(" + rBody + "\\) has a sum of \\(" + S + "\\). Find its first term.";
  var solB = "Use \\(S_\\infty = \\dfrac{t_1}{1 - r}\\) and solve for \\(t_1\\):"
    + "\\[ \\begin{aligned} " + S + " &= \\frac{t_1}{1 - \\left(" + rBody + "\\right)} \\\\ t_1 &= " + S + " \\cdot \\left(1 - \\left(" + rBody + "\\right)\\right) \\\\ &= " + u9fr(t1n, t1d) + " \\end{aligned} \\]";
  return mcq(promptB, keyB, disB, solB, { mode: "findT1", t1n: t1n, t1d: t1d, rn: c.rn, rd: c.rd, S: S });
});
E("u3-pk-npv-quadratic",3,["1.8"],2,"gen",function(){
  var shape=pick(["trinom","trinom","dos"]);
  if(shape==="dos"){
    var a=ri(2,7),n=ri(2,9);
    var cor=u5npvStr([-a,a]);
    return mcq("State the non-permissible values of the rational expression \\("+u5frac(n,"x^2 - "+(a*a))+"\\).",
      u5wrap(cor),u5dis(cor,[u5npvStr([a]),u5npvStr([-a]),u5npvStr([a*a]),u5npvStr([0,a])],3).map(u5wrap),
      "Factor the denominator and set each factor equal to zero: \\[ \\begin{aligned} x^2 - "+(a*a)+" &= 0 \\\\ "+u5par(1,-a)+u5par(1,a)+" &= 0 \\\\ x &= "+a+" \\text{ or } x = "+(-a)+" \\end{aligned} \\] So the non-permissible values are <b>\\("+cor+"\\)</b>.",
      {shape:shape,roots:[-a,a]});
  }
  var rs=u5twoRoots(),r1=rs[0],r2=rs[1];
  var b=-(r1+r2),cc=r1*r2;
  var num=pick(["const","lin"]),nv=(num==="const")?(""+ri(2,9)):u5lin(1,pick(U5NZ));
  var cor2=u5npvStr([r1,r2]);
  return mcq("State the non-permissible values of the rational expression \\("+u5frac(nv,u5quad(1,b,cc))+"\\).",
    u5wrap(cor2),u5dis(cor2,[u5npvStr([-r1,-r2]),u5npvStr([r1]),u5npvStr([r2]),u5npvStr([-r1,r2]),u5npvStr([r1,-r2])],3).map(u5wrap),
    "Factor the denominator, then set each factor equal to zero: \\[ \\begin{aligned} "+u5quad(1,b,cc)+" &= 0 \\\\ "+u5par(1,-r1)+u5par(1,-r2)+" &= 0 \\\\ x &= "+r1+" \\text{ or } x = "+r2+" \\end{aligned} \\] So the non-permissible values are <b>\\("+cor2+"\\)</b>.",
    {shape:shape,roots:[r1,r2]});
});
E("u3-pk-lcd",3,["1.8"],1,"gen",function(){
  var mode=pick(["mono","distinct","shared"]);
  if(mode==="mono"){
    var a=pick([1,2,3,4,6]),b=pick([1,2,3,4,6]),m=ri(1,3),n=ri(1,3),p=ri(2,9),q=ri(2,9);
    var L=a*b/u5gcd(a,b),E=Math.max(m,n);
    var d1=(a===1?u5pow(m):a+u5pow(m)),d2=(b===1?u5pow(n):b+u5pow(n));
    var cor=(L===1?u5pow(E):L+u5pow(E));
    var cands=[(a*b===1?u5pow(m+n):(a*b)+u5pow(m+n)),
      (L===1?u5pow(Math.min(m,n)):L+u5pow(Math.min(m,n))),
      (a*b===1?u5pow(E):(a*b)+u5pow(E)),
      u5pow(Math.max(m,n)),
      (L+2)+u5pow(E),
      (L+1)+u5pow(E),
      (L+3)+u5pow(E),
      u5pow(E+1)];
    return mcq("What is the lowest common denominator of \\("+u5frac(p,d1)+"\\) and \\("+u5frac(q,d2)+"\\)?",
      u5wrap(cor),u5dis(cor,cands,3).map(u5wrap),
      "The LCD must be a multiple of both denominators. The coefficient is the least common multiple of \\("+a+"\\) and \\("+b+"\\), which is \\("+L+"\\), and the power of \\(x\\) must be the larger of the two powers, \\(x^{"+E+"}\\). So the lowest common denominator is <b>\\("+cor+"\\)</b>. Taking the product of the coefficients or adding the powers would give a common denominator, but not the lowest one.",
      {mode:mode,a:a,b:b,m:m,n:n});
  }
  if(mode==="distinct"){
    var rs=u5twoRoots(),r=rs[0],s=rs[1],p2=ri(2,9),q2=ri(2,9);
    var cor2=u5par(1,-r)+u5par(1,-s);
    var cands2=[u5lin(2,-(r+s)),u5par(1,-r),u5par(1,-s),u5par(1,-r)+u5par(1,-r)];
    return mcq("What is the lowest common denominator of \\("+u5frac(p2,u5lin(1,-r))+"\\) and \\("+u5frac(q2,u5lin(1,-s))+"\\)?",
      u5wrap(cor2),u5dis(cor2,cands2,3).map(u5wrap),
      "The two denominators share no factor, so neither divides the other. The lowest common denominator is their product: <b>\\("+cor2+"\\)</b>. Adding the denominators would not give a multiple of either one.",
      {mode:mode,r:r,s:s});
  }
  var rs3=u5twoRoots(),r3=rs3[0],s3=rs3[1],p3=ri(2,9),q3=ri(2,9);
  var cor3=u5par(1,-r3)+u5par(1,-s3);
  var cands3=[u5par(1,-r3)+u5par(1,-s3)+u5par(1,-s3),
    u5lin(1,-s3),
    u5par(1,-r3),
    u5par(1,-s3)+u5par(1,-s3)];
  return mcq("What is the lowest common denominator of \\("+u5frac(p3,u5par(1,-r3)+u5par(1,-s3))+"\\) and \\("+u5frac(q3,u5lin(1,-s3))+"\\)?",
    u5wrap(cor3),u5dis(cor3,cands3,3).map(u5wrap),
    "The second denominator \\("+u5lin(1,-s3)+"\\) already divides the first, so it adds nothing new. The lowest common denominator is the first denominator itself: <b>\\("+cor3+"\\)</b>. Multiplying the two denominators together would repeat the factor \\("+u5par(1,-s3)+"\\).",
    {mode:mode,r:r3,s:s3});
});
E("u3-pk-recip-features",3,["1.8"],2,"gen",function(){
  var fam=pick(["va-linear","va-linear","va-quad","domain-range","point"]);
  if(fam==="va-linear"){
    var a=pick([1,2,3,-2,-3]), k=0;
    while(k===0) k=ri(-6,6);
    var b=-a*k;
    var key="\\(x = "+k+"\\)";
    var dis=["\\(x = "+(-k)+"\\)", "\\(x = "+b+"\\)", "\\(y = 0\\)"];
    if(b===k || b===-k) dis[1]="\\(x = "+(k+1)+"\\)";
    return mcq("What is the <b>vertical asymptote</b> of the graph of \\(y = \\frac{1}{"+u6Lin(a,b)+"}\\)?",
      key, dis,
      "A reciprocal function is undefined exactly where its denominator is zero, and that x-value is the vertical asymptote:"+
      "\\[ \\begin{aligned} "+u6Lin(a,b)+" &= 0 \\\\ "+(a===1?"x":a+"x")+" &= "+(-b)+" \\\\ x &= "+k+" \\end{aligned} \\]"+
      "So the graph approaches the line \\(x = "+k+"\\) without ever reaching it. The horizontal asymptote is \\(y = 0\\), which describes the end behaviour, not a vertical line.",
      {fam:fam, a:a, b:b, va:k});
  }
  if(fam==="va-quad"){
    var r1=ri(-5,2), r2=r1+pick([2,3,4]);
    var S=r1+r2, P=r1*r2;
    return mcq("What are the <b>vertical asymptotes</b> of the graph of \\(y = \\frac{1}{"+u6Quad(1,-S,P)+"}\\)?",
      "\\(x = "+r1+"\\) and \\(x = "+r2+"\\)",
      ["\\(x = "+(-r1)+"\\) and \\(x = "+(-r2)+"\\)", "\\(x = "+r1+"\\) only", "There are no vertical asymptotes"],
      "Factor the denominator first: \\("+u6Quad(1,-S,P)+" = (x - ("+r1+"))(x - ("+r2+"))\\). The function is undefined where either factor is zero, at \\(x = "+r1+"\\) and \\(x = "+r2+"\\). Each zero of the denominator gives a vertical asymptote, so there are two of them.",
      {fam:fam, r1:r1, r2:r2});
  }
  if(fam==="domain-range"){
    var a2=pick([1,2,3,-2]), k2=0;
    while(k2===0) k2=ri(-6,6);
    var b2=-a2*k2;
    function dr(d, rg){ return "Domain: all real numbers except \\(x = "+d+"\\); range: all real numbers except \\(y = "+rg+"\\)"; }
    return mcq("What are the <b>domain and range</b> of \\(y = \\frac{1}{"+u6Lin(a2,b2)+"}\\)?",
      dr(k2, 0), [dr(-k2, 0), dr(k2, 1), "Domain: all real numbers; range: all real numbers"],
      "The denominator is zero when \\("+u6Lin(a2,b2)+" = 0\\), at \\(x = "+k2+"\\), and the function is undefined there, so \\("+k2+"\\) is excluded from the domain. Every other x-value is allowed. The reciprocal of a real number is never 0, so \\(y = 0\\) is excluded from the range, and every other y-value does occur.",
      {fam:fam, a:a2, b:b2, va:k2});
  }
  var x0=ri(-5,5), y0=pick([2,4,5,10,-2,-4,-5,-10]), rev=ri(0,1)===0;
  function ptStr(x,y){ return "\\("+u6Pt(x,y)+"\\)"; }
  var frac1=(y0===2?"\\frac{1}{2}":y0===4?"\\frac{1}{4}":y0===5?"\\frac{1}{5}":y0===10?"\\frac{1}{10}":y0===-2?"-\\frac{1}{2}":y0===-4?"-\\frac{1}{4}":y0===-5?"-\\frac{1}{5}":"-\\frac{1}{10}");
  var recipDisp=frac1;
  function ptRaw(x,y){ return "("+x+", "+y+")"; }
  if(rev){
    return mcq("The point \\("+ptRaw(x0,recipDisp)+"\\) lies on the graph of the reciprocal function \\(y = \\frac{1}{f(x)}\\). Which point lies on the graph of \\(y = f(x)\\)?",
      ptStr(x0,y0),
      ["\\("+ptRaw(x0,recipDisp)+"\\)", "\\("+ptRaw(recipDisp,x0)+"\\)", ptStr(x0,-y0)],
      "A point \\((a, b)\\) on \\(y = \\frac{1}{f(x)}\\) has \\(b = \\frac{1}{f(a)}\\), so \\(f(a) = \\frac{1}{b}\\). Here \\(b = "+recipDisp+"\\), so \\(f("+x0+") = "+y0+"\\), and the corresponding point on the original function is "+ptStr(x0,y0)+". The x-coordinate does not change between the two graphs.",
      {fam:fam, x:x0, y:y0, rev:rev});
  }
  return mcq("The point "+ptStr(x0,y0)+" lies on the graph of \\(y = f(x)\\). Which point lies on the graph of the reciprocal function \\(y = \\frac{1}{f(x)}\\)?",
    "\\("+ptRaw(x0,recipDisp)+"\\)",
    [ptStr(x0,y0), "\\("+ptRaw(recipDisp,x0)+"\\)", ptStr(x0,-y0)],
    "A point \\((a, b)\\) on \\(y = f(x)\\) gives the value \\(f(a) = "+y0+"\\). On the reciprocal function the same x-value appears with the reciprocal of the y-value: \\(\\frac{1}{"+y0+"} = "+recipDisp+"\\). So the corresponding point is \\("+ptRaw(x0,recipDisp)+"\\)",
    {fam:fam, x:x0, y:y0, rev:rev});
});
E("u3-pk-solve-linear",3,["1.8"],2,"gen",function(){
  var mode=pick(["constOverLin","proportion","selfRatio"]);
  if(mode==="constOverLin"){
    var a=pick(U5NZ),m=ri(2,5),j=ri(2,6),k=m*j,x=a+j;
    var expr=u5frac(k,u5lin(1,-a))+" = "+m;
    return numq("Solve the equation \\("+expr+"\\).",
      x,0.01,
      "Restriction: \\("+u5npvStr([a])+"\\). Multiply both sides by \\("+u5lin(1,-a)+"\\): \\[ \\begin{aligned} "+k+" &= "+m+u5par(1,-a)+" \\\\ "+u5lin(1,-a)+" &= "+j+" \\\\ x &= "+x+" \\end{aligned} \\] The value \\(x = "+x+"\\) is not the restricted value, so it is kept. The solution is <b>\\(x = "+x+"\\)</b>.",
      {mode:mode,a:a,m:m,j:j});
  }
  if(mode==="proportion"){
    var av=ri(2,5),dm=ri(2,4),bv=av+dm,tv=ri(2,4),cv=dm*tv,x=av*tv;
    var expr=u5frac(av,"x")+" = "+u5frac(bv,"x + "+cv);
    return numq("Solve the equation \\("+expr+"\\).",
      x,0.01,
      "Restrictions: \\(x \\ne 0\\) and \\(x \\ne "+(-cv)+"\\). Cross-multiply, which is multiplying both sides by the LCD \\(x(x + "+cv+")\\) and then cancelling: \\[ \\begin{aligned} "+av+"(x + "+cv+") &= "+bv+"x \\\\ "+av+"x + "+(av*cv)+" &= "+bv+"x \\\\ "+(av*cv)+" &= "+dm+"x \\\\ x &= "+x+" \\end{aligned} \\] The value \\(x = "+x+"\\) is permissible, so it is kept. The solution is <b>\\(x = "+x+"\\)</b>.",
      {mode:mode,a:av,b:bv,c:cv});
  }
  var c0=ri(2,5),tv2=ri(2,5),av2=(c0-1)*tv2,x2=c0*tv2;
  var expr3=u5frac("x",u5lin(1,-av2))+" = "+c0;
  return numq("Solve the equation \\("+expr3+"\\).",
    x2,0.01,
    "Restriction: \\("+u5npvStr([av2])+"\\). Multiply both sides by \\("+u5lin(1,-av2)+"\\): \\[ \\begin{aligned} x &= "+c0+u5par(1,-av2)+" \\\\ x &= "+c0+"x "+(-c0*av2)+" \\\\ "+(c0*av2)+" &= "+(c0-1)+"x \\\\ x &= "+x2+" \\end{aligned} \\] The value \\(x = "+x2+"\\) is not the restricted value, so it is kept. The solution is <b>\\(x = "+x2+"\\)</b>.",
    {mode:mode,a:av2,c0:c0});
});
E("u3-pk-solve-extraneous",3,["1.8"],2,"gen",function(){
  var mode=pick(["oneValid","oneValid","noSolution"]);
  if(mode==="noSolution"){
    var a=ri(2,8),sg=pick([1,1,-1]),xv=sg*a;
    var expr=u5frac("1",u5lin(1,-a))+" + "+u5frac("1",u5lin(1,a))+" = "+u5frac(""+(2*a*sg),"x^2 - "+(a*a));
    var cor="No solution";
    var cands=[""+a,""+(-a),"0"];
    return mcq("Solve the equation \\("+expr+"\\).",
      cor,u5dis(cor,cands,3),
      "Restrictions: \\("+u5npvStr([-a,a])+"\\). The LCD is \\(x^2 - "+(a*a)+" = "+u5par(1,-a)+u5par(1,a)+"\\). Multiply every term by it: \\[ \\begin{aligned} "+u5par(1,a)+" + "+u5par(1,-a)+" &= "+(2*a*sg)+" \\\\ 2x &= "+(2*a*sg)+" \\\\ x &= "+xv+" \\end{aligned} \\] But \\(x = "+xv+"\\) is one of the restricted values: it makes the original denominators zero. It is an extraneous root produced by clearing the denominators, so it must be rejected, and the equation has <b>no solution</b>.",
      {mode:mode,a:a});
  }
  var av=ri(2,8),cv=av+ri(1,7),t=0;
  while(cv===2*av&&t<40){cv=av+ri(1,7);t++;}
  var r=cv-av,dv=av*av-cv*av,pres=pick(["normal","flipped"]);
  var expr2=(pres==="normal")?(u5frac("x^2",u5lin(1,-av))+" = "+u5frac(u5lin(cv,dv),u5lin(1,-av))):(u5frac(u5lin(cv,dv),u5lin(1,-av))+" = "+u5frac("x^2",u5lin(1,-av)));
  return numq("Solve the equation \\("+expr2+"\\).",
    r,0.01,
    "Restriction: \\("+u5npvStr([av])+"\\). The denominators are the same, so set the numerators equal and solve the resulting quadratic: \\[ \\begin{aligned} x^2 &= "+u5lin(cv,dv)+" \\\\ "+u5quad(1,-cv,-dv)+" &= 0 \\\\ "+u5par(1,-av)+u5par(1,-r)+" &= 0 \\\\ x &= "+av+" \\text{ or } x = "+r+" \\end{aligned} \\] The value \\(x = "+av+"\\) makes the original denominator zero, so it is extraneous and is rejected. The only solution is <b>\\(x = "+r+"\\)</b>.",
    {mode:mode,a:av,c:cv,r:r});
});
E("u4-pk-slope-rise-run",4,["3.1"],1,"gen",function(){
  var mode=ri(1,3),rise,run,desc;
  if(mode===3){
    var x1=ri(0,5),y1=ri(0,10),dx=ri(2,8),dy=0;while(dy===0)dy=ri(-9,9);
    rise=dy;run=dx;
    desc="A line segment joins the points \\("+u5pt(x1,y1)+"\\) and \\("+u5pt(x1+dx,y1+dy)+"\\)";
    var prm={mode:mode,x1:x1,y1:y1,x2:x1+dx,y2:y1+dy,ansN:u5red(rise,run)[0],ansD:u5red(rise,run)[1]};
  }else{
    var R=ri(2,24),U=ri(2,24);
    if(mode===1){rise=R;desc="A line segment rises "+R+" units over a horizontal run of "+U+" units";}
    else{rise=-R;desc="A line segment falls "+R+" units over a horizontal run of "+U+" units";}
    run=U;
    var prm={mode:mode,rise:rise,run:run,ansN:u5red(rise,run)[0],ansD:u5red(rise,run)[1]};
  }
  var ar=u5red(rise,run),ansN=ar[0],ansD=ar[1];
  var key="\\("+u5fs(ansN,ansD)+"\\)";
  var cands=["\\("+u5fs(run,rise)+"\\)","\\("+u5fs(-rise,run)+"\\)","\\("+u5fs(rise+run,run)+"\\)","\\("+u5fs(rise,run+rise)+"\\)","\\("+u5fs(rise*2,run)+"\\)"];
  var ds=u5pickS3(key,cands);
  return mcq(desc+". What is the slope of the segment?",
    key,ds,
    "Slope is rise divided by run: \\[ \\begin{aligned} m &= "+u5fs(rise,run)+" \\\\ &= "+u5fs(ansN,ansD)+" \\end{aligned} \\] The slope is <b>\\("+u5fs(ansN,ansD)+"\\)</b>.",
    prm);
});
E("u4-pk-rate-of-change",4,["3.1"],1,"gen",function(){
  var mode=ri(1,2);
  var m=pick([-3,-2,-1,-0.5,0.5,1,2,3,4]);
  var dx=pick([2,3,4,5]),x1=ri(0,6),x2=x1+dx;
  var y1=ri(1,15),y2=y1+m*dx;
  var prompt,solHead;
  if(mode===1){
    prompt="A table for a linear relation has two rows: when the input is \\("+x1+"\\), the output is \\("+y1+"\\), and when the input is \\("+x2+"\\), the output is \\("+y2+"\\). What is the rate of change of this relation?";
    solHead="The rate of change is the change in output divided by the change in input, using the two rows of the table:";
  }else{
    prompt="The graph of a linear relation passes through the points \\("+u4pairS(x1,y1)+"\\) and \\("+u4pairS(x2,y2)+"\\). What is the rate of change of this relation?";
    solHead="The rate of change is the change in the second coordinates divided by the change in the first coordinates:";
  }
  return numq(prompt,m,0.011,
    solHead+" \\[ \\begin{aligned} \\text{rate of change} &= "+FR(y2+" - "+y1,x2+" - "+x1)+" \\\\ &= "+FR(u4num(y2-y1),u4num(x2-x1))+" \\\\ &= "+u4num(m)+" \\end{aligned} \\] The rate of change is <b>\\("+u4num(m)+"\\)</b>.",
    {mode:mode,x1:x1,y1:y1,x2:x2,y2:y2,ans:m});
});
E("u4-pk-eq-slope-point",4,["3.1"],1,"gen",function(){
  var s=u5pickSlope(),mN=s[0],mD=s[1];
  var x=mD*ri(-3,3),y=ri(-9,11),b=y-(mN*x)/mD;
  var key=u5ybOpt(mN,mD,b);
  var bNegSlope=y-((-mN)*x)/mD;
  var ds=u5eqCands([mN,mD,b],[[-mN,mD,bNegSlope],[mN,mD,-b],[mD,mN,b],[mN,mD,b+3]]);
  return mcq("What is the equation, in the form \\(y = mx + b\\), of the line with slope \\("+u5fs(mN,mD)+"\\) that passes through the point \\("+u5pt(x,y)+"\\) (coordinates given as \\((x, y)\\))?",
    key,ds,
    "Substitute the slope and the point into \\(y = mx + b\\) and solve for \\(b\\), reasoning that the point must satisfy the equation: \\[ \\begin{aligned} "+y+" &= ("+u5fs(mN,mD)+")("+x+") + b \\\\ "+y+" &= "+((mN*x)/mD)+" + b \\\\ b &= "+b+" \\end{aligned} \\] The equation is <b>"+key+"</b>.",
    {mN:mN,mD:mD,x:x,y:y,b:b,keyStr:key});
});
E("u4-pk-eq-two-points",4,["3.1"],2,"gen",function(){
  var s=u5pickSlope(),mN=s[0],mD=s[1],b=ri(-9,9);
  var x1=mD*ri(-3,2),st=pick([1,2]),x2=x1+mD*st;
  var y1=mN*(x1/mD)+b,y2=mN*(x2/mD)+b;
  var key=u5ybOpt(mN,mD,b);
  var ds=u5eqCands([mN,mD,b],[[-mN,mD,y1-((-mN)*x1)/mD],[mN,mD,-b],[mD,mN,b],[mN,mD,b-3]]);
  return mcq("What is the equation, in the form \\(y = mx + b\\), of the line through the points \\("+u5pt(x1,y1)+"\\) and \\("+u5pt(x2,y2)+"\\) (coordinates given as \\((x, y)\\))?",
    key,ds,
    "First find the slope from the two points, then use one point to find the intercept, reasoning that both points must satisfy the equation: \\[ \\begin{aligned} m &= \\frac{"+y2+" - "+y1+"}{"+x2+" - "+x1+"} = "+u5fs(mN,mD)+" \\\\ b &= "+y1+" - ("+u5fs(mN,mD)+")("+x1+") = "+b+" \\\\ y &= "+u5coef(mN,mD,"x")+(b>0?" + "+b:b<0?" - "+(-b):"")+" \\end{aligned} \\] The equation is <b>"+key+"</b>.",
    {mN:mN,mD:mD,b:b,x1:x1,y1:y1,x2:x2,y2:y2,keyStr:key});
});
E("u4-pk-factor-common",4,["3.1"],1,"gen",function(){
  var att=0, d, k, A2, A1, A0, inside, origP;
  while(att<300){
    att++;
    d=ri(2,9); k=ri(1,2);
    A2=pick([0,1,2,3,-2,-3]); A1=ri(-9,9);
    A0=pick([-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9]);
    var nz=(A2!==0?1:0)+(A1!==0?1:0)+1;
    if(nz<2) continue;
    if(u3Gcd(u3Gcd(A2,A1),A0)!==1) continue;
    if(A2!==0){ var disc=A1*A1-4*A2*A0, dsq=Math.sqrt(disc); if(disc>=0&&dsq===Math.floor(dsq)) continue; }
    break;
  }
  inside={0:A0,1:A1,2:A2};
  origP={}; Object.keys(inside).forEach(function(p){ origP[Number(p)+k]=d*inside[p]; });
  function polyPS(P){ var ps=Object.keys(P).map(Number).sort(function(x,y){return y-x;});
    var cf=ps.map(function(p){ return P[p]; });
    /* rebuild with explicit degree so zero gaps are kept */
    var top=ps[0], arr=[], i;
    for(i=top;i>=0;i--) arr.push(P[i]||0);
    return u3PolyS(arr);
  }
  var gcfS=d+"x"+(k>1?"^"+k:"");
  var insideS=polyPS(inside);
  var key=gcfS+"("+insideS+")";
  var shifted={}; Object.keys(inside).forEach(function(p){ shifted[Number(p)+k]=inside[p]; });
  var scaled={}; Object.keys(inside).forEach(function(p){ scaled[p]=d*inside[p]; });
  var midFlip={0:A0,1:-A1,2:A2}, constFlip={0:-A0,1:A1,2:A2}, noConst={1:A1,2:A2};
  var cands=[ d+"("+polyPS(shifted)+")",
              gcfS+"("+polyPS(midFlip)+")",
              gcfS+"("+polyPS(constFlip)+")",
              (k>1?"x^"+k:"x")+"("+polyPS(scaled)+")",
              (d+1)+"x"+(k>1?"^"+k:"")+"("+insideS+")" ];
  if(A1===0) cands.splice(1,1);
  /* Dec 10, 2026 (GCF ruling retest): the generation guard above
     already keeps the remainder unfactorable (content 1, nonzero
     constant, and a quadratic remainder whose discriminant is never
     a perfect square); the solution now says so, since "no factor
     common to all of its terms" alone does not prove completeness. */
  var remWhy=(A2===0)?", and a linear factor cannot be broken down further"
                     :", and that quadratic does not factor further over the integers";
  return mcq("Factor completely: \\("+polyPS(origP)+"\\)",
    "\\("+key+"\\)",
    u3Opts("\\("+key+"\\)", cands.map(function(s){ return "\\("+s+"\\)"; })),
    "Every term of \\("+polyPS(origP)+"\\) is divisible by \\("+gcfS+"\\), and the remaining factor \\("+insideS+"\\) has no factor common to all of its terms"+remWhy+":"+
    "\\[ "+polyPS(origP)+" = "+key+" \\]"+
    "So the complete factorization is <b>\\("+key+"\\)</b>.",
    {d:d, k:k});
});
E("u5-pk-characteristics",5,["3.21"],2,"gen",function(){
  var a=pick([1,2,-1,-2]);
  var p=0; while(p===0) p=ri(-5,5);
  var q=ri(-6,6); if(q===0) q=3;
  var b=-2*a*p, c=a*p*p+q;
  function stYint(v){ return "The y-intercept is \\("+v+"\\)."; }
  function stAxis(v){ return "The axis of symmetry is \\(x = "+v+"\\)."; }
  function stOpen(upw){ return upw?"The parabola opens upward.":"The parabola opens downward."; }
  function stExtr(isMax, v, x){ return "The "+(isMax?"maximum":"minimum")+" value is \\("+v+"\\), reached at \\(x = "+x+"\\)."; }
  var falseYint=[b, q, -c, c+1].filter(function(v){ return v!==c; })[0];
  var chars={
    yint:{ t:stYint(c), f:stYint(falseYint) },
    axis:{ t:stAxis(p), f:stAxis(-p) },
    open:{ t:stOpen(a>0), f:stOpen(a<0) },
    extr:{ t:stExtr(a<0, q, p), f:stExtr(a>0, q, p) }
  };
  var keyChar=pick(["yint","axis","open","extr"]);
  var opts={};
  ["yint","axis","open","extr"].forEach(function(k){ opts[k]=(k===keyChar?chars[k].t:chars[k].f); });
  var qc=mcq("Which statement about the graph of \\(y = "+u2Std(a,b,c)+"\\) is <b>correct</b>?",
    opts[keyChar], ["yint","axis","open","extr"].filter(function(k){ return k!==keyChar; }).map(function(k){ return opts[k]; }),
    "Work through the characteristics one at a time. The y-intercept comes from setting \\(x = 0\\), which leaves \\(y = "+c+"\\). The axis of symmetry is \\(x = \\frac{-b}{2a} = \\frac{"+(-b)+"}{"+(2*a)+"} = "+p+"\\). Since \\(a = "+a+"\\) is "+(a>0?"positive":"negative")+", the parabola opens "+(a>0?"upward":"downward")+", so the vertex \\(("+p+", "+q+")\\) gives a "+(a>0?"minimum":"maximum")+" value of \\("+q+"\\). Only one of the four statements matches all of this.",
    {a:a, p:p, q:q, keyChar:keyChar});
  qc.figure=parSVG(a,-2*a*p,a*p*p+q,{marks:[{x:p,y:q}]});
  return qc;
});
E("u5-pk-sa-rect-prism",5,["3.21"], 2, "gen", function(){
  var l=ri(3,14), w=ri(3,12), h=ri(2,10);
  var sa=2*(l*w+l*h+w*h);
  var q=numq("Find the surface area of the right rectangular prism shown, in square centimetres.", sa, 0.01,
    "Work face by face. The front and back are "+l+" by "+h+", the sides are "+w+" by "+h+", and the top and bottom are "+l+" by "+w+": \\[ \\begin{aligned} SA &= 2(lw+lh+wh) \\\\ &= 2("+fmt(l*w)+"+"+fmt(l*h)+"+"+fmt(w*h)+") \\\\ &= 2("+fmt(l*w+l*h+w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"rect-sa", l:l, w:w, h:h});
  q.figure=u4boxSVG(l,w,h);
  return q;
}, ["Picture the net: three different faces, each with a matching partner.", "Find the area of the top, the front and one side, add them, then double."]);
E("u5-pk-vol-cylinder",5,["3.21"], 1, "gen", function(){
  var r=ri(2,10), h=ri(3,15);
  var V=u4r1(3.14*r*r*h);
  var q=numq("Find the volume of the right cylinder shown. Use \\(\\pi = 3.14\\) and give your answer in cubic centimetres, to one decimal place.", V, 0.6,
    "A cylinder is a prism with a circular base, so its volume is base area times height: \\[ \\begin{aligned} V &= \\pi r^{2} h \\\\ &= 3.14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The volume is <b>"+fmt(V)+" cm\\(^{3}\\)</b>.",
    {mode:"cyl-vol", r:r, h:h});
  q.figure=u4cylSVG(r,h,false);
  return q;
}, ["Treat the cylinder like a prism whose base is a circle.", "Find the circle area with pi times radius squared, then multiply by the height."]);
E("u5-pk-similar-context",5,["3.21"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var w = pick([8, 10, 12, 15, 20]), k = pick([1.5, 2, 2.5, 3]);
    var h = pick([6, 8, 9, 10, 12, 16]);
    var W = Math.round(w * k * 10) / 10, ans = Math.round(h * k * 100) / 100;
    var prompt = "A photo is " + fmt(w) + " cm wide and " + fmt(h) + " cm tall. It is enlarged so the print is " + fmt(W) + " cm wide, keeping the same shape. How tall is the print, in centimetres?";
    var sol = "The enlargement scale factor comes from the widths: \\[ \\begin{aligned} \\text{scale factor} &= " + fmt(W) + " \\div " + fmt(w) + " = " + fmt(k) + " \\\\ \\text{print height} &= " + fmt(h) + " \\times " + fmt(k) + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So the print is <b>" + fmt(ans) + " cm</b> tall.";
    var q = numq(prompt, ans, 0.01, sol, { mode: "photo-enlarge", w: w, h: h, k: k });
    q.figure = solRectPair({ w1: w, h1: h, wLab1: fmt(w) + " cm", hLab1: fmt(h) + " cm", cap1: "Photo", w2: W, h2: h * k, wLab2: fmt(W) + " cm", hLab2: "?", cap2: "Print", aria: "A photo and its enlargement with labelled sides" });
    return q;
  }
  if (mode === 1) {
    var real = pick([40, 50, 60, 80, 100]), mod = pick([8, 10, 12, 16, 20]);
    var k2 = mod / real;
    var part = pick([10, 15, 20, 25, 30]);
    var ans2 = Math.round(part * k2 * 100) / 100;
    if (Math.abs(ans2 - Math.round(ans2 * 10) / 10) > 0.001) { part = 20; ans2 = Math.round(part * k2 * 100) / 100; }
    var prompt2 = "A real shed is " + fmt(real) + " m long, and a scale model of it is " + fmt(mod) + " cm long. A door on the real shed is " + fmt(part) + " m wide, measured along the same direction as the lengths. How wide is the door on the model, in centimetres?";
    var sol2 = "The model scale factor is model length divided by real length: \\[ \\begin{aligned} \\text{scale factor} &= " + fmt(mod) + " \\div " + fmt(real) + " = " + fmt(k2) + " \\\\ \\text{model door} &= " + fmt(part) + " \\times " + fmt(k2) + " \\\\ &= " + fmt(ans2) + " \\end{aligned} \\] So the door on the model is <b>" + fmt(ans2) + " cm</b> wide.";
    var q = numq(prompt2, ans2, 0.01, sol2, { mode: "model-door", real: real, mod: mod, part: part });
    var figB = "";
    figB += solPoly([[45, 36], [245, 36], [245, 78], [45, 78]], "#ffffff");
    figB += solPoly([[45, 36], [45 + 200 * part / real, 36], [45 + 200 * part / real, 78], [45, 78]], FIG_SHADE);
    figB += solT(145, 92, fmt(real) + " m", 12, false);
    figB += solT(45 + 100 * part / real, 26, fmt(part) + " m", 11, false);
    figB += solPoly([[85, 116], [205, 116], [205, 146], [85, 146]], "#ffffff");
    figB += solPoly([[85, 116], [85 + 120 * part / real, 116], [85 + 120 * part / real, 146], [85, 146]], FIG_SHADE);
    figB += solT(145, 160, fmt(mod) + " cm", 12, false);
    figB += solT(85 + 60 * part / real, 108, "?", 12, false);
    q.figure = solSvg(340, 172, figB, "A shed and its scale model with the door shaded");
    return q;
  }
  var hp = pick([1.5, 1.6, 1.8]), mult = pick([2, 3, 4, 5]);
  var sp = pick([1, 1.2, 1.5, 2]);
  var sPole = Math.round(sp * mult * 10) / 10, ans3 = Math.round(hp * mult * 100) / 100;
  var prompt3 = "A person " + fmt(hp) + " m tall casts a shadow " + fmt(sp) + " m long. At the same time, a flagpole casts a shadow " + fmt(sPole) + " m long. The pole and its shadow form a triangle similar to the person and shadow triangle. How tall is the flagpole, in metres?";
  var sol3 = "The shadow is " + fmt(mult) + " times as long, so the pole is the same number of times as tall: \\[ \\begin{aligned} " + fmt(sPole) + " \\div " + fmt(sp) + " &= " + fmt(mult) + " \\\\ \\text{pole height} &= " + fmt(hp) + " \\times " + fmt(mult) + " \\\\ &= " + fmt(ans3) + " \\end{aligned} \\] So the flagpole is <b>" + fmt(ans3) + " m</b> tall.";
  var q = numq(prompt3, ans3, 0.01, sol3, { mode: "shadow-pole", hp: hp, sp: sp, mult: mult });
    q.figure = solShadowFig([{ name: "Person", h: hp, s: sp, hLab: fmt(hp) + " m", sLab: fmt(sp) + " m" }, { name: "Flagpole", h: ans3, s: sPole, hLab: "?", sLab: fmt(sPole) + " m" }], "A person and a flagpole with their shadows");
    return q;
}, ["Find the scale factor from the pair of lengths you know, then use it on the matching length.", "Divide the known image length by its matching original length first."]);
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Prior knowledge: one scale factor or one similar-triangle proportion finishes every mode.
E("u5-pk-indirect-measure",5,["3.21"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var hs = pick([1, 1.2, 1.5]), ss = pick([0.8, 1, 1.2, 1.5]);
    var mult = pick([6, 8, 10, 12, 15]);
    var sTree = Math.round(ss * mult * 10) / 10, ans = Math.round(hs * mult * 100) / 100;
    var prompt = "A stick " + fmt(hs) + " m tall casts a shadow " + fmt(ss) + " m long. At the same time, a tree casts a shadow " + fmt(sTree) + " m long. The tree and stick triangles are similar. How tall is the tree, in metres?";
    var sol = "The tree shadow is a multiple of the stick shadow: \\[ \\begin{aligned} " + fmt(sTree) + " \\div " + fmt(ss) + " &= " + fmt(mult) + " \\\\ \\text{tree height} &= " + fmt(hs) + " \\times " + fmt(mult) + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So the tree is <b>" + fmt(ans) + " m</b> tall.";
    var q = numq(prompt, ans, 0.01, sol, { mode: "tree-shadow", hs: hs, ss: ss, mult: mult });
    q.figure = solShadowFig([{ name: "Stick", h: hs, s: ss, hLab: fmt(hs) + " m", sLab: fmt(ss) + " m" }, { name: "Tree", h: ans, s: sTree, hLab: "?", sLab: fmt(sTree) + " m" }], "A stick and a tree with their shadows");
    return q;
  }
  if (mode === 1) {
    var hp = pick([1.5, 1.6, 1.8]), sp = pick([2, 2.4, 3]);
    var mult2 = pick([8, 10, 12, 15, 20]);
    var sB = Math.round(sp * mult2 * 10) / 10, ans2 = Math.round(hp * mult2 * 100) / 100;
    var prompt2 = "To measure a building, a student " + fmt(hp) + " m tall stands so her shadow is " + fmt(sp) + " m long. The building shadow at the same time is " + fmt(sB) + " m long. Using similar triangles, how tall is the building, in metres?";
    var sol2 = "Compare the shadows first, then scale the height by the same factor: \\[ \\begin{aligned} " + fmt(sB) + " \\div " + fmt(sp) + " &= " + fmt(mult2) + " \\\\ \\text{building height} &= " + fmt(hp) + " \\times " + fmt(mult2) + " \\\\ &= " + fmt(ans2) + " \\end{aligned} \\] So the building is <b>" + fmt(ans2) + " m</b> tall.";
    var q = numq(prompt2, ans2, 0.01, sol2, { mode: "building-shadow", hp: hp, sp: sp, mult: mult2 });
    q.figure = solShadowFig([{ name: "Student", h: hp, s: sp, hLab: fmt(hp) + " m", sLab: fmt(sp) + " m" }, { name: "Building", h: ans2, s: sB, hLab: "?", sLab: fmt(sB) + " m" }], "A student and a building with their shadows");
    return q;
  }
  var d = pick([3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8]), per = pick([6, 8, 10, 12, 15, 20]);
  var ans3 = Math.round(d * per * 100) / 100;
  var prompt3 = "On a scale diagram of a pond, the distance across the pond measures " + fmt(d) + " cm. The diagram scale is 1 cm represents " + fmt(per) + " m. What is the real distance across the pond, in metres?";
  var sol3 = "Multiply the diagram distance by the real length each centimetre stands for: \\[ \\begin{aligned} \\text{real distance} &= " + fmt(d) + " \\times " + fmt(per) + " \\\\ &= " + fmt(ans3) + " \\end{aligned} \\] So the real distance across the pond is <b>" + fmt(ans3) + " m</b>.";
  var q = numq(prompt3, ans3, 0.01, sol3, { mode: "pond-scale", d: d, per: per });
    var figB = '<ellipse cx="170" cy="98" rx="118" ry="52" fill="#ffffff" stroke="' + FIG_INK + '" stroke-width="2"/>';
    figB += solLine([52, 98], [288, 98], true, 1.6);
    figB += solT(170, 72, fmt(d) + " cm", 12, false);
    q.figure = solSvg(340, 175, figB, "Diagram of a pond with the distance across marked");
    return q;
}, ["Set up the matching ratio from the object you can measure, then apply it to the object you cannot.", "Divide the two shadow lengths (or use the diagram scale) to get the factor first."]);
E("u6-pk-exact-values",6,["1.12"], 2, "gen", function () {
  var degs = [120, 135, 150, 210, 225, 240, 300, 315, 330, 30, 45, 60];
  var deg = pick(degs), kind = pick(["sin", "cos", "tan"]);
  var kd = "\\" + kind;
  var pres = pick([deg, deg, deg + 360, deg - 360]);
  var ex = u1exact(kind, deg);
  var ref = u1refOf(deg);
  var corr = "\\(" + ex.s + "\\)";
  var others = ["sin", "cos", "tan"].filter(function (k) { return k !== kind; });
  var candBodies = [];
  var e1 = u1exact(kind, ref); if (e1) candBodies.push(e1.s);
  var e2 = u1exact(others[0], deg); if (e2) candBodies.push(e2.s);
  var e3 = u1exact(others[1], deg); if (e3) candBodies.push(e3.s);
  var e4 = u1exact(kind, (deg + 180) % 360); if (e4) candBodies.push(e4.s);
  var e5 = u1exact(kind, (360 - deg) % 360); if (e5) candBodies.push(e5.s);
  candBodies.push(ex.s.charAt(0) === "-" ? ex.s.slice(1) : "-" + ex.s);
  candBodies = candBodies.concat(["\\frac{1}{2}", "-\\frac{1}{2}", "\\frac{\\sqrt{2}}{2}", "-\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{3}}{2}", "-\\frac{\\sqrt{3}}{2}", "\\frac{\\sqrt{3}}{3}", "-\\frac{\\sqrt{3}}{3}", "\\sqrt{3}", "-\\sqrt{3}", "1", "-1", "0"]);
  var dis = u1dist3(ex.s, candBodies).map(function (s) { return "\\(" + s + "\\)"; });
  var q = u1quadOf(deg);
  var cotNote = pres === deg ? "" : "The angle " + pres + "° is coterminal with " + deg + "°, so it has the same ratio values. ";
  return mcq("Determine the exact value of \\(" + kd + " " + pres + "^\\circ\\).",
    corr, dis,
    cotNote + "The reference angle for " + deg + "° is " + ref + "°, and the angle terminates in Quadrant " + ["I", "II", "III", "IV"][q - 1] + ", where \\(" + kd + "\\) is " + (ex.v < 0 ? "negative" : "positive") + ". Since \\(" + kd + " " + ref + "^\\circ = " + (u1exact(kind, ref) || {}).s + "\\), the value is \\[ \\begin{aligned} " + kd + " " + deg + "^\\circ &= " + ex.s + " \\end{aligned} \\] The exact value is <b>" + corr + "</b>.",
    { deg: deg, pres: pres, kind: kind });
});
E("u6-pk-solve-equation",6,["1.12"], 2, "gen", function () {
  function pairFmt(p) { return "\\(\\theta = " + p[0] + "^\\circ\\) or \\(\\theta = " + p[1] + "^\\circ\\)"; }
  function pairFor(ratio, ref, sign) {
    if (ratio === "sin") { if (ref === 0) return [0, 180]; return sign > 0 ? [ref, 180 - ref] : [180 + ref, 360 - ref]; }
    if (ratio === "cos") { if (ref === 0) return [90, 270]; return sign > 0 ? [ref, 360 - ref] : [180 - ref, 180 + ref]; }
    if (ref === 0) return [0, 180];
    return sign > 0 ? [ref, 180 + ref] : [180 - ref, 360 - ref];
  }
  function validPair(p) { return p[0] !== p[1] && p[0] >= 0 && p[0] < 360 && p[1] >= 0 && p[1] < 360; }
  function samePair(p, q) { return (p[0] === q[0] && p[1] === q[1]) || (p[0] === q[1] && p[1] === q[0]); }
  function distPairs(corrP, candPs) {
    var out = [];
    for (var i = 0; i < candPs.length; i++) {
      var p = candPs[i];
      if (!validPair(p) || samePair(p, corrP)) continue;
      var s = pairFmt(p);
      if (out.indexOf(s) < 0) out.push(s);
      if (out.length === 3) break;
    }
    return out;
  }
  if (Math.random() < 0.55) {
    var table = [
      { ratio: "sin", a: "\\frac{1}{2}", ref: 30, sign: 1 }, { ratio: "sin", a: "\\frac{\\sqrt{2}}{2}", ref: 45, sign: 1 },
      { ratio: "sin", a: "\\frac{\\sqrt{3}}{2}", ref: 60, sign: 1 }, { ratio: "sin", a: "-\\frac{1}{2}", ref: 30, sign: -1 },
      { ratio: "sin", a: "-\\frac{\\sqrt{2}}{2}", ref: 45, sign: -1 }, { ratio: "sin", a: "-\\frac{\\sqrt{3}}{2}", ref: 60, sign: -1 },
      { ratio: "sin", a: "0", ref: 0, sign: 1 },
      { ratio: "cos", a: "\\frac{1}{2}", ref: 60, sign: 1 }, { ratio: "cos", a: "\\frac{\\sqrt{2}}{2}", ref: 45, sign: 1 },
      { ratio: "cos", a: "\\frac{\\sqrt{3}}{2}", ref: 30, sign: 1 }, { ratio: "cos", a: "-\\frac{1}{2}", ref: 60, sign: -1 },
      { ratio: "cos", a: "-\\frac{\\sqrt{2}}{2}", ref: 45, sign: -1 }, { ratio: "cos", a: "-\\frac{\\sqrt{3}}{2}", ref: 30, sign: -1 },
      { ratio: "cos", a: "0", ref: 0, sign: 1 },
      { ratio: "tan", a: "1", ref: 45, sign: 1 }, { ratio: "tan", a: "\\sqrt{3}", ref: 60, sign: 1 },
      { ratio: "tan", a: "\\frac{\\sqrt{3}}{3}", ref: 30, sign: 1 }, { ratio: "tan", a: "-1", ref: 45, sign: -1 },
      { ratio: "tan", a: "-\\sqrt{3}", ref: 60, sign: -1 }, { ratio: "tan", a: "-\\frac{\\sqrt{3}}{3}", ref: 30, sign: -1 },
      { ratio: "tan", a: "0", ref: 0, sign: 1 }
    ];
    var e = pick(table);
    var rd = "\\" + e.ratio;
    var corrP = pairFor(e.ratio, e.ref, e.sign);
    var others = e.ratio === "sin" ? ["cos", "tan"] : e.ratio === "cos" ? ["sin", "tan"] : ["sin", "cos"];
    var candPs = [
      pairFor(e.ratio, e.ref, -e.sign),
      pairFor(e.ratio, 90 - e.ref, e.sign),
      pairFor(others[0], e.ref, e.sign),
      pairFor(others[1], e.ref, e.sign),
      pairFor(e.ratio, e.ref === 30 ? 60 : 30, e.sign),
      pairFor(e.ratio, e.ref === 45 ? 30 : 45, e.sign)
    ];
    var corr = pairFmt(corrP);
    return mcq("Solve \\(" + rd + " \\theta = " + e.a + "\\) for \\(0^\\circ \\le \\theta < 360^\\circ\\).",
      corr, distPairs(corrP, candPs),
      "The reference angle is " + e.ref + "°, since \\(" + rd + " " + e.ref + "^\\circ = " + (e.a === "0" ? "0" : e.a.replace("-", "")) + "\\). The ratio \\(" + rd + "\\) is " + (e.sign > 0 ? "positive" : "negative") + " in the quadrants that give the solutions \\(\\theta = " + corrP[0] + "^\\circ\\) and \\(\\theta = " + corrP[1] + "^\\circ\\). The solutions are <b>" + corr + "</b>.",
      { mode: "exact", ratio: e.ratio, ref: e.ref, sign: e.sign });
  }
  var ratio = pick(["sin", "cos"]);
  var rd2 = "\\" + ratio;
  var av = ri(15, 95) / 100, sign = pick([1, -1]);
  var ref = Math.round((ratio === "sin" ? Math.asin(av) : Math.acos(av)) * 180 / Math.PI);
  var corrP2 = pairFor(ratio, ref, sign);
  var candPs2 = [
    pairFor(ratio, ref, -sign),
    pairFor(ratio, 90 - ref, sign),
    pairFor(ratio === "sin" ? "cos" : "sin", ref, sign),
    pairFor(ratio, Math.max(5, ref - 15), sign),
    pairFor(ratio, Math.min(85, ref + 15), sign)
  ];
  var corr2 = pairFmt(corrP2);
  var aStr = (sign < 0 ? "-" : "") + fmt(av);
  return mcq("Solve \\(" + rd2 + " \\theta = " + aStr + "\\) for \\(0^\\circ \\le \\theta < 360^\\circ\\), to the nearest degree.",
    corr2, distPairs(corrP2, candPs2),
    "The reference angle is \\(" + rd2 + "^{-1}(" + fmt(av) + ") \\approx " + ref + "^\\circ\\). The ratio \\(" + rd2 + "\\) is " + (sign > 0 ? "positive" : "negative") + " in the quadrants that give the solutions \\(\\theta = " + corrP2[0] + "^\\circ\\) and \\(\\theta = " + corrP2[1] + "^\\circ\\). The solutions are <b>" + corr2 + "</b>.",
    { mode: "dec", ratio: ratio, a: aStr });
});
E("u6-pk-point-ratios",6,["1.12"], 2, "gen", function () {
  var bases = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  var bs = pick(bases);
  var lx = bs[0], ly = bs[1], r = bs[2];
  if (Math.random() < 0.5) { var t = lx; lx = ly; ly = t; }
  var x = lx * pick([1, -1]), y = ly * pick([1, -1]);
  var kind = pick(["sin", "cos", "tan"]);
  var kd = "\\" + kind;
  var num = kind === "sin" ? y : kind === "cos" ? x : y;
  var den = kind === "sin" ? r : kind === "cos" ? r : x;
  var corr = "\\(" + u1fr(num, den) + "\\)";
  var candBodies = [u1fr(x, r), u1fr(y, r), u1fr(y, x), u1fr(x, y), u1fr(-y, r), u1fr(-x, r), u1fr(-y, x), u1fr(r, y), u1fr(r, x)];
  var dis = u1dist3(u1fr(num, den), candBodies).map(function (s) { return "\\(" + s + "\\)"; });
  var defn = kind === "sin" ? "\\sin\\theta = \\frac{y}{r}" : kind === "cos" ? "\\cos\\theta = \\frac{x}{r}" : "\\tan\\theta = \\frac{y}{x}";
  return mcq("The point P(" + x + ", " + y + ") lies on the terminal arm of an angle \\(\\theta\\) in standard position. What is the exact value of \\(" + kd + " \\theta\\)?",
    corr, dis,
    "First find the distance from the origin: \\(r = \\sqrt{(" + x + ")^2 + (" + y + ")^2} = " + r + "\\). Using \\(" + defn + "\\): \\[ \\begin{aligned} \\" + kd + " \\theta &= " + corr.slice(2, -2) + " \\end{aligned} \\] The exact value is <b>" + corr + "</b>.",
    { x: x, y: y, kind: kind });
});
// Level 3 audit Nov 29, 2026: retagged 3 to 1. Prior knowledge: each deal is one recalled fact (a sign flip for the reference-angle point, or a unit-circle value pattern), the profile of Math 3200 u8-inverse-graph, retagged to Level 1 in that audit.
E("u6-pk-reflection-points",6,["1.12"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var x = ri(2, 9), y = ri(2, 9);
    var target = pick([2, 3, 4]);
    var pts = { 2: "(" + (-x) + ", " + y + ")", 3: "(" + (-x) + ", " + (-y) + ")", 4: "(" + x + ", " + (-y) + ")" };
    var corr = pts[target];
    var others = ["(" + (-x) + ", " + y + ")", "(" + (-x) + ", " + (-y) + ")", "(" + x + ", " + (-y) + ")", "(" + y + ", " + x + ")"];
    var dis = others.filter(function (s) { return s !== corr; });
    var how = target === 2 ? "Quadrant II has the opposite x-sign from Quadrant I, with y unchanged" : target === 3 ? "Quadrant III has both signs opposite to Quadrant I" : "Quadrant IV has the opposite y-sign from Quadrant I, with x unchanged";
    return mcq("The point P(" + x + ", " + y + ") lies on the terminal arm of an angle in standard position. Which point lies on the terminal arm of the angle in Quadrant " + ["I", "II", "III", "IV"][target - 1] + " that has the same reference angle?",
      corr, dis,
      "Angles with the same reference angle have terminal arms that are reflections of one another, so their points have the same coordinate magnitudes with signs set by the quadrant. " + how + ". The point is <b>" + corr + "</b>.",
      { mode: "points", x: x, y: y, target: target });
  }
  var pats = [
    { prompt: "Which statement about the sine ratio on the interval from 0° to 360° is true?",
      correct: "As \\(\\theta\\) increases from \\(0^\\circ\\) to \\(90^\\circ\\), \\(\\sin\\theta\\) increases from 0 to 1",
      dis: ["As \\(\\theta\\) increases from \\(0^\\circ\\) to \\(90^\\circ\\), \\(\\sin\\theta\\) decreases from 1 to 0",
            "As \\(\\theta\\) increases from \\(90^\\circ\\) to \\(180^\\circ\\), \\(\\sin\\theta\\) increases from 1 to 2",
            "As \\(\\theta\\) increases from \\(180^\\circ\\) to \\(270^\\circ\\), \\(\\sin\\theta\\) increases from 0 to 1"],
      sol: "In Quadrant I, the y-coordinate on the terminal arm grows from 0 to its maximum, so \\(\\sin\\theta\\) increases from 0 to 1. It then falls back through Quadrant II, and it is negative through Quadrants III and IV." },
    { prompt: "Which statement about ratio signs is true?",
      correct: "\\(\\sin\\theta\\) is negative for every angle in Quadrant III",
      dis: ["\\(\\sin\\theta\\) is positive for every angle in Quadrant III",
            "\\(\\tan\\theta\\) is negative for every angle in Quadrant III",
            "\\(\\cos\\theta\\) is positive for every angle in Quadrant III"],
      sol: "In Quadrant III both coordinates on the terminal arm are negative, so sine and cosine are negative while tangent, a ratio of the two, is positive." },
    { prompt: "Which statement about ratio values at axis angles is true?",
      correct: "\\(\\cos\\theta = 0\\) when \\(\\theta = 90^\\circ\\) or \\(\\theta = 270^\\circ\\)",
      dis: ["\\(\\sin\\theta = 0\\) when \\(\\theta = 90^\\circ\\) or \\(\\theta = 270^\\circ\\)",
            "\\(\\cos\\theta = 0\\) when \\(\\theta = 0^\\circ\\) or \\(\\theta = 180^\\circ\\)",
            "\\(\\tan\\theta = 0\\) when \\(\\theta = 90^\\circ\\) or \\(\\theta = 270^\\circ\\)"],
      sol: "At 90° and 270° the terminal arm is vertical, so the x-coordinate is 0 and \\(\\cos\\theta = \\frac{x}{r} = 0\\). At those angles sine is 1 or -1 and tangent is undefined." },
    { prompt: "Which statement about the tangent ratio is true?",
      correct: "The values of \\(\\tan\\theta\\) are positive in Quadrants I and III",
      dis: ["The values of \\(\\tan\\theta\\) are positive in Quadrants I and II",
            "The values of \\(\\tan\\theta\\) are negative in Quadrants I and III",
            "The values of \\(\\tan\\theta\\) are positive in Quadrants II and IV"],
      sol: "Tangent is \\(\\frac{y}{x}\\), which is positive exactly when x and y have the same sign. That happens in Quadrant I (both positive) and Quadrant III (both negative)." },
    { prompt: "Which statement about the cosine ratio on the interval from 0° to 360° is true?",
      correct: "As \\(\\theta\\) increases from \\(180^\\circ\\) to \\(270^\\circ\\), \\(\\cos\\theta\\) increases from \\(-1\\) to 0",
      dis: ["As \\(\\theta\\) increases from \\(180^\\circ\\) to \\(270^\\circ\\), \\(\\cos\\theta\\) decreases from \\(-1\\) to 0",
            "As \\(\\theta\\) increases from \\(180^\\circ\\) to \\(270^\\circ\\), \\(\\sin\\theta\\) increases from 0 to \\(-1\\)",
            "As \\(\\theta\\) increases from \\(180^\\circ\\) to \\(270^\\circ\\), \\(\\cos\\theta\\) decreases from 0 to \\(-1\\)"],
      sol: "At 180° the terminal arm points along the negative x-axis, so \\(\\cos\\theta = -1\\). Turning toward 270° brings the x-coordinate back up to 0, so cosine increases from -1 to 0." }
  ];
  var p = pick(pats);
  return mcq(p.prompt, p.correct, p.dis, p.sol + " The true statement is <b>" + p.correct + "</b>.", { mode: "pattern" });
});
E("u7-pk-product-law",7,["3.41"], 1, "gen", function () {
  var a = ri(2, 9), m = ri(2, 6), n = ri(1, 6);
  if (m === 2 && n === 2) n = 3;
  var ds = u3PowDist(a, m + n, [
    { v: m * n, fb: "That multiplies the exponents. The product law adds them." },
    { v: m + n + 1, fb: "That adds one extra. Add the two exponents only." },
    { v: m + n - 1, fb: "That is one too small. Add the two exponents." },
    { v: Math.abs(m - n), fb: "That subtracts the exponents. The product law adds them." },
    { v: m * n + 1, fb: "That multiplies and adds one. Add the exponents instead." }
  ]);
  return mcq("Write \\(" + a + "^{" + m + "}\\times " + a + "^{" + n + "}\\) as a single power.",
    { t: "\\(" + a + "^{" + (m + n) + "}\\)", fb: "Correct. Same base, so the exponents add." }, ds,
    "The bases match, so add the exponents: \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + m + "+" + n + "} \\\\ &= " + a + "^{" + (m + n) + "} \\end{aligned} \\] So the single power is <b>\\(" + a + "^{" + (m + n) + "}\\)</b>.",
    { mode: "product-law", a: a, m: m, n: n });
}, ["Check whether the bases match. Matching bases use the product law.", "Add the two exponents and keep the same base."]);
E("u7-pk-two-laws",7,["3.41"], 1, "gen", function () {
  var mode = pick(["prod", "quot", "powpow"]);
  var a, expr, val, steps;
  if (mode === "prod") {
    a = ri(2, 6); var m = ri(2, 3), n = ri(2, 3);
    val = Math.pow(a, m + n);
    expr = a + "^{" + m + "}\\times " + a + "^{" + n + "}";
    steps = a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ &= " + fmt(val);
  } else if (mode === "quot") {
    a = ri(2, 7); var n2 = ri(1, 2), m2 = n2 + ri(3, 4);
    val = Math.pow(a, m2 - n2);
    expr = a + "^{" + m2 + "}\\div " + a + "^{" + n2 + "}";
    steps = a + "^{" + m2 + "}\\div " + a + "^{" + n2 + "} &= " + a + "^{" + (m2 - n2) + "} \\\\ &= " + fmt(val);
  } else {
    a = ri(2, 5); var m3 = ri(2, 3), n3 = 2;
    val = Math.pow(a, m3 * n3);
    expr = "(" + a + "^{" + m3 + "})^{" + n3 + "}";
    steps = "(" + a + "^{" + m3 + "})^{" + n3 + "} &= " + a + "^{" + (m3 * n3) + "} \\\\ &= " + fmt(val);
  }
  return numq("Evaluate \\(" + expr + "\\) by first writing it as a single power.", val, 0,
    "Apply the exponent law first, then evaluate: \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
    { mode: "two-laws-" + mode, a: a });
}, ["Use an exponent law to write the expression as one power first.", "Combine the exponents with the matching law, then evaluate that power."]);
E("u7-pk-evaluate-exp",7,["3.41"],1,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var n=pick([2,3,4]),r,m,t=0;
    if(n===2)r=ri(2,14);else if(n===3)r=ri(2,7);else r=ri(2,4);
    m=ri(1,4);while(u2gcd(m,n)!==1&&t<60){m=ri(1,4);t++;}
    var b=Math.pow(r,n),ans=Math.pow(r,m);
    return numq("Evaluate \\("+b+"^{"+FR(m,n)+"}\\).",
      ans,0.001,
      "The denominator names the root and the numerator names the power: \\["+
      "\\begin{aligned} "+b+"^{"+FR(m,n)+"} &= \\left("+u2radS(n,b)+"\\right)^"+m+" \\\\ &= "+r+"^"+m+" \\\\ &= "+ans+" \\end{aligned} \\]"+
      " The value is <b>\\("+ans+"\\)</b>.",
      {mode:mode,b:b,m:m,n:n,r:r,ans:ans});
  }
  if(mode===2){
    var fam=pick([2,5]),n2,m2,r2;
    if(fam===2){n2=pick([3,4,5]);r2=2;}else{n2=pick([2,3]);r2=5;}
    m2=ri(1,3);var tg2=0;while(u2gcd(m2,n2)!==1&&tg2<60){m2=ri(1,3);tg2++;}
    var b2=Math.pow(r2,n2),den=Math.pow(r2,m2),ans2=Math.round((1/den)*1e10)/1e10;
    return numq("Evaluate \\("+b2+"^{-"+FR(m2,n2)+"}\\). Give the exact decimal value.",
      ans2,0.001,
      "Take the root first, then the power, then the reciprocal for the negative exponent: \\["+
      "\\begin{aligned} "+b2+"^{-"+FR(m2,n2)+"} &= "+FR(1,b2+"^{"+FR(m2,n2)+" }")+" \\\\ &= "+FR(1,den+"")+" \\\\ &= "+ans2+" \\end{aligned} \\]"+
      " The value is <b>\\("+ans2+"\\)</b>.",
      {mode:mode,b:b2,m:m2,n:n2,r:r2,ans:ans2});
  }
  if(mode===3){
    var nA=pick([2,3]),rA=nA===2?ri(2,10):ri(2,5),mA=ri(1,3),tgA=0;
    while(u2gcd(mA,nA)!==1&&tgA<60){mA=ri(1,3);tgA++;}
    var bA=Math.pow(rA,nA),vA=Math.pow(rA,mA);
    var nB=pick([2,3]),rB=nB===2?ri(2,10):ri(2,5),mB=ri(1,3),tgB=0;
    while(u2gcd(mB,nB)!==1&&tgB<60){mB=ri(1,3);tgB++;}
    var bB=Math.pow(rB,nB),vB=Math.pow(rB,mB),t3=0;
    while(bB===bA&&t3<50){rB=nB===2?ri(2,10):ri(2,5);bB=Math.pow(rB,nB);vB=Math.pow(rB,mB);t3++;}
    var ans3=vA+vB;
    return numq("Evaluate \\("+bA+"^{"+FR(mA,nA)+"} + "+bB+"^{"+FR(mB,nB)+"}\\).",
      ans3,0.001,
      "Evaluate each power separately, root first and then the power: \\["+
      "\\begin{aligned} "+bA+"^{"+FR(mA,nA)+"} &= "+vA+" \\\\ "+bB+"^{"+FR(mB,nB)+"} &= "+vB+" \\\\ "+vA+" + "+vB+" &= "+ans3+" \\end{aligned} \\]"+
      " The value is <b>\\("+ans3+"\\)</b>.",
      {mode:mode,bA:bA,mA:mA,nA:nA,bB:bB,mB:mB,nB:nB,ans:ans3});
  }
  var a4=ri(2,6),p4=ri(1,3),q4=p4+ri(1,4),ans4=Math.pow(a4,q4-p4);
  return numq("Evaluate \\("+a4+"^{-"+p4+"} \\times "+a4+"^{"+q4+"}\\).",
    ans4,0.001,
    "The bases are the same, so add the exponents (the negative exponent subtracts): \\["+
    "\\begin{aligned} "+a4+"^{-"+p4+"} \\times "+a4+"^{"+q4+"} &= "+a4+"^{"+(q4-p4)+"} \\\\ &= "+ans4+" \\end{aligned} \\]"+
    " The value is <b>\\("+ans4+"\\)</b>.",
    {mode:mode,a:a4,p:p4,q:q4,ans:ans4});
});
/* Log follow-up (November 16, 2026): five entries borrowed verbatim
   from the Mathematics 3200 bank's Unit 8 (Logarithmic Functions),
   stocking the Unit 7 pool's exponential and logarithm readiness,
   which the tranche settled at zero under flagged settlement 1
   because Mathematics 3200 is a parallel course. Jason's ruling of
   November 16, 2026 supersedes the settlement: students need the
   Mathematics 3200 logarithm skills to be successful in this unit,
   so they are stocked as ordinary prior knowledge (pkFlag, not
   bridge). Only the id, the unit and the host indicator tag differ
   from the feeder entries. The feeder helpers the generators call
   (u8L, u8pow, u8frac, u8logFig, u8invSVG, and the shared plotter
   fnPathD and fnPlotSVG from the Mathematics 3200 helper file) are
   ported verbatim below; none of those names exists in this bank.
   No CRMARKS lines are carried over. The settlement and the
   candidate verdicts are recorded in the addendum to the tranche
   spec. */
function u8L(b, arg){ return "\\log_{" + b + "} " + arg; }
function u8pow(b, e){ return (b < 0 ? "(" + b + ")" : "" + b) + "^{" + e + "}"; }
function u8frac(n, d){ return "\\frac{" + n + "}{" + d + "}"; }
function fnPathD(fn,X,Y,x0,x1,y0,y1,N){
  N=N||240;var d="",pen=false,py=0,i,x,y;
  for(i=0;i<=N;i++){
    x=x0+(x1-x0)*i/N;
    try{y=fn(x);}catch(e){y=NaN;}
    if(typeof y!=="number"||!isFinite(y)||y<y0||y>y1){pen=false;continue;}
    if(pen&&Math.abs(y-py)>0.75*(y1-y0)){pen=false;}
    d+=(pen?"L ":"M ")+fmt(X(x),1)+" "+fmt(Y(y),1)+" ";
    pen=true;py=y;
  }
  return d;
}
function fnPlotSVG(fn,x0,x1,y0,y1,o){
  o=o||{};
  var i,x,y;
  if(y0===undefined||y1===undefined){
    var lo=Infinity,hi=-Infinity;
    for(i=0;i<=400;i++){
      x=x0+(x1-x0)*i/400;
      try{y=fn(x);}catch(e){y=NaN;}
      if(typeof y==="number"&&isFinite(y)){if(y<lo)lo=y;if(y>hi)hi=y;}
    }
    if(!isFinite(lo)){lo=-1;hi=1;}
    if(o.asymY!==undefined){lo=Math.min(lo,o.asymY);hi=Math.max(hi,o.asymY);}
    var padY=(hi-lo)*0.15+0.5;
    if(y0===undefined)y0=Math.floor((lo-padY)*2)/2;
    if(y1===undefined)y1=Math.ceil((hi+padY)*2)/2;
    if(y1-y0<1)y1=y0+1;
  }
  var W=440,H=250,padL=30,padR=12,padT=10,padB=24;
  var X=function(x){return padL+(x-x0)/(x1-x0)*(W-padL-padR);};
  var Y=function(y){return H-padB-(y-y0)/(y1-y0)*(H-padT-padB);};
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:440px;background:#fff;border:1px solid #d8d2c4;border-radius:6px" xmlns="http://www.w3.org/2000/svg">';
  function labFmt(v,labels){
    if(labels){for(var j=0;j<labels.length;j++){if(Math.abs(labels[j][0]-v)<1e-6)return labels[j][1];}}
    return fmt(v);
  }
  var gx=o.gx||1,gy=o.gy||1,g,idx;
  if((x1-x0)/gx<=220){
    idx=0;
    for(g=Math.ceil(x0/gx)*gx;g<=x1+1e-9;g+=gx,idx++){
      out+='<line x1="'+fmt(X(g),1)+'" y1="'+padT+'" x2="'+fmt(X(g),1)+'" y2="'+(H-padB)+'" stroke="#eae5d6" stroke-width="1"/>';
      if(o.labelX&&(!o.labelEvery||idx%o.labelEvery===0))
        out+='<text x="'+fmt(X(g),1)+'" y="'+(H-6)+'" font-size="9" fill="#5a5344" text-anchor="middle">'+labFmt(g,o.xLabels)+'</text>';
    }
  }
  if((y1-y0)/gy<=220){
    for(g=Math.ceil(y0/gy)*gy;g<=y1+1e-9;g+=gy){
      out+='<line x1="'+padL+'" y1="'+fmt(Y(g),1)+'" x2="'+(W-padR)+'" y2="'+fmt(Y(g),1)+'" stroke="#eae5d6" stroke-width="1"/>';
      if(o.labelY&&!(g===0&&o.labelX))
        out+='<text x="'+(padL-4)+'" y="'+fmt(Y(g)+3,1)+'" font-size="9" fill="#5a5344" text-anchor="end">'+labFmt(g,o.yLabels)+'</text>';
    }
  }
  if(y0<0&&y1>0)out+='<line x1="'+padL+'" y1="'+fmt(Y(0),1)+'" x2="'+(W-padR)+'" y2="'+fmt(Y(0),1)+'" stroke="'+FIG_INK+'" stroke-width="1.3"/>';
  if(x0<0&&x1>0)out+='<line x1="'+fmt(X(0),1)+'" y1="'+padT+'" x2="'+fmt(X(0),1)+'" y2="'+(H-padB)+'" stroke="'+FIG_INK+'" stroke-width="1.3"/>';
  var xLabY=(y0<0&&y1>0)?Y(0):(H-padB);
  out+='<text x="'+(W-padR-2)+'" y="'+fmt(xLabY-6,1)+'" font-size="12" fill="'+FIG_INK+'" text-anchor="end">x</text>';
  var yLabX=(x0<0&&x1>0)?X(0):padL;
  out+='<text x="'+fmt(yLabX+6,1)+'" y="'+(padT+10)+'" font-size="12" fill="'+FIG_INK+'">y</text>';
  if(o.asymY!==undefined&&o.asymY>y0&&o.asymY<y1){
    out+='<line x1="'+padL+'" y1="'+fmt(Y(o.asymY),1)+'" x2="'+(W-padR)+'" y2="'+fmt(Y(o.asymY),1)+'" stroke="'+FIG_ALT+'" stroke-width="1.4" stroke-dasharray="6 4"/>';
    out+='<text x="'+(W-padR-4)+'" y="'+fmt(Y(o.asymY)-5,1)+'" font-size="10" fill="'+FIG_ALT+'" text-anchor="end">y = '+fmt(o.asymY)+'</text>';
  }
  if(o.asymX!==undefined&&o.asymX>=x0&&o.asymX<=x1){
    out+='<line x1="'+fmt(X(o.asymX),1)+'" y1="'+padT+'" x2="'+fmt(X(o.asymX),1)+'" y2="'+(H-padB)+'" stroke="'+FIG_ALT+'" stroke-width="1.4" stroke-dasharray="6 4"/>';
    out+='<text x="'+fmt(X(o.asymX)+5,1)+'" y="'+(padT+24)+'" font-size="10" fill="'+FIG_ALT+'">x = '+fmt(o.asymX)+'</text>';
  }
  if(fn){
    var d=fnPathD(fn,X,Y,x0,x1,y0,y1,o.N);
    if(d)out+='<path d="'+d+'" fill="none" stroke="'+(o.color||FIG_ACC)+'" stroke-width="2.2"/>';
  }
  (o.extraFns||[]).forEach(function(ef){
    var dd=fnPathD(ef.fn,X,Y,x0,x1,y0,y1,o.N);
    if(dd)out+='<path d="'+dd+'" fill="none" stroke="'+(ef.color||FIG_ALT)+'" stroke-width="2"/>';
  });
  (o.points||[]).forEach(function(p,i){
    out+='<circle cx="'+fmt(X(p[0]),1)+'" cy="'+fmt(Y(p[1]),1)+'" r="3.6" fill="'+FIG_ALT+'"/>';
    if(o.pointLabels&&o.pointLabels[i])out+='<text x="'+fmt(X(p[0])+7,1)+'" y="'+fmt(Y(p[1])-7,1)+'" font-size="10" fill="'+FIG_INK+'">'+o.pointLabels[i]+'</text>';
  });
  return out+'</svg>';
}
function u8logFig(bv){ /* graph of y = log base bv of x, landmarks (1, 0) and (bv, 1) marked (Tranche 4) */
  var x1=Math.max(Math.pow(bv,2),Math.pow(bv,-2))+1;
  var gx=x1>60?10:x1>20?5:x1>8?2:1;
  return fnPlotSVG(function(x){return Math.log(x)/Math.log(bv);},0,x1,-2.4,2.4,{gx:gx,gy:1,labelX:true,labelY:true,asymX:0,points:[[1,0],[bv,1]]});
}
function u8invSVG(c){
  var ox = 70, oy = 135, u = 20, tmax = c === 2 ? 2.3 : 1.6;
  function PX(x){ return (ox + x * u).toFixed(1); }
  function PY(y){ return (oy - y * u).toFixed(1); }
  var exp = [], log = [], t;
  for (t = -2; t <= tmax + 0.001; t += 0.2){ exp.push(PX(t) + "," + PY(Math.pow(c, t))); log.push(PX(Math.pow(c, t)) + "," + PY(t)); }
  var s = "<svg width=\"240\" height=\"195\" viewBox=\"0 0 240 195\" xmlns=\"http://www.w3.org/2000/svg\">";
  s += "<line x1=\"8\" y1=\"" + oy + "\" x2=\"232\" y2=\"" + oy + "\" stroke=\"#666\" stroke-width=\"1\"/>";
  s += "<line x1=\"" + ox + "\" y1=\"8\" x2=\"" + ox + "\" y2=\"186\" stroke=\"#666\" stroke-width=\"1\"/>";
  s += "<line x1=\"" + PX(-2.6) + "\" y1=\"" + PY(-2.6) + "\" x2=\"" + PX(2.6) + "\" y2=\"" + PY(2.6) + "\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/>";
  s += "<polyline points=\"" + exp.join(" ") + "\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>";
  s += "<polyline points=\"" + log.join(" ") + "\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>";
  s += "<text x=\"" + PX(tmax) + "\" y=\"" + (PY(Math.pow(c, tmax)) - 4) + "\" font-size=\"11\" fill=\"#2563eb\">y = " + c + "^x</text>";
  s += "<text x=\"" + (PX(Math.pow(c, tmax)) - 62) + "\" y=\"" + (PY(tmax) + 14) + "\" font-size=\"11\" fill=\"#dc2626\">y = log x</text>";
  s += "<text x=\"" + (PX(2.6) - 26) + "\" y=\"" + (PY(2.6) - 4) + "\" font-size=\"11\" fill=\"#555\">y = x</text>";
  s += "</svg>";
  return s;
}
E("u7-pk-convert-form",7,["3.41"],1,"gen",function(){
  var neg = Math.random() < 0.3;
  var mode = neg ? pick(["toExp","toLog"]) : pick(["toExp","toLog","meaning"]);
  var b, e, A, Astr;
  if (neg){ b = ri(2,7); var m = ri(1,3); e = -m; A = Math.pow(b, m); Astr = u8frac(1, A); }
  else { b = ri(2,7); e = pick([2,3,4]); var guard = 0; while (e === b && guard++ < 10) e = pick([2,3,4]); A = Math.pow(b, e); Astr = "" + A; }
  var logEq = u8L(b, Astr) + " = " + e;
  var expEq = u8pow(b, e) + " = " + Astr;
  var sol = "A logarithm is an exponent: \\(" + logEq + "\\) exactly when \\(" + expEq + "\\). The base stays the base, the logarithm itself is the exponent, and the argument is the resulting power.";
  if (mode === "meaning"){
    var corr = "\\(" + b + "\\) raised to the power \\(" + e + "\\) gives \\(" + A + "\\)";
    return mcq("The statement \\(" + logEq + "\\) means that",
      corr,
      ["\\(" + e + "\\) raised to the power \\(" + b + "\\) gives \\(" + A + "\\)",
       "\\(" + b + "\\) raised to the power \\(" + A + "\\) gives \\(" + e + "\\)",
       "\\(" + A + "\\) raised to the power \\(" + b + "\\) gives \\(" + e + "\\)"],
      sol, {mode:mode, b:b, e:e});
  }
  if (mode === "toExp"){
    var dis = neg
      ? ["\\(" + u8pow(b, -e) + " = " + Astr + "\\)",
         "\\(" + u8pow(b, e) + " = " + A + "\\)",
         "\\(" + u8pow(-e, b) + " = " + A + "\\)"]
      : ["\\(" + u8pow(e, b) + " = " + Astr + "\\)",
         "\\(" + u8pow(b, A) + " = " + e + "\\)",
         "\\(" + u8pow(A, b) + " = " + e + "\\)"];
    return mcq("Write \\(" + logEq + "\\) in exponential form.", "\\(" + expEq + "\\)", dis, sol, {mode:mode, b:b, e:e});
  }
  var dis2 = neg
    ? ["\\(" + u8L(b, Astr) + " = " + (-e) + "\\)",
       "\\(" + u8L(b, "" + A) + " = " + e + "\\)",
       "\\(" + u8L(b, "" + A) + " = " + b + "\\)"]
    : ["\\(" + u8L(e, Astr) + " = " + b + "\\)",
       "\\(" + u8L(b, "" + e) + " = " + A + "\\)",
       "\\(" + u8L(A, "" + b) + " = " + e + "\\)"];
  return mcq("Write \\(" + expEq + "\\) in logarithmic form.", "\\(" + logEq + "\\)", dis2, sol, {mode:mode, b:b, e:e});
});
E("u7-pk-exact-value",7,["3.41"],1,"gen",function(){
  var b, Astr, ans, steps;
  if (Math.random() < 0.4){
    var r = pick([2,3,4,5]); b = r * r;
    var k = pick([-5,-3,-1,1,3,5]);
    Astr = k > 0 ? "" + Math.pow(r, k) : u8frac(1, Math.pow(r, -k));
    ans = k / 2;
    steps = "\\(" + b + "^{" + u8frac(k, 2) + "} = \\left(" + r + "^2\\right)^{" + u8frac(k, 2) + "} = " + r + "^{" + k + "} = " + Astr + "\\), so the logarithm is \\(" + u8frac(k, 2) + "\\).";
  } else {
    b = ri(2,10);
    var e = pick([-3,-2,-1,2,3,4]);
    Astr = e > 0 ? "" + Math.pow(b, e) : u8frac(1, Math.pow(b, -e));
    ans = e;
    steps = "\\(" + u8pow(b, e) + " = " + Astr + "\\), so the logarithm, which is the exponent, is \\(" + e + "\\).";
  }
  return numq("Determine the exact value of \\(" + u8L(b, Astr) + "\\).", ans, 0.01,
    "Look for the exponent that produces the argument from the base. " + steps, {b:b, ans:ans});
});
E("u7-pk-sketch-log",7,["3.41"],1,"gen",function(){
  var bases = [{v:2,s:"2"},{v:3,s:"3"},{v:4,s:"4"},{v:5,s:"5"},{v:6,s:"6"},{v:7,s:"7"},{v:10,s:"10"},
               {v:0.5,s:u8frac(1,2)},{v:1/3,s:u8frac(1,3)},{v:0.2,s:u8frac(1,5)}];
  var C = pick(bases), cs = C.s;
  var fn = "y = " + u8L(cs, "x");
  var ask = pick(["xint","asym","valc","val1","domain","range","dir"]);
  if (ask === "xint"){ q=mcq("What is the \\(x\\)-intercept of the graph of \\(" + fn + "\\)?",
    "\\(1\\)", ["\\(0\\)", "\\(" + cs + "\\)", "\\(-1\\)"],
    "The graph crosses the \\(x\\)-axis where \\(" + u8L(cs, "x") + " = 0\\). Since \\(" + cs + "^0 = 1\\), this happens at \\(x = 1\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v);return q; }
  if (ask === "asym"){ q=mcq("What is the vertical asymptote of the graph of \\(" + fn + "\\)?",
    "\\(x = 0\\)", ["\\(y = 0\\)", "\\(x = 1\\)", "\\(x = " + cs + "\\)"],
    "The argument \\(x\\) must stay positive, and as \\(x\\) approaches \\(0\\) the values drop without bound, so the graph approaches the line \\(x = 0\\) but never touches it.", {ask:ask, c:cs});q.figure=u8logFig(C.v);return q; }
  if (ask === "valc"){ q=mcq("What is the value of \\(" + fn + "\\) at \\(x = " + cs + "\\)?",
    "\\(1\\)", ["\\(0\\)", "\\(" + cs + "\\)", "\\(-1\\)"],
    "A logarithm gives the exponent on its base: \\(" + u8L(cs, cs) + " = 1\\) because \\(" + cs + "^1 = " + cs + "\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v);return q; }
  if (ask === "val1"){ q=mcq("What is the value of \\(" + fn + "\\) at \\(x = 1\\)?",
    "\\(0\\)", ["\\(1\\)", "\\(" + cs + "\\)", "undefined"],
    "Since \\(" + cs + "^0 = 1\\), the exponent is \\(0\\): \\(" + u8L(cs, "1") + " = 0\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v);return q; }
  if (ask === "domain"){ q=mcq("What is the domain of \\(" + fn + "\\)?",
    "\\(x > 0\\)", ["\\(x \\ge 0\\)", "\\(x < 0\\)", "all real numbers"],
    "A logarithm is defined only for positive arguments, so \\(x > 0\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v);return q; }
  if (ask === "range"){ q=mcq("What is the range of \\(" + fn + "\\)?",
    "all real numbers", ["\\(y > 0\\)", "\\(y \\ge 0\\)", "\\(y < 0\\)"],
    "As \\(x\\) grows, the logarithm grows without bound, and as \\(x\\) approaches \\(0\\) it falls without bound, so every real value occurs.", {ask:ask, c:cs});q.figure=u8logFig(C.v);return q; }
  var inc = C.v > 1;
  var q=mcq("As \\(x\\) increases, the values of \\(" + fn + "\\)",
    inc ? "increase" : "decrease",
    [inc ? "decrease" : "increase", "stay the same", "increase, then decrease"],
    (inc ? "The base \\(" + cs + "\\) is greater than \\(1\\), so larger inputs need larger exponents: the graph rises." : "The base \\(" + cs + "\\) is between \\(0\\) and \\(1\\), so larger inputs need smaller exponents: the graph falls."), {ask:ask, c:cs});q.figure=u8logFig(C.v);return q;
});
E("u7-pk-laws-equivalent",7,["3.41"],2,"gen",function(){
  var b = pick([2,3,5,10]);
  var VS = pick([["x","y","z"],["m","n","p"],["a","b","c"],["p","q","r"]]);
  var X = VS[0], Y = VS[1], Z = VS[2];
  var E1 = ri(2,4), E2 = ri(2,4), E3 = ri(2,4);
  var single = "\\(" + u8L(b, "\\left(" + u8frac(X + "^{" + E1 + "} " + Y + "^{" + E2 + "}", Z + "^{" + E3 + "}") + "\\right)") + "\\)";
  var expanded = "\\(" + E1 + u8L(b, X) + " + " + E2 + u8L(b, Y) + " - " + E3 + u8L(b, Z) + "\\)";
  var steps = "\\[ \\begin{aligned} " + u8L(b, "\\left(" + u8frac(X + "^{" + E1 + "} " + Y + "^{" + E2 + "}", Z + "^{" + E3 + "}") + "\\right)") + " &= " + u8L(b, "\\left(" + X + "^{" + E1 + "} " + Y + "^{" + E2 + "}\\right)") + " - " + u8L(b, "\\left(" + Z + "^{" + E3 + "}\\right)") + " \\\\ &= " + E1 + u8L(b, X) + " + " + E2 + u8L(b, Y) + " - " + E3 + u8L(b, Z) + " \\end{aligned} \\]";
  if (Math.random() < 0.5){
    return mcq("Which expression is equivalent to " + single + "?",
      expanded,
      ["\\(" + E1 + u8L(b, X) + " + " + E2 + u8L(b, Y) + " + " + E3 + u8L(b, Z) + "\\)",
       "\\(" + u8L(b, X) + " + " + u8L(b, Y) + " - " + u8L(b, Z) + "\\)",
       "\\(" + E1 + u8L(b, X) + " - " + E2 + u8L(b, Y) + " - " + E3 + u8L(b, Z) + "\\)"],
      "Apply the quotient law, then the product law, then the power law: " + steps + " The quotient contributes the subtraction, and each exponent becomes a coefficient.",
      {mode:"expand", b:b});
  }
  return mcq("Which single logarithm is equivalent to " + expanded + "?",
    single,
    ["\\(" + u8L(b, "\\left(" + X + "^{" + E1 + "} " + Y + "^{" + E2 + "} " + Z + "^{" + E3 + "}\\right)") + "\\)",
     "\\(" + u8L(b, "\\left(" + u8frac(Z + "^{" + E3 + "}", X + "^{" + E1 + "} " + Y + "^{" + E2 + "}") + "\\right)") + "\\)",
     "\\(" + u8L(b, "\\left(" + u8frac("(" + E1 + X + ")(" + E2 + Y + ")", "(" + E3 + Z + ")") + "\\right)") + "\\)"],
    "Reverse the laws: each coefficient becomes an exponent (power law), the sum becomes a product (product law), and the subtracted term goes to the denominator (quotient law): " + steps,
    {mode:"condense", b:b});
});
// Level 3 audit Nov 29, 2026: retagged 3 to 1. Prior knowledge: one recalled fact about inverse pairs per deal (swap the coordinates, reflect in y = x, domain and range swap), the profile of Math 3200 u8-inverse-graph, retagged to Level 1 in that audit.
E("u7-pk-inverse-graph",7,["3.41"],1,"gen",function(){
  var mode = pick(["exp2log","log2exp","reflect","swap","intercepts"]);
  if (mode === "reflect"){
    var c = pick([2,3]);
    var q = mcq("The graphs of \\(y = " + c + "^{x}\\) and \\(y = " + u8L(c, "x") + "\\) are shown. The two graphs are reflections of each other in which line?",
      "\\(y = x\\)",
      ["\\(y = -x\\)", "the \\(x\\)-axis", "the \\(y\\)-axis"],
      "The two functions are inverses, so each point \\((a, b)\\) on one graph corresponds to the point \\((b, a)\\) on the other. Swapping the coordinates of every point is a reflection in the line \\(y = x\\).",
      {mode:mode, c:c});
    q.figure = u8invSVG(c); return q;
  }
  if (mode === "swap"){
    var c2 = pick([2,3,5,10]);
    if (Math.random() < 0.5){
      var q=mcq("The domain of \\(y = " + u8L(c2, "x") + "\\) is the same as which feature of \\(y = " + c2 + "^{x}\\)?",
        "its range",
        ["its domain", "its \\(x\\)-intercept", "its asymptote"],
        "Inverse functions swap domain and range: \\(y = " + u8L(c2, "x") + "\\) has domain \\(x > 0\\), and \\(y = " + c2 + "^{x}\\) has range \\(y > 0\\). The domains are different: the exponential function is defined for every real \\(x\\).",
        {mode:mode, c:c2});if(c2<=3)q.figure=u8invSVG(c2);return q;
    }
    var q=mcq("The range of \\(y = " + c2 + "^{x}\\) is the same as which feature of \\(y = " + u8L(c2, "x") + "\\)?",
      "its domain",
      ["its range", "its \\(y\\)-intercept", "its asymptote"],
      "Inverse functions swap domain and range: \\(y = " + c2 + "^{x}\\) has range \\(y > 0\\), and \\(y = " + u8L(c2, "x") + "\\) has domain \\(x > 0\\).",
      {mode:mode, c:c2});if(c2<=3)q.figure=u8invSVG(c2);return q;
  }
  if (mode === "intercepts"){
    var c3 = pick([2,3,5,10]);
    return mcq("Which statement is true for the functions \\(y = " + c3 + "^{x}\\) and \\(y = " + u8L(c3, "x") + "\\)?",
      "The point \\((1, 0)\\) is on the graph of \\(y = " + u8L(c3, "x") + "\\) and the point \\((0, 1)\\) is on the graph of \\(y = " + c3 + "^{x}\\)",
      ["The point \\((0, 1)\\) is on the graph of \\(y = " + u8L(c3, "x") + "\\) and the point \\((1, 0)\\) is on the graph of \\(y = " + c3 + "^{x}\\)",
       "Both graphs pass through the point \\((0, 0)\\)",
       "Both graphs pass through the point \\((1, 1)\\)"],
      "The logarithm is \\(0\\) when its argument is \\(1\\), so \\((1, 0)\\) is on the logarithmic graph. The exponential function has value \\(1\\) at \\(x = 0\\), so \\((0, 1)\\) is on its graph. The two points are the image of each other under the swap \\((a, b) \\to (b, a)\\).",
      {mode:mode, c:c3});
  }
  var c4, p;
  if (mode === "exp2log"){
    c4 = pick([2,3,5,10]);
    var ps = c4 === 2 ? [-3,-2,-1,1,2,3] : (c4 === 3 ? [-2,-1,1,2,3] : (c4 === 5 ? [-1,1,2] : [-2,-1,1,2,3]));
    p = pick(ps);
    var val = Math.pow(c4, p);
    var vs = p < 0 ? u8frac(1, Math.pow(c4, -p)) : "" + val;
    var q=mcq("The point \\(\\left(" + p + ", " + vs + "\\right)\\) lies on the graph of \\(y = " + c4 + "^{x}\\). Which point lies on the graph of \\(y = " + u8L(c4, "x") + "\\)?",
      "\\(\\left(" + vs + ", " + p + "\\right)\\)",
      ["\\(\\left(" + p + ", " + vs + "\\right)\\)",
       "\\(\\left(" + vs + ", " + (-p) + "\\right)\\)",
       "\\(\\left(" + (-p) + ", " + vs + "\\right)\\)"],
      "Inverse functions swap coordinates: the point \\(\\left(" + p + ", " + vs + "\\right)\\) on \\(y = " + c4 + "^{x}\\) corresponds to \\(\\left(" + vs + ", " + p + "\\right)\\) on \\(y = " + u8L(c4, "x") + "\\), since \\(" + u8L(c4, vs) + " = " + p + "\\).",
      {mode:mode, c:c4, p:p});if(c4<=3)q.figure=u8invSVG(c4);return q;
  }
  c4 = pick([2,3,5,10]);
  var ps2 = c4 === 2 ? [-3,-2,-1,1,2,3] : (c4 === 3 ? [-2,-1,1,2,3] : (c4 === 5 ? [-1,1,2] : [-2,-1,1,2,3]));
  p = pick(ps2);
  var val2 = Math.pow(c4, p);
  var vs2 = p < 0 ? u8frac(1, Math.pow(c4, -p)) : "" + val2;
  var q=mcq("The point \\(\\left(" + vs2 + ", " + p + "\\right)\\) lies on the graph of \\(y = " + u8L(c4, "x") + "\\). Which point lies on the graph of \\(y = " + c4 + "^{x}\\)?",
    "\\(\\left(" + p + ", " + vs2 + "\\right)\\)",
    ["\\(\\left(" + vs2 + ", " + p + "\\right)\\)",
     "\\(\\left(" + (-p) + ", " + vs2 + "\\right)\\)",
     "\\(\\left(" + vs2 + ", " + (-p) + "\\right)\\)"],
    "Inverse functions swap coordinates: the point \\(\\left(" + vs2 + ", " + p + "\\right)\\) on \\(y = " + u8L(c4, "x") + "\\) corresponds to \\(\\left(" + p + ", " + vs2 + "\\right)\\) on \\(y = " + c4 + "^{x}\\), since \\(" + c4 + "^{" + p + "} = " + vs2 + "\\).",
    {mode:mode, c:c4, p:p});if(c4<=3)q.figure=u8invSVG(c4);return q;
});
E("u8-pk-area-triangle",8,["4.1"], 1, "gen", function(){
  var b=ri(6,16), h=ri(4,12), A=b*h/2;
  var fig='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle with base and height labelled">'
    +'<polygon points="55,145 245,145 120,50" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="120" y1="50" x2="120" y2="145" stroke="'+FIG_ALT+'" stroke-width="1.8" stroke-dasharray="5 4"/>'
    +_txt(150,163,"base = "+b+" cm",12.5,false)
    +_txt(104,100,"h = "+h+" cm",12,false)
    +'</svg>';
  var pool=[b*h,b+h,A+b,A*3];
  var seen={}; seen[fmt(A)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmt(pool[i]);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k+" cm²", fb:i===0?"That is the area of the full parallelogram: a triangle is half of it.":"Check the formula: area of a triangle is base times height divided by 2."});
  }
  var q=mcq("What is the area of the triangle in the diagram?",
    {t:fmt(A)+" cm²", fb:"Yes: A = (base x height) / 2 = ("+b+" x "+h+") / 2 = "+fmt(A)+" cm²."},
    ds,
    "\\[ \\begin{aligned} A &= "+FR("b \\times h","2")+" \\\\ &= "+FR(b+" \\times "+h,"2")+" \\\\ &= "+fmt(A)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmt(A)+" cm²</b>.",
    {b:b, h:h});
  q.figure=fig;
  return q;
}, ["Area of a triangle is base times height, divided by 2.", "Start by multiplying base by height, then halve the result."]);
E("u8-pk-area-parallelogram",8,["4.1"], 2, "gen", function(){
  var b=ri(6,15), h=ri(4,10), s=h+ri(1,4);
  var A=b*h;
  var fig='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallelogram with base, height and slanted side labelled">'
    +'<polygon points="55,140 215,140 245,60 85,60" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="110" y1="60" x2="110" y2="140" stroke="'+FIG_ALT+'" stroke-width="1.8" stroke-dasharray="5 4"/>'
    +_txt(135,158,"base = "+b+" cm",12.5,false)
    +_txt(96,102,"h = "+h+" cm",12,false)
    +_txt(238,88,""+s+" cm",12,false)
    +'</svg>';
  var pool=[b*s,A/2,b+h,b*s/2];
  var seen={}; seen[fmt(A)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmt(pool[i]);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k+" cm²", fb:i===0?"That multiplies by the slanted side: area uses the perpendicular height.":"Check the formula: area of a parallelogram is base times height."});
  }
  var q=mcq("What is the area of the parallelogram in the diagram?",
    {t:fmt(A)+" cm²", fb:"Yes: A = base x height = "+b+" x "+h+" = "+A+" cm²."},
    ds,
    "\\[ \\begin{aligned} A &= b \\times h \\\\ &= "+b+" \\times "+h+" \\\\ &= "+A+" \\text{ cm}^2 \\end{aligned} \\] The slanted side length is not used. The answer is <b>"+A+" cm²</b>.",
    {b:b, h:h, s:s});
  q.figure=fig;
  return q;
}, ["Area of a parallelogram is base times the perpendicular height.", "Start by finding the height: the dashed line at right angles to the base."]);
E("u8-pk-sa-rect-prism",8,["4.1"], 2, "gen", function(){
  var l=ri(3,14), w=ri(3,12), h=ri(2,10);
  var sa=2*(l*w+l*h+w*h);
  var q=numq("Find the surface area of the right rectangular prism shown, in square centimetres.", sa, 0.01,
    "Work face by face. The front and back are "+l+" by "+h+", area "+fmt(l*h)+" each; the sides are "+w+" by "+h+", area "+fmt(w*h)+" each; and the top and bottom are "+l+" by "+w+", area "+fmt(l*w)+" each. Double each face area for its matching pair and add: \\[ \\begin{aligned} SA &= 2("+fmt(l*w)+") + 2("+fmt(l*h)+") + 2("+fmt(w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"rect-sa", l:l, w:w, h:h});
  q.figure=u4boxSVG(l,w,h);
  return q;
}, ["Picture the net: three different faces, each with a matching partner.", "Find the area of the top, the front and one side, add them, then double."]);
E("u8-pk-multiply-monomial",8,["4.1"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var mode=ri(0,2);
    if(mode===2){
      var b=u4nz(-7,7),c=u4nz(-8,8);
      var corr=u4m(b,c,0);
      var ds=[{t:u4m(0,b+c,0),fb:"Multiplying by x raises each power; the terms do not merge into one x term."},{t:u4m(b,0,0),fb:"That multiplies only the first term; x multiplies every term."},{t:u4m(-b,c,0),fb:"The first product has the wrong sign."},{t:u4m(b,-c,0),fb:"The second product has the wrong sign."}];
      if(!u4ok(corr,ds))continue;
      ds=ds.slice(0,3);
      var sol="Multiply every term by \\(x\\): \\[ \\begin{aligned} x("+u4p(0,b,c)+") &= x \\cdot "+u4expr([[b,"x"]])+" + x \\cdot ("+fmt(c)+") \\\\ &= "+u4p(b,c,0)+" \\end{aligned} \\] So the product is <b>"+corr+"</b>.";
      return mcq("Multiply: \\(x("+u4p(0,b,c)+")\\)",{t:corr,fb:"Correct: x multiplies every term and each power rises by one."},ds,sol,{mode:"x-times-bi",b:b,c:c,cr:3});
    }
    var k=pick([-5,-4,-3,-2,2,3,4,5]);
    var tri=mode===1;
    var a=tri?u4nz(-5,5):0,b2=u4nz(-7,7),c2=u4nz(-8,8);
    var corr2=u4m(k*a,k*b2,k*c2);
    var ds2=[{t:u4m(k*a,b2,c2),fb:"That multiplies only the first term; the monomial multiplies every term."},{t:u4m(k*a,k*b2,c2),fb:"The constant term was left unmultiplied; the monomial multiplies every term."},{t:u4m(k*a,k*b2,-k*c2),fb:"The constant product has the wrong sign."},{t:u4m(a+k,b2+k,c2+k),fb:"That adds the monomial to each coefficient; this question multiplies."}];
    if(!u4ok(corr2,ds2))continue;
    ds2=ds2.slice(0,3);
    var prts=[];if(a!==0)prts.push("("+u4expr([[k*a,"x^{2}"]])+")");prts.push("("+u4expr([[k*b2,"x"]])+")");prts.push("("+fmt(k*c2)+")");
    var sol2="Multiply every term by \\("+fmt(k)+"\\): \\[ \\begin{aligned} "+fmt(k)+"("+u4p(a,b2,c2)+") &= "+prts.join("+")+" \\\\ &= "+u4p(k*a,k*b2,k*c2)+" \\end{aligned} \\] So the product is <b>"+corr2+"</b>.";
    return mcq("Multiply: \\("+fmt(k)+"("+u4p(a,b2,c2)+")\\)",{t:corr2,fb:"Correct: the monomial multiplies every term."},ds2,sol2,{mode:tri?"const-times-tri":"const-times-bi",k:k,a:a,b:b2,c:c2,cr:3});
  }
  return mcq("Multiply: \\(3(2x+5)\\)",{t:u4m(0,6,15),fb:"Correct: the monomial multiplies every term."},[{t:u4m(0,6,5),fb:"The constant was left unmultiplied."},{t:u4m(0,5,15),fb:"The x term was left unmultiplied."},{t:u4m(0,6,-15),fb:"The constant product has the wrong sign."}],"Multiplying every term gives <b>"+u4m(0,6,15)+"</b>.",{mode:"const-times-bi",cr:3});
}, ["The monomial multiplies every term inside the brackets, not just the first one.", "First multiply the monomial by the first term, then by each remaining term."]);
var PKFOR3208__C1=["1.1","1.2","1.3","1.4","1.5","1.6","1.7"];
var PKFOR3208__C2=["1.8","1.9","1.10"];
var PKFOR3208__C3=["1.11","1.12","1.13","1.14","1.15"];
var PKFOR3208__C4=["2.1","2.2","2.3","2.4","2.5","2.6","2.7","2.8","2.9","2.10","2.11","2.12","2.13","2.14","2.15","2.16","2.17","2.18","2.19","2.20","2.21"];
var PKFOR3208__C5=["3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","3.11","3.12","3.13","3.14","3.15","3.16","3.17","3.18","3.19","3.20"];
var PKFOR3208__C6=["3.21","3.22","3.23","3.24","3.25","3.26","3.27","3.28","3.29","3.30","3.31","3.32","3.33","3.34"];
var PKFOR3208__C7=["3.35","3.36","3.37","3.38","3.39","3.40","3.41","3.42","3.43","3.44","3.45","3.46","3.47","3.48"];
var PKFOR3208__C8=["4.1","4.2","4.3","4.4","4.5","4.6","4.7","4.8","4.9","4.10","4.11","4.12"];
var PKT3208={
  "u1-pk-simplify-basic":{src:"Mathematics 2200 indicator 3.5",group:"rational-expressions",for:PKFOR3208__C1},
  "u1-pk-npv-basic":{src:"Mathematics 2200 indicator 3.1",group:"undefined-values",for:PKFOR3208__C1},
  "u1-pk-defined-values":{src:"Mathematics 2200 indicator 1.12",group:"definedness",for:PKFOR3208__C1},
  "u1-pk-eval-function":{src:"Mathematics 1201 indicator 4.47",group:"function-notation",for:PKFOR3208__C1},
  "u1-pk-solve-input":{src:"Mathematics 1201 indicator 4.48",group:"function-notation",for:PKFOR3208__C1},
  "u2-repeating-decimal":{src:"Mathematics 2200 indicator 4.71 (seed entry, flagged in this bank on the November 13, 2026 audit; metadata completed by this tranche)",group:"sequences",for:PKFOR3208__C4},
  "u2-pk-simplify-trinomial":{src:"Mathematics 2200 indicator 3.5",group:"rational-expressions",for:PKFOR3208__C4},
  "u2-pk-geo-ratio":{src:"Mathematics 2200 indicator 4.63",group:"sequences",for:PKFOR3208__C4},
  "u2-pk-converge-check":{src:"Mathematics 2200 indicator 4.70",group:"sequences",for:PKFOR3208__C4},
  "u2-pk-infinite-sum":{src:"Mathematics 2200 indicator 4.70",group:"sequences",for:PKFOR3208__C4},
  "u3-pk-npv-quadratic":{src:"Mathematics 2200 indicator 3.2",group:"undefined-values",for:PKFOR3208__C2},
  "u3-pk-lcd":{src:"Mathematics 2200 indicator 3.10",group:"rational-expressions",for:PKFOR3208__C2},
  "u3-pk-recip-features":{src:"Mathematics 2200 indicator 4.33",group:"domain-range",for:PKFOR3208__C2},
  "u3-pk-solve-linear":{src:"Mathematics 2200 indicator 3.18",group:"equation-solving",for:PKFOR3208__C2},
  "u3-pk-solve-extraneous":{src:"Mathematics 2200 indicator 3.19",group:"equation-solving",for:PKFOR3208__C2},
  "u4-pk-slope-rise-run":{src:"Mathematics 1201 indicator 4.18",group:"slope",for:PKFOR3208__C5},
  "u4-pk-rate-of-change":{src:"Mathematics 1201 indicator 4.19",group:"rate-of-change",for:PKFOR3208__C5},
  "u4-pk-eq-slope-point":{src:"Mathematics 1201 indicator 4.42",group:"graph-forms",for:PKFOR3208__C5},
  "u4-pk-eq-two-points":{src:"Mathematics 1201 indicator 4.43",group:"graph-forms",for:PKFOR3208__C5},
  "u4-pk-factor-common":{src:"Mathematics 2200 indicator 3.14",group:"factoring",for:PKFOR3208__C5},
  "u5-pk-characteristics":{src:"Mathematics 2200 indicator 4.41",group:"graph-reading",for:PKFOR3208__C6},
  "u5-pk-sa-rect-prism":{src:"Mathematics 1201 indicator 5.2",group:"measurement",for:PKFOR3208__C6},
  "u5-pk-vol-cylinder":{src:"Mathematics 1201 indicator 5.8",group:"measurement",for:PKFOR3208__C6},
  "u5-pk-similar-context":{src:"Mathematics 9 indicator 10.15",group:"similarity",for:PKFOR3208__C6},
  "u5-pk-indirect-measure":{src:"Mathematics 9 indicator 10.19",group:"similarity",for:PKFOR3208__C6},
  "u6-pk-exact-values":{src:"Mathematics 2200 indicator 7.20",group:"trig-ratios",for:PKFOR3208__C3},
  "u6-pk-solve-equation":{src:"Mathematics 2200 indicator 7.19",group:"trig-ratios",for:PKFOR3208__C3},
  "u6-pk-point-ratios":{src:"Mathematics 2200 indicator 7.15",group:"trig-ratios",for:PKFOR3208__C3},
  "u6-pk-reflection-points":{src:"Mathematics 2200 indicator 7.21",group:"trig-ratios",for:PKFOR3208__C7},
  "u7-pk-product-law":{src:"Mathematics 1201 indicator 1.6",group:"exponent-laws",for:PKFOR3208__C7},
  "u7-pk-two-laws":{src:"Mathematics 1201 indicator 1.6",group:"exponent-laws",for:PKFOR3208__C7},
  "u7-pk-evaluate-exp":{src:"Mathematics 1201 indicator 1.6",group:"exponent-laws",for:PKFOR3208__C7},
  "u7-pk-convert-form":{src:"Mathematics 3200 indicator 1.1",group:"log-functions",for:PKFOR3208__C7},
  "u7-pk-exact-value":{src:"Mathematics 3200 indicator 1.3",group:"log-functions",for:PKFOR3208__C7},
  "u7-pk-sketch-log":{src:"Mathematics 3200 indicator 4.38",group:"log-functions",for:PKFOR3208__C7},
  "u7-pk-laws-equivalent":{src:"Mathematics 3200 indicator 1.7",group:"log-laws",for:PKFOR3208__C7},
  "u7-pk-inverse-graph":{src:"Mathematics 3200 indicator 4.37",group:"log-functions",for:PKFOR3208__C7},
  "u8-pk-area-triangle":{src:"Mathematics 8, area of triangles (Mathematics 6 outcome MA6.9.10)",group:"area",for:PKFOR3208__C8},
  "u8-pk-area-parallelogram":{src:"Mathematics 8, area of parallelograms (Mathematics 6 outcome MA6.9.10)",group:"area",for:PKFOR3208__C8},
  "u8-pk-sa-rect-prism":{src:"Mathematics 9 indicator surface area from a net",group:"measurement",for:PKFOR3208__C8},
  "u8-pk-multiply-monomial":{src:"Mathematics 9 indicator 8.8",group:"polynomial-operations",for:PKFOR3208__C8}
};
BANK.forEach(function(e){var t=PKT3208[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=t.for.slice();e.pkGroup=t.group;if(t.bridge)e.pkBridge=true;}});

/* ============ Constructed-response marks (generated) ============ */
/* Built by assemble-bank.py from the CRMARKS manifests at the top of
   each unit file. Exam Section B draws only from these entries. */
window.__BANK_CRMARKS={"cpt-c-asymptotes-horizontal":4,"cpt-c-asymptotes-vertical":4,"cpt-c-continuity-k":6,"cpt-c-continuity-x2":3,"cpt-c-create-discontinuity":2,"cpt-c-curve-concavity":4,"cpt-c-curve-intercepts":2,"cpt-c-curve-monotonic":4,"cpt-c-deriv-definition":7,"cpt-c-optimization":7,"cpt-c-related-rates":7,"cpt-c-tangent-line":4,"cpt-s-proof-sine-derivative":3,"u1-add-graph-sum-point":2,"u1-compose-domain-range":2,"u1-compose-equation":2,"u1-compose-equation-cr":2,"u1-compose-justify":3,"u1-compose-params":3,"u1-compose-solve-cr":3,"u1-compose-value":2,"u1-compose-value-cr":3,"u1-compound-inequality":2,"u1-decompose":2,"u1-decompose-cr":2,"u1-domain-combined":2,"u1-domain-count-cr":2,"u1-evaluate-operation":1,"u1-graph-operation":2,"u1-operation-value-cr":3,"u1-pk-defined-values":2,"u1-pk-npv-basic":2,"u1-pk-simplify-basic":2,"u1-quotient-restrictions":2,"u1-range-product":2,"u1-write-operation":2,"u2-asymptote-behaviour":2,"u2-continuity-definition":3,"u2-continuity-interval":3,"u2-discontinuity-type":2,"u2-horizontal-asymptote":1,"u2-limit-absvalue":2,"u2-limit-argument-cr":3,"u2-limit-at-infinity":2,"u2-limit-complex-fraction":2,"u2-limit-conjugate":2,"u2-limit-existence":1,"u2-limit-factor-cancel":2,"u2-limit-graph":3,"u2-limit-infinite":2,"u2-limit-properties":1,"u2-limit-substitution":1,"u2-limit-table":1,"u2-limit-undetermined":4,"u2-oblique-asymptote":2,"u2-pk-converge-check":2,"u2-pk-geo-ratio":2,"u2-pk-infinite-sum":2,"u2-pk-simplify-trinomial":2,"u2-reciprocal-limit":1,"u2-removable-redefine":3,"u2-repeating-decimal":2,"u2-sequence-convergence":1,"u3-add-double-factor-classify":2,"u3-add-intercept-asymptote-pair":2,"u3-asymptote-set":3,"u3-asymptote-value-cr":2,"u3-behaviour-written-cr":5,"u3-build-from-features":2,"u3-end-behaviour":2,"u3-features-basic":2,"u3-hole-coordinates":3,"u3-hole-or-asymptote":1,"u3-hole-value-cr":3,"u3-inequality-integers":2,"u3-near-npv":2,"u3-pk-lcd":2,"u3-pk-npv-quadratic":2,"u3-pk-recip-features":2,"u3-rational-application-cr":5,"u3-rational-equation-cr":2,"u3-rational-justify":3,"u3-rational-to-spec":4,"u3-sketch-features":3,"u4-abs-value-claim":4,"u4-average-rate":1,"u4-average-rate-context":1,"u4-average-rate-secant-slope":2,"u4-basic-derivatives":2,"u4-basic-derivatives-value":1,"u4-chain-rule":2,"u4-chain-rule-power-fraction":2,"u4-chain-values":2,"u4-definition-h-form":2,"u4-definition-identify":2,"u4-definition-point":2,"u4-derivative-extremum-x":2,"u4-derivative-graph-features":2,"u4-derivative-roots-form":2,"u4-derivative-zero-points":1,"u4-differentiability-point":2,"u4-differentiability-why":2,"u4-differentiable-params":3,"u4-differentiable-values":2,"u4-first-principles":2,"u4-first-principles-pick":2,"u4-first-principles-setup":2,"u4-higher-derivative-expression":2,"u4-higher-derivatives":2,"u4-implicit-expression":3,"u4-implicit-second":3,"u4-implicit-second-hyperbola":3,"u4-instantaneous-concept":1,"u4-instantaneous-estimate":2,"u4-instantaneous-meaning":2,"u4-motion":2,"u4-motion-direction":2,"u4-notation":2,"u4-notation-convert":2,"u4-pk-eq-slope-point":2,"u4-pk-eq-two-points":2,"u4-pk-factor-common":2,"u4-pk-slope-rise-run":2,"u4-product-quotient":3,"u4-product-rule-derive":2,"u4-quotient-rule-setup":2,"u4-secant-tangent":2,"u4-sketch-from-derivative":3,"u4-tangent-normal":2,"u4-tangent-parameter":3,"u4-tangent-point-slope":2,"u5-concavity-meaning":2,"u5-opt-charter":3,"u5-opt-endpoint":4,"u5-opt-setup":2,"u5-opt-solve-a":3,"u5-opt-solve-b":2,"u5-pk-characteristics":2,"u5-poly-intervals":2,"u5-rr-cone":3,"u5-rr-interpret":2,"u5-rr-ladder":3,"u5-rr-separation":2,"u5-rr-tracking":3,"u6-angle-rate":2,"u6-deriv-proof":2,"u6-inv-compose":2,"u6-inv-exact":1,"u6-inv-graph":2,"u6-inv-relate":2,"u6-inv-restrict":2,"u6-invderiv":2,"u6-invderiv-derive":2,"u6-limit-param":2,"u6-pk-exact-values":2,"u6-pk-point-ratios":2,"u6-pk-reflection-points":3,"u6-pk-solve-equation":2,"u6-std-limits":2,"u6-trig-deriv":3,"u6-trig-limit":2,"u6-wcr-tangent-slope-tan":4,"u7-add-hyperbolic-definition":2,"u7-deriv-exponential":2,"u7-deriv-log":2,"u7-derivation-next-step":2,"u7-exp-log-features":2,"u7-exponential-limit":1,"u7-growth-decay":2,"u7-hyperbolic-solve":3,"u7-hyperbolic-values":2,"u7-interpret-derivative":2,"u7-pk-convert-form":2,"u7-pk-inverse-graph":3,"u7-pk-laws-equivalent":2,"u7-pk-product-law":2,"u7-pk-sketch-log":2,"u7-wcr-hyperbolic-derivative-point":5,"u8-add-antiderivative-linear-combination":2,"u8-add-estimate-expression":2,"u8-add-general-antiderivative-power":2,"u8-add-notation-correct-equation":2,"u8-add-particular-constant":2,"u8-antiderivative-meaning":2,"u8-area-between":3,"u8-area-estimate":1,"u8-area-under":2,"u8-definite-eval":2,"u8-general-antiderivative":3,"u8-motion-acceleration":3,"u8-motion-velocity":2,"u8-notation":2,"u8-particular-solution":2,"u8-pk-area-parallelogram":2,"u8-pk-area-triangle":2,"u8-pk-multiply-monomial":2,"u8-properties":2,"u8-riemann-convert":2,"u8-wcr-integral-properties-value":4};
/* ============ Bimodal entries (generated) ============ */
/* Built by assemble-bank.py from the BIMODAL manifests in the unit
   files (Spec-Bimodal-Questions-2026-11-19.md): entries whose
   multiple-choice questions may be stripped to constructed
   response, class a (online-checkable) or b (print/self-check). */
window.__BANK_BIMODAL={"cpt-c-asymptotes-horizontal":"a","cpt-c-asymptotes-vertical":"a","cpt-c-curve-concavity":"a","cpt-c-curve-intercepts":"a","cpt-c-curve-monotonic":"a","cpt-c-deriv-definition":"a","cpt-c-optimization":"a","cpt-c-related-rates":"a","cpt-c-tangent-line":"a","u1-add-graph-sum-point":"a","u1-compose-domain-range":"b","u1-compose-equation":"b","u1-compose-justify":"b","u1-compound-inequality":"a","u1-domain-combined":"b","u1-pk-defined-values":"b","u1-pk-npv-basic":"b","u1-pk-simplify-basic":"b","u1-quotient-restrictions":"a","u1-range-product":"a","u2-asymptote-behaviour":"a","u2-continuity-interval":"a","u2-discontinuity-type":"a","u2-limit-absvalue":"a","u2-limit-complex-fraction":"a","u2-limit-conjugate":"a","u2-limit-factor-cancel":"a","u2-limit-graph":"a","u2-oblique-asymptote":"b","u2-pk-converge-check":"b","u2-pk-geo-ratio":"a","u2-pk-infinite-sum":"a","u2-pk-simplify-trinomial":"b","u2-repeating-decimal":"a","u3-add-double-factor-classify":"b","u3-add-intercept-asymptote-pair":"b","u3-asymptote-set":"a","u3-hole-coordinates":"a","u3-pk-lcd":"b","u3-pk-npv-quadratic":"a","u3-pk-recip-features":"b","u3-rational-justify":"a","u4-average-rate-secant-slope":"a","u4-basic-derivatives":"b","u4-chain-rule":"b","u4-chain-rule-power-fraction":"b","u4-definition-identify":"b","u4-derivative-graph-features":"b","u4-derivative-roots-form":"b","u4-differentiability-point":"b","u4-differentiability-why":"b","u4-differentiable-values":"b","u4-first-principles":"b","u4-first-principles-pick":"b","u4-first-principles-setup":"b","u4-higher-derivative-expression":"b","u4-implicit-expression":"b","u4-instantaneous-estimate":"a","u4-instantaneous-meaning":"b","u4-motion-direction":"a","u4-notation":"b","u4-notation-convert":"a","u4-pk-eq-slope-point":"a","u4-pk-eq-two-points":"a","u4-pk-factor-common":"b","u4-pk-slope-rise-run":"a","u4-product-quotient":"b","u4-product-rule-derive":"b","u4-quotient-rule-setup":"b","u4-secant-tangent":"b","u4-sketch-from-derivative":"b","u4-tangent-normal":"b","u5-concavity-meaning":"b","u5-opt-setup":"b","u5-pk-characteristics":"a","u5-poly-intervals":"a","u5-rr-interpret":"b","u6-deriv-proof":"b","u6-inv-compose":"b","u6-inv-graph":"a","u6-inv-relate":"a","u6-inv-restrict":"b","u6-invderiv":"b","u6-invderiv-derive":"b","u6-limit-param":"a","u6-pk-exact-values":"a","u6-pk-point-ratios":"a","u6-pk-reflection-points":"a","u6-pk-solve-equation":"b","u6-std-limits":"b","u6-trig-deriv":"b","u7-add-hyperbolic-definition":"b","u7-deriv-exponential":"b","u7-deriv-log":"b","u7-derivation-next-step":"b","u7-exp-log-features":"b","u7-growth-decay":"a","u7-hyperbolic-solve":"a","u7-hyperbolic-values":"a","u7-interpret-derivative":"b","u7-pk-convert-form":"b","u7-pk-inverse-graph":"a","u7-pk-laws-equivalent":"b","u7-pk-product-law":"a","u7-pk-sketch-log":"a","u8-add-antiderivative-linear-combination":"b","u8-add-estimate-expression":"b","u8-add-general-antiderivative-power":"b","u8-add-notation-correct-equation":"b","u8-add-particular-constant":"b","u8-antiderivative-meaning":"b","u8-general-antiderivative":"b","u8-notation":"b","u8-pk-area-parallelogram":"a","u8-pk-area-triangle":"a","u8-pk-multiply-monomial":"b","u8-properties":"b","u8-riemann-convert":"b"};
/* ============ Level basis labels (generated) ============ */
/* Built by assemble-bank.py from the LEVELBASIS comments at each
   audited entry (November 25, 2026): the criterion that decided
   the entry's level under the adopted criteria card, shown in
   teacher mode beside the level on the question card. Entries
   no audit has covered have no label. */
window.__BANK_LEVELBASIS={"u1-compose-justify":"composition by substitution; the performance indicator 1.5 names","u1-compose-params":"two-unknown design form: parameters solved across both component functions against a target composite plus an anchor condition; the guide names determining a composite and recovering originals from a given composition, not the two-parameter design form (Route 2 Sketch 1, approved by Jason, Nov 30, 2026)","u1-compose-solve-cr":"compose, then solve the quadratic; a fixed chain","u1-decompose-cr":"decomposition with g given; read off f and evaluate","u1-domain-count-cr":"domain of a composite by one taught routine per mode","u2-continuity-definition":"equate the two branches at the point and solve for k; the taught continuity-definition exercise","u2-continuity-interval":"three taught continuity checks (value, blow-up, one-sided limits) bundled into one verdict statement","u2-limit-absvalue":"one-sided sign analysis of the absolute-value quotient; the taught limit routine","u2-limit-argument-cr":"error diagnosis of a shown limit argument in written form; the errors are the commonly taught errors to avoid, so grading the argument is a taught routine (Jason's ruling, Nov 30, 2026)","u2-limit-error-analysis":"error diagnosis; the limit-value variants can be settled by computing the limit and matching","u2-limit-undetermined":"information sufficiency for limits: deciding what a set of given limit values does and does not determine, with non-determination proved by exhibiting two function pairs that fit the givens; the guide's 2.6 names the properties of limits and their hypotheses only (Route 2 Sketch 2B, approved by Jason, Nov 30, 2026)","u2-removable-redefine":"factor, cancel and evaluate the limit; the performance indicator 2.18 names","u3-asymptote-value-cr":"ratio of the leading coefficients; one recalled rule","u3-hole-value-cr":"cancel and evaluate at the hole; one taught move","u3-rational-equation-cr":"rational equation solve; the count mode turns on the taught non-permissible-value check","u3-rational-justify":"cancel the common factor and evaluate; the determination indicator 1.9 names","u3-rational-to-spec":"construction inverted: building a rational function to a feature specification (a hole, a vertical asymptote, a horizontal asymptote) with each feature justified from the factors; the guide names determining the features of a given function, not constructing one to spec (Route 2 Sketch 3, provenance checked against the 2200 and 3200 guides and approved by Jason, Nov 30, 2026)","u4-abs-value-claim":"settling a universal claim about |f| at a zero of f, by a counterexample, a confirming case and the deciding condition; it holds at Level 3 because the deciding condition, that |f| is differentiable at a zero a of f exactly when f'(a) = 0, is not taught (Jason's condition on approval, Nov 30, 2026)","u4-chain-values":"chain rule on tabulated values; one taught move","u4-derivative-extremum-x":"sign test on a factored derivative; the taught reading","u4-differentiable-params":"the two taught differentiability conditions, continuity and derivative match, solved together for the parameters against a claim; Jason's ruling, Nov 30, 2026: fine at Level 2, since the displayed unknowns hand the student the checklist in order","u4-implicit":"implicit differentiation at a point; the performance indicator 3.18 names","u4-implicit-expression":"implicit differentiation in expression form; the performance indicator 3.18 names","u4-implicit-second":"second derivative by implicit differentiation; the performance indicator 3.20 names","u4-implicit-second-hyperbola":"second derivative by implicit differentiation; the performance indicator 3.20 names","u4-sketch-from-derivative":"sign-chart translation of f' into monotonicity and extrema; the taught reading","u4-tangent-parameter":"tangency parameter from the two taught conditions, slope match and shared point","u5-given-deriv":"extrema and inflection read off the given f' and f''; the identifications indicators 3.21 and 3.22 name","u5-opt-charter":"vertex of the discount-tier revenue quadratic; the capacity and tier checks never bind as generated","u5-pk-indirect-measure":"one scale factor or similar-triangle proportion; prior knowledge","u5-rat-arc":"full rational-curve description from the given derivatives; taught readings plus one division","u5-rr-tracking":"related rates on the tangent relation; the taught template","u6-angle-rate":"related rates on the tangent relation; the taught template","u6-extrema-trig":"extrema of a sin x + b cos x by the standard derivative procedure","u6-limit-param":"one standard-limit fact inverted to recover the parameter","u6-pk-reflection-points":"one recalled unit-circle or reference-angle fact per deal","u7-hyperbolic-solve":"one hyperbolic identity applied per deal; the taught routine","u7-interpret-derivative":"interpretation of a derivative value as an instantaneous rate; the taught meaning","u7-pk-inverse-graph":"one recalled fact about inverse function pairs per deal","u8-area-between":"intersections, then integrate top minus bottom; the performance indicator 4.12 names","u8-riemann-convert":"Riemann sum read as a definite integral; the conversion indicator 4.9 names"};
