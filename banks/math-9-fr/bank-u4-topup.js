// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u4-tiles-figure-expr=2
// CRMARKS: u4-tiles-figure-build=2
// CRMARKS: u4-match-equivalent=3
// CRMARKS: u4-mult-monomial-area=3
// CRMARKS: u4-divide-missing-term=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u4-tiles-figure-expr=b
// BIMODAL: u4-tiles-figure-build=a
// BIMODAL: u4-match-equivalent=b
// BIMODAL: u4-mult-monomial-area=b
// BIMODAL: u4-divide-missing-term=b
// Math 9 (French) Unit 4 top-up question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 2472 to 2700).
/* Top-up tranche (November 7, 2026): Unit 4 additions from tranche1/unit4-topup.js */
function u4tTiles(a,b,c){
  var groups=[];
  if(a!==0)groups.push({n:a,kind:0,w:34,h:34,lab:(a<0?"-":"")+"x²",fs:11});
  if(b!==0)groups.push({n:b,kind:1,w:34,h:12,lab:(b<0?"-":"")+"x",fs:9});
  if(c!==0)groups.push({n:c,kind:2,w:12,h:12,lab:(c<0?"-":"")+"1",fs:8});
  if(!groups.length)groups.push({n:1,kind:2,w:12,h:12,lab:"0",fs:8});
  var pad=10,gapX=4,gapY=8,maxRow=0,totH=0,i,j;
  for(i=0;i<groups.length;i++){var rw=Math.abs(groups[i].n)*groups[i].w+(Math.abs(groups[i].n)-1)*gapX;if(rw>maxRow)maxRow=rw;totH+=groups[i].h;if(i>0)totH+=gapY;}
  var W=maxRow+2*pad;if(W<90)W=90;
  var H=totH+2*pad;
  var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Modèle de tuiles algébriques">';
  s+='<rect x="1" y="1" width="'+(W-2)+'" height="'+(H-2)+'" fill="#ffffff" stroke="'+FIG_INK+'" stroke-width="1"/>';
  var y=pad;
  for(i=0;i<groups.length;i++){
    var g=groups[i],x=pad,count=Math.abs(g.n);
    for(j=0;j<count;j++){
      var pos=g.n>0;
      var fill=pos?(g.kind===1?FIG_ACC:FIG_SHADE):"#ffffff";
      var tf=(pos&&g.kind===1)?"#ffffff":FIG_INK;
      s+='<rect x="'+x+'" y="'+y+'" width="'+g.w+'" height="'+g.h+'" fill="'+fill+'" stroke="'+FIG_INK+'" stroke-width="1.5"/>';
      s+='<text x="'+fmt(x+g.w/2,1)+'" y="'+fmt(y+g.h/2,1)+'" font-size="'+g.fs+'" fill="'+tf+'" text-anchor="middle" dominant-baseline="central">'+g.lab+'</text>'; /* FMT-GEOM */
      x+=g.w+gapX;
    }
    y+=g.h+gapY;
  }
  return s+'</svg>';
}
function u4tArea(m,p,c){
  var monoLab=fmtD(m)+"x";
  var part1=p===1?"x":fmtD(p)+"x";
  var part2=fmtD(c);
  var W=300,H=146,rx=56,ry=34,rw=216,rh=76,sw=128,sx=rx+sw;
  var totalLab="("+part1+(c<0?" - "+fmtD(Math.abs(c)):" + "+part2)+")";
  var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Rectangle divisé en deux régions, modèle d’aire">';
  s+='<rect x="'+rx+'" y="'+ry+'" width="'+sw+'" height="'+rh+'" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="'+sx+'" y="'+ry+'" width="'+(rw-sw)+'" height="'+rh+'" fill="#ffffff" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="'+sx+'" y1="'+ry+'" x2="'+sx+'" y2="'+(ry+rh)+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<text x="30" y="'+fmt(ry+rh/2,1)+'" font-size="13" fill="'+FIG_INK+'" text-anchor="middle" dominant-baseline="central">'+monoLab+'</text>'; /* FMT-GEOM */
  s+='<text x="'+fmt(rx+sw/2,1)+'" y="'+(ry+16)+'" font-size="13" fill="'+FIG_INK+'" text-anchor="middle" dominant-baseline="central">'+part1+'</text>'; /* FMT-GEOM */
  s+='<text x="'+fmt(sx+(rw-sw)/2,1)+'" y="'+(ry+16)+'" font-size="13" fill="'+FIG_INK+'" text-anchor="middle" dominant-baseline="central">'+part2+'</text>'; /* FMT-GEOM */
  s+='<text x="'+fmt(rx+rw/2,1)+'" y="'+(ry+rh+22)+'" font-size="13" fill="'+FIG_INK+'" text-anchor="middle" dominant-baseline="central">'+totalLab+'</text>'; /* FMT-GEOM */
  return s+'</svg>';
}

