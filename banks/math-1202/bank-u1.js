// Math 1202 Unit 1 Consumerism and Travel question bank
// Cut verbatim from the standalone bank source
// (math-1202-review/bank-src.js, lines 79 to 1003).
// CRMARKS: u1-cr-percent-change=2
// CRMARKS: u1-cr-currency-convert=2
// CRMARKS: u1-cr-estimate-total=2
// CRMARKS: u1-cr-prefix-convert=3
// CRMARKS: u1-cr-approx-si=3
// CRMARKS: u1-cr-approx-imperial=3
// CRMARKS: u1-cr-travel-proportion=2
// CRMARKS: u1-cr-best-buy-total=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-unit-price-find=2
// CRMARKS: u1-prefix-power=2
// CRMARKS: u1-context-systems=2
// CRMARKS: u1-approx-quick=2
// CRMARKS: u1-rate-difference=2
// CRMARKS: u1-best-buy-unit=2
// CRMARKS: u1-promo-compare=2
// CRMARKS: u1-percent-change=2
// CRMARKS: u1-convert-rate=2
// CRMARKS: u1-temp-convert=2
// CRMARKS: u1-length-convert=2
// CRMARKS: u1-best-buy-judgement=3
// CRMARKS: u1-estimate-abroad=2
// CRMARKS: u1-systems-travel=3
// CRMARKS: u1-imperial-us-british=3
// CRMARKS: u1-decimal-fraction-judge=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-unit-price-find=a
// BIMODAL: u1-prefix-power=a
// BIMODAL: u1-context-systems=b
// BIMODAL: u1-approx-quick=a
// BIMODAL: u1-rate-difference=b
// BIMODAL: u1-best-buy-unit=a
// BIMODAL: u1-promo-compare=a
// BIMODAL: u1-percent-change=a
// BIMODAL: u1-convert-rate=a
// BIMODAL: u1-temp-convert=a
// BIMODAL: u1-length-convert=a
// BIMODAL: u1-best-buy-judgement=b
// BIMODAL: u1-estimate-abroad=a
// BIMODAL: u1-systems-travel=a
// BIMODAL: u1-imperial-us-british=b
// BIMODAL: u1-decimal-fraction-judge=b
/* ===== Unit 1 ===== */
/* Math 1202 Unit 1: Consumerism and Travel. Helpers prefixed u1. Codes from ind-unit1.json. */
function u1R2(x){ return Math.round(x*100)/100; }
function u1Dol(x){ var s=fmtF(Math.abs(x),2); var p=s.split("."); var ip=p[0]; var out=""; while(ip.length>3){ out=","+ip.slice(-3)+out; ip=ip.slice(0,-3); } return (x<0?"-$":"$")+ip+out+"."+p[1]; }
function u1DolM(x){ return u1Dol(x).replace("$","\\$"); }
function u1Pick3(ans, cands, step){
  /* cands: array of {v, fb}. Returns up to 3 distractor objects whose fmtF(v,2) differ from ans and each other. */
  var used={}; used[fmtF(ans,2)]=1; var out=[];
  for(var i=0;i<cands.length&&out.length<3;i++){
    var v=u1R2(cands[i].v); var g=0;
    while((used[fmtF(v,2)]||v<=0)&&g++<80){ v=u1R2(v+step); }
    if(v>0&&!used[fmtF(v,2)]){ used[fmtF(v,2)]=1; out.push({v:v, fb:cands[i].fb}); }
  }
  var k=1;
  while(out.length<3){ var w=u1R2(ans+k*(step*7+0.31)); if(w>0&&!used[fmtF(w,2)]){ used[fmtF(w,2)]=1; out.push({v:w, fb:"Check the calculation: that value does not follow from the given numbers."}); } k++; }
  return out;
}
function u1Thermo(tempC, isC){
  var lo=isC?-30:-30, hi=isC?50:120;
  var frac=Math.max(0,Math.min(1,(tempC-lo)/(hi-lo)));
  var top=170, bot=30, h=Math.round((bot-top)*frac+top);
  var label=isC?(fmt(tempC)+" C"):(fmt(tempC)+" F");
  var s='<svg viewBox="0 0 120 210" width="120" height="210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thermometer showing '+label+'">';
  s+='<rect x="52" y="25" width="16" height="140" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="55" y="'+h+'" width="10" height="'+(165-h)+'" fill="'+FIG_ACC+'"/>';
  s+='<circle cx="60" cy="178" r="16" fill="'+FIG_ACC+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="40" y1="165" x2="52" y2="165" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
  s+='<line x1="40" y1="95" x2="52" y2="95" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
  s+='<line x1="40" y1="25" x2="52" y2="25" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
  s+='<text x="60" y="12" font-size="13" font-weight="bold" fill="'+FIG_INK+'" text-anchor="middle">'+label+'</text>';
  s+='</svg>';
  return s;
}
function u1Bar(givenVal, givenUnit, maxVal){
  var w=Math.max(30,Math.min(280,Math.round(280*givenVal/maxVal)));
  var s='<svg viewBox="0 0 330 90" width="330" height="90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar showing a length of '+fmt(givenVal)+' '+givenUnit+'">';
  s+='<rect x="20" y="30" width="'+w+'" height="22" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="20" y1="24" x2="20" y2="58" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="'+(20+w)+'" y1="24" x2="'+(20+w)+'" y2="58" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<text x="'+(20+w/2)+'" y="76" font-size="13" font-weight="bold" fill="'+FIG_INK+'" text-anchor="middle">'+fmt(givenVal)+' '+givenUnit+'</text>';
  s+='</svg>';
  return s;
}

E("u1-unit-price-find", 1, ["1.1"], 1, "gen", function(){
  var mode=ri(1,3);
  if(mode===1){
    var foods=["sliced cheese","deli ham","ground coffee","trail mix","shredded coconut","sliced turkey","granola","deli salami"];
    var food=pick(foods); var W=pick([250,300,400,500,600,750,800,1000]);
    var P=ri(420,2790)/100; var ans=u1R2(P*100/W);
    var ds=u1Pick3(ans,[
      {v:P/W, fb:"That is the price for 1 g. A unit price per 100 g must scale up to 100 g."},
      {v:P, fb:"That is the price of the whole package. A unit price divides the cost by the amount."},
      {v:P*100/(W+100), fb:"That divides by the wrong mass. Use the mass printed on the package."},
      {v:P*100/(W-100), fb:"That divides by the wrong mass. Use the mass printed on the package."}
    ],0.07);
    var opts=ds.map(function(d){ return {t:u1Dol(d.v)+" per 100 g", fb:d.fb}; });
    return mcq("A package of "+food+" has a mass of "+W+" g and costs "+u1Dol(P)+". What is the unit price per 100 g?",
      {t:u1Dol(ans)+" per 100 g", fb:"Yes: divide the total cost by the number of 100 g units in the package."}, opts,
      "\\[ \\begin{aligned} \\text{Number of 100 g units} &= "+W+" \\div 100 = "+fmt(W/100)+" \\\\ \\text{Unit price} &= "+u1DolM(P)+" \\div "+fmt(W/100)+" = "+u1DolM(ans)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ans)+" per 100 g</b>.",
      {mode:1,W:W,P:P});
  }
  if(mode===2){
    var packs=[["muffins","bakery"],["bagels","bakery"],["granola bars","grocery store"],["yogurt cups","grocery store"],["juice boxes","grocery store"],["tea bags","grocery store"]];
    var pk=pick(packs); var n=ri(4,12); var P2=ri(320,2390)/100; var ans2=u1R2(P2/n);
    var ds2=u1Pick3(ans2,[
      {v:P2, fb:"That is the price of the whole pack. A unit price divides the cost by the number of items."},
      {v:P2/(n-1), fb:"That divides by one item too few. Count every item in the pack."},
      {v:P2-P2/n, fb:"That is the cost of the pack with one item removed, not the cost of one item."},
      {v:P2/(n+1), fb:"That divides by one item too many. Count every item in the pack."}
    ],0.06);
    var opts2=ds2.map(function(d){ return {t:u1Dol(d.v)+" each", fb:d.fb}; });
    return mcq("A pack of "+n+" "+pk[0]+" at the "+pk[1]+" costs "+u1Dol(P2)+". What is the unit price for one "+pk[0].replace(/s$/,"")+"?",
      {t:u1Dol(ans2)+" each", fb:"Yes: unit price is total cost divided by the number of items."}, opts2,
      "\\[ \\begin{aligned} \\text{Unit price} &= \\frac{\\text{total cost}}{\\text{number of items}} = \\frac{"+fmtF(P2,2)+"}{"+n+"} \\\\ &= "+u1DolM(ans2)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ans2)+" each</b>.",
      {mode:2,n:n,P:P2});
  }
  var drinks=["apple juice","milk","iced tea","orange juice","sparkling water"];
  var drink=pick(drinks); var V=pick([1,1.5,2,3,4]); var P3=ri(280,1890)/100; var ans3=u1R2(P3/V);
  var ds3=u1Pick3(ans3,[
    {v:P3, fb:"That is the price of the whole container. A unit price divides the cost by the volume."},
    {v:P3*V, fb:"That multiplies by the volume. A unit price divides the cost by the volume."},
    {v:P3/(V+1), fb:"That divides by the wrong volume. Use the volume printed on the container."},
    {v:P3/2, fb:"That simply halves the total cost instead of dividing by the actual volume."}
  ],0.06);
  var opts3=ds3.map(function(d){ return {t:u1Dol(d.v)+" per litre", fb:d.fb}; });
  return mcq("A "+fmt(V)+" L bottle of "+drink+" costs "+u1Dol(P3)+". What is the unit price per litre?",
    {t:u1Dol(ans3)+" per litre", fb:"Yes: unit price is total cost divided by the number of litres."}, opts3,
    "\\[ \\begin{aligned} \\text{Unit price} &= \\frac{\\text{total cost}}{\\text{volume}} = \\frac{"+fmtF(P3,2)+"}{"+fmt(V)+"} \\\\ &= "+u1DolM(ans3)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ans3)+" per litre</b>.",
    {mode:3,V:V,P:P3});
}, ["Unit price means the cost for one standard amount of the item.", "Start by dividing the total cost by the quantity in the package."]);

E("u1-prefix-power", 1, ["3.3"], 1, "gen", function(){
  var prefs=[
    {name:"kilo", sym:"k", exp:3},
    {name:"hecto", sym:"h", exp:2},
    {name:"deca", sym:"da", exp:1},
    {name:"deci", sym:"d", exp:-1},
    {name:"centi", sym:"c", exp:-2},
    {name:"milli", sym:"m", exp:-3}
  ];
  var units=["metre","litre","gram"];
  var pr=pick(prefs); var un=pick(units); var mode=ri(1,3);
  function expStr(e){ return "\\(10^{"+e+"}\\)"; }
  if(mode===1){
    var others=prefs.filter(function(q){ return q.exp!==pr.exp; });
    var d1=pick(others); var rest=others.filter(function(q){ return q.exp!==d1.exp; }); var d2=pick(rest);
    var th=rest.filter(function(q){ return q.exp!==d2.exp; }); var d3=pick(th);
    return mcq("In the SI system, the prefix "+pr.name+"- stands for which power of ten? For example, one "+pr.name+un+" is that many "+un+"s.",
      {t:expStr(pr.exp), fb:"Yes: "+pr.name+"- means "+expStr(pr.exp)+" times the base unit."},
      [{t:expStr(d1.exp), fb:"That power belongs to the prefix "+d1.name+"-, not "+pr.name+"-."},
       {t:expStr(d2.exp), fb:"That power belongs to the prefix "+d2.name+"-, not "+pr.name+"-."},
       {t:expStr(d3.exp), fb:"That power belongs to the prefix "+d3.name+"-, not "+pr.name+"-."}],
      "SI prefixes name powers of ten. The prefix "+pr.name+"- means \\(10^{"+pr.exp+"}\\). The answer is <b>"+expStr(pr.exp)+"</b>.",
      {mode:1,p:pr.name});
  }
  if(mode===2){
    var o2=prefs.filter(function(q){ return q.exp!==pr.exp; });
    var e1=pick(o2); var r2=o2.filter(function(q){ return q.exp!==e1.exp; }); var e2=pick(r2);
    var r3=r2.filter(function(q){ return q.exp!==e2.exp; }); var e3=pick(r3);
    return mcq("A measurement is written as \\(10^{"+pr.exp+"}\\) "+un+"s. Which prefix gives this size of unit?",
      {t:pr.name+"-", fb:"Yes: "+pr.name+"- is the prefix for \\(10^{"+pr.exp+"}\\)."},
      [{t:e1.name+"-", fb:e1.name+"- stands for \\(10^{"+e1.exp+"}\\), not \\(10^{"+pr.exp+"}\\)."},
       {t:e2.name+"-", fb:e2.name+"- stands for \\(10^{"+e2.exp+"}\\), not \\(10^{"+pr.exp+"}\\)."},
       {t:e3.name+"-", fb:e3.name+"- stands for \\(10^{"+e3.exp+"}\\), not \\(10^{"+pr.exp+"}\\)."}],
      "Match the exponent to the prefix table: \\(10^{"+pr.exp+"}\\) matches "+pr.name+"-. The answer is <b>"+pr.name+"-</b>.",
      {mode:2,p:pr.name});
  }
  var mult=Math.pow(10,pr.exp);
  var big=pr.exp>0;
  var qtext=big?("How many "+un+"s are in one "+pr.name+un+"?"):("One "+pr.name+un+" is what fraction of a "+un+"? Write the matching value.");
  var correctT=big?(fmt(mult)+" "+un+"s"):("\\("+FR(1,Math.pow(10,-pr.exp))+"\\) of a "+un);
  var cand=big?[mult*10,mult/10,mult*100]:null;
  var opts;
  if(big){
    opts=cand.map(function(v,i){ return {t:fmt(v)+" "+un+"s", fb:["That is one power of ten too large. "+pr.name+"- means "+fmt(mult)+", not "+fmt(v)+".","That is one power of ten too small. "+pr.name+"- means "+fmt(mult)+", not "+fmt(v)+".","That is two powers of ten too large. "+pr.name+"- means "+fmt(mult)+"."][i]}; });
  } else {
    var den=Math.pow(10,-pr.exp);
    opts=[{t:"\\("+FR(1,den*10)+"\\) of a "+un, fb:"That denominator is one power of ten too large."},
          {t:"\\("+FR(den,1)+"\\) of a "+un, fb:"That flips the fraction: a "+pr.name+un+" is smaller than a "+un+", not larger."},
          {t:"\\("+FR(1,Math.max(den/10,1))+"\\) of a "+un, fb:"That denominator is one power of ten too small."}];
    if(den/10<1){ opts[2]={t:"\\(1\\) "+un, fb:"That says the two units are equal in size."}; }
  }
  return mcq(qtext,
    {t:correctT, fb:"Yes: "+pr.name+"- means \\(10^{"+pr.exp+"}\\), which gives this size."}, opts,
    "The prefix "+pr.name+"- means \\(10^{"+pr.exp+"}\\). So one "+pr.name+un+" equals "+(big?fmt(mult)+" "+un+"s":"\\("+FR(1,Math.pow(10,-pr.exp))+"\\) of a "+un)+". The answer is <b>"+correctT+"</b>.",
    {mode:3,p:pr.name});
}, ["Each SI prefix stands for a power of ten.", "Start by recalling the exponent for the prefix, then work out what size it gives."]);

