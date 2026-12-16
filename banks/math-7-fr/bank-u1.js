// Math 7 (French) Unit 1 Patterns and Relations question bank
// Cut verbatim from the standalone bank source
// (math-7-review-fr/bank-src.js, lines 28 to 601).
// CRMARKS: u1-factors-count-cr=3
// CRMARKS: u1-evaluate-cr=2
// CRMARKS: u1-table-value-cr=3
// CRMARKS: u1-far-term-cr=3
// CRMARKS: u1-solve-812-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-divisible-by=2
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
// CRMARKS: u1-pattern-equation=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-divisible-by=a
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
// BIMODAL: u1-environment-pattern=a
// BIMODAL: u1-pattern-equation=b
/* ===== Unit 1 ===== */
/* TRANSLATOR NOTES
   Chunk: Math 7, Unit 1 (Les régularités et les relations), 25 entries
   u1-*. Translated per RULES.md and GLOSSARY.md; Grade 7 guide terms win:
   "régularité" (pattern), "table de valeurs", "coefficient numérique" and
   "terme constant" (7RR4.2), "diagramme de Carroll" (7N1.2),
   "chevauchement" for the Venn overlap.

   Judgement calls (glossary silent or wording rebuilt):
   - "divisibility test" rendered "test de divisibilité"; the u1Why
     fragments are rebuilt so they still slot into the feedback and
     solution sentences that embed them (digit sum: "la somme de ses
     chiffres donne ...").
   - Carroll cells: "Not even" rendered "impair" and "Not divisible by 5"
     "Non divisible par 5", so the four cell names match the row and
     column headings used in the question.
   - Money rebuilt as amount + " $" throughout, including the relation
     context fees (fee/rate are variables, so the $ follows the number
     expression) and the u1-table-value-cr solution ("<b>"+val+" $</b>").
   - Axis labels in figure calls translated ("livres", "semaines",
     "coût ($)", "hauteur (cm)", "distance (km)", "économies ($)"); the
     "($)" is a unit label, not an amount, so it stays in parentheses.
   - \text{term} became \text{terme} and \text{count} became
     \text{nombre} in worked solutions.
   - Personal name kept unchanged: Mina.

   FMT-GEOM lines left as fmt( (SVG coordinates / transform values in
   the u1Plot helper and in u1-match-graph-panel):
   - u1Plot gridline y line (fmt(Y,1) twice)
   - u1Plot y tick label line (fmt(Y+3,1))
   - u1Plot gridline x line (fmt(X,1) twice)
   - u1Plot x tick label line (fmt(X,1))
   - u1Plot point circle line (cx/cy)
   - u1Plot x-label line (fmt(ox+xMax*sx/2,1))
   - u1Plot y-label line (fmt(oy-yMax*sy/2,1), incl. rotate transform)
   - u1-match-graph-panel panel circle line (cx/cy)
   The one display fmt( in prose feedback (u1-divisible-by distractor
   feedback, fmt(m)) became fmtD(m). No fmtF( or .toFixed( in this chunk.

   Unsure about: nothing blocking. No percent literals occur in this
   unit; no literal decimals in display strings (no TeX length
   arguments either).
*/
/* Math 7 Unit 1: Patterns and Relations. Helpers prefixed u1. */
function u1Expr(a,b,v){ v=v||"n"; var s=(a===1?v:a+v); if(b>0)s+=" + "+b; else if(b<0)s+=" - "+(-b); return s; }
function u1DigitSum(n){ var s=0; n=Math.abs(n); while(n>0){ s+=n%10; n=Math.floor(n/10);} return s; }
function u1Why(n,d,yes){
  var last=n%10, last2=n%100, last3=n%1000, ds=u1DigitSum(n);
  if(d===2) return yes?("son dernier chiffre, "+last+", est pair"):("son dernier chiffre, "+last+", est impair");
  if(d===5) return yes?("il se termine par "+last):("il se termine par "+last+", pas par 0 ou 5");
  if(d===10) return yes?("il se termine par 0"):("il se termine par "+last+", pas par 0");
  if(d===4) return yes?("ses deux derniers chiffres forment "+last2+", qui est divisible par 4"):("ses deux derniers chiffres forment "+last2+", qui n'est pas divisible par 4");
  if(d===8) return yes?("ses trois derniers chiffres forment "+last3+", qui est divisible par 8"):("ses trois derniers chiffres forment "+last3+", qui n'est pas divisible par 8");
  if(d===3) return yes?("la somme de ses chiffres donne "+ds+", qui est divisible par 3"):("la somme de ses chiffres donne "+ds+", qui n'est pas divisible par 3");
  if(d===9) return yes?("la somme de ses chiffres donne "+ds+", qui est divisible par 9"):("la somme de ses chiffres donne "+ds+", qui n'est pas divisible par 9");
  if(d===6){ if(yes) return "il est pair et la somme de ses chiffres donne "+ds+", divisible par 3";
    if(n%2!==0) return "il est impair, donc il échoue au test pour 2"; return "la somme de ses chiffres donne "+ds+", pas divisible par 3, donc il échoue au test pour 3"; }
  return "";
}
function u1Factors(n){ var f=[]; for(var i=1;i<=n;i++){ if(n%i===0)f.push(i);} return f; }
function u1Plot(pts,xMax,yMax,xLab,yLab){
  var W=252,H=214,ox=36,oy=178,sx=(W-ox-14)/xMax,sy=(oy-24)/yMax;
  var s='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
  var yStep=yMax>12?2:1;
  for(var gy=0;gy<=yMax;gy+=yStep){ var Y=oy-gy*sy; s+='<line x1="'+ox+'" y1="'+fmt(Y,1)+'" x2="'+(W-10)+'" y2="'+fmt(Y,1)+'" stroke="#cfe4d6" stroke-width="1"/>'; /* FMT-GEOM */
    s+='<text x="'+(ox-5)+'" y="'+fmt(Y+3,1)+'" font-size="9" fill="'+FIG_INK+'" text-anchor="end">'+gy+'</text>'; } /* FMT-GEOM */
  for(var gx=0;gx<=xMax;gx++){ var X=ox+gx*sx; s+='<line x1="'+fmt(X,1)+'" y1="18" x2="'+fmt(X,1)+'" y2="'+oy+'" stroke="#cfe4d6" stroke-width="1"/>'; /* FMT-GEOM */
    s+='<text x="'+fmt(X,1)+'" y="'+(oy+13)+'" font-size="9" fill="'+FIG_INK+'" text-anchor="middle">'+gx+'</text>'; } /* FMT-GEOM */
  s+='<line x1="'+ox+'" y1="18" x2="'+ox+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  s+='<line x1="'+ox+'" y1="'+oy+'" x2="'+(W-10)+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  pts.forEach(function(p){ s+='<circle cx="'+fmt(ox+p[0]*sx,1)+'" cy="'+fmt(oy-p[1]*sy,1)+'" r="4" fill="'+FIG_ACC+'"/>'; }); /* FMT-GEOM */
  if(xLab) s+='<text x="'+fmt(ox+xMax*sx/2,1)+'" y="'+(H-2)+'" font-size="10" fill="'+FIG_INK+'" text-anchor="middle">'+xLab+'</text>'; /* FMT-GEOM */
  if(yLab) s+='<text x="11" y="'+fmt(oy-yMax*sy/2,1)+'" font-size="10" fill="'+FIG_INK+'" text-anchor="middle" transform="rotate(-90 11 '+fmt(oy-yMax*sy/2,1)+')">'+yLab+'</text>'; /* FMT-GEOM */
  return s+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-relation-context
// CONTEXT: u1-describe-graph
// CONTEXT: u1-environment-pattern
// CONTEXT: u1-table-value-cr
// CONTEXT: u1-solve-812-cr
// CONTEXT: u1-variable-meaning
// CONTEXT: u1-pattern-equation
// CONTEXT: u1-divide-by-zero
E("u1-divisible-by", 1, ["5.1"], 1, "gen", function(){
  var d=pick([2,3,4,5,6,8,9,10]);
  var n=ri(12,140)*d;
  var ds=[],guard=0;
  while(ds.length<3&&guard++<300){ var m=ri(24,1400); if(m%d!==0&&m!==n&&ds.indexOf(m)<0)ds.push(m); }
  var opts=ds.map(function(m){ return {t:String(m), fb:fmtD(m)+" n'est pas divisible par "+d+" : "+u1Why(m,d,false)+"."}; });
  return mcq("Quel nombre est divisible par \\("+d+"\\) ?",
    {t:String(n), fb:"Oui : "+u1Why(n,d,true)+", donc \\("+n+" \\div "+d+"\\) n'a pas de reste."}, opts,
    "Utilise le test de divisibilité pour \\("+d+"\\) : "+u1Why(n,d,true)+". Donc \\("+n+"\\) est divisible par \\("+d+"\\). La réponse est <b>"+n+"</b>.",
    {d:d,n:n});
}, ["Choisis d'abord le diviseur et rappelle-toi son test de divisibilité.", "Commence par appliquer le test à chaque nombre à tour de rôle jusqu'à ce qu'un nombre réussisse."]);

E("u1-divisibility-why", 1, ["5.1"], 1, "gen", function(){
  var d=pick([3,9]), n=0, guard=0;
  while(guard++<500){ var cand=ri(210,980); if(cand%d===0&&(cand%10)%d!==0&&(cand%100)%d!==0&&(cand%10)!==0&&(cand%10)!==5){ n=cand; break; } }
  if(!n)n=(d===3?417:648);
  var S=u1DigitSum(n), last=n%10, last2=n%100;
  var opts=[
    {t:"Son dernier chiffre, "+last+", est lui-même divisible par "+d+".", fb:"Le dernier chiffre est le test pour 2, 5 et 10, pas pour "+d+"."},
    {t:"Ses deux derniers chiffres forment "+last2+", qui est divisible par "+d+".", fb:"Le test des deux derniers chiffres est pour 4. Pour "+d+", utilise la somme des chiffres."},
    {t:"Il se termine par 0 ou 5, ce qui est le test pour 5.", fb:"Se terminer par 0 ou 5 est le test pour 5 (et en partie pour 10), pas pour "+d+"."}];
  return mcq("Pourquoi \\("+n+"\\) est-il divisible par \\("+d+"\\) ?",
    {t:"La somme de ses chiffres donne "+S+", et "+S+" est divisible par "+d+".", fb:"Exact : le test de la somme des chiffres décide de la divisibilité par "+d+"."}, opts,
    "Additionne les chiffres de \\("+n+"\\) : la somme des chiffres est \\("+S+"\\), et \\("+S+" \\div "+d+" = "+(S/d)+"\\). Une somme des chiffres divisible par \\("+d+"\\) signifie que le nombre est divisible par \\("+d+"\\). La réponse est <b>la somme des chiffres, "+S+", est divisible par "+d+"</b>.",
    {d:d,n:n,S:S});
}, ["Rappelle-toi quel test va avec ce diviseur : 3 et 9 utilisent une somme des chiffres.", "Commence par additionner tous les chiffres du nombre."]);

E("u1-venn-overlap", 1, ["5.2"], 2, "gen", function(){
  var both=0,only2=0,only3=0,neither=0,g=0;
  while(g++<600){ var c1=ri(12,96); if(c1%6===0)both=c1; var c2=ri(11,99); if(c2%2===0&&c2%3!==0)only2=c2;
    var c3=ri(11,99); if(c3%3===0&&c3%2!==0)only3=c3; var c4=ri(11,99); if(c4%2!==0&&c4%3!==0)neither=c4;
    if(both&&only2&&only3&&neither&&new Set([both,only2,only3,neither]).size===4)break; }
  var nums=shuffle([both,only2,only3,neither]);
  var fbMap={}; fbMap[both]="Oui : "+both+" est divisible par 2 et par 3, donc il se trouve dans le chevauchement.";
  fbMap[only2]=only2+" est divisible par 2, mais la somme de ses chiffres donne "+u1DigitSum(only2)+", pas divisible par 3, donc il va dans le cercle du 2 seulement.";
  fbMap[only3]=only3+" est divisible par 3 mais impair, donc il va dans le cercle du 3 seulement.";
  fbMap[neither]=neither+" n'est divisible ni par 2 ni par 3, donc il va à l'extérieur des deux cercles.";
  var opts=nums.filter(function(m){return m!==both;}).map(function(m){return {t:String(m), fb:fbMap[m]};});
  var q=mcq("Les nombres \\("+nums.join(", ")+"\\) sont triés dans un diagramme de Venn dont les cercles sont étiquetés Divisible par 2 et Divisible par 3. Quel nombre va dans le chevauchement des deux cercles ?",
    {t:String(both), fb:fbMap[both]}, opts,
    "Le chevauchement contient les nombres divisibles par 2 et par 3. Seul \\("+both+"\\) réussit les deux tests : "+u1Why(both,2,true)+" et "+u1Why(both,3,true)+". La réponse est <b>"+both+"</b>.",
    {both:both});
  q.figure='<svg width="300" height="170" viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg">'
    +'<circle cx="118" cy="88" r="62" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<circle cx="184" cy="88" r="62" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<text x="86" y="34" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">Divisible par 2</text>'
    +'<text x="216" y="34" font-size="12" fill="'+FIG_INK+'" text-anchor="middle">Divisible par 3</text>'
    +'<text x="151" y="92" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">les deux</text></svg>';
  return q;
}, ["Le chevauchement est pour les nombres qui réussissent les deux tests.", "Commence par tester chaque nombre pour la divisibilité par 2, puis par 3."]);

E("u1-carroll-cell", 1, ["5.2","5.1"], 1, "gen", function(){
  var n=ri(11,99), by5=n%5===0, even=n%2===0;
  var cells=["Divisible par 5 et pair","Divisible par 5 et impair","Non divisible par 5 et pair","Non divisible par 5 et impair"];
  var idx=(by5?0:2)+(even?0:1);
  var facts="\\("+n+"\\) se termine par "+(n%10)+", donc "+(by5?"il est divisible par 5":"il n'est pas divisible par 5")+" et il est "+(even?"pair":"impair")+".";
  var opts=cells.filter(function(c,i){return i!==idx;}).map(function(c){ return {t:c, fb:"Cette case demande d'autres résultats de tests. "+facts}; });
  return mcq("Un diagramme de Carroll a les rangées Divisible par 5 et Non divisible par 5, et les colonnes Pair et Impair. Dans quelle case va \\("+n+"\\) ?",
    {t:cells[idx], fb:"Exact : "+facts}, opts,
    "Teste \\("+n+"\\) : "+facts+" Il appartient donc à la rangée et à la colonne qui correspondent à ces résultats. La réponse est <b>"+cells[idx]+"</b>.",
    {n:n});
}, ["Fais les deux tests sur le nombre avant de choisir une case.", "Commence par le test pour 5 (le dernier chiffre), puis vérifie si le nombre est pair."]);

E("u1-divide-by-zero", 1, ["5.3"], 1, "var", varset([
  function(){ return mcq("Pourquoi ne peut-on pas donner une réponse à \\(12 \\div 0\\) ?",
    {t:"Il n'y a aucun nombre qui, multiplié par 0, donne 12.", fb:"Exact : on vérifie une division par une multiplication, et tout nombre fois 0 donne 0."},
    [{t:"La réponse est 0, parce que zéro groupe ne partage rien.", fb:"Si 12 divisé par 0 donnait 0, alors 0 fois 0 devrait égaler 12, et ce n'est pas le cas."},
     {t:"La réponse est 12, le même nombre que celui du départ.", fb:"Si c'était 12, alors 12 fois 0 devrait égaler 12, mais cela donne 0."},
     {t:"N'importe quel nombre peut être la réponse ici.", fb:"Un quotient doit se vérifier par multiplication; aucun nombre fois 0 ne donne 12."}],
    "La division défait la multiplication. Pour que \\(12 \\div 0\\) ait une réponse \\(q\\), il faudrait \\(q \\times 0 = 12\\), mais tout nombre fois 0 donne 0. La réponse est <b>un tel nombre n'existe pas</b>.", {}); },
  function(){ return mcq("Dix biscuits doivent être partagés également en groupes, mais la taille du groupe est 0. Pourquoi \\(10 \\div 0\\) échoue-t-il ?",
    {t:"On ne peut pas partager en 0 groupe, donc la division n'a pas de réponse.", fb:"Exact : un diviseur de 0 demande des groupes de rien, qui ne peuvent rien partager."},
    [{t:"Chaque groupe reçoit 10 biscuits, comme s'il n'y avait qu'un groupe.", fb:"Cela décrirait un seul groupe de 10, un diviseur de 1, pas de 0."},
     {t:"Chaque groupe reçoit 0 biscuit et le partage est terminé.", fb:"Des groupes de 0 n'utilisent jamais les 10 biscuits, donc le partage ne se termine jamais."},
     {t:"La réponse est 10 parce que rien ne change quand la taille du groupe est 0.", fb:"Diviser par 0, ce n'est pas ne rien faire; cela n'a pas de réponse."}],
    "Diviser par 0 signifie faire des groupes de taille 0. Des groupes de 0 n'utilisent jamais les 10 biscuits, donc le processus ne peut pas se terminer. La réponse est <b>la division par 0 n'a pas de réponse</b>.", {}); },
  function(){ return mcq("Quel énoncé explique pourquoi \\(7 \\div 0\\) est impossible ?",
    {t:"Un quotient q devrait vérifier q fois 0 égale 7, et cela n'arrive jamais.", fb:"Exact : cette vérification par multiplication est exactement la définition de la division."},
    [{t:"Sept est un nombre impair, et les nombres impairs ne se divisent pas.", fb:"Les nombres impairs se divisent très bien par beaucoup de diviseurs; l'imparité n'est pas le problème."},
     {t:"Zéro est plus petit que sept, donc il ne peut pas servir à diviser sept.", fb:"Les petits diviseurs fonctionnent : 7 divisé par 1 ou par 7 fonctionne."},
     {t:"La réponse serait un très grand nombre, trop grand pour être écrit ici.", fb:"Aucun nombre, grand ou petit, multiplié par 0 ne donne 7."}],
    "Vérifie par multiplication : \\(7 \\div 0 = q\\) signifierait \\(q \\times 0 = 7\\). Comme \\(q \\times 0 = 0\\) pour tout \\(q\\), c'est impossible. La réponse est <b>la vérification par multiplication ne peut jamais fonctionner</b>.", {}); },
  function(){ return mcq("Un élève écrit \\(9 \\div 0 = 0\\). Pourquoi l'élève a-t-il tort ?",
    {t:"Si le quotient était 0, alors 0 fois 0 devrait égaler 9.", fb:"Exact : la vérification par multiplication échoue, donc 0 ne peut pas être le quotient."},
    [{t:"Le quotient devrait être 9, le nombre qu'on a divisé au départ.", fb:"Alors 9 fois 0 devrait égaler 9, mais cela donne 0."},
     {t:"Neuf ne peut pas être divisé par de petits nombres ici.", fb:"Neuf se divise par 1, 3 et 9 sans problème; 0 est le diviseur spécial."},
     {t:"Zéro ne peut jamais apparaître dans un calcul, d'aucune sorte.", fb:"Zéro fonctionne comme dividende : 0 divisé par 9 donne 0. Il échoue comme diviseur."}],
    "Teste l'affirmation par multiplication : \\(0 \\times 0 = 0\\), pas 9, donc 0 n'est pas le quotient de \\(9 \\div 0\\), et aucun autre nombre ne fonctionne non plus. La réponse est <b>l'affirmation échoue à la vérification par multiplication</b>.", {}); },
  function(){ return mcq("Laquelle de ces divisions peut être effectuée ?",
    {t:"0 divisé par 6", fb:"Exact : 0 partagé en 6 groupes donne 0 dans chaque groupe, et 6 fois 0 redonne 0."},
    [{t:"6 divisé par 0", fb:"Un diviseur de 0 demanderait un nombre fois 0 qui donne 6, ce qui est impossible."},
     {t:"0 divisé par 0", fb:"Avec un diviseur de 0, tout nombre fois 0 donne 0, donc il n'y a pas une seule réponse."},
     {t:"14 divisé par 0", fb:"Un diviseur de 0 ne fonctionne jamais, quel que soit le dividende."}],
    "Seul un diviseur nul cause le problème. \\(0 \\div 6 = 0\\) parce que \\(6 \\times 0 = 0\\). La réponse est <b>0 divisé par 6</b>.", {}); }
]), ["Pense à la façon dont on vérifie une division par une multiplication.", "Commence par te demander quel nombre fois le diviseur donnerait le dividende."]);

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
    {t:missing, fb:"Cette liste oublie "+dv+", et "+dv+" divise "+n+" exactement."},
    {t:withExtra, fb:"Cette liste comprend "+extraVal+", et "+extraVal+" ne divise pas "+n+" exactement."},
    {t:proper, fb:"Cette liste oublie "+n+" lui-même; un nombre est toujours un facteur de lui-même."}];
  return mcq("Quelle liste donne TOUS les facteurs de \\("+n+"\\) ?",
    {t:full, fb:"Exact : chaque nombre de la liste divise "+n+" exactement, et il n'en manque aucun."}, opts,
    "Teste les petits nombres en ordre à l'aide des règles de divisibilité et note chaque paire de facteurs. Les facteurs de \\("+n+"\\) sont "+full+". La réponse est <b>"+full+"</b>.",
    {n:n});
}, ["Parcours les petits nombres en ordre et teste chacun.", "Commence par 1 et le nombre lui-même, puis teste 2, 3, 4 et ainsi de suite, en notant les paires."]);

