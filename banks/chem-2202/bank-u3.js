// CRMARKS: u3-76-cr-family-identify=2
// Chemistry 2202 Review, Unit 3: Organic Chemistry. Fragment file: E(...) registrations only.
// Tranche 7 (Nov 2026): condensed structure figures (condensedStructureSVG and
// condensedPairSVG in bank-helpers.js) attach to entries whose stem already
// prints the structure. Attach-only; no stem, answer, or solution changes.
// CRMARKS: u3-73-formula-from-name=2
// CRMARKS: u3-73-name-hard=2
// CRMARKS: u3-73-formula-branch=3
// CRMARKS: u3-74-isomer-count=2
// CRMARKS: u3-74-shared-formula=2
// CRMARKS: u3-75-aromatic-formula=3
// CRMARKS: u3-76-deriv-formula=2
// CRMARKS: u3-76-formula-from-structure=2
// CRMARKS: u3-77-combustion-coeff=3
// CRMARKS: u3-77-two-alkenes=4
// CRMARKS: u3-77-ester-from-name=4
// CRMARKS: u3-78-monomer-name=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-71-carbon-bonds=2
// CRMARKS: u3-71-catenation=2
// CRMARKS: u3-71-bond-types=2
// CRMARKS: u3-71-why-many-var=3
// CRMARKS: u3-72-family-from-structure=2
// CRMARKS: u3-72-family-from-name=2
// CRMARKS: u3-72-family-from-group=2
// CRMARKS: u3-72-classify-pair=3
// CRMARKS: u3-72-saturation=2
// CRMARKS: u3-72-formula-family=2
// CRMARKS: u3-73-name-alkane=2
// CRMARKS: u3-73-name-unsaturated=2
// CRMARKS: u3-74-def=2
// CRMARKS: u3-74-which-pair=2
// CRMARKS: u3-74-evaluate-claim=3
// CRMARKS: u3-75-benzene-basics=2
// CRMARKS: u3-75-name-derivative=2
// CRMARKS: u3-75-aromatic-or-aliphatic=2
// CRMARKS: u3-75-benzene-compare=3
// CRMARKS: u3-76-group-id=2
// CRMARKS: u3-76-name-derivative=2
// CRMARKS: u3-76-ester-naming=2
// CRMARKS: u3-77-combustion-equation=2
// CRMARKS: u3-77-addition-product=2
// CRMARKS: u3-77-esterification=2
// CRMARKS: u3-77-cracking=3
// CRMARKS: u3-77-reaction-analysis=3
// CRMARKS: u3-78-add-or-cond=2
// CRMARKS: u3-78-polymer-from-monomer=2
// CRMARKS: u3-78-natural-or-synthetic=2
// CRMARKS: u3-78-polymer-uses-var=2
// CRMARKS: u3-73-mc-name-unsaturated-branch=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-71-carbon-bonds=a
// BIMODAL: u3-71-catenation=a
// BIMODAL: u3-71-bond-types=a
// BIMODAL: u3-71-why-many-var=b
// BIMODAL: u3-72-family-from-structure=a
// BIMODAL: u3-72-family-from-name=a
// BIMODAL: u3-72-family-from-group=a
// BIMODAL: u3-72-classify-pair=a
// BIMODAL: u3-72-saturation=a
// BIMODAL: u3-72-formula-family=a
// BIMODAL: u3-73-name-alkane=a
// BIMODAL: u3-73-name-unsaturated=a
// BIMODAL: u3-74-def=a
// BIMODAL: u3-74-which-pair=a
// BIMODAL: u3-74-evaluate-claim=b
// BIMODAL: u3-75-benzene-basics=a
// BIMODAL: u3-75-name-derivative=a
// BIMODAL: u3-75-aromatic-or-aliphatic=a
// BIMODAL: u3-75-benzene-compare=a
// BIMODAL: u3-76-group-id=a
// BIMODAL: u3-76-name-derivative=a
// BIMODAL: u3-76-ester-naming=a
// BIMODAL: u3-77-combustion-equation=a
// BIMODAL: u3-77-combustion-coeff=a
// BIMODAL: u3-77-addition-product=a
// BIMODAL: u3-77-esterification=a
// BIMODAL: u3-77-cracking=a
// BIMODAL: u3-77-reaction-analysis=a
// BIMODAL: u3-78-add-or-cond=a
// BIMODAL: u3-78-polymer-from-monomer=a
// BIMODAL: u3-78-natural-or-synthetic=a
// BIMODAL: u3-78-polymer-uses-var=a
// BIMODAL: u3-73-mc-name-unsaturated-branch=a