E("u1-context-systems", 1, ["3.2","3.10"], 1, "var", varset([
  function(){ return mcq("A highway sign near St. John's shows that a town is 85 km away, and the speed limit is 100 km/h. Which measurement system is being used?",
    {t:"The SI system, because kilometres and kilometres per hour are SI units.", fb:"Yes: kilometre is an SI unit built from the metre."},
    [{t:"The imperial system, because roads and highways always use imperial units.", fb:"Canadian highway signs use kilometres, which belong to SI."},
     {t:"Both systems equally, because cars are made in many countries worldwide.", fb:"The units shown, km and km/h, are SI units only."},
     {t:"Neither system, because road signs are not really measurements at all.", fb:"Distances and speeds on signs are measurements, given here in SI units."}],
    "Kilometres are built from the metre by a power of ten, so they belong to SI. The answer is <b>the SI system</b>.", {}); },
  function(){ return mcq("A recipe from an American cookbook calls for 2 cups of flour and an oven temperature in degrees Fahrenheit. Which measurement system is being used?",
    {t:"The imperial system, because cups and degrees Fahrenheit are imperial units.", fb:"Yes: cups and Fahrenheit belong to the imperial family of units."},
    [{t:"The SI system, because cooking and baking always use SI units at home.", fb:"SI cooking measures would be grams, millilitres and degrees Celsius."},
     {t:"Both systems equally, because recipes freely mix units from both systems.", fb:"Both units named here, cups and Fahrenheit, are imperial."},
     {t:"Neither system, because recipes are not true measurements in any system.", fb:"Amounts and oven temperatures are measurements, given here in imperial units."}],
    "Cups and degrees Fahrenheit are imperial units. The answer is <b>the imperial system</b>.", {}); },
  function(){ return mcq("A pharmacy label shows a dose of 250 mg, and the pharmacist measures 5 mL of liquid medicine. Which measurement system is being used?",
    {t:"The SI system, because milligrams and millilitres are SI units.", fb:"Yes: both units use SI prefixes on base units."},
    [{t:"The imperial system, because medicine is measured in small amounts.", fb:"Small size does not make a unit imperial: mg and mL are SI."},
     {t:"Both systems equally, because a dose uses two different units together.", fb:"Both units named here are SI units."},
     {t:"Neither system, because health measures use their own system.", fb:"Health measures in Canada use SI units such as mg and mL."}],
    "Milligrams and millilitres are built from SI base units with prefixes. The answer is <b>the SI system</b>.", {}); },
  function(){ return mcq("At a lumber yard, a board is sold as 8 feet long and 2 inches by 4 inches in cross-section. Which measurement system is being used?",
    {t:"The imperial system, because feet and inches are imperial units.", fb:"Yes: feet and inches belong to the imperial system."},
    [{t:"The SI system, because lumber is a building material measured in SI.", fb:"The material does not choose the system: feet and inches are imperial."},
     {t:"Both systems equally, because boards are also sold in other sizes.", fb:"The units named here, feet and inches, are imperial only."},
     {t:"Neither system, because lumber trade sizes are just names, not units.", fb:"Feet and inches are real imperial units of length."}],
    "Feet and inches are imperial length units. The answer is <b>the imperial system</b>.", {}); },
  function(){ return mcq("A weather report for Newfoundland gives an overnight low of -6 degrees Celsius and 12 cm of snow. Which measurement system is being used?",
    {t:"The SI system, because degrees Celsius and centimetres are SI units.", fb:"Yes: Celsius and the centimetre both belong to SI."},
    [{t:"The imperial system, because weather used imperial units in the past.", fb:"Past practice does not change the system of the units shown: both are SI."},
     {t:"Both systems equally, because snow depth can be measured either way.", fb:"The units in the report, Celsius and centimetres, are SI."},
     {t:"Neither system, because weather reports have their own special units.", fb:"Weather in Canada is reported in SI units such as Celsius and centimetres."}],
    "Degrees Celsius and centimetres are SI units. The answer is <b>the SI system</b>.", {}); },
  function(){ return mcq("A driver in the United States fills a car with 12 gallons of gasoline and then drives 65 miles. Which measurement system is being used?",
    {t:"The imperial system, because gallons and miles are imperial units.", fb:"Yes: gallons and miles belong to the imperial family used in the US."},
    [{t:"The SI system, because driving always uses SI units in every country.", fb:"Driving in Canada uses SI, but gallons and miles are imperial."},
     {t:"Both systems equally, because the car also has other gauges.", fb:"The units named here, gallons and miles, are imperial."},
     {t:"Neither system, because travel and driving use their own units.", fb:"Gallons and miles are imperial units of volume and distance."}],
    "Gallons and miles are imperial units. The answer is <b>the imperial system</b>.", {}); }
]), ["Look at the units named in the scenario and ask which family they belong to.", "Start by listing the units in the scenario, then match each one to SI or imperial."]);

E("u1-approx-quick", 1, ["3.5","3.12"], 1, "gen", function(){
  var mode=ri(1,4);
  if(mode===1){
    var items=["ribbon","garden hose","picture frame width","bookshelf board","curtain width","table runner"];
    var it=pick(items); var n=ri(2,14); var ans=n*2.5;
    var _bo0=balOpts({t:fmt(ans), fb:"Yes: multiply the inches by about 2.5 to get centimetres."}, [{t:fmt(n*2), fb:"That uses 2 cm per inch. The given approximation is 2.5 cm per inch."},
       {t:fmt(n*3), fb:"That uses 3 cm per inch. The given approximation is 2.5 cm per inch."},
       {t:fmt(u1R2(n/2.5)), fb:"That divides by 2.5. Going from inches to centimetres makes the number larger, so multiply."}]); return mcq("A "+it+" measures "+n+" inches long. Using the approximation 1 inch is about 2.5 cm, about how long is it in centimetres?", _bo0[0], _bo0[1],
      "\\[ \\begin{aligned} \\text{Length} &\\approx "+n+" \\times 2.5 \\\\ &= "+fmt(ans)+" \\text{ cm} \\end{aligned} \\] The answer is <b>about "+fmt(ans)+" cm</b>.",
      {mode:1,n:n});
  }
  if(mode===2){
    var L=pick([4,8,12,16,20,24,40,60,80]); var gal=L/4;
    var _bo1=balOpts({t:fmt(gal), fb:"Yes: one quarter of the litres gives the approximate gallons."}, [{t:fmt(L/2), fb:"That takes one half of the litres. The given approximation uses one quarter."},
       {t:fmt(L), fb:"That keeps the same number. Litres and gallons are different sizes, so the number must change."},
       {t:fmt(L*4), fb:"That multiplies by 4. A gallon is larger than a litre, so the gallon count is smaller than the litre count."}]); return mcq("A fish tank holds "+L+" litres of water. Using the approximation 1 litre is about one quarter of a US gallon, about how many US gallons does the tank hold?", _bo1[0], _bo1[1],
      "\\[ \\begin{aligned} \\text{Gallons} &\\approx "+L+" \\times \\frac{1}{4} \\\\ &= "+fmt(gal)+" \\end{aligned} \\] The answer is <b>about "+fmt(gal)+" US gallons</b>.",
      {mode:2,L:L});
  }
  if(mode===3){
    var g=pick([2,3,4,5,6,8,10,12]); var L3=g*4;
    var _bo2=balOpts({t:fmt(L3), fb:"Yes: multiply the gallons by about 4 to get litres."}, [{t:fmt(g*2), fb:"That uses 2 litres per gallon. The given approximation is about 4 litres per gallon."},
       {t:fmt(g), fb:"That keeps the same number. A gallon is larger than a litre, so the litre count is larger."},
       {t:fmt(u1R2(g/4)), fb:"That divides by 4. Going from gallons to litres makes the number larger, so multiply."}]); return mcq("A boat fuel tank is labelled  "+g+" US gallons. Using the approximation 1 US gallon is about 4 litres, about how many litres does the tank hold?", _bo2[0], _bo2[1],
      "\\[ \\begin{aligned} \\text{Litres} &\\approx "+g+" \\times 4 \\\\ &= "+fmt(L3)+" \\end{aligned} \\] The answer is <b>about "+fmt(L3)+" litres</b>.",
      {mode:3,g:g});
  }
  var cm=pick([5,10,15,20,25,30,40,50]); var inch=cm/2.5;
  var _bo3=balOpts({t:fmt(inch), fb:"Yes: divide the centimetres by about 2.5 to get inches."}, [{t:fmt(cm*2.5), fb:"That multiplies by 2.5. Going from centimetres to inches makes the number smaller, so divide."},
     {t:fmt(cm), fb:"That keeps the same number. Inches and centimetres are different sizes, so the number must change."},
     {t:fmt(cm/2), fb:"That divides by 2. The given approximation is 2.5 cm per inch."}]); return mcq("A phone screen measures "+cm+" cm across. Using the approximation 1 inch is about 2.5 cm, about how wide is the screen in inches?", _bo3[0], _bo3[1],
    "\\[ \\begin{aligned} \\text{Inches} &\\approx "+cm+" \\div 2.5 \\\\ &= "+fmt(inch)+" \\end{aligned} \\] The answer is <b>about "+fmt(inch)+" inches</b>.",
    {mode:4,cm:cm});
}, ["Use the approximation given in the question, and check whether the number should grow or shrink.", "Start by deciding whether to multiply or divide by the approximation factor."]);

E("u1-rate-difference", 1, ["1.5"], 1, "var", varset([
  function(){ return mcq("At a bank, what does the selling rate for a foreign currency mean?",
    {t:"It is the rate the bank uses when it sells foreign currency to a customer.", fb:"Yes: selling describes what the bank does, selling currency to the customer."},
    [{t:"It is the rate the bank uses when it buys foreign currency back from a customer.", fb:"That describes the purchasing rate, where the bank does the buying."},
     {t:"It is the rate travellers use when they sell items while travelling on a trip.", fb:"The selling rate is set by the bank for currency exchange, not for selling items."},
     {t:"It is a fee that banks add to hotel rooms booked in another country.", fb:"The selling rate is about exchanging currency at a bank or exchange desk."}],
    "Exchange rates are named from the bank's point of view. When the bank sells foreign currency, it uses the selling rate. The answer is <b>the rate used when the bank sells foreign currency to a customer</b>.", {}); },
  function(){ return mcq("At a bank, what does the purchasing rate for a foreign currency mean?",
    {t:"It is the rate the bank uses when it purchases foreign currency from a customer.", fb:"Yes: purchasing describes what the bank does, buying currency from the customer."},
    [{t:"It is the rate the bank uses when it sells foreign currency to a customer in person.", fb:"That describes the selling rate, where the bank does the selling."},
     {t:"It is the price of goods in a foreign store, stated in Canadian dollars.", fb:"Store prices are separate: the purchasing rate is a bank exchange rate."},
     {t:"It is a discount given to customers on purchases made with a credit card abroad.", fb:"The purchasing rate is about exchanging currency, not card discounts."}],
    "Exchange rates are named from the bank's point of view. When the bank purchases foreign currency, it uses the purchasing rate. The answer is <b>the rate used when the bank purchases foreign currency from a customer</b>.", {}); },
  function(){ return mcq("Before a trip to the United States, Sam exchanges Canadian dollars for US dollars at a bank. Which rate does the bank use?",
    {t:"The selling rate, because the bank is selling US dollars to Sam.", fb:"Yes: the bank sells the foreign currency, so the selling rate applies."},
    [{t:"The purchasing rate, because Sam is purchasing US dollars.", fb:"Rates are named from the bank's side: the bank is selling, so it is the selling rate."},
     {t:"Either rate, because both give Sam exactly the same US dollars.", fb:"The two rates differ, so the choice changes how many US dollars Sam gets."},
     {t:"Neither rate, because trips abroad use a special travel rate only.", fb:"A bank exchange for a trip still uses the selling or purchasing rate."}],
    "Sam receives US dollars that the bank sells to him, so the bank's selling rate applies. The answer is <b>the selling rate</b>.", {}); },
  function(){ return mcq("After a trip, Priya brings leftover euros back to her bank and exchanges them for Canadian dollars. Which rate does the bank use?",
    {t:"The purchasing rate, because the bank is purchasing euros from Priya.", fb:"Yes: the bank buys the foreign currency, so the purchasing rate applies."},
    [{t:"The selling rate, because Priya is selling her euros.", fb:"Rates are named from the bank's side: the bank is purchasing, so it is the purchasing rate."},
     {t:"Either rate, because leftover amounts are too small to matter to the bank.", fb:"The rate still applies to any amount exchanged at the bank."},
     {t:"Neither rate, because euros cannot be exchanged at a bank after a trip.", fb:"Leftover foreign currency can be exchanged back at the purchasing rate."}],
    "The bank buys Priya's euros, so the bank's purchasing rate applies. The answer is <b>the purchasing rate</b>.", {}); },
  function(){ return mcq("A bank posts a selling rate of 1 US dollar = 1.38 Canadian dollars and a purchasing rate of 1 US dollar = 1.31 Canadian dollars. Why are the two rates different?",
    {t:"The gap between the rates is how the bank covers its costs and makes money on exchanges.", fb:"Yes: the bank sells high and buys low, and the difference is its margin."},
    [{t:"The selling rate is for new bills and the purchasing rate is for older bills only.", fb:"Bill condition does not set the two rates."},
     {t:"The two rates are for two different countries' dollars, one rate for buying and one for selling.", fb:"Both rates here are for the same US dollar."},
     {t:"The rates differ because of a printing error made at the bank when the rates were posted.", fb:"The gap is deliberate: it is the bank's margin on the exchange."}],
    "The bank sells a US dollar for $1.38 and buys one back for $1.31. The $0.07 gap covers costs and profit. The answer is <b>the gap is the bank's margin on exchanges</b>.", {}); },
  function(){ return mcq("Which statement about the two exchange rates at a bank is correct?",
    {t:"A customer gets fewer Canadian dollars back for foreign currency than the foreign currency cost to buy, because the purchasing rate is lower than the selling rate.", fb:"Yes: buying uses the higher selling rate and selling back uses the lower purchasing rate."},
    [{t:"A customer gets more Canadian dollars back for foreign currency than the foreign currency cost to buy, because the purchasing rate is higher than the selling rate.", fb:"The purchasing rate is the lower rate, so a round trip returns less."},
     {t:"The selling rate and the purchasing rate are always equal at any bank, so exchanging currency back returns the same Canadian dollars that were paid for the currency.", fb:"The rates differ: the gap is the bank's margin."},
     {t:"The purchasing rate is the rate a customer uses first when buying foreign currency for a trip, and the selling rate applies only when the trip is over.", fb:"Buying foreign currency uses the selling rate, from the bank's point of view."}],
    "Buying foreign currency uses the selling rate (higher) and selling it back uses the purchasing rate (lower), so a round trip returns fewer Canadian dollars. The answer is <b>the purchasing rate is lower than the selling rate</b>.", {}); }
]), ["Name the rates from the bank's point of view, not the customer's.", "Start by asking: in this exchange, is the bank selling currency or purchasing it?"]);

