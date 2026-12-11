// Math 2201 Unit 7: Inductive and Deductive Reasoning question bank
// Cut verbatim from the standalone app's served file
// (math-2201-review/Math2201Review.html, lines 1687 to 1772).
// CRMARKS: u7-pattern-next=1
// CRMARKS: u7-pattern-quad=2
// CRMARKS: u7-counterexample=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-valid-argument=2
// CRMARKS: u7-proof-error=3
// CRMARKS: u7-converse-contrapositive=2
// CRMARKS: u7-converse-truth=2
// CRMARKS: u7-pk-pattern-figure=2
// CRMARKS: u7-pk-table-equation=2
// CRMARKS: u7-pk-conjecture=2
// CRMARKS: u7-pk-valid-chain=2
// CRMARKS: u7-pk-counterexample=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-valid-argument=b
// BIMODAL: u7-proof-error=b
// BIMODAL: u7-converse-contrapositive=b
// BIMODAL: u7-converse-truth=b
// BIMODAL: u7-pk-pattern-figure=a
// BIMODAL: u7-pk-table-equation=a
// BIMODAL: u7-pk-conjecture=b
// BIMODAL: u7-pk-valid-chain=a
// BIMODAL: u7-pk-counterexample=b
/* ============ Unit 7: Inductive and Deductive Reasoning ============ */
// Class A completion build, November 22, 2026: written-form and
// dual-form registration for the new 2.9 entries in this file.
// CRMARKS: u7-tables-guests=2
// CRMARKS: u7-logic-var=3
// BIMODAL: u7-logic-var=b
// Class B build, November 22, 2026: written-form and dual-form
// registration for the new 2.5 and 2.6 entries in this file.
// CRMARKS: u7-proof-write=3
// CRMARKS: u7-proof-valid=3
// CRMARKS: u7-proof-order=2
// CRMARKS: u7-trick-proof=3
// CRMARKS: u7-trick-valid=2
// CRMARKS: u7-trick-step=2
// BIMODAL: u7-proof-valid=b
// BIMODAL: u7-proof-order=b
// BIMODAL: u7-trick-valid=b
// BIMODAL: u7-trick-step=b
E("u7-pattern-next",7,["2.1"],2,"gen",function(){
  var a=ri(2,6),b=ri(1,9);var terms=[1,2,3,4].map(function(n){return a*n+b;});
  var askN=pick([8,10,12]);var ans=a*askN+b;
  return numq("A pattern begins \\("+terms.join(", ")+", \\ldots\\) The rule is linear. What is term \\("+askN+"\\) of the pattern?",
    ans,0.011,"Each term grows by \\("+a+"\\): term \\(n\\) is \\("+a+"n + "+b+"\\). Term \\("+askN+" = "+a+"("+askN+") + "+b+" = \\)<b>\\("+ans+"\\)</b>. (Spotted by observing the pattern, then justifying with the rule — inductive reasoning at work.)",{a:a,b:b,askN:askN});
});
E("u7-pattern-quad",7,["2.1"],2,"gen",function(){
  var c=pick([0,1,2,3,4,5,6,8,10]);var obj=pick(["tiles","matchsticks","beads"]);var terms=[1,2,3,4].map(function(n){return n*n+c;});var askN=pick([6,7,8,9,10,11,12,13,14,15]);var ans=askN*askN+c;
  return numq("A pattern of figures is built from "+obj+": figure 1 uses "+terms[0]+" "+obj+", figure 2 uses "+terms[1]+", figure 3 uses "+terms[2]+", figure 4 uses "+terms[3]+". How many "+obj+" does figure "+askN+" use?",
    ans,0.011,"The counts are \\(1^2"+(c?" + "+c:"")+", 2^2"+(c?" + "+c:"")+", 3^2"+(c?" + "+c:"")+"\\), \\(\\ldots\\) so figure \\(n\\) uses \\(n^2"+(c?" + "+c:"")+"\\) "+obj+". Figure \\("+askN+"\\) uses \\("+askN+"^2"+(c?" + "+c:"")+" = \\)<b>\\("+ans+"\\)</b>.",{c:c,askN:askN});
});
E("u7-counterexample",7,["2.4"],1,"var",varset([
  function(){return mcq("Conjecture: \u2018All prime numbers are odd.\u2019 Which value is a counterexample?",
    "\\(2\\) — it is prime but not odd",
    ["\\(9\\) — it is odd but not prime","\\(15\\) — it is odd and composite","\\(1\\) — it is neither prime nor composite"],
    "A counterexample must satisfy the conjecture's condition (prime) and break its claim (odd). Only \\(2\\) does both: it is prime, and it is even. One counterexample is enough to kill a conjecture.",{});},
  function(){return mcq("Conjecture: \u2018Every number divisible by \\(3\\) is also divisible by \\(6\\).\u2019 Which value is a counterexample?",
    "\\(9\\) — divisible by \\(3\\), but \\(9 \\div 6\\) is not whole",
    ["\\(12\\) — divisible by both \\(3\\) and \\(6\\), so it agrees","\\(18\\) — divisible by both \\(3\\) and \\(6\\), so it agrees","\\(4\\) — not divisible by \\(3\\) or \\(6\\)"],
    "\\(9\\) meets the condition (divisible by \\(3\\)) but fails the claim (not divisible by \\(6\\)). \\(12\\) and \\(18\\) support the conjecture; \\(4\\) never meets its condition.",{});},
  function(){return mcq("Conjecture: \u2018The product of two odd numbers is always even.\u2019 Which calculation is a counterexample?",
    "\\(3 \\times 5 = 15\\) — two odd numbers with an odd product",
    ["\\(3 \\times 4 = 12\\) - \\(4\\) is even, so the condition fails","\\(2 \\times 5 = 10\\) — but \\(2\\) is even, so the condition is not met","\\(4 \\times 6 = 24\\) — both factors are even, so it fails"],
    "A counterexample must use two odd numbers (the condition) and break the claim (an even product). Only \\(3 \\times 5 = 15\\) does that. The others smuggle in an even factor, so they never test the conjecture.",{});}
,
function(){return mcq("Conjecture: \u2018The square of a number is always greater than the number itself.\u2019 Which value is a counterexample?",
    "\\(\\frac{1}{2}\\) — its square is \\(\\frac{1}{4}\\), and \\(\\frac{1}{4}\\) is less than \\(\\frac{1}{2}\\)",
    ["\\(2\\) - its square is \\(4\\), so it agrees with the conjecture","\\(3\\) - its square is \\(9\\), greater than \\(3\\), so it agrees","\\(-1\\) - its square is \\(1\\), so it agrees with the conjecture too"],
    "A counterexample must break the claim. Squaring a number between \\(0\\) and \\(1\\) makes it SMALLER: \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), and \\(\\frac{1}{4} < \\frac{1}{2}\\). The other values all agree with the conjecture, so they cannot refute it.",{});},
  function(){return mcq("Conjecture: \u2018Dividing one natural number by another always gives a result smaller than the number you started with.\u2019 Which calculation is a counterexample?",
    "\\(6 \\div 1 = 6\\) — the result equals the starting number instead of being smaller",
    ["\\(6 \\div 2 = 3\\) - smaller than \\(6\\), so it agrees with the conjecture completely","\\(6 \\div 3 = 2\\) — smaller than \\(6\\), so it agrees with the conjecture","\\(6 \\div 6 = 1\\) — smaller than \\(6\\), so it agrees with the conjecture"],
    "Dividing by \\(1\\) leaves a number unchanged, so the result is not smaller. One counterexample is enough to show the conjecture is false.",{});}
]));
E("u7-inductive-false",7,["2.2"],1,"var",varset([
  function(){return mcq("A student notices \\(3\\), \\(5\\) and \\(7\\) are all prime and concludes \u2018every odd number is prime\u2019. Why might this inductive conclusion be false?",
    "Inductive reasoning generalizes from a few cases — an unchecked case (like \\(9 = 3 \\times 3\\)) can break the pattern",
    ["Because \\(3\\), \\(5\\) and \\(7\\) are not really prime, and a conclusion based on unchecked examples cannot be trusted","Because odd numbers cannot be studied by patterns, so no pattern spotted among odd numbers can ever lead to a conclusion","Because conclusions need \(3 + 7 = 10\) examples to be allowed, and three cases is far too few to count"],
    "Induction spots a pattern in observed cases but never checks them all. The very next odd numbers include \\(9\\), which is composite — the conjecture fails.",{});},
  function(){return mcq("Which statement best compares inductive and deductive reasoning?",
    "Inductive reasoning moves from examples to a general conjecture that might be false; deductive reasoning starts from accepted facts and its conclusions must follow",
    ["Inductive reasoning is always wrong and deductive reasoning is always right, because reasoning from examples can never be trusted in any situation whatsoever","Deductive reasoning is based on examples; inductive reasoning is based on definitions, and the two labels are fixed by those starting points in every question","They are two names for the same process, and the difference between them is only a matter of wording, not of how the conclusion is actually reached in the end"],
    "Induction suggests; deduction proves. A conjecture from induction still needs a deductive proof \u2014 or one counterexample ends it.",{});},
  function(){return mcq("A student lists the primes \\(3, 5, 7, 11\\) and \\(13\\), notices they are all odd, and concludes every prime number is odd. Which number is a counterexample?",
    "\\(2\\) — it is prime, and it is even",
    ["\\(9\\) — it is odd and composite","\\(1\\) — it is neither prime nor composite","\\(15\\) — it is odd and composite"],
    "A single counterexample destroys a universal claim. The student's list simply skipped \\(2\\), the one even prime — induction from a partial list is never a proof.",{});}
,
function(){return mcq("A fair coin has landed heads five times in a row. Marcus concludes it will land heads on every future toss. Why is this inductive conclusion unreliable?",
    "Five tosses are a tiny sample \u2014 each toss is independent, so tails can still come up; a short streak does not establish a rule",
    ["Because after five heads, tails is now due \u2014 the coin has to balance out soon, since long runs always correct themselves before long","Because five heads in a row proves the coin must be rigged, since a fair coin could never land the same way five times","Because inductive conclusions are always false, whatever they are based on, so a conclusion reached this way can simply be thrown out"],
    "Induction from a handful of cases is fragile. Nothing about the first five tosses changes the coin, and a longer run would very likely include tails.",{});},
  function(){return mcq("A bakery's Saturday sales doubled three weeks running: \\(40\\), \\(80\\), then \\(160\\) loaves. The owner concludes sales will keep doubling and orders ingredients for \\(1{,}280\\) loaves in week \\(6\\). What is the weakness in this inductive reasoning?",
    "The pattern rests on only three weeks and ignores real limits \u2014 oven space, staff and the number of customers in town cap how much can actually be sold",
    ["Doubling patterns never continue past three terms, because a pattern that doubles is guaranteed to stop once it has appeared three times in a row in a sequence","The arithmetic is wrong — week \\(6\\) would be \\(1{,}024\\) loaves, not \\(1{,}280\\), because the owner worked the doubling out wrongly for week six","Inductive reasoning can never be used to plan a business, because spotting a pattern in past sales tells the owner nothing useful at all about what will happen next"],
    "Three observations make a shaky rule, and this one also runs into the real world: demand and capacity do not double forever. Week \\(6\\) at \\(1{,}280\\) follows the pattern \\((40, 80, 160, 320, 640, 1{,}280)\\) — the flaw is trusting the pattern, not the arithmetic.",{});}
]));
E("u7-valid-argument",7,["2.3"],2,"var",varset([
  function(){return mcq("Argument: \u2018All provincial parks charge an entry fee. Gros Morne is a provincial park. Therefore Gros Morne charges an entry fee.\u2019 (Take the premises as given.) Is the argument valid?",
    "Yes \u2014 if the premises are true, the conclusion must follow: the park belongs to the group the first statement covers",
    ["No - because Gros Morne is actually a national park and not a provincial one, the argument is invalid as stated here","No - arguments about money and entry fees are about real world charges rather than logic, so an argument like this can never be valid","Yes - because the conclusion happens to be true, and any argument whose conclusion is true in real life must be valid"],
    "Validity is about the logic, not the real-world facts. (Gros Morne is in fact a national park, which makes a premise false in reality \u2014 but the argument's form is valid: membership in the group forces the conclusion.)",{});},
  function(){return mcq("Argument: \u2018All squares are rectangles. This shape is a rectangle. Therefore this shape is a square.\u2019 Is the argument valid?",
    "No \u2014 being a rectangle does not force the shape to be a square; the reasoning runs the rule backwards",
    ["Yes - squares and rectangles are the same thing, because both have four sides and four right angles","Yes - the conclusion is true for some shapes, and validity only needs the conclusion to hold in some cases","No - because no shape can be both a square and a rectangle at the same time, so the conclusion cannot follow here"],
    "The premise covers squares inside rectangles, but rectangles form the bigger group. Membership in the bigger group says nothing about the smaller one \u2014 the argument is invalid.",{});},
  function(){return mcq("Argument: \u2018All teachers at this school have a classroom key. Ms. Lee has a classroom key. Therefore Ms. Lee is a teacher at this school.\u2019 Is the argument valid?",
    "No \u2014 having a key does not force her to be a teacher here; custodians and substitutes hold keys too, so the reasoning runs the rule backwards",
    ["Yes - the conclusion sounds reasonable, Ms. Lee is at the school daily, and nothing in the premises rules out her being a teacher there","Yes - every statement in the argument is about the school, its keys, and an argument stays valid when all of its statements stay on the one topic","No - an argument is only valid if it contains numbers, measurements or a calculation, and this argument contains nothing but words about keys"],
    "The premise puts teachers inside the bigger group of key-holders. Membership in the bigger group cannot prove membership in the smaller one \u2014 the same backwards step as the rectangle argument.",{});}
]));
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Mixed: the algebraic variants present the whole argument and their flaws are the unit's standard cautionary tales; the diagram variant carries genuine diagnosis.
// LEVELBASIS: u7-proof-error=spot the flaw in a short proof
E("u7-proof-error",7,["2.8"],2,"var",varset([
  function(){return mcq("A famous fake proof starts with \\(a = b\\), multiplies out to reach \\((a - b)(a + b) = b(a - b)\\), then cancels \\((a - b)\\) from both sides — and ends with \\(2 = 1\\). Where is the error?",
    "Cancelling \\((a - b)\\) divides both sides by \\(a - b\\), which is \\(0\\) — division by zero is not allowed",
    ["The error is in the first line: \\(a\\) can never equal \\(b\\), because two letters cannot name one number","The error is that \\((a + b)\\) should be \\((a - b)\\), because each term there should come from a subtraction","There is no error; the proof shows \\(2 = 1\\), which means arithmetic breaks down when letters replace numbers"],
    "Since \\(a = b\\), \\(a - b = 0\\). Every later step is fine algebra \u2014 but that one cancellation divides by zero, and from a false step anything can \u2018follow\u2019.",{});},
  function(){return mcq("A student \u2018proves\u2019 that every triangle is isosceles by drawing an angle bisector and a perpendicular bisector, then claiming two pairs of congruent triangles force the two sides equal. What kind of flaw should you look for first?",
    "The proof leans on the diagram \u2014 the intersection point was drawn inside the triangle, but in general it falls outside, changing the argument",
    ["Triangles can never be proved congruent, because no two drawn triangles are ever exactly alike, so every congruence claim rests on the picture","Angle bisectors do not exist in all triangles, because only some triangles have an angle that can be split into two equal parts by a line","The flaw is arithmetic in the side lengths: the student added the side lengths up incorrectly when comparing the two triangles in the proof"],
    "Deductive proofs must follow from stated facts, not from how one picture happens to look. A diagram-based assumption is the classic hidden flaw.",{});},
  function(){return mcq("A student ‘proves’ that \\(-1 = 1\\): ‘Since \\((-1)^2 = 1^2\\), taking the square root of both sides gives \\(-1 = 1\\).’ What is the flaw?",
    "Taking the square root loses the sign — \\(x^2 = y^2\\) only implies \\(x = \\pm y\\), not \\(x = y\\)",
    ["The arithmetic is wrong: \\((-1)^2\\) is \\(-1\\), not \\(1\\), because a negative times a negative stays negative","You are never allowed to square both sides of an equation, because squaring is not a permitted step","There is no flaw - the proof is correct, because square rooting undoes squaring exactly"],
    "Squaring is not reversible on its own: both \\(1\\) and \\(-1\\) square to \\(1\\). The step treats the square root as if it restored the original number exactly.",{});}
]));
/* ============ Enrichment: converse and contrapositive (Nov 13, 2026) ============
   Built at Jason's direction from step 7 of the Pure Math bank
   scan's build order. No Unit 7 indicator names the converse or
   the contrapositive, so both entries are flagged enrichment at
   the foot of this file: they stay out of practice draws and
   composed papers unless a teacher deliberately includes them
   from Advanced tools. Every statement is generated from
   hypothesis and conclusion parts (h, c, and their negations nh,
   nc), so each derived form is built mechanically: the original
   is h then c, the converse swaps the parts, the inverse negates
   both parts without swapping, and the contrapositive negates
   both parts and swaps them. Truth values in the second entry
   come from template families whose truth and converse truth are
   known by construction: definitions, which hold both ways, and
   one-way properties, each carrying its standard counterexample. */