E("u1-variable-meaning", 1, ["8.4"], 1, "var", varset([
  function(){ return mcq("Les billets coûtent 9 $ chacun. Le coût total s'écrit \\(9t\\), où \\(t\\) est le nombre de billets. Qu'est-ce que \\(t\\) ?",
    {t:"Une variable : une valeur qui peut changer d'un achat à l'autre.", fb:"Exact : la lettre représente une quantité qui n'est pas fixe."},
    [{t:"Le signe de multiplication qui joint le 9 et le t dans l'expression.", fb:"La multiplication est sous-entendue quand on écrit 9 à côté de t; t lui-même représente le nombre de billets."},
     {t:"Une valeur fixe de 9 qui reste la même pour chaque achat de billets.", fb:"Neuf est le prix d'un billet; t est la partie qui change."},
     {t:"Le coût total de tous les billets achetés dans l'achat entier.", fb:"Le coût total est l'expression entière 9t; t est le nombre de billets."}],
    "Dans \\(9t\\), la lettre \\(t\\) représente le nombre de billets, qui change à chaque achat. Une lettre utilisée ainsi est une variable. La réponse est <b>une variable, une valeur qui peut changer</b>.", {}); },
  function(){ return mcq("Dans la formule du périmètre d'un carré, \\(P = 4s\\), que représente la variable \\(s\\) ?",
    {t:"La longueur du côté du carré, qui peut être n'importe quelle valeur.", fb:"Exact : s change selon la taille du carré."},
    [{t:"Le nombre 4, qui compte les côtés du carré dans la formule du périmètre.", fb:"Quatre est le nombre de côtés égaux; s est la longueur du côté."},
     {t:"Le périmètre lui-même, la distance tout autour du carré entier.", fb:"Le périmètre est P; s est la longueur du côté utilisée pour le trouver."},
     {t:"Une unité comme les centimètres pour mesurer une longueur quelconque.", fb:"Les unités s'écrivent après une mesure; s représente la valeur de la longueur."}],
    "\\(P = 4s\\) multiplie la longueur du côté par 4. La lettre \\(s\\) peut être n'importe quelle longueur de côté, donc c'est la variable. La réponse est <b>la longueur du côté, qui peut être n'importe quelle valeur</b>.", {}); },
  function(){ return mcq("Une classe écrit l'expression \\(20 - 2m\\) pour l'argent qui reste après l'achat de \\(m\\) muffins à 2 $ chacun avec 20 $. Que fait \\(m\\) dans cette expression ?",
    {t:"Il tient la place du nombre de muffins, qui n'est pas encore fixé.", fb:"Exact : m peut être 1, 2, 3 et ainsi de suite, et l'argent qui reste change avec lui."},
    [{t:"Il nous dit de soustraire 2 exactement m fois, comme un signe d'opération.", fb:"La partie 2m est une multiplication; m lui-même est le nombre de muffins."},
     {t:"C'est une étiquette pour les muffins, comme une unité de mesure.", fb:"Ici, m est un nombre qui peut varier, pas une étiquette d'unité."},
     {t:"Il doit égaler 20, le montant d'argent avec lequel la classe a commencé.", fb:"Vingt est le montant d'argent de départ; m est le nombre inconnu."}],
    "La valeur de \\(20 - 2m\\) change quand le nombre de muffins change, donc \\(m\\) est une variable qui tient la place de ce nombre. La réponse est <b>il tient la place d'une valeur qui peut changer</b>.", {}); },
  function(){ return mcq("Quel énoncé sur une variable est exact ?",
    {t:"Une variable est une lettre ou un symbole qui représente une valeur qui peut changer ou qui est inconnue.", fb:"Exact : c'est exactement ce que fait une variable dans une expression."},
    [{t:"Une variable représente toujours le nombre 1, quelle que soit l'expression où elle apparaît, sans exception.", fb:"Une variable peut représenter beaucoup de valeurs différentes, pas seulement 1."},
     {t:"Une variable est un autre nom pour un signe égal, le symbole qui joint les deux côtés d'une équation.", fb:"Le signe égal joint les deux côtés d'une équation; une variable est une lettre ou un symbole."},
     {t:"Une variable doit être la lettre x, et aucune autre lettre ne peut jamais en tenir lieu dans une expression.", fb:"N'importe quelle lettre peut être utilisée, comme n, t ou s, selon le contexte."}],
    "Une variable est une lettre ou un symbole qui tient la place d'une valeur qui peut changer ou que l'on ne connaît pas encore. La réponse est <b>une lettre ou un symbole pour une valeur qui peut changer ou qui est inconnue</b>.", {}); },
  function(){ return mcq("Dans \\(7 - 2t\\), le temps passé aux devoirs en heures est \\(t\\). Si \\(t\\) augmente, qu'arrive-t-il à la valeur de l'expression ?",
    {t:"Elle diminue, parce qu'un plus grand t rend la partie soustraite plus grande.", fb:"Exact : 2t augmente avec t, et on le soustrait de 7."},
    [{t:"Elle reste à 7, parce que le nombre de départ de l'expression ne change jamais.", fb:"Sept n'est que la valeur de départ; la partie soustraite change avec t."},
     {t:"Elle augmente, parce que t devient de plus en plus grand avec le temps.", fb:"Un plus grand t rend 2t plus grand, mais cette partie est soustraite, donc la valeur diminue."},
     {t:"Elle ne peut pas changer, parce que t n'est qu'une lettre dans l'expression.", fb:"Une variable change de valeur; c'est son rôle."}],
    "Quand \\(t\\) augmente, \\(2t\\) augmente, et soustraire un plus grand montant de 7 donne un plus petit résultat. La réponse est <b>elle diminue</b>.", {}); }
]), ["Une variable tient la place d'une valeur qui n'est pas fixe.", "Commence par te demander quelle partie de l'expression peut changer d'un cas à l'autre."]);

