// Math 7 (French) Unit 6 Equations question bank
// Cut verbatim from the standalone bank source
// (math-7-review-fr/bank-src.js, lines 2829 to 3399).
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
// CRMARKS: u6-equivalent-form=2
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
// BIMODAL: u6-equivalent-form=b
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
// and 8.8). Codes 8.7 and 8.9 also lack a Level 2 carrier in this bank,
// but nothing is authored for them, matching the English bank and
// Jason's November 27, 2026 prior knowledge ruling.
// CRMARKS: u6-balance-two-moves=2
// CRMARKS: u6-equivalent-chain=2
// CRMARKS: u6-steps-sequence=2
// CRMARKS: u6-numberline-equation=2
// BIMODAL: u6-balance-two-moves=a
// BIMODAL: u6-equivalent-chain=b
// BIMODAL: u6-steps-sequence=b
// BIMODAL: u6-numberline-equation=b
/* TRANSLATOR NOTES
   - Termes du guide 7e appliqués: préservation de l'égalité, équation
     linéaire, inspection et essai systématique, carreaux algébriques,
     jetons, terme constant, coefficient numérique.
   - Choix quand le glossaire est silencieux: balance (instrument) =
     balance, pan = plateau, loose units = unités libres, left side =
     côté gauche, right side = côté droit (précédent Math 8/9 FR);
     call-out fee = frais de déplacement, booking fee = frais de
     réservation, sitting fee = frais de séance, pickup fee = frais de
     prise en charge, joining fee = frais d'adhésion.
   - Lignes FMT-GEOM laissées en fmt( (5), chacune marquée sur sa ligne:
     toutes les lignes fmt( de u6numLineSVG (lignes des graduations, des
     marques, du chemin du saut, du polygone et de l'étiquette du saut),
     où fmt( alimente des attributs et coordonnées SVG (x1, cx, x, d,
     points). Aucun fmt( d'affichage, aucun fmtF( et aucun .toFixed(
     dans ce morceau.
   - Argent: les montants générés déplacent le $ après le montant
     (p. ex. "+b+" $); aucun montant littéral en dollars dans la prose.
     Aucun pourcentage dans ce morceau.
   - Décimale littérale: la réponse d'Ana, 6.5, devient 6,5 (dans
     l'énoncé et dans l'option). Les décimales des attributs SVG
     (stroke-width, viewBox) restent avec un point: ce ne sont pas des
     nombres affichés.
   - L'étiquette visible "start" de la droite numérique devient
     "départ". Les valeurs u des modèles sont traduites car elles
     entrent dans le texte affiché: kilometres = kilomètres, planters
     = jardinières, rentals = locations, programs = programmes,
     hours = heures, parts = pièces, students = élèves, prints =
     tirages, guests = invités, boxes = boîtes, lift days = jours de
     ski, trays = plateaux. Les noms propres (Sam, Rae, Tom, Ana, Leo,
     Kim) restent inchangés.
*/
/* ===== Unit 6 ===== */
/* Unit 6: Equations (codes 8.1-8.17 as placed in the Unit 6 slice) */
function u6iopts(corr,errs){
  var seen={};seen[corr]=1;var out=[];
  function tryAdd(v,fb){if(out.length>=3)return;if(v===undefined||v===null||isNaN(v))return;v=Math.round(v);if(seen[v])return;seen[v]=1;out.push({t:String(v),fb:fb});}
  errs.forEach(function(e){tryAdd(e.v,e.fb);});
  [corr+1,corr-1,corr+2,corr-2,corr+10,corr-10,corr+3].forEach(function(v){tryAdd(v,"Cette valeur ne satisfait pas l'équation. Essaie les opérations inverses de la solution.");});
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
  out+='<text x="170" y="140" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">'+(note||"Le fléau est horizontal : les deux plateaux sont en équilibre.")+'</text>';
  return out+'</svg>';
}
function u6numLineSVG(min,max,marks,jumpFrom,jumpTo,jumpLabel){
  var W=340,x0=25,x1=315;function X(v){return x0+(v-min)*(x1-x0)/(max-min);}
  var out='<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" role="img">';
  out+='<line x1="'+x0+'" y1="78" x2="'+x1+'" y2="78" stroke="'+FIG_INK+'" stroke-width="2"/>';
  out+='<polygon points="'+x1+',78 '+(x1-8)+',73 '+(x1-8)+',83" fill="'+FIG_INK+'"/>';
  for(var v=min;v<=max;v++){out+='<line x1="'+fmt(X(v),1)+'" y1="73" x2="'+fmt(X(v),1)+'" y2="83" stroke="'+FIG_INK+'" stroke-width="1.4"/><text x="'+fmt(X(v),1)+'" y="100" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">'+v+'</text>';} /* FMT-GEOM */
  marks.forEach(function(m){out+='<circle cx="'+fmt(X(m.v),1)+'" cy="78" r="4.5" fill="'+FIG_ALT+'"/><text x="'+fmt(X(m.v),1)+'" y="58" font-size="12" font-weight="bold" fill="'+FIG_INK+'" text-anchor="middle">'+m.label+'</text>';}); /* FMT-GEOM */
  if(jumpFrom!==null&&jumpFrom!==undefined){
    out+='<path d="M '+fmt(X(jumpFrom),1)+' 62 Q '+fmt((X(jumpFrom)+X(jumpTo))/2,1)+' 26 '+fmt(X(jumpTo),1)+' 62" fill="none" stroke="'+FIG_ACC+'" stroke-width="2"/>'; /* FMT-GEOM */
    out+='<polygon points="'+fmt(X(jumpTo),1)+',62 '+fmt(X(jumpTo)-5,1)+',52 '+fmt(X(jumpTo)+5,1)+',52" fill="'+FIG_ACC+'"/>'; /* FMT-GEOM */
    out+='<text x="'+fmt((X(jumpFrom)+X(jumpTo))/2,1)+'" y="20" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">'+jumpLabel+'</text>'; /* FMT-GEOM */
  }
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u6-model-problem
// CONTEXT: u6-problem-two-step-cr
// CONTEXT: u6-one-step-problem
// CONTEXT: u6-one-step-problem-cr
// CONTEXT: u6-preservation-problem-cr
// CONTEXT: u6-model-solve-cr
// CONTEXT: u6-two-step-context
// CONTEXT: u6-solve-two-step-plus
E("u6-inspection-trial", 6, ["8.14"], 1, "gen", function(){
  var v=pick(["x","n","m","y","t"]);
  var mode=pick(["times","plus","trial"]);
  var a,x,b,sol,prompt,errs;
  if(mode==="times"){
    a=ri(2,9);x=ri(2,12);b=a*x;
    prompt="Résous \\("+a+v+" = "+b+"\\) par inspection.";
    sol="L'inspection, c'est trouver la valeur qui rend l'équation vraie : "+a+" fois quoi donne "+b+" ?\\[ \\begin{aligned} "+a+v+" &= "+b+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>.";
    errs=[{v:b-a,fb:"Cela soustrait "+a+" de "+b+". Dans "+a+v+", la variable est multipliée par "+a+", alors divise plutôt."},{v:x+1,fb:"Vérifie : "+a+" fois "+(x+1)+" donne "+(a*(x+1))+", et non "+b+"."},{v:b+a,fb:"Cela additionne "+a+" et "+b+", ce qui donne une valeur beaucoup trop grande."}];
    return mcq(prompt,{t:String(x),fb:"Oui : "+a+" fois "+x+" donne "+b+", alors l'équation est vraie."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a});
  }else if(mode==="plus"){
    a=ri(2,15);x=ri(2,15);b=x+a;
    prompt="Résous \\("+v+" + "+a+" = "+b+"\\) par inspection.";
    sol="Trouve la valeur qui rend l'équation vraie : quoi plus "+a+" donne "+b+" ?\\[ \\begin{aligned} "+v+" + "+a+" &= "+b+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>.";
    errs=[{v:b+a,fb:"Cela additionne "+a+" et "+b+". La valeur ajoutée à "+a+" doit être plus petite que "+b+" ici."},{v:x+1,fb:"Vérifie : "+(x+1)+" + "+a+" donne "+(x+1+a)+", et non "+b+"."},{v:a,fb:"C'est le nombre ajouté à la variable, et non la valeur de la variable."}];
    return mcq(prompt,{t:String(x),fb:"Oui : "+x+" + "+a+" donne "+b+", alors l'équation est vraie."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a});
  }
  a=ri(2,6);x=ri(3,9);b=ri(1,10);var c=a*x+b;
  var t1=x-1,t2=x+1;
  prompt="Un élève résout \\("+a+v+" + "+b+" = "+c+"\\) par essai systématique. L'essai \\("+v+" = "+t1+"\\) donne un côté gauche de "+(a*t1+b)+". L'essai \\("+v+" = "+t2+"\\) donne un côté gauche de "+(a*t2+b)+". Quelle est la solution ?";
  sol="Le côté gauche doit donner "+c+". L'essai "+t1+" donne "+(a*t1+b)+", ce qui est trop petit, et l'essai "+t2+" donne "+(a*t2+b)+", ce qui est trop grand, alors la solution se trouve entre les deux.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+"("+x+") + "+b+" &= "+(a*x+b)+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>.";
  errs=[{v:t1,fb:"Cet essai donne un côté gauche de "+(a*t1+b)+", et non "+c+", alors il est trop petit."},{v:t2,fb:"Cet essai donne un côté gauche de "+(a*t2+b)+", et non "+c+", alors il est trop grand."},{v:x+2,fb:"Les essais encadrent la réponse entre "+t1+" et "+t2+", alors elle ne peut pas être aussi grande que "+(x+2)+"."}];
  return mcq(prompt,{t:String(x),fb:"Oui : en substituant "+x+", le côté gauche donne "+c+"."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a,b:b});
}, ["L'inspection, c'est trouver la valeur qui rend l'équation vraie, et l'essai, c'est tester des valeurs en ordre.", "Commence par te demander quelle valeur, placée dans l'équation, rend les deux côtés égaux."]);

E("u6-preservation-next", 6, ["8.1","8.2"], 1, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["plus","minus","times"]);
  var prompt,corr,distr,sol;
  if(mode==="plus"){
    var a=ri(2,12),b=ri(a+2,a+16);
    prompt="Pour résoudre \\("+v+" + "+a+" = "+b+"\\), quelle étape isole \\("+v+"\\) et garde l'équation en équilibre ?";
    corr={t:"Soustraire "+a+" des deux côtés.",fb:"Oui : soustraire la même quantité des deux côtés garde l'équilibre et laisse "+v+" seul de son côté."};
    distr=[{t:"Soustraire "+a+" à gauche seulement.",fb:"Cela change un seul côté, alors les deux côtés ne seraient plus égaux."},
           {t:"Additionner "+a+" aux deux côtés.",fb:"Cela garde l'équilibre, mais on s'éloigne d'isoler "+v+" : le côté gauche deviendrait "+v+" + "+(2*a)+"."},
           {t:"Soustraire "+b+" des deux côtés.",fb:"Cela garde l'équilibre, mais cela n'enlève pas le "+a+" ajouté à "+v+"."}];
    sol="Préservation de l'égalité : ce qu'on fait à un côté doit être fait à l'autre. Le "+a+" ajouté à "+v+" se défait en soustrayant "+a+", et il faut le faire des deux côtés.\\[ \\begin{aligned} "+v+" + "+a+" - "+a+" &= "+b+" - "+a+" \\\\ "+v+" &= "+(b-a)+" \\end{aligned} \\] L'étape est <b>soustraire "+a+" des deux côtés</b>.";
  }else if(mode==="minus"){
    var a2=ri(2,12),b2=ri(2,16);if(b2===a2)b2=a2+3;
    prompt="Pour résoudre \\("+v+" - "+a2+" = "+b2+"\\), quelle étape isole \\("+v+"\\) et garde l'équation en équilibre ?";
    corr={t:"Additionner "+a2+" aux deux côtés.",fb:"Oui : additionner la même quantité aux deux côtés garde l'équilibre et laisse "+v+" seul de son côté."};
    distr=[{t:"Additionner "+a2+" à droite seulement.",fb:"Cela change un seul côté, alors les deux côtés ne seraient plus égaux."},
           {t:"Soustraire "+a2+" des deux côtés.",fb:"Cela garde l'équilibre, mais on s'éloigne d'isoler "+v+" : le côté gauche deviendrait "+v+" - "+(2*a2)+"."},
           {t:"Additionner "+b2+" aux deux côtés.",fb:"Cela garde l'équilibre, mais cela n'enlève pas le "+a2+" soustrait de "+v+"."}];
    sol="Préservation de l'égalité : ce qu'on fait à un côté doit être fait à l'autre. Le "+a2+" soustrait de "+v+" se défait en additionnant "+a2+", et il faut le faire des deux côtés.\\[ \\begin{aligned} "+v+" - "+a2+" + "+a2+" &= "+b2+" + "+a2+" \\\\ "+v+" &= "+(b2+a2)+" \\end{aligned} \\] L'étape est <b>additionner "+a2+" aux deux côtés</b>.";
  }else{
    var a3=ri(2,9),x3=ri(2,12),b3=a3*x3;
    prompt="Pour résoudre \\("+a3+v+" = "+b3+"\\), quelle étape isole \\("+v+"\\) et garde l'équation en équilibre ?";
    corr={t:"Diviser les deux côtés par "+a3+".",fb:"Oui : diviser les deux côtés par le même nombre garde l'équilibre et laisse "+v+" seul de son côté."};
    distr=[{t:"Diviser à gauche par "+a3+" seulement.",fb:"Cela change un seul côté, alors les deux côtés ne seraient plus égaux."},
           {t:"Multiplier les deux côtés par "+a3+".",fb:"Cela garde l'équilibre, mais on s'éloigne d'isoler "+v+" : le côté gauche deviendrait "+(a3*a3)+v+"."},
           {t:"Soustraire "+a3+" des deux côtés.",fb:"Dans "+a3+v+", la variable est multipliée par "+a3+", et la soustraction ne défait pas la multiplication."}];
    sol="Préservation de l'égalité : ce qu'on fait à un côté doit être fait à l'autre. La multiplication par "+a3+" se défait en divisant par "+a3+", et il faut le faire des deux côtés.\\[ \\begin{aligned} "+a3+v+" \\div "+a3+" &= "+b3+" \\div "+a3+" \\\\ "+v+" &= "+x3+" \\end{aligned} \\] L'étape est <b>diviser les deux côtés par "+a3+"</b>.";
  }
  return mcq(prompt,corr,distr,sol,{mode:mode,shape:(mode)});
}, ["Une équation reste en équilibre seulement quand la même opération est appliquée aux deux côtés.", "Commence par repérer l'opération liée à la variable, puis choisis son inverse des deux côtés."]);