var U7_FORMS=[
  {h:"a triangle is equilateral",c:"it is equiangular",nh:"a triangle is not equilateral",nc:"it is not equiangular"},
  {h:"a quadrilateral is a square",c:"it is a rectangle",nh:"a quadrilateral is not a square",nc:"it is not a rectangle"},
  {h:"a whole number is divisible by 6",c:"it is divisible by 3",nh:"a whole number is not divisible by 6",nc:"it is not divisible by 3"},
  {h:"two lines are parallel",c:"the alternate interior angles formed by a transversal are equal",nh:"two lines are not parallel",nc:"the alternate interior angles formed by a transversal are not equal"},
  {h:"an angle is a right angle",c:"it measures 90 degrees",nh:"an angle is not a right angle",nc:"it does not measure 90 degrees"},
  {h:"a point is the midpoint of a segment",c:"it divides the segment into two equal parts",nh:"a point is not the midpoint of a segment",nc:"it does not divide the segment into two equal parts"},
  {h:"a line through the centre of a circle is perpendicular to a chord",c:"it bisects the chord",nh:"a line through the centre of a circle is not perpendicular to a chord",nc:"it does not bisect the chord"},
  {h:"two angles are vertical angles",c:"they have the same measure",nh:"two angles are not vertical angles",nc:"they do not have the same measure"},
  {h:"a library book is returned late",c:"a fine is charged",nh:"a library book is not returned late",nc:"no fine is charged"}
];
function u7Stmt(h,c){return "If "+h+", then "+c+".";}
E("u7-converse-contrapositive",7,["2.3"],2,"gen",function(){
  var t=pick(U7_FORMS);
  var orig=u7Stmt(t.h,t.c),conv=u7Stmt(t.c,t.h),inv=u7Stmt(t.nh,t.nc),contra=u7Stmt(t.nc,t.nh);
  var ask=pick(["converse","contrapositive"]);
  var key=ask==="converse"?conv:contra;
  var distract=[orig,inv,ask==="converse"?contra:conv];
  var sol=ask==="converse"
    ? "The converse swaps the hypothesis and the conclusion, leaving both statements positive: ‘"+conv+"’ The inverse negates both parts without swapping them, and the contrapositive negates both parts and swaps them, so neither of those is the converse."
    : "The contrapositive negates both parts and swaps them: ‘"+contra+"’ The converse swaps the parts without negating them, and the inverse negates both parts without swapping them, so neither of those is the contrapositive.";
  return mcq("Consider the statement ‘"+orig+"’ Which statement is the "+ask+" of this statement?",key,distract,sol,{h:t.h,c:t.c,nh:t.nh,nc:t.nc,ask:ask,shape:ask});
});
var U7_FALSE_CONVERSE=[
  {h:"a quadrilateral is a square",c:"it is a rectangle",nh:"a quadrilateral is not a square",nc:"it is not a rectangle",counter:"a rectangle measuring 3 units by 5 units is a rectangle, but it is not a square"},
  {h:"a whole number is divisible by 6",c:"it is divisible by 3",nh:"a whole number is not divisible by 6",nc:"it is not divisible by 3",counter:"9 is divisible by 3, but 9 is not divisible by 6"},
  {h:"a whole number is divisible by 4",c:"it is even",nh:"a whole number is not divisible by 4",nc:"it is not even",counter:"6 is even, but 6 is not divisible by 4"},
  {h:"a whole number greater than 2 is prime",c:"it is odd",nh:"a whole number greater than 2 is not prime",nc:"it is not odd",counter:"9 is odd, but 9 is not prime"},
  {h:"a student is on the school hockey team",c:"the student attends this school",nh:"a student is not on the school hockey team",nc:"the student does not attend this school",counter:"Alex attends this school but is not on the hockey team"}
];
var U7_TRUE_CONVERSE=[
  {h:"a triangle is equilateral",c:"it is equiangular",nh:"a triangle is not equilateral",nc:"it is not equiangular",why:"the statement is a definition in both directions: a triangle with all sides equal has all angles equal, and a triangle with all angles equal has all sides equal"},
  {h:"an angle is a right angle",c:"it measures 90 degrees",nh:"an angle is not a right angle",nc:"it does not measure 90 degrees",why:"that is the definition of a right angle: an angle measuring 90 degrees is a right angle, and every right angle measures 90 degrees"},
  {h:"a point is the midpoint of a segment",c:"it divides the segment into two equal parts",nh:"a point is not the midpoint of a segment",nc:"it does not divide the segment into two equal parts",why:"that is the definition of a midpoint: a point on a segment that divides it into two equal parts is its midpoint, and the midpoint always divides it that way"},
  {h:"a whole number is even",c:"it is divisible by 2",nh:"a whole number is not even",nc:"it is not divisible by 2",why:"that is the definition of an even number: the whole numbers divisible by 2 are exactly the even numbers, with nothing left over on either side"}
];
E("u7-converse-truth",7,["2.4","2.3"],2,"gen",function(){
  var arm=pick(["falseConverse","trueConverse","equivalence"]);
  if(arm==="equivalence"){
    var t=pick(U7_FORMS);
    var givenTrue=Math.random()<0.5;
    var orig=u7Stmt(t.h,t.c),contra=u7Stmt(t.nc,t.nh);
    var gv=givenTrue?"true":"false",opp=givenTrue?"false":"true";
    return mcq("The statement ‘"+orig+"’ is "+gv+". What must be true about its contrapositive, ‘"+contra+"’?",
      "It must also be "+gv+". A statement and its contrapositive always have the same truth value: they stand or fall together.",
      ["It must be "+opp+". Negating both parts of a statement reverses its truth value, so the contrapositive always differs from the original statement.",
       "It may be true or false. Like the converse, the contrapositive has to be checked on its own before anything can be concluded about it.",
       "Nothing follows about it, because the contrapositive is just the converse with negatives added, and only the converse is tied to the original."],
      "A statement is logically equivalent to its contrapositive: whenever one is "+gv+", the other is "+gv+" too. That is exactly what sets the contrapositive apart from the converse and the inverse, which can differ in truth from the original statement.",
      {arm:arm,h:t.h,c:t.c,nh:t.nh,nc:t.nc,given:gv});
  }
  var fam=arm==="falseConverse"?U7_FALSE_CONVERSE:U7_TRUE_CONVERSE;
  var t=pick(fam);
  var orig=u7Stmt(t.h,t.c),conv=u7Stmt(t.c,t.h);
  if(arm==="falseConverse"){
    return mcq("The statement ‘"+orig+"’ is true. Its converse is ‘"+conv+"’ Is the converse true?",
      "No. The converse is false: "+t.counter+".",
      ["Yes. The converse of a true statement is always true, because swapping the hypothesis and the conclusion cannot change whether a statement holds.",
       "Yes. The hypothesis and the conclusion of a true statement can be swapped freely, since each one implies the other whenever the original statement is true.",
       "It cannot be decided. A converse always has to be checked separately, and nothing in this question settles whether it is true or false."],
      "The original statement being true says nothing on its own about the converse. Here the converse fails outright: "+t.counter+". One counterexample is enough to show a converse is false. Notice the contrast with the contrapositive, which always shares the original statement's truth value.",
      {arm:arm,h:t.h,c:t.c,nh:t.nh,nc:t.nc,converseTrue:false,counter:t.counter});
  }
  return mcq("The statement ‘"+orig+"’ is true. Its converse is ‘"+conv+"’ Is the converse true?",
    "Yes. The converse is also true: "+t.why+".",
    ["No. A converse is never guaranteed to be true, so this converse must be false as well, whatever the statement happens to say.",
     "No. The converse is false: a statement and its converse can both be true only for a definition, and this statement is not a definition.",
     "It cannot be decided. A converse always has to be checked separately, and nothing in this question settles whether it is true or false."],
    "A converse is never guaranteed, but it can still be true, and here it is: "+t.why+". The converse has to be checked on its own merits, and this one passes the check.",
    {arm:arm,h:t.h,c:t.c,nh:t.nh,nc:t.nc,converseTrue:true,why:t.why});
});
/* Enrichment flags (Nov 13, 2026): converse and contrapositive
   work is beyond the named Unit 7 indicators, so these two
   entries are enrichment. The flag is a property on the entry,
   set here in the bank module the way the postMid flags are set
   in bank-fix.js; assembly carries it into banks/math-2201.js
   verbatim, and the shell keeps flagged entries out of practice
   draws and composed papers unless a teacher deliberately
   includes them from Advanced tools. */
