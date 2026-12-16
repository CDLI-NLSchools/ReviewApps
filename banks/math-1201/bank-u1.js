// Math 1201 Unit 1 Measurement question bank
// Cut verbatim from the standalone bank source
// (math-1201-review/bank-src.js, lines 9 to 629).
// CRMARKS: u1-convert-multistep=2
// CRMARKS: u1-sa-basic=3
// CRMARKS: u1-sa-unknown=2
// CRMARKS: u1-vol-basic=2
// CRMARKS: u1-vol-unknown=2
// CRMARKS: u1-sphere=3
// CRMARKS: u1-composite=3
// CRMARKS: u1-composite-sa=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-convert-si=2
// CRMARKS: u1-convert-between=2
// CRMARKS: u1-unit-analysis=2
// CRMARKS: u1-reasonable=3
// CRMARKS: u1-referent=2
// CRMARKS: u1-estimate=2
// CRMARKS: u1-justify-unit=3
// CRMARKS: u1-linear-problem=2
// CRMARKS: u1-strategy=3
// CRMARKS: u1-vol-relation=2
// CRMARKS: u1-read-instrument=2
// CRMARKS: u1-pk-sa-from-net=2
// CRMARKS: u1-pk-vol-rect-prism=2
// CRMARKS: u1-pk-area-circle=2
// CRMARKS: u1-pk-circumference=2
// CRMARKS: u1-pk-pythag-model=2
// CRMARKS: u1-pk-estimate-count=2
// CRMARKS: u1-pk-estimate-reasonable=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-convert-si=a
// BIMODAL: u1-convert-between=a
// BIMODAL: u1-unit-analysis=b
// BIMODAL: u1-reasonable=b
// BIMODAL: u1-referent=a
// BIMODAL: u1-estimate=a
// BIMODAL: u1-justify-unit=b
// BIMODAL: u1-linear-problem=a
// BIMODAL: u1-strategy=b
// BIMODAL: u1-vol-relation=a
// BIMODAL: u1-read-instrument=a
// BIMODAL: u1-pk-sa-from-net=a
// BIMODAL: u1-pk-vol-rect-prism=a
// BIMODAL: u1-pk-area-circle=a
// BIMODAL: u1-pk-circumference=a
// BIMODAL: u1-pk-pythag-model=b
// BIMODAL: u1-pk-estimate-count=a
// BIMODAL: u1-pk-estimate-reasonable=a
// Figures (Nov 2026): the shape, solid and instrument entries carry
// inline SVG diagrams drawn from each generator's own values, with
// the helpers in bank-helpers.js. Conversion, referent, estimation,
// justification and strategy entries stay figureless.
// Route 2 build, December 2, 2026 (Sketches 1 and 2 from the
// extension plan, both approved by Jason December 2, 2026).
// CRMARKS: u1-planter-claim=4
// CRMARKS: u1-cone-shortcut=4
// Level 2 depth build, December 3, 2026 (pre-midterm priority
// round): twelve new Level 2 entries lifting the fragile Unit 1
// codes 5.1, 5.6, 5.7, 5.8, 5.10, 5.11, 5.12, 5.13, 5.15, 6.3
// and 6.4 to depth 2, and giving the Level 2-less codes 5.5,
// 5.14 and 6.1 a Level 2 carrier.
// CRMARKS: u1-sketch-solid=3
// CRMARKS: u1-relation-compare=2
// CRMARKS: u1-vol-unknown-2=2
// CRMARKS: u1-sphere-pair=3
// CRMARKS: u1-referent-measure=2
// CRMARKS: u1-estimate-chain=2
// CRMARKS: u1-justify-measure=3
// CRMARKS: u1-instrument-problem=2
// CRMARKS: u1-strategy-measure=3
// CRMARKS: u1-convert-chain=2
// CRMARKS: u1-unit-analysis-2=2
// CRMARKS: u1-reasonable-2=3
// BIMODAL: u1-relation-compare=a
// BIMODAL: u1-referent-measure=a
// BIMODAL: u1-estimate-chain=a
// BIMODAL: u1-justify-measure=b
// BIMODAL: u1-strategy-measure=b
// BIMODAL: u1-unit-analysis-2=b
// BIMODAL: u1-reasonable-2=b
/* Unit 1: Measurement (indicators 5.1 to 5.15, 6.1 to 6.4).
   All scenarios and values are original. Helper prefix: u1. */

function u1r1(n){return Math.round(n*10)/10;}
function u1r2(n){return Math.round(n*100)/100;}
function u1setOk(a){return (new Set(a.map(function(x){return String(x);})).size===a.length);}
/* Rendered-length discipline for a multiple-choice set: the key
   must not be the unique longest option beyond 15 percent of the
   runner-up, nor the unique shortest beyond 15 percent. */
function u1keyLenOk(keyStr,ds){
  var k=String(keyStr).length,ls=ds.map(function(d){return String(d).length;});
  var mx=Math.max.apply(null,ls),mn=Math.min.apply(null,ls);
  if(k>mx&&k>1.15*mx)return false;
  if(k<mn&&k*1.15<mn)return false;
  return true;
}

/* Rule 7 (balanced precision, pairs criterion, Nov 8 2026): pad distractor
   strings with trailing zeros so no option stands alone at a unique number
   of decimal places. The correct option's string is never changed, no value
   changes, and no randomness is consumed. Applies only when every option is
   a bare number string; otherwise the set is returned unchanged. */
function balDp(keyStr,ds){
  function dpOf(s){var m=/^-?\d+(?:\.(\d+))?$/.exec(s);if(!m)return null;return m[1]?m[1].length:0;}
  function padTo(s,dp){var cur=dpOf(s);if(cur===null||dp<=cur)return s;if(s.indexOf(".")<0)return s+"."+Array(dp+1).join("0");return s+Array(dp-cur+1).join("0");}
  var all=[keyStr].concat(ds),dps=all.map(dpOf);
  if(dps.some(function(d){return d===null;}))return ds;
  function ok(list){var c={};list.forEach(function(d){c[d]=(c[d]||0)+1;});return Object.keys(c).every(function(k){return c[k]!==1;});}
  if(ok(dps))return ds;
  var cap=Math.max.apply(null,dps)+2,best=null,bestCost=1e9;
  for(var a=dps[1];a<=cap;a++)for(var b=dps[2];b<=cap;b++)for(var c2=dps[3];c2<=cap;c2++){
    var cand=[dps[0],a,b,c2];
    if(!ok(cand))continue;
    var cost=(a-dps[1])+(b-dps[2])+(c2-dps[3]);
    if(cost<bestCost){bestCost=cost;best=[a,b,c2];}
  }
  if(!best)return ds;
  return ds.map(function(s,i){return padTo(s,best[i]);});
}

/* 1. Convert within one system */
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-convert-between
// CONTEXT: u1-convert-multistep
// CONTEXT: u1-estimate
// CONTEXT: u1-linear-problem
// CONTEXT: u1-sa-basic
// CONTEXT: u1-vol-basic
// CONTEXT: u1-sphere
// CONTEXT: u1-composite
// CONTEXT: u1-read-instrument
// CONTEXT: u1-composite-sa
// CONTEXT: u1-sphere-pair
// CONTEXT: u1-instrument-problem
// CONTEXT: u1-estimate-chain
// CONTEXT: u1-pk-sa-problem
// CONTEXT: u1-pk-sa-composite
// CONTEXT: u1-pk-money-decimals
// CONTEXT: u1-pk-ratio-problem
// CONTEXT: u1-pk-unit-rate-cost
// CONTEXT: u1-pk-estimate-count
// CONTEXT: u1-planter-claim
// CONTEXT: u1-cone-shortcut
// CONTEXT: u1-reasonable
// CONTEXT: u1-reasonable-2
// CONTEXT: u1-justify-unit
// CONTEXT: u1-justify-measure
// CONTEXT: u1-strategy
// CONTEXT: u1-strategy-measure
// CONTEXT: u1-pk-overlap
// CONTEXT: u1-pk-frac-context
// CONTEXT: u1-convert-chain
E("u1-convert-si",1,["6.1"],1,"gen",function(){
  var modes=[
    {from:"kilometres",to:"metres",f:1000,alts:[100,10000,10],dec:true,note:"1 kilometre = 1000 metres"},
    {from:"metres",to:"centimetres",f:100,alts:[10,1000,10000],dec:true,note:"1 metre = 100 centimetres"},
    {from:"centimetres",to:"millimetres",f:10,alts:[100,1000,2],dec:false,note:"1 centimetre = 10 millimetres"},
    {from:"metres",to:"millimetres",f:1000,alts:[100,10,10000],dec:true,note:"1 metre = 1000 millimetres"},
    {from:"centimetres",to:"metres",f:0.01,alts:[0.1,0.001,10],dec:false,note:"100 centimetres = 1 metre"},
    {from:"millimetres",to:"centimetres",f:0.1,alts:[0.01,10,0.001],dec:false,note:"10 millimetres = 1 centimetre"},
    {from:"feet",to:"inches",f:12,alts:[3,36,6],dec:false,note:"1 foot = 12 inches"},
    {from:"yards",to:"feet",f:3,alts:[12,36,2],dec:false,note:"1 yard = 3 feet"},
    {from:"yards",to:"inches",f:36,alts:[12,3,72],dec:false,note:"1 yard = 36 inches"}
  ];
  var m=pick(modes),v,ans,tries=0,ds;
  do{
    v=m.dec?ri(2,24)+pick([0,0.25,0.5,0.75]):ri(3,40);
    if(m.f<1&&m.from==="centimetres")v=ri(2,40)*50;
    if(m.f===0.1)v=ri(3,40)*10;
    ans=u1r2(v*m.f);
    ds=m.alts.map(function(a){return fmt(u1r2(v*a));});
    tries++;
  }while(!u1setOk([fmt(ans)].concat(ds))&&tries<80);
  var sol="Use the fact that "+m.note+". Multiply or divide by the conversion factor: \\[ "+fmt(v)+" \\times "+fmt(m.f)+" = "+fmt(ans)+" \\] So the measure is <b>"+fmt(ans)+" "+m.to+"</b>.";
  if(m.f<1)sol="Use the fact that "+m.note+". Divide by the number of smaller units in one larger unit: \\[ "+fmt(v)+" \\times "+fmt(m.f)+" = "+fmt(ans)+" \\] So the measure is <b>"+fmt(ans)+" "+m.to+"</b>.";
  return mcq("Convert "+fmt(v)+" "+m.from+" to "+m.to+".",fmt(ans),balDp(fmt(ans),ds),sol,{mode:m.from+"-"+m.to,v:v});
});

/* 2. Convert between systems, multiple choice with numeric options */
E("u1-convert-between",1,["6.1","6.2"],1,"gen",function(){
  var mode=ri(1,5),v,ans,ds,prompt,sol,tries=0;
  do{
    tries++;
    if(mode===1){
      v=ri(2,40)+pick([0,0.25,0.5,0.75]); ans=u1r2(v*2.54);
      ds=[fmt(u1r2(v*2.5)),fmt(u1r2(v/2.54)),fmt(u1r2(v*25.4))];
      prompt="A ribbon is "+fmt(v)+" inches long. Convert this length to centimetres. Use 1 inch = 2.54 centimetres. Give the length in centimetres.";
      sol="Multiply by the conversion factor: \\[ \\begin{aligned} "+fmt(v)+" \\times 2.54 &= "+fmt(ans)+" \\end{aligned} \\] So the ribbon is <b>"+fmt(ans)+" centimetres</b> long.";
    }else if(mode===2){
      v=ri(10,60); ans=u1r2(v*0.3048);
      ds=[fmt(u1r2(v*0.3)),fmt(u1r2(v*3.048)),fmt(u1r2(v*0.03048))];
      prompt="An extension cable is "+v+" feet long. Convert this length to metres. Use 1 foot = 0.3048 metres. Give the length in metres.";
      sol="Multiply by the conversion factor: \\[ \\begin{aligned} "+v+" \\times 0.3048 &= "+fmt(ans)+" \\end{aligned} \\] So the cable is <b>"+fmt(ans)+" metres</b> long.";
    }else if(mode===3){
      v=ri(2,90); ans=u1r1(v*1.6);
      ds=[fmt(u1r1(v*0.16)),fmt(v*16),fmt(u1r1(v*2.6))];
      prompt="A hiking trail is "+v+" miles long. Convert this length to kilometres. Use 1 mile = 1.6 kilometres. Give the length in kilometres.";
      sol="Multiply by the conversion factor: \\[ \\begin{aligned} "+v+" \\times 1.6 &= "+fmt(ans)+" \\end{aligned} \\] So the trail is <b>"+fmt(ans)+" kilometres</b> long.";
    }else if(mode===4){
      v=ri(2,40); ans=u1r2(v*3.28);
      ds=[fmt(u1r2(v*0.328)),fmt(u1r2(v*32.8)),fmt(u1r2(v*2.28))];
      prompt="A rope is "+v+" metres long. Convert this length to feet. Use 1 metre = 3.28 feet. Give the length in feet.";
      sol="Multiply by the conversion factor: \\[ \\begin{aligned} "+v+" \\times 3.28 &= "+fmt(ans)+" \\end{aligned} \\] So the rope is <b>"+fmt(ans)+" feet</b> long.";
    }else{
      var t=ri(2,30); v=u1r2(t*2.54); ans=t;
      ds=[fmt(u1r2(v*2.54)),fmt(t/2),fmt(t*2)];
      prompt="A photograph is "+fmt(v)+" centimetres wide. Convert this width to inches. Use 1 inch = 2.54 centimetres. Give the width in inches.";
      sol="Divide by the conversion factor, since centimetres are the smaller unit here: \\[ \\begin{aligned} "+fmt(v)+" \\div 2.54 &= "+fmt(ans)+" \\end{aligned} \\] So the photograph is <b>"+fmt(ans)+" inches</b> wide.";
    }
  }while(!u1setOk([fmt(ans)].concat(ds))&&tries<80);
  return mcq(prompt,fmt(ans),balDp(fmt(ans),ds),sol,{mode:mode,v:v});
});

/* 3. Multistep conversions, numeric answer */
E("u1-convert-multistep",1,["6.2"],2,"gen",function(){
  var mode=ri(1,6);
  if(mode===1){
    var ft=ri(3,7),inch=ri(0,11),tot=ft*12+inch,ans=u1r2(tot*2.54);
    return numq("A student is "+ft+" feet "+inch+" inches tall. Convert this height to centimetres. Use 1 inch = 2.54 centimetres.",ans,0.011,
      "First change the whole height to inches, then convert: \\[ \\begin{aligned} "+ft+" \\times 12 + "+inch+" &= "+tot+" \\text{ inches} \\\\ "+tot+" \\times 2.54 &= "+fmt(ans)+" \\end{aligned} \\] So the height is <b>"+fmt(ans)+" centimetres</b>.",{mode:mode,ft:ft,inch:inch});
  }
  if(mode===2){
    var yd=ri(2,20),f2=pick([1,2]),ans2=yd*36+f2*12;
    return numq("A garden hose is "+yd+" yards "+f2+" feet long. Convert this length to inches.",ans2,0.011,
      "Change each part to inches and add: \\[ \\begin{aligned} "+yd+" \\times 36 &= "+(yd*36)+" \\\\ "+f2+" \\times 12 &= "+(f2*12)+" \\\\ \\text{Total} &= "+ans2+" \\end{aligned} \\] So the hose is <b>"+ans2+" inches</b> long.",{mode:mode,yd:yd,f2:f2});
  }
  if(mode===3){
    var yd3=ri(2,30),ans3=yd3*36;
    return numq("A roll of fencing is "+yd3+" yards long. Convert this length to inches.",ans3,0.011,
      "Work through feet as the middle step: \\[ \\begin{aligned} "+yd3+" \\times 3 &= "+(yd3*3)+" \\text{ feet} \\\\ "+(yd3*3)+" \\times 12 &= "+ans3+" \\end{aligned} \\] So the fencing is <b>"+ans3+" inches</b> long.",{mode:mode,yd:yd3});
  }
  if(mode===4){
    var m4=ri(1,5),c4=pick([10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]),ans4=m4*1000+c4*10;
    return numq("A ribbon is "+m4+" metres "+c4+" centimetres long. Convert this length to millimetres.",ans4,0.011,
      "Change each part to millimetres and add: \\[ \\begin{aligned} "+m4+" \\times 1000 &= "+(m4*1000)+" \\\\ "+c4+" \\times 10 &= "+(c4*10)+" \\\\ \\text{Total} &= "+ans4+" \\end{aligned} \\] So the ribbon is <b>"+ans4+" millimetres</b> long.",{mode:mode,m:m4,c:c4});
  }
  if(mode===5){
    var km=ri(1,9),m5=pick([50,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,850,900]),ans5=km*1000+m5;
    return numq("A cycling route is "+km+" kilometres "+m5+" metres long. Convert this length to metres.",ans5,0.011,
      "Change the kilometres to metres and add: \\[ \\begin{aligned} "+km+" \\times 1000 + "+m5+" &= "+ans5+" \\end{aligned} \\] So the route is <b>"+ans5+" metres</b> long.",{mode:mode,km:km,m:m5});
  }
  var tt=ri(3,30),cm6=u1r2(tt*2.54);
  return numq("A shelf board is "+fmt(cm6)+" centimetres long. Convert this length to inches. Use 1 inch = 2.54 centimetres.",tt,0.011,
    "Divide by the conversion factor: \\[ \\begin{aligned} "+fmt(cm6)+" \\div 2.54 &= "+tt+" \\end{aligned} \\] So the board is <b>"+tt+" inches</b> long.",{mode:mode,t:tt});
});

/* 4. Unit analysis setups */
E("u1-unit-analysis",1,["6.3"],1,"var",varset([
  function(){return mcq("Which setup correctly converts 7.5 kilometres to metres?",
    "7.5 km x (1000 m / 1 km)",
    ["7.5 km x (1 km / 1000 m)","7.5 km x (100 m / 1 km)","7.5 km x (1 m / 1000 km)"],
    "In the correct setup the kilometre units cancel and only metres remain, and the factor uses 1000 m = 1 km. The correct setup is <b>7.5 km x (1000 m / 1 km)</b>.",{});},
  function(){return mcq("Which setup correctly converts 48 inches to feet?",
    "48 in x (1 ft / 12 in)",
    ["48 in x (12 in / 1 ft)","48 in x (1 ft / 36 in)","48 in x (12 ft / 1 in)"],
    "In the correct setup the inch units cancel and only feet remain, and the factor uses 1 ft = 12 in. The correct setup is <b>48 in x (1 ft / 12 in)</b>.",{});},
  function(){return mcq("Which setup correctly converts 250 centimetres to metres?",
    "250 cm x (1 m / 100 cm)",
    ["250 cm x (100 cm / 1 m)","250 cm x (1 m / 10 cm)","250 cm x (1000 m / 1 cm)"],
    "In the correct setup the centimetre units cancel and only metres remain, and the factor uses 1 m = 100 cm. The correct setup is <b>250 cm x (1 m / 100 cm)</b>.",{});},
  function(){return mcq("Which setup correctly converts 6 feet to inches?",
    "6 ft x (12 in / 1 ft)",
    ["6 ft x (1 ft / 12 in)","6 ft x (36 in / 1 ft)","6 ft x (1 in / 12 ft)"],
    "In the correct setup the foot units cancel and only inches remain, and the factor uses 1 ft = 12 in. The correct setup is <b>6 ft x (12 in / 1 ft)</b>.",{});},
  function(){return mcq("Which setup correctly converts 9 miles to kilometres? Use 1 mile = 1.6 kilometres.",
    "9 mi x (1.6 km / 1 mi)",
    ["9 mi x (1 mi / 1.6 km)","9 mi x (16 km / 1 mi)","9 mi x (1.6 mi / 1 km)"],
    "In the correct setup the mile units cancel and only kilometres remain, and the factor uses 1 mi = 1.6 km. The correct setup is <b>9 mi x (1.6 km / 1 mi)</b>.",{});},
  function(){return mcq("Which setup correctly converts 3.2 metres to centimetres?",
    "3.2 m x (100 cm / 1 m)",
    ["3.2 m x (1 m / 100 cm)","3.2 m x (10 cm / 1 m)","3.2 m x (100 m / 1 cm)"],
    "In the correct setup the metre units cancel and only centimetres remain, and the factor uses 1 m = 100 cm. The correct setup is <b>3.2 m x (100 cm / 1 m)</b>.",{});},
  function(){return mcq("A student writes 5 yd x (1 yd / 3 ft) to convert 5 yards to feet. Which statement describes this setup?",
    "The units do not cancel to feet, and the factor is upside down",
    ["The units cancel to feet, and the factor is written correctly","The units cancel to yards, and the factor is written correctly","The units do not cancel to feet, but the answer will still be feet"],
    "The yard in the numerator cannot cancel the yards in the given measure, so the units do not reduce to feet, and the conversion factor is also upside down. The statement is <b>the units do not cancel to feet, and the factor is upside down</b>.",{});},
  function(){return mcq("Which setup correctly converts 420 millimetres to centimetres?",
    "420 mm x (1 cm / 10 mm)",
    ["420 mm x (10 mm / 1 cm)","420 mm x (1 cm / 100 mm)","420 mm x (10 cm / 1 mm)"],
    "In the correct setup the millimetre units cancel and only centimetres remain, and the factor uses 1 cm = 10 mm. The correct setup is <b>420 mm x (1 cm / 10 mm)</b>.",{});}
]));

