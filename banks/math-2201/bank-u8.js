// Math 2201 Unit 8: Properties of Angles and Triangles question bank
// Cut verbatim from the standalone app's served file
// (math-2201-review/Math2201Review.html, lines 1773 to 2138).
// CRMARKS: u8-triangle-sum=1
// CRMARKS: u8-co-interior=1
// CRMARKS: u8-alternate-algebra=2
// CRMARKS: u8-polygon-sum=1
// CRMARKS: u8-regular-angle=1
// CRMARKS: u8-exterior=1
// CRMARKS: u8-polygon-ratio=2
// CRMARKS: u7-counterexample-gen=2
// CRMARKS: u7-sequence-gap=1
// CRMARKS: u5-ci-level-from-report=1
// CRMARKS: u5-ci-shrink=2
// CRMARKS: u5-ci-build=1
// CRMARKS: u5-ci-read-report=2
// CRMARKS: u3-equation-from-roots=2
// CRMARKS: u6-similar-dimension=1
// CRMARKS: u6-compare-rates=2
// CRMARKS: u6-rate-isolate=1
// CRMARKS: u8-angle-sum-rule=1
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u8-congruent=2
// CRMARKS: u8-parallel-check=2
// CRMARKS: u7-valid-chains=2
// CRMARKS: u2-params-characteristics=2
// CRMARKS: u2-graph-description=2
// CRMARKS: u8-pk-angle-measure=2
// CRMARKS: u8-pk-parallel-decision=2
// CRMARKS: u8-pk-transversal-pairs=2
// CRMARKS: u8-add-gable-angle=2
// CRMARKS: u8-add-parallel-decision=2
// BIMODAL: u3-equation-from-roots=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u8-congruent=b
// BIMODAL: u8-parallel-check=b
// BIMODAL: u7-valid-chains=b
// BIMODAL: u2-params-characteristics=a
// BIMODAL: u2-graph-description=a
// BIMODAL: u8-pk-angle-measure=a
// BIMODAL: u8-pk-parallel-decision=b
// BIMODAL: u8-pk-transversal-pairs=a
// BIMODAL: u8-add-gable-angle=a
// BIMODAL: u8-add-parallel-decision=b
/* ============ Unit 8: Properties of Angles and Triangles ============ */
// Class A completion build, November 22, 2026: written-form and
// dual-form registration for the new 5.10 entries in this file.
// CRMARKS: u8-error-var=2
// CRMARKS: u8-error-gen=2
// CRMARKS: u8-error-num=1
// BIMODAL: u8-error-var=b
// BIMODAL: u8-error-gen=b
// Class B build, November 22, 2026: written-form and dual-form
// registration for the new 5.2 entries in this file.
// CRMARKS: u8-nonpar-num=2
// CRMARKS: u8-nonpar-pick=2
// CRMARKS: u8-nonpar-explain=2
// BIMODAL: u8-nonpar-pick=b
// 5.7, folded into this build by Jason's reclassification,
// November 22, 2026: written-response construction items with
// replicability explanations, assessed like the Class B proof
// items. The app never sees the drawing online; the self-check
// model solution carries the steps.
// CRMARKS: u8-construct-compass=3
// CRMARKS: u8-construct-protractor=3
// CRMARKS: u8-construct-order=2
// BIMODAL: u8-construct-order=b
E("u8-triangle-sum",8,["5.3"],1,"gen",function(){
  var a=ri(35,75),b=ri(35,75);while(a+b>160){b=ri(30,60);}
  var c=180-a-b;
  var q = numq("Two angles of a triangle measure \\("+a+"^\\circ\\) and \\("+b+"^\\circ\\). What is the measure of the third angle, in degrees?",
    c,0.011,"The interior angles of a triangle sum to \\(180^\\circ\\): \\(180 - "+a+" - "+b+" = \\)<b>\\("+c+"^\\circ\\)</b>.",{a:a,b:b});
  q.figure = triAngSVG(a, b, 180-a-b, {ang:[a+"°",b+"°","?"], nora:true});
  return q;
});
E("u8-co-interior",8,["5.8"],1,"gen",function(){
  var a=ri(55,160);var b=180-a;
  var frame=pick([
    "Two parallel lines are cut by a transversal. A co-interior angle measures \\("+a+"^\\circ\\). What is the measure of the co-interior angle on the same side of the transversal, in degrees?",
    "Two parallel rails are cut by a straight crossing path. On the same side of the path, one co-interior angle measures \\("+a+"^\\circ\\). What is the measure of the other co-interior angle on that side, in degrees?"]);
  var q = numq(frame,b,0.011,"Co-interior angles between parallel lines are supplementary: \\(180 - "+a+" = \\)<b>\\("+b+"^\\circ\\)</b>.",{a:a});
  q.figure = transversalSVG("TR", a+"°", "BR", "?", {angle:a, parallel:true});
  return q;
});
E("u8-alternate-algebra",8,["5.8"],2,"gen",function(){
  var x=ri(8,20);var a=3,b=ri(1,15);var val=a*x+b;
  var q = numq("Two parallel lines are cut by a transversal. Alternate interior angles measure \\(("+a+"x + "+b+")^\\circ\\) and \\("+val+"^\\circ\\). Find \\(x\\).",
    x,0.011,"Alternate interior angles between parallel lines are equal: \\[\\begin{aligned} "+a+"x + "+b+" &= "+val+" \\\\ "+a+"x &= "+(val-b)+" \\\\ x &= "+x+" \\end{aligned}\\]",{x:x});
  q.figure = transversalSVG("TR", "("+a+"x + "+b+")°", "BL", val+"°", {angle:val, parallel:true});
  return q;
});
E("u8-polygon-sum",8,["5.5"],1,"gen",function(){
  var n=ri(3,30);var s=(n-2)*180;
  var frame=pick([
    "What is the sum of the interior angles of a polygon with "+n+" sides, in degrees?",
    "A polygon has "+n+" sides. What is the sum of its interior angles, in degrees?",
    "How many degrees do the interior angles of a "+n+"-sided polygon add up to?"]);
  var q = numq(frame,
    s,0.011,"Sum \\(= ("+n+" - 2) \\times 180^\\circ = "+(n-2)+" \\times 180^\\circ = \\)<b>\\("+s+"^\\circ\\)</b>.",{n:n});
  q.figure = polySVG(n, false);
  return q;
});
E("u8-regular-angle",8,["5.1"],1,"gen",function(){
  var n=ri(3,30);var sum=(n-2)*180;var each=sum/n;
  var names={3:"equilateral triangle",4:"square",5:"regular pentagon",6:"regular hexagon",7:"regular heptagon",8:"regular octagon",9:"regular nonagon",10:"regular decagon",11:"regular hendecagon",12:"regular dodecagon"};
  var frame=pick(["What is the measure of each interior angle of a regular polygon with "+n+" sides, in degrees? (A decimal is fine.)",
    "Find the measure of one interior angle of a regular "+n+"-gon, in degrees. (A decimal is fine.)",
    "A regular polygon has "+n+" sides. What is the measure of each of its interior angles, in degrees? (A decimal is fine.)"]);
  if(names[n]&&Math.random()<0.5)frame="What is the measure of each interior angle of a "+names[n]+" (a regular "+n+"-gon), in degrees? (A decimal is fine.)";
  var q = numq(frame,
    each,0.011,"Sum of interior angles \\(= ("+n+" - 2) \\times 180^\\circ = "+sum+"^\\circ\\). All \\("+n+"\\) angles are equal: \\("+sum+" \\div "+n+" = \\)<b>\\("+fmt(each)+"^\\circ\\)</b>.",{n:n});
  q.figure = polySVG(n, true);
  return q;
});
E("u8-exterior",8,["5.11"],1,"gen",function(){
  var a=ri(30,70),b=ri(30,70);var ext=a+b;
  var q = numq("In a triangle, the two non-adjacent interior angles measure \\("+a+"^\\circ\\) and \\("+b+"^\\circ\\). What is the measure of the exterior angle at the third vertex, in degrees?",
    ext,0.011,"The exterior angle equals the sum of the two remote interior angles: \\("+a+" + "+b+" = \\)<b>\\("+ext+"^\\circ\\)</b>. It is also \\(180^\\circ\\) minus the adjacent interior angle — the two facts agree.",{a:a,b:b});
  q.figure = triAngSVG(a, b, 180-a-b, {ang:[a+"°",b+"°",null], ext:2, extLabel:"?", nora:true});
  return q;
});
E("u8-congruent",8,["5.6"],1,"var",varset([
  function(){return mcq("Which piece of information is NOT enough, on its own, to prove two triangles congruent?",
    "Three pairs of equal angles (AAA) \u2014 the triangles could be different sizes",
    ["Three pairs of equal sides (SSS) - all three sides match in pairs","Two sides and the contained angle (SAS) - the equal angle sits between the sides","Two angles and the side between them (ASA) - the side between the equal angles"],
    "AAA fixes the shape but not the size \u2014 those triangles are similar, not necessarily congruent. Congruence needs at least one side length anchored.",{});},
  function(){return mcq("Two triangles share a side, have another pair of sides equal, and the angles between those sides are equal. Which congruence rule applies?",
    "SAS \u2014 two sides and the contained angle",
    ["SSS - three sides, matched in pairs","ASA - two angles and a side included between them","AAA - three angles in matching pairs"],
    "The equal angle sits between the two equal sides, which is exactly the side-angle-side pattern.",{});},
  function(){return mcq("Two triangles have two pairs of equal angles, and the side between those two angles is the same length in both triangles. Which rule proves the triangles congruent?",
    "ASA \u2014 two angles and the side between them",
    ["SAS \u2014 two sides and the contained angle","SSS - three sides, matched in pairs","AAA - three angles, matched in pairs at each vertex"],
    "The equal side sits between the two equal angles in each triangle, which is the angle-side-angle pattern.",{});}
]));
E("u8-parallel-check",8,["5.9"],1,"var",varset([
  function(){return mcq("A transversal cuts two lines. Corresponding angles measure \\(112^\\circ\\) and \\(112^\\circ\\). What can you conclude?",
    "The lines are parallel \u2014 equal corresponding angles is one of the tests for parallel lines",
    ["The lines are not parallel, because the angles should add to \\(180^\\circ\\) rather than be equal to each other","Nothing - angle measures cannot tell us about parallel lines or about any other lines","The lines are perpendicular, because equal angles show the lines meet at right angles"],
    "When a transversal makes corresponding angles equal, the lines are parallel. (Supplementary is the test for co-interior angles, a different pair.)",{});},
  function(){return mcq("A transversal cuts two lines, and co-interior angles measure \\(105^\\circ\\) and \\(82^\\circ\\). Are the lines parallel?",
    "No — co-interior angles between parallel lines must be supplementary, and \\(105 + 82 = 187 \\neq 180\\)",
    ["Yes - any two angles formed by a transversal prove the lines parallel, whatever they measure","Yes - because both angles are obtuse and acute in balance, which makes the lines parallel","No - because co-interior angles must be equal, so \\(105 = 82\\) must hold for parallel lines"],
    "For parallel lines, co-interior angles add to exactly \\(180^\\circ\\). \\(187^\\circ\\) misses, so the lines are not parallel.",{});},
  function(){return mcq("A transversal cuts two lines, and a pair of alternate exterior angles both measure \\(74^\\circ\\). What can you conclude?",
    "The lines are parallel \u2014 equal alternate exterior angles is one of the tests for parallel lines",
    ["The lines are not parallel - alternate angles must add to \\(180^\\circ\\) rather than match each other","Nothing - angles outside the lines give no information about whether the two lines are parallel or not","The lines are perpendicular - matching outside angles show the lines meet at right angles"],
    "Equal corresponding angles, equal alternate angles, or supplementary co-interior angles each certify parallel lines. Here the alternate exterior pair matches at \\(74^\\circ\\).",{});}
]));
E("u8-polygon-ratio",8,["5.5"],2,"gen",function(){
  var r=pick([1,2,3,4,5,7,8,9,11,14,15,17,19,23,29,35]);var ext=180/(r+1);var n=360/ext;var interior=r*ext;
  var frame=pick([
    "In a regular polygon, each interior angle is "+r+" times as large as each exterior angle. How many sides does the polygon have?",
    "Each interior angle of a regular polygon is "+r+" times each exterior angle. How many sides does the polygon have?",
    "A regular polygon's interior angle is "+r+" times its exterior angle. Find the number of sides.",
    "For a regular polygon, the ratio of an interior angle to its exterior angle is \\("+r+" : 1\\). How many sides does it have?"]);
  return numq(frame,
    n,0.011,"\\(\\text{Interior} + \\text{exterior} = 180^\\circ\\). With interior \\(= "+r+" \\times \\text{exterior}\\): \\(("+r+" + 1) \\times \\text{exterior} = 180^\\circ\\), so each exterior angle is \\("+fmt(ext)+"^\\circ\\) (and each interior angle is \\("+fmt(interior)+"^\\circ\\)). The exterior angles make one full turn: \\(360 \\div "+fmt(ext)+" = \\)<b>\\("+fmt(n)+"\\text{ sides}\\)</b>.",{r:r,ext:ext});
});
E("u7-reasoning-type",7,["2.7"],1,"var",varset([
  function(){return mcq("Which option uses INDUCTIVE reasoning?",
    "\\(4 \\times 6 = 24\\), \\(2 \\times 8 = 16\\) and \\(10 \\times 12 = 120\\) — in every case tried, the product of two even numbers is even",
    ["Let the numbers be \\(2a\\) and \\(2b\\). Their product is \\(4ab = 2(2ab)\\), a multiple of \\(2\\), so it is even","An even number is defined as a multiple of \\(2\\), and a product of multiples of \\(2\\) is a multiple of \\(2\\)","Let one number be \\(2a + 1\\) and the other \\(2b + 1\\). Their product is \\(4ab + 2a + 2b + 1\\), which is an odd number"],
    "Inductive reasoning generalizes from specific cases that were actually tried. The other options argue from general forms or definitions \u2014 that is deduction (and the last one is even about odd numbers, not this claim).",{});},
  function(){return mcq("Sam writes: \u2018The bus was late on Monday and on Tuesday, so it will be late again tomorrow.\u2019 What kind of reasoning is this?",
    "Inductive \u2014 it predicts tomorrow from a few observed cases",
    ["Deductive \u2014 the conclusion simply has to follow","A counterexample \u2014 it disproves the bus schedule","A proof \u2014 two examples are enough to prove a pattern holds"],
    "Sam observed two cases and generalized to an unobserved one. That is induction: the conclusion is plausible, not guaranteed.",{});},
  function(){return mcq("The angles in any triangle add to \\(180^\\circ\\). Priya uses that rule to work out the third angle of the triangle in her homework. What kind of reasoning is she using?",
    "Deductive \u2014 she applies a general rule to a specific case",
    ["Inductive \u2014 she is looking for a pattern in triangles","A counterexample \u2014 she is testing whether the rule ever fails","Circular \u2014 she assumes the very thing she is proving"],
    "Deduction moves from the general to the specific: the rule covers every triangle, so it covers hers.",{});}
]));
E("u7-proof-pick",7,["2.7"],3,"var",varset([
  function(){return mcq("Which option uses DEDUCTIVE reasoning to show that the sum of two odd numbers is always even?",
    "Let the two numbers be \\(2a + 1\\) and \\(2b + 1\\). Their sum is \\(2a + 2b + 2 = 2(a + b + 1)\\), which is a multiple of \\(2\\) — so the sum is even for every pair of odd numbers",
    ["\\(3 + 5 = 8\\), \\(7 + 9 = 16\\), \\(11 + 13 = 24\\), \\(15 + 17 = 32\\), \\(21 + 23 = 44\\) and \\(31 + 33 = 64\\) - in each case the sum is even, so odd numbers add to an even sum","Let the two numbers be \\(2a + 1\\) and \\(2b + 1\\). Their sum is \\(2ab + 2\\), which is a multiple of \\(2\\), so the sum is even for every pair of odd numbers, for all values of \\(a\\) and \\(b\\)","A calculator checked \\(500\\) random pairs of odd numbers, small ones and large ones in the hundreds and thousands alike, and every sum came out even, with no exception found"],
    "Deductive reasoning starts from a general form \u2014 every odd number can be written as \\(2a + 1\\) — and the algebra settles the claim for all cases at once. Checking examples, even \\(500\\) of them, is inductive: it can suggest the claim but never prove it. And the option giving the sum as \\(2ab + 2\\) is algebra gone wrong \u2014 that is not what the sum is.",{});},
  function(){return mcq("Which option uses DEDUCTIVE reasoning to show that the sum of three even integers is always even?",
    "Write the integers as \\(2a\\), \\(2b\\) and \\(2c\\). Their sum is \\(2a + 2b + 2c = 2(a + b + c)\\), a multiple of \\(2\\), so the sum is even",
    ["\\(2 + 4 + 6 = 12\\), \\(4 + 8 + 10 = 22\\), \\(6 + 10 + 14 = 30\\) and \\(8 + 12 + 16 = 36\\) - in every case the sum comes out even","Write the integers as \\(2a\\), \\(2b\\) and \\(2c\\). Their sum is \\(2a + 2b + 2c = 6abc\\), which is even, so the sum is always even","A spreadsheet tested \\(500\\) triples of even integers, small triples and large ones alike, and every sum the spreadsheet produced was even"],
    "Only the option that factors the sum as \\(2(a + b + c)\\) proves the claim for every triple at once. Examples and spreadsheet checks are inductive, and \\(6abc\\) is not the sum of \\(2a\\), \\(2b\\) and \\(2c\\).",{});}
]));
E("u7-counterexample-gen",7,["2.4"],1,"gen",function(){
  var pairs=[[3,4],[3,5],[4,6],[5,6],[2,5],[6,8],[6,9],[4,10],[6,10],[6,15],[8,12],[9,12],[10,15],[5,7],[4,7]];
  var pr=pick(pairs),A=pr[0],B=pr[1];
  function gg(x,y){while(y){var t=x%y;x=y;y=t;}return x;}
  var L=A*B/gg(A,B);
  var valid=[];for(var t=1;t<=8;t++){if((A*t)%B!==0)valid.push(t);}
  var k=A*pick(valid);
  var mults=[1,2,3,4].sort(function(){return Math.random()-0.5;}).slice(0,3);
  var wrongs=mults.map(function(m){return "\\("+(L*m)+"\\)";});
  var claim=pick(["Every number divisible by \\("+A+"\\) is also divisible by \\("+B+"\\)","A multiple of \\("+A+"\\) is always a multiple of \\("+B+"\\)"]);
  return mcq("Conjecture: \u2018"+claim+".\u2019 Which value is a counterexample?",
    "\\("+k+"\\)",wrongs,
    "\\("+k+"\\) is divisible by \\("+A+"\\) (\\("+A+" \\times "+(k/A)+" = "+k+"\\)), but \\("+k+" \\div "+B+"\\) is not a whole number, so it breaks the conjecture. Each other value is a multiple of \\("+B+"\\) as well as \\("+A+"\\), so those values agree with the conjecture instead of refuting it.",{A:A,B:B,k:k});
});
E("u7-sequence-gap",7,["2.1"],1,"gen",function(){
  var fam=ri(0,2),terms=[],ans=0,sig={};
  if(fam===0){var a0=ri(2,9),r=pick([2,3]);for(var i=0;i<6;i++)terms.push(a0*Math.pow(r,i));var g=pick([2,3,4]);ans=terms[g];sig={fam:"geo",a0:a0,r:r,g:g};}
  else if(fam===1){var x=ri(1,4),y=ri(1,6);terms=[x,y];for(var i2=2;i2<7;i2++)terms.push(terms[i2-1]+terms[i2-2]);var g2=pick([3,4,5]);ans=terms[g2];sig={fam:"fib",x:x,y:y,g:g2};}
  else{var s0=ri(2,9),d0=ri(1,4);terms=[s0];for(var i3=1;i3<6;i3++)terms.push(terms[i3-1]+d0+(i3-1));var g3=pick([3,4]);ans=terms[g3];sig={fam:"grow",s0:s0,d0:d0,g:g3};}
  var shown=terms.slice();shown[sig.g]="___";
  var ruleTxt=fam===0?"Each term is the one before it multiplied by \\("+sig.r+"\\).":fam===1?"Each term is the sum of the two terms before it.":"The gaps between terms grow by \\(1\\) each time: \\(+"+sig.d0+"\\), \\(+"+(sig.d0+1)+"\\), \\(+"+(sig.d0+2)+"\\), and so on.";
  var sigOut={fam:sig.fam,g:sig.g,terms:terms};if(sig.a0!==undefined){sigOut.a0=sig.a0;sigOut.r=sig.r;}if(sig.x!==undefined){sigOut.x=sig.x;sigOut.y=sig.y;}if(sig.s0!==undefined){sigOut.s0=sig.s0;sigOut.d0=sig.d0;}
  return numq("Find the missing term in the pattern: \\("+shown.join(", ").replace("___","\\)___\\(")+"\\)",ans,0.011,
    ruleTxt+" The missing term is <b>\\("+ans+"\\)</b>.",sigOut);
});
E("u7-proof-steps",7,["2.8"],3,"var",varset([
  function(){return mcq("A number trick says: pick a number, add 6, double it, subtract 4, divide by 2, then subtract your starting number. (It always ends at \\(4\\) — try starting with \\(5\\).) A student 'proves' the trick with this algebra:<br>Step 1: Start with \\(n\\). Add \\(6\\): \\(n + 6\\).<br>Step 2: Double it: \\(2n + 6\\).<br>Step 3: Subtract \\(4\\): \\(2n + 2\\).<br>Step 4: Divide by \\(2\\), then subtract \\(n\\): \\((n + 1) - n = 1\\) — so the trick always ends at \\(1\\).<br>The conclusion is wrong. In which step does the FIRST error occur?",
    "Step 2 — doubling \\(n + 6\\) gives \\(2n + 12\\), not \\(2n + 6\\): both terms must double",
    ["Step 1 — adding \\(6\\) to \\(n\\) should give \\(6n\\), because the two merge into one term","Step 3 — subtracting \\(4\\) from \\(2n + 6\\) should give \\(2n + 10\\) when the subtraction is done","Step 4 \u2014 the division must be carried out before the subtraction step is reached"],
    "Every later step follows correctly from the line before it \u2014 the damage is done when \\(2(n + 6)\\) is written as \\(2n + 6\\) instead of \\(2n + 12\\). With that fixed, the proof ends at \\((2n + 8) \\div 2 - n = 4\\), exactly as the trick promises.",{});},
  function(){return mcq("A number trick says: pick a number, multiply it by 3, add 9, divide by 3, then subtract your starting number. (It always ends at \\(3\\) — try starting with \\(2\\).) A student 'proves' the trick like this:<br>Step 1: Start with \\(n\\). Multiply by \\(3\\): \\(3n\\).<br>Step 2: Add \\(9\\): \\(3n + 9\\).<br>Step 3: Divide by \\(3\\): \\(n + 9\\).<br>Step 4: Subtract \\(n\\): \\(9\\) — so the trick always ends at \\(9\\).<br>The conclusion is wrong. In which step does the FIRST error occur?",
    "Step 3 — dividing \\(3n + 9\\) by \\(3\\) gives \\(n + 3\\), not \\(n + 9\\): both terms must be divided",
    ["Step 1 — multiplying \\(n\\) by \\(3\\) should give \\(n3\\), because the number belongs after the letter","Step 2 — adding \\(9\\) to \\(3n\\) should give \\(12n\\), because the two combine into a bigger term","Step 4 — subtracting \\(n\\) from \\(n + 9\\) should give \\(9n\\), because the letter stays in the result"],
    "Only the \\(3n\\) was divided; the \\(+9\\) slipped through untouched. Fixed, the proof reads \\((3n + 9) \\div 3 - n = (n + 3) - n = 3\\).",{});},
  function(){return mcq("A number trick says: pick a number, add 4, multiply by 2, subtract 6, then divide by 2. (It always ends one MORE than your starting number — try starting with \\(5\\) and you get \\(6\\).) A student 'proves' the trick like this:<br>Step 1: Start with \\(n\\). Add \\(4\\): \\(n + 4\\).<br>Step 2: Multiply by \\(2\\): \\(2n + 8\\).<br>Step 3: Subtract \\(6\\): \\(2n + 2\\).<br>Step 4: Divide by \\(2\\): \\(2n + 1\\) — so the trick always ends at one more than DOUBLE your number.<br>The conclusion is wrong. In which step does the FIRST error occur?",
    "Step 4 — dividing \\(2n + 2\\) by \\(2\\) gives \\(n + 1\\), not \\(2n + 1\\): both terms must be divided",
    ["Step 1 — adding \\(4\\) to \\(n\\) should give \\(4n\\), because adding merges them into a single product","Step 2 — multiplying \\(n + 4\\) by \\(2\\) should give \\(2n + 4\\), because only the first term doubles","Step 3 — subtracting \\(6\\) from \\(2n + 8\\) should give \\(2n + 14\\), because the constant grows"],
    "Steps \\(1\\) to \\(3\\) are correct. The last division halves only the constant in the student's line: \\((2n + 2) \\div 2 = n + 1\\), which is exactly what the trick promises \u2014 one more than the starting number.",{});},
  function(){return mcq("A number trick says: pick a number, double it, add 10, divide by 2, then subtract 3. (It always ends \\(2\\) above your starting number — try starting with \\(4\\) and you get \\(6\\).) A student 'proves' the trick like this:<br>Step 1: Start with \\(n\\).<br>Step 2: Double it, then add \\(10\\): \\(2(n + 10) = 2n + 20\\).<br>Step 3: Divide by \\(2\\): \\(n + 10\\).<br>Step 4: Subtract \\(3\\): \\(n + 7\\) — so the trick always ends \\(7\\) above the starting number.<br>The conclusion is wrong. In which step does the FIRST error occur?",
    "Step 2 — 'double it, then add \\(10\\)' means \\(2n + 10\\); writing \\(2(n + 10)\\) adds the \\(10\\) BEFORE doubling, which doubles the \\(10\\) as well",
    ["Step 1 — the starting number should have been called \\(x\\), not \\(n\\), because using the wrong letter invalidates every later step in the proof","Step 3 — dividing \\(2n + 20\\) by \\(2\\) should give \\(2n + 10\\), because only the constant term is halved, not the whole expression","Step 4 — subtracting \\(3\\) from \\(n + 10\\) should give \\(n + 13\\), because subtracting a number raises the constant term in the line"],
    "The trick doubles first and adds \\(10\\) second: \\(2n + 10\\). The brackets quietly reversed that order. Done correctly: \\((2n + 10) \\div 2 - 3 = n + 2\\).",{});}
]));
E("u5-ci-level-from-report",5,["8.21"],1,"gen",function(){
  var phrases=[[19,20],[9,10],[18,20],[99,100],[17,20],[4,5],[49,50],[47,50]];
  var ph=pick(phrases),k=ph[0],n=ph[1],level=Math.round(100*k/n);
  var topic=pick(["a later school start time","a new community rink","the mayoral race","a proposed cellphone policy","a new ferry sailing","a four-day school week"]);
  var N=pick([400,800,1200,2000]);
  var cand=[100-level,level-5,level+5,k],distractors=[];
  cand.forEach(function(d){if(d!==level&&d>0&&d<100&&distractors.indexOf(d)<0)distractors.push(d);});
  distractors=distractors.slice(0,3);
  var extras=[level-10,level+10,level-15,level+15];
  while(distractors.length<3){var e=extras.pop();if(e!==undefined&&e!==level&&e>0&&e<100&&distractors.indexOf(e)<0)distractors.push(e);else if(e===undefined)break;}
  return mcq("A news report about "+topic+", based on a survey of "+N+" people, says the results are \u2018accurate \\("+k+"\\) times out of \\("+n+"\\)\u2019. What confidence level is the report claiming?",
    "\\("+level+"\\%\\)",distractors.map(function(d){return "\\("+d+"\\%\\)";}),
    "\\("+k+"\\) times out of \\("+n+"\\) is the fraction \\(\\frac{"+k+"}{"+n+"} = "+level+"\\%\\). A confidence level reported as a fraction of times converts straight to that percent.",{k:k,n:n,level:level});
});
E("u5-ci-shrink",5,["8.18"],2,"gen",function(){
  var d=pick([2,3,4,5,10]);
  var m2=d===10?pick([0.5,1,1.5,2]):pick([1,1.5,2,2.5,3]);
  var base=pick([50,80,100,120,150,200,250,300,400]);
  var grow=Math.random()<0.6,n0,n1,moe0,ans;
  if(grow){n0=base;n1=base*d*d;moe0=m2*d;ans=m2;}
  else{n0=base*d*d;n1=base;moe0=m2;ans=m2*d;}
  return numq("A survey of \\("+n0+"\\) people reports a margin of error of \\(\\pm "+fmt(moe0)+"\\) percentage points. The survey is repeated with \\("+n1+"\\) people, using the same method. What is the new margin of error, in percentage points? (Just the number.)",
    ans,0.011,
    "Margin of error changes like \\(\\frac{1}{\\sqrt{n}}\\). Going from \\("+n0+"\\) to \\("+n1+"\\) people multiplies the sample by \\("+(grow?(d*d):"\\frac{1}{"+(d*d)+"}")+"\\), so the margin of error "+(grow?"divides":"multiplies")+" by \\("+d+"\\): <b>\\("+fmt(moe0)+" "+(grow?"\\div ":"\\times ")+d+" = "+fmt(ans)+"\\)</b> percentage points.",{n0:n0,n1:n1,moe0:moe0,d:d,ans:ans});
});
// Level 3 audit Nov 29, 2026: retagged 3 to 2. An interval-to-counts routine over several steps; the claim's number supplies the only decision.
// LEVELBASIS: u5-poll-position=convert a poll interval to counts and test the claim
E("u5-poll-position",5,["8.20","8.22"],2,"var",varset([
  function(){return mcq("An advertisement announces: \u2018In a survey, \\(80\\%\\) of users said our toothpaste gave them a cleaner feeling!\u2019 The fine print says the survey is accurate within \\(\\pm 4\\) percentage points, \\(9\\) times out of \\(10\\). Which statement is the honest summary of the survey?",
    "The survey supports a range of about \\(76\\% \\text{ to } 84\\%\\) \u2014 the ad quotes the single middle number as if it were exact",
    ["At least \\(80\\%\\) for sure \u2014 that is the number the survey found, and the true figure cannot fall below a found figure","The range is \\(72\\% \\text{ to } 88\\%\\), because the margin counts twice on each side, once below the figure and once above it","The ad is fair \u2014 being right \\(9\\) times out of \\(10\\) makes the \\(80\\%\\) nearly exact, so the single figure is fair"],
    "\\(80\\% \\pm 4\\) points gives \\(76\\% \\text{ to } 84\\%\\). The honest figure could sit several points either side of the advertised one.",{});},
  function(){return mcq("Two candidates poll at \\(47\\%\\) and \\(44\\%\\), with a margin of error of \\(\\pm 4\\) points. The first candidate's campaign claims: \u2018We have a clear lead.\u2019 Is the claim supported?",
    "No \u2014 the intervals (\\(43\\% \\text{ to } 51\\%\\) and \\(40\\% \\text{ to } 48\\%\\)) overlap, so the trailing candidate could actually be ahead",
    ["Yes \u2014 \\(47\\) is greater than \\(44\\), so the lead is real, because the larger reported figure truly leads, margin or no margin","Yes \u2014 the margin of error applies only to the trailing candidate, so the leading figure stands exactly as reported","No \u2014 any poll with a margin of error is worthless, because a poll admitting error tells readers nothing reliable"],
    "A lead smaller than the margin of error is not a secure lead. With \\(\\pm 4\\) points, the true support could run the other way.",{});},
  function(){return mcq("A survey at a school of 1,200 students finds \\(68\\% \\pm 5\\) points favour a later start time. The principal announces: \u2018At least \\(800\\) of our students want this change.\u2019 Is the announcement justified by the survey?",
    "Not necessarily \u2014 the interval reaches down to \\(63\\%\\), and \\(63\\%\\) of \\(1{,}200\\) is \\(756\\) students, which is below \\(800\\)",
    ["Yes \u2014 \\(68\\%\\) of \\(1{,}200\\) is \\(816\\) students, comfortably over \\(800\\), and the middle estimate is the count the school should go by","Yes \u2014 a survey of a whole school gives exact figures, because asking within one school leaves no sampling error of any kind to allow for at all","No \u2014 the true figure could be fewer than \\(600\\) students, because five points of error can hide hundreds of students here"],
    "The middle estimate (\\(816\\)) clears \\(800\\), but the interval's low end (\\(756\\)) does not. A claim of 'at least \\(800\\)' needs the whole interval above \\(800\\).",{});},
  function(){return mcq("In a town of 25,000 voters, a poll finds \\(54\\% \\pm 3\\) points support a new arena. A councillor says: \u2018Somewhere between \\(12{,}000\\) and \\(15{,}000\\) voters back this.\u2019 Is she reading the poll correctly?",
    "Yes \u2014 \\(51\\% \\text{ to } 57\\%\\) of \\(25{,}000\\) voters is \\(12{,}750\\) to \\(14{,}250\\) voters, which sits inside the range she quoted",
    ["No \u2014 the range is \\(13{,}500\\) voters, give or take \\(3\\) voters, because the margin counts individual voters","No \u2014 a percentage from a sample can never be applied to a whole population, because percentages describe only the people asked","Yes \u2014 exactly \\(13{,}500\\) voters support the arena, because the middle percentage gives the town's exact count"],
    "Apply both ends of the interval to the population: \\(0.51 \\times 25{,}000 = 12{,}750\\) and \\(0.57 \\times 25{,}000 = 14{,}250\\). Her wider range safely contains the poll's range.",{});}
]));
E("u7-valid-chains",7,["2.3"],2,"var",varset([
  function(){return mcq("Premises: Rex is a Chocolate Lab. All Chocolate Labs are brown. What can be deduced?",
    "Rex is brown",
    ["All brown dogs are Labs","Rex must love swimming","Rex is black"],
    "Rex belongs to the group the second premise covers, so its property follows. The first trap reverses the premise (nothing says brown dogs are Labs), and the last one contradicts it.",{});},
  function(){return mcq("Premises: All band members play an instrument. Everyone who plays an instrument can read music. Leo is in the band. What can be deduced?",
    "Leo can read music",
    ["Leo is the best","All music readers are in the band","Leo plays in an orchestra"],
    "The chain runs Leo \u2192 band \u2192 instrument \u2192 reads music, one premise at a time. The second trap reverses the chain, and the others add facts no premise gives.",{});},
  function(){return mcq("Premises: Everyone who attends spin class regularly gets fitter. Maya attends spin class regularly. Consider two conclusions: I. Maya gets fitter. II. Maya is the fittest person in the class. Which conclusions follow?",
    "I only \u2014 the premises say she gets fitter, but they never compare her with anyone else",
    ["II only \u2014 regular attendance matters most, making her the fittest in the class","Both I and II - the premises also compare her with everyone else in the class","Neither I nor II - regular attendance alone cannot support either conclusion drawn here"],
    "Conclusion I is the premise applied directly. Conclusion II is a superlative the premises cannot support \u2014 getting fitter does not mean fittest.",{});},
  function(){return mcq("Premises: All squares are rectangles. Figure X is a rectangle. What can be deduced about Figure X?",
    "Only that X is a rectangle \u2014 it may or may not be a square",
    ["X must be a square - all rectangles here are squares","X cannot be a square - squares and rectangles never overlap at all","All four of X's sides must be equal, just as they would be for a square"],
    "Every square is a rectangle, but the premise does not run backwards: most rectangles are not squares. Nothing given decides whether X is one of the square ones.",{});},
  function(){return mcq("Take these premises as given, even though one is false in real life: All fish can fly. A trout is a fish. Is the conclusion \u2018a trout can fly\u2019 validly deduced?",
    "Yes \u2014 the conclusion follows from the premises, so the argument is valid; the problem is the false premise, not the logic",
    ["No \u2014 a false premise automatically makes an argument invalid, however carefully the reasoning is built on it","No \u2014 trout live in water, so the conclusion cannot be reached, because real world facts override whatever the premises say","Yes \u2014 because some trout really can fly, and a conclusion that is true in real life makes the whole argument a valid one"],
    "Validity is about the chain, not the facts. If the premises were true, the conclusion would have to be true \u2014 that is a valid argument built on a false premise.",{});}
]));
E("u5-ci-build",5,["8.21"],1,"gen",function(){
  var p=ri(38,72),m=pick([2,2.5,3,3.5,4,4.5,5]);
  var topic=pick(["a new arena","a later school start","the mayoral race","a cellphone ban in class","a new ferry sailing","a four-day school week"]);
  var phrase=pick(["\\(19\\) times out of \\(20\\)","\\(9\\) times out of \\(10\\)","\\(99\\) times out of \\(100\\)"]);
  var lo=p-m,hi=p+m;
  function rng(x,y){return "\\("+fmt(x)+"\\% \\text{ to } "+fmt(y)+"\\%\\)";}
  return mcq("A poll finds \\("+p+"\\%\\) support for "+topic+", with a margin of error of \\(\\pm "+fmt(m)+"\\) percentage points, accurate "+phrase+". What is the confidence interval for the true level of support?",
    rng(lo,hi),[rng(p,hi),rng(lo,p),rng(p-2*m,p+2*m)],
    "The interval runs the margin of error in BOTH directions from the result: \\("+p+"\\% - "+fmt(m)+" = "+fmt(lo)+"\\%\\) and \\("+p+"\\% + "+fmt(m)+" = "+fmt(hi)+"\\%\\).",{p:p,m:m});
});
E("u5-ci-read-report",5,["8.21"],1,"var",varset([
  function(){return mcq("A survey reports a confidence interval of \\(74.9\\% \\text{ to } 79.1\\%\\), accurate \\(9\\) times out of \\(10\\). What are the margin of error and the confidence level?",
    "Margin of error \\(2.1\\) points; confidence level \\(90\\%\\)",
    ["Margin of error \\(4.2\\) points; confidence level \\(90\\%\\)","Margin of error \\(2.1\\) points; confidence level \\(95\\%\\)","Margin of error \\(77\\) points; confidence level \\(90\\%\\)"],
    "The interval is \\(4.2\\) points wide, so the margin of error is half of that: \\(2.1\\) points either side of the centre, \\(77\\%\\). And \\(9\\) times out of \\(10\\) is a \\(90\\%\\) confidence level.",{});},
  function(){return mcq("A fisheries report gives a \\(90\\%\\) confidence interval for the mean weight of cod of \\(3.0\\) kg to \\(3.4\\) kg. What are the reported mean and the margin of error?",
    "Mean \\(3.2\\) kg; margin of error \\(\\pm 0.2\\) kg",
    ["Mean \\(3.0\\) kg; margin of error \\(\\pm 0.4\\) kg","Mean \\(3.4\\) kg; margin of error \\(\\pm 0.2\\) kg","Mean \\(3.2\\) kg; margin of error \\(\\pm 0.4\\) kg"],
    "The mean is the midpoint: \\(\\frac{3.0 + 3.4}{2} = 3.2\\) kg. The margin of error is half the width: \\(\\frac{3.4 - 3.0}{2} = 0.2\\) kg.",{});},
  function(){return mcq("A survey reports a \\(90\\%\\) confidence level, a margin of error of \\(\\pm 3\\) points, and a confidence interval of \\(57\\%\\) to \\(63\\%\\). What percentage did the survey itself find?",
    "\\(60\\%\\) \u2014 the interval is centred on the survey result",
    ["\\(57\\%\\) \u2014 the bottom of the interval is the result itself","\\(63\\%\\) \u2014 the top of the interval is the result itself","\\(90\\%\\) \u2014 the confidence level is the survey result"],
    "The interval is built as result \\(\\pm\\) margin: \\(60\\% - 3 = 57\\%\\) and \\(60\\% + 3 = 63\\%\\). The reported percentage is the centre, \\(60\\%\\).",{});},
  function(){return mcq("A factory reports that \\(85\\%\\) of its batteries pass a 100-hour test, accurate within \\(\\pm 2.5\\) percentage points, \\(19\\) times out of \\(20\\). What is the confidence interval for the true pass rate?",
    "\\(82.5\\% \\text{ to } 87.5\\%\\)",
    ["\\(85\\% \\text{ to } 87.5\\%\\)","\\(82.5\\% \\text{ to } 85\\%\\)","\\(80\\% \\text{ to } 90\\%\\)"],
    "Apply the margin in both directions: \\(85 - 2.5 = 82.5\\) and \\(85 + 2.5 = 87.5\\).",{});}
]));
E("u2-params-characteristics",2,["4.10"],1,"gen",function(){
  var mode=ri(0,2),a=pick([-3,-2,-1,1,2,3]),b=ri(-8,8)||3,c=ri(-9,9)||4;
  var eq="\\(y = "+(a<0?"-"+Math.abs(a):a)+"x^2"+(b>0?" + "+b+"x":" - "+Math.abs(b)+"x")+(c>0?" + "+c:" - "+Math.abs(c))+"\\)";
  if(mode===0){
    var pool=[-c,b,-b,a,c+2,c-2,c+1,c-1,c+3,c-3,2*c],ds=[];
    pool.forEach(function(d){if(d!==c&&ds.indexOf(d)<0)ds.push(d);});
    var off=4;while(ds.length<3){var cand=c+off;if(cand!==c&&ds.indexOf(cand)<0)ds.push(cand);off=off>0?-off-1:-off+1;}
    var q=mcq("For "+eq+", what is the y-intercept of the graph?","\\("+c+"\\)",ds.slice(0,3).map(function(d){return "\\("+d+"\\)";}),
      "The y-intercept is the constant term, \\(c = "+c+"\\): it is where \\(x = 0\\), so \\(y = "+c+"\\)"+".",{mode:mode,shape:["y-intercept","describe the graph","axis of symmetry"][mode],a:a,b:b,c:c});
    q.figure=parabolaSVG(a,b,c,{});
    return q;
  }
  if(mode===1){
    var up=a>0;
    var good=up?"Opens upward; the vertex is a minimum":"Opens downward; the vertex is a maximum";
    var all=["Opens upward; the vertex is a minimum","Opens upward; the vertex is a maximum","Opens downward; the vertex is a minimum","Opens downward; the vertex is a maximum"];
    var q=mcq("For "+eq+", which statement describes the graph?",good,all.filter(function(x){return x!==good;}),
      "The sign of \\(a\\) decides the opening: \\(a = "+a+"\\)"+(up?" is positive, so the parabola opens upward and its vertex is the lowest point — a minimum.":" is negative, so the parabola opens downward and its vertex is the highest point — a maximum."),{mode:mode,shape:["y-intercept","describe the graph","axis of symmetry"][mode],a:a,b:b,c:c});
    q.figure=parabolaSVG(a,b,c,{});
    return q;
  }
  var k=pick([-4,-3,-2,-1,1,2,3,4]);b=2*a*k;
  eq="\\(y = "+(a<0?"-"+Math.abs(a):a)+"x^2"+(b>0?" + "+b+"x":" - "+Math.abs(b)+"x")+(c>0?" + "+c:" - "+Math.abs(c))+"\\)";
  var ans=-k,pool2=[k,-2*k,b,-b,2*k],ds2=[];
  pool2.forEach(function(d){if(d!==ans&&ds2.indexOf(d)<0)ds2.push(d);});
  var q=mcq("For "+eq+", what is the axis of symmetry?","\\(x = "+ans+"\\)",ds2.slice(0,3).map(function(d){return "\\(x = "+d+"\\)";}),
    "The axis of symmetry is \\(x = \\frac{-b}{2a} = \\frac{-("+b+")}{"+(2*a)+"} = "+ans+"\\)"+".",{mode:mode,shape:["y-intercept","describe the graph","axis of symmetry"][mode],a:a,b:b,c:c,k:k});
  q.figure=parabolaSVG(a,b,c,{});
  return q;
});
E("u2-graph-description",2,["4.14"],2,"gen",function(){
  var a=pick([1,-1,2,-2]),r1=pick([-5,-4,-3,-2,-1,1,2,3]),r2=pick([2,3,4,5,6]);
  if(r1===r2)r2=r2+1;
  var lo=Math.min(r1,r2),hi=Math.max(r1,r2);r1=lo;r2=hi;
  if(r1+r2===0)r2+=2;
  var eq=factT(a,r1,r2);
  var dir=a>0?"upward":"downward",dir2=a>0?"downward":"upward",yi=a*r1*r2;
  function desc(d,x,y,z){return "Opens "+d+"; x-intercepts \\("+x+"\\) and \\("+y+"\\); y-intercept \\("+z+"\\)";}
  var good=desc(dir,r1,r2,yi);
  var wrongs=[desc(dir2,r1,r2,yi),desc(dir,-r2,-r1,yi),desc(dir,r1,r2,-yi)];
  var q=mcq("Which description matches the graph of "+eq+"?",good,wrongs,
    "The sign of the leading coefficient (\\("+a+"\\)) says the parabola opens "+dir+". It crosses the x-axis where each factor is zero: \\(x = "+r1+"\\) and \\(x = "+r2+"\\). Setting \\(x = 0\\) gives the y-intercept: \\("+a+" \\times ("+(-r1)+") \\times ("+(-r2)+") = "+yi+"\\).",{a:a,r1:r1,r2:r2,exp:good});
  q.figure=parabolaSVG(a,-a*(r1+r2),a*r1*r2,{marks:[{x:r1,y:0},{x:r2,y:0},{x:0,y:a*r1*r2}]});
  return q;
});
E("u3-equation-from-roots",3,["4.6"],2,"gen",function(){
  var r1=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5]),r2=pick([-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  if(r2===r1||r2===-r1)r2=r2>0?r2+2:r2-2;
  var B=-(r1+r2),C=r1*r2;
  function eqs(bb,cc){return "\\(x^2"+(bb>0?" + "+bb+"x":bb<0?" - "+Math.abs(bb)+"x":"")+(cc>0?" + "+cc:cc<0?" - "+Math.abs(cc):"")+" = 0\\)";}
  var good=eqs(B,C);
  var wrongs=[eqs(-B,C),eqs(B,-C),eqs(-B,-C)].filter(function(x){return x!==good;});
  return mcq("A quadratic equation in the form \\(x^2 + bx + c = 0\\) has roots \\("+r1+"\\) and \\("+r2+"\\). What is the equation?",good,wrongs,
    "Work backwards: \\((x - ("+r1+"))(x - ("+r2+"))\\) expands to \\(x^2 - ("+(r1+r2)+")x + ("+C+")\\), so \\(b = "+B+"\\) and \\(c = "+C+"\\). The coefficient \\(b\\) is the NEGATIVE of the sum of the roots, and \\(c\\) is their product.",{r1:r1,r2:r2,B:B,C:C,exp:good});
});
E("u6-similar-dimension",6,["6.2"],2,"gen",function(){
  var mode=ri(0,1);
  if(mode===0){
    var dims=pick([[3,4],[4,6],[5,8],[6,9],[4,10],[8,12],[6,10],[10,14]]);
    var w=dims[0],h=dims[1],k=pick([2,3,4]),W=w*k,H=h*k,askW=Math.random()<0.5;
    var ans=askW?W:H,known=askW?H:W;
    return numq("A rectangle "+w+" cm by "+h+" cm is enlarged to a similar rectangle. The "+(askW?"longer":"shorter")+" side of the large rectangle is "+known+" cm. What is the "+(askW?"shorter":"longer")+" side of the large rectangle, in cm?",
      ans,0.011,"Similar shapes keep the same ratio. The scale factor is \\("+known+" \\div "+(askW?h:w)+" = "+k+"\\), so the other side is \\("+(askW?w:h)+" \\times "+k+" = \\)<b>\\("+ans+"\\text{ cm}\\)</b>.",{mode:mode,w:w,h:h,k:k,askW:askW,ans:ans});
  }
  var trip=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17]]);
  var m1=pick([1,2,3]),m2=pick([2,3,4,5]);if(m2===m1)m2=m2+1;
  var j=ri(0,2),l=ri(0,2);if(l===j)l=(j+1)%3;
  var small=trip.map(function(x){return x*m1;}),known=trip[j]*m2,ans=trip[l]*m2;
  function gg2(x,y){while(y){var t=x%y;x=y;y=t;}return x;}
  var gd=gg2(m2,m1),fnum=m2/gd,fden=m1/gd,ftxt=fden===1?""+fnum:"\\frac{"+fnum+"}{"+fden+"}";
  return numq("Two triangles are similar. The smaller has sides \\("+small.join("\\text{ cm}, ")+"\\text{ cm}\\). The larger triangle's side corresponding to the \\("+(trip[j]*m1)+"\\text{ cm}\\) side measures \\("+known+"\\text{ cm}\\). What is the length, in cm, of the larger triangle's side corresponding to the \\("+(trip[l]*m1)+"\\text{ cm}\\) side?",
    ans,0.011,"The scale factor from small to large is \\("+known+" \\div "+(trip[j]*m1)+" = "+ftxt+"\\). Apply it to the \\("+(trip[l]*m1)+"\\text{ cm}\\) side's counterpart: \\("+(trip[l]*m1)+" \\times "+ftxt+" = \\)<b>\\("+ans+"\\text{ cm}\\)</b>.",{mode:mode,trip:trip,m1:m1,m2:m2,j:j,l:l,ans:ans});
});
E("u6-compare-rates",6,["6.16"],2,"gen",function(){
  var ctx=pick([{n:"cyclist",vs:[14,16,18,20,22,24,26,28,30]},{n:"bus",vs:[50,55,60,65,70,75,80,85,90]},{n:"delivery van",vs:[40,45,50,55,60,70,80]},{n:"kayaker",vs:[6,7,8,9,10,11,12]}]);
  var v1=pick(ctx.vs),v2=pick(ctx.vs);if(v2===v1)v2=v1+pick([2,3,4]);
  var t1=ri(2,6),t2=ri(2,6),d1=v1*t1,d2=v2*t2;
  var ans=Math.abs(v1-v2);
  return numq("Two "+ctx.n+"s travel on the same route. The first covers "+d1+" km in "+t1+" hours; the second covers "+d2+" km in "+t2+" hours. How many km/h faster is the faster "+ctx.n+"? (Just the number.)",
    ans,0.011,"Rates first: \\("+d1+" \\div "+t1+" = "+v1+"\\text{ km/h}\\) and \\("+d2+" \\div "+t2+" = "+v2+"\\text{ km/h}\\). The difference is \\("+Math.max(v1,v2)+" - "+Math.min(v1,v2)+" = \\)<b>\\("+ans+"\\text{ km/h}\\)</b>.",{v1:v1,v2:v2,ans:ans});
});
E("u6-rate-isolate",6,["6.23"],1,"gen",function(){
  var mode=ri(0,2);
  if(mode===0){
    var v=pick([25,40,50,60,75,80,90,100]),t=pick([1.5,2,2.5,3,4,5]),d=v*t;
    return numq("A truck drives at a steady "+v+" km/h and covers "+fmt(d)+" km. How many hours does the trip take? (Just the number.)",
      t,0.011,"Isolate the time in \\(d = vt\\): \\(t = \\frac{d}{v} = \\frac{"+fmt(d)+"}{"+v+"} = \\)<b>\\("+fmt(t)+"\\text{ hours}\\)</b>.",{mode:mode,v:v,d:d,ans:t});
  }
  if(mode===1){
    var r=pick([12,15,20,24,30,36,40]),t2=ri(3,9),A=r*t2;
    return numq("A printer produces "+A+" pages in "+t2+" minutes at a steady rate. What is its rate, in pages per minute? (Just the number.)",
      r,0.011,"Rate \\(= \\frac{\\text{amount}}{\\text{time}} = \\frac{"+A+"}{"+t2+"} = \\)<b>\\("+r+"\\text{ pages per minute}\\)</b>.",{mode:mode,A:A,t:t2,ans:r});
  }
  var r2=pick([15,20,25,40,60,80]),t3=ri(4,12),A2=r2*t3;
  return numq("A pump moves water at "+r2+" litres per minute. How many litres does it move in "+t3+" minutes? (Just the number.)",
    A2,0.011,"Amount \\(= \\text{rate} \\times \\text{time} = "+r2+" \\times "+t3+" = \\)<b>\\("+A2+"\\text{ litres}\\)</b>.",{mode:mode,r:r2,t:t3,ans:A2});
});
E("u8-angle-sum-rule",8,["5.5"],1,"var",varset([
  function(){return mcq("The interior angles of a triangle sum to \\(180^\\circ\\), of a quadrilateral to \\(360^\\circ\\), and of a pentagon to \\(540^\\circ\\). Following this pattern, what is the sum of the interior angles of a polygon with \\(n\\) sides?",
    "\\((n - 2) \\times 180^\\circ\\)",
    ["\\(n \\times 180^\\circ\\)","\\((n - 1) \\times 180^\\circ\\)","\\((n + 2) \\times 180^\\circ\\)"],
    "Each added side adds \\(180^\\circ\\), but the count starts at \\(180^\\circ\\) for \\(3\\) sides: the multiplier is always \\(2\\) less than the number of sides, \\((n - 2)\\). Check: pentagon, \\((5 - 2) \\times 180^\\circ = 540^\\circ\\).",{});},
  function(){var q = mcq("Using the rule for the sum of the interior angles, what is the sum for a polygon with 7 sides?",
    "\\(900^\\circ\\)",["\\(1260^\\circ\\)","\\(1080^\\circ\\)","\\(1620^\\circ\\)"],
    "\\((7 - 2) \\times 180^\\circ = 5 \\times 180^\\circ = 900^\\circ\\).",{});q.figure=polySVG(7, false);return q;},
  function(){var q = mcq("Using the rule for the sum of the interior angles, what is the sum for a polygon with 9 sides?",
    "\\(1260^\\circ\\)",["\\(1620^\\circ\\)","\\(1440^\\circ\\)","\\(1980^\\circ\\)"],
    "\\((9 - 2) \\times 180^\\circ = 7 \\times 180^\\circ = 1260^\\circ\\).",{});q.figure=polySVG(9, false);return q;},
  function(){var q = mcq("Using the rule for the sum of the interior angles, what is the sum for a polygon with 11 sides?",
    "\\(1620^\\circ\\)",["\\(1980^\\circ\\)","\\(1800^\\circ\\)","\\(2340^\\circ\\)"],
    "\\((11 - 2) \\times 180^\\circ = 9 \\times 180^\\circ = 1620^\\circ\\).",{});q.figure=polySVG(11, false);return q;},
  function(){var q = mcq("Using the rule for the sum of the interior angles, what is the sum for a polygon with 12 sides?",
    "\\(1800^\\circ\\)",["\\(2160^\\circ\\)","\\(1980^\\circ\\)","\\(2520^\\circ\\)"],
    "\\((12 - 2) \\times 180^\\circ = 10 \\times 180^\\circ = 1800^\\circ\\).",{});q.figure=polySVG(12, false);return q;},
  function(){var q = mcq("Using the rule for the sum of the interior angles, what is the sum for a polygon with 15 sides?",
    "\\(2340^\\circ\\)",["\\(2700^\\circ\\)","\\(2520^\\circ\\)","\\(3060^\\circ\\)"],
    "\\((15 - 2) \\times 180^\\circ = 13 \\times 180^\\circ = 2340^\\circ\\).",{});q.figure=polySVG(15, false);return q;},
  function(){var q = mcq("Using the rule for the sum of the interior angles, what is the sum for a polygon with 20 sides?",
    "\\(3240^\\circ\\)",["\\(3600^\\circ\\)","\\(3420^\\circ\\)","\\(3960^\\circ\\)"],
    "\\((20 - 2) \\times 180^\\circ = 18 \\times 180^\\circ = 3240^\\circ\\).",{});q.figure=polySVG(20, false);return q;}
]));