E("u6-one-step-balance", 6, ["8.9","8.8"], 1, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,9),x=ri(2,12),b=x+a;
  var q=mcq("La balance du diagramme modélise l'équation \\("+v+" + "+a+" = "+b+"\\). Quelle est la valeur de \\("+v+"\\) ?",
    {t:String(x),fb:"Oui : en enlevant "+a+" des deux plateaux, il reste "+v+" seul face à "+b+" - "+a+" = "+x+"."},
    u6iopts(x,[{v:b+a,fb:"Cela additionne les deux nombres sur les plateaux. Le "+a+" à côté de "+v+" doit être enlevé, et non ajouté."},{v:x+1,fb:"Vérifie les plateaux : "+b+" - "+a+" = "+x+", et non "+(x+1)+"."},{v:a,fb:"C'est la quantité sur le plateau à côté de "+v+", et non la valeur de "+v+" lui-même."}]),
    "Le diagramme montre "+v+" avec "+a+" sur un plateau, en équilibre avec "+b+" sur l'autre. Enlève "+a+" des deux plateaux pour garder l'équilibre.\\[ \\begin{aligned} "+v+" + "+a+" &= "+b+" \\\\ "+v+" &= "+b+" - "+a+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>.",
    {mode:"one-step-balance",a:a,b:b});
  q.figure=u6balanceSVG(v+" + "+a,String(b));
  return q;
}, ["Les plateaux sont en équilibre, alors en enlevant la même quantité des deux plateaux, ils restent en équilibre.", "Commence par enlever des deux plateaux le nombre libre à côté de la variable."]);

E("u6-substitute-check", 6, ["8.17","8.11"], 1, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["plus","twostep"]);
  var prompt,sol,corr,errs,lhs;
  if(mode==="plus"){
    var a=ri(2,14),b=ri(6,24),x=b-a;var cand=(pick([true,false])?x:x+pick([1,2,-1]));
    if(cand<0)cand=x+1;
    lhs=cand+a;
    prompt="Substitue \\("+v+" = "+cand+"\\) dans l'équation \\("+v+" + "+a+" = "+b+"\\). Quelle est la valeur du côté gauche ?";
    corr={t:String(lhs),fb:"Oui : en remplaçant "+v+" par "+cand+", on obtient "+cand+" + "+a+" = "+lhs+"." };
    errs=[{v:cand-a,fb:"Cela soustrait "+a+". L'équation additionne "+a+" à la variable, alors additionne."},{v:b,fb:"C'est le côté droit de l'équation. La question demande la valeur du côté gauche après la substitution."},{v:cand*a,fb:"Cela multiplie par "+a+". L'équation additionne "+a+" à la variable, alors additionne."}];
    sol="La substitution, c'est remplacer la variable par la valeur donnée partout où elle apparaît.\\[ \\begin{aligned} "+v+" + "+a+" &= "+cand+" + "+a+" \\\\ &= "+lhs+" \\end{aligned} \\] Le côté gauche vaut <b>"+lhs+"</b>, alors "+cand+" "+(lhs===b?"est une solution":"n'est pas une solution")+" de l'équation.";
    return mcq(prompt,corr,u6iopts(lhs,errs),sol,{mode:mode,cand:cand});
  }
  var a2=ri(2,6),b2=ri(1,10),x2=ri(2,10),c2=a2*x2+b2;var cand2=(pick([true,false])?x2:x2+pick([1,2]));
  lhs=a2*cand2+b2;
  prompt="Substitue \\("+v+" = "+cand2+"\\) dans l'équation \\("+a2+v+" + "+b2+" = "+c2+"\\). Quelle est la valeur du côté gauche ?";
  corr={t:String(lhs),fb:"Oui : en remplaçant "+v+" par "+cand2+", on obtient "+a2+"("+cand2+") + "+b2+" = "+lhs+"." };
  errs=[{v:a2*cand2-b2,fb:"Cela soustrait "+b2+" à la fin. L'équation additionne "+b2+", alors additionne-le."},{v:(a2+b2)*cand2,fb:"Cela additionne d'abord le coefficient numérique et le terme constant. Multiplie "+a2+" par "+cand2+" d'abord, puis additionne "+b2+"."},{v:c2,fb:"C'est le côté droit de l'équation. La question demande la valeur du côté gauche après la substitution."}];
  sol="La substitution, c'est remplacer la variable par la valeur donnée partout où elle apparaît, puis suivre la priorité des opérations.\\[ \\begin{aligned} "+a2+v+" + "+b2+" &= "+a2+"("+cand2+") + "+b2+" \\\\ &= "+(a2*cand2)+" + "+b2+" \\\\ &= "+lhs+" \\end{aligned} \\] Le côté gauche vaut <b>"+lhs+"</b>, alors "+cand2+" "+(lhs===c2?"est une solution":"n'est pas une solution")+" de l'équation.";
  return mcq(prompt,corr,u6iopts(lhs,errs),sol,{mode:mode,cand:cand2});
}, ["La substitution, c'est remplacer la variable par la valeur donnée partout où elle apparaît.", "Commence par réécrire le côté gauche avec la valeur donnée à la place de la variable."]);

E("u6-solve-two-step-plus", 6, ["8.14"], 2, "gen", function(){
  var v=pick(["x","n","m","y","t"]);var a=ri(2,9),x=ri(2,12),b=ri(2,15),c=a*x+b;
  var ctx=pick(["pure","gym","books"]);
  var prompt;
  if(ctx==="gym")prompt="Un centre de conditionnement physique demande des frais d'adhésion de "+b+" $ plus "+a+" $ par cours. Un membre paie "+c+" $ en tout. Le nombre de cours, \\("+v+"\\), satisfait \\("+a+v+" + "+b+" = "+c+"\\). Combien de cours le membre a-t-il suivis ?";
  else if(ctx==="books")prompt="Un club de lecture demande "+b+" $ pour la livraison plus "+a+" $ par livre. Un membre paie "+c+" $ en tout. Le nombre de livres, \\("+v+"\\), satisfait \\("+a+v+" + "+b+" = "+c+"\\). Combien de livres le membre a-t-il commandés ?";
  else prompt="Résous \\("+a+v+" + "+b+" = "+c+"\\).";
  var sol="Défais l'addition d'abord, puis la multiplication, en faisant la même chose aux deux côtés chaque fois.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>. Vérification : "+a+"("+x+") + "+b+" = "+c+".";
  return mcq(prompt,{t:String(x),fb:"Oui : en soustrayant "+b+", il reste "+a+v+" = "+(c-b)+", et en divisant par "+a+", on obtient "+x+"."},
    u6iopts(x,[{v:c-b,fb:"Cela soustrait "+b+", mais arrête avant de diviser par "+a+". Il reste une étape."},{v:x+a,fb:"Vérifie dans l'équation : "+a+"("+ (x+a) +") + "+b+" donne plus que "+c+"."},{v:Math.floor((c+b)/a),fb:"Cela additionne "+b+" au lieu de le soustraire avant de diviser."}]),
    sol,{mode:"ax-plus-b",a:a,b:b});
}, ["Défais les opérations dans l'ordre inverse : le nombre ajouté d'abord, puis le multiplicateur.", "Commence par soustraire le nombre ajouté des deux côtés."]);