BANK.forEach(function(e){if(e.id==="u7-converse-contrapositive"||e.id==="u7-converse-truth")e.enrich=true;});

/* ============ Prior knowledge tranche (November 15, 2026) ============
   Cluster 7 (Reasoning and proof prerequisites): three borrowed
   pattern entries and six authored proof-readiness items.
   Provenance (host id: source, verified by draw sweep):
   - u7-pk-pattern-word: copied from math-9 u6-pattern-word-total, indicator 7.1.
   - u7-pk-pattern-figure: copied from math-9 u6-pattern-figure-expr, indicator 7.1.
   - u7-pk-table-equation: copied from math-9 u6-table-equation, indicator 7.4.
   - u7-pk-conjecture: authored for the Math 2201 PK tranche, placement unevidenced.
   - u7-pk-inductive-limit: authored for the Math 2201 PK tranche, placement unevidenced.
   - u7-pk-counterexample: authored for the Math 2201 PK tranche, placement unevidenced.
   - u7-pk-valid-chain: authored for the Math 2201 PK tranche, placement unevidenced.
   - u7-pk-proof-error: authored for the Math 2201 PK tranche, placement unevidenced.
   - u7-pk-angle-justify: authored for the Math 2201 PK tranche, placement unevidenced.
   The authored six are written to the prior knowledge map's skill
   statements for this cluster: no indicator in Math 1201 or Math 9
   on file names conjecture, counterexample or proof readiness, so
   there is no feeder placement to borrow against and none is
   claimed. The two enrichment entries earlier in this file are not
   prior knowledge and are untouched. Indicator tags are support
   tags, not assessed targets: assessed targets are in pkSrc, the
   full dependent list in pkFor. */