E("u1-identify-parts", 1, ["8.5"], 1, "gen", function(){
  var a=ri(2,9), b=ri(2,15), v=pick(["n","x","t","m","s"]);
  var form=pick(["expr","eq"]);
  var modes=form==="eq"?["coef","var"]:["coef","const","var"];
  var mode=pick(modes);
  var c=ri(20,60);
  var shown="\\("+u1Expr(a,b,v)+(form==="eq"?" = "+c:"")+"\\)";
  var kind=form==="eq"?"équation":"expression";
  if(mode==="coef"){
    var cand=[b,a+b,a+1,2*a,a-1].filter(function(x){return x!==a;});
    var seen={},ds=[]; cand.forEach(function(x){ if(!seen[x]&&ds.length<3){seen[x]=1;ds.push(x);} });
    var fbFor=function(x){ if(x===b)return "C'est le terme constant, pas le coefficient."; if(x===a+b)return "Cela additionne le coefficient et la constante ensemble."; return "Ce nombre n'apparaît pas comme le multiplicateur de "+v+"."; };
    return mcq("Dans l'"+kind+" "+shown+", quel est le coefficient numérique de \\("+v+"\\) ?",
      {t:String(a), fb:"Exact : "+v+" est multiplié par "+a+"."}, ds.map(function(x){return {t:String(x), fb:fbFor(x)};}),
      "Le coefficient numérique est le nombre qui multiplie la variable. Dans "+shown+", \\("+v+"\\) est multiplié par \\("+a+"\\). La réponse est <b>"+a+"</b>.",
      {mode:mode,a:a,b:b});
  }
  if(mode==="const"){
    var cand2=[a,a+b,b+1,2*b,b-1].filter(function(x){return x!==b&&x>0;});
    var seen2={},ds2=[]; cand2.forEach(function(x){ if(!seen2[x]&&ds2.length<3){seen2[x]=1;ds2.push(x);} });
    var fbFor2=function(x){ if(x===a)return "C'est le coefficient de "+v+", pas le terme constant."; if(x===a+b)return "Cela additionne les deux parties ensemble; le terme constant est seul."; return "Cette valeur n'est pas le nombre seul dans l'expression."; };
    return mcq("Dans l'expression "+shown+", quel est le terme constant ?",
      {t:String(b), fb:"Exact : "+b+" est le terme sans variable attachée."}, ds2.map(function(x){return {t:String(x), fb:fbFor2(x)};}),
      "Le terme constant est le terme qui ne change pas avec la variable. Dans "+shown+", c'est \\("+b+"\\). La réponse est <b>"+b+"</b>.",
      {mode:mode,a:a,b:b});
  }
  var others=["n","x","t","m","s","k"].filter(function(L){return L!==v;});
  var ds3=shuffle(others).slice(0,3);
  return mcq("Dans l'"+kind+" "+shown+", quelle lettre est la variable ?",
    {t:v, fb:"Exact : "+v+" est la lettre dont la valeur peut changer."}, ds3.map(function(L){return {t:L, fb:"La lettre "+L+" n'apparaît pas dans cette "+kind+"."};}),
    "La variable est la lettre dans l'"+kind+", ici \\("+v+"\\). La réponse est <b>"+v+"</b>.",
    {mode:mode,a:a,b:b});
}, ["Nomme les trois parties : coefficient, terme constant et variable.", "Commence par trouver la lettre; le nombre qui lui est attaché et le nombre qui est seul sont les deux autres parties."]);