E("u6-solve-other-forms", 6, ["8.14","8.2"], 2, "gen", function(){
  var v=pick(["x","n","m","y","t"]);
  var mode=pick(["minus","divide"]);
  var prompt,sol,corr,errs;
  if(mode==="minus"){
    var a=ri(2,9),x=ri(3,12),b=ri(2,a*x-2),c=a*x-b;
    prompt="Résous \\("+a+v+" - "+b+" = "+c+"\\).";
    sol="Défais la soustraction d'abord, puis la multiplication, en faisant la même chose aux deux côtés chaque fois.\\[ \\begin{aligned} "+a+v+" - "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c+b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>. Vérification : "+a+"("+x+") - "+b+" = "+c+".";
    corr={t:String(x),fb:"Oui : en additionnant "+b+", il reste "+a+v+" = "+(c+b)+", et en divisant par "+a+", on obtient "+x+"." };
    errs=[{v:c+b,fb:"Cela additionne "+b+", mais arrête avant de diviser par "+a+". Il reste une étape."},{v:Math.max(1,Math.floor((c-b)/a)),fb:"Cela soustrait "+b+" au lieu de le rajouter avant de diviser."},{v:x+2,fb:"Vérifie dans l'équation : "+a+"("+(x+2)+") - "+b+" donne plus que "+c+"." }];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a,b:b});
  }
  var a2=ri(2,9),x2=ri(2,12),b2=x2;
  prompt="Résous \\(\\frac{"+v+"}{"+a2+"} = "+b2+"\\).";
  sol="La variable est divisée par "+a2+", alors défais la division en multipliant les deux côtés par "+a2+".\\[ \\begin{aligned} \\frac{"+v+"}{"+a2+"} &= "+b2+" \\\\ "+v+" &= "+b2+" \\times "+a2+" \\\\ "+v+" &= "+(a2*b2)+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+(a2*b2)+"\\)</b>. Vérification : "+(a2*b2)+" divisé par "+a2+" donne "+b2+".";
  corr={t:String(a2*b2),fb:"Oui : en multipliant les deux côtés par "+a2+", on obtient "+v+" = "+b2+" fois "+a2+" = "+(a2*b2)+"." };
  errs=[{v:b2+a2,fb:"Cela additionne le diviseur. La variable est divisée par "+a2+", alors multiplie pour défaire la division."},{v:b2,fb:"C'est le résultat après la division, et non la valeur de la variable elle-même."},{v:Math.max(1,b2-a2),fb:"Cela soustrait le diviseur. La variable est divisée par "+a2+", alors multiplie pour défaire la division."}];
  return mcq(prompt,corr,u6iopts(a2*b2,errs),sol,{mode:mode,shape:(mode),a:a2});
}, ["Regarde la forme de l'équation et défais chaque opération avec son inverse, des deux côtés.", "Commence par défaire l'addition ou la soustraction, ou par défaire la division si la variable est divisée."]);

E("u6-equivalent-form", 6, ["8.3"], 1, "gen", function(){
  var v=pick(["x","n","m","y","b","r"]);
  var mode=pick(["add","subtract","multiply"]);
  var a=ri(2,8),x=ri(2,10),rhs=a*x;
  var base="\\("+a+v+" = "+rhs+"\\)";
  var prompt,corr,distr,sol;
  if(mode==="add"){
    var k=ri(2,12);
    prompt="Quelle équation est équivalente à "+base+" après l'application de la préservation de l'égalité ?";
    corr={t:"\\("+a+v+" + "+k+" = "+(rhs+k)+"\\)",fb:"Oui : "+k+" est additionné aux deux côtés, alors l'équation reste en équilibre avec la même solution."};
    distr=[{t:"\\("+a+v+" + "+k+" = "+rhs+"\\)",fb:"Cela additionne "+k+" au côté gauche seulement. Les deux côtés doivent changer de la même façon."},
           {t:"\\("+a+v+" = "+(rhs+k)+"\\)",fb:"Cela additionne "+k+" au côté droit seulement. Les deux côtés doivent changer de la même façon."},
           {t:"\\("+a+v+" - "+k+" = "+(rhs+k)+"\\)",fb:"Cela soustrait d'un côté et additionne de l'autre, alors les côtés ne sont plus égaux."}];
    sol="Une équation équivalente vient de faire exactement la même chose aux deux côtés. Additionner "+k+" aux deux côtés de "+base+" donne \\("+a+v+" + "+k+" = "+(rhs+k)+"\\) , et les deux formes ont la même solution, \\("+v+" = "+x+"\\). La réponse est <b>\\("+a+v+" + "+k+" = "+(rhs+k)+"\\)</b>.";
  }else if(mode==="subtract"){
    var k2=ri(2,Math.min(12,rhs-2));
    prompt="Quelle équation est équivalente à "+base+" après l'application de la préservation de l'égalité ?";
    corr={t:"\\("+a+v+" - "+k2+" = "+(rhs-k2)+"\\)",fb:"Oui : "+k2+" est soustrait des deux côtés, alors l'équation reste en équilibre avec la même solution."};
    distr=[{t:"\\("+a+v+" - "+k2+" = "+rhs+"\\)",fb:"Cela soustrait "+k2+" du côté gauche seulement. Les deux côtés doivent changer de la même façon."},
           {t:"\\("+a+v+" = "+(rhs-k2)+"\\)",fb:"Cela soustrait "+k2+" du côté droit seulement. Les deux côtés doivent changer de la même façon."},
           {t:"\\("+a+v+" + "+k2+" = "+(rhs-k2)+"\\)",fb:"Cela additionne d'un côté et soustrait de l'autre, alors les côtés ne sont plus égaux."}];
    sol="Une équation équivalente vient de faire exactement la même chose aux deux côtés. Soustraire "+k2+" des deux côtés de "+base+" donne \\("+a+v+" - "+k2+" = "+(rhs-k2)+"\\) , et les deux formes ont la même solution, \\("+v+" = "+x+"\\). La réponse est <b>\\("+a+v+" - "+k2+" = "+(rhs-k2)+"\\)</b>.";
  }else{
    var k3=ri(2,5);
    prompt="Quelle équation est équivalente à "+base+" après l'application de la préservation de l'égalité ?";
    corr={t:"\\("+(a*k3)+v+" = "+(rhs*k3)+"\\)",fb:"Oui : les deux côtés sont multipliés par "+k3+", alors l'équation reste en équilibre avec la même solution."};
    distr=[{t:"\\("+(a*k3)+v+" = "+rhs+"\\)",fb:"Cela multiplie le côté gauche seulement. Les deux côtés doivent changer de la même façon."},
           {t:"\\("+a+v+" = "+(rhs*k3)+"\\)",fb:"Cela multiplie le côté droit seulement. Les deux côtés doivent changer de la même façon."},
           {t:"\\("+(a+k3)+v+" = "+(rhs+k3)+"\\)",fb:"Cela additionne "+k3+" à chaque côté au lieu de multiplier. L'addition donne une forme équivalente différente du multiplicateur montré à gauche."}];
    sol="Une équation équivalente vient de faire exactement la même chose aux deux côtés. Multiplier les deux côtés de "+base+" par "+k3+" donne \\("+(a*k3)+v+" = "+(rhs*k3)+"\\) , et les deux formes ont la même solution, \\("+v+" = "+x+"\\). La réponse est <b>\\("+(a*k3)+v+" = "+(rhs*k3)+"\\)</b>.";
  }
  return mcq(prompt,corr,distr,sol,{mode:mode,a:a});
}, ["Les équations équivalentes viennent de faire exactement la même opération aux deux côtés.", "Commence par vérifier, pour chaque choix, si les deux côtés ont été changés de la même façon."]);

E("u6-balance-figure", 6, ["8.1","8.13","8.3"], 1, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,6),x=ri(2,10),b=ri(2,9),c=a*x+b;
  var q=mcq("La balance du diagramme modélise \\("+a+v+" + "+b+" = "+c+"\\). Les "+b+" unités libres sont enlevées des deux plateaux. Quelle équation montre le résultat ?",
    {t:"\\("+a+v+" = "+(c-b)+"\\)",fb:"Oui : en enlevant "+b+" des deux plateaux, il reste "+a+v+" sur un plateau, en équilibre avec "+(c-b)+" sur l'autre."},
    [{t:"\\("+a+v+" + "+b+" = "+(c-b)+"\\)",fb:"Cela enlève les unités du plateau droit seulement. Les deux plateaux doivent perdre la même quantité."},
     {t:"\\("+a+v+" = "+c+"\\)",fb:"Cela enlève les unités du plateau gauche seulement. Les deux plateaux doivent perdre la même quantité."},
     {t:"\\("+a+v+" + "+(2*b)+" = "+(c+b)+"\\)",fb:"Cela ajoute des unités aux plateaux. L'étape du diagramme enlève des unités des deux plateaux."}],
    "Enlever la même quantité des deux plateaux garde l'équilibre et donne une équation équivalente.\\[ \\begin{aligned} "+a+v+" + "+b+" - "+b+" &= "+c+" - "+b+" \\\\ "+a+v+" &= "+(c-b)+" \\end{aligned} \\] L'équation obtenue est <b>\\("+a+v+" = "+(c-b)+"\\)</b>.",
    {mode:"balance-figure",a:a,b:b});
  q.figure=u6balanceSVG(a+v+" + "+b,String(c));
  return q;
}, ["Une balance reste horizontale quand la même quantité est enlevée des deux plateaux.", "Commence par soustraire les unités libres de la quantité montrée sur chaque plateau."]);