/* 5. Reasonableness of a conversion, mental mathematics */
// Level 3 audit Nov 30, 2026: retagged 3 to 1. Indicator 6.4 names judging the reasonableness of a conversion using mental mathematics; one recalled conversion fact applied once decides every deal, and the verdict follows from the computed value. The minority referent-estimate variants are a single multiplication.
// LEVELBASIS: u1-reasonable=judge a stated conversion against one recalled conversion fact, or estimate with one referent multiplication (6.4)
E("u1-reasonable",1,["6.4"],1,"var",varset([
  function(){return mcq("A runner says a 5 kilometre run is 500 metres long. Judge this conversion.",
    "Not reasonable: 1 km is 1000 m, so 5 km should be 5000 m",
    ["Reasonable: 1 km is 100 m, so 5 km should be 500 m","Not reasonable: 1 km is 100 m, so 5 km should be 50000 m","Reasonable: 1 km is 1000 m, so 5 km should be 500 m"],
    "Mentally, 1 km = 1000 m, so 5 km = 5000 m. The claim of 500 m is ten times too small. It is <b>not reasonable: 1 km is 1000 m, so 5 km should be 5000 m</b>.",{});},
  function(){return mcq("A ribbon 30 centimetres long is described as about 12 inches long. Judge this conversion. Use 1 inch = 2.54 centimetres.",
    "Reasonable: 30 divided by about 2.5 is about 12",
    ["Not reasonable: 30 divided by about 2.5 is about 12","Reasonable: 30 times about 2.5 is about 12","Not reasonable: 30 times about 2.5 is about 75"],
    "Mentally, divide 30 by about 2.5 to get about 12, which matches the claim. It is <b>reasonable: 30 divided by about 2.5 is about 12</b>.",{});},
  function(){return mcq("A student 180 centimetres tall is described as 18 feet tall. Judge this conversion.",
    "Not reasonable: 180 cm is about 1.8 m, which is about 6 ft",
    ["Reasonable: 180 cm is about 1.8 m, which is about 6 ft in height","Not reasonable: 180 cm is about 18 m, which is about 6 ft","Reasonable: 180 cm is about 18 m, which is about 60 ft"],
    "Mentally, 180 cm is 1.8 m, and a person 1.8 m tall is about 6 ft tall, not 18 ft. It is <b>not reasonable: 180 cm is about 1.8 m, which is about 6 ft</b>.",{});},
  function(){return mcq("A board 8 feet long is described as about 2.4 metres long. Judge this conversion.",
    "Reasonable: 1 ft is about 0.3 m, so 8 ft is about 2.4 m",
    ["Not reasonable: 1 ft is about 0.3 m, so 8 ft is about 2.4 m","Reasonable: 1 ft is about 3 m, so 8 ft is about 2.4 m","Not reasonable: 1 ft is about 3 m, so 8 ft is about 24 m"],
    "Mentally, 1 ft is about 0.3 m, so 8 ft is about 2.4 m, which matches the claim. It is <b>reasonable: 1 ft is about 0.3 m, so 8 ft is about 2.4 m</b>.",{});},
  function(){return mcq("A paperclip 3 centimetres long is described as 30 millimetres long. Judge this conversion.",
    "Reasonable: 1 cm is 10 mm, so 3 cm should be 30 mm here",
    ["Not reasonable: 1 cm is 10 mm, so 3 cm should be 30 mm","Reasonable: 1 cm is 100 mm, so 3 cm should be 30 mm","Not reasonable: 1 cm is 100 mm, so 3 cm should be 300 mm"],
    "Mentally, 1 cm = 10 mm, so 3 cm = 30 mm, which matches the claim. It is <b>reasonable: 1 cm is 10 mm, so 3 cm should be 30 mm here</b>.",{});},
  function(){return mcq("A drive of 100 kilometres is described as about 620 miles. Judge this conversion. Use 1 mile = 1.6 kilometres.",
    "Not reasonable: 100 divided by 1.6 is about 62, not 620",
    ["Reasonable: 100 divided by 1.6 is about 62, not 620","Not reasonable: 100 times 1.6 is about 160, not 620","Reasonable: 100 times 1.6 is about 620 miles, not 160 km at all"],
    "Mentally, divide 100 by 1.6 to get about 62 miles. The claim of 620 miles is ten times too large. It is <b>not reasonable: 100 divided by 1.6 is about 62, not 620</b>.",{});},
  function(){return mcq("A ribbon 45 centimetres wide is described as 4.5 metres wide. Judge this conversion.",
    "Not reasonable: 45 cm is 0.45 m, since 100 cm make 1 m",
    ["Reasonable: 45 cm is 0.45 m, since 100 cm make 1 m","Not reasonable: 45 cm is 4.5 m, since 10 cm make 1 m","Reasonable: 45 cm is 45 m, since 100 cm make up one full metre stick"],
    "Mentally, 45 cm is a little under half of 100 cm, so it is 0.45 m, not 4.5 m. It is <b>not reasonable: 45 cm is 0.45 m, since 100 cm make 1 m</b>.",{});},
  function(){return mcq("A yardstick 3 feet long is described as 36 inches long. Judge this conversion.",
    "Reasonable: 1 ft is 12 in, so 3 ft should be 36 in",
    ["Not reasonable: 1 ft is 12 in, so 3 ft should be 36 in","Reasonable: 1 ft is 36 in, so 3 ft should be 36 in","Not reasonable: 1 ft is 36 in, so 3 ft should be 108 in"],
    "Mentally, 1 ft = 12 in, so 3 ft = 36 in, which matches the claim. It is <b>reasonable: 1 ft is 12 in, so 3 ft should be 36 in</b>.",{});}
]));

/* 6. Referents and comparing SI and imperial units */
E("u1-referent",1,["5.10","5.11"],1,"var",varset([
  function(){return mcq("Which unit is the best choice for measuring the length of a pencil?",
    "centimetres",["millimetres","kilometres","metres"],
    "A pencil is about 18 units long in centimetres, a manageable count. Millimetres give a large count for a hand object and metres and kilometres are far too large. The best unit is <b>centimetres</b>.",{});},
  function(){return mcq("Which referent is closest to 1 millimetre?",
    "the thickness of a dime",["the width of a fingernail","the height of a doorway","the length of a paperclip"],
    "A dime is about 1 mm thick. A fingernail is about 1 cm wide, a paperclip is a few centimetres long, and a doorway is about 2 m high. The closest referent is <b>the thickness of a dime</b>.",{});},
  function(){return mcq("Which unit is the best choice for measuring the distance between two towns?",
    "kilometres",["centimetres","metres","millimetres"],
    "Town to town distances run to tens or hundreds of kilometres, a manageable count. The smaller units would give enormous counts. The best unit is <b>kilometres</b>.",{});},
  function(){return mcq("Which referent is closest to 1 centimetre?",
    "the width of a fingernail",["the thickness of a dime","the height of a doorway","the length of a shoelace"],
    "A fingernail is about 1 cm wide. A dime is about 1 mm thick, a doorway is about 2 m high, and a shoelace is close to a metre long. The closest referent is <b>the width of a fingernail</b>.",{});},
  function(){return mcq("Which statement correctly compares 1 metre and 1 yard?",
    "A metre is a little longer than a yard",["A yard is a little longer than a metre","A metre is exactly the same as a yard","A yard is about twice as long as a metre"],
    "One metre is about 39 inches and one yard is 36 inches, so a metre is a little longer. The correct statement is <b>a metre is a little longer than a yard</b>.",{});},
  function(){return mcq("Which statement correctly compares 1 kilometre and 1 mile?",
    "A mile is longer than a kilometre",["A kilometre is longer than a mile","A mile is exactly the same as a kilometre","A kilometre is about twice as long as a mile"],
    "One mile is about 1.6 kilometres, so a mile is longer. The correct statement is <b>a mile is longer than a kilometre</b>.",{});},
  function(){return mcq("Which referent is closest to 1 inch?",
    "the width of an adult thumb",["the width of a fingernail","the height of a doorway","the length of a paperclip"],
    "An adult thumb is about 1 inch, or 2.54 cm, wide. A fingernail is about 1 cm wide, a paperclip is longer than an inch, and a doorway is about 2 m high. The closest referent is <b>the width of an adult thumb</b>.",{});},
  function(){return mcq("Which unit is the best choice for measuring the height of a classroom ceiling?",
    "metres",["centimetres","kilometres","millimetres"],
    "A ceiling is a few metres high, a manageable count in metres. Centimetres and millimetres give large counts and kilometres are far too large. The best unit is <b>metres</b>.",{});},
  function(){return mcq("Which referent is closest to 1 foot?",
    "the length of a standard ruler",["the width of an adult thumb","the height of a doorway","the length of a shoelace"],
    "A standard ruler is 12 inches, which is 1 foot. A thumb is about 1 inch wide, a doorway is about 2 m high, and a shoelace is close to a metre. The closest referent is <b>the length of a standard ruler</b>.",{});},
  function(){return mcq("Which statement correctly compares a centimetre and an inch?",
    "An inch is longer than a centimetre",["A centimetre is longer than an inch","An inch is exactly the same as a centimetre","A centimetre is about twice as long as an inch"],
    "One inch is 2.54 centimetres, so an inch is longer. The correct statement is <b>an inch is longer than a centimetre</b>.",{});}
]));

/* 7. Estimate a length using a referent */
E("u1-estimate",1,["5.12"],1,"var",varset([
  function(){return mcq("A doorway is about 2 metres high. A classroom wall is about 4 doorway heights wide. Estimate the width of the wall, in metres.",
    "8",["4","12","20"],
    "Use the doorway as the referent and multiply the count by its height: \\[ 4 \\times 2 = 8 \\] The best estimate is <b>8 metres</b>.",{});},
  function(){return mcq("A paperclip is about 3 centimetres long. A desk is about 20 paperclip lengths wide. Estimate the width of the desk, in centimetres.",
    "60",["23","40","120"],
    "Use the paperclip as the referent and multiply the count by its length: \\[ 20 \\times 3 = 60 \\] The best estimate is <b>60 centimetres</b>.",{});},
  function(){return mcq("One long stride is about 1 metre. A hallway takes about 15 strides to walk. Estimate the length of the hallway, in metres.",
    "15",["5","30","45"],
    "Use the stride as the referent and multiply the count by its length: \\[ 15 \\times 1 = 15 \\] The best estimate is <b>15 metres</b>.",{});},
  function(){return mcq("A student is about 1.8 metres tall. A tree is about 4 student heights tall. Estimate the height of the tree, in metres.",
    "7.2",["3.6","5.4","10.8"],
    "Use the student height as the referent and multiply: \\[ 4 \\times 1.8 = 7.2 \\] The best estimate is <b>7.2 metres</b>.",{});},
  function(){return mcq("A thumb width is about 2 centimetres. A phone is about 7 thumb widths wide. Estimate the width of the phone, in centimetres.",
    "14",["7","9","28"],
    "Use the thumb width as the referent and multiply the count by its width: \\[ 7 \\times 2 = 14 \\] The best estimate is <b>14 centimetres</b>.",{});},
  function(){return mcq("A car is about 4 metres long. A bus is about 3 car lengths long. Estimate the length of the bus, in metres.",
    "12",["7","8","24"],
    "Use the car as the referent and multiply the count by its length: \\[ 3 \\times 4 = 12 \\] The best estimate is <b>12 metres</b>.",{});},
  function(){return mcq("A floor tile is about 30 centimetres wide. A kitchen floor is about 12 tiles wide. Estimate the width of the floor, in centimetres.",
    "360",["42","180","720"],
    "Use the tile as the referent and multiply the count by its width: \\[ 12 \\times 30 = 360 \\] The best estimate is <b>360 centimetres</b>.",{});},
  function(){return mcq("A doorway is about 2 metres high. A school building is about 5 doorway heights tall. Estimate the height of the building, in metres.",
    "10",["7","15","25"],
    "Use the doorway as the referent and multiply the count by its height: \\[ 5 \\times 2 = 10 \\] The best estimate is <b>10 metres</b>.",{});}
]));

/* 8. Justify the choice of unit in a problem context */
// Level 3 audit Nov 30, 2026: retagged 3 to 1. Indicator 5.13 names justifying the choice of unit; as delivered the student recognizes the one pairing consistent with the single taught principle, unit matched to the size of the measure with a manageable count, and every distractor fails that principle on its face.
// LEVELBASIS: u1-justify-unit=recognize the unit matched to the size of the measure (5.13)
E("u1-justify-unit",1,["5.13"],1,"var",varset([
  function(){return mcq("A town crew must record the length of a marathon course for a race permit. Which choice of unit is best justified?",
    "Kilometres, because the course is long and the count stays manageable",
    ["Millimetres, because the course is long and the count stays small","Centimetres, because the course is short and the count stays manageable","Metres only, because the course is short and no other unit can be used"],
    "A marathon course is tens of kilometres long, so kilometres keep the count manageable while still describing the full distance. The best justified choice is <b>kilometres, because the course is long and the count stays manageable</b>.",{});},
  function(){return mcq("A carpenter must record the thickness of a sheet of plywood for a cutting plan. Which choice of unit is best justified?",
    "Millimetres, because the sheet is thin and small units show the detail",
    ["Kilometres, because the sheet is thin and small units show the detail","Metres only, because the sheet is thick and large units show the detail","Centimetres, because the sheet is thin and no other unit can be used"],
    "Plywood thickness is a small measure, so millimetres give a whole number count that shows the detail a cutting plan needs. The best justified choice is <b>millimetres, because the sheet is thin and small units show the detail</b>.",{});},
  function(){return mcq("A nurse must record a student height for a health form. Which choice of unit is best justified?",
    "Centimetres, because a height is moderate and the count is easy to read",
    ["Kilometres, because a height is moderate and the count is easy to read","Millimetres, because a height is very large and the count is easy to read","Metres only, because a height is moderate and decimals are never allowed"],
    "A student height is a moderate measure, and centimetres give a whole number count that is easy to read and compare. The best justified choice is <b>centimetres, because a height is moderate and the count is easy to read</b>.",{});},
  function(){return mcq("A gardener must buy a hose that reaches across a backyard. Which choice of unit is best justified?",
    "Metres, because the yard is moderate and the count is easy to handle too",
    ["Millimetres, because the yard is moderate and the count is easy to handle","Kilometres, because the yard is very small and the count is easy to handle","Inches only, because the yard is moderate and no other unit can be used"],
    "A backyard reach is a moderate measure of some metres, so metres keep the count easy to handle when choosing a hose. The best justified choice is <b>metres, because the yard is moderate and the count is easy to handle</b>.",{});},
  function(){return mcq("A machinist must record the length of a small screw for a parts order. Which choice of unit is best justified?",
    "Millimetres, because the screw is tiny and small units show the detail",
    ["Centimetres, because the screw is tiny and small units show the detail","Metres only, because the screw is long and large units show the detail","Kilometres, because the screw is tiny and no other unit can be used"],
    "A screw length is a tiny measure, so millimetres give a whole number count that shows the detail a parts order needs. The best justified choice is <b>millimetres, because the screw is tiny and small units show the detail</b>.",{});},
  function(){return mcq("A coach must record the length of a running track for a meet schedule. Which choice of unit is best justified?",
    "Metres, because the track is moderate and the count is standard for races",
    ["Kilometres, because the track is moderate and the count is standard for races","Millimetres, because the track is very long and the count is standard for races","Centimetres, because the track is moderate and no other unit can be used"],
    "A track lap is a moderate measure, and metres are the standard unit for race distances, keeping the count familiar. The best justified choice is <b>metres, because the track is moderate and the count is standard for races</b>.",{});},
  function(){return mcq("A mover must record the width of a doorway to check whether a sofa fits. Which choice of unit is best justified?",
    "Centimetres, because the width is under a metre and detail still counts",
    ["Kilometres, because the width is under a metre and detail still matters","Metres only, because the width is very large and detail still matters","Millimetres, because the width is under a metre and no detail is needed"],
    "A doorway width is under a metre, and centimetres give a precise whole number count for checking a fit. The best justified choice is <b>centimetres, because the width is under a metre and detail still matters</b>.",{});},
  function(){return mcq("A driver must record the distance of a highway trip for a log book. Which choice of unit is best justified?",
    "Kilometres, because the trip is long and the count stays manageable",
    ["Centimetres, because the trip is long and the count stays manageable","Millimetres, because the trip is short and the count stays manageable","Metres only, because the trip is long and no other unit can be used"],
    "A highway trip is a long distance, so kilometres keep the count manageable in a log book. The best justified choice is <b>kilometres, because the trip is long and the count stays manageable</b>.",{});}
]));

/* 9. Linear measure with instruments, multiple choice with numeric options */
E("u1-linear-problem",1,["5.14"],1,"gen",function(){
  var mode=ri(1,5),ans,ds,prompt,sol,tries=0,v1,v2;
  do{
    tries++;
    if(mode===1){
      v1=ri(5,24); var C=u1r1(Math.PI*v1); ans=v1;
      ds=[fmt(v1/2),fmt(v1*2),fmt(v1+3)];
      prompt="A tape measure wrapped around a circular jar reads "+fmt(C)+" centimetres. The reading is the circumference of the jar. Determine the diameter of the jar, in centimetres.";
      sol="The diameter comes from the circumference formula: \\[ \\begin{aligned} d &= \\frac{C}{\\pi} \\\\ &= \\frac{"+fmt(C)+"}{\\pi} \\\\ &\\approx "+v1+" \\end{aligned} \\] So the diameter is <b>"+v1+" centimetres</b>.";
    }else if(mode===2){
      v1=ri(3,15); var C2=u1r1(2*Math.PI*v1); ans=v1;
      ds=[fmt(v1*2),fmt(v1/2),fmt(v1+4)];
      prompt="A tape measure wrapped around a tree trunk reads "+fmt(C2)+" centimetres. The reading is the circumference of the trunk. Determine the radius of the trunk, in centimetres.";
      sol="The radius comes from the circumference formula: \\[ \\begin{aligned} r &= \\frac{C}{2\\pi} \\\\ &= \\frac{"+fmt(C2)+"}{2\\pi} \\\\ &\\approx "+v1+" \\end{aligned} \\] So the radius is <b>"+v1+" centimetres</b>.";
    }else if(mode===3){
      v1=ri(3,20); v2=ri(3,15); ans=2*(v1+v2);
      ds=[fmt(v1+v2),fmt(v1*v2),fmt(2*v1+v2)];
      prompt="A tape measure gives the length of a rectangular garden as "+v1+" metres and the width as "+v2+" metres. Determine the perimeter of the garden, in metres.";
      sol="Add the four sides. The two lengths are each "+v1+" metres and the two widths are each "+v2+" metres: \\[ \\begin{aligned} P &= "+v1+" + "+v2+" + "+v1+" + "+v2+" \\\\ &= "+ans+" \\end{aligned} \\] So the perimeter is <b>"+ans+" metres</b>.";
    }else if(mode===4){
      v1=pick([10,20,25,50]); v2=pick([2,3,4,5]); var tot4=v1*v2/10; ans=v2/10;
      ds=[fmt(tot4),fmt(v2),fmt(v2/100)];
      prompt="A caliper measures a stack of "+v1+" identical sheets of card stock as "+fmt(tot4)+" millimetres thick in total. Determine the thickness of one sheet, in millimetres.";
      sol="Divide the total thickness by the number of sheets: \\[ \\begin{aligned} \\frac{"+fmt(tot4)+"}{"+v1+"} &= "+fmt(ans)+" \\end{aligned} \\] So one sheet is <b>"+fmt(ans)+" millimetres</b> thick.";
    }else{
      v1=ri(15,80); v2=ri(3,8); ans=v1*v2;
      ds=[fmt(v1+v2),fmt(v1*v2/2),fmt(v1*2)];
      prompt="A measuring tape shows that one roll of ribbon is "+v1+" centimetres long. Determine the total length of "+v2+" identical rolls, in centimetres.";
      sol="Multiply the length of one roll by the number of rolls: \\[ \\begin{aligned} "+v1+" \\times "+v2+" &= "+ans+" \\end{aligned} \\] So the total length is <b>"+ans+" centimetres</b>.";
    }
  }while(!u1setOk([fmt(ans)].concat(ds.map(function(x){return String(x);})))&&tries<80);
  var q=mcq(prompt,fmt(ans),balDp(fmt(ans),ds),sol,{mode:mode,v1:v1,v2:v2,shape:(mode===1||mode===2)?"circle":mode===3?"rectangle":mode===4?"division":"multiplication"});
  if(mode===1)q.figure=u1figCirc(fmt(C)+" cm","d");
  else if(mode===2)q.figure=u1figCirc(fmt(C2)+" cm","r");
  else if(mode===3)q.figure=u1figRect(v1,v2,v1+" m",v2+" m");
  return q;
});

/* 10. Personal strategy for a hard-to-measure length */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Indicator 5.15 names describing a strategy for a linear measurement, and the guide's Focus text teaches the string and rope method outright; the student chooses the one complete procedure among defective variants, including the diameter variant that runs the taught method in reverse (C over pi).
// LEVELBASIS: u1-strategy=select the taught measurement strategy for a hard-to-measure length (5.15)
E("u1-strategy",1,["5.15"],2,"var",varset([
  function(){return mcq("Which strategy best determines the circumference of a water bottle?",
    "Wrap a string around the bottle, mark it, then measure the string flat out",
    ["Measure straight across the bottle top, then report that as the distance","Wrap a string around the bottle, mark it, then weigh the string on a scale","Estimate the distance by eye, then report that as the measured distance"],
    "A string can follow the curve around the bottle. Marking where it meets and measuring it flat against a ruler turns the curve into a straight length. The best strategy is to <b>wrap a string around the bottle, mark it, then measure the string flat</b>.",{});},
  function(){return mcq("Which strategy best determines the length of a curved path on a map?",
    "Lay a thread along the curve, then straighten it and measure the thread",
    ["Draw a straight line between the ends, then measure that line on the map","Lay a thread along the curve, then count the colours printed on the map","Estimate the length by eye, then convert the guess using the map scale"],
    "A thread can follow the curve. Straightening it and measuring it gives the curve length, which the map scale then converts. The best strategy is to <b>lay a thread along the curve, then straighten it and measure the thread</b>.",{});},
  function(){return mcq("Which strategy best determines the perimeter of the base of an irregular planter?",
    "Wrap a tape around the base, mark the join, then read the full tape length",
    ["Measure the longest side of the base, then multiply that length by four","Wrap a tape around the base, mark the join, then read only half the length","Estimate each side by eye, then add the guesses and report the total sum"],
    "A flexible tape can follow the irregular base all the way around, so the full reading at the join is the perimeter. The best strategy is to <b>wrap a tape around the base, mark the join, then read the full tape length</b>.",{});},
  function(){return mcq("Which strategy best determines the diameter of a tree trunk too wide to measure across directly?",
    "Measure the circumference with a tape, then divide that measure by pi",
    ["Measure the circumference with a tape, then multiply that measure by pi","Measure the height of the trunk with a tape, then divide that by pi","Estimate the width by eye, then report that guess as the diameter"],
    "The tape gives the circumference, and diameter is circumference divided by pi. The best strategy is to <b>measure the circumference with a tape, then divide that measure by pi</b>.",{});},
  function(){return mcq("Which strategy best determines the length of a curved garden edge?",
    "Lay a rope along the edge, mark its ends, then measure the rope straight out",
    ["Measure the straight distance between the ends, then report it as the length","Lay a rope along the edge, mark its ends, then count the stones beside it","Estimate the length by pacing beside it, then report the pace count alone"],
    "A rope can follow the curve. Measuring the marked rope laid straight gives the length of the edge. The best strategy is to <b>lay a rope along the edge, mark its ends, then measure the rope straight</b>.",{});},
  function(){return mcq("Which strategy best determines the circumference of a round table top?",
    "Wrap a tape around the edge, mark the join, then read the full tape length",
    ["Measure straight across the centre, then report that as the distance around","Wrap a tape around the edge, mark the join, then read only a quarter length","Estimate the distance by eye, then report that as the measured distance"],
    "A flexible tape follows the round edge all the way around, so the full reading at the join is the circumference. The best strategy is to <b>wrap a tape around the edge, mark the join, then read the full tape length</b>.",{});},
  function(){return mcq("Which strategy best determines the length of a winding hallway on a floor plan?",
    "Trace the path with a string on the plan, then measure the string and scale",
    ["Draw a straight line between the doors, then measure that line and scale it","Trace the path with a string on the plan, then weigh the string and scale it","Estimate the length by eye on the plan, then report the guess as the length"],
    "A string can trace the winding path on the plan. Measuring it and applying the plan scale gives the real length. The best strategy is to <b>trace the path with a string on the plan, then measure the string and scale it</b>.",{});},
  function(){return mcq("Which strategy best determines the perimeter of an irregularly shaped sticker?",
    "Press a thread around the outline, mark it, then measure the thread flat",
    ["Measure the widest part of the sticker, then multiply that width by four","Press a thread around the outline, mark it, then measure only half of it","Estimate each part by eye, then add the guesses and report the total sum"],
    "A thread can follow the irregular outline. Marking the join and measuring the thread flat gives the perimeter. The best strategy is to <b>press a thread around the outline, mark it, then measure the thread flat</b>.",{});}
]));