/* ============ Prior knowledge tranche (November 15, 2026) ============
   Cluster 8 (Geometry prerequisites): two borrowed equation entries
   and seven authored angle and polygon items.
   Provenance (host id: source, verified by draw sweep):
   - u8-pk-solve-two-step: copied from math-9 u5-solve-two-step, indicator 8.18.
   - u8-pk-word-two-step: copied from math-9 u5-word-two-step, indicator 8.22.
   - u8-pk-angle-measure: authored for the Math 2201 PK tranche, placement unevidenced.
   - u8-pk-comp-supp: authored for the Math 2201 PK tranche, placement unevidenced.
   - u8-pk-triangle-sum: authored for the Math 2201 PK tranche, placement unevidenced.
   - u8-pk-polygon-sum: authored for the Math 2201 PK tranche, placement unevidenced.
   - u8-pk-transversal-pairs: authored for the Math 2201 PK tranche, placement unevidenced.
   - u8-pk-transversal-measure: authored for the Math 2201 PK tranche, placement unevidenced.
   - u8-pk-parallel-decision: authored for the Math 2201 PK tranche, placement unevidenced.
   The authored seven are written to the prior knowledge map's skill
   statements for this cluster: no indicator in Math 1201 or Math 9
   on file names angle relationships, so there is no feeder
   placement to borrow against and none is claimed. Diagrammed items
   draw their figures from the draw's own values through the shell's
   diagram helpers, and no figure states the fact the item assesses.
   Math 2201 indicator 2.7 is taught inside Unit 8 of the course
   build, but the pools key on the registry's unitInd, which places
   2.7 in Unit 7; no item moves units over this. Indicator tags are
   support tags, not assessed targets: assessed targets are in
   pkSrc, the full dependent list in pkFor. */