E("u7-pk-pattern-word", 7, ["2.1"], 1, "gen", function () {
  var S = ri(4, 48), r = ri(2, 9), N = ri(11, 30);
  var ctx = pick([
    "A savings jar starts with $" + S + ". Each week, $" + r + " is added to the jar. How much money, in dollars, is in the jar after " + N + " weeks?",
    "A tomato plant is " + S + " cm tall. It grows " + r + " cm each week. How tall, in centimetres, is the plant after " + N + " weeks?",
    "A reader has finished " + S + " pages of a novel. She reads " + r + " more pages each day. How many pages has she finished after " + N + " days?",
    "A water tank holds " + S + " litres. A hose adds " + r + " litres each hour. How many litres are in the tank after " + N + " hours?"
  ]);
  var ans = S + r * N;
  var sol = "Start with the opening amount, then add the step once for each stage: \\[ \\begin{aligned} \\text{total} &= " + S + " + " + fmt(r) + " \\times " + N + " \\\\ &= " + S + " + " + fmt(r * N) + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So the total after " + N + " stages is <b>" + fmt(ans) + "</b>.";
  return numq(ctx, ans, 0.01, sol, { mode: "pattern-word-total", S: S, r: r, N: N });
}, ["The total is the start amount plus the step, added once for each stage.", "First multiply the step by the number of stages."]);
E("u7-pk-pattern-figure", 7, ["2.1"], 2, "gen", function () {
  var item = pick(["tiles", "dots", "blocks", "counters"]);
  var m = ri(2, 6), b = ri(1, 8), att = 0;
  while (m === b && att < 40) { m = ri(2, 6); b = ri(1, 8); att++; }
  if (m === b) { m = 3; b = 2; }
  var counts = [b + m, b + 2 * m, b + 3 * m];
  var corr = "\\(" + u6lin(m, b, "n") + "\\)";
  var ds = [
    { t: "\\(" + u6lin(b, m, "n") + "\\)", fb: "That swaps the start value and the step. The count grows by " + fmt(m) + " each stage, so " + fmt(m) + " multiplies n." },
    { t: "\\(" + u6lin(m, -b, "n") + "\\)", fb: "That subtracts the start value. The start value is added, because Stage 1 is already more than one step." },
    { t: "\\(" + fmt(m + b) + "n\\)", fb: "That folds the start value into the step. The start value is added once, not once per stage." }
  ];
  var sol = "The counts grow by the same amount each stage: \\[ \\begin{aligned} \\text{step} &= " + counts[1] + " - " + counts[0] + " = " + fmt(m) + " \\\\ \\text{start} &= " + counts[0] + " - " + fmt(m) + " = " + fmt(b) + " \\end{aligned} \\] So the number of " + item + " at Stage \\(n\\) is <b>" + corr + "</b>.";
  var q = mcq("The diagram shows the first three stages of a pattern made with " + item + ". Which expression gives the number of " + item + " at Stage \\(n\\)?",
    { t: corr, fb: "Correct. The start value is " + fmt(b) + " and each new stage adds " + fmt(m) + "." }, ds, sol,
    { mode: "pattern-figure-expr", m: m, b: b, item: item });
  q.figure = u6stageFig(counts, item);
  return q;
}, ["Find how much the count grows from one stage to the next; that growth is the step.", "Work backwards from Stage 1 by subtracting one step to get the start value."]);
E("u7-pk-table-equation", 7, ["2.1"], 2, "gen", function () {
  var S = ri(1, 12), P = ri(2, 7), att = 0;
  while (S === P && att < 40) { S = ri(1, 12); P = ri(2, 7); att++; }
  if (S === P) { S = 4; P = 3; }
  var x0 = pick([0, 0, 1]);
  var xs = [], ys = [];
  for (var k = 0; k < 5; k++) { xs.push(x0 + k); ys.push(S + P * (x0 + k)); }
  var corr = "\\(y = " + u6lin(P, S, "x") + "\\)";
  var startNote = x0 === 0
    ? "When \\(x = 0\\), \\(y = " + S + "\\), so the start value is " + S + "."
    : "Extending the pattern back one step, when \\(x = 0\\), \\(y = " + ys[0] + " - " + P + " = " + S + "\\), so the start value is " + S + ".";
  var sol = "The \\(y\\) values rise by the same amount each time \\(x\\) grows by 1: \\[ \\begin{aligned} \\text{step} &= " + ys[1] + " - " + ys[0] + " = " + fmt(P) + " \\end{aligned} \\] " + startNote + " So the equation is <b>" + corr + "</b>.";
  var prompt = "A table of values for a linear relation is shown.<br>x: " + xs.join(", ") + "<br>y: " + ys.join(", ") + "<br>Which equation fits the table?";
  return mcq(prompt,
    { t: corr, fb: "Correct. The step is " + fmt(P) + " and the start value is " + fmt(S) + "." },
    [
      { t: "\\(y = " + u6lin(S, P, "x") + "\\)", fb: "That swaps the start value and the step. Check it at the first table value." },
      { t: "\\(y = " + u6lin(P, -S, "x") + "\\)", fb: "That subtracts the start value. The y values are larger than the step alone, so the start is added." },
      { t: "\\(y = " + u6lin(P, S + P, "x") + "\\)", fb: "The step is right, but the start value is too big. Use the y value when x is 0." }
    ], sol, { mode: "table-equation", S: S, P: P, x0: x0 });
}, ["Find the step first: how much does y change when x grows by 1?", "The start value is the y value when x is 0; extend the pattern back if the table starts later."]);
E("u7-pk-conjecture", 7, ["2.1"], 1, "var", varset([
  function () {
    return mcq("A student adds odd numbers in order and records the results: 1 = 1; 1 + 3 = 4; 1 + 3 + 5 = 9; 1 + 3 + 5 + 7 = 16. Which conjecture fits every case shown?",
      "The sum of the first few odd numbers is always a square number",
      ["The sum of the first few odd numbers is always an even number",
       "The sum grows by exactly 2 each time another odd number is added",
       "The sum of the first few odd numbers is always twice the count of terms"],
      "Check each option against all four cases. The sums 1, 4, 9 and 16 are all square numbers, so the first conjecture fits every case. The first sum, 1, is odd, the growth from 1 to 4 is 3 rather than 2, and three terms give 9 rather than 6. The conjecture that fits every case is <b>the sum is always a square number</b>.",
      { mode: "pk-conjecture-odds" });
  },
  function () {
    return mcq("A student multiplies pairs of consecutive whole numbers: 2 x 3 = 6; 4 x 5 = 20; 6 x 7 = 42; 8 x 9 = 72. Which conjecture fits every case shown?",
      "The product of two consecutive whole numbers is always even",
      ["The product of two consecutive whole numbers is always a multiple of 3",
       "The product of two consecutive whole numbers is always a multiple of 4",
       "The product of two consecutive whole numbers is odd"],
      "Check each option against all four cases. The products 6, 20, 42 and 72 are all even, so the first conjecture fits every case. But 20 is not a multiple of 3, 6 is not a multiple of 4, and every product shown is even rather than odd. The conjecture that fits every case is <b>the product is always even</b>.",
      { mode: "pk-conjecture-consec" });
  },
  function () {
    return mcq("A student measures the angles of three different triangles: 60, 60 and 60 degrees; 90, 45 and 45 degrees; 110, 35 and 35 degrees. Which conjecture fits every case shown?",
      "The three angles of a triangle always add to 180 degrees",
      ["The three angles of a triangle always add to 360 degrees",
       "Every triangle always has at least one right angle in it",
       "The largest angle of a triangle is always more than 90 degrees"],
      "Check each option against all three cases. Each set adds to 180 degrees: 60 + 60 + 60, 90 + 45 + 45 and 110 + 35 + 35. The first triangle has no right angle and its largest angle is only 60 degrees, so those two conjectures fail. The conjecture that fits every case is <b>the angles add to 180 degrees</b>.",
      { mode: "pk-conjecture-triangles" });
  },
  function () {
    return mcq("A student adds the digits of multiples of 3: 12 gives 3; 24 gives 6; 39 gives 12; 105 gives 6. Which conjecture fits every case shown?",
      "The digits of a multiple of 3 always add to a multiple of 3",
      ["The digits of a multiple of 3 always add to exactly 3 each time",
       "Every multiple of 3 shown here is an even number as well",
       "The digits of a multiple of 3 always add to an even number"],
      "Check each option against all four cases. The digit sums 3, 6, 12 and 6 are all multiples of 3, so the first conjecture fits every case. But 24 has digit sum 6 rather than 3, 39 is odd, and 12 has the odd digit sum 3. The conjecture that fits every case is <b>the digits add to a multiple of 3</b>.",
      { mode: "pk-conjecture-digits" });
  }
]));
E("u7-pk-valid-chain", 7, ["2.3"], 2, "var", varset([
  function () {
    return mcq("Read the chain of statements. If a number is divisible by 6, then it is divisible by 3. If a number is divisible by 3, then the sum of its digits is divisible by 3. The number 42 is divisible by 6. Which conclusion must follow?",
      "The sum of the digits of 42 is divisible by 3",
      ["Any number with that digit sum is divisible by 6",
       "The number 42 is also divisible by 9",
       "If 42 were not divisible by 6, its digit sum would fail too"],
      "Follow the chain forward: 42 is divisible by 6, so it is divisible by 3, so the sum of its digits is divisible by 3 (and indeed 4 + 2 = 6). The other options reverse the chain or add a claim the chain never makes, and neither move is allowed. The conclusion that must follow is <b>the sum of the digits of 42 is divisible by 3</b>.",
      { mode: "pk-chain-digits" });
  },
  function () {
    return mcq("Read the chain of statements. If a student is on the curling team, then she practises on Wednesdays. If a student practises on Wednesdays, then she stays after school. Emma is on the curling team. Which conclusion must follow?",
      "Emma stays after school on Wednesdays",
      ["Every student who stays after school is on the curling team",
       "Emma is on the team because she stays after school",
       "Emma stays after school daily"],
      "Follow the chain forward: Emma is on the curling team, so she practises on Wednesdays, so she stays after school. The other options reverse the chain or add a claim the chain never makes, and neither move is allowed. The conclusion that must follow is <b>Emma stays after school on Wednesdays</b>.",
      { mode: "pk-chain-curling" });
  },
  function () {
    return mcq("Read the chain of statements. If a triangle is equilateral, then all three of its angles measure 60 degrees. If all three angles of a triangle measure 60 degrees, then the triangle is equiangular. Triangle T is equilateral. Which conclusion must follow?",
      "Triangle T is equiangular",
      ["Every equiangular triangle is equilateral by the chain",
       "A non-equilateral triangle has no 60 degree angles",
       "Triangle T is isosceles"],
      "Follow the chain forward: Triangle T is equilateral, so all its angles measure 60 degrees, so it is equiangular. The other options reverse the chain or add a claim the chain never makes, and neither move is allowed. The conclusion that must follow is <b>Triangle T is equiangular</b>.",
      { mode: "pk-chain-triangle" });
  },
  function () {
    return mcq("Read the chain of statements. If it rains on game day, then the field is wet. If the field is wet, then the game is moved indoors. It rained on game day. Which conclusion must follow?",
      "The game is moved indoors",
      ["If the game is moved indoors, then it rained on game day",
       "If it does not rain, the game stays outdoors",
       "The field stays dry"],
      "Follow the chain forward: it rained, so the field is wet, so the game is moved indoors. The other options reverse the chain or contradict what the chain gives, and neither move is allowed. The conclusion that must follow is <b>the game is moved indoors</b>.",
      { mode: "pk-chain-rain" });
  }
]));
E("u7-pk-proof-error", 7, ["2.8"], 2, "var", varset([
  function () {
    return mcq("A student argues: Claim: every even number is divisible by 4. Step 1: The first even numbers are 2, 4, 6, 8, 10, 12. Step 2: Among these, 4, 8 and 12 are divisible by 4. Step 3: The even numbers beyond these follow the same pattern. Step 4: So every even number is divisible by 4. Which step does not follow?",
      "Step 3: the numbers never checked are simply assumed to follow the pattern, with no reason given for them",
      ["Step 1: the list of even numbers is wrong, because 2 is not an even number and should not be listed there",
       "Step 2: the multiples listed are wrong, because 8 is not divisible by 4 and should not be counted there",
       "Step 4: the conclusion is too strong, because a claim about all numbers can never be made from any steps"],
      "Steps 1 and 2 are correct as far as they go, and Step 4 only repeats the claim. The gap is Step 3: the unchecked numbers (starting with 2, 6 and 10, which are not divisible by 4) are waved through by assuming the pattern continues. <b>Step 3 is the step that does not follow.</b>",
      { mode: "pk-error-pattern" });
  },
  function () {
    return mcq("A student argues: Claim: a quadrilateral with one pair of parallel sides has both pairs parallel. Step 1: A trapezoid has one pair of parallel sides. Step 2: A parallelogram has both pairs of sides parallel. Step 3: A trapezoid is a kind of parallelogram. Step 4: So a trapezoid has both pairs of sides parallel. Which step does not follow?",
      "Step 3: a trapezoid is not a kind of parallelogram, and this is stated as if it were a known fact",
      ["Step 1: a trapezoid does not have a pair of parallel sides, so the argument starts falsely",
       "Step 2: a parallelogram does not have both pairs of sides parallel, so the fact used there is false",
       "Step 4: the conclusion is too strong, because a claim about all shapes can never be made from steps"],
      "Steps 1 and 2 state true facts, and Step 4 only draws the conclusion the steps point to. The gap is Step 3: a trapezoid is not a kind of parallelogram, so the bridge between the two facts was never earned. <b>Step 3 is the step that does not follow.</b>",
      { mode: "pk-error-trapezoid" });
  },
  function () {
    return mcq("A student argues: Claim: if x^2 = 36, then x = 6 is the only solution. Step 1: Squaring 6 gives 36. Step 2: Taking the square root of both sides of x^2 = 36 gives x = 6. Step 3: So x = 6 is the only solution. Which step does not follow?",
      "Step 2: the square root step drops the negative solution, since (-6)^2 = 36 as well as 6^2",
      ["Step 1: the arithmetic is wrong, because squaring 6 gives 12, not 36",
       "Step 3: the conclusion is too strong, because an equation can never have a single solution at all",
       "Step 2: square roots cannot be taken in an equation, so the step uses an illegal move in algebra"],
      "Step 1 is correct, and taking square roots is a legal move. The gap is inside Step 2: x^2 = 36 has two solutions, 6 and -6, and the step keeps only one of them without any reason. <b>Step 2 is the step that does not follow.</b>",
      { mode: "pk-error-sqrt" });
  }
]));
E("u7-pk-angle-justify", 7, ["2.3"], 2, "gen", function () {
  var mode = ri(1, 2);
  if (mode === 1) {
    var A = ri(30, 80), s = ri(100, 150), B = 180 - s, C = 180 - A - B, tries = 0;
    while (C < 15 && tries < 60) { A = ri(30, 80); s = ri(100, 150); B = 180 - s; C = 180 - A - B; tries++; }
    return numq("In triangle ABC, angle A measures " + A + " degrees. The angle adjacent to angle B, on a straight line with it, measures " + s + " degrees. What is the measure of angle C, in degrees?",
      C, 0.011,
      "Two facts do the work, and both are named here. First, angles on a straight line are supplementary, so angle B = 180 - " + s + " = " + B + " degrees. Second, the angles of a triangle add to 180 degrees, so angle C = 180 - " + A + " - " + B + " = <b>" + C + " degrees</b>.",
      { mode: "pk-angle-justify-tri", A: A, B: B });
  }
  var p = ri(25, 75), q = ri(25, 75), tries2 = 0;
  while (p + q > 150 && tries2 < 60) { p = ri(25, 75); q = ri(25, 75); tries2++; }
  var third = 180 - p - q, supp = 180 - third;
  return numq("Two angles of a triangle measure " + p + " degrees and " + q + " degrees. What is the measure of the angle adjacent to the third angle, on a straight line with it, in degrees?",
    supp, 0.011,
    "Two facts do the work, and both are named here. First, the angles of a triangle add to 180 degrees, so the third angle is 180 - " + p + " - " + q + " = " + third + " degrees. Second, angles on a straight line are supplementary, so the adjacent angle is 180 - " + third + " = <b>" + supp + " degrees</b>.",
    { mode: "pk-angle-justify-supp", p: p, q: q });
});
E("u7-pk-inductive-limit", 7, ["2.2"], 2, "var", varset([
  function () {
    return mcq("A student tests the claim that n^2 + n + 41 is prime for every whole number n. The claim holds for n = 1, 2, 3, and so on up to n = 10. Which statement best explains why the claim is still not proven?",
      "A pattern in checked cases can fail at a case not yet checked, so one untested value could still give a composite number",
      ["The claim is proven, because ten cases in a row is enough checking to settle any claim about numbers of this kind",
       "The claim must be false, because no formula can produce that many prime numbers in a row without failing somewhere along the way",
       "Checking every case up to n = 100 would settle the claim completely for every possible value of n that exists"],
      "Checking cases, however many, tests only those cases. The values from 1 to 10 all work, but the claim is about every whole number, and a single untested value that gives a composite number would break it. That is why <b>checked cases alone can never settle a claim about all cases</b>.",
      { mode: "pk-inductive-prime" });
  },
  function () {
    return mcq("The first five terms of a sequence are 2, 4, 8, 16, 32. A student claims the next term must be 64. Which statement best explains why the claim is not certain?",
      "A different rule can fit the same five terms and give a different next term, because shown terms never force one single rule",
      ["The claim is certain, because doubling is the only pattern that can produce the five terms shown in the sequence, so no other continuation is possible",
       "The next term is 64 only when the first term of the sequence happens to be exactly the number 2, as it is here",
       "Sequences can never be predicted at all, even when a rule for the sequence is stated in the question itself"],
      "The five terms fit the doubling rule, but they also fit other rules that agree on these terms and differ later. Until a rule is given, the terms alone cannot force the next one. That is why <b>the claim is a reasonable guess, not a certainty</b>.",
      { mode: "pk-inductive-sequence" });
  },
  function () {
    return mcq("Maya draws 20 different triangles and finds that the angles of each one add to 180 degrees. Which statement best explains why this does not, by itself, prove the angle sum for every triangle?",
      "Triangles she has not drawn might behave differently, because examples can support a claim but cannot cover every possible case",
      ["Twenty triangles is too few, because a proof needs at least one hundred agreeing examples before it can count as settled for every triangle",
       "The claim is proven once twenty different cases all agree with it, so nothing further is needed to settle it at all",
       "Drawings are useless in geometry, so the twenty checks tell her nothing about triangles in general or in particular"],
      "Each drawn triangle is one case. Twenty agreeing cases make the claim plausible, but the claim covers every triangle, including ones never drawn. A proof has to cover all cases at once, which is why <b>examples alone cannot settle a claim about every triangle</b>.",
      { mode: "pk-inductive-triangles" });
  }
]));
E("u7-pk-counterexample", 7, ["2.4"], 2, "var", varset([
  function () {
    var ds = shuffle([7, 11, 19, 23, 29]).slice(0, 3).map(function (p) { return "" + p; });
    return mcq("Consider the claim: every prime number is odd. Which value is a counterexample to this claim?",
      "2", ds,
      "A counterexample must satisfy the claim's condition and break its conclusion. The number 2 is prime, so it satisfies the condition, but it is even, so it breaks the conclusion. The other values are odd primes, which agree with the claim instead of breaking it. The counterexample is <b>2</b>.",
      { mode: "pk-counter-prime" });
  },
  function () {
    var k = pick([9, 15, 21, 27, 33, 39, 45]);
    var ds2 = shuffle([12, 18, 24, 30, 36, 42, 48]).slice(0, 3).map(function (p) { return "" + p; });
    return mcq("Consider the claim: every number divisible by 3 is also divisible by 6. Which value is a counterexample to this claim?",
      "" + k, ds2,
      "A counterexample must satisfy the claim's condition and break its conclusion. The number " + k + " is divisible by 3, so it satisfies the condition, but it is not divisible by 6, so it breaks the conclusion. The other values are divisible by both 3 and 6, so they agree with the claim. The counterexample is <b>" + k + "</b>.",
      { mode: "pk-counter-divisible", k: k });
  },
  function () {
    var fp = pick([["1/2", "1/4"], ["1/3", "1/9"], ["2/3", "4/9"], ["1/4", "1/16"], ["3/4", "9/16"]]);
    var ds3 = shuffle(["2", "3", "5", "10"]).slice(0, 3);
    return mcq("Consider the claim: the square of a number is always greater than the number itself. Which value is a counterexample to this claim?",
      fp[0], ds3,
      "A counterexample must satisfy the claim's condition and break its conclusion. Squaring " + fp[0] + " gives " + fp[1] + ", which is less than " + fp[0] + ", so " + fp[0] + " breaks the claim. Squaring 2, 3, 5 or 10 gives a larger number, so those values agree with the claim. The counterexample is <b>" + fp[0] + "</b>.",
      { mode: "pk-counter-square", f: fp[0] });
  },
  function () {
    return mcq("Consider the claim: every four-sided figure has all four sides equal. Which figure is a counterexample to this claim?",
      "A rectangle 3 cm by 5 cm",
      ["A square with side length 4 cm",
       "A rhombus with side length 6 cm",
       "An equilateral triangle of side 5 cm"],
      "A counterexample must satisfy the claim's condition and break its conclusion. A rectangle 3 cm by 5 cm has four sides, so it satisfies the condition, but its sides are not all equal, so it breaks the conclusion. A square and a rhombus have all sides equal, and a triangle does not have four sides at all. The counterexample is <b>a rectangle 3 cm by 5 cm</b>.",
      { mode: "pk-counter-quad" });
  }
]));
/* ============ Class A completion build (November 22, 2026) ============
   New entries for indicator 2.9: solving contextual problems that
   involve inductive or deductive reasoning. Manifest lines for these
   entries are at the top of this file with the other manifests. */
