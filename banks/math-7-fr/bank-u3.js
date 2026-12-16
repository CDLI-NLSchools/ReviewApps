// Math 7 (French) Unit 3 Fractions, Decimals and Percents question bank
// Cut verbatim from the standalone bank source
// (math-7-review-fr/bank-src.js, lines 908 to 1728).
// CRMARKS: u3-cr-add-sub=3
// CRMARKS: u3-cr-mult=3
// CRMARKS: u3-cr-div=2
// CRMARKS: u3-cr-repeating-frac=2
// CRMARKS: u3-cr-percent=3
// CRMARKS: u3-cr-order-ops=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-order-mixed=3
// CRMARKS: u3-numberline-place=2
// CRMARKS: u3-numberline-mixed=2
// CRMARKS: u3-between=2
// CRMARKS: u3-misplaced=2
// CRMARKS: u3-percent-convert=2
// CRMARKS: u3-frac-to-decimal=2
// CRMARKS: u3-repeating-predict=2
// CRMARKS: u3-sort-repeat-term=2
// CRMARKS: u3-decimal-to-fraction=2
// CRMARKS: u3-repeating-to-fraction=3
// CRMARKS: u3-approx-example=2
// CRMARKS: u3-add-sub-decimals=2
// CRMARKS: u3-frontend-sum=2
// CRMARKS: u3-mult-decimals=2
// CRMARKS: u3-frontend-prod-quot=2
// CRMARKS: u3-div-decimals=2
// CRMARKS: u3-tech-multdiv=3
// Approfondissement de niveau 2, 7 décembre 2026.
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
// BIMODAL: u3-between=a
// BIMODAL: u3-misplaced=a
// BIMODAL: u3-percent-convert=a
// BIMODAL: u3-frac-to-decimal=a
// BIMODAL: u3-repeating-predict=a
// BIMODAL: u3-sort-repeat-term=a
// BIMODAL: u3-decimal-to-fraction=a
// BIMODAL: u3-repeating-to-fraction=a
// BIMODAL: u3-approx-example=b
// BIMODAL: u3-add-sub-decimals=a
// BIMODAL: u3-frontend-sum=a
// BIMODAL: u3-mult-decimals=a
// BIMODAL: u3-frontend-prod-quot=a
// BIMODAL: u3-div-decimals=a
// BIMODAL: u3-tech-multdiv=a
// Approfondissement de niveau 2, 7 décembre 2026.
// BIMODAL: u3-predict-compare=b
// BIMODAL: u3-mixed-to-fraction=a
// BIMODAL: u3-approx-identify=b
// BIMODAL: u3-tech-two-step=a
// BIMODAL: u3-order-ops-dec=a
// BIMODAL: u3-percent-of=a
// BIMODAL: u3-tax-total=a
// BIMODAL: u3-reasonableness=b
/* TRANSLATOR NOTES
   Chunk: Math 7, Unit 3 (Les fractions, les nombres décimaux et les
   pourcentages), entries u3-* (29 entries). Translated per RULES.md
   and GLOSSARY.md; Grade 7 guide terms win.

   Judgement calls:
   - Guide terms used as given: nombres décimaux finis et périodiques
     (terminating / repeating decimals), valeur de position, points de
     repère, priorité des opérations, stratégie des premiers chiffres
     (front-end estimation). "Decimal point" is "virgule décimale".
   - "In lowest terms" rendered "sous forme de fraction irréductible"
     (fraction irréductible), as in the Math 8 FR pipeline.
   - HST rendered "TVH" (taxe de vente harmonisée), as in Math 8 FR.
   - Repeating-decimal builders (u3decStr, u3repStr, the place()
     helpers in the two front-end entries, and the built "0." strings
     in u3-repeating-predict and u3-cr-repeating-frac) now build comma
     decimals ("0,..."), because their output is display text.
   - Money: "$" + amount rewritten as amount + " $" throughout. Where
     the English built money options with fmt( (u3-mult-decimals,
     u3-div-decimals), the money options now use fmtDF(...,2) + " $"
     per RULES.md; the non-money options in the same entries keep
     fmtD(...,3). In u3-add-sub-decimals the context strings carry
     "%A $" so the existing indexOf("$") money test still works, and
     the option builder appends " $" instead of prepending "$".
   - Internal dedup keys built with fmt( / fmtF( were converted to
     fmtD( / fmtDF( consistently on both sides of each comparison;
     they are never displayed.
   - The SVG aria-labels are translated as student-facing text. The
     visible fraction label "1/2" on the number lines is unchanged.
   - "Change" (money returned) in u3-cr-add-sub rendered "monnaie";
     its solution label \text{change} became \text{monnaie}, and
     \text{tax} in u3-tax-total became \text{taxe}, \text{sale price}
     became \text{prix de solde}, \text{final cost} became
     \text{coût final}. \text{total} is the same word in French.
   - Personal names kept unchanged (Maya, Jonah, Kofi, Aisha, Ravi,
     Sam).

   FMT-GEOM lines left as fmt( (3 lines, each marked on its line):
   - u3-numberline-place: the <circle cx="..."> line (fmt(cx,1)).
   - u3-numberline-mixed: the tick-lines line (fmt(25+93.3*k,1) twice)
     and the <circle cx="..."> line (fmt(cx,1)).
   Every other display fmt( became fmtD( and fmtF( became fmtDF(.

   Unsure about: nothing blocking. The plain-text multiplication sign
   " x " and division sign " / " in prompts were kept as in the
   English, as symbols rather than language.
*/
/* ===== Unit 3 ===== */
/* Math 7 Unit 3: Fractions, Decimals and Percents. Helpers prefixed u3. */
function u3gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u3simp(n,d){var g=u3gcd(n,d);return [n/g,d/g];}
function u3fr(n,d){var s=u3simp(n,d);return "\\("+FR(s[0],s[1])+"\\)";}
function u3isRep(n,d){var s=u3simp(n,d),x=s[1];while(x%2===0)x/=2;while(x%5===0)x/=5;return x>1;}
/* Longueur de la période de n/d (26 novembre 2026, décision 6 sur le
   constat B7 de l'audit) : 0 quand le nombre décimal est fini, sinon
   l'ordre multiplicatif de 10 modulo le dénominateur débarrassé de ses
   facteurs 2 et 5. */