E("u4-tiles-figure-expr", 4, ["8.16"], 1, "gen", function(){
  for(var att=0;att<300;att++){
    var a=ri(-3,3),b=ri(-5,5),c=ri(-5,5);
    var nz=(a!==0?1:0)+(b!==0?1:0)+(c!==0?1:0);
    if(nz<2)continue;
    var hasPos=(a>0||b>0||c>0),hasNeg=(a<0||b<0||c<0);
    if(!hasPos||!hasNeg)continue;
    var corr=u4m(a,b,c);
    var aOff=a===0?1:(a>0?a+1:a-1),cOff=c===0?-1:(c>0?c+1:c-1);
    var cands=[
      {t:u4m(a,-b,c),fb:"Les tuiles x ont le signe opposé dans le modèle."},
      {t:u4m(a,b,-c),fb:"Les tuiles unité ont le signe opposé dans le modèle."},
      {t:u4m(-a,b,c),fb:"Les tuiles x au carré ont le signe opposé dans le modèle."},
      {t:u4m(b,a,c),fb:"Cela échange le nombre de tuiles x au carré avec le nombre de tuiles x."},
      {t:u4m(aOff,b,c),fb:"Cela compte mal les tuiles x au carré dans le modèle."},
      {t:u4m(a,b,cOff),fb:"Cela compte mal les tuiles unité dans le modèle."}
    ];
    var ds=u4pick3(corr,cands);
    if(ds.length<3)continue;
    var sol="Compte chaque sorte de tuile dans l'image, en gardant son signe : \\[ \\begin{aligned} x^{2} \\text{ tuiles} &= "+fmtD(a)+" \\\\ x \\text{ tuiles} &= "+fmtD(b)+" \\\\ \\text{tuiles unité} &= "+fmtD(c)+" \\end{aligned} \\] Donc le modèle montre <b>"+corr+"</b>.";
    var q=mcq("Dans le modèle de tuiles du diagramme, un grand carré est une tuile \\(x^{2}\\), un rectangle long et mince est une tuile \\(x\\) et un petit carré est une tuile unité. Les tuiles positives sont remplies et les tuiles négatives sont seulement contourées, avec un signe moins sur chacune. Quelle expression le modèle montre-t-il ?",{t:corr,fb:"Exact : chaque nombre de tuiles dans l'image devient le terme correspondant."},ds,sol,{mode:"tiles-fig-expr",a:a,b:b,c:c});
    q.figure=u4tTiles(a,b,c);
    return q;
  }
  var qf=mcq("Dans le modèle de tuiles du diagramme, un grand carré est une tuile \\(x^{2}\\), un rectangle long et mince est une tuile \\(x\\) et un petit carré est une tuile unité. Les tuiles positives sont remplies et les tuiles négatives sont seulement contourées, avec un signe moins sur chacune. Quelle expression le modèle montre-t-il ?",{t:u4m(2,-3,1),fb:"Exact : chaque nombre de tuiles dans l'image devient le terme correspondant."},[{t:u4m(2,3,1),fb:"Les tuiles x ont le signe opposé dans le modèle."},{t:u4m(2,-3,-1),fb:"Les tuiles unité ont le signe opposé dans le modèle."},{t:u4m(-3,2,1),fb:"Cela échange le nombre de tuiles x au carré avec le nombre de tuiles x."}],"Compter les tuiles avec leurs signes donne <b>"+u4m(2,-3,1)+"</b>.",{mode:"tiles-fig-expr",a:2,b:-3,c:1});
  qf.figure=u4tTiles(2,-3,1);
  return qf;
}, ["Lis l'image tuile par tuile : compte chaque sorte et garde le signe montré sur les tuiles.", "Compte d'abord les grands carrés : ce nombre, avec son signe, est le coefficient de x au carré."]);