/* 11. Surface area of a basic solid, one mode describes a net (5.1) */
E("u1-sa-basic",1,["5.1","5.2"],2,"gen",function(){
  var mode=ri(1,6);
  if(mode===1||mode===2){
    var r=ri(3,10),h=ri(5,15),ans=u1r1(2*Math.PI*r*(r+h));
    var prompt=mode===1?
      "A closed cylindrical paint can has radius "+r+" cm and height "+h+" cm. Determine its total surface area. Give your answer to the nearest tenth, in square centimetres.":
      "The net of a closed cylinder is a rectangle joined to two congruent circles. The circles have radius "+r+" cm, and the rectangle has height "+h+" cm and length equal to the circumference of a circle. Sketch the net in words and determine the total surface area of the cylinder. Give your answer to the nearest tenth, in square centimetres.";
    var q=numq(prompt,ans,0.11,
      "The surface area of a closed cylinder is the two circles plus the curved rectangle: \\[ \\begin{aligned} SA &= 2\\pi r^2 + 2\\pi r h \\\\ &= 2\\pi("+r+")^2 + 2\\pi("+r+")("+h+") \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans)+" square centimetres</b>.",{mode:mode,r:r,h:h,shape:"cylinder"});
    q.figure=cylinderSVG(r,h,fmt(r)+" cm",fmt(h)+" cm");
    return q;
  }
  if(mode===3){
    var r3=ri(3,9),l3=r3+ri(2,7),ans3=u1r1(Math.PI*r3*(r3+l3));
    var q=numq("A solid cone ornament has radius "+r3+" cm and slant height "+l3+" cm. Determine its total surface area. Give your answer to the nearest tenth, in square centimetres.",ans3,0.11,
      "The surface area of a cone is the circular base plus the lateral area: \\[ \\begin{aligned} SA &= \\pi r^2 + \\pi r l \\\\ &= \\pi("+r3+")^2 + \\pi("+r3+")("+l3+") \\\\ &\\approx "+fmt(ans3)+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans3)+" square centimetres</b>.",{mode:mode,r:r3,l:l3,shape:"cone"});
    q.figure=coneSVG(r3,Math.sqrt(Math.max(l3*l3-r3*r3,0.25)),{rLab:fmt(r3)+" cm",lLab:fmt(l3)+" cm"});
    return q;
  }
  if(mode===4||mode===5){
    var a=ri(3,12),b=ri(3,12),c=ri(3,12),ans4=2*(a*b+a*c+b*c);
    var prompt4=mode===4?
      "A closed rectangular storage box has length "+a+" cm, width "+b+" cm and height "+c+" cm. Determine its total surface area. Give your answer to the nearest tenth, in square centimetres.":
      "The net of a closed rectangular prism is six rectangles in three congruent pairs, with dimensions "+a+" cm by "+b+" cm, "+a+" cm by "+c+" cm, and "+b+" cm by "+c+" cm. Sketch the net in words and determine the total surface area of the prism. Give your answer to the nearest tenth, in square centimetres.";
    var q=numq(prompt4,ans4,0.11,
      "Find the area of each face and add them together. Each face has a congruent partner, so the three different faces are counted twice: \\[ \\begin{aligned} SA &= 2("+a+"\\times"+b+") + 2("+a+"\\times"+c+") + 2("+b+"\\times"+c+") \\\\ &= "+(2*a*b)+" + "+(2*a*c)+" + "+(2*b*c)+" \\\\ &= "+ans4+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans4)+" square centimetres</b>.",{mode:mode,a:a,b:b,c:c,shape:"prism"});
    q.figure=rectangularPrismSVG(a,b,c,fmt(a)+" cm",fmt(b)+" cm",fmt(c)+" cm");
    return q;
  }
  var s=ri(4,12),l6=s+ri(2,8),ans6=s*s+2*s*l6;
  var q=numq("A square based pyramid paperweight has base side "+s+" cm and slant height "+l6+" cm. Determine its total surface area. Give your answer to the nearest tenth, in square centimetres.",ans6,0.11,
    "The surface area is the square base plus four congruent triangular faces: \\[ \\begin{aligned} SA &= s^2 + 2sl \\\\ &= "+s+"^2 + 2("+s+")("+l6+") \\\\ &= "+ans6+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans6)+" square centimetres</b>.",{mode:mode,s:s,l:l6,shape:"pyramid"});
  q.figure=squarePyramidSVG(s,Math.sqrt(Math.max(l6*l6-(s/2)*(s/2),0.25)),{sLab:fmt(s)+" cm",lLab:fmt(l6)+" cm"});
  return q;
});

/* 12. Unknown dimension from a surface area, one clean step */
E("u1-sa-unknown",1,["5.3"],2,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var r=ri(3,9),h=ri(4,14),SA=u1r1(2*Math.PI*r*(r+h));
    var q=numq("A closed cylinder has radius "+r+" cm and total surface area "+fmt(SA)+" square centimetres. Determine its height. Give your answer to the nearest tenth, in centimetres.",h,0.11,
      "Substitute into the surface area formula and solve for the height: \\[ \\begin{aligned} 2\\pi r(r + h) &= "+fmt(SA)+" \\\\ r + h &\\approx \\frac{"+fmt(SA)+"}{2\\pi("+r+")} \\\\ h &\\approx "+h+" \\end{aligned} \\] So the height is <b>"+h+" centimetres</b>.",{mode:mode,r:r,shape:"cylinder"});
    q.figure=cylinderSVG(r,h,fmt(r)+" cm","?");
    return q;
  }
  if(mode===2){
    var w=ri(3,9),h2=ri(3,9),l=ri(4,14),SA2=2*(l*w+l*h2+w*h2);
    var q=numq("A closed rectangular box has width "+w+" cm, height "+h2+" cm and total surface area "+SA2+" square centimetres. Determine its length. Give your answer to the nearest tenth, in centimetres.",l,0.11,
      "Add the areas of the faces: two are l by w, two are l by h, and two are w by h. Collect the faces that involve l, halve both sides, and solve for l: \\[ \\begin{aligned} 2(l\\times w) + 2(l\\times h) + 2(w\\times h) &= "+SA2+" \\\\ l("+w+" + "+h2+") &= "+(SA2/2-w*h2)+" \\\\ l &= "+l+" \\end{aligned} \\] So the length is <b>"+l+" centimetres</b>.",{mode:mode,w:w,h:h2,shape:"prism"});
    q.figure=rectangularPrismSVG(l,w,h2,"?",fmt(w)+" cm",fmt(h2)+" cm");
    return q;
  }
  if(mode===3){
    var l3=ri(6,14),r3=ri(3,8),LA=u1r1(Math.PI*r3*l3);
    if(r3>=l3){r3=l3-3;}
    LA=u1r1(Math.PI*r3*l3);
    var q=numq("The lateral surface area of a cone is "+fmt(LA)+" square centimetres and its slant height is "+l3+" cm. Determine its radius. Give your answer to the nearest tenth, in centimetres.",r3,0.11,
      "The lateral area is pi times radius times slant height, so divide: \\[ \\begin{aligned} r &= \\frac{LA}{\\pi l} \\\\ &\\approx \\frac{"+fmt(LA)+"}{\\pi("+l3+")} \\\\ &\\approx "+r3+" \\end{aligned} \\] So the radius is <b>"+r3+" centimetres</b>.",{mode:mode,l:l3,shape:"cone"});
    q.figure=coneSVG(r3,Math.sqrt(Math.max(l3*l3-r3*r3,0.25)),{rLab:"?",lLab:fmt(l3)+" cm"});
    return q;
  }
  var s=ri(4,12),l4=ri(5,14),SA4=s*s+2*s*l4;
  var q=numq("A square based pyramid has base side "+s+" cm and total surface area "+SA4+" square centimetres. Determine its slant height. Give your answer to the nearest tenth, in centimetres.",l4,0.11,
    "Subtract the base area, then divide by twice the base side: \\[ \\begin{aligned} 2sl &= "+SA4+" - "+s+"^2 \\\\ l &= \\frac{"+(SA4-s*s)+"}{2("+s+")} \\\\ &= "+l4+" \\end{aligned} \\] So the slant height is <b>"+l4+" centimetres</b>.",{mode:mode,s:s,shape:"pyramid"});
  q.figure=squarePyramidSVG(s,Math.sqrt(Math.max(l4*l4-(s/2)*(s/2),0.25)),{sLab:fmt(s)+" cm",lLab:"?"});
  return q;
});

/* 13. Volume of a basic solid */
E("u1-vol-basic",1,["5.4"],2,"gen",function(){
  var mode=ri(1,5);
  if(mode===1){
    var r=ri(3,10),h=ri(5,16),ans=u1r1(Math.PI*r*r*h);
    var q=numq("A cylindrical water tank has radius "+r+" cm and height "+h+" cm. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans,0.11,
      "The volume of a cylinder is the area of its base times its height, \\(V = A_b \\times h\\). First find the base area: \\[ \\begin{aligned} A_b &= \\pi r^2 = \\pi("+r+")^2 \\\\ V &= A_b \\times h = \\pi("+r+")^2("+h+") \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the volume is <b>"+fmt(ans)+" cubic centimetres</b>.",{mode:mode,r:r,h:h,shape:"cylinder"});
    q.figure=cylinderSVG(r,h,fmt(r)+" cm",fmt(h)+" cm");
    return q;
  }
  if(mode===2){
    var r2=ri(3,9),h2=pick([6,9,12,15]),ans2=u1r1(Math.PI*r2*r2*h2/3);
    var q=numq("A cone shaped pile of sand has radius "+r2+" cm and height "+h2+" cm. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans2,0.11,
      "The volume of a cone is one third of the area of its base times its height. First find the base area: \\[ \\begin{aligned} A_b &= \\pi r^2 = \\pi("+r2+")^2 \\\\ V &= \\frac{1}{3} A_b \\times h = \\frac{1}{3}\\pi("+r2+")^2("+h2+") \\\\ &\\approx "+fmt(ans2)+" \\end{aligned} \\] So the volume is <b>"+fmt(ans2)+" cubic centimetres</b>.",{mode:mode,r:r2,h:h2,shape:"cone"});
    q.figure=coneSVG(r2,h2,{rLab:fmt(r2)+" cm",hLab:fmt(h2)+" cm"});
    return q;
  }
  if(mode===3){
    var a=ri(3,14),b=ri(3,12),c=ri(3,12),ans3=a*b*c;
    var q=numq("A rectangular storage crate has length "+a+" cm, width "+b+" cm and height "+c+" cm. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans3,0.11,
      "The volume of a prism is the area of its base times its height, \\(V = A_b \\times h\\). First find the base area: \\[ \\begin{aligned} A_b &= l \\times w = "+a+" \\times "+b+" = "+(a*b)+" \\\\ V &= A_b \\times h = "+(a*b)+" \\times "+c+" \\\\ &= "+ans3+" \\end{aligned} \\] So the volume is <b>"+ans3+" cubic centimetres</b>.",{mode:mode,a:a,b:b,c:c,shape:"prism"});
    q.figure=rectangularPrismSVG(a,b,c,fmt(a)+" cm",fmt(b)+" cm",fmt(c)+" cm");
    return q;
  }
  if(mode===4){
    var tb=pick([4,6,8,10,12]),th=pick([3,4,5,6]),L=ri(5,14),ans4=(tb*th/2)*L;
    var q=numq("A tent is a triangular prism. Its triangular end has base "+tb+" cm and height "+th+" cm, and the prism is "+L+" cm long. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans4,0.11,
      "The volume of a prism is the area of its base times its length. The base is the triangular end: \\[ \\begin{aligned} A_b &= \\frac{1}{2}bh = \\frac{1}{2}("+tb+")("+th+") = "+(tb*th/2)+" \\\\ V &= A_b \\times L = "+(tb*th/2)+" \\times "+L+" \\\\ &= "+ans4+" \\end{aligned} \\] So the volume is <b>"+fmt(ans4)+" cubic centimetres</b>.",{mode:mode,tb:tb,th:th,L:L,shape:"triangular prism"});
    q.figure=triangularPrismSVG(tb,th,L,fmt(tb)+" cm",fmt(th)+" cm",fmt(L)+" cm");
    return q;
  }
  var s=ri(4,12),h5=pick([3,6,9,12]),ans5=s*s*h5/3;
  var q=numq("A square based pyramid ornament has base side "+s+" cm and height "+h5+" cm. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans5,0.11,
    "The volume of a pyramid is one third of the area of its base times its height. First find the base area: \\[ \\begin{aligned} A_b &= s^2 = "+s+"^2 = "+(s*s)+" \\\\ V &= \\frac{1}{3} A_b \\times h = \\frac{1}{3}("+s+")^2("+h5+") \\\\ &= "+ans5+" \\end{aligned} \\] So the volume is <b>"+fmt(ans5)+" cubic centimetres</b>.",{mode:mode,s:s,h:h5,shape:"pyramid"});
  q.figure=squarePyramidSVG(s,h5,{sLab:fmt(s)+" cm",hLab:fmt(h5)+" cm"});
  return q;
});

/* 14. The one-third volume relation */
E("u1-vol-relation",1,["5.5"],1,"gen",function(){
  var mode=ri(1,4),small=ri(8,120),big=small*3,ans,ds,prompt,sol;
  if(mode===1){
    ans=small; ds=[fmt(big),fmt(big/2),fmt(big*3)];
    prompt="A right cylinder has volume "+big+" cubic centimetres. A right cone has the same base and the same height as the cylinder. Determine the volume of the cone, in cubic centimetres.";
    sol="A cone with the same base and height as a cylinder holds one third of the volume: \\[ \\begin{aligned} V &= \\frac{1}{3} \\times "+big+" \\\\ &= "+small+" \\end{aligned} \\] So the cone volume is <b>"+small+" cubic centimetres</b>.";
  }else if(mode===2){
    ans=big; ds=[fmt(small),fmt(small*2),fmt(u1r1(small/3))];
    prompt="A right cone has volume "+small+" cubic centimetres. A right cylinder has the same base and the same height as the cone. Determine the volume of the cylinder, in cubic centimetres.";
    sol="A cylinder holds three times the volume of a cone with the same base and height: \\[ \\begin{aligned} V &= 3 \\times "+small+" \\\\ &= "+big+" \\end{aligned} \\] So the cylinder volume is <b>"+big+" cubic centimetres</b>.";
  }else if(mode===3){
    ans=small; ds=[fmt(big),fmt(big/2),fmt(big*3)];
    prompt="A right prism has volume "+big+" cubic centimetres. A right pyramid has the same base and the same height as the prism. Determine the volume of the pyramid, in cubic centimetres.";
    sol="A pyramid with the same base and height as a prism holds one third of the volume: \\[ \\begin{aligned} V &= \\frac{1}{3} \\times "+big+" \\\\ &= "+small+" \\end{aligned} \\] So the pyramid volume is <b>"+small+" cubic centimetres</b>.";
  }else{
    ans=big; ds=[fmt(small),fmt(small*2),fmt(u1r1(small/3))];
    prompt="A right pyramid has volume "+small+" cubic centimetres. A right prism has the same base and the same height as the pyramid. Determine the volume of the prism, in cubic centimetres.";
    sol="A prism holds three times the volume of a pyramid with the same base and height: \\[ \\begin{aligned} V &= 3 \\times "+small+" \\\\ &= "+big+" \\end{aligned} \\] So the prism volume is <b>"+big+" cubic centimetres</b>.";
  }
  var q=mcq(prompt,fmt(ans),balDp(fmt(ans),ds),sol,{mode:mode,small:small,shape:(mode===1||mode===2)?"cylinder and cone":"prism and pyramid"});
  if(mode===1)q.figure=u1figPair("cyl","cone",fmt(big)+" cm³","?");
  else if(mode===2)q.figure=u1figPair("cone","cyl",fmt(small)+" cm³","?");
  else if(mode===3)q.figure=u1figPair("prism","pyr",fmt(big)+" cm³","?");
  else q.figure=u1figPair("pyr","prism",fmt(small)+" cm³","?");
  return q;
});

/* 15. Unknown dimension from a volume */
E("u1-vol-unknown",1,["5.6"],2,"gen",function(){
  var mode=ri(1,5);
  if(mode===1){
    var r=ri(3,9),h=ri(4,14),V=u1r1(Math.PI*r*r*h);
    var q=numq("A cylinder has radius "+r+" cm and volume "+fmt(V)+" cubic centimetres. Determine its height. Give your answer to the nearest tenth, in centimetres.",h,0.11,
      "Substitute the known values into \\(V = A_b \\times h\\), where the base area is \\(A_b = \\pi r^2\\), and solve for the height: \\[ \\begin{aligned} "+fmt(V)+" &= \\pi("+r+")^2 \\times h \\\\ h &\\approx \\frac{"+fmt(V)+"}{\\pi("+r+")^2} \\\\ &\\approx "+h+" \\end{aligned} \\] So the height is <b>"+h+" centimetres</b>.",{mode:mode,r:r,shape:"cylinder"});
    q.figure=cylinderSVG(r,h,fmt(r)+" cm","?");
    return q;
  }
  if(mode===2){
    var r2=ri(3,10),h2=ri(4,12),V2=u1r1(Math.PI*r2*r2*h2);
    var q=numq("A cylinder has height "+h2+" cm and volume "+fmt(V2)+" cubic centimetres. Determine its radius. Give your answer to the nearest tenth, in centimetres.",r2,0.11,
      "Substitute the known values into the volume formula \\(V = \\pi r^2 h\\) and solve for the radius: \\[ \\begin{aligned} "+fmt(V2)+" &= \\pi r^2 \\times "+h2+" \\\\ r^2 &\\approx \\frac{"+fmt(V2)+"}{\\pi \\times "+h2+"} \\\\ r &\\approx "+r2+" \\end{aligned} \\] So the radius is <b>"+r2+" centimetres</b>.",{mode:mode,h:h2,shape:"cylinder"});
    q.figure=cylinderSVG(r2,h2,"?",fmt(h2)+" cm");
    return q;
  }
  if(mode===3){
    var r3=ri(3,9),h3=ri(4,15),V3=u1r1(Math.PI*r3*r3*h3/3);
    var q=numq("A cone has radius "+r3+" cm and volume "+fmt(V3)+" cubic centimetres. Determine its height. Give your answer to the nearest tenth, in centimetres.",h3,0.11,
      "Substitute the known values into \\(V = \\frac{1}{3} A_b \\times h\\), where the base area is \\(A_b = \\pi r^2\\), and solve for the height: \\[ \\begin{aligned} "+fmt(V3)+" &= \\frac{1}{3} \\times \\pi("+r3+")^2 \\times h \\\\ h &\\approx \\frac{3 \\times "+fmt(V3)+"}{\\pi("+r3+")^2} \\\\ &\\approx "+h3+" \\end{aligned} \\] So the height is <b>"+h3+" centimetres</b>.",{mode:mode,r:r3,shape:"cone"});
    q.figure=coneSVG(r3,h3,{rLab:fmt(r3)+" cm",hLab:"?"});
    return q;
  }
  if(mode===4){
    var a=ri(3,10),b=ri(3,10),c=ri(3,12),V4=a*b*c;
    var q=numq("A rectangular box has length "+a+" cm, width "+b+" cm and volume "+V4+" cubic centimetres. Determine its height. Give your answer to the nearest tenth, in centimetres.",c,0.11,
      "First find the area of the base, \\(A_b = "+a+" \\times "+b+" = "+(a*b)+"\\). Substitute the known values into \\(V = A_b \\times h\\) and solve for the height: \\[ \\begin{aligned} "+V4+" &= "+(a*b)+" \\times h \\\\ h &= \\frac{"+V4+"}{"+(a*b)+"} = "+c+" \\end{aligned} \\] So the height is <b>"+c+" centimetres</b>.",{mode:mode,a:a,b:b,shape:"prism"});
    q.figure=rectangularPrismSVG(a,b,c,fmt(a)+" cm",fmt(b)+" cm","?");
    return q;
  }
  var s=ri(3,9),h5=ri(3,12),V5=s*s*h5/3;
  if(V5!==Math.floor(V5)){h5=h5*3; V5=s*s*h5/3;}
  var q=numq("A square based pyramid has base side "+s+" cm and volume "+fmt(V5)+" cubic centimetres. Determine its height. Give your answer to the nearest tenth, in centimetres.",h5,0.11,
    "First find the area of the base, \\(A_b = "+s+"^2 = "+(s*s)+"\\). Substitute the known values into \\(V = \\frac{1}{3} A_b \\times h\\) and solve for the height: \\[ \\begin{aligned} "+fmt(V5)+" &= \\frac{1}{3} \\times "+(s*s)+" \\times h \\\\ h &= \\frac{3 \\times "+fmt(V5)+"}{"+(s*s)+"} = "+h5+" \\end{aligned} \\] So the height is <b>"+h5+" centimetres</b>.",{mode:mode,s:s,shape:"pyramid"});
  q.figure=squarePyramidSVG(s,h5,{sLab:fmt(s)+" cm",hLab:"?"});
  return q;
});

