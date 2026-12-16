// Math 9 (French) Unit 4 Polynomials question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 1215 to 1616).
// CRMARKS: u4-add=3
// CRMARKS: u4-subtract=3
// CRMARKS: u4-multiply-monomial=3
// CRMARKS: u4-divide-monomial=2
// CRMARKS: u4-mult-div-mixed=2
// CRMARKS: u4-missing=3
// CRMARKS: u4-area-monomial=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u4-degree=2
// CRMARKS: u4-parts=2
// CRMARKS: u4-tiles-to-expr=2
// CRMARKS: u4-expr-to-tiles=2
// CRMARKS: u4-equivalent=2
// CRMARKS: u4-addsub-xy=3
// CRMARKS: u4-tiles-addsub=2
// CRMARKS: u4-equiv-var=3
// CRMARKS: u4-error-var=3
// BIMODAL: u4-subtract=b
// BIMODAL: u4-missing=b
// BIMODAL: u4-area-monomial=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u4-degree=a
// BIMODAL: u4-parts=a
// BIMODAL: u4-tiles-to-expr=b
// BIMODAL: u4-expr-to-tiles=b
// BIMODAL: u4-equivalent=b
// BIMODAL: u4-addsub-xy=b
// BIMODAL: u4-tiles-addsub=b
// BIMODAL: u4-equiv-var=b
// BIMODAL: u4-error-var=b
/* Unit 4: Polynomials */
function u4expr(terms){var s="",first=true;for(var i=0;i<terms.length;i++){var cf=terms[i][0],v=terms[i][1];if(cf===0)continue;var mag;if(v===""){mag=fmtD(Math.abs(cf));}else if(Math.abs(cf)===1){mag=v;}else{mag=fmtD(Math.abs(cf))+v;}if(first){s+=(cf<0?"-":"")+mag;first=false;}else{s+=(cf<0?"-":"+")+mag;}}return s===""?"0":s;}
function u4p(a,b,c){return u4expr([[a,"x^{2}"],[b,"x"],[c,""]]);}
function u4m(a,b,c){return "\\("+u4p(a,b,c)+"\\)";}
function u4pxy(x,y,k){return u4expr([[x,"x"],[y,"y"],[k,""]]);}
function u4mxy(x,y,k){return "\\("+u4pxy(x,y,k)+"\\)";}
function u4nz(a,b){var v=ri(a,b),g=0;while(v===0&&g<60){v=ri(a,b);g++;}return v===0?2:v;}
function u4ok(c,ds){var all=[c];for(var i=0;i<ds.length;i++){if(all.indexOf(ds[i].t)>=0)return false;all.push(ds[i].t);}return true;}
function u4tiles(a,b,c){var parts=[];function tw(n,w){return fmtD(Math.abs(n))+" "+w;}if(a!==0)parts.push(tw(a,Math.abs(a)===1?(a>0?"tuile positive de x carré":"tuile négative de x carré"):(a>0?"tuiles positives de x carré":"tuiles négatives de x carré")));if(b!==0)parts.push(tw(b,Math.abs(b)===1?(b>0?"tuile positive de x":"tuile négative de x"):(b>0?"tuiles positives de x":"tuiles négatives de x")));if(c!==0)parts.push(tw(c,Math.abs(c)===1?(c>0?"tuile positive d'unité":"tuile négative d'unité"):(c>0?"tuiles positives d'unité":"tuiles négatives d'unité")));return parts.length?parts.join(", "):"aucune tuile";}
function u4pick3(c,cands){var out=[],seen=[c];for(var i=0;i<cands.length&&out.length<3;i++){if(seen.indexOf(cands[i].t)<0){seen.push(cands[i].t);out.push(cands[i]);}}return out;}

E("u4-degree", 4, ["8.14"], 1, "gen", function(){
  var form=ri(0,2),a=0,b=0,c=0,deg=0;
  if(form===0){a=u4nz(-6,6);b=ri(-6,6);c=ri(-6,6);deg=2;}
  else if(form===1){b=u4nz(-8,8);c=ri(-8,8);deg=1;}
  else{c=u4nz(-9,9);deg=0;}
  var terms=(a!==0?1:0)+(b!==0?1:0)+(c!==0?1:0);
  var lead=a!==0?a:(b!==0?b:c);
  var cands=[{t:fmtD(deg+1),fb:"C'est un de plus que la plus grande puissance de x."},{t:fmtD(terms),fb:"Cela compte les termes, pas la plus grande puissance."},{t:fmtD(Math.abs(lead)),fb:"C'est un coefficient, pas la plus grande puissance."},{t:fmtD(deg+2),fb:"C'est plus grand que toutes les puissances de l'expression."},{t:fmtD(deg+3),fb:"C'est plus grand que toutes les puissances de l'expression."}];
  var ds=u4pick3(fmtD(deg),cands);
  var sol="Le degré est la plus grande puissance de \\(x\\) in "+u4m(a,b,c)+". La plus grande puissance ici donne le degré <b>"+fmtD(deg)+"</b>.";
  return mcq("Quel est le degré de "+u4m(a,b,c)+"?",{t:fmtD(deg),fb:"Exact : le degré est la plus grande puissance de x."},ds,sol,{mode:"degree",form:form,a:a,b:b,c:c});
}, ["Cherche la plus grande puissance de x dans l'expression.", "Trouve le terme avec le plus grand exposant ; cet exposant est le degré."]);

E("u4-parts", 4, ["8.14"], 1, "gen", function(){
  var a=u4nz(-8,8),b=u4nz(-9,9),c=u4nz(-9,9);
  var mode=pick(["terms","coeffx","coeffx2","const"]);
  var qtext="",ans=0;
  if(mode==="terms"){qtext="Combien de termes compte "+u4m(a,b,c)+" ?";ans=3;}
  else if(mode==="coeffx"){qtext="Quel est le coefficient du terme en \\(x\\) dans "+u4m(a,b,c)+"?";ans=b;}
  else if(mode==="coeffx2"){qtext="Quel est le coefficient du terme en \\(x^{2}\\) dans "+u4m(a,b,c)+"?";ans=a;}
  else{qtext="Quel est le terme constant dans "+u4m(a,b,c)+"?";ans=c;}
  var cands=[{t:fmtD(a),fb:"C'est le coefficient du terme en x carré."},{t:fmtD(b),fb:"C'est le coefficient du terme en x."},{t:fmtD(c),fb:"C'est le terme constant."},{t:fmtD(3),fb:"C'est le nombre de termes."},{t:fmtD(ans+1),fb:"C'est un de plus que la valeur demandée."},{t:fmtD(ans-1),fb:"C'est un de moins que la valeur demandée."},{t:fmtD(-ans),fb:"Attention au signe : cette valeur a le mauvais signe."},{t:fmtD(ans+2),fb:"C'est deux de plus que la valeur demandée."}];
  var ds=u4pick3(fmtD(ans),cands);
  var label=mode==="terms"?"nombre de termes":(mode==="coeffx"?"coefficient du terme en x":(mode==="coeffx2"?"coefficient du terme en x carré":"terme constant"));
  var sol="Dans "+u4m(a,b,c)+", le "+label+" est <b>"+fmtD(ans)+"</b>.";
  return mcq(qtext,{t:fmtD(ans),fb:"Exact : tu lis cette valeur directement dans l'expression."},ds,sol,{mode:mode,a:a,b:b,c:c});
}, ["Lis la valeur directement dans l'expression écrite ; aucun calcul de simplification n'est nécessaire.", "Repère la partie nommée dans la question, puis lis sa valeur."]);