E("u7-tables-guests",7,["2.9"],2,"gen",function(){
  var mode=ri(0,2);
  if(mode===0){
    var P=pick([18,22,26,30,34,38,42,46,50,54,58]);
    var t=(P-2)/4;
    return numq("A rectangular banquet table seats 6 people: two along each long side and one at each end. Tables are pushed together end to end in a single row, so each added table seats 4 more people. How many tables are needed to seat "+P+" people?",
      t,0.011,
      "Look at the pattern: 1 table seats \\(6\\), 2 tables seat \\(10\\), 3 tables seat \\(14\\). Each added table adds \\(4\\) seats, so \\(t\\) tables seat \\(4t + 2\\) people. Set this equal to the number of people and solve: \\[ \\begin{aligned} 4t + 2 &= "+P+" \\\\ 4t &= "+(P-2)+" \\\\ t &= "+t+" \\end{aligned} \\] The number of tables needed is <b>"+t+"</b>.",
      {mode:mode,shape:["tables and guests","savings total","fence posts"][mode],P:P,t:t});
  }
  if(mode===1){
    var a=ri(3,10),d=ri(1,4),n=ri(8,20);
    if(n%2===1)n=n+1;
    var S=n*(2*a+(n-1)*d)/2;
    var last=a+(n-1)*d;
    return numq("Alex is saving for a trip. In week 1, Alex puts $"+a+" in a jar. Each week after that, Alex puts in $"+d+" more than the week before. How much money is in the jar after "+n+" weeks, in dollars?",
      S,0.011,
      "The weekly amounts form a pattern: \\("+a+", "+(a+d)+", "+(a+2*d)+", \\ldots\\) In week \\("+n+"\\), the amount is \\("+a+" + "+(n-1)+" \\times "+d+" = "+last+"\\) dollars. Pair the first and last weeks, the second and second-last, and so on: each pair sums to \\("+a+" + "+last+" = "+(a+last)+"\\), and there are \\("+n+" \\div 2 = "+(n/2)+"\\) pairs. \\[ \\begin{aligned} \\text{total} &= "+(n/2)+" \\times "+(a+last)+" \\\\ &= "+S+" \\end{aligned} \\] The amount in the jar is <b>$"+S+"</b>.",
      {mode:mode,shape:["tables and guests","savings total","fence posts"][mode],a:a,d:d,n:n,S:S});
  }
  var L=pick([20,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80]);
  var posts=L/2+1;
  return numq("A straight fence is built from sections that are each 2 m long. Each section needs one post at its end, and one extra post is placed at the very start of the fence. How many posts are needed for a fence "+L+" m long?",
    posts,0.011,
    "Count the sections first: \\("+L+" \\div 2 = "+(L/2)+"\\) sections. The pattern is one post per section, plus the extra post at the start: \\[ \\begin{aligned} \\text{posts} &= "+(L/2)+" + 1 \\\\ &= "+posts+" \\end{aligned} \\] The number of posts needed is <b>"+posts+"</b>.",
    {mode:mode,shape:["tables and guests","savings total","fence posts"][mode],L:L,posts:posts});
});
E("u7-logic-var",7,["2.9"],2,"var",varset([
  function(){return mcq("Four runners, Priya, Marco, June and Theo, finish a race with no ties. Marco finished ahead of June. Theo finished last. Priya finished immediately ahead of Marco. Who finished second?",
    "Marco finished second",
    ["Priya finished second","June finished second","Theo finished second"],
    "Theo is fourth. Priya finished immediately ahead of Marco, and Marco finished ahead of June, so the first three places are forced in the order Priya, Marco, June. Reading off the order, <b>Marco finished second</b>.",{});},
  function(){return mcq("Five books stand in a row on a shelf: a novel, a dictionary, an atlas, a cookbook and a biography. The dictionary is at the far left. The biography is at the far right. The atlas is immediately to the right of the novel. The cookbook is between the novel and the biography. Which book is in the middle, in the third position?",
    "The atlas is in the middle",
    ["The novel is in the middle","The cookbook is in the middle","The dictionary is in the middle"],
    "The dictionary is first and the biography is fifth. The novel and atlas sit side by side, with the atlas on the right, in either positions 2 and 3 or positions 3 and 4. If they were in positions 3 and 4, the cookbook would have to sit between the novel (position 3) and the biography (position 5), which is position 4, but the atlas is there. So the novel is second, the atlas is third and the cookbook is fourth. <b>The atlas is in the middle</b>.",{});},
  function(){return mcq("A whole number is chosen. It is even. It is a multiple of 3. It is greater than 10 and less than 20. It is not a multiple of 4. Which number is it?",
    "The number is 18",
    ["The number is 12","The number is 14","The number is 16"],
    "An even multiple of 3 is a multiple of 6. Between 10 and 20, the multiples of 6 are 12 and 18. The number 12 is a multiple of 4, so the last clue rules it out. <b>The number is 18</b>.",{});},
  function(){return mcq("Four students, Rosa, Ken, Aya and Sam, each play a different instrument: piano, violin, drums or flute. Ken plays the drums. Sam plays the flute. Rosa does not play the piano. Which instrument does Aya play?",
    "Aya plays the piano",
    ["Aya plays the violin","Aya plays the drums","Aya plays the flute"],
    "Ken has the drums and Sam has the flute, so Rosa and Aya hold the piano and the violin between them. Rosa does not play the piano, so Rosa plays the violin, which leaves the piano for Aya. <b>Aya plays the piano</b>.",{});}
]));
E("u7-cycle-mc",7,["2.9"],2,"gen",function(){
  var mode=ri(0,2);
  if(mode===0){
    var pool=["blue","pink","gray","gold","teal","lime","navy","plum","rose","cyan"];
    var cols=[],pool2=pool.slice();
    for(var i=0;i<4;i++){cols.push(pool2.splice(ri(0,pool2.length-1),1)[0]);}
    var Lp=pick([4,5]);
    var pat=[];
    for(var j=0;j<Lp;j++){pat.push(pick(cols));}
    if(new Set(pat).size<3){pat[1]=cols[1];pat[2]=cols[2];}
    var n=ri(15,60);
    var ans=pat[(n-1)%Lp];
    var sol="The pattern of "+Lp+" colours repeats. Divide the tile number by the pattern length: \\("+n+" = "+Math.floor((n-1)/Lp)+" \\times "+Lp+" + "+(((n-1)%Lp)+1)+"\\), so tile \\("+n+"\\) is in position \\("+(((n-1)%Lp)+1)+"\\) of the pattern, the same position as tile \\("+(((n-1)%Lp)+1)+"\\) itself. That position is "+ans+". <b>Tile "+n+" is "+ans+"</b>.";
    return mcq("Tiles are laid in a repeating pattern of "+Lp+" colours: "+pat.join(", ")+", then the pattern starts again. What colour is tile "+n+"?",
      "Tile "+n+" is "+ans,
      cols.filter(function(c){return c!==ans;}).map(function(c){return "Tile "+n+" is "+c;}),
      sol,{mode:mode,n:n,ans:ans,pat:pat});
  }
  if(mode===1){
    var poolN=["Ana","Ben","Cam","Dan","Eli","Fay","Gus","Hal","Ivy","Jay","Kim","Lou","Max","Ned","Ora","Pam","Rob","Sue","Tom","Uma","Val","Wes","Zoe"];
    var cyc=[],pool3=poolN.slice();
    for(var i2=0;i2<4;i2++){cyc.push(pool3.splice(ri(0,pool3.length-1),1)[0]);}
    var day=ri(10,60);
    var who=cyc[(day-1)%4];
    var sol="The rota repeats every 4 days, starting with "+cyc[0]+" on day 1. Divide: \\("+day+" = "+Math.floor((day-1)/4)+" \\times 4 + "+(((day-1)%4)+1)+"\\), so day \\("+day+"\\) falls in position \\("+(((day-1)%4)+1)+"\\) of the cycle, the same position as day \\("+(((day-1)%4)+1)+"\\). That is "+who+". <b>On day "+day+", "+who+" is on duty</b>.";
    return mcq("Four lifeguards, "+cyc.join(", ")+", take turns on duty in that order, repeating the cycle. "+cyc[0]+" is on duty on day 1. Who is on duty on day "+day+"?",
      "On day "+day+", "+who+" is on duty",
      cyc.filter(function(c){return c!==who;}).map(function(c){return "On day "+day+", "+c+" is on duty";}),
      sol,{mode:mode,day:day,who:who,cyc:cyc});
  }
  var groups=["A","B","C","D"];
  var gi=ri(0,3);
  var round=ri(5,30);
  var st=((gi+(round-1))%6)+1;
  var others=[st-1,st+1,st+2].map(function(x){return ((x+5)%6)+1;});
  var sol="Each round, every group moves one station forward, wrapping from Station 6 back to Station 1. Group "+groups[gi]+" starts at Station "+(gi+1)+" in round 1 and moves on \\("+(round-1)+"\\) times: \\("+(gi+1)+" + "+(round-1)+" = "+(gi+round)+"\"). Counting in stations of 6, position \\("+(gi+round)+"\\) is Station "+st+" (subtract 6 each time the count passes Station 6). <b>Group "+groups[gi]+" is at Station "+st+"</b>.";
  return mcq("In gym class, four groups rotate through six stations in order: Station 1, Station 2, Station 3, Station 4, Station 5, Station 6, then back to Station 1. In round 1, Group A is at Station 1, Group B at Station 2, Group C at Station 3 and Group D at Station 4. Each round, every group moves to the next station. At which station is Group "+groups[gi]+" in round "+round+"?",
    "Group "+groups[gi]+" is at Station "+st,
    others.map(function(x){return "Group "+groups[gi]+" is at Station "+x;}),
    sol,{mode:mode,gi:gi,round:round,st:st});
});

