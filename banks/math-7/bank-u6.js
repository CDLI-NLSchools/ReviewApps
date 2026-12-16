// Math 7 Unit 6 Equations question bank
// Cut verbatim from the standalone bank source
// (math-7-review/bank-src.js, lines 2652 to 3191).
// CRMARKS: u6-problem-two-step-cr=3
// CRMARKS: u6-one-step-problem-cr=3
// CRMARKS: u6-preservation-problem-cr=2
// CRMARKS: u6-model-solve-cr=3
// CRMARKS: u6-solve-challenge-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-inspection-trial=2
// CRMARKS: u6-preservation-next=2
// CRMARKS: u6-one-step-balance=2
// CRMARKS: u6-substitute-check=2
// CRMARKS: u6-solve-two-step-plus=2
// CRMARKS: u6-solve-other-forms=2
// CRMARKS: u6-balance-figure=2
// CRMARKS: u6-model-problem=3
// CRMARKS: u6-one-step-problem=2
// CRMARKS: u6-verify-two-step=3
// CRMARKS: u6-visual-steps=2
// CRMARKS: u6-verify-one-step=3
// CRMARKS: u6-two-step-context=3
// CRMARKS: u6-verify-error=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-inspection-trial=a
// BIMODAL: u6-preservation-next=a
// BIMODAL: u6-one-step-balance=a
// BIMODAL: u6-substitute-check=a
// BIMODAL: u6-solve-two-step-plus=a
// BIMODAL: u6-solve-other-forms=a
// BIMODAL: u6-balance-figure=b
// BIMODAL: u6-model-problem=b
// BIMODAL: u6-one-step-problem=a
// BIMODAL: u6-verify-two-step=b
// BIMODAL: u6-visual-steps=b
// BIMODAL: u6-verify-one-step=b
// BIMODAL: u6-two-step-context=a
// BIMODAL: u6-verify-error=a
// Level 2 depth build, December 4, 2026 (post-midterm queue): four new
// entries for the Unit 6 codes with no Level 2 carrier (8.1, 8.3, 8.13,
// and 8.8, the unit's one fragile code). Codes 8.7 and 8.9 stay carried
// by prior knowledge entries only under Jason's November 27, 2026
// ruling; nothing is authored for them.
// CRMARKS: u6-balance-two-moves=2
// CRMARKS: u6-equivalent-chain=2
// CRMARKS: u6-steps-sequence=2
// CRMARKS: u6-numberline-equation=2
// BIMODAL: u6-balance-two-moves=a
// BIMODAL: u6-equivalent-chain=b
// BIMODAL: u6-steps-sequence=b
// BIMODAL: u6-numberline-equation=b
/* ===== Unit 6 ===== */
/* Unit 6: Equations (codes 8.1-8.17 as placed in the Unit 6 slice) */
function u6iopts(corr,errs){
  var seen={};seen[corr]=1;var out=[];
  function tryAdd(v,fb){if(out.length>=3)return;if(v===undefined||v===null||isNaN(v))return;v=Math.round(v);if(seen[v])return;seen[v]=1;out.push({t:String(v),fb:fb});}
  errs.forEach(function(e){tryAdd(e.v,e.fb);});
  [corr+1,corr-1,corr+2,corr-2,corr+10,corr-10,corr+3].forEach(function(v){tryAdd(v,"That value does not satisfy the equation. Try the inverse operations in the solution.");});
  return out;
}
function u6balanceSVG(leftLabel,rightLabel,note){
  var out='<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" role="img">';
  out+='<line x1="40" y1="52" x2="300" y2="52" stroke="'+FIG_INK+'" stroke-width="3"/>';
  out+='<circle cx="170" cy="52" r="5" fill="'+FIG_INK+'"/>';
  out+='<polygon points="170,60 146,108 194,108" fill="none" stroke="'+FIG_INK+'" stroke-width="2.5"/>';
  out+='<line x1="110" y1="108" x2="230" y2="108" stroke="'+FIG_INK+'" stroke-width="2.5"/>';
  out+='<line x1="70" y1="52" x2="58" y2="82" stroke="'+FIG_INK+'" stroke-width="1.8"/><line x1="70" y1="52" x2="82" y2="82" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  out+='<path d="M 44 82 A 26 10 0 0 0 96 82" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  out+='<line x1="270" y1="52" x2="258" y2="82" stroke="'+FIG_INK+'" stroke-width="1.8"/><line x1="270" y1="52" x2="282" y2="82" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  out+='<path d="M 244 82 A 26 10 0 0 0 296 82" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  out+='<text x="70" y="34" font-size="15" font-weight="bold" fill="'+FIG_INK+'" text-anchor="middle">'+leftLabel+'</text>';
  out+='<text x="270" y="34" font-size="15" font-weight="bold" fill="'+FIG_INK+'" text-anchor="middle">'+rightLabel+'</text>';
  out+='<text x="170" y="140" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">'+(note||"The beam is level: the two pans balance.")+'</text>';
  return out+'</svg>';
}
function u6numLineSVG(min,max,marks,jumpFrom,jumpTo,jumpLabel){
  var W=340,x0=25,x1=315;function X(v){return x0+(v-min)*(x1-x0)/(max-min);}
  var out='<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" role="img">';
  out+='<line x1="'+x0+'" y1="78" x2="'+x1+'" y2="78" stroke="'+FIG_INK+'" stroke-width="2"/>';
  out+='<polygon points="'+x1+',78 '+(x1-8)+',73 '+(x1-8)+',83" fill="'+FIG_INK+'"/>';
  for(var v=min;v<=max;v++){out+='<line x1="'+fmt(X(v),1)+'" y1="73" x2="'+fmt(X(v),1)+'" y2="83" stroke="'+FIG_INK+'" stroke-width="1.4"/><text x="'+fmt(X(v),1)+'" y="100" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">'+v+'</text>';}
  marks.forEach(function(m){out+='<circle cx="'+fmt(X(m.v),1)+'" cy="78" r="4.5" fill="'+FIG_ALT+'"/><text x="'+fmt(X(m.v),1)+'" y="58" font-size="12" font-weight="bold" fill="'+FIG_INK+'" text-anchor="middle">'+m.label+'</text>';});
  if(jumpFrom!==null&&jumpFrom!==undefined){
    out+='<path d="M '+fmt(X(jumpFrom),1)+' 62 Q '+fmt((X(jumpFrom)+X(jumpTo))/2,1)+' 26 '+fmt(X(jumpTo),1)+' 62" fill="none" stroke="'+FIG_ACC+'" stroke-width="2"/>';
    out+='<polygon points="'+fmt(X(jumpTo),1)+',62 '+fmt(X(jumpTo)-5,1)+',52 '+fmt(X(jumpTo)+5,1)+',52" fill="'+FIG_ACC+'"/>';
    out+='<text x="'+fmt((X(jumpFrom)+X(jumpTo))/2,1)+'" y="20" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">'+jumpLabel+'</text>';
  }
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u6-solve-two-step-plus
// CONTEXT: u6-model-problem
// CONTEXT: u6-problem-two-step-cr
// CONTEXT: u6-one-step-problem
// CONTEXT: u6-one-step-problem-cr
// CONTEXT: u6-preservation-problem-cr
// CONTEXT: u6-model-solve-cr
// CONTEXT: u6-two-step-context
E("u6-inspection-trial", 6, ["8.14"], 1, "gen", function(){
  var v=pick(["x","n","m","y","t"]);
  var mode=pick(["times","plus","trial"]);
  var a,x,b,sol,prompt,errs;
  if(mode==="times"){
    a=ri(2,9);x=ri(2,12);b=a*x;
    prompt="Solve \\("+a+v+" = "+b+"\\) by inspection.";
    sol="Inspection means finding the value that makes the equation true: "+a+" times what equals "+b+"?\\[ \\begin{aligned} "+a+v+" &= "+b+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.";
    errs=[{v:b-a,fb:"That subtracts "+a+" from "+b+". In "+a+v+", the variable is multiplied by "+a+", so divide instead."},{v:x+1,fb:"Check it: "+a+" times "+(x+1)+" is "+(a*(x+1))+", not "+b+"."},{v:b+a,fb:"That adds "+a+" to "+b+", which makes the value far too large."}];
    return mcq(prompt,{t:String(x),fb:"Yes: "+a+" times "+x+" equals "+b+", so the equation is true."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a});
  }else if(mode==="plus"){
    a=ri(2,15);x=ri(2,15);b=x+a;
    prompt="Solve \\("+v+" + "+a+" = "+b+"\\) by inspection.";
    sol="Find the value that makes the equation true: what plus "+a+" equals "+b+"?\\[ \\begin{aligned} "+v+" + "+a+" &= "+b+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.";
    errs=[{v:b+a,fb:"That adds "+a+" to "+b+". The value added to "+a+" must be smaller than "+b+" here."},{v:x+1,fb:"Check it: "+(x+1)+" + "+a+" is "+(x+1+a)+", not "+b+"."},{v:a,fb:"That is the number added to the variable, not the value of the variable."}];
    return mcq(prompt,{t:String(x),fb:"Yes: "+x+" + "+a+" equals "+b+", so the equation is true."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a});
  }
  a=ri(2,6);x=ri(3,9);b=ri(1,10);var c=a*x+b;
  var t1=x-1,t2=x+1;
  prompt="A student solves \\("+a+v+" + "+b+" = "+c+"\\) by systematic trial. Trial \\("+v+" = "+t1+"\\) gives a left side of "+(a*t1+b)+". Trial \\("+v+" = "+t2+"\\) gives a left side of "+(a*t2+b)+". What is the solution?";
  sol="The left side must equal "+c+". The trial "+t1+" gives "+(a*t1+b)+", which is too small, and the trial "+t2+" gives "+(a*t2+b)+", which is too large, so the solution lies between them.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+"("+x+") + "+b+" &= "+(a*x+b)+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.";
  errs=[{v:t1,fb:"That trial gives a left side of "+(a*t1+b)+", not "+c+", so it is too small."},{v:t2,fb:"That trial gives a left side of "+(a*t2+b)+", not "+c+", so it is too large."},{v:x+2,fb:"The trials bracket the answer between "+t1+" and "+t2+", so it cannot be as large as "+(x+2)+"."}];
  return mcq(prompt,{t:String(x),fb:"Yes: substituting "+x+" makes the left side equal "+c+"."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a,b:b});
}, ["Inspection means finding the value that makes the equation true, and trial means testing values in order.", "Start by asking what value, placed in the equation, makes the two sides equal."]);

E("u6-preservation-next", 6, ["8.1","8.2"], 1, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["plus","minus","times"]);
  var prompt,corr,distr,sol;
  if(mode==="plus"){
    var a=ri(2,12),b=ri(a+2,a+16);
    prompt="To solve \\("+v+" + "+a+" = "+b+"\\), which step isolates \\("+v+"\\) and keeps the equation balanced?";
    corr={t:"Subtract "+a+" from both sides.",fb:"Yes: subtracting the same amount from both sides keeps the balance and leaves "+v+" alone on its side."};
    distr=[{t:"Subtract "+a+" from the left only.",fb:"That changes only one side, so the two sides would no longer be equal."},
           {t:"Add "+a+" to both sides.",fb:"That keeps the balance, but it moves away from isolating "+v+": the left side would become "+v+" + "+(2*a)+"."},
           {t:"Subtract "+b+" from both sides.",fb:"That keeps the balance, but it does not remove the "+a+" that is added to "+v+"."}];
    sol="Preservation of equality: whatever is done to one side must be done to the other. The "+a+" added to "+v+" is undone by subtracting "+a+", and it must happen on both sides.\\[ \\begin{aligned} "+v+" + "+a+" - "+a+" &= "+b+" - "+a+" \\\\ "+v+" &= "+(b-a)+" \\end{aligned} \\] The step is <b>subtract "+a+" from both sides</b>.";
  }else if(mode==="minus"){
    var a2=ri(2,12),b2=ri(2,16);if(b2===a2)b2=a2+3;
    prompt="To solve \\("+v+" - "+a2+" = "+b2+"\\), which step isolates \\("+v+"\\) and keeps the equation balanced?";
    corr={t:"Add "+a2+" to both sides.",fb:"Yes: adding the same amount to both sides keeps the balance and leaves "+v+" alone on its side."};
    distr=[{t:"Add "+a2+" to the right only.",fb:"That changes only one side, so the two sides would no longer be equal."},
           {t:"Subtract "+a2+" from both sides.",fb:"That keeps the balance, but it moves away from isolating "+v+": the left side would become "+v+" - "+(2*a2)+"."},
           {t:"Add "+b2+" to both sides.",fb:"That keeps the balance, but it does not remove the "+a2+" that is subtracted from "+v+"."}];
    sol="Preservation of equality: whatever is done to one side must be done to the other. The "+a2+" subtracted from "+v+" is undone by adding "+a2+", and it must happen on both sides.\\[ \\begin{aligned} "+v+" - "+a2+" + "+a2+" &= "+b2+" + "+a2+" \\\\ "+v+" &= "+(b2+a2)+" \\end{aligned} \\] The step is <b>add "+a2+" to both sides</b>.";
  }else{
    var a3=ri(2,9),x3=ri(2,12),b3=a3*x3;
    prompt="To solve \\("+a3+v+" = "+b3+"\\), which step isolates \\("+v+"\\) and keeps the equation balanced?";
    corr={t:"Divide both sides by "+a3+".",fb:"Yes: dividing both sides by the same number keeps the balance and leaves "+v+" alone on its side."};
    distr=[{t:"Divide the left by "+a3+" only.",fb:"That changes only one side, so the two sides would no longer be equal."},
           {t:"Multiply both sides by "+a3+".",fb:"That keeps the balance, but it moves away from isolating "+v+": the left side would become "+(a3*a3)+v+"."},
           {t:"Subtract "+a3+" from both sides.",fb:"In "+a3+v+" the variable is multiplied by "+a3+", and subtraction does not undo multiplication."}];
    sol="Preservation of equality: whatever is done to one side must be done to the other. The multiplication by "+a3+" is undone by dividing by "+a3+", and it must happen on both sides.\\[ \\begin{aligned} "+a3+v+" \\div "+a3+" &= "+b3+" \\div "+a3+" \\\\ "+v+" &= "+x3+" \\end{aligned} \\] The step is <b>divide both sides by "+a3+"</b>.";
  }
  return mcq(prompt,corr,distr,sol,{mode:mode,shape:(mode)});
}, ["An equation stays balanced only when the same operation is applied to both sides.", "Start by spotting the operation attached to the variable, then choose its inverse on both sides."]);