function u3repLen(n,d){var s=u3simp(n,d),x=s[1];while(x%2===0)x/=2;while(x%5===0)x/=5;if(x===1)return 0;var r=1,len=0;do{r=(r*10)%x;len++;}while(r!==1&&len<100);return len;}
function u3decStr(v){return "0,"+v+"...";}
function u3repStr(n,d){
  if(d===9)return "0,"+n+""+n+""+n+"...";
  if(d===3){var g=n*3;return "0,"+g+""+g+""+g+"...";}
  if(d===6)return n===1?"0,1666...":"0,8333...";
  var p=9*n;var ps=(p<10?"0":"")+p;return "0,"+ps+ps+"...";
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
// CONTEXT: u3-mixed-to-fraction
// CONTEXT: u3-tech-two-step
// CONTEXT: u3-percent-of
E("u3-order-mixed", 3, ["3.3","3.2","3.4"], 2, "gen", function(){
  var vals=[],guard=0;
  while(vals.length<4&&guard++<200){var v=ri(12,96);if(vals.indexOf(v)<0)vals.push(v);}
  if(vals.length<4)vals=[24,45,63,88];
  var forms=["dec","fra","pct","raw"];
  var rend=function(v,f){
    if(f==="dec")return fmtD(v/100);
    if(f==="fra")return u3simp(v,100)[0]+"/"+u3simp(v,100)[1];
    if(f==="pct")return v+" %";
    return v+"/100";
  };
  var items=vals.map(function(v,i){return {v:v,s:rend(v,forms[i])};});
  var asc=items.slice().sort(function(a,b){return a.v-b.v;});
  var join=function(arr){return arr.map(function(x){return x.s;}).join(", ");};
  var correct=join(asc);
  var desc=asc.slice().reverse();
  var sw1=[asc[1],asc[0],asc[2],asc[3]];
  var sw2=[asc[0],asc[1],asc[3],asc[2]];
  var sol="Écris chaque nombre sous forme décimale : "+asc.map(function(x){return x.s+" = "+fmtD(x.v/100);}).join(", ")+". En ordre croissant : <b>"+correct+"</b>.";
  return mcq("Écris les nombres en ordre croissant (du plus petit au plus grand) : "+join(items)+".",
    {t:correct, fb:"Exact : en convertissant chacun en nombre décimal, on obtient l'ordre indiqué."},
    [{t:join(desc), fb:"C'est l'ordre décroissant (du plus grand au plus petit); la question demande l'ordre croissant."},
     {t:join(sw1), fb:"Les deux premiers nombres sont inversés : compare leurs valeurs décimales."},
     {t:join(sw2), fb:"Les deux derniers nombres sont inversés : compare leurs valeurs décimales."}],
    sol, {vals:vals});
}, ["Convertis chaque nombre sous la même forme, par exemple en nombres décimaux, avant de comparer.", "Commence par écrire chaque fraction et chaque pourcentage sous forme décimale."]);

E("u3-numberline-place", 3, ["3.1","3.4"], 1, "gen", function(){
  var dens=[3,4,5,6,7,8,9,10,11,12];
  var d=pick(dens), n=ri(1,d-1), p=n/d;
  var cx=30+270*p;
  var fig='<svg viewBox="0 0 330 78" width="330" height="78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Droite numérique de 0 à 1 avec un point marqué">'
    +'<line x1="30" y1="42" x2="300" y2="42" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="30" y1="36" x2="30" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="165" y1="36" x2="165" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="300" y1="36" x2="300" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<circle cx="'+fmt(cx,1)+'" cy="42" r="5" fill="'+FIG_ACC+'"/>' /* FMT-GEOM */
    +_txt(30,64,"0",12,false)+_txt(165,64,"1/2",12,false)+_txt(300,64,"1",12,false)
    +_txt(cx,18,"?",13,true)+'</svg>';
  var cand=[[n+1,d],[n-1,d],[d-n,d],[n,d+1],[n+1,d+2],[1,d],[n+2,d]];
  var seenV={}; seenV[fmtD(p,6)]=1; var ds=[];
  for(var i=0;i<cand.length&&ds.length<3;i++){
    var cn=cand[i][0],cd=cand[i][1];
    if(cn<=0||cd<=0)continue;
    var cv=cn/cd, key=fmtD(cv,6);
    if(seenV[key])continue; seenV[key]=1;
    ds.push({t:"\\("+FR(cn,cd)+"\\)", fb:"Cette fraction marque un autre point : compare sa taille avec les points de repère 0, 1/2 et 1."});
  }
  var q=mcq("Le point sur la droite numérique marque un nombre. Quelle fraction se trouve au point ?",
    {t:"\\("+FR(n,d)+"\\)", fb:"Oui : en comptant "+n+" parties égales sur "+d+" à partir de 0, on arrive au point."},
    ds,
    "La droite de 0 à 1 est divisée en "+d+" parties égales. En comptant "+n+" parties à partir de 0, on arrive au point, donc le point marque "+u3fr(n,d)+". La réponse est <b>"+u3fr(n,d)+"</b>.",
    {n:n,d:d});
  q.figure=fig;
  return q;
}, ["Utilise les points de repère 0, 1/2 et 1 pour préciser où se trouve le point.", "Commence par décider dans quelle moitié de la droite le point se trouve, puis compte les parties égales."]);

E("u3-numberline-mixed", 3, ["3.2","3.1"], 2, "gen", function(){
  var dens=[2,3,4,5,6,8,10,12];
  var d=pick(dens), w=ri(1,2), n=ri(1,d-1), val=w+n/d;
  var cx=25+93.3*val;
  var fig='<svg viewBox="0 0 330 78" width="330" height="78" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Droite numérique de 0 à 3 avec un point marqué">'
    +'<line x1="25" y1="42" x2="305" y2="42" stroke="'+FIG_INK+'" stroke-width="2"/>';
  [0,1,2,3].forEach(function(k){fig+='<line x1="'+fmt(25+93.3*k,1)+'" y1="36" x2="'+fmt(25+93.3*k,1)+'" y2="48" stroke="'+FIG_INK+'" stroke-width="2"/>'+_txt(25+93.3*k,64,String(k),12,false);}); /* FMT-GEOM */
  fig+='<circle cx="'+fmt(cx,1)+'" cy="42" r="5" fill="'+FIG_ACC+'"/>'+_txt(cx,18,"?",13,true)+'</svg>'; /* FMT-GEOM */
  function mt(ww,nn,dd){return "\\("+ww+FR(nn,dd)+"\\)";}
  var cand=[{t:mt(w,n+1,d),v:w+(n+1)/d},{t:mt(w+1,n,d),v:w+1+n/d},{t:mt(w,d-n,d),v:w+(d-n)/d},{t:"\\("+(w+1)+"\\)",v:w+1},{t:mt(w,n,d+2),v:w+n/(d+2)}];
  var seenV={}; seenV[fmtD(val,6)]=1; var ds=[];
  for(var i=0;i<cand.length&&ds.length<3;i++){
    var key=fmtD(cand[i].v,6);
    if(seenV[key])continue; seenV[key]=1;
    ds.push({t:cand[i].t, fb:"Ce nombre marque un autre point : vérifie d'abord la partie entière, puis la partie fractionnaire."});
  }
  var q=mcq("Le point sur la droite numérique marque un nombre. Quel nombre se trouve au point ?",
    {t:mt(w,n,d), fb:"Oui : le point est situé après "+w+", en comptant "+n+" parties égales sur les "+d+" d'une unité."},
    ds,
    "Le point se trouve entre "+w+" et "+(w+1)+". En comptant "+n+" parties égales sur les "+d+" de cette unité à partir de "+w+", on arrive au point, donc il marque \\("+w+FR(n,d)+"\\). La réponse est <b>\\("+w+FR(n,d)+"\\)</b>.",
    {w:w,n:n,d:d});
  q.figure=fig;
  return q;
}, ["Trouve d'abord entre quels deux nombres entiers le point se trouve.", "Commence par la partie entière, puis compte les parties égales dans cette unité."]);

E("u3-between", 3, ["3.5","3.3"], 1, "gen", function(){
  if(ri(0,1)===0){
    var t=ri(1,8), a=t/10+ri(0,3)/100, step=ri(3,6)/100, b=a+step;
    var c=a+ri(1,Math.round(step*100)-1)/100;
    var sol="Tout nombre plus grand que "+fmtDF(a,2)+" et plus petit que "+fmtDF(b,2)+" convient. "+fmtDF(c,2)+" se trouve entre les deux. La réponse est <b>"+fmtDF(c,2)+"</b>.";
    return mcq("Quel nombre se trouve entre "+fmtDF(a,2)+" et "+fmtDF(b,2)+" ?",
      {t:fmtDF(c,2), fb:"Oui : "+fmtDF(c,2)+" est plus grand que "+fmtDF(a,2)+" et plus petit que "+fmtDF(b,2)+"."},
      [{t:fmtDF(a-0.02,2), fb:"Ce nombre est plus petit que "+fmtDF(a,2)+", donc il est à l'extérieur de la paire."},
       {t:fmtDF(b+0.02,2), fb:"Ce nombre est plus grand que "+fmtDF(b,2)+", donc il est à l'extérieur de la paire."},
       {t:fmtDF(b+0.07,2), fb:"Ce nombre est plus grand que "+fmtDF(b,2)+", donc il est à l'extérieur de la paire."}],
      sol, {mode:"dec",shape:"dec", a:a, b:b});
  }
  var dens=[4,5,6,8,10], d=pick(dens), n=ri(1,d-2);
  var lo=[n,d], hi=[n+1,d], mid=u3simp(2*n+1,2*d);
  var below=u3simp(2*n-1,2*d), above=u3simp(2*n+3,2*d);
  var sol2="Utilise un dénominateur commun de "+(2*d)+" : les nombres sont "+u3fr(2*n,2*d)+" et "+u3fr(2*n+2,2*d)+", donc "+u3fr(mid[0],mid[1])+" se trouve entre les deux. La réponse est <b>"+u3fr(mid[0],mid[1])+"</b>.";
  return mcq("Quelle fraction se trouve entre \\("+FR(lo[0],lo[1])+"\\) et \\("+FR(hi[0],hi[1])+"\\) ?",
    {t:u3fr(mid[0],mid[1]), fb:"Oui : avec le dénominateur "+(2*d)+", elle se trouve entre les deux fractions données."},
    [{t:u3fr(below[0],below[1]), fb:"Cette fraction est plus petite que la première fraction donnée."},
     {t:u3fr(above[0],above[1]), fb:"Cette fraction est plus grande que la deuxième fraction donnée."},
     {t:u3fr(lo[0],lo[1]), fb:"C'est l'extrémité elle-même, pas un nombre entre les deux."}],
    sol2, {mode:"frac",shape:"frac", n:n, d:d});
}, ["Un nombre entre deux nombres est plus grand que le plus petit et plus petit que le plus grand.", "Commence par comparer chaque choix avec les deux nombres donnés."]);

E("u3-misplaced", 3, ["3.6","3.3"], 2, "var", varset([
  function(){ return mcq("Les nombres 0,3, \\("+FR(2,5)+"\\), 0,35, \\("+FR(3,4)+"\\) devaient être en ordre croissant. Quel nombre est mal placé ?",
    {t:"0,35", fb:"Oui : 0,35 est plus petit que 2/5 = 0,4, donc il devrait venir avant 2/5."},
    [{t:"0,30", fb:"0,3 est la plus petite valeur, donc il vient en premier."},
     {t:"\\("+FR(2,5)+"\\)", fb:"2/5 = 0,4 vient après 0,35 et avant 0,75; ce n'est pas le nombre mal placé."},
     {t:"\\("+FR(3,4)+"\\)", fb:"3/4 = 0,75 est la plus grande valeur, donc il vient en dernier."}],
    "Sous forme décimale, les valeurs sont 0,3, 0,4, 0,35, 0,75. La valeur 0,35 descend sous celle qui la précède, donc <b>0,35</b> est le nombre mal placé.", {s:1}); },
  function(){ return mcq("Les nombres \\("+FR(1,4)+"\\), 0,3, \\("+FR(3,5)+"\\), 0,55 devaient être en ordre croissant. Quel nombre est mal placé ?",
    {t:"0,55", fb:"Oui : 0,55 est plus petit que 3/5 = 0,6, donc il devrait venir avant 3/5."},
    [{t:"\\("+FR(1,4)+"\\)", fb:"1/4 = 0,25 est la plus petite valeur, donc il vient en premier."},
     {t:"0,30", fb:"0,3 se trouve entre 0,25 et 0,6, donc sa place est bonne."},
     {t:"\\("+FR(3,5)+"\\)", fb:"3/5 = 0,6 vient avant 0,55 dans une liste correcte; l'erreur est 0,55 placé après."}],
    "Sous forme décimale, les valeurs sont 0,25, 0,3, 0,6, 0,55. La valeur 0,55 descend sous celle qui la précède, donc <b>0,55</b> est le nombre mal placé.", {s:2}); },
  function(){ return mcq("Les nombres 0,15, \\("+FR(1,5)+"\\), 0,28, \\("+FR(1,4)+"\\) devaient être en ordre croissant. Quel nombre est mal placé ?",
    {t:"\\("+FR(1,4)+"\\)", fb:"Oui : 1/4 = 0,25 est plus petit que 0,28, donc il devrait venir avant 0,28."},
    [{t:"0,15", fb:"0,15 est la plus petite valeur, donc il vient en premier."},
     {t:"\\("+FR(1,5)+"\\)", fb:"1/5 = 0,2 se trouve entre 0,15 et 0,28, donc sa place est bonne."},
     {t:"0,28", fb:"0,28 vient avant 1/4 dans une liste correcte; l'erreur est 1/4 placé après."}],
    "Sous forme décimale, les valeurs sont 0,15, 0,2, 0,28, 0,25. La valeur 0,25 descend sous celle qui la précède, donc <b>1/4</b> est le nombre mal placé.", {s:3}); },
  function(){ return mcq("Les nombres \\("+FR(3,8)+"\\), 0,42, \\("+FR(1,2)+"\\), 0,48 devaient être en ordre croissant. Quel nombre est mal placé ?",
    {t:"0,48", fb:"Oui : 0,48 est plus petit que 1/2 = 0,5, donc il devrait venir avant 1/2."},
    [{t:"\\("+FR(3,8)+"\\)", fb:"3/8 = 0,375 est la plus petite valeur, donc il vient en premier."},
     {t:"0,42", fb:"0,42 se trouve entre 0,375 et 0,5, donc sa place est bonne."},
     {t:"\\("+FR(1,2)+"\\)", fb:"1/2 = 0,5 vient avant 0,48 dans une liste correcte; l'erreur est 0,48 placé après."}],
    "Sous forme décimale, les valeurs sont 0,375, 0,42, 0,5, 0,48. La valeur 0,48 descend sous celle qui la précède, donc <b>0,48</b> est le nombre mal placé.", {s:4}); },
  function(){ return mcq("Les nombres 0,62, \\("+FR(7,10)+"\\), 0,68, \\("+FR(4,5)+"\\) devaient être en ordre croissant. Quel nombre est mal placé ?",
    {t:"0,68", fb:"Oui : 0,68 est plus petit que 7/10 = 0,7, donc il devrait venir avant 7/10."},
    [{t:"0,62", fb:"0,62 est la plus petite valeur, donc il vient en premier."},
     {t:"\\("+FR(7,10)+"\\)", fb:"7/10 = 0,7 vient avant 0,68 dans une liste correcte; l'erreur est 0,68 placé après."},
     {t:"\\("+FR(4,5)+"\\)", fb:"4/5 = 0,8 est la plus grande valeur, donc il vient en dernier."}],
    "Sous forme décimale, les valeurs sont 0,62, 0,7, 0,68, 0,8. La valeur 0,68 descend sous celle qui la précède, donc <b>0,68</b> est le nombre mal placé.", {s:5}); },
  function(){ return mcq("Les nombres 0,9, \\("+FR(4,5)+"\\), 0,85, \\("+FR(1,2)+"\\) devaient être en ordre décroissant. Quel nombre est mal placé ?",
    {t:"0,85", fb:"Oui : en ordre décroissant, 0,85 devrait venir avant 4/5 = 0,8, pas après."},
    [{t:"0,90", fb:"0,9 est la plus grande valeur, donc il vient en premier en ordre décroissant."},
     {t:"\\("+FR(4,5)+"\\)", fb:"4/5 = 0,8 vient après 0,85 dans une liste correcte; l'erreur est 0,85 placé après."},
     {t:"\\("+FR(1,2)+"\\)", fb:"1/2 = 0,5 est la plus petite valeur, donc il vient en dernier."}],
    "Sous forme décimale, les valeurs sont 0,9, 0,8, 0,85, 0,5. En ordre décroissant, chaque valeur devrait descendre, mais 0,85 remonte au-dessus de 0,8, donc <b>0,85</b> est le nombre mal placé.", {s:6}); }
]), ["Convertis chaque nombre en nombre décimal et cherche l'endroit où l'ordre se brise.", "Commence par écrire la valeur décimale de chaque fraction de la liste."]);

E("u3-percent-convert", 3, ["3.7"], 1, "gen", function(){
  var p=ri(2,98);
  if(ri(0,1)===0){
    var s=u3simp(p,100);
    var pool=[[p,100],[100-p,100],[p,10],[p+100,100],[100,p]];
    var seen={}; seen[fmtD(p/100,6)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var cv=pool[i][0]/pool[i][1], key=fmtD(cv,6);
      if(seen[key])continue; seen[key]=1;
      var ss=u3simp(pool[i][0],pool[i][1]);
      ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"Cette fraction a une autre valeur : un pourcentage est une partie sur 100, puis réduis."});
    }
    return mcq("Écris "+p+" % sous forme de fraction irréductible.",
      {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Oui : "+p+" % = "+p+"/100, ce qui se réduit à la fraction indiquée."},
      ds,
      "\\[ \\begin{aligned} "+p+" \\% &= "+FR(p,100)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] La réponse est <b>\\("+FR(s[0],s[1])+"\\)</b>.",
      {mode:"frac",shape:"frac", p:p});
  }
  var cor=p/100;
  var pool2=[p/10,p/1000,(100+p)/100,p,cor+0.1];
  var seen2={}; seen2[fmtD(cor,6)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    var key2=fmtD(pool2[j],6);
    if(seen2[key2])continue; seen2[key2]=1;
    ds2.push({t:fmtD(pool2[j],3), fb:"Ce nombre décimal déplace le pourcentage du mauvais nombre de positions : divise par 100."});
  }
  ds2=precPair(fmtD(cor),ds2);
  return mcq("Écris "+p+" % sous forme décimale.",
    {t:fmtD(cor), fb:"Oui : diviser "+p+" par 100 déplace la virgule décimale de deux positions vers la gauche."},
    ds2,
    "Un pourcentage est sur 100, donc \\("+p+" \\% = "+p+" \\div 100 = "+fmtD(cor)+"\\). La réponse est <b>"+fmtD(cor)+"</b>.",
    {mode:"dec",shape:"dec", p:p});
}, ["Un pourcentage veut dire sur 100.", "Commence par écrire le pourcentage sur 100, puis réduis ou divise."]);