E("u6-model-problem", 6, ["8.12"], 2, "gen", function(){
  var a=ri(2,9),b=ri(2,15);var cnt=0;while(a===b&&cnt<20){b=ri(2,15);cnt++;}
  if(a===b)b=a+3;
  var x=ri(3,12),c=a*x+b;
  var tpl=pick([
    {p:"Un trajet en taxi coûte des frais de prise en charge de "+b+" $ plus "+a+" $ par kilomètre. Un trajet coûte "+c+" $ en tout. Soit \\(x\\) le nombre de kilomètres.",u:"kilomètres"},
    {p:"Un jardinier demande des frais de déplacement de "+b+" $ plus "+a+" $ par jardinière. Un travail coûte "+c+" $ en tout. Soit \\(x\\) le nombre de jardinières.",u:"jardinières"},
    {p:"Un forfait de diffusion coûte "+b+" $ pour s'abonner plus "+a+" $ par location de film. Un membre paie "+c+" $ en tout. Soit \\(x\\) le nombre de locations.",u:"locations"},
    {p:"Une école imprime des programmes pour "+b+" $ de frais d'installation plus "+a+" $ par programme. Le coût total est de "+c+" $. Soit \\(x\\) le nombre de programmes.",u:"programmes"}
  ]);
  var prompt=tpl.p+" Quelle équation modélise ce problème ?";
  var sol="Le total, c'est les frais fixes plus le coût par unité fois le nombre d'unités.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\end{aligned} \\] L'équation de modélisation est <b>\\("+a+"x + "+b+" = "+c+"\\)</b>.";
  return mcq(prompt,
    {t:"\\("+a+"x + "+b+" = "+c+"\\)",fb:"Oui : le coût par unité, "+a+", est multiplié par x, les frais fixes, "+b+", sont additionnés, et le total est "+c+"."},
    [{t:"\\("+a+"x - "+b+" = "+c+"\\)",fb:"Cela soustrait les frais fixes. Les frais font partie du coût total, alors ils sont additionnés."},
     {t:"\\("+b+"x + "+a+" = "+c+"\\)",fb:"Cela échange les deux nombres : les frais fixes, "+b+", seraient facturés par unité, ce qui ne correspond pas au problème."},
     {t:"\\(\\frac{x}{"+a+"} + "+b+" = "+c+"\\)",fb:"Cela divise x par le coût par unité. Le coût augmente de "+a+" pour chaque unité, alors x est multiplié par "+a+"."}],
    sol,{mode:"model-problem",a:a,b:b});
}, ["Divise le total en une partie fixe et une partie qui grandit avec l'inconnue.", "Commence par te demander quelle quantité est facturée une fois et quelle quantité est facturée par unité."]);

E("u6-problem-two-step-cr", 6, ["8.12","8.15"], 2, "gen", function(){
  var a=ri(2,9),b=ri(3,18),x=ri(3,14),c=a*x+b;
  var tpl=pick([
    {p:"Un plombier demande des frais de déplacement de "+b+" $ plus "+a+" $ par heure de travail. Une réparation coûte "+c+" $ en tout. Combien d'heures la réparation a-t-elle duré ?",u:"heures"},
    {p:"Un atelier de vélos demande "+b+" $ pour une inspection de mise au point plus "+a+" $ par pièce remplacée. Une facture s'élève à "+c+" $. Combien de pièces ont été remplacées ?",u:"pièces"},
    {p:"Un entraîneur loue un autobus pour "+b+" $ plus "+a+" $ par élève pour les billets. Le coût total est de "+c+" $. Combien d'élèves sont allés en excursion ?",u:"élèves"},
    {p:"Un studio photo demande des frais de séance de "+b+" $ plus "+a+" $ par tirage. Un client paie "+c+" $ en tout. Combien de tirages le client a-t-il commandés ?",u:"tirages"}
  ]);
  var sol="Soit \\(x\\) le nombre de "+tpl.u+". Le total, c'est les frais fixes plus le coût par unité, ce qui donne l'équation, et la résoudre note le processus.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\\\ "+a+"x &= "+(c-b)+" \\\\ x &= "+x+" \\end{aligned} \\] La réponse est <b>"+x+" "+tpl.u+"</b>. Vérification : "+a+"("+x+") + "+b+" = "+c+".";
  return numq(tpl.p+" Donne ta réponse comme un nombre de "+tpl.u+".",x,0,sol,{mode:"problem-two-step",a:a,b:b});
}, ["Modélise le problème avec une équation : une quantité fixe plus une quantité par unité égale le total.", "Commence par écrire l'équation, puis défais les frais ajoutés des deux côtés."]);

E("u6-one-step-problem", 6, ["8.7","8.9"], 1, "gen", function(){
  var mode=pick(["rise","fall","deposit","score"]);
  var prompt,sol,corr,errs,x;
  if(mode==="rise"){
    var a=ri(2,12);x=ri(-4,14);var b=x+a;
    prompt="La température à l'aube était un nombre de degrés inconnu. À midi, elle avait monté de "+a+" degrés pour atteindre "+b+" degrés. Quelle était la température à l'aube, en degrés ?";
    sol="Soit \\(t\\) la température à l'aube. Le problème est représenté par une équation à une étape, avec des jetons ou une droite numérique en tête : monter, c'est additionner.\\[ \\begin{aligned} t + "+a+" &= "+b+" \\\\ t &= "+x+" \\end{aligned} \\] La température à l'aube était de <b>"+x+" degrés</b>.";
    corr={t:String(x),fb:"Oui : "+x+" + "+a+" = "+b+", alors l'équation est satisfaite."};
    errs=[{v:b+a,fb:"Cela additionne la hausse à la température de midi. La température à l'aube doit être plus petite que celle de midi ici."},{v:a,fb:"C'est la taille de la hausse, et non la température de départ."}];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
  }else if(mode==="fall"){
    var a2=ri(2,12);x=ri(2,16);var b2=x-a2;
    prompt="Un randonneur part d'une altitude inconnue, en mètres. Après une descente de "+a2+" mètres, le randonneur est à "+b2+" mètres. Quelle était l'altitude de départ, en mètres ?";
    sol="Soit \\(e\\) l'altitude de départ. Descendre, c'est soustraire, ce qui donne une équation à une étape.\\[ \\begin{aligned} e - "+a2+" &= "+b2+" \\\\ e &= "+x+" \\end{aligned} \\] L'altitude de départ était de <b>"+x+" mètres</b>.";
    corr={t:String(x),fb:"Oui : "+x+" - "+a2+" = "+b2+", alors l'équation est satisfaite."};
    errs=[{v:b2-a2,fb:"Cela descend une deuxième fois. Pour défaire une descente de "+a2+", additionne "+a2+" à l'altitude finale."},{v:a2,fb:"C'est la taille de la descente, et non l'altitude de départ."}];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
  }else if(mode==="deposit"){
    var a3=ri(5,40);x=ri(10,80);var b3=x+a3;
    prompt="Après un dépôt de "+a3+" $, un compte d'épargne contient "+b3+" $. Combien y avait-il dans le compte avant le dépôt, en dollars ?";
    sol="Soit \\(s\\) le montant de départ. Un dépôt s'ajoute au compte, ce qui donne une équation à une étape.\\[ \\begin{aligned} s + "+a3+" &= "+b3+" \\\\ s &= "+x+" \\end{aligned} \\] Le compte contenait <b>"+x+" $</b> avant le dépôt.";
    corr={t:String(x),fb:"Oui : "+x+" + "+a3+" = "+b3+", alors l'équation est satisfaite."};
    errs=[{v:b3+a3,fb:"Cela additionne le dépôt au solde final. Le montant de départ doit être plus petit que le solde final ici."},{v:a3,fb:"C'est la taille du dépôt, et non le montant de départ."}];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
  }
  var a4=ri(3,15);x=ri(5,30);var b4=x-a4;
  prompt="Une équipe perd "+a4+" points à cause d'une pénalité et termine avec "+b4+" points. Combien de points l'équipe avait-elle avant la pénalité ?";
  sol="Soit \\(p\\) les points avant la pénalité. Perdre des points, c'est soustraire, ce qui donne une équation à une étape.\\[ \\begin{aligned} p - "+a4+" &= "+b4+" \\\\ p &= "+x+" \\end{aligned} \\] L'équipe avait <b>"+x+" points</b> avant la pénalité.";
  corr={t:String(x),fb:"Oui : "+x+" - "+a4+" = "+b4+", alors l'équation est satisfaite."};
  errs=[{v:b4-a4,fb:"Cela soustrait la pénalité une deuxième fois. Pour défaire une perte de "+a4+" points, additionne "+a4+" au score final."},{v:a4,fb:"C'est la taille de la pénalité, et non le score de départ."}];
  return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:({"deposit":"x plus","rise":"x plus","fall":"x minus","score":"x minus"})[(mode)]});
}, ["Représente d'abord l'histoire avec une équation à une étape : une valeur de départ plus ou moins un changement égale le résultat.", "Commence par décider si l'histoire additionne à la valeur de départ inconnue ou soustrait d'elle."]);

E("u6-verify-two-step", 6, ["8.16","8.17"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,6),b=ri(1,10),x=ri(2,10),c=a*x+b;
  var isSol=pick([true,false]);var cand=isSol?x:x+pick([1,2]);
  var lhs=a*cand+b;
  var corrStmt=cand+" substitué : "+a+"("+cand+") + "+b+" = "+lhs+(isSol?", et "+lhs+" = "+c+", alors "+cand+" est une solution." : ", et "+lhs+" n'est pas "+c+", alors "+cand+" n'est pas une solution.");
  var wrongArith=(a*cand-b);
  var distr=[
    {t:cand+" substitué : "+a+"("+cand+") + "+b+" = "+wrongArith+(isSol?", et cela donne "+c+", alors "+cand+" est une solution." : ", et cela donne aussi "+c+", alors "+cand+" est une solution."),fb:"Ce calcul soustrait "+b+" au lieu de l'additionner. Refais la substitution avec soin."},
    {t:cand+" substitué : "+a+"("+cand+") + "+b+" = "+lhs+(isSol?", alors "+cand+" n'est pas une solution." : ", et "+lhs+" = "+c+" exactement, alors "+cand+" est une solution."),fb:"La valeur de substitution, "+lhs+", est bonne, mais la conclusion est à l'envers : compare "+lhs+" avec le côté droit, "+c+"."},
    {t:cand+" substitué : ("+a+" + "+b+")("+cand+") = "+((a+b)*cand)+(isSol?", alors "+cand+" est une solution." : ", alors "+cand+" n'est pas une solution, selon cette vérification."),fb:"Cela additionne le coefficient numérique et le terme constant avant de multiplier. Multiplie "+a+" par "+cand+" d'abord, puis additionne "+b+"."}
  ];
  var prompt="Quel énoncé vérifie correctement si \\("+v+" = "+cand+"\\) est une solution de \\("+a+v+" + "+b+" = "+c+"\\) ?";
  var sol="Substitue "+cand+" à "+v+" et compare les deux côtés.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+a+"("+cand+") + "+b+" \\\\ &= "+lhs+" \\end{aligned} \\] Le côté droit vaut "+c+", alors <b>"+cand+" "+(isSol?"est une solution":"n'est pas une solution")+"</b>.";
  return mcq(prompt,{t:corrStmt,fb:"Oui : la substitution est calculée correctement et la conclusion correspond à la comparaison avec "+c+"."},distr,sol,{mode:"verify-two-step",cand:cand});
}, ["Vérifier, c'est substituer la valeur et comparer les deux côtés de l'équation.", "Commence par remplacer la variable par la valeur donnée et par calculer le côté gauche."]);

