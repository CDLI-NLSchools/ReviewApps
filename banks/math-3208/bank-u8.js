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
    sol, {mode:A.mode, shape:"mode-"+(A.mode), terms:A.terms, keyT:A.keyT, d1T:A.derT, d2T:A.flipT, d3T:A.errT});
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
  return numq(prompt, ans, 0.011, sol, {coeffs:[a,b,c], s0:s0, T:T, askPos:askPos, shape:"mv-"+((askPos)?"position":"displacement")});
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
  return numq(prompt, ans, 0.011, sol, {pq:[p,q], v0:v0, s0:s0, T:T, askV:askV, shape:"ma-"+((askV)?"velocity":"position")});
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
  return numq(prompt, ans, 0.011, sol, {vals:vs, h:h, method:method, shape:"method-"+(method), coeffs:[al,be,ga]});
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
    return numq(prompt, ans, 0.011, sol, {kind:"poly", shape:"kind-"+("poly"), coeffs:cs, a:a, b:b});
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
    return numq(promptP, ansP, 0.011, solP, {kind:"prop", shape:"kind-"+("prop"), coeffs:[A,B,0], lo:lo, mid:mid, hi:hi, which:which});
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
  return numq(prompt2, C.val, 0.011, sol2, {kind:"cur", shape:"kind-"+("cur"), fid:C.fid, a:C.a, b:C.b});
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
  return mcq("Values of a continuous function \\(f\\) at equally spaced points are given by "+table+". Which statement gives the "+mName+" estimate, using four subintervals, of the area under the graph of \\(f\\) from \\(x = 0\\) to \\(x = "+fmt(4*h)+"\\)?",key,ds,sol,{h:h,m:m,q:q,method:method, shape:"method-"+(method),vs:vs});
});
