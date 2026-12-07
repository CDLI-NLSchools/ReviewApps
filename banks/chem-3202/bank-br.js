// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: br-b1-molar-mass=2
// CRMARKS: br-b3-mole-ratio=2
// CRMARKS: br-b4-solubility=2
// CRMARKS: br-b4-equilibrium-basics=2
// CRMARKS: u2-61-properties=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: br-b1-molar-mass=a
// BIMODAL: br-b3-mole-ratio=a
// BIMODAL: br-b4-solubility=a
// BIMODAL: br-b4-equilibrium-basics=b
// BIMODAL: u2-61-properties=a
/* Chemistry 3202: prior-learning bridging bank (Unit 5 slot).
   Source course: Chemistry 2202 (mole concept, concentration, stoichiometry,
   solubility and equilibrium foundations). Codes B.1 to B.4. NOT counted
   toward Chemistry 3202 coverage and carries no CR marks. These entries
   reuse the helpers defined in bank-u1.js (shared scope).
   December 2, 2026 (alignment audit finding C40, Jason's ruling):
   code B.5 (Science 1206 review: properties of acids and bases) was
   registered for u2-61-properties, which moved here from bank-u2.js;
   it assesses Science 1206 SC10.8.4, not Chemistry 3202's 6.1, and
   it keeps the pkFlag it carried in bank-u2.js (applied at the foot
   of this file, since this file assembles last). */

E("br-b1-molar-mass",5,["B.1"],1,"gen",function(){
  var cs=[
    {f:"NaCl",M:58.44,ans:"58.44 g/mol",w:["35.45 g/mol","22.99 g/mol","81.44 g/mol"]},
    {f:"CaCl\u2082",M:110.98,ans:"110.98 g/mol",w:["75.53 g/mol","145.98 g/mol","95.21 g/mol"]},
    {f:"Na\u2082CO\u2083",M:105.99,ans:"105.99 g/mol",w:["82.99 g/mol","61.02 g/mol","124.00 g/mol"]},
    {f:"CuSO\u2084",M:159.61,ans:"159.61 g/mol",w:["95.61 g/mol","127.55 g/mol","191.67 g/mol"]},
    {f:"NH\u2084NO\u2083",M:80.05,ans:"80.05 g/mol",w:["62.05 g/mol","43.03 g/mol","98.06 g/mol"]},
    {f:"Ca(OH)\u2082",M:74.10,ans:"74.10 g/mol",w:["57.09 g/mol","56.11 g/mol","90.09 g/mol"]},
    {f:"KNO\u2083",M:101.10,ans:"101.10 g/mol",w:["85.10 g/mol","69.10 g/mol","117.11 g/mol"]},
    {f:"MgSO\u2084",M:120.37,ans:"120.37 g/mol",w:["88.37 g/mol","104.37 g/mol","72.38 g/mol"]},
    {f:"Fe\u2082O\u2083",M:159.70,ans:"159.70 g/mol",w:["71.85 g/mol","87.84 g/mol","103.85 g/mol"]}
  ];
  var c=pick(cs);
  var n=ri(2,9);
  var amt=pick([0.500,1.00,2.00,2.50]);
  var temp=pick([15,20,25,30,35]);
  return mcq("A student is preparing "+gF(amt)+" mol of a compound for a Chemistry 3202 lab at "+temp+" \u00B0C and checks the molar mass first. Using the atomic masses in the Reference Information, the molar mass of "+c.f+" is",
    c.ans,c.w,
    "Add the atomic masses for every atom in the formula, counting subscripts. For "+c.f+" the total is <b>"+c.ans+"</b>. (Bridge practice x"+n+": the mole scale underlies every calculation in kinetics, equilibrium and electrolysis.)",{amt:amt,temp:temp});
});