E("u4-tiles-to-expr", 4, ["8.16"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var a=ri(-4,4),b=ri(-5,5),c=ri(-5,5);
    var nz=(a!==0?1:0)+(b!==0?1:0)+(c!==0?1:0);
    if(nz<2)continue;
    var corr=u4m(a,b,c);
    var ds=[{t:u4m(a,-b,c),fb:"Les tuiles de x ont le signe opposé dans le modèle."},{t:u4m(a,b,-c),fb:"Les tuiles d'unité ont le signe opposé dans le modèle."},{t:u4m(b,a,c),fb:"Cela échange le nombre de tuiles de x carré avec le nombre de tuiles de x."},{t:u4m(-a,b,c),fb:"Les tuiles de x carré ont le signe opposé dans le modèle."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Compte chaque sorte de tuile avec son signe : \\[ \\begin{aligned} x^{2} \\text{ tuiles} &= "+fmtD(a)+" \\\\ x \\text{ tuiles} &= "+fmtD(b)+" \\\\ \\text{tuiles d'unité} &= "+fmtD(c)+" \\end{aligned} \\] Le modèle montre donc <b>"+corr+"</b>.";
    return mcq("Dans un modèle de tuiles algébriques, une grande tuile carrée représente \\(x^{2}\\), une tuile longue et mince représente \\(x\\) et une petite tuile carrée représente \\(1\\) ; les tuiles positives sont ombrées et les tuiles négatives ne le sont pas. Un modèle contient "+u4tiles(a,b,c)+". Quelle expression le modèle montre-t-il ?",{t:corr,fb:"Exact : chaque nombre de tuiles devient le terme correspondant."},ds,sol,{mode:"tiles2expr",a:a,b:b,c:c});
  }
  return mcq("Un modèle contient 2 tuiles positives de x carré, 3 tuiles positives de x, 1 tuile négative d'unité. Quelle expression le modèle montre-t-il ?",{t:u4m(2,3,-1),fb:"Exact : chaque nombre de tuiles devient le terme correspondant."},[{t:u4m(2,3,1),fb:"La tuile d'unité est négative dans le modèle."},{t:u4m(3,2,-1),fb:"Cela échange le nombre de tuiles de x carré avec le nombre de tuiles de x."},{t:u4m(2,-3,-1),fb:"Les tuiles de x sont positives dans le modèle."}],"Le comptage avec les signes donne <b>"+u4m(2,3,-1)+"</b>.",{mode:"tiles2expr",a:2,b:3,c:-1});
}, ["Transforme chaque nombre de tuiles en un terme, en gardant le signe des tuiles.", "Écris d'abord le nombre de tuiles de x carré, puis celui de x, puis celui d'unité."]);

E("u4-expr-to-tiles", 4, ["8.15"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var a=u4nz(-4,4),b=u4nz(-5,5),c=u4nz(-5,5);
    var corr=u4tiles(a,b,c);
    var ds=[{t:u4tiles(a,-b,c),fb:"Cela inverse le signe des tuiles de x."},{t:u4tiles(a,b,-c),fb:"Cela inverse le signe des tuiles d'unité."},{t:u4tiles(b,a,c),fb:"Cela échange le nombre de tuiles de x carré avec le nombre de tuiles de x."},{t:u4tiles(-a,b,c),fb:"Cela inverse le signe des tuiles de x carré."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Chaque terme donne le nombre de tuiles : le \\(x^{2}\\) donne "+fmtD(a)+", the \\(x\\) donne "+fmtD(b)+" et la constante donne "+fmtD(c)+". Le modèle correspondant contient donc <b>"+corr+"</b>.";
    return mcq("Quelle description correspond à un modèle de tuiles algébriques de "+u4m(a,b,c)+" ? Dans le modèle, une grande tuile carrée représente \\(x^{2}\\), une tuile longue et mince représente \\(x\\) et une petite tuile carrée représente \\(1\\).",{t:corr,fb:"Exact : chaque terme devient des tuiles de la même sorte et du même signe."},ds,sol,{mode:"expr2tiles",a:a,b:b,c:c});
  }
  return mcq("Quelle description correspond à un modèle de tuiles algébriques de "+u4m(2,-3,4)+"?",{t:u4tiles(2,-3,4),fb:"Exact : chaque terme devient des tuiles de la même sorte et du même signe."},[{t:u4tiles(2,3,4),fb:"Cela inverse le signe des tuiles de x."},{t:u4tiles(2,-3,-4),fb:"Cela inverse le signe des tuiles d'unité."},{t:u4tiles(-3,2,4),fb:"Cela échange le nombre de tuiles de x carré avec le nombre de tuiles de x."}],"La lecture terme à terme donne <b>"+u4tiles(2,-3,4)+"</b>.",{mode:"expr2tiles",a:2,b:-3,c:4});
}, ["Associe chaque terme de l'expression à des tuiles de la même sorte et du même signe.", "Commence par le terme en x carré : son coefficient dit combien il y a de grandes tuiles carrées, et son signe dit positives ou négatives."]);

E("u4-equivalent", 4, ["8.4","8.5"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var a=u4nz(-8,8),b=ri(-8,8),c=u4nz(-8,8),d=ri(-8,8);
    if(b===0&&d===0)continue;
    var sx=a+c,sk=b+d;
    if(sx===0)continue;
    var raw="\\("+u4expr([[a,"x"],[b,""],[c,"x"],[d,""]])+"\\)";
    var corr=u4m(0,sx,sk);
    var ds=[{t:u4m(0,sx,b-d),fb:"Les constantes ont été soustraites ; les deux constantes gardent leur signe quand on les combine."},{t:u4m(0,a-c,sk),fb:"Les coefficients de x ont été soustraits ; les termes semblables s'additionnent avec leur signe."},{t:u4m(0,sx+sk,0),fb:"Cela combine les termes en x et les constantes en un seul terme, mais ce sont des termes non semblables."},{t:u4m(0,sx,-sk),fb:"La constante combinée a le mauvais signe."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Combine les termes semblables : \\[ \\begin{aligned} "+u4expr([[a,"x"],[b,""],[c,"x"],[d,""]])+" &= ("+fmtD(a)+"x+"+fmtD(c)+"x)+("+fmtD(b)+""+(d<0?"":"+")+""+fmtD(d)+") \\\\ &= "+u4p(0,sx,sk)+" \\end{aligned} \\] L'expression équivalente est donc <b>"+corr+"</b>.";
    return mcq("Quelle expression est équivalente à "+raw+"?",{t:corr,fb:"Exact : les termes en x se combinent et les constantes se combinent."},ds,sol,{mode:"combine",a:a,b:b,c:c,d:d});
  }
  return mcq("Quelle expression est équivalente à \\(3x+2+5x-4\\)?",{t:u4m(0,8,-2),fb:"Exact : les termes en x se combinent et les constantes se combinent."},[{t:u4m(0,8,6),fb:"Les constantes ont été additionnées sans leur signe."},{t:u4m(0,-2,-2),fb:"Les coefficients de x ont été soustraits au lieu d'être additionnés."},{t:u4m(0,6,0),fb:"Cela combine des termes non semblables en un seul terme."}],"La combinaison des termes semblables donne <b>"+u4m(0,8,-2)+"</b>.",{mode:"combine",a:3,b:2,c:5,d:-4});
}, ["Regroupe les termes en x ensemble et les constantes ensemble, puis combine chaque groupe.", "Additionne d'abord les deux coefficients de x, en gardant le signe des deux nombres."]);

E("u4-add", 4, ["8.6"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var tri=ri(0,1)===1;
    var a1=tri?u4nz(-5,5):0,b1=u4nz(-8,8),c1=u4nz(-8,8);
    var a2=tri?ri(-5,5):0,b2=u4nz(-8,8),c2=u4nz(-8,8);
    var sa=a1+a2,sb=b1+b2,sc=c1+c2;
    var corr=u4m(sa,sb,sc);
    var ds=[{t:u4m(sa,sb,c1-c2),fb:"Les constantes ont été soustraites ; l'addition garde les deux signes tels quels."},{t:u4m(sa,b1-b2,sc),fb:"Les coefficients de x ont été soustraits ; l'addition garde les deux signes tels quels."},{t:u4m(sa,sb+sc,0),fb:"Cela met la constante dans le terme en x, mais ce sont des termes non semblables."},{t:u4m(sa+a2,sb,sc),fb:"Les termes en x carré ont été traités deux fois ; additionne chaque paire une seule fois."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Regroupe les termes semblables : \\[ \\begin{aligned} ("+u4p(a1,b1,c1)+")+("+u4p(a2,b2,c2)+") &= ("+u4expr([[a1,"x^{2}"],[a2,"x^{2}"],[b1,"x"],[b2,"x"]])+")+("+u4expr([[c1,""],[c2,""]])+") \\\\ &= "+u4p(sa,sb,sc)+" \\end{aligned} \\] La somme est donc <b>"+corr+"</b>.";
    return mcq("Additionne : \\(("+u4p(a1,b1,c1)+")+("+u4p(a2,b2,c2)+")\\)",{t:corr,fb:"Exact : les termes semblables s'additionnent paire par paire."},ds,sol,{mode:tri?"add-tri":"add-bi",a1:a1,b1:b1,c1:c1,a2:a2,b2:b2,c2:c2,cr:3});
  }
  return mcq("Additionne : \\((3x+5)+(2x-4)\\)",{t:u4m(0,5,1),fb:"Exact : les termes semblables s'additionnent paire par paire."},[{t:u4m(0,5,9),fb:"Les constantes ont été traitées avec le mauvais signe."},{t:u4m(0,1,1),fb:"Les coefficients de x ont été soustraits au lieu d'être additionnés."},{t:u4m(0,6,0),fb:"Cela met la constante dans le terme en x."}],"Le regroupement des termes semblables donne <b>"+u4m(0,5,1)+"</b>.",{mode:"add-bi",cr:3});
}, ["Additionne les parties qui correspondent : x carré avec x carré, x avec x, constantes avec constantes.", "Additionne d'abord les deux coefficients de x, en gardant les deux signes."]);

E("u4-subtract", 4, ["8.7"], 2, "gen", function(){
  for(var att=0;att<200;att++){
    var tri=ri(0,1)===1;
    var a1=tri?u4nz(-5,5):0,b1=u4nz(-8,8),c1=u4nz(-8,8);
    var a2=tri?u4nz(-5,5):0,b2=u4nz(-8,8),c2=u4nz(-8,8);
    var sa=a1-a2,sb=b1-b2,sc=c1-c2;
    var corr=u4m(sa,sb,sc);
    var ds=[{t:u4m(a1+a2,b1+b2,c1+c2),fb:"Cela additionne le deuxième polynôme ; pour soustraire, il faut d'abord changer chaque signe dans ce polynôme."},{t:u4m(sa,sb,c1+c2),fb:"Le signe de la constante n'a pas changé ; la soustraction change chaque signe dans le deuxième polynôme."},{t:u4m(sa,b1+b2,sc),fb:"Le signe du terme en x n'a pas changé ; la soustraction change chaque signe dans le deuxième polynôme."},{t:u4m(sa,sb+sc,0),fb:"Cela met la constante dans le terme en x, mais ce sont des termes non semblables."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Change chaque signe dans le deuxième polynôme, puis additionne : \\[ \\begin{aligned} ("+u4p(a1,b1,c1)+")-("+u4p(a2,b2,c2)+") &= ("+u4p(a1,b1,c1)+")+("+u4p(-a2,-b2,-c2)+") \\\\ &= "+u4p(sa,sb,sc)+" \\end{aligned} \\] La différence est donc <b>"+corr+"</b>.";
    return mcq("Soustrais : \\(("+u4p(a1,b1,c1)+")-("+u4p(a2,b2,c2)+")\\)",{t:corr,fb:"Exact : chaque signe dans le deuxième polynôme change, puis les termes semblables se combinent."},ds,sol,{mode:tri?"sub-tri":"sub-bi",a1:a1,b1:b1,c1:c1,a2:a2,b2:b2,c2:c2,cr:3});
  }
  return mcq("Soustrais : \\((5x+3)-(2x-4)\\)",{t:u4m(0,3,7),fb:"Exact : chaque signe dans le deuxième polynôme change, puis les termes semblables se combinent."},[{t:u4m(0,3,-1),fb:"Le signe de la constante n'a pas changé ; la soustraction change chaque signe dans le deuxième polynôme."},{t:u4m(0,7,7),fb:"Cela additionne le deuxième polynôme au lieu de le soustraire."},{t:u4m(0,3,1),fb:"Le changement de signe de la constante a été fait dans le mauvais sens."}],"Changer les signes puis additionner donne <b>"+u4m(0,3,7)+"</b>.",{mode:"sub-bi",cr:3});
}, ["La soustraction change le signe de chaque terme du deuxième polynôme avant de combiner.", "Réécris d'abord le deuxième polynôme avec chaque signe inversé, puis additionne les termes semblables."]);

E("u4-addsub-xy", 4, ["8.11"], 2, "gen", function(){
  for(var att=0;att<200;att++){
    var mode=ri(0,1);
    if(mode===0){
      var x1=u4nz(-7,7),y1=u4nz(-7,7),k1=ri(-7,7);
      var x2=u4nz(-7,7),y2=u4nz(-7,7),k2=ri(-7,7);
      var sub=ri(0,1)===1;
      var sx=sub?x1-x2:x1+x2,sy=sub?y1-y2:y1+y2,sk=sub?k1-k2:k1+k2;
      var corr=u4mxy(sx,sy,sk);
      var ds=[{t:u4mxy(sx,sub?y1+y2:y1-y2,sk),fb:sub?"Le signe de y n'a pas changé ; la soustraction inverse chaque signe dans le deuxième polynôme.":"Les coefficients de y ont été soustraits dans une question d'addition."},{t:u4mxy(sx,sy,sub?k1+k2:k1-k2),fb:sub?"Le signe de la constante n'a pas changé ; la soustraction inverse chaque signe dans le deuxième polynôme.":"Les constantes ont été soustraites dans une question d'addition."},{t:u4mxy(sx+sy,0,sk),fb:"Cela combine les termes en x et en y, mais ce sont des termes non semblables."}];
      if(!u4ok(corr,ds))continue;
      var op=sub?"-":"+",act=sub?"difference":"sum";
      var sol="Combine chaque sorte de terme séparément : le résultat est <b>"+corr+"</b>.";
      if(sub){sol="Change chaque signe dans le deuxième polynôme, puis combine chaque sorte de terme séparément : \\[ \\begin{aligned} ("+u4pxy(x1,y1,k1)+")-("+u4pxy(x2,y2,k2)+") &= ("+u4pxy(x1,y1,k1)+")+("+u4pxy(-x2,-y2,-k2)+") \\\\ &= "+u4pxy(sx,sy,sk)+" \\end{aligned} \\] La différence est donc <b>"+corr+"</b>.";}
      else{sol="Regroupe les termes semblables : \\[ \\begin{aligned} ("+u4pxy(x1,y1,k1)+")+("+u4pxy(x2,y2,k2)+") &= ("+u4expr([[x1,"x"],[x2,"x"]])+")+("+u4expr([[y1,"y"],[y2,"y"]])+")+("+u4expr([[k1,""],[k2,""]])+") \\\\ &= "+u4pxy(sx,sy,sk)+" \\end{aligned} \\] La somme est donc <b>"+corr+"</b>.";}
      return mcq((sub?"Soustrais : \\((":"Additionne : \\((")+u4pxy(x1,y1,k1)+")"+op+"("+u4pxy(x2,y2,k2)+")\\)",{t:corr,fb:"Exact : les termes en x, les termes en y et les constantes sont traités séparément."},ds,sol,{mode:sub?"xy-sub":"xy-add",shape:(sub?"xy-sub":"xy-add"),x1:x1,y1:y1,k1:k1,x2:x2,y2:y2,k2:k2});
    }else{
      var a=u4nz(-5,5),b=u4nz(-8,8),c=u4nz(-8,8);
      var d=ri(-5,5),e=-u4nz(2,8),f=-u4nz(2,8);
      var sa=a-d,sb=b-e,sc=c-f;
      var corr2=u4m(sa,sb,sc);
      var ds2=[{t:u4m(sa,b+e,sc),fb:"Soustraire un terme en x négatif ajoute sa valeur ; l'étape du changement de signe a été manquée."},{t:u4m(sa,sb,c+f),fb:"Soustraire une constante négative ajoute sa valeur ; l'étape du changement de signe a été manquée."},{t:u4m(a+d,sb,sc),fb:"Les termes en x carré ont été additionnés ; c'est une soustraction."}];
      if(!u4ok(corr2,ds2))continue;
      var sol2="Change chaque signe dans le deuxième polynôme, puis additionne : \\[ \\begin{aligned} ("+u4p(a,b,c)+")-("+u4p(d,e,f)+") &= ("+u4p(a,b,c)+")+("+u4p(-d,-e,-f)+") \\\\ &= "+u4p(sa,sb,sc)+" \\end{aligned} \\] La différence est donc <b>"+corr2+"</b>.";
      return mcq("Soustrais : \\(("+u4p(a,b,c)+")-("+u4p(d,e,f)+")\\)",{t:corr2,fb:"Exact : soustraire un terme négatif ajoute sa valeur."},ds2,sol2,{mode:"sub-neg",shape:"sub-neg",a:a,b:b,c:c,d:d,e:e,f:f});
    }
  }
  return mcq("Additionne : \\((2x+3y)+(x-2y)\\)",{t:u4mxy(3,1,0),fb:"Exact : les termes en x, les termes en y et les constantes sont traités séparément."},[{t:u4mxy(3,5,0),fb:"Les coefficients de y ont été traités avec le mauvais signe."},{t:u4mxy(4,1,0),fb:"Cela combine les termes en x et en y, qui sont non semblables."},{t:u4mxy(2,1,0),fb:"Les coefficients de x n'ont pas été additionnés."}],"La combinaison des termes semblables donne <b>"+u4mxy(3,1,0)+"</b>.",{mode:"xy-add",shape:"xy-add"});
}, ["Garde les termes en x, les termes en y et les constantes dans des groupes séparés ; les termes non semblables restent séparés.", "Combine d'abord les coefficients de x, puis fais la même chose pour les coefficients de y."]);

E("u4-multiply-monomial", 4, ["8.8"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var mode=ri(0,2);
    if(mode===2){
      var b=u4nz(-7,7),c=u4nz(-8,8);
      var corr=u4m(b,c,0);
      var ds=[{t:u4m(0,b+c,0),fb:"Multiplier par x augmente chaque puissance ; les termes ne se fusionnent pas en un seul terme en x."},{t:u4m(b,0,0),fb:"Cela multiplie seulement le premier terme ; x multiplie chaque terme."},{t:u4m(-b,c,0),fb:"Le premier produit a le mauvais signe."},{t:u4m(b,-c,0),fb:"Le deuxième produit a le mauvais signe."}];
      if(!u4ok(corr,ds))continue;
      ds=ds.slice(0,3);
      var sol="Multiplie chaque terme par \\(x\\): \\[ \\begin{aligned} x("+u4p(0,b,c)+") &= x \\cdot "+u4expr([[b,"x"]])+" + x \\cdot ("+fmtD(c)+") \\\\ &= "+u4p(b,c,0)+" \\end{aligned} \\] Le produit est donc <b>"+corr+"</b>.";
      return mcq("Multiplie : \\(x("+u4p(0,b,c)+")\\)",{t:corr,fb:"Exact : x multiplie chaque terme et chaque puissance augmente de un."},ds,sol,{mode:"x-times-bi",shape:"x times binomial",b:b,c:c,cr:3});
    }
    var k=pick([-5,-4,-3,-2,2,3,4,5]);
    var tri=mode===1;
    var a=tri?u4nz(-5,5):0,b2=u4nz(-7,7),c2=u4nz(-8,8);
    var corr2=u4m(k*a,k*b2,k*c2);
    var ds2=[{t:u4m(k*a,b2,c2),fb:"Cela multiplie seulement le premier terme ; le monôme multiplie chaque terme."},{t:u4m(k*a,k*b2,c2),fb:"Le terme constant n'a pas été multiplié ; le monôme multiplie chaque terme."},{t:u4m(k*a,k*b2,-k*c2),fb:"Le produit de la constante a le mauvais signe."},{t:u4m(a+k,b2+k,c2+k),fb:"Cela additionne le monôme à chaque coefficient ; cette question multiplie."}];
    if(!u4ok(corr2,ds2))continue;
    ds2=ds2.slice(0,3);
    var prts=[];if(a!==0)prts.push("("+u4expr([[k*a,"x^{2}"]])+")");prts.push("("+u4expr([[k*b2,"x"]])+")");prts.push("("+fmtD(k*c2)+")");
    var sol2="Multiplie chaque terme par \\("+fmtD(k)+"\\): \\[ \\begin{aligned} "+fmtD(k)+"("+u4p(a,b2,c2)+") &= "+prts.join("+")+" \\\\ &= "+u4p(k*a,k*b2,k*c2)+" \\end{aligned} \\] Le produit est donc <b>"+corr2+"</b>.";
    return mcq("Multiplie : \\("+fmtD(k)+"("+u4p(a,b2,c2)+")\\)",{t:corr2,fb:"Exact : le monôme multiplie chaque terme."},ds2,sol2,{mode:tri?"const-times-tri":"const-times-bi",shape:({"const-times-bi":"constant times polynomial","const-times-tri":"constant times polynomial","x-times-bi":"x times binomial"})[(tri?"const-times-tri":"const-times-bi")],k:k,a:a,b:b2,c:c2,cr:3});
  }
  return mcq("Multiplie : \\(3(2x+5)\\)",{t:u4m(0,6,15),fb:"Exact : le monôme multiplie chaque terme."},[{t:u4m(0,6,5),fb:"La constante n'a pas été multipliée."},{t:u4m(0,5,15),fb:"Le terme en x n'a pas été multiplié."},{t:u4m(0,6,-15),fb:"Le produit de la constante a le mauvais signe."}],"La multiplication de chaque terme donne <b>"+u4m(0,6,15)+"</b>.",{mode:"const-times-bi",shape:"constant times polynomial",cr:3});
}, ["Le monôme multiplie chaque terme dans les parenthèses, pas seulement le premier.", "Multiplie d'abord le monôme par le premier terme, puis par chaque terme restant."]);

E("u4-divide-monomial", 4, ["8.9"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    if(ri(0,1)===0){
      var a=u4nz(-7,7),b=u4nz(-8,8);
      var corr=u4m(0,a,b);
      var ds=[{t:u4m(a,b,0),fb:"Diviser par x abaisse chaque puissance de un ; le résultat comporte un terme en x et une constante."},{t:u4m(0,a,0),fb:"Cela divise seulement le premier terme ; chaque terme est divisé par x."},{t:u4m(0,-a,b),fb:"Le premier terme du quotient a le mauvais signe."},{t:u4m(0,a,-b),fb:"Le deuxième terme du quotient a le mauvais signe."}];
      if(!u4ok(corr,ds))continue;
      ds=ds.slice(0,3);
      var sol="Divise chaque terme par \\(x\\): \\[ \\begin{aligned} ("+u4p(a,b,0)+") \\div x &= "+u4expr([[a,"x^{2}"]])+" \\div x + "+u4expr([[b,"x"]])+" \\div x \\\\ &= "+u4p(0,a,b)+" \\end{aligned} \\] Le quotient est donc <b>"+corr+"</b>.";
      return mcq("Divise : \\(("+u4p(a,b,0)+") \\div x\\)",{t:corr,fb:"Exact : chaque terme est divisé et chaque puissance baisse de un."},ds,sol,{mode:"div-x",shape:"div-x",a:a,b:b,cr:2});
    }
    var d=pick([-4,-3,-2,2,3,4,5]);
    var q1=ri(0,1)===1?u4nz(-5,5):0,q2=u4nz(-6,6),q3=u4nz(-6,6);
    var corr2=u4m(q1,q2,q3);
    var A=d*q1,B=d*q2,C=d*q3;
    var ds2=[{t:u4m(q1,q2,C),fb:"Le terme constant n'a pas été divisé ; chaque terme est divisé."},{t:u4m(A-d,B-d,C-d),fb:"Cela soustrait le diviseur de chaque coefficient ; cette question divise."},{t:u4m(q1,-q2,q3),fb:"Le terme du milieu du quotient a le mauvais signe."},{t:u4m(q1,q2,-q3),fb:"Le terme constant du quotient a le mauvais signe."}];
    if(!u4ok(corr2,ds2))continue;
    ds2=ds2.slice(0,3);
    var dparts=[];if(A!==0)dparts.push("("+u4expr([[A,"x^{2}"]])+") \\div ("+fmtD(d)+")");dparts.push("("+u4expr([[B,"x"]])+") \\div ("+fmtD(d)+")");dparts.push("("+fmtD(C)+") \\div ("+fmtD(d)+")");
    var sol2="Divise chaque terme par \\("+fmtD(d)+"\\): \\[ \\begin{aligned} ("+u4p(A,B,C)+") \\div ("+fmtD(d)+") &= "+dparts.join(" + ")+" \\\\ &= "+u4p(q1,q2,q3)+" \\end{aligned} \\] Le quotient est donc <b>"+corr2+"</b>.";
    return mcq("Divise : \\(("+u4p(A,B,C)+") \\div ("+fmtD(d)+")\\)",{t:corr2,fb:"Exact : chaque terme est divisé par le monôme."},ds2,sol2,{mode:"div-const",shape:"div-const",d:d,q1:q1,q2:q2,q3:q3,cr:2});
  }
  return mcq("Divise : \\((6x+9) \\div 3\\)",{t:u4m(0,2,3),fb:"Exact : chaque terme est divisé par le monôme."},[{t:u4m(0,2,9),fb:"La constante n'a pas été divisée."},{t:u4m(0,3,6),fb:"Cela soustrait le diviseur de chaque coefficient."},{t:u4m(0,2,-3),fb:"Le quotient de la constante a le mauvais signe."}],"La division de chaque terme donne <b>"+u4m(0,2,3)+"</b>.",{mode:"div-const",shape:"div-const",cr:2});
}, ["Chaque terme du polynôme est divisé par le monôme, un terme à la fois.", "Divise d'abord le premier terme, puis divise chaque terme restant par le même monôme."]);

E("u4-mult-div-mixed", 4, ["8.12"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    if(ri(0,1)===0){
      var k=pick([-4,-3,-2,2,3,4]);
      var b=u4nz(-7,7),c=u4nz(-8,8);
      var corr=u4m(0,k*b,k*c);
      var ds=[{t:u4m(0,k*b,c),fb:"La constante n'a pas été multipliée ; le monôme multiplie chaque terme."},{t:u4m(0,b,k*c),fb:"Le terme en x n'a pas été multiplié ; le monôme multiplie chaque terme."},{t:u4m(0,k*b,-k*c),fb:"Le produit de la constante a le mauvais signe."}];
      if(!u4ok(corr,ds))continue;
      var sol="Multiplie chaque terme par \\("+fmtD(k)+"\\): le produit est <b>"+corr+"</b>.";
      return mcq("Multiplie : \\("+fmtD(k)+"("+u4p(0,b,c)+")\\)",{t:corr,fb:"Exact : le monôme multiplie chaque terme."},ds,sol,{mode:"multiply",shape:"multiply",k:k,b:b,c:c,cr:2});
    }else{
      var d=pick([-4,-3,-2,2,3,4,5]);
      var q2=u4nz(-6,6),q3=u4nz(-6,6);
      var corr2=u4m(0,q2,q3);
      var ds2=[{t:u4m(0,q2,d*q3),fb:"La constante n'a pas été divisée ; chaque terme est divisé."},{t:u4m(0,d*q2-d,q3),fb:"Une partie soustrait le diviseur ; chaque terme est divisé à la place."},{t:u4m(0,-q2,q3),fb:"Le premier terme du quotient a le mauvais signe."}];
      if(!u4ok(corr2,ds2))continue;
      var sol2="Divise chaque terme par \\("+fmtD(d)+"\\): le quotient est <b>"+corr2+"</b>.";
      return mcq("Divise : \\(("+u4p(0,d*q2,d*q3)+") \\div ("+fmtD(d)+")\\)",{t:corr2,fb:"Exact : chaque terme est divisé par le monôme."},ds2,sol2,{mode:"divide",shape:"divide",d:d,q2:q2,q3:q3,cr:2});
    }
  }
  return mcq("Multiplie : \\(2(3x+4)\\)",{t:u4m(0,6,8),fb:"Exact : le monôme multiplie chaque terme."},[{t:u4m(0,6,4),fb:"La constante n'a pas été multipliée."},{t:u4m(0,3,8),fb:"Le terme en x n'a pas été multiplié."},{t:u4m(0,6,-8),fb:"Le produit de la constante a le mauvais signe."}],"La multiplication de chaque terme donne <b>"+u4m(0,6,8)+"</b>.",{mode:"multiply",shape:"multiply",cr:2});
}, ["Décide d'abord si le monôme multiplie ou divise, puis applique-le à chaque terme.", "Applique d'abord l'opération au premier terme, puis à chaque terme restant."]);

E("u4-error-step", 4, ["8.13"], 2, "gen", function(){
  for(var att=0;att<200;att++){
    var a=ri(3,9),b=ri(2,9),c=ri(2,8),d=ri(2,9);
    if(a-c===0||b-d===0)continue;
    var err=ri(1,4);
    var sd=-d, sxPair=a-c, skPair=b+sd;
    var s1,s2,s3,s4,px, pk;
    if(err===1){sd=d;}
    s1="\\(("+u4p(0,a,b)+")-("+u4p(0,c,d)+") = "+u4expr([[a,"x"],[b,""],[-c,"x"],[sd,""]])+"\\)";
    px=a-c; pk=b+sd;
    if(err===2){px=a+sd; pk=b-c; s2="L'étape 2 regroupe les termes ainsi : \\(("+u4expr([[a,"x"],[sd,"x"]])+")+("+u4expr([[b,""],[-c,""]])+")\\)";}
    else{s2="L'étape 2 regroupe les termes ainsi : \\(("+u4expr([[a,"x"],[-c,"x"]])+")+("+u4expr([[b,""],[sd,""]])+")\\)";}
    if(err===3){px=a+c;}
    s3="L'étape 3 combine les groupes pour obtenir \\("+u4p(0,px,pk)+"\\)";
    if(err===4){pk=-pk;}
    s4="L'étape 4 écrit la réponse finale ainsi : \\("+u4p(0,px,pk)+"\\)";
    var corr="Étape "+fmtD(err);
    var fbTxt={1:"L'étape 1 est celle où le changement de signe se fait.",2:"L'étape 2 est celle où les termes sont regroupés.",3:"L'étape 3 est celle où les groupes sont combinés.",4:"L'étape 4 est celle où la réponse finale est écrite."};
    var opts=["Étape 1","Étape 2","Étape 3","Étape 4"].map(function(sv,idx){
      var n=idx+1;
      return {t:sv,fb:n===err?"Exact : c'est la première ligne qui contient une erreur. "+fbTxt[n]:"Cette étape découle correctement de la ligne précédente."};
    });
    var corrOpt=opts[err-1];
    var ds=opts.filter(function(o){return o.t!==corr;});
    var prompt="Un élève a simplifié \\(("+u4p(0,a,b)+")-("+u4p(0,c,d)+")\\) en quatre étapes.<br>L'étape 1 enlève les parenthèses et donne "+s1+".<br>"+s2+".<br>"+s3+".<br>"+s4+".<br>À quelle étape la première erreur se produit-elle ?";
    var sol="Enlever les parenthèses change chaque signe dans le deuxième polynôme, le regroupement garde les termes semblables ensemble, et la combinaison donne \\("+u4p(0,a-c,b-d)+"\\). En vérifiant chaque ligne par rapport à ce processus, la première erreur se produit à l'<b>"+corr+"</b>.";
    return mcq(prompt,corrOpt,ds,sol,{mode:"error-step",err:err,a:a,b:b,c:c,d:d});
  }
  return mcq("Un élève a simplifié \\((5x+3)-(2x-4)\\) et la première erreur est à l'étape de l'enlèvement des parenthèses. À quelle étape la première erreur se produit-elle ?",{t:"Étape 1",fb:"Exact : c'est la première ligne qui contient une erreur."},[{t:"Étape 2",fb:"Cette étape découle correctement de la ligne précédente."},{t:"Étape 3",fb:"Cette étape découle correctement de la ligne précédente."},{t:"Étape 4",fb:"Cette étape découle correctement de la ligne précédente."}],"La première erreur est à l'<b>Étape 1</b>.",{mode:"error-step",err:1});
}, ["Vérifie chaque étape par rapport à l'étape précédente, dans l'ordre, et arrête-toi à la première ligne qui change une valeur.", "Vérifie d'abord l'enlèvement des parenthèses : chaque signe dans le deuxième polynôme doit changer."]);

E("u4-equivalent-pair", 4, ["8.10"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var a=u4nz(-8,8),b=u4nz(-8,8);
    var corrT=u4m(0,a,b)+" et \\("+u4expr([[b,""],[a,"x"]])+"\\)";
    function pairStr(p,q){return u4m(0,p[0],p[1])+" et "+u4m(0,q[0],q[1]);}
    var r1=ri(2,8),r2=u4nz(-8,8),r3=u4nz(-8,8),r4=ri(2,8);
    var ds=[{t:pairStr([r1,r2],[r1,-r2]),fb:"La constante change de signe entre les deux expressions, donc elles sont différentes."},{t:pairStr([r3,r4],[r4,r3]),fb:"Le coefficient de x et la constante échangent leur place, donc elles sont différentes."},{t:pairStr([r2,r1],[-r2,r1]),fb:"Le coefficient de x change de signe entre les deux expressions, donc elles sont différentes."}];
    var seen=[corrT];var good=true;
    for(var i=0;i<ds.length;i++){if(seen.indexOf(ds[i].t)>=0)good=false;seen.push(ds[i].t);}
    if(!good)continue;
    var sol="Deux expressions sont équivalentes quand elles se simplifient au même polynôme. La paire \\("+u4p(0,a,b)+"\\) et \\("+u4expr([[b,""],[a,"x"]])+"\\) a les mêmes termes dans un ordre différent, donc la paire équivalente est <b>"+corrT+"</b>.";
    return mcq("Quelles sont les deux expressions équivalentes ?",{t:corrT,fb:"Exact : les deux expressions ont exactement les mêmes termes."},ds,sol,{mode:"pair",a:a,b:b});
  }
  return mcq("Quelles sont les deux expressions équivalentes ?",{t:u4m(0,3,2)+" et \\(2+3x\\)",fb:"Exact : les deux expressions ont exactement les mêmes termes."},[{t:u4m(0,3,2)+" et "+u4m(0,3,-2),fb:"La constante change de signe, donc elles sont différentes."},{t:u4m(0,2,3)+" et "+u4m(0,3,2),fb:"Le coefficient de x et la constante échangent leur place, donc elles sont différentes."},{t:u4m(0,3,2)+" et "+u4m(0,-3,2),fb:"Le coefficient de x change de signe, donc elles sont différentes."}],"La paire équivalente est <b>"+u4m(0,3,2)+" et \\(2+3x\\)</b>.",{mode:"pair"});
}, ["Simplifie chaque paire ou compare-la terme à terme : des expressions équivalentes ont des termes identiques.", "Vérifie d'abord une paire : compare son coefficient de x et sa constante des deux côtés."]);

E("u4-tiles-addsub", 4, ["8.6","8.7"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var sub=ri(0,1)===1;
    var a1=ri(-3,3),b1=ri(-4,4),c1=ri(-4,4);
    var a2,b2,c2;
    if(sub){a2=ri(0,3);b2=ri(0,4);c2=ri(0,4);}
    else{a2=ri(-3,3);b2=ri(-4,4);c2=ri(-4,4);}
    var nz1=(a1!==0?1:0)+(b1!==0?1:0)+(c1!==0?1:0);
    var nz2=(a2!==0?1:0)+(b2!==0?1:0)+(c2!==0?1:0);
    if(nz1<1||nz2<1)continue;
    var ra=sub?a1-a2:a1+a2,rb=sub?b1-b2:b1+b2,rc=sub?c1-c2:c1+c2;
    var corr=u4m(ra,rb,rc);
    var ds=sub?[{t:u4m(a1+a2,b1+b2,c1+c2),fb:"Cela additionne le deuxième groupe ; la question l'enlève."},{t:u4m(ra,rb,c1+c2),fb:"Les tuiles d'unité ont été additionnées ; enlever des tuiles les soustrait."},{t:u4m(ra,b1+b2,rc),fb:"Les tuiles de x ont été additionnées ; enlever des tuiles les soustrait."}]:[{t:u4m(a1-a2,b1-b2,c1-c2),fb:"Cela soustrait le deuxième groupe ; la question l'ajoute."},{t:u4m(ra,rb,c1-c2),fb:"Les tuiles d'unité ont été soustraites ; combiner les groupes les additionne."},{t:u4m(ra,b1-b2,rc),fb:"Les tuiles de x ont été soustraites ; combiner les groupes les additionne."}];
    if(!u4ok(corr,ds))continue;
    var prompt=sub?("Un modèle de tuiles montre "+u4tiles(a1,b1,c1)+". On enlève ensuite les tuiles de "+u4m(a2,b2,c2)+". Quelle expression montre le résultat ?"):("Un modèle de tuiles montre "+u4tiles(a1,b1,c1)+". On ajoute un deuxième groupe de tuiles, "+u4tiles(a2,b2,c2)+". Quelle expression montre le résultat ?");
    var sol=(sub?"Enlever des tuiles soustrait chaque nombre : ":"Combiner les groupes additionne chaque nombre : ")+"le résultat est <b>"+corr+"</b>.";
    return mcq(prompt,{t:corr,fb:sub?"Exact : chaque nombre de tuiles est soustrait.":"Exact : chaque nombre de tuiles est additionné."},ds,sol,{mode:sub?"tiles-sub":"tiles-add",shape:(sub?"tiles-sub":"tiles-add"),a1:a1,b1:b1,c1:c1,a2:a2,b2:b2,c2:c2});
  }
  return mcq("Un modèle de tuiles montre 3 tuiles positives de x, 2 tuiles positives d'unité. On ajoute un deuxième groupe, 1 tuile positive de x et 1 tuile positive d'unité. Quelle expression montre le résultat ?",{t:u4m(0,4,3),fb:"Exact : chaque nombre de tuiles est additionné."},[{t:u4m(0,2,1),fb:"Cela soustrait le deuxième groupe."},{t:u4m(0,4,1),fb:"Les tuiles d'unité ont été soustraites au lieu d'être additionnées."},{t:u4m(0,2,3),fb:"Les tuiles de x ont été soustraites au lieu d'être additionnées."}],"L'addition des nombres donne <b>"+u4m(0,4,3)+"</b>.",{mode:"tiles-add",shape:"tiles-add"});
}, ["Travaille une sorte de tuile à la fois : combine ou enlève d'abord ces nombres.", "Traite d'abord les tuiles de x carré, en additionnant les nombres si les groupes se combinent et en soustrayant si on enlève des tuiles."]);

E("u4-equiv-var", 4, ["8.5"], 2, "var", varset([
  function(){
    var corr="\\(5-3x+2x^{2}\\)";
    var sol="Le modèle montre \\(2x^{2}-3x+5\\). Écrire les mêmes termes dans un ordre différent donne <b>"+corr+"</b>.";
    return mcq("Un modèle de tuiles contient 2 tuiles positives de x carré, 3 tuiles négatives de x et 5 tuiles positives d'unité. Quelle expression est équivalente à l'expression montrée par le modèle ?",{t:corr,fb:"Exact : elle a les mêmes trois termes dans un nouvel ordre."},[{t:"\\(2x^{2}+3x+5\\)",fb:"Le terme en x a le mauvais signe par rapport au modèle."},{t:"\\(3x^{2}-2x+5\\)",fb:"Cela échange le nombre de tuiles de x carré avec le nombre de tuiles de x."},{t:"\\(2x^{2}-3x-5\\)",fb:"La constante a le mauvais signe par rapport au modèle."}],sol,{mode:"var-tiles"});
  },
  function(){
    var corr="\\(2(2x+3)\\)";
    var sol="En développant, \\(2(2x+3)=4x+6\\) pour chaque valeur de \\(x\\). L'expression correspondante est donc <b>"+corr+"</b>.";
    return mcq("Quelle expression a la même valeur que \\(4x+6\\) pour chaque valeur de \\(x\\)?",{t:corr,fb:"Exact : elle se développe en exactement 4x plus 6."},[{t:"\\(2(2x+6)\\)",fb:"Elle se développe en 4x plus 12, donc la constante est différente."},{t:"\\(4(x+6)\\)",fb:"Elle se développe en 4x plus 24, donc la constante est différente."},{t:"\\(2x+3\\)",fb:"C'est la moitié de l'expression donnée, donc ses valeurs sont différentes."}],sol,{mode:"var-same-value"});
  },
  function(){
    var corr="\\(8x+12\\)";
    var sol="Le périmètre additionne les deux longueurs et les deux largeurs : \\[ \\begin{aligned} P &= 2(3x+2)+2(x+4) \\\\ &= 6x+4+2x+8 \\\\ &= 8x+12 \\end{aligned} \\] Le périmètre est donc <b>"+corr+"</b>.";
    return mcq("Un rectangle a une longueur de \\(3x+2\\) et une largeur de \\(x+4\\). Quelle expression donne son périmètre sous forme simplifiée ?",{t:corr,fb:"Exact : les deux longueurs et les deux largeurs sont comptées, puis les termes semblables se combinent."},[{t:"\\(4x+6\\)",fb:"Cela compte chaque côté une seule fois ; un périmètre compte les quatre côtés."},{t:"\\(8x+6\\)",fb:"Les largeurs ont été doublées, mais les longueurs ont été comptées une seule fois."},{t:"\\(7x+12\\)",fb:"Il manque un terme en x quand les quatre côtés sont additionnés."}],sol,{mode:"var-perimeter"});
  }
]), ["Des expressions équivalentes ont les mêmes termes et la même valeur pour chaque x.", "Calcule d'abord ce à quoi l'expression donnée se simplifie, puis compare chaque option avec ce résultat."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.11 names addition and subtraction of polynomial expressions; the missing addend is the standard total minus known form, settled by one trinomial subtraction (the French varset also deals a two-known-addend form, settled the same way), and the options can be checked by adding.
// LEVELBASIS: u4-missing=find a missing addend polynomial by subtracting the known part from the total (8.11)
E("u4-missing", 4, ["8.11"], 2, "gen", function(){
  for(var att=0;att<200;att++){
    var three=ri(0,1)===1;
    var a1=u4nz(-6,6),b1=u4nz(-8,8),c1=ri(-8,8);
    var ma=u4nz(-6,6),mb=u4nz(-8,8),mc2=u4nz(-8,8);
    var corr=u4m(ma,mb,mc2);
    var ds=[{t:u4m(ma,mb,-mc2),fb:"La constante a le mauvais signe ; fais la soustraction terme à terme."},{t:u4m(ma,-mb,mc2),fb:"Le terme en x a le mauvais signe ; fais la soustraction terme à terme."},{t:u4m(-ma,mb,mc2),fb:"Le terme en x carré a le mauvais signe ; fais la soustraction terme à terme."}];
    if(!u4ok(corr,ds))continue;
    if(three){
      var a2=u4nz(-5,5),b2=ri(-7,7),c2v=ri(-7,7);
      var R=u4m(a1+a2+ma,b1+b2+mb,c1+c2v+mc2);
      var sol="Soustrais les deux polynômes connus du total : \\[ \\begin{aligned} \\text{manquant} &= ("+u4p(a1+a2+ma,b1+b2+mb,c1+c2v+mc2)+")-("+u4p(a1,b1,c1)+")-("+u4p(a2,b2,c2v)+") \\\\ &= "+u4p(ma,mb,mc2)+" \\end{aligned} \\] Le polynôme manquant est donc <b>"+corr+"</b>.";
      return mcq("Trouve le polynôme manquant : "+u4m(a1,b1,c1)+" + "+u4m(a2,b2,c2v)+" + manquant = "+R+". Quel polynôme manque-t-il ?",{t:corr,fb:"Exact : le total moins les parties connues laisse ce polynôme."},ds,sol,{mode:"missing-three",cr:3});
    }
    var R2=u4m(a1+ma,b1+mb,c1+mc2);
    var sol2="Soustrais le polynôme connu du total : \\[ \\begin{aligned} \\text{manquant} &= ("+u4p(a1+ma,b1+mb,c1+mc2)+")-("+u4p(a1,b1,c1)+") \\\\ &= "+u4p(ma,mb,mc2)+" \\end{aligned} \\] Le polynôme manquant est donc <b>"+corr+"</b>.";
    return mcq("Trouve le polynôme manquant : "+u4m(a1,b1,c1)+" + manquant = "+R2+". Quel polynôme manque-t-il ?",{t:corr,fb:"Exact : le total moins la partie connue laisse ce polynôme."},ds,sol2,{mode:"missing-two",cr:3});
  }
  return mcq("Trouve le polynôme manquant : "+u4m(0,3,2)+" + manquant = "+u4m(0,7,-5)+". Quel polynôme manque-t-il ?",{t:u4m(0,4,-7),fb:"Exact : le total moins la partie connue laisse ce polynôme."},[{t:u4m(0,4,7),fb:"La constante a le mauvais signe."},{t:u4m(0,-4,-7),fb:"Le terme en x a le mauvais signe."},{t:u4m(0,10,-3),fb:"Cela additionne la partie connue au total au lieu de la soustraire."}],"La soustraction donne <b>"+u4m(0,4,-7)+"</b>.",{mode:"missing-two",cr:3});
}, ["La partie manquante est le total moins les parties que tu connais déjà.", "Soustrais d'abord le polynôme connu du total, terme à terme."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Each mode is one application of the named move: distribute a monomial over a binomial, or divide a binomial term by term by a monomial. The French varset carries a third mode its English counterpart lacks, multiplying by the variable monomial x; that mode is still one distribution, so the Level 1 boundary test decides the entry on its typical deal.
// LEVELBASIS: u4-area-monomial=multiply or divide a binomial by a monomial in one step (8.12)
E("u4-area-monomial", 4, ["8.12"], 1, "gen", function(){
  /* Constraint, November 26, 2026 (Jason's ruling 8 on the Math 9 guide audit):
     the numeric lengths below (k and d) are drawn positive only; the entry
     dealt rectangles with a negative length or a negative known side. The
     width expressions stay symbolic, as the unit's polynomial work requires. */
  for(var att=0;att<200;att++){
    if(ri(0,1)===0){
      var usex=ri(0,1)===1;
      if(usex){
        var b=u4nz(-6,6),c=u4nz(-7,7);
        var corr=u4m(b,c,0);
        var ds=[{t:u4m(0,b+c,0),fb:"Multiplier par x augmente chaque puissance ; les termes restent séparés."},{t:u4m(b,0,0),fb:"Cela utilise seulement le premier terme ; la longueur multiplie chaque terme de la largeur."},{t:u4m(-b,c,0),fb:"Le premier produit a le mauvais signe."}];
        if(!u4ok(corr,ds))continue;
        var sol="L'aire est la longueur fois la largeur : \\[ \\begin{aligned} A &= x("+u4p(0,b,c)+") \\\\ &= "+u4p(b,c,0)+" \\end{aligned} \\] L'aire est donc <b>"+corr+"</b>.";
        return mcq("Un rectangle a une longueur de \\(x\\) et une largeur de "+u4m(0,b,c)+". Quelle expression donne son aire ?",{t:corr,fb:"Exact : la longueur multiplie chaque terme de la largeur."},ds,sol,{mode:"area-mult-x",shape:"area-mult-x",cr:2});
      }
      var k=pick([2,3,4]);
      var b2=u4nz(-6,6),c2=u4nz(-7,7);
      var corr2=u4m(0,k*b2,k*c2);
      var ds2=[{t:u4m(0,k*b2,c2),fb:"Le deuxième terme de la largeur n'a pas été multiplié ; la longueur multiplie chaque terme."},{t:u4m(0,b2+k,c2+k),fb:"Cela additionne la longueur à chaque terme ; l'aire multiplie."},{t:u4m(0,k*b2,-k*c2),fb:"Le deuxième produit a le mauvais signe."}];
      if(!u4ok(corr2,ds2))continue;
      var sol2="L'aire est la longueur fois la largeur : \\[ \\begin{aligned} A &= "+fmtD(k)+"("+u4p(0,b2,c2)+") \\\\ &= "+u4p(0,k*b2,k*c2)+" \\end{aligned} \\] L'aire est donc <b>"+corr2+"</b>.";
      return mcq("Un rectangle a une longueur de \\("+fmtD(k)+"\\) et une largeur de "+u4m(0,b2,c2)+". Quelle expression donne son aire ?",{t:corr2,fb:"Exact : la longueur multiplie chaque terme de la largeur."},ds2,sol2,{mode:"area-mult-const",shape:"area-mult-const",k:k,cr:2});
    }else{
      var d=pick([2,3,4,5]);
      var q2=u4nz(-6,6),q3=u4nz(-6,6);
      var corr3=u4m(0,q2,q3);
      var ds3=[{t:u4m(0,q2,d*q3),fb:"Le deuxième terme n'a pas été divisé ; chaque terme de l'aire est divisé."},{t:u4m(0,d*q2-d,q3),fb:"Une partie soustrait la longueur du côté ; pour trouver un côté, on divise."},{t:u4m(0,-q2,q3),fb:"Le premier terme du côté a le mauvais signe."}];
      if(!u4ok(corr3,ds3))continue;
      var sol3="Divise l'aire par le côté connu : \\[ \\begin{aligned} \\text{autre côté} &= ("+u4p(0,d*q2,d*q3)+") \\div ("+fmtD(d)+") \\\\ &= "+u4p(0,q2,q3)+" \\end{aligned} \\] L'autre côté est donc <b>"+corr3+"</b>.";
      return mcq("Un rectangle a une aire de "+u4m(0,d*q2,d*q3)+" et un côté de longueur \\("+fmtD(d)+"\\) . Quelle expression donne l'autre côté ?",{t:corr3,fb:"Exact : l'aire divisée par le côté connu donne l'autre côté."},ds3,sol3,{mode:"area-div",shape:"area-div",d:d,cr:2});
    }
  }
  return mcq("Un rectangle a une longueur de \\(3\\) et une largeur de "+u4m(0,2,5)+". Quelle expression donne son aire ?",{t:u4m(0,6,15),fb:"Exact : la longueur multiplie chaque terme de la largeur."},[{t:u4m(0,6,5),fb:"Le deuxième terme de la largeur n'a pas été multiplié."},{t:u4m(0,5,8),fb:"Cela additionne la longueur à chaque terme ; l'aire multiplie."},{t:u4m(0,6,-15),fb:"Le deuxième produit a le mauvais signe."}],"La longueur fois la largeur donne <b>"+u4m(0,6,15)+"</b>.",{mode:"area-mult-const",shape:"area-mult-const",cr:2});
}, ["L'aire d'un rectangle est la longueur fois la largeur ; un côté manquant est l'aire divisée par le côté connu.", "Multiplie ou divise d'abord le premier terme, puis fais la même chose à chaque terme restant."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The equivalence variant is 8.10's named performance; the error variants never ask for the error to be identified, only for the correct simplification, so as delivered each is one taught simplification (error-framing principle).
// LEVELBASIS: u4-error-var=recognize an equivalent expression, or carry out the correct simplification (8.10)
// December 16, 2026 (Jason's error-frame ruling, flaw sweep): the student-answer frames in the
// first two variants are stripped to direct simplify instructions; the wrong answers stay on as
// distractors whose feedback names the error. Retagged 8.13 off the same day: 8.13 names
// identifying the error(s) in a given simplification, which these variants never asked for;
// u4-error-step carries 8.13 genuinely.
E("u4-error-var", 4, ["8.10"], 2, "var", varset([
  function(){
    var corr=u4m(0,3,7);
    var sol="Soustraire change le signe de \\(-4\\) en \\(+4\\): \\[ \\begin{aligned} (5x+3)-(2x-4) &= 5x+3-2x+4 \\\\ &= 3x+7 \\end{aligned} \\] L'expression correcte est donc <b>"+corr+"</b>.";
    return mcq("Simplifie \\((5x+3)-(2x-4)\\).",{t:corr,fb:"Exact : le signe du dernier terme s'inverse quand on enlève les parenthèses."},[{t:u4m(0,3,-1),fb:"Cela laisse le dernier signe inchangé. Enlever les parenthèses change le signe de \\(-4\\) en \\(+4\\)."},{t:u4m(0,7,7),fb:"Cela additionne les termes en x au lieu de les soustraire."},{t:u4m(0,3,1),fb:"La constante a été combinée avec le mauvais changement de signe."}],sol,{mode:"var-sub-sign"});
  },
  function(){
    var corr="\\(4x^{2}+3x\\)";
    var sol="Les termes \\(4x^{2}\\) et \\(3x\\) sont des termes non semblables, donc ils ne peuvent pas se combiner. L'expression est déjà simplifiée : <b>"+corr+"</b>.";
    return mcq("Simplifie \\(4x^{2}+3x\\).",{t:corr,fb:"Exact : les termes en x carré et les termes en x sont non semblables et restent séparés."},[{t:"\\(7x^{2}\\)",fb:"Cela combine des termes non semblables. \\(4x^{2}\\) et \\(3x\\) sont des termes non semblables et restent séparés."},{t:"\\(7x\\)",fb:"Cela combine des termes non semblables en un seul terme en x."},{t:"\\(12x^{2}\\)",fb:"Cela multiplie les coefficients ; rien ici n'est multiplié."}],sol,{mode:"var-unlike"});
  },
  function(){
    var corr="\\(2(3x-2)\\)";
    var sol="En développant, \\(2(3x-2)=6x-4\\), ce qui correspond à l'expression donnée. Une expression équivalente est donc <b>"+corr+"</b>.";
    return mcq("Quelle expression est équivalente à \\(6x-4\\)?",{t:corr,fb:"Exact : elle se développe en exactement 6x moins 4."},[{t:"\\(3(2x-4)\\)",fb:"Elle se développe en 6x moins 12, donc la constante est différente."},{t:"\\(2(3x+2)\\)",fb:"Elle se développe en 6x plus 4, donc le signe est différent."},{t:"\\(6(x-4)\\)",fb:"Elle se développe en 6x moins 24, donc la constante est différente."}],sol,{mode:"var-equiv"});
  }
]), ["Fais la simplification étape par étape, en surveillant les signes et les termes semblables.", "Vérifie si les termes sont semblables avant de les combiner."]);

/* TRANSLATOR NOTES
 * Entries translated: 8 (u1-ooo-brackets-mc, u1-ooo-calc-display, u1-ooo-error-value,
 * u2-sqrt-fraction, u2-number-from-root, u2-calc-root-round, u2-approx-explain-gen,
 * u2-overlap-pair). Prompts, options, per-answer feedback, worked solutions, hint1 and
 * hint2 all translated.
 * Judgement calls (glossary silent): the legs of a right triangle are rendered
 * "cathetes" (with accents in the text); the KaTeX text label "overlap" is rendered
 * "chevauchement" and the label SA is rendered AT, for aire de la surface; the top and
 * bottom parts of a fraction are rendered "le haut" and "le bas" to keep the
 * reading load low; "decimal place" is rendered "decimale".
 * FMT-GEOM: none. No fmt call in this chunk feeds an SVG attribute or coordinate,
 * so every display fmt and fmtF was converted to fmtD and fmtDF, including the
 * internal uniqueness keys and the shS display string in u2-approx-explain-gen.
 * No .toFixed uses occur in this chunk.
 * Literal formatted numbers written into static prose, for later reconciliation
 * against the NL French immersion curriculum guides: "3,14" twice, as the pi
 * value in the u2-overlap-pair cylinder prompt and in its worked solution (the
 * 3.14 values in code are numeric literals and were not changed); "1 decimale"
 * in the u1-ooo-calc-display rounding feedback; single static digits in prose:
 * "2" in the double-the-root feedback and "1" in the adds-1 feedback, both in
 * u2-number-from-root, and "5" in the round-up feedback in u2-calc-root-round.
 * No literal percent amounts, dollar amounts or grouped thousands occur in the
 * prose of this chunk.
 * Unsure: "cathetes" is provisional pending the curriculum guide extracts.
 */