/* ============ Class B build (November 22, 2026) ============
   New entries for indicators 2.5 and 2.6, authored CR-first on
   Jason's Class B ruling: the written form carries the production
   (write the proof), and the recognition form rides as the
   bimodal companion. Manifest lines for these entries are at the
   top of this file with the other manifests. */

/* --- 2.5: prove a conjecture, using deductive reasoning. The
   primary entry is a native written item: the student writes the
   proof and self-checks against the model proof and the marking
   points. --- */
E("u7-proof-write",7,["2.5"],3,"var",varset([
  function(){return textq("Conjecture: the sum of three consecutive whole numbers is always divisible by \\(3\\). Write a deductive proof of this conjecture. Use a variable for the first number so the proof covers every case.",
    ["Let the numbers be n, n + 1 and n + 2. Their sum is 3n + 3 = 3(n + 1), a multiple of 3, so the sum is divisible by 3"],
    "<b>Model answer:</b> Let the three consecutive whole numbers be \\(n\\), \\(n + 1\\) and \\(n + 2\\). Their sum is \\(n + (n + 1) + (n + 2) = 3n + 3\\). Factoring, \\(3n + 3 = 3(n + 1)\\), which is \\(3\\) times a whole number. So the sum is a multiple of \\(3\\), and therefore divisible by \\(3\\), for every starting number.<br><br><b>Marking points:</b> 1 mark for representing the three numbers as \\(n\\), \\(n + 1\\) and \\(n + 2\\). 1 mark for simplifying the sum to \\(3n + 3\\). 1 mark for factoring as \\(3(n + 1)\\) and concluding that the sum is divisible by \\(3\\) in every case.",
    {});},
  function(){return textq("Conjecture: the product of two consecutive whole numbers is always even. Write a deductive proof of this conjecture. Use a variable for the first number so the proof covers every case.",
    ["One of two consecutive whole numbers is even. If n is even the product n(n + 1) has the even factor n; if n is odd then n + 1 is even and the product has the even factor n + 1. Either way the product is a multiple of 2, so it is even"],
    "<b>Model answer:</b> Let the two consecutive whole numbers be \\(n\\) and \\(n + 1\\). Of two consecutive numbers, one is always even. If \\(n\\) is even, the product \\(n(n + 1)\\) has the even number \\(n\\) as a factor, so the product is a multiple of \\(2\\). If \\(n\\) is odd, then \\(n + 1\\) is even, and the product again has an even factor, so it is a multiple of \\(2\\). Either way, the product is even, for every starting number.<br><br><b>Marking points:</b> 1 mark for representing the numbers as \\(n\\) and \\(n + 1\\) and noting that one of them must be even. 1 mark for covering both cases (\\(n\\) even, and \\(n\\) odd so \\(n + 1\\) is even). 1 mark for concluding that the product always has an even factor, so it is a multiple of \\(2\\) and is even.",
    {});},
  function(){return textq("Conjecture: the sum of two consecutive odd numbers is always divisible by \\(4\\). Write a deductive proof of this conjecture. Use a variable so the proof covers every case.",
    ["Consecutive odd numbers can be written as 2a + 1 and 2a + 3. Their sum is 4a + 4 = 4(a + 1), a multiple of 4, so the sum is divisible by 4"],
    "<b>Model answer:</b> Write the two consecutive odd numbers as \\(2a + 1\\) and \\(2a + 3\\). Their sum is \\((2a + 1) + (2a + 3) = 4a + 4\\). Factoring, \\(4a + 4 = 4(a + 1)\\), which is \\(4\\) times a whole number. So the sum is a multiple of \\(4\\), and therefore divisible by \\(4\\), for every pair of consecutive odd numbers.<br><br><b>Marking points:</b> 1 mark for writing consecutive odd numbers as \\(2a + 1\\) and \\(2a + 3\\). 1 mark for simplifying the sum to \\(4a + 4\\). 1 mark for factoring as \\(4(a + 1)\\) and concluding divisibility by \\(4\\) in every case.",
    {});},
  function(){return textq("Conjecture: the square of an odd number is always odd. Write a deductive proof of this conjecture. Use a variable so the proof covers every case.",
    ["An odd number can be written as 2k + 1. Its square is 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1, one more than a multiple of 2, so the square is odd"],
    "<b>Model answer:</b> Write the odd number as \\(2k + 1\\). Squaring gives \\((2k + 1)^2 = 4k^2 + 4k + 1\\). The first two terms factor as \\(2(2k^2 + 2k)\\), a multiple of \\(2\\), so the square is \\(2(2k^2 + 2k) + 1\\): one more than a multiple of \\(2\\). A number one more than a multiple of \\(2\\) is odd, so the square of an odd number is always odd.<br><br><b>Marking points:</b> 1 mark for writing the odd number as \\(2k + 1\\). 1 mark for expanding the square to \\(4k^2 + 4k + 1\\). 1 mark for rewriting it as \\(2(2k^2 + 2k) + 1\\) and concluding that it is odd.",
    {});}
]));
/* --- 2.5 recognition companion: choose the valid proof. The
   written form of this bimodal entry is the same task answered
   in writing and self-checked against the worked solution. --- */