/* 16. Sphere surface area and volume, and radius from surface area */
E("u1-sphere",1,["5.7","5.8"],2,"gen",function(){
  var mode=ri(1,6),prof=pick([
    {name:"spherical garden ornament",lo:3,hi:12},
    {name:"globe",lo:10,hi:20},
    {name:"marble",lo:1,hi:3},
    {name:"spherical water tank",lo:8,hi:18},
    {name:"spherical exercise ball",lo:15,hi:35},
    {name:"beach ball",lo:12,hi:24}
  ]);
  var r=ri(prof.lo,prof.hi);
  if(mode===1){
    var ans=u1r1(4*Math.PI*r*r);
    var q=numq("A "+prof.name+" has radius "+r+" cm. Determine its surface area. Give your answer to the nearest tenth, in square centimetres.",ans,0.11,
      "The surface area of a sphere is four pi times radius squared: \\[ \\begin{aligned} SA &= 4\\pi r^2 \\\\ &= 4\\pi("+r+")^2 \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans)+" square centimetres</b>.",{mode:mode,shape:["surface area","volume","surface area","volume","radius from surface area","radius from surface area"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG(fmt(r)+" cm",null);
    return q;
  }
  if(mode===2){
    var ans2=u1r1(4*Math.PI*r*r*r/3);
    var q=numq("A "+prof.name+" has radius "+r+" cm. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans2,0.11,
      "The volume of a sphere is four thirds pi times radius cubed: \\[ \\begin{aligned} V &= \\frac{4}{3}\\pi r^3 \\\\ &= \\frac{4}{3}\\pi("+r+")^3 \\\\ &\\approx "+fmt(ans2)+" \\end{aligned} \\] So the volume is <b>"+fmt(ans2)+" cubic centimetres</b>.",{mode:mode,shape:["surface area","volume","surface area","volume","radius from surface area","radius from surface area"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG(fmt(r)+" cm",null);
    return q;
  }
  if(mode===3){
    var d=r*2,ans3=u1r1(4*Math.PI*r*r);
    var q=numq("A "+prof.name+" has diameter "+d+" cm. Determine its surface area. Give your answer to the nearest tenth, in square centimetres.",ans3,0.11,
      "Halve the diameter to get the radius, then use the sphere formula: \\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r+" \\\\ SA &= 4\\pi("+r+")^2 \\\\ &\\approx "+fmt(ans3)+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans3)+" square centimetres</b>.",{mode:mode,shape:["surface area","volume","surface area","volume","radius from surface area","radius from surface area"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG(null,fmt(d)+" cm");
    return q;
  }
  if(mode===4){
    var d4=r*2,ans4=u1r1(4*Math.PI*r*r*r/3);
    var q=numq("A "+prof.name+" has diameter "+d4+" cm. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans4,0.11,
      "Halve the diameter to get the radius, then use the sphere formula: \\[ \\begin{aligned} r &= "+d4+" \\div 2 = "+r+" \\\\ V &= \\frac{4}{3}\\pi("+r+")^3 \\\\ &\\approx "+fmt(ans4)+" \\end{aligned} \\] So the volume is <b>"+fmt(ans4)+" cubic centimetres</b>.",{mode:mode,shape:["surface area","volume","surface area","volume","radius from surface area","radius from surface area"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG(null,fmt(d4)+" cm");
    return q;
  }
  if(mode===5){
    var SA5=u1r1(4*Math.PI*r*r);
    var q=numq("A sphere has surface area "+fmt(SA5)+" square centimetres. Determine its radius. Give your answer to the nearest tenth, in centimetres.",r,0.11,
      "Substitute the known value into the surface area formula \\(SA = 4\\pi r^2\\) and solve for the radius: \\[ \\begin{aligned} "+fmt(SA5)+" &= 4\\pi r^2 \\\\ r^2 &\\approx \\frac{"+fmt(SA5)+"}{4\\pi} \\\\ r &\\approx "+r+" \\end{aligned} \\] So the radius is <b>"+r+" centimetres</b>.",{mode:mode,shape:["surface area","volume","surface area","volume","radius from surface area","radius from surface area"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG("?",null);
    return q;
  }
  var SA6=u1r1(4*Math.PI*r*r);
  var q=numq("A sphere has surface area "+fmt(SA6)+" square centimetres. Determine its diameter. Give your answer to the nearest tenth, in centimetres.",r*2,0.11,
    "Substitute the known value into the surface area formula \\(SA = 4\\pi r^2\\) and solve for the radius, then double it: \\[ \\begin{aligned} "+fmt(SA6)+" &= 4\\pi r^2 \\\\ r^2 &\\approx \\frac{"+fmt(SA6)+"}{4\\pi} \\\\ r &\\approx "+r+" \\\\ d &= 2 \\times "+r+" = "+(r*2)+" \\end{aligned} \\] So the diameter is <b>"+(r*2)+" centimetres</b>.",{mode:mode,shape:["surface area","volume","surface area","volume","radius from surface area","radius from surface area"][mode-1],r:r,prof:prof.name});
  q.figure=sphereSVG(null,"?");
  return q;
});

/* 17. Composite volume, the decomposition is the decision */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Indicator 5.9 names solving a volume problem for a composite 3-D object; the taught decompose, compute and add or subtract routine, with the join decision the guide's Focus text teaches.
// LEVELBASIS: u1-composite=decompose a composite solid and add or subtract the part volumes (5.9)
E("u1-composite",1,["5.9"],2,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var r=ri(3,8),h=ri(6,14),ans=u1r1(Math.PI*r*r*h+2*Math.PI*r*r*r/3);
    var q=numq("A storage silo is a cylinder with a hemispherical top. The cylinder has radius "+r+" cm and height "+h+" cm, and the hemisphere has the same radius. Determine the total volume of the silo. Give your answer to the nearest tenth, in cubic centimetres.",ans,0.11,
      "Split the solid into a cylinder plus a hemisphere. First find the area of the base, then use it for the cylinder. The hemisphere is half a sphere, so its volume is half the volume of a full sphere: \\[ \\begin{aligned} A_b &= \\pi r^2 = \\pi("+r+")^2 \\\\ V_{\\text{cylinder}} &= A_b \\times h = \\pi("+r+")^2("+h+") \\\\ V_{\\text{hemisphere}} &= \\frac{1}{2} \\times \\frac{4}{3}\\pi("+r+")^3 \\\\ V &= V_{\\text{cylinder}} + V_{\\text{hemisphere}} \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the total volume is <b>"+fmt(ans)+" cubic centimetres</b>.",{mode:mode,r:r,h:h,shape:"cylinder and hemisphere"});
    q.figure=u1figSilo(r,h,fmt(r)+" cm",fmt(h)+" cm");
    return q;
  }
  if(mode===2){
    var a=ri(4,10),b=ri(3,8),hp=ri(4,10),hq=ri(3,8),ans2=a*b*hp+(a*b*hq)/3;
    if(ans2!==Math.floor(ans2))hq=hq*3,ans2=a*b*hp+(a*b*hq)/3;
    var q=numq("A storage building is a rectangular prism with a pyramid roof. The prism has length "+a+" cm, width "+b+" cm and height "+hp+" cm. The pyramid has the same length and width as its base and height "+hq+" cm. Determine the total volume of the building. Give your answer to the nearest tenth, in cubic centimetres.",u1r1(ans2),0.11,
      "Split the solid into a prism plus a pyramid on the same base. First find the shared base area: \\[ \\begin{aligned} A_b &= l \\times w = "+a+" \\times "+b+" = "+(a*b)+" \\\\ V &= A_b \\times "+hp+" + \\frac{1}{3} A_b \\times "+hq+" \\\\ &= "+fmt(u1r1(ans2))+" \\end{aligned} \\] So the total volume is <b>"+fmt(u1r1(ans2))+" cubic centimetres</b>.",{mode:mode,a:a,b:b,hp:hp,hq:hq,shape:"prism and pyramid"});
    q.figure=u1figHouse(a,b,hp,hq,{aLab:fmt(a)+" cm",bLab:fmt(b)+" cm",hpLab:fmt(hp)+" cm",hqLab:fmt(hq)+" cm"});
    return q;
  }
  if(mode===3){
    var r3=ri(3,8),H=ri(8,15),hc=pick([3,6]),ans3=u1r1(Math.PI*r3*r3*H-Math.PI*r3*r3*hc/3);
    var q=numq("A cylindrical block has radius "+r3+" cm and height "+H+" cm. A cone shaped hole with the same radius and height "+hc+" cm is removed from the block. Determine the volume that remains. Give your answer to the nearest tenth, in cubic centimetres.",ans3,0.11,
      "Subtract the removed cone from the full cylinder. Both parts share the same circular base, so find its area first: \\[ \\begin{aligned} A_b &= \\pi r^2 = \\pi("+r3+")^2 \\\\ V &= A_b \\times "+H+" - \\frac{1}{3} A_b \\times "+hc+" \\\\ &= \\pi("+r3+")^2("+H+") - \\frac{1}{3}\\pi("+r3+")^2("+hc+") \\\\ &\\approx "+fmt(ans3)+" \\end{aligned} \\] So the remaining volume is <b>"+fmt(ans3)+" cubic centimetres</b>.",{mode:mode,r:r3,H:H,hc:hc,shape:"cylinder with cone removed"});
    q.figure=u1figBlock(r3,H,hc,fmt(r3)+" cm",fmt(H)+" cm",fmt(hc)+" cm");
    return q;
  }
  var r4=ri(3,7),h4=pick([6,9,12]),ans4=u1r1(Math.PI*r4*r4*h4/3+2*Math.PI*r4*r4*r4/3);
  var q=numq("A treat is a cone topped with a hemispherical scoop. The cone has radius "+r4+" cm and height "+h4+" cm, and the hemisphere has the same radius. Determine the total volume of the treat. Give your answer to the nearest tenth, in cubic centimetres.",ans4,0.11,
    "Split the solid into a cone plus a hemisphere. First find the area of the base, then use it for the cone. The hemisphere is half a sphere, so its volume is half the volume of a full sphere: \\[ \\begin{aligned} A_b &= \\pi r^2 = \\pi("+r4+")^2 \\\\ V_{\\text{cone}} &= \\frac{1}{3} A_b \\times h = \\frac{1}{3}\\pi("+r4+")^2("+h4+") \\\\ V_{\\text{hemisphere}} &= \\frac{1}{2} \\times \\frac{4}{3}\\pi("+r4+")^3 \\\\ V &= V_{\\text{cone}} + V_{\\text{hemisphere}} \\\\ &\\approx "+fmt(ans4)+" \\end{aligned} \\] So the total volume is <b>"+fmt(ans4)+" cubic centimetres</b>.",{mode:mode,r:r4,h:h4,shape:"cone and hemisphere"});
  q.figure=u1figTreat(r4,h4,fmt(r4)+" cm",fmt(h4)+" cm");
  return q;
});

/* 18. Read an instrument scale */
E("u1-read-instrument",1,["5.14"],1,"var",varset([
  function(){var q=mcq("On a centimetre ruler, the end of a ribbon lines up with the third millimetre tick after the 7 centimetre mark. Determine the length of the ribbon, in centimetres.",
    "7.3",["7.0","7.03","10.00"],
    "Each millimetre tick is 0.1 cm, so three ticks past 7 cm add 0.3 cm: \\[ 7 + 0.3 = 7.3 \\] The length is <b>7.3 centimetres</b>.",{}); q.figure=u1figRuler({min:0,max:8,major:1,minorPer:10,from:0,to:7.3,unit:"cm"}); return q;},
  function(){return mcq("A caliper scale reads 24 millimetres for the diameter of a bolt. Which reading, in centimetres, matches the caliper?",
    "2.4",["0.24","24.0","240.00"],
    "Divide millimetres by 10 to get centimetres: \\[ 24 \\div 10 = 2.4 \\] The matching reading is <b>2.4 centimetres</b>.",{});},
  function(){return mcq("On a tape measure, a board ends at the 1 metre mark plus 24 centimetres more. Determine the length of the board, in centimetres.",
    "124",["24","100","125"],
    "Change the metre to centimetres and add: \\[ 100 + 24 = 124 \\] The length is <b>124 centimetres</b>.",{});},
  function(){var q=mcq("On an inch ruler divided into quarter inches, the end of a card lines up with the second quarter tick after the 3 inch mark. Determine the length of the card, in inches.",
    "3.5",["3.25","3.75","5.0"],
    "Two quarter ticks make one half inch past the 3 inch mark: \\[ 3 + 0.5 = 3.5 \\] The length is <b>3.5 inches</b>.",{}); q.figure=u1figRuler({min:0,max:5,major:1,minorPer:4,from:0,to:3.5,unit:"in"}); return q;},
  function(){return mcq("A length is given as 68 millimetres. Which caliper reading, in centimetres, shows the same length?",
    "6.8",["0.68","68.0","680.00"],
    "Divide millimetres by 10 to get centimetres: \\[ 68 \\div 10 = 6.8 \\] The matching reading is <b>6.8 centimetres</b>.",{});},
  function(){var q=mcq("On a metre stick, the end of a cord lines up with the 47 centimetre mark. Determine the length of the cord, in metres.",
    "0.47",["0.047","4.70","47.000"],
    "Divide centimetres by 100 to get metres: \\[ 47 \\div 100 = 0.47 \\] The length is <b>0.47 metres</b>.",{}); q.figure=u1figRuler({min:0,max:100,major:10,minorPer:10,from:0,to:47,unit:"cm"}); return q;},
  function(){return mcq("A caliper scale reads 12.5 millimetres for the thickness of a washer. Determine the thickness, in millimetres.",
    "12.5",["1.25","12.0","125.00"],
    "The scale already reads in millimetres, so the reading is taken directly. The thickness is <b>12.5 millimetres</b>.",{});},
  function(){var q=mcq("A strip of paper starts at the 2 centimetre mark of a ruler and ends at the 9 centimetre mark. Determine the length of the strip, in centimetres.",
    "7",["9","11","18"],
    "Subtract the starting mark from the ending mark, since the strip does not start at zero: \\[ 9 - 2 = 7 \\] The length is <b>7 centimetres</b>.",{}); q.figure=u1figRuler({min:0,max:10,major:1,minorPer:10,from:2,to:9,unit:"cm"}); return q;},
  function(){var q=mcq("A ribbon starts at the 1 inch mark of a ruler and ends at the 4.5 inch mark. Determine the length of the ribbon, in inches.",
    "3.5",["4.5","5.0","5.5"],
    "Subtract the starting mark from the ending mark, since the ribbon does not start at zero: \\[ 4.5 - 1 = 3.5 \\] The length is <b>3.5 inches</b>.",{}); q.figure=u1figRuler({min:0,max:6,major:1,minorPer:4,from:1,to:4.5,unit:"in"}); return q;},
  function(){var q=mcq("On a centimetre ruler, a screw lines up from the 0 mark to the sixth millimetre tick after the 4 centimetre mark. Determine the length of the screw, in centimetres.",
    "4.6",["4.06","5.0","10.00"],
    "Each millimetre tick is 0.1 cm, so six ticks past 4 cm add 0.6 cm: \\[ 4 + 0.6 = 4.6 \\] The length is <b>4.6 centimetres</b>.",{}); q.figure=u1figRuler({min:0,max:6,major:1,minorPer:10,from:0,to:4.6,unit:"cm"}); return q;}
]));

/* 19. Composite surface area, deciding which surfaces count */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Indicator 5.9 names solving a surface area problem for a composite 3-D object; deciding which faces are exposed is the taught core of the routine in this bank's own customs.
// LEVELBASIS: u1-composite-sa=surface area of a composite solid over its exposed faces (5.9)
E("u1-composite-sa",1,["5.9"],2,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var r=ri(3,8),h=ri(6,14),ans=u1r1(2*Math.PI*r*h+2*Math.PI*r*r);
    var q=numq("A silo is a cylinder with a hemispherical top. The cylinder has radius "+r+" cm and height "+h+" cm, and the hemisphere has the same radius. The silo sits on the ground and is painted on all outside surfaces except the bottom. Determine the area painted. Give your answer to the nearest tenth, in square centimetres.",ans,0.11,
      "Only the curved wall of the cylinder and the curved surface of the hemisphere are painted. The flat circle where they join is inside the silo, and the bottom is not painted: \\[ \\begin{aligned} SA &= 2\\pi r h + 2\\pi r^2 \\\\ &= 2\\pi("+r+")("+h+") + 2\\pi("+r+")^2 \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the area painted is <b>"+fmt(ans)+" square centimetres</b>.",{mode:mode,r:r,h:h,shape:"cylinder and hemisphere"});
    q.figure=u1figSilo(r,h,fmt(r)+" cm",fmt(h)+" cm");
    return q;
  }
  if(mode===2){
    var s=ri(4,10),hp=ri(3,9),l=ri(5,12),ans2=s*s+4*s*hp+2*s*l;
    var q=numq("A solid ornament is a square prism with a square pyramid on top. The prism has base side "+s+" cm and height "+hp+" cm. The pyramid has the same base side and slant height "+l+" cm. Determine the total surface area of the solid. Give your answer to the nearest tenth, in square centimetres.",ans2,0.11,
      "Count the bottom and the four walls of the prism plus the four triangular faces of the pyramid. The top face of the prism is covered by the pyramid, and the base of the pyramid is inside the solid, so neither is counted: \\[ \\begin{aligned} SA &= s^2 + 4sh + 2sl \\\\ &= "+s+"^2 + 4("+s+")("+hp+") + 2("+s+")("+l+") \\\\ &= "+ans2+" \\end{aligned} \\] So the total surface area is <b>"+ans2+" square centimetres</b>.",{mode:mode,s:s,hp:hp,l:l,shape:"prism and pyramid"});
    q.figure=u1figHouse(s,s,hp,Math.sqrt(Math.max(l*l-(s/2)*(s/2),0.25)),{aLab:fmt(s)+" cm",hpLab:fmt(hp)+" cm",lLab:fmt(l)+" cm"});
    return q;
  }
  if(mode===3){
    var r3=ri(3,9),h3=ri(5,13),ans3=u1r1(Math.PI*r3*r3+2*Math.PI*r3*h3);
    var q=numq("An open top cylindrical bin has radius "+r3+" cm and height "+h3+" cm. Sheet metal is used for the bottom and the curved side only. Determine the area of sheet metal used. Give your answer to the nearest tenth, in square centimetres.",ans3,0.11,
      "Count the circular bottom plus the curved side. There is no lid, so no top circle is counted: \\[ \\begin{aligned} SA &= \\pi r^2 + 2\\pi r h \\\\ &= \\pi("+r3+")^2 + 2\\pi("+r3+")("+h3+") \\\\ &\\approx "+fmt(ans3)+" \\end{aligned} \\] So the area used is <b>"+fmt(ans3)+" square centimetres</b>.",{mode:mode,r:r3,h:h3,shape:"cylinder"});
    q.figure=cylinderSVG(r3,h3,fmt(r3)+" cm",fmt(h3)+" cm");
    return q;
  }
  var r4=ri(3,8),h4=ri(5,12),l4=r4+ri(3,7),ans4=u1r1(Math.PI*r4*r4+2*Math.PI*r4*h4+Math.PI*r4*l4);
  var q=numq("A solid tower ornament is a cylinder with a cone roof on top. The cylinder has radius "+r4+" cm and height "+h4+" cm. The cone has the same radius and slant height "+l4+" cm. Determine the total surface area of the solid. Give your answer to the nearest tenth, in square centimetres.",ans4,0.11,
    "Count the bottom circle and curved wall of the cylinder plus the lateral area of the cone. The top circle of the cylinder is covered by the cone, and the base of the cone is inside the solid, so neither is counted: \\[ \\begin{aligned} SA &= \\pi r^2 + 2\\pi r h + \\pi r l \\\\ &= \\pi("+r4+")^2 + 2\\pi("+r4+")("+h4+") + \\pi("+r4+")("+l4+") \\\\ &\\approx "+fmt(ans4)+" \\end{aligned} \\] So the total surface area is <b>"+fmt(ans4)+" square centimetres</b>.",{mode:mode,r:r4,h:h4,l:l4,shape:"cylinder and cone"});
  q.figure=u1figTower(r4,h4,l4,fmt(r4)+" cm",fmt(h4)+" cm",fmt(l4)+" cm");
  return q;
});

/* 20. Read a described net or sketch and determine the surface area (5.1, 5.2) */
// LEVELBASIS: u1-sketch-solid=read a described net or sketch, name the solid it folds to, and determine its surface area face by face (5.1, 5.2)
E("u1-sketch-solid",1,["5.1","5.2"],2,"gen",function(){
  var mode=ri(1,3);
  if(mode===1){
    var r=ri(3,10),h=ri(5,15),ans=u1r1(2*Math.PI*r*(r+h));
    var q=numq("A sketch shows the net of a solid: two congruent circles of radius "+r+" cm and one rectangle. The rectangle has height "+h+" cm, and its long side wraps exactly around each circle. Determine the total surface area of the solid the net folds into. Give your answer to the nearest tenth, in square centimetres.",ans,0.11,
      "The sketch folds into a closed cylinder: the two circles are its ends and the rectangle wraps around to form the curved wall, its long side being the circumference \\(2\\pi r\\). Work through the model, then the algebra: the surface area is the two circles plus the curved rectangle: \\[ \\begin{aligned} SA &= 2\\pi r^2 + 2\\pi r h \\\\ &= 2\\pi("+r+")^2 + 2\\pi("+r+")("+h+") \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the total surface area is <b>"+fmt(ans)+" square centimetres</b>.",{mode:mode,r:r,h:h,shape:"cylinder"});
    q.figure=cylinderSVG(r,h,fmt(r)+" cm",fmt(h)+" cm");
    return q;
  }
  if(mode===2){
    var a=ri(3,12),b=ri(3,12),c=ri(3,12),ans2=2*(a*b+a*c+b*c);
    var q=numq("A sketch shows the net of a solid: six rectangles in three congruent pairs. The pairs measure "+a+" cm by "+b+" cm, "+a+" cm by "+c+" cm, and "+b+" cm by "+c+" cm. Determine the total surface area of the solid the net folds into. Give your answer to the nearest tenth, in square centimetres.",ans2,0.11,
      "The sketch folds into a closed rectangular prism. Work through the model face by face, grouping the congruent faces, then add. The two "+a+" by "+b+" faces have area \\[ 2 \\times ("+a+" \\times "+b+") = "+(2*a*b)+" \\] The two "+a+" by "+c+" faces have area \\[ 2 \\times ("+a+" \\times "+c+") = "+(2*a*c)+" \\] The two "+b+" by "+c+" faces have area \\[ 2 \\times ("+b+" \\times "+c+") = "+(2*b*c)+" \\] Adding the faces: \\[ SA = "+(2*a*b)+" + "+(2*a*c)+" + "+(2*b*c)+" = "+ans2+" \\] So the total surface area is <b>"+ans2+" square centimetres</b>.",{mode:mode,a:a,b:b,c:c,shape:"prism"});
    q.figure=rectangularPrismSVG(a,b,c,fmt(a)+" cm",fmt(b)+" cm",fmt(c)+" cm");
    return q;
  }
  var s=ri(4,12),l=ri(5,14); if(l<=s/2)l=s+2;
  var ans3=s*s+2*s*l;
  var q=numq("A sketch shows the net of a solid: one square of side "+s+" cm with a triangle attached to each of its four sides. Each triangle has base "+s+" cm and height "+l+" cm. Determine the total surface area of the solid the net folds into. Give your answer to the nearest tenth, in square centimetres.",ans3,0.11,
    "The sketch folds into a square based pyramid: the square is its base and the four triangles fold up to meet at the apex, each triangle's height becoming the slant height. Work through the model face by face, then the algebra. The square base has area \\[ "+s+"^2 = "+(s*s)+" \\] The four congruent triangles have area \\[ 4 \\times \\frac{1}{2}("+s+")("+l+") = "+(2*s*l)+" \\] Adding the faces: \\[ SA = "+(s*s)+" + "+(2*s*l)+" = "+ans3+" \\] So the total surface area is <b>"+ans3+" square centimetres</b>.",{mode:mode,s:s,l:l,shape:"pyramid"});
  q.figure=squarePyramidSVG(s,Math.sqrt(Math.max(l*l-(s/2)*(s/2),0.25)),{sLab:fmt(s)+" cm",lLab:fmt(l)+" cm"});
  return q;
});

/* 21. The one-third relation carried into a comparison or a total (5.5) */
// LEVELBASIS: u1-relation-compare=apply the one-third volume relationship and then combine or compare the two volumes (5.5)
E("u1-relation-compare",1,["5.5"],2,"gen",function(){
  var mode=ri(1,4);
  /* In the total modes the key is 4s, the largest option: keep s
     where 3s and 4s share a digit count, so the key never stands
     alone as the only longer number. The difference modes are
     safe at any s, since 3s and 4s flank the key 2s in length. */
  var small=(mode===2||mode===4)?(ri(1,2)===1?ri(8,24):ri(34,120)):ri(8,120);
  var big=small*3,ans,ds,prompt,sol;
  if(mode===1){
    ans=big-small; ds=[fmt(big),fmt(small),fmt(big+small)];
    prompt="A right cylinder has volume "+big+" cubic centimetres. A right cone has the same base and the same height as the cylinder. How much greater is the volume of the cylinder than the volume of the cone, in cubic centimetres?";
    sol="The model shows the cone and cylinder sharing a base and a height, so the cone holds one third of the cylinder's volume: \\[ \\begin{aligned} V_{\\text{cone}} &= \\frac{1}{3} \\times "+big+" = "+small+" \\\\ \\text{Difference} &= "+big+" - "+small+" \\\\ &= "+ans+" \\end{aligned} \\] So the cylinder's volume is greater by <b>"+ans+" cubic centimetres</b>.";
  }else if(mode===2){
    ans=big+small; ds=[fmt(big),fmt(small),fmt(big-small)];
    prompt="A right cone has volume "+small+" cubic centimetres. A right cylinder has the same base and the same height as the cone. Determine the total volume of the two solids together, in cubic centimetres.";
    sol="The model shows the cone and cylinder sharing a base and a height, so the cylinder holds three times the cone's volume: \\[ \\begin{aligned} V_{\\text{cylinder}} &= 3 \\times "+small+" = "+big+" \\\\ \\text{Total} &= "+big+" + "+small+" \\\\ &= "+ans+" \\end{aligned} \\] So the total volume is <b>"+ans+" cubic centimetres</b>.";
  }else if(mode===3){
    ans=big-small; ds=[fmt(big),fmt(small),fmt(big+small)];
    prompt="A right prism has volume "+big+" cubic centimetres. A right pyramid has the same base and the same height as the prism. How much greater is the volume of the prism than the volume of the pyramid, in cubic centimetres?";
    sol="The model shows the pyramid and prism sharing a base and a height, so the pyramid holds one third of the prism's volume: \\[ \\begin{aligned} V_{\\text{pyramid}} &= \\frac{1}{3} \\times "+big+" = "+small+" \\\\ \\text{Difference} &= "+big+" - "+small+" \\\\ &= "+ans+" \\end{aligned} \\] So the prism's volume is greater by <b>"+ans+" cubic centimetres</b>.";
  }else{
    ans=big+small; ds=[fmt(big),fmt(small),fmt(big-small)];
    prompt="A right pyramid has volume "+small+" cubic centimetres. A right prism has the same base and the same height as the pyramid. Determine the total volume of the two solids together, in cubic centimetres.";
    sol="The model shows the pyramid and prism sharing a base and a height, so the prism holds three times the pyramid's volume: \\[ \\begin{aligned} V_{\\text{prism}} &= 3 \\times "+small+" = "+big+" \\\\ \\text{Total} &= "+big+" + "+small+" \\\\ &= "+ans+" \\end{aligned} \\] So the total volume is <b>"+ans+" cubic centimetres</b>.";
  }
  var q=mcq(prompt,fmt(ans),balDp(fmt(ans),ds),sol,{mode:mode,small:small,shape:(mode===1||mode===2)?"cylinder and cone":"prism and pyramid"});
  if(mode===1)q.figure=u1figPair("cyl","cone",fmt(big)+" cm³","?");
  else if(mode===2)q.figure=u1figPair("cone","cyl",fmt(small)+" cm³","?");
  else if(mode===3)q.figure=u1figPair("prism","pyr",fmt(big)+" cm³","?");
  else q.figure=u1figPair("pyr","prism",fmt(small)+" cm³","?");
  return q;
});

/* 22. Unknown dimension from a volume, two steps (5.6) */
// LEVELBASIS: u1-vol-unknown-2=determine an unknown dimension of a cone, triangular prism or square pyramid from its volume in two steps (5.6)
E("u1-vol-unknown-2",1,["5.6"],2,"gen",function(){
  var mode=ri(1,3);
  if(mode===1){
    var r=ri(3,9),h=pick([3,6,9,12]),V=u1r1(Math.PI*r*r*h/3);
    var q=numq("A cone has height "+h+" cm and volume "+fmt(V)+" cubic centimetres. Determine its radius. Give your answer to the nearest tenth, in centimetres.",r,0.11,
      "Substitute the known values into \\(V = \\frac{1}{3} A_b \\times h\\), where the base area is \\(A_b = \\pi r^2\\), and solve for the radius: \\[ \\begin{aligned} "+fmt(V)+" &= \\frac{1}{3} \\times \\pi r^2 \\times "+h+" \\\\ r^2 &\\approx \\frac{3 \\times "+fmt(V)+"}{\\pi \\times "+h+"} \\\\ r &\\approx "+r+" \\end{aligned} \\] So the radius is <b>"+r+" centimetres</b>.",{mode:mode,h:h,shape:"cone"});
    q.figure=coneSVG(r,h,{rLab:"?",hLab:fmt(h)+" cm"});
    return q;
  }
  if(mode===2){
    var tb=pick([4,6,8,10]),L=ri(5,12),th=ri(3,8),V2=(tb*th/2)*L;
    var q=numq("A triangular prism has volume "+fmt(V2)+" cubic centimetres. Its triangular end has base "+tb+" cm, and the prism is "+L+" cm long. Determine the height of the triangular end. Give your answer to the nearest tenth, in centimetres.",th,0.11,
      "The volume of a prism is the area of its base times its length, so first recover the area of the triangular end: \\[ \\begin{aligned} A_b &= \\frac{"+fmt(V2)+"}{"+L+"} = "+fmt(tb*th/2)+" \\\\ \\frac{1}{2} \\times "+tb+" \\times h &= "+fmt(tb*th/2)+" \\\\ h &= "+th+" \\end{aligned} \\] So the height of the triangular end is <b>"+th+" centimetres</b>.",{mode:mode,tb:tb,L:L,shape:"triangular prism"});
    q.figure=triangularPrismSVG(tb,th,L,fmt(tb)+" cm","?",fmt(L)+" cm");
    return q;
  }
  var s=ri(3,10),h3=pick([3,6,9]),V3=s*s*h3/3;
  var q=numq("A square based pyramid has height "+h3+" cm and volume "+V3+" cubic centimetres. Determine the side length of its base. Give your answer to the nearest tenth, in centimetres.",s,0.11,
    "Substitute the known values into \\(V = \\frac{1}{3} A_b \\times h\\) and solve first for the base area, then for the side: \\[ \\begin{aligned} "+V3+" &= \\frac{1}{3} \\times A_b \\times "+h3+" \\\\ A_b &= \\frac{3 \\times "+V3+"}{"+h3+"} = "+(s*s)+" \\\\ s &= \\sqrt{"+(s*s)+"} = "+s+" \\end{aligned} \\] So the base side is <b>"+s+" centimetres</b>.",{mode:mode,h:h3,shape:"pyramid"});
  q.figure=squarePyramidSVG(s,h3,{sLab:"?",hLab:fmt(h3)+" cm"});
  return q;
});

/* 23. Between two sphere measures in two steps, the given stated in exact form (5.7, 5.8) */
// LEVELBASIS: u1-sphere-pair=work between two sphere measures in two steps, with the given measure stated in exact form in terms of pi: circumference to surface area, surface area to volume, or volume to surface area (5.7, 5.8)
E("u1-sphere-pair",1,["5.7","5.8"],2,"gen",function(){
  var mode=ri(1,3),prof=pick([
    {name:"spherical garden ornament",lo:3,hi:12},
    {name:"globe",lo:10,hi:20},
    {name:"spherical water tank",lo:8,hi:18},
    {name:"spherical exercise ball",lo:15,hi:35},
    {name:"beach ball",lo:12,hi:24}
  ]);
  var r=ri(prof.lo,prof.hi);
  if(mode===1){
    var ans=u1r1(4*Math.PI*r*r);
    var q=numq("The circumference of the great circle of a "+prof.name+" is \\("+(2*r)+"\\pi\\) cm. Determine the surface area of the sphere. Give your answer to the nearest tenth, in square centimetres.",ans,0.11,
      "The great circle has the same radius as the sphere, so first recover the radius from its circumference: \\[ \\begin{aligned} 2\\pi r &= "+(2*r)+"\\pi \\\\ r &= "+r+" \\\\ SA &= 4\\pi("+r+")^2 \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans)+" square centimetres</b>.",{mode:mode,shape:["surface area from circumference","volume from surface area","surface area from volume"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG("?",null);
    return q;
  }
  if(mode===2){
    var ans2=u1r1(4*Math.PI*r*r*r/3);
    var q=numq("A "+prof.name+" has surface area \\("+(4*r*r)+"\\pi\\) square centimetres. Determine its volume. Give your answer to the nearest tenth, in cubic centimetres.",ans2,0.11,
      "Substitute the known value into the surface area formula \\(SA = 4\\pi r^2\\) and solve for the radius first: \\[ \\begin{aligned} 4\\pi r^2 &= "+(4*r*r)+"\\pi \\\\ r^2 &= "+(r*r)+" \\\\ r &= "+r+" \\\\ V &= \\frac{4}{3}\\pi("+r+")^3 \\\\ &\\approx "+fmt(ans2)+" \\end{aligned} \\] So the volume is <b>"+fmt(ans2)+" cubic centimetres</b>.",{mode:mode,shape:["surface area from circumference","volume from surface area","surface area from volume"][mode-1],r:r,prof:prof.name});
    q.figure=sphereSVG("?",null);
    return q;
  }
  var r3=3*ri(Math.ceil(prof.lo/3),Math.floor(prof.hi/3)),Vc=4*r3*r3*r3/3,ans3=u1r1(4*Math.PI*r3*r3);
  var q=numq("A "+prof.name+" has volume \\("+Vc+"\\pi\\) cubic centimetres. Determine its surface area. Give your answer to the nearest tenth, in square centimetres.",ans3,0.11,
    "Substitute the known value into the volume formula \\(V = \\frac{4}{3}\\pi r^3\\) and solve for the radius first: \\[ \\begin{aligned} \\frac{4}{3}\\pi r^3 &= "+Vc+"\\pi \\\\ r^3 &= "+(r3*r3*r3)+" \\\\ r &= "+r3+" \\\\ SA &= 4\\pi("+r3+")^2 \\\\ &\\approx "+fmt(ans3)+" \\end{aligned} \\] So the surface area is <b>"+fmt(ans3)+" square centimetres</b>.",{mode:mode,shape:["surface area from circumference","volume from surface area","surface area from volume"][mode-1],r:r3,prof:prof.name});
  q.figure=sphereSVG("?",null);
  return q;
});

/* 24. Referents for SI and imperial units, and comparing the two systems (5.10, 5.11) */
// LEVELBASIS: u1-referent-measure=provide referents for SI and imperial units and compare the two systems through them (5.10, 5.11)
E("u1-referent-measure",1,["5.10","5.11"],2,"var",varset([
  function(){return mcq("Which referent is closest to 1 yard?",
    "the length of a baseball bat",["the height of a doorway","the width of an adult thumb","the length of a school bus"],
    "A baseball bat is about 0.9 m long, close to 1 yard at 0.91 m. A doorway is about 2 m high, a thumb is about 1 inch wide, and a school bus is many metres long. The closest referent is <b>the length of a baseball bat</b>.",{});},
  function(){return mcq("Which referent is closest to 1 mile?",
    "about 4 laps of a 400 metre track",["about 1 lap of a 400 metre track","about 40 laps of a 400 metre track","about 400 laps of a 400 metre track"],
    "Four laps of a 400 m track total 1600 m, and 1 mile is about 1609 m. One lap is only 400 m, and 40 or 400 laps are far beyond a mile. The closest referent is <b>about 4 laps of a 400 metre track</b>.",{});},
  function(){return mcq("Which referent is closest to 1 metre?",
    "the height of a doorknob from the floor",["the height of a two storey house","the width of an adult's outstretched arms","the length of a full size school bus"],
    "A doorknob sits about 1 m above the floor. A two storey house and a school bus are many metres, and outstretched arms span well over a metre and a half. The closest referent is <b>the height of a doorknob from the floor</b>.",{});},
  function(){return mcq("Which statement correctly compares an inch and a centimetre using referents?",
    "An inch is about a thumb width, longer than a centimetre at about a fingernail width",
    ["A centimetre is about a thumb width, longer than an inch at about a fingernail width","An inch is about a fingernail width, the same as a centimetre at about a thumb width","A centimetre is about a thumb width, the same as an inch at about a fingernail width"],
    "An adult thumb is about an inch wide and a fingernail is about a centimetre wide, and 1 inch is 2.54 centimetres, so the inch is longer. The correct statement is <b>an inch is about a thumb width, longer than a centimetre at about a fingernail width</b>.",{});},
  function(){return mcq("Which statement correctly compares 1 metre and 1 foot?",
    "A metre is a little longer than 3 feet",["A foot is a little longer than 3 metres","A metre is exactly the same as 3 feet","A foot is a little less than 3 metres"],
    "One foot is about 0.3 m, so 3 feet are about 0.9 m, a little less than a full metre. The correct statement is <b>a metre is a little longer than 3 feet</b>.",{});},
  function(){return mcq("Which pair of measures is correctly matched to the same referent?",
    "A standard ruler: about 1 foot long and about 30 centimetres long",
    ["A standard ruler: about 1 yard long and about 30 centimetres long","A standard ruler: about 1 foot long and about 3 centimetres long","A standard ruler: about 1 metre long and about 300 centimetres long"],
    "A standard ruler is 12 inches, which is 1 foot, and 12 inches is about 30 centimetres. The correctly matched pair is <b>a standard ruler: about 1 foot long and about 30 centimetres long</b>.",{});},
  function(){return mcq("Which statement correctly relates a centimetre and a millimetre using referents?",
    "A centimetre is about a fingernail width and a millimetre about a dime's thickness, so 1 centimetre is 10 millimetres",
    ["A millimetre is about a fingernail width and a centimetre about a dime's thickness, so 1 centimetre is 10 millimetres","A centimetre is about a fingernail width and a millimetre about a dime's thickness, so 1 centimetre is 100 millimetres","A centimetre is about a dime's thickness and a millimetre about a fingernail width, so 1 centimetre is 100 millimetres"],
    "A fingernail is about 1 cm wide and a dime is about 1 mm thick, and the SI units step by tens, so 1 centimetre is 10 millimetres. The correct statement is <b>a centimetre is about a fingernail width and a millimetre about a dime's thickness, so 1 centimetre is 10 millimetres</b>.",{});},
  function(){return mcq("Which referent is closest to 1 kilometre?",
    "about ten football fields laid end to end",["about one football field laid end to end","about one hundred football fields end to end","about ten laps of a 400 metre track"],
    "A football field is about 100 m long, so ten of them laid end to end total about 1000 m, which is 1 kilometre. Ten laps of a 400 m track would be 4 kilometres. The closest referent is <b>about ten football fields laid end to end</b>.",{});}
]));

/* 25. Estimate with a referent, then carry the estimate through a second step (5.12) */
// LEVELBASIS: u1-estimate-chain=estimate a linear measure with a referent and carry the estimate through a second step, a unit change or a comparison (5.12)
E("u1-estimate-chain",1,["5.12"],2,"gen",function(){
  var mode=ri(1,3),ans,ds,prompt,sol,tries=0;
  do{
    tries++;
    if(mode===1){
      var ref=pick([{name:"floor tile",len:30,unit:"centimetres"},{name:"paperclip",len:3,unit:"centimetres"},{name:"thumb width",len:2,unit:"centimetres"},{name:"notebook length",len:25,unit:"centimetres"}]);
      var n=ri(6,20),tot=n*ref.len; ans=tot/100;
      /* Distractors near the key, mostly at the key's own decimal
         precision, chosen so the set passes u1keyLenOk below.
         balDp is not applied to this entry: its decimal padding
         can itself leave the key standing alone in length. */
      var cand=[ans+1,ans+2,ans*2,ans-1,ans*10,ans/2,ans+10,tot];
      ds=[];
      for(var ci=0;ci<cand.length&&ds.length<3;ci++){
        var cs=fmt(u1r2(cand[ci]));
        if(cand[ci]>0&&cs!==fmt(ans)&&ds.indexOf(cs)<0)ds.push(cs);
      }
      prompt="A "+ref.name+" is about "+ref.len+" centimetres long. A counter is about "+n+" "+ref.name+" lengths long. Estimate the length of the counter, in metres.";
      sol="Use the "+ref.name+" as the referent and multiply the count by its length, then change the estimate to metres: \\[ \\begin{aligned} "+n+" \\times "+ref.len+" &= "+tot+" \\text{ centimetres} \\\\ "+tot+" \\div 100 &= "+fmt(ans)+" \\end{aligned} \\] The best estimate is <b>"+fmt(ans)+" metres</b>.";
    }else if(mode===2){
      var ref2=pick([{name:"doorway height",len:2,unit:"metres"},{name:"car length",len:4,unit:"metres"}]);
      var n1=ri(5,9),n2=ri(2,n1-1),ans2=(n1-n2)*ref2.len;
      ds=[fmt((n1+n2)*ref2.len),fmt(n1*ref2.len),fmt(n1-n2)];
      prompt="A "+ref2.name+" is about "+ref2.len+" metres. A gym is about "+n1+" of these units long, and a classroom is about "+n2+" of these units long. Estimate how much longer the gym is than the classroom, in metres.";
      sol="Estimate each length with the referent, then subtract: \\[ \\begin{aligned} \\text{Gym} &\\approx "+n1+" \\times "+ref2.len+" = "+(n1*ref2.len)+" \\\\ \\text{Classroom} &\\approx "+n2+" \\times "+ref2.len+" = "+(n2*ref2.len)+" \\\\ \\text{Difference} &\\approx "+(n1*ref2.len)+" - "+(n2*ref2.len)+" = "+ans2+" \\end{aligned} \\] The best estimate is <b>"+ans2+" metres</b> longer.";
      ans=ans2;
    }else{
      var n3=ri(3,12); ans=36*n3;
      var cand3=[ans+36,ans-36,ans+72,ans-72,24*n3,12*n3];
      ds=[];
      for(var cj=0;cj<cand3.length&&ds.length<3;cj++){
        var cs3=fmt(cand3[cj]);
        if(cand3[cj]>0&&cs3!==fmt(ans)&&ds.indexOf(cs3)<0)ds.push(cs3);
      }
      prompt="A garden bed is about "+n3+" yard lengths long. One yard is 3 feet, and one foot is 12 inches. Estimate the length of the garden bed, in inches.";
      sol="Use the yard as the referent and work through feet to inches: \\[ \\begin{aligned} "+n3+" \\times 3 &= "+(3*n3)+" \\text{ feet} \\\\ "+(3*n3)+" \\times 12 &= "+ans+" \\end{aligned} \\] The best estimate is <b>"+ans+" inches</b>.";
    }
  }while((!u1setOk([fmt(ans)].concat(ds))||!u1keyLenOk(fmt(ans),ds))&&tries<80);
  return mcq(prompt,fmt(ans),ds,sol,{mode:mode,ans:ans});
});

/* 26. Justify the choice of unit in a problem context, second set (5.13) */
// LEVELBASIS: u1-justify-measure=recognize the unit matched to the size of the measure in a problem context (5.13)
E("u1-justify-measure",1,["5.13"],2,"var",varset([
  function(){return mcq("A surveyor must record the length of a football field for a site plan. Which choice of unit is best justified?",
    "Metres, because the field is a long measure and the count stays manageable",
    ["Kilometres, because the field is a long measure and the count stays manageable","Centimetres, because the field is short and the count stays manageable","Metres only, because the field is long and no other unit can be used"],
    "A football field is about a hundred metres long, so metres give a manageable count that a site plan can use directly. The best justified choice is <b>metres, because the field is a long measure and the count stays manageable</b>.",{});},
  function(){return mcq("A jeweller must record the width of a ring band for a sizing chart. Which choice of unit is best justified?",
    "Millimetres, because the band is narrow and small units show the detail",
    ["Centimetres, because the band is narrow and small units show the detail","Metres only, because the band is wide and large units show the detail","Kilometres, because the band is narrow and no other unit can be used"],
    "A ring band is only a few millimetres wide, so millimetres give a whole number count that shows the detail a sizing chart needs. The best justified choice is <b>millimetres, because the band is narrow and small units show the detail</b>.",{});},
  function(){return mcq("A hiker must record the length of a trail for a park guide. Which choice of unit is best justified?",
    "Kilometres, because the trail is long and the count stays manageable",
    ["Millimetres, because the trail is long and the count stays small","Metres, because the trail is short and the count stays manageable","Kilometres only, because the trail is long and no other unit can be used"],
    "A hiking trail runs to several kilometres, so kilometres keep the count manageable in a park guide. The best justified choice is <b>kilometres, because the trail is long and the count stays manageable</b>.",{});},
  function(){return mcq("A pool attendant must record the depth of a swimming pool for a safety sign. Which choice of unit is best justified?",
    "Metres, because the depth is moderate and the count is easy to read",
    ["Kilometres, because the depth is moderate and the count is easy to read","Millimetres, because the depth is very large and the count is easy to read","Centimetres only, because the depth is moderate and decimals are never allowed"],
    "A pool depth is a moderate measure of a few metres, and metres give a short count that swimmers can read at a glance. The best justified choice is <b>metres, because the depth is moderate and the count is easy to read</b>.",{});},
  function(){return mcq("A homeowner must record the length of a driveway for a paving quote. Which choice of unit is best justified?",
    "Metres, because the driveway is moderate and the count is easy to handle",
    ["Millimetres, because the driveway is moderate and the count is easy to handle","Kilometres, because the driveway is very small and the count is easy to handle","Inches only, because the driveway is moderate and no other unit can be used"],
    "A driveway is a moderate measure of some metres, so metres keep the count easy to handle when comparing paving quotes. The best justified choice is <b>metres, because the driveway is moderate and the count is easy to handle</b>.",{});},
  function(){return mcq("A nurse must record the length of a newborn baby for a health chart. Which choice of unit is best justified?",
    "Centimetres, because a baby's length is moderate and the count is easy to read",
    ["Kilometres, because a baby's length is moderate and the count is easy to read","Millimetres, because a baby's length is very large and the count is easy to read","Metres only, because a baby's length is moderate and decimals are never allowed"],
    "A newborn's length is a moderate measure, and centimetres give a whole number count that is easy to read and compare on a chart. The best justified choice is <b>centimetres, because a baby's length is moderate and the count is easy to read</b>.",{});},
  function(){return mcq("A tiler must record the width of the grout gap between tiles for a job sheet. Which choice of unit is best justified?",
    "Millimetres, because the gap is tiny and small units show the detail",
    ["Centimetres, because the gap is tiny and small units show the detail","Metres only, because the gap is wide and large units show the detail","Kilometres, because the gap is tiny and no other unit can be used"],
    "A grout gap is only a few millimetres wide, so millimetres give a whole number count that shows the detail a job sheet needs. The best justified choice is <b>millimetres, because the gap is tiny and small units show the detail</b>.",{});},
  function(){return mcq("A travel agent must record the distance between two cities for a flight plan. Which choice of unit is best justified?",
    "Kilometres, because the distance is long and the count stays manageable",
    ["Centimetres, because the distance is long and the count stays manageable","Millimetres, because the distance is short and the count stays manageable","Metres only, because the distance is long and no other unit can be used"],
    "The distance between cities runs to hundreds of kilometres, so kilometres keep the count manageable in a flight plan. The best justified choice is <b>kilometres, because the distance is long and the count stays manageable</b>.",{});}
]));

/* 27. Two-step problems from measures taken with instruments (5.14) */
// LEVELBASIS: u1-instrument-problem=solve a two-step problem involving a linear measure taken with a tape, ruler or caliper (5.14)
E("u1-instrument-problem",1,["5.14"],2,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var a=ri(4,9),b=ri(3,7),door=pick([0.8,0.9,1.0]),per=a+b+a+b,ans=u1r2(per-door);
    var q=numq("A tape measure gives the length of a rectangular room as "+a+" metres and the width as "+b+" metres. Baseboard is fitted along all four walls except across a doorway "+fmt(door)+" metres wide. Determine the total length of baseboard needed, in metres.",ans,0.011,
      "Add the four sides first. The two lengths are each "+a+" metres and the two widths are each "+b+" metres: \\[ \\begin{aligned} "+a+" + "+b+" + "+a+" + "+b+" &= "+per+" \\\\ "+per+" - "+fmt(door)+" &= "+fmt(ans)+" \\end{aligned} \\] So the baseboard needed is <b>"+fmt(ans)+" metres</b>.",{mode:mode,a:a,b:b,shape:"rectangle"});
    q.figure=u1figRect(a,b,fmt(a)+" m",fmt(b)+" m");
    return q;
  }
  if(mode===2){
    var T=ri(2,6),P=pick([25,40,55,70,85,120,150]),ans2=T*100-P;
    return numq("A measuring tape shows that a board is "+T+" metres long. A piece "+P+" centimetres long is cut off one end. Determine the length of the board that remains, in centimetres.",ans2,0.011,
      "Change the tape reading to centimetres first, then subtract the piece cut off: \\[ \\begin{aligned} "+T+" \\times 100 &= "+(T*100)+" \\\\ "+(T*100)+" - "+P+" &= "+ans2+" \\end{aligned} \\] So the length remaining is <b>"+ans2+" centimetres</b>.",{mode:mode,shape:["rectangle","board remaining","square post","ruler marks"][mode-1],T:T,P:P});
  }
  if(mode===3){
    var s=ri(6,15),P3=4*s;
    return numq("A tape measure wrapped around a square fence post reads "+P3+" centimetres. The reading is the perimeter of the square cross-section of the post. Determine the width of one face of the post, in centimetres.",s,0.011,
      "The tape reading covers the four equal faces of the square cross-section, so divide by four: \\[ \\begin{aligned} "+P3+" \\div 4 &= "+s+" \\end{aligned} \\] So one face is <b>"+s+" centimetres</b> wide.",{mode:mode,shape:["rectangle","board remaining","square post","ruler marks"][mode-1],s:s});
  }
  var start=pick([1.5,2.5,3.2,4.6]),len=ri(5,9)+pick([0,0.5]),end=u1r1(start+len);
  var q=numq("On a centimetre ruler, a strip of card starts at the "+fmt(start)+" centimetre mark and ends at the "+fmt(end)+" centimetre mark. Determine the length of the strip, in centimetres.",len,0.011,
    "Subtract the starting mark from the ending mark, since the strip does not start at zero: \\[ "+fmt(end)+" - "+fmt(start)+" = "+fmt(len)+" \\] The length is <b>"+fmt(len)+" centimetres</b>.",{mode:mode,shape:["rectangle","board remaining","square post","ruler marks"][mode-1],start:start});
  q.figure=u1figRuler({min:0,max:Math.ceil(end)+1,major:1,minorPer:10,from:start,to:end,unit:"cm"});
  return q;
});

/* 28. Personal strategy for a hard-to-measure length, second set (5.15) */
// LEVELBASIS: u1-strategy-measure=select the taught measurement strategy for a hard-to-measure length (5.15)
E("u1-strategy-measure",1,["5.15"],2,"var",varset([
  function(){return mcq("Which strategy best determines the circumference of a bicycle wheel?",
    "Roll the wheel one full turn along the ground and measure the distance travelled",
    ["Measure straight across the wheel, then report that as the distance around it","Roll the wheel one full turn along the ground and count the spokes that pass","Estimate the distance around by eye, then report that as the circumference"],
    "One full turn lays the circumference out along the ground, so the distance travelled in exactly one turn is the circumference. The best strategy is to <b>roll the wheel one full turn along the ground and measure the distance travelled</b>.",{});},
  function(){return mcq("Which strategy best determines the diameter of a round rug?",
    "Fold the rug in half and measure straight across the fold from edge to edge",
    ["Fold the rug in half and measure along the curved edge from end to end","Measure the distance around the rug, then report that as the diameter","Estimate the width by eye, then report that guess as the diameter"],
    "Folding the rug in half puts the fold across the centre, so the straight measure along the fold from edge to edge is the diameter. The best strategy is to <b>fold the rug in half and measure straight across the fold from edge to edge</b>.",{});},
  function(){return mcq("Which strategy best determines the length of a curved design on a poster?",
    "Lay a thread along the curve, then straighten the thread and measure it",
    ["Draw a straight line between the ends of the curve and measure that line","Lay a thread along the curve, then count the colours the thread crosses","Estimate the curve length by eye and report the guess as the length"],
    "A thread can follow the curve. Straightening it and measuring it gives the length of the curve itself, not the shortcut across it. The best strategy is to <b>lay a thread along the curve, then straighten the thread and measure it</b>.",{});},
  function(){return mcq("Which strategy best determines the perimeter of an irregular garden bed?",
    "Wrap a rope around the bed, mark where it meets, then measure the rope laid straight",
    ["Measure the longest side of the bed, then multiply that length by four","Wrap a rope around the bed, mark where it meets, then measure only half the rope","Estimate each side by eye, then add the guesses and report the total"],
    "A rope can follow the irregular edge all the way around. Measuring the marked rope laid straight gives the full perimeter. The best strategy is to <b>wrap a rope around the bed, mark where it meets, then measure the rope laid straight</b>.",{});},
  function(){return mcq("Which strategy best determines the distance around a round garden?",
    "Wrap a tape around the garden edge, mark the join, then read the full tape length",
    ["Measure straight across the centre of the garden and report that as the distance","Wrap a tape around the garden edge, mark the join, then read a quarter of the length","Estimate the distance by eye and report that as the measured distance"],
    "A flexible tape follows the round edge all the way around, so the full reading at the join is the distance around. The best strategy is to <b>wrap a tape around the garden edge, mark the join, then read the full tape length</b>.",{});},
  function(){return mcq("Which strategy best determines the length of a winding driveway?",
    "Lay a tape along the drive in straight sections and add the section lengths",
    ["Measure the straight distance from the start to the end of the drive","Lay a tape along the drive in straight sections and multiply the lengths","Estimate the length by pacing beside it and report the pace count alone"],
    "Short straight tape sections can follow the winding drive piece by piece, and adding the sections gives its full length. The best strategy is to <b>lay a tape along the drive in straight sections and add the section lengths</b>.",{});},
  function(){return mcq("Which strategy best determines the circumference of a basketball rim?",
    "Wrap a string around the rim, mark where it meets, then measure the string flat",
    ["Measure straight across the rim and report that as the distance around it","Wrap a string around the rim, mark where it meets, then weigh the string","Estimate the distance by eye and report that as the measured distance"],
    "A string can follow the rim all the way around. Marking the join and measuring the string flat gives the circumference. The best strategy is to <b>wrap a string around the rim, mark where it meets, then measure the string flat</b>.",{});},
  function(){return mcq("Which strategy best determines the length of a wall run that turns a corner?",
    "Measure each straight section of wall with a tape and add the section lengths",
    ["Measure the straight distance between the two ends of the run","Measure each straight section of wall with a tape and multiply the lengths","Estimate each section by eye and add the guesses for the total"],
    "Each straight section can be taped directly, and the run's total length is the sum of its sections. The best strategy is to <b>measure each straight section of wall with a tape and add the section lengths</b>.",{});}
]));

/* 29. Conversion chains of two or three proportional steps (6.1) */
// LEVELBASIS: u1-convert-chain=convert within or between systems through a chain of two or three proportional steps (6.1)
E("u1-convert-chain",1,["6.1"],2,"gen",function(){
  var mode=ri(1,5);
  if(mode===1){
    var v=ri(2,15),km=fmt(v*1.6),ans=v*1600;
    return numq("Convert "+v+" miles to metres. Use 1 mile = 1.6 kilometres.",ans,0.011,
      "Work through kilometres as the middle step, multiplying by the conversion factor at each step: \\[ \\begin{aligned} "+v+" \\times 1.6 &= "+km+" \\text{ kilometres} \\\\ "+km+" \\times 1000 &= "+ans+" \\end{aligned} \\] So the measure is <b>"+ans+" metres</b>.",{mode:mode,v:v});
  }
  if(mode===2){
    var v2=ri(2,20),inch=v2*12,ans2=u1r2(inch*2.54);
    return numq("Convert "+v2+" feet to centimetres. Use 1 foot = 12 inches and 1 inch = 2.54 centimetres.",ans2,0.011,
      "Work through inches as the middle step, multiplying by the conversion factor at each step: \\[ \\begin{aligned} "+v2+" \\times 12 &= "+inch+" \\text{ inches} \\\\ "+inch+" \\times 2.54 &= "+fmt(ans2)+" \\end{aligned} \\] So the measure is <b>"+fmt(ans2)+" centimetres</b>.",{mode:mode,v:v2});
  }
  if(mode===3){
    var v3=ri(1,9)+0.5,m3=v3*1000,ans3=v3*100000;
    return numq("Convert "+fmt(v3)+" kilometres to centimetres.",ans3,0.011,
      "Work through metres as the middle step, multiplying by the conversion factor at each step: \\[ \\begin{aligned} "+fmt(v3)+" \\times 1000 &= "+fmt(m3)+" \\text{ metres} \\\\ "+fmt(m3)+" \\times 100 &= "+fmt(ans3)+" \\end{aligned} \\] So the measure is <b>"+fmt(ans3)+" centimetres</b>.",{mode:mode,v:v3});
  }
  if(mode===4){
    var inch4=pick([24,36,48,60]),cm4=u1r1(inch4*2.54),ans4=inch4/12;
    return numq("A board is "+fmt(cm4)+" centimetres long. Convert this length to feet. Use 1 inch = 2.54 centimetres and 1 foot = 12 inches.",ans4,0.011,
      "Work through inches as the middle step, dividing by the conversion factor at each step: \\[ \\begin{aligned} "+fmt(cm4)+" \\div 2.54 &\\approx "+inch4+" \\text{ inches} \\\\ "+inch4+" \\div 12 &= "+ans4+" \\end{aligned} \\] So the board is <b>"+ans4+" feet</b> long.",{mode:mode,inch:inch4});
  }
  var v5=ri(2,12),ft5=v5*3,inch5=ft5*12,ans5=u1r2(inch5*2.54);
  return numq("Convert "+v5+" yards to centimetres. Use 1 yard = 3 feet, 1 foot = 12 inches and 1 inch = 2.54 centimetres.",ans5,0.011,
    "Work through feet and then inches as the middle steps, multiplying by the conversion factor at each step: \\[ \\begin{aligned} "+v5+" \\times 3 &= "+ft5+" \\text{ feet} \\\\ "+ft5+" \\times 12 &= "+inch5+" \\text{ inches} \\\\ "+inch5+" \\times 2.54 &= "+fmt(ans5)+" \\end{aligned} \\] So the measure is <b>"+fmt(ans5)+" centimetres</b>.",{mode:mode,v:v5});
});

/* 30. Unit analysis, two-factor setups and worked conversions (6.3) */
// LEVELBASIS: u1-unit-analysis-2=verify a conversion by unit analysis, including two-factor setups and worked conversions (6.3)
E("u1-unit-analysis-2",1,["6.3"],2,"var",varset([
  function(){return mcq("Which setup correctly converts 2.5 miles to metres? Use 1 mile = 1.6 kilometres.",
    "2.5 mi x (1.6 km / 1 mi) x (1000 m / 1 km)",
    ["2.5 mi x (1 mi / 1.6 km) x (1000 m / 1 km)","2.5 mi x (1.6 km / 1 mi) x (1 km / 1000 m)","2.5 mi x (1000 m / 1 mi) x (1.6 km / 1 m)"],
    "In the correct setup the miles cancel in the first factor and the kilometres cancel in the second, leaving only metres, and each factor is a true conversion. The correct setup is <b>2.5 mi x (1.6 km / 1 mi) x (1000 m / 1 km)</b>.",{});},
  function(){return mcq("A student converts 450 centimetres to metres with 450 cm x (1 m / 100 cm) = 4.5 m. Which statement describes this work?",
    "The setup is correct: centimetres cancel and the result is in metres",
    ["The setup is wrong: the factor should be (100 cm / 1 m) to cancel","The setup is correct, but the result should be 45000 m, not 4.5 m","The setup is wrong: centimetres cancel only if the factor is inverted"],
    "The centimetres in the given measure cancel the centimetres in the factor's denominator, leaving metres, and 450 divided by 100 is 4.5. The statement is <b>the setup is correct: centimetres cancel and the result is in metres</b>.",{});},
  function(){return mcq("Which setup correctly converts 72 inches to yards?",
    "72 in x (1 ft / 12 in) x (1 yd / 3 ft)",
    ["72 in x (12 in / 1 ft) x (1 yd / 3 ft)","72 in x (1 ft / 12 in) x (3 ft / 1 yd)","72 in x (36 in / 1 yd) x (1 yd / 3 ft)"],
    "In the correct setup the inches cancel in the first factor and the feet cancel in the second, leaving only yards, and each factor is a true conversion. The correct setup is <b>72 in x (1 ft / 12 in) x (1 yd / 3 ft)</b>.",{});},
  function(){return mcq("Which setup correctly converts 0.75 kilometres to centimetres?",
    "0.75 km x (1000 m / 1 km) x (100 cm / 1 m)",
    ["0.75 km x (1 km / 1000 m) x (100 cm / 1 m)","0.75 km x (1000 m / 1 km) x (1 m / 100 cm)","0.75 km x (100 cm / 1 km) x (1000 m / 1 cm)"],
    "In the correct setup the kilometres cancel in the first factor and the metres cancel in the second, leaving only centimetres, and each factor is a true conversion. The correct setup is <b>0.75 km x (1000 m / 1 km) x (100 cm / 1 m)</b>.",{});},
  function(){return mcq("A student writes 3 ft x (12 in / 1 ft) x (2.54 cm / 1 in) to convert 3 feet to centimetres. Which statement describes this setup?",
    "The setup is correct: feet and inches cancel in turn, leaving centimetres",
    ["The setup is wrong: the second factor is upside down for cancelling inches","The setup is wrong: the first factor is upside down for cancelling feet","The setup is correct, but it converts 3 feet to inches, not to centimetres"],
    "The feet cancel in the first factor and the inches cancel in the second, leaving centimetres, which is the unit asked for. The statement is <b>the setup is correct: feet and inches cancel in turn, leaving centimetres</b>.",{});},
  function(){return mcq("Which setup correctly converts 2500 millimetres to metres?",
    "2500 mm x (1 cm / 10 mm) x (1 m / 100 cm)",
    ["2500 mm x (10 mm / 1 cm) x (1 m / 100 cm)","2500 mm x (1 cm / 10 mm) x (100 cm / 1 m)","2500 mm x (1 m / 10 mm) x (1 cm / 100 mm)"],
    "In the correct setup the millimetres cancel in the first factor and the centimetres cancel in the second, leaving only metres, and each factor is a true conversion. The correct setup is <b>2500 mm x (1 cm / 10 mm) x (1 m / 100 cm)</b>.",{});},
  function(){return mcq("Which setup correctly converts 1.4 metres to millimetres?",
    "1.4 m x (100 cm / 1 m) x (10 mm / 1 cm)",
    ["1.4 m x (1 m / 100 cm) x (10 mm / 1 cm)","1.4 m x (100 cm / 1 m) x (1 cm / 10 mm)","1.4 m x (10 mm / 1 m) x (100 cm / 1 mm)"],
    "In the correct setup the metres cancel in the first factor and the centimetres cancel in the second, leaving only millimetres, and each factor is a true conversion. The correct setup is <b>1.4 m x (100 cm / 1 m) x (10 mm / 1 cm)</b>.",{});},
  function(){return mcq("A student converts 8 yards to inches with 8 yd x (3 ft / 1 yd) x (12 in / 1 ft) = 288 in. Which statement describes this work?",
    "The setup is correct: yards and feet cancel in turn, and 288 in is right",
    ["The setup is correct, but the result should be 96 in, not 288 in","The setup is wrong: the first factor should be (1 yd / 3 ft) instead","The setup is wrong: inches do not cancel, so the result is not in inches"],
    "The yards cancel in the first factor and the feet cancel in the second, leaving inches, and 8 times 3 times 12 is 288. The statement is <b>the setup is correct: yards and feet cancel in turn, and 288 in is right</b>.",{});}
]));

/* 31. Reasonableness of a conversion, mental mathematics, second set (6.4) */
// LEVELBASIS: u1-reasonable-2=judge a stated conversion against one recalled conversion fact, or estimate with one referent multiplication (6.4)
E("u1-reasonable-2",1,["6.4"],2,"var",varset([
  function(){return mcq("A cyclist says a 12 kilometre ride is 1200 metres long. Judge this conversion.",
    "Not reasonable: 1 km is 1000 m, so 12 km should be 12000 m",
    ["Reasonable: 1 km is 100 m, so 12 km should be 1200 m","Not reasonable: 1 km is 100 m, so 12 km should be 120000 m","Reasonable: 1 km is 1000 m, so 12 km should be 1200 m"],
    "Mentally, 1 km = 1000 m, so 12 km = 12000 m. The claim of 1200 m is ten times too small. It is <b>not reasonable: 1 km is 1000 m, so 12 km should be 12000 m</b>.",{});},
  function(){return mcq("A garden hose 15 metres long is described as 1500 centimetres long. Judge this conversion.",
    "Reasonable: 1 m is 100 cm, so 15 m should be 1500 cm",
    ["Not reasonable: 1 m is 100 cm, so 15 m should be 1500 cm","Reasonable: 1 m is 10 cm, so 15 m should be 1500 cm","Not reasonable: 1 m is 10 cm, so 15 m should be 150 cm"],
    "Mentally, 1 m = 100 cm, so 15 m = 1500 cm, which matches the claim. It is <b>reasonable: 1 m is 100 cm, so 15 m should be 1500 cm</b>.",{});},
  function(){return mcq("A fence 6 feet high is described as about 1.8 metres high. Judge this conversion.",
    "Reasonable: 1 ft is about 0.3 m, so 6 ft is about 1.8 m",
    ["Not reasonable: 1 ft is about 0.3 m, so 6 ft is about 1.8 m","Reasonable: 1 ft is about 3 m, so 6 ft is about 1.8 m","Not reasonable: 1 ft is about 3 m, so 6 ft is about 18 m"],
    "Mentally, 1 ft is about 0.3 m, so 6 ft is about 1.8 m, which matches the claim. It is <b>reasonable: 1 ft is about 0.3 m, so 6 ft is about 1.8 m</b>.",{});},
  function(){return mcq("A photograph 10 inches wide is described as about 25 centimetres wide. Judge this conversion. Use 1 inch = 2.54 centimetres.",
    "Reasonable: 10 times about 2.5 is about 25",
    ["Not reasonable: 10 times about 2.5 is about 25","Reasonable: 10 divided by about 2.5 is about 25","Not reasonable: 10 divided by about 2.5 is about 4"],
    "Mentally, multiply 10 by about 2.5 to get about 25, which matches the claim. It is <b>reasonable: 10 times about 2.5 is about 25</b>.",{});},
  function(){return mcq("A ribbon 3 yards long is described as about 30 metres long. Judge this conversion.",
    "Not reasonable: 3 yd is 9 ft, and 9 ft is only about 2.7 m",
    ["Reasonable: 3 yd is 9 ft, and 9 ft is only about 2.7 m","Not reasonable: 3 yd is 30 ft, and 30 ft is about 9 m in total","Reasonable: 3 yd is 30 ft, and 30 ft is about 30 m in total"],
    "Mentally, 3 yd is 9 ft, and at about 0.3 m per foot that is only about 2.7 m. The claim of 30 m is far too large. It is <b>not reasonable: 3 yd is 9 ft, and 9 ft is only about 2.7 m</b>.",{});},
  function(){return mcq("A doorway 80 centimetres wide is described as 8 metres wide. Judge this conversion.",
    "Not reasonable: 80 cm is 0.8 m, since 100 cm make 1 m",
    ["Reasonable: 80 cm is 0.8 m, since 100 cm make 1 m","Not reasonable: 80 cm is 8 m, since 10 cm make 1 m","Reasonable: 80 cm is 80 m, since 100 cm make up one metre"],
    "Mentally, 80 cm is most of the way to 100 cm, so it is 0.8 m, not 8 m. It is <b>not reasonable: 80 cm is 0.8 m, since 100 cm make 1 m</b>.",{});},
  function(){return mcq("A marathon course of 42 kilometres is described as about 26 miles long. Judge this conversion. Use 1 mile = 1.6 kilometres.",
    "Reasonable: 42 divided by 1.6 is about 26",
    ["Not reasonable: 42 divided by 1.6 is about 26","Reasonable: 42 times 1.6 is about 26","Not reasonable: 42 times 1.6 is about 67"],
    "Mentally, divide 42 by 1.6 to get about 26, which matches the claim. It is <b>reasonable: 42 divided by 1.6 is about 26</b>.",{});},
  function(){return mcq("A pencil 18 centimetres long is described as 1800 millimetres long. Judge this conversion.",
    "Not reasonable: 1 cm is 10 mm, so 18 cm should be 180 mm",
    ["Reasonable: 1 cm is 10 mm, so 18 cm should be 1800 mm","Not reasonable: 1 cm is 100 mm, so 18 cm should be 1800 mm","Reasonable: 1 cm is 100 mm, so 18 cm should be 180 mm"],
    "Mentally, 1 cm = 10 mm, so 18 cm = 180 mm. The claim of 1800 mm is ten times too large. It is <b>not reasonable: 1 cm is 10 mm, so 18 cm should be 180 mm</b>.",{});}
]));

/* ---- Prior knowledge tranche entries (Nov 15, 2026) ----
   Borrowed verbatim from the feeder banks named in each entry's
   pkSrc (see the metadata pass at the end of this file), under the
   Math 1201 PK tranche spec. */
E("u1-pk-sa-problem", 1, ["5.2"], 2, "gen", function(){
  if(pick(["cans","cost"])==="cans"){
    var l=ri(4,11)/2, w=ri(3,9)/2, h=ri(3,8)/2;
    var sa=2*(l*w+l*h+w*h);
    var cover=pick([8,10,12,15,20]);
    var cans=Math.ceil(sa/cover-0.0000001);
    var q = numq("A storage tank shaped like a right rectangular prism measures "+fmt(l)+" m long, "+fmt(w)+" m wide and "+fmt(h)+" m high. It will be painted on the outside, on all faces. One can of paint covers "+cover+" square metres. How many cans of paint are needed?", cans, 0.01,
      "Work face by face: the three different faces have areas "+fmt(l*w)+", "+fmt(l*h)+" and "+fmt(w*h)+", and each face has an identical partner opposite it, so the surface area is twice the sum of the three face areas: \\[ \\begin{aligned} SA &= 2("+fmt(l*w)+"+"+fmt(l*h)+"+"+fmt(w*h)+") \\\\ &= "+fmt(sa)+" \\end{aligned} \\] Then \\("+fmt(sa)+" \\div "+cover+" \\approx "+fmt(u2r2(sa/cover))+"\\), so a part can is not enough. The number of cans needed is <b>"+cans+"</b>.",
      {mode:"paint-cans",shape:"paint-cans", l:l, w:w, h:h, cover:cover});
    q.figure = solRectPrism(l, w, h, fmt(l) + " m", fmt(w) + " m", fmt(h) + " m", "Rectangular prism tank with labelled dimensions");
    return q;
  }
  var l2=ri(8,30)/10, w2=ri(6,24)/10, h2=ri(4,18)/10;
  var sa2=2*(l2*w2+l2*h2+w2*h2);
  var price=pick([4,5,6,8,9]);
  var cost=u2r2(sa2*price);
  var q = numq("A gift box shaped like a right rectangular prism measures "+fmt(l2)+" m long, "+fmt(w2)+" m wide and "+fmt(h2)+" m high. It is covered on all faces with fabric that costs $"+price+" per square metre. What is the total cost of the fabric, in dollars, to the nearest cent?", cost, 0.05,
    "Work face by face: the three different faces have areas "+fmt(u2r2(l2*w2))+", "+fmt(u2r2(l2*h2))+" and "+fmt(u2r2(w2*h2))+", and each face has an identical partner opposite it, so the surface area is twice the sum of the three face areas: \\[ \\begin{aligned} SA &= 2("+fmt(u2r2(l2*w2))+"+"+fmt(u2r2(l2*h2))+"+"+fmt(u2r2(w2*h2))+") \\\\ &= "+fmt(u2r2(sa2))+" \\end{aligned} \\] Then \\("+fmt(u2r2(sa2))+" \\times "+price+" = "+fmt(cost)+"\\). The total cost is <b>$"+fmt(cost)+"</b>.",
    {mode:"fabric-cost",shape:"fabric-cost", l:l2, w:w2, h:h2, price:price});
    q.figure = solRectPrism(l2, w2, h2, fmt(l2) + " m", fmt(w2) + " m", fmt(h2) + " m", "Rectangular prism box with labelled dimensions");
    return q;
}, ["Work out the total surface area before you use the coverage or the price.", "Divide the surface area by the coverage per can, or multiply it by the price per square metre."]);
E("u1-pk-sa-rect-prism", 1, ["5.2"], 2, "gen", function(){
  var l=ri(3,14), w=ri(3,12), h=ri(2,10);
  var sa=2*(l*w+l*h+w*h);
  var q=numq("Find the surface area of the right rectangular prism shown, in square centimetres.", sa, 0.01,
    "Work face by face. The front and back are "+l+" by "+h+", the sides are "+w+" by "+h+", and the top and bottom are "+l+" by "+w+": \\[ \\begin{aligned} SA &= 2("+fmt(l*h)+") + 2("+fmt(w*h)+") + 2("+fmt(l*w)+") \\\\ &= "+(2*l*h)+" + "+(2*w*h)+" + "+(2*l*w)+" \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"rect-sa", l:l, w:w, h:h});
  q.figure=rectangularPrismSVG(l,w,h,l+" cm",w+" cm",h+" cm");
  return q;
}, ["Picture the net: three different faces, each with a matching partner.", "Find the area of the top, the front and one side, add them, then double."]);
E("u1-pk-sa-tri-prism", 1, ["5.2"], 2, "gen", function(){
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2]; var L=ri(4,16);
  var sa=a*b+(a+b+c)*L;
  var q=numq("Find the surface area of the right triangular prism shown, in square centimetres.", sa, 0.01,
    "Two triangular ends plus three rectangles along the length: \\[ \\begin{aligned} SA &= 2\\left("+FR(1,2)+"\\times "+a+"\\times "+b+"\\right)+("+a+"+"+b+"+"+c+")\\times "+L+" \\\\ &= "+fmt(a*b)+"+"+fmt((a+b+c)*L)+" \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"tri-sa", a:a, b:b, c:c, L:L});
  q.figure=u4triSVG(a,b,c,L);
  return q;
}, ["Split the surface into the two triangular ends and the three rectangles.", "Find the ends first, then multiply the perimeter of one end by the length for the rectangles."]);
E("u1-pk-sa-cylinder", 1, ["5.2"], 2, "gen", function(){
  var r=ri(2,9), h=ri(3,14);
  var sa=u4r1(2*3.14*r*(r+h));
  var q=numq("Find the surface area of the right cylinder shown. Use \\(\\pi = 3.14\\) and give your answer in square centimetres, to one decimal place.", sa, 0.6,
    "Two circles plus the curved side, which unrolls into a rectangle: \\[ \\begin{aligned} SA &= 2\\pi r^{2}+2\\pi r h \\\\ &= 2(3.14)("+r+")("+r+"+"+h+") \\\\ &= "+fmt(sa)+" \\end{aligned} \\] The surface area is <b>"+fmt(sa)+" cm\\(^{2}\\)</b>.",
    {mode:"cyl-sa", r:r, h:h});
  q.figure=cylinderSVG(r,h,r+" cm",h+" cm");
  return q;
}, ["Unroll the cylinder in your mind: two circles and one rectangle.", "Use the radius for both circle areas and for the width around the curved side."]);
E("u1-pk-sa-from-net", 1, ["5.2"], 1, "gen", function(){
  var l=ri(3,11), w=ri(3,11), h=ri(2,9);
  var top=l*w, front=l*h, side=w*h;
  var sa=2*(top+front+side);
  var once=top+front+side;
  var ds=u4d3(sa,[once,2*top+front+side,top+2*front+2*side,sa+top,4*(top+front+side)]);
  var opts=ds.map(function(d){
    var fb=(d===once)?"That adds each different face only once: every face on a prism has a matching partner opposite it.":"That total double-counts or misses a face: each of the three face areas must appear exactly twice.";
    return {t:String(d), fb:fb};
  });
  var q=mcq("A net of a right rectangular prism has three different face areas: "+top+" cm\\(^{2}\\) for the top, "+front+" cm\\(^{2}\\) for the front and "+side+" cm\\(^{2}\\) for the side. What is the surface area of the prism, in square centimetres?",
    {t:String(sa), fb:"Yes: each face area appears twice, once for each side of the prism."}, opts,
    "Surface area is the total area of the 2-D faces in the net. Each different face has an identical partner opposite it: \\[ \\begin{aligned} SA &= 2("+top+"+"+front+"+"+side+") \\\\ &= 2("+once+") \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"net-areas", l:l, w:w, h:h}); q.figure=m8NetAreaSVG(top,front,side); return q;
}, ["Surface area is the sum of the areas of all the flat faces in the net.", "Add the three different face areas, then double the total because each face has a partner."]);
E("u1-pk-sa-composite", 1, ["5.3"], 2, "gen", function(){
  var X=ri(8,16), W=ri(4,10), H1=ri(3,7), X2=ri(3,6), H2=ri(2,6);
  if(X2>=X){X2=X-3;}
  var sa1=2*(X*W+X*H1+W*H1), sa2=2*(X2*W+X2*H2+W*H2), contact=X2*W;
  var tot=sa1+sa2-2*contact;
  var q = numq("A step is built from two boxes joined together. The bottom box measures "+X+" cm long, "+W+" cm wide and "+H1+" cm high. The top box measures "+X2+" cm long, "+W+" cm wide and "+H2+" cm high, and it sits on top of the bottom box, flush with the back and the left side. Find the total surface area of the step, in square centimetres.", tot, 0.01,
    "Work face by face for each box: a box has three different faces, and each face has an identical partner opposite it. Find each box on its own, then subtract the touching face twice because it is hidden on both boxes: \\[ \\begin{aligned} SA &= 2("+fmt(X*W)+"+"+fmt(X*H1)+"+"+fmt(W*H1)+") + 2("+fmt(X2*W)+"+"+fmt(X2*H2)+"+"+fmt(W*H2)+") - 2("+contact+") \\\\ &= "+sa1+" + "+sa2+" - "+(2*contact)+" \\\\ &= "+tot+" \\end{aligned} \\] The total surface area is <b>"+tot+" cm\\(^{2}\\)</b>.",
    {mode:"step", X:X, W:W, H1:H1, X2:X2, H2:H2});
    q.figure = solStep(X, W, H1, X2, H2, fmt(X) + " cm", fmt(W) + " cm", fmt(H1) + " cm", fmt(X2) + " cm", fmt(H2) + " cm", "Step built from two boxes with labelled dimensions");
    return q;
}, ["Treat the step as two separate boxes first, then adjust for the join.", "Add both surface areas, then subtract the touching face twice since it is hidden on both boxes."]);
E("u1-pk-overlap", 1, ["5.3"], 1, "gen", function(){
  var p=ri(2,11), q=ri(2,10);
  var bl=ri(p+2,p+8), bw=ri(q+2,q+8);
  var qq = numq("A small box sits on top of a larger box that is "+bl+" cm long and "+bw+" cm wide. The two boxes touch over a rectangle that measures "+p+" cm by "+q+" cm. What is the area of the overlap, in square centimetres?", p*q, 0.01,
    "The overlap is the rectangle where the boxes touch: \\[ \\begin{aligned} A &= "+p+" \\times "+q+" \\\\ &= "+(p*q)+" \\end{aligned} \\] The area of the overlap is <b>"+(p*q)+" cm\\(^{2}\\)</b>.",
    {mode:"overlap", p:p, q:q});
    qq.figure = solOverlapPlan(bl, bw, p, q, fmt(p) + " cm", fmt(q) + " cm", fmt(bl) + " cm", fmt(bw) + " cm", "Plan view of two boxes with the overlap shaded");
    return qq;
}, ["The overlap is the rectangle where the two solids touch each other.", "Find the area of the touching rectangle first, then think about how many faces it hides."]);
E("u1-pk-vol-rect-prism", 1, ["5.4"], 1, "gen", function(){
  var l=ri(3,13), w=ri(2,11), h=ri(2,10);
  var V=l*w*h;
  var sa=2*(l*w+l*h+w*h);
  var ds=u4d3(V,[sa,l+w+h,l*w,l*w*h+l,l*w*(h+1),l*(w+1)*h]);
  var opts=ds.map(function(d){
    var fb=(d===sa)?"That is the surface area in square units: volume counts the space inside, in cubic units.":"That value comes from the wrong combination of dimensions: volume multiplies all three together.";
    return {t:String(d), fb:fb};
  });
  var q=mcq("What is the volume of the right rectangular prism shown, in cubic centimetres?",
    {t:String(V), fb:"Yes: length times width times height gives the space inside."}, opts,
    "Multiply the three dimensions: \\[ \\begin{aligned} V &= l \\times w \\times h \\\\ &= "+l+" \\times "+w+" \\times "+h+" \\\\ &= "+V+" \\end{aligned} \\] The volume is <b>"+V+" cm\\(^{3}\\)</b>.",
    {mode:"rect-vol", l:l, w:w, h:h});
  q.figure=rectangularPrismSVG(l,w,h,l+" cm",w+" cm",h+" cm");
  return q;
}, ["Volume counts the space inside the prism, so all three dimensions are used.", "Multiply length by width by height."]);
E("u1-pk-vol-tri-prism", 1, ["5.4"], 1, "gen", function(){
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2]; var L=ri(4,16);
  var B=a*b/2; var V=B*L;
  var q=numq("Find the volume of the right triangular prism shown, in cubic centimetres.", V, 0.01,
    "Find the area of the triangular base first, then multiply by the length of the prism: \\[ \\begin{aligned} B &= "+FR(1,2)+"\\times "+a+"\\times "+b+" = "+fmt(B)+" \\\\ V &= B \\times L \\\\ &= "+fmt(B)+" \\times "+L+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The volume is <b>"+fmt(V)+" cm\\(^{3}\\)</b>.",
    {mode:"tri-vol", a:a, b:b, c:c, L:L});
  q.figure=u4triSVG(a,b,c,L);
  return q;
}, ["Volume of a prism is base area multiplied by the length it runs for.", "Find the triangle area with one half times leg times leg, then multiply by the prism length."]);
E("u1-pk-vol-cylinder", 1, ["5.4"], 1, "gen", function(){
  var r=ri(2,10), h=ri(3,15);
  var V=u4r1(3.14*r*r*h);
  var q=numq("Find the volume of the right cylinder shown. Use \\(\\pi = 3.14\\) and give your answer in cubic centimetres, to one decimal place.", V, 0.6,
    "A cylinder is a prism with a circular base, so its volume is base area times height: \\[ \\begin{aligned} V &= \\pi r^{2} h \\\\ &= 3.14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The volume is <b>"+fmt(V)+" cm\\(^{3}\\)</b>.",
    {mode:"cyl-vol", r:r, h:h});
  q.figure=cylinderSVG(r,h,r+" cm",h+" cm");
  return q;
}, ["Treat the cylinder like a prism whose base is a circle.", "Find the circle area with pi times radius squared, then multiply by the height."]);
E("u1-pk-area-circle", 1, ["5.2"], 2, "gen", function(){
  var modeA=ri(0,2);
  if(modeA===2){
    var rs=ri(2,20), As=3.14*rs*rs/2;
    var poolS=[3.14*rs*rs,2*3.14*rs,3.14*rs,As*4,As/2,As*3];
    var seenS={}; seenS[fmtF(As,2)]=1; var dsS=[];
    for(var s2=0;s2<poolS.length&&dsS.length<3;s2++){
      var kk=fmtF(poolS[s2],2);
      if(seenS[kk])continue; seenS[kk]=1;
      dsS.push({t:kk+" cm²", fb:s2===0?"That is the area of the full circle: a semicircle is half of it.":"Check the steps: find the full circle area with pi x r², then halve it."});
    }
    var qS=mcq("The diagram shows a semicircle (half of a circle) with radius "+rs+" cm. What is its area? Use 3.14 for pi.",
      {t:fmtF(As,2)+" cm²", fb:"Yes: half of 3.14 x "+rs+"² is "+fmtF(As,2)+" cm²."},
      dsS,
      "\\[ \\begin{aligned} A &= "+FR("3.14 \\times "+rs+"^2","2")+" \\\\ &= "+fmtF(As,2)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmtF(As,2)+" cm²</b>.",
      {mode:"semi",shape:"semicircle", r:rs});
    qS.figure=circleSVG("r = "+rs+" cm","r");
    return qS;
  }
  if(modeA===0){
    var r=ri(3,20), A=3.14*r*r;
    var pool=[2*3.14*r,3.14*r,3.14*2*r*r,A+3.14*r];
    var seen={}; seen[fmtF(A,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var k=fmtF(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k+" cm²", fb:i===0?"That is the circumference: area uses pi times the radius squared.":"Check the formula: A = pi x r² with pi = 3.14."});
    }
    var q=mcq("What is the area of the circle in the diagram? Use 3.14 for pi.",
      {t:fmtF(A,2)+" cm²", fb:"Yes: A = 3.14 x "+r+"² = "+fmtF(A,2)+" cm²."},
      ds,
      "\\[ \\begin{aligned} A &= \\pi r^2 \\\\ &= 3.14 \\times "+r+"^2 \\\\ &= "+fmtF(A,2)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmtF(A,2)+" cm²</b>.",
      {mode:"r",shape:"circle", r:r});
    q.figure=circleSVG("r = "+r+" cm","r");
    return q;
  }
  var d=2*ri(3,20), r2=d/2, A2=3.14*r2*r2;
  var pool2=[2*3.14*r2,3.14*d*d,A2*2,3.14*r2];
  var seen2={}; seen2[fmtF(A2,2)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    var k2=fmtF(pool2[j],2);
    if(seen2[k2])continue; seen2[k2]=1;
    ds2.push({t:k2+" cm²", fb:j===1?"That squares the diameter: halve the diameter to get the radius first.":"Check the steps: halve the diameter for the radius, then A = pi x r²."});
  }
  var q2=mcq("What is the area of the circle in the diagram? Use 3.14 for pi.",
    {t:fmtF(A2,2)+" cm²", fb:"Yes: radius is "+r2+" cm, and A = 3.14 x "+r2+"² = "+fmtF(A2,2)+" cm²."},
    ds2,
    "\\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r2+" \\\\ A &= \\pi r^2 = 3.14 \\times "+r2+"^2 \\\\ &= "+fmtF(A2,2)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmtF(A2,2)+" cm²</b>.",
    {mode:"d",shape:"circle", d:d});
  q2.figure=circleSVG("d = "+d+" cm","d");
  return q2;
}, ["Area of a circle is pi times the radius squared.", "Start by making sure you have the radius; halve the diameter if that is what is given."]);
E("u1-pk-circumference", 1, ["5.2"], 1, "gen", function(){
  if(ri(0,1)===0){
    var d=ri(3,40), C=3.14*d;
    var pool=[3.14*(d/2),3*d,3.14*(d/2)*(d/2),C+3.14];
    var seen={}; seen[fmtF(C,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var k=fmtF(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k, fb:i===2?"That uses the area formula with the radius: circumference is pi times diameter.":"Check the formula: C = pi x d with pi = 3.14."});
    }
    var q=mcq("What is the circumference of the circle in the diagram, in centimetres? Use 3.14 for pi.",
      {t:fmtF(C,2), fb:"Yes: C = 3.14 x "+d+" = "+fmtF(C,2)+" cm."},
      ds,
      "\\[ \\begin{aligned} C &= \\pi d \\\\ &= 3.14 \\times "+d+" \\\\ &= "+fmtF(C,2)+" \\text{ cm} \\end{aligned} \\] The answer is <b>"+fmtF(C,2)+" cm</b>.",
      {mode:"d", d:d});
    q.figure=circleSVG("d = "+d+" cm","d");
    return q;
  }
  var r=ri(2,25), C2=2*3.14*r;
  var pool2=[3.14*r,3.14*r*r,3*r*2,2*3.14*(r+1)];
  var seen2={}; seen2[fmtF(C2,2)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    var k2=fmtF(pool2[j],2);
    if(seen2[k2])continue; seen2[k2]=1;
    ds2.push({t:k2, fb:j===1?"That uses the area formula: circumference is 2 x pi x r.":"Check the formula: C = 2 x pi x r with pi = 3.14."});
  }
  var q2=mcq("What is the circumference of the circle in the diagram, in centimetres? Use 3.14 for pi.",
    {t:fmtF(C2,2), fb:"Yes: C = 2 x 3.14 x "+r+" = "+fmtF(C2,2)+" cm."},
    ds2,
    "\\[ \\begin{aligned} C &= 2\\pi r \\\\ &= 2 \\times 3.14 \\times "+r+" \\\\ &= "+fmtF(C2,2)+" \\text{ cm} \\end{aligned} \\] The answer is <b>"+fmtF(C2,2)+" cm</b>.",
    {mode:"r", r:r});
  q2.figure=circleSVG("r = "+r+" cm","r");
  return q2;
}, ["Circumference is pi times the diameter, or two times pi times the radius.", "Start by deciding whether the diagram gives you the radius or the diameter."]);
E("u1-pk-pythag-model", 1, ["5.3"], 1, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]);
  var kk=ri(1,4); var tr=[base[0]*kk,base[1]*kk,base[2]*kk];
  if(pick(["ab","ba"])==="ba"){ var tmp=tr[0]; tr[0]=tr[1]; tr[1]=tmp; }
  var a=tr[0], b=tr[1], c=tr[2];
  var punit=pick(["cm","m"]);
  var correct="\\("+a+"^{2} + "+b+"^{2} = "+c+"^{2}\\)";
  var opts=[
    {t:"\\("+a+" + "+b+" = "+c+"\\)", fb:"The theorem uses squares of the sides, not the sides themselves."},
    {t:"\\("+a+"^{2} + "+c+"^{2} = "+b+"^{2}\\)", fb:"The hypotenuse squared stands alone: here "+c+" is the hypotenuse."},
    {t:"\\("+c+"^{2} - "+a+"^{2} = "+a+"^{2}\\)", fb:"Both legs are squared and added: check which sides are the legs."}
  ];
  var q=mcq("A right triangle has legs of "+a+" "+punit+" and "+b+" "+punit+" and a hypotenuse of "+c+" "+punit+", as shown. Which equation models the Pythagorean theorem for this triangle?", {t:correct, fb:"Yes: the squares of the two legs add to the square of the hypotenuse."}, opts,
    "The theorem says the squares of the legs add to the square of the hypotenuse: \\[ \\begin{aligned} "+a+"^{2} + "+b+"^{2} &= "+(a*a)+" + "+(b*b)+" \\\\ &= "+(c*c)+" \\\\ &= "+c+"^{2} \\end{aligned} \\] The modelling equation is <b>\\("+a+"^{2} + "+b+"^{2} = "+c+"^{2}\\)</b>.",
    {a:a, b:b, c:c});
  q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[c+" "+punit,b+" "+punit,a+" "+punit]});
  return q;
}, ["The hypotenuse is the longest side, opposite the right angle.", "Square each leg, add them, and set the sum equal to the hypotenuse squared."]);
E("u1-pk-frac-context", 1, ["6.2"], 1, "gen", function () {
  var dens = [2, 4, 5, 8, 10, 20];
  var d1 = pick(dens), d2 = pick(dens);
  var n1 = ri(1, 15), n2 = ri(1, 15);
  var v1 = n1 / d1, v2 = n2 / d2;
  var sub = Math.random() < 0.5;
  if (sub && v2 > v1) { var tn = n1; n1 = n2; n2 = tn; var td = d1; d1 = d2; d2 = td; v1 = n1 / d1; v2 = n2 / d2; }
  if (sub && Math.abs(v1 - v2) < 0.01) { n1 += d1; v1 = n1 / d1; }
  var ctxs = ["cups of flour", "metres of ribbon", "litres of juice"];
  var thing = pick(ctxs);
  var ans = u1round(sub ? v1 - v2 : v1 + v2, 4);
  var lcm = (d1 * d2) / u1gcd(d1, d2);
  var e1 = n1 * (lcm / d1), e2 = n2 * (lcm / d2);
  var resN = sub ? e1 - e2 : e1 + e2;
  var prompt = sub
    ? "A project starts with " + u1frac(n1, d1) + " " + thing + ". Then " + u1frac(n2, d2) + " " + thing + " is used. How much is left? Give your answer as a decimal."
    : "A project uses " + u1frac(n1, d1) + " " + thing + " in the morning and " + u1frac(n2, d2) + " " + thing + " in the afternoon. How much is used in total? Give your answer as a decimal.";
  var solution = "Use the common denominator \\(" + lcm + "\\): \\[ \\begin{aligned} " + FR(n1, d1) + (sub ? " - " : " + ") + FR(n2, d2) + " &= " + FR(e1, lcm) + (sub ? " - " : " + ") + FR(e2, lcm) + " \\\\ &= " + FR(resN, lcm) + " = " + fmt(ans) + " \\end{aligned} \\] So the answer is <b>" + fmt(ans) + "</b>.";
  return numq(prompt, ans, 0.01, solution, { mode: sub ? "sub-frac-ctx" : "add-frac-ctx", a: n1, b: d1, c: n2, d: d2 });
}, ["Fractions with different denominators need a common denominator first.", "Rewrite both fractions with the least common denominator, then combine the numerators."]);
E("u1-pk-money-decimals", 1, ["6.2"], 1, "gen", function () {
  var items = [["notebook", "pen", "snack bar"], ["juice box", "muffin", "apple"], ["poster", "marker set", "sticker pack"], ["bus pass top-up", "coffee", "sandwich"]];
  var set = pick(items);
  if (Math.random() < 0.5) {
    var p1 = ri(125, 2499), p2 = ri(125, 2499), p3 = ri(99, 1999);
    var tot = (p1 + p2 + p3) / 100;
    var promptT = "Sam buys a " + set[0] + " for $" + (p1 / 100).toFixed(2) + ", a " + set[1] + " for $" + (p2 / 100).toFixed(2) + ", and a " + set[2] + " for $" + (p3 / 100).toFixed(2) + ". What is the total cost, in dollars?";
    var solT = "Add the three prices: \\[ \\begin{aligned} " + (p1 / 100).toFixed(2) + " + " + (p2 / 100).toFixed(2) + " + " + (p3 / 100).toFixed(2) + " &= " + tot.toFixed(2) + " \\end{aligned} \\] So the total cost is <b>$" + tot.toFixed(2) + "</b>.";
    return numq(promptT, u1round(tot, 2), 0.005, solT, { mode: "money-total", p1: p1, p2: p2, p3: p3 });
  }
  var bill = pick([20, 50, 100]);
  var cost = ri(350, bill * 100 - 250);
  var change = (bill * 100 - cost) / 100;
  var promptC = "A school hoodie costs $" + (cost / 100).toFixed(2) + ". Priya pays with a $" + bill + " bill. How much change does she get, in dollars?";
  var solC = "Subtract the cost from the amount paid: \\[ \\begin{aligned} " + bill.toFixed(2) + " - " + (cost / 100).toFixed(2) + " &= " + change.toFixed(2) + " \\end{aligned} \\] So the change is <b>$" + change.toFixed(2) + "</b>.";
  return numq(promptC, u1round(change, 2), 0.005, solC, { mode: "money-change", bill: bill, cost: cost });
}, ["Line up the decimal points before you add or subtract money amounts.", "Work in dollars and cents, keeping two decimal places for cents."]);
E("u1-pk-ratio-problem", 1, ["6.1"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var pairs = [[2, 3], [3, 5], [2, 5], [3, 4], [4, 7], [5, 3]];
    var pr = pick(pairs), a = pr[0], b = pr[1], s = ri(2, 9), given = a * s, ans = b * s;
    var ctxs = [
      "Paint is mixed in the ratio " + a + ":" + b + " of blue paint to white paint. A batch uses " + given + " L of blue paint. How many litres of white paint does the batch use?",
      "A smoothie recipe uses berries and yogurt in the ratio " + a + ":" + b + ". A large batch uses " + given + " cups of berries. How many cups of yogurt does the large batch use?",
      "Trail mix has peanuts and raisins in the ratio " + a + ":" + b + ". A bag is made with " + given + " g of peanuts. How many grams of raisins are in the bag?"
    ];
    var prompt = pick(ctxs);
    var sol = "Each ratio part stands for the same scale amount: \\[ \\begin{aligned} \\text{scale} &= " + given + " \\div " + a + " = " + s + " \\\\ \\text{second amount} &= " + b + " \\times " + s + " = " + ans + " \\end{aligned} \\] So the second amount is <b>" + ans + "</b>.";
    return numq(prompt, ans, 0.01, sol, { mode: "ratio-scale",shape:"scale a ratio", a: a, b: b });
  }
  var pairs2 = [[3, 2], [5, 3], [4, 3], [7, 5], [3, 5], [5, 2]];
  var pr2 = pick(pairs2), a2 = pr2[0], b2 = pr2[1], s2 = ri(2, 8), tot = (a2 + b2) * s2, ans2 = a2 * s2;
  var ctxs2 = [
    "Two cousins share " + tot + " stickers in the ratio " + a2 + ":" + b2 + ", with the older cousin getting the first share. How many stickers does the older cousin get?",
    "A " + tot + " cm ribbon is cut into two pieces in the ratio " + a2 + ":" + b2 + ". How long is the first piece, in centimetres?",
    "A class fund of $" + tot + " is split between a field trip and supplies in the ratio " + a2 + ":" + b2 + ", with the field trip getting the first share. How many dollars go to the field trip?"
  ];
  var prompt2 = pick(ctxs2);
  var sol2 = "Add the ratio parts to find the value of one part, then take the first share: \\[ \\begin{aligned} \\text{one part} &= " + tot + " \\div " + (a2 + b2) + " = " + s2 + " \\\\ \\text{first share} &= " + a2 + " \\times " + s2 + " = " + ans2 + " \\end{aligned} \\] So the first share is <b>" + ans2 + "</b>.";
  return numq(prompt2, ans2, 0.01, sol2, { mode: "ratio-share",shape:"share in a ratio", a: a2, b: b2 });
}, ["Work out the value of one ratio part first; every part in the ratio has that same value.", "First find the scale or the value of one part from the amount you are given."]);
E("u1-pk-unit-rate-cost", 1, ["6.1"], 2, "gen", function(){
  var goods=[["muffins","muffin"],["juice boxes","juice box"],["granola bars","granola bar"],["yogurt cups","yogurt cup"],["bagels","bagel"]];
  var g=pick(goods);
  var q1=pick([4,5,8,10,20,25]);
  var unit=pick([0.75,1.25,1.5,1.75,2.25,2.5,3.25,3.5,4.75]);
  var C=u5r2(q1*unit);
  var q2=ri(3,30); if(q2===q1) q2=q1+3;
  var ans=u5r2(unit*q2);
  return numq("A pack of "+q1+" "+g[0]+" costs $"+fmtF(C,2)+". At this rate, what is the cost of "+q2+" "+g[0]+", in dollars?", ans, 0.01,
    "Find the cost of one "+g[1]+" first: \\[ \\begin{aligned} \\text{unit rate} &= "+fmtF(C,2)+" \\div "+q1+" \\\\ &= "+fmtF(unit,2)+" \\text{ dollars per "+g[1]+"} \\end{aligned} \\] Then multiply by the new quantity: \\("+fmtF(unit,2)+" \\times "+q2+" = "+fmtF(ans,2)+"\\). The answer is <b>$"+fmtF(ans,2)+"</b>.",
    {mode:"unit-rate-cost", q1:q1, q2:q2});
}, ["The cost per single item is the bridge between the two quantities.", "Divide the pack cost by the pack size to get the unit rate, then multiply by the new quantity."]);
E("u1-pk-estimate-count", 1, ["5.12"], 1, "gen", function(){
  var cfgs=[
    {size:30, unit:"cm", stem:function(n){return "A floor tile is 30 cm wide. The floor of a classroom is about "+n+" tiles wide. Which is the best estimate of the width of the floor?";}},
    {size:4, unit:"m", stem:function(n){return "A parked car is about 4 m long. A row of "+n+" cars is parked end to end with no gaps. Which is the best estimate of the length of the row?";}},
    {size:25, unit:"cm", stem:function(n){return "A brick is about 25 cm long. A garden edge is about "+n+" bricks long. Which is the best estimate of the length of the garden edge?";}},
    {size:75, unit:"cm", stem:function(n){return "One of Sam's strides is about 75 cm. Sam takes "+n+" strides across the gym. Which is the best estimate of the distance across the gym?";}}
  ];
  var c=pick(cfgs); var n=ri(6,16); var ans=c.size*n;
  return mcq(c.stem(n), ans+" "+c.unit, [n+" "+c.unit, c.size+" "+c.unit, (c.size+n)+" "+c.unit],
    "Estimate by multiplying the count by the size of one: \\[ "+c.size+" \\times "+n+" = "+ans+" \\] The best estimate is <b>"+ans+" "+c.unit+"</b>.",
    {mode:"estimate-count", n:n});
}, ["Think of the known size repeated the given number of times.", "Multiply the size of one by how many of them fit."]);;
E("u1-pk-estimate-reasonable", 1, ["5.12"], 1, "gen", function(){
  var cfgs=[
    {thing:"the length of a school bus", ans:12, unit:"m", why:"A school bus is longer than a car but far shorter than a football field."},
    {thing:"the height of a classroom door", ans:2, unit:"m", why:"A door is a little taller than most adults."},
    {thing:"the length of a new pencil", ans:18, unit:"cm", why:"A pencil is shorter than a 30 cm ruler."},
    {thing:"the height of a two-storey house", ans:7, unit:"m", why:"Each storey is about 3 m, and the roof adds a little more."},
    {thing:"the length of a paperback book", ans:25, unit:"cm", why:"A paperback is a bit shorter than a 30 cm ruler."},
    {thing:"the width of a soccer field", ans:60, unit:"m", why:"A soccer field is about 100 m long and a little over half as wide."}
  ];
  var c=pick(cfgs);
  var opts=[c.ans/10, c.ans*10, c.ans*100].map(function(v){return fmt(v)+" "+c.unit;});
  return mcq("Which is the most reasonable estimate of "+c.thing+"?", fmt(c.ans)+" "+c.unit, opts,
    c.why+" The reasonable estimate is <b>"+fmt(c.ans)+" "+c.unit+"</b>; the other choices are ten or a hundred times too large or too small.",
    {mode:"estimate-reasonable"});
}, ["Compare the choices with a familiar object of about that size.", "Rule out any choice that is ten or a hundred times too big or too small."]);;

/* ---------- 5.9 + 5.3: judge the bag claim for a composite planter (L3, Route 2 Sketch 1) ---------- */
// Route 2 build, December 2, 2026. Sketch 1 from the extension plan,
// approved by Jason December 2, 2026 with the diagram condition: the
// figure (u1figPlanter in bank-helpers.js) shows the trough as part
// of the planter, with the edge, radius and length labelled. Deals
// keep the bag quotient strictly between integers (fractional part
// between 0.2 and 0.8, so no near-integer ambiguity); the claim is
// one bag low in flawed deals and exact in a control share.
// LEVELBASIS: u1-planter-claim=computing a composite volume is taught; judging a purchase claim against both the capacity total and the whole-bag rounding the situation forces is not
E("u1-planter-claim",1,["5.9","5.3"],3,"gen",function(){
  var combos=[];
  [30,40,50,60].forEach(function(a){
    var V=a*a*a+0.5*Math.PI*(a/2)*(a/2)*a;
    [10000,15000,20000,25000,30000,40000,50000].forEach(function(B){
      var q=V/B,f=q-Math.floor(q);
      if(Math.floor(q)>=1&&f>=0.2&&f<=0.8)combos.push({a:a,B:B,V:V,q:q});
    });
  });
  var c=pick(combos),a=c.a,r=a/2,B=c.B;
  var need=Math.ceil(c.q),flawed=ri(1,3)!==1,claim=flawed?need-1:need;
  var cubeV=a*a*a,tc=Math.round(0.5*Math.PI*r*r*a),Vt=Math.round(c.V);
  var prompt="A planter is made from a cube with edge length "+a+" cm, with a half-cylinder trough on top. The trough has radius "+r+" cm and length "+a+" cm, and it is part of the planter, so it also gets filled. Soil is sold in bags of "+fmt(B)+" cubic centimetres. A gardener claims that "+claim+" bags of soil are enough to fill the planter. Is the claim correct? If it is not, state how many bags are needed. (4 marks)";
  var sol="Find the volume of the planter in two parts. The cube: \\[ \\begin{aligned} V_{\\text{cube}} &= "+a+"^3 \\\\ &= "+fmt(cubeV)+" \\end{aligned} \\] The trough is half a cylinder with radius "+r+" cm and length "+a+" cm: \\[ \\begin{aligned} V_{\\text{trough}} &= \\frac{1}{2}\\pi r^2 L = \\frac{1}{2}\\pi("+r+")^2("+a+") \\\\ &\\approx "+fmt(tc)+" \\end{aligned} \\] So the planter holds about \\("+fmt(cubeV)+" + "+fmt(tc)+" = "+fmt(Vt)+"\\) cubic centimetres. The number of bags is \\[ \\frac{"+fmt(Vt)+"}{"+fmt(B)+"} \\approx "+fmt(c.q,2)+" \\] ";
  sol+=flawed
    ? claim+" bags hold only \\("+fmt(claim*B)+"\\) cubic centimetres, which is less than the planter holds, and a part bag cannot be bought, so the count must round up. So the claim is wrong: <b>"+need+" bags are needed</b>."
    : "so "+need+" bags are needed, and "+claim+" bags hold \\("+fmt(claim*B)+"\\) cubic centimetres, which covers the planter. So the claim is correct: <b>"+need+" bags are needed</b>.";
  var answers=flawed
    ? [""+need,need+" bags","no, "+need,"no, "+need+" bags","the claim is wrong, "+need+" bags","wrong, "+need+" bags"]
    : [""+need,need+" bags","yes","yes, "+need+" bags","the claim is correct","correct, "+need+" bags"];
  var q=textq(prompt,answers,sol,{a:a,bag:B,need:need,claim:claim,flawed:flawed});
  q.figure=u1figPlanter(a+" cm",r+" cm",a+" cm");
  return q;
});

/* ---------- 5.5: two boys, one step (L3, Route 2 Sketch 2) ---------- */
// Route 2 build, December 2, 2026. Sketch 2 from the extension plan,
// revised at Jason's direction and approved by him December 2, 2026.
// One boy's pair compensates (different radii and different heights
// with equal r^2 h products), so his shortcut answer is numerically
// right although the one-third relationship does not apply to his
// pair; the other boy's pair does not compensate and his answer is
// wrong. Deals rotate the names and which boy compensates, and the
// failing cone lands above or below the shortcut answer (in one
// family it equals the boy's whole cylinder, as in the sample).
// LEVELBASIS: u1-cone-shortcut=the one-third relationship for a cone and a cylinder with the same base and height is taught; judging a carried use of it, including a case where it lands on the right number for the wrong reason, is not
E("u1-cone-shortcut",1,["5.5"],3,"gen",function(){
  var comp=[[3,8,6,2],[6,2,3,8],[2,9,6,1],[6,1,2,9],[2,18,6,2],[6,2,2,18],[4,9,6,4],[6,4,4,9],[4,3,2,12],[2,12,4,3],[2,36,6,4],[6,4,2,36]];
  var fail=[[2,9,6,3],[3,4,6,2],[2,6,4,3],[3,8,6,3],[6,3,3,4],[4,3,2,6],[6,2,3,2],[3,6,2,9],[4,6,6,6],[5,3,3,5]];
  var cc=pick(comp),fc=null,tries=0;
  do{ fc=pick(fail); tries++; }while(tries<60&&((fc[0]===cc[0]&&fc[1]===cc[1])||(fc[2]===cc[2]&&fc[3]===cc[3])));
  var namePairs=[["Gehr","Juri"],["Liam","Noah"],["Owen","Eli"],["Amos","Silas"],["Felix","Hugo"],["Mateo","Lucas"],["Ravi","Arjun"],["Tomas","Petr"]];
  var names=pick(namePairs),flip=ri(0,1)===1;
  function boy(name,cfg){var r=cfg[0],h=cfg[1],R=cfg[2],H=cfg[3];
    return {name:name,r:r,h:h,R:R,H:H,cylProd:r*r*h,coneProd:R*R*H,short:(r*r*h)/3,coneVol:(R*R*H)/3};}
  var boyA=boy(names[0],flip?fc:cc),boyB=boy(names[1],flip?cc:fc);
  var compBoy=flip?boyB:boyA,failBoy=flip?boyA:boyB;
  function pairText(b){return b.name+"'s pair: the cylinder has radius "+b.r+" units and height "+b.h+" units, and the cone has radius "+b.R+" units and height "+b.H+" units. "+b.name+"'s answer for his cone is "+b.short+"\\pi cubic units.";}
  var prompt=names[0]+" and "+names[1]+" are each given a cylinder and a cone. Each boy correctly works out the volume of his cylinder, then writes: \"A cone is 1/3 the volume of a cylinder, so the volume of my cone is 1/3 of the volume of my cylinder.\" "+pairText(boyA)+" "+pairText(boyB)+" One boy's answer for his cone is correct and the other's is not, even though both boys used the same step. Explain why the step gave the correct volume for one boy and failed for the other. Give the correct volume of the other boy's cone as part of your answer. (4 marks)";
  var sol="Work out each cone from its own dimensions. "+compBoy.name+"'s cone: \\[ V = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi("+compBoy.R+")^2("+compBoy.H+") = "+compBoy.coneVol+"\\pi \\] which matches his answer. "+failBoy.name+"'s cone: \\[ V = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi("+failBoy.R+")^2("+failBoy.H+") = "+failBoy.coneVol+"\\pi \\] which is not his answer of "+failBoy.short+"\\pi. The one-third relationship holds only for a cone and a cylinder with the same base and the same height. Neither pair has the same base and height: "+compBoy.name+"'s radii are "+compBoy.r+" and "+compBoy.R+" and his heights are "+compBoy.h+" and "+compBoy.H+", and "+failBoy.name+"'s radii are "+failBoy.r+" and "+failBoy.R+" with heights "+failBoy.h+" and "+failBoy.H+", so the step is not justified for either pair. It still gave "+compBoy.name+" the right number because his cone's \\(R^2 H = "+compBoy.R+"^2 \\times "+compBoy.H+" = "+compBoy.coneProd+"\\) equals his cylinder's \\(r^2 h = "+compBoy.r+"^2 \\times "+compBoy.h+" = "+compBoy.cylProd+"\\): the cone is wider but shorter in exactly the proportion that makes up the difference. For "+failBoy.name+" there is no such make-up: his cone's \\(R^2 H = "+failBoy.coneProd+"\\) against his cylinder's \\(r^2 h = "+failBoy.cylProd+"\\). So "+compBoy.name+"'s answer is right by a coincidence of the dimensions, and the correct volume of "+failBoy.name+"'s cone is <b>"+failBoy.coneVol+"\\pi cubic units</b>.";
  var answers=[failBoy.coneVol+"π",failBoy.coneVol+" pi",failBoy.coneVol+"π cubic units",failBoy.coneVol+" pi cubic units"];
  return textq(prompt,answers,sol,{compName:compBoy.name,failName:failBoy.name,
    comp:{r:compBoy.r,h:compBoy.h,R:compBoy.R,H:compBoy.H},fail:{r:failBoy.r,h:failBoy.h,R:failBoy.R,H:failBoy.H}});
});

/* PK tranche metadata pass for Unit 1. The tranche's own entries are flagged here.  */
var PKT_U1_FOR=["5.1","5.2","5.3","5.4","5.5","5.6","5.7","5.8","5.9","5.10","5.11","5.12","5.13","5.14","5.15","6.1","6.2","6.3","6.4"];
var PKT_U1={
 "u1-pk-sa-problem":{src:"math-9:9.3",group:"measurement"},
 "u1-pk-sa-rect-prism":{src:"math-8:9.4",group:"measurement"},
 "u1-pk-sa-tri-prism":{src:"math-8:9.4",group:"measurement"},
 "u1-pk-sa-cylinder":{src:"math-8:9.6",group:"measurement"},
 "u1-pk-sa-from-net":{src:"math-8:9.3",group:"measurement"},
 "u1-pk-sa-composite":{src:"math-9:9.2",group:"measurement"},
 "u1-pk-overlap":{src:"math-9:9.1",group:"measurement"},
 "u1-pk-vol-rect-prism":{src:"math-8:9.11",group:"measurement"},
 "u1-pk-vol-tri-prism":{src:"math-8:9.7,9.11",group:"measurement"},
 "u1-pk-vol-cylinder":{src:"math-8:9.9",group:"measurement"},
 "u1-pk-area-circle":{src:"math-7:9.9,9.3",group:"area"},
 "u1-pk-circumference":{src:"math-7:9.10,9.8",group:"area"},
 "u1-pk-pythag-model":{src:"math-8:9.1",group:"pythagoras"},
 "u1-pk-frac-context":{src:"math-9:6.1",group:"fraction-operations"},
 "u1-pk-money-decimals":{src:"math-9:6.1",group:"fraction-operations"},
 "u1-pk-ratio-problem":{src:"math-8:6.28",group:"rate"},
 "u1-pk-unit-rate-cost":{src:"math-8:6.29",group:"unit-rate"},
 "u1-pk-estimate-count":{src:"authored:estimating-a-linear-measure, placement unevidenced",group:"estimation"},
 "u1-pk-estimate-reasonable":{src:"authored:estimating-a-linear-measure, placement unevidenced",group:"estimation"}
};
BANK.forEach(function(e){var t=PKT_U1[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=PKT_U1_FOR.slice();e.pkGroup=t.group;}});