E("u6-one-step-balance", 6, ["8.9","8.8"], 1, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,9),x=ri(2,12),b=x+a;
  var q=mcq("The balance in the diagram models the equation \\("+v+" + "+a+" = "+b+"\\). What is the value of \\("+v+"\\)?",
    {t:String(x),fb:"Yes: removing "+a+" from both pans leaves "+v+" alone against "+b+" - "+a+" = "+x+"."},
    u6iopts(x,[{v:b+a,fb:"That adds the two numbers on the pans. The "+a+" beside "+v+" must be removed, not added."},{v:x+1,fb:"Check the pans: "+b+" - "+a+" = "+x+", not "+(x+1)+"."},{v:a,fb:"That is the amount on the pan beside "+v+", not the value of "+v+" itself."}]),
    "The diagram shows "+v+" with "+a+" on one pan balancing "+b+" on the other. Remove "+a+" from both pans to keep the balance.\\[ \\begin{aligned} "+v+" + "+a+" &= "+b+" \\\\ "+v+" &= "+b+" - "+a+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.",
    {mode:"one-step-balance",a:a,b:b});
  q.figure=u6balanceSVG(v+" + "+a,String(b));
  return q;
}, ["The pans balance, so removing the same amount from both pans keeps them balanced.", "Start by removing the loose number beside the variable from both pans."]);

E("u6-substitute-check", 6, ["8.17","8.11"], 1, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["plus","twostep"]);
  var prompt,sol,corr,errs,lhs;
  if(mode==="plus"){
    var a=ri(2,14),b=ri(6,24),x=b-a;var cand=(pick([true,false])?x:x+pick([1,2,-1]));
    if(cand<0)cand=x+1;
    lhs=cand+a;
    prompt="Substitute \\("+v+" = "+cand+"\\) into the equation \\("+v+" + "+a+" = "+b+"\\). What is the value of the left side?";
    corr={t:String(lhs),fb:"Yes: replacing "+v+" with "+cand+" gives "+cand+" + "+a+" = "+lhs+"." };
    errs=[{v:cand-a,fb:"That subtracts "+a+". The equation adds "+a+" to the variable, so add."},{v:b,fb:"That is the right side of the equation. The question asks for the value of the left side after substituting."},{v:cand*a,fb:"That multiplies by "+a+". The equation adds "+a+" to the variable, so add."}];
    sol="Substitution means replacing the variable with the given value wherever it appears.\\[ \\begin{aligned} "+v+" + "+a+" &= "+cand+" + "+a+" \\\\ &= "+lhs+" \\end{aligned} \\] The left side is <b>"+lhs+"</b>, so "+cand+" is "+(lhs===b?"":"not ")+"a solution of the equation.";
    return mcq(prompt,corr,u6iopts(lhs,errs),sol,{mode:mode,cand:cand});
  }
  var a2=ri(2,6),b2=ri(1,10),x2=ri(2,10),c2=a2*x2+b2;var cand2=(pick([true,false])?x2:x2+pick([1,2]));
  lhs=a2*cand2+b2;
  prompt="Substitute \\("+v+" = "+cand2+"\\) into the equation \\("+a2+v+" + "+b2+" = "+c2+"\\). What is the value of the left side?";
  corr={t:String(lhs),fb:"Yes: replacing "+v+" with "+cand2+" gives "+a2+"("+cand2+") + "+b2+" = "+lhs+"." };
  errs=[{v:a2*cand2-b2,fb:"That subtracts "+b2+" at the end. The equation adds "+b2+", so add it."},{v:(a2+b2)*cand2,fb:"That adds the coefficient and the constant first. Multiply "+a2+" by "+cand2+" first, then add "+b2+"."},{v:c2,fb:"That is the right side of the equation. The question asks for the value of the left side after substituting."}];
  sol="Substitution means replacing the variable with the given value wherever it appears, then following the order of operations.\\[ \\begin{aligned} "+a2+v+" + "+b2+" &= "+a2+"("+cand2+") + "+b2+" \\\\ &= "+(a2*cand2)+" + "+b2+" \\\\ &= "+lhs+" \\end{aligned} \\] The left side is <b>"+lhs+"</b>, so "+cand2+" is "+(lhs===c2?"":"not ")+"a solution of the equation.";
  return mcq(prompt,corr,u6iopts(lhs,errs),sol,{mode:mode,cand:cand2});
}, ["Substitution means replacing the variable with the given value everywhere it appears.", "Start by rewriting the left side with the given value in place of the variable."]);

