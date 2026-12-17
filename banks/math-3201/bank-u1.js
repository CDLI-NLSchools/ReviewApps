// Math 3201 Unit 1 Rational Expressions and Equations question bank
// CRMARKS: u1-add-diff-den=2
// CRMARKS: u1-add-same-den=2
// CRMARKS: u1-answers-cannot-be-right=4
// CRMARKS: u1-build-reject-equation=3
// CRMARKS: u1-context-cost=3
// CRMARKS: u1-context-wind=3
// CRMARKS: u1-context-work=3
// CRMARKS: u1-create-equivalent=1
// CRMARKS: u1-div=2
// CRMARKS: u1-equiv-forms=1
// CRMARKS: u1-error-simplify=2
// CRMARKS: u1-lcd=1
// CRMARKS: u1-mult=2
// CRMARKS: u1-npv-equation=1
// CRMARKS: u1-npv-linear=1
// CRMARKS: u1-npv-operations=1
// CRMARKS: u1-npv-quadratic=2
// CRMARKS: u1-reverse-restrictions=3
// CRMARKS: u1-simplify-gcf=1
// CRMARKS: u1-simplify-monomial=1
// CRMARKS: u1-simplify-quad=2
// CRMARKS: u1-solve-cross=2
// CRMARKS: u1-solve-quad-eq=2
// CRMARKS: u1-solve-simple=1
// CRMARKS: u1-sub-monomial-den=2
// CRMARKS: u1-two-step-simplify=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-npv-why=2
// CRMARKS: u1-extraneous=2
// BIMODAL: u1-sub-monomial-den=b
// BIMODAL: u1-solve-quad-eq=a
// BIMODAL: u1-simplify-quad=b
// Conversion registration, December 16, 2026: u1-simplify-gcf and
// u1-two-step-simplify were converted from typed-number forms under
// Jason's equivalent-expression standing rule; both keep their CR marks
// in stripped written form (class b, like u1-simplify-quad).
// BIMODAL: u1-simplify-gcf=b
// BIMODAL: u1-two-step-simplify=b
// BIMODAL: u1-reverse-restrictions=b
// BIMODAL: u1-add-same-den=a
// BIMODAL: u1-add-diff-den=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-npv-why=b
// BIMODAL: u1-extraneous=b
// BIMODAL: u1-npv-quadratic=a
// Level 2 depth build, December 4, 2026: one new regular Level 2
// entry for each of Unit 1's seven fragile indicators (3.1, 3.3,
// 3.4, 3.7, 3.8, 3.9, 3.10); 3.1, 3.3, 3.4, 3.7, 3.8 and 3.9 also
// had no Level 2 carrier. Each new entry lifts its indicator to
// regular depth at least 2 with a Level 2 carrier; for the six
// indicators with no Level 2 carrier it is the first one.
// CRMARKS: u1-npv-why-pair=2
// CRMARKS: u1-equiv-restrictions=2
// CRMARKS: u1-create-equiv-check=2
// CRMARKS: u1-error-simplify-gen=2
// CRMARKS: u1-strategy-divide=2
// CRMARKS: u1-npv-product=2
// CRMARKS: u1-sub-cancel=2
// BIMODAL: u1-npv-why-pair=b
// BIMODAL: u1-equiv-restrictions=b
// BIMODAL: u1-create-equiv-check=b
// BIMODAL: u1-error-simplify-gen=b
// BIMODAL: u1-strategy-divide=b
// BIMODAL: u1-npv-product=a
// BIMODAL: u1-sub-cancel=b
/* ================= Unit 1: Rational Expressions and Equations ================= */
/* GCF retest, December 10, 2026 (Jason's rulings the same day): a
   simplified final answer does not leave an extractable common factor
   inside an expanded numerator. u1FacLin writes a linear numerator
   with its (signed) greatest common factor out front, so the bracket
   that remains has coprime coefficients and a positive leading term;
   a monomial or a coprime binomial is already in final form and is
   returned unchanged. The same writing is used for the linear
   numerators of the distractors, so the key is never cued by being
   the only option in factored dress. */