E("u1-expression-or-equation", 1, ["8.6"], 1, "var", varset([
  function(){ return mcq("Laquelle est une équation ?",
    {t:"5n + 3 = 18", fb:"Exact : elle a un signe égal qui joint deux expressions."},
    [{t:"5n + 3", fb:"C'est une expression : il n'y a pas de signe égal."},
     {t:"5n - 3 + 2n", fb:"C'est encore une seule expression; rien n'est égalé à rien."},
     {t:"18 - 5n", fb:"C'est une expression, même si elle commence par un nombre."}],
    "Une équation affirme que deux expressions sont égales, donc elle doit contenir un signe égal. Seul \\(5n + 3 = 18\\) en a un. La réponse est <b>5n + 3 = 18</b>.", {}); },
  function(){ return mcq("En quoi une expression et une équation se ressemblent-elles et diffèrent-elles ?",
    {t:"Les deux peuvent contenir des nombres, des opérations et des variables, mais seule une équation a un signe égal.", fb:"Exact : le signe égal est la différence clé."},
    [{t:"C'est la même chose avec des noms différents, car les deux sont formés exactement des mêmes sortes d'éléments.", fb:"Une équation affirme que deux côtés sont égaux; une expression ne le fait pas."},
     {t:"Une expression a des variables et une équation n'en a jamais, dans aucun cas.", fb:"Les équations contiennent souvent des variables, comme 2x + 5 = 17."},
     {t:"Une équation peut être évaluée et une expression peut seulement être résolue dans une question comme celle-ci, quand elle est posée.", fb:"C'est le contraire : on évalue les expressions, on résout les équations."}],
    "Les expressions et les équations sont construites avec les mêmes parties. L'équation ajoute un signe égal qui affirme que les deux côtés correspondent. La réponse est <b>les mêmes parties, mais seule l'équation a un signe égal</b>.", {}); },
  function(){ return mcq("Laquelle est une expression ?",
    {t:"9 - 3m", fb:"Exact : c'est une combinaison de nombres et d'une variable sans signe égal."},
    [{t:"9 - 3m = 0", fb:"Le signe égal en fait une équation."},
     {t:"3m = 9", fb:"C'est une équation : deux côtés joints par un signe égal."},
     {t:"9 = 3 + 6", fb:"Même avec des nombres seulement, le signe égal en fait une équation."}],
    "Une expression n'a pas de signe égal. \\(9 - 3m\\) est le seul choix sans signe égal. La réponse est <b>9 - 3m</b>.", {}); }
]), ["Cherche un signe égal : c'est l'élément décisif.", "Commence par vérifier chaque choix pour un signe égal."]);