E("u6-solve-two-step-plus", 6, ["8.14"], 2, "gen", function(){
  var v=pick(["x","n","m","y","t"]);var a=ri(2,9),x=ri(2,12),b=ri(2,15),c=a*x+b;
  var ctx=pick(["pure","gym","books"]);
  var prompt;
  if(ctx==="gym")prompt="A gym charges a joining fee of $"+b+" plus $"+a+" per class. A member pays $"+c+" in total. The number of classes, \\("+v+"\\), satisfies \\("+a+v+" + "+b+" = "+c+"\\). How many classes did the member take?";
  else if(ctx==="books")prompt="A book club charges $"+b+" for shipping plus $"+a+" per book. A member pays $"+c+" in total. The number of books, \\("+v+"\\), satisfies \\("+a+v+" + "+b+" = "+c+"\\). How many books did the member order?";
  else prompt="Solve \\("+a+v+" + "+b+" = "+c+"\\).";
  var sol="Undo the addition first, then undo the multiplication, doing the same to both sides each time.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Check: "+a+"("+x+") + "+b+" = "+c+".";
  return mcq(prompt,{t:String(x),fb:"Yes: subtracting "+b+" leaves "+a+v+" = "+(c-b)+", and dividing by "+a+" gives "+x+"."},
    u6iopts(x,[{v:c-b,fb:"That subtracts "+b+" but stops before dividing by "+a+". One more step is needed."},{v:x+a,fb:"Check it in the equation: "+a+"("+ (x+a) +") + "+b+" is more than "+c+"."},{v:Math.floor((c+b)/a),fb:"That adds "+b+" instead of subtracting it before dividing."}]),
    sol,{mode:"ax-plus-b",a:a,b:b});
}, ["Undo the operations in reverse order: the added number first, then the multiplier.", "Start by subtracting the added number from both sides."]);

E("u6-solve-other-forms", 6, ["8.14","8.2"], 2, "gen", function(){
  var v=pick(["x","n","m","y","t"]);
  var mode=pick(["minus","divide"]);
  var prompt,sol,corr,errs;
  if(mode==="minus"){
    var a=ri(2,9),x=ri(3,12),b=ri(2,a*x-2),c=a*x-b;
    prompt="Solve \\("+a+v+" - "+b+" = "+c+"\\).";
    sol="Undo the subtraction first, then undo the multiplication, doing the same to both sides each time.\\[ \\begin{aligned} "+a+v+" - "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c+b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Check: "+a+"("+x+") - "+b+" = "+c+".";
    corr={t:String(x),fb:"Yes: adding "+b+" leaves "+a+v+" = "+(c+b)+", and dividing by "+a+" gives "+x+"." };
    errs=[{v:c+b,fb:"That adds "+b+" but stops before dividing by "+a+". One more step is needed."},{v:Math.max(1,Math.floor((c-b)/a)),fb:"That subtracts "+b+" instead of adding it back before dividing."},{v:x+2,fb:"Check it in the equation: "+a+"("+(x+2)+") - "+b+" is more than "+c+"." }];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a,b:b});
  }
  var a2=ri(2,9),x2=ri(2,12),b2=x2;
  prompt="Solve \\(\\frac{"+v+"}{"+a2+"} = "+b2+"\\).";
  sol="The variable is divided by "+a2+", so undo the division by multiplying both sides by "+a2+".\\[ \\begin{aligned} \\frac{"+v+"}{"+a2+"} &= "+b2+" \\\\ "+v+" &= "+b2+" \\times "+a2+" \\\\ "+v+" &= "+(a2*b2)+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+(a2*b2)+"\\)</b>. Check: "+(a2*b2)+" divided by "+a2+" is "+b2+".";
  corr={t:String(a2*b2),fb:"Yes: multiplying both sides by "+a2+" gives "+v+" = "+b2+" times "+a2+" = "+(a2*b2)+"." };
  errs=[{v:b2+a2,fb:"That adds the divisor. The variable is divided by "+a2+", so multiply to undo it."},{v:b2,fb:"That is the result after division, not the value of the variable itself."},{v:Math.max(1,b2-a2),fb:"That subtracts the divisor. The variable is divided by "+a2+", so multiply to undo it."}];
  return mcq(prompt,corr,u6iopts(a2*b2,errs),sol,{mode:mode,shape:(mode),a:a2});
}, ["Look at the form of the equation and undo each operation with its inverse, on both sides.", "Start by undoing the addition or subtraction, or by undoing the division if the variable is divided."]);

E("u6-equivalent-form", 6, ["8.3"], 1, "gen", function(){
  var v=pick(["x","n","m","y","b","r"]);
  var mode=pick(["add","subtract","multiply"]);
  var a=ri(2,8),x=ri(2,10),rhs=a*x;
  var base="\\("+a+v+" = "+rhs+"\\)";
  var prompt,corr,distr,sol;
  if(mode==="add"){
    var k=ri(2,12);
    prompt="Which equation is equivalent to "+base+" after applying the preservation of equality?";
    corr={t:"\\("+a+v+" + "+k+" = "+(rhs+k)+"\\)",fb:"Yes: "+k+" is added to both sides, so the equation stays balanced with the same solution."};
    distr=[{t:"\\("+a+v+" + "+k+" = "+rhs+"\\)",fb:"That adds "+k+" to the left side only. Both sides must change in the same way."},
           {t:"\\("+a+v+" = "+(rhs+k)+"\\)",fb:"That adds "+k+" to the right side only. Both sides must change in the same way."},
           {t:"\\("+a+v+" - "+k+" = "+(rhs+k)+"\\)",fb:"That subtracts on one side and adds on the other, so the sides are no longer equal."}];
    sol="An equivalent equation comes from doing exactly the same thing to both sides. Adding "+k+" to both sides of "+base+" gives \\("+a+v+" + "+k+" = "+(rhs+k)+"\\) , and both forms have the same solution, \\("+v+" = "+x+"\\). The answer is <b>\\("+a+v+" + "+k+" = "+(rhs+k)+"\\)</b>.";
  }else if(mode==="subtract"){
    var k2=ri(2,Math.min(12,rhs-2));
    prompt="Which equation is equivalent to "+base+" after applying the preservation of equality?";
    corr={t:"\\("+a+v+" - "+k2+" = "+(rhs-k2)+"\\)",fb:"Yes: "+k2+" is subtracted from both sides, so the equation stays balanced with the same solution."};
    distr=[{t:"\\("+a+v+" - "+k2+" = "+rhs+"\\)",fb:"That subtracts "+k2+" from the left side only. Both sides must change in the same way."},
           {t:"\\("+a+v+" = "+(rhs-k2)+"\\)",fb:"That subtracts "+k2+" from the right side only. Both sides must change in the same way."},
           {t:"\\("+a+v+" + "+k2+" = "+(rhs-k2)+"\\)",fb:"That adds on one side and subtracts on the other, so the sides are no longer equal."}];
    sol="An equivalent equation comes from doing exactly the same thing to both sides. Subtracting "+k2+" from both sides of "+base+" gives \\("+a+v+" - "+k2+" = "+(rhs-k2)+"\\) , and both forms have the same solution, \\("+v+" = "+x+"\\). The answer is <b>\\("+a+v+" - "+k2+" = "+(rhs-k2)+"\\)</b>.";
  }else{
    var k3=ri(2,5);
    prompt="Which equation is equivalent to "+base+" after applying the preservation of equality?";
    corr={t:"\\("+(a*k3)+v+" = "+(rhs*k3)+"\\)",fb:"Yes: both sides are multiplied by "+k3+", so the equation stays balanced with the same solution."};
    distr=[{t:"\\("+(a*k3)+v+" = "+rhs+"\\)",fb:"That multiplies the left side only. Both sides must change in the same way."},
           {t:"\\("+a+v+" = "+(rhs*k3)+"\\)",fb:"That multiplies the right side only. Both sides must change in the same way."},
           {t:"\\("+(a+k3)+v+" = "+(rhs+k3)+"\\)",fb:"That adds "+k3+" to each side instead of multiplying. Adding gives a different equivalent form than the multiplier shown on the left."}];
    sol="An equivalent equation comes from doing exactly the same thing to both sides. Multiplying both sides of "+base+" by "+k3+" gives \\("+(a*k3)+v+" = "+(rhs*k3)+"\\) , and both forms have the same solution, \\("+v+" = "+x+"\\). The answer is <b>\\("+(a*k3)+v+" = "+(rhs*k3)+"\\)</b>.";
  }
  return mcq(prompt,corr,distr,sol,{mode:mode,a:a});
}, ["Equivalent equations come from doing exactly the same operation to both sides.", "Start by checking each choice for whether both sides were changed in the same way."]);