E("u1-best-buy-unit", 1, ["1.1","1.3"], 2, "gen", function(){
  var prods=[
    {name:"long grain rice", kind:"mass", unit:"g", sizes:[500,750,900,1000,1500,2000], per:"per 100 g"},
    {name:"dish soap", kind:"vol", unit:"mL", sizes:[500,650,750,900,1000,1250], per:"per 100 mL"},
    {name:"orange juice", kind:"vol", unit:"mL", sizes:[750,1000,1250,1500,1750,2000], per:"per 100 mL"},
    {name:"dog food", kind:"mass", unit:"g", sizes:[1000,1500,2000,3000,4000,6000], per:"per 100 g"},
    {name:"laundry detergent", kind:"vol", unit:"mL", sizes:[1000,1470,2000,2950,4430], per:"per 100 mL"},
    {name:"rolled oats", kind:"mass", unit:"g", sizes:[500,750,1000,1250,1500,2000], per:"per 100 g"}
  ];
  var pr=pick(prods);
  var sA=pick(pr.sizes); var sB=pick(pr.sizes); var g=0;
  while(sB===sA&&g++<40){ sB=pick(pr.sizes); } if(sB===sA){ sB=pr.sizes[(pr.sizes.indexOf(sA)+1)%pr.sizes.length]; }
  var pA=0, pB=0, uA=0, uB=0; g=0;
  do { pA=ri(290,2400)/100; pB=ri(290,2400)/100; uA=pA/(sA/100); uB=pB/(sB/100); g++; } while((Math.abs(uA-uB)<0.06||uA<0.15||uB<0.15)&&g<200);
  if(Math.abs(uA-uB)<0.06){ pB=u1R2(pB+1.00); uB=pB/(sB/100); }
  var aWins=uA<uB; var winLab=aWins?"Option A":"Option B";
  var winU=Math.min(uA,uB), loseU=Math.max(uA,uB);
  return mcq("Two sizes of "+pr.name+" are on the shelf. Option A: "+fmt(sA)+" "+pr.unit+" for "+u1Dol(pA)+". Option B: "+fmt(sB)+" "+pr.unit+" for "+u1Dol(pB)+". Based on unit price "+pr.per+", which is the better buy?",
    {t:winLab+", at "+u1Dol(u1R2(winU))+" "+pr.per, fb:"Yes: its unit price is lower, "+u1Dol(u1R2(winU))+" versus "+u1Dol(u1R2(loseU))+" "+pr.per+"."},
    [{t:(aWins?"Option B":"Option A")+", at "+u1Dol(u1R2(loseU))+" "+pr.per, fb:"Its unit price is higher, "+u1Dol(u1R2(loseU))+" versus "+u1Dol(u1R2(winU))+" "+pr.per+". Compare cost for the same amount."},
     {t:"Both options cost the same "+pr.per, fb:"The unit prices differ: "+u1Dol(u1R2(uA))+" for A and "+u1Dol(u1R2(uB))+" for B."},
     {t:"The unit prices cannot be compared because the package sizes are different", fb:"Different sizes are exactly why unit price is used: it puts both on the same amount."}],
    "\\[ \\begin{aligned} \\text{Unit price A} &= "+u1DolM(pA)+" \\div "+fmt(sA/100)+" = "+u1DolM(u1R2(uA))+" \\text{ "+pr.per+"} \\\\ \\text{Unit price B} &= "+u1DolM(pB)+" \\div "+fmt(sB/100)+" = "+u1DolM(u1R2(uB))+" \\text{ "+pr.per+"} \\end{aligned} \\] The lower unit price is the better buy on cost. The answer is <b>"+winLab+"</b>.",
    {sA:sA,sB:sB,pA:pA,pB:pB});
}, ["Put both options on the same amount before comparing prices.", "Start by finding the unit price of Option A, then do the same for Option B."]);

E("u1-promo-compare", 1, ["1.2"], 2, "gen", function(){
  var mode=ri(1,3);
  if(mode===1){
    var meats=["turkey breast","roast beef","smoked ham","chicken breast","salami","pastrami"];
    var meat=pick(meats);
    var a100=ri(115,340)/100; var perKgA=a100*10;
    var perKgB=ri(1050,3450)/100; var g=0;
    while(Math.abs(perKgA-perKgB)<1.20&&g++<200){ perKgB=ri(1050,3450)/100; }
    if(Math.abs(perKgA-perKgB)<1.20){ perKgB=u1R2(perKgA+2.50); }
    var aCheaper=perKgA<perKgB;
    return mcq("At a deli, sliced "+meat+" is priced two ways on two signs. Sign 1 shows "+u1Dol(a100)+" per 100 g. Sign 2 shows "+u1Dol(perKgB)+" per kilogram. Which sign gives the lower price for the same amount of meat?",
      {t:aCheaper?"Sign 1, the per 100 g price":"Sign 2, the per kilogram price", fb:"Yes: Sign 1 works out to "+u1Dol(u1R2(perKgA))+" per kilogram, compared with "+u1Dol(perKgB)+" per kilogram on Sign 2."},
      [{t:aCheaper?"Sign 2, the per kilogram price":"Sign 1, the per 100 g price", fb:"Put both on one kilogram first: Sign 1 is "+u1Dol(u1R2(perKgA))+" per kilogram and Sign 2 is "+u1Dol(perKgB)+" per kilogram."},
       {t:"Both signs give the same price per kilogram", fb:"Per kilogram, the prices are "+u1Dol(u1R2(perKgA))+" and "+u1Dol(perKgB)+", which differ."},
       {t:"The per 100 g sign always gives the lower price", fb:"A smaller pricing unit only looks smaller: convert it before deciding. Here per kilogram it is "+u1Dol(u1R2(perKgA))+"."}],
      "\\[ \\begin{aligned} \\text{Sign 1 per kilogram} &= "+u1DolM(a100)+" \\times 10 \\\\ &= "+u1DolM(u1R2(perKgA))+" \\end{aligned} \\] Compare "+u1Dol(u1R2(perKgA))+" per kilogram with "+u1Dol(perKgB)+" per kilogram. The answer is <b>"+(aCheaper?"Sign 1":"Sign 2")+"</b>.",
      {mode:1, shape:"mode-"+(1),a100:a100,perKgB:perKgB});
  }
  if(mode===2){
    var items=["bottles of shampoo","cans of soup","pairs of work socks","boxes of tea","jars of jam","tubes of toothpaste"];
    var it=pick(items); var p=pick([3.50,4.00,4.50,5.00,5.50,6.00,7.50,8.00]);
    var dealA=pick(["buy 2 get 1 free","buy 1 get 1 free","buy 3 get 1 free"]);
    var offB=pick([20,25,30,40,50]);
    var need=dealA==="buy 1 get 1 free"?4:(dealA==="buy 2 get 1 free"?3:4);
    var freeN=dealA==="buy 1 get 1 free"?2:(dealA==="buy 2 get 1 free"?1:1);
    var costA=(need-freeN)*p; var costB=u1R2(need*p*(1-offB/100));
    var g2=0; while(Math.abs(costA-costB)<0.50&&g2++<50){ offB=pick([20,25,30,40,50]); costB=u1R2(need*p*(1-offB/100)); }
    if(Math.abs(costA-costB)<0.50){ costB=u1R2(costA+1.25); }
    var aWins2=costA<costB;
    return mcq("A shopper needs "+need+" "+it+", each priced at "+u1Dol(p)+". Store A offers "+dealA+". Store B offers "+offB+"% off every item. Which offer costs less for the "+need+" items?",
      {t:aWins2?"Store A, the "+dealA+" offer":"Store B, the "+offB+"% off offer", fb:"Yes: Store A charges "+u1Dol(costA)+" in total and Store B charges "+u1Dol(costB)+" in total."},
      [{t:aWins2?"Store B, the "+offB+"% off offer":"Store A, the "+dealA+" offer", fb:"Work out both totals: Store A charges "+u1Dol(costA)+" and Store B charges "+u1Dol(costB)+"."},
       {t:"Both offers cost the same in total", fb:"The totals differ: "+u1Dol(costA)+" at Store A and "+u1Dol(costB)+" at Store B."},
       {t:"The offer with a free item always costs less", fb:"A free item deal can still lose to a large percent off: compare the two totals, "+u1Dol(costA)+" and "+u1Dol(costB)+"."}],
      "\\[ \\begin{aligned} \\text{Store A} &= "+(need-freeN)+" \\times "+u1DolM(p)+" = "+u1DolM(costA)+" \\\\ \\text{Store B} &= "+need+" \\times "+u1DolM(p)+" \\times "+fmt(1-offB/100)+" = "+u1DolM(costB)+" \\end{aligned} \\] The answer is <b>"+(aWins2?"Store A":"Store B")+"</b>.",
      {mode:2, shape:"mode-"+(2),dealA:dealA,offB:offB,p:p});
  }
  var item3=pick(["winter jacket","pair of boots","backpack","electric kettle","tool set","hockey bag"]);
  var P=pick([60,80,90,100,120,150,180,200]); var dOff=pick([10,15,20,25,30]); var pOff=pick([10,15,20,25,30,35,40]);
  var finalD=P-dOff; var finalP=u1R2(P*(1-pOff/100)); var g3=0;
  while(Math.abs(finalD-finalP)<1.00&&g3++<60){ pOff=pick([10,15,20,25,30,35,40]); finalP=u1R2(P*(1-pOff/100)); }
  if(Math.abs(finalD-finalP)<1.00){ finalP=u1R2(finalD+2.00); }
  var dWins=finalD<finalP;
  return mcq("A "+item3+" is priced at "+u1Dol(P)+". One store offers "+u1Dol(dOff)+" off. Another store offers "+pOff+"% off. Which offer gives the lower final price?",
    {t:dWins?"The "+u1Dol(dOff)+" off offer, at "+u1Dol(finalD):"The "+pOff+"% off offer, at "+u1Dol(finalP), fb:"Yes: the final prices are "+u1Dol(finalD)+" and "+u1Dol(finalP)+", and this offer gives the lower one."},
    [{t:dWins?"The "+pOff+"% off offer, at "+u1Dol(finalP):"The "+u1Dol(dOff)+" off offer, at "+u1Dol(finalD), fb:"Its final price is higher: compare "+u1Dol(finalD)+" with "+u1Dol(finalP)+"."},
     {t:"Both offers give the same final price", fb:"The final prices differ: "+u1Dol(finalD)+" versus "+u1Dol(finalP)+"."},
     {t:"The percent off offer always gives the lower price", fb:"Percent off depends on the starting price: here the two final prices are "+u1Dol(finalD)+" and "+u1Dol(finalP)+"."}],
    "\\[ \\begin{aligned} \\text{Dollars off} &= "+u1DolM(P)+" - "+u1DolM(dOff)+" = "+u1DolM(finalD)+" \\\\ \\text{Percent off} &= "+u1DolM(P)+" \\times "+fmt(1-pOff/100)+" = "+u1DolM(finalP)+" \\end{aligned} \\] The answer is <b>"+(dWins?"the dollars off offer":"the percent off offer")+"</b>.",
    {mode:3, shape:"mode-"+(3),P:P,dOff:dOff,pOff:pOff});
}, ["Promotions only look simple: turn each offer into an actual cost for the same amount.", "Start by working out the full cost under the first offer."]);