E("br-b1-mass-moles",5,["B.1"],2,"gen",function(){
  var cs=[
    {f:"NaCl",M:58.44},{f:"CaCl\u2082",M:110.98},{f:"Na\u2082CO\u2083",M:105.99},{f:"KNO\u2083",M:101.10},{f:"CuSO\u2084",M:159.61},{f:"glucose (C\u2086H\u2081\u2082O\u2086)",M:180.18}
  ];
  var c=pick(cs);
  var mass=pick([5.85,11.7,23.4,29.2,10.6,21.2,31.8,15.9,31.9,9.01,18.0,36.0]);
  var n=sfR(mass/c.M,4);
  var ans=sfR(n,3);
  return numq("Calculate the amount of substance in "+gF(mass)+" g of "+c.f+" (molar mass "+gF(c.M)+" g/mol). Give your answer in mol.",
    ans,Math.max(0.02*ans,0.002),
    "n = m / M = "+gF(mass)+" g / "+gF(c.M)+" g/mol = "+iF(n)+" mol. The amount is <b>"+F3(ans)+" mol</b>.",{});
});

E("br-b2-concentration",5,["B.2"],2,"gen",function(){
  var n=pick([0.100,0.200,0.250,0.400,0.500,0.750,1.00]);
  var VL=pick([0.250,0.500,1.00,2.00]);
  var solute=pick(["sodium chloride","potassium nitrate","sodium hydroxide","glucose"]);
  var c0=sfR(n/VL,4);
  var ans=sfR(c0,3);
  return numq("A student dissolves "+gF(n)+" mol of "+solute+" and makes the solution up to "+gF(VL)+" L in a volumetric flask. Calculate the molar concentration of the solution. Give your answer in mol/L.",
    ans,Math.max(0.02*ans,0.002),
    "c = n / V = "+gF(n)+" mol / "+gF(VL)+" L = "+iF(c0)+" mol/L. The concentration is <b>"+F3(ans)+" mol/L</b>.",{solute:solute});
});

E("br-b2-dilution",5,["B.2"],2,"gen",function(){
  var c1=pick([1.00,2.00,4.00,6.00]),v1=pick([10.0,25.0,50.0]),v2=pick([100.0,250.0,500.0]);
  var stock=pick(["hydrochloric acid","sodium hydroxide","sulfuric acid","acetic acid"]);
  var c2=sfR(c1*v1/v2,4);
  var leastSf=Math.min(sfStr(gF(c1)),sfStr(gF(v1)),sfStr(gR(v2))),ans=sfR(c2,leastSf);
  return numq("A student pipettes "+gF(v1)+" mL of a "+gF(c1)+" mol/L stock solution of "+stock+" and dilutes it to a final volume of "+gR(v2)+" mL. Calculate the concentration of the diluted solution. Give your answer in mol/L.",
    ans,Math.max(0.02*ans,0.002,sfTol(ans,leastSf)),
    "Dilution keeps the moles of solute the same: c\u2081V\u2081 = c\u2082V\u2082, so c\u2082 = ("+gF(c1)+" \u00D7 "+gF(v1)+") / "+gR(v2)+" = "+sfF(c2,leastSf+1)+" mol/L. The diluted concentration is <b>"+sfK(c2,leastSf)+" mol/L</b>.",{});
});