E("u8-pk-solve-two-step", 8, ["5.8"], 2, "gen", function () {
  var form = ri(0, 2);
  if (form === 0) {
    var a = ri(2, 9), x0 = ri(-9, 9); if (x0 === 0) x0 = 4;
    var b = ri(-12, 12); if (b === 0) b = 5;
    var c = a * x0 + b;
    var sol = "Undo the constant first, then undo the multiplication: \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c - b) + " \\\\ x &= " + fmt(x0) + " \\end{aligned} \\] So the solution is <b>\\(x = " + fmt(x0) + "\\)</b>.";
    return numq("Solve the equation \\(" + u5lin(a, b) + " = " + fmt(c) + "\\). What is the value of \\(x\\)?", x0, 0.01, sol, { mode: "ax+b", a: a, b: b, c: c });
  }
  if (form === 1) {
    var a2 = ri(2, 6), k = ri(-6, 6); if (k === 0) k = 3;
    var x1 = a2 * k, b2 = ri(-9, 9); if (b2 === 0) b2 = -4;
    var c2 = k + b2;
    var sol2 = "Undo the constant first, then undo the division: \\[ \\begin{aligned} " + FR("x", a2) + (b2 >= 0 ? "+" + fmt(b2) : "-" + fmt(-b2)) + " &= " + fmt(c2) + " \\\\ " + FR("x", a2) + " &= " + fmt(k) + " \\\\ x &= " + fmt(x1) + " \\end{aligned} \\] So the solution is <b>\\(x = " + fmt(x1) + "\\)</b>.";
    return numq("Solve the equation \\(" + FR("x", a2) + (b2 >= 0 ? " + " + fmt(b2) : " - " + fmt(-b2)) + " = " + fmt(c2) + "\\). What is the value of \\(x\\)?", x1, 0.01, sol2, { mode: "x/a+b", a: a2, b: b2, c: c2 });
  }
  var x2 = ri(-8, 8); if (x2 === 0) x2 = 5;
  var a3 = ri(3, 9), c3 = ri(2, a3 - 1), b3 = (a3 - c3) * x2;
  var sol3 = "Collect the x terms on one side first: \\[ \\begin{aligned} " + fmt(a3) + "x &= " + u5lin(c3, b3) + " \\\\ " + fmt(a3 - c3) + "x &= " + fmt(b3) + " \\\\ x &= " + fmt(x2) + " \\end{aligned} \\] So the solution is <b>\\(x = " + fmt(x2) + "\\)</b>.";
  return numq("Solve the equation \\(" + fmt(a3) + "x = " + u5lin(c3, b3) + "\\). What is the value of \\(x\\)?", x2, 0.01, sol3, { mode: "ax=cx+b", a: a3, b: b3, c: c3 });
}, ["Undo the operations in reverse order: deal with the constant term before the term attached to x.", "First isolate the x term on one side, using the same operation on both sides."]);
E("u8-pk-word-two-step", 8, ["5.8"], 2, "gen", function () {
  var form = ri(0, 2);
  if (form === 0) {
    var a = ri(3, 9), n = ri(3, 14), b = ri(2, 12), c = a * n + b;
    var sol = "Let n be the number of tickets. The cost gives the equation and its solution: \\[ \\begin{aligned} " + fmt(a) + "n+" + fmt(b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "n &= " + fmt(c - b) + " \\\\ n &= " + fmt(n) + " \\end{aligned} \\] So the group bought <b>" + fmt(n) + " tickets</b>.";
    return numq("A group buys tickets that cost $" + fmt(a) + " each, plus a $" + fmt(b) + " booking fee paid once. The total cost is $" + fmt(c) + ". How many tickets did the group buy?", n, 0.01, sol, { mode: "word-tickets", a: a, b: b, c: c });
  }
  if (form === 1) {
    var L = ri(4, 15), w = ri(3, 14), P = 2 * w + 2 * L;
    var sol2 = "Let w be the width. The perimeter gives the equation and its solution: \\[ \\begin{aligned} 2w+" + fmt(2 * L) + " &= " + fmt(P) + " \\\\ 2w &= " + fmt(P - 2 * L) + " \\\\ w &= " + fmt(w) + " \\end{aligned} \\] So the width is <b>" + fmt(w) + " cm</b>.";
    return numq("A rectangle has length " + fmt(L) + " cm and perimeter " + fmt(P) + " cm. What is its width, in centimetres?", w, 0.01, sol2, { mode: "word-perimeter", a: L, b: P });
  }
  var a3 = ri(2, 8), n3 = ri(4, 16), b3 = ri(3, 15), c3 = a3 * n3 + b3;
  var sol3 = "Let n be the number of notebooks. The cost gives the equation and its solution: \\[ \\begin{aligned} " + fmt(a3) + "n+" + fmt(b3) + " &= " + fmt(c3) + " \\\\ " + fmt(a3) + "n &= " + fmt(c3 - b3) + " \\\\ n &= " + fmt(n3) + " \\end{aligned} \\] So Sara bought <b>" + fmt(n3) + " notebooks</b>.";
  return numq("Sara buys notebooks that cost $" + fmt(a3) + " each, plus one pen for $" + fmt(b3) + ". She spends $" + fmt(c3) + " in total. How many notebooks did she buy?", n3, 0.01, sol3, { mode: "word-notebooks", a: a3, b: b3, c: c3 });
}, ["Write an equation for the story first: a rate times the unknown, plus a fixed amount, equals the total.", "First decide what the variable counts, then build the equation from the story."]);
E("u8-pk-angle-measure", 8, ["5.1"], 1, "gen", function () {
  var kind = pick(["acute", "right", "obtuse"]);
  var v = kind === "acute" ? ri(25, 80) : kind === "right" ? 90 : ri(100, 165);
  var rad = v * Math.PI / 180, vx = 80, vy = 175, len = 165;
  var ex = vx + len * Math.cos(rad), ey = vy - len * Math.sin(rad);
  var lx = vx + 88 * Math.cos(rad / 2), ly = vy - 88 * Math.sin(rad / 2);
  var fig = '<svg viewBox="0 0 330 215" width="330" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Angle diagram">'
    + '<line x1="40" y1="' + vy + '" x2="300" y2="' + vy + '" stroke="' + FIG_INK + '" stroke-width="2"/>'
    + '<line x1="' + vx + '" y1="' + vy + '" x2="' + fmt(ex, 1) + '" y2="' + fmt(ey, 1) + '" stroke="' + FIG_INK + '" stroke-width="2"/>'
    + '<path d="M ' + fmt(vx + 46, 1) + ' ' + vy + ' A 46 46 0 0 0 ' + fmt(vx + 46 * Math.cos(rad), 1) + ' ' + fmt(vy - 46 * Math.sin(rad), 1) + '" fill="none" stroke="' + FIG_INK + '" stroke-width="1.6"/>'
    + _txt(lx, ly, v + "°", 13, false) + '</svg>';
  var key = kind === "acute" ? "An acute angle" : kind === "right" ? "A right angle" : "An obtuse angle";
  var others = ["An acute angle", "A right angle", "An obtuse angle", "A straight angle"].filter(function (s) { return s !== key; });
  var q = mcq("An angle is marked in the diagram. Read its measure from the diagram. How is this angle classified?",
    key, others,
    "The diagram labels the angle as " + v + " degrees. An angle less than 90 degrees is acute, an angle of exactly 90 degrees is right, and an angle between 90 and 180 degrees is obtuse. Since " + v + " degrees falls in the " + (kind === "acute" ? "less than 90" : kind === "right" ? "exactly 90" : "between 90 and 180") + " range, it is <b>" + key.toLowerCase() + "</b>.",
    { mode: "pk-angle-classify", v: v });
  q.figure = fig;
  return q;
});
E("u8-pk-comp-supp", 8, ["5.1"], 1, "gen", function () {
  var mode = ri(1, 2);
  if (mode === 1) {
    var a = ri(15, 75), ans = 90 - a;
    return numq("Angle A measures " + a + " degrees. Angle B is complementary to angle A. What is the measure of angle B, in degrees?",
      ans, 0.011,
      "Complementary angles add to 90 degrees. So angle B = 90 - " + a + " = <b>" + ans + " degrees</b>.",
      { mode: "pk-comp", a: a });
  }
  var b = ri(25, 155), ans2 = 180 - b;
  return numq("Angle A measures " + b + " degrees. Angle B is supplementary to angle A. What is the measure of angle B, in degrees?",
    ans2, 0.011,
    "Supplementary angles add to 180 degrees. So angle B = 180 - " + b + " = <b>" + ans2 + " degrees</b>.",
    { mode: "pk-supp", a: b });
});
E("u8-pk-triangle-sum", 8, ["5.3"], 1, "gen", function () {
  var p = ri(25, 85), q = ri(25, 85), tries = 0;
  while (p + q > 160 && tries < 60) { p = ri(25, 85); q = ri(25, 85); tries++; }
  var ans = 180 - p - q;
  return numq("Two angles of a triangle measure " + p + " degrees and " + q + " degrees. What is the measure of the third angle, in degrees?",
    ans, 0.011,
    "The angles of a triangle add to 180 degrees. The third angle is 180 - " + p + " - " + q + " = <b>" + ans + " degrees</b>.",
    { mode: "pk-triangle-sum", p: p, q: q });
});
E("u8-pk-polygon-sum", 8, ["5.5"], 2, "gen", function () {
  var names = { 5: "pentagon", 6: "hexagon", 7: "heptagon", 8: "octagon", 9: "nonagon", 10: "decagon" };
  var mode = ri(1, 2);
  if (mode === 1) {
    var n = ri(5, 10), sum = (n - 2) * 180;
    var q1 = numq("What is the sum of the interior angles of a " + names[n] + ", in degrees?",
      sum, 0.011,
      "A polygon with n sides splits into n - 2 triangles from one vertex, and each triangle contributes 180 degrees. For a " + names[n] + ", n = " + n + ", so the sum is (" + n + " - 2) x 180 = <b>" + sum + " degrees</b>.",
      { mode: "pk-polygon-sum",shape:"angle sum", n: n });
    q1.figure = polySVG(n, false);
    return q1;
  }
  var n2 = pick([5, 6, 8, 9, 10]), one = (n2 - 2) * 180 / n2;
  var q2 = numq("A regular " + names[n2] + " has all interior angles equal. What is the measure of one interior angle, in degrees?",
    one, 0.011,
    "The interior angles of a " + names[n2] + " sum to (" + n2 + " - 2) x 180 = " + ((n2 - 2) * 180) + " degrees. A regular polygon shares this sum equally among its " + n2 + " angles, so one angle is " + ((n2 - 2) * 180) + " / " + n2 + " = <b>" + one + " degrees</b>.",
    { mode: "pk-polygon-one",shape:"one interior angle", n: n2 });
  q2.figure = polySVG(n2, true);
  return q2;
});
E("u8-pk-transversal-measure", 8, ["5.8"], 2, "gen", function () {
  var rels = [
    ["TR", "BL", "alt"], ["TL", "BR", "alt"],
    ["TR", "BR", "same"], ["TL", "BL", "same"],
    ["TR", "TL", "lin"], ["BR", "BL", "lin"]];
  var pr = pick(rels);
  var g = ri(35, 145); if (g === 90) g = 95;
  var ans = pr[2] === "alt" ? g : 180 - g;
  var why = pr[2] === "alt"
    ? "The marked angle and the unknown angle are alternate interior angles, and alternate interior angles formed by parallel lines are equal."
    : pr[2] === "same"
      ? "The marked angle and the unknown angle are same-side interior angles, and same-side interior angles formed by parallel lines are supplementary."
      : "The marked angle and the unknown angle form a linear pair on a straight line, and angles on a straight line are supplementary.";
  var calc = pr[2] === "alt" ? "So the unknown angle is also <b>" + ans + " degrees</b>." : "So the unknown angle is 180 - " + g + " = <b>" + ans + " degrees</b>.";
  var q = numq("Two parallel lines are cut by a transversal. One angle is marked " + g + " degrees and another is marked with a question mark. What is the measure of the unknown angle, in degrees?",
    ans, 0.011,
    why + " " + calc,
    { mode: "pk-transversal-measure", rel: pr[2], g: g });
  q.figure = transversalSVG(pr[0], g + "°", pr[1], "?", {angle:g, parallel:true});
  return q;
});
E("u8-pk-parallel-decision", 8, ["5.9"], 2, "gen", function () {
  var mode = ri(1, 2), parallel = ri(0, 1) === 1;
  var g = ri(40, 140); if (g === 90) g = 100;
  if (mode === 1) {
    var h = parallel ? 180 - g : Math.min(165, Math.max(25, 180 - g + pick([-18, -12, 12, 18])));
    var keyA = parallel
      ? "Yes, because the same-side interior angles add to 180 degrees"
      : "No, because the same-side interior angles do not add to 180 degrees";
    var disA = parallel
      ? ["Yes, because the two marked angles are equal to each other",
         "No, because the same-side interior angles do not add to 180 degrees",
         "No, because parallel lines never form supplementary angles"]
      : ["Yes, because the same-side interior angles in the diagram add to 180 degrees",
         "Yes, because the two marked angles are fairly close in size to each other",
         "No, because the two marked angles are not equal to each other"];
    var qA = mcq("Two lines are cut by a transversal, and the two marked angles are same-side interior angles. Are the two lines parallel?",
      keyA, disA,
      "Same-side interior angles are supplementary exactly when the lines are parallel. Here the marked angles are " + g + " degrees and " + h + " degrees, and " + g + " + " + h + " = " + (g + h) + " degrees. " + (parallel ? "That is 180 degrees, so <b>yes, the lines are parallel</b>." : "That is not 180 degrees, so <b>no, the lines are not parallel</b>."),
      { mode: "pk-parallel-sameside", parallel: parallel });
    qA.figure = transversalSVG("TR", g + "°", "BR", h + "°", {angle:g, angle2:h});
    return qA;
  }
  var h2 = parallel ? g : Math.min(160, Math.max(30, g + pick([-20, -10, 10, 20])));
  var keyB = parallel
    ? "Yes, because the alternate interior angles are equal"
    : "No, because the alternate interior angles are not equal";
  var disB = parallel
    ? ["Yes, because the two marked angles add to 180 degrees",
       "No, because the alternate interior angles are not equal",
       "No, because parallel lines never form equal angles"]
    : ["Yes, because the alternate interior angles are equal",
       "Yes, because the two marked angles are fairly close in size",
       "No, because the two marked angles do not add to 180 degrees"];
  var qB = mcq("Two lines are cut by a transversal, and the two marked angles are alternate interior angles. Are the two lines parallel?",
    keyB, disB,
    "Alternate interior angles are equal exactly when the lines are parallel. Here the marked angles are " + g + " degrees and " + h2 + " degrees. " + (parallel ? "They are equal, so <b>yes, the lines are parallel</b>." : "They are not equal, so <b>no, the lines are not parallel</b>."),
    { mode: "pk-parallel-alt", parallel: parallel });
  qB.figure = transversalSVG("TR", g + "°", "BL", h2 + "°", {angle:g, angle2:h2});
  return qB;
});
E("u8-pk-transversal-pairs", 8, ["5.1"], 1, "var", varset([
  function () {
    var q = mcq("Two parallel lines are cut by a transversal, and two angles are shaded. What is the relationship between the two shaded angles?",
      "Alternate interior angles", ["Same-side interior angles", "A linear pair", "Vertical angles"],
      "The two shaded angles are inside the strip between the parallel lines, on opposite sides of the transversal. The relationship is <b>alternate interior angles</b>.",
      { mode: "pk-transversal-pair", pair: "TR-BL" });
    q.figure = transversalSVG("TR", "", "BL", "", {parallel:true});
    return q;
  },
  function () {
    var q = mcq("Two parallel lines are cut by a transversal, and two angles are shaded. What is the relationship between the two shaded angles?",
      "Alternate interior angles", ["Same-side interior angles", "A linear pair", "Vertical angles"],
      "The two shaded angles are inside the strip between the parallel lines, on opposite sides of the transversal. The relationship is <b>alternate interior angles</b>.",
      { mode: "pk-transversal-pair", pair: "TL-BR" });
    q.figure = transversalSVG("TL", "", "BR", "", {parallel:true});
    return q;
  },
  function () {
    var q = mcq("Two parallel lines are cut by a transversal, and two angles are shaded. What is the relationship between the two shaded angles?",
      "Same-side interior angles", ["Alternate interior angles", "A linear pair", "Vertical angles"],
      "The two shaded angles are inside the strip between the parallel lines, on the same side of the transversal. The relationship is <b>same-side interior angles</b>.",
      { mode: "pk-transversal-pair", pair: "TR-BR" });
    q.figure = transversalSVG("TR", "", "BR", "", {parallel:true});
    return q;
  },
  function () {
    var q = mcq("Two parallel lines are cut by a transversal, and two angles are shaded. What is the relationship between the two shaded angles?",
      "Same-side interior angles", ["Alternate interior angles", "A linear pair", "Vertical angles"],
      "The two shaded angles are inside the strip between the parallel lines, on the same side of the transversal. The relationship is <b>same-side interior angles</b>.",
      { mode: "pk-transversal-pair", pair: "TL-BL" });
    q.figure = transversalSVG("TL", "", "BL", "", {parallel:true});
    return q;
  },
  function () {
    var q = mcq("Two parallel lines are cut by a transversal, and two angles are shaded. What is the relationship between the two shaded angles?",
      "A linear pair", ["Alternate interior angles", "Same-side interior angles", "Vertical angles"],
      "The two shaded angles sit side by side on the same straight line at one intersection. The relationship is <b>a linear pair</b>.",
      { mode: "pk-transversal-pair", pair: "TR-TL" });
    q.figure = transversalSVG("TR", "", "TL", "", {parallel:true});
    return q;
  },
  function () {
    var q = mcq("Two parallel lines are cut by a transversal, and two angles are shaded. What is the relationship between the two shaded angles?",
      "A linear pair", ["Alternate interior angles", "Same-side interior angles", "Vertical angles"],
      "The two shaded angles sit side by side on the same straight line at one intersection. The relationship is <b>a linear pair</b>.",
      { mode: "pk-transversal-pair", pair: "BR-BL" });
    q.figure = transversalSVG("BR", "", "BL", "", {parallel:true});
    return q;
  }
]));
/* Bimodal build additions (Nov 19, 2026): two selected response entries for Unit 8, one contextual triangle angle problem and one parallel lines test, placed on the thinnest Unit 8 indicators. SME-flagged for the specialist pass. */
E("u8-add-gable-angle",8,["5.11"],2,"gen",function(){
  var ok=false,a=0,b=0,key=0,ds=[],tries=0;
  while(!ok&&tries<300){tries++;
    a=ri(22,38);b=ri(22,38);if(a===b)continue;
    key=180-a-b;
    var cands=[180-a,180-b,a+b,90+a,90+b];
    ds=[];var seen={};seen[key]=1;
    for(var i=0;i<cands.length&&ds.length<3;i++){var c=cands[i];if(c>=20&&c<=170&&!seen[c]){seen[c]=1;ds.push(c);}}
    ok=ds.length===3;
  }
  var ctx=pick([
    "The end wall of a house forms a triangle. The two angles at the base of the triangle measure \\("+a+"^\\circ\\) and \\("+b+"^\\circ\\). What is the measure of the angle at the peak?",
    "A tent has a triangular end. The two angles where the end meets the ground measure \\("+a+"^\\circ\\) and \\("+b+"^\\circ\\). What is the measure of the angle at the top of the tent end?",
    "A triangular garden bed has two corners that measure \\("+a+"^\\circ\\) and \\("+b+"^\\circ\\). What is the measure of the third corner?"]);
  var q=mcq(ctx,
    key+" degrees",ds.map(function(d){return d+" degrees";}),
    "The interior angles of a triangle add to 180 degrees. \\[ \\begin{aligned} \\text{Third angle} &= 180 - "+a+" - "+b+" \\\\ &= "+key+" \\end{aligned} \\] The third angle is <b>"+key+" degrees</b>.",
    {a:a,b:b});
  q.figure=triAngSVG(a,b,key,{ang:[a+"°",b+"°","?"]});
  return q;
});
E("u8-add-parallel-decision",8,["5.9"],2,"gen",function(){
  var mode=pick(["co","alt"]);
  var parallel=Math.random()<0.5;
  var x=0,y=0,key="",ds=[],sol="",q=null;
  if(mode==="co"){
    x=ri(96,140);
    y=parallel?180-x:180-x+pick([-16,-12,-8,8,12,16]);
    if(parallel){
      key="Yes, the lines are parallel because the co-interior angles add to 180 degrees";
      ds=["Yes, the lines are parallel because the co-interior angles are equal in measure",
          "No, the lines are not parallel because co-interior angles must be equal in measure",
          "No, the lines are not parallel because the co-interior angles add to 180 degrees"];
    }else{
      key="No, the lines are not parallel because the co-interior angles do not add to 180 degrees";
      ds=["No, the lines are not parallel because the co-interior angles are not equal in measure",
          "Yes, the lines are parallel because the co-interior angles do not add to 180 degrees",
          "Yes, the lines are parallel because the co-interior angles are fairly close in measure"];
    }
    sol="Co-interior angles between parallel lines are supplementary, so they must add to 180 degrees. Here \\("+x+" + "+y+" = "+(x+y)+"\\). "+(parallel?"That is 180 degrees, so <b>yes, the lines are parallel</b>.":"That is not 180 degrees, so <b>no, the lines are not parallel</b>.");
    q=mcq("Two lines are cut by a transversal. The co-interior angles on the same side of the transversal measure \\("+x+"^\\circ\\) and \\("+y+"^\\circ\\). Are the lines parallel?",
      key,ds,sol,{mode:mode,parallel:parallel,x:x,y:y});
    q.figure=transversalSVG("TR",x+"°","BR",y+"°",{angle:x, angle2:y});
    return q;
  }
  x=ri(80,150);
  y=parallel?x:x+pick([-18,-12,-9,9,12,18]);
  if(parallel){
    key="Yes, the lines are parallel because the alternate interior angles are equal in measure";
    ds=["Yes, the lines are parallel because the alternate interior angles add to 180 degrees",
        "No, the lines are not parallel because alternate interior angles must add to 180 degrees",
        "No, the lines are not parallel because the alternate interior angles are equal in measure"];
  }else{
    key="No, the lines are not parallel because the alternate interior angles are not equal in measure";
    ds=["No, the lines are not parallel because the alternate interior angles do not add to 180 degrees",
        "Yes, the lines are parallel because the alternate interior angles are not equal in measure",
        "Yes, the lines are parallel because the alternate interior angles are fairly close in measure"];
  }
  sol="Alternate interior angles between parallel lines are equal. Here the angles measure \\("+x+"^\\circ\\) and \\("+y+"^\\circ\\). "+(parallel?"They are equal, so <b>yes, the lines are parallel</b>.":"They are not equal, so <b>no, the lines are not parallel</b>.");
  q=mcq("Two lines are cut by a transversal. The alternate interior angles measure \\("+x+"^\\circ\\) and \\("+y+"^\\circ\\). Are the lines parallel?",
    key,ds,sol,{mode:mode,parallel:parallel,x:x,y:y});
  q.figure=transversalSVG("TR",x+"°","BL",y+"°",{angle:x, angle2:y});
  return q;
});
/* ============ Class A completion build (November 22, 2026) ============
   New entries for indicator 5.10: identifying and correcting errors
   in a given solution to a problem involving measures of angles.
   Manifest lines for these entries are at the top of this file with
   the other manifests. */
E("u8-error-var",8,["5.10"],2,"var",varset([
  function(){return mcq("Two parallel lines are cut by a transversal. One angle measures \\(118^\\circ\\). A student finds the co-interior angle on the same side of the transversal as follows. Step 1: Co-interior angles are equal. Step 2: So the co-interior angle is \\(118^\\circ\\). Which statement identifies the error?",
    "Step 1 is wrong: co-interior angles are supplementary, not equal",
    ["Step 2 is wrong: the angle should be doubled to 236 degrees","Step 1 is wrong: co-interior angles are complementary, not equal","There is no error: the co-interior angle really is 118 degrees"],
    "Co-interior angles between parallel lines add to \\(180^\\circ\\); they are supplementary, not equal. The correct measure is \\(180 - 118 = 62^\\circ\\). So <b>Step 1 is wrong: co-interior angles are supplementary, not equal</b>.",{});},
  function(){return mcq("A student finds the third angle of a triangle whose other angles measure \\(64^\\circ\\) and \\(57^\\circ\\). Step 1: The angles of a triangle add to \\(180^\\circ\\), so the third angle is \\(180 - 64 - 57\\). Step 2: \\(180 - 64 - 57 = 69\\). Step 3: The third angle is \\(69^\\circ\\). Which statement identifies the error?",
    "Step 2 is wrong: 180 - 64 - 57 equals 59, not 69 degrees",
    ["Step 1 is wrong: the angles of a triangle add to 360 degrees","Step 3 is wrong: the third angle should be doubled to 138 degrees","There is no error: the third angle really is 69 degrees"],
    "The method in Step 1 is right, but the subtraction in Step 2 is not: \\(180 - 64 - 57 = 59\\). The third angle is \\(59^\\circ\\). So <b>Step 2 is wrong: 180 - 64 - 57 equals 59, not 69 degrees</b>.",{});},
  function(){return mcq("Two lines are cut by a transversal. The lines are not parallel. One angle measures \\(96^\\circ\\). A student writes: the alternate interior angle is also \\(96^\\circ\\), because alternate interior angles are equal. Which statement identifies the error?",
    "The solution assumes the lines are parallel, but they are not parallel",
    ["The other angle should be 84 degrees, because alternate interior angles are supplementary","Alternate interior angles are never equal, even when the lines are parallel","There is no error: alternate interior angles are always equal"],
    "Alternate interior angles are equal only when the two lines are parallel. These lines are not parallel, so the equality cannot be used and the other angle cannot be found from the given one. <b>The solution assumes the lines are parallel, but they are not parallel</b>.",{});},
  function(){return mcq("A student finds the sum of the interior angles of a hexagon. Step 1: Use \\((n - 2) \\times 180^\\circ\\). Step 2: For a hexagon, \\(n = 6\\), so \\((6 - 2) \\times 180^\\circ = 4 \\times 180^\\circ\\). Step 3: \\(4 \\times 180^\\circ = 620^\\circ\\), so the sum is \\(620^\\circ\\). Which statement identifies the error?",
    "Step 3 is wrong: 4 times 180 degrees equals 720 degrees, not 620 degrees",
    ["Step 1 is wrong: the formula is n times 180 degrees, not (n - 2) times 180 degrees","Step 2 is wrong: a hexagon has 5 sides, so n should be 5","There is no error: the sum for a hexagon really is 620 degrees"],
    "The formula and the substitution are right, but the multiplication in Step 3 is not: \\(4 \\times 180 = 720\\). The sum of the interior angles of a hexagon is \\(720^\\circ\\). So <b>Step 3 is wrong: 4 times 180 degrees equals 720 degrees, not 620 degrees</b>.",{});}
]));
E("u8-error-gen",8,["5.10"],2,"gen",function(){
  var mode=ri(0,3);
  var opts={
    s1:"Step 1, where the relationship between the angles is stated",
    s2:"Step 2, where the given angle is substituted into the relationship",
    s3:"Step 3, where the arithmetic gives the final angle measure",
    none:"There is no error; the worked solution is correct"};
  if(mode===0){
    var a=pick([100,105,110,115,118,120,125,130,135,140,145,150,155,160]);
    var correct=180-a;
    return mcq("Two parallel lines are cut by a transversal. One angle measures \\("+a+"^\\circ\\). A student finds the co-interior angle on the same side of the transversal. Step 1: Co-interior angles are equal. Step 2: The co-interior angle equals the given angle. Step 3: The co-interior angle is \\("+a+"^\\circ\\). Where is the error in the student's solution?",
      opts.s1,[opts.s2,opts.s3,opts.none],
      "Co-interior angles between parallel lines are supplementary: they add to \\(180^\\circ\\), they are not equal. The relationship stated at the start is the wrong one, and every later step follows from it. The correct measure is \\(180 - "+a+" = "+correct+"^\\circ\\). The error is in <b>Step 1, where the relationship between the angles is stated</b>.",
      {mode:mode,a:a,correct:correct});
  }
  if(mode===1){
    var a2=pick([100,105,110,115,118,120,125,130,135,140,145,150,155,160]);
    var correct2=180-a2;
    var w=correct2+(Math.random()<0.5?10:-10);
    return mcq("Two parallel lines are cut by a transversal. One angle measures \\("+a2+"^\\circ\\). A student finds the co-interior angle on the same side of the transversal. Step 1: Co-interior angles are supplementary, so the two angles add to \\(180^\\circ\\). Step 2: The co-interior angle is \\(180 - "+a2+"\\). Step 3: \\(180 - "+a2+" = "+w+"\\), so the co-interior angle is \\("+w+"^\\circ\\). Where is the error in the student's solution?",
      opts.s3,[opts.s1,opts.s2,opts.none],
      "The relationship in Step 1 is correct, and Step 2 substitutes the given angle correctly. The subtraction in the last step is where it fails: \\(180 - "+a2+" = "+correct2+"\\), not \\("+w+"\\). The co-interior angle is \\("+correct2+"^\\circ\\). The error is in <b>Step 3, where the arithmetic gives the final angle measure</b>.",
      {mode:mode,a:a2,correct:correct2,w:w});
  }
  if(mode===2){
    var a3=pick([35,40,45,50,55,60,65,70,75,80]);
    var supp=180-a3;
    return mcq("Two parallel lines are cut by a transversal. One angle measures \\("+a3+"^\\circ\\). A student finds the alternate interior angle. Step 1: Alternate interior angles are supplementary, so the two angles add to \\(180^\\circ\\). Step 2: The alternate interior angle is \\(180 - "+a3+"\\). Step 3: \\(180 - "+a3+" = "+supp+"\\), so the alternate interior angle is \\("+supp+"^\\circ\\). Where is the error in the student's solution?",
      opts.s1,[opts.s2,opts.s3,opts.none],
      "Alternate interior angles between parallel lines are equal, not supplementary. The relationship stated at the start is the wrong one, so the subtraction that follows does not apply. The alternate interior angle is \\("+a3+"^\\circ\\). The error is in <b>Step 1, where the relationship between the angles is stated</b>.",
      {mode:mode,a:a3,correct:a3});
  }
  var a4=pick([40,45,50,55,60,65,70,75,80,85]);
  var supp4=180-a4;
  return mcq("Two parallel lines are cut by a transversal. One angle measures \\("+a4+"^\\circ\\). A student finds the corresponding angle in the matching position at the other line. Step 1: Corresponding angles are equal. Step 2: So the corresponding angle is \\(180 - "+a4+"\\). Step 3: \\(180 - "+a4+" = "+supp4+"\\), so the corresponding angle is \\("+supp4+"^\\circ\\). Where is the error in the student's solution?",
    opts.s2,[opts.s1,opts.s3,opts.none],
    "Step 1 states the right relationship: corresponding angles between parallel lines are equal. The failure comes next, where the given angle is replaced by its supplement instead of being used directly. The corresponding angle is \\("+a4+"^\\circ\\). The error is in <b>Step 2, where the given angle is substituted into the relationship</b>.",
    {mode:mode,a:a4,correct:a4});
});
E("u8-error-num",8,["5.10"],2,"gen",function(){
  var mode=ri(0,3);
  if(mode===0){
    var a=ri(25,80),b=ri(25,80),tries=0;
    while(a+b>150&&tries<40){a=ri(25,80);b=ri(25,80);tries++;}
    if(a+b>150){a=50;b=60;}
    var correct=180-a-b;
    var w=correct+(Math.random()<0.5?10:-10);
    return numq("In a triangle, two angles measure \\("+a+"^\\circ\\) and \\("+b+"^\\circ\\). A student writes: third angle \\(= 180 - "+a+" - "+b+" = "+w+"^\\circ\\). The student's answer is wrong. What is the correct measure of the third angle, in degrees?",
      correct,0.011,
      "The student's method is right but the arithmetic is wrong. Subtract both given angles from \\(180^\\circ\\): \\[ \\begin{aligned} \\text{third angle} &= 180 - "+a+" - "+b+" \\\\ &= "+correct+"^\\circ \\end{aligned} \\] The correct measure is <b>"+correct+" degrees</b>.",
      {mode:mode,a:a,b:b,correct:correct,w:w});
  }
  if(mode===1){
    var a2=pick([100,105,110,115,118,120,125,130,135,140,145,150,155,160]);
    var correct2=180-a2;
    return numq("Two parallel lines are cut by a transversal. One angle measures \\("+a2+"^\\circ\\). A student writes: the co-interior angle is also \\("+a2+"^\\circ\\), because co-interior angles are equal. The student's answer is wrong. What is the correct measure of the co-interior angle, in degrees?",
      correct2,0.011,
      "Co-interior angles between parallel lines are supplementary, not equal. Subtract the given angle from \\(180^\\circ\\): \\[ \\begin{aligned} \\text{co-interior angle} &= 180 - "+a2+" \\\\ &= "+correct2+"^\\circ \\end{aligned} \\] The correct measure is <b>"+correct2+" degrees</b>.",
      {mode:mode,a:a2,correct:correct2});
  }
  if(mode===2){
    var a3=ri(25,155);
    if(a3===90)a3=95;
    var correct3=180-a3;
    var w3=a3<90?90-a3:a3;
    var err=a3<90?"treating the angles as complementary":"treating the angles as vertically opposite";
    return numq("Two angles sit on a straight line. One of them measures \\("+a3+"^\\circ\\). A student writes: the other angle is \\("+w3+"^\\circ\\), found by "+err+". The student's answer is wrong. What is the correct measure of the other angle, in degrees?",
      correct3,0.011,
      "Angles on a straight line are supplementary: they add to \\(180^\\circ\\). Subtract the given angle from \\(180^\\circ\\): \\[ \\begin{aligned} \\text{other angle} &= 180 - "+a3+" \\\\ &= "+correct3+"^\\circ \\end{aligned} \\] The correct measure is <b>"+correct3+" degrees</b>.",
      {mode:mode,a:a3,correct:correct3,w:w3});
  }
  var a4=ri(25,75),b4=ri(25,75);
  var wrong=180-a4-b4;
  var correct4=a4+b4;
  return numq("In a triangle, two interior angles measure \\("+a4+"^\\circ\\) and \\("+b4+"^\\circ\\). A student finds the exterior angle at the third vertex by writing: exterior angle \\(= 180 - "+a4+" - "+b4+" = "+wrong+"^\\circ\\). The student's answer is wrong. What is the correct measure of the exterior angle, in degrees?",
    correct4,0.011,
    "The student's calculation finds the third interior angle, not the exterior angle. An exterior angle of a triangle equals the sum of the two non-adjacent interior angles: \\[ \\begin{aligned} \\text{exterior angle} &= "+a4+" + "+b4+" \\\\ &= "+correct4+"^\\circ \\end{aligned} \\] The correct measure is <b>"+correct4+" degrees</b>.",
    {mode:mode,a:a4,b:b4,correct:correct4,w:wrong});
});

/* ============ Class B build (November 22, 2026) ============
   New entries for indicator 5.2: verifying, with examples, that
   if lines are not parallel, the angle properties do not apply.
   Authored CR-first: the written forms do the calculation that
   shows a named property failing. Manifest lines for these
   entries are at the top of this file with the other manifests. */
E("u8-nonpar-num",8,["5.2"],2,"gen",function(){
  var mode=ri(0,2);
  if(mode===0){
    var A=ri(95,160),off=ri(6,30)*(Math.random()<0.5?-1:1),B=A+off,tries=0;
    while((B<40||B>175)&&tries<40){off=ri(6,30)*(Math.random()<0.5?-1:1);B=A+off;tries++;}
    var diff=Math.abs(A-B);
    return numq("Two lines are cut by a transversal. The lines are not parallel. A pair of corresponding angles measures \\("+A+"^\\circ\\) and \\("+B+"^\\circ\\). If the lines were parallel, corresponding angles would be equal. By how many degrees do the two measures differ?",
      diff,0.011,
      "Corresponding angles are equal only when the lines are parallel. Here the measures are \\("+A+"^\\circ\\) and \\("+B+"^\\circ\\): \\[ \\begin{aligned} "+Math.max(A,B)+" - "+Math.min(A,B)+" &= "+diff+" \\end{aligned} \\] The measures are not equal, so the property fails for these lines. The two measures differ by <b>"+diff+" degrees</b>.",
      {mode:mode,A:A,B:B,diff:diff});
  }
  if(mode===1){
    var A2=ri(60,150),B2=ri(60,150),tries2=0;
    while((A2+B2===180||A2+B2<140||A2+B2>220)&&tries2<60){B2=ri(60,150);tries2++;}
    var S=A2+B2,miss=Math.abs(S-180);
    return numq("Two lines are cut by a transversal. The lines are not parallel. A pair of co-interior angles measures \\("+A2+"^\\circ\\) and \\("+B2+"^\\circ\\). If the lines were parallel, co-interior angles would be supplementary. By how many degrees does the sum of the two measures miss \\(180^\\circ\\)?",
      miss,0.011,
      "Co-interior angles are supplementary only when the lines are parallel. Add the two measures and compare with \\(180^\\circ\\): \\[ \\begin{aligned} "+A2+" + "+B2+" &= "+S+" \\\\ |"+S+" - 180| &= "+miss+" \\end{aligned} \\] The sum is not \\(180^\\circ\\), so the property fails for these lines. The sum misses \\(180^\\circ\\) by <b>"+miss+" degrees</b>.",
      {mode:mode,A:A2,B:B2,S:S,miss:miss});
  }
  var A3=ri(45,140),off3=ri(6,30)*(Math.random()<0.5?-1:1),B3=A3+off3,tries3=0;
  while((B3<30||B3>170)&&tries3<40){off3=ri(6,30)*(Math.random()<0.5?-1:1);B3=A3+off3;tries3++;}
  var diff3=Math.abs(A3-B3);
  return numq("Two lines are cut by a transversal. The lines are not parallel. A pair of alternate interior angles measures \\("+A3+"^\\circ\\) and \\("+B3+"^\\circ\\). If the lines were parallel, alternate interior angles would be equal. By how many degrees do the two measures differ?",
    diff3,0.011,
    "Alternate interior angles are equal only when the lines are parallel. Here the measures are \\("+A3+"^\\circ\\) and \\("+B3+"^\\circ\\): \\[ \\begin{aligned} "+Math.max(A3,B3)+" - "+Math.min(A3,B3)+" &= "+diff3+" \\end{aligned} \\] The measures are not equal, so the property fails for these lines. The two measures differ by <b>"+diff3+" degrees</b>.",
    {mode:mode,A:A3,B:B3,diff:diff3});
});
E("u8-nonpar-pick",8,["5.2"],2,"var",varset([
  function(){return mcq("Which example shows that the angle properties of parallel lines do not apply when the lines are not parallel?",
    "Two non-parallel lines are cut by a transversal, and a pair of corresponding angles measures \\(118^\\circ\\) and \\(104^\\circ\\): corresponding angles are equal only for parallel lines, and here they are not equal",
    ["Two parallel lines are cut by a transversal, and a pair of corresponding angles measures \\(118^\\circ\\) and \\(118^\\circ\\), exactly the matching pair the property describes for parallel lines",
     "Two non-parallel lines are cut by a transversal, and a pair of vertically opposite angles measures \\(104^\\circ\\) and \\(104^\\circ\\), which are equal to each other at the crossing",
     "Two parallel lines are cut by a transversal, and a pair of co-interior angles measures \\(105^\\circ\\) and \\(75^\\circ\\), which add to \\(180^\\circ\\) as the property requires"],
    "The demonstrating example needs non-parallel lines and a property failing: corresponding angles of \\(118^\\circ\\) and \\(104^\\circ\\) are not equal, so the parallel-line property does not hold. Vertically opposite angles are equal for any two lines, parallel or not, so that example shows nothing about parallel lines. The other two examples have parallel lines, where the properties are supposed to hold. The demonstrating example is the one with corresponding angles of <b>\\(118^\\circ\\) and \\(104^\\circ\\)</b>.",
    {});},
  function(){return mcq("Which example shows that the angle properties of parallel lines do not apply when the lines are not parallel?",
    "Two non-parallel lines are cut by a transversal, and a pair of co-interior angles measures \\(96^\\circ\\) and \\(71^\\circ\\): co-interior angles are supplementary only for parallel lines, and \\(96 + 71 = 167\\), not \\(180\\)",
    ["Two parallel lines are cut by a transversal, and a pair of alternate interior angles measures \\(83^\\circ\\) and \\(83^\\circ\\), a matching pair, exactly as the property states for parallel lines",
     "Two non-parallel lines are cut by a transversal, and a pair of vertically opposite angles measures \\(71^\\circ\\) and \\(71^\\circ\\), which are equal to each other at the crossing",
     "In a triangle drawn beside the lines, the three interior angles measure \\(55^\\circ\\), \\(65^\\circ\\) and \\(60^\\circ\\), and they add to \\(180^\\circ\\) in the usual way for triangles"],
    "Co-interior angles between parallel lines must add to \\(180^\\circ\\). Here they add to \\(167^\\circ\\), so the property fails, and it fails because the lines are not parallel. The triangle angle sum is a different property that holds for every triangle, and vertically opposite angles are equal for any lines at all. The demonstrating example is the one with co-interior angles of <b>\\(96^\\circ\\) and \\(71^\\circ\\)</b>.",
    {});},
  function(){return mcq("Which example shows that the angle properties of parallel lines do not apply when the lines are not parallel?",
    "Two non-parallel lines are cut by a transversal, and a pair of alternate interior angles measures \\(64^\\circ\\) and \\(81^\\circ\\): alternate interior angles are equal only for parallel lines, and here they are not equal",
    ["Two parallel lines are cut by a transversal, and a pair of alternate interior angles measures \\(64^\\circ\\) and \\(64^\\circ\\), a matching pair, exactly as the property states for parallel lines",
     "Two non-parallel lines are cut by a transversal, and one angle of \\(81^\\circ\\) sits beside an angle of \\(99^\\circ\\) on a straight line, and the two add to \\(180^\\circ\\) along the line",
     "Two parallel lines are cut by a transversal, and a pair of corresponding angles measures \\(81^\\circ\\) and \\(81^\\circ\\), exactly the matching pair the property describes for parallel lines"],
    "Alternate interior angles are equal only when the lines are parallel; \\(64^\\circ\\) and \\(81^\\circ\\) are not equal, so the property fails for these non-parallel lines. Angles on a straight line add to \\(180^\\circ\\) for any lines, so that example demonstrates nothing about parallel lines. The demonstrating example is the one with alternate interior angles of <b>\\(64^\\circ\\) and \\(81^\\circ\\)</b>.",
    {});},
  function(){return mcq("A student looks at a diagram of two lines cut by a transversal and says the lines must be parallel because the corresponding angles look equal. Which measurement would show that the student is wrong?",
    "Measuring the corresponding angles as \\(121^\\circ\\) and \\(119^\\circ\\): the measures are close, but they are not equal, so the lines are not parallel and the property cannot be assumed",
    ["Measuring the corresponding angles as \\(121^\\circ\\) and \\(121^\\circ\\): equal corresponding angles are a test for parallel lines, and this measurement would confirm the lines are parallel",
     "Measuring a pair of co-interior angles as \\(121^\\circ\\) and \\(59^\\circ\\): the measures add to \\(180^\\circ\\), which is the supplementary test, and it would confirm the lines are parallel",
     "Measuring one angle as \\(121^\\circ\\) and the angle beside it on a straight line as \\(59^\\circ\\): the pair adds to \\(180^\\circ\\) along any straight line, whatever the two lines do"],
    "Looks are not a test. Corresponding angles of \\(121^\\circ\\) and \\(119^\\circ\\) differ by \\(2^\\circ\\), so they are not equal, the lines are not parallel, and the property the student wanted to use does not apply. The first two measurements would each confirm the lines are parallel, and angles on a straight line are supplementary for any diagram. The measurement that shows the student wrong is <b>\\(121^\\circ\\) and \\(119^\\circ\\)</b>.",
    {});}
]));
E("u8-nonpar-explain",8,["5.2"],2,"var",varset([
  function(){return textq("Two lines are cut by a transversal. The lines are not parallel. A pair of corresponding angles measures \\(132^\\circ\\) and \\(117^\\circ\\). A student claims the two angles must be equal because corresponding angles are equal. Use the measures to show that the claim fails, and state what would have to be true for the property to apply.",
    ["The measures are 132 degrees and 117 degrees, which differ by 15 degrees, so the angles are not equal. Corresponding angles are equal only when the lines are parallel; for the property to apply, the lines would have to be parallel and the measures exactly equal"],
    "<b>Model answer:</b> The two measures are \\(132^\\circ\\) and \\(117^\\circ\\). They are not equal: \\(132 - 117 = 15\\), so the angles differ by \\(15^\\circ\\), and the claim that they must be equal fails on these measures. Corresponding angles are equal only when the two lines are parallel. For the property to apply here, the lines would have to be parallel, and then the two corresponding measures would be exactly equal.<br><br><b>Marking points:</b> 1 mark for comparing the measures and showing they are not equal (a difference of \\(15^\\circ\\)). 1 mark for stating the condition: the property holds only for parallel lines, where the measures would be exactly equal.",
    {});},
  function(){return textq("Two lines are cut by a transversal. The lines are not parallel. A pair of co-interior angles measures \\(88^\\circ\\) and \\(79^\\circ\\). A student claims the two angles must add to \\(180^\\circ\\) because co-interior angles are supplementary. Use the measures to show that the claim fails, and state what would have to be true for the property to apply.",
    ["The measures add to 88 + 79 = 167 degrees, not 180 degrees, so they are not supplementary. Co-interior angles are supplementary only when the lines are parallel; for the property to apply, the lines would have to be parallel and the measures would add to exactly 180 degrees"],
    "<b>Model answer:</b> Add the measures: \\(88 + 79 = 167\\). The sum is \\(167^\\circ\\), not \\(180^\\circ\\), so the angles are not supplementary, and the claim fails on these measures. Co-interior angles are supplementary only when the two lines are parallel. For the property to apply here, the lines would have to be parallel, and then the two co-interior measures would add to exactly \\(180^\\circ\\).<br><br><b>Marking points:</b> 1 mark for adding the measures and showing the sum is \\(167^\\circ\\), not \\(180^\\circ\\). 1 mark for stating the condition: the property holds only for parallel lines, where the measures would add to exactly \\(180^\\circ\\).",
    {});},
  function(){return textq("Two lines are cut by a transversal. The lines are not parallel. A pair of alternate interior angles measures \\(64^\\circ\\) and \\(81^\\circ\\). A student claims the two angles must be equal because alternate interior angles are equal. Use the measures to show that the claim fails, and state what would have to be true for the property to apply.",
    ["The measures are 64 degrees and 81 degrees, which differ by 17 degrees, so the angles are not equal. Alternate interior angles are equal only when the lines are parallel; for the property to apply, the lines would have to be parallel and the measures exactly equal"],
    "<b>Model answer:</b> The two measures are \\(64^\\circ\\) and \\(81^\\circ\\). They are not equal: \\(81 - 64 = 17\\), so the angles differ by \\(17^\\circ\\), and the claim that they must be equal fails on these measures. Alternate interior angles are equal only when the two lines are parallel. For the property to apply here, the lines would have to be parallel, and then the two measures would be exactly equal.<br><br><b>Marking points:</b> 1 mark for comparing the measures and showing they are not equal (a difference of \\(17^\\circ\\)). 1 mark for stating the condition: the property holds only for parallel lines, where the measures would be exactly equal.",
    {});}
]));

/* --- 5.7: construct parallel lines, given a compass or a
   protractor, and explain the strategy used. Folded into this
   build by Jason's reclassification (November 22, 2026): written
   construction items whose model solutions carry the full step
   sequence, so another student could replicate the line. --- */
E("u8-construct-compass",8,["5.7"],2,"var",varset([
  function(){return textq("A line \\(l\\) and a point \\(P\\) not on the line are given. Using a compass and a straightedge, construct the line through \\(P\\) parallel to \\(l\\), by copying a corresponding angle. Explain the steps of your construction in order, so that another student could replicate the line exactly, and say why the construction works.",
    ["Step 1: Draw a transversal through P that crosses line l at a point Q. Step 2: With the compass centred at Q, draw an arc that crosses the transversal and line l, marking the corresponding angle at Q. Step 3: Keeping the same compass width, centre the compass at P and draw the same arc, crossing the transversal. Step 4: Set the compass to the width of the first arc, the distance between its two crossing points, and mark that width on the arc at P. Step 5: Draw the line through P and the marked point. The line is parallel to l because the corresponding angles are equal"],
    "<b>Model answer:</b> Step 1: Draw a transversal through \\(P\\) that crosses line \\(l\\) at a point \\(Q\\). Step 2: With the compass centred at \\(Q\\), draw an arc that crosses the transversal and line \\(l\\); this arc marks the corresponding angle at \\(Q\\). Step 3: Keeping the same compass width, centre the compass at \\(P\\) and draw the same arc, crossing the transversal on the same side. Step 4: Set the compass to the width of the first arc, the distance between the two points where it crosses the transversal and line \\(l\\), and mark that width on the arc at \\(P\\). Step 5: Use the straightedge to draw the line through \\(P\\) and the marked point. The construction works because the angle at \\(P\\) is an exact copy of the angle at \\(Q\\): the corresponding angles are equal, so the line through \\(P\\) is parallel to \\(l\\).<br><br><b>Marking points:</b> 1 mark for drawing a transversal through \\(P\\) and marking the angle at \\(Q\\) with a compass arc. 1 mark for copying the angle at \\(P\\): same radius first, then the arc width transferred with the compass. 1 mark for drawing the line through \\(P\\) and the marked point, with the reason: equal corresponding angles make the lines parallel.",
    {});},
  function(){return textq("A line \\(m\\) and a point \\(A\\) not on the line are given. Using a compass and a straightedge, construct the line through \\(A\\) parallel to \\(m\\), by copying an alternate interior angle. Explain the steps of your construction in order, so that another student could replicate the line exactly, and say why the construction works.",
    ["Step 1: Draw a transversal through A that crosses line m at a point B. Step 2: With the compass centred at B, draw an arc marking the interior angle on one side of the transversal. Step 3: Keeping the same compass width, centre the compass at A and draw the same arc on the opposite side of the transversal, inside the pair of lines. Step 4: Set the compass to the width of the first arc and mark that width on the arc at A. Step 5: Draw the line through A and the marked point. The line is parallel to m because the alternate interior angles are equal"],
    "<b>Model answer:</b> Step 1: Draw a transversal through \\(A\\) that crosses line \\(m\\) at a point \\(B\\). Step 2: With the compass centred at \\(B\\), draw an arc that crosses the transversal and line \\(m\\), marking the interior angle on one side of the transversal. Step 3: Keeping the same compass width, centre the compass at \\(A\\) and draw the same arc on the opposite side of the transversal, so the two marked angles sit in alternate interior positions. Step 4: Set the compass to the width of the first arc, the distance between its two crossing points, and mark that width on the arc at \\(A\\). Step 5: Use the straightedge to draw the line through \\(A\\) and the marked point. The construction works because the angle at \\(A\\) is an exact copy of the angle at \\(B\\): the alternate interior angles are equal, so the line through \\(A\\) is parallel to \\(m\\).<br><br><b>Marking points:</b> 1 mark for drawing a transversal through \\(A\\) and marking the interior angle at \\(B\\) with a compass arc. 1 mark for copying the angle at \\(A\\) in the alternate (opposite side) position: same radius first, then the arc width transferred. 1 mark for drawing the line through \\(A\\) and the marked point, with the reason: equal alternate interior angles make the lines parallel.",
    {});},
  function(){return textq("On a workshop drawing, line \\(s\\) shows the front edge of a workbench, and point \\(T\\) marks where a guide rail must pass. Using a compass and a straightedge, construct the line through \\(T\\) parallel to \\(s\\), so the rail will run parallel to the edge. Explain the steps of your construction in order, so that another student could replicate the line exactly, and say why the construction works.",
    ["Step 1: Draw a transversal through T that crosses line s at a point U. Step 2: With the compass centred at U, draw an arc that crosses the transversal and line s, marking the corresponding angle at U. Step 3: Keeping the same compass width, centre the compass at T and draw the same arc, crossing the transversal. Step 4: Set the compass to the width of the first arc and mark that width on the arc at T. Step 5: Draw the line through T and the marked point. The rail line is parallel to the edge because the corresponding angles are equal"],
    "<b>Model answer:</b> Step 1: Draw a transversal through \\(T\\) that crosses line \\(s\\) at a point \\(U\\). Step 2: With the compass centred at \\(U\\), draw an arc that crosses the transversal and line \\(s\\); this arc marks the corresponding angle at \\(U\\). Step 3: Keeping the same compass width, centre the compass at \\(T\\) and draw the same arc, crossing the transversal on the same side. Step 4: Set the compass to the width of the first arc, the distance between the two points where it crosses the transversal and line \\(s\\), and mark that width on the arc at \\(T\\). Step 5: Use the straightedge to draw the line through \\(T\\) and the marked point; this is the line of the guide rail. The construction works because the angle at \\(T\\) is an exact copy of the angle at \\(U\\): the corresponding angles are equal, so the rail line is parallel to the bench edge.<br><br><b>Marking points:</b> 1 mark for drawing a transversal through \\(T\\) and marking the angle at \\(U\\) with a compass arc. 1 mark for copying the angle at \\(T\\): same radius first, then the arc width transferred with the compass. 1 mark for drawing the line through \\(T\\) and the marked point, with the reason: equal corresponding angles make the lines parallel.",
    {});}
]));
E("u8-construct-protractor",8,["5.7"],2,"var",varset([
  function(){return textq("A line \\(l\\) and a point \\(P\\) not on the line are given. Using a protractor and a straightedge, construct the line through \\(P\\) parallel to \\(l\\), by reproducing a corresponding angle. Explain the steps of your construction in order, so that another student could replicate the line exactly, and say why the construction works.",
    ["Step 1: Draw a transversal through P that crosses line l at a point Q. Step 2: Use the protractor to measure the angle the transversal makes with line l at Q. Step 3: At P, use the protractor to draw an angle of the same measure in the corresponding position, on the same side of the transversal. Step 4: Draw the line through P along the new arm of the angle. The line is parallel to l because the corresponding angles are equal"],
    "<b>Model answer:</b> Step 1: Draw a transversal through \\(P\\) that crosses line \\(l\\) at a point \\(Q\\). Step 2: Place the protractor at \\(Q\\) and measure the angle the transversal makes with line \\(l\\). Step 3: Place the protractor at \\(P\\) and draw an angle of exactly the same measure, in the corresponding position on the same side of the transversal, marking the point the new arm passes through. Step 4: Use the straightedge to draw the line through \\(P\\) and the marked point. The construction works because the angle at \\(P\\) matches the angle at \\(Q\\): the corresponding angles are equal, so the line through \\(P\\) is parallel to \\(l\\).<br><br><b>Marking points:</b> 1 mark for drawing a transversal through \\(P\\) and measuring the angle it makes with line \\(l\\) at \\(Q\\). 1 mark for reproducing the same angle at \\(P\\) in the corresponding position with the protractor. 1 mark for drawing the line through \\(P\\) along the new arm, with the reason: equal corresponding angles make the lines parallel.",
    {});},
  function(){return textq("A line \\(m\\) and a point \\(A\\) not on the line are given. Using a protractor and a straightedge, construct the line through \\(A\\) parallel to \\(m\\), using a pair of co-interior angles. Explain the steps of your construction in order, so that another student could replicate the line exactly, and say why the construction works.",
    ["Step 1: Draw a transversal through A that crosses line m at a point B. Step 2: Use the protractor to measure the interior angle on one side of the transversal at B. Step 3: At A, on the same side of the transversal, use the protractor to draw the angle supplementary to the measured one, 180 degrees minus the measure at B. Step 4: Draw the line through A along the new arm. The line is parallel to m because the co-interior angles are supplementary"],
    "<b>Model answer:</b> Step 1: Draw a transversal through \\(A\\) that crosses line \\(m\\) at a point \\(B\\). Step 2: Place the protractor at \\(B\\) and measure the interior angle on one side of the transversal. Step 3: Work out the supplement, \\(180^\\circ\\) minus the measured angle. At \\(A\\), on the same side of the transversal, use the protractor to draw an angle with that supplementary measure, marking the point the new arm passes through. Step 4: Use the straightedge to draw the line through \\(A\\) and the marked point. The construction works because the two co-interior angles add to \\(180^\\circ\\): co-interior angles are supplementary only for parallel lines, so the line through \\(A\\) is parallel to \\(m\\).<br><br><b>Marking points:</b> 1 mark for drawing a transversal through \\(A\\) and measuring the interior angle at \\(B\\). 1 mark for computing the supplement and drawing that angle at \\(A\\) on the same side of the transversal. 1 mark for drawing the line through \\(A\\) along the new arm, with the reason: supplementary co-interior angles make the lines parallel.",
    {});},
  function(){return textq("A gardener has marked one edge of a rectangular plot with a string line \\(g\\), and a stake at point \\(R\\) off the line shows where the opposite edge must pass. Using a protractor and a straightedge, construct the line through \\(R\\) parallel to \\(g\\), so the two edges of the plot are parallel. Explain the steps of your construction in order, so that another student could replicate the line exactly, and say why the construction works.",
    ["Step 1: Draw a transversal through R that crosses line g at a point S. Step 2: Use the protractor to measure the angle the transversal makes with line g at S. Step 3: At R, use the protractor to draw an angle of the same measure in the corresponding position, on the same side of the transversal. Step 4: Draw the line through R along the new arm. The line is parallel to g because the corresponding angles are equal"],
    "<b>Model answer:</b> Step 1: Draw a transversal through \\(R\\) that crosses the string line \\(g\\) at a point \\(S\\). Step 2: Place the protractor at \\(S\\) and measure the angle the transversal makes with line \\(g\\). Step 3: Place the protractor at \\(R\\) and draw an angle of exactly the same measure, in the corresponding position on the same side of the transversal, marking the point the new arm passes through. Step 4: Use the straightedge to draw the line through \\(R\\) and the marked point; this line is the opposite edge of the plot. The construction works because the angle at \\(R\\) matches the angle at \\(S\\): the corresponding angles are equal, so the opposite edge is parallel to the string line.<br><br><b>Marking points:</b> 1 mark for drawing a transversal through \\(R\\) and measuring the angle it makes with line \\(g\\) at \\(S\\). 1 mark for reproducing the same angle at \\(R\\) in the corresponding position with the protractor. 1 mark for drawing the line through \\(R\\) along the new arm, with the reason: equal corresponding angles make the lines parallel.",
    {});}
]));
E("u8-construct-order",8,["5.7"],2,"var",varset([
  function(){return mcq("A student constructs, with a compass and a straightedge, the line through point \\(P\\) parallel to line \\(l\\). The steps, not in order, are:<br><b>W.</b> Set the compass to the width of the first arc and mark that width on the arc at \\(P\\)<br><b>X.</b> Draw a transversal through \\(P\\) crossing line \\(l\\) at \\(Q\\)<br><b>Y.</b> Draw the line through \\(P\\) and the marked point<br><b>Z.</b> With the compass centred at \\(Q\\), then at \\(P\\) with the same width, draw matching arcs<br>What is the correct order of the steps?",
    "X, Z, W, Y",
    ["Z, X, W, Y","X, W, Z, Y","X, Z, Y, W"],
    "The transversal (X) must exist before any angle can be marked on it. The matching arcs (Z) copy the angle at \\(Q\\) up to \\(P\\), the arc width (W) then fixes the exact direction, and only then can the line (Y) be drawn through \\(P\\) and the marked point. The correct order is <b>X, Z, W, Y</b>.",
    {});},
  function(){return mcq("A student constructs, with a protractor and a straightedge, the line through point \\(P\\) parallel to line \\(l\\). The steps, not in order, are:<br><b>W.</b> Draw the line through \\(P\\) along the new arm of the angle<br><b>X.</b> At \\(P\\), draw an angle of the same measure in the corresponding position<br><b>Y.</b> Draw a transversal through \\(P\\) crossing line \\(l\\) at \\(Q\\)<br><b>Z.</b> Measure, with the protractor, the angle the transversal makes with line \\(l\\) at \\(Q\\)<br>What is the correct order of the steps?",
    "Y, Z, X, W",
    ["Z, Y, X, W","Y, X, Z, W","Y, Z, W, X"],
    "The transversal (Y) comes first, since both angles are measured against it. The angle at \\(Q\\) is measured (Z) before it can be reproduced, the matching angle is drawn at \\(P\\) (X), and the line (W) is drawn last, along the new arm. The correct order is <b>Y, Z, X, W</b>.",
    {});},
  function(){return mcq("A student is copying an angle with a compass, as part of constructing a line parallel to a given line. She has drawn the transversal, drawn the arc at the lower vertex, and drawn the same-radius arc at the upper vertex. What is the next step?",
    "Set the compass to the width of the first arc and mark that width on the arc at the upper vertex",
    ["Draw the parallel line at once, through the upper vertex and any point on its arc","Widen the compass to a larger radius and draw a second, bigger arc at the upper vertex","Erase the arc at the lower vertex, since the angle has now been copied to the top one"],
    "Drawing the same-radius arc only places the new angle somewhere on a circle; its exact direction is fixed by transferring the width of the first arc, the distance between its two crossing points. The line cannot be drawn until that width has been marked, and changing the radius or erasing the first arc would destroy the copy. The next step is to <b>set the compass to the width of the first arc and mark that width on the arc at the upper vertex</b>.",
    {});}
]));

/* PK tranche pass for Unit 8. pkFor is Cluster 8's dependent
   indicator list from the prior knowledge map. */
var PKT_U8_FOR=["5.1","5.3","5.5","5.6","5.8","5.9","5.11"];
var PKT_U8={
 "u8-pk-solve-two-step":{src:"math-9:8.18",group:"equation-solving"},
 "u8-pk-word-two-step":{src:"math-9:8.22",group:"equation-solving"},
 "u8-pk-angle-measure":{src:"authored:angle-measure, placement unevidenced",group:"angle-measure"},
 "u8-pk-comp-supp":{src:"authored:comp-supp, placement unevidenced",group:"angle-measure"},
 "u8-pk-triangle-sum":{src:"authored:triangle-sum, placement unevidenced",group:"triangle-angles"},
 "u8-pk-polygon-sum":{src:"authored:polygon-sum, placement unevidenced",group:"polygon-angles"},
 "u8-pk-transversal-pairs":{src:"authored:transversal-pairs, placement unevidenced",group:"transversal-pairs"},
 "u8-pk-transversal-measure":{src:"authored:transversal-measure, placement unevidenced",group:"transversal-use"},
 "u8-pk-parallel-decision":{src:"authored:parallel-decision, placement unevidenced",group:"transversal-use"}};
BANK.forEach(function(e){var t=PKT_U8[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=PKT_U8_FOR.slice();e.pkGroup=t.group;}});