E("u3-frac-to-decimal", 3, ["3.11"], 1, "gen", function(){
  var dens=[2,4,5,8,10,20,25,40,50];
  var d=pick(dens), w=ri(0,2), n=ri(1,d-1);
  var v=(w*d+n)/d;
  var pool=[v+0.1,v-0.1,v+0.02,v-0.02,v+1,v+0.5];
  var seen={}; seen[fmtD(v,4)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(pool[i]<=0)continue;
    var key=fmtD(pool[i],4);
    if(seen[key])continue; seen[key]=1;
    ds.push({t:fmtD(pool[i],3), fb:"Ce nombre décimal a une autre valeur : divise le numérateur par le dénominateur pour vérifier."});
  }
  ds=precPair(fmtD(v,3),ds);
  var num=w*d+n;
  return mcq("Écris \\("+FR(num,d)+"\\) sous forme décimale.",
    {t:fmtD(v,3), fb:"Oui : "+num+" divisé par "+d+" donne ce nombre décimal."},
    ds,
    "\\[ \\begin{aligned} "+FR(num,d)+" &= "+num+" \\div "+d+" \\\\ &= "+fmtD(v,3)+" \\end{aligned} \\] La réponse est <b>"+fmtD(v,3)+"</b>.",
    {num:num, d:d});
}, ["Une fraction est une division : le numérateur divisé par le dénominateur.", "Commence par diviser le nombre du haut par le nombre du bas."]);

E("u3-repeating-predict", 3, ["3.8","3.11"], 1, "gen", function(){
  var mode=ri(0,2);
  if(mode===0){
    var k=ri(3,10), dig=9*k, ds=(dig<10?"0":"")+dig;
    var d1=9*(k+1), d2=9*(k-1);
    return mcq("Régularités : \\("+FR(1,11)+"\\) = 0,0909..., \\("+FR(2,11)+"\\) = 0,1818.... Selon la régularité, écris \\("+FR(k,11)+"\\) sous forme décimale.",
      {t:"0,"+ds+ds+"...", fb:"Oui : le bloc périodique est 9 fois "+k+", écrit avec deux chiffres."},
      [{t:"0,"+((d1<10?"0":"")+d1)+((d1<10?"0":"")+d1)+"...", fb:"Ce bloc est 9 fois "+(k+1)+" : un pas trop loin dans la régularité."},
       {t:"0,"+((d2<10?"0":"")+d2)+((d2<10?"0":"")+d2)+"...", fb:"Ce bloc est 9 fois "+(k-1)+" : un pas trop court dans la régularité."},
       {t:"0,"+k+""+k+"...", fb:"Cela répète le numérateur lui-même; le bloc des onzièmes est 9 fois le numérateur."}],
      "Chaque numérateur ajoute un autre 0,0909..., donc le bloc périodique de \\("+FR(k,11)+"\\) est \\(9 \\times "+k+" = "+dig+"\\), écrit avec deux chiffres. La réponse est <b>0,"+ds+ds+"...</b>.",
      {mode:"p11",shape:"p11", k:k});
  }
  if(mode===1){
    var m=ri(12,96);
    return mcq("Régularités : \\("+FR(1,99)+"\\) = 0,0101..., \\("+FR(2,99)+"\\) = 0,0202.... Selon la régularité, écris \\("+FR(m,99)+"\\) sous forme décimale.",
      {t:"0,"+m+""+m+"...", fb:"Oui : pour un dénominateur de 99, le numérateur lui-même se répète comme un bloc de deux chiffres."},
      [{t:"0,"+(m+1)+""+(m+1)+"...", fb:"Ce bloc vaut un de plus que le numérateur : recopie le numérateur exactement."},
       {t:"0,"+(m-1)+""+(m-1)+"...", fb:"Ce bloc vaut un de moins que le numérateur : recopie le numérateur exactement."},
       {t:"0,"+m+"...", fb:"Cela montre le bloc une seule fois, sans répétition; un nombre décimal périodique continue sans fin."}],
      "Pour un dénominateur de 99, le numérateur à deux chiffres se répète : \\("+FR(m,99)+"\\) = 0,"+m+""+m+".... La réponse est <b>0,"+m+""+m+"...</b>.",
      {mode:"p99",shape:"p99", m:m});
  }
  var pairs=[[1,9],[2,9],[4,9],[5,9],[7,9],[8,9],[1,3],[2,3],[1,6],[5,6],[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11]];
  var pr=pick(pairs), n=pr[0], d=pr[1], cor=u3repStr(n,d);
  var alt1=cor.replace(/3/g,"4").replace(/6/g,"7");
  var ds3=[alt1, "0,"+n+"...", "0,"+n+""+d+"..."].filter(function(x){return x!==cor;});
  var seen3={}; var out=[];
  ds3.forEach(function(x){if(!seen3[x]){seen3[x]=1;out.push(x);}});
  while(out.length<3)out.push("0,"+(n+1)+""+(n+1)+"...");
  return mcq("Écris \\("+FR(n,d)+"\\) sous forme décimale.",
    {t:cor, fb:"Oui : diviser "+n+" par "+d+" donne ce nombre décimal périodique."},
    out.slice(0,3).map(function(x){return {t:x, fb:"Ce nombre décimal a d'autres chiffres périodiques : divise le numérateur par le dénominateur pour vérifier."};}),
    "\\("+FR(n,d)+" = "+n+" \\div "+d+" = "+cor+"\\), et les chiffres continuent de se répéter. La réponse est <b>"+cor+"</b>.",
    {mode:"direct",shape:"direct", n:n, d:d});
}, ["Regarde comment le bloc périodique change quand le numérateur augmente.", "Commence par vérifier la régularité pour les plus petits numérateurs, puis prolonge-la."]);

E("u3-match-decimals", 3, ["3.9","3.11"], 2, "var", varset([
  function(){ return mcq("Quel appariement d'une fraction à son nombre décimal est correct ?",
    {t:"\\("+FR(3,8)+"\\) = 0,375", fb:"Oui : 3 divisé par 8 donne 0,375."},
    [{t:"\\("+FR(1,4)+"\\) = 0,14", fb:"1/4 = 0,25 : les chiffres de la fraction ne sont pas son nombre décimal."},
     {t:"\\("+FR(2,5)+"\\) = 0,25", fb:"2/5 = 0,4 : les chiffres de la fraction ne sont pas son nombre décimal."},
     {t:"\\("+FR(5,8)+"\\) = 0,58", fb:"5/8 = 0,625 : les chiffres de la fraction ne sont pas son nombre décimal."}],
    "Divise chaque numérateur par son dénominateur : 1/4 = 0,25, 3/8 = 0,375, 2/5 = 0,4, 5/8 = 0,625. Seul <b>3/8 = 0,375</b> correspond.", {s:1}); },
  function(){ return mcq("Quel appariement d'une fraction à son nombre décimal est correct ?",
    {t:"\\("+FR(1,3)+"\\) = 0,333...", fb:"Oui : 1 divisé par 3 donne 0,333..., qui se répète."},
    [{t:"\\("+FR(1,6)+"\\) = 0,6", fb:"1/6 = 0,1666... : le dénominateur n'est pas le nombre décimal."},
     {t:"\\("+FR(2,3)+"\\) = 0,23", fb:"2/3 = 0,666... : les chiffres de la fraction ne sont pas son nombre décimal."},
     {t:"\\("+FR(5,6)+"\\) = 0,56", fb:"5/6 = 0,8333... : les chiffres de la fraction ne sont pas son nombre décimal."}],
    "Divise chaque numérateur par son dénominateur : 1/6 = 0,1666..., 1/3 = 0,333..., 2/3 = 0,666..., 5/6 = 0,8333.... Seul <b>1/3 = 0,333...</b> correspond.", {s:2}); },
  function(){ return mcq("Quel appariement d'une fraction à son nombre décimal est correct ?",
    {t:"\\("+FR(7,10)+"\\) = 0,7", fb:"Oui : 7 divisé par 10 donne 0,7."},
    [{t:"\\("+FR(3,4)+"\\) = 0,34", fb:"3/4 = 0,75 : les chiffres de la fraction ne sont pas son nombre décimal."},
     {t:"\\("+FR(9,20)+"\\) = 0,92", fb:"9/20 = 0,45 : les chiffres de la fraction ne sont pas son nombre décimal."},
     {t:"\\("+FR(1,8)+"\\) = 0,18", fb:"1/8 = 0,125 : les chiffres de la fraction ne sont pas son nombre décimal."}],
    "Divise chaque numérateur par son dénominateur : 7/10 = 0,7, 3/4 = 0,75, 9/20 = 0,45, 1/8 = 0,125. Seul <b>7/10 = 0,7</b> correspond.", {s:3}); },
  function(){ return mcq("Quel appariement d'une fraction à son nombre décimal est correct ?",
    {t:"\\("+FR(4,11)+"\\) = 0,3636...", fb:"Oui : 4 divisé par 11 donne 0,3636..., avec 36 qui se répète."},
    [{t:"\\("+FR(2,11)+"\\) = 0,211", fb:"2/11 = 0,1818... : vérifie en divisant."},
     {t:"\\("+FR(5,9)+"\\) = 0,59", fb:"5/9 = 0,555... : vérifie en divisant."},
     {t:"\\("+FR(5,11)+"\\) = 0,511", fb:"5/11 = 0,4545... : vérifie en divisant."}],
    "Divise chaque numérateur par son dénominateur : 2/11 = 0,1818..., 4/11 = 0,3636..., 5/9 = 0,555..., 5/11 = 0,4545.... Seul <b>4/11 = 0,3636...</b> correspond.", {s:4}); },
  function(){ return mcq("Quel appariement d'une fraction à son nombre décimal est correct ?",
    {t:"\\("+FR(5,6)+"\\) = 0,8333...", fb:"Oui : 5 divisé par 6 donne 0,8333..., avec 3 qui se répète."},
    [{t:"\\("+FR(4,9)+"\\) = 0,49", fb:"4/9 = 0,444... : les chiffres de la fraction ne sont pas son nombre décimal."},
     {t:"\\("+FR(7,12)+"\\) = 0,712", fb:"7/12 = 0,58333... : vérifie en divisant."},
     {t:"\\("+FR(7,11)+"\\) = 0,711", fb:"7/11 = 0,6363... : vérifie en divisant."}],
    "Divise chaque numérateur par son dénominateur : 5/6 = 0,8333..., 4/9 = 0,444..., 7/12 = 0,58333..., 7/11 = 0,6363.... Seul <b>5/6 = 0,8333...</b> correspond.", {s:5}); },
  function(){ return mcq("Quel appariement d'une fraction à son nombre décimal est correct ?",
    {t:"\\("+FR(1,9)+"\\) = 0,111...", fb:"Oui : 1 divisé par 9 donne 0,111..., qui se répète."},
    [{t:"\\("+FR(3,10)+"\\) = 0,31", fb:"3/10 = 0,3 exactement : vérifie les valeurs de position."},
     {t:"\\("+FR(5,12)+"\\) = 0,512", fb:"5/12 = 0,41666... : vérifie en divisant."},
     {t:"\\("+FR(7,8)+"\\) = 0,78", fb:"7/8 = 0,875 : les chiffres de la fraction ne sont pas son nombre décimal."}],
    "Divise chaque numérateur par son dénominateur : 1/9 = 0,111..., 3/10 = 0,3, 5/12 = 0,41666..., 7/8 = 0,875. Seul <b>1/9 = 0,111...</b> correspond.", {s:6}); }
]), ["Divise le numérateur par le dénominateur pour chaque appariement.", "Commence par tester l'appariement dont tu peux vérifier le nombre décimal le plus vite, comme les dixièmes."]);

