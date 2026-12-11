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
  return mcq(prompt, key, dis, sol, {mode:mode, shape:"mode-"+(mode), h:h, s:s, a:a});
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
    var q1=textq(stem, [""+r, "x = "+r, "("+r+", 0)"], sol, {mode:mode, shape:"mode-"+(mode), a:a, h:h, m:m, r:r, gN:gN, gD:gD});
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
  var q2=textq(stem, [""+r, "x = "+r, "("+r+", 0)"], sol, {mode:mode, shape:"mode-"+(mode), a:a, h:h, m:m, r:r, gX:gX, gN:gN, gD:gD});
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