E("u6-balance-figure", 6, ["8.1","8.13","8.3"], 1, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,6),x=ri(2,10),b=ri(2,9),c=a*x+b;
  var q=mcq("The balance in the diagram models \\("+a+v+" + "+b+" = "+c+"\\). The "+b+" loose units are removed from both pans. Which equation shows the result?",
    {t:"\\("+a+v+" = "+(c-b)+"\\)",fb:"Yes: removing "+b+" from both pans leaves "+a+v+" on one pan balancing "+(c-b)+" on the other."},
    [{t:"\\("+a+v+" + "+b+" = "+(c-b)+"\\)",fb:"That removes the units from the right pan only. Both pans must lose the same amount."},
     {t:"\\("+a+v+" = "+c+"\\)",fb:"That removes the units from the left pan only. Both pans must lose the same amount."},
     {t:"\\("+a+v+" + "+(2*b)+" = "+(c+b)+"\\)",fb:"That adds units to the pans. The diagram step removes units from both pans."}],
    "Removing the same amount from both pans keeps the balance and gives an equivalent equation.\\[ \\begin{aligned} "+a+v+" + "+b+" - "+b+" &= "+c+" - "+b+" \\\\ "+a+v+" &= "+(c-b)+" \\end{aligned} \\] The resulting equation is <b>\\("+a+v+" = "+(c-b)+"\\)</b>.",
    {mode:"balance-figure",a:a,b:b});
  q.figure=u6balanceSVG(a+v+" + "+b,String(c));
  return q;
}, ["A balance stays level when the same amount is removed from both pans.", "Start by subtracting the loose units from the amount shown on each pan."]);

E("u6-model-problem", 6, ["8.12"], 2, "gen", function(){
  var a=ri(2,9),b=ri(2,15);var cnt=0;while(a===b&&cnt<20){b=ri(2,15);cnt++;}
  if(a===b)b=a+3;
  var x=ri(3,12),c=a*x+b;
  var tpl=pick([
    {p:"A taxi ride costs a pickup fee of $"+b+" plus $"+a+" per kilometre. A ride costs $"+c+" in total. Let \\(x\\) be the number of kilometres.",u:"kilometres"},
    {p:"A gardener charges a call-out fee of $"+b+" plus $"+a+" per planter. A job costs $"+c+" in total. Let \\(x\\) be the number of planters.",u:"planters"},
    {p:"A streaming plan costs $"+b+" to join plus $"+a+" per movie rental. A member pays $"+c+" in total. Let \\(x\\) be the number of rentals.",u:"rentals"},
    {p:"A school prints programs for $"+b+" in setup costs plus $"+a+" per program. The total cost is $"+c+". Let \\(x\\) be the number of programs.",u:"programs"}
  ]);
  var prompt=tpl.p+" Which equation models this problem?";
  var sol="The total is the fixed fee plus the per-unit cost times the number of units.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\end{aligned} \\] The modelling equation is <b>\\("+a+"x + "+b+" = "+c+"\\)</b>.";
  return mcq(prompt,
    {t:"\\("+a+"x + "+b+" = "+c+"\\)",fb:"Yes: the per-unit cost "+a+" is multiplied by x, the fixed fee "+b+" is added, and the total is "+c+"."},
    [{t:"\\("+a+"x - "+b+" = "+c+"\\)",fb:"That subtracts the fixed fee. The fee is part of the total cost, so it is added."},
     {t:"\\("+b+"x + "+a+" = "+c+"\\)",fb:"That swaps the two numbers: the fixed fee "+b+" would be charged per unit, which does not match the problem."},
     {t:"\\(\\frac{x}{"+a+"} + "+b+" = "+c+"\\)",fb:"That divides x by the per-unit cost. The cost grows by "+a+" for each unit, so x is multiplied by "+a+"."}],
    sol,{mode:"model-problem",a:a,b:b});
}, ["Split the total into a fixed part and a part that grows with the unknown.", "Start by asking which amount is charged once and which amount is charged per unit."]);

E("u6-problem-two-step-cr", 6, ["8.12","8.15"], 2, "gen", function(){
  var a=ri(2,9),b=ri(3,18),x=ri(3,14),c=a*x+b;
  var tpl=pick([
    {p:"A plumber charges a call-out fee of $"+b+" plus $"+a+" per hour of work. A repair costs $"+c+" in total. How many hours did the repair take?",u:"hours"},
    {p:"A bike shop charges $"+b+" for a tune-up inspection plus $"+a+" per part replaced. A bill comes to $"+c+". How many parts were replaced?",u:"parts"},
    {p:"A coach rents a bus for $"+b+" plus $"+a+" per student for tickets. The total cost is $"+c+". How many students went on the trip?",u:"students"},
    {p:"A photo studio charges a sitting fee of $"+b+" plus $"+a+" per print. A customer pays $"+c+" in total. How many prints did the customer order?",u:"prints"}
  ]);
  var sol="Let \\(x\\) be the number of "+tpl.u+". The total is the fixed fee plus the per-unit cost, which gives the equation, and solving it records the process.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\\\ "+a+"x &= "+(c-b)+" \\\\ x &= "+x+" \\end{aligned} \\] The answer is <b>"+x+" "+tpl.u+"</b>. Check: "+a+"("+x+") + "+b+" = "+c+".";
  return numq(tpl.p+" Give your answer as a number of "+tpl.u+".",x,0,sol,{mode:"problem-two-step",a:a,b:b});
}, ["Model the problem with an equation: a fixed amount plus a per-unit amount equals the total.", "Start by writing the equation, then undo the added fee on both sides."]);

E("u6-one-step-problem", 6, ["8.7","8.9"], 1, "gen", function(){
  var mode=pick(["rise","fall","deposit","score"]);
  var prompt,sol,corr,errs,x;
  if(mode==="rise"){
    var a=ri(2,12);x=ri(-4,14);var b=x+a;
    prompt="The temperature at dawn was an unknown number of degrees. By noon it had risen "+a+" degrees to "+b+" degrees. What was the temperature at dawn, in degrees?";
    sol="Let \\(t\\) be the dawn temperature. The problem is represented by a one-step equation with counters or a number line in mind: rising means adding.\\[ \\begin{aligned} t + "+a+" &= "+b+" \\\\ t &= "+x+" \\end{aligned} \\] The dawn temperature was <b>"+x+" degrees</b>.";
    corr={t:String(x),fb:"Yes: "+x+" + "+a+" = "+b+", so the equation is satisfied."};
    errs=[{v:b+a,fb:"That adds the rise to the noon temperature. The dawn temperature must be smaller than the noon temperature here."},{v:a,fb:"That is the size of the rise, not the starting temperature."}];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
  }else if(mode==="fall"){
    var a2=ri(2,12);x=ri(2,16);var b2=x-a2;
    prompt="A hiker starts at an unknown elevation, in metres. After descending "+a2+" metres, the hiker is at "+b2+" metres. What was the starting elevation, in metres?";
    sol="Let \\(e\\) be the starting elevation. Descending means subtracting, giving a one-step equation.\\[ \\begin{aligned} e - "+a2+" &= "+b2+" \\\\ e &= "+x+" \\end{aligned} \\] The starting elevation was <b>"+x+" metres</b>.";
    corr={t:String(x),fb:"Yes: "+x+" - "+a2+" = "+b2+", so the equation is satisfied."};
    errs=[{v:b2-a2,fb:"That descends a second time. To undo a descent of "+a2+", add "+a2+" to the final elevation."},{v:a2,fb:"That is the size of the descent, not the starting elevation."}];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
  }else if(mode==="deposit"){
    var a3=ri(5,40);x=ri(10,80);var b3=x+a3;
    prompt="After depositing $"+a3+", a savings account holds $"+b3+". How much was in the account before the deposit, in dollars?";
    sol="Let \\(s\\) be the starting amount. A deposit adds to the account, giving a one-step equation.\\[ \\begin{aligned} s + "+a3+" &= "+b3+" \\\\ s &= "+x+" \\end{aligned} \\] The account held <b>$"+x+"</b> before the deposit.";
    corr={t:String(x),fb:"Yes: "+x+" + "+a3+" = "+b3+", so the equation is satisfied."};
    errs=[{v:b3+a3,fb:"That adds the deposit to the final balance. The starting amount must be smaller than the final balance here."},{v:a3,fb:"That is the size of the deposit, not the starting amount."}];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
  }
  var a4=ri(3,15);x=ri(5,30);var b4=x-a4;
  prompt="A team loses "+a4+" points to a penalty and ends with "+b4+" points. How many points did the team have before the penalty?";
  sol="Let \\(p\\) be the points before the penalty. Losing points means subtracting, giving a one-step equation.\\[ \\begin{aligned} p - "+a4+" &= "+b4+" \\\\ p &= "+x+" \\end{aligned} \\] The team had <b>"+x+" points</b> before the penalty.";
  corr={t:String(x),fb:"Yes: "+x+" - "+a4+" = "+b4+", so the equation is satisfied."};
  errs=[{v:b4-a4,fb:"That subtracts the penalty a second time. To undo losing "+a4+" points, add "+a4+" to the final score."},{v:a4,fb:"That is the size of the penalty, not the starting score."}];
  return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
}, ["Represent the story with a one-step equation first: a starting value plus or minus a change equals the result.", "Start by deciding whether the story adds to or subtracts from the unknown starting value."]);