E("u3-sort-repeat-term", 3, ["3.10","3.11"], 2, "gen", function(){
  var wantRep=ri(0,1)===0, guard=0;
  /* Contrainte, 26 novembre 2026 (décision 6 sur le constat B7 de
     l'audit) : le guide limite les nombres décimaux périodiques évalués
     à 1 ou 2 chiffres périodiques, donc un tirage périodique n'est
     accepté que si la longueur de sa période est 1 ou 2. */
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
    return {t:"\\("+FR(f[0],f[1])+"\\)", fb:ok?("Oui : sous forme irréductible, le dénominateur est "+u3simp(f[0],f[1])[1]+", qui a un facteur premier autre que 2 ou 5 (périodique) ou seulement des 2 et des 5 (fini)."):("Cette fraction est de l'autre type : réduis-la, puis vérifie les facteurs premiers de son dénominateur.")};
  };
  var cor=mk(target,true);
  var ds=opts.slice(1).map(function(f){return mk(f,false);});
  var sol="Réduis chaque fraction et décompose son dénominateur en facteurs. Un nombre décimal est fini quand le dénominateur n'a que des 2 et des 5 comme facteurs premiers; tout autre facteur premier veut dire qu'il est périodique. Seule la fraction "+u3fr(target[0],target[1])+" donne un nombre décimal "+(wantRep?"périodique":"fini")+". La réponse est <b>"+u3fr(target[0],target[1])+"</b>.";
  return mcq(wantRep?"Quelle fraction a un nombre décimal périodique ?":"Quelle fraction a un nombre décimal fini ?",
    cor, ds, sol, {wantRep:wantRep});
}, ["Réduis d'abord la fraction, puis regarde les facteurs premiers du dénominateur.", "Commence par réduire une fraction et vérifier si son dénominateur se décompose seulement en 2 et en 5."]);

E("u3-decimal-to-fraction", 3, ["3.12"], 1, "gen", function(){
  var pl=pick([1,2,3]), max=Math.pow(10,pl)-1, lo=(pl===1?1:11);
  var m=ri(lo,max); while(m%10===0)m=ri(lo,max);
  var den=Math.pow(10,pl), s=u3simp(m,den), corV=m/den;
  var pool=[[m,den],[den,m],[m,10],[m,1000],[m+den,den],[m,den*10]];
  var seen={}; seen[fmtD(corV,6)]=1; var seenT={}; seenT[s[0]+"/"+s[1]]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var cv=pool[i][0]/pool[i][1], ss=u3simp(pool[i][0],pool[i][1]), tk=ss[0]+"/"+ss[1];
    if(seen[fmtD(cv,6)]||seenT[tk])continue;
    seen[fmtD(cv,6)]=1; seenT[tk]=1;
    ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"Cette fraction a une autre valeur : compte les chiffres après la virgule pour choisir le dénominateur."});
  }
  return mcq("Écris "+fmtD(corV,3)+" sous forme de fraction irréductible.",
    {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Oui : le nombre décimal a "+pl+" chiffre(s) après la virgule, donc écris-le sur "+den+" puis réduis."},
    ds,
    "\\[ \\begin{aligned} "+fmtD(corV,3)+" &= "+FR(m,den)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] La réponse est <b>\\("+FR(s[0],s[1])+"\\)</b>.",
    {m:m, pl:pl});
}, ["Le nombre de chiffres après la virgule te donne le dénominateur : dixièmes, centièmes ou millièmes.", "Commence par écrire le nombre décimal comme une fraction sur 10, 100 ou 1000."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught conversion rule (the repeating block over 9 or 99, chosen by the block's length) plus simplification to lowest terms: a two-part taught procedure. Indicator-wording ceiling.
// LEVELBASIS: u3-repeating-to-fraction=convert a repeating decimal to a fraction in lowest terms (3.13)
E("u3-repeating-to-fraction", 3, ["3.13"], 2, "gen", function(){
  var pool, corS, disp;
  if(ri(0,1)===0){
    var a=ri(2,8); corS=u3simp(a,9); disp="0,"+a+""+a+""+a+"...";
    pool=[[a,10],[a,99],[a+1,9],[a,90]];
  } else {
    var m=ri(12,97); while(m%10===0||m%11===0)m=ri(12,97);
    corS=u3simp(m,99); disp="0,"+m+""+m+"...";
    pool=[[m,100],[m,90],[m,9],[m+9,99]];
  }
  var corV=corS[0]/corS[1];
  var seen={}; seen[fmtD(corV,6)]=1; var seenT={}; seenT[corS[0]+"/"+corS[1]]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var ss=u3simp(pool[i][0],pool[i][1]), tk=ss[0]+"/"+ss[1], cv=pool[i][0]/pool[i][1];
    if(seen[fmtD(cv,6)]||seenT[tk])continue;
    seen[fmtD(cv,6)]=1; seenT[tk]=1;
    ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"Cette fraction a une autre valeur : le dénominateur d'un bloc périodique est 9 ou 99, pas une puissance de 10."});
  }
  return mcq("Écris "+disp+" sous forme de fraction irréductible.",
    {t:"\\("+FR(corS[0],corS[1])+"\\)", fb:"Oui : place le bloc périodique sur 9 (un chiffre) ou sur 99 (deux chiffres), puis réduis."},
    ds,
    "Le bloc périodique va sur 9 pour un chiffre périodique ou sur 99 pour deux, ce qui donne \\("+FR(corS[0],corS[1])+"\\) après réduction. La réponse est <b>\\("+FR(corS[0],corS[1])+"\\)</b>.",
    {disp:disp});
}, ["Un bloc périodique d'un chiffre va sur 9; un bloc de deux chiffres va sur 99.", "Commence par écrire les chiffres périodiques comme numérateur sur 9 ou sur 99."]);

E("u3-approx-example", 3, ["3.14","3.11"], 1, "var", varset([
  function(){ return mcq("Quel énoncé donne un exemple où un nombre décimal sert d'approximation de la valeur exacte d'une fraction ?",
    {t:"Une recette utilise 0,33 tasse pour \\("+FR(1,3)+"\\) de tasse, puisque 0,33 est proche de \\("+FR(1,3)+"\\) sans être exactement égal", fb:"Oui : 1/3 = 0,333..., donc 0,33 est une approximation arrondie."},
    [{t:"Une recette utilise 0,25 tasse pour \\("+FR(1,4)+"\\) de tasse de farine quand le cuisinier mesure les ingrédients pour un gâteau", fb:"0,25 vaut exactement 1/4, donc rien n'est approximé."},
     {t:"Un ruban est coupé à 0,5 m pour \\("+FR(1,2)+"\\) de mètre de ruban pour le bord d'une courtepointe cousue à la main", fb:"0,5 vaut exactement 1/2, donc rien n'est approximé."},
     {t:"Un réservoir contient 0,4 L pour \\("+FR(2,5)+"\\) de litre d'eau quand le réservoir est rempli jusqu'à ce repère sur le côté du réservoir", fb:"0,4 vaut exactement 2/5, donc rien n'est approximé."}],
    "Seule \\("+FR(1,3)+"\\) a un nombre décimal qui ne se termine jamais (0,333...), donc écrire 0,33 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé de la recette utilisant 0,33</b>.", {s:1}); },
  function(){ return mcq("Quel énoncé donne un exemple où un nombre décimal sert d'approximation de la valeur exacte d'une fraction ?",
    {t:"Un rapport indique environ 0,67 de la classe pour \\("+FR(2,3)+"\\) de la classe, puisque 0,67 est proche de \\("+FR(2,3)+"\\) sans être exactement égal", fb:"Oui : 2/3 = 0,666..., donc 0,67 est une approximation arrondie."},
    [{t:"Un rapport indique 0,75 de la classe pour \\("+FR(3,4)+"\\) de la classe, dans un sondage sur les activités de l'heure du dîner mené en juin", fb:"0,75 vaut exactement 3/4, donc rien n'est approximé."},
     {t:"Un rapport indique 0,2 de la classe pour \\("+FR(1,5)+"\\) de la classe, dans le sondage de toute l'année d'école sur les choix des élèves", fb:"0,2 vaut exactement 1/5, donc rien n'est approximé."},
     {t:"Un rapport indique 0,6 de la classe pour \\("+FR(3,5)+"\\) de la classe, quand la classe a été sondée au mois de juin sur cette question-là", fb:"0,6 vaut exactement 3/5, donc rien n'est approximé."}],
    "Seule \\("+FR(2,3)+"\\) a un nombre décimal qui ne se termine jamais (0,666...), donc écrire 0,67 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé du rapport utilisant 0,67</b>.", {s:2}); },
  function(){ return mcq("Quel énoncé donne un exemple où un nombre décimal sert d'approximation de la valeur exacte d'une fraction ?",
    {t:"Un panneau de sentier arrondit \\("+FR(1,6)+"\\) du parcours à 0,17, puisque le nombre décimal exact continue sans fin", fb:"Oui : 1/6 = 0,1666..., donc 0,17 est une approximation arrondie."},
    [{t:"Un panneau de sentier indique \\("+FR(3,10)+"\\) du parcours comme 0,3 du chemin entre le début du sentier et le lac", fb:"0,3 vaut exactement 3/10, donc rien n'est approximé."},
     {t:"Un panneau de sentier indique \\("+FR(5,8)+"\\) du parcours comme 0,625 du parcours jusqu'au belvédère au bord du lac en montagne", fb:"0,625 vaut exactement 5/8, donc rien n'est approximé."},
     {t:"Un panneau de sentier indique \\("+FR(7,20)+"\\) du parcours comme 0,35 du chemin à partir du début du sentier boisé", fb:"0,35 vaut exactement 7/20, donc rien n'est approximé."}],
    "Seule \\("+FR(1,6)+"\\) a un nombre décimal qui ne se termine jamais (0,1666...), donc écrire 0,17 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé du panneau utilisant 0,17</b>.", {s:3}); },
  function(){ return mcq("Quel énoncé donne un exemple où un nombre décimal sert d'approximation de la valeur exacte d'une fraction ?",
    {t:"Un bulletin météo donne \\("+FR(5,6)+"\\) de la journée comme environ 0,83, puisque le nombre décimal exact continue sans fin", fb:"Oui : 5/6 = 0,8333..., donc 0,83 est une approximation arrondie."},
    [{t:"Un bulletin météo donne \\("+FR(1,8)+"\\) de la journée comme 0,125, pour le temps passé dehors au soleil et à l'air frais", fb:"0,125 vaut exactement 1/8, donc rien n'est approximé."},
     {t:"Un bulletin météo donne \\("+FR(9,10)+"\\) de la journée comme 0,9, pour le temps passé dehors au soleil et sous la pluie", fb:"0,9 vaut exactement 9/10, donc rien n'est approximé."},
     {t:"Un bulletin météo donne \\("+FR(3,20)+"\\) de la journée comme 0,15, pour le temps passé dehors pendant la journée entière", fb:"0,15 vaut exactement 3/20, donc rien n'est approximé."}],
    "Seule \\("+FR(5,6)+"\\) a un nombre décimal qui ne se termine jamais (0,8333...), donc écrire 0,83 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé météo utilisant 0,83</b>.", {s:4}); },
  function(){ return mcq("Quel énoncé donne un exemple où un nombre décimal sert d'approximation de la valeur exacte d'une fraction ?",
    {t:"Un jardinier arrose \\("+FR(1,7)+"\\) d'un parterre et le note comme environ 0,14, puisque le nombre décimal exact continue sans fin", fb:"Oui : 1/7 = 0,142857..., donc 0,14 est une approximation arrondie."},
    [{t:"Un jardinier arrose \\("+FR(2,8)+"\\) d'un parterre et le note comme 0,25, avec l'arrosoir, un matin sec de juillet au jardin communautaire", fb:"0,25 vaut exactement 2/8 = 1/4, donc rien n'est approximé."},
     {t:"Un jardinier arrose \\("+FR(4,10)+"\\) d'un parterre et le note comme 0,4, avec l'arrosoir, un matin sec de printemps au jardin", fb:"0,4 vaut exactement 4/10, donc rien n'est approximé."},
     {t:"Un jardinier arrose \\("+FR(6,20)+"\\) d'un parterre et le note comme 0,3, avec l'arrosoir, tôt le matin avant la chaleur du jour", fb:"0,3 vaut exactement 6/20, donc rien n'est approximé."}],
    "Seule \\("+FR(1,7)+"\\) a un nombre décimal qui ne se termine jamais (0,142857...), donc écrire 0,14 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé du jardinier utilisant 0,14</b>.", {s:5}); }
]), ["Il y a approximation quand le nombre décimal exact ne se termine jamais, donc on utilise un nombre décimal arrondi.", "Commence par vérifier quelle fraction a un nombre décimal périodique."]);