E("u6-visual-steps", 6, ["8.13","8.8"], 1, "var", varset([
  function(){
    var q=mcq("La balance modélise \\(x + 3 = 10\\). Quelle action est la prochaine étape pour la résoudre, selon la méthode de la balance ?",
      {t:"Enlever 3 unités des deux plateaux, ce qui laisse x en équilibre avec 7.",fb:"Oui : la même quantité quitte les deux plateaux, alors la balance tient et x est isolé."},
      [{t:"Enlever 3 unités du plateau gauche, ce qui laisse x en équilibre avec 10.",fb:"Enlever d'un seul plateau brise l'équilibre : les deux plateaux doivent changer de la même façon."},
       {t:"Ajouter 3 unités aux deux plateaux, ce qui laisse x + 6 en équilibre avec 13.",fb:"Cela garde l'équilibre, mais on s'éloigne d'isoler x."},
       {t:"Enlever 10 unités des deux plateaux, ce qui laisse x en équilibre avec 3.",fb:"Le plateau droit contient 10 unités en tout, avec x inconnu à gauche; l'étape enlève les 3 unités libres à côté de x."}],
      "Les 3 unités libres à côté de x sont enlevées des deux plateaux.\\[ \\begin{aligned} x + 3 - 3 &= 10 - 3 \\\\ x &= 7 \\end{aligned} \\] La prochaine étape est <b>enlever 3 unités des deux plateaux</b>.",
      {mode:"visual-1"});
    q.figure=u6balanceSVG("x + 3","10");
    return q;
  },
  function(){
    var q=mcq("La balance modélise \\(2x = 8\\) : deux groupes égaux de x sont en équilibre avec 8 unités. Les plateaux sont divisés en 2 groupes égaux. Quelle équation montre le résultat ?",
      {t:"\\(x = 4\\)",fb:"Oui : chaque groupe contient un x à gauche et la moitié de 8, c'est-à-dire 4, à droite."},
      [{t:"\\(x = 8\\)",fb:"Cela garde le 8 complet avec un x. Diviser en 2 groupes réduit aussi le côté droit de moitié."},
       {t:"\\(2x = 4\\)",fb:"Cela réduit le côté droit de moitié seulement. Les deux côtés sont divisés en 2 groupes égaux."},
       {t:"\\(x = 6\\)",fb:"Cela soustrait 2 du côté droit. Diviser en groupes, c'est une division, et non une soustraction."}],
      "Diviser les deux plateaux en 2 groupes égaux, c'est diviser par 2 des deux côtés.\\[ \\begin{aligned} 2x \\div 2 &= 8 \\div 2 \\\\ x &= 4 \\end{aligned} \\] L'équation obtenue est <b>\\(x = 4\\)</b>.",
      {mode:"visual-2"});
    q.figure=u6balanceSVG("2x","8");
    return q;
  },
  function(){
    var q=mcq("La droite numérique montre l'étape utilisée pour résoudre \\(x - 4 = 6\\). Quelle est la valeur de \\(x\\) ?",
      {t:"10",fb:"Oui : la flèche saute de 4 unités vers le haut à partir de 6 et arrive à 10, et 10 - 4 = 6."},
      [{t:"6",fb:"C'est le point de départ du saut, le résultat après la soustraction de 4."},
       {t:"2",fb:"Cela saute de 4 unités vers le bas à partir de 6. Défaire une soustraction de 4, c'est additionner 4."},
       {t:"4",fb:"C'est la taille du saut, et non le point d'arrivée."}],
      "La droite numérique défait la soustraction en additionnant 4.\\[ \\begin{aligned} x - 4 &= 6 \\\\ x &= 6 + 4 \\\\ x &= 10 \\end{aligned} \\] La réponse est <b>10</b>.",
      {mode:"visual-3"});
    q.figure=u6numLineSVG(0,12,[{v:6,label:"départ"}],6,10,"+4");
    return q;
  },
  function(){
    var q=mcq("La balance modélise \\(3x + 1 = 13\\). Quelle équation montre le résultat après la première étape de la balance, qui enlève l'unité libre des deux plateaux ?",
      {t:"\\(3x = 12\\)",fb:"Oui : en enlevant 1 unité des deux plateaux, il reste 3x en équilibre avec 12."},
      [{t:"\\(3x + 1 = 12\\)",fb:"Cela enlève l'unité du plateau droit seulement. Les deux plateaux doivent perdre la même quantité."},
       {t:"\\(3x = 13\\)",fb:"Cela enlève l'unité du plateau gauche seulement. Les deux plateaux doivent perdre la même quantité."},
       {t:"\\(x = 12\\)",fb:"Cela divise aussi par 3 dans la même étape. La première étape de la balance enlève seulement l'unité libre."}],
      "La première étape enlève l'unité libre, 1, des deux plateaux.\\[ \\begin{aligned} 3x + 1 - 1 &= 13 - 1 \\\\ 3x &= 12 \\end{aligned} \\] L'équation obtenue est <b>\\(3x = 12\\)</b>.",
      {mode:"visual-4"});
    q.figure=u6balanceSVG("3x + 1","13");
    return q;
  },
  function(){
    var q=mcq("La droite numérique montre l'étape utilisée pour résoudre \\(x + 5 = 9\\). Quelle est la valeur de \\(x\\) ?",
      {t:"4",fb:"Oui : la flèche saute de 5 unités vers le bas à partir de 9 et arrive à 4, et 4 + 5 = 9."},
      [{t:"9",fb:"C'est le point de départ du saut, le total du côté droit."},
       {t:"14",fb:"Cela saute de 5 unités vers le haut à partir de 9. Défaire une addition de 5, c'est soustraire 5."},
       {t:"5",fb:"C'est la taille du saut, et non le point d'arrivée."}],
      "La droite numérique défait l'addition en soustrayant 5.\\[ \\begin{aligned} x + 5 &= 9 \\\\ x &= 9 - 5 \\\\ x &= 4 \\end{aligned} \\] La réponse est <b>4</b>.",
      {mode:"visual-5"});
    q.figure=u6numLineSVG(0,16,[{v:9,label:"départ"}],9,4,"-5");
    return q;
  }
]), ["Une étape de diagramme doit changer les deux côtés de l'équation de la même façon.", "Commence par lire ce que la balance ou la droite numérique fait au côté avec la variable."]);

E("u6-verify-one-step", 6, ["8.10","8.11"], 2, "var", varset([
  function(){
    return mcq("Quel énoncé vérifie correctement si \\(x = 7\\) est une solution de \\(x + 4 = 11\\) ?",
      {t:"7 substitué : 7 + 4 = 11, et 11 = 11, alors 7 est une solution.",fb:"Oui : la substitution donne exactement le côté droit, alors la valeur est une solution."},
      [{t:"7 substitué : 7 + 4 = 10, et 10 n'est pas 11, alors 7 n'est pas une solution.",fb:"Le calcul est faux : 7 + 4 = 11, et non 10."},
       {t:"7 substitué : 7 - 4 = 3, et 3 n'est pas 11, alors 7 n'est pas une solution.",fb:"Cela soustrait 4. L'équation additionne 4 à la variable, alors la vérification additionne aussi."},
       {t:"7 substitué : 7 + 4 = 11, alors 7 n'est pas une solution.",fb:"La substitution est bonne, mais la conclusion est à l'envers : les côtés correspondent, alors 7 est une solution."}],
      "Substitue 7 à x et compare les côtés.\\[ \\begin{aligned} x + 4 &= 7 + 4 \\\\ &= 11 \\end{aligned} \\] Les côtés correspondent, alors <b>7 est une solution</b>.",
      {mode:"verify-one-1"});
  },
  function(){
    return mcq("Quel énoncé vérifie correctement si \\(x = 10\\) est une solution de \\(x - 3 = 8\\) ?",
      {t:"10 substitué : 10 - 3 = 7, et 7 n'est pas 8, alors 10 n'est pas une solution.",fb:"Oui : la substitution donne 7, ce qui ne correspond pas au côté droit, 8."},
      [{t:"10 substitué : 10 - 3 = 8, et 8 = 8 comme requis, alors 10 est une solution.",fb:"Le calcul est faux : 10 - 3 = 7, et non 8."},
       {t:"10 substitué : 10 + 3 = 13, et 13 n'est pas 8, alors 10 n'est pas une solution.",fb:"Cela additionne 3. L'équation soustrait 3 de la variable, alors la vérification soustrait aussi."},
       {t:"10 substitué : 10 - 3 = 7, et 7 n'est pas 8, alors 10 est une solution.",fb:"La substitution est bonne, mais la conclusion est à l'envers : 7 n'est pas égal à 8."}],
      "Substitue 10 à x et compare les côtés.\\[ \\begin{aligned} x - 3 &= 10 - 3 \\\\ &= 7 \\end{aligned} \\] Le côté droit vaut 8, alors <b>10 n'est pas une solution</b>.",
      {mode:"verify-one-2"});
  },
  function(){
    return mcq("Quel énoncé vérifie correctement si \\(x = 8\\) est une solution de \\(x + 6 = 15\\) ?",
      {t:"8 substitué : 8 + 6 = 14, et 14 n'est pas 15, alors 8 n'est pas une solution.",fb:"Oui : la substitution donne 14, ce qui ne correspond pas au côté droit, 15."},
      [{t:"8 substitué : 8 + 6 = 15, et 15 = 15 comme requis, alors 8 est une solution.",fb:"Le calcul est faux : 8 + 6 = 14, et non 15."},
       {t:"8 substitué : 8 - 6 = 2, et 2 n'est pas 15, alors 8 n'est pas une solution.",fb:"Cela soustrait 6. L'équation additionne 6 à la variable, alors la vérification additionne aussi."},
       {t:"8 substitué : 8 + 6 = 14, et 14 n'est pas 15, alors 8 est une solution.",fb:"La substitution est bonne, mais la conclusion est à l'envers : 14 n'est pas égal à 15."}],
      "Substitue 8 à x et compare les côtés.\\[ \\begin{aligned} x + 6 &= 8 + 6 \\\\ &= 14 \\end{aligned} \\] Le côté droit vaut 15, alors <b>8 n'est pas une solution</b>.",
      {mode:"verify-one-3"});
  },
  function(){
    return mcq("Quel énoncé vérifie correctement si \\(x = 7\\) est une solution de \\(x - 5 = 2\\) ?",
      {t:"7 substitué : 7 - 5 = 2, et 2 = 2, alors 7 est une solution.",fb:"Oui : la substitution donne exactement le côté droit, alors la valeur est une solution."},
      [{t:"7 substitué : 7 - 5 = 3, et 3 n'est pas 2, alors 7 n'est pas une solution.",fb:"Le calcul est faux : 7 - 5 = 2, et non 3."},
       {t:"7 substitué : 7 + 5 = 12, et 12 n'est pas 2, alors 7 n'est pas une solution.",fb:"Cela additionne 5. L'équation soustrait 5 de la variable, alors la vérification soustrait aussi."},
       {t:"7 substitué : 7 - 5 = 2, alors 7 n'est pas une solution.",fb:"La substitution est bonne, mais la conclusion est à l'envers : les côtés correspondent, alors 7 est une solution."}],
      "Substitue 7 à x et compare les côtés.\\[ \\begin{aligned} x - 5 &= 7 - 5 \\\\ &= 2 \\end{aligned} \\] Les côtés correspondent, alors <b>7 est une solution</b>.",
      {mode:"verify-one-4"});
  },
  function(){
    return mcq("Quel énoncé vérifie correctement si \\(x = 12\\) est une solution de \\(x + 9 = 20\\) ?",
      {t:"12 substitué : 12 + 9 = 21, et 21 n'est pas 20, alors 12 n'est pas une solution.",fb:"Oui : la substitution donne 21, ce qui ne correspond pas au côté droit, 20."},
      [{t:"12 substitué : 12 + 9 = 20, et 20 = 20 comme requis, alors 12 est une solution.",fb:"Le calcul est faux : 12 + 9 = 21, et non 20."},
       {t:"12 substitué : 12 - 9 = 3, et 3 n'est pas 20, alors 12 n'est pas une solution.",fb:"Cela soustrait 9. L'équation additionne 9 à la variable, alors la vérification additionne aussi."},
       {t:"12 substitué : 12 + 9 = 21, et 21 n'est pas 20, alors 12 est une solution.",fb:"La substitution est bonne, mais la conclusion est à l'envers : 21 n'est pas égal à 20."}],
      "Substitue 12 à x et compare les côtés.\\[ \\begin{aligned} x + 9 &= 12 + 9 \\\\ &= 21 \\end{aligned} \\] Le côté droit vaut 20, alors <b>12 n'est pas une solution</b>.",
      {mode:"verify-one-5"});
  }
]), ["Vérifier, c'est substituer la valeur dans l'équation originale et comparer les côtés.", "Commence par remplacer la variable par la valeur donnée, puis calcule ce côté."]);