E("u1-expression-or-equation-judge", 1, ["8.6"], 2, "var", varset([
  function(){ return mcq("Un élève dit que \\(4x + 7 = 19\\) est une expression. Quelle est la meilleure correction ?",
    {t:"C'est une équation, parce qu'un signe égal joint deux expressions.", fb:"Exact : le signe égal en fait une équation."},
    [{t:"L'élève a raison, parce qu'elle contient une variable comme celle-ci.", fb:"Les variables apparaissent dans les expressions et dans les équations."},
     {t:"C'est une équation seulement après qu'on l'a résolue, et pas avant.", fb:"C'est une équation telle qu'elle est écrite; la résoudre est quelque chose qu'on fait avec elle."},
     {t:"Ce n'est ni l'un ni l'autre, parce qu'elle a deux opérations en tout.", fb:"Le nombre d'opérations ne décide pas; le signe égal décide."}],
    "Le signe égal dans \\(4x + 7 = 19\\) joint \\(4x + 7\\) et \\(19\\), donc l'énoncé entier est une équation. La réponse est <b>c'est une équation à cause du signe égal</b>.", {}); },
  function(){ return mcq("Quelle tâche convient à une équation plutôt qu'à une expression ?",
    {t:"Trouve la valeur de x qui rend 2x + 5 = 17 vraie.", fb:"Exact : trouver la valeur qui rend un énoncé vrai, c'est résoudre une équation."},
    [{t:"Calcule la valeur de 2x + 5 quand x vaut 4 pour l'expression.", fb:"C'est évaluer une expression : une valeur pour x est déjà donnée."},
     {t:"Écris 2x + 5 = 17 en mots, sous forme de phrase.", fb:"Cela décrit une expression; il n'y a pas d'égalité à satisfaire."},
     {t:"Ajoute 3 à 2x + 5 pour former une nouvelle expression.", fb:"Cela construit une nouvelle expression, pas une équation."}],
    "Une équation demande la valeur qui rend les deux côtés égaux. Seule la première tâche fait cela. La réponse est <b>trouver la valeur de x qui rend 2x + 5 = 17 vraie</b>.", {}); }
]), ["Cherche un signe égal : c'est l'élément décisif.", "Commence par vérifier chaque choix pour un signe égal."]);
E("u1-parts-in-equation", 1, ["8.5","8.6"], 1, "gen", function(){
  var a=ri(2,9), b=ri(2,12), c=ri(20,60), v=pick(["n","x","t","m"]);
  var mode=pick(["coef","var"]);
  var shown="\\("+u1Expr(a,b,v)+" = "+c+"\\)";
  if(mode==="coef"){
    var cand=[b,c,a+b,2*a,a-1,a+2].filter(function(x){return x!==a&&x>0;});
    var seen={},ds=[]; cand.forEach(function(x){ if(!seen[x]&&ds.length<3){seen[x]=1;ds.push(x);} });
    var fbFor=function(x){ if(x===b)return "C'est le terme constant du côté gauche."; if(x===c)return "C'est la valeur du côté droit de l'équation."; return "Cela mélange les parties de l'équation."; };
    return mcq("Dans l'équation "+shown+", quel est le coefficient numérique de \\("+v+"\\) ?",
      {t:String(a), fb:"Exact : "+v+" est multiplié par "+a+"."}, ds.map(function(x){return {t:String(x), fb:fbFor(x)};}),
      "Le coefficient est le nombre qui multiplie la variable, où que l'équation soit écrite. Dans "+shown+", c'est \\("+a+"\\). La réponse est <b>"+a+"</b>.",
      {mode:mode,a:a});
  }
  var others=["n","x","t","m","k"].filter(function(L){return L!==v;});
  var ds3=shuffle(others).slice(0,3);
  return mcq("Dans l'équation "+shown+", quelle lettre est la variable ?",
    {t:v, fb:"Exact : "+v+" est l'inconnue dans cette équation."}, ds3.map(function(L){return {t:L, fb:"La lettre "+L+" n'apparaît pas dans cette équation."};}),
    "La variable est la lettre qui représente la valeur inconnue, ici \\("+v+"\\). La réponse est <b>"+v+"</b>.",
    {mode:mode,a:a});
}, ["Les parties gardent leurs noms dans une équation aussi.", "Commence par repérer la lettre, puis le nombre multiplié par elle."]);

E("u1-pattern-expression", 1, ["7.1"], 2, "gen", function(){
  var a0=0,d=0,g=0,corr="",cand=[];
  while(g++<400){ a0=ri(2,14); d=ri(2,7); corr=u1Expr(d,a0-d); cand=[u1Expr(d,a0),u1Expr(a0,d),u1Expr(d,-(a0-d))];
    if(a0!==d&&(a0-d)!==0&&new Set([corr].concat(cand)).size===4)break; }
  var terms=[a0,a0+d,a0+2*d,a0+3*d];
  return mcq("Une régularité commence par \\("+terms.join(", ")+", \\ldots\\) Quelle expression donne la valeur du terme à la position \\(n\\) ?",
    {t:corr, fb:"Exact : chaque pas ajoute "+d+", et le premier terme correspond à "+corr+" à n = 1."},
    cand.map(function(s,i){ return {t:s, fb: i===0?("Cela utilise le premier terme, "+a0+", comme constante; vérifie à n = 1, où cela donne "+(d+a0)+" au lieu de "+a0+"."):
      i===1?("Cela échange les rôles : "+a0+" est la valeur de départ, pas la taille du pas."):("Cela a le mauvais signe sur la constante; vérifie à n = 1.")}; }),
    "\\[ \\begin{aligned} \\text{terme} &= "+a0+" + (n-1) \\times "+d+" \\\\ &= "+u1Expr(d,a0-d)+" \\end{aligned} \\] La réponse est <b>"+corr+"</b>.",
    {a0:a0,d:d});
}, ["Trouve d'abord la taille du pas; elle devient le nombre multiplié par n.", "Commence par écrire premier terme plus (n moins 1) fois le pas, puis simplifie."]);