E("u3-add-sub-decimals", 3, ["6.5","6.6"], 1, "gen", function(){
  var ctxs=[
    {add:true, s:"Maya achète un cahier pour %A $ et un stylo pour %B $. Combien dépense-t-elle au total ?"},
    {add:true, s:"Un sentier a deux parties : %A km et %B km. Quelle est la longueur totale du sentier ?"},
    {add:true, s:"Trois rubans mesurent %A m, %B m et %C m. Quelle est leur longueur totale ?"},
    {add:false, s:"Jonah a %A $ et dépense %B $ pour son dîner. Combien d'argent lui reste-t-il ?"},
    {add:false, s:"Un réservoir contient %A L d'eau. Une famille utilise %B L. Combien d'eau reste-t-il ?"},
    {add:false, s:"Une planche mesure %A m de long. On coupe un morceau de %B m. Quelle est la longueur du morceau qui reste ?"}
  ];
  var c=pick(ctxs);
  var A=ri(120,4800)/100, B=ri(110,2900)/100;
  if(!c.add&&B>A){var tmp=A;A=B;B=tmp;}
  var parts=[A,B], ans=A+B;
  if(c.add&&c.s.indexOf("%C")>=0){var C=ri(105,1500)/100; parts.push(C); ans+=C;}
  if(!c.add)ans=A-B;
  var prompt=c.s.replace("%A",fmtDF(A,2)).replace("%B",fmtDF(B,2));
  if(parts.length===3)prompt=prompt.replace("%C",fmtDF(parts[2],2));
  var pool=[ans+0.1,ans-0.1,ans+1,ans-1,ans+0.01,ans+10];
  var seen={}; seen[fmtDF(ans,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(pool[i]<=0)continue;
    var k=fmtDF(pool[i],2);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k, fb:"Vérifie les valeurs de position : aligne les virgules décimales et additionne ou soustrais colonne par colonne."});
  }
  var moneyCtx=c.s.indexOf("$")>=0;
  var corT=fmtDF(ans,2)+(moneyCtx?" $":"");
  ds=ds.map(function(o){return {t:o.t+(moneyCtx?" $":""), fb:o.fb};});
  var steps=parts.map(function(x){return fmtDF(x,2);}).join(c.add?" + ":"");
  var sol=c.add
    ? "\\[ \\begin{aligned} &"+parts.map(function(x){return fmtDF(x,2);}).join(" + ")+" \\\\ &= "+fmtDF(ans,2)+" \\end{aligned} \\] La réponse est <b>"+corT+"</b>."
    : "\\[ \\begin{aligned} "+fmtDF(A,2)+" - "+fmtDF(B,2)+" &= "+fmtDF(ans,2)+" \\end{aligned} \\] La réponse est <b>"+corT+"</b>.";
  return mcq(prompt,
    {t:corT, fb:"Oui : en alignant les virgules décimales et en travaillant colonne par colonne, on obtient cette valeur."},
    ds, sol, {mode:c.add?"add":"sub",shape:(c.add?"add":"sub"), A:A, B:B});
}, ["Aligne les virgules décimales avant d'additionner ou de soustraire.", "Commence par réécrire les nombres avec les virgules décimales dans une même colonne."]);

E("u3-frontend-sum", 3, ["6.1","6.4"], 2, "gen", function(){
  var A=ri(2,9)+ri(1,9)/10;
  var B=ri(1,9)/10+ri(1,99)/100;
  var C=ri(120,480)+ri(1,999)/1000;
  var isSum=ri(0,1)===0;
  var val=isSum?A+B+C:C-A;
  var milli=Math.round(val*1000), digits=String(milli);
  var decPos=digits.length-3;
  function place(pos){
    if(pos<=0)return "0,"+("000".slice(0,-pos))+digits;
    if(pos>=digits.length)return digits+("000".slice(0,pos-digits.length));
    return digits.slice(0,pos)+","+digits.slice(pos);
  }
  var posns=[decPos,decPos-1,decPos+1,decPos-2,decPos+2];
  var seen={}; var ds=[];
  var corStr=place(decPos); seen[corStr]=1;
  for(var i=1;i<posns.length&&ds.length<3;i++){
    var s2=place(posns[i]);
    if(seen[s2])continue; seen[s2]=1;
    ds.push({t:s2, fb:"La stratégie des premiers chiffres place la valeur près de "+fmtD(Math.round(val))+", donc cette place de la virgule donne la mauvaise taille."});
  }
  ds=precPair(corStr,ds);
  var expr=isSum?(fmtD(A,1)+" + "+fmtD(B,2)+" + "+fmtD(C,3)):(fmtD(C,3)+" - "+fmtD(A,1));
  // Correctif, 26 novembre 2026 (Signaler un problème, 25 novembre) : B peut atteindre 1,89, donc son
  // premier chiffre n'est pas toujours 0; on utilise floor(B) pour qu'un B de 1,49 se lise « 3 + 1 + 250 »,
  // comme la stratégie des premiers chiffres est enseignée.
  var fe=isSum?("les premiers chiffres donnent environ "+Math.floor(A)+" + "+Math.floor(B)+" + "+Math.floor(C)):("les premiers chiffres donnent environ "+Math.floor(C)+" - "+Math.floor(A));
  return mcq("Les chiffres de la réponse à "+expr+" sont "+digits+". À l'aide de la stratégie des premiers chiffres, où la virgule décimale doit-elle aller ?",
    {t:corStr, fb:"Oui : "+fe+", ce qui correspond à cette place."},
    ds,
    "Stratégie des premiers chiffres : "+fe+", donc la réponse est de l'ordre des "+(val>=100?"centaines":val>=10?"dizaines":"unités")+". Placer la virgule décimale pour donner "+corStr+" correspond. La réponse est <b>"+corStr+"</b>.",
    {mode:isSum?"sum":"diff",shape:(isSum?"sum":"diff")});
}, ["La stratégie des premiers chiffres utilise les premiers chiffres pour juger de la taille de la réponse.", "Commence par additionner ou soustraire seulement les nombres entiers du début."]);

E("u3-mult-decimals", 3, ["6.7"], 1, "gen", function(){
  var mode=ri(0,1), ans, prompt, work;
  if(mode===0){
    var p=ri(125,1999)/100, q=ri(12,48);
    ans=p*q;
    prompt="Le tissu coûte "+fmtDF(p,2)+" $ le mètre. Combien coûtent "+q+" mètres, en dollars ?";
    work="\\[ \\begin{aligned} "+fmtDF(p,2)+" \\times "+q+" &= "+fmtD(ans,2)+" \\end{aligned} \\]";
  } else {
    var a=ri(115,999)/100, b=ri(12,35)/10;
    ans=a*b;
    prompt="Un parterre mesure "+fmtD(a,2)+" m de long et "+fmtD(b,1)+" m de large. Quelle est son aire, en mètres carrés ?";
    work="\\[ \\begin{aligned} "+fmtD(a,2)+" \\times "+fmtD(b,1)+" &= "+fmtD(ans,3)+" \\end{aligned} \\]";
  }
  var pool=[ans*10,ans/10,ans+a||ans+1,ans+(mode===0?p:a),ans- (mode===0?p:a)];
  var seen={}; seen[fmtD(ans,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(!(pool[i]>0))continue;
    var k=fmtD(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:(mode===0?fmtDF(pool[i],2):k), fb:"Vérifie la place de la virgule décimale : compte le nombre total de chiffres après la virgule dans les facteurs, ou estime d'abord la taille."});
  }
  var corT=(mode===0?fmtDF(ans,2):fmtD(ans,3));
  ds=precPair(corT,ds);
  return mcq(prompt,
    {t:corT, fb:"Oui : la multiplication et la place de la virgule décimale sont toutes les deux correctes."},
    ds,
    work+" Multiplie comme avec des nombres entiers, puis place la virgule décimale selon le nombre total de chiffres après la virgule dans les facteurs. La réponse est <b>"+corT+"</b>.",
    {mode:mode});
}, ["Multiplie comme si les nombres étaient entiers, puis place la virgule décimale.", "Commence par estimer la taille du produit pour qu'une virgule mal placée se remarque."]);

E("u3-frontend-prod-quot", 3, ["6.2","6.3"], 2, "gen", function(){
  var isProd=ri(0,1)===0;
  var digits, decPos, prompt, feText, val;
  if(isProd){
    var P=ri(205,1999)/100, M=ri(21,49)/10;
    val=P*M;
    var milli=Math.round(val*1000); digits=String(milli); decPos=digits.length-3;
    prompt="Les chiffres du produit "+fmtDF(P,2)+" $ x "+fmtD(M,1)+" sont "+digits+". À l'aide de la stratégie des premiers chiffres, où la virgule décimale doit-elle aller dans le produit ?";
    feText="les premiers chiffres donnent environ "+Math.floor(P)+" $ x "+Math.floor(M)+" = "+(Math.floor(P)*Math.floor(M))+" $";
  } else {
    var q=ri(15,35)+ri(1,9)/10, dv=ri(21,49)/10, dvd=q*dv;
    val=q;
    digits=String(Math.round(q*10)); decPos=digits.length-1;
    prompt="Les chiffres du quotient "+fmtD(dvd,2)+" / "+fmtD(dv,1)+" sont "+digits+". À l'aide de la stratégie des premiers chiffres, où la virgule décimale doit-elle aller dans le quotient ?";
    feText="les premiers chiffres donnent environ "+fmtD(Math.round(dvd))+" / "+Math.floor(dv)+", soit environ "+fmtD(Math.round(dvd)/Math.floor(dv),0);
  }
  function place(pos){
    if(pos<=0)return "0,"+("000".slice(0,-pos))+digits;
    if(pos>=digits.length)return digits+("000".slice(0,pos-digits.length));
    return digits.slice(0,pos)+","+digits.slice(pos);
  }
  var corStr=place(decPos);
  var posns=[decPos-1,decPos+1,decPos-2,decPos+2];
  var seen={}; seen[corStr]=1; var ds=[];
  for(var i=0;i<posns.length&&ds.length<3;i++){
    var s2=place(posns[i]);
    if(seen[s2])continue; seen[s2]=1;
    ds.push({t:s2, fb:"La stratégie des premiers chiffres donne une autre taille : "+feText+"."});
  }
  ds=precPair(corStr,ds);
  return mcq(prompt,
    {t:corStr, fb:"Oui : "+feText+", ce qui correspond à cette place."},
    ds,
    "Stratégie des premiers chiffres : "+feText+", donc la réponse doit avoir cette taille. Seul "+corStr+" convient. La réponse est <b>"+corStr+"</b>.",
    {mode:isProd?"prod":"quot",shape:(isProd?"prod":"quot")});
}, ["La stratégie des premiers chiffres utilise les premiers chiffres pour juger de la taille de la réponse.", "Commence par multiplier ou diviser seulement les nombres entiers du début."]);