E("u1-percent-change", 1, ["1.4"], 2, "gen", function(){
  var mode=ri(1,2);
  var ctxs=[
    {name:"The monthly rent on an apartment", fmtC:function(v){ return u1Dol(v); }},
    {name:"The price of a winter coat", fmtC:function(v){ return u1Dol(v); }},
    {name:"A ferry fare", fmtC:function(v){ return u1Dol(v); }},
    {name:"A monthly phone plan", fmtC:function(v){ return u1Dol(v); }},
    {name:"The price of a used bicycle", fmtC:function(v){ return u1Dol(v); }},
    {name:"A weekly grocery bill total", fmtC:function(v){ return u1Dol(v); }}
  ];
  var cx=pick(ctxs); var O=pick([40,50,60,75,80,100,120,125,150,160,200,240,250,300,400,500,600,800]);
  var p=pick([10,12.5,15,20,25,30,40,50,60,75]); var inc=Math.random()<0.5;
  var N=u1R2(inc?O*(1+p/100):O*(1-p/100)); var diff=u1R2(Math.abs(N-O));
  if(mode===1){
    var wrongBase=u1R2(diff/N*100);
    var ds=u1Pick3(p,[
      {v:wrongBase, fb:"That divides the change by the new price. Percent change always divides by the original price."},
      {v:p+10, fb:"That adds 10 to the percent. Divide the change by the original price instead."},
      {v:100-p, fb:"That subtracts the percent from 100, which gives a share remaining, not the percent change."},
      {v:p/2, fb:"That halves the percent. Divide the full change by the original price."}
    ],0.9);
    var opts=ds.map(function(d){ return {t:fmt(d.v)+"%", fb:d.fb}; });
    var _bo0=balOpts({t:fmt(p)+"%", fb:"Yes: the change of "+cx.fmtC(diff)+" divided by the original "+cx.fmtC(O)+" gives "+fmt(p)+"%."}, opts); return mcq(cx.name+" changed from "+cx.fmtC(O)+" to "+cx.fmtC(N)+". What is the percent "+(inc?"increase":"decrease")+"?", _bo0[0], _bo0[1],
      "\\[ \\begin{aligned} \\text{Change} &= |"+fmtF(N,2)+" - "+fmtF(O,2)+"| = "+fmtF(diff,2)+" \\\\ \\text{Percent change} &= \\frac{"+fmtF(diff,2)+"}{"+fmtF(O,2)+"} \\times 100 = "+fmt(p)+"\\% \\end{aligned} \\] The answer is <b>"+fmt(p)+"% "+(inc?"increase":"decrease")+"</b>.",
      {mode:1, shape:"mode-"+(1),O:O,N:N});
  }
  var ans=N;
  var ds2=u1Pick3(ans,[
    {v:O+diff*2, fb:"That doubles the change. Apply the percent change once."},
    {v:inc?O-diff:O+diff, fb:"That moves the price in the wrong direction for a percent "+(inc?"increase":"decrease")+"."},
    {v:O+p, fb:"That adds the percent as dollars. A percent must be applied to the original price first."},
    {v:inc?u1R2(O*(1+p/100)+O*0.05):u1R2(O*(1-p/100)-O*0.05), fb:"That applies a different percent than the one given."}
  ],1.37);
  var opts2=ds2.map(function(d){ return {t:u1Dol(d.v), fb:d.fb}; });
  var _bo1=balOpts({t:u1Dol(ans), fb:"Yes: "+fmt(p)+"% of "+cx.fmtC(O)+" is "+cx.fmtC(diff)+", and the new amount follows from it."}, opts2); return mcq(cx.name+" was "+cx.fmtC(O)+". It then had a percent "+(inc?"increase":"decrease")+" of "+fmt(p)+"%. What is the new amount?", _bo1[0], _bo1[1],
    "\\[ \\begin{aligned} \\text{Change} &= "+fmt(p)+"\\% \\text{ of } "+fmtF(O,2)+" = "+fmtF(diff,2)+" \\\\ \\text{New amount} &= "+fmtF(O,2)+" "+(inc?"+":"-")+" "+fmtF(diff,2)+" = "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ans)+"</b>.",
    {mode:2, shape:"mode-"+(2),O:O,p:p,inc:inc?1:0});
}, ["Percent change is always measured against the original amount.", "Start by finding the size of the change, then compare it with the original amount."]);

E("u1-convert-rate", 1, ["1.6","1.5"], 2, "gen", function(){
  var curs=[
    {code:"USD", name:"US dollars", base:1.36},
    {code:"EUR", name:"euros", base:1.47},
    {code:"GBP", name:"British pounds", base:1.74}
  ];
  var cu=pick(curs);
  var mode=ri(1,2);
  var sell=u1R2(cu.base+ri(-5,5)/100); if(sell<=0.2) sell=cu.base;
  var purch=u1R2(sell-ri(4,9)/100); if(purch<=0) purch=u1R2(sell-0.05);
  if(mode===1){
    var amtCAD=pick([150,200,250,300,400,500,600,750,800,1000,1200]);
    var ansF=u1R2(amtCAD/sell);
    var ds=u1Pick3(ansF,[
      {v:u1R2(amtCAD/purch), fb:"That uses the purchasing rate. When the bank sells foreign currency to you, it uses the selling rate."},
      {v:u1R2(amtCAD*sell), fb:"That multiplies by the rate. To turn Canadian dollars into the foreign currency, divide by the rate."},
      {v:u1R2(amtCAD/purch*sell), fb:"That mixes the two posted rates together. Use only the selling rate for this exchange."}
    ],1.83);
    var optsA=ds.map(function(d){ return {t:fmtF(d.v,2)+" "+cu.code, fb:d.fb}; });
    return mcq("A bank posts: selling rate 1 "+cu.code+" = "+fmtF(sell,2)+" CAD, purchasing rate 1 "+cu.code+" = "+fmtF(purch,2)+" CAD. Before a trip, a traveller exchanges "+u1Dol(amtCAD)+" for "+cu.name+". How much foreign currency does the traveller receive?",
      {t:fmtF(ansF,2)+" "+cu.code, fb:"Yes: buying foreign currency uses the selling rate, and Canadian dollars are divided by that rate."}, optsA,
      "\\[ \\begin{aligned} \\text{Foreign currency} &= \\frac{\\text{Canadian dollars}}{\\text{selling rate}} = \\frac{"+fmtF(amtCAD,2)+"}{"+fmtF(sell,2)+"} \\\\ &= "+fmtF(ansF,2)+" \\text{ "+cu.code+"} \\end{aligned} \\] The answer is <b>"+fmtF(ansF,2)+" "+cu.code+"</b>.",
      {mode:1, shape:"mode-"+(1),cu:cu.code,sell:sell});
  }
  var amtFor=pick([80,100,120,150,200,250,300,400,500,600]);
  var ansC=u1R2(amtFor*purch);
  var dsB=u1Pick3(ansC,[
    {v:u1R2(amtFor*sell), fb:"That uses the selling rate. When the bank purchases foreign currency back, it uses the purchasing rate."},
    {v:u1R2(amtFor/purch), fb:"That divides by the rate. Foreign currency turns into Canadian dollars by multiplying by the rate."},
    {v:u1R2(amtFor/purch*2), fb:"That applies the rate twice in the wrong way. Multiply the foreign amount by the rate once."}
  ],1.83);
  var optsB=dsB.map(function(d){ return {t:u1Dol(d.v), fb:d.fb}; });
  return mcq("A bank posts: selling rate 1 "+cu.code+" = "+fmtF(sell,2)+" CAD, purchasing rate 1 "+cu.code+" = "+fmtF(purch,2)+" CAD. After a trip, a traveller exchanges "+fmt(amtFor)+" "+cu.code+" back into Canadian dollars. How much does the traveller receive?",
    {t:u1Dol(ansC), fb:"Yes: selling foreign currency back uses the purchasing rate, and the foreign amount is multiplied by that rate."}, optsB,
    "\\[ \\begin{aligned} \\text{Canadian dollars} &= \\text{foreign amount} \\times \\text{purchasing rate} \\\\ &= "+fmt(amtFor)+" \\times "+fmtF(purch,2)+" = "+fmtF(ansC,2)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ansC)+"</b>.",
    {mode:2, shape:"mode-"+(2),cu:cu.code,purch:purch});
}, ["Decide which rate applies first, then decide whether to multiply or divide.", "Start by asking whether the bank is selling foreign currency or purchasing it in this exchange."]);

E("u1-systems-origins", 1, ["3.1","3.8","3.9"], 2, "var", varset([
  function(){ return mcq("Why is the SI system described as a base ten system?",
    {t:"Each larger or smaller unit differs from the next by a power of ten, so converting means moving the decimal place.", fb:"Yes: SI unit sizes step by tens, hundreds and thousands."},
    [{t:"It has exactly ten units in total for all measurements, and those ten units cover every kind of measure.", fb:"SI has many units: the base ten idea is about the size steps, not a count of units."},
     {t:"It was designed in the year 1910 by ten countries working together, and it is named for the ten countries involved.", fb:"The date and the count of countries are not the reason for the name base ten."},
     {t:"Every SI measurement must be written with ten digits, no matter what is being measured or how large it is.", fb:"Measurements can be short: the size steps between units are what follow powers of ten."}],
    "In SI, neighbouring units differ by powers of ten (10, 100, 1000 and their fractions), so conversions move the decimal place. The answer is <b>unit sizes step by powers of ten</b>.", {}); },
  function(){ return mcq("How was the SI system developed?",
    {t:"It was created in France as a standard system built on the metre, designed so units would relate to each other by powers of ten.", fb:"Yes: SI grew out of the metric system created in France in the 1790s."},
    [{t:"It grew slowly from body measures such as thumbs, feet and arm spans over many centuries, changing gradually with everyday use over time.", fb:"That describes the older imperial measures: SI was designed deliberately as a standard."},
     {t:"It was copied from the system used in the United States in 1976 and then adopted, mostly unchanged, by country after country.", fb:"The United States uses imperial-style customary units: SI came from France much earlier."},
     {t:"It was set by one king who declared his own foot as the standard unit for every measure used anywhere in his kingdom.", fb:"A ruler's body set some old measures: SI was built on the metre instead."}],
    "SI was developed in France as a planned standard system based on the metre, with units related by powers of ten. The answer is <b>created in France as a standard system built on the metre</b>.", {}); },
  function(){ return mcq("How was the imperial system developed?",
    {t:"It grew over centuries in Britain from traditional measures, many based on the human body and everyday objects, and was later written into law.", fb:"Yes: measures like the inch, foot and yard began as traditional and body based measures."},
    [{t:"It was designed in France in the 1790s as a brand new system, made deliberately so that all of its units would step by powers of ten.", fb:"That describes the SI (metric) system, not imperial."},
     {t:"It was invented by scientists working together in a laboratory in the 1960s, and it spread quickly from there across the whole world.", fb:"Imperial measures are far older and grew from everyday practice."},
     {t:"It was created so that every unit would be exactly ten times the next one, in both directions, so that converting between units would always be simple.", fb:"Imperial steps are irregular (12 inches in a foot, 3 feet in a yard), not tens."}],
    "Imperial measures developed gradually in Britain from body based and traditional measures before being standardized in law. The answer is <b>it grew from traditional and body based measures in Britain</b>.", {}); },
  function(){ return mcq("Which statement correctly compares the American (US) gallon and the British (imperial) gallon?",
    {t:"The imperial gallon is larger: it is about 4.55 litres, while the US gallon is about 3.79 litres.", fb:"Yes: an imperial gallon holds roughly three quarters of a litre more."},
    [{t:"The US gallon is larger: it is about 4.55 litres, while the imperial gallon is about 3.79 litres.", fb:"That swaps the two sizes: the imperial gallon is the larger one."},
     {t:"Both gallons are exactly the same size, at about 4 litres each, in both countries.", fb:"They differ by about 0.76 litres, which matters when fuel or liquids are measured."},
     {t:"The imperial gallon is exactly twice the size of the US gallon, litre for litre.", fb:"The imperial gallon is larger, but only by about a fifth, not double."}],
    "An imperial gallon is about 4.55 L and a US gallon is about 3.79 L, so the imperial gallon is larger. The answer is <b>the imperial gallon is larger, about 4.55 L versus 3.79 L</b>.", {}); },
  function(){ return mcq("A Canadian shipping clerk reads that a load is 1 ton in the United States and 1 ton in Britain. Which statement is correct?",
    {t:"The British (long) ton is heavier at 2240 pounds, while the American (short) ton is 2000 pounds.", fb:"Yes: the two tons differ by 240 pounds."},
    [{t:"The American (short) ton is heavier at 2240 pounds, while the British (long) ton is 2000 pounds.", fb:"That swaps the two: long ton 2240 lb is British, short ton 2000 lb is American."},
     {t:"Both tons are exactly 2000 pounds each, so the two loads are exactly equal.", fb:"Only the US short ton is 2000 lb: the British long ton is 2240 lb."},
     {t:"A ton in both countries means exactly 1000 kilograms, the same as a metric tonne.", fb:"1000 kg is a metric tonne, a different unit from either ton described here."}],
    "US short ton = 2000 lb. British long ton = 2240 lb. The answer is <b>the British long ton is heavier, 2240 lb versus 2000 lb</b>.", {}); },
  function(){ return mcq("Which statement correctly compares American and British imperial measures for a bushel, a unit once used for grain?",
    {t:"The imperial bushel is slightly larger than the US bushel, so the same count of bushels holds more grain in imperial measure.", fb:"Yes: the imperial bushel is about 36.4 litres and the US bushel is about 35.2 litres."},
    [{t:"The US bushel is much larger, holding about twice the imperial bushel by volume, so the same harvest is counted in far fewer bushels.", fb:"The imperial bushel is slightly larger, and the difference is small, not double."},
     {t:"A bushel is a unit of mass in both systems, equal to exactly 50 pounds of grain, the same weight in either country.", fb:"A bushel measures volume (grain capacity), not a fixed mass."},
     {t:"Both bushels are identical in size because all imperial units match their US versions exactly, the same in every case.", fb:"Several units differ between the two systems, including gallons, bushels and tons."}],
    "Imperial bushel is about 36.4 L and US bushel is about 35.2 L, so the imperial one is slightly larger. The answer is <b>the imperial bushel is slightly larger</b>.", {}); }
]), ["Sort the facts by system first: planned base ten SI versus traditional imperial, then American versus British versions.", "Start by asking which system, or which country's version, each fact belongs to."]);