E("u1-evaluate-expression", 1, ["7.8"], 1, "gen", function(){
  var a=ri(2,8), b=ri(2,12), x=ri(2,9), sub=pick([true,false]);
  if(sub&&a*x<=b){ b=a*x-1; if(b<1)b=1; }
  var val=sub?a*x-b:a*x+b, v=pick(["x","n","t"]);
  var shown="\\("+u1Expr(a,sub?-b:b,v)+"\\)";
  var cand=[sub?a*x+b:a*x-b, a*x, a+x+(sub?-b:b), val+ a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g=1; while(ds.length<3){ var z=val+g*2; if(z!==val&&!seen[z]){seen[z]=1;ds.push(z);} g++; }
  var fbFor=function(z){ if(z===a*x)return "Cela multiplie mais oublie le terme constant."; if(z===(sub?a*x+b:a*x-b))return "Cela utilise la mauvaise opération sur le terme constant."; return "Cela ne suit pas la substitution de "+x+" puis la priorité des opérations."; };
  return mcq("Évalue "+shown+" quand \\("+v+" = "+x+"\\).",
    {t:String(val), fb:"Exact : "+a+" fois "+x+" donne "+(a*x)+", puis "+(sub?"soustrais ":"ajoute ")+b+"."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "\\[ \\begin{aligned} "+u1Expr(a,sub?-b:b,v)+" &= "+a+" \\times "+x+(sub?" - ":" + ")+b+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+"</b>.",
    {a:a,b:b,x:x,sub:sub});
}, ["Substitue d'abord, puis suis la priorité des opérations.", "Commence par remplacer la variable par la valeur donnée partout où elle apparaît."]);

E("u1-relation-context", 1, ["7.7","7.3","7.4"], 2, "gen", function(){
  var T=pick([
    {txt:"Une salle d'école demande des frais de réservation plus un tarif pour chaque invité", tot:"C", v:"g", unit:"invités", per:"invité", sMin:15,sMax:60,rMin:2,rMax:9},
    {txt:"Un trajet en taxi demande des frais de prise en charge plus un tarif pour chaque kilomètre", tot:"C", v:"k", unit:"kilomètres", per:"kilomètre", sMin:3,sMax:12,rMin:2,rMax:5},
    {txt:"Une imprimerie demande des frais de préparation plus un tarif pour chaque affiche", tot:"C", v:"p", unit:"affiches", per:"affiche", sMin:10,sMax:40,rMin:2,rMax:6},
    {txt:"Une location de vélos demande un dépôt plus un tarif pour chaque heure", tot:"C", v:"h", unit:"heures", per:"heure", sMin:10,sMax:30,rMin:3,rMax:9},
    {txt:"Un jardinier demande des frais de déplacement plus un tarif pour chaque jardinière remplie", tot:"C", v:"p", unit:"jardinières", per:"jardinière", sMin:20,sMax:50,rMin:3,rMax:8},
    {txt:"Un club sportif demande des frais d'adhésion plus un tarif pour chaque séance", tot:"C", v:"s", unit:"séances", per:"séance", sMin:15,sMax:45,rMin:4,rMax:10}]);
  var start=ri(T.sMin,T.sMax), rate=ri(T.rMin,T.rMax);
  if(start===rate)start+=3;
  var corr=T.tot+" = "+u1Expr(rate,start,T.v);
  var cand=[T.tot+" = "+u1Expr(start,rate,T.v), T.tot+" = "+u1Expr(rate,-start,T.v), T.tot+" = "+(rate+start)+T.v];
  return mcq(T.txt+" : les frais sont de "+start+" $ et le tarif est de "+rate+" $ par "+T.per+". Quelle relation donne le coût total \\("+T.tot+"\\) pour \\("+T.v+"\\) "+T.unit+" ?",
    {t:corr, fb:"Exact : le tarif par unité multiplie le nombre, et les frais uniques sont ajoutés."},
    [{t:cand[0], fb:"Cela facture les frais par unité et le tarif une seule fois; les deux nombres ont échangé leurs rôles."},
     {t:cand[1], fb:"Cela soustrait les frais; des frais se paient, donc on les ajoute."},
     {t:cand[2], fb:"Cela facture les frais encore pour chaque unité; les frais se paient une seule fois."}],
    "Le total est les frais uniques plus le tarif par unité fois le nombre : \\("+corr+"\\). La réponse est <b>"+corr+"</b>.",
    {start:start,rate:rate});
}, ["Sépare le montant unique du montant par unité.", "Commence par écrire frais plus (tarif fois nombre)."]);

E("u1-table-missing", 1, ["7.9"], 1, "gen", function(){
  var a=ri(2,6), b=ri(1,9), miss=pick([2,3,4]);
  var ys=[1,2,3,4].map(function(x){return a*x+b;});
  var shown=ys.map(function(y,i){return (i+1)===miss?"?":y;}).join(", ");
  var val=a*miss+b;
  var cand=[a*miss, val+a, (a+1)*miss+b, val+2*a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g2=1; while(ds.length<3){ var z2=val+g2*3; if(!seen[z2]){seen[z2]=1;ds.push(z2);} g2++; }
  var fbFor=function(z){ if(z===a*miss)return "Cela oublie le terme constant de la relation."; if(z===a*(miss+1)+b)return "C'est la valeur pour le x suivant, une rangée trop loin."; return "Cela brise la régularité d'ajouter "+a+" à chaque rangée."; };
  return mcq("Pour la relation \\(y = "+u1Expr(a,b,"x")+"\\), une table de valeurs montre \\(x = 1, 2, 3, 4\\) avec \\(y = "+shown+"\\). Quelle est la valeur manquante ?",
    {t:String(val), fb:"Exact : substitue x = "+miss+" dans la relation."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "Substitue \\(x = "+miss+"\\) : \\[ \\begin{aligned} y &= "+a+" \\times "+miss+" + "+b+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+"</b>.",
    {a:a,b:b,miss:miss});
}, ["Utilise la relation, ou suis la régularité des pas le long de la table.", "Commence par substituer la valeur de x de la rangée manquante dans la relation."]);

E("u1-graph-relation", 1, ["7.10","7.5"], 2, "gen", function(){
  var a=0,b=0,g=0; while(g++<200){ a=ri(1,4); b=ri(1,8); if(a!==b)break; }
  var xmax=pick([3,4,5]);
  var pts=[]; for(var gx=0;gx<=xmax;gx++)pts.push([gx,a*gx+b]);
  var yMax=a*xmax+b+1;
  var corr="y = "+u1Expr(a,b,"x");
  var cand=["y = "+u1Expr(b,a,"x"), "y = "+u1Expr(a,b+1,"x"), "y = "+u1Expr(a+1,b,"x")];
  var q=mcq("Le graphique montre des points discrets tracés à partir d'une table de valeurs pour une relation linéaire. Quelle relation correspond aux points ?",
    {t:corr, fb:"Exact : les points commencent à "+b+" quand x vaut 0 et montent de "+a+" à chaque pas."},
    [{t:cand[0], fb:"Cela commence à "+a+" quand x vaut 0; le graphique commence à "+b+"."},
     {t:cand[1], fb:"Cela commence une unité trop haut; le premier point est à la hauteur "+b+"."},
     {t:cand[2], fb:"Cela monte de "+(a+1)+" à chaque pas; le graphique monte de "+a+"."}],
    "Lis deux caractéristiques du graphique : à \\(x = 0\\), la hauteur est \\("+b+"\\), le terme constant, et chaque pas vers la droite fait monter la hauteur de \\("+a+"\\), le coefficient. La relation est \\("+corr+"\\). La réponse est <b>"+corr+"</b>.",
    {a:a,b:b,xmax:xmax});
  q.figure=u1Plot(pts,xmax,yMax,"x","y");
  return q;
}, ["Lis la hauteur de départ et la taille du pas à partir des points.", "Commence par le point à x = 0; sa hauteur est le terme constant."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Read the start and step off the graph and evaluate beyond the plotted points: the taught graph-extension routine, two reads and one multiply-add. Indicator-wording ceiling.
// LEVELBASIS: u1-graph-conclusion=extend a graphed pattern beyond the plotted points (7.11, 7.10)
E("u1-graph-conclusion", 1, ["7.11","7.10"], 2, "gen", function(){
  var a=ri(1,5), b=ri(1,8), tx=pick([5,6,7]);
  var pts=[0,1,2,3,4].map(function(x){return [x,a*x+b];});
  var yMax=a*4+b+1, val=a*tx+b;
  var cand=[a*tx, val+a, a*tx-b, (a+b)*tx, val-a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&z>0&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g3=1; while(ds.length<3){ var z3=val+g3*2; if(!seen[z3]){seen[z3]=1;ds.push(z3);} g3++; }
  var fbFor=function(z){ if(z===a*tx)return "Cela oublie la valeur de départ de "+b+"."; if(z===val+a)return "Cela va un pas trop loin, à x = "+(tx+1)+"."; return "Cela ne continue pas la montée régulière de "+a+" par pas."; };
  var q=mcq("Des points d'une table de valeurs sont tracés dans un graphique. La régularité du graphique continue de la même façon. Que vaut \\(y\\) quand \\(x = "+tx+"\\) ?",
    {t:String(val), fb:"Exact : pars de "+b+" et ajoute "+a+" un total de "+tx+" fois."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "Le graphique commence à \\("+b+"\\) et monte de \\("+a+"\\) pour chaque pas de \\(x\\). \\[ \\begin{aligned} y &= "+b+" + "+tx+" \\times "+a+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+"</b>.",
    {a:a,b:b,tx:tx});
  q.figure=u1Plot(pts,4,yMax,"x","y");
  return q;
}, ["Décris d'abord la régularité du graphique : où il commence et à quelle vitesse il monte.", "Pars de la hauteur pour x = 0, puis compte les pas de la montée jusqu'à x = 6."]);

E("u1-describe-graph", 1, ["7.12"], 2, "var", varset([
  function(){ var q=mcq("Le graphique montre le coût d'achat de livres à une foire scolaire, y compris des frais de sac de 2 $. Quelle phrase décrit la relation en langage de tous les jours ?",
    {t:"Le coût commence à 2 $ et augmente de 4 $ pour chaque livre.", fb:"Exact : le premier point est à 2, et chaque pas vers la droite ajoute 4."},
    [{t:"Le coût commence à 4 $ et augmente de 2 $ pour chaque livre.", fb:"Cela échange les deux nombres : le graphique commence à 2, pas à 4."},
     {t:"Le coût augmente de 4 $ au total, peu importe le nombre de livres achetés.", fb:"Le coût continue d'augmenter avec chaque livre; 4 est l'augmentation par livre, pas l'augmentation totale."},
     {t:"Chaque livre coûte 2 $ et le sac est gratuit pour chaque achat.", fb:"À un livre, le coût est déjà 6, donc un livre coûte plus que 2."}],
    "Les points sont (0, 2), (1, 6), (2, 10), (3, 14) : un départ de 2 $ avec une augmentation régulière de 4 $ par livre. La réponse est <b>le coût commence à 2 $ et augmente de 4 $ pour chaque livre</b>.", {});
    q.figure=u1Plot([[0,2],[1,6],[2,10],[3,14]],3,16,"livres","coût ($)"); return q; },
  function(){ var q=mcq("Le graphique montre la hauteur d'un plant de haricot sur plusieurs semaines. Quelle phrase décrit la relation en langage de tous les jours ?",
    {t:"Le plant mesurait 5 cm au départ et pousse de 3 cm chaque semaine.", fb:"Exact : la hauteur à la semaine 0 est 5, et chaque semaine ajoute 3."},
    [{t:"Le plant mesurait 3 cm au départ et pousse de 5 cm chaque semaine.", fb:"Cela échange le départ et la croissance : à la semaine 0, la hauteur est 5."},
     {t:"Le plant pousse de 3 cm au total sur toute la période.", fb:"Trois centimètres est la croissance de chaque semaine, pas la croissance totale."},
     {t:"Le plant rapetisse au fil des semaines au lieu de grandir.", fb:"Les points montent de gauche à droite, donc la hauteur augmente."}],
    "Les points sont (0, 5), (1, 8), (2, 11), (3, 14) : une hauteur de départ de 5 cm avec 3 cm de croissance chaque semaine. La réponse est <b>le plant mesurait 5 cm au départ et pousse de 3 cm chaque semaine</b>.", {});
    q.figure=u1Plot([[0,5],[1,8],[2,11],[3,14]],3,16,"semaines","hauteur (cm)"); return q; },
  function(){ var q=mcq("Le graphique montre les économies de Mina quand elle ajoute le même montant chaque semaine. Quelle phrase décrit la relation en langage de tous les jours ?",
    {t:"Mina commence avec 20 $ et ajoute 7 $ chaque semaine.", fb:"Exact : le premier point est à 20, et l'augmentation hebdomadaire est 7."},
    [{t:"Mina commence avec 7 $ et ajoute 20 $ chaque semaine.", fb:"Cela échange le départ et le montant hebdomadaire; le premier point est à 20."},
     {t:"Mina ajoute 7 $ au total sur toutes les semaines.", fb:"Sept dollars sont ajoutés chaque semaine, pas une seule fois au total."},
     {t:"Mina dépense 7 $ chaque semaine à partir de ses 20 $ de départ.", fb:"Les points montent, donc les économies augmentent au lieu de diminuer."}],
    "Les points sont (0, 20), (1, 27), (2, 34), (3, 41) : un départ de 20 $ et une augmentation de 7 $ par semaine. La réponse est <b>Mina commence avec 20 $ et ajoute 7 $ chaque semaine</b>.", {});
    q.figure=u1Plot([[0,20],[1,27],[2,34],[3,41]],3,44,"semaines","économies ($)"); return q; },
  function(){ var q=mcq("Le graphique montre la distance parcourue lors d'une balade à vélo régulière. Quelle phrase décrit la relation en langage de tous les jours ?",
    {t:"Le cycliste parcourt 12 km à chaque heure de la balade.", fb:"Exact : chaque pas d'une heure ajoute 12 km."},
    [{t:"Le cycliste parcourt 12 km au total, peu importe la durée de la balade.", fb:"Douze est la distance par heure; le total continue d'augmenter."},
     {t:"Le cycliste commence la balade à 12 km de la maison.", fb:"Le graphique commence à 0 km; 12 est le taux horaire."},
     {t:"Le cycliste ralentit peu à peu au fil de la balade.", fb:"Les points montent par pas égaux, donc la vitesse est régulière."}],
    "Les points sont (0, 0), (1, 12), (2, 24), (3, 36) : des augmentations égales de 12 km par heure. La réponse est <b>le cycliste parcourt 12 km à chaque heure</b>.", {});
    q.figure=u1Plot([[0,0],[1,12],[2,24],[3,36]],3,40,"heures","distance (km)"); return q; },
  function(){ var q=mcq("Le graphique montre le coût de billets de cinéma. Un groupe veut 5 billets. Quelle phrase utilise le graphique pour résoudre leur problème ?",
    {t:"Chaque billet coûte 9 $, donc 5 billets coûtent 45 $.", fb:"Exact : l'augmentation par billet est 9, et 5 fois 9 font 45."},
    [{t:"Chaque billet coûte 45 $, donc 5 billets coûtent 225 $.", fb:"Quarante-cinq est le coût de 5 billets ensemble, pas d'un seul billet."},
     {t:"Cinq billets coûtent 36 $, le point le plus haut montré.", fb:"Trente-six est le coût à 4 billets; la régularité continue un pas de plus."},
     {t:"Les billets sont gratuits après le quatrième.", fb:"Les points continuent de monter du même pas, donc un cinquième billet coûte encore 9."}],
    "Les points sont (0, 0), (1, 9), (2, 18), (3, 27), (4, 36) : 9 $ par billet, donc 5 billets coûtent \\(5 \\times 9 = 45\\) dollars. La réponse est <b>chaque billet coûte 9 $, donc 5 billets coûtent 45 $</b>.", {});
    q.figure=u1Plot([[0,0],[1,9],[2,18],[3,27],[4,36]],4,40,"billets","coût ($)"); return q; }
]), ["Lis le point de départ et la taille de chaque pas, puis dis-les en mots simples.", "Commence par le point où x vaut 0 : c'est le montant de départ."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Build the an + b relation from three counts, or evaluate it at a far term (French mode census over 60 deals: 23 expression to 37 evaluate): the canonical pattern-relation routine. Indicator-wording ceiling.
// LEVELBASIS: u1-environment-pattern=build or evaluate a pattern relation from three counts (7.4)
E("u1-environment-pattern", 1, ["7.4"], 2, "gen", function(){
  var T=pick([
    {txt:"Des tables carrées sont mises bout à bout en rangée pour une fête de classe. Une table accueille 6 personnes, deux tables accueillent 10 personnes et trois tables accueillent 14 personnes", a:4,b:2,thing:"tables",ask:"places"},
    {txt:"Une rangée de cadres photo est bordée de carreaux. Un cadre utilise 7 carreaux, deux cadres utilisent 10 carreaux et trois cadres utilisent 13 carreaux", a:3,b:4,thing:"cadres",ask:"carreaux"},
    {txt:"Des parcelles de jardin en rangée sont bordées de pierres. Une parcelle utilise 7 pierres, deux parcelles utilisent 12 pierres et trois parcelles utilisent 17 pierres", a:5,b:2,thing:"parcelles",ask:"pierres"},
    {txt:"Des fanions sont suspendus en sections le long d'un mur de gymnase. Une section a 9 fanions, deux sections ont 15 fanions et trois sections ont 21 fanions", a:6,b:3,thing:"sections",ask:"fanions"},
    {txt:"De longues tables sont mises bout à bout en rangée pour une foire de sciences. Une table accueille 6 personnes, deux tables accueillent 8 personnes et trois tables accueillent 10 personnes", a:2,b:4,thing:"tables",ask:"places"},
    {txt:"Une bordure de banderole est construite avec des bandes de carreaux. Une bande utilise 9 carreaux, deux bandes utilisent 12 carreaux et trois bandes utilisent 15 carreaux", a:3,b:6,thing:"bandes",ask:"carreaux"}]);
  if(pick([true,false])){
    var corr=u1Expr(T.a,T.b);
    var cand=[u1Expr(T.a,T.b+T.a), u1Expr(T.b,T.a), u1Expr(T.a,-T.b)];
    return mcq(T.txt+". Quelle expression donne le nombre de "+T.ask+" pour \\(n\\) "+T.thing+" ?",
      {t:corr, fb:"Exact : le nombre augmente de "+T.a+" à chaque fois, et à n = 1, cela donne "+(T.a+T.b)+"."},
      [{t:cand[0], fb:"Cela donne "+(T.a+T.b+T.a)+" à n = 1, mais le premier cas utilise "+(T.a+T.b)+"."},
       {t:cand[1], fb:"Cela échange la croissance et la partie de départ; vérifie à n = 1."},
       {t:cand[2], fb:"Cela soustrait la partie fixe; la partie fixe est ajoutée dans cette régularité."}],
      "Les nombres augmentent de \\("+T.a+"\\) à chaque pas, et le premier nombre est \\("+(T.a+T.b)+" = "+T.a+" + "+T.b+"\\). Donc le nombre pour \\(n\\) "+T.thing+" est \\("+corr+"\\). La réponse est <b>"+corr+"</b>.",
      {mode:"expr",shape:"expr",a:T.a,b:T.b});
  }
  var k=ri(6,14), val=T.a*k+T.b;
  var cand2=[T.a*(k-1)+T.b, T.a*k, T.b*k+T.a, val+T.a];
  var seen={},ds=[]; cand2.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  return mcq(T.txt+". Combien y a-t-il de "+T.ask+" pour "+k+" "+T.thing+" ?",
    {t:String(val), fb:"Exact : la régularité est "+u1Expr(T.a,T.b)+", qui à n = "+k+" donne "+val+"."},
    ds.map(function(z){return {t:String(z), fb:"Cela ne correspond pas à la régularité "+u1Expr(T.a,T.b)+" à n = "+k+"."};}),
    "Les nombres suivent \\("+u1Expr(T.a,T.b)+"\\). \\[ \\begin{aligned} \\text{nombre} &= "+T.a+" \\times "+k+" + "+T.b+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+"</b>.",
    {mode:"value",shape:"value",a:T.a,b:T.b,k:k});
}, ["Transforme les trois premiers cas en relation avant de répondre.", "Commence par trouver de combien le nombre augmente d'un cas au suivant."]);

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
    [0,1,2,3].forEach(function(x){ svg+='<circle cx="'+fmt(ox+x*sx,1)+'" cy="'+fmt(oy-(r.a*x+r.b)*sy,1)+'" r="3.4" fill="'+FIG_ACC+'"/>'; }); /* FMT-GEOM */
  });
  svg+='</svg>';
  var corrIdx=order.indexOf(0);
  var opts=order.map(function(ri2,pi){ if(pi===corrIdx)return null; var r=rels[ri2];
    return {t:"Graphique "+labels[pi], fb:"Le graphique "+labels[pi]+" commence à "+r.b+" et monte de "+r.a+"; la relation commence à "+b+" et monte de "+a+"."}; }).filter(Boolean);
  var q=mcq("Quatre graphiques sont montrés. Quel graphique correspond à la relation \\(y = "+u1Expr(a,b,"x")+"\\) ?",
    {t:"Graphique "+labels[corrIdx], fb:"Exact : il commence à "+b+" quand x vaut 0 et monte de "+a+" à chaque pas."}, opts,
    "La relation commence à \\("+b+"\\) quand \\(x = 0\\) et monte de \\("+a+"\\) par pas. Seul le graphique "+labels[corrIdx]+" fait les deux. La réponse est <b>Graphique "+labels[corrIdx]+"</b>.",
    {a:a,b:b});
  q.figure=svg;
  return q;
}, ["Vérifie d'abord la hauteur de départ, puis la pente.", "Commence par trouver quels graphiques commencent à la bonne hauteur quand x vaut 0."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. 7.2 names representing a given pattern using an equation; as delivered the pattern arrives already expressed, and the only work is setting the given relation equal to the known total, one application of the named move, which the stem itself describes. Level 1 boundary.
// LEVELBASIS: u1-pattern-equation=set a given pattern relation equal to a known total (7.2)
E("u1-pattern-equation", 1, ["7.2"], 1, "gen", function(){
  var d=ri(2,6), c=ri(1,9), k=ri(5,10); if(c===d)c+=2; var V=d*k+c;
  var corr=u1Expr(d,c)+" = "+V;
  var cand=[u1Expr(d,c), u1Expr(c,d)+" = "+V, u1Expr(d,-c)+" = "+V];
  return mcq("Une régularité de carreaux utilise \\(T = "+u1Expr(d,c)+"\\) carreaux pour le numéro de figure \\(n\\). Quelle équation peut être résolue pour trouver quelle figure utilise exactement \\("+V+"\\) carreaux ?",
    {t:corr, fb:"Exact : elle égale la relation de la régularité au nombre cible de carreaux."},
    [{t:cand[0], fb:"Ce n'est qu'une expression; une équation a besoin d'un signe égal et de la valeur cible."},
     {t:cand[1], fb:"Cela échange la taille du pas et la constante de la relation de la régularité."},
     {t:cand[2], fb:"Cela change la constante en soustraction; la régularité ajoute "+c+"."}],
    "Une équation égale la relation au total connu : \\("+corr+"\\), qui peut ensuite être résolue pour \\(n\\) (ici \\(n = "+k+"\\). La réponse est <b>"+corr+"</b>.",
    {d:d,c:c,V:V});
}, ["Une équation a besoin d'un signe égal avec le total connu d'un côté.", "Commence par prendre la relation de la régularité et égale-la à la valeur cible."]);

E("u1-factors-count-cr", 1, ["5.4"], 2, "gen", function(){
  var n=ri(18,96);
  var f=u1Factors(n);
  var pairs=[]; for(var i=0;i<f.length;i++){ if(f[i]<=n/f[i])pairs.push(f[i]+" x "+(n/f[i])); }
  return numq("Combien de facteurs différents \\("+n+"\\) a-t-il ? Énumère les facteurs dans ton travail.", f.length, 0,
    "Parcours les paires de facteurs de \\("+n+"\\) : "+pairs.join(", ")+". Les facteurs sont "+f.join(", ")+", ce qui fait "+f.length+" facteurs au total. La réponse est <b>"+f.length+"</b>.",
    {n:n});
}, ["Utilise les règles de divisibilité pour tester les petits nombres en ordre.", "Commence par 1 et monte, en notant chaque facteur comme une paire."]);

E("u1-evaluate-cr", 1, ["7.8"], 1, "gen", function(){
  var v=pick(["x","n","t"]);
  if(pick([true,false])){
    var a=ri(3,9), b=ri(5,20), x=ri(4,12), val=a*x+b;
    return numq("Évalue \\("+u1Expr(a,b,v)+"\\) quand \\("+v+" = "+x+"\\). Montre ta substitution.", val, 0,
      "\\[ \\begin{aligned} "+u1Expr(a,b,v)+" &= "+a+" \\times "+x+" + "+b+" \\\\ &= "+(a*x)+" + "+b+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+"</b>.",
      {mode:"lin",shape:"lin",a:a,b:b,x:x});
  }
  var s=ri(3,9), c2=ri(2,15), val2=s*s+c2;
  return numq("Évalue \\("+v+"^2 + "+c2+"\\) quand \\("+v+" = "+s+"\\). Montre ta substitution.", val2, 0,
    "\\[ \\begin{aligned} "+v+"^2 + "+c2+" &= "+s+"^2 + "+c2+" \\\\ &= "+(s*s)+" + "+c2+" \\\\ &= "+val2+" \\end{aligned} \\] La réponse est <b>"+val2+"</b>.",
    {mode:"sq",shape:"sq",s:s,c:c2});
}, ["Substitue la valeur d'abord, puis suis la priorité des opérations.", "Commence par réécrire l'expression avec le nombre à la place de la variable."]);

E("u1-table-value-cr", 1, ["7.9","7.7"], 1, "gen", function(){
  var T=pick([
    {txt:"Un centre communautaire loue un gymnase pour des frais fixes plus un tarif horaire. Le coût total est donné par la relation C = ", v:"h", unit:"heures"},
    {txt:"Une école commande des cahiers d'exercices à un prix fixe chacun, plus des frais de livraison. Le coût total est donné par la relation C = ", v:"w", unit:"cahiers d'exercices"},
    {txt:"Une excursion en traversier demande des frais de port plus un tarif par passager. Le coût total est donné par la relation C = ", v:"p", unit:"passagers"}]);
  var rate=ri(3,9), start=ri(8,30), k=ri(8,20), val=rate*k+start;
  return numq(T.txt+"\\("+u1Expr(rate,start,T.v)+"\\) dollars. Construis la valeur de la table : quel est le coût total pour "+k+" "+T.unit+" ? Montre ton travail.", val, 0,
    "\\[ \\begin{aligned} C &= "+rate+" \\times "+k+" + "+start+" \\\\ &= "+(rate*k)+" + "+start+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+" $</b>.",
    {rate:rate,start:start,k:k});
}, ["Substitue le nombre donné dans la relation.", "Commence par remplacer la variable par le nombre d'unités."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Build the relation and evaluate it at the far position: the taught Unit 1 routine in the stem's own order. Indicator-wording ceiling.
// LEVELBASIS: u1-far-term-cr=build a pattern relation and evaluate a far term (7.1, 7.7)
E("u1-far-term-cr", 1, ["7.1","7.7"], 2, "gen", function(){
  var a0=ri(3,12), d=ri(3,8), pos=ri(15,30), val=a0+(pos-1)*d;
  var terms=[a0,a0+d,a0+2*d];
  return numq("Une régularité de nombres commence par \\("+terms.join(", ")+", \\ldots\\) Quelle est la valeur du terme à la position "+pos+" ? Montre comment tu l'obtiens à partir d'une relation pour la régularité.", val, 0,
    "Le pas est \\("+d+"\\), donc le terme à la position \\(n\\) est \\("+u1Expr(d,a0-d)+"\\) . \\[ \\begin{aligned} \\text{terme}_{"+pos+"} &= "+a0+" + ("+pos+" - 1) \\times "+d+" \\\\ &= "+a0+" + "+((pos-1)*d)+" \\\\ &= "+val+" \\end{aligned} \\] La réponse est <b>"+val+"</b>.",
    {a0:a0,d:d,pos:pos});
}, ["Construis une relation pour le terme à la position n au lieu d'énumérer chaque terme.", "Commence par trouver la taille du pas à partir des trois premiers termes."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Set the relation equal to the total and run the two-step solve: the canonical routine for 8.12. Indicator-wording ceiling.
// LEVELBASIS: u1-solve-812-cr=model a total with an equation and solve it (8.12, 7.2)
E("u1-solve-812-cr", 1, ["8.12","7.2"], 2, "gen", function(){
  var T=pick([
    {txt:"Une figure de carreaux dans une régularité croissante", thing:"numéro de figure", v:"n", unit:"carreaux"},
    {txt:"Un laissez-passer de manèges de foire scolaire avec un coût d'inscription plus un coût par manège", thing:"nombre de manèges", v:"r", unit:"dollars"},
    {txt:"Un plan d'épargne qui commence par un montant cadeau et ajoute le même montant chaque semaine vers un objectif", thing:"nombre de semaines", v:"w", unit:"dollars"}]);
  var a=ri(2,9), b=ri(2,15), k=ri(4,15), Tot=a*k+b;
  return numq(T.txt+" : le total est modélisé par \\(T = "+u1Expr(a,b,T.v)+"\\) "+T.unit+". Le total est exactement "+Tot+". Modélise cela par une équation et résous-la : quel est le "+T.thing+" ? Montre tes étapes de résolution.", k, 0,
    "Égale la relation au total et résous : \\[ \\begin{aligned} "+u1Expr(a,b,T.v)+" &= "+Tot+" \\\\ "+a+T.v+" &= "+Tot+" - "+b+" \\\\ "+a+T.v+" &= "+(Tot-b)+" \\\\ "+T.v+" &= "+k+" \\end{aligned} \\] La réponse est <b>"+k+"</b>.",
    {a:a,b:b,k:k});
}, ["Égale la relation au total donné pour former l'équation.", "Commence par soustraire la constante des deux côtés, puis divise par le coefficient."]);