E("u7-proof-valid",7,["2.5"],3,"var",varset([
  function(){return mcq("Conjecture: the sum of five consecutive whole numbers is always divisible by \\(5\\). Which option is a valid deductive proof of this conjecture?",
    "Let the numbers be \\(n\\), \\(n + 1\\), \\(n + 2\\), \\(n + 3\\) and \\(n + 4\\). Their sum is \\(5n + 10 = 5(n + 2)\\), a multiple of \\(5\\), so the sum is divisible by \\(5\\) for every starting number",
    ["\\(1 + 2 + 3 + 4 + 5 = 15\\), \\(2 + 3 + 4 + 5 + 6 = 20\\), \\(3 + 4 + 5 + 6 + 7 = 25\\) and \\(10 + 11 + 12 + 13 + 14 = 60\\) - every sum tried is divisible by \\(5\\), so the claim holds for all cases",
     "Let the numbers be \\(n\\), \\(n + 1\\), \\(n + 2\\), \\(n + 3\\) and \\(n + 4\\). Their sum is \\(5n + 10 = 5n + 2\\), and since \\(5n\\) is a multiple of \\(5\\), the sum is divisible by \\(5\\) for every starting number",
     "A spreadsheet added five consecutive whole numbers for every starting number from \\(1\\) to \\(500\\), small runs and large runs alike, and every one of the \\(500\\) sums came out divisible by \\(5\\), with no exception found"],
    "Only the first option proves the claim for all cases at once: the variable \\(n\\) stands for every possible starting number, and the sum factors as \\(5(n + 2)\\). The two checking options are inductive, and the remaining option has an algebra error: \\(5n + 10\\) factors as \\(5(n + 2)\\), not \\(5n + 2\\). The valid proof is the one that ends with the sum written as <b>\\(5(n + 2)\\)</b>.",
    {});},
  function(){return mcq("Conjecture: the sum of an even number and an odd number is always odd. Which option is a valid deductive proof of this conjecture?",
    "Write the even number as \\(2a\\) and the odd number as \\(2b + 1\\). Their sum is \\(2a + 2b + 1 = 2(a + b) + 1\\), one more than a multiple of \\(2\\), so the sum is odd for every such pair",
    ["\\(2 + 3 = 5\\), \\(4 + 7 = 11\\), \\(10 + 15 = 25\\), \\(22 + 9 = 31\\) and \\(100 + 57 = 157\\) - in every case tried, an even number plus an odd number gives an odd number, so the claim holds in general",
     "Write the even number as \\(2a\\) and the odd number as \\(2b + 1\\). Their sum is \\(2ab + 1\\), and since \\(2ab\\) is a multiple of \\(2\\), adding \\(1\\) gives an odd number for every pair of values of \\(a\\) and \\(b\\)",
     "The claim sits in a standard family of results: odd plus odd is even, even plus even is even, so even plus odd must be odd to complete the pattern, and the pattern itself is the proof of the claim"],
    "The valid proof writes both numbers in general form and factors the sum as \\(2(a + b) + 1\\): one more than a multiple of \\(2\\), which is exactly what odd means. Adding examples, even many of them, is induction and cannot prove the claim. The option with \\(2ab + 1\\) has an algebra error: \\(2a + (2b + 1)\\) is \\(2a + 2b + 1\\), not \\(2ab + 1\\). The valid proof is the one giving the sum as <b>\\(2(a + b) + 1\\)</b>.",
    {});},
  function(){return mcq("Conjecture: the difference between two consecutive square numbers is always odd. Which option is a valid deductive proof of this conjecture?",
    "The consecutive squares are \\(n^2\\) and \\((n + 1)^2\\). Their difference is \\((n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1\\), one more than a multiple of \\(2\\), so the difference is odd for every value of \\(n\\)",
    ["\\(1, 4, 9, 16, 25\\): the differences are \\(3, 5, 7\\) and \\(9\\), and going further, \\(36 - 25 = 11\\) and \\(49 - 36 = 13\\) - every difference computed is odd, so the difference is odd in every case",
     "The consecutive squares are \\(n^2\\) and \\((n + 1)^2\\). Expanding, \\((n + 1)^2 = n^2 + 1\\), so the difference is \\(1\\), and since \\(1\\) is odd, the difference is odd for every value of \\(n\\) that can be chosen",
     "A calculator squared the whole numbers from \\(1\\) to \\(1{,}000\\) and subtracted each square from the next one, and every one of the differences it produced was odd, with no even difference appearing anywhere in the list"],
    "The valid proof expands \\((n + 1)^2\\) correctly as \\(n^2 + 2n + 1\\), so the difference simplifies to \\(2n + 1\\), one more than a multiple of \\(2\\). The option claiming \\((n + 1)^2 = n^2 + 1\\) drops the middle term, so its conclusion, although it lands on an odd number, is not proved. Lists and calculator sweeps are induction: they can support the conjecture but never settle it. The valid proof is the one ending with the difference as <b>\\(2n + 1\\)</b>.",
    {});}
]));
/* --- 2.5 recognition companion: order the steps of a proof, or
   complete its missing step. --- */
E("u7-proof-order",7,["2.5"],2,"var",varset([
  function(){return mcq("A proof shows that the sum of four consecutive whole numbers is always even. The four steps are shown here out of order.<br>Step W: Factor out \\(2\\): the sum is \\(2(2n + 3)\\).<br>Step X: Write the numbers as \\(n\\), \\(n + 1\\), \\(n + 2\\) and \\(n + 3\\).<br>Step Y: The sum is a multiple of \\(2\\), so it is even.<br>Step Z: Add the numbers: the sum is \\(4n + 6\\).<br>In which order do the steps make a valid proof?",
    "X, Z, W, Y",
    ["X, W, Z, Y","Z, X, W, Y","X, Z, Y, W"],
    "A proof has to build in order: first represent the numbers (X), then add them (Z), then factor (W), and only then conclude (Y). Factoring before adding, or concluding before factoring, breaks the chain: each step must follow from the ones before it. The valid order is <b>X, Z, W, Y</b>.",
    {});},
  function(){return mcq("A proof shows that the square of an even number is always divisible by \\(4\\).<br>Step 1: Write the even number as \\(2k\\).<br>Step 2: Square it: \\((2k)^2 = 4k^2\\).<br>Step 3: MISSING.<br>Step 4: So the square is divisible by \\(4\\), for every even number.<br>Which statement correctly completes Step 3?",
    "\\(4k^2 = 4(k^2)\\), and \\(k^2\\) is a whole number, so the square is \\(4\\) times a whole number",
    ["\\(4k^2\\) is even, and every even number is divisible by \\(4\\), so the square is divisible by \\(4\\) as required","\\(4k^2 = (4k)^2\\), and a square number is always divisible by \\(4\\) when its root is an even number","Step 3 is not needed: \\(4k^2\\) already shows the factor \\(4\\) at the front, so the proof can end at Step 2"],
    "Step 3 has to connect \\(4k^2\\) to the conclusion: writing it as \\(4(k^2)\\) shows the square is \\(4\\) times the whole number \\(k^2\\), which is what divisible by \\(4\\) means. The claim that every even number is divisible by \\(4\\) is false (\\(6\\) is even but not divisible by \\(4\\)) and \\((4k)^2\\) is \\(16k^2\\), not \\(4k^2\\). The completing step is <b>\\(4k^2 = 4(k^2)\\)</b>.",
    {});},
  function(){return mcq("A proof shows that the product of an even number and an odd number is always even. The four steps are shown here out of order.<br>Step W: Factor out \\(2\\): the product is \\(2(2ab + a)\\).<br>Step X: The product is a multiple of \\(2\\), so it is even.<br>Step Y: Write the even number as \\(2a\\) and the odd number as \\(2b + 1\\).<br>Step Z: Multiply: \\(2a(2b + 1) = 4ab + 2a\\).<br>In which order do the steps make a valid proof?",
    "Y, Z, W, X",
    ["Y, W, Z, X","Z, Y, W, X","Y, Z, X, W"],
    "The proof must first set up the general forms (Y), then multiply them (Z), then factor out the \\(2\\) (W), and only then conclude the product is even (X). Any order that factors before multiplying, or concludes before factoring, uses a result that has not been established yet. The valid order is <b>Y, Z, W, X</b>.",
    {});}
]));
/* --- 2.6: prove algebraic and number relationships. Primary
   entry: write the proof (number tricks, divisibility). --- */
E("u7-trick-proof",7,["2.6"],3,"var",varset([
  function(){return textq("Number trick: pick a number, double it, add \\(10\\), divide by \\(2\\), then subtract your starting number. The result is always \\(5\\). Write a proof that the trick always works, using \\(n\\) for the starting number.",
    ["Start with n. Doubling gives 2n, adding 10 gives 2n + 10, dividing by 2 gives n + 5, and subtracting the starting number gives 5. The n cancels, so the result is 5 for every starting number"],
    "<b>Model answer:</b> Start with \\(n\\). Double it: \\(2n\\). Add \\(10\\): \\(2n + 10\\). Divide by \\(2\\): \\(n + 5\\). Subtract the starting number: \\((n + 5) - n = 5\\). The starting number cancels completely, so the result is \\(5\\) no matter which number was picked.<br><br><b>Marking points:</b> 1 mark for using \\(n\\) and tracking it correctly through the doubling and the addition (\\(2n\\), then \\(2n + 10\\)). 1 mark for dividing by \\(2\\) to get \\(n + 5\\). 1 mark for subtracting \\(n\\) and concluding that the result is always \\(5\\), because the starting number cancels.",
    {});},
  function(){return textq("A two-digit number has tens digit \\(a\\) and units digit \\(b\\). Write a proof that the number plus the number with its digits reversed is always divisible by \\(11\\).",
    ["The number is 10a + b and the reversed number is 10b + a. Their sum is 11a + 11b = 11(a + b), a multiple of 11, so the sum is divisible by 11"],
    "<b>Model answer:</b> The number is \\(10a + b\\), and the number with its digits reversed is \\(10b + a\\). Adding them: \\((10a + b) + (10b + a) = 11a + 11b = 11(a + b)\\). The sum is \\(11\\) times the whole number \\(a + b\\), so it is a multiple of \\(11\\), and therefore divisible by \\(11\\), for every two-digit number.<br><br><b>Marking points:</b> 1 mark for writing the number as \\(10a + b\\) and its reverse as \\(10b + a\\). 1 mark for adding to get \\(11a + 11b\\). 1 mark for factoring as \\(11(a + b)\\) and concluding divisibility by \\(11\\).",
    {});},
  function(){return textq("Write a proof that a two-digit number is divisible by \\(3\\) exactly when the sum of its digits is divisible by \\(3\\). Use \\(a\\) for the tens digit and \\(b\\) for the units digit.",
    ["The number is 10a + b = 9a + (a + b). Since 9a is divisible by 3, the number is divisible by 3 exactly when a + b is divisible by 3"],
    "<b>Model answer:</b> The number is \\(10a + b\\). Rewrite \\(10a\\) as \\(9a + a\\): the number is \\(9a + (a + b)\\). The term \\(9a\\) is a multiple of \\(3\\), so it never affects divisibility by \\(3\\): the number is divisible by \\(3\\) exactly when the remaining part, \\(a + b\\), is divisible by \\(3\\). That is, a two-digit number is divisible by \\(3\\) exactly when the sum of its digits is.<br><br><b>Marking points:</b> 1 mark for writing the number as \\(10a + b\\). 1 mark for rewriting it as \\(9a + (a + b)\\). 1 mark for concluding, from \\(9a\\) being a multiple of \\(3\\), that divisibility rests on \\(a + b\\) alone, in both directions.",
    {});},
  function(){return textq("Number trick: pick a number, add \\(3\\), double the result, subtract \\(6\\), then divide by \\(2\\). The result is always your starting number. Write a proof that the trick always works, using \\(n\\) for the starting number.",
    ["Start with n. Adding 3 gives n + 3, doubling gives 2n + 6, subtracting 6 gives 2n, and dividing by 2 gives n, the starting number"],
    "<b>Model answer:</b> Start with \\(n\\). Add \\(3\\): \\(n + 3\\). Double it: \\(2n + 6\\). Subtract \\(6\\): \\(2n\\). Divide by \\(2\\): \\(n\\). The calculation returns \\(n\\) itself, so the result is the starting number, whichever number was picked.<br><br><b>Marking points:</b> 1 mark for using \\(n\\) and tracking it through the addition and the doubling (\\(n + 3\\), then \\(2n + 6\\)). 1 mark for subtracting \\(6\\) to reach \\(2n\\). 1 mark for dividing by \\(2\\) and concluding that the result is always the starting number.",
    {});}
]));
/* --- 2.6 recognition companion: choose the valid proof of a
   number relationship. --- */
