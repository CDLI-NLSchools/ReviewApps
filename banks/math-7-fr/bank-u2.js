// Math 7 (French) Unit 2 Integers question bank
// Cut verbatim from the standalone bank source
// (math-7-review-fr/bank-src.js, lines 602 to 907).
// CRMARKS: u2-add-cr=3
// CRMARKS: u2-sub-cr=2
// CRMARKS: u2-numberline-cr=3
// CRMARKS: u2-problem-cr=3
// CRMARKS: u2-missing-addend-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u2-add-basic=2
// CRMARKS: u2-add-numberline=2
// CRMARKS: u2-sub-basic=2
// CRMARKS: u2-opposites-zero=2
// CRMARKS: u2-add-context=2
// CRMARKS: u2-sub-numberline=2
// CRMARKS: u2-subtract-negative=2
// CRMARKS: u2-mixed-chain=2
// CRMARKS: u2-error-spot=3
// CRMARKS: u2-problem-two-step=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u2-add-basic=a
// BIMODAL: u2-add-numberline=a
// BIMODAL: u2-sub-basic=a
// BIMODAL: u2-opposites-zero=b
// BIMODAL: u2-add-context=a
// BIMODAL: u2-sub-numberline=a
// BIMODAL: u2-subtract-negative=a
// BIMODAL: u2-mixed-chain=a
// BIMODAL: u2-error-spot=a
// BIMODAL: u2-problem-two-step=a
/* TRANSLATOR NOTES
 * Terms (Grade 7 guide): nombres entiers, droite numérique, carreaux
 * (guide 7N6.1: carreaux algébriques; here the integer tiles of
 * u2-opposites-zero are "carreaux positifs / négatifs").
 * Judgement calls (glossary silent): "sizes" (of integers) = "grandeurs";
 * "zero pair" = "paire nulle"; number-line "jump" = "saut", "ticks" =
 * "graduations"; "landing value" rendered with "arrive à".
 * \text{new balance} became \text{nouveau solde}; \text{final} kept as
 * \text{final} (identical in French).
 * Logic-string matches: the generator checks T.pre.indexOf("diver") and
 * T.pre.indexOf("submarine") test words inside the template strings
 * themselves, so the test words were translated with their templates:
 * indexOf("plongeur") and indexOf("sous-marin"). No other logic changed
 * (Math 9 FR chunkF precedent).
 * Money: literal "$40" etc. became "40 $"; in u2-add-context the account
 * template was rebuilt so each amount precedes its "$" (the "$" moved
 * from pre/mid into mid/post); the payment solution's "$" + ans2 became
 * ans2 + " $".
 * FMT-GEOM lines left (all in helper u2Line, fmt( feeding SVG coordinate
 * or attribute strings; 7 lines): the tick-mark line line, the tick-label
 * text line, the path line, the arrowhead polygon line, the jump-label
 * text line, the start circle line and the end circle line. No other
 * fmt(, fmtF( or .toFixed( occurs in the source, and there are no
 * percent literals or literal decimals in display strings.
 */