E("u6-one-step-problem-cr", 6, ["8.9","8.7"], 1, "gen", function(){
  var mode=pick(["temp","tank","owing","altitude"]);
  var prompt,sol,x;
  if(mode==="temp"){
    var a=ri(3,14);x=ri(-6,12);var b=x-a;
    prompt="Pendant la nuit, la température a baissé de "+a+" degrés et a atteint "+b+" degrés le matin. Quelle était la température le soir, en degrés ?";
    sol="Soit \\(t\\) la température du soir. Une baisse, c'est une soustraction, ce qui donne une équation à une étape.\\[ \\begin{aligned} t - "+a+" &= "+b+" \\\\ t &= "+x+" \\end{aligned} \\] La température du soir était de <b>"+x+" degrés</b>. Vérification : "+x+" - "+a+" = "+b+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
  }else if(mode==="tank"){
    var a2=ri(4,20);x=ri(15,60);var b2=x+a2;
    prompt="Un réservoir d'eau gagne "+a2+" litres lors d'une livraison et contient ensuite "+b2+" litres. Combien de litres y avait-il dans le réservoir avant la livraison ?";
    sol="Soit \\(w\\) la quantité avant la livraison. Un gain, c'est une addition, ce qui donne une équation à une étape.\\[ \\begin{aligned} w + "+a2+" &= "+b2+" \\\\ w &= "+x+" \\end{aligned} \\] Le réservoir contenait <b>"+x+" litres</b> avant la livraison. Vérification : "+x+" + "+a2+" = "+b2+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
  }else if(mode==="owing"){
    var a3=ri(3,25);x=ri(5,50);var b3=x-a3;
    prompt="Sam paie "+a3+" $ pour un prêt et doit encore "+b3+" $. Combien Sam devait-il au départ, en dollars ?";
    sol="Soit \\(d\\) le montant dû au départ. Un paiement soustrait du montant dû, ce qui donne une équation à une étape.\\[ \\begin{aligned} d - "+a3+" &= "+b3+" \\\\ d &= "+x+" \\end{aligned} \\] Sam devait <b>"+x+" $</b> au départ. Vérification : "+x+" - "+a3+" = "+b3+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
  }
  var a4=ri(10,60);x=ri(20,120);var b4=x+a4;
  prompt="Un drone monte de "+a4+" mètres depuis son point de lancement et atteint une altitude de "+b4+" mètres au-dessus du fond de la vallée. À quelle hauteur au-dessus du fond de la vallée se trouvait le point de lancement, en mètres ?";
  sol="Soit \\(h\\) la hauteur du point de lancement. Monter ajoute de la hauteur, ce qui donne une équation à une étape.\\[ \\begin{aligned} h + "+a4+" &= "+b4+" \\\\ h &= "+x+" \\end{aligned} \\] Le point de lancement était à <b>"+x+" mètres</b> au-dessus du fond de la vallée. Vérification : "+x+" + "+a4+" = "+b4+".";
  return numq(prompt,x,0,sol,{mode:mode,shape:({"altitude":"x plus","tank":"x plus","owing":"x minus","temp":"x minus"})[(mode)]});
}, ["Représente l'histoire avec une équation à une étape : une valeur de départ plus ou moins un changement égale le résultat.", "Commence par décider si le changement s'ajoute à la valeur de départ inconnue ou s'en soustrait."]);