E("u1-decimals-fractions-why", 1, ["3.4","3.11"], 2, "var", varset([
  function(){ return mcq("Why are measurements in the SI system usually written with decimals, such as 1.75 m?",
    {t:"SI units step by powers of ten, so a part of a larger unit is naturally written as a decimal of that unit.", fb:"Yes: tenths, hundredths and thousandths line up with the SI unit steps."},
    [{t:"Decimals are used because SI rulers have no marks at all between whole units on their edges.", fb:"SI rulers have fine marks: decimals come from the power of ten structure."},
     {t:"Decimals are used because fractions are banned in Canadian schools and in all SI countries.", fb:"Fractions are used often: SI structure is what favours decimals."},
     {t:"Decimals are used because SI numbers must always have two decimal places, in every subject and at every level.", fb:"SI values can have any number of decimal places: the point is the base ten steps."}],
    "Because SI units grow and shrink by powers of ten, parts of a unit fit the decimal system directly. The answer is <b>SI steps by powers of ten, so parts of a unit are decimals</b>.", {}); },
  function(){ return mcq("A length is measured as 2.375 m. A student rewrites it as 237.5 cm. Which statement explains why this rewriting is simple in SI?",
    {t:"Centimetres are hundredths of a metre, so converting only moves the decimal place two steps.", fb:"Yes: 1 m = 100 cm, a power of ten, so the digits stay the same."},
    [{t:"The rewriting is simple because metres and centimetres are exactly the same size of unit.", fb:"They differ by a factor of 100: the digits shift because 100 is a power of ten."},
     {t:"The rewriting works because 2.375 was measured with a special ruler made only for that one length.", fb:"Any SI length converts this way: no special tool is involved."},
     {t:"The rewriting works because centimetres are an imperial unit used in Britain.", fb:"Centimetres are an SI unit: that is why the power of ten step applies."}],
    "\\[ 2.375 \\text{ m} \\times 100 = 237.5 \\text{ cm} \\] Multiplying by 100 only moves the decimal place. The answer is <b>centimetres are hundredths of a metre, so only the decimal place moves</b>.", {}); },
  function(){ return mcq("Why are measurements in the imperial system often written with fractions, such as \\(2\\frac{3}{4}\\) inches?",
    {t:"Imperial units divide into halves, quarters and smaller equal parts, and tools like tape measures are marked in those fractions.", fb:"Yes: an inch is commonly split into halves, quarters, eighths and sixteenths."},
    [{t:"Fractions are used because imperial units step by powers of ten, just like the units of the SI system do everywhere.", fb:"Powers of ten describe SI: imperial steps are 12, 3, 16 and other irregular numbers."},
     {t:"Fractions are used because decimal numbers had not been invented yet anywhere in the world at that time in history.", fb:"Decimals existed while imperial measures were in use: the fraction habit comes from how the units divide."},
     {t:"Fractions are used because inches cannot be measured accurately in any other way, so tapes have always been marked in fractions.", fb:"Inches can be measured finely: they are marked in fractions such as sixteenths."}],
    "Imperial units are traditionally divided into halves and quarters, and measuring tools are marked that way, so fractions are the natural form. The answer is <b>imperial units divide into halves and quarters, and tools are marked in fractions</b>.", {}); },
  function(){ return mcq("A carpenter reads a tape measure mark halfway between \\(\\frac{1}{2}\\) inch and \\(\\frac{3}{4}\\) inch. Which statement fits imperial measuring practice?",
    {t:"The mark is \\(\\frac{5}{8}\\) inch, found by working with the fraction divisions marked on the tape.", fb:"Yes: eighths sit between quarters on an imperial tape, and the middle of 1/2 and 3/4 is 5/8."},
    [{t:"The mark is 0.625 cm, read directly as a decimal of a centimetre on the tape's metric edge.", fb:"The tape is in inches: 5/8 inch is the reading, and the unit stays inches."},
     {t:"The mark cannot be named at all, because tape measures only ever show whole inches.", fb:"Imperial tapes are marked in fractions of an inch, including eighths."},
     {t:"The mark is \\(\\frac{2}{3}\\) inch, found by averaging the denominators of the neighbouring marks.", fb:"Averaging denominators is not how fractions add: the midpoint of 1/2 and 3/4 is 5/8."}],
    "Halfway between \\(\\frac{4}{8}\\) and \\(\\frac{6}{8}\\) is \\(\\frac{5}{8}\\). The answer is <b>\\(\\frac{5}{8}\\) inch</b>.", {}); },
  function(){ return mcq("A recipe written for imperial measures calls for \\(\\frac{3}{4}\\) cup, while a metric recipe calls for 180 mL. Which statement best explains the different forms?",
    {t:"Imperial amounts are traditionally built from repeated halving (halves, quarters), while SI amounts use base ten units that suit decimal numbers.", fb:"Yes: each system writes amounts in the form its unit divisions favour."},
    [{t:"The imperial recipe is simply older, and old recipes could not use numbers above one half because such numbers had not been invented yet anywhere.", fb:"Old recipes used many amounts: the fraction form comes from halving divisions."},
     {t:"The metric recipe uses millilitres only because cups were outlawed in Canada, and cooks were forced to change all their recipes overnight.", fb:"Cups are still used in Canada: millilitres are simply the SI unit."},
     {t:"The two forms are equal because 3/4 always means 180 of any unit, and a fraction of one unit is the same amount in any other unit too.", fb:"A fraction of a cup and a number of millilitres are different kinds of amounts."}],
    "Imperial measures divide by halving, which suits fractions; SI measures divide by tens, which suits decimals and prefixed units like millilitres. The answer is <b>halving divisions suit fractions, base ten divisions suit decimals</b>.", {}); },
  function(){ return mcq("Which example best shows why decimals suit SI measuring?",
    {t:"A mass of 0.5 kg, 1.5 kg and 2.25 kg can be compared and added directly because the decimal parts are tenths and hundredths of a kilogram.", fb:"Yes: decimal parts line up by place value, which matches SI base ten steps."},
    [{t:"A length of \\(1\\frac{7}{16}\\) inches shows decimals at work on a tape measure, because the fraction part is really a decimal in disguise on any tape measure.", fb:"That is a fraction on an imperial tape, not a decimal in SI."},
     {t:"A volume of 3 gallons shows decimals at work because gallons divide evenly by ten, just like litres do in the SI system.", fb:"Gallons do not divide by ten, and 3 gallons shows no decimal at all."},
     {t:"A temperature of 72 degrees Fahrenheit shows decimals in SI, because Fahrenheit is an SI temperature scale used worldwide.", fb:"Fahrenheit is imperial, and the value shown has no decimal part."}],
    "Decimals line up by place value (tenths, hundredths), matching how SI units step by tens. The answer is <b>decimal masses in kilograms that compare and add by place value</b>.", {}); }
]), ["Match the number form to the way the system's units divide.", "Start by asking: does this system split units by tens or by halving?"]);

E("u1-temp-convert", 1, ["3.6","3.13"], 2, "gen", function(){
  var toF=Math.random()<0.5;
  function r1(x){ return Math.round(x*10)/10; }
  function candObjs(ans, arr){ var out=[]; var used={}; used[fmt(ans)]=1; for(var i=0;i<arr.length&&out.length<3;i++){ var v=arr[i].v; var g=0; while(used[fmt(v)]&&g++<80){ v=r1(v+1); } if(!used[fmt(v)]){ used[fmt(v)]=1; out.push({t:fmt(v), fb:arr[i].fb}); } } return out; }
  if(toF){
    var C=ri(-25,42); var F=r1(C*9/5+32);
    var _bo0=balOpts({t:fmt(F), fb:"Yes: multiply by 9/5 and then add 32."}, candObjs(F,[
        {v:C+32, fb:"That adds 32 but leaves out the 9/5 scaling step."},
        {v:r1(C*9/5), fb:"That scales by 9/5 but leaves out adding 32."},
        {v:r1(C*5/9+32), fb:"That uses 5/9, the fraction for the reverse direction."},
        {v:2*C+30, fb:"That is a rough doubling estimate, not the conversion formula result."}
      ])); var q=mcq("The temperature outside is "+C+" degrees Celsius. Convert this temperature to degrees Fahrenheit.", _bo0[0], _bo0[1],
      "\\[ \\begin{aligned} F &= \\frac{9}{5}C + 32 \\\\ &= \\frac{9}{5}("+C+") + 32 \\\\ &= "+fmt(F)+" \\end{aligned} \\] The answer is <b>"+fmt(F)+" degrees Fahrenheit</b>.",
      {dir:"CtoF", shape:"dir-"+("CtoF"),C:C});
    q.figure=u1Thermo(C,true);
    return q;
  }
  var F2=ri(-13,108); var C2=r1((F2-32)*5/9);
  var _bo1=balOpts({t:fmt(C2), fb:"Yes: subtract 32 and then multiply by 5/9."}, candObjs(C2,[
      {v:F2-32, fb:"That subtracts 32 but leaves out the 5/9 scaling step."},
      {v:r1(F2*5/9), fb:"That scales first: the formula subtracts 32 before multiplying by 5/9."},
      {v:r1((F2-32)*9/5), fb:"That uses 9/5, the fraction for the reverse direction."},
      {v:r1((F2-30)/2), fb:"That is a rough halving estimate, not the conversion formula result."}
    ])); var q2=mcq("A weather report from the United States gives a temperature of "+F2+" degrees Fahrenheit. Convert this temperature to degrees Celsius, to one decimal place.", _bo1[0], _bo1[1],
    "\\[ \\begin{aligned} C &= \\frac{5}{9}(F - 32) \\\\ &= \\frac{5}{9}("+F2+" - 32) \\\\ &= "+fmt(C2)+" \\end{aligned} \\] The answer is <b>"+fmt(C2)+" degrees Celsius</b>.",
    {dir:"FtoC", shape:"dir-"+("FtoC"),F:F2});
  q2.figure=u1Thermo(F2,false);
  return q2;
}, ["Use the temperature formula for the direction asked, in the right order of steps.", "Start by writing the formula, then substitute the given temperature."]);

E("u1-length-convert", 1, ["3.6","3.13"], 2, "gen", function(){
  var mode=ri(1,4);
  function numOpts(ans, cands, dec, suffix){
    var used={}; used[fmtF(ans,dec)]=1; var out=[];
    for(var i=0;i<cands.length&&out.length<3;i++){ var v=cands[i].v; var g=0; while(used[fmtF(v,dec)]&&g++<80){ v=Math.round((v+Math.pow(10,-dec))*Math.pow(10,dec))/Math.pow(10,dec); } if(!used[fmtF(v,dec)]&&v>0){ used[fmtF(v,dec)]=1; out.push({t:fmtF(v,dec)+suffix, fb:cands[i].fb}); } }
    return out;
  }
  if(mode===1||mode===2){
    var inches=pick([2,3,4,5,6,7,8,9,10,11,12,14,15,16,18,20,22,24,26,28,30,36]); var cm=u1R2(inches*2.54);
    if(mode===1){
      var q=mcq("A shelf board is "+inches+" inches long. Convert this length to centimetres, using 1 inch = 2.54 cm.",
        {t:fmtF(cm,2), fb:"Yes: multiply inches by 2.54 to get centimetres."},
        numOpts(cm,[
          {v:inches/2.54, fb:"That divides by 2.54. Centimetres are smaller units, so the count grows: multiply."},
          {v:inches*2.5, fb:"That uses the approximation 2.5. This question gives the exact rate 2.54."},
          {v:inches+2.54, fb:"That adds the rate. A conversion multiplies the length by the rate."}
        ],2,""),
        "\\[ \\begin{aligned} \\text{Length} &= "+inches+" \\times 2.54 \\\\ &= "+fmtF(cm,2)+" \\text{ cm} \\end{aligned} \\] The answer is <b>"+fmtF(cm,2)+" cm</b>.",
        {mode:1,inches:inches});
      q.figure=u1Bar(inches,"inches",32);
      return q;
    }
    var q2=mcq("A ribbon is "+fmtF(cm,2)+" cm long. Convert this length to inches, using 1 inch = 2.54 cm.",
      {t:fmtF(inches,2), fb:"Yes: divide centimetres by 2.54 to get inches."},
      numOpts(inches,[
        {v:cm*2.54, fb:"That multiplies by 2.54. Inches are larger units, so the count shrinks: divide."},
        {v:cm/2.5, fb:"That uses the approximation 2.5. This question gives the exact rate 2.54."},
        {v:cm-2.54, fb:"That subtracts the rate. A conversion divides the length by the rate here."}
      ],2,""),
      "\\[ \\begin{aligned} \\text{Length} &= "+fmtF(cm,2)+" \\div 2.54 \\\\ &= "+fmt(inches)+" \\text{ inches} \\end{aligned} \\] The answer is <b>"+fmt(inches)+" inches</b>.",
      {mode:2,cm:cm});
    q2.figure=u1Bar(cm,"cm",80);
    return q2;
  }
  if(mode===3){
    var miles=pick([5,10,15,20,25,30,35,40,45,50,55,60,70,80,90,100]); var km=u1R2(miles*1.609);
    var q3=mcq("A road trip leg in the United States is "+miles+" miles. Convert this distance to kilometres, using 1 mile = 1.609 km. Give the answer to one decimal place.",
      {t:fmtF(km,1), fb:"Yes: multiply miles by 1.609 to get kilometres."},
      numOpts(km,[
        {v:miles/1.609, fb:"That divides by 1.609. Kilometres are smaller units, so the count grows: multiply."},
        {v:miles*1.6, fb:"That uses a rounded rate. This question gives the rate 1.609, which changes the one decimal answer."},
        {v:miles+1.609, fb:"That adds the rate. A conversion multiplies the distance by the rate."}
      ],1,""),
      "\\[ \\begin{aligned} \\text{Distance} &= "+miles+" \\times 1.609 \\\\ &= "+fmtF(km,1)+" \\text{ km} \\end{aligned} \\] The answer is <b>"+fmtF(km,1)+" km</b>.",
      {mode:3,miles:miles});
    q3.figure=u1Bar(miles,"miles",110);
    return q3;
  }
  var km2=pick([8,16,24,32,40,48,56,64,72,80,88,96,104,120,136,160]); var mi=u1R2(km2/1.609);
  var q4=mcq("A cycling route in Newfoundland is "+km2+" km long. Convert this distance to miles, using 1 mile = 1.609 km. Give the answer to one decimal place.",
    {t:fmtF(mi,1), fb:"Yes: divide kilometres by 1.609 to get miles."},
    numOpts(mi,[
      {v:km2*1.609, fb:"That multiplies by 1.609. Miles are larger units, so the count shrinks: divide."},
      {v:km2/1.6, fb:"That uses a rounded rate. This question gives the rate 1.609, which changes the one decimal answer."},
      {v:km2-1.609, fb:"That subtracts the rate. A conversion divides the distance by the rate here."}
    ],1,""),
    "\\[ \\begin{aligned} \\text{Distance} &= "+km2+" \\div 1.609 \\\\ &= "+fmtF(mi,1)+" \\text{ miles} \\end{aligned} \\] The answer is <b>"+fmtF(mi,1)+" miles</b>.",
    {mode:4,km:km2});
  q4.figure=u1Bar(km2,"km",170);
  return q4;
}, ["Set up a proportion with the given rate, and check whether the count should grow or shrink.", "Start by writing the given rate as a multiplication or division step."]);