/* ===== Unit 2 ===== */
/* Math 7 Unit 2: Integers (addition and subtraction cluster, codes 6.24 to 6.29). Helpers prefixed u2. */
function u2Sg(n){ return n<0?"("+n+")":""+n; }
function u2Distr(ans,cands){
  var seen={},ds=[];
  cands.forEach(function(z){ if(z!==ans&&!seen[z]&&ds.length<3){ seen[z]=1; ds.push(z); } });
  var g=1; while(ds.length<3){ [ans+g,ans-g].forEach(function(z){ if(z!==ans&&!seen[z]&&ds.length<3){ seen[z]=1; ds.push(z); } }); g++; }
  return ds;
}
function u2Line(a,end,label,showEnd){
  var lo=Math.min(a,end,0)-2, hi=Math.max(a,end,0)+2;
  var W=344,H=78,x0=16,x1=328;
  function X(v){ return x0+(v-lo)*(x1-x0)/(hi-lo); }
  var s='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
  s+='<line x1="'+x0+'" y1="54" x2="'+x1+'" y2="54" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="'+x1+',54 '+(x1-7)+',50 '+(x1-7)+',58" fill="'+FIG_INK+'"/>';
  for(var v=lo;v<=hi;v++){ s+='<line x1="'+fmt(X(v),1)+'" y1="50" x2="'+fmt(X(v),1)+'" y2="58" stroke="'+FIG_INK+'" stroke-width="1.4"/>'; /* FMT-GEOM */
    s+='<text x="'+fmt(X(v),1)+'" y="70" font-size="9" fill="'+FIG_INK+'" text-anchor="middle">'+v+'</text>'; } /* FMT-GEOM */
  s+='<path d="M '+fmt(X(a),1)+' 30 L '+fmt(X(end),1)+' 30" stroke="'+FIG_ALT+'" stroke-width="2.2" fill="none"/>'; /* FMT-GEOM */
  var dir=end>=a?1:-1;
  s+='<polygon points="'+fmt(X(end),1)+',30 '+fmt(X(end)-dir*8,1)+',25 '+fmt(X(end)-dir*8,1)+',35" fill="'+FIG_ALT+'"/>'; /* FMT-GEOM */
  s+='<text x="'+fmt((X(a)+X(end))/2,1)+'" y="18" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">'+label+'</text>'; /* FMT-GEOM */
  s+='<circle cx="'+fmt(X(a),1)+'" cy="54" r="4.5" fill="'+FIG_ACC+'"/>'; /* FMT-GEOM */
  if(showEnd)s+='<circle cx="'+fmt(X(end),1)+'" cy="54" r="4.5" fill="none" stroke="'+FIG_ALT+'" stroke-width="2.2"/>'; /* FMT-GEOM */
  return s+'</svg>';
}
function u2SignRuleSol(a,b,op){
  if(op==="+"){
    if(a===0||b===0) return "Ajouter zéro laisse l'autre nombre entier inchangé.";
    if((a>0)===(b>0)) return "Les signes sont les mêmes, alors additionne les grandeurs et garde le signe : \\(|"+a+"| + |"+b+"| = "+(Math.abs(a)+Math.abs(b))+"\\).";
    return "Les signes diffèrent, alors soustrais la plus petite grandeur de la plus grande et garde le signe de la plus grande : \\(|"+a+"| - |"+b+"| = "+Math.abs(Math.abs(a)-Math.abs(b))+"\\).";
  }
  return "Réécris la soustraction comme l'addition de l'opposé : \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(-b)+"\\).";
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u2-add-context
// CONTEXT: u2-problem-two-step
// CONTEXT: u2-problem-cr
// CONTEXT: u2-opposites-zero
E("u2-add-basic", 2, ["6.25"], 1, "gen", function(){
  var a=0,b=0,g=0;
  while(g++<200){ a=ri(-9,9); b=ri(-9,9); if(a!==0&&b!==0)break; }
  var ans=a+b;
  var ds=u2Distr(ans,[a-b, -(a+b), Math.abs(a)+Math.abs(b), -Math.abs(a)-Math.abs(b), Math.abs(Math.abs(a)-Math.abs(b))]);
  var fbFor=function(z){ if(z===a-b)return "Cela soustrait le deuxième nombre entier au lieu de l'additionner."; if(z===-(a+b))return "La grandeur est bonne, mais le signe est faux."; if(z===Math.abs(a)+Math.abs(b))return "Cela additionne les grandeurs et laisse tomber les signes, mais ce sont les signes qui décident du signe du résultat."; return "Cela ne suit pas les règles de signes pour l'addition."; };
  return mcq("Que vaut \\("+a+" + "+u2Sg(b)+"\\) ?",
    {t:String(ans), fb:"Exact : "+((a>0)===(b>0)?"signes identiques, additionne les grandeurs et garde le signe.":"signes différents, soustrais les grandeurs et garde le signe de la plus grande.")},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    u2SignRuleSol(a,b,"+")+" Donc \\("+a+" + "+u2Sg(b)+" = "+ans+"\\). La réponse est <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Regarde d'abord les signes : les signes identiques et les signes différents suivent des règles différentes.", "Commence par comparer les grandeurs des deux nombres entiers."]);

E("u2-add-numberline", 2, ["6.26"], 1, "gen", function(){
  var a=ri(-5,5), b=0,g=0;
  while(g++<100){ b=ri(-5,5); if(b!==0)break; }
  var end=a+b;
  var ds=u2Distr(end,[a-b, end+1, end-1, -end]);
  var q=mcq("La droite numérique montre un saut qui commence à \\("+a+"\\) et qui se déplace de "+Math.abs(b)+" unités vers la "+(b>0?"droite":"gauche")+". À quelle valeur le saut arrive-t-il ?",
    {t:String(end), fb:"Exact : en commençant à "+a+" et en se déplaçant de "+Math.abs(b)+" unités vers la "+(b>0?"droite (ajouter "+b+")":"gauche (ajouter "+b+")")+", on arrive à "+end+"."},
    ds.map(function(z){return {t:String(z), fb:"Compte encore la graduation d'arrivée : le saut commence à "+a+" et couvre "+Math.abs(b)+" unités."};}),
    "Commence à \\("+a+"\\) et compte "+Math.abs(b)+" unités vers la "+(b>0?"droite":"gauche")+" : le saut arrive à \\("+end+"\\), soit \\("+a+" + "+u2Sg(b)+" = "+end+"\\). La réponse est <b>"+end+"</b>.",
    {a:a,b:b});
  q.figure=u2Line(a,end,(b>0?"+":"")+b,true);
  return q;
}, ["La direction du saut te dit le signe de ce qui est ajouté.", "Commence au point marqué et compte les graduations que la flèche couvre."]);

E("u2-sub-basic", 2, ["6.27"], 1, "gen", function(){
  var a=ri(-9,9), b=0,g=0;
  while(g++<100){ b=ri(-9,9); if(b!==0)break; }
  var ans=a-b;
  var ds=u2Distr(ans,[a+b, -(a-b), b-a, ans+2*b]);
  var fbFor=function(z){ if(z===a+b&&b<0)return "Cela laisse tomber le signe moins supplémentaire; soustraire un nombre négatif revient à additionner."; if(z===a+b)return "Cela additionne le deuxième nombre entier au lieu de le soustraire."; if(z===b-a)return "Cela soustrait dans le mauvais ordre."; return "Cela ne correspond pas à réécrire la soustraction comme l'addition de l'opposé."; };
  return mcq("Que vaut \\("+a+" - "+u2Sg(b)+"\\) ?",
    {t:String(ans), fb:"Exact : soustraire revient à additionner l'opposé, donc cela donne "+a+" + "+u2Sg(-b)+"."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    u2SignRuleSol(a,b,"-")+" Alors \\("+a+" + "+u2Sg(-b)+" = "+ans+"\\). La réponse est <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Transforme d'abord la soustraction en addition de l'opposé.", "Commence par changer le signe du nombre soustrait."]);

E("u2-opposites-zero", 2, ["6.24"], 1, "var", varset([
  function(){ return mcq("Quelle paire de nombres entiers a une somme de 0 ?",
    {t:"7 et -7", fb:"Exact : les opposés sont à la même distance de 0 dans des directions opposées, donc ils s'annulent."},
    [{t:"7 et 7", fb:"Cette paire donne 14; les deux nombres entiers ont le même signe."},
     {t:"-7 et -7", fb:"Cette paire donne -14; les deux nombres entiers ont le même signe."},
     {t:"7 et -6", fb:"Cette paire donne 1; les grandeurs diffèrent, donc ils ne s'annulent pas complètement."}],
    "Les nombres entiers opposés ont la même grandeur et des signes opposés, donc leur somme est 0 : \\(7 + (-7) = 0\\). La réponse est <b>7 et -7</b>.", {}); },
  function(){ return mcq("Un modèle avec des carreaux montre 5 carreaux positifs et 5 carreaux négatifs. Quelle est la valeur totale du modèle ?",
    {t:"0", fb:"Exact : chaque carreau positif s'associe à un carreau négatif pour former une paire nulle."},
    [{t:"10", fb:"Cela compte les carreaux mais ignore leurs signes; les paires s'annulent."},
     {t:"-10", fb:"Cela traite chaque carreau comme négatif; la moitié d'entre eux sont positifs."},
     {t:"5", fb:"Cela compte un seul ensemble; l'autre ensemble l'annule."}],
    "Associe chaque carreau positif à un carreau négatif : chaque paire vaut \\(1 + (-1) = 0\\), donc cinq paires donnent 0 au total. La réponse est <b>0</b>.", {}); },
  function(){ return mcq("Pourquoi \\((+6)\\) et \\((-6)\\) donnent-ils une somme de zéro ?",
    {t:"Ils sont à la même distance de 0 dans des directions opposées, donc ils s'annulent l'un l'autre.", fb:"Exact : des grandeurs égales avec des signes opposés donnent une somme de zéro."},
    [{t:"Parce qu'ils sont tous les deux près de 0, et que des nombres près de 0 s'annulent par paires comme celle-ci.", fb:"Six n'est pas particulièrement près de 0; ce qui compte, ce sont les grandeurs égales et les signes opposés."},
     {t:"Parce que l'addition de deux nombres entiers donne toujours 0, quels que soient ces nombres.", fb:"La plupart des paires ne donnent pas 0; seuls les opposés le font."},
     {t:"Parce que le nombre négatif est ignoré dans l'addition et ne compte pas dans le total.", fb:"Le nombre négatif compte entièrement; il annule le nombre positif."}],
    "Sur une droite numérique, \\(+6\\) et \\(-6\\) sont à la même distance de 0, de côtés opposés, donc leur somme est 0. La réponse est <b>ils sont opposés et s'annulent</b>.", {}); },
  function(){ return mcq("Que faut-il ajouter à \\(-8\\) pour obtenir 0 ?",
    {t:"8", fb:"Exact : l'opposé de -8 est 8, et les opposés donnent une somme de zéro."},
    [{t:"-8", fb:"Cela donne -16; cela double le négatif au lieu de l'annuler."},
     {t:"0", fb:"Ajouter 0 laisse la valeur à -8."},
     {t:"16", fb:"Cela va trop loin : -8 plus 16 donne 8, et non 0."}],
    "Le nombre qui annule \\(-8\\) est son opposé, \\(8\\) : \\(-8 + 8 = 0\\). La réponse est <b>8</b>.", {}); },
  function(){ return mcq("Un solde de compte est de -40 $. Un dépôt amène le solde exactement à 0 $. Quel est le montant du dépôt ?",
    {t:"40 $", fb:"Exact : un dépôt de 40 annule le solde de -40."},
    [{t:"0 $", fb:"Un dépôt de 0 laisserait le solde à -40 $."},
     {t:"80 $", fb:"Cela amènerait le solde à +40 $, au-delà de zéro."},
     {t:"-40 $", fb:"Un dépôt négatif rendrait le solde encore plus négatif."}],
    "Le dépôt doit être l'opposé du solde : \\(-40 + 40 = 0\\). La réponse est <b>40 $</b>.", {}); }
]), ["Les opposés ont la même grandeur et des signes opposés.", "Commence par associer chaque valeur positive à une valeur négative correspondante."]);

E("u2-add-context", 2, ["6.25","6.29"], 1, "gen", function(){
  var T=pick([
    {pre:"À l'aube, la température est de ", mid:" degrés. À midi, elle ", ch:["augmente de ","baisse de "], post:" degrés. Quelle est la température à midi ?", unit:" degrés"},
    {pre:"Un plongeur est à ", mid:" m par rapport à la surface (sous la surface est négatif). Le plongeur ", ch:["remonte de ","s'enfonce de "], post:" m. Quelle est la nouvelle position du plongeur, en mètres ?", unit:" m"},
    {pre:"Le pointage d'une équipe est de ", mid:" points. Au jeu suivant, l'équipe ", ch:["gagne ","perd "], post:" points. Quel est le pointage de l'équipe maintenant ?", unit:" points"},
    {pre:"Un solde de compte est de ", mid:" $. Un paiement de ", ch:null, post:" $ est effectué (un paiement diminue le solde). Quel est le nouveau solde, en dollars ?", unit:""}]);
  var a=ri(-18,18), mag=ri(3,16);
  if(T.pre.indexOf("plongeur")>=0&&a>0)a=-a;
  if(T.ch){
    var up=pick([true,false]); var b=up?mag:-mag;
    var ans=a+b;
    var ds=u2Distr(ans,[a-b, -ans, a+ (up?-mag:mag)]);
    return mcq(T.pre+"\\("+a+"\\)"+T.mid+(up?T.ch[0]:T.ch[1])+"\\("+mag+"\\)"+T.post,
      {t:String(ans), fb:"Exact : "+(up?"une augmentation ajoute "+mag:"une baisse ajoute -"+mag)+", ce qui donne "+a+" + "+u2Sg(b)+" = "+ans+"."},
      ds.map(function(z){return {t:String(z), fb:"Cela donne le mauvais signe au changement. Une "+(up?"augmentation est positive":"baisse est négative")+"."};}),
      "Écris le changement comme un nombre entier signé : \\("+a+" + "+u2Sg(b)+" = "+ans+"\\). La réponse est <b>"+ans+T.unit+"</b>.",
      {a:a,b:b});
  }
  var ans2=a-mag;
  var ds2=u2Distr(ans2,[a+mag, -ans2, a]);
  return mcq(T.pre+"\\("+a+"\\)"+T.mid+"\\("+mag+"\\)"+T.post,
    {t:String(ans2), fb:"Exact : un paiement soustrait "+mag+" du solde."},
    ds2.map(function(z){return {t:String(z), fb:"Un paiement diminue le solde, donc le "+mag+" est soustrait, et non additionné."};}),
    "\\[ \\begin{aligned} \\text{nouveau solde} &= "+a+" - "+mag+" \\\\ &= "+ans2+" \\end{aligned} \\] La réponse est <b>"+ans2+" $</b>.",
    {a:a,b:-mag});
}, ["Transforme d'abord des mots comme augmente, baisse, gagne et perd en nombres signés.", "Commence par écrire la valeur de départ et le changement signé comme une addition."]);

E("u2-sub-numberline", 2, ["6.28"], 1, "gen", function(){
  var a=ri(-5,6), b=0,g=0;
  while(g++<100){ b=ri(-5,5); if(b!==0)break; }
  var end=a-b, move=-b;
  var ds=u2Distr(end,[a+b, -end, end+ (move>0?1:-1)]);
  var q=mcq("La droite numérique modélise la soustraction \\("+a+" - "+u2Sg(b)+"\\) comme un saut à partir de \\("+a+"\\). Quel est le résultat de la soustraction ?",
    {t:String(end), fb:"Exact : soustraire "+b+" déplace de "+Math.abs(move)+" unités vers la "+(move>0?"droite":"gauche")+", et on arrive à "+end+"."},
    ds.map(function(z){return {t:String(z), fb:"Fais attention à la direction : soustraire "+b+" revient à additionner "+u2Sg(move)+"."};}),
    "Soustraire revient à additionner l'opposé : \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(move)+" = "+end+"\\). Le saut arrive à \\("+end+"\\). La réponse est <b>"+end+"</b>.",
    {a:a,b:b});
  q.figure=u2Line(a,end,(move>0?"+":"")+move,true);
  return q;
}, ["Un saut de soustraction se déplace de l'opposé du nombre soustrait.", "Commence par réécrire la soustraction comme une addition."]);

E("u2-subtract-negative", 2, ["6.27"], 1, "gen", function(){
  var mode=pick(["subneg","subneg","subpos"]);
  var a=ri(-8,8), b, ans;
  if(mode==="subneg"){ b=-ri(2,9); } else { b=ri(2,9); }
  ans=a-b;
  var ds=u2Distr(ans,[a+b, -(ans), b-a, a-Math.abs(b)]);
  var fbFor=function(z){ if(z===a+b&&mode==="subneg")return "Cela traite le deuxième nombre négatif comme une soustraction ordinaire; soustraire un nombre négatif revient à additionner."; if(z===a+b)return "Cela additionne le nombre au lieu de le soustraire."; if(z===b-a)return "Cela soustrait dans le mauvais ordre."; return "Cela garde la soustraction comme une simple descente; réécris-la comme l'addition de l'opposé."; };
  return mcq("Que vaut \\("+a+" - "+u2Sg(b)+"\\) ?",
    {t:String(ans), fb:"Exact : "+(mode==="subneg"?"les deux signes négatifs se combinent et donnent une addition de "+Math.abs(b)+".":"soustraire "+b+" fait descendre de "+b+".")},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    u2SignRuleSol(a,b,"-")+" Alors \\("+a+" + "+u2Sg(-b)+" = "+ans+"\\). La réponse est <b>"+ans+"</b>.",
    {a:a,b:b,mode:mode,shape:(mode)});
}, ["Deux signes négatifs à la suite changent l'opération : soustraire un nombre négatif revient à additionner.", "Commence par réécrire la soustraction comme l'addition de l'opposé."]);

E("u2-mixed-chain", 2, ["6.29","6.25","6.27"], 1, "gen", function(){
  var a=ri(-9,9), b=ri(-9,9), c=ri(-9,9), g=0;
  while(g++<100&&(b===0||c===0)){ b=ri(-9,9); c=ri(-9,9); }
  var subFirst=pick([true,false]);
  var ans=subFirst?(a-b)+c:(a+b)-c;
  var expr=subFirst?(a+" - "+u2Sg(b)+" + "+u2Sg(c)):(a+" + "+u2Sg(b)+" - "+u2Sg(c));
  var wrong1=subFirst?(a+b)+c:(a-b)-c, wrong2=subFirst?(a-b)-c:(a+b)+c;
  var ds=u2Distr(ans,[wrong1,wrong2,-ans]);
  var stepTxt=subFirst?("D'abord \\("+a+" - "+u2Sg(b)+" = "+(a-b)+"\\), puis additionne \\("+u2Sg(c)+"\\)"):("D'abord \\("+a+" + "+u2Sg(b)+" = "+(a+b)+"\\), puis soustrais \\("+u2Sg(c)+"\\)");
  return mcq("Que vaut \\("+expr+"\\) ?",
    {t:String(ans), fb:"Exact : travaille de gauche à droite et le total est "+ans+"."},
    ds.map(function(z){return {t:String(z), fb:"Cela change un des signes en cours de route. Travaille de gauche à droite, une étape à la fois."};}),
    stepTxt+": le résultat est \\("+ans+"\\). La réponse est <b>"+ans+"</b>.",
    {a:a,b:b,c:c});
}, ["Travaille de gauche à droite, une opération à la fois.", "Commence par faire la première opération et note le total courant."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. The error is described in the stem and never has to be identified; the delivered work is one integer addition or subtraction, a single cued operation. Level 1 boundary and error-framing principle (November 26, 2026).
// LEVELBASIS: u2-error-spot=compute one integer addition or subtraction correctly (6.25, 6.27)
E("u2-error-spot", 2, ["6.25","6.27"], 1, "var", varset([
  function(){ return mcq("Un élève calcule \\((-4) + (-5)\\) et écrit 9, en disant que les grandeurs s'additionnent pour donner 9. Quelle est la bonne réponse ?",
    {t:"-9", fb:"Exact : des signes identiques additionnent les grandeurs et gardent le signe négatif."},
    [{t:"9", fb:"C'est la réponse de l'élève : les grandeurs s'additionnent pour donner 9, mais deux nombres négatifs donnent un total négatif."},
     {t:"-1", fb:"Cela soustrait les grandeurs; avec des signes identiques, les grandeurs s'additionnent."},
     {t:"1", fb:"Cela soustrait les grandeurs et laisse aussi tomber le signe."}],
    "Les deux nombres entiers sont négatifs, alors additionne les grandeurs, \\(4 + 5 = 9\\), et garde le signe négatif : \\(-9\\). La réponse est <b>-9</b>.", {}); },
  function(){ return mcq("Un élève calcule \\(3 - (-6)\\) et écrit -3, en disant que 3 moins 6 donne -3. Quelle est la bonne réponse ?",
    {t:"9", fb:"Exact : soustraire -6 revient à additionner 6."},
    [{t:"-3", fb:"C'est la réponse de l'élève : elle traite le problème comme 3 - 6 et oublie le deuxième signe négatif."},
     {t:"-9", fb:"Cela additionne les grandeurs mais garde un signe négatif; la valeur monte au-dessus de 3."},
     {t:"3", fb:"Cela ignore complètement le -6; il change quand même la valeur."}],
    "Réécris comme l'addition de l'opposé : \\(3 - (-6) = 3 + 6 = 9\\). La réponse est <b>9</b>.", {}); },
  function(){ return mcq("Un élève calcule \\((-7) + 4\\) et écrit -11, en disant que les grandeurs s'additionnent toujours. Quelle est la bonne réponse ?",
    {t:"-3", fb:"Exact : avec des signes différents, on soustrait les grandeurs, 7 - 4 = 3, et on garde le signe du plus grand, qui est négatif."},
    [{t:"-11", fb:"C'est la réponse de l'élève : les grandeurs ne s'additionnent que lorsque les signes sont les mêmes."},
     {t:"3", fb:"La grandeur est bonne, mais le signe est faux; le plus grand nombre entier est -7."},
     {t:"11", fb:"Cela additionne les grandeurs et laisse tomber les deux signes."}],
    "Les signes diffèrent, alors soustrais les grandeurs : \\(7 - 4 = 3\\), et le plus grand nombre entier est négatif, ce qui donne \\(-3\\). La réponse est <b>-3</b>.", {}); },
  function(){ return mcq("Un élève calcule \\((-2) - (-8)\\) et écrit -10, en disant que les grandeurs s'additionnent et restent négatives. Quelle est la bonne réponse ?",
    {t:"6", fb:"Exact : soustraire -8 additionne 8, et -2 + 8 = 6."},
    [{t:"-10", fb:"C'est la réponse de l'élève : elle additionne les grandeurs comme si les deux étapes descendaient."},
     {t:"-6", fb:"Cela garde un signe négatif; après avoir ajouté 8, la valeur passe 0."},
     {t:"10", fb:"Cela additionne les deux grandeurs comme des positifs et ignore le -2 de départ."}],
    "Réécris : \\((-2) - (-8) = -2 + 8 = 6\\). La réponse est <b>6</b>.", {}); },
  function(){ return mcq("Un élève calcule \\(5 + (-9)\\) et écrit 4, en disant que la réponse prend le signe du premier nombre. Quelle est la bonne réponse ?",
    {t:"-4", fb:"Exact : les grandeurs se soustraient pour donner 4, et le signe vient du plus grand nombre entier, -9."},
    [{t:"4", fb:"C'est la réponse de l'élève : le signe suit le nombre entier qui a la plus grande grandeur, soit -9."},
     {t:"-14", fb:"Cela additionne les grandeurs; avec des signes différents, les grandeurs se soustraient."},
     {t:"14", fb:"Cela additionne les grandeurs et laisse tomber les signes."}],
    "Signes différents : soustrais les grandeurs, \\(9 - 5 = 4\\), et garde le signe de la plus grande grandeur, négatif : \\(-4\\). La réponse est <b>-4</b>.", {}); }
]), ["Nomme d'abord l'erreur de l'élève, puis refais le calcul avec les règles de signes.", "Commence par décider si les signes sont identiques ou différents."]);

E("u2-problem-two-step", 2, ["6.29"], 1, "gen", function(){
  var T=pick([
    {pre:"Un sous-marin est à ", unit:" m par rapport à la surface (sous la surface est négatif). Il ", v:["monte de ","plonge de "], mid:" m, puis il ", post:" m. Quelle est sa position finale, en mètres ?"},
    {pre:"La température à l'heure du souper est de ", unit:" degrés. Pendant la nuit, elle ", v:["augmente de ","baisse de "], mid:" degrés, puis le matin elle ", post:" degrés. Quelle est la température le matin, en degrés ?"},
    {pre:"La position d'un randonneur est de ", unit:" m par rapport au point de départ du sentier (sous ce point est négatif). Elle ", v:["monte de ","descend de "], mid:" m, puis elle ", post:" m. Quelle est la position finale, en mètres ?"}]);
  var s=ri(-20,20), up1=pick([true,false]), up2=pick([true,false]);
  if(T.pre.indexOf("sous-marin")>=0&&s>0)s=-s;
  var m1=ri(3,14), m2=ri(3,14);
  var ch1=up1?m1:-m1, ch2=up2?m2:-m2;
  var ans=s+ch1+ch2;
  var ds=u2Distr(ans,[s+ch1, s-ch1+ch2, s+ch1-ch2, -ans]);
  var verb=function(up,arr){ return up?arr[0]:arr[1]; };
  return mcq(T.pre+"\\("+s+"\\)"+T.unit+verb(up1,T.v)+"\\("+m1+"\\)"+T.mid+verb(up2,T.v)+"\\("+m2+"\\)"+T.post,
    {t:String(ans), fb:"Exact : les deux changements signés sont "+u2Sg(ch1)+" et "+u2Sg(ch2)+"."},
    ds.map(function(z){return {t:String(z), fb:"Cela traite mal un des deux changements. Donne un signe à chaque changement et additionne les deux au départ."};}),
    "\\[ \\begin{aligned} \\text{final} &= "+s+" + "+u2Sg(ch1)+" + "+u2Sg(ch2)+" \\\\ &= "+(s+ch1)+" + "+u2Sg(ch2)+" \\\\ &= "+ans+" \\end{aligned} \\] La réponse est <b>"+ans+"</b>.",
    {s:s,ch1:ch1,ch2:ch2});
}, ["Donne un signe à chaque changement, puis additionne-les à la valeur de départ, dans l'ordre.", "Commence par écrire le premier changement comme un nombre signé."]);

E("u2-add-cr", 2, ["6.25"], 1, "gen", function(){
  var a=0,b=0,g=0;
  while(g++<200){ a=ri(-28,28); b=ri(-28,28); if(a!==0&&b!==0&&(a>0)!==(b>0))break; }
  var ans=a+b;
  return numq("Calcule \\("+a+" + "+u2Sg(b)+"\\) et montre la règle de signe que tu as utilisée.", ans, 0,
    "Les signes diffèrent, alors soustrais la plus petite grandeur de la plus grande et garde le signe de la plus grande : \\(|"+a+"| - |"+b+"| = "+Math.abs(Math.abs(a)-Math.abs(b))+"\\), avec le signe de \\("+(Math.abs(a)>Math.abs(b)?a:b)+"\\). \\[ \\begin{aligned} "+a+" + "+u2Sg(b)+" &= "+ans+" \\end{aligned} \\] La réponse est <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Décide du signe de la réponse avant d'en calculer la grandeur.", "Commence par comparer les grandeurs des deux nombres entiers."]);

E("u2-sub-cr", 2, ["6.27"], 1, "gen", function(){
  var a=ri(-24,24), b=0,g=0;
  while(g++<100){ b=ri(-24,24); if(b!==0)break; }
  var ans=a-b;
  return numq("Calcule \\("+a+" - "+u2Sg(b)+"\\) et montre l'étape de réécriture que tu as utilisée.", ans, 0,
    "\\[ \\begin{aligned} "+a+" - "+u2Sg(b)+" &= "+a+" + "+u2Sg(-b)+" \\\\ &= "+ans+" \\end{aligned} \\] La réponse est <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Réécris la soustraction comme l'addition de l'opposé, puis utilise les règles de l'addition.", "Commence par changer le signe du nombre soustrait."]);

E("u2-numberline-cr", 2, ["6.26","6.28"], 1, "gen", function(){
  var a=ri(-6,6), isSub=pick([true,false]), b=0,g=0;
  while(g++<100){ b=ri(-6,6); if(b!==0)break; }
  var end=isSub?a-b:a+b, move=isSub?-b:b;
  var q=numq("La droite numérique montre un saut qui commence à \\("+a+"\\). Le saut modélise "+(isSub?("la soustraction \\("+a+" - "+u2Sg(b)+"\\)"):("l'addition \\("+a+" + "+u2Sg(b)+"\\)"))+". À quelle valeur le saut arrive-t-il ? Compte les graduations dans ton travail.", end, 0,
    (isSub?("Soustraire revient à additionner l'opposé : \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(move)+"\\). "):"")+"En commençant à \\("+a+"\\) et en se déplaçant de "+Math.abs(move)+" unités vers la "+(move>0?"droite":"gauche")+", on arrive à \\("+end+"\\). La réponse est <b>"+end+"</b>.",
    {a:a,b:b,isSub:isSub,shape:isSub?"subtraction":"addition"});
  q.figure=u2Line(a,end,(move>0?"+":"")+move,false);
  return q;
}, ["La direction et la longueur de la flèche donnent le déplacement signé.", "Commence au point marqué et compte les graduations dans la direction de la flèche."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Three integer gains and losses applied in the order given: multi-step execution of the taught routine. Length of chain is not demand. Indicator-wording ceiling.
// LEVELBASIS: u2-problem-cr=apply a chain of integer gains and losses in order (6.29)
E("u2-problem-cr", 2, ["6.29"], 2, "gen", function(){
  var T=pick([
    {pre:"Une station météo enregistre une température de ", u:" degrés à 18 h. Pendant la nuit, la température baisse de ", mid:" degrés, puis elle augmente de ", post:" degrés avant le matin, puis elle baisse de ", post2:" degrés de plus avant midi. Quelle est la température à midi, en degrés ?"},
    {pre:"Un submersible est à ", u:" m par rapport à la surface (sous la surface est négatif). Il plonge de ", mid:" m, puis monte de ", post:" m, puis plonge de ", post2:" m de plus. Quelle est sa position finale, en mètres ?"},
    {pre:"Un personnage de jeu a un pointage de ", u:" points. Le personnage perd ", mid:" points, puis gagne ", post:" points, puis perd ", post2:" points. Quel est le pointage final ?"}]);
  var s=ri(-15,25), f1=ri(3,12), r=ri(3,12), f2=ri(2,10);
  var ans=s-f1+r-f2;
  return numq(T.pre+"\\("+s+"\\)"+T.u+"\\("+f1+"\\)"+T.mid+"\\("+r+"\\)"+T.post+"\\("+f2+"\\)"+T.post2, ans, 0,
    "\\[ \\begin{aligned} \\text{final} &= "+s+" - "+f1+" + "+r+" - "+f2+" \\\\ &= "+(s-f1)+" + "+r+" - "+f2+" \\\\ &= "+(s-f1+r)+" - "+f2+" \\\\ &= "+ans+" \\end{aligned} \\] La réponse est <b>"+ans+"</b>.",
    {s:s,f1:f1,r:r,f2:f2});
}, ["Donne un signe à chaque changement et garde un total courant.", "Commence par écrire le premier changement comme un nombre signé ajouté au départ."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The standard total-minus-known form, settled by one taught inverse move (named in the stem) and one signed subtraction: the Mathematics 9 missing-addend disposition. Level 2 boundary.
// LEVELBASIS: u2-missing-addend-cr=find a missing addend using the opposite (6.25, 6.24)
E("u2-missing-addend-cr", 2, ["6.25","6.24"], 2, "gen", function(){
  var a=0,b=ri(-15,15),g=0;
  while(g++<100){ a=ri(-15,15); if(a!==0)break; }
  var ans=b-a;
  return numq("Trouve le nombre entier manquant : \\(\\square + "+u2Sg(a)+" = "+b+"\\). Montre comment l'opposé de "+u2Sg(a)+" t'aide.", ans, 0,
    "Additionne l'opposé de \\("+a+"\\) des deux côtés, pour que la case reste seule : \\[ \\begin{aligned} \\square &= "+b+" - "+u2Sg(a)+" \\\\ &= "+b+" + "+u2Sg(-a)+" \\\\ &= "+ans+" \\end{aligned} \\] Vérification : \\("+ans+" + "+u2Sg(a)+" = "+b+"\\). La réponse est <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Annule l'addition en ajoutant l'opposé des deux côtés.", "Commence par te demander ce qui annule le terme connu."]);