function u1FacLin(A,B){
  var g=gcd2(A,B);
  if(B===0||A===0||g<=1)return linS(A,B);
  var gs=(A<0)?-g:g;
  return gs+"("+linS(A/gs,B/gs)+")";
}
/* --- non-permissible values and equivalence (3.1, 3.2, 3.3, 3.4, 3.6, 3.7) --- */
// LEVELBASIS: u1-npv-linear=one cued step
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-context-work
// CONTEXT: u1-context-wind
// CONTEXT: u1-context-cost
// CONTEXT: u1-answers-cannot-be-right
E("u1-npv-linear",1,["3.2"],1,"gen",function(){
  var shape=ri(1,3),numDen,root,solSteps;
  var num=pick([linS(ri(2,6),ri(-5,5)),ri(2,9)+"x",quadS(1,ri(-4,4),ri(-9,9)),""+ri(2,12)]);
  if(shape===1){root=ri(-9,9);numDen=linF(root);solSteps="Set the denominator equal to zero: \\("+linF(root)+" = 0\\), so \\(x = "+root+"\\)";}
  else if(shape===2){var a=ri(2,5);root=ri(-6,6);while(root===0)root=ri(-6,6);numDen=linS(a,-a*root);solSteps="Set the denominator equal to zero and solve: \\[ \\begin{aligned} "+linS(a,-a*root)+" &= 0 \\\\ "+a+"x &= "+(a*root)+" \\\\ x &= "+root+" \\end{aligned} \\]";}
  else{var a2=pick([1,2,3,4,5,6,7,8,9]);root=0;numDen=(a2===1?"x":a2+"x");solSteps="Set the denominator equal to zero: \\("+numDen+" = 0\\), so \\(x = 0\\)";}
  return numq("What is the <b>non-permissible value</b> of the rational expression \\("+FR(num,numDen)+"\\)?",
    root,0.001,
    solSteps+". Division by zero is undefined, so the non-permissible value is <b>\\(x = "+root+"\\)</b>.",
    {root:root,shape:shape});
});
// LEVELBASIS: u1-npv-why=recognition test
E("u1-npv-why",1,["3.1"],1,"var",varset([
  function(){return mcq("Why is \\(x = 3\\) a non-permissible value for the expression \\("+FR("5","x - 3")+"\\)?",
    "Substituting \\(x = 3\\) makes the denominator equal to 0, and division by zero is undefined",
    ["Substituting \\(x = 3\\) makes the numerator equal to 0, and a numerator of 0 is not allowed","Substituting \\(x = 3\\) makes the expression negative, and negative values are not allowed","The expression has no numerator when \\(x = 3\\), so there is nothing to divide by the denominator"],
    "A value is non-permissible when it makes a denominator zero: \\(3 - 3 = 0\\). The numerator being zero would be fine; it is the denominator that cannot be 0.",{});},
  function(){return mcq("Why is \\(x = -4\\) a non-permissible value for the expression \\("+FR("2x + 1","x + 4")+"\\)?",
    "Substituting \\(x = -4\\) makes the denominator equal to 0, and division by zero is undefined",
    ["Substituting \\(x = -4\\) makes the numerator equal to 0, and a numerator of 0 is not allowed","Substituting \\(x = -4\\) makes the expression equal to 1, and an expression cannot equal 1 there","The variable cannot be negative in a rational expression, so a negative value is never permitted"],
    "Check the denominator: \\(-4 + 4 = 0\\). Any value that makes a denominator 0 is non-permissible, whether it is positive or negative.",{});},
  function(){return mcq("Why is \\(x = 2\\) a non-permissible value for the expression \\("+FR("x^2","3x - 6")+"\\)?",
    "Substituting \\(x = 2\\) makes the denominator equal to 0, and division by zero is undefined",
    ["Substituting \\(x = 2\\) makes the numerator equal to 0, and a numerator of 0 is not allowed","Substituting \\(x = 2\\) makes the expression equal to 0, and the expression cannot equal 0 there","The denominator is a multiple of the numerator when \\(x = 2\\), and that relationship is not allowed"],
    "In the denominator, \\(3(2) - 6 = 0\\). Non-permissible values always come from the denominator being zero, never from the numerator.",{});}
]));
// Level audit Nov 25, 2026: retagged 1 to 2. Factoring the denominator and solving twice is a routine multi-step procedure (Webb DOK 2), not one cued step.
// Bimodal registration Nov 26, 2026 (Jason's ruling): the entry carried CR marks without registration, so at Level 2 an unstripped multiple choice deal could land in Section B. The stripped form is a genuine written question (state the non-permissible values); class a on the u1-solve-quad-eq precedent, whose key has the identical pair form.
// LEVELBASIS: u1-npv-quadratic=taught procedure, multi-step
E("u1-npv-quadratic",1,["3.2"],2,"gen",function(){
  var r1=ri(-8,8),r2=ri(-8,8),t=0;
  while((r1===0||r2===0||r1===r2||r1+r2===0)&&t<60){r1=ri(-8,8);r2=ri(-8,8);t++;}
  var lo=Math.min(r1,r2),hi=Math.max(r1,r2);
  var num=pick([linS(ri(1,4),ri(-6,6)),""+ri(2,10),quadS(1,ri(-3,3),ri(-8,8))]);
  var pair=function(a,b){return "\\(x = "+a+"\\) and \\(x = "+b+"\\)";};
  return mcq("What are the <b>non-permissible values</b> of the rational expression \\("+FR(num,quadR(r1,r2))+"\\)?",
    pair(lo,hi),
    [pair(-hi,-lo),"\\(x = "+hi+"\\) is the only one",pair(lo+hi,lo*hi)],
    "Set the denominator equal to zero and factor: \\("+quadR(r1,r2)+" = "+linF(r1)+linF(r2)+" = 0\\). So \\(x = "+lo+"\\) or \\(x = "+hi+"\\). The non-permissible values are <b>\\(x = "+lo+"\\) and \\(x = "+hi+"\\)</b>. Watch the signs: the roots of the factors are the values themselves, not their opposites.",
    {r1:r1,r2:r2});
});
// LEVELBASIS: u1-equiv-forms=one cued step
E("u1-equiv-forms",1,["3.3"],1,"gen",function(){
  var a=ri(2,6),rb=ri(-7,7),rm=ri(-7,7),t=0;
  while((rm===rb||rm===0)&&t<40){rm=ri(-7,7);t++;}
  var den=linF(rb),fac=linF(rm);
  return mcq("Which expression is <b>equivalent</b> to \\("+FR(""+a,den)+"\\)?",
    MV(FR(a+fac,den+fac)),
    [MV(FR(a+fac,den)),MV(FR(""+a,den+fac)),MV(FR(a+linF(-rm),den+fac))],
    "An equivalent expression is made by multiplying the numerator and the denominator by the same nonzero expression, here \\("+fac+"\\). Multiplying only the top, only the bottom, or the top by a different factor changes the value of the expression.",
    {a:a,rb:rb,rm:rm});
});
// LEVELBASIS: u1-create-equivalent=one cued step
E("u1-create-equivalent",1,["3.4"],1,"gen",function(){
  var a=ri(2,5),b=ri(-7,7),c=ri(1,4),d=ri(-7,7),t=0;
  while((b===0||d===0||(a===c&&b===d))&&t<60){b=ri(-7,7);d=ri(-7,7);t++;}
  var kf=ri(2,7),s=pick([1,-1]),mid=a*s*kf+b,last=b*s*kf;
  return mcq("The numerator and denominator of \\("+FR(linS(a,b),linS(c,d))+"\\) are both multiplied by \\((x "+(s>0?"+ ":"- ")+kf+")\\). What is the <b>new numerator</b>?",
    MV(quadS(a,mid,last)),
    [MV(quadS(a,mid,-last)),MV(quadS(a,-a*s*kf+b,last)),MV(quadS(c,c*s*kf+d,d*s*kf))],
    "Multiply out: \\(("+linS(a,b)+")(x "+(s>0?"+ ":"- ")+kf+") = "+quadS(a,mid,last)+"\\). The first distractor flips the sign of the constant term, the second uses the wrong sign on the middle term, and the third is the new denominator, not the numerator.",
    {a:a,b:b,c:c,d:d,kf:kf,s:s});
});
// LEVELBASIS: u1-npv-simplified=taught procedure, multi-step
E("u1-npv-simplified",1,["3.6"],2,"var",varset([
  function(){return mcq("The expression \\("+FR(quadR(2,5),quadR(2,-3))+"\\) simplifies to \\("+FR("x - 5","x + 3")+"\\). A student says the simplified expression is non-permissible only when \\(x = -3\\). Which statement is correct?",
    "The student is wrong: \\(x = 2\\) is still non-permissible, because simplifying does not change the values for which the original expression is undefined",
    ["The student is right: cancelling the common factor removes its restriction, so only the values left in the denominator are still non-permissible","The only non-permissible value is \\(x = 2\\), because cancelling a common factor keeps its own restriction while the restriction from the other factor is dropped","Once an expression is simplified, it has no non-permissible values, because the simplified form can be evaluated for every value of the variable"],
    "The original denominator is \\((x - 2)(x + 3)\\), which is zero when \\(x = 2\\) and when \\(x = -3\\). Cancelling \\((x - 2)\\) changes how the expression is written, not where it is defined, so both restrictions carry over.",{});},
  function(){return mcq("The expression \\("+FR(quadR(-4,1),quadR(-4,6))+"\\) simplifies to \\("+FR("x - 1","x - 6")+"\\). A student says the simplified expression is non-permissible only when \\(x = 6\\). Which statement is correct?",
    "The student is wrong: \\(x = -4\\) is still non-permissible, because simplifying does not change the values for which the original expression is undefined",
    ["The student is right: cancelling the common factor removes its restriction, so only the values left in the denominator are still non-permissible","The only non-permissible value is \\(x = -4\\), because cancelling a common factor keeps its own restriction while the restriction from the other factor is dropped","Once an expression is simplified, it has no non-permissible values, because the simplified form can be evaluated for every value of the variable"],
    "The original denominator is \\((x + 4)(x - 6)\\), zero when \\(x = -4\\) and when \\(x = 6\\). The cancelled factor still contributes its restriction to the simplified form.",{});},
  function(){return mcq("The expression \\("+FR(quadR(3,-2),quadR(3,-5))+"\\) simplifies to \\("+FR("x + 2","x + 5")+"\\). A student says the simplified expression is non-permissible only when \\(x = -5\\). Which statement is correct?",
    "The student is wrong: \\(x = 3\\) is still non-permissible, because simplifying does not change the values for which the original expression is undefined",
    ["The student is right: cancelling the common factor removes its restriction, so only the values left in the denominator are still non-permissible","The only non-permissible value is \\(x = 3\\), because cancelling a common factor keeps its own restriction while the restriction from the other factor is dropped","Once an expression is simplified, it has no non-permissible values, because the simplified form can be evaluated for every value of the variable"],
    "The original denominator is \\((x - 3)(x + 5)\\), zero when \\(x = 3\\) and when \\(x = -5\\). Restrictions are a property of the original expression and survive simplification.",{});}
]));
// Level audit, November 30, 2026: the November 25, 2026 Hold was re-judged as delivered. In selected-response delivery the options are candidate expressions, each decidable by the taught forward routine (simplify the candidate and compare its non-permissible values), so the reconstruction the stem intends is never produced; the written form does ask for production. Mixed, down to Level 2 (delivered-item clause, shortcut test).
// LEVELBASIS: u1-reverse-restrictions=taught procedure, multi-step
E("u1-reverse-restrictions",1,["3.6"],2,"gen",function(){
  var r1=ri(-7,7),r2=ri(-7,7),r3=ri(-7,7),t=0;
  while((r1===r2||r1===r3||r2===r3)&&t<80){r1=ri(-7,7);r2=ri(-7,7);r3=ri(-7,7);t++;}
  var opt=function(n1,n2,d1,d2){return MV(FR(linF(n1)+linF(n2),linF(d1)+linF(d2)));};
  return mcq("A rational expression simplifies to \\("+FR(linF(r2),linF(r3))+"\\), and its non-permissible values are \\(x = "+r1+"\\) and \\(x = "+r3+"\\). Which expression could it have been <b>before</b> simplifying?",
    opt(r1,r2,r1,r3),
    [opt(r2,r3,r1,r3),opt(r1,r2,r2,r3),opt(r1,r3,r1,r3)],
    "The original denominator must be zero at both non-permissible values, so it needs the factors \\("+linF(r1)+"\\) and \\("+linF(r3)+"\\). Cancelling the shared factor \\("+linF(r1)+"\\) must leave \\("+FR(linF(r2),linF(r3))+"\\), so the numerator needs \\("+linF(r1)+"\\) and \\("+linF(r2)+"\\). Only the correct option satisfies both conditions at once.",
    {r1:r1,r2:r2,r3:r3});
});
// LEVELBASIS: u1-error-simplify=one cued step
E("u1-error-simplify",1,["3.7"],1,"var",varset([
  function(){return mcq("A student simplifies \\("+FR("5x + 20","5")+"\\) and gets \\(x + 20\\). What is the <b>correct</b> simplified form?",
    "\\(x + 4\\)",
    ["\\(x + 20\\)","\\(5x + 4\\)","\\(25x + 20\\)"],
    "Every term in the numerator must be divided by 5: \\(\\frac{5x}{5} + \\frac{20}{5} = x + 4\\). The student divided only the first term, which is the error.",{});},
  function(){return mcq("A student simplifies \\("+FR("x^2 - 9","x - 3")+"\\) and gets \\(x - 3\\). What is the <b>correct</b> simplified form?",
    "\\(x + 3\\), where \\(x \\ne 3\\)",
    ["\\(x - 3\\), where \\(x \\ne 3\\)","\\(x + 9\\), where \\(x \\ne 3\\)","\\(x - 9\\), where \\(x \\ne 3\\)"],
    "Factor first: \\(x^2 - 9 = (x - 3)(x + 3)\\), a difference of squares. Cancelling \\((x - 3)\\) leaves \\(x + 3\\). The student treated \\(-9\\) and \\(-3\\) as a common factor, but terms cannot be cancelled, only factors.",{});},
  function(){return mcq("A student simplifies \\("+FR("6 - 2x","2")+"\\) and gets \\(3 - 2x\\). What is the <b>correct</b> simplified form?",
    "\\(3 - x\\)",
    ["\\(3 - 2x\\)","\\(6 - x\\)","\\(3 + x\\)"],
    "Divide both terms by 2: \\(\\frac{6}{2} - \\frac{2x}{2} = 3 - x\\). The student divided only the constant term and left \\(-2x\\) untouched.",{});}
]));