E("u7-trick-valid",7,["2.6"],2,"var",varset([
  function(){return mcq("Claim: every whole number that is divisible by \\(6\\) is also divisible by \\(3\\). Which option is a valid proof of this claim?",
    "A number divisible by \\(6\\) can be written as \\(6k\\). Since \\(6k = 3(2k)\\), the number is \\(3\\) times a whole number, so it is divisible by \\(3\\)",
    ["\\(6\\), \\(12\\), \\(18\\), \\(24\\), \\(30\\) and \\(36\\) are all divisible by \\(6\\), and each of them is also divisible by \\(3\\), so every multiple of \\(6\\) behaves this way","A number divisible by \\(6\\) must end in an even digit, and numbers divisible by \\(3\\) also end in even digits very often, so divisibility by \\(6\\) brings divisibility by \\(3\\) along with it","Divisibility by \\(3\\) is tested by adding the digits: \\(12\\) is divisible by \\(6\\) and its digits add to \\(3\\), and this check on a typical multiple of \\(6\\) settles the claim for all of them"],
    "The valid proof uses the general form: a multiple of \\(6\\) is \\(6k\\), and \\(6k = 3(2k)\\) shows it is also a multiple of \\(3\\). Listing multiples is induction, the digit-sum option tests one number only, and the last digit of a number says nothing about divisibility by \\(3\\) (\\(14\\) ends in an even digit and is not divisible by \\(3\\)). The valid proof is the one writing the number as <b>\\(6k = 3(2k)\\)</b>.",
    {});},
  function(){return mcq("Claim: the sum of three consecutive odd numbers is always odd. Which option is a valid proof of this claim?",
    "Write the numbers as \\(2a + 1\\), \\(2a + 3\\) and \\(2a + 5\\). Their sum is \\(6a + 9 = 2(3a + 4) + 1\\), one more than a multiple of \\(2\\), so the sum is odd for every starting point",
    ["\\(1 + 3 + 5 = 9\\), \\(3 + 5 + 7 = 15\\), \\(7 + 9 + 11 = 27\\) and \\(21 + 23 + 25 = 69\\) - every sum of three consecutive odd numbers that was tried came out odd, so the sum is always odd","Write the numbers as \\(2a + 1\\), \\(2a + 3\\) and \\(2a + 5\\). Their sum is \\(6a + 9 = 6(a + 9)\\), and a multiple of \\(6\\) reached this way is odd whenever \\(a\\) itself is odd","A spreadsheet added three consecutive odd numbers for every odd starting number up to \\(999\\), and every sum in the list was odd, with no even sum appearing anywhere in the results"],
    "The valid proof simplifies the sum to \\(2(3a + 4) + 1\\): one more than a multiple of \\(2\\), which is what odd means, for every \\(a\\). The factoring option is wrong twice over: \\(6a + 9\\) is not \\(6(a + 9)\\), and multiples of \\(6\\) are even, not odd. Trying cases, by hand or by spreadsheet, is induction and cannot prove the claim. The valid proof is the one ending with the sum as <b>\\(2(3a + 4) + 1\\)</b>.",
    {});},
  function(){return mcq("A mental mathematics strategy says: to multiply a number by \\(5\\), multiply it by \\(10\\) and then halve the result. Which option proves that this strategy always works?",
    "Multiplying by \\(10\\) and then halving gives \\(\\frac{10n}{2} = 5n\\), which is exactly the number multiplied by \\(5\\), so the strategy gives the same result as multiplying by \\(5\\) directly",
    ["\\(7 \\times 5\\): doubling method, \\(7 \\times 10 = 70\\) and half of \\(70\\) is \\(35\\). \\(12 \\times 5\\): \\(12 \\times 10 = 120\\) and half of \\(120\\) is \\(60\\). Both match the direct answers, so the strategy works","Since \\(10\\) is twice \\(5\\), multiplying by \\(10\\) gives twice the wanted answer, and halving a doubled answer returns the wanted answer only when the starting number is an even number","The strategy works because \\(5\\) is half of \\(10\\), and any strategy built by pairing an operation with its inverse operation in this way is guaranteed to give the right result"],
    "The valid proof is pure algebra: \\(\\frac{10n}{2} = 5n\\) for every \\(n\\), with no restriction on the starting number. The halving step works for odd starting numbers too (\\(7 \\times 10 = 70\\), half is \\(35\\)), so the even-number restriction is false. Worked examples illustrate the strategy but do not prove it, and the inverse-operation claim is a slogan, not an argument. The valid proof is the one giving <b>\\(\\frac{10n}{2} = 5n\\)</b>.",
    {});}
]));
/* --- 2.6 recognition companion: complete the missing step of a
   proof of a number relationship. --- */
E("u7-trick-step",7,["2.6"],2,"var",varset([
  function(){return mcq("A proof shows that the difference between a two-digit number and the number with its digits reversed is always divisible by \\(9\\).<br>Step 1: With digits \\(a\\) and \\(b\\), the number is \\(10a + b\\) and its reverse is \\(10b + a\\).<br>Step 2: Subtract: \\((10a + b) - (10b + a) = 9a - 9b\\).<br>Step 3: MISSING.<br>Step 4: So the difference is divisible by \\(9\\).<br>Which statement correctly completes Step 3?",
    "\\(9a - 9b = 9(a - b)\\), which is \\(9\\) times a whole number",
    ["\\(9a - 9b = 9ab\\), which is \\(9\\) times a whole number","\\(9a - 9b\\) is a difference of multiples of \\(9\\) only when \\(a\\) is the larger digit","\\(9a - 9b = (a - b)^9\\), which is a power of \\(9\\)"],
    "Step 3 must factor out the \\(9\\): \\(9a - 9b = 9(a - b)\\), and \\(a - b\\) is a whole number (it can be negative or zero, and the difference is still a multiple of \\(9\\)). The product \\(9ab\\) is a different expression, and \\((a - b)^9\\) is not equal to \\(9a - 9b\\) either. No condition on the digits is needed. The completing step is <b>\\(9a - 9b = 9(a - b)\\)</b>.",
    {});},
  function(){return mcq("A proof shows that a number trick always ends at \\(2\\): pick a number, multiply it by \\(3\\), add \\(6\\), divide by \\(3\\), then subtract your starting number.<br>Step 1: Start with \\(n\\). Multiply by \\(3\\): \\(3n\\).<br>Step 2: Add \\(6\\): \\(3n + 6\\).<br>Step 3: MISSING.<br>Step 4: Subtract \\(n\\): the result is \\(2\\).<br>Which statement correctly completes Step 3?",
    "Divide by \\(3\\): \\(\\frac{3n + 6}{3} = n + 2\\)",
    ["Divide by \\(3\\): \\(\\frac{3n + 6}{3} = 3n + 2\\)","Divide by \\(3\\): \\(\\frac{3n + 6}{3} = n + 6\\)","Divide by \\(3\\): \\(\\frac{3n + 6}{3} = 9n + 18\\)"],
    "Dividing by \\(3\\) divides every term: \\(3n \\div 3 = n\\) and \\(6 \\div 3 = 2\\), giving \\(n + 2\\), and Step 4 then leaves \\(2\\) as the trick promises. Dividing only one term is the classic error in the two middle options, and the last option multiplies instead of dividing. The completing step is <b>\\(\\frac{3n + 6}{3} = n + 2\\)</b>.",
    {});},
  function(){return mcq("A proof shows that a two-digit number is divisible by \\(9\\) exactly when the sum of its digits is divisible by \\(9\\).<br>Step 1: With digits \\(a\\) and \\(b\\), the number is \\(10a + b\\).<br>Step 2: Rewrite: \\(10a + b = 9a + (a + b)\\).<br>Step 3: MISSING.<br>Step 4: So divisibility by \\(9\\) rests on the digit sum \\(a + b\\) alone.<br>Which statement correctly completes Step 3?",
    "\\(9a\\) is a multiple of \\(9\\), so it never affects divisibility by \\(9\\), and the whole expression is divisible by \\(9\\) exactly when \\(a + b\\) is",
    ["\\(9a\\) is a multiple of \\(9\\), so the number is divisible by \\(9\\) whatever digits are chosen, and the digit sum is not needed","\\(a + b\\) is smaller than the number itself, so it cannot affect whether the number is divisible by \\(9\\) in either direction","\\(9a + (a + b)\\) rearranges to \\(10(a + b)\\), so the number is \\(10\\) times the digit sum and the test follows from that"],
    "Step 3 is the hinge of the proof: one part of the expression, \\(9a\\), is always a multiple of \\(9\\), so the divisibility of the whole number is decided by the other part, \\(a + b\\). The first distractor overclaims (the number \\(10\\), with digit sum \\(1\\), is not divisible by \\(9\\)), and \\(9a + (a + b)\\) is \\(10a + b\\), not \\(10(a + b)\\). The completing step is the one stating that <b>\\(9a\\) never affects divisibility by \\(9\\)</b>.",
    {});}
]));

/* PK tranche pass for Unit 7. pkFor is Cluster 7's dependent
   indicator list from the prior knowledge map. */
var PKT_U7_FOR=["2.1","2.2","2.3","2.4","2.7","2.8"];
var PKT_U7={
 "u7-pk-pattern-word":{src:"math-9:7.1",group:"patterns"},
 "u7-pk-pattern-figure":{src:"math-9:7.1",group:"patterns"},
 "u7-pk-table-equation":{src:"math-9:7.4",group:"patterns"},
 "u7-pk-conjecture":{src:"authored:conjecture, placement unevidenced",group:"conjecture"},
 "u7-pk-inductive-limit":{src:"authored:inductive-limit, placement unevidenced",group:"inductive-limit"},
 "u7-pk-counterexample":{src:"authored:counterexample, placement unevidenced",group:"counterexample"},
 "u7-pk-valid-chain":{src:"authored:valid-chain, placement unevidenced",group:"valid-chain"},
 "u7-pk-proof-error":{src:"authored:proof-error, placement unevidenced",group:"proof-error"},
 "u7-pk-angle-justify":{src:"authored:angle-justification, placement unevidenced",group:"angle-justification"}};
BANK.forEach(function(e){var t=PKT_U7[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=PKT_U7_FOR.slice();e.pkGroup=t.group;}});