/* 7.1 Diversity of organic compounds and the carbon atom */
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-77-ester-from-name
E("u3-71-carbon-bonds",3,["7.1"],1,"gen",function(){
  var comps=[["methane","CH\u2084"],["ethane","CH\u2083CH\u2083"],["propane","CH\u2083CH\u2082CH\u2083"],["butane","CH\u2083CH\u2082CH\u2082CH\u2083"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083"],["ethene","CH\u2082=CH\u2082"],["propene","CH\u2082=CHCH\u2083"],["but-2-ene","CH\u2083CH=CHCH\u2083"],["ethyne","HC\u2261CH"],["propyne","CH\u2083C\u2261CH"],["ethanol","CH\u2083CH\u2082OH"],["propanone","CH\u2083COCH\u2083"]];
  var c=pick(comps); var ph=ri(0,4);
  var prompts=[
    "In "+c[0]+" ("+c[1]+"), how many covalent bonds does each carbon atom form in total?",
    "A carbon atom in "+c[0]+" shares electrons until its outer shell is full. How many covalent bonds does each carbon atom form?",
    "Counting a double bond as two bonds and a triple bond as three bonds, how many bonds meet at each carbon atom in "+c[0]+" ("+c[1]+")?",
    "How many covalent bonds does a carbon atom form in the organic compound "+c[0]+"?",
    "Each carbon atom in "+c[0]+" ("+c[1]+") is bonded so that it has a complete outer shell. How many bonds does each carbon atom form?"];
  var ds=shuffle(["2","3","5","6"]).slice(0,3);
  var q=mcq(prompts[ph],"4",ds,
    "Carbon has four electrons in its outer shell. It shares them in four covalent bonds, so each carbon atom forms four bonds in total. A double bond counts as two bonds and a triple bond counts as three.",
    {compound:c[0],form:ph});
  if(ph===0||ph===2||ph===4){var f=condensedStructureSVG(c[1]); if(f)q.figure=f;}
  return q;
});
E("u3-71-catenation",3,["7.1"],1,"gen",function(){
  var roots={3:"prop",4:"but",5:"pent",6:"hex",7:"hept",8:"oct"};
  var n=ri(3,8); var form=pick(["chain","branch","ring"]); if(form==="branch"&&n<4){n=ri(4,8);} var desc="";
  if(form==="chain"){desc="the straight chain compound "+roots[n]+"ane";}
  else if(form==="branch"){desc="the branched compound 2-methyl"+roots[n-1]+"ane";}
  else{desc="the ring compound cyclo"+roots[n]+"ane";}
  var ph=ri(0,2);
  var prompts=[
    "Compounds such as "+desc+" can exist because carbon atoms bond to each other in chains, branches and rings. This self linking property of carbon is called:",
    "In "+desc+", carbon atoms are linked directly to other carbon atoms. The name for this self linking property of carbon is:",
    "Carbon forms straight chains, branched chains and rings, as shown by "+desc+". This property of carbon is called:"];
  var ds=shuffle(["isomerism","polymerization","hydrogenation","esterification","combustion"]).slice(0,3);
  return mcq(prompts[ph],"catenation",ds,
    "Catenation is the ability of an element to bond to itself. Carbon catenates strongly, forming long chains, branched chains and rings, which is one reason so many organic compounds exist.",
    {n:n,form:form});
});
E("u3-71-bond-types",3,["7.1"],2,"gen",function(){
  var T=[
    ["ethane","CH\u2083CH\u2083",1],["propane","CH\u2083CH\u2082CH\u2083",1],["butane","CH\u2083CH\u2082CH\u2082CH\u2083",1],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083",1],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083",1],["cyclohexane","(CH\u2082)\u2086 ring",1],
    ["ethene","CH\u2082=CH\u2082",2],["propene","CH\u2082=CHCH\u2083",2],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083",2],["but-2-ene","CH\u2083CH=CHCH\u2083",2],["pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083",2],["hex-3-ene","CH\u2083CH\u2082CH=CHCH\u2082CH\u2083",2],
    ["ethyne","HC\u2261CH",3],["propyne","CH\u2083C\u2261CH",3],["but-1-yne","HC\u2261CCH\u2082CH\u2083",3],["but-2-yne","CH\u2083C\u2261CCH\u2083",3],["pent-1-yne","HC\u2261CCH\u2082CH\u2082CH\u2083",3],["hex-2-yne","CH\u2083C\u2261CCH\u2082CH\u2082CH\u2083",3]];
  var it=pick(T); var form=ri(0,2);
  var word=(it[2]===1)?"single":((it[2]===2)?"double":"triple");
  var sol="In "+it[0]+" ("+it[1]+"), the carbon to carbon bond is a "+word+" bond. A single bond shares one pair of electrons, a double bond shares two pairs, and a triple bond shares three pairs.";
  var q;
  if(form===0){
    q=mcq("What type of carbon to carbon bond is present in "+it[0]+" ("+it[1]+")?",
      word+" bond",shuffle(["single bond","double bond","triple bond","ionic bond"].filter(function(x){return x!==word+" bond";})).slice(0,3),
      sol,{compound:it[0],form:form});
  }
  else if(form===1){
    var others=["1","2","3","4"].filter(function(x){return x!==String(it[2]);});
    q=mcq("In "+it[0]+" ("+it[1]+"), how many pairs of electrons are shared in the carbon to carbon bond?",
      String(it[2]),shuffle(others).slice(0,3),sol,{compound:it[0],form:form});
  }
  else{
    var stmts=["All carbon to carbon bonds are single bonds","One carbon to carbon bond is a double bond","One carbon to carbon bond is a triple bond","All carbon to carbon bonds are triple bonds"];
    var correct=stmts[it[2]-1];
    var ds2=stmts.filter(function(x){return x!==correct;});
    q=mcq("Which statement about the carbon to carbon bonds in "+it[0]+" ("+it[1]+") is true?",
      correct,ds2,sol,{compound:it[0],form:form});
  }
  var f=condensedStructureSVG(it[1]); if(f)q.figure=f;
  return q;
});
E("u3-71-why-many-var",3,["7.1"],2,"var",varset([
  function(){return mcq("Why are there millions of known organic compounds, built from only a few elements?",
    "Carbon forms four bonds and bonds to itself in chains, branches and rings, and also bonds to many other elements",
    ["Carbon is the most common element in the Earth crust, so it appears in many compounds","Each carbon compound contains a very large number of carbon atoms","Carbon atoms can gain or lose four electrons to form many different ions"],
    "Two features combine. Carbon forms four covalent bonds, and it catenates, bonding to itself in chains, branches and rings. With hydrogen, oxygen, nitrogen and halogens also attaching, the number of possible structures is enormous.",
    {v:1});},
  function(){return mcq("Catenation, an important property of carbon, means that carbon atoms can:",
    "bond to each other to form chains, branches and rings",
    ["bond only to hydrogen atoms","form compounds with exactly four other carbon atoms","gain four electrons from other atoms"],
    "Catenation is self linking. Carbon atoms bond to each other in straight chains, branched chains and rings, giving carbon compounds their huge variety of backbones.",
    {v:2});},
  function(){return mcq("Besides carbon and hydrogen, which set of elements is commonly found attached to carbon backbones in organic derivatives?",
    "Oxygen, nitrogen and the halogens",
    ["Sodium, potassium and calcium","Iron, copper and zinc","Helium, neon and argon"],
    "Hydrocarbon derivatives form when atoms such as oxygen, nitrogen, chlorine or bromine attach to a carbon backbone. These atoms form the functional groups that define the derivative families.",
    {v:3});},
  function(){return mcq("What is the role of a functional group in an organic compound?",
    "It is the reactive part of the molecule and largely decides the family and the chemical properties",
    ["It is the part of the molecule that never takes part in any reaction","It decides only the colour of the compound","It is a group of carbon atoms found only in ring compounds"],
    "The carbon backbone gives the size and shape of a molecule. The functional group, such as -OH or -COOH, is the reactive site and places the compound in its family.",
    {v:4});},
  function(){return mcq("Which list shows bond types that carbon can form with another carbon atom?",
    "Single, double and triple covalent bonds",
    ["Single covalent bonds only","Single and double bonds, but never triple bonds","Ionic bonds and hydrogen bonds only"],
    "Carbon shares electrons with other carbon atoms in single, double and triple bonds. Ethane has a single bond, ethene a double bond and ethyne a triple bond.",
    {v:5});},
  function(){return mcq("A carbon backbone with an -OH group attached belongs to the alcohol family. Changing the backbone from two carbons to five carbons mainly changes the:",
    "size of the molecule, while it stays in the alcohol family",
    ["family, from alcohol to carboxylic acid","number of bonds each carbon forms, from four to five","bond type, from covalent to ionic"],
    "The functional group decides the family, so an -OH group keeps the compound an alcohol. A longer backbone makes a bigger molecule in the same family.",
    {v:6});}
]));

/* 7.2 Classify organic compounds into families */
E("u3-72-family-from-structure",3,["7.2"],2,"gen",function(){
  var HC=[["methane","CH\u2084","alkane","CH\u2084"],["ethane","CH\u2083CH\u2083","alkane","C\u2082H\u2086"],["propane","CH\u2083CH\u2082CH\u2083","alkane","C\u2083H\u2088"],["butane","CH\u2083CH\u2082CH\u2082CH\u2083","alkane","C\u2084H\u2081\u2080"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","alkane","C\u2085H\u2081\u2082"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","alkane","C\u2086H\u2081\u2084"],["2-methylpropane","CH\u2083CH(CH\u2083)CH\u2083","alkane","C\u2084H\u2081\u2080"],["cyclohexane","(CH\u2082)\u2086 ring","cycloalkane","C\u2086H\u2081\u2082"],["cyclopentane","(CH\u2082)\u2085 ring","cycloalkane","C\u2085H\u2081\u2080"],["ethene","CH\u2082=CH\u2082","alkene","C\u2082H\u2084"],["propene","CH\u2082=CHCH\u2083","alkene","C\u2083H\u2086"],["but-2-ene","CH\u2083CH=CHCH\u2083","alkene","C\u2084H\u2088"],["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","alkene","C\u2085H\u2081\u2080"],["ethyne","HC\u2261CH","alkyne","C\u2082H\u2082"],["propyne","CH\u2083C\u2261CH","alkyne","C\u2083H\u2084"],["but-2-yne","CH\u2083C\u2261CCH\u2083","alkyne","C\u2084H\u2086"],["benzene","six carbon ring, C\u2086H\u2086","aromatic","C\u2086H\u2086"],["methylbenzene","C\u2086H\u2085CH\u2083","aromatic","C\u2087H\u2088"],["chlorobenzene","C\u2086H\u2085Cl","aromatic","C\u2086H\u2085Cl"]];
  var DV=[["methanol","CH\u2083OH","alcohol","CH\u2084O"],["ethanol","CH\u2083CH\u2082OH","alcohol","C\u2082H\u2086O"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","alcohol","C\u2083H\u2088O"],["propan-2-ol","CH\u2083CH(OH)CH\u2083","alcohol","C\u2083H\u2088O"],["butan-1-ol","CH\u2083CH\u2082CH\u2082CH\u2082OH","alcohol","C\u2084H\u2081\u2080O"],["methanoic acid","HCOOH","carboxylic acid","CH\u2082O\u2082"],["ethanoic acid","CH\u2083COOH","carboxylic acid","C\u2082H\u2084O\u2082"],["propanoic acid","CH\u2083CH\u2082COOH","carboxylic acid","C\u2083H\u2086O\u2082"],["butanoic acid","CH\u2083CH\u2082CH\u2082COOH","carboxylic acid","C\u2084H\u2088O\u2082"],["methyl methanoate","HCOOCH\u2083","ester","C\u2082H\u2084O\u2082"],["methyl ethanoate","CH\u2083COOCH\u2083","ester","C\u2083H\u2086O\u2082"],["ethyl ethanoate","CH\u2083COOCH\u2082CH\u2083","ester","C\u2084H\u2088O\u2082"],["ethyl methanoate","HCOOCH\u2082CH\u2083","ester","C\u2083H\u2086O\u2082"],["methyl propanoate","CH\u2083CH\u2082COOCH\u2083","ester","C\u2084H\u2088O\u2082"],["methanal","HCHO","aldehyde","CH\u2082O"],["ethanal","CH\u2083CHO","aldehyde","C\u2082H\u2084O"],["propanal","CH\u2083CH\u2082CHO","aldehyde","C\u2083H\u2086O"],["butanal","CH\u2083CH\u2082CH\u2082CHO","aldehyde","C\u2084H\u2088O"],["propanone","CH\u2083COCH\u2083","ketone","C\u2083H\u2086O"],["butan-2-one","CH\u2083COCH\u2082CH\u2083","ketone","C\u2084H\u2088O"],["pentan-3-one","CH\u2083CH\u2082COCH\u2082CH\u2083","ketone","C\u2085H\u2081\u2080O"],["pentan-2-one","CH\u2083COCH\u2082CH\u2082CH\u2083","ketone","C\u2085H\u2081\u2080O"],["methoxymethane","CH\u2083OCH\u2083","ether","C\u2082H\u2086O"],["methoxyethane","CH\u2083OCH\u2082CH\u2083","ether","C\u2083H\u2088O"],["ethoxyethane","CH\u2083CH\u2082OCH\u2082CH\u2083","ether","C\u2084H\u2081\u2080O"],["methylamine","CH\u2083NH\u2082","amine","CH\u2085N"],["ethylamine","CH\u2083CH\u2082NH\u2082","amine","C\u2082H\u2087N"],["propylamine","CH\u2083CH\u2082CH\u2082NH\u2082","amine","C\u2083H\u2089N"],["ethanamide","CH\u2083CONH\u2082","amide","C\u2082H\u2085NO"],["propanamide","CH\u2083CH\u2082CONH\u2082","amide","C\u2083H\u2087NO"],["chloromethane","CH\u2083Cl","halogen compound","CH\u2083Cl"],["chloroethane","CH\u2083CH\u2082Cl","halogen compound","C\u2082H\u2085Cl"],["bromoethane","CH\u2083CH\u2082Br","halogen compound","C\u2082H\u2085Br"],["2-chloropropane","CH\u2083CHClCH\u2083","halogen compound","C\u2083H\u2087Cl"]];
  var ALL=HC.concat(DV); var FAMS=["alkane","cycloalkane","alkene","alkyne","aromatic","alcohol","carboxylic acid","ester","aldehyde","ketone","ether","amine","amide","halogen compound"];
  var it=pick(ALL); var form=ri(0,1);
  var shown=(form===0)?it[1]:it[1]+", formula "+it[3];
  var ds=shuffle(FAMS.filter(function(f){return f!==it[2];})).slice(0,3);
  var q=mcq("To which family does the compound "+shown+" belong?",it[2],ds,
    "Classify by the bonding and the functional group present. The structure "+it[1]+" shows the features of the "+it[2]+" family.",
    {compound:it[0],form:form});
  var f=condensedStructureSVG(it[1]); if(f)q.figure=f;
  return q;
});
E("u3-72-family-from-name",3,["7.2"],1,"gen",function(){
  var HC=[["methane","alkane"],["ethane","alkane"],["propane","alkane"],["butane","alkane"],["pentane","alkane"],["hexane","alkane"],["2-methylpropane","alkane"],["cyclohexane","cycloalkane"],["cyclopentane","cycloalkane"],["ethene","alkene"],["propene","alkene"],["but-2-ene","alkene"],["pent-1-ene","alkene"],["ethyne","alkyne"],["propyne","alkyne"],["but-2-yne","alkyne"],["benzene","aromatic"],["methylbenzene","aromatic"],["chlorobenzene","aromatic"]];
  var DV=[["methanol","alcohol"],["ethanol","alcohol"],["propan-1-ol","alcohol"],["propan-2-ol","alcohol"],["butan-1-ol","alcohol"],["methanoic acid","carboxylic acid"],["ethanoic acid","carboxylic acid"],["propanoic acid","carboxylic acid"],["butanoic acid","carboxylic acid"],["methyl methanoate","ester"],["methyl ethanoate","ester"],["ethyl ethanoate","ester"],["ethyl methanoate","ester"],["methyl propanoate","ester"],["methanal","aldehyde"],["ethanal","aldehyde"],["propanal","aldehyde"],["butanal","aldehyde"],["propanone","ketone"],["butan-2-one","ketone"],["pentan-3-one","ketone"],["pentan-2-one","ketone"],["methoxymethane","ether"],["methoxyethane","ether"],["ethoxyethane","ether"],["methylamine","amine"],["ethylamine","amine"],["propylamine","amine"],["ethanamide","amide"],["propanamide","amide"],["chloromethane","halogen compound"],["chloroethane","halogen compound"],["bromoethane","halogen compound"],["2-chloropropane","halogen compound"]];
  var ALL=HC.concat(DV); var FAMS=["alkane","cycloalkane","alkene","alkyne","aromatic","alcohol","carboxylic acid","ester","aldehyde","ketone","ether","amine","amide","halogen compound"];
  var it=pick(ALL); var form=ri(0,1);
  var prompt=(form===0)?("To which family does "+it[0]+" belong?"):("Organic compounds are grouped into families by bonding and functional groups. In which family is "+it[0]+" placed?");
  var ds=shuffle(FAMS.filter(function(f){return f!==it[1];})).slice(0,3);
  return mcq(prompt,it[1],ds,
    "The name "+it[0]+" carries the ending or prefix of its family. It is classified as a member of the "+it[1]+" family.",
    {compound:it[0],form:form});
});
E("u3-72-family-from-group",3,["7.2"],2,"gen",function(){
  var D=[
    ["a hydroxyl group bonded to a carbon chain","-OH","alcohol",["ethanol","propan-1-ol","butan-1-ol"]],
    ["a carboxyl group at the end of the chain","-COOH","carboxylic acid",["ethanoic acid","propanoic acid","butanoic acid"]],
    ["a -COO- linkage joining two carbon groups","-COO-","ester",["methyl ethanoate","ethyl ethanoate","methyl propanoate"]],
    ["a carbonyl group at the end of the chain, written -CHO","-CHO","aldehyde",["ethanal","propanal","butanal"]],
    ["a carbonyl group bonded to two carbon groups inside the chain","C=O inside the chain","ketone",["propanone","butan-2-one","pentan-3-one"]],
    ["an oxygen atom bonded to two carbon groups","C-O-C","ether",["methoxymethane","methoxyethane","ethoxyethane"]],
    ["an amino group bonded to a carbon chain","-NH\u2082","amine",["methylamine","ethylamine","propylamine"]],
    ["an amide group in the chain","-CONH\u2082","amide",["ethanamide","propanamide","butanamide"]],
    ["single bonds only between carbon atoms, with no other functional group","C-C bonds only","alkane",["propane","pentane","hexane"]],
    ["a carbon to carbon double bond and no other functional group","C=C","alkene",["propene","but-2-ene","pent-1-ene"]],
    ["a carbon to carbon triple bond and no other functional group","C\u2261C","alkyne",["propyne","but-2-yne","pent-1-yne"]],
    ["a benzene ring in the molecule","a six carbon aromatic ring","aromatic",["benzene","methylbenzene","chlorobenzene"]],
    ["a chlorine or bromine atom bonded to a carbon chain","-Cl or -Br","halogen compound",["chloromethane","bromoethane","chloroethane"]]];
  var FAMS=["alkane","cycloalkane","alkene","alkyne","aromatic","alcohol","carboxylic acid","ester","aldehyde","ketone","ether","amine","amide","halogen compound"];
  var it=pick(D); var ex=pick(it[3]); var form=ri(0,1);
  var prompt=(form===0)?("A compound contains "+it[0]+". An example is "+ex+". To which family does it belong?"):("The group "+it[1]+" is the defining group of one family. An example compound is "+ex+". Which family is it?");
  var ds=shuffle(FAMS.filter(function(f){return f!==it[2];})).slice(0,3);
  return mcq(prompt,it[2],ds,
    "The defining feature described is the mark of the "+it[2]+" family. The example, "+ex+", is a member of that family.",
    {family:it[2],example:ex,form:form});
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. 7.2 names classifying organic compounds by determining to which families they belong; the item is that named performance run once per compound.
// LEVELBASIS: u3-72-classify-pair=classify each compound by its functional group, the performance 7.2 names
E("u3-72-classify-pair",3,["7.2"],2,"gen",function(){
  var P=[["propane","CH\u2083CH\u2082CH\u2083","alkane"],["but-2-ene","CH\u2083CH=CHCH\u2083","alkene"],["propyne","CH\u2083C\u2261CH","alkyne"],["cyclohexane","(CH\u2082)\u2086 ring","cycloalkane"],["methylbenzene","C\u2086H\u2085CH\u2083","aromatic"],["ethanol","CH\u2083CH\u2082OH","alcohol"],["propan-2-ol","CH\u2083CH(OH)CH\u2083","alcohol"],["ethanoic acid","CH\u2083COOH","carboxylic acid"],["propanoic acid","CH\u2083CH\u2082COOH","carboxylic acid"],["methyl ethanoate","CH\u2083COOCH\u2083","ester"],["ethyl ethanoate","CH\u2083COOCH\u2082CH\u2083","ester"],["propanal","CH\u2083CH\u2082CHO","aldehyde"],["propanone","CH\u2083COCH\u2083","ketone"],["butan-2-one","CH\u2083COCH\u2082CH\u2083","ketone"],["methoxyethane","CH\u2083OCH\u2082CH\u2083","ether"],["ethylamine","CH\u2083CH\u2082NH\u2082","amine"],["ethanamide","CH\u2083CONH\u2082","amide"],["bromoethane","CH\u2083CH\u2082Br","halogen compound"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","alkane"],["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","alkene"]];
  var FAMS=["alkane","cycloalkane","alkene","alkyne","aromatic","alcohol","carboxylic acid","ester","aldehyde","ketone","ether","amine","amide","halogen compound"];
  var a=pick(P); var b=pick(P); var guard=0;
  while((b[0]===a[0]||b[2]===a[2])&&guard<60){b=pick(P);guard++;}
  if(b[2]===a[2]){b=P.filter(function(x){return x[2]!==a[2];})[0];}
  var others=shuffle(FAMS.filter(function(f){return f!==a[2]&&f!==b[2];}));
  var fx=others[0], fy=others[1];
  var correct="A is "+a[2]+" and B is "+b[2];
  var ds=["A is "+b[2]+" and B is "+a[2],"A is "+fx+" and B is "+b[2],"A is "+a[2]+" and B is "+fy];
  var q=mcq("Compound A is "+a[0]+" ("+a[1]+"). Compound B is "+b[0]+" ("+b[1]+"). Which classification is correct?",
    correct,ds,
    "Classify each compound on its own first. A, "+a[0]+", is a member of the "+a[2]+" family. B, "+b[0]+", is a member of the "+b[2]+" family. Only one option states both correctly.",
    {a:a[0],b:b[0]});
  var f=condensedPairSVG(a[1],b[1]); if(f)q.figure=f;
  return q;
});
E("u3-72-saturation",3,["7.3"],2,"gen",function(){
  var SAT=[["propane","CH\u2083CH\u2082CH\u2083","C\u2083H\u2088"],["butane","CH\u2083CH\u2082CH\u2082CH\u2083","C\u2084H\u2081\u2080"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","C\u2085H\u2081\u2082"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","C\u2086H\u2081\u2084"],["heptane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","C\u2087H\u2081\u2086"],["octane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","C\u2088H\u2081\u2088"],["2-methylpropane","CH\u2083CH(CH\u2083)CH\u2083","C\u2084H\u2081\u2080"],["cyclohexane","(CH\u2082)\u2086 ring","C\u2086H\u2081\u2082"],["cyclopentane","(CH\u2082)\u2085 ring","C\u2085H\u2081\u2080"],["cyclobutane","(CH\u2082)\u2084 ring","C\u2084H\u2088"]];
  var UNS=[["ethene","CH\u2082=CH\u2082","C\u2082H\u2084"],["propene","CH\u2082=CHCH\u2083","C\u2083H\u2086"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","C\u2084H\u2088"],["pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083","C\u2085H\u2081\u2080"],["hex-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2082CH\u2083","C\u2086H\u2081\u2082"],["ethyne","HC\u2261CH","C\u2082H\u2082"],["propyne","CH\u2083C\u2261CH","C\u2083H\u2084"],["but-2-yne","CH\u2083C\u2261CCH\u2083","C\u2084H\u2086"],["pent-1-yne","HC\u2261CCH\u2082CH\u2082CH\u2083","C\u2085H\u2088"],["hex-2-yne","CH\u2083C\u2261CCH\u2082CH\u2082CH\u2083","C\u2086H\u2081\u2080"]];
  var sat=(ri(0,1)===0); var it=pick(sat?SAT:UNS); var rep=ri(0,2);
  if(rep===2&&(it[1].indexOf("ring")>=0||it[1].indexOf("=")>=0)){rep=1;}
  var shown=(rep===0)?it[0]:((rep===1)?it[1]:it[2]);
  var correct=sat?"A saturated hydrocarbon":"An unsaturated hydrocarbon";
  var ds=[sat?"An unsaturated hydrocarbon":"A saturated hydrocarbon","A hydrocarbon derivative","An inorganic compound"];
  var q=mcq("How is the compound "+shown+" best described?",correct,ds,
    (sat?"Saturated hydrocarbons hold the maximum possible number of hydrogens, with single bonds only (rings included). ":"Unsaturated hydrocarbons contain a double or triple bond, so they hold fewer hydrogens than the saturated compound with the same number of carbons. ")+"The compound shown is "+it[0]+", so it is "+(sat?"saturated.":"unsaturated."),
    {compound:it[0],sat:sat,rep:rep,shape:["name","structure","formula"][rep]});
  if(rep===1){var f=condensedStructureSVG(it[1]); if(f)q.figure=f;}
  return q;
});
E("u3-72-formula-family",3,["7.2"],1,"gen",function(){
  var SB=["\u2080","\u2081","\u2082","\u2083","\u2084","\u2085","\u2086","\u2087","\u2088","\u2089"];
  function SN(k){return String(k).split("").map(function(d){return SB[+d];}).join("");}
  var cases=[]; var n,i;
  for(n=3;n<=8;n++){cases.push([n,"alkane","open chain"]);cases.push([n,"alkyne","open chain"]);cases.push([n,"alkene","open chain"]);cases.push([n,"cycloalkane","ring"]);}
  var c=pick(cases); n=c[0]; var fam=c[1];
  var h=(fam==="alkane")?(2*n+2):((fam==="alkyne")?(2*n-2):(2*n));
  var F="C"+SN(n)+"H"+SN(h);
  var ph=ri(0,2); var sw=(c[2]==="ring")?"a ring":"an open chain";
  var prompts=[
    "A hydrocarbon has molecular formula "+F+" and its carbons form "+sw+". To which family does it belong?",
    "The molecular formula "+F+" belongs to a hydrocarbon whose carbons form "+sw+". Which family is it in?",
    "A sample contains only a hydrocarbon with formula "+F+", present as "+(c[2]==="ring"?"a ring compound":"an open chain compound")+". Its family is:"];
  var ds=["alkane","alkene","alkyne","cycloalkane"].filter(function(f){return f!==fam;});
  var gen=(fam==="alkane")?"C\u2099H\u2082\u2099\u208A\u2082":((fam==="alkyne")?"C\u2099H\u2082\u2099\u208B\u2082":"C\u2099H\u2082\u2099");
  return mcq(prompts[ph],fam,ds,
    "Compare the formula with the general formulas. With "+n+" carbons, "+F+" matches "+gen+", and the structure is a"+(c[2]==="ring"?" ring":"n open chain")+", so the family is "+fam+". Note that alkenes and cycloalkanes share the general formula C\u2099H\u2082\u2099, so the ring or chain information is needed to separate them.",
    {n:n,family:fam,form:ph});
});

/* 7.3 Aliphatic naming and formulas */
// Audit fix Dec 2, 2026 (F-25): the table previously held 2-methylpentane
// twice (CH3CH(CH3)CH2CH2CH3 and its reverse writing CH3CH2CH2CH(CH3)CH3),
// so structure-matching deals could offer two correct options. The reverse
// writing was removed; the remaining 23 structure/name pairs are all
// distinct compounds.
E("u3-73-name-alkane",3,["7.3"],2,"gen",function(){
  var T=[
    ["CH\u2083CH(CH\u2083)CH\u2083","2-methylpropane"],["CH\u2083CH(CH\u2083)CH\u2082CH\u2083","2-methylbutane"],["C(CH\u2083)\u2084","2,2-dimethylpropane"],
    ["CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083","3-methylpentane"],["CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083","2-methylpentane"],
    ["CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2083","2,2-dimethylbutane"],["CH\u2083CH(CH\u2083)CH(CH\u2083)CH\u2083","2,3-dimethylbutane"],["CH\u2083CH\u2082CH(CH\u2082CH\u2083)CH\u2082CH\u2083","3-ethylpentane"],
    ["CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2082CH\u2083","3-methylhexane"],["CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2082CH\u2083","2-methylhexane"],["CH\u2083CH(CH\u2083)CH\u2082CH(CH\u2083)CH\u2083","2,4-dimethylpentane"],
    ["CH\u2083CH(CH\u2083)CH(CH\u2083)CH\u2082CH\u2083","2,3-dimethylpentane"],["CH\u2083CH\u2082CH(CH\u2082CH\u2083)CH\u2082CH\u2082CH\u2083","3-ethylhexane"],["CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2082CH\u2083","2,2-dimethylpentane"],
    ["CH\u2083CH\u2082C(CH\u2083)\u2082CH\u2082CH\u2083","3,3-dimethylpentane"],["CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","2-methylheptane"],["CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2082CH\u2082CH\u2083","3-methylheptane"],
    ["CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2082CH\u2082CH\u2083","2,2-dimethylhexane"],["CH\u2083CH\u2082CH\u2082CH\u2083","butane"],["CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","pentane"],
    ["CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","hexane"],["CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","heptane"],["CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","octane"]];
  var it=pick(T); var mode=ri(0,1); var ctx=pick([""," In a fuel sample, the compound is identified from its structure."," A student is naming compounds from a model kit."]);
  var names=T.map(function(x){return x[1];}); var structs=T.map(function(x){return x[0];});
  if(mode===0){
    var ds=shuffle(names.filter(function(x){return x!==it[1];}).filter(function(x,i,a){return a.indexOf(x)===i;})).slice(0,3);
    var q=mcq("What is the IUPAC name of "+it[0]+"?"+ctx,it[1],ds,
      "Find the longest chain first, then number it to give the branches the lowest positions. The structure "+it[0]+" is named "+it[1]+".",
      {mode:mode,compound:it[1],shape:mode===0?"structure-to-name":"name-to-structure"});
    var f=condensedStructureSVG(it[0]); if(f)q.figure=f;
    return q;
  }
  var ds2=shuffle(structs.filter(function(x){return x!==it[0];})).slice(0,3);
  return mcq("Which condensed structure matches the name "+it[1]+"?"+ctx,it[0],ds2,
    "Build the parent chain named in "+it[1]+", then attach each branch at its numbered carbon. The matching structure is "+it[0]+".",
    {mode:mode,compound:it[1],shape:mode===0?"structure-to-name":"name-to-structure"});
});
E("u3-73-name-unsaturated",3,["7.3"],2,"gen",function(){
  var T=[
    ["CH\u2082=CHCH\u2083","propene"],["CH\u2082=CHCH\u2082CH\u2083","but-1-ene"],["CH\u2083CH=CHCH\u2083","but-2-ene"],["CH\u2082=CHCH\u2082CH\u2082CH\u2083","pent-1-ene"],
    ["CH\u2083CH=CHCH\u2082CH\u2083","pent-2-ene"],["CH\u2083CH\u2082CH=CHCH\u2082CH\u2083","hex-3-ene"],["CH\u2082=CHCH(CH\u2083)CH\u2083","3-methylbut-1-ene"],["CH\u2083C(CH\u2083)=CHCH\u2083","2-methylbut-2-ene"],
    ["CH\u2082=C(CH\u2083)CH\u2082CH\u2083","2-methylbut-1-ene"],["CH\u2083CH=CHCH\u2082CH\u2082CH\u2083","hex-2-ene"],["CH\u2082=CHCH\u2082CH(CH\u2083)CH\u2083","4-methylpent-1-ene"],["CH\u2083CH=C(CH\u2083)CH\u2082CH\u2083","3-methylpent-2-ene"],
    ["HC\u2261CH","ethyne"],["CH\u2083C\u2261CH","propyne"],["CH\u2083CH\u2082C\u2261CH","but-1-yne"],["CH\u2083C\u2261CCH\u2083","but-2-yne"],
    ["CH\u2083CH\u2082CH\u2082C\u2261CH","pent-1-yne"],["CH\u2083C\u2261CCH\u2082CH\u2083","pent-2-yne"],["CH\u2083CH\u2082C\u2261CCH\u2082CH\u2083","hex-3-yne"],["HC\u2261CCH(CH\u2083)CH\u2083","3-methylbut-1-yne"],
    ["CH\u2083C\u2261CCH(CH\u2083)CH\u2083","4-methylpent-2-yne"],["HC\u2261CCH\u2082CH(CH\u2083)CH\u2083","4-methylpent-1-yne"]];
  var it=pick(T); var mode=ri(0,2);
  var names=T.map(function(x){return x[1];}); var structs=T.map(function(x){return x[0];});
  var sol="Number the longest chain so the multiple bond gets the lowest possible position, then name any branches. The compound "+it[0]+" is "+it[1]+".";
  if(mode===0){
    var ds=shuffle(names.filter(function(x){return x!==it[1];})).slice(0,3);
    var q0=mcq("What is the IUPAC name of "+it[0]+"?",it[1],ds,sol,{mode:mode,compound:it[1],shape:mode===1?"name-to-structure":"structure-to-name"});
    var f0=condensedStructureSVG(it[0]); if(f0)q0.figure=f0;
    return q0;
  }
  if(mode===1){
    var ds2=shuffle(structs.filter(function(x){return x!==it[0];})).slice(0,3);
    return mcq("Which condensed structure matches the name "+it[1]+"?",it[0],ds2,sol,{mode:mode,compound:it[1],shape:mode===1?"name-to-structure":"structure-to-name"});
  }
  var alkaneName=it[1].replace(/-\d-ene/,"ane").replace(/-\d-yne/,"ane").replace("ene","ane").replace("yne","ane");
  var otherBond=it[1].indexOf("ene")>=0?it[1].replace("ene","yne"):it[1].replace("yne","ene");
  var branched=(it[1].indexOf("methyl")>=0)?it[1].replace("methyl","ethyl"):("2-methyl"+it[1]);
  var cand=[alkaneName,otherBond,branched].filter(function(x){return x!==it[1];});
  var ds3=shuffle(cand.concat(names.filter(function(x){return x!==it[1]&&cand.indexOf(x)<0;}))).slice(0,3);
  var q2=mcq("A compound has the condensed structure "+it[0]+". What is its correct IUPAC name?",it[1],ds3,sol,{mode:mode,compound:it[1],shape:mode===1?"name-to-structure":"structure-to-name"});
  var f2=condensedStructureSVG(it[0]); if(f2)q2.figure=f2;
  return q2;
});
E("u3-73-formula-from-name",3,["7.3"],2,"gen",function(){
  var roots=["","","eth","prop","but","pent","hex","hept","oct"];
  var fam=pick(["alkane","alkene","alkyne","cycloalkane"]); var n=ri(2,8);
  if(fam==="cycloalkane"&&n<3){n=3;}
  var name=""; var h=0; var gen="";
  if(fam==="alkane"){name=roots[n]+"ane"; h=2*n+2; gen="C\u2099H\u2082\u2099\u208A\u2082";}
  else if(fam==="cycloalkane"){name="cyclo"+roots[n]+"ane"; h=2*n; gen="C\u2099H\u2082\u2099";}
  else{
    var suf=(fam==="alkene")?"ene":"yne"; h=(fam==="alkene")?(2*n):(2*n-2); gen=(fam==="alkene")?"C\u2099H\u2082\u2099":"C\u2099H\u2082\u2099\u208B\u2082";
    if(n<=3){name=roots[n]+suf;}
    else{var p=ri(1,Math.floor(n/2)); name=roots[n]+"-"+p+"-"+suf;}
  }
  var form=ri(0,1);
  var prompt=(form===0)?("Write the molecular formula of "+name+"."):("A bottle is labelled "+name+". Write its molecular formula.");
  var ans="C"+n+"H"+h;
  return textq(prompt,[ans],
    "The name "+name+" shows "+n+" carbons in a "+fam+". Use the general formula "+gen+" with n equal to "+n+": the molecular formula is C"+n+"H"+h+". Write it without subscripts, for example C7H16.",
    {name:name,n:n,family:fam});
});
E("u3-73-chain-length",3,["7.3"],2,"gen",function(){
  var T=[
    ["CH\u2083CH(CH\u2083)CH\u2083",3,4],["CH\u2083CH(CH\u2083)CH\u2082CH\u2083",4,5],["C(CH\u2083)\u2084",3,5],
    ["CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083",5,6],["CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083",5,6],["CH\u2083CH\u2082CH\u2082CH(CH\u2083)CH\u2083",5,6],
    ["CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2083",4,6],["CH\u2083CH(CH\u2083)CH(CH\u2083)CH\u2083",4,6],["CH\u2083CH\u2082CH(CH\u2082CH\u2083)CH\u2082CH\u2083",5,7],
    ["CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2082CH\u2083",6,7],["CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2082CH\u2083",6,7],["CH\u2083CH(CH\u2083)CH\u2082CH(CH\u2083)CH\u2083",5,7],
    ["CH\u2083CH(CH\u2083)CH(CH\u2083)CH\u2082CH\u2083",5,7],["CH\u2083CH\u2082CH(CH\u2082CH\u2083)CH\u2082CH\u2082CH\u2083",6,8],["CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2082CH\u2083",5,7],
    ["CH\u2083CH\u2082C(CH\u2083)\u2082CH\u2082CH\u2083",5,7],["CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083",7,8],["CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2082CH\u2082CH\u2083",7,8],
    ["CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2082CH\u2082CH\u2083",6,8],
    ["CH\u2082=CHCH(CH\u2083)CH\u2083",4,5],["CH\u2083C(CH\u2083)=CHCH\u2083",4,5],["CH\u2082=C(CH\u2083)CH\u2082CH\u2083",4,5],["CH\u2082=CHCH\u2082CH(CH\u2083)CH\u2083",5,6],["CH\u2083CH=C(CH\u2083)CH\u2082CH\u2083",5,6],
    ["HC\u2261CCH(CH\u2083)CH\u2083",4,5],["CH\u2083C\u2261CCH(CH\u2083)CH\u2083",5,6],["HC\u2261CCH\u2082CH(CH\u2083)CH\u2083",5,6]];
  var it=pick(T); var askTotal=(ri(0,1)===1);
  var q;
  if(askTotal){
    q=numq("How many carbon atoms in total, including branches, are in "+it[0]+"?",it[2],0,
      "Count every carbon: the groups in the main chain plus each branch carbon, including the carbons inside brackets. The total is "+it[2]+" carbons.",
      {ask:"total",struct:it[0],shape:"total-carbons"});
  }
  else{
    q=numq("How many carbon atoms are in the longest continuous chain of "+it[0]+"?",it[1],0,
      "Trace the longest unbroken run of carbon atoms through the structure, turning at a branch if that gives a longer run. Branch carbons hanging off the chain do not count. The longest chain has "+it[1]+" carbons.",
      {ask:"parent",struct:it[0],shape:"longest-chain"});
  }
  var f=condensedStructureSVG(it[0]); if(f)q.figure=f;
  return q;
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. 7.3 names providing the IUPAC name for aliphatic compounds; longest chain, lowest numbers, branches named in front is the taught naming routine however branched the chain.
// LEVELBASIS: u3-73-name-hard=the IUPAC naming routine 7.3 names
E("u3-73-name-hard",3,["7.3"],2,"gen",function(){
  var roots=["","","","prop","but","pent","hex","hept","oct"];
  function grp(h,brs){
    var core=(h===3)?"CH\u2083":((h===2)?"CH\u2082":((h===1)?"CH":"C"));
    if(!brs||!brs.length){return core;}
    var m=brs.filter(function(b){return b==="m";}).length; var e=brs.length-m; var s=core;
    if(m===1){s+="(CH\u2083)";} else if(m===2){s+="(CH\u2083)\u2082";}
    if(e===1){s+="(CH\u2082CH\u2083)";}
    return s;
  }
  function buildAlkane(L,br){
    var out=""; for(var i=1;i<=L;i++){var brs=[]; br.forEach(function(b){if(b[0]===i){brs.push(b[1]);}}); var base=(i===1||i===L)?3:2; out+=grp(base-brs.length,brs);} return out;
  }
  function buildUnsat(L,d,br,triple){
    var out=""; for(var i=1;i<=L;i++){var brs=[]; br.forEach(function(b){if(b[0]===i){brs.push(b[1]);}}); var base=(i===1||i===L)?3:2; if(i===d||i===d+1){base-=(triple?2:1);} out+=grp(base-brs.length,brs); if(i===d){out+=(triple?"\u2261":"=");}} return out;
  }
  function brName(br,L,suffix){
    var mp=br.filter(function(b){return b[1]==="m";}).map(function(b){return b[0];}).sort(function(a,b){return a-b;});
    var ep=br.filter(function(b){return b[1]==="e";}).map(function(b){return b[0];}).sort(function(a,b){return a-b;});
    var parts=[];
    if(ep.length){parts.push(ep.join(",")+"-ethyl");}
    if(mp.length){parts.push(mp.join(",")+"-"+(mp.length>1?"di":"")+"methyl");}
    return (parts.length?parts.join("-"):"")+roots[L]+suffix;
  }
  var SPECS=[];
  [[4,[[2,"m"]]],[4,[[2,"m"],[2,"m"]]],[4,[[2,"m"],[3,"m"]]],[5,[[2,"m"]]],[5,[[3,"m"]]],[5,[[2,"m"],[2,"m"]]],[5,[[2,"m"],[3,"m"]]],[5,[[3,"m"],[3,"m"]]],[5,[[3,"e"]]],
   [6,[[2,"m"]]],[6,[[3,"m"]]],[6,[[2,"m"],[2,"m"]]],[6,[[2,"m"],[3,"m"]]],[6,[[2,"m"],[4,"m"]]],[6,[[3,"m"],[3,"m"]]],[6,[[3,"m"],[4,"m"]]],[6,[[3,"e"]]],
   [7,[[2,"m"]]],[7,[[3,"m"]]],[7,[[4,"m"]]],[7,[[2,"m"],[2,"m"]]],[7,[[2,"m"],[3,"m"]]],[7,[[2,"m"],[4,"m"]]],[7,[[3,"m"],[3,"m"]]],[7,[[3,"e"]]],
   [8,[[2,"m"]]],[8,[[3,"m"]]],[8,[[4,"m"]]]].forEach(function(s){SPECS.push({struct:buildAlkane(s[0],s[1]),name:brName(s[1],s[0],"ane")});});
  [[4,1,[[3,"m"]],"ene"],[4,2,[[2,"m"]],"ene"],[4,1,[[2,"m"]],"ene"],[5,1,[[3,"m"]],"ene"],[5,2,[[3,"m"]],"ene"],[5,2,[[2,"m"]],"ene"],[5,1,[[2,"m"]],"ene"],[5,2,[[4,"m"]],"ene"],[5,1,[[4,"m"]],"ene"],[6,2,[[2,"m"]],"ene"],[6,3,[[3,"m"]],"ene"],[6,1,[[3,"m"]],"ene"]].forEach(function(s){
    var nm=brName(s[2],s[0],"-"+s[1]+"-"+s[3]); SPECS.push({struct:buildUnsat(s[0],s[1],s[2],false),name:nm});});
  [[4,1,[[3,"m"]],"yne"],[5,2,[[4,"m"]],"yne"],[5,1,[[4,"m"]],"yne"],[5,1,[[3,"m"]],"yne"],[6,3,[[2,"m"]],"yne"]].forEach(function(s){
    var nm=brName(s[2],s[0],"-"+s[1]+"-"+s[3]); SPECS.push({struct:buildUnsat(s[0],s[1],s[2],true),name:nm});});
  var it=pick(SPECS); var form=ri(0,1);
  var prompt=(form===0)?("Write the IUPAC name of "+it.struct+"."):("A hydrocarbon has the condensed structure "+it.struct+". Write its IUPAC name.");
  var answers=[it.name]; if(it.alt&&it.alt!==it.name){answers.push(it.alt);}
  var q=textq(prompt,answers,
    "Find the longest chain containing any multiple bond. Number it so the multiple bond, then the branches, get the lowest positions. Name the branches with their positions in front of the parent name. The name is "+it.name+".",
    {name:it.name,form:form});
  var f=condensedStructureSVG(it.struct); if(f)q.figure=f;
  return q;
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Count the carbons from the name, branches included, then apply the family general formula; 7.3 names writing the formula.
// LEVELBASIS: u3-73-formula-branch=carbon count from the name, then the general formula
E("u3-73-formula-branch",3,["7.3"],2,"gen",function(){
  var T=[
    ["2-methylpropane",4,"alkane"],["2-methylbutane",5,"alkane"],["2,2-dimethylpropane",5,"alkane"],["3-methylpentane",6,"alkane"],["2-methylpentane",6,"alkane"],["2,2-dimethylbutane",6,"alkane"],["2,3-dimethylbutane",6,"alkane"],["3-ethylpentane",7,"alkane"],["3-methylhexane",7,"alkane"],["2-methylhexane",7,"alkane"],["2,4-dimethylpentane",7,"alkane"],["2,3-dimethylpentane",7,"alkane"],["3-ethylhexane",8,"alkane"],["2,2-dimethylpentane",7,"alkane"],["3,3-dimethylpentane",7,"alkane"],["2-methylheptane",8,"alkane"],["3-methylheptane",8,"alkane"],["2,2-dimethylhexane",8,"alkane"],
    ["3-methylbut-1-ene",5,"alkene"],["2-methylbut-2-ene",5,"alkene"],["2-methylbut-1-ene",5,"alkene"],["4-methylpent-1-ene",6,"alkene"],["3-methylpent-2-ene",6,"alkene"],["2-methylpent-2-ene",6,"alkene"],["3-methylhex-1-ene",7,"alkene"],
    ["3-methylbut-1-yne",5,"alkyne"],["4-methylpent-2-yne",6,"alkyne"],["4-methylpent-1-yne",6,"alkyne"],["3-methylpent-1-yne",6,"alkyne"],["2-methylhex-3-yne",7,"alkyne"],
    ["but-1-ene",4,"alkene"],["pent-2-ene",5,"alkene"],["hex-3-ene",6,"alkene"],["hept-2-ene",7,"alkene"],["oct-1-ene",8,"alkene"],["but-2-yne",4,"alkyne"],["pent-1-yne",5,"alkyne"],["hex-3-yne",6,"alkyne"],["hept-3-yne",7,"alkyne"],["oct-2-yne",8,"alkyne"]];
  var it=pick(T); var T2=it[1]; var fam=it[2];
  var h=(fam==="alkane")?(2*T2+2):((fam==="alkene")?(2*T2):(2*T2-2));
  var gen=(fam==="alkane")?"C\u2099H\u2082\u2099\u208A\u2082":((fam==="alkene")?"C\u2099H\u2082\u2099":"C\u2099H\u2082\u2099\u208B\u2082");
  var form=ri(0,1);
  var prompt=(form===0)?("Write the molecular formula of "+it[0]+"."):("Give the molecular formula of the compound "+it[0]+", counting the branch carbons as well.");
  return textq(prompt,["C"+T2+"H"+h],
    "Count all the carbons, including branches: "+it[0]+" has "+T2+" carbons in total. It is an "+fam+", so use "+gen+" with n equal to "+T2+". The formula is C"+T2+"H"+h+". Write it without subscripts, for example C7H16.",
    {name:it[0],total:T2,family:fam});
});

/* 7.4 Isomers */
E("u3-74-def",3,["7.4"],1,"gen",function(){
  var PAIRS=[["butane","2-methylpropane","C\u2084H\u2081\u2080"],["pentane","2-methylbutane","C\u2085H\u2081\u2082"],["pentane","2,2-dimethylpropane","C\u2085H\u2081\u2082"],["2-methylbutane","2,2-dimethylpropane","C\u2085H\u2081\u2082"],["hexane","2-methylpentane","C\u2086H\u2081\u2084"],["hexane","3-methylpentane","C\u2086H\u2081\u2084"],["2-methylpentane","2,2-dimethylbutane","C\u2086H\u2081\u2084"],["3-methylpentane","2,3-dimethylbutane","C\u2086H\u2081\u2084"],["but-1-ene","but-2-ene","C\u2084H\u2088"],["but-1-ene","2-methylpropene","C\u2084H\u2088"],["pent-1-ene","pent-2-ene","C\u2085H\u2081\u2080"],["pent-1-ene","2-methylbut-2-ene","C\u2085H\u2081\u2080"],["propanal","propanone","C\u2083H\u2086O"],["ethanol","methoxymethane","C\u2082H\u2086O"],["propan-1-ol","propan-2-ol","C\u2083H\u2088O"],["propan-1-ol","methoxyethane","C\u2083H\u2088O"],["ethanoic acid","methyl methanoate","C\u2082H\u2084O\u2082"],["propanoic acid","methyl ethanoate","C\u2083H\u2086O\u2082"],["butan-1-ol","ethoxyethane","C\u2084H\u2081\u2080O"],["pentan-2-one","pentan-3-one","C\u2085H\u2081\u2080O"]];
  var it=pick(PAIRS); var form=ri(0,2);
  var prompts=[
    it[0]+" and "+it[1]+" both have the molecular formula "+it[2]+" but different structures. Compounds like these are called:",
    "Compounds with the same molecular formula but different structural formulas, such as "+it[0]+" and "+it[1]+" ("+it[2]+"), are called:",
    "Which term describes the relationship between "+it[0]+" and "+it[1]+", which share the formula "+it[2]+" but have different structures?"];
  var ds=shuffle(["isotopes","allotropes","monomers"]).slice(0,3);
  return mcq(prompts[form],"structural isomers",ds,
    "Structural isomers have the same molecular formula but different structural formulas. "+it[0]+" and "+it[1]+" both are "+it[2]+", arranged in different ways, so they are structural isomers.",
    {pair:it[0]+"/"+it[1],form:form});
});
E("u3-74-which-pair",3,["7.4"],2,"gen",function(){
  var ISO=[["butane","CH\u2083CH\u2082CH\u2082CH\u2083","2-methylpropane","CH\u2083CH(CH\u2083)CH\u2083"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","2-methylbutane","CH\u2083CH(CH\u2083)CH\u2082CH\u2083"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","2,2-dimethylpropane","C(CH\u2083)\u2084"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","2-methylpentane","CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","3-methylpentane","CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","but-2-ene","CH\u2083CH=CHCH\u2083"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","2-methylpropene","CH\u2082=C(CH\u2083)CH\u2083"],["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083"],["propanal","CH\u2083CH\u2082CHO","propanone","CH\u2083COCH\u2083"],["ethanol","CH\u2083CH\u2082OH","methoxymethane","CH\u2083OCH\u2083"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","propan-2-ol","CH\u2083CH(OH)CH\u2083"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","methoxyethane","CH\u2083OCH\u2082CH\u2083"]];
  var FALSE=[["butane","CH\u2083CH\u2082CH\u2082CH\u2083","pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083"],["methane","CH\u2084","ethane","CH\u2083CH\u2083"],["propane","CH\u2083CH\u2082CH\u2083","butane","CH\u2083CH\u2082CH\u2082CH\u2083"],["propene","CH\u2082=CHCH\u2083","but-1-ene","CH\u2082=CHCH\u2082CH\u2083"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","pentane","CH\u2083(CH\u2082)\u2083CH\u2083"],["butane","CH\u2083CH\u2082CH\u2082CH\u2083","butan-1-ol","CH\u2083CH\u2082CH\u2082CH\u2082OH"],["propane","CH\u2083CH\u2082CH\u2083","propanal","CH\u2083CH\u2082CHO"],["ethene","CH\u2082=CH\u2082","ethanol","CH\u2083CH\u2082OH"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","heptane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083"],["ethanol","CH\u2083CH\u2082OH","propan-1-ol","CH\u2083CH\u2082CH\u2082OH"],["propanone","CH\u2083COCH\u2083","butan-2-one","CH\u2083COCH\u2082CH\u2083"],["ethanoic acid","CH\u2083COOH","methyl ethanoate","CH\u2083COOCH\u2083"]];
  function pairText(p){return p[0]+" ("+p[1]+") and "+p[2]+" ("+p[3]+")";}
  var correct=pairText(pick(ISO));
  var fs=shuffle(FALSE.slice()).map(pairText).filter(function(t){return t!==correct;});
  var ds=fs.slice(0,3);
  var lead=pick(["In a practice set, four pairs of compounds are shown. ","A teacher lists four pairs on the board. ","During a review game, four pairs are displayed. ","In a workbook exercise, four pairs are given. ","A quiz shows four pairs of compounds. ","Four pairs appear in a set of flashcards. "]);
  return mcq(lead+"Which pair of compounds are structural isomers?",correct,ds,
    "Structural isomers share one molecular formula but differ in structure. Check each pair by counting atoms: only the correct pair has the same formula for both compounds, with different structures. Note that one pair shows the same compound written in two ways, which is not isomerism.",
    {pair:correct});
});
// Cut, December 2, 2026 (Chemistry 2202 alignment audit fixes, Group 2, findings F-14 and F-23):
// the heptane (9 isomers) and octane (18 isomers) deals are removed; the guide limits alkane
// structural isomers to up to 6 carbons. Deals for butane, pentane and hexane stay.
E("u3-74-isomer-count",3,["7.4"],2,"gen",function(){
  var D=[["butane","C\u2084H\u2081\u2080",4,2],["pentane","C\u2085H\u2081\u2082",5,3],["hexane","C\u2086H\u2081\u2084",6,5]];
  var it=pick(D); var form=ri(0,2); var ctx=pick(["found in a fuel blend","found in a solvent mixture","listed in a data book","used in an exam review","found in a lab sample","listed in a refinery report"]);
  var prompts=[
    "How many structural isomers does the alkane "+it[0]+" ("+it[1]+"), "+ctx+", have?",
    "The alkane with formula "+it[1]+" is "+ctx+". How many structural isomers does it have?",
    "How many different structural formulas can be drawn for the alkane with "+it[2]+" carbons, "+it[0]+", "+ctx+"?"];
  return numq(prompts[form],it[3],0,
    "Draw the chain in every possible arrangement, avoiding repeats: the straight chain, then shorter chains with branches. "+it[0]+" has "+it[3]+" structural isomers.",
    {alkane:it[0],form:form});
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Count the atoms in one of the shown structures, branches and parentheses included; the isomer framing adds no second task, since the formula is shared by definition.
// LEVELBASIS: u3-74-shared-formula=atom count from a branched condensed structure
E("u3-74-shared-formula",3,["7.4"],2,"gen",function(){
  var PAIRS=[["butane","CH\u2083CH\u2082CH\u2082CH\u2083","2-methylpropane","CH\u2083CH(CH\u2083)CH\u2083","C4H10","C\u2084H\u2081\u2080"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","2-methylbutane","CH\u2083CH(CH\u2083)CH\u2082CH\u2083","C5H12","C\u2085H\u2081\u2082"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","2,2-dimethylpropane","C(CH\u2083)\u2084","C5H12","C\u2085H\u2081\u2082"],["2-methylbutane","CH\u2083CH(CH\u2083)CH\u2082CH\u2083","2,2-dimethylpropane","C(CH\u2083)\u2084","C5H12","C\u2085H\u2081\u2082"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","2-methylpentane","CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083","C6H14","C\u2086H\u2081\u2084"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","3-methylpentane","CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083","C6H14","C\u2086H\u2081\u2084"],["2-methylpentane","CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083","2,2-dimethylbutane","CH\u2083C(CH\u2083)\u2082CH\u2082CH\u2083","C6H14","C\u2086H\u2081\u2084"],["3-methylpentane","CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083","2,3-dimethylbutane","CH\u2083CH(CH\u2083)CH(CH\u2083)CH\u2083","C6H14","C\u2086H\u2081\u2084"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","but-2-ene","CH\u2083CH=CHCH\u2083","C4H8","C\u2084H\u2088"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","2-methylpropene","CH\u2082=C(CH\u2083)CH\u2083","C4H8","C\u2084H\u2088"],["but-2-ene","CH\u2083CH=CHCH\u2083","cyclobutane","(CH\u2082)\u2084 ring","C4H8","C\u2084H\u2088"],["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083","C5H10","C\u2085H\u2081\u2080"],["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","2-methylbut-2-ene","CH\u2083C(CH\u2083)=CHCH\u2083","C5H10","C\u2085H\u2081\u2080"],["pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083","cyclopentane","(CH\u2082)\u2085 ring","C5H10","C\u2085H\u2081\u2080"],["2-methylbut-1-ene","CH\u2082=C(CH\u2083)CH\u2082CH\u2083","3-methylbut-1-ene","CH\u2082=CHCH(CH\u2083)CH\u2083","C5H10","C\u2085H\u2081\u2080"],["propanal","CH\u2083CH\u2082CHO","propanone","CH\u2083COCH\u2083","C3H6O","C\u2083H\u2086O"],["ethanol","CH\u2083CH\u2082OH","methoxymethane","CH\u2083OCH\u2083","C2H6O","C\u2082H\u2086O"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","propan-2-ol","CH\u2083CH(OH)CH\u2083","C3H8O","C\u2083H\u2088O"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","methoxyethane","CH\u2083OCH\u2082CH\u2083","C3H8O","C\u2083H\u2088O"],["ethanoic acid","CH\u2083COOH","methyl methanoate","HCOOCH\u2083","C2H4O2","C\u2082H\u2084O\u2082"]];
  var TRIPLES=[["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","2-methylbutane","CH\u2083CH(CH\u2083)CH\u2082CH\u2083","2,2-dimethylpropane","C(CH\u2083)\u2084","C5H12","C\u2085H\u2081\u2082"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","2-methylpentane","CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083","3-methylpentane","CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083","C6H14","C\u2086H\u2081\u2084"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","propan-2-ol","CH\u2083CH(OH)CH\u2083","methoxyethane","CH\u2083OCH\u2082CH\u2083","C3H8O","C\u2083H\u2088O"]];
  var useTriple=(ri(0,3)===0); var form=ri(0,2);
  if(useTriple){
    var t=pick(TRIPLES);
    var promptT=(form===0)?("The three compounds "+t[1]+", "+t[3]+" and "+t[5]+" are structural isomers of each other. Write the molecular formula they all share."):("Three isomers are shown: "+t[1]+", "+t[3]+", "+t[5]+". Write their shared molecular formula.");
    var qT=textq(promptT,[t[6]],
      "Count the atoms in any one structure, including branch carbons and the hydrogens on each group. All three give the same count, "+t[7]+". Write the formula without subscripts, for example C5H12.",
      {formula:t[6],triple:true});
    var fT=condensedMultiSVG([t[1],t[3],t[5]],null); if(fT)qT.figure=fT;
    return qT;
  }
  var it=pick(PAIRS);
  var prompt=(form===0)?("The compounds "+it[1]+" and "+it[3]+" are structural isomers. Write the molecular formula they share."):((form===1)?("Two structural isomers are shown: "+it[1]+" and "+it[3]+". Write their shared molecular formula."):("Isomers have the same molecular formula. For the pair "+it[1]+" and "+it[3]+", write that shared formula."));
  var q=textq(prompt,[it[4]],
    "Count the atoms in one structure, including every branch. Both structures contain the same atoms, giving "+it[5]+". Write the formula without subscripts, for example C5H12.",
    {formula:it[4],triple:false});
  var f=condensedMultiSVG([it[1],it[3]],null); if(f)q.figure=f;
  return q;
});
E("u3-74-evaluate-claim",3,["7.4"],2,"gen",function(){
  var CASES=[
    {a:"butane",b:"pentane",fa:"C\u2084H\u2081\u2080",fb:"C\u2085H\u2081\u2082",v:"diff"},
    {a:"propane",b:"butane",fa:"C\u2083H\u2088",fb:"C\u2084H\u2081\u2080",v:"diff"},
    {a:"ethene",b:"propene",fa:"C\u2082H\u2084",fb:"C\u2083H\u2086",v:"diff"},
    {a:"ethanol",b:"propan-1-ol",fa:"C\u2082H\u2086O",fb:"C\u2083H\u2088O",v:"diff"},
    {a:"propanone",b:"butan-2-one",fa:"C\u2083H\u2086O",fb:"C\u2084H\u2088O",v:"diff"},
    {a:"methane",b:"ethane",fa:"CH\u2084",fb:"C\u2082H\u2086",v:"diff"},
    {a:"pentane, CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083",b:"pentane, CH\u2083(CH\u2082)\u2083CH\u2083",fa:"C\u2085H\u2081\u2082",fb:"C\u2085H\u2081\u2082",v:"same"},
    {a:"butan-1-ol, CH\u2083CH\u2082CH\u2082CH\u2082OH",b:"butan-1-ol, HOCH\u2082CH\u2082CH\u2082CH\u2083",fa:"C\u2084H\u2081\u2080O",fb:"C\u2084H\u2081\u2080O",v:"same"},
    {a:"butane",b:"2-methylpropane",fa:"C\u2084H\u2081\u2080",fb:"C\u2084H\u2081\u2080",v:"iso"},
    {a:"pentane",b:"2-methylbutane",fa:"C\u2085H\u2081\u2082",fb:"C\u2085H\u2081\u2082",v:"iso"},
    {a:"propanal",b:"propanone",fa:"C\u2083H\u2086O",fb:"C\u2083H\u2086O",v:"iso"},
    {a:"ethanol",b:"methoxymethane",fa:"C\u2082H\u2086O",fb:"C\u2082H\u2086O",v:"iso"},
    {a:"hexane",b:"3-methylpentane",fa:"C\u2086H\u2081\u2084",fb:"C\u2086H\u2081\u2084",v:"iso"},
    {a:"but-1-ene",b:"but-2-ene",fa:"C\u2084H\u2088",fb:"C\u2084H\u2088",v:"iso"}];
  var c=pick(CASES); var ctx=pick(["on a quiz","in a lab report","during group work","in homework"]);
  function stmt(v){
    if(v==="iso"){return "The claim is correct: both compounds have the formula "+c.fa+" but different structures";}
    if(v==="same"){return "The claim is incorrect: the two writings show the same compound, not two different structures";}
    return "The claim is incorrect: the formulas differ, "+c.fa+" and "+c.fb+", so they cannot be isomers";
  }
  var correct=stmt(c.v);
  var others=["iso","same","diff"].filter(function(v){return v!==c.v;}).map(stmt);
  var extra="The claim is correct: both compounds have the formula "+c.fa+" and identical structures";
  if(extra===correct){extra="The claim is incorrect: isomers must have different formulas";}
  var ds=shuffle(others.concat([extra])).slice(0,3);
  return mcq("A student claims "+ctx+" that "+c.a+" and "+c.b+" are structural isomers. Which statement correctly evaluates the claim?",
    correct,ds,
    "Isomers must have the same molecular formula and different structures. Here the correct evaluation is: "+correct+".",
    {verdict:c.v,ctx:ctx});
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Compare the two molecular formulas and the two connectivities: the taught isomer check under 7.4, including the same-compound-drawn-twice case.
// LEVELBASIS: u3-74-relationship=compare formulas and connectivity, the 7.4 isomer check
E("u3-74-relationship",3,["7.4"],2,"gen",function(){
  var SAME=[["butane (CH\u2083CH\u2082CH\u2082CH\u2083)","butane (CH\u2083(CH\u2082)\u2082CH\u2083)"],["2-methylpentane (CH\u2083CH(CH\u2083)CH\u2082CH\u2082CH\u2083)","2-methylpentane (CH\u2083CH\u2082CH\u2082CH(CH\u2083)CH\u2083)"],["propan-1-ol (CH\u2083CH\u2082CH\u2082OH)","propan-1-ol (HOCH\u2082CH\u2082CH\u2083)"],["pentane (CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083)","pentane (CH\u2083(CH\u2082)\u2083CH\u2083)"]];
  var ISO=[["butane (CH\u2083CH\u2082CH\u2082CH\u2083)","2-methylpropane (CH\u2083CH(CH\u2083)CH\u2083)"],["pentane (CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083)","2-methylbutane (CH\u2083CH(CH\u2083)CH\u2082CH\u2083)"],["hexane (CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083)","3-methylpentane (CH\u2083CH\u2082CH(CH\u2083)CH\u2082CH\u2083)"],["but-1-ene (CH\u2082=CHCH\u2082CH\u2083)","but-2-ene (CH\u2083CH=CHCH\u2083)"],["propanal (CH\u2083CH\u2082CHO)","propanone (CH\u2083COCH\u2083)"],["ethanol (CH\u2083CH\u2082OH)","methoxymethane (CH\u2083OCH\u2083)"],["propan-1-ol (CH\u2083CH\u2082CH\u2082OH)","methoxyethane (CH\u2083OCH\u2082CH\u2083)"],["pent-1-ene (CH\u2082=CHCH\u2082CH\u2082CH\u2083)","pent-2-ene (CH\u2083CH=CHCH\u2082CH\u2083)"]];
  var DIFF=[["butane (CH\u2083CH\u2082CH\u2082CH\u2083)","pentane (CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083)"],["propene (CH\u2082=CHCH\u2083)","but-1-ene (CH\u2082=CHCH\u2082CH\u2083)"],["ethanol (CH\u2083CH\u2082OH)","propanal (CH\u2083CH\u2082CHO)"],["propane (CH\u2083CH\u2082CH\u2083)","propene (CH\u2082=CHCH\u2083)"],["methane (CH\u2084)","ethane (CH\u2083CH\u2083)"],["ethanoic acid (CH\u2083COOH)","methyl ethanoate (CH\u2083COOCH\u2083)"],["propanone (CH\u2083COCH\u2083)","butan-2-one (CH\u2083COCH\u2082CH\u2083)"],["cyclohexane ((CH\u2082)\u2086 ring)","benzene (C\u2086H\u2086 ring)"]];
  var cat=pick(["same","iso","diff"]); var pair=pick(cat==="same"?SAME:(cat==="iso"?ISO:DIFF));
  var S={
    same:"They are the same compound: same formula and same structure",
    iso:"They are structural isomers: same formula, different structure",
    diff:"They are not isomers: the molecular formulas are different",
    trap:"They are structural isomers: same structure but different formulas"};
  var form=ri(0,2);
  var prompt=(form===0)?("How are these two compounds related: "+pair[0]+" and "+pair[1]+"?"):((form===1)?("Two compounds are shown: "+pair[0]+" and "+pair[1]+". Which statement describes their relationship?"):("Decide how these compounds are related: "+pair[0]+" and "+pair[1]+"."));
  var ds=[S.same,S.iso,S.diff,S.trap].filter(function(x){return x!==S[cat];});
  var q=mcq(prompt,S[cat],ds,
    "Compare the molecular formulas first, then the structures. For this pair the correct description is: "+S[cat]+".",
    {pair:pair[0],cat:cat,form:form});
  function structOf(s){return s.slice(s.indexOf("(")+1,s.lastIndexOf(")"));}
  var f=condensedPairSVG(structOf(pair[0]),structOf(pair[1])); if(f)q.figure=f;
  return q;
});

/* 7.5 Aromatic compounds */
E("u3-75-benzene-basics",3,["7.5"],1,"gen",function(){
  var CTX=[["benzene",6,6],["methylbenzene",7,5],["ethylbenzene",8,5],["chlorobenzene",6,5],["bromobenzene",6,5],["propylbenzene",9,5]];
  var c=pick(CTX); var t=ri(0,8);
  var solB="Benzene, C\u2086H\u2086, has a flat ring of six carbon atoms, each bonded to one hydrogen. Its derivatives keep the six carbon ring and replace one or more ring hydrogens with other groups.";
  if(t===0){var ds0=shuffle(["4","5","7","8"]).slice(0,3); return mcq("How many carbon atoms are in the ring of "+c[0]+"?","6",ds0,solB+" In "+c[0]+" the ring still has six carbons.",{ctx:c[0],t:t});}
  if(t===1){return mcq(c[0]+" belongs to which family of organic compounds?","aromatic",["alkane","alkene","alcohol"],solB+" A compound containing a benzene ring is aromatic.",{ctx:c[0],t:t});}
  if(t===2){return mcq("The ring in "+c[0]+" is best described as:","a flat ring of six carbon atoms",["a flat ring of five carbon atoms","a chain of six carbon atoms","a ring of six carbon and six oxygen atoms"],solB,{ctx:c[0],t:t});}
  if(t===3){return mcq("In the usual drawing of the ring in "+c[0]+", the ring is drawn as:","a hexagon with a circle inside",["a pentagon with a circle inside","a hexagon with a cross inside","a square with a circle inside"],solB+" The circle represents the shared ring of bonding electrons in the benzene ring.",{ctx:c[0],t:t});}
  if(t===4){var ds4=shuffle(["5","7","12"]).slice(0,3); return mcq("Counting only the atoms in the ring itself, how many atoms make up the ring in "+c[0]+"?","6",ds4,solB+" Only the six ring carbons count; attached hydrogens and side groups are outside the ring.",{ctx:c[0],t:t});}
  if(t===5){return mcq(c[0]+" is classified as aromatic because it contains:","a benzene ring",["a carbon to carbon triple bond","a hydroxyl group","a carboxyl group"],solB,{ctx:c[0],t:t});}
  if(t===6){return mcq("The six carbons in "+c[0]+" are joined to each other in:","a closed ring",["an open chain","a branched chain","separate pairs"],solB,{ctx:c[0],t:t});}
  if(t===7){var cand=[c[1]+1,c[1]-1,c[1]+2,12,5].filter(function(x,i,a){return x!==c[1]&&x>0&&a.indexOf(x)===i;}); var ds7=shuffle(cand).slice(0,3); return mcq("How many carbon atoms in total does one molecule of "+c[0]+" contain?",String(c[1]),ds7.map(String),solB+" Counting the ring carbons plus any carbons in side groups, "+c[0]+" has "+c[1]+" carbons in total.",{ctx:c[0],t:t});}
  var pool=["4","5","6","7"].filter(function(x){return x!==String(c[2]);});
  return mcq("How many hydrogen atoms are attached directly to ring carbons in "+c[0]+"?",String(c[2]),pool,solB+" In "+c[0]+", "+c[2]+" hydrogens sit on ring carbons; the remaining ring carbon or carbons carry side groups instead.",{ctx:c[0],t:t});
});
E("u3-75-name-derivative",3,["7.5"],2,"gen",function(){
  var T=[["benzene","six carbon ring, C\u2086H\u2086","C\u2086H\u2086"],["methylbenzene","C\u2086H\u2085CH\u2083","C\u2087H\u2088"],["ethylbenzene","C\u2086H\u2085CH\u2082CH\u2083","C\u2088H\u2081\u2080"],["propylbenzene","C\u2086H\u2085CH\u2082CH\u2082CH\u2083","C\u2089H\u2081\u2082"],["chlorobenzene","C\u2086H\u2085Cl","C\u2086H\u2085Cl"],["bromobenzene","C\u2086H\u2085Br","C\u2086H\u2085Br"],["fluorobenzene","C\u2086H\u2085F","C\u2086H\u2085F"],["iodobenzene","C\u2086H\u2085I","C\u2086H\u2085I"]];
  var it=pick(T); var mode=ri(0,3); var ph=pick([""," A sample in the lab is identified from its structure."," The compound is a simple derivative of benzene."]);
  var names=T.map(function(x){return x[0];}); var structs=T.map(function(x){return x[1];}); var forms=T.map(function(x){return x[2];});
  var sol="Simple benzene derivatives are named for the group that replaces a ring hydrogen. "+it[0]+" has the structure "+it[1]+" and formula "+it[2]+".";
  if(mode===0){var q0=mcq("What is the name of the compound with structure "+it[1]+"?"+ph,it[0],shuffle(names.filter(function(x){return x!==it[0];})).slice(0,3),sol,{mode:mode,compound:it[0],shape:["structure-to-name","name-to-structure","name-to-formula","formula-to-structure"][mode]}); var f0=condensedStructureSVG(it[1]); if(f0)q0.figure=f0; return q0;}
  if(mode===1){return mcq("Which structure matches the name "+it[0]+"?"+ph,it[1],shuffle(structs.filter(function(x){return x!==it[1];})).slice(0,3),sol,{mode:mode,compound:it[0],shape:["structure-to-name","name-to-structure","name-to-formula","formula-to-structure"][mode]});}
  if(mode===2){return mcq("Which molecular formula matches "+it[0]+"?"+ph,it[2],shuffle(forms.filter(function(x){return x!==it[2];})).slice(0,3),sol,{mode:mode,compound:it[0],shape:["structure-to-name","name-to-structure","name-to-formula","formula-to-structure"][mode]});}
  return mcq("A compound has the molecular formula "+it[2]+". Which structure could it have?"+ph,it[1],shuffle(structs.filter(function(x){return x!==it[1];})).slice(0,3),sol,{mode:mode,compound:it[0],shape:["structure-to-name","name-to-structure","name-to-formula","formula-to-structure"][mode]});
});
E("u3-75-aromatic-formula",3,["7.5"],2,"gen",function(){
  var T=[["benzene","C6H6","C\u2086H\u2086",null],["methylbenzene","C7H8","C\u2087H\u2088","C\u2086H\u2085CH\u2083"],["ethylbenzene","C8H10","C\u2088H\u2081\u2080","C\u2086H\u2085CH\u2082CH\u2083"],["propylbenzene","C9H12","C\u2089H\u2081\u2082","C\u2086H\u2085CH\u2082CH\u2082CH\u2083"],["chlorobenzene","C6H5Cl","C\u2086H\u2085Cl","C\u2086H\u2085Cl"],["bromobenzene","C6H5Br","C\u2086H\u2085Br","C\u2086H\u2085Br"],["fluorobenzene","C6H5F","C\u2086H\u2085F","C\u2086H\u2085F"],["iodobenzene","C6H5I","C\u2086H\u2085I","C\u2086H\u2085I"],["1,2-dimethylbenzene","C8H10","C\u2088H\u2081\u2080","C\u2086H\u2084(CH\u2083)\u2082"],["1,3-dimethylbenzene","C8H10","C\u2088H\u2081\u2080","C\u2086H\u2084(CH\u2083)\u2082"],["1,4-dimethylbenzene","C8H10","C\u2088H\u2081\u2080","C\u2086H\u2084(CH\u2083)\u2082"],["chloromethylbenzene","C7H7Cl","C\u2087H\u2087Cl","C\u2086H\u2085CH\u2082Cl"],["1,2-dichlorobenzene","C6H4Cl2","C\u2086H\u2084Cl\u2082","C\u2086H\u2084Cl\u2082"],["1,3-dichlorobenzene","C6H4Cl2","C\u2086H\u2084Cl\u2082","C\u2086H\u2084Cl\u2082"],["1,4-dichlorobenzene","C6H4Cl2","C\u2086H\u2084Cl\u2082","C\u2086H\u2084Cl\u2082"]];
  var it=pick(T); var form=ri(0,2); var pre=pick(["","","Review question: ","Inventory check: "]);
  var prompt="";
  if(it[3]&&form===2){prompt="A compound has the condensed structure "+it[3]+". Write its molecular formula.";}
  else if(form===0){prompt="Write the molecular formula of "+it[0]+".";}
  else if(form===1){prompt="Give the molecular formula of "+it[0]+", the aromatic compound.";}
  else{prompt="Write the molecular formula of "+it[0]+".";}
  prompt=pre+prompt;
  var q=textq(prompt,[it[1]],
    "Start from the benzene ring, C\u2086H\u2086. Each group that replaces a ring hydrogen removes one H and adds its own atoms. Counting all atoms in "+it[0]+" gives "+it[2]+". Write the formula without subscripts, keeping the order C, then H, then other elements, for example C7H8.",
    {name:it[0],form:form,shape:(it[3]&&form===2)?"structure-to-formula":"name-to-formula"});
  if(it[3]&&form===2){var f=condensedStructureSVG(it[3]); if(f)q.figure=f;}
  return q;
});
E("u3-75-aromatic-or-aliphatic",3,["7.5"],2,"gen",function(){
  var AROM=[["benzene","six carbon ring, C\u2086H\u2086","C\u2086H\u2086"],["methylbenzene","C\u2086H\u2085CH\u2083","C\u2087H\u2088"],["ethylbenzene","C\u2086H\u2085CH\u2082CH\u2083","C\u2088H\u2081\u2080"],["propylbenzene","C\u2086H\u2085CH\u2082CH\u2082CH\u2083","C\u2089H\u2081\u2082"],["chlorobenzene","C\u2086H\u2085Cl","C\u2086H\u2085Cl"],["bromobenzene","C\u2086H\u2085Br","C\u2086H\u2085Br"],["fluorobenzene","C\u2086H\u2085F","C\u2086H\u2085F"],["iodobenzene","C\u2086H\u2085I","C\u2086H\u2085I"]];
  var ALI=[["propane","CH\u2083CH\u2082CH\u2083","C\u2083H\u2088"],["pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083","C\u2085H\u2081\u2082"],["hexane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","C\u2086H\u2081\u2084"],["heptane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2082CH\u2082CH\u2083","C\u2087H\u2081\u2086"],["propene","CH\u2082=CHCH\u2083","C\u2083H\u2086"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","C\u2084H\u2088"],["pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083","C\u2085H\u2081\u2080"],["propyne","CH\u2083C\u2261CH","C\u2083H\u2084"],["but-2-yne","CH\u2083C\u2261CCH\u2083","C\u2084H\u2086"],["cyclohexane","(CH\u2082)\u2086 ring","C\u2086H\u2081\u2082"],["cyclopentane","(CH\u2082)\u2085 ring","C\u2085H\u2081\u2080"]];
  var arom=(ri(0,1)===0); var it=pick(arom?AROM:ALI); var rep=ri(0,2);
  var shown=(rep===0)?it[0]:((rep===1)?it[1]:it[2]);
  var correct=arom?"An aromatic compound":"An aliphatic hydrocarbon";
  var ds=[arom?"An aliphatic hydrocarbon":"An aromatic compound","An aliphatic derivative","An inorganic compound"];
  var q=mcq("How is the compound "+shown+" classified?",correct,ds,
    (arom?"Aromatic compounds contain a benzene ring. ":"Aliphatic compounds are chains or non benzene rings, with no benzene ring present. ")+"The compound shown is "+it[0]+", so it is "+(arom?"aromatic.":"aliphatic."),
    {compound:it[0],arom:arom,rep:rep,shape:["name","structure","formula"][rep]});
  if(rep===1){var f=condensedStructureSVG(it[1]); if(f)q.figure=f;}
  return q;
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 1. Every variant is decided by one recalled distinction (a benzene ring makes a compound aromatic) or by one subtraction from the two formulas given in the stem.
// LEVELBASIS: u3-75-benzene-compare=one recalled aromatic distinction, or one subtraction from given formulas
E("u3-75-benzene-compare",3,["7.5"],1,"gen",function(){
  var PAIRS=[
    ["benzene","C\u2086H\u2086","cyclohexane","C\u2086H\u2081\u2082",6],
    ["benzene","C\u2086H\u2086","hexane","C\u2086H\u2081\u2084",8],
    ["benzene","C\u2086H\u2086","hex-1-ene","C\u2086H\u2081\u2082",6],
    ["methylbenzene","C\u2087H\u2088","methylcyclohexane","C\u2087H\u2081\u2084",6],
    ["benzene","C\u2086H\u2086","cyclohexene","C\u2086H\u2081\u2080",4]];
  var p=pick(PAIRS); var angle=ri(0,3); var ctx=pick(["in a solvent comparison","in a fuels data table","during a classification exercise"]);
  var lead="Consider "+p[0]+" ("+p[1]+") and "+p[2]+" ("+p[3]+"), compared "+ctx+". ";
  if(angle===0){
    var cand=[p[4]+2,p[4]-2,p[4]+4,p[4]+1].filter(function(x,i,a){return x!==p[4]&&x>0&&a.indexOf(x)===i;});
    return mcq(lead+"How many more hydrogen atoms does one molecule of "+p[2]+" have than one molecule of "+p[0]+"?",
      String(p[4]),shuffle(cand).slice(0,3).map(String),
      "Subtract the hydrogen counts in the two formulas: "+p[3]+" minus "+p[1]+" gives a difference of "+p[4]+" hydrogens. The aromatic ring holds far fewer hydrogens than a saturated ring or chain with the same carbons.",
      {pair:p[0],angle:angle});
  }
  if(angle===1){
    return mcq(lead+"Which statement about the two compounds is correct?",
      p[0]+" is aromatic and "+p[2]+" is aliphatic",
      [p[0]+" is aliphatic and "+p[2]+" is aromatic","Both compounds are aromatic","Both compounds are aliphatic"],
      "Only compounds with a benzene ring are aromatic. "+p[0]+" contains the benzene ring, while "+p[2]+" is a chain or a non benzene ring, so it is aliphatic.",
      {pair:p[0],angle:angle});
  }
  if(angle===2){
    return mcq(lead+"Which of the two compounds is the aromatic one?",p[0],[p[2],"Both of them","Neither of them"],
      "The aromatic compound is the one built on a benzene ring: "+p[0]+". The other compound, "+p[2]+", is aliphatic.",
      {pair:p[0],angle:angle});
  }
  return mcq(lead+"Which statement explains the hydrogen counts of the two compounds?",
    "The benzene ring in "+p[0]+" is unsaturated, so "+p[0]+" holds fewer hydrogens than "+p[2],
    ["The benzene ring in "+p[0]+" is saturated, so "+p[0]+" holds more hydrogens than "+p[2],"Both compounds are saturated, so their hydrogen counts should be equal","The ring in "+p[2]+" contains a benzene ring, so "+p[2]+" holds fewer hydrogens"],
    "A benzene ring is highly unsaturated: its six carbons hold only six hydrogens in benzene itself. A saturated ring or chain with the same carbons holds more hydrogens, as the formulas "+p[1]+" and "+p[3]+" show.",
    {pair:p[0],angle:angle});
});

/* 7.6 Hydrocarbon derivatives */
E("u3-76-group-id",3,["7.6"],1,"gen",function(){
  var DV=[["methanol","CH\u2083OH","alcohol","CH\u2084O"],["ethanol","CH\u2083CH\u2082OH","alcohol","C\u2082H\u2086O"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH","alcohol","C\u2083H\u2088O"],["propan-2-ol","CH\u2083CH(OH)CH\u2083","alcohol","C\u2083H\u2088O"],["butan-1-ol","CH\u2083CH\u2082CH\u2082CH\u2082OH","alcohol","C\u2084H\u2081\u2080O"],["methanoic acid","HCOOH","carboxylic acid","CH\u2082O\u2082"],["ethanoic acid","CH\u2083COOH","carboxylic acid","C\u2082H\u2084O\u2082"],["propanoic acid","CH\u2083CH\u2082COOH","carboxylic acid","C\u2083H\u2086O\u2082"],["butanoic acid","CH\u2083CH\u2082CH\u2082COOH","carboxylic acid","C\u2084H\u2088O\u2082"],["methyl methanoate","HCOOCH\u2083","ester","C\u2082H\u2084O\u2082"],["methyl ethanoate","CH\u2083COOCH\u2083","ester","C\u2083H\u2086O\u2082"],["ethyl ethanoate","CH\u2083COOCH\u2082CH\u2083","ester","C\u2084H\u2088O\u2082"],["ethyl methanoate","HCOOCH\u2082CH\u2083","ester","C\u2083H\u2086O\u2082"],["methyl propanoate","CH\u2083CH\u2082COOCH\u2083","ester","C\u2084H\u2088O\u2082"],["methanal","HCHO","aldehyde","CH\u2082O"],["ethanal","CH\u2083CHO","aldehyde","C\u2082H\u2084O"],["propanal","CH\u2083CH\u2082CHO","aldehyde","C\u2083H\u2086O"],["butanal","CH\u2083CH\u2082CH\u2082CHO","aldehyde","C\u2084H\u2088O"],["propanone","CH\u2083COCH\u2083","ketone","C\u2083H\u2086O"],["butan-2-one","CH\u2083COCH\u2082CH\u2083","ketone","C\u2084H\u2088O"],["pentan-3-one","CH\u2083CH\u2082COCH\u2082CH\u2083","ketone","C\u2085H\u2081\u2080O"],["pentan-2-one","CH\u2083COCH\u2082CH\u2082CH\u2083","ketone","C\u2085H\u2081\u2080O"],["methoxymethane","CH\u2083OCH\u2083","ether","C\u2082H\u2086O"],["methoxyethane","CH\u2083OCH\u2082CH\u2083","ether","C\u2083H\u2088O"],["ethoxyethane","CH\u2083CH\u2082OCH\u2082CH\u2083","ether","C\u2084H\u2081\u2080O"],["methylamine","CH\u2083NH\u2082","amine","CH\u2085N"],["ethylamine","CH\u2083CH\u2082NH\u2082","amine","C\u2082H\u2087N"],["propylamine","CH\u2083CH\u2082CH\u2082NH\u2082","amine","C\u2083H\u2089N"],["ethanamide","CH\u2083CONH\u2082","amide","C\u2082H\u2085NO"],["propanamide","CH\u2083CH\u2082CONH\u2082","amide","C\u2083H\u2087NO"],["chloromethane","CH\u2083Cl","halogen compound","CH\u2083Cl"],["chloroethane","CH\u2083CH\u2082Cl","halogen compound","C\u2082H\u2085Cl"],["bromoethane","CH\u2083CH\u2082Br","halogen compound","C\u2082H\u2085Br"],["2-chloropropane","CH\u2083CHClCH\u2083","halogen compound","C\u2083H\u2087Cl"]];
  var GRP={"alcohol":"hydroxyl group, -OH","carboxylic acid":"carboxyl group, -COOH","ester":"ester group, -COO-","aldehyde":"aldehyde group, -CHO","ketone":"ketone group, C=O within the chain","ether":"ether linkage, C-O-C","amine":"amino group, -NH\u2082","amide":"amide group, -CONH\u2082","halogen compound":"a halogen atom bonded to carbon"};
  var it=pick(DV); var form=ri(0,1);
  var shown=(form===0)?it[1]:it[1]+", formula "+it[3];
  var labels=Object.keys(GRP).map(function(k){return GRP[k];});
  var correct=GRP[it[2]];
  var ds=shuffle(labels.filter(function(x){return x!==correct;})).slice(0,3);
  var q=mcq("Which functional group is present in "+shown+"?",correct,ds,
    "Look for the atom pattern that is not part of the hydrocarbon backbone. In "+it[1]+" the functional group is the "+correct+", which makes the compound a member of the "+it[2]+" family.",
    {compound:it[0],form:form});
  var f=condensedStructureSVG(it[1]); if(f)q.figure=f;
  return q;
});
// Audit fix Dec 2, 2026 (F-27): amine keys rekeyed from the alkylamine
// forms (methylamine, ethylamine, propylamine) to the PIN forms the
// guide mandates (methanamine, ethanamine, propan-1-amine).
E("u3-76-name-derivative",3,["7.6"],2,"gen",function(){
  var DV=[["methanol","CH\u2083OH"],["ethanol","CH\u2083CH\u2082OH"],["propan-1-ol","CH\u2083CH\u2082CH\u2082OH"],["propan-2-ol","CH\u2083CH(OH)CH\u2083"],["butan-1-ol","CH\u2083CH\u2082CH\u2082CH\u2082OH"],["methanoic acid","HCOOH"],["ethanoic acid","CH\u2083COOH"],["propanoic acid","CH\u2083CH\u2082COOH"],["butanoic acid","CH\u2083CH\u2082CH\u2082COOH"],["methyl methanoate","HCOOCH\u2083"],["methyl ethanoate","CH\u2083COOCH\u2083"],["ethyl ethanoate","CH\u2083COOCH\u2082CH\u2083"],["ethyl methanoate","HCOOCH\u2082CH\u2083"],["methyl propanoate","CH\u2083CH\u2082COOCH\u2083"],["methanal","HCHO"],["ethanal","CH\u2083CHO"],["propanal","CH\u2083CH\u2082CHO"],["butanal","CH\u2083CH\u2082CH\u2082CHO"],["propanone","CH\u2083COCH\u2083"],["butan-2-one","CH\u2083COCH\u2082CH\u2083"],["pentan-3-one","CH\u2083CH\u2082COCH\u2082CH\u2083"],["pentan-2-one","CH\u2083COCH\u2082CH\u2082CH\u2083"],["methoxymethane","CH\u2083OCH\u2083"],["methoxyethane","CH\u2083OCH\u2082CH\u2083"],["ethoxyethane","CH\u2083CH\u2082OCH\u2082CH\u2083"],["methanamine","CH\u2083NH\u2082"],["ethanamine","CH\u2083CH\u2082NH\u2082"],["propan-1-amine","CH\u2083CH\u2082CH\u2082NH\u2082"],["ethanamide","CH\u2083CONH\u2082"],["propanamide","CH\u2083CH\u2082CONH\u2082"],["chloromethane","CH\u2083Cl"],["chloroethane","CH\u2083CH\u2082Cl"],["bromoethane","CH\u2083CH\u2082Br"],["2-chloropropane","CH\u2083CHClCH\u2083"]];
  var it=pick(DV); var mode=ri(0,1);
  var names=DV.map(function(x){return x[0];}); var structs=DV.map(function(x){return x[1];});
  if(mode===0){
    var q=mcq("What is the name of the compound "+it[1]+"?",it[0],shuffle(names.filter(function(x){return x!==it[0];})).slice(0,3),
      "Name the parent chain, then add the ending for the functional group present. The structure "+it[1]+" is "+it[0]+".",
      {mode:mode,compound:it[0],shape:mode===0?"structure-to-name":"name-to-structure"});
    var f=condensedStructureSVG(it[1]); if(f)q.figure=f;
    return q;
  }
  return mcq("Which condensed structure matches the name "+it[0]+"?",it[1],shuffle(structs.filter(function(x){return x!==it[1];})).slice(0,3),
    "Build the chain named in "+it[0]+" and place its functional group as the name requires. The matching structure is "+it[1]+".",
    {mode:mode,compound:it[0],shape:mode===0?"structure-to-name":"name-to-structure"});
});
E("u3-76-deriv-formula",3,["7.6"],2,"gen",function(){
  var DV=[["methanol","CH4O","CH\u2084O"],["ethanol","C2H6O","C\u2082H\u2086O"],["propan-1-ol","C3H8O","C\u2083H\u2088O"],["propan-2-ol","C3H8O","C\u2083H\u2088O"],["butan-1-ol","C4H10O","C\u2084H\u2081\u2080O"],["methanoic acid","CH2O2","CH\u2082O\u2082"],["ethanoic acid","C2H4O2","C\u2082H\u2084O\u2082"],["propanoic acid","C3H6O2","C\u2083H\u2086O\u2082"],["butanoic acid","C4H8O2","C\u2084H\u2088O\u2082"],["methyl methanoate","C2H4O2","C\u2082H\u2084O\u2082"],["methyl ethanoate","C3H6O2","C\u2083H\u2086O\u2082"],["ethyl ethanoate","C4H8O2","C\u2084H\u2088O\u2082"],["ethyl methanoate","C3H6O2","C\u2083H\u2086O\u2082"],["methyl propanoate","C4H8O2","C\u2084H\u2088O\u2082"],["methanal","CH2O","CH\u2082O"],["ethanal","C2H4O","C\u2082H\u2084O"],["propanal","C3H6O","C\u2083H\u2086O"],["butanal","C4H8O","C\u2084H\u2088O"],["propanone","C3H6O","C\u2083H\u2086O"],["butan-2-one","C4H8O","C\u2084H\u2088O"],["pentan-3-one","C5H10O","C\u2085H\u2081\u2080O"],["pentan-2-one","C5H10O","C\u2085H\u2081\u2080O"],["methoxymethane","C2H6O","C\u2082H\u2086O"],["methoxyethane","C3H8O","C\u2083H\u2088O"],["ethoxyethane","C4H10O","C\u2084H\u2081\u2080O"],["methylamine","CH5N","CH\u2085N"],["ethylamine","C2H7N","C\u2082H\u2087N"],["propylamine","C3H9N","C\u2083H\u2089N"],["ethanamide","C2H5NO","C\u2082H\u2085NO"],["propanamide","C3H7NO","C\u2083H\u2087NO"],["chloromethane","CH3Cl","CH\u2083Cl"],["chloroethane","C2H5Cl","C\u2082H\u2085Cl"],["bromoethane","C2H5Br","C\u2082H\u2085Br"],["2-chloropropane","C3H7Cl","C\u2083H\u2087Cl"]];
  var it=pick(DV); var form=ri(0,1);
  var prompt=(form===0)?("Write the molecular formula of "+it[0]+"."):("Give the molecular formula of "+it[0]+", counting every atom, including oxygen or nitrogen where present.");
  return textq(prompt,[it[1]],
    "Build the structure of "+it[0]+" from its name and count each element. The molecular formula is "+it[2]+". Write it without subscripts, in the order C, then H, then other elements, for example C3H6O2.",
    {name:it[0],form:form});
});
E("u3-76-ester-naming",3,["7.6"],2,"gen",function(){
  var ACIDS=[["methanoate","H","methanoic acid"],["ethanoate","CH\u2083","ethanoic acid"],["propanoate","CH\u2083CH\u2082","propanoic acid"],["butanoate","CH\u2083CH\u2082CH\u2082","butanoic acid"]];
  var ALKYL=[["methyl","CH\u2083","methanol"],["ethyl","CH\u2082CH\u2083","ethanol"],["propyl","CH\u2082CH\u2082CH\u2083","propan-1-ol"],["butyl","CH\u2082CH\u2082CH\u2082CH\u2083","butan-1-ol"]];
  var a=pick(ACIDS); var al=pick(ALKYL);
  var struct=a[1]+"COO"+al[1]; var name=al[0]+" "+a[0]; var mode=ri(0,3);
  var allNames=[]; var allStructs=[];
  ACIDS.forEach(function(x){ALKYL.forEach(function(y){allNames.push(y[0]+" "+x[0]); allStructs.push(x[1]+"COO"+y[1]);});});
  var sol="Esters are named in two parts: the alkyl group from the alcohol first, then the acid part ending in oate. "+name+" comes from "+al[2]+" and "+a[2]+", and its structure is "+struct+".";
  if(mode===0){var q0=mcq("What is the name of the ester "+struct+"?",name,shuffle(allNames.filter(function(x){return x!==name;})).slice(0,3),sol,{mode:mode,ester:name,shape:["structure-to-name","name-to-structure","which-alcohol","which-acid"][mode]}); var f0=condensedStructureSVG(struct); if(f0)q0.figure=f0; return q0;}
  if(mode===1){return mcq("Which structure matches the ester "+name+"?",struct,shuffle(allStructs.filter(function(x){return x!==struct;})).slice(0,3),sol,{mode:mode,ester:name,shape:["structure-to-name","name-to-structure","which-alcohol","which-acid"][mode]});}
  if(mode===2){var q2=mcq("The ester "+struct+" ("+name+") was made by esterification. Which alcohol was one of the reactants?",al[2],shuffle(ALKYL.map(function(x){return x[2];}).filter(function(x){return x!==al[2];})).slice(0,3),sol,{mode:mode,ester:name,shape:["structure-to-name","name-to-structure","which-alcohol","which-acid"][mode]}); var f2=condensedStructureSVG(struct); if(f2)q2.figure=f2; return q2;}
  var q3=mcq("The ester "+struct+" ("+name+") was made by esterification. Which carboxylic acid was one of the reactants?",a[2],shuffle(ACIDS.map(function(x){return x[2];}).filter(function(x){return x!==a[2];})).slice(0,3),sol,{mode:mode,ester:name,shape:["structure-to-name","name-to-structure","which-alcohol","which-acid"][mode]}); var f3=condensedStructureSVG(struct); if(f3)q3.figure=f3; return q3;
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. One taught check decides every deal: what else the carbonyl carbon is bonded to (a hydrogen, a hydroxyl group, an alkoxy group, or two carbons).
// LEVELBASIS: u3-76-carbonyl-choice=identify the carbonyl family from the carbonyl carbon's other bonds
E("u3-76-carbonyl-choice",3,["7.6"],2,"gen",function(){
  var ITEMS=[
    ["CH\u2083COOH","C\u2082H\u2084O\u2082","carboxylic acid","it has a -COOH group, with an -OH on the carbonyl carbon"],
    ["CH\u2083CH\u2082COOH","C\u2083H\u2086O\u2082","carboxylic acid","it has a -COOH group, with an -OH on the carbonyl carbon"],
    ["HCOOH","CH\u2082O\u2082","carboxylic acid","it has a -COOH group, with an -OH on the carbonyl carbon"],
    ["CH\u2083CH\u2082CH\u2082COOH","C\u2084H\u2088O\u2082","carboxylic acid","it has a -COOH group, with an -OH on the carbonyl carbon"],
    ["CH\u2083COOCH\u2083","C\u2083H\u2086O\u2082","ester","the carbonyl carbon is bonded to an -OR group, giving a -COO- linkage"],
    ["CH\u2083COOCH\u2082CH\u2083","C\u2084H\u2088O\u2082","ester","the carbonyl carbon is bonded to an -OR group, giving a -COO- linkage"],
    ["HCOOCH\u2083","C\u2082H\u2084O\u2082","ester","the carbonyl carbon is bonded to an -OR group, giving a -COO- linkage"],
    ["HCOOCH\u2082CH\u2083","C\u2083H\u2086O\u2082","ester","the carbonyl carbon is bonded to an -OR group, giving a -COO- linkage"],
    ["CH\u2083CH\u2082COOCH\u2083","C\u2084H\u2088O\u2082","ester","the carbonyl carbon is bonded to an -OR group, giving a -COO- linkage"],
    ["HCHO","CH\u2082O","aldehyde","the carbonyl carbon is at the end of the chain and bonded to a hydrogen"],
    ["CH\u2083CHO","C\u2082H\u2084O","aldehyde","the carbonyl carbon is at the end of the chain and bonded to a hydrogen"],
    ["CH\u2083CH\u2082CHO","C\u2083H\u2086O","aldehyde","the carbonyl carbon is at the end of the chain and bonded to a hydrogen"],
    ["CH\u2083CH\u2082CH\u2082CHO","C\u2084H\u2088O","aldehyde","the carbonyl carbon is at the end of the chain and bonded to a hydrogen"],
    ["CH\u2083COCH\u2083","C\u2083H\u2086O","ketone","the carbonyl carbon is bonded to two other carbon atoms"],
    ["CH\u2083COCH\u2082CH\u2083","C\u2084H\u2088O","ketone","the carbonyl carbon is bonded to two other carbon atoms"],
    ["CH\u2083CH\u2082COCH\u2082CH\u2083","C\u2085H\u2081\u2080O","ketone","the carbonyl carbon is bonded to two other carbon atoms"],
    ["CH\u2083COCH\u2082CH\u2082CH\u2083","C\u2085H\u2081\u2080O","ketone","the carbonyl carbon is bonded to two other carbon atoms"]];
  var REASONS={"carboxylic acid":"it has a -COOH group, with an -OH on the carbonyl carbon","ester":"the carbonyl carbon is bonded to an -OR group, giving a -COO- linkage","aldehyde":"the carbonyl carbon is at the end of the chain and bonded to a hydrogen","ketone":"the carbonyl carbon is bonded to two other carbon atoms"};
  var it=pick(ITEMS); var form=ri(0,2);
  var shown=(form===0)?it[0]:((form===1)?it[0]+", formula "+it[1]:it[0]+", which contains a C=O group");
  var correct="It is a member of the "+it[2]+" family, because "+it[3];
  var fams=["carboxylic acid","ester","aldehyde","ketone"].filter(function(f){return f!==it[2];});
  var ds=fams.map(function(f){return "It is a member of the "+f+" family, because "+REASONS[f];});
  var q=mcq("A compound has the structure "+shown+". Which statement about it is correct?",correct,ds,
    "All four families contain a C=O group, so the deciding detail is what else the carbonyl carbon is bonded to. In "+it[0]+", "+it[3]+", so the compound is a member of the "+it[2]+" family.",
    {family:it[2],form:form});
  var f=condensedStructureSVG(it[0]); if(f)q.figure=f;
  return q;
});
E("u3-76-formula-from-structure",3,["7.6"],2,"gen",function(){
  var DV=[["CH\u2083OH","CH4O","CH\u2084O",null],["CH\u2083CH\u2082OH","C2H6O","C\u2082H\u2086O","C\u2082H\u2085OH"],["CH\u2083CH\u2082CH\u2082OH","C3H8O","C\u2083H\u2088O","C\u2083H\u2087OH"],["CH\u2083CH(OH)CH\u2083","C3H8O","C\u2083H\u2088O","(CH\u2083)\u2082CHOH"],["CH\u2083CH\u2082CH\u2082CH\u2082OH","C4H10O","C\u2084H\u2081\u2080O","C\u2084H\u2089OH"],["HCOOH","CH2O2","CH\u2082O\u2082",null],["CH\u2083COOH","C2H4O2","C\u2082H\u2084O\u2082",null],["CH\u2083CH\u2082COOH","C3H6O2","C\u2083H\u2086O\u2082",null],["CH\u2083CH\u2082CH\u2082COOH","C4H8O2","C\u2084H\u2088O\u2082",null],["HCOOCH\u2083","C2H4O2","C\u2082H\u2084O\u2082",null],["CH\u2083COOCH\u2083","C3H6O2","C\u2083H\u2086O\u2082",null],["CH\u2083COOCH\u2082CH\u2083","C4H8O2","C\u2084H\u2088O\u2082","CH\u2083COOC\u2082H\u2085"],["HCOOCH\u2082CH\u2083","C3H6O2","C\u2083H\u2086O\u2082",null],["CH\u2083CH\u2082COOCH\u2083","C4H8O2","C\u2084H\u2088O\u2082",null],["HCHO","CH2O","CH\u2082O",null],["CH\u2083CHO","C2H4O","C\u2082H\u2084O",null],["CH\u2083CH\u2082CHO","C3H6O","C\u2083H\u2086O",null],["CH\u2083CH\u2082CH\u2082CHO","C4H8O","C\u2084H\u2088O",null],["CH\u2083COCH\u2083","C3H6O","C\u2083H\u2086O","(CH\u2083)\u2082CO"],["CH\u2083COCH\u2082CH\u2083","C4H8O","C\u2084H\u2088O","CH\u2083CH\u2082COCH\u2083"],["CH\u2083CH\u2082COCH\u2082CH\u2083","C5H10O","C\u2085H\u2081\u2080O",null],["CH\u2083COCH\u2082CH\u2082CH\u2083","C5H10O","C\u2085H\u2081\u2080O","CH\u2083CH\u2082CH\u2082COCH\u2083"],["CH\u2083OCH\u2083","C2H6O","C\u2082H\u2086O","(CH\u2083)\u2082O"],["CH\u2083OCH\u2082CH\u2083","C3H8O","C\u2083H\u2088O",null],["CH\u2083CH\u2082OCH\u2082CH\u2083","C4H10O","C\u2084H\u2081\u2080O","(C\u2082H\u2085)\u2082O"],["CH\u2083NH\u2082","CH5N","CH\u2085N",null],["CH\u2083CH\u2082NH\u2082","C2H7N","C\u2082H\u2087N",null],["CH\u2083CH\u2082CH\u2082NH\u2082","C3H9N","C\u2083H\u2089N",null],["CH\u2083CONH\u2082","C2H5NO","C\u2082H\u2085NO",null],["CH\u2083CH\u2082CONH\u2082","C3H7NO","C\u2083H\u2087NO",null],["CH\u2083Cl","CH3Cl","CH\u2083Cl",null],["CH\u2083CH\u2082Cl","C2H5Cl","C\u2082H\u2085Cl",null],["CH\u2083CH\u2082Br","C2H5Br","C\u2082H\u2085Br",null],["CH\u2083CHClCH\u2083","C3H7Cl","C\u2083H\u2087Cl","(CH\u2083)\u2082CHCl"]];
  var it=pick(DV); var useAlt=(it[3]!==null&&ri(0,1)===0);
  var shown=useAlt?it[3]:it[0]; var pre=pick(["","In a derivatives exercise, ","For a structure worksheet, "]);
  var q=textq(pre+"Write the molecular formula of the compound with condensed structure "+shown+".",[it[1]],
    "Expand the condensed structure in your head and count each element, including the atoms inside brackets and the hydrogen on any -OH or -NH\u2082 group. The count gives "+it[2]+". Write the formula without subscripts, in the order C, then H, then other elements.",
    {struct:shown,alt:useAlt});
  var f=condensedStructureSVG(shown); if(f)q.figure=f;
  return q;
});

/* 7.7 Reactions of organic compounds */
// Cut, December 2, 2026 (Chemistry 2202 alignment audit fixes, Group 3, finding F-15): the benzene case is removed from the fuel table below; benzene is C6H6, past the guide's five-carbon limit for compounds in 7.7 reactions.
// Converted, December 16, 2026 (equivalent-expression standing rule, Jason):
// the assessed skill is balancing the combustion equation, but the missing
// CO2 or H2O coefficient was reachable by a single element count from the
// fuel formula without balancing, so the typed number form is replaced by
// selected response asking for the balanced equation itself. Mechanical
// form change only (chemistry SME flag): same fuel table, same counting
// method taught in the solution, distractors from the oxygen overcount,
// hydrogen overcount, and dropped oxygen coefficient errors.
E("u3-77-combustion-coeff",3,["7.7"],2,"gen",function(){
  var D=[
    ["methane","CH\u2084",1,2,1,2],["ethane","C\u2082H\u2086",2,7,4,6],["propane","C\u2083H\u2088",1,5,3,4],["butane","C\u2084H\u2081\u2080",2,13,8,10],["pentane","C\u2085H\u2081\u2082",1,8,5,6],
    ["ethene","C\u2082H\u2084",1,3,2,2],["propene","C\u2083H\u2086",2,9,6,6],["ethyne","C\u2082H\u2082",2,5,4,2],["propyne","C\u2083H\u2084",1,4,3,2]];
  var it=pick(D);
  function cf(k){return (k===1)?"":(k+" ");}
  function eq(a,o,c,w){return cf(a)+it[1]+" + "+cf(o)+"O\u2082 \u2192 "+cf(c)+"CO\u2082 + "+cf(w)+"H\u2082O";}
  var correct=eq(it[2],it[3],it[4],it[5]);
  var ds=[eq(it[2],it[3]+1,it[4],it[5]),eq(it[2],it[3],it[4],it[5]+1),eq(it[2],it[3]-1,it[4],it[5])];
  return mcq("Which equation is correctly balanced for the complete combustion of "+it[0]+"?",
    correct,ds,
    "Balance the atoms in order: carbon, then hydrogen, then oxygen. Carbon gives "+it[4]+" CO\u2082 and hydrogen gives "+it[5]+" H\u2082O; oxygen then needs "+it[3]+" O\u2082. Only one equation has equal numbers of carbon, hydrogen and oxygen atoms on both sides: "+correct+".",
    {fuel:it[0],shape:"balanced-equation"});
});
// Cut, December 2, 2026 (Chemistry 2202 alignment audit fixes, Group 3, finding F-16): the benzene case is removed from the fuel table below; benzene is C6H6, past the guide's five-carbon limit for compounds in 7.7 reactions.
E("u3-77-combustion-equation",3,["7.7"],2,"gen",function(){
  var D=[
    ["methane","CH\u2084",1,2,1,2],["ethane","C\u2082H\u2086",2,7,4,6],["propane","C\u2083H\u2088",1,5,3,4],["butane","C\u2084H\u2081\u2080",2,13,8,10],["pentane","C\u2085H\u2081\u2082",1,8,5,6],
    ["ethene","C\u2082H\u2084",1,3,2,2],["propene","C\u2083H\u2086",2,9,6,6],["ethyne","C\u2082H\u2082",2,5,4,2],["propyne","C\u2083H\u2084",1,4,3,2]];
  var it=pick(D); var form=ri(0,1);
  var frame=pick(["in a Bunsen burner","in a gas furnace","in a camp stove","in an engine","in a laboratory test","as a fuel sample"]);
  function eq(a,o,c,w){function cf(k){return (k===1)?"":(k+" ");} return cf(a)+it[1]+" + "+cf(o)+"O\u2082 \u2192 "+cf(c)+"CO\u2082 + "+cf(w)+"H\u2082O";}
  if(form===0){
    var correct=eq(it[2],it[3],it[4],it[5]);
    var ds=[eq(it[2],it[3]+1,it[4],it[5]),eq(it[2],it[3],it[4],it[5]+1),eq(it[2],it[3]-1,it[4],it[5])];
    return mcq("Which equation is correctly balanced for the complete combustion of "+it[0]+" "+frame+"?",correct,ds,
      "Count the atoms on each side. Only one equation has equal numbers of carbon, hydrogen and oxygen atoms on both sides: "+correct+".",
      {fuel:it[0],form:form,shape:form===0?"balanced-equation":"products"});
  }
  return mcq("What are the products when "+it[0]+" burns completely in excess oxygen "+frame+"?",
    "Carbon dioxide and water",
    ["Carbon monoxide and water","Carbon dioxide and hydrogen","Carbon and water"],
    "Complete combustion of any hydrocarbon in excess oxygen gives carbon dioxide and water only. The fuel "+it[0]+" is a hydrocarbon, so its complete combustion products are carbon dioxide and water.",
    {fuel:it[0],form:form,shape:form===0?"balanced-equation":"products"});
});
// Cut, December 2, 2026 (Chemistry 2202 alignment audit fixes, Group 2, finding F-17): the six
// hydration deals (alkene + H2O to an alcohol, including the Markovnikov propan-2-ol case) are
// removed from COMBOS; the guide's selected additions are only halogen or hydrogen to an alkene
// or alkyne. With two reaction types left per alkene, the distractor pool now fills from the
// remaining in-scope products so each deal still offers three distractors.
E("u3-77-addition-product",3,["7.7"],2,"gen",function(){
  var COMBOS=[
    ["ethene","CH\u2082=CH\u2082","H\u2082","hydrogenation","ethane","CH\u2083CH\u2083"],["ethene","CH\u2082=CH\u2082","Br\u2082","halogenation","1,2-dibromoethane","CH\u2082BrCH\u2082Br"],
    ["propene","CH\u2082=CHCH\u2083","H\u2082","hydrogenation","propane","CH\u2083CH\u2082CH\u2083"],["propene","CH\u2082=CHCH\u2083","Br\u2082","halogenation","1,2-dibromopropane","CH\u2082BrCHBrCH\u2083"],
    ["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","H\u2082","hydrogenation","butane","CH\u2083CH\u2082CH\u2082CH\u2083"],["but-1-ene","CH\u2082=CHCH\u2082CH\u2083","Br\u2082","halogenation","1,2-dibromobutane","CH\u2082BrCHBrCH\u2082CH\u2083"],
    ["but-2-ene","CH\u2083CH=CHCH\u2083","H\u2082","hydrogenation","butane","CH\u2083CH\u2082CH\u2082CH\u2083"],["but-2-ene","CH\u2083CH=CHCH\u2083","Br\u2082","halogenation","2,3-dibromobutane","CH\u2083CHBrCHBrCH\u2083"],
    ["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","H\u2082","hydrogenation","pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083"],["pent-1-ene","CH\u2082=CHCH\u2082CH\u2082CH\u2083","Br\u2082","halogenation","1,2-dibromopentane","CH\u2082BrCHBrCH\u2082CH\u2082CH\u2083"],
    ["pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083","H\u2082","hydrogenation","pentane","CH\u2083CH\u2082CH\u2082CH\u2082CH\u2083"],["pent-2-ene","CH\u2083CH=CHCH\u2082CH\u2083","Br\u2082","halogenation","2,3-dibromopentane","CH\u2083CHBrCHBrCH\u2082CH\u2083"]];
  var c=pick(COMBOS);
  var askStruct=(c[5]!==null&&ri(0,1)===0);
  var wording=pick(["symbol","words"]);
  var reagentShown=(wording==="symbol")?c[2]:({"H\u2082":"hydrogen gas with a catalyst","Br\u2082":"bromine"})[c[2]];
  var sibs=COMBOS.filter(function(x){return x[0]===c[0]&&x[3]!==c[3];});
  function dpool(idx,key){var out=[];sibs.forEach(function(x){if(x[idx]!==key&&out.indexOf(x[idx])<0)out.push(x[idx]);});COMBOS.forEach(function(x){if(x[idx]!==key&&out.indexOf(x[idx])<0)out.push(x[idx]);});return out;}
  var q;
  if(askStruct){
    var dsS=dpool(5,c[5]).slice(0,2).concat([c[1]]);
    q=mcq(c[0]+" ("+c[1]+") undergoes "+c[3]+" with "+reagentShown+". What is the condensed structure of the product?",
      c[5],dsS,
      "In "+c[3]+", the reagent adds across the double bond, so the double bond becomes a single bond and each carbon of the former double bond gains one new group. The product is "+c[4]+", "+c[5]+".",
      {alkene:c[0],reaction:c[3],ask:"struct",shape:"product-structure"});
  }
  else{
    var dsN=dpool(4,c[4]).slice(0,2).concat([c[0]]);
    q=mcq(c[0]+" ("+c[1]+") undergoes "+c[3]+" with "+reagentShown+". What is the name of the organic product?",
      c[4],dsN,
      "In "+c[3]+", the reagent adds across the double bond of "+c[0]+". Following where each added atom goes gives the product "+c[4]+".",
      {alkene:c[0],reaction:c[3],ask:"name",shape:"product-name"});
  }
  var f=condensedStructureSVG(c[1]); if(f)q.figure=f;
  return q;
});
E("u3-77-esterification",3,["7.7"],2,"gen",function(){
  var ACIDS=[["methanoic acid","methanoate"],["ethanoic acid","ethanoate"],["propanoic acid","propanoate"],["butanoic acid","butanoate"]];
  var ALCS=[["methanol","methyl"],["ethanol","ethyl"],["propan-1-ol","propyl"]];
  var a=pick(ACIDS); var al=pick(ALCS); var ester=al[1]+" "+a[1];
  var mode=ri(0,2); var frame=pick([""," The mixture is warmed with a little concentrated acid as a catalyst."]);
  var allEsters=[]; ACIDS.forEach(function(x){ALCS.forEach(function(y){allEsters.push(y[1]+" "+x[1]);});});
  var sol="In esterification, a carboxylic acid reacts with an alcohol. The -OH from the acid and an H from the alcohol form water, and the rest join as the ester "+ester+".";
  if(mode===0){
    return mcq(a[0]+" reacts with "+al[0]+"."+frame+" What is the ester produced?",ester,shuffle(allEsters.filter(function(x){return x!==ester;})).slice(0,3),sol,{mode:mode,ester:ester,shape:["ester-produced","other-product","which-reactants"][mode]});
  }
  if(mode===1){
    return mcq(a[0]+" reacts with "+al[0]+" in an esterification reaction."+frame+" Besides the ester, what else is produced?",
      "Water",["Carbon dioxide","Hydrogen","Oxygen"],sol,{mode:mode,ester:ester,shape:["ester-produced","other-product","which-reactants"][mode]});
  }
  var pair=a[0]+" and "+al[0];
  var others=[]; ACIDS.forEach(function(x){ALCS.forEach(function(y){var pp=x[0]+" and "+y[0]; if(pp!==pair){others.push(pp);}});});
  return mcq("The ester "+ester+" is made by esterification. Which pair of reactants was used?",pair,shuffle(others).slice(0,3),sol,{mode:mode,ester:ester,shape:["ester-produced","other-product","which-reactants"][mode]});
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. 7.7 names predicting the reactions of selected organic compounds; the check run on each option is the taught cracking routine, an alkane plus an alkene whose atom totals match the parent.
// LEVELBASIS: u3-77-cracking=atom-balance check on the cracking products, the 7.7 routine
E("u3-77-cracking",3,["7.7"],2,"gen",function(){
  var SB=["\u2080","\u2081","\u2082","\u2083","\u2084","\u2085","\u2086","\u2087","\u2088","\u2089"];
  function SN(k){return String(k).split("").map(function(d){return SB[+d];}).join("");}
  var roots=["","","eth","prop","but","pent","hex","hept","oct","non","dec","undec","dodec"];
  var T=pick([8,9,10,11,12]); var a=ri(2,T-2); var b=T-a;
  function alkF(k){return "C"+SN(k)+"H"+SN(2*k+2);} function eneF(k){return "C"+SN(k)+"H"+SN(2*k);}
  function alkN(k){return roots[k]+"ane";} function eneN(k){return (k<=3)?(roots[k]+"ene"):(roots[k]+"-1-ene");}
  var useNames=(ri(0,1)===0);
  function pairStr(x,y){return (useNames?alkN(x):alkF(x))+" and "+(useNames?eneN(y):eneF(y));}
  function pairStrAA(x,y){return (useNames?alkN(x):alkF(x))+" and "+(useNames?alkN(y):alkF(y));}
  function pairStrEE(x,y){return (useNames?eneN(x):eneF(x))+" and "+(useNames?eneN(y):eneF(y));}
  var correct=pairStr(a,b);
  var ds=[pairStrAA(a,b),pairStrEE(a,b),pairStr(a,b+1)];
  var form=ri(0,1);
  var parent=(useNames?alkN(T):alkF(T));
  var ctx=pick(["in an oil refinery","during crude oil processing","in a fuels plant","in a petrochemical unit"]);
  var prompt=(form===0)?("Cracking "+ctx+" breaks the long chain alkane "+parent+" into a shorter alkane and an alkene. Which pair of products is possible, with all atoms balanced?"):("A refinery cracks "+parent+" using heat and a catalyst "+ctx+". Which pair could be the two products?");
  return mcq(prompt,correct,ds,
    "Cracking rearranges the atoms without adding or losing any. The parent has "+T+" carbons and "+(2*T+2)+" hydrogens. Only the correct pair adds up to the same totals: an alkane with "+a+" carbons and an alkene with "+b+" carbons.",
    {total:T,a:a,form:form});
});
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Classify the described reaction among the taught types and pair it with the product that follows; both halves are the standard 7.7 identifications.
// Cut, December 2, 2026 (Chemistry 2202 alignment audit fixes, Group 2, finding F-18): the
// hydration scenario (but-1-ene + water to butan-2-ol) is removed; hydration is not among the
// guide's selected 7.7 reactions. The other scenarios stay.
// LEVELBASIS: u3-77-reaction-analysis=classify the reaction type and pair its product
E("u3-77-reaction-analysis",3,["7.7"],2,"gen",function(){
  var SC=[];
  [["methane","CH\u2084"],["propane","C\u2083H\u2088"],["pentane","C\u2085H\u2081\u2082"],["ethene","C\u2082H\u2084"],["propyne","C\u2083H\u2084"]].forEach(function(x){SC.push({desc:x[0]+" ("+x[1]+") burns in excess oxygen",type:"Complete combustion",prod:"carbon dioxide and water",wt:["Addition","Esterification","Cracking"],wp:["ethane","propan-2-ol","ethyl ethanoate"]});});
  [["ethene","hydrogen","ethane"],["propene","hydrogen","propane"],["propene","bromine","1,2-dibromopropane"],["but-2-ene","bromine","2,3-dibromobutane"],["pent-1-ene","hydrogen","pentane"]].forEach(function(x){SC.push({desc:x[0]+" reacts with "+x[1]+" across its double bond",type:"Addition",prod:x[2],wt:["Complete combustion","Esterification","Cracking"],wp:["carbon dioxide and water","methyl ethanoate","a shorter alkane and an alkene"]});});
  [["ethanoic acid","methanol","methyl ethanoate"],["ethanoic acid","ethanol","ethyl ethanoate"],["propanoic acid","methanol","methyl propanoate"],["methanoic acid","ethanol","ethyl methanoate"]].forEach(function(x){SC.push({desc:x[0]+" is warmed with "+x[1],type:"Esterification",prod:x[2]+" and water",wt:["Addition","Complete combustion","Cracking"],wp:["propane","carbon dioxide and water","propan-2-ol"]});});
  [["decane","pentane and pent-1-ene"],["octane","propane and pent-1-ene"],["dodecane","hexane and hex-1-ene"],["nonane","butane and pent-1-ene"]].forEach(function(x){SC.push({desc:x[0]+" is heated strongly with a catalyst and breaks into "+x[1],type:"Cracking",prod:x[1],wt:["Addition","Esterification","Complete combustion"],wp:["carbon dioxide and water","ethyl ethanoate","ethane"]});});
  var s=pick(SC); var form=ri(0,1); var ctx=pick(["in a worksheet","in a plant log","in a test question","in a revision set"]);
  var correct=s.type+": "+s.prod;
  var wt=pick(s.wt); var wp=pick(s.wp); var wt2=pick(s.wt.filter(function(x){return x!==wt;}));
  var ds=[wt+": "+s.prod,s.type+": "+wp,wt2+": "+wp];
  var prompt=(form===0)?("A reaction is described "+ctx+": "+s.desc+". Which pairing of reaction type and product is correct?"):("Classify this reaction and name its product: "+s.desc+" (from a description "+ctx+").");
  return mcq(prompt,correct,ds,
    "Decide the reaction type from what happens to the molecules, then check the product that follows from it. Here the type is "+s.type.toLowerCase()+" and the product is "+s.prod+", so only one pairing has both parts right.",
    {type:s.type,form:form});
});

/* Level 3 build, December 2, 2026 (Chemistry 2202 alignment audit
   fixes, Group 7): Sketch 5 of Level-3-Sketches-Chemistry-2202-
   2026-12-02.md, approved by Jason on December 2, 2026. The alcohol
   is the guide's own sample activity (butan-2-ol); deals vary only
   in which alkene the student names as the sole product, so the
   missing product alternates between but-1-ene and but-2-ene. */
// LEVELBASIS: u3-77-two-alkenes=generate the second dehydration product from the structure
E("u3-77-two-alkenes",3,["7.7"],3,"gen",function(){
  var ALC="CH\u2083CH(OH)CH\u2082CH\u2083";
  var PRODS=[
    {name:"but-2-ene",f:"CH\u2083CH=CHCH\u2083",fa:"ch3ch=chch3",from:3,other:{name:"but-1-ene",f:"CH\u2082=CHCH\u2082CH\u2083",fa:"ch2=chch2ch3",from:1}},
    {name:"but-1-ene",f:"CH\u2082=CHCH\u2082CH\u2083",fa:"ch2=chch2ch3",from:1,other:{name:"but-2-ene",f:"CH\u2083CH=CHCH\u2083",fa:"ch3ch=chch3",from:3}}
  ];
  var p=pick(PRODS);
  var prompt="Butan-2-ol, "+ALC+", is heated with a concentrated acid catalyst and undergoes an elimination reaction, losing water to form an alkene. A student writes a single equation for the reaction, with "+p.name+" as the only organic product.\n(a) Write the balanced equation for the reaction the student described. (1)\n(b) The student's account is incomplete. Explain why a second alkene also forms, and write the balanced equation for its formation. (3)\nRecord the name of the second alkene in the answer box. Your reasoning is marked from your written work.";
  var sol="Marking points (4): 1 mark for the balanced equation in (a); 1 mark for explaining that the hydrogen can be removed from either neighbouring carbon of carbon 2; 1 mark for naming the second alkene; 1 mark for its balanced equation.\n(a) In this acid elimination (dehydration), the -OH group leaves from carbon 2 and a hydrogen leaves from carbon "+p.from+", forming a double bond and water: "+ALC+" \u2192 "+p.f+" + H\u2082O.\n(b) Carbon 2 has two different neighbouring carbons that carry hydrogens, carbon 1 and carbon 3, and the hydrogen can be removed from either one. Removing it from carbon "+p.from+" gives the "+p.name+" of part (a); removing it from carbon "+p.other.from+" puts the double bond "+(p.other.from===1?"at the end of the chain":"between carbons 2 and 3")+" instead, giving "+p.other.name+": "+ALC+" \u2192 "+p.other.f+" + H\u2082O. Both alkenes are C\u2084H\u2088 isomers of each other, and both equations balance (C\u2084H\u2081\u2080O \u2192 C\u2084H\u2088 + H\u2082O). The second alkene that forms is <b>"+p.other.name+", "+p.other.f+"</b>.";
  var q=textq(prompt,[p.other.name,p.other.fa,p.other.name+", "+p.other.fa],sol,{student:p.name,second:p.other.name});
  var fig=condensedStructureSVG(ALC); if(fig)q.figure=fig;
  return q;
});

/* Level 3 build, December 2, 2026 (Chemistry 2202 alignment audit
   fixes, Group 7): Sketch 6 of Level-3-Sketches-Chemistry-2202-
   2026-12-02.md, approved by Jason on December 2, 2026. Deals run
   over the six directed ester pairs whose acid and alkyl chains
   differ and total at most five carbons (the guide's limit); the
   sketch's sample is the ethyl propanoate pair. */
// LEVELBASIS: u3-77-ester-from-name=reverse the ester name into its reactants; the swapped assembly is a different ester
E("u3-77-ester-from-name",3,["7.7"],3,"gen",function(){
  var SB=["\u2080","\u2081","\u2082","\u2083","\u2084","\u2085","\u2086","\u2087","\u2088","\u2089"];
  function SN(k){return String(k).split("").map(function(d){return SB[+d];}).join("");}
  var ACID={1:{name:"methanoic acid",ano:"methanoate",f:"HCOOH"},2:{name:"ethanoic acid",ano:"ethanoate",f:"CH\u2083COOH"},3:{name:"propanoic acid",ano:"propanoate",f:"CH\u2083CH\u2082COOH"},4:{name:"butanoic acid",ano:"butanoate",f:"CH\u2083CH\u2082CH\u2082COOH"}};
  var ALC={1:{name:"methanol",alk:"methyl",f:"CH\u2083OH",g:"CH\u2083"},2:{name:"ethanol",alk:"ethyl",f:"CH\u2083CH\u2082OH",g:"CH\u2082CH\u2083"},3:{name:"propan-1-ol",alk:"propyl",f:"CH\u2083CH\u2082CH\u2082OH",g:"CH\u2082CH\u2082CH\u2083"},4:{name:"butan-1-ol",alk:"butyl",f:"CH\u2083CH\u2082CH\u2082CH\u2082OH",g:"CH\u2082CH\u2082CH\u2082CH\u2083"}};
  var PAIRS=[[3,2],[2,3],[4,1],[1,4],[3,1],[1,3]];
  var pr=pick(PAIRS),a=pr[0],b=pr[1];
  var ester=ALC[b].alk+" "+ACID[a].ano, trap=ALC[a].alk+" "+ACID[b].ano;
  var esterF=ACID[a].f.replace("COOH","COO")+ALC[b].g;
  var tot=a+b, mf="C"+SN(tot)+"H"+SN(2*tot)+"O\u2082";
  var prompt="A class is preparing esters with different scents and wants to make "+ester+".\n(a) Name the carboxylic acid and the alcohol the class should react together. (1)\n(b) Write the balanced chemical equation for the esterification. (1)\n(c) A second group proposes using "+ACID[b].name+" and "+ALC[a].name+" instead, arguing that the ester produced has the same molecular formula, "+mf+", so it must be the same ester. Name the ester the second group's reactants actually produce, and explain why it is not "+ester+". (2)\nRecord the name of the ester the second group actually produces in the answer box. Your reasoning is marked from your written work.";
  var sol="Marking points (4): 1 mark for the carboxylic acid and the alcohol in (a); 1 mark for the balanced equation in (b); 1 mark for naming the ester the second group actually produces in (c); 1 mark for explaining that the two esters have their chains swapped across the -COO- link, so they are structural isomers.\n(a) An ester's name is its construction instructions: the first part ("+ALC[b].alk+") comes from the alcohol and the second part ("+ACID[a].ano+") comes from the carboxylic acid. The class needs "+ALC[b].name+" and "+ACID[a].name+".\n(b) "+ACID[a].f+" + "+ALC[b].f+" \u2192 "+esterF+" + H\u2082O (the -OH from the acid and an H from the alcohol form the water). Atoms check: C"+SN(tot)+"H"+SN(2*tot+2)+"O\u2083 on each side.\n(c) "+ACID[b].name+" and "+ALC[a].name+" produce "+trap+". It is a different compound from "+ester+" even though both have the molecular formula "+mf+": in "+ester+" the "+a+"-carbon chain sits on the acid side of the -COO- link and the "+b+"-carbon chain on the alcohol side, while in "+trap+" those chains are swapped, so the two esters are structural isomers with different structures and different properties. The ester the second group would actually make is <b>"+trap+"</b>.";
  return textq(prompt,[trap],sol,{a:a,b:b,ester:ester,trap:trap});
});

/* 7.8 Polymerization */
E("u3-78-add-or-cond",3,["7.8"],1,"gen",function(){
  var ADD=[["polyethylene","ethene"],["polypropylene","propene"],["PVC","chloroethene"],["polystyrene","phenylethene"]];
  var COND=[["a polyester","a diol and a dicarboxylic acid"],["nylon","a diamine and a dicarboxylic acid"],["starch","glucose"],["a protein","amino acids"]];
  var kind=pick(["add","cond"]); var desc=""; var answer="";
  if(kind==="add"){
    var p=pick(ADD); var v=ri(0,1);
    desc=(v===0)?("Many "+p[1]+" molecules join together to form "+p[0]+". No small molecule is given off, and the double bonds open up as the chain grows."):("The polymer "+p[0]+" forms when "+p[1]+" molecules link by opening their double bonds, with no other product formed.");
    answer="Addition polymerization";
  }else{
    var q=pick(COND); var v2=ri(0,1);
    desc=(v2===0)?(q[0]+" forms when molecules of "+q[1]+" join together, and a molecule of water is lost for each new linkage formed."):("In the formation of "+q[0]+", monomer units join and water molecules are released as the chain grows.");
    answer="Condensation polymerization";
  }
  var form=ri(0,3);
  var prompts=[
    "Which type of polymerization is described? "+desc,
    desc+" This is an example of:",
    "A student writes this description: "+desc+" Which type of polymerization is it?",
    "Read the description and classify the polymerization. "+desc];
  var others=(answer==="Addition polymerization")?["Condensation polymerization","Cracking","Esterification"]:["Addition polymerization","Cracking","Combustion"];
  return mcq(prompts[form],answer,others,
    (answer==="Addition polymerization"?"In addition polymerization, alkene monomers add to each other with no small molecule lost. The description matches this: double bonds open and nothing else is formed.":"In condensation polymerization, monomers join with the loss of a small molecule, usually water. The description states that water is lost as linkages form."),
    {kind:kind,form:form});
});
E("u3-78-monomer-name",3,["7.8"],2,"gen",function(){
  var P=[
    {names:["polyethylene","poly(ethene)"],mon:"ethene",acc:["ethene"],uses:["plastic bags","milk bottles","squeeze bottles"]},
    {names:["polypropylene","poly(propene)"],mon:"propene",acc:["propene"],uses:["ropes","food tubs","carpets"]},
    {names:["PVC","polyvinyl chloride","poly(chloroethene)"],mon:"chloroethene",acc:["chloroethene"],uses:["water pipes","window frames","floor tiles"]},
    {names:["polystyrene","poly(phenylethene)"],mon:"phenylethene",acc:["phenylethene","styrene"],uses:["foam cups","insulation panels","packaging foam"]},
    {names:["starch"],mon:"glucose",acc:["glucose"],uses:["storing energy in potatoes","storing energy in rice grains","storing energy in wheat"]},
    {names:["cellulose"],mon:"glucose",acc:["glucose"],uses:["plant cell walls","cotton fibres","paper from wood pulp"]},
    {names:["protein","proteins"],mon:"amino acids",acc:["amino acids","amino acid"],uses:["muscle tissue","enzymes","hair"]},
    {names:["DNA"],mon:"nucleotides",acc:["nucleotides","nucleotide"],uses:["storing genetic information in cells","passing on inherited characteristics"]}];
  var p=pick(P); var nm=pick(p.names); var useCtx=(ri(0,1)===0);
  var prompt=useCtx?("The polymer "+nm+" is used for "+pick(p.uses)+". Name the monomer it is made from."):("Name the monomer used to make the polymer "+nm+".");
  return textq(prompt,p.acc,
    "Each polymer is built by joining many copies of one small monomer (or, for natural polymers, one kind of building unit). "+nm+" is made from "+p.mon+".",
    {polymer:nm});
});
E("u3-78-polymer-from-monomer",3,["7.8"],2,"gen",function(){
  var M=[
    {m:"ethene",alt:"ethylene",f:"C\u2082H\u2084",s:"CH\u2082=CH\u2082",p:"polyethylene",uses:["plastic bags","milk bottles","food wrap","toys"]},
    {m:"propene",alt:"propylene",f:"C\u2083H\u2086",s:"CH\u2082=CHCH\u2083",p:"polypropylene",uses:["ropes","food tubs","carpets","bottle caps"]},
    {m:"chloroethene",alt:"vinyl chloride",f:"C\u2082H\u2083Cl",s:"CH\u2082=CHCl",p:"polyvinyl chloride (PVC)",uses:["water pipes","window frames","floor tiles","raincoats"]},
    {m:"phenylethene",alt:"styrene",f:"C\u2088H\u2088",s:"CH\u2082=CHC\u2086H\u2085",p:"polystyrene",uses:["foam cups","insulation panels","packaging foam","model kits"]},
    {m:"amino acids",alt:null,f:null,s:"small molecules with -NH\u2082 and -COOH groups",p:"proteins",uses:["muscle tissue","enzymes","hair","silk"]},
    {m:"nucleotides",alt:null,f:null,s:"units with a sugar, a phosphate group and a base",p:"DNA",uses:["storing genetic information","passing on inherited characteristics","cell instructions","heredity"]}];
  var it=pick(M); var form=ri(0,2); var shown="";
  if(form===0){shown=it.m;}
  else if(form===1){shown=(it.f!==null&&ri(0,1)===0)?(it.m+", "+it.f):it.s;}
  else{shown=(it.alt!==null&&ri(0,1)===0)?it.alt:it.m;}
  var useForm=(ri(0,2)===0); var ctx=pick(["in a plastics factory","in a recycling guide","in a materials data table","during a lesson on polymers"]);
  var prompt=useForm?("The monomer "+it.m+" is polymerized to make a material used for "+pick(it.uses)+". Which polymer is formed?"):("Which polymer is made by polymerizing "+shown+", as listed "+ctx+"?");
  var ds=shuffle(M.map(function(x){return x.p;}).filter(function(x){return x!==it.p;})).slice(0,3);
  return mcq(prompt,it.p,ds,
    "Match the monomer to the polymer built from it. Polymerizing "+it.m+" gives "+it.p+".",
    {monomer:it.m,form:form});
});
E("u3-78-natural-or-synthetic",3,["7.8"],2,"gen",function(){
  var ITEMS=[
    ["starch","made by plants to store energy","A natural polymer"],
    ["cellulose","makes up plant cell walls and cotton fibres","A natural polymer"],
    ["protein","makes up enzymes, muscle and hair","A natural polymer"],
    ["DNA","carries genetic information inside cells","A natural polymer"],
    ["silk","produced as fibres by silkworms","A natural polymer"],
    ["wool","grows as fibres on sheep","A natural polymer"],
    ["polyethylene","made by polymerizing ethene in a factory","A synthetic addition polymer"],
    ["polypropylene","made by polymerizing propene in a factory","A synthetic addition polymer"],
    ["PVC","made by polymerizing chloroethene in a factory","A synthetic addition polymer"],
    ["polystyrene","made by polymerizing phenylethene in a factory","A synthetic addition polymer"],
    ["polyester","made in a factory by joining monomers with water lost at each linkage, and used in fleece clothing","A synthetic condensation polymer"],
    ["nylon","made in a factory by joining monomers with water lost at each linkage, and used in ropes and clothing","A synthetic condensation polymer"]];
  var it=pick(ITEMS); var rep=ri(0,2);
  var shown=(rep===0)?it[0]:((rep===1)?(it[0]+", which "+it[1]):("a polymer that "+it[1]));
  var form=ri(0,1);
  var prompt=(form===0)?("How is "+shown+" classified?"):("Which classification fits "+shown+"?");
  var opts=["A natural polymer","A synthetic addition polymer","A synthetic condensation polymer","Not a polymer"];
  var ds=opts.filter(function(x){return x!==it[2];});
  return mcq(prompt,it[2],ds,
    "Natural polymers are made by living things, while synthetic polymers are made in factories, by addition if nothing is lost as monomers join, or by condensation if water is lost. On that basis, "+it[0]+" is classified as: "+it[2].toLowerCase()+".",
    {polymer:it[0],rep:rep,form:form});
});
E("u3-78-polymer-uses-var",3,["7.8"],1,"var",varset([
  function(){return mcq("Polyethylene is widely used to make:",
    "plastic bags and bottles",
    ["water pipes and window frames","foam cups and insulation panels","ropes and carpets"],
    "Polyethylene, made from ethene, is a tough, flexible plastic used for bags, bottles and containers.",
    {v:1});},
  function(){return mcq("PVC (polyvinyl chloride) is widely used to make:",
    "water pipes and window frames",
    ["plastic bags and bottles","foam cups and insulation panels","ropes and carpets"],
    "PVC, made from chloroethene, is rigid and weather resistant, so it is used for pipes, window frames and floor coverings.",
    {v:2});},
  function(){return mcq("Polystyrene is widely used to make:",
    "foam cups and insulation panels",
    ["water pipes and window frames","plastic bags and bottles","ropes and carpets"],
    "Polystyrene, made from phenylethene, is easily foamed with trapped air, giving light foam cups and insulation panels.",
    {v:3});},
  function(){return mcq("Polypropylene is widely used to make:",
    "ropes and food containers",
    ["foam cups and insulation panels","water pipes and window frames","plastic bags and bottles"],
    "Polypropylene, made from propene, is strong and resists chemicals, so it is used for ropes, carpets and food containers.",
    {v:4});},
  function(){return mcq("Which polymer is used for clothing fibres and strong ropes?",
    "Nylon",
    ["Starch","Cellulose","Polyethylene"],
    "Nylon is a synthetic condensation polymer drawn into strong fibres, used in clothing, ropes and parachutes.",
    {v:5});},
  function(){return mcq("Which polymer is used for clothing fabrics such as fleece?",
    "Polyester",
    ["Polystyrene","PVC","Starch"],
    "Polyester is a synthetic condensation polymer spun into fibres for clothing fabrics, including fleece.",
    {v:6});},
  function(){return mcq("In living things, the main job of starch is:",
    "storing energy in plants",
    ["carrying genetic information","forming plant cell walls","speeding up chemical reactions"],
    "Starch is a natural condensation polymer of glucose. Plants build it to store energy in seeds, roots and tubers such as potatoes.",
    {v:7});},
  function(){return mcq("In living things, the main job of cellulose is:",
    "forming strong plant cell walls",
    ["storing energy in animal muscles","carrying genetic information","storing energy in potatoes"],
    "Cellulose is a natural polymer of glucose arranged in strong fibres. It forms plant cell walls and materials such as cotton and wood.",
    {v:8});}
]));

/* Lengthening tranche addition (Nov 20, 2026): one multiple-choice
   entry on indicator 7.3 (naming aliphatic compounds), priced in
   Science-Test-Lengthening-Feasibility-2026-11-20.md, Section 6.
   Structures are branched alkenes and alkynes, complementing the
   existing alkane tables. SME-flagged for the specialist pass. */
// Audit fix Dec 2, 2026 (F-26): CH3CH2C#CCH(CH3)CH3 was keyed
// "5-methylhex-2-yne"; the correct name is 2-methylhex-3-yne (the triple
// bond takes locant 3 from either end, so numbering gives the methyl
// branch locant 2). The other 13 table entries were rechecked for the
// same numbering pattern and are correct as keyed.
E("u3-73-mc-name-unsaturated-branch",3,["7.3"],2,"gen",function(){
  var T=[
    ["CH\u2083CH=CHCH(CH\u2083)CH\u2083","4-methylpent-2-ene"],
    ["CH\u2082=CHCH(CH\u2083)CH\u2082CH\u2083","3-methylpent-1-ene"],
    ["CH\u2083CH\u2082C(CH\u2083)=CHCH\u2083","3-methylpent-2-ene"],
    ["CH\u2083C(CH\u2083)=CHCH\u2083","2-methylbut-2-ene"],
    ["CH\u2082=C(CH\u2083)CH\u2082CH\u2083","2-methylbut-1-ene"],
    ["CH\u2083CH=CHCH\u2082CH(CH\u2083)CH\u2083","5-methylhex-2-ene"],
    ["CH\u2083CH(CH\u2083)CH=CHCH\u2082CH\u2083","2-methylhex-3-ene"],
    ["CH\u2083C\u2261CCH\u2082CH\u2083","pent-2-yne"],
    ["HC\u2261CCH(CH\u2083)CH\u2082CH\u2083","3-methylpent-1-yne"],
    ["CH\u2083CH\u2082C\u2261CCH(CH\u2083)CH\u2083","2-methylhex-3-yne","For this chain the triple bond takes locant 3 counted from either end, so the numbering direction is the one that gives the methyl branch the lower locant, 2 rather than 5."],
    ["CH\u2083CH(CH\u2083)C\u2261CH","3-methylbut-1-yne"],
    ["CH\u2082=CHC(CH\u2083)\u2082CH\u2083","3,3-dimethylbut-1-ene"],
    ["CH\u2083C\u2261CCH(CH\u2083)CH\u2083","4-methylpent-2-yne"],
    ["CH\u2082=CHCH\u2082CH(CH\u2083)CH\u2083","4-methylpent-1-ene"]
  ];
  var it=pick(T),mode=ri(0,1);
  var ctx=pick([""," A student is naming compounds from a model kit."," In a fuel sample, the compound is identified from its structure."," A homework set asks for names and structures of hydrocarbons."]);
  var names=T.map(function(x){return x[1];}),structs=T.map(function(x){return x[0];});
  if(mode===0){
    var cand=names.filter(function(n){return n!==it[1];});
    cand.sort(function(x,y){return y.length-x.length;});
    var wrongs=shuffle(cand.slice(0,6)).slice(0,3);
    return mcq("What is the IUPAC name of "+it[0]+"?"+ctx,
      it[1],wrongs,
      "Find the longest carbon chain holding the multiple bond, number it so the multiple bond gets the lowest locant, then name any branches with their positions."+(it[2]?(" "+it[2]):"")+" That gives <b>"+it[1]+"</b>.",{struct:it[0],shape:"structure-to-name"});
  }
  var cand2=structs.filter(function(s){return s!==it[0];});
  cand2.sort(function(x,y){return y.length-x.length;});
  var wrongs2=shuffle(cand2.slice(0,6)).slice(0,3);
  return mcq("Which structure matches the name "+it[1]+"?"+ctx,
    it[0],wrongs2,
    "The name "+it[1]+" fixes the parent chain, the position of the multiple bond and the position of each branch; only one structure matches all three."+(it[2]?(" "+it[2]):"")+" The matching structure is <b>"+it[0]+"</b>.",{name:it[1],shape:"name-to-structure"});
});

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: u3-76-cr-family-identify closes Unit 3 Test
   2 (2 marks, Level 3). SME-flagged for the
   specialist pass. */

// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Name the family and its functional group, and count the atoms group by group to a molecular formula: three taught identifications bundled in one item.
// LEVELBASIS: u3-76-cr-family-identify=family, functional group and atom count, the 7.6 identifications
E("u3-76-cr-family-identify", 3, ["7.6"], 2, "var", varset([
  function () {
    return textq("A compound has the condensed structure CH\u2083COOCH\u2083.\n(a) Name the derivative family this compound belongs to. (1)\n(b) Name the functional group that identifies the family, and give the compound's molecular formula, counting every atom. Write the formula without subscripts, in the order C, then H, then other elements, for example C3H6O2. (1)",
      ["ester; ester group (-COO-); C3H6O2"],
      "The structure contains a -COO- linkage: a carbonyl carbon bonded to an oxygen that joins a second carbon group, which is the ester group. Count the atoms group by group: CH\u2083 has 1 carbon and 3 hydrogens, the COO unit adds 1 carbon and 2 oxygens, and the final CH\u2083 adds 1 carbon and 3 hydrogens, for 3 carbons, 6 hydrogens and 2 oxygens in total. The compound is an ester; its functional group is the ester group (-COO-); its molecular formula is C3H6O2.", {});
  },
  function () {
    return textq("A compound has the condensed structure CH\u2083CH\u2082CH\u2082COOH.\n(a) Name the derivative family this compound belongs to. (1)\n(b) Name the functional group that identifies the family, and give the compound's molecular formula, counting every atom. Write the formula without subscripts, in the order C, then H, then other elements, for example C3H6O2. (1)",
      ["carboxylic acid; carboxyl group (-COOH); C4H8O2"],
      "The structure ends in a -COOH unit, the carboxyl group: a carbonyl carbon that also carries an -OH. That group identifies the carboxylic acids. Count the atoms group by group: CH\u2083 (1 C, 3 H), CH\u2082 (1 C, 2 H), CH\u2082 (1 C, 2 H) and COOH (1 C, 1 H, 2 O), for 4 carbons, 8 hydrogens and 2 oxygens in total. The compound is a carboxylic acid; its functional group is the carboxyl group (-COOH); its molecular formula is C4H8O2.", {});
  },
  function () {
    return textq("A compound has the condensed structure CH\u2083COCH\u2083.\n(a) Name the derivative family this compound belongs to. (1)\n(b) Name the functional group that identifies the family, and give the compound's molecular formula, counting every atom. Write the formula without subscripts, in the order C, then H, then other elements, for example C3H6O2. (1)",
      ["ketone; carbonyl group (C=O); C3H6O"],
      "The structure has a C=O unit whose carbon is bonded to two other carbon atoms and sits inside the chain, which is the carbonyl group of a ketone. (An aldehyde would have the carbonyl carbon at the end of the chain, bonded to a hydrogen.) Count the atoms group by group: CH\u2083 (1 C, 3 H), CO (1 C, 1 O) and CH\u2083 (1 C, 3 H), for 3 carbons, 6 hydrogens and 1 oxygen in total. The compound is a ketone; its functional group is the carbonyl group (C=O); its molecular formula is C3H6O.", {});
  },
  function () {
    return textq("A compound has the condensed structure CH\u2083CH\u2082NH\u2082.\n(a) Name the derivative family this compound belongs to. (1)\n(b) Name the functional group that identifies the family, and give the compound's molecular formula, counting every atom. Write the formula without subscripts, in the order C, then H, then other elements, for example C3H6O2. (1)",
      ["amine; amine group (-NH\u2082); C2H7N"],
      "The structure carries an -NH\u2082 unit bonded to a carbon chain, the amine (amino) group, which identifies the amines. Count the atoms group by group: CH\u2083 (1 C, 3 H), CH\u2082 (1 C, 2 H) and NH\u2082 (1 N, 2 H), for 2 carbons, 7 hydrogens and 1 nitrogen in total. The compound is an amine; its functional group is the amine group (-NH\u2082); its molecular formula is C2H7N.", {});
  }
]));