var RXCASES=[
    {eq:"2 H\u2082(g) + O\u2082(g) \u2192 2 H\u2082O(l)",ask:"moles of water produced from 4.00 mol of hydrogen",ans:"4.00 mol",w:["2.00 mol","8.00 mol","1.00 mol"]},
    {eq:"N\u2082(g) + 3 H\u2082(g) \u2192 2 NH\u2083(g)",ask:"moles of hydrogen needed to produce 6.00 mol of ammonia",ans:"9.00 mol",w:["4.00 mol","2.00 mol","18.0 mol"]},
    {eq:"CH\u2084(g) + 2 O\u2082(g) \u2192 CO\u2082(g) + 2 H\u2082O(l)",ask:"moles of oxygen needed to burn 3.00 mol of methane completely",ans:"6.00 mol",w:["3.00 mol","1.50 mol","12.0 mol"]},
    {eq:"2 KClO\u2083(s) \u2192 2 KCl(s) + 3 O\u2082(g)",ask:"moles of oxygen produced from 4.00 mol of potassium chlorate",ans:"6.00 mol",w:["4.00 mol","2.67 mol","12.0 mol"]},
    {eq:"CaCO\u2083(s) + 2 HCl(aq) \u2192 CaCl\u2082(aq) + H\u2082O(l) + CO\u2082(g)",ask:"moles of HCl needed to react with 5.00 mol of calcium carbonate",ans:"10.0 mol",w:["5.00 mol","2.50 mol","20.0 mol"]}
];
E("br-b3-mole-ratio",5,["B.3"],2,"var",varset(RXCASES.map(function(r){
  return function(){
    var temp=pick([20,25,30]);
    return mcq("In a laboratory at "+temp+" \u00B0C, the reaction "+r.eq+" is carried out. Find the "+r.ask+":",
      r.ans,r.w,
      "Use the coefficient ratio from the balanced equation: convert the given amount with the mole ratio of the two substances involved. The answer is <b>"+r.ans+"</b>.",{temp:temp});
  };
})));

E("br-b3-percent-yield",5,["B.3"],2,"gen",function(){
  var actual=pick([12.5,24.0,31.5,42.0,55.5,68.0,73.5,84.0]);
  var pct=pick([75.0,80.0,85.0,90.0,95.0]);
  var synth=pick(["an aspirin synthesis","a biodiesel preparation","an esterification reaction","a soap-making reaction","a recrystallization prep"]);
  var theoretical=sfR(actual/(pct/100),4);
  var truePct=sfR(actual/theoretical*100,3);
  return numq("In "+synth+", the theoretical yield is "+gF(theoretical)+" g of product, but the student isolates only "+gF(actual)+" g. Calculate the percent yield. Give your answer in %.",
    truePct,1.0,
    "Percent yield = (actual / theoretical) \u00D7 100% = ("+gF(actual)+" / "+gF(theoretical)+") \u00D7 100% = "+sfF(truePct,3)+"%. The percent yield is <b>"+sfF(truePct,3)+"%</b>.",{});
});

var SOLCASES=[
    {q:"Which ionic compound is insoluble in water?",a:"Silver chloride, AgCl",w:["Sodium chloride, NaCl","Potassium nitrate, KNO\u2083","Ammonium sulfate, (NH\u2084)\u2082SO\u2084"]},
    {q:"Which ionic compound is soluble in water?",a:"Copper(II) sulfate, CuSO\u2084",w:["Barium sulfate, BaSO\u2084","Lead(II) chloride, PbCl\u2082","Calcium carbonate, CaCO\u2083"]},
    {q:"According to the solubility rules, all compounds containing the nitrate ion are",a:"Soluble in water",w:["Insoluble in water","Soluble only when heated","Formed only as precipitates"]},
    {q:"Mixing solutions of silver nitrate and sodium chloride produces a precipitate because",a:"Silver chloride is insoluble, so Ag\u207A and Cl\u207B leave the solution as a solid",w:["Silver nitrate is insoluble in water","Sodium nitrate is insoluble and forms the solid","The temperature of the mixture drops to freezing"]}
];
E("br-b4-solubility",5,["B.4"],1,"var",varset(SOLCASES.map(function(v){
  return function(){
    return mcq(v.q,v.a,v.w,"<b>"+v.a+"</b>. Solubility rules from Chemistry 2202 decide which ions stay in solution and which precipitate, the same judgement used when judging ionic equilibria.",{});
  };
})));