E("u1-best-buy-judgement", 1, ["1.3","1.2"], 2, "var", varset([
  function(){ return mcq("A single student needs 500 g of cheddar for the week. A 500 g block costs $6.50. A 2 kg block has a lower unit price but costs $22.00, and cheese often spoils before this student can finish a large block. Which choice is the best buy for this student, and why?",
    {t:"The 500 g block, because paying for cheese that spoils wastes money even at a lower unit price.", fb:"Yes: best buy considers quantity needed and waste, not unit price alone."},
    [{t:"The 2 kg block, because the lower unit price always makes it the best buy, whatever the household.", fb:"Unit price is only one factor: spoiled cheese has no value to the buyer."},
     {t:"The 2 kg block, because a larger package is always fresher than a smaller one on the shelf.", fb:"Package size does not guarantee freshness, and unused cheese may spoil."},
     {t:"Both are equal buys, because cheese is cheese and the block size makes no difference at all.", fb:"The total cost and the amount actually used differ, so the buys are not equal here."}],
    "Best buy weighs cost with quantity needed and waste. Cheese that spoils is money lost, so the smaller block fits this student's need. The answer is <b>the 500 g block, because unused bulk cheese would spoil</b>.", {}); },
  function(){ return mcq("Two pairs of work boots have similar prices per pair. Pair A is a basic brand that usually lasts one season on a work site. Pair B costs a little more and usually lasts three seasons. Which statement gives the best buying advice?",
    {t:"Pair B can be the best buy because lasting three seasons lowers the cost per season, even at a higher price.", fb:"Yes: quality and how long an item lasts are part of best buy."},
    [{t:"Pair A is the best buy because it has the lower shelf price, full stop, and no other fact about the boots matters.", fb:"Shelf price alone ignores how soon the boots must be replaced."},
     {t:"Neither pair can be judged at all, because boots are not sold by weight like groceries are.", fb:"Best buy judgement uses quality and lifespan for items like boots, not only unit price."},
     {t:"Pair B is the best buy only if it also comes in more colours and styles than Pair A does.", fb:"Colour choice does not lower the cost per season: lifespan does."}],
    "Cost per season matters: a longer lasting pair can cost less over time despite a higher price. The answer is <b>Pair B, because its longer life lowers the cost per season</b>.", {}); },
  function(){ return mcq("A family uses about 4 rolls of paper towel a month and has very little storage space. A 12 roll pack has the lowest unit price per roll. A 4 roll pack costs more per roll. Which advice is soundest?",
    {t:"The 4 roll pack may suit this family better: it matches monthly use and the storage they actually have.", fb:"Yes: quantity needed and storage space are real best buy factors."},
    [{t:"The 12 roll pack, because the lowest unit price settles every buying decision a family makes at the store.", fb:"Unit price matters, but unusable storage and tied up cash also count."},
     {t:"The 12 roll pack, because paper towel expires within a month and must be used up quickly.", fb:"Paper towel keeps well: the issue here is use rate and storage, not expiry."},
     {t:"Buy neither pack until prices drop further, even if that means waiting weeks for a sale.", fb:"Waiting is not a comparison of the two buys on offer for a needed item."}],
    "Best buy includes how much is needed and whether it can be stored. The answer is <b>the 4 roll pack can be the better fit for this family's use and storage</b>.", {}); },
  function(){ return mcq("Deli turkey is priced at $2.40 per 100 g at one counter and $24.00 per kilogram at another. A shopper says the first counter is far cheaper because 2.40 is much smaller than 24.00. Which response is correct?",
    {t:"The two prices are equal per kilogram, so the shopper should choose by freshness and quality instead of price.", fb:"Yes: $2.40 per 100 g times 10 is $24.00 per kilogram, exactly the second price."},
    [{t:"The shopper is right: the first counter charges about one tenth as much as the second counter does.", fb:"The pricing units differ: per 100 g must be scaled by 10 before comparing with per kilogram."},
     {t:"The second counter is cheaper, because kilogram prices are always lower than prices charged per gram anywhere.", fb:"Per kilogram, both prices are $24.00 here: neither is cheaper on price."},
     {t:"The prices cannot be compared at all because the units differ completely between the two counters.", fb:"They can be compared by converting one: $2.40 per 100 g equals $24.00 per kilogram."}],
    "\\[ 2.40 \\times 10 = 24.00 \\] The per 100 g price converts to $24.00 per kilogram, matching the other counter. The answer is <b>the prices are equal, so choose by quality factors</b>.", {}); },
  function(){ return mcq("A store advertises buy 2 get 1 free on fresh berries. A shopper who lives alone usually eats one pack before berries go soft. Which judgement is best?",
    {t:"The deal only saves money if the extra packs get eaten: for this shopper, one pack at regular price may be the better buy.", fb:"Yes: a promotion has no value when the free items spoil unused."},
    [{t:"The deal is automatically the best buy because one pack is free, and a free pack is always the best buy for every shopper.", fb:"Free items that spoil save nothing: the shopper still pays for two packs."},
     {t:"The shopper should take the deal and simply store the extra berries for a month in the freezer at home until needed.", fb:"Fresh berries keep only a short time, so long storage is unrealistic."},
     {t:"Promotions never affect what the best buy is, so a shopper should always ignore them completely when choosing.", fb:"Promotions do change cost when the items are actually used: use decides it here."}],
    "A promotion helps only when the extra quantity gets used. Spoiled free items add no value. The answer is <b>the deal may not be the best buy for this shopper</b>.", {}); },
  function(){ return mcq("A hardware store sells a drill in two kits. Kit A has the drill only. Kit B costs $25 more and adds a second battery the buyer will use daily at work, plus a case. Which statement best applies best buy thinking?",
    {t:"Kit B can be the best buy because the added items have real use and value for this buyer, not just a higher price.", fb:"Yes: best buy weighs what the extra money actually buys for the buyer's needs."},
    [{t:"Kit A is always the best buy because it has the lowest price, and the lowest price always wins in the end for any buyer.", fb:"Lowest price ignores the value of the battery and case to a daily user."},
     {t:"Kit B is the best buy only because it costs more, and a higher price always means higher quality.", fb:"Higher price alone proves nothing: the value here is the useful extras."},
     {t:"The kits cannot be compared at all because they contain completely different items inside each box.", fb:"They can be compared by judging the worth of the extras for this buyer."}],
    "Best buy compares total value for the buyer's needs, including useful extras and quality. The answer is <b>Kit B can be the best buy for a buyer who will use the extras daily</b>.", {}); }
]), ["Best buy means best value for the buyer's situation, not just the lowest number.", "Start by listing what else matters besides price in the scenario: need, quality, waste and storage."]);

E("u1-estimate-abroad", 1, ["1.8","1.7"], 2, "gen", function(){
  var curs=[
    {code:"EUR", sym:"euros", rate:1.47, round:1.50},
    {code:"USD", sym:"US dollars", rate:1.36, round:1.40},
    {code:"GBP", sym:"British pounds", rate:1.74, round:1.75},
    {code:"EUR", sym:"euros", rate:1.52, round:1.50},
    {code:"USD", sym:"US dollars", rate:1.31, round:1.30}
  ];
  var cu=pick(curs);
  var shops=["A jacket costs","A train ticket costs","A hotel night costs","A guided tour costs","A pair of shoes costs","A meal for two costs"];
  var shop=pick(shops); var amt=pick([24,30,35,40,45,50,60,65,80,90,120,150]);
  var est=u1R2(amt*cu.round); var exact=u1R2(amt*cu.rate);
  var ds=u1Pick3(est,[
    {v:exact, fb:"That uses the posted rate exactly. The quick travel method rounds the rate first, then multiplies."},
    {v:u1R2(amt/cu.round), fb:"That divides by the rounded rate. Foreign prices turn into Canadian dollars by multiplying."},
    {v:u1R2(amt*(cu.round+0.25)), fb:"That rounds the rate up too far. The method rounds to the friendly rate stated in the question."}
  ],1.19);
  var opts=ds.map(function(d){ return {t:"About "+u1Dol(d.v), fb:d.fb}; });
  return mcq(shop+" "+amt+" "+cu.code+" while travelling. The posted rate is 1 "+cu.code+" = "+fmtF(cu.rate,2)+" CAD. Using the quick estimating method, round the rate to "+fmtF(cu.round,2)+" CAD and then multiply. What is the estimated cost in Canadian dollars? Estimating quickly like this helps a traveller keep track of spending while shopping abroad.",
    {t:"About "+u1Dol(est), fb:"Yes: rounding the rate to "+fmtF(cu.round,2)+" and multiplying gives the quick estimate."}, opts,
    "\\[ \\begin{aligned} \\text{Estimated cost} &\\approx "+amt+" \\times "+fmtF(cu.round,2)+" \\\\ &= "+fmtF(est,2)+" \\end{aligned} \\] The answer is <b>about "+u1Dol(est)+"</b>.",
    {cu:cu.code,amt:amt});
}, ["Round the exchange rate to a friendly number first, then multiply.", "Start by rounding the posted rate as directed, before any multiplying."]);

E("u1-cr-percent-change", 1, ["1.4"], 2, "gen", function(){
  var ctxs=["The price of a cord of firewood","The monthly rent on a two bedroom apartment","The price of a snowmobile jacket","A weekly paycheque amount","The price of a litre of home heating oil, in dollars","The cost of a semester parking pass"];
  var cx=pick(ctxs);
  var O=pick([80,100,120,150,160,200,240,250,300,320,400,500,600,750,800,1000]);
  var p=pick([10,15,20,25,30,40,50,60]); var inc=Math.random()<0.5;
  var N=u1R2(inc?O*(1+p/100):O*(1-p/100)); var diff=u1R2(Math.abs(N-O));
  return numq(cx+" changed from "+u1Dol(O)+" to "+u1Dol(N)+". Find the percent "+(inc?"increase":"decrease")+". Show your work.",
    p, 0.6,
    "\\[ \\begin{aligned} \\text{Change} &= |"+fmtF(N,2)+" - "+fmtF(O,2)+"| = "+fmtF(diff,2)+" \\\\ \\text{Percent change} &= \\frac{"+fmtF(diff,2)+"}{"+fmtF(O,2)+"} \\times 100 = "+fmt(p)+"\\% \\end{aligned} \\] The answer is <b>"+fmt(p)+"%</b>.",
    {O:O,N:N,inc:inc?1:0});
}, ["Percent change compares the change with the original amount.", "Start by finding the change, then divide it by the original amount."]);

E("u1-cr-currency-convert", 1, ["1.6","1.7"], 2, "gen", function(){
  var curs=[
    {code:"USD", name:"US dollars", base:1.36},
    {code:"EUR", name:"euros", base:1.48},
    {code:"GBP", name:"British pounds", base:1.73}
  ];
  var cu=pick(curs); var rate=u1R2(cu.base+ri(-6,6)/100); var mode=ri(1,2);
  if(mode===1){
    var amtCAD=pick([180,220,260,350,420,480,550,640,720,900,1100,1500]);
    var ans=u1R2(amtCAD/rate);
    return numq("The exchange rate is 1 "+cu.code+" = "+fmtF(rate,2)+" CAD. A traveller exchanges "+u1Dol(amtCAD)+" for "+cu.name+". How many "+cu.code+" does the traveller receive? Give the answer to the nearest cent of the foreign currency. Show your work using proportional reasoning.",
      ans, 0.02,
      "\\[ \\begin{aligned} \\frac{\\text{foreign}}{\\text{Canadian}} &= \\frac{1}{"+fmtF(rate,2)+"} \\\\ \\text{Foreign amount} &= \\frac{"+fmtF(amtCAD,2)+"}{"+fmtF(rate,2)+"} = "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+fmtF(ans,2)+" "+cu.code+"</b>.",
      {mode:1, shape:"mode-"+(1),cu:cu.code,rate:rate});
  }
  var amtFor=pick([90,110,140,175,210,260,320,380,450,520,700]);
  var ans2=u1R2(amtFor*rate);
  return numq("The exchange rate is 1 "+cu.code+" = "+fmtF(rate,2)+" CAD. A traveller has "+fmt(amtFor)+" "+cu.code+" left after a trip and exchanges it back. How many Canadian dollars does the traveller receive? Show your work using proportional reasoning.",
    ans2, 0.02,
    "\\[ \\begin{aligned} \\frac{\\text{Canadian}}{\\text{foreign}} &= \\frac{"+fmtF(rate,2)+"}{1} \\\\ \\text{Canadian amount} &= "+fmt(amtFor)+" \\times "+fmtF(rate,2)+" = "+fmtF(ans2,2)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ans2)+"</b>.",
    {mode:2, shape:"mode-"+(2),cu:cu.code,rate:rate});
}, ["Set up a proportion with the exchange rate, keeping the units matched.", "Start by writing the rate as a fraction with the currency you want on top."]);

E("u1-cr-estimate-total", 1, ["1.8"], 2, "gen", function(){
  var curs=[
    {code:"EUR", rate:1.47, round:1.50},
    {code:"USD", rate:1.36, round:1.40},
    {code:"GBP", rate:1.74, round:1.75},
    {code:"USD", rate:1.29, round:1.30}
  ];
  var cu=pick(curs);
  var scenes=[
    {items:"a museum ticket and a bus pass", parts:[12,8]},
    {items:"a lunch and a souvenir shirt", parts:[15,25]},
    {items:"a boat tour ticket and a snack", parts:[30,10]},
    {items:"a book and a train ticket", parts:[20,35]},
    {items:"a rental bike day pass and a dinner", parts:[25,45]},
    {items:"a gift and a taxi ride", parts:[40,15]},
    {items:"a ferry ticket and a coffee", parts:[18,6]},
    {items:"a hat and a postcard set", parts:[22,9]}
  ];
  var sc=pick(scenes);
  var mult=pick([1,2,3]); var a=sc.parts[0]*mult, b=sc.parts[1]*mult;
  var total=a+b; var ans=u1R2(total*cu.round);
  return numq("While travelling, a student plans to buy "+sc.items+", priced at "+a+" "+cu.code+" and "+b+" "+cu.code+". The posted rate is 1 "+cu.code+" = "+fmtF(cu.rate,2)+" CAD. Estimate the total cost in Canadian dollars by first adding the foreign prices, then rounding the rate to "+fmtF(cu.round,2)+" CAD and multiplying. A quick estimate like this helps the student judge whether the purchases fit a daily spending limit. Show your work.",
    ans, 0.02,
    "\\[ \\begin{aligned} \\text{Foreign total} &= "+a+" + "+b+" = "+total+" \\text{ "+cu.code+"} \\\\ \\text{Estimated cost} &\\approx "+total+" \\times "+fmtF(cu.round,2)+" = "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>about "+u1Dol(ans)+"</b>.",
    {cu:cu.code,total:total});
}, ["Add the foreign prices first, then apply the rounded rate once.", "Start by finding the total in the foreign currency."]);