E("u4-tiles-figure-build", 4, ["8.15"], 1, "gen", function(){
  function kindName(k){return k===0?"x au carré":(k===1?"x":"unité");}
  function kindTex(k){return k===0?"x^{2}":(k===1?"x":"\\text{unité}");}
  function tileWord(n){return n===1?"tuile":"tuiles";}
  function makeAction(verb,count,sign,k){var vFr=verb==="Add"?"Ajoute":"Retire";var sFr=sign==="positive"?(count===1?"positive":"positives"):(count===1?"négative":"négatives");return vFr+" "+fmtD(count)+" "+tileWord(count)+" "+kindName(k)+" "+sFr;}
  for(var att=0;att<300;att++){
    var prime=[ri(-3,3),ri(-5,5),ri(-5,5)];
    var nzP=(prime[0]!==0?1:0)+(prime[1]!==0?1:0)+(prime[2]!==0?1:0);
    if(nzP<2)continue;
    var k=ri(0,2),delta=pick([-2,-1,1,2]);
    var from=prime[k],to=from+delta;
    var lim=k===0?3:5;
    if(Math.abs(to)>lim)continue;
    if(!(from===0||to===0||(from>0)===(to>0)))continue;
    var target=prime.slice();target[k]=to;
    var nzT=(target[0]!==0?1:0)+(target[1]!==0?1:0)+(target[2]!==0?1:0);
    if(nzT<2)continue;
    var verb,sign;
    if(delta>0&&from>=0){verb="Add";sign="positive";}
    else if(delta>0){verb="Remove";sign="negative";}
    else if(to>=0){verb="Remove";sign="positive";}
    else{verb="Add";sign="negative";}
    var count=Math.abs(delta);
    var corr=makeAction(verb,count,sign,k);
    var otherKind=k===0?1:(k===1?2:0);
    var cands=[
      {t:makeAction(verb==="Add"?"Remove":"Add",count,sign,k),fb:"Cela déplace le compte des tuiles "+kindName(k)+" dans le mauvais sens ; compare les deux coefficients."},
      {t:makeAction(verb,count,sign==="positive"?"negative":"positive",k),fb:"Cela utilise des tuiles du mauvais signe ; le changement requis garde le signe montré par les coefficients."},
      {t:makeAction(verb,count+1,sign,k),fb:"Cela change la bonne sorte de tuile, mais pas du bon montant ; les coefficients diffèrent de "+fmtD(count)+"."},
      {t:makeAction(verb,count,sign,otherKind),fb:"Cela change les tuiles "+kindName(otherKind)+" ; seul le coefficient des tuiles "+kindName(k)+" change."}
    ];
    var ds=u4pick3(corr,cands);
    if(ds.length<3)continue;
    var sol="Compare les coefficients des tuiles "+kindName(k)+" : \\[ \\begin{aligned} "+kindTex(k)+" \\text{ dans le modèle} &= "+fmtD(from)+" \\\\ "+kindTex(k)+" \\text{ requis} &= "+fmtD(to)+" \\end{aligned} \\] Les autres coefficients correspondent déjà, donc le changement est : <b>"+corr+"</b>.";
    var q=mcq("Le diagramme montre un modèle de tuiles algébriques de "+u4m(prime[0],prime[1],prime[2])+". Que faut-il faire pour changer ce modèle en un modèle de "+u4m(target[0],target[1],target[2])+" ? Dans le modèle, un grand carré est une tuile \\(x^{2}\\), un rectangle long et mince est une tuile \\(x\\) et un petit carré est une tuile unité ; les tuiles positives sont remplies et les tuiles négatives sont seulement contourées, avec un signe moins sur chacune.",{t:corr,fb:"Exact : un seul coefficient change, par exactement cette modification."},ds,sol,{mode:"tiles-fig-build",a:prime[0],b:prime[1],c:prime[2],ta:target[0],tb:target[1],tc:target[2],k:k});
    q.figure=u4tTiles(prime[0],prime[1],prime[2]);
    return q;
  }
  var qf=mcq("Le diagramme montre un modèle de tuiles algébriques de "+u4m(1,1,2)+". Que faut-il faire pour changer ce modèle en un modèle de "+u4m(1,3,2)+" ? Dans le modèle, un grand carré est une tuile \\(x^{2}\\), un rectangle long et mince est une tuile \\(x\\) et un petit carré est une tuile unité ; les tuiles positives sont remplies et les tuiles négatives sont seulement contourées, avec un signe moins sur chacune.",{t:"Ajoute 2 tuiles x positives",fb:"Exact : un seul coefficient change, par exactement cette modification."},[{t:"Retire 2 tuiles x positives",fb:"Cela déplace le nombre de tuiles x dans le mauvais sens."},{t:"Ajoute 2 tuiles x négatives",fb:"Cela utilise des tuiles du mauvais signe."},{t:"Ajoute 2 tuiles unité positives",fb:"Cela change les tuiles unité ; seul le coefficient de x change."}],"Le coefficient de x passe de 1 à 3, donc le changement est : <b>Ajoute 2 tuiles x positives</b>.",{mode:"tiles-fig-build",a:1,b:1,c:2,ta:1,tb:3,tc:2,k:1});
  qf.figure=u4tTiles(1,1,2);
  return qf;
}, ["Compare l'expression du modèle avec l'expression cible, un coefficient à la fois, et trouve celui qui diffère.", "Compare d'abord les coefficients de x au carré, puis les coefficients de x, puis les constantes, jusqu'à trouver la seule différence."]);