E("u3-div-decimals", 3, ["6.8"], 1, "gen", function(){
  /* Correctif, 26 novembre 2026 (élément de qualité des tirages relevé
     dans l'audit du guide de Math 7) : le mode à diviseur décimal
     empruntait les contextes de nombre d'objets ci-dessous, ce qui
     donnait des énoncés absurdes comme « coupée en 0,6 morceaux
     égaux ». Un diviseur décimal est une taille, pas un nombre, donc ce
     mode a maintenant ses propres contextes et une réponse en nombre
     entier d'objets; le mode à diviseur entier et ses trois contextes
     sont inchangés. */
  var ctxs=[
    {s:"Une corde de %D m de long est coupée en %V morceaux égaux. Quelle est la longueur de chaque morceau, en mètres ?"},
    {s:"Un groupe paie %D $ pour la location d'une fourgonnette, partagée également entre %V amis. Combien chaque ami paie-t-il ?"},
    {s:"Une cruche contient %D L de jus, versés également dans %V bouteilles. Combien de litres y a-t-il dans chaque bouteille ?"}
  ];
  var decCtxs=[
    {s:"Une corde de %D m de long est coupée en morceaux qui mesurent chacun %V m de long. Combien de morceaux sont coupés ?"},
    {s:"Une cruche contient %D L de jus. On le verse dans des bouteilles qui contiennent chacune %V L. Combien de bouteilles sont remplies ?"}
  ];
  var useDecDiv=ri(0,1)===0;
  var dv=useDecDiv?ri(3,9)/10:ri(3,9);
  var q=useDecDiv?ri(4,30):ri(125,2400)/100;
  var dvd=q*dv;
  var c=pick(useDecDiv?decCtxs:ctxs);
  var prompt=c.s.replace("%D",fmtD(dvd,3)).replace("%V",fmtD(dv,1));
  var money=c.s.indexOf("$")>=0;
  var pool=[q*10,q/10,q+dv,q- dv];
  var seen={}; seen[fmtD(q,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(!(pool[i]>0))continue;
    var k=fmtD(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:(money?fmtDF(pool[i],2)+" $":k), fb:"Vérifie en multipliant ta réponse par le diviseur : tu dois retrouver la quantité de départ."});
  }
  var corT=(money?fmtDF(q,2)+" $":fmtD(q,3));
  ds=precPair(corT,ds);
  return mcq(prompt,
    {t:corT, fb:"Oui : "+fmtD(q,3)+" fois "+fmtD(dv,1)+" redonne "+fmtD(dvd,3)+"."},
    ds,
    "\\[ \\begin{aligned} "+fmtD(dvd,3)+" \\div "+fmtD(dv,1)+" &= "+fmtD(q,3)+" \\end{aligned} \\] Vérification : \\("+fmtD(q,3)+" \\times "+fmtD(dv,1)+" = "+fmtD(dvd,3)+"\\). La réponse est <b>"+corT+"</b>.",
    {dv:dv, q:q});
}, ["La division défait la multiplication : la réponse fois le diviseur doit redonner la quantité de départ.", "Commence par estimer : combien de groupes de la taille du diviseur entrent dans la quantité de départ ?"]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. One multiplication or division performed with technology, exactly as 6.9 frames the work (workbook totals; a prize shared equally, the division mode's rounding cued in the stem); one operation finishes the question, and the options differ by place value or by the rounding. Level 1 boundary.
// LEVELBASIS: u3-tech-multdiv=perform one multiplication or division with technology (6.9)
E("u3-tech-multdiv", 3, ["6.9"], 1, "gen", function(){
  if(ri(0,1)===0){
    var n=ri(105,390), p=ri(125,975)/100, total=n*p;
    var pool=[total-p,total+10,total/10,total+p*2];
    var seen={}; seen[fmtDF(total,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var k=fmtDF(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k, fb:"Multiplie le prix par le nombre complet d'articles : vérifie que chaque chiffre du multiplicateur à trois chiffres a été utilisé."});
    }
    return mcq("Une école commande "+n+" cahiers d'exercices à "+fmtDF(p,2)+" $ chacun. En utilisant la technologie pour la multiplication à trois chiffres, quel est le coût total, en dollars ?",
      {t:fmtDF(total,2), fb:"Oui : "+n+" x "+fmtDF(p,2)+" $ = "+fmtDF(total,2)+" $."},
      ds,
      "\\[ \\begin{aligned} "+n+" \\times "+fmtDF(p,2)+" &= "+fmtDF(total,2)+" \\end{aligned} \\] La réponse est <b>"+fmtDF(total,2)+" $</b>.",
      {mode:"mult",shape:"mult", n:n, p:p});
  }
  var T=ri(40000,90000)/100, nv=ri(3,9);
  var each=Math.round(T/nv*100)/100;
  var pool2=[each+0.37,each-0.37,each+1.5,each*2];
  var seen2={}; seen2[fmtDF(each,2)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    if(!(pool2[j]>0))continue;
    var k2=fmtDF(pool2[j],2);
    if(seen2[k2])continue; seen2[k2]=1;
    ds2.push({t:k2, fb:"Divise le total par "+nv+" et arrondis au cent le plus près : vérifie que les "+nv+" parts redonnent le total."});
  }
  return mcq("Un prix de "+fmtDF(T,2)+" $ est partagé également entre "+nv+" élèves. En utilisant la technologie, combien chaque élève reçoit-il, en dollars, au cent le plus près ?",
    {t:fmtDF(each,2), fb:"Oui : "+fmtDF(T,2)+" $ divisé par "+nv+" s'arrondit à "+fmtDF(each,2)+" $."},
    ds2,
    "\\[ \\begin{aligned} "+fmtDF(T,2)+" \\div "+nv+" &= "+fmtD(T/nv,4)+" \\approx "+fmtDF(each,2)+" \\end{aligned} \\] La réponse est <b>"+fmtDF(each,2)+" $</b>.",
    {mode:"div",shape:"div", T:T, n:nv});
}, ["Décompose le calcul en une mise en place (quelle opération, quels nombres) avant d'utiliser la technologie pour le calcul.", "Commence par écrire la multiplication ou la division que le problème décrit."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.10 names the order of operations evaluation itself; each deal executes it in the taught order. Indicator-wording ceiling.
// LEVELBASIS: u3-order-ops-dec=evaluate a decimal expression using order of operations (6.10)
E("u3-order-ops-dec", 3, ["6.10"], 2, "gen", function(){
  var tpl=ri(0,2), ans, wrong, prompt, work;
  if(tpl===0){
    var a=ri(12,89)/10, b=ri(11,49)/10, c=ri(2,9);
    ans=a+b*c; wrong=(a+b)*c;
    prompt="Calcule : "+fmtD(a,1)+" + "+fmtD(b,1)+" x "+c;
    work="\\[ \\begin{aligned} "+fmtD(a,1)+" + "+fmtD(b,1)+" \\times "+c+" &= "+fmtD(a,1)+" + "+fmtD(b*c,1)+" \\\\ &= "+fmtD(ans,2)+" \\end{aligned} \\]";
  } else if(tpl===1){
    var a2=ri(12,59)/10, b2=ri(11,39)/10, c2=ri(2,9);
    ans=(a2+b2)*c2; wrong=a2+b2*c2;
    prompt="Calcule : ("+fmtD(a2,1)+" + "+fmtD(b2,1)+") x "+c2;
    work="\\[ \\begin{aligned} ("+fmtD(a2,1)+" + "+fmtD(b2,1)+") \\times "+c2+" &= "+fmtD(a2+b2,1)+" \\times "+c2+" \\\\ &= "+fmtD(ans,2)+" \\end{aligned} \\]";
  } else {
    var d=pick([2,4,5,8]), cq=ri(12,96)/10, c3=cq*d, a3=ri(21,59)/10, b3=ri(2,9);
    ans=a3*b3-cq; wrong=(a3*b3-c3)/d;
    prompt="Calcule : "+fmtD(a3,1)+" x "+b3+" - "+fmtD(c3,1)+" / "+d;
    work="\\[ \\begin{aligned} "+fmtD(a3,1)+" \\times "+b3+" - "+fmtD(c3,1)+" \\div "+d+" &= "+fmtD(a3*b3,1)+" - "+fmtD(cq,1)+" \\\\ &= "+fmtD(ans,2)+" \\end{aligned} \\]";
  }
  var pool=[wrong,ans+1,ans-1,ans+0.5];
  var seen={}; seen[fmtD(ans,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmtD(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k, fb:i===0?"Cela calcule strictement de gauche à droite : les parenthèses d'abord, puis les multiplications et les divisions, puis les additions et les soustractions.":"Cette valeur vient d'une erreur de calcul : refais chaque opération dans l'ordre."});
  }
  ds=precPair(fmtD(ans,3),ds);
  return mcq(prompt,
    {t:fmtD(ans,3), fb:"Oui : les parenthèses d'abord, puis la multiplication et la division, puis l'addition et la soustraction."},
    ds,
    work+" La réponse est <b>"+fmtD(ans,3)+"</b>.",
    {tpl:tpl});
}, ["Suis la priorité des opérations : parenthèses, puis multiplications et divisions, puis additions et soustractions.", "Commence par trouver les parenthèses et faire cette partie en premier."]);

E("u3-percent-of", 3, ["6.11","3.7"], 1, "gen", function(){
  if(ri(0,1)===0){
    var Ns=[40,50,60,80,90,120,150,200,240,250,300,400];
    var N=pick(Ns), p=pick([5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
    var ans=N*p/100;
    var ctxs=["Quel est "+p+" % de "+N+" ?","Une école compte "+N+" élèves et "+p+" % d'entre eux prennent l'autobus. Combien d'élèves prennent l'autobus ?","Un test vaut "+N+" points. Un élève obtient un résultat de "+p+" %. À combien de points cela correspond-il ?","Sur "+N+" billes, "+p+" % sont rouges. Combien de billes sont rouges ?"];
    var pool=[p,ans+N*0.05,ans-N*0.05,ans*2,100-p,ans+N*0.1,ans*3,ans/2,p+10];
    var seen={}; seen[fmtD(ans,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      if(!(pool[i]>0))continue;
      var k=fmtD(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k, fb:"Convertis d'abord le pourcentage en nombre décimal ("+p+" % = "+fmtD(p/100)+"), puis multiplie par "+N+"."});
    }
    ds=precPair(fmtD(ans,2),ds);
    return mcq(pick(ctxs),
      {t:fmtD(ans,2), fb:"Oui : "+p+" % = "+fmtD(p/100)+", et "+fmtD(p/100)+" de "+N+" donne "+fmtD(ans,2)+"."},
      ds,
      "\\[ \\begin{aligned} "+p+" \\% \\text{ de } "+N+" &= "+fmtD(p/100)+" \\times "+N+" \\\\ &= "+fmtD(ans,2)+" \\end{aligned} \\] La réponse est <b>"+fmtD(ans,2)+"</b>.",
      {mode:"of",shape:"of", N:N, p:p});
  }
  var Ns2=[40,50,60,80,100,120,150,200,240,300];
  var N2=pick(Ns2), k2=pick([5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
  var part=N2*k2/100;
  var pool3=[k2+10,k2-10,100-k2,k2+25,k2+5,k2-5,k2+15,k2-15];
  var seen3={}; seen3[k2+" %"]=1; var ds3=[];
  for(var j=0;j<pool3.length&&ds3.length<3;j++){
    if(pool3[j]<=0||pool3[j]>100)continue;
    var kk=pool3[j]+" %";
    if(seen3[kk])continue; seen3[kk]=1;
    ds3.push({t:kk, fb:"Écris la partie sur le tout comme une fraction, puis convertis en pourcentage."});
  }
  return mcq(fmtD(part,1)+" élèves sur "+N2+" ont réussi un quiz. Quel pourcentage a réussi ?",
    {t:k2+" %", fb:"Oui : "+fmtD(part,1)+"/"+N2+" = "+fmtD(k2/100)+", ce qui donne "+k2+" %."},
    ds3,
    "\\[ \\begin{aligned} "+FR(Math.round(part*10),N2*10)+" &= "+fmtD(k2/100)+" \\\\ &= "+k2+" \\% \\end{aligned} \\] La réponse est <b>"+k2+" %</b>.",
    {mode:"find",shape:"find", N:N2, k:k2});
}, ["Pourcentage d'un nombre : convertis le pourcentage en nombre décimal et multiplie.", "Commence par écrire le pourcentage sous forme décimale (divise par 100)."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Percent of the price, then add it on: the two taught steps of the tax problem. Indicator-wording ceiling.
// LEVELBASIS: u3-tax-total=add a percent tax to a price (6.12)
E("u3-tax-total", 3, ["6.12"], 2, "gen", function(){
  var price=ri(450,9999)/100;
  var tax=Math.round(price*0.15*100)/100;
  var total=Math.round((price+tax)*100)/100;
  var alt1=Math.round(price*1.05*100)/100, alt2=tax, alt3=Math.round((price+tax+1)*100)/100;
  var pool=[alt1,alt2,alt3];
  var seen={}; seen[fmtDF(total,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmtDF(pool[i],2);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k, fb:i===1?"C'est la taxe seule : le total est le prix plus la taxe.":"Cela utilise le mauvais taux ou un montant de plus : la TVH à Terre-Neuve-et-Labrador est de 15 %."});
  }
  return mcq("Une veste coûte "+fmtDF(price,2)+" $ avant taxe. Avec la TVH de 15 % ajoutée, quel est le coût total, en dollars, au cent le plus près ?",
    {t:fmtDF(total,2), fb:"Oui : la taxe est de "+fmtDF(tax,2)+" $, et le prix plus la taxe donne ce total."},
    ds,
    "\\[ \\begin{aligned} \\text{taxe} &= 0,15 \\times "+fmtDF(price,2)+" = "+fmtDF(tax,2)+" \\\\ \\text{total} &= "+fmtDF(price,2)+" + "+fmtDF(tax,2)+" = "+fmtDF(total,2)+" \\end{aligned} \\] L'argent est arrondi au cent le plus près parce que les cents sont la plus petite unité payée. La réponse est <b>"+fmtDF(total,2)+" $</b>.",
    {price:price});
}, ["Trouve d'abord la taxe (15 % du prix), puis ajoute-la au prix.", "Commence par multiplier le prix par 0,15 pour obtenir la taxe."]);

E("u3-reasonableness", 3, ["6.4"], 1, "gen", function(){
  var mode=ri(0,2);
  if(mode===0){
    var a=ri(32,68), b=ri(3,9), cor=a*b, given=cor/10, est=Math.round(a/10)*10*b;
    return mcq("Kofi calcule "+a+" x "+b+" = "+fmtD(given,1)+". Quel contrôle montre si sa réponse est raisonnable ?",
      {t:"Estime "+Math.round(a/10)*10+" x "+b+" = "+est+"; la réponse devrait être près de "+est+", donc "+fmtD(given,1)+" est trop petit", fb:"Oui : l'estimation révèle une virgule décimale mal placée."},
      [{t:"La réponse est raisonnable parce que "+a+" x "+b+" ne contient aucune virgule décimale", fb:"Des facteurs entiers peuvent quand même donner une réponse de la mauvaise taille : estime pour vérifier."},
       {t:"Estime "+Math.round(a/10)*10+" x "+b+" = "+est+"; puisque "+fmtD(given,1)+" est un nombre entier, il doit être correct", fb:"L'estimation dit que le produit devrait être près de "+est+", loin de la valeur donnée."},
       {t:"Additionne "+a+" + "+b+" = "+(a+b)+" pour vérifier la multiplication, avec les deux mêmes nombres", fb:"Additionner ne vérifie pas un produit : utilise une estimation par multiplication arrondie."}],
      "Estime avec des nombres arrondis : "+Math.round(a/10)*10+" x "+b+" = "+est+". Le vrai produit est "+cor+", donc "+fmtD(given,1)+" est beaucoup trop petit. La réponse est <b>le contrôle par estimation</b>.",
      {mode:"mult",shape:"mult"});
  }
  if(mode===1){
    var x=ri(210,480)+ri(1,99)/100, y=ri(110,290)+ri(1,99)/100, s=x+y, giv=Math.round(s)+100;
    var est2=Math.round(x)+Math.round(y);
    return mcq("Aisha calcule "+fmtD(x,2)+" + "+fmtD(y,2)+" = "+fmtD(giv,2)+". Quel contrôle montre si sa réponse est raisonnable ?",
      {t:"Estime "+Math.round(x)+" + "+Math.round(y)+" = "+est2+"; la réponse devrait être près de "+est2+", donc "+fmtD(giv,2)+" est trop grand", fb:"Oui : arrondir chaque terme révèle l'erreur."},
      [{t:"La réponse est raisonnable parce que les chiffres des cents s'additionnent correctement", fb:"Des cents corrects ne garantissent pas la partie entière : estime la taille complète."},
       {t:"Estime "+Math.round(x)+" + "+Math.round(y)+" = "+est2+"; puisque la réponse donnée se termine par ,00, elle doit être correcte", fb:"L'estimation dit que la somme devrait être près de "+est2+", loin de la valeur donnée."},
       {t:"Multiplie les deux nombres pour vérifier l'addition, avec les deux mêmes nombres", fb:"La multiplication ne vérifie pas une addition : utilise une estimation par addition arrondie."}],
      "Estime avec des nombres arrondis : "+Math.round(x)+" + "+Math.round(y)+" = "+est2+". La somme réelle est "+fmtD(s,2)+", donc "+fmtD(giv,2)+" est trop grand. La réponse est <b>le contrôle par estimation</b>.",
      {mode:"add",shape:"add"});
  }
  var T=ri(120,360), n=ri(4,8), per=T/n, giv2=per*10, est3=Math.round(T/10)*10/n;
  return mcq("Ravi calcule "+T+" / "+n+" = "+fmtD(giv2,1)+". Quel contrôle montre si sa réponse est raisonnable ?",
    {t:"Estime "+Math.round(T/10)*10+" / "+n+" = "+fmtD(est3,1)+"; la réponse devrait être près de "+fmtD(est3,1)+", donc "+fmtD(giv2,1)+" est trop grand", fb:"Oui : l'estimation révèle une virgule décimale mal placée."},
    [{t:"La réponse est raisonnable parce que "+n+" est un petit diviseur dans une question de division", fb:"Un petit diviseur ne garantit pas la taille : estime pour vérifier."},
     {t:"Estime "+Math.round(T/10)*10+" / "+n+" = "+fmtD(est3,1)+"; puisque "+fmtD(giv2,1)+" est plus grand que "+T+" divisé par 10, il doit être correct", fb:"L'estimation dit que le quotient devrait être près de "+fmtD(est3,1)+", loin de la valeur donnée."},
     {t:"Soustrais "+n+" de "+T+" pour vérifier la division, au lieu d'estimer le quotient", fb:"La soustraction ne vérifie pas un quotient : utilise une estimation par division arrondie."}],
    "Estime avec des nombres arrondis : "+Math.round(T/10)*10+" / "+n+" = "+fmtD(est3,1)+". Le quotient réel est "+fmtD(per,2)+", donc "+fmtD(giv2,1)+" est trop grand. La réponse est <b>le contrôle par estimation</b>.",
    {mode:"div",shape:"div"});
}, ["Une estimation rapide avec des nombres arrondis te dit la taille que la réponse devrait avoir.", "Commence par arrondir chaque nombre à une valeur facile, puis refais l'opération."]);

E("u3-cr-add-sub", 3, ["6.5","6.6"], 2, "gen", function(){
  var i1=ri(250,1899)/100, i2=ri(150,1299)/100, i3=ri(110,899)/100;
  var bills=[20,50], bill=pick(bills);
  var total=i1+i2+i3; if(total>=bill){bill=50;}
  if(total>=bill){i1=ri(250,999)/100; i2=ri(150,899)/100; i3=ri(110,699)/100; total=i1+i2+i3;}
  var change=Math.round((bill-total)*100)/100;
  return numq("Sam achète un jeu pour "+fmtDF(i1,2)+" $, une collation pour "+fmtDF(i2,2)+" $ et une boisson pour "+fmtDF(i3,2)+" $. Il paie avec un billet de "+bill+" $. Combien de monnaie reçoit-il ? Donne ta réponse en dollars.",
    change, 0.01,
    "\\[ \\begin{aligned} \\text{total} &= "+fmtDF(i1,2)+" + "+fmtDF(i2,2)+" + "+fmtDF(i3,2)+" = "+fmtDF(total,2)+" \\\\ \\text{monnaie} &= "+bill+",00 - "+fmtDF(total,2)+" = "+fmtDF(change,2)+" \\end{aligned} \\] La réponse est <b>"+fmtDF(change,2)+" $</b>.",
    {i1:i1, i2:i2, i3:i3, bill:bill});
}, ["Additionne d'abord les trois coûts, puis soustrais du montant payé.", "Commence par trouver le coût total des trois articles."]);

E("u3-cr-mult", 3, ["6.7"], 1, "gen", function(){
  var p=ri(275,1575)/100, L=ri(24,96)/10;
  var total=Math.round(p*L*100)/100;
  return numq("Le ruban coûte "+fmtDF(p,2)+" $ le mètre. Combien coûtent "+fmtD(L,1)+" mètres ? Donne ta réponse en dollars.",
    total, 0.01,
    "\\[ \\begin{aligned} "+fmtDF(p,2)+" \\times "+fmtD(L,1)+" &= "+fmtD(p*L,3)+" \\\\ &\\approx "+fmtDF(total,2)+" \\end{aligned} \\] La réponse est <b>"+fmtDF(total,2)+" $</b>.",
    {p:p, L:L});
}, ["Multiplie le prix au mètre par le nombre de mètres.", "Commence par multiplier comme avec des nombres entiers, puis place la virgule décimale."]);

E("u3-cr-div", 3, ["6.8"], 1, "gen", function(){
  var n=pick([3,4,5,6,8]), q=ri(225,1875)/100, total=q*n;
  return numq("Une course de taxi coûte "+fmtDF(total,2)+" $ au total, partagée également entre "+n+" amis. Combien chaque ami paie-t-il ? Donne ta réponse en dollars.",
    q, 0.01,
    "\\[ \\begin{aligned} "+fmtDF(total,2)+" \\div "+n+" &= "+fmtDF(q,2)+" \\end{aligned} \\] La réponse est <b>"+fmtDF(q,2)+" $</b>.",
    {n:n, q:q});
}, ["Divise le coût total par le nombre d'amis.", "Commence par partager le total en groupes égaux."]);

E("u3-cr-repeating-frac", 3, ["3.13"], 2, "gen", function(){
  var m=ri(11,98); while(m%10===0)m=ri(11,98);
  var s=u3simp(m,99);
  var simpStr=s[0]+"/"+s[1];
  return textq("Écris 0,"+m+""+m+"... sous forme de fraction irréductible. Tape ta réponse comme 4/11.",
    [simpStr, m+"/99"],
    "Un bloc périodique de deux chiffres va sur 99 : \\("+FR(m,99)+"\\) = \\("+FR(s[0],s[1])+"\\) sous forme irréductible. La réponse est <b>"+simpStr+"</b>.",
    {m:m});
}, ["Un bloc périodique de deux chiffres va sur 99.", "Commence par écrire les chiffres périodiques sur 99, puis réduis."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Discount then tax: the canonical two-step percent chain, assembled the same way every deal. Indicator-wording ceiling.
// LEVELBASIS: u3-cr-percent=apply a discount then tax in sequence (6.11, 6.12)
E("u3-cr-percent", 3, ["6.11","6.12"], 2, "gen", function(){
  var price=pick([60,80,100,120,140,160,180,200,240,280,320]);
  var off=pick([10,20,25,30,40,50]);
  var sale=price*(100-off)/100;
  var total=Math.round(sale*1.15*100)/100;
  return numq("Un vélo coûte "+price+" $. Il est en solde avec "+off+" % de rabais, et la TVH de 15 % est ajoutée au prix de solde. Quel est le coût final ? Donne ta réponse en dollars.",
    total, 0.01,
    "\\[ \\begin{aligned} \\text{prix de solde} &= "+price+" \\times "+fmtD((100-off)/100)+" = "+fmtDF(sale,2)+" \\\\ \\text{coût final} &= "+fmtDF(sale,2)+" \\times 1,15 = "+fmtDF(total,2)+" \\end{aligned} \\] La taxe est arrondie au cent le plus près parce que l'argent se paie en cents. La réponse est <b>"+fmtDF(total,2)+" $</b>.",
    {price:price, off:off});
}, ["Retire d'abord le rabais, puis ajoute la taxe au prix de solde.", "Commence par trouver le prix de solde après le pourcentage de rabais."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written form of the 6.10 chain: brackets, multiply, subtract. Indicator-wording ceiling.
// LEVELBASIS: u3-cr-order-ops=evaluate a decimal expression using order of operations (6.10)
E("u3-cr-order-ops", 3, ["6.10"], 2, "gen", function(){
  var a=ri(15,45)/10, b=ri(12,38)/10, c=ri(2,6), e=ri(11,29)/10;
  var ans=Math.round((a*(b+c)-e)*100)/100;
  return numq("Calcule : "+fmtD(a,1)+" x ("+fmtD(b,1)+" + "+c+") - "+fmtD(e,1)+".",
    ans, 0.01,
    "\\[ \\begin{aligned} "+fmtD(a,1)+" \\times ("+fmtD(b,1)+" + "+c+") - "+fmtD(e,1)+" &= "+fmtD(a,1)+" \\times "+fmtD(b+c,1)+" - "+fmtD(e,1)+" \\\\ &= "+fmtD(a*(b+c),2)+" - "+fmtD(e,1)+" \\\\ &= "+fmtD(ans,2)+" \\end{aligned} \\] La réponse est <b>"+fmtD(ans,2)+"</b>.",
    {a:a, b:b, c:c, e:e});
}, ["Les parenthèses d'abord, puis la multiplication, puis la soustraction.", "Commence par additionner à l'intérieur des parenthèses."]);


// Approfondissement de niveau 2, 7 décembre 2026 : une nouvelle entrée de
// niveau 2 pour chaque code fragile de l'unité 3 dont le seul élément
// régulier était de niveau 1 dans le recensement du 3 décembre 2026
// (3.8, 3.12, 3.14, 6.9). Miroir de la construction anglaise.
// LEVELBASIS: u3-predict-compare=predict a repeating decimal from the elevenths pattern, then compare it with a given decimal (3.8)
E("u3-predict-compare", 3, ["3.8"], 2, "gen", function(){
  var k=ri(4,10), block=9*k, bs=(block<10?"0":"")+block;
  var rep="0,"+bs+bs+"...", up=ri(0,1)===0;
  var cmp=(up?block+3:block-3)/100, cmpS=fmtD(cmp,2);
  var fracName="\\("+FR(k,11)+"\\)";
  var keyClaim=up?cmpS+" est plus grand":fracName+" est plus grand";
  var otherClaim=up?fracName+" est plus grand":cmpS+" est plus grand";
  return mcq("Régularités : \\("+FR(1,11)+"\\) = 0,0909..., \\("+FR(2,11)+"\\) = 0,1818.... Selon la régularité, compare \\("+FR(k,11)+"\\) avec "+cmpS+". Quel énoncé est correct ?",
    {t:keyClaim+" : la régularité donne "+fracName+" = "+rep, fb:"Oui : le bloc périodique est 9 fois "+k+", et la comparaison des chiffres décide lequel est plus grand."},
    [{t:otherClaim+" : la régularité donne "+fracName+" = "+rep, fb:"Compare chiffre par chiffre : "+rep+" contre "+cmpS+"."},
     {t:"Ils sont égaux : la régularité donne "+fracName+" = "+rep, fb:rep+" continue au-delà de deux chiffres après la virgule, donc il ne peut pas égaler "+cmpS+"."},
     {t:"La régularité ne peut pas être utilisée : elle fonctionne seulement pour les deux fractions montrées", fb:"La régularité fonctionne pour chaque numérateur : le bloc périodique est 9 fois le numérateur."}],
    "Le bloc périodique des onzièmes est 9 fois le numérateur : \\[ 9 \\times "+k+" = "+block+" \\] Donc \\("+FR(k,11)+" = "+rep+"\\). En comparant "+rep+" avec "+cmpS+" chiffre par chiffre, la réponse est <b>"+keyClaim+"</b>.",
    {k:k, cmp:cmpS});
}, ["Utilise d'abord la régularité : le bloc périodique est 9 fois le numérateur.", "Commence par prédire le nombre décimal de la fraction, puis compare les deux nombres décimaux."]);

// LEVELBASIS: u3-mixed-to-fraction=express a decimal greater than 1 as a fraction in lowest terms (3.12)
E("u3-mixed-to-fraction", 3, ["3.12"], 2, "gen", function(){
  var w=ri(1,6), m=ri(12,98); while(m%10===0)m=ri(12,98);
  var num=w*100+m, val=w+m/100, s=u3simp(num,100);
  var thing=pick([["planche","m"],["ruban","m"],["corde","m"],["tronçon de sentier","km"]]);
  var pool=[[num,1000],[m,100],[num+100,100],[num,10]];
  var seen={}; seen[fmtD(val,6)]=1; var seenT={}; seenT[s[0]+"/"+s[1]]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var cv=pool[i][0]/pool[i][1], ss=u3simp(pool[i][0],pool[i][1]), tk=ss[0]+"/"+ss[1];
    if(seen[fmtD(cv,6)]||seenT[tk])continue;
    seen[fmtD(cv,6)]=1; seenT[tk]=1;
    ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"Cette fraction a une autre valeur : garde la partie entière et utilise les deux chiffres après la virgule."});
  }
  return mcq("Une "+thing[0]+" mesure "+fmtD(val,2)+" "+thing[1]+". Écris cette mesure sous forme de fraction irréductible.",
    {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Oui : les deux chiffres après la virgule donnent des centièmes, et la fraction se réduit."},
    ds,
    "\\[ \\begin{aligned} "+fmtD(val,2)+" &= "+FR(num,100)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] La réponse est <b>\\("+FR(s[0],s[1])+"\\)</b>.",
    {w:w, m:m});
}, ["Les deux chiffres après la virgule signifient des centièmes : écris d'abord toute la mesure sur 100.", "Commence par écrire le nombre décimal comme une fraction de dénominateur 100, puis réduis."]);

// LEVELBASIS: u3-approx-identify=identify the statement where a decimal is an approximation of a fraction's exact value (3.14)
E("u3-approx-identify", 3, ["3.14"], 2, "gen", function(){
  var sc=pick([
    {key:"Une jauge à essence indique \\("+FR(7,12)+"\\) d'un réservoir comme environ 0,58, puisque le nombre décimal exact continue",
     kfb:"Oui : 7/12 = 0,58333..., donc 0,58 est une approximation arrondie.",
     ds:[["Une jauge à essence indique \\("+FR(3,8)+"\\) d'un réservoir comme 0,375 quand le réservoir est rempli au dépôt le matin","0,375 vaut exactement 3/8, donc rien n'est approximé."],
         ["Une jauge à essence indique \\("+FR(7,10)+"\\) d'un réservoir comme 0,7 quand le réservoir est rempli au dépôt le matin","0,7 vaut exactement 7/10, donc rien n'est approximé."],
         ["Une jauge à essence indique \\("+FR(9,20)+"\\) d'un réservoir comme 0,45 quand le réservoir est rempli au dépôt le matin","0,45 vaut exactement 9/20, donc rien n'est approximé."]],
     sol:"Seule \\("+FR(7,12)+"\\) a un nombre décimal qui ne se termine jamais (0,58333...), donc écrire 0,58 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé de la jauge utilisant 0,58</b>."},
    {key:"Un affichage de batterie indique \\("+FR(5,6)+"\\) d'une charge comme environ 0,83, puisque le nombre décimal exact continue",
     kfb:"Oui : 5/6 = 0,8333..., donc 0,83 est une approximation arrondie.",
     ds:[["Un affichage de batterie indique \\("+FR(5,8)+"\\) d'une charge comme 0,625 après l'utilisation de l'appareil toute la journée","0,625 vaut exactement 5/8, donc rien n'est approximé."],
         ["Un affichage de batterie indique \\("+FR(3,4)+"\\) d'une charge comme 0,75 après l'utilisation de l'appareil toute la journée","0,75 vaut exactement 3/4, donc rien n'est approximé."],
         ["Un affichage de batterie indique \\("+FR(11,20)+"\\) d'une charge comme 0,55 après l'utilisation de l'appareil toute la journée","0,55 vaut exactement 11/20, donc rien n'est approximé."]],
     sol:"Seule \\("+FR(5,6)+"\\) a un nombre décimal qui ne se termine jamais (0,8333...), donc écrire 0,83 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé de la batterie utilisant 0,83</b>."},
    {key:"Un rapport de sondage indique \\("+FR(4,9)+"\\) des élèves comme environ 0,44, puisque le nombre décimal exact continue",
     kfb:"Oui : 4/9 = 0,444..., donc 0,44 est une approximation arrondie.",
     ds:[["Un rapport de sondage indique \\("+FR(2,5)+"\\) des élèves comme 0,4 dans le rapport du sondage mené ce printemps à l'école","0,4 vaut exactement 2/5, donc rien n'est approximé."],
         ["Un rapport de sondage indique \\("+FR(13,20)+"\\) des élèves comme 0,65 dans le rapport du sondage mené ce printemps à l'école","0,65 vaut exactement 13/20, donc rien n'est approximé."],
         ["Un rapport de sondage indique \\("+FR(7,8)+"\\) des élèves comme 0,875 dans le rapport du sondage mené ce printemps à l'école","0,875 vaut exactement 7/8, donc rien n'est approximé."]],
     sol:"Seule \\("+FR(4,9)+"\\) a un nombre décimal qui ne se termine jamais (0,444...), donc écrire 0,44 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé du sondage utilisant 0,44</b>."},
    {key:"Une fiche de recette indique \\("+FR(5,11)+"\\) d'un litre comme environ 0,45, puisque le nombre décimal exact continue",
     kfb:"Oui : 5/11 = 0,4545..., donc 0,45 est une approximation arrondie.",
     ds:[["Une fiche de recette indique \\("+FR(1,4)+"\\) d'un litre comme 0,25 pour la soupe que la classe prépare pour le dîner aujourd'hui","0,25 vaut exactement 1/4, donc rien n'est approximé."],
         ["Une fiche de recette indique \\("+FR(3,10)+"\\) d'un litre comme 0,3 pour la soupe que la classe prépare pour le dîner aujourd'hui","0,3 vaut exactement 3/10, donc rien n'est approximé."],
         ["Une fiche de recette indique \\("+FR(17,20)+"\\) d'un litre comme 0,85 pour la soupe que la classe prépare pour le dîner aujourd'hui","0,85 vaut exactement 17/20, donc rien n'est approximé."]],
     sol:"Seule \\("+FR(5,11)+"\\) a un nombre décimal qui ne se termine jamais (0,4545...), donc écrire 0,45 l'arrondit. Les autres sont exacts. La réponse est <b>l'énoncé de la recette utilisant 0,45</b>."}
  ]);
  return mcq("Dans quel énoncé un nombre décimal sert-il d'approximation de la valeur exacte d'une fraction ?",
    {t:sc.key, fb:sc.kfb},
    sc.ds.map(function(d){return {t:d[0], fb:d[1]};}),
    sc.sol,
    {sc:sc.key.slice(0,24)});
}, ["Une approximation se produit quand le nombre décimal exact ne se termine jamais, alors on utilise un nombre décimal arrondi.", "Commence par vérifier quelle fraction a un nombre décimal périodique."]);

// LEVELBASIS: u3-tech-two-step=solve a two-step problem with a three-digit multiplication and a one-digit division using technology (6.9)
E("u3-tech-two-step", 3, ["6.9"], 2, "gen", function(){
  var n=ri(105,390), p=ri(125,975)/100, total=n*p, m=ri(3,8);
  var each=Math.round(total/m*100)/100;
  var pool=[total, Math.round(total/(m+1)*100)/100, each*2, total/10];
  var seen={}; seen[fmtDF(each,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var kk=fmtDF(pool[i],2);
    if(seen[kk])continue; seen[kk]=1;
    ds.push({t:kk, fb:"Il faut deux étapes : trouve d'abord le coût total, puis partage-le également entre les "+m+" classes."});
  }
  return mcq("Une école commande "+n+" cahiers d'exercices à "+fmtDF(p,2)+" $ chacun et partage le coût total également entre "+m+" classes. En utilisant la technologie, combien chaque classe paie-t-elle, en dollars, au cent le plus près ?",
    {t:fmtDF(each,2), fb:"Oui : le total est partagé également entre les "+m+" classes."},
    ds,
    "\\[ \\begin{aligned} "+n+" \\times "+fmtDF(p,2)+" &= "+fmtDF(total,2)+" \\\\ "+fmtDF(total,2)+" \\div "+m+" &\\approx "+fmtDF(each,2)+" \\end{aligned} \\] La réponse est <b>"+fmtDF(each,2)+" $</b>.",
    {n:n, p:p, m:m});
}, ["Décompose le problème en ses deux calculs avant d'utiliser la technologie pour l'arithmétique.", "Commence par trouver le coût total de la commande, puis divise-le en parts égales."]);