E("u1-cr-prefix-convert", 1, ["3.3","3.1"], 2, "gen", function(){
  var convs=[
    {from:"kilometres", to:"metres", factor:1000, base:"metre", vals:[1.5,2.4,3.75,4.2,5.6,7.25,8.4,12.5]},
    {from:"metres", to:"centimetres", factor:100, base:"metre", vals:[0.85,1.35,2.45,3.6,4.75,5.2,6.85,9.3]},
    {from:"centimetres", to:"metres", factor:0.01, base:"metre", vals:[45,85,130,175,240,365,480,625]},
    {from:"kilograms", to:"grams", factor:1000, base:"gram", vals:[0.75,1.25,2.5,3.4,4.65,5.8,7.2,9.05]},
    {from:"litres", to:"millilitres", factor:1000, base:"litre", vals:[0.5,1.25,1.75,2.4,3.6,4.25,5.5,7.8]},
    {from:"millimetres", to:"centimetres", factor:0.1, base:"centimetre", vals:[35,65,90,140,225,380,540,870]},
    {from:"metres", to:"millimetres", factor:1000, base:"metre", vals:[0.45,0.8,1.15,1.6,2.35,3.05,4.5,6.2]},
    {from:"grams", to:"kilograms", factor:0.001, base:"gram", vals:[450,750,1200,2350,3600,4800,6250,9000]}
  ];
  var cv=pick(convs); var v=pick(cv.vals); var ans=Math.round(v*cv.factor*1000)/1000;
  var power=cv.factor>=1?("10^{"+Math.round(Math.log10(cv.factor))+"}"):("10^{-"+Math.round(-Math.log10(cv.factor))+"}");
  var op=cv.factor>=1?"\\times":"\\div";
  var divisor=cv.factor>=1?cv.factor:Math.round(1/cv.factor);
  return numq("Convert "+fmt(v)+" "+cv.from+" to "+cv.to+". Give the answer as a number only, in "+cv.to+". Show your work using powers of ten.",
    ans, Math.max(0.011, Math.abs(ans)*0.001),
    "\\[ \\begin{aligned} \\text{Converted value} &= "+fmt(v)+" "+op+" "+fmt(divisor)+" \\\\ &= "+fmt(ans)+" \\end{aligned} \\] SI units step by powers of ten (here \\("+power+"\\), so the conversion only shifts the decimal place. The answer is <b>"+fmt(ans)+" "+cv.to+"</b>.",
    {from:cv.from,to:cv.to,v:v});
}, ["SI conversions multiply or divide by a power of ten.", "Start by finding how many powers of ten sit between the two units."]);

E("u1-cr-approx-si", 1, ["3.5"], 2, "gen", function(){
  var mode=ri(1,3);
  if(mode===1){
    var objs=["A television screen is","A door height is","A spool of ribbon is","A garden plot width is","A kayak length is","A countertop depth is"];
    var ob=pick(objs); var n=pick([12,18,24,30,36,42,48,54,60,72]); var ans=n*2.5;
    return numq(ob+" "+n+" inches. Using the approximation 1 inch is about 2.5 cm, find the approximate measure in centimetres. Show your work.",
      ans, Math.max(1, ans*0.03),
      "\\[ \\begin{aligned} \\text{Measure} &\\approx "+n+" \\times 2.5 \\\\ &= "+fmt(ans)+" \\text{ cm} \\end{aligned} \\] The answer is <b>about "+fmt(ans)+" cm</b>.",
      {mode:1,n:n});
  }
  if(mode===2){
    var n2=pick([4,6,8,10,12,16,20,24]); var ans2=n2*4;
    return numq("A vehicle's fuel tank size is listed as "+n2+" US gallons. Using the approximation 1 US gallon is about 4 litres, find the approximate measure in litres. Show your work.",
      ans2, Math.max(1, ans2*0.03),
      "\\[ \\begin{aligned} \\text{Measure} &\\approx "+n2+" \\times 4 \\\\ &= "+fmt(ans2)+" \\text{ L} \\end{aligned} \\] The answer is <b>about "+fmt(ans2)+" litres</b>.",
      {mode:2,n:n2});
  }
  var n3=pick([2,3,4,5,6,7,8,10]); var ans3=n3*30;
  return numq("A ceiling height is "+n3+" feet. Using the approximations 1 foot = 12 inches and 1 inch is about 2.5 cm, find the approximate measure in centimetres. Show your work.",
    ans3, Math.max(1, ans3*0.03),
    "\\[ \\begin{aligned} \\text{Inches} &= "+n3+" \\times 12 = "+(n3*12)+" \\\\ \\text{Measure} &\\approx "+(n3*12)+" \\times 2.5 = "+fmt(ans3)+" \\text{ cm} \\end{aligned} \\] The answer is <b>about "+fmt(ans3)+" cm</b>.",
    {mode:3,n:n3});
}, ["An approximate equivalent is enough here: use the approximation stated in the question.", "Start by multiplying the given measure by the approximation factor."]);