/* --- simplifying (3.5) --- */
// LEVELBASIS: u1-simplify-monomial=one cued step
E("u1-simplify-monomial",1,["3.5"],1,"gen",function(){
  if(Math.random()<0.5){
    var a=ri(2,12),b=ri(2,12),t=0;
    while((gcd2(a,b)<2||a===b)&&t<80){a=ri(2,12);b=ri(2,12);t++;}
    var m=ri(2,4),n=ri(1,m-1),pw=m-n,pws=(pw===1?"x":"x^"+pw),coef=frN(a,b);
    var ds1=[MV(frN(b,a)+pws),MV(coef+"x^"+(m+n)),MV(FR(a,b)+pws)];
    if(coef.indexOf("/")<0&&coef.indexOf("frac")<0&&pw===1){ds1[2]=MV(""+a+pws);}
    return mcq("Simplify: \\("+FR(a+"x^"+m,b+"x^"+n)+"\\)",
      MV(coef+pws),
      ds1,
      "Divide the coefficients and subtract the exponents: \\(\\frac{"+a+"}{"+b+"} = "+coef+"\\) and \\(x^"+m+" \\div x^"+n+" = x^"+pw+"\\)"+(pw===1?"":"")+". The simplified form is <b>\\("+coef+pws+"\\)</b>. The coefficient must be reduced, and dividing powers subtracts exponents rather than adding them.",
      {a:a,b:b,m:m,n:n});
  }
  /* GCF audit, December 10, 2026: g must be the whole numeric greatest
     common factor of the numerator's terms, not only the part it shares
     with the denominator (8x^2 + 8x over 6x used to be worked with 2x
     and keyed with a common factor still inside the numerator), and the
     solution now takes that greatest common factor, with the x, out
     front first instead of leaving it inside the brackets. */
  var a2=ri(2,9),b2=ri(-9,9),c2=ri(2,9),g=1,t2=0,ok2=false;
  while(t2<400){a2=ri(2,9);b2=ri(-9,9);c2=ri(2,9);g=gcd2(gcd2(a2,b2),c2);if(b2!==0&&g>=2&&gcd2(a2,b2)===g){ok2=true;break;}t2++;}
  if(!ok2){a2=6;b2=4;c2=4;g=2;}
  var corr=(c2/g===1)?MV(linS(a2/g,b2/g)):MV(FR(linS(a2/g,b2/g),""+(c2/g)));
  return mcq("Simplify: \\("+FR(quadS(a2,b2,0),c2+"x")+"\\)",
    corr,
    [MV(FR(linS(a2,b2),""+c2)),(c2/g===1)?MV(linS(a2/g,b2)):MV(FR(linS(a2/g,b2/g),""+c2)),MV(FR(linS(a2,b2/g),""+(c2/g)))],
    "Factor the greatest common factor \\("+g+"x\\) out of the numerator first, leaving \\("+linS(a2/g,b2/g)+"\\) with no common factor inside it, then cancel \\(x\\) and reduce by \\("+g+"\\): \\[ \\begin{aligned} \\frac{"+quadS(a2,b2,0)+"}{"+c2+"x} &= \\frac{"+g+"x("+linS(a2/g,b2/g)+")}{"+c2+"x} \\\\ &= "+corr.slice(2,-2)+" \\end{aligned} \\]",
    {a:a2,b:b2,c:c2,g:g});
});
// LEVELBASIS: u1-simplify-gcf=one cued step
E("u1-simplify-gcf",1,["3.5"],1,"gen",function(){
  var c=ri(1,4),d=ri(-8,8),k=ri(2,7),t=0;
  while(d===0&&t<40){d=ri(-8,8);t++;}
  /* GCF audit, December 10, 2026: c and d can share a factor of their
     own, and the solution used to stop at k out front with that factor
     still inside the brackets (6x + 12 worked as 3(2x + 4)). The whole
     greatest common factor of each polynomial now comes out first.
     Ranges unchanged. */
  var h=gcd2(c,d),inner=linS(c/h,d/h);
  /* Converted December 16, 2026 under Jason's equivalent-expression
     standing rule: the earlier form graded only the constant left after
     the cancellation, a by-product of the simplification. The item now
     asks for the simplified form itself, with distractors from the named
     cancelling errors, and is registered bimodal (class b) so its CR
     mark still serves written papers. */
  var key=MV(""+k);
  var pool=[MV(k+"("+inner+")"),MV(""+(2*k)),MV(FR("1",""+k))];
  if(h>1)pool.push(MV((k*h)+"("+inner+")"));
  var ds=[],seen={};seen[key]=1;
  for(var i=0;i<pool.length&&ds.length<3;i++){if(!seen[pool[i]]){seen[pool[i]]=1;ds.push(pool[i]);}}
  return mcq("Simplify: \\("+FR(linS(k*c,k*d),linS(c,d))+"\\)",
    key,ds,
    "Factor the greatest common factor out of the numerator first: \\("+linS(k*c,k*d)+" = "+(k*h)+"("+inner+")\\), and \\("+inner+"\\) has no common factor left inside it. "+
    (h>1?"The denominator factors the same way, \\("+linS(c,d)+" = "+h+"("+inner+")\\), so cancelling \\("+h+"("+inner+")\\) leaves <b>\\("+k+"\\)</b>."
        :"The factor \\(("+inner+")\\) cancels with the denominator, leaving <b>\\("+k+"\\)</b>."),
    {c:c,d:d,k:k,h:h});
});
// LEVELBASIS: u1-simplify-quad=taught procedure, multi-step
E("u1-simplify-quad",1,["3.5"],2,"gen",function(){
  var r1=ri(-8,8),r2=ri(-8,8),r3=ri(-8,8),t=0;
  while((r1===r2||r1===r3||r2===r3)&&t<80){r1=ri(-8,8);r2=ri(-8,8);r3=ri(-8,8);t++;}
  return mcq("Simplify: \\("+FR(quadR(r1,r2),quadR(r1,r3))+"\\)",
    MV(FR(linF(r2),linF(r3))),
    [MV(FR(linF(r1),linF(r3))),MV(FR(linF(r3),linF(r2))),MV(FR(linF(r2),linF(r1)))],
    "Factor both quadratics: the numerator is \\("+linF(r1)+linF(r2)+"\\) and the denominator is \\("+linF(r1)+linF(r3)+"\\). Cancelling the shared factor \\("+linF(r1)+"\\) leaves <b>\\("+FR(linF(r2),linF(r3))+"\\)</b>, with \\(x \\ne "+r1+"\\) and \\(x \\ne "+r3+"\\).",
    {r1:r1,r2:r2,r3:r3});
});
/* --- operations (3.8, 3.9, 3.10, 3.11, 3.12) --- */
// LEVELBASIS: u1-add-same-den=taught procedure, multi-step
E("u1-add-same-den",1,["3.10"],2,"gen",function(){
  var r=ri(-8,8),op=pick(["+","-"]),a1,b1,m,t=0,qa,qb;
  do{a1=ri(1,4);b1=ri(-8,8);m=ri(-6,6);t++;
    if(op==="+"){qa=m-a1;qb=-m*r-b1;}else{qa=a1-m;qb=b1+m*r;}
  }while((m===0||(qa===0&&qb===0))&&t<80);
  var D=linF(r),P=linS(a1,b1),Q=linS(qa,qb),S=linS(m,-m*r);
  var other=(op==="+")?linS(a1-qa,b1-qb):linS(a1+qa,b1+qb);
  return mcq("Determine, in simplified form: \\("+FR(P,D)+" "+op+" "+FR(Q,D)+"\\)",
    MV(""+m),
    [MV(FR(S,D)),MV(""+(-m)),MV(FR(other,D))],
    "The denominators already match, so combine the numerators: the numerator becomes \\("+S+" = "+m+linF(r)+"\\) . Cancelling \\("+linF(r)+"\\) with the denominator leaves <b>\\("+m+"\\)</b> (with \\(x \\ne "+r+"\\)). The first distractor is the combined fraction before cancelling.",
    {r:r,op:op,m:m});
});
// LEVELBASIS: u1-add-diff-den=taught procedure, multi-step
E("u1-add-diff-den",1,["3.11"],2,"gen",function(){
  var p=ri(-8,8),q=ri(-8,8),a=ri(2,6),b=ri(2,6),op=pick(["+","-"]),t=0;
  while((p===0||q===0||p===q||a===b)&&t<80){p=ri(-8,8);q=ri(-8,8);a=ri(2,6);b=ri(2,6);t++;}
  var den=linF(p)+linF(q);
  var nA=(op==="+")?a+b:a-b, nB=(op==="+")?(-a*q-b*p):(-a*q+b*p);
  var nA2=(op==="+")?a-b:a+b, nB2=(op==="+")?(-a*q+b*p):(-a*q-b*p);
  /* GCF audit, December 10, 2026: the wrong-expansion distractor flips
     the sign of the denominator's middle term, which is no error at all
     when p + q is 0, so it used to equal the key on those deals (the
     key over (x - 4)(x + 4) beside the same numerator over x^2 - 16).
     On those deals the error is the sign of the constant term instead. */
  var denWrong=(p+q!==0)?quadS(1,p+q,p*q):quadS(1,0,-p*q);
  /* GCF retest, December 10, 2026: the combined numerator often carries
     a common factor of its own (6 over (x - 4) plus 4 over (x + 8)
     combines to 10x + 32), and a simplified form does not leave that
     factor inside the expanded numerator. It now comes out front in
     the key, in the linear-numerator distractors and in the worked
     solution. Nothing cancels with the denominator on any deal: the
     numerator is worth a(p - q) at x = p and plus or minus b(q - p) at
     x = q, and p and q are different and nonzero. Ranges unchanged. */
  var numF=u1FacLin(nA,nB),gN=gcd2(nA,nB),gS=(nA<0)?-gN:gN;
  var gcfNote=(nB!==0&&gN>1)
    ? " The terms of the numerator have greatest common factor "+gN+", so \\("+gS+"\\) comes out front"+(gS<0?" (the negative sign goes with it, leaving the bracket with a positive first term)":"")+": \\("+linS(nA,nB)+" = "+numF+"\\), and the bracket that remains has no common factor left inside it."
    : (nB===0
      ? " The numerator is a single term, so there is no common factor to take out of it."
      : " The terms of the numerator have no common factor.");
  return mcq("Determine, in simplified form: \\("+FR(""+a,linF(p))+" "+op+" "+FR(""+b,linF(q))+"\\)",
    MV(FR(numF,den)),
    [MV(FR(""+(op==="+"?a+b:a-b),den)),MV(FR(u1FacLin(nA2,nB2),den)),MV(FR(numF,denWrong))],
    "The lowest common denominator is \\("+den+"\\). Rewrite each fraction with that denominator and combine: the numerator is \\("+a+"(x "+(q>0?"- "+q:"+ "+(-q))+") "+op+" "+b+"(x "+(p>0?"- "+p:"+ "+(-p))+") = "+linS(nA,nB)+"\\)."+gcfNote+" No factor of the numerator cancels with \\("+linF(p)+"\\) or \\("+linF(q)+"\\), so the result is <b>\\("+FR(numF,den)+"\\)</b>. Adding the numerators straight across, or using the wrong operation on the second term, gives the distractors.",
    {p:p,q:q,a:a,b:b,op:op});
});
// LEVELBASIS: u1-sub-monomial-den=taught procedure, multi-step
E("u1-sub-monomial-den",1,["3.11"],2,"gen",function(){
  var a=ri(2,7),b=ri(2,9),op=pick(["+","-"]);
  var nb=(op==="-")?-b:b, straight=(op==="-")?(a-b):(a+b);
  /* GCF retest, December 10, 2026: a and b often share a common factor
     (6 over x plus 9 over x^2 combines to 6x + 9 over x^2), and a
     simplified form does not leave that factor inside the expanded
     numerator. It now comes out front in the key, in the
     linear-numerator distractors and in the worked solution. The
     constant term is never zero, so x is not a factor of the numerator
     and nothing cancels with x^2. Ranges unchanged. */
  var numF=u1FacLin(a,nb),gN=gcd2(a,b);
  var gcfNote=(gN>1)
    ? " The terms of the numerator share the common factor "+gN+", so it comes out front: \\("+linS(a,nb)+" = "+numF+"\\), and the bracket that remains has no common factor left inside it."
    : " The terms of the numerator have no common factor.";
  return mcq("Determine, in simplified form: \\("+FR(""+a,"x")+" "+op+" "+FR(""+b,"x^2")+"\\)",
    MV(FR(numF,"x^2")),
    [MV(FR(""+straight,"x^2")),MV(FR(u1FacLin(a,-nb),"x^2")),MV(FR(numF,"x"))],
    "The lowest common denominator is \\(x^2\\), so the first fraction becomes \\(\\frac{"+a+"x}{x^2}\\). Combining gives \\(\\frac{"+linS(a,nb)+"}{x^2}\\)."+gcfNote+" The constant term keeps \\(x\\) from being a factor of the numerator, so nothing cancels, and the result is <b>\\("+FR(numF,"x^2")+"\\)</b>. The denominators cannot be treated as equal, and the denominator of the answer is \\(x^2\\), not \\(x\\).",
    {a:a,b:b,op:op});
});
// LEVELBASIS: u1-lcd=one cued step
E("u1-lcd",1,["3.11"],1,"gen",function(){
  var pr=pick([[2,3],[3,2],[3,4],[4,3],[4,6],[6,4]]),k1=pr[0],k2=pr[1];
  var L=k1*k2/gcd2(k1,k2);
  var p=ri(-6,6),q=ri(-6,6),t=0;
  while(p===q&&t<40){q=ri(-6,6);t++;}
  var A=pick(["x",""+ri(2,5),linS(1,ri(-4,4))]),B=pick([""+ri(2,6),"x"]);
  var D1=k1+linF(p),D2=k2+linF(p)+linF(q),lcd=L+linF(p)+linF(q);
  return mcq("What is the <b>lowest common denominator</b> of \\("+FR(A,D1)+"\\) and \\("+FR(B,D2)+"\\)?",
    MV(lcd),
    [MV(D2),MV(linF(p)+linF(q)),MV((k1*k2)+linF(p)+linF(p)+linF(q))],
    "The second denominator already contains both variable factors, \\("+linF(p)+"\\) and \\("+linF(q)+"\\). For the coefficients, the least common multiple of \\("+k1+"\\) and \\("+k2+"\\) is \\("+L+"\\), so the LCD is <b>\\("+lcd+"\\)</b>. The second denominator alone uses \\("+k2+"\\) instead of \\("+L+"\\), and multiplying the two denominators gives more than the lowest common one.",
    {k1:k1,k2:k2,p:p,q:q});
});
// LEVELBASIS: u1-mult=one cued step
E("u1-mult",1,["3.12"],1,"gen",function(){
  var a=ri(-8,8),b=ri(-8,8),c=ri(-8,8),t=0;
  while((a===b||a===c||b===c)&&t<80){a=ri(-8,8);b=ri(-8,8);c=ri(-8,8);t++;}
  var m=ri(1,5),n=ri(1,5),coef=frN(m,n),coefI=frN(n,m);
  var cj=(coef==="1")?"":coef+" \\cdot ",cji=(coefI==="1")?"":coefI+" \\cdot ";
  var numA=(m===1?"":(""+m))+linF(a),denB=(n===1?"":(""+n))+linF(c);
  return mcq("Determine, in simplified form: \\("+FR(numA,linF(b))+" \\times "+FR(linF(b),denB)+"\\)",
    MV(cj+FR(linF(a),linF(c))),
    [MV(FR(numA+linF(b),linF(b)+denB)),MV(cji+FR(linF(c),linF(a))),MV(cj+FR(linF(a),linF(b)))],
    "Multiply the numerators and denominators, then cancel the shared factor \\("+linF(b)+"\\): the product is <b>\\("+(cj+FR(linF(a),linF(c)))+"\\)</b>. The first distractor skips the cancellation, and the second flips the result.",
    {a:a,b:b,c:c,m:m,n:n});
});
// LEVELBASIS: u1-div=one cued step
E("u1-div",1,["3.12"],1,"gen",function(){
  var a=ri(-8,8),b=ri(-8,8),c=ri(-8,8),t=0;
  while((a===b||a===c||b===c)&&t<80){a=ri(-8,8);b=ri(-8,8);c=ri(-8,8);t++;}
  return mcq("Determine, in simplified form: \\("+FR(linF(a),linF(b))+" \\div "+FR(linF(a),linF(c))+"\\)",
    MV(FR(linF(c),linF(b))),
    [MV(FR(linF(a)+linF(a),linF(b)+linF(c))),MV(FR(linF(b),linF(c))),MV(FR(linF(a),linF(b)))],
    "Dividing by a fraction means multiplying by its reciprocal: \\("+FR(linF(a),linF(b))+" \\times "+FR(linF(c),linF(a))+"\\). The factor \\("+linF(a)+"\\) cancels, leaving <b>\\("+FR(linF(c),linF(b))+"\\)</b>. Multiplying straight across without flipping is the first distractor.",
    {a:a,b:b,c:c});
});
// LEVELBASIS: u1-npv-operations=direct recall
E("u1-npv-operations",1,["3.9"],1,"gen",function(){
  function sample4(){var s=new Set();while(s.size<4)s.add(ri(-8,8));return [...s];}
  var v=sample4(),s=v[0],p=v[1],q=v[2],r=v[3];
  function lst(vals){return vals.slice().sort(function(x,y){return x-y;}).map(function(x){return "\\(x \\ne "+x+"\\)";}).join(", ");}
  if(Math.random()<0.5){
    var expr=FR(linF(s),linF(p))+" + "+FR(""+ri(2,6),linF(q));
    return mcq("For the expression \\("+expr+"\\), which values are <b>non-permissible</b>?",
      lst([p,q]),
      [lst([p]),lst([q]),lst([p,q,s])],
      "Only the denominators matter for an addition: \\("+linF(p)+"\\) is zero when \\(x = "+p+"\\) and \\("+linF(q)+"\\) is zero when \\(x = "+q+"\\). The numerator factor \\("+linF(s)+"\\) does not restrict anything, so the non-permissible values are <b>"+lst([p,q])+"</b>.",
      {shape:"add",p:p,q:q,s:s});
  }
  var expr2=FR(linF(s),linF(p))+" \\div "+FR(linF(q),linF(r));
  return mcq("For the expression \\("+expr2+"\\), which values are <b>non-permissible</b>?",
    lst([p,q,r]),
    [lst([p,r]),lst([p,q]),lst([p,q,r,s])],
    "Three spots cause trouble: the first denominator \\("+linF(p)+"\\) (zero at \\(x = "+p+"\\)) and the divisor \\("+FR(linF(q),linF(r))+"\\), which is undefined at \\(x = "+r+"\\) and equal to zero at \\(x = "+q+"\\), and a divisor of zero is not allowed. The non-permissible values are <b>"+lst([p,q,r])+"</b>. The root of the first numerator does not restrict anything.",
    {shape:"div",p:p,q:q,r:r,s:s});
});
// LEVELBASIS: u1-strategy-compare=recognition test
E("u1-strategy-compare",1,["3.8"],1,"var",varset([
  function(){return mcq("Which statement correctly compares adding rational expressions with adding rational numbers (fractions)?",
    "Both must first be rewritten with a common denominator; the denominators themselves are never added",
    ["In both cases, the numerators and the denominators are added straight across to give the sum in one step","Rational expressions can be added straight across because the denominators contain variables too","The common denominator for rational expressions is always the sum of the two denominators being added"],
    "Adding \\(\\frac{1}{4} + \\frac{1}{6}\\) needs a common denominator of 12, and adding rational expressions works the same way, with the LCD built from the factors of the denominators. Straight-across addition is wrong in both worlds.",{});},
  function(){return mcq("Multiplying rational expressions uses the same strategy as multiplying fractions. Which statement explains why the strategies match?",
    "In both cases the numerators are multiplied, the denominators are multiplied, and common factors may be cancelled before or after multiplying",
    ["In both cases a common denominator must first be found before multiplying, and the two products are then written over that same common denominator","In both cases the numerators are added and the denominators are multiplied, and that combined result is then simplified by cancelling","Fractions cannot be simplified before multiplying, but rational expressions can, and that difference is why the two strategies do not match"],
    "Multiplication never needs a common denominator, for fractions or for rational expressions. Cancelling common factors first, as in \\(\\frac{2}{3} \\times \\frac{9}{4}\\), is the shared strategy.",{});},
  function(){return mcq("Which statement gives a key difference between simplifying a rational number and simplifying a rational expression?",
    "A rational expression can be undefined for some values of its variable, so its non-permissible values must be recorded; a rational number is one fixed value",
    ["A rational expression cannot be written in lowest terms, because its numerator and denominator are polynomials rather than ordinary whole number values","Factors can be cancelled in a rational number but never in a rational expression, because cancelling a factor would change the value of the expression itself","A rational number also has non-permissible values that must be recorded, in the same way, whenever it is written as one number over another single number"],
    "The number \\(\\frac{6}{9}\\) is just \\(\\frac{2}{3}\\). The expression \\(\\frac{6}{x + 9}\\) simplifies nothing and is undefined at \\(x = -9\\); that restriction has no counterpart for a plain number.",{});}
]));

