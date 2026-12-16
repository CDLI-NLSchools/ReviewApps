// Math 7 Unit 1 Patterns and Relations question bank
// Cut verbatim from the standalone bank source
// (math-7-review/bank-src.js, lines 32 to 564).
// CRMARKS: u1-factors-count-cr=3
// CRMARKS: u1-evaluate-cr=2
// CRMARKS: u1-table-value-cr=3
// CRMARKS: u1-far-term-cr=3
// CRMARKS: u1-solve-812-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-divisibility-why=2
// CRMARKS: u1-venn-overlap=2
// CRMARKS: u1-carroll-cell=2
// CRMARKS: u1-factor-list=2
// CRMARKS: u1-identify-parts=2
// CRMARKS: u1-parts-in-equation=2
// CRMARKS: u1-pattern-expression=3
// CRMARKS: u1-evaluate-expression=2
// CRMARKS: u1-relation-context=3
// CRMARKS: u1-table-missing=2
// CRMARKS: u1-graph-relation=3
// CRMARKS: u1-graph-conclusion=3
// CRMARKS: u1-describe-graph=3
// CRMARKS: u1-environment-pattern=3
// CRMARKS: u1-match-graph-panel=2
// CRMARKS: u1-pattern-equation=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-divisibility-why=b
// BIMODAL: u1-venn-overlap=a
// BIMODAL: u1-carroll-cell=a
// BIMODAL: u1-factor-list=a
// BIMODAL: u1-identify-parts=a
// BIMODAL: u1-parts-in-equation=a
// BIMODAL: u1-pattern-expression=b
// BIMODAL: u1-evaluate-expression=a
// BIMODAL: u1-relation-context=b
// BIMODAL: u1-table-missing=a
// BIMODAL: u1-graph-relation=b
// BIMODAL: u1-graph-conclusion=a
// BIMODAL: u1-describe-graph=b
// BIMODAL: u1-environment-pattern=b
// BIMODAL: u1-match-graph-panel=a
// BIMODAL: u1-pattern-equation=b
/* ===== Unit 1 ===== */
/* Math 7 Unit 1: Patterns and Relations. Helpers prefixed u1. */
function u1Expr(a,b,v){ v=v||"n"; var s=(a===1?v:a+v); if(b>0)s+=" + "+b; else if(b<0)s+=" - "+(-b); return s; }
function u1DigitSum(n){ var s=0; n=Math.abs(n); while(n>0){ s+=n%10; n=Math.floor(n/10);} return s; }
function u1Why(n,d,yes){
  var last=n%10, last2=n%100, last3=n%1000, ds=u1DigitSum(n);
  if(d===2) return yes?("its last digit, "+last+", is even"):("its last digit, "+last+", is odd");
  if(d===5) return yes?("it ends in "+last):("it ends in "+last+", not 0 or 5");
  if(d===10) return yes?("it ends in 0"):("it ends in "+last+", not 0");
  if(d===4) return yes?("its last two digits form "+last2+", which is divisible by 4"):("its last two digits form "+last2+", which is not divisible by 4");
  if(d===8) return yes?("its last three digits form "+last3+", which is divisible by 8"):("its last three digits form "+last3+", which is not divisible by 8");
  if(d===3) return yes?("its digits add to "+ds+", which is divisible by 3"):("its digits add to "+ds+", which is not divisible by 3");
  if(d===9) return yes?("its digits add to "+ds+", which is divisible by 9"):("its digits add to "+ds+", which is not divisible by 9");
  if(d===6){ if(yes) return "it is even and its digits add to "+ds+", divisible by 3";
    if(n%2!==0) return "it is odd, so it fails the test for 2"; return "its digits add to "+ds+", not divisible by 3, so it fails the test for 3"; }
  return "";
}
function u1Factors(n){ var f=[]; for(var i=1;i<=n;i++){ if(n%i===0)f.push(i);} return f; }
function u1Plot(pts,xMax,yMax,xLab,yLab){
  var W=252,H=214,ox=36,oy=178,sx=(W-ox-14)/xMax,sy=(oy-24)/yMax;
  var s='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
  var yStep=yMax>12?2:1;
  for(var gy=0;gy<=yMax;gy+=yStep){ var Y=oy-gy*sy; s+='<line x1="'+ox+'" y1="'+fmt(Y,1)+'" x2="'+(W-10)+'" y2="'+fmt(Y,1)+'" stroke="#cfe4d6" stroke-width="1"/>';
    s+='<text x="'+(ox-5)+'" y="'+fmt(Y+3,1)+'" font-size="9" fill="'+FIG_INK+'" text-anchor="end">'+gy+'</text>'; }
  for(var gx=0;gx<=xMax;gx++){ var X=ox+gx*sx; s+='<line x1="'+fmt(X,1)+'" y1="18" x2="'+fmt(X,1)+'" y2="'+oy+'" stroke="#cfe4d6" stroke-width="1"/>';
    s+='<text x="'+fmt(X,1)+'" y="'+(oy+13)+'" font-size="9" fill="'+FIG_INK+'" text-anchor="middle">'+gx+'</text>'; }
  s+='<line x1="'+ox+'" y1="18" x2="'+ox+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  s+='<line x1="'+ox+'" y1="'+oy+'" x2="'+(W-10)+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  pts.forEach(function(p){ s+='<circle cx="'+fmt(ox+p[0]*sx,1)+'" cy="'+fmt(oy-p[1]*sy,1)+'" r="4" fill="'+FIG_ACC+'"/>'; });
  if(xLab) s+='<text x="'+fmt(ox+xMax*sx/2,1)+'" y="'+(H-2)+'" font-size="10" fill="'+FIG_INK+'" text-anchor="middle">'+xLab+'</text>';
  if(yLab) s+='<text x="11" y="'+fmt(oy-yMax*sy/2,1)+'" font-size="10" fill="'+FIG_INK+'" text-anchor="middle" transform="rotate(-90 11 '+fmt(oy-yMax*sy/2,1)+')">'+yLab+'</text>';
  return s+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-relation-context
// CONTEXT: u1-environment-pattern
// CONTEXT: u1-table-value-cr
// CONTEXT: u1-solve-812-cr
// CONTEXT: u1-describe-graph
// CONTEXT: u1-variable-meaning
E("u1-divisible-by", 1, ["5.1"], 1, "gen", function(){
  var d=pick([2,3,4,5,6,8,9,10]);
  var n=ri(12,140)*d;
  var ds=[],guard=0;
  while(ds.length<3&&guard++<300){ var m=ri(24,1400); if(m%d!==0&&m!==n&&ds.indexOf(m)<0)ds.push(m); }
  var opts=ds.map(function(m){ return {t:String(m), fb:fmt(m)+" is not divisible by "+d+": "+u1Why(m,d,false)+"."}; });
  return mcq("Which number is divisible by \\("+d+"\\)?",
    {t:String(n), fb:"Yes: "+u1Why(n,d,true)+", so \\("+n+" \\div "+d+"\\) has no remainder."}, opts,
    "Use the divisibility test for \\("+d+"\\): "+u1Why(n,d,true)+". So \\("+n+"\\) is divisible by \\("+d+"\\). The answer is <b>"+n+"</b>.",
    {d:d,n:n});
}, ["Pick the divisor first and recall its divisibility test.", "Start by applying the test to each number in turn until one passes."]);

E("u1-divisibility-why", 1, ["5.1"], 1, "gen", function(){
  var d=pick([3,9]), n=0, guard=0;
  while(guard++<500){ var cand=ri(210,980); if(cand%d===0&&(cand%10)%d!==0&&(cand%100)%d!==0&&(cand%10)!==0&&(cand%10)!==5){ n=cand; break; } }
  if(!n)n=(d===3?417:648);
  var S=u1DigitSum(n), last=n%10, last2=n%100;
  var opts=[
    {t:"Its last digit, "+last+", is itself divisible by "+d+".", fb:"The last digit is the test for 2, 5 and 10, not for "+d+"."},
    {t:"Its last two digits form "+last2+", which is divisible by "+d+".", fb:"The last-two-digits test belongs to 4. For "+d+", use the digit sum."},
    {t:"It ends in 0 or 5, which is the test for 5.", fb:"Ending in 0 or 5 is the test for 5 (and partly for 10), not for "+d+"."}];
  return mcq("Why is \\("+n+"\\) divisible by \\("+d+"\\)?",
    {t:"Its digits add to "+S+", and "+S+" is divisible by "+d+".", fb:"Correct: the digit-sum test decides divisibility by "+d+"."}, opts,
    "Add the digits of \\("+n+"\\): the digit sum is \\("+S+"\\), and \\("+S+" \\div "+d+" = "+(S/d)+"\\). A digit sum divisible by \\("+d+"\\) means the number is divisible by \\("+d+"\\). The answer is <b>the digit sum, "+S+", is divisible by "+d+"</b>.",
    {d:d,n:n,S:S});
}, ["Recall which test goes with this divisor: 3 and 9 use a digit sum.", "Start by adding all the digits of the number."]);

E("u1-venn-overlap", 1, ["5.2"], 2, "gen", function(){
  var both=0,only2=0,only3=0,neither=0,g=0;
  while(g++<600){ var c1=ri(12,96); if(c1%6===0)both=c1; var c2=ri(11,99); if(c2%2===0&&c2%3!==0)only2=c2;
    var c3=ri(11,99); if(c3%3===0&&c3%2!==0)only3=c3; var c4=ri(11,99); if(c4%2!==0&&c4%3!==0)neither=c4;
    if(both&&only2&&only3&&neither&&new Set([both,only2,only3,neither]).size===4)break; }
  var nums=shuffle([both,only2,only3,neither]);
  var fbMap={}; fbMap[both]="Yes: "+both+" is divisible by both 2 and 3, so it sits in the overlap.";
  fbMap[only2]=only2+" is divisible by 2 but its digits add to "+u1DigitSum(only2)+", not divisible by 3, so it goes in the 2 circle only.";
  fbMap[only3]=only3+" is divisible by 3 but odd, so it goes in the 3 circle only.";
  fbMap[neither]=neither+" is divisible by neither 2 nor 3, so it goes outside both circles.";
  var opts=nums.filter(function(m){return m!==both;}).map(function(m){return {t:String(m), fb:fbMap[m]};});
  var q=mcq("The numbers \\("+nums.join(", ")+"\\) are sorted into a Venn diagram with circles labelled Divisible by 2 and Divisible by 3. Which number goes in the overlap of the two circles?",
    {t:String(both), fb:fbMap[both]}, opts,
    "The overlap holds numbers divisible by both 2 and 3. Only \\("+both+"\\) passes both tests: "+u1Why(both,2,true)+" and "+u1Why(both,3,true)+". The answer is <b>"+both+"</b>.",
    {both:both});
  q.figure='<svg width="300" height="170" viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg">'
    +'<circle cx="118" cy="88" r="62" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<circle cx="184" cy="88" r="62" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<text x="86" y="34" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">Divisible by 2</text>'
    +'<text x="216" y="34" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">Divisible by 3</text>'
    +'<text x="151" y="92" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">both</text></svg>';
  return q;
}, ["The overlap is for numbers that pass both tests.", "Start by testing each number for divisibility by 2, then by 3."]);

E("u1-carroll-cell", 1, ["5.2","5.1"], 1, "gen", function(){
  var n=ri(11,99), by5=n%5===0, even=n%2===0;
  var cells=["Divisible by 5 and even","Divisible by 5 and not even","Not divisible by 5 and even","Not divisible by 5 and not even"];
  var idx=(by5?0:2)+(even?0:1);
  var facts="\\("+n+"\\) "+(by5?"ends in "+(n%10)+", so it is divisible by 5":"ends in "+(n%10)+", so it is not divisible by 5")+" and it is "+(even?"even":"not even")+".";
  var opts=cells.filter(function(c,i){return i!==idx;}).map(function(c){ return {t:c, fb:"That cell needs different test results. "+facts}; });
  return mcq("A Carroll diagram has rows Divisible by 5 and Not divisible by 5, and columns Even and Not even. Which cell holds \\("+n+"\\)?",
    {t:cells[idx], fb:"Correct: "+facts}, opts,
    "Test \\("+n+"\\): "+facts+" So it belongs in the row and column matching those results. The answer is <b>"+cells[idx]+"</b>.",
    {n:n});
}, ["Run both tests on the number before choosing a cell.", "Start with the test for 5 (the ending digit), then check whether the number is even."]);

E("u1-divide-by-zero", 1, ["5.3"], 1, "var", varset([
  function(){ return mcq("Why can \\(12 \\div 0\\) not be given an answer?",
    {t:"There is no number that multiplied by 0 gives 12.", fb:"Correct: division is checked by multiplication, and every number times 0 is 0."},
    [{t:"The answer is 0, because zero groups share it.", fb:"If 12 divided by 0 were 0, then 0 times 0 would have to equal 12, and it does not."},
     {t:"The answer is 12, the same number that was divided at the start.", fb:"If it were 12, then 12 times 0 would have to equal 12, but it equals 0."},
     {t:"Any number works as the answer to the division in the question.", fb:"A quotient must check out by multiplication; no number times 0 gives 12."}],
    "Division undoes multiplication. For \\(12 \\div 0\\) to have an answer \\(q\\), we would need \\(q \\times 0 = 12\\), but every number times 0 is 0. The answer is <b>no such number exists</b>.", {}); },
  function(){ return mcq("Ten cookies are to be shared equally into groups, but the group size is 0. Why does \\(10 \\div 0\\) fail?",
    {t:"Splitting into 0 groups cannot be done, so the division has no answer.", fb:"Correct: a divisor of 0 asks for groups of nothing, which cannot share anything out."},
    [{t:"Each group gets 10 cookies, so all the cookies go to one group.", fb:"That would describe one group of 10, a divisor of 1, not 0."},
     {t:"Each group gets 0 cookies and that finishes the sharing.", fb:"Groups of 0 never use up the 10 cookies, so the sharing never ends."},
     {t:"The answer is 10 because nothing changes when the group size is 0 at the start.", fb:"Division by 0 is not the same as doing nothing; it has no answer."}],
    "Dividing by 0 means making groups of size 0. Groups of 0 never use up the 10 cookies, so the process cannot finish. The answer is <b>division by 0 has no answer</b>.", {}); },
  function(){ return mcq("Which statement explains why \\(7 \\div 0\\) is impossible?",
    {t:"A quotient q would need q times 0 to equal 7, and that never happens.", fb:"Correct: that multiplication check is exactly how division is defined."},
    [{t:"Seven is an odd number, and odd numbers cannot be divided at all.", fb:"Odd numbers divide fine by many divisors; oddness is not the problem."},
     {t:"Zero is smaller than seven, so it cannot be used to divide seven.", fb:"Small divisors are fine: 7 divided by 1 or by 7 both work."},
     {t:"The answer would be a very large number that is too big to write down here.", fb:"No number, large or small, multiplied by 0 gives 7."}],
    "Check by multiplication: \\(7 \\div 0 = q\\) would mean \\(q \\times 0 = 7\\). Since \\(q \\times 0 = 0\\) for every \\(q\\), this cannot happen. The answer is <b>the multiplication check can never work</b>.", {}); },
  function(){ return mcq("A student writes \\(9 \\div 0 = 0\\). Why is the student wrong?",
    {t:"If the quotient were 0, then 0 times 0 would have to equal 9.", fb:"Correct: the multiplication check fails, so 0 cannot be the quotient."},
    [{t:"The quotient should be 9, the number that was divided to begin with.", fb:"Then 9 times 0 would have to equal 9, but it equals 0."},
     {t:"Nine cannot be divided by small numbers in this question.", fb:"Nine divides by 1, 3 and 9 with no trouble; 0 is the special divisor."},
     {t:"Zero can never appear in a calculation of any kind at all.", fb:"Zero works as a dividend: 0 divided by 9 is 0. It fails as a divisor."}],
    "Test the claim with multiplication: \\(0 \\times 0 = 0\\), not 9, so 0 is not the quotient of \\(9 \\div 0\\), and no other number checks out either. The answer is <b>the claim fails the multiplication check</b>.", {}); },
  function(){ return mcq("Which of these divisions can be carried out?",
    {t:"0 divided by 6", fb:"Correct: 0 shared into 6 groups gives 0 in each group, and 6 times 0 checks back to 0."},
    [{t:"6 divided by 0", fb:"A divisor of 0 would need a number times 0 to give 6, which is impossible."},
     {t:"0 divided by 0", fb:"With divisor 0, every number times 0 gives 0, so there is no single answer."},
     {t:"14 divided by 0", fb:"A divisor of 0 never works, whatever the dividend is."}],
    "Only a zero divisor causes the problem. \\(0 \\div 6 = 0\\) because \\(6 \\times 0 = 0\\). The answer is <b>0 divided by 6</b>.", {}); }
]), ["Think about how division is checked with multiplication.", "Start by asking what number times the divisor would give the dividend."]);

E("u1-factor-list", 1, ["5.4"], 1, "gen", function(){
  var n=0,f=[],g0=0;
  while(g0++<300){ n=ri(12,120); f=u1Factors(n); if(f.length>=4)break; }
  var full=f.join(", ");
  var drop=f.filter(function(x){return x!==1&&x!==n;}); var dv=pick(drop);
  var missing=f.filter(function(x){return x!==dv;}).join(", ");
  var extraVal=0,g=0; while(g++<100){ var c=ri(2,n-1); if(n%c!==0){ extraVal=c; break; } }
  var withExtra=f.concat([extraVal]).sort(function(a,b){return a-b;}).join(", ");
  var proper=f.filter(function(x){return x!==n;}).join(", ");
  var opts=[
    {t:missing, fb:"That list leaves out "+dv+", and "+dv+" divides "+n+" exactly."},
    {t:withExtra, fb:"That list includes "+extraVal+", and "+extraVal+" does not divide "+n+" exactly."},
    {t:proper, fb:"That list leaves out "+n+" itself; a number is always a factor of itself."}];
  return mcq("Which list gives ALL the factors of \\("+n+"\\)?",
    {t:full, fb:"Correct: every number in the list divides "+n+" exactly, and none are missing."}, opts,
    "Test the small numbers in order using the divisibility rules and record each factor pair. The factors of \\("+n+"\\) are "+full+". The answer is <b>"+full+"</b>.",
    {n:n});
}, ["Work through the small numbers in order and test each one.", "Start with 1 and the number itself, then test 2, 3, 4 and so on, recording pairs."]);

E("u1-variable-meaning", 1, ["8.4"], 1, "var", varset([
  function(){ return mcq("Tickets cost $9 each. The total cost is written as \\(9t\\), where \\(t\\) is the number of tickets. What is \\(t\\)?",
    {t:"A variable: a value that can change from one purchase to another.", fb:"Correct: the letter stands for a quantity that is not fixed."},
    [{t:"The multiplication sign that joins the 9 and the t in the expression.", fb:"The multiplication is implied by writing 9 next to t; t itself stands for the ticket count."},
     {t:"A fixed value of 9 that stays the same for every purchase of tickets.", fb:"Nine is the price of one ticket; t is the part that changes."},
     {t:"The total cost of all the tickets bought in the whole purchase.", fb:"The total cost is the whole expression 9t; t is the number of tickets."}],
    "In \\(9t\\), the letter \\(t\\) stands for the number of tickets, which changes with each purchase. A letter used this way is a variable. The answer is <b>a variable, a value that can change</b>.", {}); },
  function(){ return mcq("In the formula for the perimeter of a square, \\(P = 4s\\), what does the variable \\(s\\) represent?",
    {t:"The side length of the square, which can be any value.", fb:"Correct: s changes with the size of the square."},
    [{t:"The number 4, which counts the sides of the square in the formula.", fb:"Four is the number of equal sides; s is the side length."},
     {t:"The perimeter itself, the distance all the way around the square.", fb:"The perimeter is P; s is the side length used to find it."},
     {t:"A unit such as centimetres for measuring length.", fb:"Units are written after a measurement; s stands for the length value."}],
    "\\(P = 4s\\) multiplies the side length by 4. The letter \\(s\\) can be any side length, so it is the variable. The answer is <b>the side length, which can be any value</b>.", {}); },
  function(){ return mcq("A class writes the expression \\(20 - 2m\\) for the money left after buying \\(m\\) muffins at $2 each from $20. What does \\(m\\) do in this expression?",
    {t:"It holds the place of the number of muffins, which is not fixed yet.", fb:"Correct: m can be 1, 2, 3 and so on, and the money left changes with it."},
    [{t:"It tells us to subtract 2 exactly m times as an operation sign.", fb:"The 2m part is a multiplication; m itself is the count of muffins."},
     {t:"It is a label for muffins, like a unit written after a measurement.", fb:"Here m is a number that can vary, not a unit label."},
     {t:"It must equal 20, the amount of money the class started with for buying muffins.", fb:"Twenty is the starting amount of money; m is the unknown count."}],
    "The value of \\(20 - 2m\\) changes as the number of muffins changes, so \\(m\\) is a variable holding the place of that count. The answer is <b>it holds the place of a value that can change</b>.", {}); },
  function(){ return mcq("Which statement about a variable is correct?",
    {t:"A variable is a letter or symbol that represents a value that can change or is unknown.", fb:"Correct: that is exactly what a variable does in an expression."},
    [{t:"A variable always stands for the number 1, whatever expression the variable appears in at all.", fb:"A variable can stand for many different values, not just 1."},
     {t:"A variable is another name for an equals sign, the symbol that joins two sides.", fb:"The equals sign joins two sides of an equation; a variable is a letter or symbol."},
     {t:"A variable must be the letter x, and no other letter can ever be used for one.", fb:"Any letter can be used, such as n, t or s, depending on the context."}],
    "A variable is a letter or symbol standing in for a value that can change or that we do not know yet. The answer is <b>a letter or symbol for a value that can change or is unknown</b>.", {}); },
  function(){ return mcq("In \\(7 - 2t\\), the time spent on homework in hours is \\(t\\). If \\(t\\) grows, what happens to the value of the expression?",
    {t:"It goes down, because a larger t makes the subtracted part larger.", fb:"Correct: 2t grows with t, and it is being subtracted from 7."},
    [{t:"It stays at 7, because the starting number in the expression never changes.", fb:"Seven is only the starting value; the subtracted part changes with t."},
     {t:"It goes up, because t is getting bigger and bigger as time passes.", fb:"A bigger t makes 2t bigger, but that part is subtracted, so the value falls."},
     {t:"It cannot change, because t is just a letter in the expression.", fb:"A variable does change value; that is its purpose."}],
    "As \\(t\\) increases, \\(2t\\) increases, and subtracting a larger amount from 7 gives a smaller result. The answer is <b>it goes down</b>.", {}); }
]), ["A variable stands in for a value that is not fixed.", "Start by asking which part of the expression can change from case to case."]);

E("u1-identify-parts", 1, ["8.5"], 1, "gen", function(){
  var a=ri(2,9), b=ri(2,15), v=pick(["n","x","t","m","s"]);
  var form=pick(["expr","eq"]);
  var modes=form==="eq"?["coef","var"]:["coef","const","var"];
  var mode=pick(modes);
  var c=ri(20,60);
  var shown="\\("+u1Expr(a,b,v)+(form==="eq"?" = "+c:"")+"\\)";
  var kind=form==="eq"?"equation":"expression";
  if(mode==="coef"){
    var cand=[b,a+b,a+1,2*a,a-1].filter(function(x){return x!==a;});
    var seen={},ds=[]; cand.forEach(function(x){ if(!seen[x]&&ds.length<3){seen[x]=1;ds.push(x);} });
    var fbFor=function(x){ if(x===b)return "That is the constant term, not the coefficient."; if(x===a+b)return "That adds the coefficient and the constant together."; return "That number does not appear as the multiplier of "+v+"."; };
    return mcq("In the "+kind+" "+shown+", what is the numerical coefficient of \\("+v+"\\)?",
      {t:String(a), fb:"Correct: "+v+" is multiplied by "+a+"."}, ds.map(function(x){return {t:String(x), fb:fbFor(x)};}),
      "The numerical coefficient is the number multiplying the variable. In "+shown+", \\("+v+"\\) is multiplied by \\("+a+"\\). The answer is <b>"+a+"</b>.",
      {mode:mode,a:a,b:b});
  }
  if(mode==="const"){
    var cand2=[a,a+b,b+1,2*b,b-1].filter(function(x){return x!==b&&x>0;});
    var seen2={},ds2=[]; cand2.forEach(function(x){ if(!seen2[x]&&ds2.length<3){seen2[x]=1;ds2.push(x);} });
    var fbFor2=function(x){ if(x===a)return "That is the coefficient of "+v+", not the constant term."; if(x===a+b)return "That adds the two parts together; the constant term stands alone."; return "That value is not the standalone number in the expression."; };
    return mcq("In the expression "+shown+", what is the constant term?",
      {t:String(b), fb:"Correct: "+b+" is the term with no variable attached."}, ds2.map(function(x){return {t:String(x), fb:fbFor2(x)};}),
      "The constant term is the term that does not change with the variable. In "+shown+" it is \\("+b+"\\). The answer is <b>"+b+"</b>.",
      {mode:mode,a:a,b:b});
  }
  var others=["n","x","t","m","s","k"].filter(function(L){return L!==v;});
  var ds3=shuffle(others).slice(0,3);
  return mcq("In the "+kind+" "+shown+", which letter is the variable?",
    {t:v, fb:"Correct: "+v+" is the letter whose value can change."}, ds3.map(function(L){return {t:L, fb:"The letter "+L+" does not appear in this "+kind+"."};}),
    "The variable is the letter in the "+kind+", here \\("+v+"\\). The answer is <b>"+v+"</b>.",
    {mode:mode,a:a,b:b});
}, ["Name the three parts: coefficient, constant term and variable.", "Start by finding the letter; the number attached to it and the number standing alone are the other two parts."]);

E("u1-expression-or-equation", 1, ["8.6"], 1, "var", varset([
  function(){ return mcq("Which one is an equation?",
    {t:"5n + 3 = 18", fb:"Correct: it has an equals sign joining two expressions."},
    [{t:"5n + 3", fb:"That is an expression: there is no equals sign."},
     {t:"5n - 3 + 2n", fb:"That is still one expression; nothing is set equal to anything."},
     {t:"18 - 5n", fb:"That is an expression, even though it starts with a number."}],
    "An equation states that two expressions are equal, so it must contain an equals sign. Only \\(5n + 3 = 18\\) has one. The answer is <b>5n + 3 = 18</b>.", {}); },
  function(){ return mcq("How are an expression and an equation similar and different?",
    {t:"Both can contain numbers, operations and variables, but only an equation has an equals sign.", fb:"Correct: the equals sign is the key difference."},
    [{t:"They are the same thing with different names, because both are made from the same kinds of parts.", fb:"An equation makes a claim that two sides are equal; an expression does not."},
     {t:"An expression has variables and an equation never does in any question.", fb:"Equations often contain variables, such as 2x + 5 = 17."},
     {t:"An equation can be evaluated and an expression can only be solved in a question like this.", fb:"It is the other way around: expressions are evaluated, equations are solved."}],
    "Expressions and equations are built from the same parts. The equation adds an equals sign claiming the two sides match. The answer is <b>same parts, but only the equation has an equals sign</b>.", {}); },
  function(){ return mcq("Which one is an expression?",
    {t:"9 - 3m", fb:"Correct: it is a combination of numbers and a variable with no equals sign."},
    [{t:"9 - 3m = 0", fb:"The equals sign makes that an equation."},
     {t:"3m = 9", fb:"That is an equation: two sides joined by an equals sign."},
     {t:"9 = 3 + 6", fb:"Even with numbers only, the equals sign makes it an equation."}],
    "An expression has no equals sign. \\(9 - 3m\\) is the only choice without one. The answer is <b>9 - 3m</b>.", {}); }
]), ["Look for an equals sign: it is the deciding feature.", "Start by checking each choice for an equals sign."]);

E("u1-expression-or-equation-judge", 1, ["8.6"], 2, "var", varset([
  function(){ return mcq("A student says \\(4x + 7 = 19\\) is an expression. What is the best correction?",
    {t:"It is an equation, because an equals sign joins two expressions.", fb:"Correct: the equals sign makes it an equation."},
    [{t:"The student is right, because it contains a variable like this one does.", fb:"Variables appear in both expressions and equations."},
     {t:"It is an equation only after it is solved, and not a moment before that.", fb:"It is an equation as written; solving is something we do with it."},
     {t:"It is neither, because it has two operations at all.", fb:"The number of operations does not decide; the equals sign does."}],
    "The equals sign in \\(4x + 7 = 19\\) joins \\(4x + 7\\) and \\(19\\), so the whole statement is an equation. The answer is <b>it is an equation because of the equals sign</b>.", {}); },
  function(){ return mcq("Which task fits an equation rather than an expression?",
    {t:"Find the value of x that makes 2x + 5 = 17 true.", fb:"Correct: finding the value that makes a statement true is solving an equation."},
    [{t:"Work out the value of 2x + 5 when x is 4 for the expression.", fb:"That is evaluating an expression: a value for x is already given."},
     {t:"Write 2x + 5 = 17 in words, as a sentence.", fb:"That describes the statement in words; there is no value to find that makes it true."},
     {t:"Add 3 to 2x + 5 to make a new expression.", fb:"That builds a new expression, not an equation."}],
    "An equation asks for the value that makes both sides equal. Only the first task does that. The answer is <b>find the value of x that makes 2x + 5 = 17 true</b>.", {}); }
]), ["Look for an equals sign: it is the deciding feature.", "Start by checking each choice for an equals sign."]);
E("u1-parts-in-equation", 1, ["8.5","8.6"], 1, "gen", function(){
  var a=ri(2,9), b=ri(2,12), c=ri(20,60), v=pick(["n","x","t","m"]);
  var mode=pick(["coef","var"]);
  var shown="\\("+u1Expr(a,b,v)+" = "+c+"\\)";
  if(mode==="coef"){
    var cand=[b,c,a+b,2*a,a-1,a+2].filter(function(x){return x!==a&&x>0;});
    var seen={},ds=[]; cand.forEach(function(x){ if(!seen[x]&&ds.length<3){seen[x]=1;ds.push(x);} });
    var fbFor=function(x){ if(x===b)return "That is the constant term on the left side."; if(x===c)return "That is the value on the right side of the equation."; return "That mixes up the parts of the equation."; };
    return mcq("In the equation "+shown+", what is the numerical coefficient of \\("+v+"\\)?",
      {t:String(a), fb:"Correct: "+v+" is multiplied by "+a+"."}, ds.map(function(x){return {t:String(x), fb:fbFor(x)};}),
      "The coefficient is the number multiplying the variable, wherever the equation is written. In "+shown+" it is \\("+a+"\\). The answer is <b>"+a+"</b>.",
      {mode:mode,a:a});
  }
  var others=["n","x","t","m","k"].filter(function(L){return L!==v;});
  var ds3=shuffle(others).slice(0,3);
  return mcq("In the equation "+shown+", which letter is the variable?",
    {t:v, fb:"Correct: "+v+" is the unknown in this equation."}, ds3.map(function(L){return {t:L, fb:"The letter "+L+" does not appear in this equation."};}),
    "The variable is the letter standing for the unknown value, here \\("+v+"\\). The answer is <b>"+v+"</b>.",
    {mode:mode,a:a});
}, ["The parts keep their names inside an equation too.", "Start by locating the letter, then the number multiplied by it."]);

E("u1-pattern-expression", 1, ["7.1"], 2, "gen", function(){
  var a0=0,d=0,g=0,corr="",cand=[];
  while(g++<400){ a0=ri(2,14); d=ri(2,7); corr=u1Expr(d,a0-d); cand=[u1Expr(d,a0),u1Expr(a0,d),u1Expr(d,-(a0-d))];
    if(a0!==d&&(a0-d)!==0&&new Set([corr].concat(cand)).size===4)break; }
  var terms=[a0,a0+d,a0+2*d,a0+3*d];
  return mcq("A pattern starts \\("+terms.join(", ")+", \\ldots\\) Which expression gives the value of the term in position \\(n\\)?",
    {t:corr, fb:"Correct: each step adds "+d+", and the first term fits "+corr+" at n = 1."},
    cand.map(function(s,i){ return {t:s, fb: i===0?("That uses the first term, "+a0+", as the constant; check it at n = 1, where it gives "+(d+a0)+" instead of "+a0+"."):
      i===1?("That swaps the roles: "+a0+" is the starting value, not the step size."):("That has the wrong sign on the constant; check it at n = 1.")}; }),
    "\\[ \\begin{aligned} \\text{term} &= "+a0+" + (n-1) \\times "+d+" \\\\ &= "+u1Expr(d,a0-d)+" \\end{aligned} \\] The answer is <b>"+corr+"</b>.",
    {a0:a0,d:d});
}, ["Find the step size first; it becomes the number multiplied by n.", "Start by writing first term plus (n minus 1) lots of the step, then simplify."]);

E("u1-evaluate-expression", 1, ["7.8"], 1, "gen", function(){
  var a=ri(2,8), b=ri(2,12), x=ri(2,9), sub=pick([true,false]);
  if(sub&&a*x<=b){ b=a*x-1; if(b<1)b=1; }
  var val=sub?a*x-b:a*x+b, v=pick(["x","n","t"]);
  var shown="\\("+u1Expr(a,sub?-b:b,v)+"\\)";
  var cand=[sub?a*x+b:a*x-b, a*x, a+x+(sub?-b:b), val+ a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g=1; while(ds.length<3){ var z=val+g*2; if(z!==val&&!seen[z]){seen[z]=1;ds.push(z);} g++; }
  var fbFor=function(z){ if(z===a*x)return "That multiplies but forgets the constant term."; if(z===(sub?a*x+b:a*x-b))return "That uses the wrong operation on the constant term."; return "That does not follow substituting "+x+" and then following the order of operations."; };
  return mcq("Evaluate "+shown+" when \\("+v+" = "+x+"\\).",
    {t:String(val), fb:"Correct: "+a+" times "+x+" is "+(a*x)+", then "+(sub?"subtract ":"add ")+b+"."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "\\[ \\begin{aligned} "+u1Expr(a,sub?-b:b,v)+" &= "+a+" \\times "+x+(sub?" - ":" + ")+b+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {a:a,b:b,x:x,sub:sub});
}, ["Substitute first, then follow the order of operations.", "Start by replacing the variable with the given value everywhere it appears."]);

E("u1-relation-context", 1, ["7.7","7.3","7.4"], 2, "gen", function(){
  var T=pick([
    {txt:"A school hall charges a booking fee plus a charge for each guest", tot:"C", v:"g", unit:"guests", per:"guest", sMin:15,sMax:60,rMin:2,rMax:9},
    {txt:"A taxi ride charges a pickup fee plus a charge for each kilometre", tot:"C", v:"k", unit:"kilometres", per:"kilometre", sMin:3,sMax:12,rMin:2,rMax:5},
    {txt:"A print shop charges a setup fee plus a charge for each poster", tot:"C", v:"p", unit:"posters", per:"poster", sMin:10,sMax:40,rMin:2,rMax:6},
    {txt:"A bike rental charges a deposit plus a charge for each hour", tot:"C", v:"h", unit:"hours", per:"hour", sMin:10,sMax:30,rMin:3,rMax:9},
    {txt:"A gardener charges a call-out fee plus a charge for each planter filled", tot:"C", v:"p", unit:"planters", per:"planter", sMin:20,sMax:50,rMin:3,rMax:8},
    {txt:"A sports club charges a joining fee plus a charge for each session", tot:"C", v:"s", unit:"sessions", per:"session", sMin:15,sMax:45,rMin:4,rMax:10}]);
  var start=ri(T.sMin,T.sMax), rate=ri(T.rMin,T.rMax);
  if(start===rate)start+=3;
  var corr=T.tot+" = "+u1Expr(rate,start,T.v);
  var cand=[T.tot+" = "+u1Expr(start,rate,T.v), T.tot+" = "+u1Expr(rate,-start,T.v), T.tot+" = "+(rate+start)+T.v];
  return mcq(T.txt+": the fee is $"+start+" and the charge is $"+rate+" per "+T.per+". Which relation gives the total cost \\("+T.tot+"\\) for \\("+T.v+"\\) "+T.unit+"?",
    {t:corr, fb:"Correct: the per-unit charge multiplies the count, and the one-time fee is added."},
    [{t:cand[0], fb:"That charges the fee per unit and the rate once; the two numbers have swapped jobs."},
     {t:cand[1], fb:"That subtracts the fee; a fee is paid, so it is added."},
     {t:cand[2], fb:"That charges the fee again for every unit; the fee is paid only once."}],
    "The total is the one-time fee plus the per-unit charge times the count: \\("+corr+"\\). The answer is <b>"+corr+"</b>.",
    {start:start,rate:rate});
}, ["Separate the one-time amount from the per-unit amount.", "Start by writing fee plus (rate times count)."]);

E("u1-table-missing", 1, ["7.9"], 1, "gen", function(){
  var a=ri(2,6), b=ri(1,9), miss=pick([2,3,4]);
  var ys=[1,2,3,4].map(function(x){return a*x+b;});
  var shown=ys.map(function(y,i){return (i+1)===miss?"?":y;}).join(", ");
  var val=a*miss+b;
  var cand=[a*miss, val+a, (a+1)*miss+b, val+2*a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g2=1; while(ds.length<3){ var z2=val+g2*3; if(!seen[z2]){seen[z2]=1;ds.push(z2);} g2++; }
  var fbFor=function(z){ if(z===a*miss)return "That forgets the constant term of the relation."; if(z===a*(miss+1)+b)return "That is the value for the next x, one row too far."; return "That breaks the pattern of adding "+a+" each row."; };
  return mcq("For the relation \\(y = "+u1Expr(a,b,"x")+"\\), a table of values shows \\(x = 1, 2, 3, 4\\) with \\(y = "+shown+"\\). What is the missing value?",
    {t:String(val), fb:"Correct: substitute x = "+miss+" into the relation."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "Substitute \\(x = "+miss+"\\): \\[ \\begin{aligned} y &= "+a+" \\times "+miss+" + "+b+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {a:a,b:b,miss:miss});
}, ["Use the relation, or follow the step pattern down the table.", "Start by substituting the missing row's x value into the relation."]);

E("u1-graph-relation", 1, ["7.10","7.5"], 2, "gen", function(){
  var a=0,b=0,g=0; while(g++<200){ a=ri(1,4); b=ri(1,8); if(a!==b)break; }
  var xmax=pick([3,4,5]);
  var pts=[]; for(var gx=0;gx<=xmax;gx++)pts.push([gx,a*gx+b]);
  var yMax=a*xmax+b+1;
  var corr="y = "+u1Expr(a,b,"x");
  var cand=["y = "+u1Expr(b,a,"x"), "y = "+u1Expr(a,b+1,"x"), "y = "+u1Expr(a+1,b,"x")];
  var q=mcq("The graph shows discrete points plotted from a table of values for a linear relation. Which relation matches the points?",
    {t:corr, fb:"Correct: the points start at "+b+" when x is 0 and rise by "+a+" each step."},
    [{t:cand[0], fb:"That starts at "+a+" when x is 0; the graph starts at "+b+"."},
     {t:cand[1], fb:"That starts one unit too high; the first point is at height "+b+"."},
     {t:cand[2], fb:"That rises by "+(a+1)+" each step; the graph rises by "+a+"."}],
    "Read two features from the graph: at \\(x = 0\\) the height is \\("+b+"\\), the constant term, and each step right raises the height by \\("+a+"\\), the coefficient. The relation is \\("+corr+"\\). The answer is <b>"+corr+"</b>.",
    {a:a,b:b,xmax:xmax});
  q.figure=u1Plot(pts,xmax,yMax,"x","y");
  return q;
}, ["Read the starting height and the step size from the points.", "Start with the point at x = 0; its height is the constant term."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Read the start and step of a graphed linear pattern and evaluate it beyond the plotted points: the taught graph-extension routine for 7.10 and 7.11, two reads and one multiply-add. Indicator-wording ceiling.
// LEVELBASIS: u1-graph-conclusion=extend a graphed pattern to a given x value (7.11, 7.10)
E("u1-graph-conclusion", 1, ["7.11","7.10"], 2, "gen", function(){
  var a=ri(1,5), b=ri(1,8), tx=pick([5,6,7]);
  var pts=[0,1,2,3,4].map(function(x){return [x,a*x+b];});
  var yMax=a*4+b+1, val=a*tx+b;
  var cand=[a*tx, val+a, a*tx-b, (a+b)*tx, val-a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&z>0&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g3=1; while(ds.length<3){ var z3=val+g3*2; if(!seen[z3]){seen[z3]=1;ds.push(z3);} g3++; }
  var fbFor=function(z){ if(z===a*tx)return "That forgets the starting value of "+b+"."; if(z===val+a)return "That goes one step too far, to x = "+(tx+1)+"."; return "That does not continue the steady rise of "+a+" per step."; };
  var q=mcq("Points from a table of values are graphed. The pattern in the graph continues in the same way. What is \\(y\\) when \\(x = "+tx+"\\)?",
    {t:String(val), fb:"Correct: start at "+b+" and add "+a+" a total of "+tx+" times."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "The graph starts at \\("+b+"\\) and rises by \\("+a+"\\) for each step in \\(x\\). \\[ \\begin{aligned} y &= "+b+" + "+tx+" \\times "+a+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {a:a,b:b,tx:tx});
  q.figure=u1Plot(pts,4,yMax,"x","y");
  return q;
}, ["Describe the pattern in the graph first: where it starts and how fast it rises.", "Start at the height for x = 0, then count the steps of the rise up to x = 6."]);

E("u1-describe-graph", 1, ["7.12"], 2, "var", varset([
  function(){ var q=mcq("The graph shows the cost of buying books at a school fair, including a $2 bag charge. Which sentence describes the relationship in everyday language?",
    {t:"The cost starts at $2 and goes up by $4 for each book.", fb:"Correct: the first point sits at 2, and each step right adds 4."},
    [{t:"The cost starts at $4 and goes up by $2 for each book.", fb:"That swaps the two numbers: the graph starts at 2, not 4."},
     {t:"The cost goes up by $4 in total, however many books are bought.", fb:"The cost keeps rising with each book; 4 is the rise per book, not the total rise."},
     {t:"Each book costs $2 and the bag is free.", fb:"At one book the cost is already 6, so a book costs more than 2."}],
    "The points are (0, 2), (1, 6), (2, 10), (3, 14): a start of $2 with a steady rise of $4 per book. The answer is <b>the cost starts at $2 and goes up by $4 for each book</b>.", {});
    q.figure=u1Plot([[0,2],[1,6],[2,10],[3,14]],3,16,"books","cost ($)"); return q; },
  function(){ var q=mcq("The graph shows the height of a bean plant over several weeks. Which sentence describes the relationship in everyday language?",
    {t:"The plant started 5 cm tall and grows 3 cm each week.", fb:"Correct: the height at week 0 is 5, and each week adds 3."},
    [{t:"The plant started 3 cm tall and grows 5 cm each week.", fb:"That swaps the start and the growth: at week 0 the height is 5."},
     {t:"The plant grows 3 cm in total over the whole time.", fb:"Three centimetres is the growth each week, not the total growth."},
     {t:"The plant shrinks as the weeks pass.", fb:"The points rise from left to right, so the height increases."}],
    "The points are (0, 5), (1, 8), (2, 11), (3, 14): a starting height of 5 cm with 3 cm of growth each week. The answer is <b>the plant started 5 cm tall and grows 3 cm each week</b>.", {});
    q.figure=u1Plot([[0,5],[1,8],[2,11],[3,14]],3,16,"weeks","height (cm)"); return q; },
  function(){ var q=mcq("The graph shows Mina's savings when she adds the same amount each week. Which sentence describes the relationship in everyday language?",
    {t:"Mina starts with $20 and adds $7 each week.", fb:"Correct: the first point is at 20, and the weekly rise is 7."},
    [{t:"Mina starts with $7 and adds $20 each week.", fb:"That swaps the start and the weekly amount; the first point is at 20."},
     {t:"Mina adds $7 in total over all the weeks.", fb:"Seven dollars is added each week, not once overall."},
     {t:"Mina spends $7 each week from $20.", fb:"The points rise, so the savings grow rather than shrink."}],
    "The points are (0, 20), (1, 27), (2, 34), (3, 41): a start of $20 and a rise of $7 per week. The answer is <b>Mina starts with $20 and adds $7 each week</b>.", {});
    q.figure=u1Plot([[0,20],[1,27],[2,34],[3,41]],3,44,"weeks","savings ($)"); return q; },
  function(){ var q=mcq("The graph shows the distance covered on a steady bike ride. Which sentence describes the relationship in everyday language?",
    {t:"The rider covers 12 km in each hour of the ride.", fb:"Correct: each step of one hour adds 12 km."},
    [{t:"The rider covers 12 km in total, however long the ride lasts.", fb:"Twelve is the distance per hour; the total keeps growing."},
     {t:"The rider starts 12 km from home.", fb:"The graph starts at 0 km; 12 is the hourly rate."},
     {t:"The rider slows down as the ride goes on.", fb:"The points rise by equal steps, so the speed is steady."}],
    "The points are (0, 0), (1, 12), (2, 24), (3, 36): equal rises of 12 km per hour. The answer is <b>the rider covers 12 km in each hour</b>.", {});
    q.figure=u1Plot([[0,0],[1,12],[2,24],[3,36]],3,40,"hours","distance (km)"); return q; },
  function(){ var q=mcq("The graph shows the cost of movie tickets. A group wants 5 tickets. Which sentence uses the graph to solve their problem?",
    {t:"Each ticket costs $9, so 5 tickets cost $45.", fb:"Correct: the rise per ticket is 9, and 5 lots of 9 make 45."},
    [{t:"Each ticket costs $45, so 5 tickets cost $225.", fb:"Forty-five is the cost of 5 tickets together, not of one ticket."},
     {t:"Five tickets cost $36, the highest point shown.", fb:"Thirty-six is the cost at 4 tickets; the pattern continues one more step."},
     {t:"Tickets are free after the fourth one.", fb:"The points keep rising by the same step, so a fifth ticket still costs 9."}],
    "The points are (0, 0), (1, 9), (2, 18), (3, 27), (4, 36): $9 per ticket, so 5 tickets cost \\(5 \\times 9 = 45\\) dollars. The answer is <b>each ticket costs $9, so 5 tickets cost $45</b>.", {});
    q.figure=u1Plot([[0,0],[1,9],[2,18],[3,27],[4,36]],4,40,"tickets","cost ($)"); return q; }
]), ["Read the starting point and the size of each step, then say them in plain words.", "Start with the point where x is 0: that is the starting amount."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Build the an + b relation from three counts, or evaluate it at a far term: the canonical pattern-relation routine of Unit 1, assembled the same way every deal. Indicator-wording ceiling.
// LEVELBASIS: u1-environment-pattern=express a pattern as an + b and evaluate it (7.4)
E("u1-environment-pattern", 1, ["7.4"], 2, "gen", function(){
  var T=pick([
    {txt:"Square tables are pushed together in a row for a class party. One table seats 6 people, two tables seat 10 people, and three tables seat 14 people", a:4,b:2,thing:"tables",ask:"seats"},
    {txt:"A row of photo frames is edged with tiles. One frame uses 7 tiles, two frames use 10 tiles, and three frames use 13 tiles", a:3,b:4,thing:"frames",ask:"tiles"},
    {txt:"Garden plots in a row are edged with stones. One plot uses 7 stones, two plots use 12 stones, and three plots use 17 stones", a:5,b:2,thing:"plots",ask:"stones"},
    {txt:"Bunting is strung in sections along a gym wall. One section has 9 flags, two sections have 15 flags, and three sections have 21 flags", a:6,b:3,thing:"sections",ask:"flags"},
    {txt:"Long tables are joined in a row for a science fair. One table seats 6 people, two tables seat 8 people, and three tables seat 10 people", a:2,b:4,thing:"tables",ask:"seats"},
    {txt:"A banner border is built from tile strips. One strip uses 9 tiles, two strips use 12 tiles, and three strips use 15 tiles", a:3,b:6,thing:"strips",ask:"tiles"}]);
  if(pick([true,false])){
    var corr=u1Expr(T.a,T.b);
    var cand=[u1Expr(T.a,T.b+T.a), u1Expr(T.b,T.a), u1Expr(T.a,-T.b)];
    return mcq(T.txt+". Which expression gives the number of "+T.ask+" for \\(n\\) "+T.thing+"?",
      {t:corr, fb:"Correct: the count grows by "+T.a+" each time, and at n = 1 it gives "+(T.a+T.b)+"."},
      [{t:cand[0], fb:"That gives "+(T.a+T.b+T.a)+" at n = 1, but the first case uses "+(T.a+T.b)+"."},
       {t:cand[1], fb:"That swaps the growth and the starting part; check it at n = 1."},
       {t:cand[2], fb:"That subtracts the fixed part; the fixed part is added in this pattern."}],
      "The counts rise by \\("+T.a+"\\) each step, and the first count is \\("+(T.a+T.b)+" = "+T.a+" + "+T.b+"\\). So the count for \\(n\\) "+T.thing+" is \\("+corr+"\\). The answer is <b>"+corr+"</b>.",
      {mode:"expr",shape:"expr",a:T.a,b:T.b});
  }
  var k=ri(6,14), val=T.a*k+T.b;
  var cand2=[T.a*(k-1)+T.b, T.a*k, T.b*k+T.a, val+T.a];
  var seen={},ds=[]; cand2.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  return mcq(T.txt+". How many "+T.ask+" are there for "+k+" "+T.thing+"?",
    {t:String(val), fb:"Correct: the pattern is "+u1Expr(T.a,T.b)+", which at n = "+k+" gives "+val+"."},
    ds.map(function(z){return {t:String(z), fb:"That does not match the pattern "+u1Expr(T.a,T.b)+" at n = "+k+"."};}),
    "The counts follow \\("+u1Expr(T.a,T.b)+"\\). \\[ \\begin{aligned} \\text{count} &= "+T.a+" \\times "+k+" + "+T.b+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {mode:"value",shape:"value",a:T.a,b:T.b,k:k});
}, ["Turn the first three cases into a relation before answering.", "Start by finding how much the count grows from one case to the next."]);

E("u1-match-graph-panel", 1, ["7.6"], 1, "gen", function(){
  var a=ri(1,3), b=ri(1,4);
  var rels=[{a:a,b:b},{a:a+1,b:b},{a:a,b:b+2},{a:a+1,b:b+2}];
  var order=shuffle([0,1,2,3]);
  var labels=["A","B","C","D"];
  var yMax=(a+1)*3+(b+2)+1;
  var svg='<svg width="330" height="272" viewBox="0 0 330 272" xmlns="http://www.w3.org/2000/svg">';
  order.forEach(function(ri2,pi){
    var r=rels[ri2], px=(pi%2)*164+6, py=Math.floor(pi/2)*134+6, ox=px+22, oy=py+104, sx=38, sy=96/yMax;
    svg+='<text x="'+(px+8)+'" y="'+(py+13)+'" font-size="13" font-weight="bold" fill="'+FIG_INK+'">'+labels[pi]+'</text>';
    svg+='<line x1="'+ox+'" y1="'+(py+8)+'" x2="'+ox+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.5"/>';
    svg+='<line x1="'+ox+'" y1="'+oy+'" x2="'+(px+152)+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.5"/>';
    [0,1,2,3].forEach(function(x){ svg+='<circle cx="'+fmt(ox+x*sx,1)+'" cy="'+fmt(oy-(r.a*x+r.b)*sy,1)+'" r="3.4" fill="'+FIG_ACC+'"/>'; });
  });
  svg+='</svg>';
  var corrIdx=order.indexOf(0);
  var opts=order.map(function(ri2,pi){ if(pi===corrIdx)return null; var r=rels[ri2];
    return {t:"Graph "+labels[pi], fb:"Graph "+labels[pi]+" starts at "+r.b+" and rises by "+r.a+"; the relation starts at "+b+" and rises by "+a+"."}; }).filter(Boolean);
  var q=mcq("Four graphs are shown. Which graph matches the relation \\(y = "+u1Expr(a,b,"x")+"\\)?",
    {t:"Graph "+labels[corrIdx], fb:"Correct: it starts at "+b+" when x is 0 and rises by "+a+" each step."}, opts,
    "The relation starts at \\("+b+"\\) when \\(x = 0\\) and rises by \\("+a+"\\) per step. Only Graph "+labels[corrIdx]+" does both. The answer is <b>Graph "+labels[corrIdx]+"</b>.",
    {a:a,b:b});
  q.figure=svg;
  return q;
}, ["Check the starting height first, then the steepness.", "Start by finding which graphs begin at the right height when x is 0."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Level 1 boundary. 7.2 names representing a pattern using an equation, and as delivered the pattern arrives already expressed: the only work is setting the given relation equal to the known total, one application of the named move, which the stem itself describes (which equation can be solved to find which figure uses exactly the given total).
// LEVELBASIS: u1-pattern-equation=write the equation for a pattern relation and a given total (7.2)
E("u1-pattern-equation", 1, ["7.2"], 1, "gen", function(){
  var d=ri(2,6), c=ri(1,9), k=ri(5,10); if(c===d)c+=2; var V=d*k+c;
  var corr=u1Expr(d,c)+" = "+V;
  var cand=[u1Expr(d,c), u1Expr(c,d)+" = "+V, u1Expr(d,-c)+" = "+V];
  return mcq("A tile pattern uses \\(T = "+u1Expr(d,c)+"\\) tiles for figure number \\(n\\). Which equation can be solved to find which figure uses exactly \\("+V+"\\) tiles?",
    {t:corr, fb:"Correct: it sets the pattern relation equal to the target number of tiles."},
    [{t:cand[0], fb:"That is only an expression; an equation needs an equals sign and the target value."},
     {t:cand[1], fb:"That swaps the step size and the constant from the pattern relation."},
     {t:cand[2], fb:"That changes the constant to a subtraction; the pattern adds "+c+"."}],
    "An equation sets the relation equal to the known total: \\("+corr+"\\), which can then be solved for \\(n\\) (here \\(n = "+k+"\\). The answer is <b>"+corr+"</b>.",
    {d:d,c:c,V:V});
}, ["An equation needs an equals sign with the known total on one side.", "Start by taking the pattern relation and setting it equal to the target value."]);

E("u1-factors-count-cr", 1, ["5.4"], 2, "gen", function(){
  var n=ri(18,96);
  var f=u1Factors(n);
  var pairs=[]; for(var i=0;i<f.length;i++){ if(f[i]<=n/f[i])pairs.push(f[i]+" x "+(n/f[i])); }
  return numq("How many different factors does \\("+n+"\\) have? List the factors as part of your work.", f.length, 0,
    "Work through the factor pairs of \\("+n+"\\): "+pairs.join(", ")+". The factors are "+f.join(", ")+", which is "+f.length+" factors in total. The answer is <b>"+f.length+"</b>.",
    {n:n});
}, ["Use the divisibility rules to test small numbers in order.", "Start with 1 and work upward, recording each factor as a pair."]);

E("u1-evaluate-cr", 1, ["7.8"], 1, "gen", function(){
  var v=pick(["x","n","t"]);
  if(pick([true,false])){
    var a=ri(3,9), b=ri(5,20), x=ri(4,12), val=a*x+b;
    return numq("Evaluate \\("+u1Expr(a,b,v)+"\\) when \\("+v+" = "+x+"\\). Show your substitution.", val, 0,
      "\\[ \\begin{aligned} "+u1Expr(a,b,v)+" &= "+a+" \\times "+x+" + "+b+" \\\\ &= "+(a*x)+" + "+b+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
      {mode:"lin",shape:"lin",a:a,b:b,x:x});
  }
  var s=ri(3,9), c2=ri(2,15), val2=s*s+c2;
  return numq("Evaluate \\("+v+"^2 + "+c2+"\\) when \\("+v+" = "+s+"\\). Show your substitution.", val2, 0,
    "\\[ \\begin{aligned} "+v+"^2 + "+c2+" &= "+s+"^2 + "+c2+" \\\\ &= "+(s*s)+" + "+c2+" \\\\ &= "+val2+" \\end{aligned} \\] The answer is <b>"+val2+"</b>.",
    {mode:"sq",shape:"sq",s:s,c:c2});
}, ["Substitute the value first, then follow the order of operations.", "Start by rewriting the expression with the number in place of the variable."]);

E("u1-table-value-cr", 1, ["7.9","7.7"], 1, "gen", function(){
  var T=pick([
    {txt:"A community centre rents a gym for a flat fee plus an hourly charge. The total cost is given by the relation C = ", v:"h", unit:"hours"},
    {txt:"A school orders workbooks at a set price each, plus a delivery charge. The total cost is given by the relation C = ", v:"w", unit:"workbooks"},
    {txt:"A ferry tour charges a harbour fee plus a charge per passenger. The total cost is given by the relation C = ", v:"p", unit:"passengers"}]);
  var rate=ri(3,9), start=ri(8,30), k=ri(8,20), val=rate*k+start;
  return numq(T.txt+"\\("+u1Expr(rate,start,T.v)+"\\) dollars. Build the table value: what is the total cost for "+k+" "+T.unit+"? Show your work.", val, 0,
    "\\[ \\begin{aligned} C &= "+rate+" \\times "+k+" + "+start+" \\\\ &= "+(rate*k)+" + "+start+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>$"+val+"</b>.",
    {rate:rate,start:start,k:k});
}, ["Substitute the given count into the relation.", "Start by replacing the variable with the number of units."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Find a far term by building the pattern's relation and evaluating it: the taught Unit 1 routine, run in the stem's own order. Indicator-wording ceiling.
// LEVELBASIS: u1-far-term-cr=determine a far term from a pattern relation (7.1, 7.7)
E("u1-far-term-cr", 1, ["7.1","7.7"], 2, "gen", function(){
  var a0=ri(3,12), d=ri(3,8), pos=ri(15,30), val=a0+(pos-1)*d;
  var terms=[a0,a0+d,a0+2*d];
  return numq("A number pattern begins \\("+terms.join(", ")+", \\ldots\\) What is the value of the term in position "+pos+"? Show how you get it from a relation for the pattern.", val, 0,
    "The step is \\("+d+"\\), so the term in position \\(n\\) is \\("+u1Expr(d,a0-d)+"\\) . \\[ \\begin{aligned} \\text{term}_{"+pos+"} &= "+a0+" + ("+pos+" - 1) \\times "+d+" \\\\ &= "+a0+" + "+((pos-1)*d)+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {a0:a0,d:d,pos:pos});
}, ["Build a relation for the term in position n instead of listing every term.", "Start by finding the step size from the first three terms."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Model a fixed-plus-per-unit total as an equation and solve the two-step equation: the canonical taught routine for 8.12. Indicator-wording ceiling.
// LEVELBASIS: u1-solve-812-cr=model and solve a two-step equation from a linear relation (8.12, 7.2)
E("u1-solve-812-cr", 1, ["8.12","7.2"], 2, "gen", function(){
  var T=pick([
    {txt:"A tile figure in a growing pattern", thing:"figure number", v:"n", unit:"tiles"},
    {txt:"A school fair ride pass with a sign-up cost plus a cost per ride", thing:"number of rides", v:"r", unit:"dollars"},
    {txt:"A savings plan that starts with a gift amount and adds the same amount each week toward a goal", thing:"number of weeks", v:"w", unit:"dollars"}]);
  var a=ri(2,9), b=ri(2,15), k=ri(4,15), Tot=a*k+b;
  return numq(T.txt+": the total is modelled by \\(T = "+u1Expr(a,b,T.v)+"\\) "+T.unit+". The total is exactly "+Tot+". Model this with an equation and solve it: what is the "+T.thing+"? Show your solving steps.", k, 0,
    "Set the relation equal to the total and solve: \\[ \\begin{aligned} "+u1Expr(a,b,T.v)+" &= "+Tot+" \\\\ "+a+T.v+" &= "+Tot+" - "+b+" \\\\ "+a+T.v+" &= "+(Tot-b)+" \\\\ "+T.v+" &= "+k+" \\end{aligned} \\] The answer is <b>"+k+"</b>.",
    {a:a,b:b,k:k});
}, ["Set the relation equal to the given total to form the equation.", "Start by subtracting the constant from both sides, then divide by the coefficient."]);