E("u6-verify-two-step", 6, ["8.16","8.17"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,6),b=ri(1,10),x=ri(2,10),c=a*x+b;
  var isSol=pick([true,false]);var cand=isSol?x:x+pick([1,2]);
  var lhs=a*cand+b;
  var corrStmt=cand+" substituted: "+a+"("+cand+") + "+b+" = "+lhs+(isSol?", and "+lhs+" = "+c+", so "+cand+" is a solution." : ", and "+lhs+" is not "+c+", so "+cand+" is not a solution.");
  var wrongArith=(a*cand-b);
  var distr=[
    {t:cand+" substituted: "+a+"("+cand+") + "+b+" = "+wrongArith+(isSol?", and that equals "+c+", so "+cand+" is a solution." : ", and that equals "+c+" as well, so "+cand+" is a solution."),fb:"That arithmetic subtracts "+b+" instead of adding it. Redo the substitution carefully."},
    {t:cand+" substituted: "+a+"("+cand+") + "+b+" = "+lhs+(isSol?", so "+cand+" is not a solution." : ", and "+lhs+" = "+c+" exactly, so "+cand+" is a solution."),fb:"The substitution value "+lhs+" is right, but the conclusion is backwards: compare "+lhs+" with the right side "+c+"."},
    {t:cand+" substituted: ("+a+" + "+b+")("+cand+") = "+((a+b)*cand)+(isSol?", so "+cand+" is a solution." : ", so "+cand+" is not a solution, by that check."),fb:"That adds the coefficient and the constant before multiplying. Multiply "+a+" by "+cand+" first, then add "+b+"."}
  ];
  var prompt="Which statement correctly verifies whether \\("+v+" = "+cand+"\\) is a solution of \\("+a+v+" + "+b+" = "+c+"\\)?";
  var sol="Substitute "+cand+" for "+v+" and compare the two sides.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+a+"("+cand+") + "+b+" \\\\ &= "+lhs+" \\end{aligned} \\] The right side is "+c+", so <b>"+cand+" is "+(isSol?"":"not ")+"a solution</b>.";
  return mcq(prompt,{t:corrStmt,fb:"Yes: the substitution is computed correctly and the conclusion matches the comparison with "+c+"."},distr,sol,{mode:"verify-two-step",cand:cand});
}, ["Verification means substituting the value and comparing the two sides of the equation.", "Start by replacing the variable with the given value and working out the left side."]);

E("u6-visual-steps", 6, ["8.13","8.8"], 1, "var", varset([
  function(){
    var q=mcq("The balance models \\(x + 3 = 10\\). Which action is the next step in solving it, as shown by the balance method?",
      {t:"Remove 3 units from both pans, leaving x balancing 7.",fb:"Yes: the same amount leaves both pans, so the balance holds and x is isolated."},
      [{t:"Remove 3 units from the left pan only, leaving x balancing 10.",fb:"Removing from one pan only breaks the balance: both pans must change in the same way."},
       {t:"Add 3 units to both pans, leaving x + 6 balancing 13.",fb:"That keeps the balance but moves away from isolating x."},
       {t:"Remove 10 units from both pans, leaving x balancing 3.",fb:"The right pan holds only 10 units in total with x unknown on the left; the step removes the 3 loose units beside x."}],
      "The loose 3 units beside x are removed from both pans.\\[ \\begin{aligned} x + 3 - 3 &= 10 - 3 \\\\ x &= 7 \\end{aligned} \\] The next step is <b>remove 3 units from both pans</b>.",
      {mode:"visual-1"});
    q.figure=u6balanceSVG("x + 3","10");
    return q;
  },
  function(){
    var q=mcq("The balance models \\(2x = 8\\): two equal groups of x balance 8 units. The pans are split into 2 equal groups. Which equation shows the result?",
      {t:"\\(x = 4\\)",fb:"Yes: each group holds one x on the left and half of 8, which is 4, on the right."},
      [{t:"\\(x = 8\\)",fb:"That keeps the full 8 with one x. Splitting into 2 groups halves the right side as well."},
       {t:"\\(2x = 4\\)",fb:"That halves the right side only. Both sides are split into 2 equal groups."},
       {t:"\\(x = 6\\)",fb:"That subtracts 2 from the right side. Splitting into groups is division, not subtraction."}],
      "Splitting both pans into 2 equal groups is division by 2 on both sides.\\[ \\begin{aligned} 2x \\div 2 &= 8 \\div 2 \\\\ x &= 4 \\end{aligned} \\] The resulting equation is <b>\\(x = 4\\)</b>.",
      {mode:"visual-2"});
    q.figure=u6balanceSVG("2x","8");
    return q;
  },
  function(){
    var q=mcq("The number line shows the step used to solve \\(x - 4 = 6\\). What is the value of \\(x\\)?",
      {t:"10",fb:"Yes: the arrow jumps 4 units up from 6, landing on 10, and 10 - 4 = 6."},
      [{t:"6",fb:"That is the starting point of the jump, the result after subtracting 4."},
       {t:"2",fb:"That jumps 4 units down from 6. Undoing a subtraction of 4 means adding 4."},
       {t:"4",fb:"That is the size of the jump, not the landing point."}],
      "The number line undoes the subtraction by adding 4.\\[ \\begin{aligned} x - 4 &= 6 \\\\ x &= 6 + 4 \\\\ x &= 10 \\end{aligned} \\] The answer is <b>10</b>.",
      {mode:"visual-3"});
    q.figure=u6numLineSVG(0,12,[{v:6,label:"start"}],6,10,"+4");
    return q;
  },
  function(){
    var q=mcq("The balance models \\(3x + 1 = 13\\). Which equation shows the result after the first balance step, removing the loose unit from both pans?",
      {t:"\\(3x = 12\\)",fb:"Yes: removing 1 unit from both pans leaves 3x balancing 12."},
      [{t:"\\(3x + 1 = 12\\)",fb:"That removes the unit from the right pan only. Both pans must lose the same amount."},
       {t:"\\(3x = 13\\)",fb:"That removes the unit from the left pan only. Both pans must lose the same amount."},
       {t:"\\(x = 12\\)",fb:"That also divides by 3 in the same step. The first balance step only removes the loose unit."}],
      "The first step removes the loose 1 unit from both pans.\\[ \\begin{aligned} 3x + 1 - 1 &= 13 - 1 \\\\ 3x &= 12 \\end{aligned} \\] The resulting equation is <b>\\(3x = 12\\)</b>.",
      {mode:"visual-4"});
    q.figure=u6balanceSVG("3x + 1","13");
    return q;
  },
  function(){
    var q=mcq("The number line shows the step used to solve \\(x + 5 = 9\\). What is the value of \\(x\\)?",
      {t:"4",fb:"Yes: the arrow jumps 5 units down from 9, landing on 4, and 4 + 5 = 9."},
      [{t:"9",fb:"That is the starting point of the jump, the total on the right side."},
       {t:"14",fb:"That jumps 5 units up from 9. Undoing an addition of 5 means subtracting 5."},
       {t:"5",fb:"That is the size of the jump, not the landing point."}],
      "The number line undoes the addition by subtracting 5.\\[ \\begin{aligned} x + 5 &= 9 \\\\ x &= 9 - 5 \\\\ x &= 4 \\end{aligned} \\] The answer is <b>4</b>.",
      {mode:"visual-5"});
    q.figure=u6numLineSVG(0,16,[{v:9,label:"start"}],9,4,"-5");
    return q;
  }
]), ["A diagram step must change both sides of the equation in the same way.", "Start by reading what the balance or number line does to the side with the variable."]);