/* --- equations (3.13, 3.14, 3.15, 3.16) --- */

/* --- equations (3.13, 3.14, 3.15, 3.16) --- */

/* --- equations (3.13, 3.14, 3.15, 3.16) --- */
// LEVELBASIS: u1-npv-equation=one cued step
E("u1-npv-equation",1,["3.13"],1,"gen",function(){
  var a=ri(-8,8),b=ri(-8,8),m=ri(2,9),n=ri(2,9),t=0;
  while((a===b||m===a||m===b||n===a||n===b||m===n)&&t<80){a=ri(-8,8);b=ri(-8,8);m=ri(2,9);n=ri(2,9);t++;}
  var pair=function(x,y){var lo=Math.min(x,y),hi=Math.max(x,y);return "\\(x \\ne "+lo+"\\) and \\(x \\ne "+hi+"\\)";};
  return mcq("What are the <b>non-permissible values</b> in the equation \\("+FR(""+m,linF(a))+" = "+FR(""+n,linF(b))+"\\)?",
    pair(a,b),
    ["\\(x \\ne "+a+"\\) only","\\(x \\ne "+b+"\\) only",pair(m,n)],
    "Non-permissible values come from the denominators: \\("+linF(a)+"\\) is zero at \\(x = "+a+"\\) and \\("+linF(b)+"\\) is zero at \\(x = "+b+"\\). The numerators \\("+m+"\\) and \\("+n+"\\) play no part. The non-permissible values are <b>"+pair(a,b)+"</b>.",
    {a:a,b:b,m:m,n:n});
});
// Level audit Nov 25, 2026: retagged 2 to 1. As dealt, the proportions resolve by matching equal numerators or denominators; one cued step (Level 1 boundary test).
// LEVELBASIS: u1-solve-simple=one cued step
E("u1-solve-simple",1,["3.14"],1,"gen",function(){
  var a,b,c,x,t=0;
  if(Math.random()<0.5){
    do{a=ri(2,9);b=ri(2,9);c=ri(2,9);t++;}while((a*c)%b!==0&&t<90);
    x=a*c/b;
    return numq("Solve: \\("+FR(""+a,"x")+" = "+FR(""+b,""+c)+"\\)",
      x,0.001,
      "Cross-multiply and solve: \\[ \\begin{aligned} "+b+"x &= "+(a*c)+" \\\\ x &= \\frac{"+(a*c)+"}{"+b+"} = "+x+" \\end{aligned} \\] The solution is <b>\\(x = "+x+"\\)</b>.",
      {a:a,b:b,c:c,shape:"a/x"});
  }
  do{a=ri(2,9);b=ri(2,9);c=ri(2,9);t++;}while((a*b)%c!==0&&t<90);
  x=a*b/c;
  return numq("Solve: \\("+FR("x",""+a)+" = "+FR(""+b,""+c)+"\\)",
    x,0.001,
    "Cross-multiply and solve: \\[ \\begin{aligned} "+c+"x &= "+(a*b)+" \\\\ x &= \\frac{"+(a*b)+"}{"+c+"} = "+x+" \\end{aligned} \\] The solution is <b>\\(x = "+x+"\\)</b>.",
    {a:a,b:b,c:c,shape:"x/a"});
});
// LEVELBASIS: u1-solve-cross=taught procedure, multi-step
E("u1-solve-cross",1,["3.14"],2,"gen",function(){
  var p=ri(-8,8),a,b,c,x,t=0;
  if(Math.random()<0.5){
    do{a=ri(2,9);b=ri(2,9);c=ri(2,9);t++;}while((a*c)%b!==0&&t<90);
    x=p+a*c/b;
    return numq("Solve: \\("+FR(""+a,linF(p))+" = "+FR(""+b,""+c)+"\\)",
      x,0.001,
      "Cross-multiply and solve: \\[ \\begin{aligned} "+(a*c)+" &= "+b+linF(p)+" \\\\ "+b+"x &= "+(a*c+b*p)+" \\\\ x &= \\frac{"+(a*c+b*p)+"}{"+b+"} = "+x+" \\end{aligned} \\] This is not the non-permissible value \\(x = "+p+"\\), so the solution is <b>\\(x = "+x+"\\)</b>.",
      {p:p,a:a,b:b,c:c,shape:"shift"});
  }
  do{a=ri(2,9);b=ri(2,9);c=ri(2,9);t++;}while((a*b)%c!==0&&t<90);
  x=p+a*b/c;
  return numq("Solve: \\("+FR(linF(p),""+a)+" = "+FR(""+b,""+c)+"\\)",
    x,0.001,
    "Cross-multiply and solve: \\[ \\begin{aligned} "+c+linF(p)+" &= "+(a*b)+" \\\\ "+c+"x &= "+(a*b+c*p)+" \\\\ x &= \\frac{"+(a*b+c*p)+"}{"+c+"} = "+x+" \\end{aligned} \\] The solution is <b>\\(x = "+x+"\\)</b>.",
    {p:p,a:a,b:b,c:c,shape:"numshift"});
});
// LEVELBASIS: u1-solve-quad-eq=taught procedure, multi-step
E("u1-solve-quad-eq",1,["3.14"],2,"gen",function(){
  var s1,s2,d,b,a,t=0;
  do{s1=ri(2,7);s2=-ri(2,7);var prod=Math.abs(s1*s2);var divs=[2,3,4,5,6].filter(function(dd){return prod%dd===0;});t++;}
  while((!divs.length||s1===-s2)&&t<90);
  d=pick(divs);b=prod/d;a=-(s1+s2);
  var pair=function(x,y){return "\\(x = "+x+"\\) and \\(x = "+y+"\\)";};
  return mcq("Solve: \\("+FR(linS(1,a),""+d)+" = "+FR(""+b,"x")+"\\)",
    pair(s2,s1),
    ["\\(x = "+s1+"\\) only",pair(-s1,-s2),pair(s1+s2,s1*s2)],
    "Multiply both sides by \\("+d+"x\\) and expand: \\[ \\begin{aligned} x(x "+(a>=0?"+ ":"- ")+Math.abs(a)+") &= "+(b*d)+" \\\\ x^2 "+(a>=0?"+ ":"- ")+Math.abs(a)+"x - "+(b*d)+" &= 0 \\\\ "+linF(s1)+linF(s2)+" &= 0 \\end{aligned} \\] So \\(x = "+s1+"\\) or \\(x = "+s2+"\\). Neither value is 0, so both are permissible: <b>"+pair(s2,s1)+"</b>.",
    {s1:s1,s2:s2,d:d,b:b,a:a});
});
// LEVELBASIS: u1-extraneous=taught procedure, multi-step
E("u1-extraneous",1,["3.15"],2,"var",varset([
  function(){return mcq("A student solves \\("+FR("5","x - 2")+" = "+FR("x + 3","x - 2")+"\\) by multiplying both sides by \\((x - 2)\\), gets \\(5 = x + 3\\), and concludes the solution is \\(x = 2\\). Why is \\(x = 2\\) <b>not</b> a solution?",
    "At \\(x = 2\\) both denominators in the original equation are 0, so the equation is undefined there",
    ["The student made an arithmetic error in the step \\(5 = x + 3\\): solved correctly, the equation gives \\(x = 8\\)","\\(x = 2\\) makes the two numerators equal, and equal numerators on two sides are not allowed","A rational equation can never have a positive solution, so a positive result must be rejected at once"],
    "Multiplying both sides by an expression that can be zero can introduce values that were never solutions. Here the only candidate, \\(x = 2\\), makes the original denominators zero, so it is extraneous and the equation has no solution.",{});},
  function(){return mcq("A student solves \\("+FR("2x","x + 5")+" = "+FR("x - 5","x + 5")+"\\) by multiplying both sides by \\((x + 5)\\), gets \\(2x = x - 5\\), and concludes the solution is \\(x = -5\\). Why is \\(x = -5\\) <b>not</b> a solution?",
    "At \\(x = -5\\) both denominators in the original equation are 0, so the equation is undefined there",
    ["The student made an arithmetic error in the step \\(2x = x - 5\\): solved correctly, the equation gives \\(x = 5\\)","\\(x = -5\\) is negative, and a solution involving lengths must always be a positive value in the end","The value makes the numerator of the left side equal to 0, and a numerator of 0 is never allowed"],
    "The candidate value is exactly the non-permissible value of the equation. Any value produced by solving must be checked against the original denominators; this one fails the check, so there is no solution.",{});},
  function(){return mcq("A student solves \\("+FR("x^2","x - 1")+" = "+FR("x","x - 1")+"\\) and reports two solutions, \\(x = 0\\) and \\(x = 1\\). Which statement is correct?",
    "Only \\(x = 0\\) is a solution: at \\(x = 1\\) the denominators are 0, so \\(x = 1\\) is extraneous even though it satisfies the multiplied-out equation \\(x^2 = x\\)",
    ["Both are solutions, because both satisfy the multiplied-out equation \\(x^2 = x\\), and multiplying both sides by \\((x - 1)\\) does not change the solution set","Only \\(x = 1\\) is a solution, because \\(x = 0\\) makes a numerator 0, and a value that makes a numerator 0 must be rejected if it is to count as a solution","Neither is a solution, because an equation with a fraction on each side can never be solved by multiplying out, so values obtained that way never count"],
    "Multiplying by \\((x - 1)\\) gives \\(x^2 = x\\), with roots 0 and 1. Checking in the original equation: \\(x = 0\\) gives \\(0 = 0\\), which works, but \\(x = 1\\) divides by zero. A numerator of 0 is fine; a denominator of 0 is not.",{});}
]));
// LEVELBASIS: u1-context-work=taught procedure, multi-step
E("u1-context-work",1,["3.16"],2,"gen",function(){
  var combos=[[3,6],[4,12],[6,12],[5,20],[8,24],[10,15],[9,18],[12,12],[15,30],[20,30],[6,6],[4,4],[7,7],[14,14]];
  var pr=pick(combos),a=pr[0],b=pr[1],t=a*b/(a+b);
  var ctx=pick([
    {w:"paint the community hall in Harbour Grace",p:["Alicia","Devon"]},
    {w:"stack the winter firewood at a cabin in Gros Morne",p:["Marcus","Jill"]},
    {w:"clear the snow from a long driveway in Corner Brook",p:["Erin","Colin"]},
    {w:"gut and pack a day's catch at the plant in Bay de Verde",p:["Shawn","Tessa"]},
    {w:"mow and line the ball field in Gander",p:["Noah","Priya"]}]);
  return numq(ctx.p[0]+" can "+ctx.w+" alone in "+a+" hours, and "+ctx.p[1]+" can do the same job alone in "+b+" hours. How long, in hours, will the job take if they work together?",
    t,0.011,
    "Work rates add. In one hour "+ctx.p[0]+" does \\(\\frac{1}{"+a+"}\\) of the job and "+ctx.p[1]+" does \\(\\frac{1}{"+b+"}\\). Together: \\[ \\begin{aligned} \\frac{1}{"+a+"} + \\frac{1}{"+b+"} &= \\frac{"+(a+b)+"}{"+(a*b)+"} \\\\ \\text{time} &= \\frac{"+(a*b)+"}{"+(a+b)+"} = "+fmt(t)+" \\end{aligned} \\] The combined rate is the job per hour, so the whole job takes "+fmt(t)+" hours. The time together is <b>"+fmt(t)+" hours</b>, less than either time alone, as it should be.",
    {a:a,b:b,t:t});
});
// LEVELBASIS: u1-context-wind=taught procedure, multi-step
E("u1-context-wind",1,["3.16"],2,"gen",function(){
  var plane=Math.random()<0.5,v,w,t,d1,d2;
  if(plane){v=pick([150,180,200,220,240,260,300]);w=pick([10,20,25,30,40]);t=pick([2,2.5,3]);}
  else{v=pick([12,15,18,20,24,30]);w=pick([2,3,4,5,6]);t=pick([2,3,4]);}
  d1=t*(v-w);d2=t*(v+w);
  var stem=plane?
    "A flight from St. John's to Wabush covers "+d1+" km against the wind in the same time it covers "+d2+" km with the wind on the return flight. The wind speed is "+w+" km/h. What is the speed of the plane in still air, in km/h?":
    "A tour boat out of Bay Bulls travels "+d1+" km against the current in the same time it travels "+d2+" km with the current. The current flows at "+w+" km/h. What is the speed of the boat in still water, in km/h?";
  return numq(stem,
    v,0.001,
    "Let the still-air speed be \\(v\\). Equal times give \\(\\frac{"+d1+"}{v - "+w+"} = \\frac{"+d2+"}{v + "+w+"}\\). Cross-multiplying and collecting the \\(v\\) terms: \\[ \\begin{aligned} "+d1+"(v + "+w+") &= "+d2+"(v - "+w+") \\\\ "+d1+"v + "+(d1*w)+" &= "+d2+"v - "+(d2*w)+" \\\\ "+(d2-d1)+"v &= "+(w*(d1+d2))+" \\\\ v &= "+v+" \\end{aligned} \\] The speed is <b>\\(v = "+v+"\\) km/h</b>.",
    {v:v,w:w,d1:d1,d2:d2});
});
// LEVELBASIS: u1-context-cost=taught procedure, multi-step
E("u1-context-cost",1,["3.16"],2,"gen",function(){
  var n,k,s1,C,e,t=0;
  do{n=ri(18,48);k=ri(2,9);s1=ri(15,40);C=n*s1;t++;}
  while((C%(n-k)!==0||C/(n-k)-s1<2)&&t<200);
  e=C/(n-k)-s1;var went=n-k;
  var dest=pick(["a class trip to Gros Morne","a ski trip to Marble Mountain","a band trip to St. John's","a geography field trip to the Tablelands"]);
  return numq("The total cost of "+dest+" is $"+C+", shared equally among the students who go. When "+k+" students could not go, each of the remaining students had to pay $"+e+" more. How many students actually went on the trip?",
    went,0.001,
    "Let \\(n\\) be the number who first signed up. The cost condition gives: \\[ \\begin{aligned} \\frac{"+C+"}{n - "+k+"} - \\frac{"+C+"}{n} &= "+e+" \\\\ \\frac{"+(C*k)+"}{n(n - "+k+")} &= "+e+" \\\\ n(n - "+k+") &= "+(C*k/e)+" \\end{aligned} \\] Trying the factor pair: \\("+n+" \\times "+went+" = "+(C*k/e)+"\\), so \\(n = "+n+"\\). The number who actually went is <b>"+went+"</b>.",
    {C:C,n:n,k:k,e:e});
});
// LEVELBASIS: u1-two-step-simplify=taught procedure, multi-step
E("u1-two-step-simplify",1,["3.12"],2,"gen",function(){
  var s=ri(2,6),t=ri(-6,6),k=ri(2,5),tr=0;
  while((t===0||t===s||t===-s)&&tr<60){t=ri(-6,6);tr++;}
  var numQuad=quadS(1,0,-s*s);
  var prompt="Simplify completely: \\("+FR(k+"("+numQuad+")",linF(s)+linF(t))+" \\div "+FR(linF(-s),linF(t))+"\\)";
  /* Converted December 16, 2026 under Jason's equivalent-expression
     standing rule: the earlier form graded only the constant left after
     both cancellations, a by-product of the simplification. The item now
     asks for the simplified form itself; the distractors are the form
     after only the first cancellation, the form from cancelling the
     wrong factor, and the inverted result. It is registered bimodal
     (class b) so its CR marks still serve written papers. */
  return mcq(prompt,
    MV(""+k),
    [MV(FR(k+linF(-s),linF(t))),MV(FR(k+linF(s),linF(t))),MV(FR("1",""+k))],
    "Factor the difference of squares: \\("+numQuad+" = "+linF(s)+linF(-s)+"\\). Cancelling \\("+linF(s)+"\\) leaves \\(\\frac{"+k+linF(-s)+"}{"+linF(t)+"}\\). Dividing by \\("+FR(linF(-s),linF(t))+"\\) means multiplying by its reciprocal, and both remaining factors cancel, leaving <b>\\("+k+"\\)</b>. (Restrictions: \\(x \\ne "+s+"\\), \\(x \\ne "+t+"\\), \\(x \\ne "+(-s)+"\\)).",
    {s:s,t:t,k:k});
});