E("u4-match-equivalent", 4, ["8.4"], 2, "gen", function(){
  for(var att=0;att<300;att++){
    var a=u4nz(-4,4),b=u4nz(-5,5),c=u4nz(-6,6);
    var feas=[];
    if(Math.abs(a)>=2)feas.push(0);
    if(Math.abs(b)>=2)feas.push(1);
    if(Math.abs(c)>=2)feas.push(2);
    if(!feas.length)continue;
    var sk=pick(feas);
    var corrPlain,splitNote;
    if(sk===0){var a1=a>0?1:-1,a2=a-a1;corrPlain=u4expr([[a1,"x^{2}"],[b,"x"],[a2,"x^{2}"],[c,""]]);splitNote=u4expr([[a1,""],[a2,""]])+"="+fmtD(a);}
    else if(sk===1){var b1=b>0?1:-1,b2=b-b1;corrPlain=u4expr([[a,"x^{2}"],[b1,"x"],[c,""],[b2,"x"]]);splitNote=u4expr([[b1,""],[b2,""]])+"="+fmtD(b);}
    else{var c1=c>0?1:-1,c2=c-c1;corrPlain=u4expr([[a,"x^{2}"],[c1,""],[b,"x"],[c2,""]]);splitNote=u4expr([[c1,""],[c2,""]])+"="+fmtD(c);}
    var corr="\\("+corrPlain+"\\)";
    var orders=[[[c,""],[a,"x^{2}"],[b,"x"]],[[b,"x"],[c,""],[a,"x^{2}"]],[[c,""],[b,"x"],[a,"x^{2}"]]];
    var targetPlain=u4expr(pick(orders));
    var aOff=a>0?a+1:a-1;
    var cands=[
      {t:u4m(a,-b,c),fb:"Le coefficient de x a le mauvais signe ; les formes équivalentes gardent chaque coefficient."},
      {t:u4m(aOff,b,c),fb:"Le coefficient de x au carré est décalé de un ; les formes équivalentes gardent chaque coefficient."},
      {t:u4m(a,b,-c),fb:"La constante a le mauvais signe ; les formes équivalentes gardent chaque coefficient."},
      {t:u4m(a+b,0,c),fb:"Cela met le coefficient de x dans le terme en x au carré, mais ce sont des termes non semblables."}
    ];
    var ds=u4pick3(corr,cands);
    if(ds.length<3)continue;
    var sol="Écris la cible dans l'ordre habituel, et combine la partie divisée de la forme correspondante (\\("+splitNote+"\\)) : \\[ \\begin{aligned} \\text{cible} &= "+u4p(a,b,c)+" \\\\ \\text{forme correspondante} &= "+corrPlain+" \\\\ &= "+u4p(a,b,c)+" \\end{aligned} \\] Les deux donnent le même polynôme, donc la correspondance est <b>"+corr+"</b>.";
    return mcq("Quelle expression est équivalente à \\("+targetPlain+"\\) ? Les expressions équivalentes ont la même valeur pour chaque valeur de \\(x\\).",{t:corr,fb:"Exact : ses termes divisés se combinent pour redonner exactement les coefficients cibles."},ds,sol,{mode:"match-equiv",a:a,b:b,c:c,sk:sk});
  }
  return mcq("Quelle expression est équivalente à \\(5+3x^{2}-2x\\) ? Les expressions équivalentes ont la même valeur pour chaque valeur de \\(x\\).",{t:"\\(x^{2}+2x^{2}-2x+5\\)",fb:"Exact : ses termes divisés se combinent pour redonner exactement les coefficients cibles."},[{t:u4m(3,2,5),fb:"Le coefficient de x a le mauvais signe."},{t:u4m(4,-2,5),fb:"Le coefficient de x au carré est décalé de un."},{t:u4m(3,-2,-5),fb:"La constante a le mauvais signe."}],"Combiner la partie divisée en x au carré, 1 plus 2, donne la cible, donc la correspondance est <b>\\(x^{2}+2x^{2}-2x+5\\)</b>.",{mode:"match-equiv",a:3,b:-2,c:5,sk:0});
}, ["Compare les coefficients sorte par sorte : les formes équivalentes ont le même coefficient de x au carré, le même coefficient de x et la même constante.", "Réécris d'abord la cible avec le terme en x au carré en premier, puis vérifie quel choix se combine pour donner ces trois mêmes nombres."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.8 names modelling multiplication of a polynomial by a monomial pictorially and recording the process symbolically; the deal is that named performance.
// LEVELBASIS: u4-mult-monomial-area=area model for a monomial times a binomial, recorded symbolically (8.8)
E("u4-mult-monomial-area", 4, ["8.8"], 2, "gen", function(){
  for(var att=0;att<300;att++){
    var m=ri(2,4),p=ri(1,5),c=u4nz(-6,6);
    var mp=m*p,mc=m*c;
    var corr=u4m(mp,mc,0);
    var cands=[
      {t:u4m(mp,0,mc),fb:"Cela écrit le produit de la deuxième région comme une constante ; multiplier par un monôme avec x donne un terme en x."},
      {t:u4m(mp,m+c,0),fb:"La partie constante a été additionnée au coefficient du monôme au lieu d'être multipliée par le monôme au complet."},
      {t:u4m(mp,-mc,0),fb:"Le produit de la deuxième région a le mauvais signe ; vérifie le signe de la partie constante."},
      {t:u4m(mp,c,0),fb:"Cela compte seulement la première région et laisse la deuxième partie non multipliée par le monôme."}
    ];
    var ds=u4pick3(corr,cands);
    if(ds.length<3)continue;
    var mono=u4expr([[m,"x"]]),other=u4p(0,p,c);
    var sol="Multiplie le monôme par chaque partie de l'autre côté et additionne les aires des deux régions : \\[ \\begin{aligned} A &= ("+mono+")("+other+") \\\\ &= ("+mono+")("+u4expr([[p,"x"]])+") + ("+mono+")("+fmtD(c)+") \\\\ &= "+u4p(mp,mc,0)+" \\end{aligned} \\] Donc l'aire de la surface est <b>"+corr+"</b>.";
    var q=mcq("Le diagramme montre un rectangle divisé en deux régions. Sa hauteur est \\("+mono+"\\), et les deux parties de son côté du haut sont \\("+u4expr([[p,"x"]])+"\\) et \\("+fmtD(c)+"\\). L'aire d'un rectangle est sa hauteur fois sa largeur. Quelle est l'aire de la surface du rectangle comme polynôme simplifié ?",{t:corr,fb:"Exact : le monôme multiplie les deux parties, et les aires des régions s'additionnent."},ds,sol,{mode:"area-mono",m:m,p:p,c:c});
    q.figure=u4tArea(m,p,c);
    return q;
  }
  var qf=mcq("Le diagramme montre un rectangle divisé en deux régions. Sa hauteur est \\(3x\\), et les deux parties de son côté du haut sont \\(2x\\) et \\(5\\). L'aire d'un rectangle est sa hauteur fois sa largeur. Quelle est l'aire de la surface du rectangle comme polynôme simplifié ?",{t:u4m(6,15,0),fb:"Exact : le monôme multiplie les deux parties, et les aires des régions s'additionnent."},[{t:u4m(6,0,15),fb:"Cela écrit le produit de la deuxième région comme une constante."},{t:u4m(6,8,0),fb:"La partie constante a été additionnée au lieu d'être multipliée."},{t:u4m(6,-15,0),fb:"Le produit de la deuxième région a le mauvais signe."}],"Multiplier par les deux parties donne <b>"+u4m(6,15,0)+"</b>.",{mode:"area-mono",m:3,p:2,c:5});
  qf.figure=u4tArea(3,2,5);
  return qf;
}, ["Multiplie le monôme par chaque partie du côté divisé, puis additionne les aires des deux régions.", "Trouve d'abord l'aire de la région de gauche : multiplie la hauteur par la première partie du côté du haut."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.9 names the forward division; the missing-term form is the indicator's standard problem form and one taught inverse multiplication settles it (reverse-construction qualification).
// LEVELBASIS: u4-divide-missing-term=find a missing dividend term by multiplying the paired quotient term by the divisor (8.9)
E("u4-divide-missing-term", 4, ["8.9"], 2, "gen", function(){
  for(var att=0;att<300;att++){
    var m=pick([-4,-3,-2,2,3,4]),p=u4nz(-5,5),qq=u4nz(-5,5);
    var B=m*qq,mp=m*p;
    var corrPlain=u4expr([[mp,"x^{3}"]]);
    var corr="\\("+corrPlain+"\\)";
    var cands=[
      {t:"\\("+u4expr([[p,"x^{2}"]])+"\\)",fb:"C'est le terme du quotient lui-même ; il doit encore être multiplié par le diviseur."},
      {t:"\\("+u4expr([[p,"x^{3}"]])+"\\)",fb:"La puissance est bonne, mais le coefficient du diviseur n'a pas été appliqué."},
      {t:"\\("+u4expr([[mp,"x^{2}"]])+"\\)",fb:"Le coefficient est bon, mais multiplier par le diviseur augmente la puissance de un, jusqu'à 3."},
      {t:"\\("+u4expr([[mp,"x^{4}"]])+"\\)",fb:"Cette puissance est un trop haut ; le diviseur a la puissance 1, donc le terme manquant a la puissance 3."}
    ];
    var ds=u4pick3(corr,cands);
    if(ds.length<3)continue;
    var divisor=u4expr([[m,"x"]]),quotient=u4p(p,qq,0);
    var bSigned=(B<0?" - ":" + ")+u4expr([[Math.abs(B),"x^{2}"]]);
    var sol="Pars du terme du quotient qui va avec l'espace vide, et vérifie avec le terme connu : \\[ \\begin{aligned} \\text{terme manquant} \\div ("+divisor+") &= "+u4expr([[p,"x^{2}"]])+" \\\\ \\text{terme manquant} &= "+u4expr([[p,"x^{2}"]])+" \\cdot ("+divisor+") \\\\ &= "+corrPlain+" \\end{aligned} \\] Vérification : \\(("+u4expr([[B,"x^{2}"]])+") \\div ("+divisor+") = "+u4expr([[qq,"x"]])+"\\), ce qui correspond au quotient. Donc l'espace vide est <b>"+corr+"</b>.";
    return mcq("Il manque un terme du dividende dans une division : \\((\\underline{\\hspace{1.2cm}}"+bSigned+") \\div ("+divisor+") = ("+quotient+")\\). Quel monôme remplit l'espace vide ?",{t:corr,fb:"Exact : multiplier ce terme du quotient par le diviseur donne ce terme."},ds,sol,{mode:"div-missing",m:m,p:p,q:qq});
  }
  return mcq("Il manque un terme du dividende dans une division : \\((\\underline{\\hspace{1.2cm}} + 6x^{2}) \\div (3x) = (2x^{2}+2x)\\). Quel monôme remplit l'espace vide ?",{t:"\\(6x^{3}\\)",fb:"Exact : multiplier ce terme du quotient par le diviseur donne ce terme."},[{t:"\\(2x^{2}\\)",fb:"C'est le terme du quotient lui-même ; il doit encore être multiplié par le diviseur."},{t:"\\(2x^{3}\\)",fb:"La puissance est bonne, mais le coefficient du diviseur n'a pas été appliqué."},{t:"\\(6x^{2}\\)",fb:"Le coefficient est bon, mais la puissance devrait augmenter de un, jusqu'à 3."}],"Multiplier le terme du quotient par le diviseur donne <b>\\(6x^{3}\\)</b>.",{mode:"div-missing",m:3,p:2,q:2});
}, ["La division défait la multiplication : multiplie le terme du quotient correspondant par le diviseur pour retrouver le terme manquant.", "Associe d'abord l'espace vide au premier terme du quotient, puisque le terme connu va avec le deuxième."]);

/* TRANSLATOR NOTES
- FMT-GEOM lines left as fmt( (2): in u5balance, the line building the x-block
  rect/text in the nx loop and the line building the unit-block rect/text in
  the nu loop; every fmt( there feeds an SVG x attribute. Each carries the
  comment at the end of its line. All other fmt( display calls became fmtD(,
  including the number-line tick labels in u5line (visible text) and the
  three .map(fmt) callbacks in entries 13 and 27, which became .map(fmtD).
  Money expressions built with "$" + fmt( became fmtDF(...,2) + " $".
  No fmtF( and no .toFixed( occur in this chunk; no percents occur either.
- Literal formatted numbers written into static prose (for later guide
  reconciliation): entry 8, tickets variant: 8 $, 5 $, 53 $, 6 $; savings
  variant: 20 $, 7 $, 62 $, 6 $; phone variant: 25 $, 0,50 $, 31 $, 12 $,
  plus the decimal comma 0,5 inside the phone variant equation in the
  prompt and the worked solution. No literal thousands and no literal
  percents occur in static prose; larger values (entry 25 contexts, up to
  1000) are generated and pass through fmtD.
- Judgement calls where the glossary was silent: boundary value = valeur
  limite; pan (of a balance) = plateau; systematic trial = essai
  systématique; by inspection = par inspection; booking fee = frais de
  réservation; field trip = sortie scolaire; gigabyte, whose unit symbol
  GB is rendered Go (gigaoctet). Inequality phrases: at least = au moins,
  at most = au maximum, more than = plus de, fewer than = moins de, no more
  than = pas plus de; in entries 11 and 25 the statement is shown as a
  colon fragment (p. ex. "Un nombre n : au moins 5.") so one form works for
  every context without adjective agreement problems.
- English words inside \text{...} in worked solutions were kept unchanged,
  following the panels-fr precedent for this project (KaTeX fragments kept
  intact). The two SVG aria-labels were translated as reader-facing text.
- In entries 14, 15 and 23 the English direction word reaches the text
  through the dir variable ("right" / "left", values unchanged, since
  u5line compares them); it is mapped to droite / gauche at the display
  site only.
- Unsure: valeur limite and Go are the two choices most likely to be
  revised when the immersion guide extracts land.
*/