E("u6-verify-one-step", 6, ["8.10","8.11"], 2, "var", varset([
  function(){
    return mcq("Which statement correctly verifies whether \\(x = 7\\) is a solution of \\(x + 4 = 11\\)?",
      {t:"7 substituted: 7 + 4 = 11, and 11 = 11, so 7 is a solution.",fb:"Yes: the substitution gives the right side exactly, so the value is a solution."},
      [{t:"7 substituted: 7 + 4 = 10, and 10 is not 11, so 7 is not a solution.",fb:"The arithmetic is off: 7 + 4 = 11, not 10."},
       {t:"7 substituted: 7 - 4 = 3, and 3 is not 11, so 7 is not a solution.",fb:"That subtracts 4. The equation adds 4 to the variable, so the check adds too."},
       {t:"7 substituted: 7 + 4 = 11, so 7 is not a solution.",fb:"The substitution is right but the conclusion is backwards: the sides match, so 7 is a solution."}],
      "Substitute 7 for x and compare the sides.\\[ \\begin{aligned} x + 4 &= 7 + 4 \\\\ &= 11 \\end{aligned} \\] The sides match, so <b>7 is a solution</b>.",
      {mode:"verify-one-1"});
  },
  function(){
    return mcq("Which statement correctly verifies whether \\(x = 10\\) is a solution of \\(x - 3 = 8\\)?",
      {t:"10 substituted: 10 - 3 = 7, and 7 is not 8, so 10 is not a solution.",fb:"Yes: the substitution gives 7, which does not match the right side 8."},
      [{t:"10 substituted: 10 - 3 = 8, and 8 = 8 as required, so 10 is a solution.",fb:"The arithmetic is off: 10 - 3 = 7, not 8."},
       {t:"10 substituted: 10 + 3 = 13, and 13 is not 8, so 10 is not a solution.",fb:"That adds 3. The equation subtracts 3 from the variable, so the check subtracts too."},
       {t:"10 substituted: 10 - 3 = 7, and 7 is not 8, so 10 is a solution.",fb:"The substitution is right but the conclusion is backwards: 7 does not equal 8."}],
      "Substitute 10 for x and compare the sides.\\[ \\begin{aligned} x - 3 &= 10 - 3 \\\\ &= 7 \\end{aligned} \\] The right side is 8, so <b>10 is not a solution</b>.",
      {mode:"verify-one-2"});
  },
  function(){
    return mcq("Which statement correctly verifies whether \\(x = 8\\) is a solution of \\(x + 6 = 15\\)?",
      {t:"8 substituted: 8 + 6 = 14, and 14 is not 15, so 8 is not a solution.",fb:"Yes: the substitution gives 14, which does not match the right side 15."},
      [{t:"8 substituted: 8 + 6 = 15, and 15 = 15 as required, so 8 is a solution.",fb:"The arithmetic is off: 8 + 6 = 14, not 15."},
       {t:"8 substituted: 8 - 6 = 2, and 2 is not 15, so 8 is not a solution.",fb:"That subtracts 6. The equation adds 6 to the variable, so the check adds too."},
       {t:"8 substituted: 8 + 6 = 14, and 14 is not 15, so 8 is a solution.",fb:"The substitution is right but the conclusion is backwards: 14 does not equal 15."}],
      "Substitute 8 for x and compare the sides.\\[ \\begin{aligned} x + 6 &= 8 + 6 \\\\ &= 14 \\end{aligned} \\] The right side is 15, so <b>8 is not a solution</b>.",
      {mode:"verify-one-3"});
  },
  function(){
    return mcq("Which statement correctly verifies whether \\(x = 7\\) is a solution of \\(x - 5 = 2\\)?",
      {t:"7 substituted: 7 - 5 = 2, and 2 = 2, so 7 is a solution.",fb:"Yes: the substitution gives the right side exactly, so the value is a solution."},
      [{t:"7 substituted: 7 - 5 = 3, and 3 is not 2, so 7 is not a solution.",fb:"The arithmetic is off: 7 - 5 = 2, not 3."},
       {t:"7 substituted: 7 + 5 = 12, and 12 is not 2, so 7 is not a solution.",fb:"That adds 5. The equation subtracts 5 from the variable, so the check subtracts too."},
       {t:"7 substituted: 7 - 5 = 2, so 7 is not a solution.",fb:"The substitution is right but the conclusion is backwards: the sides match, so 7 is a solution."}],
      "Substitute 7 for x and compare the sides.\\[ \\begin{aligned} x - 5 &= 7 - 5 \\\\ &= 2 \\end{aligned} \\] The sides match, so <b>7 is a solution</b>.",
      {mode:"verify-one-4"});
  },
  function(){
    return mcq("Which statement correctly verifies whether \\(x = 12\\) is a solution of \\(x + 9 = 20\\)?",
      {t:"12 substituted: 12 + 9 = 21, and 21 is not 20, so 12 is not a solution.",fb:"Yes: the substitution gives 21, which does not match the right side 20."},
      [{t:"12 substituted: 12 + 9 = 20, and 20 = 20 as required, so 12 is a solution.",fb:"The arithmetic is off: 12 + 9 = 21, not 20."},
       {t:"12 substituted: 12 - 9 = 3, and 3 is not 20, so 12 is not a solution.",fb:"That subtracts 9. The equation adds 9 to the variable, so the check adds too."},
       {t:"12 substituted: 12 + 9 = 21, and 21 is not 20, so 12 is a solution.",fb:"The substitution is right but the conclusion is backwards: 21 does not equal 20."}],
      "Substitute 12 for x and compare the sides.\\[ \\begin{aligned} x + 9 &= 12 + 9 \\\\ &= 21 \\end{aligned} \\] The right side is 20, so <b>12 is not a solution</b>.",
      {mode:"verify-one-5"});
  }
]), ["Verification means substituting the value into the original equation and comparing the sides.", "Start by replacing the variable with the given value, then work out that side."]);

E("u6-one-step-problem-cr", 6, ["8.9","8.7"], 1, "gen", function(){
  var mode=pick(["temp","tank","owing","altitude"]);
  var prompt,sol,x;
  if(mode==="temp"){
    var a=ri(3,14);x=ri(-6,12);var b=x-a;
    prompt="Overnight, the temperature fell "+a+" degrees and reached "+b+" degrees by morning. What was the temperature in the evening, in degrees?";
    sol="Let \\(t\\) be the evening temperature. A fall is a subtraction, giving a one-step equation.\\[ \\begin{aligned} t - "+a+" &= "+b+" \\\\ t &= "+x+" \\end{aligned} \\] The evening temperature was <b>"+x+" degrees</b>. Check: "+x+" - "+a+" = "+b+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
  }else if(mode==="tank"){
    var a2=ri(4,20);x=ri(15,60);var b2=x+a2;
    prompt="A water tank gains "+a2+" litres from a delivery and then holds "+b2+" litres. How many litres were in the tank before the delivery?";
    sol="Let \\(w\\) be the amount before the delivery. A gain is an addition, giving a one-step equation.\\[ \\begin{aligned} w + "+a2+" &= "+b2+" \\\\ w &= "+x+" \\end{aligned} \\] The tank held <b>"+x+" litres</b> before the delivery. Check: "+x+" + "+a2+" = "+b2+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
  }else if(mode==="owing"){
    var a3=ri(3,25);x=ri(5,50);var b3=x-a3;
    prompt="Sam pays $"+a3+" toward a loan and still owes $"+b3+". How much did Sam owe at the start, in dollars?";
    sol="Let \\(d\\) be the starting amount owed. A payment subtracts from the amount owed, giving a one-step equation.\\[ \\begin{aligned} d - "+a3+" &= "+b3+" \\\\ d &= "+x+" \\end{aligned} \\] Sam owed <b>$"+x+"</b> at the start. Check: "+x+" - "+a3+" = "+b3+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
  }
  var a4=ri(10,60);x=ri(20,120);var b4=x+a4;
  prompt="A drone climbs "+a4+" metres from its launch point and reaches an altitude of "+b4+" metres above the valley floor. How high above the valley floor was the launch point, in metres?";
  sol="Let \\(h\\) be the height of the launch point. Climbing adds height, giving a one-step equation.\\[ \\begin{aligned} h + "+a4+" &= "+b4+" \\\\ h &= "+x+" \\end{aligned} \\] The launch point was <b>"+x+" metres</b> above the valley floor. Check: "+x+" + "+a4+" = "+b4+".";
  return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
}, ["Represent the story with a one-step equation: a starting value plus or minus a change equals the result.", "Start by deciding whether the change adds to or subtracts from the unknown starting value."]);