/* Route 2 extension build, December 1, 2026: Sketch 1A of the
   Route-2-Extension-Plan-2026-11-30 (Math 3201, mid-course tranche),
   proposed by Jason on November 30, 2026 and approved the same day.
   Two taps and a drain run together. Two attempted equations each
   carry one planted error from a distinct family (the drain's term
   added instead of subtracted, a setup error against the context;
   the right-hand side set to the common denominator instead of 1
   whole tank; a tap's rate inverted), and each attempt is solved
   correctly for the equation as written, so the errors live in the
   equations and not in the solving shown. Each bad answer is ruled
   out by a bound the situation sets, and the corrected answer lands
   inside the band. */
// LEVELBASIS: u1-answers-cannot-be-right=judgement test
E("u1-answers-cannot-be-right",1,["3.13","3.14","3.15"],3,"gen",function(){
  function lcm2(x,y){return x*y/gcd2(x,y);}
  function red(n,d){var g=gcd2(n,d);return [n/g,d/g];}
  function tStr(fr){if(fr[1]===1)return ""+fr[0];return "\\frac{"+fr[0]+"}{"+fr[1]+"} \\approx "+fmt(fr[0]/fr[1],2);}
  var triples=[[5,10,15],[4,6,12],[6,10,15],[4,8,12],[6,12,18],[5,15,20],[8,12,24],[3,6,18],[10,15,30]];
  var tr=pick(triples),a=tr[0],b=tr[1],c=tr[2];
  var L=lcm2(lcm2(a,b),c);
  var sT=L/a+L/b-L/c, sF=L/a+L/b, sA=L/a+L/b+L/c;
  var T=red(L,sT), TF=red(L,sF), TA=red(L,sA), U=red(a*c,c-a), TI=red(a*c,c+a*b*c-a);
  var fams=[
    {k:"sign",eq:"\\frac{x}{"+a+"} + \\frac{x}{"+b+"} + \\frac{x}{"+c+"} = 1",ans:TA,an:TA[0],ad:TA[1]},
    {k:"rhs",eq:"\\frac{x}{"+a+"} + \\frac{x}{"+b+"} - \\frac{x}{"+c+"} = "+L,ans:red(L*L,sT),an:red(L*L,sT)[0],ad:red(L*L,sT)[1]},
    {k:"invert",eq:"\\frac{x}{"+a+"} + "+b+"x - \\frac{x}{"+c+"} = 1",ans:TI,an:TI[0],ad:TI[1]}
  ];
  var i1=ri(0,2),i2=ri(0,2);while(i2===i1)i2=ri(0,2);
  var at1=fams[i1],at2=fams[i2];
  function boundText(f){
    if(f.k==="sign")return "With the drain closed, the two taps together take \\("+tStr(TF)+"\\) hours, and an open drain can only slow the filling, so the true time must be more than \\("+tStr(TF)+"\\) hours. This attempt's answer is less than that, so it cannot be right. The error is in the setup: the drain's term is added, but the drain takes water out of the tank, so its term has to be subtracted.";
    if(f.k==="rhs")return "Tap A alone, working against the open drain, fills the tank in \\("+tStr(U)+"\\) hours, and Tap B's help can only shorten that time, so the true time must be less than \\("+tStr(U)+"\\) hours. This attempt's answer is far more than that, so it cannot be right. The error is the right-hand side: it is set to "+L+", the common denominator, instead of 1, one whole tank.";
    return "Even if the drain were a third tap helping to fill, all three running together could not fill the tank in less than \\("+tStr(TA)+"\\) hours. This attempt's answer is less than that, so it cannot be right. The error is Tap B's rate written upside down: the term is written as \\("+b+"x\\), as if Tap B filled "+b+" tanks in one hour, but Tap B fills \\(\\frac{1}{"+b+"}\\) of the tank in one hour, so in \\(x\\) hours it fills \\(\\frac{x}{"+b+"}\\) of the tank.";
  }
  var prompt="A tank is filled by two taps and emptied by an open drain, all three running at the same time. Tap A alone fills the tank in "+a+" hours and Tap B alone fills it in "+b+" hours, while the open drain alone empties a full tank in "+c+" hours. Two students each set up an equation for the time \\(x\\), in hours, that the tank takes to fill with all three running, and each student solved their own equation correctly.\nFirst attempt: \\("+at1.eq+"\\), giving \\(x = "+tStr(at1.ans)+"\\) hours.\nSecond attempt: \\("+at2.eq+"\\), giving \\(x = "+tStr(at2.ans)+"\\) hours.\n(a) Neither answer can be right. For each attempt, give a bound that the true time must satisfy and use it to rule that answer out, and identify and explain the error in that attempt's equation. (2)\n(b) Write the correct equation and solve it. (2)\nRecord the correct time in the answer box (for example, 30/7 or 4.29). Your reasoning is marked from your written work.";
  var sol="Marking points (4): 1 mark for each attempt, for the bound that rules its answer out together with the error identified and explained; 2 marks for the correct equation and its solution.\nFirst attempt: "+boundText(at1)+"\nSecond attempt: "+boundText(at2)+"\nThe correct equation subtracts the drain's term and sets the total to one whole tank: \\[ \\begin{aligned} \\frac{x}{"+a+"} + \\frac{x}{"+b+"} - \\frac{x}{"+c+"} &= 1 \\\\ \\frac{"+sT+"}{"+L+"}x &= 1 \\\\ x &= \\frac{"+L+"}{"+sT+"} \\end{aligned} \\] The correct time is <b>\\(x = "+tStr(T)+"\\) hours</b>, inside the band the situation allows: slower than the two taps on their own, faster than Tap A alone against the drain.";
  return textq(prompt,
    [T[0]+"/"+T[1],fmt(T[0]/T[1],2),"x = "+T[0]+"/"+T[1],T[0]+"/"+T[1]+" hours",fmt(T[0]/T[1],2)+" hours"],
    sol,
    {a:a,b:b,c:c,L:L,fam1:at1.k,fam2:at2.k,a1n:at1.an,a1d:at1.ad,a2n:at2.an,a2d:at2.ad,Tn:T[0],Td:T[1],TFn:TF[0],TFd:TF[1],Un:U[0],Ud:U[1],TAn:TA[0],TAd:TA[1]});
});
/* Route 2 extension build, December 1, 2026: Sketch 1 of the
   Route-2-Extension-Plan-2026-11-30 (Math 3201, mid-course tranche),
   ruled down to Level 2 by Jason on November 30, 2026 and built in
   the recorded form: write a rational equation meeting a
   specification (a stated only solution, a stated candidate that
   must be rejected) and solve it, showing the clearing, the
   candidates and the rejection with its reason. The model answer
   sets a non-zero right-hand side, which the guide's Focus for
   Learning for the solving indicators supports and which keeps the
   construction from being the zero template. */