E("u6-preservation-problem-cr", 6, ["8.2","8.15"], 1, "gen", function(){
  var mode=pick(["groups","packs","sharing"]);
  var prompt,sol,x;
  if(mode==="groups"){
    var a=ri(2,9);x=ri(3,15);var b=a*x;
    prompt=a+" groupes égaux d'élèves contiennent "+b+" élèves en tout, sans élève en reste. Combien d'élèves y a-t-il dans chaque groupe ?";
    sol="Soit \\(g\\) le nombre d'élèves dans chaque groupe. Applique la préservation de l'égalité : divise les deux côtés par le même nombre, "+a+".\\[ \\begin{aligned} "+a+"g &= "+b+" \\\\ g &= "+x+" \\end{aligned} \\] Chaque groupe compte <b>"+x+" élèves</b>. Vérification : "+a+" fois "+x+" donne "+b+".";
    return numq(prompt,x,0,sol,{mode:mode});
  }else if(mode==="packs"){
    var a2=ri(3,10);x=ri(4,12);var b2=a2*x;
    prompt="Les marqueurs viennent en paquets de "+a2+". Un enseignant achète assez de paquets pour avoir "+b2+" marqueurs, sans reste. Combien de paquets l'enseignant a-t-il achetés ?";
    sol="Soit \\(p\\) le nombre de paquets. Applique la préservation de l'égalité : divise les deux côtés par le même nombre, "+a2+".\\[ \\begin{aligned} "+a2+"p &= "+b2+" \\\\ p &= "+x+" \\end{aligned} \\] L'enseignant a acheté <b>"+x+" paquets</b>. Vérification : "+a2+" fois "+x+" donne "+b2+".";
    return numq(prompt,x,0,sol,{mode:mode});
  }
  var a3=ri(2,8);x=ri(3,14);var total=a3*x;
  prompt="Une corde de "+total+" mètres est coupée en "+a3+" morceaux égaux. Quelle est la longueur de chaque morceau, en mètres ?";
  sol="Soit \\(L\\) la longueur de chaque morceau, alors \\("+a3+"L = "+total+"\\). Applique la préservation de l'égalité : divise les deux côtés par le même nombre, "+a3+".\\[ \\begin{aligned} "+a3+"L &= "+total+" \\\\ L &= "+x+" \\end{aligned} \\] Chaque morceau mesure <b>"+x+" mètres</b>. Vérification : "+a3+" fois "+x+" donne "+total+".";
  return numq(prompt,x,0,sol,{mode:mode});
}, ["Transforme le problème en équation, puis garde-la en équilibre en faisant la même opération aux deux côtés.", "Commence par nommer l'inconnue et par écrire ce que les groupes ou les paquets multiplient pour donner."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.15 names modelling a problem with a linear equation; the deal runs that routine in the stem's own framing. Indicator-wording ceiling.
// LEVELBASIS: u6-model-solve-cr=model a fee-plus-per-unit problem with a linear equation and solve it (8.12, 8.15)
E("u6-model-solve-cr", 6, ["8.12","8.15"], 2, "gen", function(){
  var a=ri(3,12),b=ri(10,45),x=ri(6,20),c=a*x+b;
  var tpl=pick([
    {p:"La location d'une salle coûte des frais de réservation de "+b+" $ plus "+a+" $ par invité pour la restauration. Un groupe paie "+c+" $ en tout. Pour combien d'invités la restauration a-t-elle été fournie ?",u:"invités"},
    {p:"Une entreprise de déménagement demande "+b+" $ pour le camion plus "+a+" $ par boîte chargée. Un client paie "+c+" $ en tout. Combien de boîtes ont été chargées ?",u:"boîtes"},
    {p:"Un magasin de ski demande "+b+" $ de frais de base pour un laissez-passer de saison plus "+a+" $ par jour de ski noté. Un skieur paie "+c+" $ en tout. Combien de jours de ski ont été notés ?",u:"jours de ski"},
    {p:"Un traiteur demande "+b+" $ pour l'installation plus "+a+" $ par plateau de nourriture. Une facture d'événement s'élève à "+c+" $ en tout. Combien de plateaux ont été commandés ?",u:"plateaux"}
  ]);
  var sol="Modélise d'abord le problème : soit \\(x\\) le nombre de "+tpl.u+". Les frais fixes plus le coût par unité donnent le total. Résous ensuite, en notant chaque étape en équilibre.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\\\ "+a+"x &= "+(c-b)+" \\\\ x &= "+x+" \\end{aligned} \\] La réponse est <b>"+x+" "+tpl.u+"</b>. Vérifie par substitution : "+a+"("+x+") + "+b+" = "+c+".";
  return numq(tpl.p+" Modélise le problème avec une équation linéaire et résous-la. Donne ta réponse comme un nombre de "+tpl.u+".",x,0,sol,{mode:"model-solve",a:a,b:b});
}, ["Modélise d'abord : une quantité fixe plus une quantité par unité fois l'inconnue égale le total.", "Commence par nommer l'inconnue et par écrire l'équation que l'histoire décrit."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The two-step routine in selected response form, in both of the varset's templates (the ferry discount; the baker's trays); the numeric options can also be checked by substitution. Indicator-wording ceiling.
// LEVELBASIS: u6-two-step-context=solve a two-step equation in a context (8.15, 8.12)
E("u6-two-step-context", 6, ["8.15","8.12"], 2, "gen", function(){
  var mode=pick(["left","per"]);
  var prompt,sol,corr,errs,x;
  if(mode==="left"){
    var a=ri(3,9),n=ri(4,12),b=ri(5,30),total=a*n+b;
    prompt="Un boulanger prépare "+total+" petits pains en tout. De ceux-ci, "+b+" petits pains vont dans un panier d'étalage, et le reste est divisé également sur "+a+" plateaux. Combien de petits pains y a-t-il sur chaque plateau ?";
    x=n;
    sol="Soit \\(r\\) le nombre de petits pains sur chaque plateau. Les plateaux contiennent le total moins les petits pains du panier.\\[ \\begin{aligned} "+a+"r + "+b+" &= "+total+" \\\\ "+a+"r &= "+(total-b)+" \\\\ r &= "+n+" \\end{aligned} \\] Chaque plateau contient <b>"+n+" petits pains</b>.";
    corr={t:String(n),fb:"Oui : en enlevant les "+b+" petits pains du panier, il reste "+(total-b)+" petits pains sur "+a+" plateaux, c'est-à-dire "+n+" par plateau."};
    errs=[{v:total-b,fb:"C'est le nombre de petits pains sur tous les plateaux ensemble. Divise par "+a+" pour obtenir les petits pains par plateau."},{v:Math.floor(total/a),fb:"Cela divise le total complet par "+a+", y compris les petits pains du panier. Enlève d'abord les petits pains du panier."},{v:n+a,fb:"Vérifie : "+a+" plateaux de "+(n+a)+" plus "+b+" petits pains du panier donneraient plus que "+total+"." }];
    return mcq(prompt,corr,u6iopts(n,errs),sol,{mode:mode,shape:(mode)});
  }
  var a2=ri(3,11),x2=ri(6,18),b2=ri(4,25),c2=a2*x2-b2;
  prompt="Un traversier vend des billets à "+a2+" $ chacun. Après un rabais de groupe de "+b2+" $, une école paie "+c2+" $ pour ses billets. Combien de billets l'école a-t-elle achetés ?";
  x=x2;
  sol="Soit \\(t\\) le nombre de billets. Le rabais est soustrait du coût des billets.\\[ \\begin{aligned} "+a2+"t - "+b2+" &= "+c2+" \\\\ "+a2+"t &= "+(c2+b2)+" \\\\ t &= "+x2+" \\end{aligned} \\] L'école a acheté <b>"+x2+" billets</b>. Vérification : "+a2+"("+x2+") - "+b2+" = "+c2+".";
  corr={t:String(x2),fb:"Oui : en rajoutant le rabais, on obtient "+a2+"t = "+(c2+b2)+", et en divisant par "+a2+", on obtient "+x2+"." };
  errs=[{v:c2+b2,fb:"Cela défait le rabais, mais arrête avant de diviser par le prix du billet."},{v:Math.max(1,Math.floor((c2-b2)/a2)),fb:"Cela enlève le rabais une deuxième fois. Le rabais se défait en le rajoutant."},{v:x2+3,fb:"Vérifie : "+a2+"("+ (x2+3) +") - "+b2+" donne plus que "+c2+"." }];
  return mcq(prompt,corr,u6iopts(x2,errs),sol,{mode:mode,shape:(mode)});
}, ["Écris l'équation que l'histoire décrit, en surveillant les quantités ajoutées au total ou enlevées du total.", "Commence par séparer la partie par unité de la quantité fixe qui est ajoutée ou soustraite."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The flawed work is shown but the error never has to be identified; as delivered the item is the taught solve (French mode census over 60 deals: 50 wrong-steps to 10 verify-claim; both modes are the solve as delivered). Error-framing principle (November 26, 2026).
// LEVELBASIS: u6-verify-error=solve an equation whose shown work or verification is flawed (8.16, 8.10)
E("u6-verify-error", 6, ["8.16","8.10"], 2, "var", varset([
  function(){
    return mcq("Rae résout \\(2x + 4 = 18\\) en écrivant \\(2x = 22\\), puis \\(x = 11\\). Quelle est la bonne solution ?",
      {t:"7",fb:"Oui : en soustrayant 4 des deux côtés, on obtient 2x = 14, et en divisant par 2, on obtient 7."},
      [{t:"11",fb:"C'est la réponse de Rae. Elle a additionné 4 au côté droit au lieu de le soustraire."},
       {t:"14",fb:"C'est la valeur de 2x après la bonne première étape, et non la valeur de x."},
       {t:"9",fb:"Vérifie : 2(9) + 4 = 22, et non 18."}],
      "L'erreur de Rae est à la première étape : le 4 doit être soustrait des deux côtés, et non additionné.\\[ \\begin{aligned} 2x + 4 &= 18 \\\\ 2x &= 14 \\\\ x &= 7 \\end{aligned} \\] La bonne solution est <b>7</b>. Vérification : 2(7) + 4 = 18.",
      {mode:"verify-error-1"});
  },
  function(){
    return mcq("Tom résout \\(x - 6 = 9\\) en écrivant \\(x = 3\\), en disant qu'il a déplacé le 6 de l'autre côté et soustrait. Quelle est la bonne solution ?",
      {t:"15",fb:"Oui : en additionnant 6 aux deux côtés, on obtient 15, et 15 - 6 = 9."},
      [{t:"3",fb:"C'est la réponse de Tom. Soustraire 6 encore s'éloigne de la solution."},
       {t:"9",fb:"C'est le côté droit de l'équation, et non la valeur de x."},
       {t:"13",fb:"Vérifie : 13 - 6 = 7, et non 9."}],
      "L'erreur de Tom est le sens de l'opération inverse : soustraire 6 se défait en additionnant 6 aux deux côtés.\\[ \\begin{aligned} x - 6 &= 9 \\\\ x &= 15 \\end{aligned} \\] La bonne solution est <b>15</b>. Vérification : 15 - 6 = 9.",
      {mode:"verify-error-2"});
  },
  function(){
    return mcq("Ana résout \\(4x - 3 = 29\\) en écrivant \\(4x = 26\\), puis \\(x = 6,5\\). Quelle est la bonne solution ?",
      {t:"8",fb:"Oui : en additionnant 3 aux deux côtés, on obtient 4x = 32, et en divisant par 4, on obtient 8."},
      [{t:"6,5",fb:"C'est la réponse d'Ana. Elle a soustrait 3 du côté droit au lieu de le rajouter."},
       {t:"32,0",fb:"C'est la valeur de 4x après la bonne première étape, et non la valeur de x."},
       {t:"7",fb:"Vérifie : 4(7) - 3 = 25, et non 29."}],
      "L'erreur d'Ana est à la première étape : le 3 soustrait doit être rajouté des deux côtés.\\[ \\begin{aligned} 4x - 3 &= 29 \\\\ 4x &= 32 \\\\ x &= 8 \\end{aligned} \\] La bonne solution est <b>8</b>. Vérification : 4(8) - 3 = 29.",
      {mode:"verify-error-3"});
  },
  function(){
    return mcq("Leo résout \\(\\frac{x}{3} = 7\\) en écrivant \\(x = 7 - 3 = 4\\). Quelle est la bonne solution ?",
      {t:"21",fb:"Oui : en multipliant les deux côtés par 3, on obtient 21, et 21 divisé par 3 donne 7."},
      [{t:"4",fb:"C'est la réponse de Leo. Il a soustrait le diviseur au lieu de multiplier par lui."},
       {t:"7",fb:"C'est le résultat après la division, et non la valeur de x lui-même."},
       {t:"10",fb:"Vérifie : 10 divisé par 3 ne donne pas 7."}],
      "L'erreur de Leo est l'opération inverse : la division par 3 se défait en multipliant les deux côtés par 3.\\[ \\begin{aligned} \\frac{x}{3} &= 7 \\\\ x &= 21 \\end{aligned} \\] La bonne solution est <b>21</b>. Vérification : 21 divisé par 3 donne 7.",
      {mode:"verify-error-4"});
  },
  function(){
    return mcq("Kim affirme que \\(x = 13\\) résous \\(x + 8 = 19\\), et vérifie en écrivant \\(13 + 8 = 19\\). Quelle est la bonne solution ?",
      {t:"11",fb:"Oui : 11 + 8 = 19. La vérification de Kim elle-même est fausse, car 13 + 8 = 21."},
      [{t:"13",fb:"C'est l'affirmation de Kim. Sa vérification écrit 13 + 8 = 19, mais 13 + 8 donne en fait 21."},
       {t:"19",fb:"C'est le côté droit de l'équation, et non la valeur de x."},
       {t:"8",fb:"C'est le nombre ajouté à x, et non la valeur de x."}],
      "La vérification de Kim contient une erreur de calcul : substituer 13 donne 21, et non 19, alors 13 n'est pas une solution. En résolvant directement :\\[ \\begin{aligned} x + 8 &= 19 \\\\ x &= 11 \\end{aligned} \\] La bonne solution est <b>11</b>. Vérification : 11 + 8 = 19.",
      {mode:"verify-error-5"});
  }
]), ["Lis le travail montré ligne par ligne et trouve la première ligne qui brise l'équilibre ou le calcul.", "Commence par vérifier la première étape du travail montré contre l'opération inverse qu'elle demande."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught preservation-of-equality routine for 8.14, in both orientations. Indicator-wording ceiling.
// LEVELBASIS: u6-solve-challenge-cr=solve a two-step equation showing balanced steps (8.2, 8.14)
E("u6-solve-challenge-cr", 6, ["8.2","8.14"], 2, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["minus","swapped"]);
  var prompt,sol,x;
  if(mode==="minus"){
    var a=ri(4,12);x=ri(8,25);var b=ri(5,a*x-10),c=a*x-b;
    prompt="Résous \\("+a+v+" - "+b+" = "+c+"\\) pour \\("+v+"\\). Montre chaque étape en équilibre dans ton travail.";
    sol="Applique la préservation de l'égalité deux fois : additionne "+b+" aux deux côtés, puis divise les deux côtés par "+a+".\\[ \\begin{aligned} "+a+v+" - "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c+b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>. Vérifie par substitution : "+a+"("+x+") - "+b+" = "+c+".";
    return numq(prompt,x,0,sol,{mode:mode,shape:(mode),a:a,b:b});
  }
  var a2=ri(3,11);x=ri(6,20);var b2=ri(4,30),c2=a2*x+b2;
  prompt="Résous \\("+c2+" = "+a2+v+" + "+b2+"\\) pour \\("+v+"\\). Montre chaque étape en équilibre dans ton travail.";
  sol="La variable est du côté droit, mais les mêmes étapes en équilibre s'appliquent : soustrais "+b2+" des deux côtés, puis divise les deux côtés par "+a2+".\\[ \\begin{aligned} "+c2+" &= "+a2+v+" + "+b2+" \\\\ "+(c2-b2)+" &= "+a2+v+" \\\\ "+x+" &= "+v+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>. Vérifie par substitution : "+a2+"("+x+") + "+b2+" = "+c2+".";
  return numq(prompt,x,0,sol,{mode:mode,shape:(mode),a:a2,b:b2});
}, ["Défais les opérations dans l'ordre inverse, en gardant les deux côtés en équilibre à chaque étape.", "Commence par l'opération qui a été appliquée en dernier à la variable."]);


// Level 2 depth build, December 4, 2026 (post-midterm queue). Miroirs des
// quatre nouvelles entrées anglaises du même jour.
// LEVELBASIS: u6-balance-two-moves=interpret a balance diagram through two preservation-of-equality moves and record the steps symbolically (8.1)
E("u6-balance-two-moves", 6, ["8.1"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,5),x=ri(2,10),b=ri(2,9),c=a*x+b;
  var q=mcq("La balance du diagramme modélise \\("+a+v+" + "+b+" = "+c+"\\). Les "+b+" unités libres sont enlevées des deux plateaux, puis les deux plateaux sont divisés en "+a+" groupes égaux. Quelle est la valeur de \\("+v+"\\) ?",
    {t:String(x),fb:"Oui : en enlevant "+b+" des deux plateaux, il reste "+a+v+" = "+(c-b)+", et diviser en "+a+" groupes égaux laisse "+v+" = "+x+"."},
    u6iopts(x,[{v:c-b,fb:"C'est la quantité qui reste en équilibre avec "+a+v+" après l'enlèvement des unités libres. Il faut encore diviser les plateaux en "+a+" groupes égaux."},
               {v:Math.round((c+b)/a),fb:"Cela rajoute les unités libres avant de diviser. Les unités sont enlevées des deux plateaux, et non ajoutées."},
               {v:x+1,fb:"Vérifie : "+a+"("+(x+1)+") + "+b+" = "+(a*(x+1)+b)+", ce qui dépasse "+c+"."}]),
    "Chaque mouvement est fait sur les deux plateaux, alors l'équilibre est préservé et le processus peut être noté de façon symbolique.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] La réponse est <b>\\("+v+" = "+x+"\\)</b>. Vérifie : "+a+"("+x+") + "+b+" = "+c+".",
    {mode:"balance-two-moves",a:a,b:b});
  q.figure=u6balanceSVG(a+v+" + "+b,String(c));
  return q;
}, ["Les deux mouvements agissent sur les deux plateaux : d'abord les unités libres sont enlevées, puis ce qui reste est divisé en groupes égaux.", "Commence par enlever les unités libres des deux plateaux et par écrire l'équation obtenue."]);

// LEVELBASIS: u6-equivalent-chain=apply two preservation-of-equality operations in order to write an equivalent form of an equation (8.3)
E("u6-equivalent-chain", 6, ["8.3"], 2, "gen", function(){
  var v=pick(["x","n","m","y","b","r"]);
  var a=ri(2,6),x=ri(2,9),rhs=a*x,k=ri(2,4),m=ri(2,15);
  var prompt="En partant de \\("+a+v+" = "+rhs+"\\), un élève multiplie d'abord les deux côtés par "+k+", puis additionne "+m+" aux deux côtés. Quelle équation obtient-on ?";
  var corr={t:"\\("+(a*k)+v+" + "+m+" = "+(rhs*k+m)+"\\)",fb:"Oui : multiplier les deux côtés par "+k+" donne "+(a*k)+v+" = "+(rhs*k)+", et additionner "+m+" aux deux côtés donne le résultat montré."};
  var distr=[
    {t:"\\("+(a*k)+v+" + "+m+" = "+(rhs+m)+"\\)",fb:"Cela multiplie le côté gauche par "+k+" à la première étape, mais laisse le côté droit inchangé. Les deux côtés doivent être multipliés."},
    {t:"\\("+(a*k)+v+" + "+(k*m)+" = "+((rhs+m)*k)+"\\)",fb:"Cela additionne "+m+" d'abord et multiplie ensuite, alors le "+m+" ajouté est lui aussi multiplié par "+k+". Les étapes sont faites dans l'ordre donné : multiplier d'abord, additionner ensuite."},
    {t:"\\("+(a*k)+v+" = "+(rhs*k+m)+"\\)",fb:"Cela additionne "+m+" au côté droit seulement à la deuxième étape. Le "+m+" doit être additionné aux deux côtés."}];
  var sol="Une équation équivalente vient de faire exactement la même chose aux deux côtés, une étape à la fois.\\[ \\begin{aligned} "+a+v+" &= "+rhs+" \\\\ "+(a*k)+v+" &= "+(rhs*k)+" \\\\ "+(a*k)+v+" + "+m+" &= "+(rhs*k+m)+" \\end{aligned} \\] Les deux formes ont la même solution, \\("+v+" = "+x+"\\) : substituer "+x+" dans le résultat donne "+(a*k)+"("+x+") + "+m+" = "+(rhs*k+m)+". La réponse est <b>\\("+(a*k)+v+" + "+m+" = "+(rhs*k+m)+"\\)</b>.";
  return mcq(prompt,corr,distr,sol,{mode:"equivalent-chain",a:a,k:k});
}, ["Les équations équivalentes viennent de faire exactement la même opération aux deux côtés, une étape à la fois.", "Commence par appliquer la première étape, la multiplication, aux deux côtés avant toute autre chose."]);

// LEVELBASIS: u6-steps-sequence=read the complete sequence of balance steps that solves a two-step equation from its diagram (8.13)
E("u6-steps-sequence", 6, ["8.13"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,5),x=ri(2,10),b=ri(2,9),c=a*x+b;
  var q=mcq("La balance du diagramme modélise \\("+a+v+" + "+b+" = "+c+"\\). Quelle suite d'étapes résout l'équation selon la méthode de la balance ?",
    {t:"Enlever "+b+" unités des deux plateaux, ce qui laisse \\("+a+v+" = "+(c-b)+"\\), puis diviser les deux plateaux en "+a+" groupes égaux, ce qui laisse \\("+v+" = "+x+"\\).",fb:"Oui : les unités libres sont d'abord enlevées des deux plateaux, et diviser ce qui reste en "+a+" groupes égaux isole "+v+"."},
    [{t:"Enlever "+b+" unités du plateau gauche seulement, ce qui laisse \\("+a+v+" = "+(c-b)+"\\), puis diviser les deux plateaux en "+a+" groupes égaux, ce qui laisse \\("+v+" = "+x+"\\).",fb:"Enlever des unités d'un seul plateau brise l'équilibre. Chaque mouvement doit changer les deux plateaux de la même façon."},
     {t:"Diviser les deux plateaux en "+a+" groupes égaux, ce qui laisse \\("+v+" = "+x+"\\), puis enlever "+b+" unités des deux plateaux.",fb:"Diviser d'abord n'isole pas "+v+" : les "+b+" unités libres sont encore sur le plateau gauche, mélangées aux groupes. Les unités libres sont enlevées d'abord."},
     {t:"Ajouter "+b+" unités aux deux plateaux, ce qui laisse \\("+a+v+" + "+(2*b)+" = "+(c+b)+"\\), puis diviser les deux plateaux en "+a+" groupes égaux.",fb:"Cela ajoute des unités aux plateaux. La première étape de la balance enlève les unités libres à côté de "+a+v+"."}],
    "Les étapes de résolution suivent le diagramme dans l'ordre : les unités libres sont d'abord enlevées des deux plateaux, puis les groupes restants sont divisés également.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] Les étapes sont <b>enlever "+b+" unités des deux plateaux, puis diviser les deux plateaux en "+a+" groupes égaux</b>.",
    {mode:"steps-sequence",a:a,b:b});
  q.figure=u6balanceSVG(a+v+" + "+b,String(c));
  return q;
}, ["Une suite de résolution défait les opérations dans l'ordre : les unités libres d'abord, puis le regroupement.", "Commence par te demander ce qui doit arriver aux unités libres à côté de la variable avant que les groupes puissent être divisés."]);

// LEVELBASIS: u6-numberline-equation=read both the equation and its solution from a number line representation of the solving step (8.8)
E("u6-numberline-equation", 6, ["8.8"], 2, "gen", function(){
  var a=ri(3,8),b=ri(-4,9),x=b-a;
  var lo=Math.min(x,b)-2,hi=Math.max(x,b)+2;
  var q=mcq("La droite numérique montre l'étape utilisée pour résoudre une équation à une étape. Quelle équation résout-elle, et quelle est la solution ?",
    {t:"\\(x + "+a+" = "+b+"\\), donc \\(x = "+x+"\\)",fb:"Oui : le saut part de "+b+" et soustrait "+a+", ce qui défait l'addition de "+a+" dans l'équation et arrive à "+x+"."},
    [{t:"\\(x - "+a+" = "+b+"\\), donc \\(x = "+x+"\\)",fb:"Le point d'arrivée est juste, mais pas l'équation : soustraire "+a+" défait une addition de "+a+". L'équation x - "+a+" = "+b+" se résout en additionnant "+a+", ce qui arrive à "+(b+a)+"."},
     {t:"\\(x + "+a+" = "+b+"\\), donc \\(x = "+(b+a)+"\\)",fb:"Cela additionne "+a+" à "+b+". Le saut descend de "+a+" à partir de "+b+" et arrive à "+x+"."},
     {t:"\\(x + "+a+" = "+x+"\\), donc \\(x = "+b+"\\)",fb:"Cela échange le point de départ et le point d'arrivée. Le saut part de "+b+", le côté droit de l'équation, et arrive à la solution "+x+"."}],
    "Le point marqué est le côté droit de l'équation, et le saut défait l'opération à côté de x : il soustrait "+a+" à partir de "+b+" et arrive à "+x+".\\[ \\begin{aligned} x + "+a+" &= "+b+" \\\\ x &= "+b+" - "+a+" \\\\ x &= "+x+" \\end{aligned} \\] L'équation est <b>\\(x + "+a+" = "+b+"\\)</b>, et la solution est <b>\\(x = "+x+"\\)</b>.",
    {mode:"numberline-equation",a:a,b:b});
  q.figure=u6numLineSVG(lo,hi,[{v:b,label:"départ"}],b,x,"-"+a);
  return q;
}, ["Le saut défait l'opération de l'équation : lis d'abord sa direction et sa taille, et remarque où il commence.", "Commence au point marqué : c'est le côté droit de l'équation, et le saut arrive à la solution."]);