E("u1-cr-approx-imperial", 1, ["3.12"], 2, "gen", function(){
  var mode=ri(1,2);
  if(mode===1){
    var ctxs=["A cooler holds","A watering can holds","A car fuel tank holds","A storage bin holds","A cooking pot holds"];
    var cx=pick(ctxs); var L=pick([6,10,14,18,22,26,30,40,50,60,70,80]); var ans=L/4;
    return numq(cx+" "+L+" litres. Using the approximation 1 litre is about one quarter of a US gallon, find the approximate measure in US gallons. Show your work.",
      ans, Math.max(0.26, ans*0.04),
      "\\[ \\begin{aligned} \\text{Measure} &\\approx "+L+" \\times \\frac{1}{4} \\\\ &= "+fmt(ans)+" \\text{ gallons} \\end{aligned} \\] The answer is <b>about "+fmt(ans)+" US gallons</b>.",
      {mode:1,L:L});
  }
  var ctxs2=["A cutting board is","A photo frame is","A garden bed side is","A ribbon piece is","A shelf depth is"];
  var cx2=pick(ctxs2); var cm=pick([15,20,25,30,35,40,50,60,75,90,100]); var ans2=cm/2.5;
  return numq(cx2+" "+cm+" cm long. Using the approximation 1 inch is about 2.5 cm, find the approximate measure in inches. Show your work.",
    ans2, Math.max(0.26, ans2*0.04),
    "\\[ \\begin{aligned} \\text{Measure} &\\approx "+cm+" \\div 2.5 \\\\ &= "+fmt(ans2)+" \\text{ inches} \\end{aligned} \\] The answer is <b>about "+fmt(ans2)+" inches</b>.",
    {mode:2,cm:cm});
}, ["An approximate equivalent is enough here: use the approximation stated in the question.", "Start by deciding whether the count grows or shrinks, then apply the approximation."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Both modes are one recalled classification: name the family a unit belongs to, or pick the SI unit for a task; the judgement dress is the taught classification recognized among options that fail on their face.
// LEVELBASIS: u1-systems-travel=which measurement system a unit belongs to (3.2, 3.10)
E("u1-systems-travel", 1, ["3.2","3.10"], 1, "gen", function(){
  var mode=ri(1,2);
  var people=["A paramedic","A truck driver","A pharmacist","A carpenter","A weather observer","A ferry worker","A baker","A surveyor","A nurse","A mechanic"];
  var places=["in St. John's","in Corner Brook","in Texas","in Florida","in a Toronto hospital","on a US highway","in a London bakery","in Gander","in Maine","in a school science lab"];
  if(mode===1){
    var siUnits=[["kilometres","distance"],["centimetres","length"],["kilograms","mass"],["litres","volume"],["millilitres","volume"],["degrees Celsius","temperature"],["milligrams","mass"],["metres","length"]];
    var impUnits=[["miles","distance"],["inches","length"],["pounds","mass"],["gallons","volume"],["cups","volume"],["degrees Fahrenheit","temperature"],["ounces","mass"],["feet","length"]];
    var useImp=Math.random()<0.5; var pool=useImp?impUnits:siUnits; var un=pick(pool);
    var val=ri(2,480); var who=pick(people); var pl=pick(places);
    var sysName=useImp?"imperial":"SI";
    return mcq(who+" "+pl+" records a "+un[1]+" of "+val+" "+un[0]+". Which judgement about this measurement is correct?",
      {t:"It uses the "+sysName+" system, because "+un[0]+" belong to the "+sysName+" family of units.", fb:"Yes: "+un[0]+" are "+sysName+" units."},
      [{t:"It uses the "+(useImp?"SI":"imperial")+" system, because "+un[0]+" belong to that family of units.", fb:un[0]+" belong to the "+sysName+" family, not the other system."},
       {t:"It uses both systems at once, because "+un[0]+" belong to the two systems equally well.", fb:"A single unit belongs to one system: "+un[0]+" are "+sysName+"."},
       {t:"It uses neither system, because "+un[0]+" are in trade units only.", fb:"Workplace measures still use system units: "+un[0]+" are "+sysName+"."}],
      "The unit "+un[0]+" belongs to the "+sysName+" family. The answer is <b>the "+sysName+" system</b>.",
      {mode:1,unit:un[0]});
  }
  var tasks=[
    {task:"measuring a child's medicine dose", si:"millilitres", imp:["teaspoons of volume only","fluid ounces in large steps","gallons"]},
    {task:"posting a highway distance to the next town in Canada", si:"kilometres", imp:["miles","leagues","furlongs"]},
    {task:"recording a patient's mass at a Canadian clinic", si:"kilograms", imp:["stones only","pounds and ounces only","tons"]},
    {task:"reporting snowfall in a Canadian forecast", si:"centimetres", imp:["inches as the official unit","hands","yards only"]}
  ];
  var tk=pick(tasks);
  return mcq("For "+tk.task+", which unit is the SI choice?",
    {t:tk.si, fb:"Yes: "+tk.si+" is the SI unit suited to this task."},
    tk.imp.map(function(s){ return {t:s, fb:"That choice comes from imperial practice or older measures, not SI."}; }),
    "SI units for this task come from the metre, litre and kilogram families with prefixes. The answer is <b>"+tk.si+"</b>.",
    {mode:2,task:tk.task});
}, ["Judge the unit itself, then check it against the context it is used in.", "Start by naming the family each unit in the question belongs to."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The comparison mode runs two taught multiplications and a subtraction; the history modes recognize the taught account of the 1824 redefinition.
// LEVELBASIS: u1-imperial-us-british=US and imperial gallons compared, and their shared history (3.8, 3.9)
E("u1-imperial-us-british", 1, ["3.8","3.9"], 2, "var", varset([
  function(){ return mcq("Two containers each hold 5 gallons of water, one measured in US gallons and one in imperial gallons. Using 1 US gallon is about 3.79 L and 1 imperial gallon is about 4.55 L, which container holds more, and by about how much?",
    {t:"The imperial gallon container, by about 3.8 litres.", fb:"Yes: 5 times 4.55 is 22.75 L and 5 times 3.79 is 18.95 L, a gap of about 3.8 L."},
    [{t:"The US gallon container, by about 3.8 litres.", fb:"That swaps the sizes: the imperial gallon is the larger unit, so its container holds more."},
     {t:"Both containers hold exactly the same amount.", fb:"The gallon sizes differ, so equal counts of gallons give different volumes."},
     {t:"The imperial gallon container, by about 7.6 litres.", fb:"That doubles the gap: the per gallon gap is about 0.76 L, times 5 is about 3.8 L."}],
    "\\[ \\begin{aligned} \\text{Imperial} &= 5 \\times 4.55 = 22.75 \\text{ L} \\\\ \\text{US} &= 5 \\times 3.79 = 18.95 \\text{ L} \\\\ \\text{Difference} &= 22.75 - 18.95 = 3.80 \\text{ L} \\end{aligned} \\] The answer is <b>the imperial gallon container, by about 3.8 litres</b>.", {}); },
  function(){ return mcq("Why do American and British imperial measures differ at all, when both came from Britain?",
    {t:"The United States kept the older British measures in use at independence, while Britain later redefined its units in 1824, creating the imperial versions.", fb:"Yes: the split happened because Britain changed its standards after the US had adopted the older ones."},
    [{t:"American units were designed from the SI system in Europe long ago, and then renamed when they were brought into use across the United States in 1776.", fb:"American customary units came from older British measures, not from SI."},
     {t:"Britain copied its measures directly from the United States in 1900, taking the American gallon, bushel and ton as its own standards for trade everywhere.", fb:"The direction runs the other way: the US kept older British units, then Britain redefined its own."},
     {t:"The two sets of units were always separate inventions, developed in complete isolation from each other, with no shared history between them at all.", fb:"They share British roots: the difference came from later redefinition in Britain."}],
    "US measures froze at the older British standards; Britain's 1824 redefinition created different imperial sizes for units like the gallon. The answer is <b>the US kept older British measures while Britain later redefined its units</b>.", {}); },
  function(){ return mcq("A British recipe uses 1 pint of milk. An American recipe uses 1 pint of milk. Using an imperial pint of 20 fluid ounces and a US pint of 16 fluid ounces, which recipe uses more milk?",
    {t:"The British recipe, because its pint holds 20 fluid ounces against 16 in the US pint.", fb:"Yes: the imperial pint is the larger measure here."},
    [{t:"The American recipe, because US measures are usually the larger ones in cases like this.", fb:"For pints the imperial measure is larger: 20 fluid ounces versus 16."},
     {t:"Both recipes use exactly the same amount, because a pint is a pint in any country.", fb:"Pints differ between the systems: 20 versus 16 fluid ounces."},
     {t:"The British recipe, because it uses twice as much milk as the American one does.", fb:"It uses more, but 20 against 16 is one quarter more, not double."}],
    "Imperial pint = 20 fl oz. US pint = 16 fl oz. The answer is <b>the British recipe, with the larger 20 fluid ounce pint</b>.", {}); },
  function(){ return mcq("One imperial fluid ounce is about 28.4 mL, while one US fluid ounce is about 29.6 mL. Which statement correctly handles this surprising fact?",
    {t:"The imperial fluid ounce is slightly smaller than the US fluid ounce, even though the imperial pint and gallon are larger, because an imperial pint holds 20 fluid ounces instead of 16.", fb:"Yes: more, smaller ounces fill the larger imperial pint."},
    [{t:"The imperial fluid ounce must be larger, because every imperial unit is larger than its US match, so the ounce must follow the same pattern as the pint and the gallon do in every single case.", fb:"The fluid ounce is the exception: the imperial one is slightly smaller, as the given volumes show."},
     {t:"The two fluid ounces are exactly equal in size, and the different millilitre values printed beside them must be a misprint in the chart, since one unit name means one size.", fb:"The values differ by about 1.2 mL: the units genuinely differ."},
     {t:"Fluid ounces are a measure of mass, not volume, so volumes in millilitres cannot compare the two fluid ounces, or either of them with pints and gallons, in any way.", fb:"Fluid ounces measure volume, so millilitre comparisons apply directly."}],
    "Imperial: 20 fl oz in a pint of about 568 mL gives about 28.4 mL each. US: 16 fl oz in a pint of about 473 mL gives about 29.6 mL each. The answer is <b>the imperial fluid ounce is slightly smaller</b>.", {}); },
  function(){ return mcq("A used truck ad in the United States lists a payload of 1 ton. A British manual lists a payload of 1 ton for a similar truck. A buyer assumes the payloads are equal. Which correction is right?",
    {t:"They are not equal: the British long ton is 2240 pounds and the US short ton is 2000 pounds, a difference of 240 pounds.", fb:"Yes: the British ton carries 240 pounds more."},
    [{t:"They are equal, because a ton is exactly 2000 pounds in both countries, so the two loads must weigh exactly the same after all.", fb:"Only the US short ton is 2000 pounds: the British long ton is 2240 pounds."},
     {t:"The US ton is the heavier one by far, by 240 pounds, because American tons are always the heavier tons.", fb:"That reverses the two: 2240 pounds is the British long ton."},
     {t:"Both tons are equal to exactly 1000 kilograms each, so the buyer is right that the two loads match exactly, pound for pound.", fb:"1000 kg is a metric tonne, which is neither ton in this question."}],
    "US short ton = 2000 lb. British long ton = 2240 lb. Difference = 240 lb. The answer is <b>the British ton is heavier by 240 pounds</b>.", {}); },
  function(){ return mcq("In the 1700s, Britain had several different gallons in use for wine, ale and grain. How does this history explain today's US and imperial gallons?",
    {t:"The US kept one of the older British gallons, and Britain's later single imperial gallon was defined larger, so the two countries ended with different sizes.", fb:"Yes: one froze in the US while Britain replaced its set with a new standard gallon."},
    [{t:"The United States invented its gallon entirely from scratch in 1776, with no British connection behind it, and Britain later copied the American gallon exactly.", fb:"The US gallon descends from an older British wine gallon."},
     {t:"Britain adopted the US gallon in 1824 and kept it completely unchanged ever since that year, which is why the two gallons still match exactly today.", fb:"Britain's 1824 gallon was a new, larger definition, not the US one."},
     {t:"Both gallons come from the SI litre, divided differently when each country set its own standards, which is why they differ in size from each other now.", fb:"Gallons predate SI: their sizes come from British measures and later law."}],
    "Older British practice had several gallons. The US kept an older one; Britain's 1824 standard set a larger single gallon. The answer is <b>the US kept an older British gallon while Britain defined a larger standard</b>.", {}); }
]), ["Compare the actual sizes, and use the history of the two systems to explain them.", "Start by writing the size of each unit in the same measure before judging."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. One recalled pattern per deal: decimal parts mark the SI form, fraction marks mark the imperial form, and the tool mode recognizes the taught repeated-halving explanation.
// LEVELBASIS: u1-decimal-fraction-judge=decimal and fraction forms of a measurement (3.4, 3.11)
E("u1-decimal-fraction-judge", 1, ["3.4","3.11"], 1, "gen", function(){
  var mode=ri(1,2);
  if(mode===1){
    var siVals=["1.25 m","0.75 L","2.5 cm","12.75 kg","0.5 m","3.125 L","7.5 mm","1.75 m"];
    var impVals=["\\(1\\frac{1}{4}\\) inches","\\(2\\frac{3}{4}\\) feet","\\(\\frac{5}{8}\\) inch","\\(3\\frac{1}{2}\\) cups","\\(\\frac{7}{16}\\) inch","\\(1\\frac{5}{8}\\) yards"];
    var useImp=Math.random()<0.5; var val=useImp?pick(impVals):pick(siVals);
    var objs=["board length","liquid amount","ribbon cut","ingredient amount","pipe length","fabric cut"];
    var ob=pick(objs);
    var correct=useImp?
      {t:"Imperial: the amount is built from fraction divisions of the unit.", fb:"Yes: halves, quarters and smaller fractions are how imperial units are divided and marked."}:
      {t:"SI: the amount is built from decimal parts of the unit.", fb:"Yes: decimal parts match SI units stepping by powers of ten."};
    var wrong=useImp?
      {t:"SI: the amount is built from decimal parts of the unit.", fb:"This amount is written with fractions of an imperial unit, the imperial pattern."}:
      {t:"Imperial: the amount is built from fraction divisions of the unit.", fb:"This amount is written with decimal parts, the SI pattern."};
    return mcq("A "+ob+" is recorded as "+val+". Which judgement about the form of this measurement is correct?",
      correct,
      [wrong,
       {t:"Both systems equally: the form of a measurement says nothing about its system.", fb:"The form is a strong clue: decimals follow base ten SI steps, fractions follow imperial divisions."},
       {t:"Neither system: amounts written this way are estimates only.", fb:"Exact amounts are written this way in real work: the form points to one system."}],
      "Decimals (tenths, hundredths) follow SI power of ten steps. Fractions (halves, quarters, eighths) follow imperial divisions. The recorded amount "+val+" follows the "+(useImp?"imperial":"SI")+" pattern. The answer is <b>"+(useImp?"imperial":"SI")+"</b>.",
      {mode:1,useImp:useImp?1:0});
  }
  var fracs=["\\(\\frac{3}{16}\\)","\\(\\frac{5}{16}\\)","\\(\\frac{7}{16}\\)","\\(\\frac{9}{16}\\)","\\(\\frac{11}{16}\\)","\\(\\frac{13}{16}\\)","\\(\\frac{3}{8}\\)","\\(\\frac{5}{8}\\)","\\(\\frac{7}{8}\\)"];
  var fr=pick(fracs);
  var tools=["tape measure","steel ruler","drill bit set","socket set","recipe card"];
  var tl=pick(tools);
  return mcq("A "+tl+" used for imperial measuring is marked in sizes such as "+fr+" of an inch. Why do imperial tools use marks like these instead of decimal marks?",
    {t:"Imperial units were traditionally divided by repeated halving, so halves, quarters, eighths and sixteenths are the natural marks.", fb:"Yes: halving an inch gives 1/2, 1/4, 1/8 and 1/16 in turn."},
    [{t:"Decimal marks cannot be printed small enough to fit on a tool.", fb:"Decimal tools exist and print finely: the fraction marks come from how imperial units divide."},
     {t:"Inches step by powers of ten, so sixteenths are tenths in disguise.", fb:"Inches do not step by tens: the marks are halves and quarters, not tenths."},
     {t:"The marks are fractions because imperial numbers must stay below one.", fb:"Imperial measures use whole numbers plus fractions freely: size is not the reason."}],
    "Repeated halving of an inch gives \\(\\frac{1}{2}\\), \\(\\frac{1}{4}\\), \\(\\frac{1}{8}\\) and \\(\\frac{1}{16}\\), so imperial tools are marked in those fractions. The answer is <b>imperial units divide by repeated halving</b>.",
    {mode:2,tool:tl});
}, ["Look at how the unit divides: by tens, or by repeated halving.", "Start by asking what smaller parts the unit is split into."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught proportional reasoning routine: unit rate then multiply, or the fee taken off then divide; two steps in the stem's own shape.
// LEVELBASIS: u1-cr-travel-proportion=currency exchange by proportional reasoning (1.7)
E("u1-cr-travel-proportion", 1, ["1.7"], 2, "gen", function(){
  var mode=ri(1,2);
  if(mode===1){
    var curs=[{code:"EUR", name:"euros"},{code:"USD", name:"US dollars"},{code:"GBP", name:"British pounds"}];
    var cu=pick(curs);
    var baseCAD=pick([50,100,100,200,250]); var rate=pick([1.32,1.36,1.44,1.48,1.56,1.72,1.76]);
    var baseFor=Math.round(baseCAD/rate*100)/100;
    var targetFor=pick([120,150,180,240,300,360,400,450,600]);
    var ans=u1R2(targetFor*rate);
    return numq("At an exchange desk, "+u1Dol(baseCAD)+" buys "+fmtF(baseFor,2)+" "+cu.code+". Using proportional reasoning, how many Canadian dollars are needed to buy "+fmt(targetFor)+" "+cu.code+"? Show your work.",
      ans, 0.3,
      "\\[ \\begin{aligned} \\text{Rate} &= \\frac{"+fmtF(baseCAD,2)+"}{"+fmtF(baseFor,2)+"} = "+fmtF(rate,2)+" \\text{ CAD per "+cu.code+"} \\\\ \\text{Canadian dollars} &= "+fmt(targetFor)+" \\times "+fmtF(rate,2)+" = "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+u1Dol(ans)+"</b>.",
      {mode:1, shape:"mode-"+(1),cu:cu.code,rate:rate});
  }
  var cu2=pick([{code:"USD", name:"US dollars"},{code:"EUR", name:"euros"}]);
  var rate2=pick([1.34,1.38,1.46,1.50,1.54]); var fee=pick([5,8,10,12,15]);
  var amtCAD2=pick([400,500,600,750,800,1000]); var net=amtCAD2-fee; var ans2=u1R2(net/rate2);
  return numq("The exchange rate is 1 "+cu2.code+" = "+fmtF(rate2,2)+" CAD. A traveller exchanges "+u1Dol(amtCAD2)+", and the exchange desk first takes a flat service fee of "+u1Dol(fee)+" from the Canadian amount, then converts the rest. How many "+cu2.code+" does the traveller receive? Give the answer to two decimal places. Show your work.",
    ans2, 0.05,
    "\\[ \\begin{aligned} \\text{Amount converted} &= "+fmtF(amtCAD2,2)+" - "+fmtF(fee,2)+" = "+fmtF(net,2)+" \\\\ \\text{Foreign amount} &= \\frac{"+fmtF(net,2)+"}{"+fmtF(rate2,2)+"} = "+fmtF(ans2,2)+" \\end{aligned} \\] The answer is <b>"+fmtF(ans2,2)+" "+cu2.code+"</b>.",
    {mode:2, shape:"mode-"+(2),cu:cu2.code,rate:rate2,fee:fee});
}, ["Break the problem into steps: handle any fee or given pair first, then use the proportion.", "Start by finding the rate or the amount that actually gets converted."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Total each way of reaching the needed amount (packs rounded up, times the price) and compare; the taught best-buy chain.
// LEVELBASIS: u1-cr-best-buy-total=total cost of the cheaper way to buy a needed amount (1.3, 1.1)
E("u1-cr-best-buy-total", 1, ["1.3","1.1"], 2, "gen", function(){
  var scenes=[
    {need:2000, needTxt:"2 kg", item:"rice for a community supper", smallSize:500, smallUnit:"g bag", bigSize:2500, bigUnit:"g bag"},
    {need:1500, needTxt:"1500 mL", item:"shampoo for a salon", smallSize:500, smallUnit:"mL bottle", bigSize:2000, bigUnit:"mL bottle"},
    {need:3000, needTxt:"3 kg", item:"flour for a bake sale", smallSize:1000, smallUnit:"kg bag", bigSize:5000, bigUnit:"kg bag", kg:true},
    {need:1200, needTxt:"1200 g", item:"coffee beans for a cafe", smallSize:400, smallUnit:"g bag", bigSize:1600, bigUnit:"g bag"}
  ];
  var sc=pick(scenes);
  var smallPrice=ri(280,890)/100; var bigPrice=ri(990,2990)/100;
  var nSmall=Math.ceil(sc.need/sc.smallSize); var totalSmall=u1R2(nSmall*smallPrice); var totalBig=bigPrice;
  var g=0; while(Math.abs(totalSmall-totalBig)<0.75&&g++<100){ bigPrice=ri(990,2990)/100; totalBig=bigPrice; g++; }
  if(Math.abs(totalSmall-totalBig)<0.75){ totalBig=u1R2(totalSmall+2.25); bigPrice=totalBig; }
  var ans=Math.min(totalSmall,totalBig); var smallWins=totalSmall<totalBig;
  var smallSizeTxt=sc.kg?fmt(sc.smallSize/1000):fmt(sc.smallSize); var bigSizeTxt=sc.kg?fmt(sc.bigSize/1000):fmt(sc.bigSize);
  return numq("A buyer needs at least "+sc.needTxt+" of "+sc.item+". Option A: "+smallSizeTxt+" "+sc.smallUnit+"s at "+u1Dol(smallPrice)+" each. Option B: one "+bigSizeTxt+" "+sc.bigUnit+" at "+u1Dol(bigPrice)+". Find the total cost of the cheaper way to get at least the needed amount. Show your work.",
    ans, 0.02,
    "\\[ \\begin{aligned} \\text{Option A} &= "+nSmall+" \\text{ packs} \\times "+u1DolM(smallPrice)+" = "+u1DolM(totalSmall)+" \\\\ \\text{Option B} &= "+u1DolM(totalBig)+" \\end{aligned} \\] Compare the totals for getting at least the needed amount. The answer is <b>"+u1Dol(ans)+"</b>.",
    {need:sc.need,smallWins:smallWins?1:0});
}, ["Compare the total cost of getting the full needed amount under each option.", "Start by finding how many small packs are needed, and what they cost in total."]);