// LEVELBASIS: u1-build-reject-equation=taught procedure, multi-step
E("u1-build-reject-equation",1,["3.13","3.14","3.15"],2,"gen",function(){
  var s=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  var r=pick([-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].filter(function(v){return v!==s;}));
  var c=pick([2,3,-2,-3]),t=0;
  var B=c-s-r,C0=r*(s-c);
  while(B===0&&C0===0&&t<40){c=pick([2,3,-2,-3]);B=c-s-r;C0=r*(s-c);t++;}
  var num=quadS(1,B,C0),den=linS(1,-r),clin=linS(c,-c*r);
  var numVal=c*(s-r),denVal=s-r;
  var prompt="Write a rational equation whose only solution is \\(x = "+s+"\\) and which produces \\(x = "+r+"\\) as a candidate solution that must be rejected. Solve your equation, showing the clearing step, the candidate solutions, and the reason the rejected candidate is not a solution.\nRecord the solution set in the answer box in the form {"+s+"} (for example, {3}). Your working is marked from your written work.";
  var sol="Marking points (3): 1 mark for an equation that has \\(x = "+r+"\\) as a non-permissible value and produces both candidates when it is cleared; 1 mark for the clearing step and the two candidate solutions; 1 mark for rejecting \\(x = "+r+"\\) with the reason and stating the solution set.\nOne equation that works is \\("+FR(num,den)+" = "+c+"\\). Its non-permissible value is \\(x = "+r+"\\), where the denominator is 0. Multiply both sides by \\(("+den+")\\): \\[ \\begin{aligned} "+num+" &= "+c+"("+den+") \\\\ "+num+" &= "+clin+" \\\\ "+quadR(s,r)+" &= 0 \\\\ "+linF(s)+linF(r)+" &= 0 \\end{aligned} \\] So the candidates are \\(x = "+s+"\\) and \\(x = "+r+"\\). The candidate \\(x = "+r+"\\) makes the denominator of the original equation 0, so it is rejected. Checking \\(x = "+s+"\\): the numerator is "+numVal+" and the denominator is "+denVal+", and \\("+FR(""+numVal,""+denVal)+" = "+c+"\\), matching the right-hand side. The solution set is <b>\\(\\{"+s+"\\}\\)</b>.";
  return textq(prompt,
    ["{"+s+"}","x = "+s,""+s],
    sol,
    {s:s,r:r,c:c,B:B,C0:C0});
});