E("u6-preservation-problem-cr", 6, ["8.2","8.15"], 1, "gen", function(){
  var mode=pick(["groups","packs","sharing"]);
  var prompt,sol,x;
  if(mode==="groups"){
    var a=ri(2,9);x=ri(3,15);var b=a*x;
    prompt=a+" equal groups of students hold "+b+" students in total, with no students left over. How many students are in each group?";
    sol="Let \\(g\\) be the number of students in each group. Apply the preservation of equality: divide both sides by the same number, "+a+".\\[ \\begin{aligned} "+a+"g &= "+b+" \\\\ g &= "+x+" \\end{aligned} \\] Each group has <b>"+x+" students</b>. Check: "+a+" times "+x+" is "+b+".";
    return numq(prompt,x,0,sol,{mode:mode});
  }else if(mode==="packs"){
    var a2=ri(3,10);x=ri(4,12);var b2=a2*x;
    prompt="Markers come in packs of "+a2+". A teacher buys enough packs to have "+b2+" markers, with none left over. How many packs did the teacher buy?";
    sol="Let \\(p\\) be the number of packs. Apply the preservation of equality: divide both sides by the same number, "+a2+".\\[ \\begin{aligned} "+a2+"p &= "+b2+" \\\\ p &= "+x+" \\end{aligned} \\] The teacher bought <b>"+x+" packs</b>. Check: "+a2+" times "+x+" is "+b2+".";
    return numq(prompt,x,0,sol,{mode:mode});
  }
  var a3=ri(2,8);x=ri(3,14);var total=a3*x;
  prompt="A rope "+total+" metres long is cut into "+a3+" equal pieces. How long is each piece, in metres?";
  sol="Let \\(L\\) be the length of each piece, so \\("+a3+"L = "+total+"\\). Apply the preservation of equality: divide both sides by the same number, "+a3+".\\[ \\begin{aligned} "+a3+"L &= "+total+" \\\\ L &= "+x+" \\end{aligned} \\] Each piece is <b>"+x+" metres</b> long. Check: "+a3+" times "+x+" is "+total+".";
  return numq(prompt,x,0,sol,{mode:mode});
}, ["Turn the problem into an equation, then keep it balanced by doing the same operation to both sides.", "Start by naming the unknown and writing what the groups or packs multiply to."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Model a fee-plus-per-unit problem as a linear equation and solve it: the canonical routine 8.15 names, in the stem's own framing. Indicator-wording ceiling.
// LEVELBASIS: u6-model-solve-cr=model and solve a problem with a two-step linear equation (8.12, 8.15)
E("u6-model-solve-cr", 6, ["8.12","8.15"], 2, "gen", function(){
  var a=ri(3,12),b=ri(10,45),x=ri(6,20),c=a*x+b;
  var tpl=pick([
    {p:"A hall rental costs a booking fee of $"+b+" plus $"+a+" per guest for catering. A group pays $"+c+" in total. How many guests were catered for?",u:"guests"},
    {p:"A moving company charges $"+b+" for the truck plus $"+a+" per box loaded. A customer pays $"+c+" in total. How many boxes were loaded?",u:"boxes"},
    {p:"A ski shop charges $"+b+" for a season pass base fee plus $"+a+" per lift day recorded. A skier pays $"+c+" in total. How many lift days were recorded?",u:"lift days"},
    {p:"A caterer charges $"+b+" for setup plus $"+a+" per tray of food. An event bill is $"+c+" in total. How many trays were ordered?",u:"trays"}
  ]);
  var sol="Model the problem first: let \\(x\\) be the number of "+tpl.u+". The fixed fee plus the per-unit charge gives the total. Then solve, recording each balanced step.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\\\ "+a+"x &= "+(c-b)+" \\\\ x &= "+x+" \\end{aligned} \\] The answer is <b>"+x+" "+tpl.u+"</b>. Verify by substitution: "+a+"("+x+") + "+b+" = "+c+".";
  return numq(tpl.p+" Model the problem with a linear equation and solve it. Give your answer as a number of "+tpl.u+".",x,0,sol,{mode:"model-solve",a:a,b:b});
}, ["Model first: a fixed amount plus a per-unit amount times the unknown equals the total.", "Start by naming the unknown and writing the equation the story describes."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The same fee and discount two-step equation routine in selected response form; the numeric options can also be checked by substitution. Indicator-wording ceiling.
// LEVELBASIS: u6-two-step-context=solve a two-step equation problem in context (8.15, 8.12)
E("u6-two-step-context", 6, ["8.15","8.12"], 2, "gen", function(){
  var mode=pick(["left","per"]);
  var prompt,sol,corr,errs,x;
  if(mode==="left"){
    var a=ri(3,9),n=ri(4,12),b=ri(5,30),total=a*n+b;
    prompt="A baker prepares "+total+" rolls in total. Of these, "+b+" rolls go into a display basket, and the rest are split equally onto "+a+" trays. How many rolls are on each tray?";
    x=n;
    sol="Let \\(r\\) be the number of rolls on each tray. The trays hold the total minus the basket rolls.\\[ \\begin{aligned} "+a+"r + "+b+" &= "+total+" \\\\ "+a+"r &= "+(total-b)+" \\\\ r &= "+n+" \\end{aligned} \\] Each tray holds <b>"+n+" rolls</b>.";
    corr={t:String(n),fb:"Yes: removing the "+b+" basket rolls leaves "+(total-b)+" rolls on "+a+" trays, which is "+n+" per tray."};
    errs=[{v:total-b,fb:"That is the number of rolls on all the trays together. Divide by "+a+" to get the rolls per tray."},{v:Math.floor(total/a),fb:"That divides the whole total by "+a+", including the basket rolls. Remove the basket rolls first."},{v:n+a,fb:"Check it: "+a+" trays of "+(n+a)+" plus "+b+" basket rolls would be more than "+total+"." }];
    return mcq(prompt,corr,u6iopts(n,errs),sol,{mode:mode,shape:(mode)});
  }
  var a2=ri(3,11),x2=ri(6,18),b2=ri(4,25),c2=a2*x2-b2;
  prompt="A ferry sells tickets at $"+a2+" each. After a group discount of $"+b2+" is taken off, a school pays $"+c2+" for its tickets. How many tickets did the school buy?";
  x=x2;
  sol="Let \\(t\\) be the number of tickets. The discount is subtracted from the ticket cost.\\[ \\begin{aligned} "+a2+"t - "+b2+" &= "+c2+" \\\\ "+a2+"t &= "+(c2+b2)+" \\\\ t &= "+x2+" \\end{aligned} \\] The school bought <b>"+x2+" tickets</b>. Verify: "+a2+"("+x2+") - "+b2+" = "+c2+".";
  corr={t:String(x2),fb:"Yes: adding the discount back gives "+a2+"t = "+(c2+b2)+", and dividing by "+a2+" gives "+x2+"." };
  errs=[{v:c2+b2,fb:"That undoes the discount but stops before dividing by the ticket price."},{v:Math.max(1,Math.floor((c2-b2)/a2)),fb:"That takes the discount off a second time. The discount is undone by adding it back."},{v:x2+3,fb:"Check it: "+a2+"("+ (x2+3) +") - "+b2+" is more than "+c2+"." }];
  return mcq(prompt,corr,u6iopts(x2,errs),sol,{mode:mode,shape:(mode)});
}, ["Write the equation the story describes, watching for amounts added or taken off the total.", "Start by separating the per-unit part from the fixed amount that is added or subtracted."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Error framing without error identification: flawed work is shown, but the student is asked only for the correct solution, so as delivered the item is the taught two-step solve (the typical deal, 47 of 60 in a mode census, is a two-step equation). Error-framing principle (November 26, 2026).
// LEVELBASIS: u6-verify-error=solve a two-step linear equation (8.16, 8.10)
E("u6-verify-error", 6, ["8.16","8.10"], 2, "var", varset([
  function(){
    return mcq("Rae solves \\(2x + 4 = 18\\) by writing \\(2x = 22\\), then \\(x = 11\\). What is the correct solution?",
      {t:"7",fb:"Yes: subtracting 4 from both sides gives 2x = 14, and dividing by 2 gives 7."},
      [{t:"11",fb:"That is Rae's answer. She added 4 to the right side instead of subtracting it."},
       {t:"14",fb:"That is the value of 2x after the correct first step, not the value of x."},
       {t:"9",fb:"Check it: 2(9) + 4 = 22, not 18."}],
      "Rae's error is in the first step: the 4 must be subtracted from both sides, not added.\\[ \\begin{aligned} 2x + 4 &= 18 \\\\ 2x &= 14 \\\\ x &= 7 \\end{aligned} \\] The correct solution is <b>7</b>. Verify: 2(7) + 4 = 18.",
      {mode:"verify-error-1"});
  },
  function(){
    return mcq("Tom solves \\(x - 6 = 9\\) by writing \\(x = 3\\), saying he moved the 6 across and subtracted. What is the correct solution?",
      {t:"15",fb:"Yes: adding 6 to both sides gives 15, and 15 - 6 = 9."},
      [{t:"3",fb:"That is Tom's answer. Subtracting 6 again moves away from the solution."},
       {t:"9",fb:"That is the right side of the equation, not the value of x."},
       {t:"13",fb:"Check it: 13 - 6 = 7, not 9."}],
      "Tom's error is the direction of the inverse operation: subtracting 6 is undone by adding 6 to both sides.\\[ \\begin{aligned} x - 6 &= 9 \\\\ x &= 15 \\end{aligned} \\] The correct solution is <b>15</b>. Verify: 15 - 6 = 9.",
      {mode:"verify-error-2"});
  },
  function(){
    return mcq("Ana solves \\(4x - 3 = 29\\) by writing \\(4x = 26\\), then \\(x = 6.5\\). What is the correct solution?",
      {t:"8",fb:"Yes: adding 3 to both sides gives 4x = 32, and dividing by 4 gives 8."},
      [{t:"6.5",fb:"That is Ana's answer. She subtracted 3 from the right side instead of adding it back."},
       {t:"32.0",fb:"That is the value of 4x after the correct first step, not the value of x."},
       {t:"7",fb:"Check it: 4(7) - 3 = 25, not 29."}],
      "Ana's error is in the first step: the subtracted 3 must be added back on both sides.\\[ \\begin{aligned} 4x - 3 &= 29 \\\\ 4x &= 32 \\\\ x &= 8 \\end{aligned} \\] The correct solution is <b>8</b>. Verify: 4(8) - 3 = 29.",
      {mode:"verify-error-3"});
  },
  function(){
    return mcq("Leo solves \\(\\frac{x}{3} = 7\\) by writing \\(x = 7 - 3 = 4\\). What is the correct solution?",
      {t:"21",fb:"Yes: multiplying both sides by 3 gives 21, and 21 divided by 3 is 7."},
      [{t:"4",fb:"That is Leo's answer. He subtracted the divisor instead of multiplying by it."},
       {t:"7",fb:"That is the result after the division, not the value of x itself."},
       {t:"10",fb:"Check it: 10 divided by 3 is not 7."}],
      "Leo's error is the inverse operation: division by 3 is undone by multiplying both sides by 3.\\[ \\begin{aligned} \\frac{x}{3} &= 7 \\\\ x &= 21 \\end{aligned} \\] The correct solution is <b>21</b>. Verify: 21 divided by 3 is 7.",
      {mode:"verify-error-4"});
  },
  function(){
    return mcq("Kim claims \\(x = 13\\) solves \\(x + 8 = 19\\), and checks by writing \\(13 + 8 = 19\\). What is the correct solution?",
      {t:"11",fb:"Yes: 11 + 8 = 19. Kim's check itself is wrong, since 13 + 8 = 21."},
      [{t:"13",fb:"That is Kim's claim. Her check writes 13 + 8 = 19, but 13 + 8 is actually 21."},
       {t:"19",fb:"That is the right side of the equation, not the value of x."},
       {t:"8",fb:"That is the number added to x, not the value of x."}],
      "Kim's verification contains an arithmetic error: substituting 13 gives 21, not 19, so 13 is not a solution. Solving directly:\\[ \\begin{aligned} x + 8 &= 19 \\\\ x &= 11 \\end{aligned} \\] The correct solution is <b>11</b>. Verify: 11 + 8 = 19.",
      {mode:"verify-error-5"});
  }
]), ["Read the shown work line by line and find the first line that breaks the balance or the arithmetic.", "Start by checking the first step of the shown work against the inverse operation it needs."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Solve a two-step equation showing each balanced step, including the variable-on-the-right form: the taught preservation-of-equality routine for 8.14. Indicator-wording ceiling.
// LEVELBASIS: u6-solve-challenge-cr=solve a two-step equation using preservation of equality (8.2, 8.14)
E("u6-solve-challenge-cr", 6, ["8.2","8.14"], 2, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["minus","swapped"]);
  var prompt,sol,x;
  if(mode==="minus"){
    var a=ri(4,12);x=ri(8,25);var b=ri(5,a*x-10),c=a*x-b;
    prompt="Solve \\("+a+v+" - "+b+" = "+c+"\\) for \\("+v+"\\). Show each balanced step in your work.";
    sol="Apply the preservation of equality twice: add "+b+" to both sides, then divide both sides by "+a+".\\[ \\begin{aligned} "+a+v+" - "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c+b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Verify by substitution: "+a+"("+x+") - "+b+" = "+c+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:(mode),a:a,b:b});
  }
  var a2=ri(3,11);x=ri(6,20);var b2=ri(4,30),c2=a2*x+b2;
  prompt="Solve \\("+c2+" = "+a2+v+" + "+b2+"\\) for \\("+v+"\\). Show each balanced step in your work.";
  sol="The variable is on the right side, but the same balanced steps apply: subtract "+b2+" from both sides, then divide both sides by "+a2+".\\[ \\begin{aligned} "+c2+" &= "+a2+v+" + "+b2+" \\\\ "+(c2-b2)+" &= "+a2+v+" \\\\ "+x+" &= "+v+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Verify by substitution: "+a2+"("+x+") + "+b2+" = "+c2+".";
  return numq(prompt,x,0,sol,{mode:mode,shape:(mode),a:a2,b:b2});
}, ["Undo the operations in reverse order, keeping both sides balanced at every step.", "Start with the operation that was applied last to the variable."]);

// Level 2 depth build, December 4, 2026 (post-midterm queue).
// LEVELBASIS: u6-balance-two-moves=interpret a balance diagram through two preservation-of-equality moves and record the steps symbolically (8.1)
E("u6-balance-two-moves", 6, ["8.1"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,5),x=ri(2,10),b=ri(2,9),c=a*x+b;
  var q=mcq("The balance in the diagram models \\("+a+v+" + "+b+" = "+c+"\\). The "+b+" loose units are removed from both pans, and then both pans are split into "+a+" equal groups. What is the value of \\("+v+"\\)?",
    {t:String(x),fb:"Yes: removing "+b+" from both pans leaves "+a+v+" = "+(c-b)+", and splitting into "+a+" equal groups leaves "+v+" = "+x+"."},
    u6iopts(x,[{v:c-b,fb:"That is the amount left balancing "+a+v+" after the loose units are removed. The split into "+a+" equal groups still has to happen."},
               {v:Math.round((c+b)/a),fb:"That adds the loose units back before splitting. The units are removed from both pans, not added."},
               {v:x+1,fb:"Check it: "+a+"("+(x+1)+") + "+b+" = "+(a*(x+1)+b)+", which is more than "+c+"."}]),
    "Each move is done to both pans, so the balance is preserved and the process can be recorded symbolically.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Check: "+a+"("+x+") + "+b+" = "+c+".",
    {mode:"balance-two-moves",a:a,b:b});
  q.figure=u6balanceSVG(a+v+" + "+b,String(c));
  return q;
}, ["Both moves act on both pans: first the loose units come off, then what remains is split into equal groups.", "Start by removing the loose units from both pans and writing the equation that results."]);

// LEVELBASIS: u6-equivalent-chain=apply two preservation-of-equality operations in order to write an equivalent form of an equation (8.3)
E("u6-equivalent-chain", 6, ["8.3"], 2, "gen", function(){
  var v=pick(["x","n","m","y","b","r"]);
  var a=ri(2,6),x=ri(2,9),rhs=a*x,k=ri(2,4),m=ri(2,15);
  var prompt="Starting with \\("+a+v+" = "+rhs+"\\), a student first multiplies both sides by "+k+", then adds "+m+" to both sides. Which equation is the result?";
  var corr={t:"\\("+(a*k)+v+" + "+m+" = "+(rhs*k+m)+"\\)",fb:"Yes: multiplying both sides by "+k+" gives "+(a*k)+v+" = "+(rhs*k)+", and adding "+m+" to both sides gives the result shown."};
  var distr=[
    {t:"\\("+(a*k)+v+" + "+m+" = "+(rhs+m)+"\\)",fb:"That multiplies the left side by "+k+" in the first step but leaves the right side unchanged. Both sides must be multiplied."},
    {t:"\\("+(a*k)+v+" + "+(k*m)+" = "+((rhs+m)*k)+"\\)",fb:"That adds "+m+" first and then multiplies, so the added "+m+" is multiplied by "+k+" too. The steps are done in the order given: multiply first, then add."},
    {t:"\\("+(a*k)+v+" = "+(rhs*k+m)+"\\)",fb:"That adds "+m+" to the right side only in the second step. The "+m+" must be added to both sides."}];
  var sol="An equivalent equation comes from doing exactly the same thing to both sides, one step at a time.\\[ \\begin{aligned} "+a+v+" &= "+rhs+" \\\\ "+(a*k)+v+" &= "+(rhs*k)+" \\\\ "+(a*k)+v+" + "+m+" &= "+(rhs*k+m)+" \\end{aligned} \\] Both forms have the same solution, \\("+v+" = "+x+"\\): substituting "+x+" in the result gives "+(a*k)+"("+x+") + "+m+" = "+(rhs*k+m)+". The answer is <b>\\("+(a*k)+v+" + "+m+" = "+(rhs*k+m)+"\\)</b>.";
  return mcq(prompt,corr,distr,sol,{mode:"equivalent-chain",a:a,k:k});
}, ["Equivalent equations come from doing exactly the same operation to both sides, one step at a time.", "Start by applying the first step, multiplication, to both sides before doing anything else."]);

// LEVELBASIS: u6-steps-sequence=read the complete sequence of balance steps that solves a two-step equation from its diagram (8.13)
E("u6-steps-sequence", 6, ["8.13"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,5),x=ri(2,10),b=ri(2,9),c=a*x+b;
  var q=mcq("The balance in the diagram models \\("+a+v+" + "+b+" = "+c+"\\). Which sequence of steps solves the equation by the balance method?",
    {t:"Remove "+b+" units from both pans, leaving \\("+a+v+" = "+(c-b)+"\\), then split both pans into "+a+" equal groups, leaving \\("+v+" = "+x+"\\).",fb:"Yes: the loose units come off both pans first, and splitting what remains into "+a+" equal groups isolates "+v+"."},
    [{t:"Remove "+b+" units from the left pan only, leaving \\("+a+v+" = "+(c-b)+"\\), then split both pans into "+a+" equal groups, leaving \\("+v+" = "+x+"\\).",fb:"Removing units from one pan only breaks the balance. Every move must change both pans in the same way."},
     {t:"Split both pans into "+a+" equal groups, leaving \\("+v+" = "+x+"\\), then remove "+b+" units from both pans.",fb:"Splitting first does not isolate "+v+": the "+b+" loose units are still on the left pan, mixed in with the groups. The loose units come off first."},
     {t:"Add "+b+" units to both pans, leaving \\("+a+v+" + "+(2*b)+" = "+(c+b)+"\\), then split both pans into "+a+" equal groups.",fb:"That adds units to the pans. The first balance step removes the loose units beside "+a+v+"."}],
    "The solving steps follow the diagram in order: the loose units are removed from both pans first, then the remaining groups are split evenly.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The steps are <b>remove "+b+" units from both pans, then split both pans into "+a+" equal groups</b>.",
    {mode:"steps-sequence",a:a,b:b});
  q.figure=u6balanceSVG(a+v+" + "+b,String(c));
  return q;
}, ["A solving sequence undoes the operations in order: the loose units first, then the grouping.", "Start by asking what must happen to the loose units beside the variable before the groups can be split."]);

// LEVELBASIS: u6-numberline-equation=read both the equation and its solution from a number line representation of the solving step (8.8)
E("u6-numberline-equation", 6, ["8.8"], 2, "gen", function(){
  var a=ri(3,8),b=ri(-4,9),x=b-a;
  var lo=Math.min(x,b)-2,hi=Math.max(x,b)+2;
  var q=mcq("The number line shows the step used to solve a one-step equation. Which equation does it solve, and what is the solution?",
    {t:"\\(x + "+a+" = "+b+"\\), so \\(x = "+x+"\\)",fb:"Yes: the jump starts at "+b+" and subtracts "+a+", which undoes adding "+a+" in the equation and lands on "+x+"."},
    [{t:"\\(x - "+a+" = "+b+"\\), so \\(x = "+x+"\\)",fb:"The landing point is right, but the equation is not: subtracting "+a+" undoes adding "+a+". The equation x - "+a+" = "+b+" is solved by adding "+a+", which lands on "+(b+a)+"."},
     {t:"\\(x + "+a+" = "+b+"\\), so \\(x = "+(b+a)+"\\)",fb:"That adds "+a+" to "+b+". The jump goes down by "+a+" from "+b+", landing on "+x+"."},
     {t:"\\(x + "+a+" = "+x+"\\), so \\(x = "+b+"\\)",fb:"That swaps the start and the landing point. The jump starts at "+b+", the right side of the equation, and lands on the solution "+x+"."}],
    "The marked point is the right side of the equation, and the jump undoes the operation beside x: it subtracts "+a+" starting from "+b+", landing on "+x+".\\[ \\begin{aligned} x + "+a+" &= "+b+" \\\\ x &= "+b+" - "+a+" \\\\ x &= "+x+" \\end{aligned} \\] The equation is <b>\\(x + "+a+" = "+b+"\\)</b>, with solution <b>\\(x = "+x+"\\)</b>.",
    {mode:"numberline-equation",a:a,b:b});
  q.figure=u6numLineSVG(lo,hi,[{v:b,label:"start"}],b,x,"-"+a);
  return q;
}, ["The jump undoes the operation in the equation: read its direction and size, and note where it starts.", "Start at the marked point: it is the right side of the equation, and the jump lands on the solution."]);