E("br-b4-equilibrium-basics",5,["B.4"],1,"var",varset([
  function(){
    return mcq("A saturated solution of a slightly soluble salt in a sealed flask is at equilibrium. This means",
      "The rate of dissolving equals the rate of crystallization, so concentrations stay constant even though both processes continue",
      ["All dissolving and crystallizing have stopped completely",
       "All of the salt has dissolved",
       "The solution can hold no more water"],
      "Equilibrium is dynamic: forward and reverse processes continue at equal rates, so the observable properties stay constant. This is the foundation for every equilibrium in Unit 1.",{});
  },
  function(){
    return mcq("Which change increases the amount of dissolved oxygen in a lake at equilibrium with the air?",
      "Cooling the water, because gases are more soluble at lower temperature",
      ["Warming the water, because the particles move faster",
       "Stirring the surface violently",
       "Removing the plants from the lake"],
      "Gas solubility falls as temperature rises (one reason warm discharge water stresses fish). Cooling shifts the dissolving equilibrium toward more dissolved gas.",{});
  },
  function(){
    return mcq("More solid salt is added to a saturated salt solution that already has undissolved solid sitting at the bottom. At equilibrium, the concentration of the solution",
      "Stays the same: the added solid simply joins the undissolved solid, because the solution is already saturated",
      ["Increases, because there is more salt present in total",
       "Decreases, because the extra solid absorbs dissolved salt",
       "Doubles, because twice as much salt was used"],
      "Saturation is the equilibrium point for that temperature: the dissolved concentration is fixed. Extra solid cannot push more into solution; it settles as more undissolved solid while dissolving and crystallizing continue at equal rates.",{});
  }
]));

/* ---------- B.5 Science 1206 review: properties of acids and bases ---------- */

/* Moved here from bank-u2.js on December 2, 2026 (alignment audit
   finding C40, Jason's ruling). The entry assesses Science 1206
   SC10.8.4 (operational properties of acids and bases), not
   Chemistry 3202's 6.1, so it now carries the prior-knowledge code
   B.5 in this unit; the entry id is unchanged. */
E("u2-61-properties",5,["B.5"],1,"var",varset([
  function(){
    return mcq("Which set of properties belongs to aqueous solutions of acids?",
      "Sour taste, turn blue litmus red, react with active metals to produce hydrogen gas",
      ["Slippery feel, turn red litmus blue, taste bitter",
       "Sour taste, turn red litmus blue, feel slippery",
       "No reaction with metals, turn blue litmus red, feel slippery"],
      "Acids taste sour, turn blue litmus red, and react with active metals to release hydrogen gas. The slippery feel and bitter taste belong to bases. <b>Sour taste, blue litmus turns red, hydrogen gas with active metals</b>.",{});
  },
  function(){
    return mcq("Which set of properties belongs to aqueous solutions of bases?",
      "Bitter taste, slippery feel, turn red litmus blue",
      ["Sour taste, slippery feel, turn blue litmus red",
       "Bitter taste, turn red litmus blue, react with metals to produce hydrogen",
       "Slippery feel, sour taste, no effect on litmus"],
      "Bases taste bitter, feel slippery, and turn red litmus blue. The sour taste and the hydrogen gas reaction belong to acids. <b>Bitter taste, slippery feel, red litmus turns blue</b>.",{});
  },
  function(){
    return mcq("A drop of an unknown solution turns blue litmus red but does not feel slippery. The solution is most likely",
      "An acid",
      ["A base","A neutral salt solution","Pure water"],
      "Blue litmus turning red is the acid test, and acids do not feel slippery (that is a base property). The solution is an acid.",{});
  }
]));

/* Prior knowledge flag for the B.5 entry above: set here, in the
   file that assembles last, the way the flag was set at the foot of
   the entry's old home in bank-u2.js (November 13, 2026 mechanism).
   Flagged entries stay in practice pools by default and leave them
   only when a teacher turns prior knowledge off in Advanced tools. */
BANK.forEach(function(e){if(["u2-61-properties"].indexOf(e.id)>=0)e.pkFlag=true;});