/* --- Level 2 depth build, December 4, 2026: seven entries, one for
   each fragile Unit 1 indicator (3.1, 3.3, 3.4, 3.7, 3.8, 3.9, 3.10) --- */
// LEVELBASIS: u1-npv-why-pair=taught procedure, multi-step
E("u1-npv-why-pair",1,["3.1"],2,"gen",function(){
  var a=ri(2,5),r=ri(2,6),s=ri(-7,7),t=0;
  while((s===r||s===-r||s===0)&&t<60){s=ri(-7,7);t++;}
  var den=quadS(a,0,-a*r*r),num=linF(s);
  return mcq("For the rational expression \\("+FR(num,den)+"\\), which statement correctly explains why \\(x = "+(-r)+"\\) is a non-permissible value?",
    "Substituting \\(x = "+(-r)+"\\) in the denominator gives \\("+a+"("+(-r)+")^2 - "+(a*r*r)+" = "+(a*r*r)+" - "+(a*r*r)+" = 0\\), and division by zero is undefined",
    ["Substituting \\(x = "+(-r)+"\\) in the numerator gives 0, and a numerator of 0 makes a value non-permissible",
     "It is not a non-permissible value, because the denominator equals 0 only for the positive value \\(x = "+r+"\\)",
     "Substituting \\(x = "+(-r)+"\\) makes the whole expression equal to 0, and a value of 0 makes it non-permissible"],
    "Set the denominator equal to zero and solve: \\("+den+" = "+a+"(x - "+r+")(x + "+r+") = 0\\), so \\(x = "+r+"\\) or \\(x = "+(-r)+"\\). Substituting \\(x = "+(-r)+"\\) in the denominator gives \\("+a+"("+(-r)+")^2 - "+(a*r*r)+" = 0\\). A denominator of 0 makes the expression undefined, so the non-permissible values are \\(x = "+r+"\\) and <b>\\(x = "+(-r)+"\\)</b>.",
    {a:a,r:r,s:s});
});
// LEVELBASIS: u1-equiv-restrictions=taught procedure, multi-step
E("u1-equiv-restrictions",1,["3.3"],2,"gen",function(){
  var c=ri(2,9),k=ri(2,7);
  var fac=linF(-k);
  var orig=FR(""+c,"x"),nw=FR(c+fac,"x"+fac);
  return mcq("The rational expression \\("+orig+"\\), where \\(x \\ne 0\\), is compared with the expression \\("+nw+"\\). Which statement about the two expressions is correct?",
    "They are not equivalent: the second expression is also undefined at \\(x = "+(-k)+"\\), so the two expressions do not have the same restrictions",
    ["They are equivalent: the second was made by multiplying the numerator and denominator by the same expression, which is multiplying by 1",
     "They are not equivalent: multiplying changed the numerator from a constant to a binomial, so the two expressions have different values",
     "They are equivalent: the two expressions give the same value at every value of \\(x\\) where both of them are defined"],
    "Substitute \\(x = "+(-k)+"\\) in each expression. The first gives \\(\\frac{"+c+"}{"+(-k)+"} = "+frN(c,-k)+"\\), a defined value. In the second expression the denominator is \\(("+(-k)+")(0) = 0\\), so the second expression is undefined at \\(x = "+(-k)+"\\). Equivalent expressions must agree wherever either is defined and must share the same restrictions; these do not, so the two expressions are <b>not equivalent</b>.",
    {c:c,k:k});
});
// LEVELBASIS: u1-create-equiv-check=taught procedure, multi-step
E("u1-create-equiv-check",1,["3.4"],2,"gen",function(){
  var mode=pick(["new","const","same"]);
  var r=ri(-7,7),t0=0;
  while(r===0&&t0<40){r=ri(-7,7);t0++;}
  var linNum=Math.random()<0.5;
  var num=linNum?linS(ri(1,3),ri(-6,6)):(""+ri(2,9));
  var fac,mNew=null,f=null,w=-r;
  if(mode==="new"){var m=ri(-7,7),t=0;while((m===0||m===r)&&t<60){m=ri(-7,7);t++;}fac=linF(m);mNew=m;}
  else if(mode==="const"){f=ri(2,6);fac=""+f;}
  else{fac=linF(r);}
  var newNum,newDen;
  if(mode==="const"){newNum=linNum?(f+"("+num+")"):(""+(parseInt(num,10)*f));newDen=f+linF(r);}
  else{newNum=linNum?("("+num+")"+fac):(num+fac);newDen=linF(r)+fac;}
  function lst(vals){return vals.slice().sort(function(x,y){return x-y;}).map(function(x){return "\\(x = "+x+"\\)";}).join(" and ");}
  var origSet=[r],newSet=(mode==="new")?[r,mNew]:[r];
  var keyTxt,d1,d2,d3;
  if(mode==="new"){
    keyTxt="Not equivalent: the original is non-permissible only at "+lst(origSet)+", but the new expression is non-permissible at "+lst(newSet);
    d1="Equivalent: the original and the new expression are both non-permissible only at "+lst(origSet)+", so their restrictions are the same";
    d2="Not equivalent: the original is non-permissible at "+lst(newSet)+", but the new expression is non-permissible only at "+lst(origSet);
    d3="Not equivalent: the original is non-permissible only at "+lst(origSet)+", but the new expression is non-permissible only at "+lst([w]);
  }else{
    keyTxt="Equivalent: the original and the new expression are both non-permissible only at "+lst(origSet)+", so their restrictions are the same";
    d1="Not equivalent: the original is non-permissible only at "+lst(origSet)+", but the new expression is also non-permissible at "+lst([w]);
    d2="Not equivalent: the original is non-permissible only at "+lst(origSet)+", but the new expression has no non-permissible values at all";
    d3="Not equivalent: the original is non-permissible only at "+lst(origSet)+", but the new expression is non-permissible only at "+lst([w]);
  }
  var solSteps="The original denominator is \\("+linF(r)+"\\), which is zero when \\(x = "+r+"\\). ";
  if(mode==="new"){solSteps+="The new denominator is \\("+newDen+"\\): setting each factor to zero gives \\(x = "+r+"\\) and \\(x = "+mNew+"\\). The new expression has a restriction the original does not have, so the restrictions differ and the two expressions are <b>not equivalent</b>.";}
  else if(mode==="const"){solSteps+="The new denominator is \\("+newDen+"\\). The factor "+f+" is a nonzero constant, so the denominator is zero only when \\(x = "+r+"\\), exactly as for the original. The restrictions are the same, so the two expressions are <b>equivalent</b>.";}
  else{solSteps+="The new denominator is \\("+newDen+"\\): setting the factor to zero gives \\(x = "+r+"\\) in both factors, so the only restriction is still \\(x = "+r+"\\), exactly as for the original. The restrictions are the same, so the two expressions are <b>equivalent</b>.";}
  return mcq("The numerator and denominator of \\("+FR(num,linF(r))+"\\) are both multiplied by \\("+fac+"\\), giving \\("+FR(newNum,newDen)+"\\). By examining the non-permissible values, determine whether the two expressions are equivalent. Which statement is correct?",
    keyTxt,[d1,d2,d3],solSteps,
    {mode:mode,r:r,m:mNew,f:f,w:w});
});
// LEVELBASIS: u1-error-simplify-gen=taught procedure, multi-step
E("u1-error-simplify-gen",1,["3.7"],2,"gen",function(){
  var fam=pick(["terms","one","factor"]);
  if(fam==="terms"){
    var a=ri(2,6),t=ri(2,9),b=a*t;
    var expr=FR(linS(a,b),""+a),stu=linS(1,b),key=linS(1,t);
    return mcq("A student simplifies \\("+expr+"\\) and gets \\("+stu+"\\). What is the <b>correct</b> simplified form?",
      MV(key),[MV(stu),MV(linS(a,t)),MV(linS(a,b))],
      "Every term in the numerator must be divided by "+a+": \\(\\frac{"+a+"x}{"+a+"} + \\frac{"+b+"}{"+a+"} = x + "+t+"\\). The student divided only the first term by "+a+" and left the second term unchanged. The correct simplified form is <b>\\("+key+"\\)</b>.",
      {fam:fam, shape:"fam-"+(fam),a:a,t:t,b:b});
  }
  if(fam==="one"){
    var bb=ri(2,6),m=ri(2,9),a2=bb*m;
    var expr2=FR(linS(a2,0),linS(bb,0)),stu2=linS(m,0);
    var trapCands=[""+(a2-bb),FR(""+a2,""+(bb*bb)),FR(""+(a2+bb),""+bb)],trapVals=[a2-bb,a2/(bb*bb),(a2+bb)/bb],trap=trapCands[2];
    for(var ti=0;ti<3;ti++){if(Math.abs(trapVals[ti]-m)>1e-9){trap=trapCands[ti];break;}}
    return mcq("A student simplifies \\("+expr2+"\\) and gets \\("+stu2+"\\). What is the <b>correct</b> simplified form?",
      MV(""+m),[MV(stu2),MV(trap),MV(linS(1,0))],
      "Divide the numerator and the denominator by \\("+bb+"x\\): \\(\\frac{"+a2+"x}{"+bb+"x} = \\frac{"+a2+"}{"+bb+"} = "+m+"\\). The \\(x\\) in the numerator cancels with the \\(x\\) in the denominator, leaving 1 in the numerator where the student kept an \\(x\\). The correct simplified form is <b>\\("+m+"\\)</b>.",
      {fam:fam, shape:"fam-"+(fam),a:a2,bb:bb,m:m});
  }
  var r=ri(3,9);
  var expr3=FR(quadR(r,-r),linF(-r));
  var key3="\\("+linS(1,-r)+"\\), where \\(x \\ne "+(-r)+"\\)";
  var stu3="\\("+linS(1,r)+"\\), where \\(x \\ne "+(-r)+"\\)";
  return mcq("A student simplifies \\("+expr3+"\\) and gets "+stu3+". What is the <b>correct</b> simplified form?",
    key3,[stu3,"\\("+linS(1,-r)+"\\), where \\(x \\ne "+r+"\\)","\\("+linS(1,r)+"\\), where \\(x \\ne "+r+"\\)"],
    "Factor the numerator first: \\("+quadR(r,-r)+" = (x - "+r+")(x + "+r+")\\), a difference of squares. Cancelling the common factor \\((x + "+r+")\\) with the denominator leaves \\(x - "+r+"\\); the student kept the wrong factor. The restriction comes from the original denominator, which is zero when \\(x = "+(-r)+"\\). The correct simplified form is <b>"+key3+"</b>.",
    {fam:fam, shape:"fam-"+(fam),r:r});
});
// LEVELBASIS: u1-strategy-divide=taught procedure, multi-step
E("u1-strategy-divide",1,["3.8"],2,"var",varset([
  function(){return mcq("Dividing rational expressions uses the same strategy as dividing rational numbers. Which statement explains the shared strategy, and the extra step rational expressions require?",
    "Both are done by multiplying by the reciprocal of the divisor; with rational expressions, the non-permissible values must also be recorded, including values that make the divisor itself zero",
    ["Both are done by first finding a common denominator and then dividing the numerators; with rational expressions, the denominators must also be added before the division can be carried out",
     "Both are done by inverting the first fraction and then multiplying; with rational expressions, only the denominators in the first expression give rise to non-permissible values that matter",
     "Both are done by dividing the numerators and dividing the denominators straight across; with rational expressions, each denominator must be factored completely before the division is done"],
    "Dividing by a rational number means multiplying by its reciprocal, as in \\(\\frac{3}{4} \\div \\frac{2}{5} = \\frac{3}{4} \\times \\frac{5}{2}\\), and rational expressions are divided the same way. The extra step is the restrictions: every denominator in the original statement must be nonzero, and so must the numerator of the divisor, which becomes a denominator after the flip. The shared strategy is <b>multiply by the reciprocal of the divisor, with the non-permissible values recorded for rational expressions</b>.",{});},
  function(){return mcq("Which statement correctly compares subtracting rational expressions with subtracting rational numbers?",
    "Both need a common denominator, and the subtraction sign must be distributed over every term of the second numerator; rational expressions also require the non-permissible values to be stated",
    ["Both are done by subtracting the numerators and subtracting the denominators; rational expressions also require the numerator of the result to be factored before the answer is complete",
     "Rational numbers need a common denominator, but rational expressions can be subtracted straight across, because their denominators contain variables rather than fixed numerical values",
     "Both need a common denominator, and the subtraction sign changes only the first term of the second numerator; the remaining terms of that numerator keep the signs they started with"],
    "Subtracting \\(\\frac{5}{6} - \\frac{1}{4}\\) needs the common denominator 12, and the whole of the second numerator is subtracted. Rational expressions follow the same pattern: brackets around the second numerator make the negative sign reach every term, and the non-permissible values are stated. The shared strategy is <b>a common denominator, with the subtraction distributed over the whole second numerator</b>.",{});},
  function(){return mcq("Which statement correctly compares finding the lowest common denominator of rational expressions with finding it for rational numbers?",
    "In both cases the denominators are broken into factors, prime factors for numbers and polynomial factors for expressions, and each factor is taken the greatest number of times it appears in any one denominator",
    ["In both cases the lowest common denominator is always the product of the two denominators being combined, with no factor ever repeated in one denominator or shared between the two of them",
     "For rational numbers the lowest common denominator is built from prime factors, but for rational expressions it is found by adding the denominators together and then simplifying that sum",
     "For rational expressions the lowest common denominator is the smaller of the two denominators whenever one denominator divides the other, which is the opposite of the rule used for numbers"],
    "For \\(\\frac{1}{6}\\) and \\(\\frac{1}{10}\\), the prime factors are \\(6 = 2 \\cdot 3\\) and \\(10 = 2 \\cdot 5\\), and the lowest common denominator takes each prime the greatest number of times it appears in either denominator: \\(2 \\cdot 3 \\cdot 5 = 30\\). Polynomial denominators work in exactly the same way, with irreducible factors in place of primes. The shared strategy is <b>build the lowest common denominator from the factors of the denominators, each taken its greatest number of occurrences</b>.",{});}
]));
// LEVELBASIS: u1-npv-product=taught procedure, multi-step
E("u1-npv-product",1,["3.9"],2,"gen",function(){
  function draw(excl){var v=ri(-8,8),t=0;while(excl.indexOf(v)>=0&&t<80){v=ri(-8,8);t++;}return v;}
  function lst(vals){return vals.slice().sort(function(x,y){return x-y;}).map(function(x){return "\\(x \\ne "+x+"\\)";}).join(", ");}
  var mode=pick(["lin","quad"]);
  if(mode==="lin"){
    var p=draw([]),q=draw([p]),s=draw([p,q]),tt=draw([p,q,s]);
    var expr=FR(linF(s),linF(p))+" \\times "+FR(linF(tt),linF(q));
    return mcq("When the product \\("+expr+"\\) is performed, which values are <b>non-permissible</b>?",
      lst([p,q]),
      [lst([p,q,s]),lst([p]),lst([s,tt])],
      "Only the denominators of the original product matter, and they are read before any cancelling: \\("+linF(p)+"\\) is zero when \\(x = "+p+"\\) and \\("+linF(q)+"\\) is zero when \\(x = "+q+"\\). The numerator factors \\("+linF(s)+"\\) and \\("+linF(tt)+"\\) may be zero without making the product undefined. The non-permissible values are <b>"+lst([p,q])+"</b>.",
      {mode:mode, shape:"mode-"+(mode),p:p,q:q,s:s,t:tt});
  }
  var p2=draw([]),r1=draw([p2]),r2=draw([p2,r1]),s2=draw([p2,r1,r2]),c=ri(2,9);
  var expr2=FR(linF(s2),linF(p2))+" \\times "+FR(""+c,quadR(r1,r2));
  return mcq("When the product \\("+expr2+"\\) is performed, which values are <b>non-permissible</b>?",
    lst([p2,r1,r2]),
    [lst([p2,r1,r2,s2]),lst([r1,r2]),lst([p2,r1])],
    "Only the denominators of the original product matter, and they are read before any cancelling. The denominators are \\("+linF(p2)+"\\) and \\("+quadR(r1,r2)+" = "+linF(r1)+linF(r2)+"\\). Setting each factor equal to zero gives \\(x = "+p2+"\\), \\(x = "+r1+"\\) and \\(x = "+r2+"\\). The numerator factor \\("+linF(s2)+"\\) does not restrict the product. The non-permissible values are <b>"+lst([p2,r1,r2])+"</b>.",
    {mode:mode, shape:"mode-"+(mode),p:p2,r1:r1,r2:r2,s:s2,c:c});
});
// LEVELBASIS: u1-sub-cancel=taught procedure, multi-step
E("u1-sub-cancel",1,["3.10"],2,"gen",function(){
  var r1=ri(-6,6),r2=ri(-6,6),t=0;
  while((r1===0||r2===0||r1===r2)&&t<60){r1=ri(-6,6);r2=ri(-6,6);t++;}
  var m=ri(2,4),a1=ri(3,7),b1=ri(-6,6),t2=0;
  while(a1===m&&t2<40){a1=ri(3,7);t2++;}
  var D=quadR(r1,r2),P=linS(a1,b1),Q=linS(a1-m,b1+m*r1);
  var diff=linS(m,-m*r1),wrongSum=linS(2*a1-m,2*b1+m*r1);
  return mcq("Determine, in simplified form: \\("+FR(P,D)+" - "+FR(Q,D)+"\\)",
    MV(FR(""+m,linF(r2))),
    [MV(FR(wrongSum,D)),MV(""+m),MV(FR(diff,D))],
    "The denominators are already the same, so subtract the numerators, distributing the negative sign over every term of the second numerator: \\(("+P+") - ("+Q+") = "+diff+" = "+m+linF(r1)+"\\). The result is \\(\\frac{"+m+linF(r1)+"}{"+linF(r1)+linF(r2)+"}\\), and cancelling the common factor \\("+linF(r1)+"\\) gives <b>\\("+FR(""+m,linF(r2))+"\\)</b>, with \\(x \\ne "+r1+"\\) and \\(x \\ne "+r2+"\\).",
    {r1:r1,r2:r2,m:m,a1:a1,b1:b1});
});
