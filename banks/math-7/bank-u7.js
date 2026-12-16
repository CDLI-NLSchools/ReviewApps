// Math 7 Unit 7 Data Analysis question bank
// Cut verbatim from the standalone bank source
// (math-7-review/bank-src.js, lines 3192 to 3664).
// CRMARKS: u7-missing-value-cr=3
// CRMARKS: u7-median-range-cr=3
// CRMARKS: u7-two-event-pct-cr=2
// CRMARKS: u7-central-problem-cr=3
// CRMARKS: u7-expected-count-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-mean-basic=2
// CRMARKS: u7-median-mode=2
// CRMARKS: u7-range-basic=2
// CRMARKS: u7-prob-basic=2
// CRMARKS: u7-bar-graph=2
// CRMARKS: u7-line-graph=2
// CRMARKS: u7-circle-graph=2
// CRMARKS: u7-choose-measure=2
// CRMARKS: u7-outlier-find=2
// CRMARKS: u7-sample-space=2
// CRMARKS: u7-exp-vs-theor=2
// CRMARKS: u7-two-events-prob=2
// CRMARKS: u7-outlier-measure-choice=3
// CRMARKS: u7-outlier-judge=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-mean-basic=a
// BIMODAL: u7-median-mode=a
// BIMODAL: u7-range-basic=a
// BIMODAL: u7-prob-basic=a
// BIMODAL: u7-bar-graph=a
// BIMODAL: u7-line-graph=a
// BIMODAL: u7-circle-graph=a
// BIMODAL: u7-choose-measure=a
// BIMODAL: u7-outlier-find=a
// BIMODAL: u7-sample-space=a
// BIMODAL: u7-exp-vs-theor=a
// BIMODAL: u7-two-events-prob=a
// BIMODAL: u7-outlier-measure-choice=b
// BIMODAL: u7-outlier-judge=b
/* ===== Unit 7 ===== */
/* Math 7 Unit 7: Data Analysis (targets 11 and 12) */
function u7gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u7fracStr(n,d){if(d<0){n=-n;d=-d;}var g=u7gcd(n,d);n/=g;d/=g;if(d===1)return String(n);return n+"/"+d;}
function u7numOpts(correct,cands){var out=[],seen={};seen[String(correct)]=1;for(var i=0;i<cands.length;i++){var v=cands[i];if(v===null||v===undefined)continue;var k=String(v);if(!seen[k]){seen[k]=1;out.push(v);if(out.length===3)break;}}var step=1;while(out.length<3){var v=correct+step;if(!seen[String(v)]){seen[String(v)]=1;out.push(v);}step++;}return out;}
function u7mean(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i];return s/a.length;}
function u7median(a){var s=a.slice().sort(function(x,y){return x-y;});var m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function u7mode(a){var f={},best=null,bf=0;for(var i=0;i<a.length;i++){f[a[i]]=(f[a[i]]||0)+1;if(f[a[i]]>bf){bf=f[a[i]];best=a[i];}}return best;}
function u7barSVG(labels,vals,unit){
  var W=330,H=215,base=175,top=25,maxV=Math.max.apply(null,vals),bw=34,gap=(W-60-labels.length*bw)/(labels.length+1);
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar graph">';
  out+='<line x1="45" y1="'+base+'" x2="'+(W-10)+'" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+='<line x1="45" y1="'+top+'" x2="45" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  for(var i=0;i<labels.length;i++){var x=45+gap+(gap+bw)*i;var h=(base-top)*vals[i]/maxV;var y=base-h;
    out+='<rect x="'+fmt(x,1)+'" y="'+fmt(y,1)+'" width="'+bw+'" height="'+fmt(h,1)+'" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    out+=_txt(x+bw/2,y-10,String(vals[i]),12,true);
    out+=_txt(x+bw/2,base+16,labels[i],11,false);
  }
  out+=_txt(22,(top+base)/2,unit,11,false);
  return out+'</svg>';
}
function u7lineSVG(labels,vals,unit){
  var W=330,H=215,base=175,top=30,maxV=Math.max.apply(null,vals)+2,minV=0;
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph">';
  out+='<line x1="45" y1="'+base+'" x2="'+(W-15)+'" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+='<line x1="45" y1="'+top+'" x2="45" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  var pts=[];
  for(var i=0;i<labels.length;i++){var x=65+i*(W-95)/(labels.length-1);var y=base-(base-top)*(vals[i]-minV)/(maxV-minV);pts.push([x,y]);
    out+='<circle cx="'+fmt(x,1)+'" cy="'+fmt(y,1)+'" r="3.2" fill="'+FIG_INK+'"/>';
    out+=_txt(x,y-13,String(vals[i]),12,true);
    out+=_txt(x,base+16,labels[i],11,false);
  }
  for(var j=0;j<pts.length-1;j++){out+='<line x1="'+fmt(pts[j][0],1)+'" y1="'+fmt(pts[j][1],1)+'" x2="'+fmt(pts[j+1][0],1)+'" y2="'+fmt(pts[j+1][1],1)+'" stroke="'+FIG_INK+'" stroke-width="2"/>';}
  out+=_txt(20,(top+base)/2,unit,11,false);
  return out+'</svg>';
}
function u7pieSVG(parts){
  var cx=110,cy=100,R=78,out='<svg viewBox="0 0 330 210" width="330" height="210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle graph">';
  var ang=-90;
  for(var i=0;i<parts.length;i++){var sweep=parts[i].pct*3.6;var a1=ang*Math.PI/180,a2=(ang+sweep)*Math.PI/180;
    var x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1),x2=cx+R*Math.cos(a2),y2=cy+R*Math.sin(a2);
    var large=sweep>180?1:0;
    var fill=i%2?FIG_SHADE:"#ffffff";
    out+='<path d="M '+cx+' '+cy+' L '+fmt(x1,1)+' '+fmt(y1,1)+' A '+R+' '+R+' 0 '+large+' 1 '+fmt(x2,1)+' '+fmt(y2,1)+' Z" fill="'+fill+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
    var mid=(ang+sweep/2)*Math.PI/180;
    out+=_txt(cx+(R-24)*Math.cos(mid),cy+(R-24)*Math.sin(mid),parts[i].pct+"%",12,true);
    out+=_txt(215,52+i*30,parts[i].label+" "+parts[i].pct+"%",12,false,"start");
    ang+=sweep;
  }
  return out+'</svg>';
}
function u7tableSVG(rowHead,colHead,rows){
  var W=330,rowH=26,colW=(W-70)/colHead.length,H=30+rowH*(rows.length+1);
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Outcome table">';
  out+='<rect x="10" y="10" width="'+(W-20)+'" height="'+(H-20)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+=_txt(40,23,rowHead,11,true);
  for(var c=0;c<colHead.length;c++){out+=_txt(70+colW*c+colW/2,23,colHead[c],12,true);}
  for(var r=0;r<rows.length;r++){var y=10+rowH*(r+1);
    out+='<line x1="10" y1="'+y+'" x2="'+(W-10)+'" y2="'+y+'" stroke="'+FIG_INK+'" stroke-width="1"/>';
    out+=_txt(40,y+13,rows[r][0],12,true);
    for(var k=1;k<rows[r].length;k++){out+=_txt(70+colW*(k-1)+colW/2,y+13,rows[r][k],11,false);}
  }
  for(var v=0;v<=colHead.length;v++){var x=v===0?70:70+colW*v;out+='<line x1="'+x+'" y1="10" x2="'+x+'" y2="'+(H-10)+'" stroke="'+FIG_INK+'" stroke-width="1"/>';}
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u7-outlier-measure-choice
// CONTEXT: u7-outlier-judge
// CONTEXT: u7-expected-count-cr
// CONTEXT: u7-mean-basic
// CONTEXT: u7-range-basic
// CONTEXT: u7-two-event-pct-cr
// CONTEXT: u7-two-events-prob
// CONTEXT: u7-central-problem-cr
E("u7-mean-basic",7,["11.6"],1,"gen",function(){
  var ctx=pick(["quiz scores","laps swum each day","pages read each day","points scored each game","seedlings sprouting each day"]);
  var n=pick([5,5,6]);var vals=[];for(var i=0;i<n;i++)vals.push(ri(2,14));
  var m=u7mean(vals);var ms=fmt(m);
  var cand=u7numOpts(m,[fmt(m+1),fmt(m-1),fmt(u7median(vals)),fmt(m+2),fmt(Math.max.apply(null,vals))]).map(function(v){return String(v);});
  var seen={};var ds=[];cand.forEach(function(v){if(v!==ms&&!seen[v]){seen[v]=1;ds.push({t:v,fb:"That value does not equal the total divided by "+n+". Add all the values first, then divide by how many there are."});}});
  while(ds.length<3){var v=fmt(m+ds.length+2);if(v!==ms&&!seen[v]){seen[v]=1;ds.push({t:v,fb:"Add all the values first, then divide by "+n+"."});}}
  ds=precPair(ms,ds);
  var q=mcq("A student's "+ctx+" are: "+vals.join(", ")+". What is the mean?",
    {t:ms,fb:"Yes: the total is "+fmt(u7mean(vals)*n)+" and "+fmt(u7mean(vals)*n)+" divided by "+n+" is "+ms+"."},ds.slice(0,3),
    "Add the values, then divide by how many there are. \\[ \\begin{aligned} \\text{total} &= "+vals.join(" + ")+" = "+fmt(m*n)+" \\\\ \\text{mean} &= "+fmt(m*n)+" \\div "+n+" = "+ms+" \\end{aligned} \\] The mean is <b>"+ms+"</b>.",
    {mode:"mean",n:n});
  return q;
},["The mean is the total of all the values divided by how many values there are.","Start by adding all the values together."]);

E("u7-median-mode",7,["11.6"],1,"gen",function(){
  var askMode=Math.random()<0.5;
  var base=ri(3,9);var vals;
  if(askMode){var modeV=ri(2,12);var others=[];while(others.length<4){var v=ri(1,15);if(v!==modeV&&others.indexOf(v)<0)others.push(v);}vals=shuffle([modeV,modeV,modeV].concat(others.slice(0,3)));
    var correct=String(modeV);
    var cand=u7numOpts(modeV,[others[0],others[1],Math.round(u7mean(vals))]).map(String);
    var ds=cand.filter(function(v){return v!==correct;}).slice(0,3).map(function(v){return {t:v,fb:"Count how often each value appears. The mode is the value that appears most often."};});
    while(ds.length<3){var v=String(modeV+ds.length+3);ds.push({t:v,fb:"Count how often each value appears."});}
    return mcq("Data set: "+vals.join(", ")+". What is the mode?",{t:correct,fb:"Yes: "+modeV+" appears three times, more often than any other value."},ds,
      "Count the frequency of each value. The value "+modeV+" appears 3 times, more than any other value. The mode is <b>"+modeV+"</b>.",{mode:"mode",shape:"mode"});
  }
  var n=pick([5,7]);vals=[];for(var i=0;i<n;i++)vals.push(ri(1,16));
  var med=u7median(vals);var srt=vals.slice().sort(function(a,b){return a-b;});
  var cand2=u7numOpts(med,[fmt(u7mean(vals)),srt[0],srt[srt.length-1],med+1]).map(function(v){return String(v);});
  var ds2=cand2.filter(function(v){return v!==fmt(med);}).slice(0,3).map(function(v){return {t:v,fb:"Order the values first. The median is the middle value of the ordered list."};});
  while(ds2.length<3){var w=fmt(med+ds2.length+2);ds2.push({t:w,fb:"Order the values first, then take the middle one."});}
  ds2=precPair(fmt(med),ds2);
  return mcq("Data set: "+vals.join(", ")+". What is the median?",{t:fmt(med),fb:"Yes: ordered, the list is "+srt.join(", ")+", and the middle value is "+fmt(med)+"."},ds2,
    "Order the values: "+srt.join(", ")+". With "+n+" values, the middle position holds <b>"+fmt(med)+"</b>.",{mode:"median",shape:"median"});
},["Order the values first for the median; count frequencies for the mode.","Start by rewriting the data set in increasing order."]);

E("u7-range-basic",7,["11.7"],1,"gen",function(){
  var ctx=pick(["daily high temperatures in degrees","heights of plants in centimetres","race times in seconds","numbers of pets per household","goals scored each week"]);
  var lo=ri(2,10),hi=lo+ri(4,14);var vals=[lo,hi];var n=ri(4,6);for(var i=0;i<n;i++)vals.push(ri(lo,hi));vals=shuffle(vals);
  var r=hi-lo;
  var cand=u7numOpts(r,[hi,lo,r+2,Math.max(r-2,0),hi+lo]);
  var ds=cand.map(function(v){return {t:String(v),fb:v===hi?"That is the largest value alone. The range subtracts the smallest value from the largest.":"The range is largest minus smallest: "+hi+" minus "+lo+"."};});
  return mcq("A set of "+ctx+" is: "+vals.join(", ")+". What is the range?",{t:String(r),fb:"Yes: "+hi+" minus "+lo+" equals "+r+"."},ds,
    "The largest value is "+hi+" and the smallest is "+lo+". \\[ \\begin{aligned} \\text{range} &= "+hi+" - "+lo+" \\\\ &= "+r+" \\end{aligned} \\] The range is <b>"+r+"</b>.",{mode:"range"});
},["The range measures spread: largest value minus smallest value.","Start by finding the largest and smallest values in the set."]);

E("u7-prob-basic",7,["12.1","12.2"],1,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var mode=pick(["bag","bag","die","spinner","zero"]);
  if(mode==="zero"){
    var cols=["red","blue","green"];var counts=[ri(2,5),ri(2,5),ri(2,5)];var total=counts[0]+counts[1]+counts[2];
    var absent=pick(["purple","orange","yellow"]);
    var ds=[{t:"1/"+total,fb:"There are no "+absent+" marbles in the bag, so this event cannot happen."},{t:""+counts[0]+"/"+total,fb:"That is the probability of drawing a red marble, a colour that is in the bag. No "+absent+" marbles means the probability is 0."},{t:"1",fb:"A probability of 1 means the event is certain. Drawing "+absent+" is impossible here, not certain."}];
    return mcq("A bag holds "+counts[0]+" red, "+counts[1]+" blue and "+counts[2]+" green marbles. One marble is drawn at random. What is the probability of drawing a "+absent+" marble?",
      {t:"0",fb:"Yes: there are no "+absent+" marbles, so the probability is 0."},ds,
      "There are 0 "+absent+" marbles out of "+total+" in total. \\(P = "+FR(0,total)+" = 0\\). The probability is <b>0</b>.",{mode:"zero"});
  }
  if(mode==="die"){
    var target=pick(["an even number","an odd number","a number greater than 4","a number less than 3","a 6","a number greater than 2"]);
    var fav={"an even number":3,"an odd number":3,"a number greater than 4":2,"a number less than 3":2,"a 6":1,"a number greater than 2":4}[target];
    var cs=u7fracStr(fav,6);
    var alts=[u7fracStr(6-fav,6),fav+"/6",u7fracStr(fav+1,6),u7fracStr(fav,6-fav+6)];
    var seen={};seen[_vk(cs)]=1;var ds=[];
    alts.forEach(function(a){if(!seen[_vk(a)]){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Count the favourable faces first, then write favourable over 6 and simplify."});}});
    var extra=2;while(ds.length<3){var a=u7fracStr(extra,6);if(!seen[_vk(a)]){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Count the favourable faces first, then write favourable over 6 and simplify."});}extra++;}
    return mcq("A fair six-sided die is rolled once. What is the probability of rolling "+target+"?",
      {t:"\\("+cs+"\\)",fb:"Yes: "+fav+" of the 6 faces match, and "+fav+"/6 simplifies to "+cs+"."},ds.slice(0,3),
      "There are "+fav+" favourable faces out of 6. \\(P = "+FR(fav,6)+" = "+cs+"\\). The probability is <b>\\("+cs+"\\)</b>.",{mode:"die"});
  }
  if(mode==="spinner"){
    var secs=pick([4,6,8]);var favSecs=ri(1,secs-1);var cs2=u7fracStr(favSecs,secs);
    var seen2={};seen2[_vk(cs2)]=1;var ds2=[];
    [u7fracStr(secs-favSecs,secs),favSecs+"/"+secs,u7fracStr(favSecs+1,secs),u7fracStr(1,secs)].forEach(function(a){if(!seen2[_vk(a)]&&ds2.length<3){seen2[_vk(a)]=1;ds2.push({t:"\\("+a+"\\)",fb:"Use the number of matching sections over the total number of equal sections, then simplify."});}});
    var e2=2;while(ds2.length<3){var a2=u7fracStr(e2,secs);if(!seen2[_vk(a2)]){seen2[_vk(a2)]=1;ds2.push({t:"\\("+a2+"\\)",fb:"Use matching sections over total sections, then simplify."});}e2++;}
    return mcq("A spinner has "+secs+" equal sections. Exactly "+favSecs+" of the sections are shaded. What is the probability of landing on a shaded section?",
      {t:"\\("+cs2+"\\)",fb:"Yes: "+favSecs+" of "+secs+" sections are shaded, which simplifies to "+cs2+"."},ds2.slice(0,3),
      "Favourable sections: "+favSecs+". Total sections: "+secs+". \\(P = "+FR(favSecs,secs)+" = "+cs2+"\\). The probability is <b>\\("+cs2+"\\)</b>.",{mode:"spinner"});
  }
  var r=ri(1,6),b=ri(1,6),g=ri(0,5);var total2=r+b+g;var colPick=pick(["red","blue"]);var fav2=colPick==="red"?r:b;
  var cs3=u7fracStr(fav2,total2);var seen3={};seen3[_vk(cs3)]=1;var ds3=[];
  [u7fracStr(total2-fav2,total2),fav2+"/"+total2,u7fracStr(fav2,total2-fav2),u7fracStr(fav2+1,total2)].forEach(function(a){if(!seen3[_vk(a)]&&ds3.length<3){seen3[_vk(a)]=1;ds3.push({t:"\\("+a+"\\)",fb:"The numerator counts only the "+colPick+" marbles, and the denominator is the total number of marbles. Simplify at the end."});}});
  var e3=1;while(ds3.length<3){var a3=u7fracStr(e3,total2+3);if(!seen3[_vk(a3)]){seen3[_vk(a3)]=1;ds3.push({t:"\\("+a3+"\\)",fb:"Count the "+colPick+" marbles over the total, then simplify."});}e3++;}
  return mcq("A bag holds "+r+" red, "+b+" blue"+(g?" and "+g+" green":"")+" marbles. One marble is drawn at random. What is the probability of drawing a "+colPick+" marble?",
    {t:"\\("+cs3+"\\)",fb:"Yes: "+fav2+" of the "+total2+" marbles are "+colPick+", which simplifies to "+cs3+"."},ds3.slice(0,3),
    "Favourable outcomes: "+fav2+". Total outcomes: "+total2+". \\(P = "+FR(fav2,total2)+" = "+cs3+"\\). The probability is <b>\\("+cs3+"\\)</b>.",{mode:"bag"});
},["Probability is favourable outcomes divided by total possible outcomes.","Start by counting the favourable outcomes and the total number of outcomes, then simplify the fraction."]);

E("u7-bar-graph",7,["11.6","11.9"],1,"gen",function(){
  var sets=[["Walk","Bus","Bike","Car"],["Hockey","Soccer","Swim","Dance"],["Cats","Dogs","Fish","Birds"],["Pizza","Pasta","Salad","Soup"]];
  var labels=pick(sets);var vals=labels.map(function(){return ri(2,14);});
  var mode=pick(["max","total","diff","read"]);
  var prompt,correct,ds,sol;
  if(mode==="max"){var mi=vals.indexOf(Math.max.apply(null,vals));correct=labels[mi];
    ds=labels.filter(function(l,i){return i!==mi;}).map(function(l){return {t:l,fb:"Compare the bar heights. The tallest bar shows the largest value."};});
    prompt="The bar graph shows survey results. Which category has the greatest number?";sol="The tallest bar is "+labels[mi]+" with "+vals[mi]+". The answer is <b>"+labels[mi]+"</b>.";
  } else if(mode==="total"){var tot=vals.reduce(function(a,b){return a+b;},0);correct=String(tot);
    ds=u7numOpts(tot,[tot+3,tot-2,Math.max.apply(null,vals)]).map(function(v){return {t:String(v),fb:"Add the heights of all four bars to get the total."};});
    prompt="The bar graph shows survey results. How many responses were there in total?";sol="Add the bar values: "+vals.join(" + ")+" = "+tot+". The total is <b>"+tot+"</b>.";
  } else if(mode==="diff"){var i1=ri(0,3),i2=ri(0,3);if(i2===i1)i2=(i1+1)%4;var d=Math.abs(vals[i1]-vals[i2]);correct=String(d);
    ds=u7numOpts(d,[d+2,Math.max(d-1,0),vals[i1]+vals[i2]]).map(function(v){return {t:String(v),fb:"Read both bar heights, then subtract the smaller from the larger."};});
    prompt="The bar graph shows survey results. How many more responses did "+labels[i1]+" get than "+labels[i2]+"?";sol=labels[i1]+" has "+vals[i1]+" and "+labels[i2]+" has "+vals[i2]+". The difference is \\(|"+vals[i1]+" - "+vals[i2]+"| = "+d+"\\). The answer is <b>"+d+"</b>.";
  } else {var i3=ri(0,3);correct=String(vals[i3]);
    ds=u7numOpts(vals[i3],[vals[i3]+1,Math.max(vals[i3]-1,0),vals[(i3+1)%4]]).map(function(v){return {t:String(v),fb:"Find the "+labels[i3]+" bar and read the value at its top."};});
    prompt="The bar graph shows survey results. How many responses did "+labels[i3]+" get?";sol="The top of the "+labels[i3]+" bar sits at "+vals[i3]+". The answer is <b>"+vals[i3]+"</b>.";
  }
  var q=mcq(prompt,{t:correct,fb:"Yes, that reading matches the bar graph."},ds,sol,{mode:mode,shape:(mode)});
  q.figure=u7barSVG(labels,vals,"Responses");
  return q;
},["Read each bar height from the top of the bar before you calculate.","Start by listing the value of every bar shown."]);

E("u7-line-graph",7,["11.9"],1,"gen",function(){
  var days=["Mon","Tue","Wed","Thu","Fri"];var vals=days.map(function(){return ri(6,24);});
  var mode=pick(["warmest","change","read"]);
  var prompt,correct,ds,sol;
  if(mode==="warmest"){var mi=vals.indexOf(Math.max.apply(null,vals));correct=days[mi];
    ds=days.filter(function(d,i){return i!==mi;}).slice(0,3).map(function(d){return {t:d,fb:"The highest point on the line graph marks the greatest temperature."};});
    prompt="The line graph shows the daily high temperature for five days. On which day was it warmest?";sol="The highest point is on "+days[mi]+" at "+vals[mi]+" degrees. The answer is <b>"+days[mi]+"</b>.";
  } else if(mode==="change"){var i1=ri(0,2),i2=ri(3,4);var d=vals[i2]-vals[i1];correct=String(d);
    ds=u7numOpts(d,[d+2,d-2,-d===d?d+3:-d]).map(function(v){return {t:String(v),fb:"Subtract the earlier temperature from the later temperature, keeping the sign."};});
    if(ds.length<3)ds.push({t:String(d+5),fb:"Subtract the earlier temperature from the later temperature, keeping the sign."});
    prompt="The line graph shows the daily high temperature for five days. By how many degrees did the temperature change from "+days[i1]+" to "+days[i2]+"?";sol="\\[ \\begin{aligned} \\text{change} &= "+vals[i2]+" - "+vals[i1]+" \\\\ &= "+d+" \\end{aligned} \\] The change is <b>"+d+" degrees</b>.";
  } else {var i3=ri(0,4);correct=String(vals[i3]);
    ds=u7numOpts(vals[i3],[vals[i3]+2,Math.max(vals[i3]-2,0),vals[(i3+2)%5]]).map(function(v){return {t:String(v),fb:"Find "+days[i3]+" on the horizontal axis and read the point value above it."};});
    prompt="The line graph shows the daily high temperature for five days. What was the temperature on "+days[i3]+"?";sol="The point above "+days[i3]+" sits at "+vals[i3]+" degrees. The answer is <b>"+vals[i3]+" degrees</b>.";
  }
  var q=mcq(prompt,{t:correct,fb:"Yes, that reading matches the line graph."},ds,sol,{mode:mode,shape:(mode)});
  q.figure=u7lineSVG(days,vals,"Degrees");
  return q;
},["Each point on a line graph gives the value for that day.","Start by reading the two values you need straight off the graph."]);

E("u7-circle-graph",7,["11.9"],1,"gen",function(){
  var labelSets=[["Bus","Walk","Bike"],["Reading","Games","Sport","Music"],["Apples","Bananas","Oranges"],["Red","Blue","Green","Yellow"],["Soccer","Hockey","Dance"],["Tea","Juice","Water","Milk"]];
  var pctSets=[[50,30,20],[40,30,20,10],[25,50,25],[30,30,25,15],[60,25,15],[45,35,20],[20,20,30,30],[35,45,20]];
  var labels=pick(labelSets);var pcts=pick(pctSets);var guard=0;while(pcts.length!==labels.length&&guard<20){pcts=pick(pctSets);guard++;}
  if(pcts.length!==labels.length){labels=["Bus","Walk","Bike","Car"];pcts=[40,30,20,10];}
  var total=pick([40,60,80,100,120,160,200]);var idx=ri(0,labels.length-1);var qty=pcts[idx]*total/100;
  var ctx=pick(["travel to school","choose a free-time activity","pick a favourite fruit","pick a favourite colour","join a sports club","choose a drink"]);
  var prompt="A circle graph shows how "+total+" students "+ctx+". What number of students does the "+labels[idx]+" section represent?";
  var ds=u7numOpts(qty,[qty+5,Math.max(qty-5,1),pcts[idx]]).map(function(v){return {t:String(v),fb:"Multiply the percent for that section by the total number of students."};});
  var q=mcq(prompt,{t:String(qty),fb:"Yes: "+pcts[idx]+" percent of "+total+" is "+qty+"."},ds,
    "The "+labels[idx]+" section is "+pcts[idx]+" percent of the total. \\[ \\begin{aligned} \\text{quantity} &= "+fmt(pcts[idx]/100,2)+" \\times "+total+" \\\\ &= "+qty+" \\end{aligned} \\] The answer is <b>"+qty+" students</b>.",{mode:"circle"});
  q.figure=u7pieSVG(labels.map(function(l,i){return {label:l,pct:pcts[i]};}));
  return q;
},["A circle graph section shows a percent of the whole total.","Start by multiplying the section percent, written as a decimal, by the total."]);

E("u7-choose-measure",7,["11.8"],2,"var",varset([
  function(){return mcq("A shoe store records the sizes sold in one day. The owner wants to know which size to stock most. Which measure is most appropriate?",
    {t:"Mode",fb:"Yes: the mode names the size sold most often, which is exactly what stocking needs."},
    [{t:"Mean",fb:"The mean size may fall between sizes and does not name the most common size."},{t:"Median",fb:"The median gives the middle size, not the size sold most often."},{t:"Range",fb:"The range measures spread, not which size sells most."}],
    "Stocking decisions depend on the most frequent size, which is the mode. The answer is <b>Mode</b>.",{mode:"shoe"});},
  function(){return mcq("Ten workers earn typical wages, and the owner earns far more than everyone else. Which measure best reports a typical wage?",
    {t:"Median",fb:"Yes: the median is the middle wage and is barely moved by the one very large wage."},
    [{t:"Mean",fb:"The mean is pulled upward by the owner's wage, so it overstates a typical wage."},{t:"Mode",fb:"Wages may all be different, so there may be no mode to report."},{t:"Range",fb:"The range measures spread, not a typical value."}],
    "One extreme wage pulls the mean up. The middle value, the median, better represents a typical wage. The answer is <b>Median</b>.",{mode:"wage"});},
  function(){return mcq("A teacher wants one number for the class's overall quiz performance to compare total points earned across two classes of the same size. Which measure fits best?",
    {t:"Mean",fb:"Yes: the mean uses every score and reflects the total points earned."},
    [{t:"Mode",fb:"The mode only names the most common score and ignores the rest."},{t:"Median",fb:"The median uses only the middle score and ignores how high or low the others are."},{t:"Range",fb:"The range measures spread, not overall performance."}],
    "Comparing totals across equal-size groups calls for the mean, which uses every value. The answer is <b>Mean</b>.",{mode:"quiz"});},
  function(){return mcq("A survey asks students for their favourite lunch item. Which measure can describe the most popular choice?",
    {t:"Mode",fb:"Yes: favourite items are categories, and the mode names the most chosen category."},
    [{t:"Mean",fb:"Categories have no numerical average, so a mean cannot be computed."},{t:"Median",fb:"Categories cannot be ordered into a meaningful middle value here."},{t:"Range",fb:"The range needs numerical values and measures spread."}],
    "The data are categories, so only the mode applies: it names the most popular choice. The answer is <b>Mode</b>.",{mode:"lunch"});},
  function(){return mcq("House prices on a street are mostly similar, except one mansion worth far more. A report wants the typical house price. Which measure is most appropriate?",
    {t:"Median",fb:"Yes: the median sits among the typical prices and resists the mansion's pull."},
    [{t:"Mean",fb:"The mansion pulls the mean well above the typical price on the street."},{t:"Mode",fb:"Prices are unlikely to repeat exactly, so a mode may not exist."},{t:"Range",fb:"The range measures spread, not a typical price."}],
    "The single mansion is an outlier that distorts the mean. The median gives the typical price. The answer is <b>Median</b>.",{mode:"house"});}
]),["Match the measure to the question: most frequent, middle, or overall average.","Start by asking what the report needs to describe, and whether any value is extreme."]);

E("u7-outlier-find",7,["11.10"],1,"gen",function(){
  var base=ri(10,30);var cluster=[];for(var i=0;i<5;i++)cluster.push(base+ri(-3,4));
  var high=Math.random()<0.5;var out=high?base+ri(25,45):Math.max(base-ri(18,26),1);
  var vals=shuffle(cluster.concat([out]));
  var others=cluster.slice().sort(function(a,b){return a-b;});
  var cand=[others[4],others[0],Math.round(u7median(vals))];
  var seen={};seen[String(out)]=1;var ds=[];
  cand.forEach(function(v){if(!seen[String(v)]){seen[String(v)]=1;ds.push({t:String(v),fb:"That value sits inside the main cluster. An outlier lies far away from the rest of the data."});}});
  var k=1;while(ds.length<3){var v=out+k*7;k++;if(seen[String(v)])continue;seen[String(v)]=1;ds.push({t:String(v),fb:"That value is not even in the data set. Check each listed value against the cluster."});}
  return mcq("Data set: "+vals.join(", ")+". Which value is an outlier?",
    {t:String(out),fb:"Yes: "+out+" lies far from the cluster of values near "+base+"."},ds,
    "Most values cluster near "+base+", between "+Math.min.apply(null,cluster)+" and "+Math.max.apply(null,cluster)+". The value "+out+" lies far outside that cluster. The outlier is <b>"+out+"</b>.",{mode:"find"});
},["An outlier is a value far removed from the main cluster of data.","Start by picturing the values on a number line and looking for a gap."]);

E("u7-missing-value-cr",7,["11.9"],2,"gen",function(){
  var meanT=ri(6,12);var known=[];var s=0;for(var i=0;i<4;i++){var v=ri(3,15);known.push(v);s+=v;}
  var missing=5*meanT-s;var guard=0;
  while((missing<1||missing>20)&&guard<40){known=[];s=0;for(var j=0;j<4;j++){var w=ri(3,15);known.push(w);s+=w;}missing=5*meanT-s;guard++;}
  if(missing<1||missing>20){known=[meanT-2,meanT,meanT+1,meanT+1];s=4*meanT;missing=meanT;}
  return numq("Four quiz scores are "+known.join(", ")+". What fifth score gives a mean of exactly "+meanT+"?",
    missing,0,
    "The five scores must total \\(5 \\times "+meanT+" = "+(5*meanT)+"\\). \\[ \\begin{aligned} \\text{known total} &= "+known.join(" + ")+" = "+s+" \\\\ \\text{fifth score} &= "+(5*meanT)+" - "+s+" = "+missing+" \\end{aligned} \\] The fifth score is <b>"+missing+"</b>.",
    {mode:"missing",mean:meanT});
},["Work backwards from the mean: the total is the mean times the number of values.","Start by multiplying the target mean by 5 to find the required total."]);

E("u7-median-range-cr",7,["11.6","11.7"],1,"gen",function(){
  var mode=pick(["median6","median5","range"]);
  if(mode==="range"){var lo=ri(3,12),hi=lo+ri(5,16);var vals=[lo,hi];for(var i=0;i<4;i++)vals.push(ri(lo,hi));vals=shuffle(vals);
    return numq("Data set: "+vals.join(", ")+". What is the range?",hi-lo,0,
      "The largest value is "+hi+" and the smallest is "+lo+". \\[ \\begin{aligned} \\text{range} &= "+hi+" - "+lo+" \\\\ &= "+(hi-lo)+" \\end{aligned} \\] The range is <b>"+(hi-lo)+"</b>.",{mode:"range",shape:"range"});
  }
  if(mode==="median5"){var v5=[];for(var a=0;a<5;a++)v5.push(ri(2,18));var s5=v5.slice().sort(function(x,y){return x-y;});var med5=s5[2];
    return numq("Data set: "+v5.join(", ")+". What is the median?",med5,0,
      "Order the values: "+s5.join(", ")+". The middle value is <b>"+med5+"</b>.",{mode:"median5",shape:"median5"});
  }
  var v6=[];for(var b=0;b<6;b++)v6.push(ri(2,20));var s6=v6.slice().sort(function(x,y){return x-y;});var med6=(s6[2]+s6[3])/2;
  return numq("Data set: "+v6.join(", ")+". What is the median?",med6,0.01,
    "Order the values: "+s6.join(", ")+". With six values, average the two middle values. \\[ \\begin{aligned} \\text{median} &= \\frac{"+s6[2]+" + "+s6[3]+"}{2} \\\\ &= "+fmt(med6)+" \\end{aligned} \\] The median is <b>"+fmt(med6)+"</b>.",{mode:"median6",shape:"median6"});
},["Order the values before finding a median; the range needs only the two extremes.","Start by rewriting the data set in increasing order."]);

E("u7-two-event-pct-cr",7,["12.4","12.5","12.7"],1,"gen",function(){
  var fam=pick(["coinspin","coinspin","coindie","twocoin","spindie","twospin","dicesum"]);
  var fav,total,desc;
  var opener=pick(["At a games table","In a class activity","During a board game","At the school fair","In a probability lesson"]);
  if(fam==="coinspin"){var s1=pick([3,4,5,6,8]);var k=ri(1,s1);var face=pick(["heads","tails"]);fav=1;total=2*s1;desc="a coin is tossed and a "+s1+"-section spinner is spun, and the outcome is "+face+" and section "+k;}
  else if(fam==="coindie"){var tg=pick([["heads and an even number",3],["tails and an odd number",3],["heads and a number greater than 4",2],["tails and a number less than 3",2],["heads and a 5",1],["tails and a 2",1]]);fav=tg[1];total=12;desc="a coin is tossed and a die is rolled, and the outcome is "+tg[0];}
  else if(fam==="twocoin"){var tg2=pick([["two heads",1],["two tails",1],["exactly one head",2],["at least one head",3]]);fav=tg2[1];total=4;desc="two coins are tossed, and the outcome is "+tg2[0];}
  else if(fam==="spindie"){var s2=pick([3,4,5,6]);var k2=ri(1,s2);var j=ri(1,6);fav=1;total=6*s2;desc="a "+s2+"-section spinner is spun and a die is rolled, and the outcome is section "+k2+" and a "+j;}
  else if(fam==="twospin"){var s3=pick([3,4,5]);var k3=ri(1,s3);fav=1;total=s3*s3;desc="a "+s3+"-section spinner is spun twice, and the outcome is section "+k3+" both times";}
  else {var t=ri(2,8);fav=t<=7?t-1:13-t;total=36;desc="two dice are rolled, and the outcome is a total of "+t;}
  var pct=fav/total*100;
  var pctR=Math.round(pct*100)/100; /* Nov 26, 2026: the solution prints the pre-rounded percent, matching the key (a dealt-quality fix from the Math 7 guide audit). */
  return numq(opener+", "+desc+". What is the theoretical probability of this outcome, as a percent?",
    Math.round(pct*100)/100,0.02,
    "The combined sample space has "+total+" equally likely outcomes, and "+fav+" of them match. \\[ \\begin{aligned} P &= "+FR(fav,total)+" \\\\ &= "+fmt(pctR,2)+"\\% \\end{aligned} \\] The probability is <b>"+fmt(pctR,2)+"%</b>.",
    {mode:"pct",total:total,fav:fav});
},["List the combined sample space size first: multiply the outcomes of each event.","Start by counting all combined outcomes, then the matching ones."]);
E("u7-sample-space",7,["12.3","12.4"],1,"gen",function(){
  var mode=pick(["table","table","count","favcount"]);
  if(mode==="table"){
    var d=pick([3,4,5,6]);var useSpin=Math.random()<0.4;
    var colHead=useSpin?["A","B","C"]:["H","T"];var ncols=colHead.length;
    var rows=[];for(var r=1;r<=d;r++){var row=[String(r)];for(var c=0;c<ncols;c++)row.push(colHead[c]+r);rows.push(row);}
    var total=d*ncols;var ask=pick(["total","dienum","single"]);
    if(ask==="total"){
      var dsT=u7numOpts(total,[total+ncols,total-d,d+ncols]).map(function(v){return {t:String(v),fb:"Multiply the outcomes of one event by the outcomes of the other, or count every cell in the table."};});
      var qT=mcq("The table shows all outcomes when a "+(useSpin?"three-section spinner is spun":"coin is tossed")+" and a "+d+"-sided die is rolled. How many outcomes are in the sample space?",
        {t:String(total),fb:"Yes: "+d+" die results times "+ncols+" results from the other event gives "+total+"."},dsT,
        "Multiply the outcomes of each event: \\("+d+" \\times "+ncols+" = "+total+"\\). The sample space has <b>"+total+"</b> outcomes.",{mode:"table",shape:"table"});
      qT.figure=u7tableSVG("Die",colHead,rows);return qT;
    }
    if(ask==="dienum"){var target=ri(1,d);
      /* Option A fix (Nov 2026): this ask is worded for the coin, so force the coin table here regardless of the spinner draw; the spinner table stays in play for the total ask only. */
      var chead=["H","T"],cnc=2,ctot=d*2,crows=[];for(var cr=1;cr<=d;cr++){var crow=[String(cr)];for(var cc=0;cc<cnc;cc++)crow.push(chead[cc]+cr);crows.push(crow);}
      var dsD=u7numOpts(cnc,[cnc+1,ctot,d]).map(function(v){return {t:String(v),fb:"Find the row for that die number and count its cells, one for each result of the other event."};});
      var qD=mcq("The table shows all outcomes when a coin is tossed and a "+d+"-sided die is rolled. How many outcomes have die number "+target+"?",
        {t:String(cnc),fb:"Yes: die number "+target+" appears once with heads and once with tails."},dsD,
        "The row for die number "+target+" holds one cell for heads and one for tails. The answer is <b>"+cnc+"</b> outcomes.",{mode:"table",shape:"table"});
      qD.figure=u7tableSVG("Die",chead,crows);return qD;
    }
    var k=ri(1,d);var face=pick(["H","T"]);
    /* Option A fix (Nov 2026): as in the dienum branch above, force the coin table for this coin-worded ask. */
    var chead=["H","T"],cnc=2,ctot=d*2,crows=[];for(var cr=1;cr<=d;cr++){var crow=[String(cr)];for(var cc=0;cc<cnc;cc++)crow.push(chead[cc]+cr);crows.push(crow);}
    var dsS=u7numOpts(1,[2,d,ctot]).map(function(v){return {t:String(v),fb:"A single exact combination appears exactly once in a complete outcome table."};});
    var qS=mcq("The table shows all outcomes when a coin is tossed and a "+d+"-sided die is rolled. How many outcomes are exactly "+face+k+" (coin result "+face+", die number "+k+")?",
      {t:"1",fb:"Yes: that exact combination fills exactly one cell of the table."},dsS,
      "Each cell of the table is one exact combination, and "+face+k+" fills one cell. The answer is <b>1</b>.",{mode:"table",shape:"table"});
    qS.figure=u7tableSVG("Die",chead,crows);return qS;
  }
  var devA=[["coin",2],["three-section spinner",3],["four-section spinner",4],["five-section spinner",5],["six-sided die",6],["eight-sided die",8]];
  var devB=[["coin",2],["four-sided die",4],["six-section spinner",6],["eight-sided die",8],["three-section spinner",3],["four-sided die",4]];
  var A=pick(devA),B=pick(devB);var guard=0;while(A[1]*B[1]>36&&guard<20){B=pick(devB);guard++;}
  if(A[1]*B[1]>36){B=["four-sided die",4];}
  var tot=A[1]*B[1];
  if(mode==="favcount"){
    var dsF=u7numOpts(A[1],[B[1],tot,A[1]+B[1]]).map(function(v){return {t:String(v),fb:"Fix the named result for the second event; the first event can still show any of its outcomes."};});
    return mcq("A "+A[0]+" is used together with a "+B[0]+". In the combined sample space, how many outcomes show one specified result on the "+B[0]+" (with any result on the "+A[0]+")?",
      {t:String(A[1]),fb:"Yes: the second event is fixed, and the "+A[0]+" can show any of its "+A[1]+" outcomes."},dsF,
      "With the second event fixed at one result, the first event still has "+A[1]+" possible results. The answer is <b>"+A[1]+"</b> outcomes.",{mode:"favcount",shape:"favcount"});
  }
  var ds3=u7numOpts(tot,[A[1]+B[1],tot+4,Math.max(tot-2,2),tot*2]).map(function(v){return {t:String(v),fb:"For independent events, multiply the number of outcomes of each event."};});
  return mcq("A "+A[0]+" is used together with a "+B[0]+". How many outcomes are in the combined sample space?",
    {t:String(tot),fb:"Yes: "+A[1]+" outcomes times "+B[1]+" outcomes gives "+tot+"."},ds3,
    "The events are independent, so multiply: \\("+A[1]+" \\times "+B[1]+" = "+tot+"\\). The sample space has <b>"+tot+"</b> outcomes.",{mode:"count",shape:"count"});
},["For two independent events, multiply the outcome counts to size the sample space.","Start by counting the outcomes of each event on its own."]);
E("u7-exp-vs-theor",7,["12.6"],1,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var trials=pick([20,40,50,100]);var theo=pick([["rolling a 6 on a die",1,6],["flipping heads",1,2],["landing on one section of a four-section spinner",1,4],["drawing a red marble from 3 red and 2 blue",3,5]]);
  var expected=theo[1]/theo[2]*trials;var obs=Math.max(1,Math.round(expected+ri(-4,4)));var guard=0;while(obs===expected&&guard<10){obs=Math.max(1,Math.round(expected+ri(-4,4)));guard++;}
  var expP=obs/trials;var mode=pick(["expfrac","compare"]);
  if(mode==="compare"){
    var larger=expP>theo[1]/theo[2]?"Experimental probability is larger":"Theoretical probability is larger";
    var other=larger.indexOf("Experimental")===0?"Theoretical probability is larger":"Experimental probability is larger";
    return mcq("In "+trials+" trials of "+theo[0]+", the outcome occurred "+obs+" times. Which statement compares the probabilities correctly?",
      {t:larger,fb:"Yes: the experimental value is "+u7fracStr(obs,trials)+" and the theoretical value is "+u7fracStr(theo[1],theo[2])+", and comparing them gives this result."},
      [{t:other,fb:"Compare the two values directly: experimental is "+obs+"/"+trials+", theoretical is "+theo[1]+"/"+theo[2]+"."},{t:"The two probabilities are exactly equal",fb:"The counts do not match the theoretical share exactly, so the probabilities differ."},{t:"The two cannot be compared directly",fb:"Both are fractions between 0 and 1, so they can be compared directly."}],
      "Experimental probability: \\("+FR(obs,trials)+"\\). Theoretical probability: \\("+FR(theo[1],theo[2])+"\\). Comparing the two, <b>"+larger.toLowerCase()+"</b>.",{mode:"compare",shape:"compare"});
  }
  var cs=u7fracStr(obs,trials);
  var seen={};seen[_vk(cs)]=1;var ds=[];
  [u7fracStr(theo[1],theo[2]),obs+"/"+trials,u7fracStr(trials-obs,trials)].forEach(function(a){if(!seen[_vk(a)]&&ds.length<3){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Experimental probability uses the observed count over the number of trials, then simplifies."});}});
  var e=2;while(ds.length<3){var a2=u7fracStr(e,trials);if(!seen[_vk(a2)]){seen[_vk(a2)]=1;ds.push({t:"\\("+a2+"\\)",fb:"Experimental probability uses the observed count over the number of trials, then simplifies."});}e++;}
  return mcq("In "+trials+" trials of "+theo[0]+", the outcome occurred "+obs+" times. What is the experimental probability of the outcome?",
    {t:"\\("+cs+"\\)",fb:"Yes: "+obs+" successes out of "+trials+" trials simplifies to "+cs+"."},ds,
    "Experimental probability is successes over trials. \\(P = "+FR(obs,trials)+" = "+cs+"\\). The experimental probability is <b>\\("+cs+"\\)</b>.",{mode:"expfrac",shape:"expfrac"});
},["Experimental probability comes from results: successes divided by trials.","Start by writing the observed count over the total number of trials."]);

E("u7-two-events-prob",7,["12.1","12.5"],2,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var fam=pick(["twocoin","coindie","coindie","spincoin","spindie","twospin","dicesum"]);
  var fav,total,desc,target;
  if(fam==="twocoin"){var tg=pick([["two heads",1],["two tails",1],["exactly one head",2],["at least one head",3],["exactly one tail",2]]);fav=tg[1];total=4;desc="two coins are tossed";target=tg[0];}
  else if(fam==="coindie"){var tg2=pick([["heads and an even number",3],["tails and an odd number",3],["heads and a number greater than 4",2],["heads and a number less than 3",2],["tails and a 6",1],["heads and a 1",1],["heads and a prime number",3]]);fav=tg2[1];total=12;desc="a coin is tossed and a die is rolled";target=tg2[0];}
  else if(fam==="spincoin"){var s1=pick([3,4,6,8]);var k=ri(1,s1);var face=pick(["heads","tails"]);fav=1;total=2*s1;desc="a "+s1+"-section spinner is spun and a coin is tossed";target="section "+k+" and "+face;}
  else if(fam==="spindie"){var s2=pick([3,4,5,6]);var k2=ri(1,s2);var j=ri(1,6);fav=1;total=6*s2;desc="a "+s2+"-section spinner is spun and a die is rolled";target="section "+k2+" and a "+j;}
  else if(fam==="twospin"){var s3=pick([3,4,5,6]);var k3=ri(1,s3);var k4=ri(1,s3);fav=1;total=s3*s3;desc="a "+s3+"-section spinner is spun twice";target="section "+k3+" then section "+k4;}
  else {var t=ri(2,9);fav=t<=7?t-1:13-t;total=36;desc="two dice are rolled";target="a total of "+t;}
  var opener=pick(["When ","At a games table, when ","In a class game, when ","During a board game, when "]);
  var cs=u7fracStr(fav,total);
  var seen={};seen[_vk(cs)]=1;var ds=[];
  [u7fracStr(total-fav,total),fav+"/"+total,u7fracStr(fav+1,total),u7fracStr(fav,total+6)].forEach(function(a){if(!seen[_vk(a)]&&ds.length<3){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Count the matching combined outcomes over the full sample space, then simplify."});}});
  var e=3;while(ds.length<3){var a2=u7fracStr(e,total);if(!seen[_vk(a2)]){seen[_vk(a2)]=1;ds.push({t:"\\("+a2+"\\)",fb:"Count the matching combined outcomes over the full sample space, then simplify."});}e++;}
  return mcq(opener+desc+", what is the theoretical probability of getting "+target+"?",
    {t:"\\("+cs+"\\)",fb:"Yes: "+fav+" of the "+total+" combined outcomes match, which simplifies to "+cs+"."},ds,
    "The sample space has "+total+" equally likely outcomes and "+fav+" match the target. \\(P = "+FR(fav,total)+" = "+cs+"\\). The probability is <b>\\("+cs+"\\)</b>.",{mode:"two",fam:fam,shape:(fam)});
},["Build the combined sample space first, then count the matching outcomes.","Start by multiplying the outcome counts of the two events to get the sample space size."]);
E("u7-outlier-effect",7,["11.11","11.8"],1,"gen",function(){
    var base=ri(8,15);var vals=[];for(var i=0;i<5;i++)vals.push(base+ri(-2,3));var out=base+ri(30,50);var all=vals.concat([out]);
    return mcq("Data set: "+shuffle(all).join(", ")+". The value "+out+" is an outlier. Which statement describes its effect correctly?",
      {t:"It raises the mean a lot but barely changes the median",fb:"Yes: the mean uses the outlier's full size, while the median only shifts position slightly."},
      [{t:"It raises the median a lot but barely changes the mean",fb:"The median depends on position, not size, so one large value barely moves it. The mean absorbs the full value."},{t:"It changes the mean and median by the same amount",fb:"The mean is pulled toward the outlier; the median is not, so the effects differ."},{t:"It has no effect on either measure",fb:"The mean must rise because the total grows while the count grows by only one."}],
      "The outlier adds a large amount to the total, pulling the mean up strongly. The median, based on position, moves very little. The answer is <b>It raises the mean a lot but barely changes the median</b>.",{mode:"effect"});
},["Ask which measure the outlier can pull: the mean uses every value's size.","Start by checking whether one value is far from the rest of the data."]);


E("u7-outlier-measure-choice",7,["11.11","11.8"],2,"gen",function(){
  var base2=ri(20,40);
  return mcq("Salaries at a small shop are mostly near $"+base2+",000, but the owner earns $"+(base2+120)+",000. Which measure should a report use for a typical salary, and why?",
    {t:"Median, because the owner's salary pulls the mean upward",fb:"Yes: the median resists the single extreme salary and stays typical."},
    [{t:"Mean, because it uses every salary including the owner's",fb:"Using every salary is exactly the problem here: the extreme salary drags the mean away from typical."},{t:"Mode, because most salaries repeat exactly",fb:"Salaries rarely repeat exactly, so a mode may not exist."},{t:"Range, because it shows the typical salary",fb:"The range shows spread between extremes, not a typical value."}],
    "One extreme salary distorts the mean. The median stays among the typical salaries. The answer is <b>Median, because the owner's salary pulls the mean upward</b>.",{mode:"choose"});
},["Ask which measure the outlier can pull: the mean uses every value's size.","Start by checking whether one value is far from the rest of the data."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Recognition in judgement dress: each key is the guide's own taught verdict for its case (the Focus for Learning for 11.10 states that outliers from error should be ignored, genuine extreme values included, and the median preferred when outliers are present), recognized among options that fail on their face. Recognition test.
// LEVELBASIS: u7-outlier-judge=decide how an outlier affects a data report (11.10, 11.12, 11.13)
E("u7-outlier-judge",7,["11.10","11.12","11.13"],2,"var",varset([
  function(){return mcq("A runner's race times in seconds are mostly near 62, but one time is 95 because the runner stopped to retie a shoe. A report of the runner's typical time should:",
    {t:"Leave out the 95, because it reflects the stop, not the runner's speed",fb:"Yes: the outlier came from an interruption, so it misrepresents typical performance."},
    [{t:"Keep the 95, because every recorded value must always be used",fb:"Values caused by a recording problem or interruption may fairly be excluded with a stated reason."},{t:"Keep the 95 and report only the mean of all the runner's recorded race times",fb:"The mean with the 95 included would overstate the typical time the most."},{t:"Replace the 95 with the fastest time the runner has ever recorded",fb:"Changing a recorded value to a different number invents data."}],
    "The 95 second time was caused by a stop, not by running speed, so it should be excluded when reporting typical performance. The answer is <b>Leave out the 95</b>.",{mode:"race"});},
  function(){return mcq("A class collects the heights of all 20 students. One student is much taller than the rest, but the measurement is correct. For a report on the class's heights, the tall value should:",
    {t:"Be kept, because it is a genuine member of the class",fb:"Yes: a correct measurement belonging to the group stays in the report, and the median can limit its pull."},
    [{t:"Be left out, because it is much larger than the others",fb:"Size alone is not a reason to drop a correct value that belongs to the group."},{t:"Be changed to match the second tallest student",fb:"Adjusting a correct measurement invents data."},{t:"Force the report to use only the range",fb:"The range highlights the extremes instead of describing the class."}],
    "The value is correct and belongs to the group, so it stays. A median can be reported to limit its effect. The answer is <b>Be kept</b>.",{mode:"height"});},
  function(){return mcq("A weather station records daily rainfall. One day shows 480 mm because of a sensor error; every other day shows under 30 mm. For the monthly rainfall report, the 480 mm value should:",
    {t:"Be left out, because it is a measurement error",fb:"Yes: an error value does not describe real rainfall and would badly distort the totals."},
    [{t:"Be kept, because instruments are always right",fb:"A value far outside what is physically consistent with the rest signals an error to check."},{t:"Be averaged in, since one value cannot matter much",fb:"A single huge value can shift a mean a great deal, especially in a small set."},{t:"Be replaced with 30 mm, the next largest value",fb:"Replacing it with a guessed value invents data; excluding an error is the honest step."}],
    "The 480 mm reading is a sensor error, so it is excluded from the report. The answer is <b>Be left out, because it is a measurement error</b>.",{mode:"rain"});},
  function(){return mcq("A fundraiser totals donations from 12 people. Eleven gave $10 to $25, and one gave $500. The organizer reports the typical donation. The best approach is:",
    {t:"Report the median, and mention the $500 gift separately",fb:"Yes: the median reflects the typical gift while the large gift is still acknowledged."},
    [{t:"Report the mean, since it gives the typical donation",fb:"The mean here is near $63, which no typical donor gave; the $500 pulls it up."},{t:"Leave the $500 out of all records kept by the organizer",fb:"The gift is real money and belongs in totals, even if the median better shows the typical gift."},{t:"Report the mode of the donations given by the twelve people",fb:"The donations differ, so there is likely no mode to report."}],
    "The $500 gift is genuine, so it stays in the records, but the median better represents a typical donation. The answer is <b>Report the median, and mention the $500 gift separately</b>.",{mode:"donation"});},
  function(){return mcq("Which situation is one where an outlier should be kept in the data when reporting results?",
    {t:"A basketball player scores 41 points in one game while usually scoring near 15",fb:"Yes: the big game really happened and is part of the player's record."},
    [{t:"A scale misreads a mass as 900 kg for a 9 kg object in the whole experiment",fb:"That value is an instrument error, not a real result."},{t:"A time is typed as 450 seconds instead of 45.0 seconds in the results table",fb:"That value is a typing error and should be corrected or excluded."},{t:"A temperature sensor left in direct sun reads far above the air temperature",fb:"That reading does not measure what the study intends, so it should be excluded."}],
    "A genuine standout performance belongs in the data. Errors from instruments or typing do not. The answer is <b>A basketball player scores 41 points in one game</b>.",{mode:"keep"});}
]),["Decide first whether the outlier is genuine data or an error, then choose the handling.","Start by asking what caused the unusual value."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Three taught mean routines: the missing score is the standard total-minus-sum inversion of the mean relation, the combined mean turns each group mean back into a total before dividing, and the outlier mode removes the named outlier before averaging. Reverse-construction qualification: the inversion is the mean's standard problem form, settled by one taught inverse move. Level 2.
// LEVELBASIS: u7-central-problem-cr=solve mean problems, including a missing value and combined groups (11.9, 11.11)
E("u7-central-problem-cr",7,["11.9","11.11"],2,"gen",function(){
  var mode=pick(["remove","combine","target"]);
  if(mode==="remove"){
    var base=ri(6,12);var vals=[];for(var i=0;i<5;i++)vals.push(base+ri(-2,2));var out=base+ri(28,44);var all=shuffle(vals.concat([out]));
    var m5=u7mean(vals);
    return numq("Data set: "+all.join(", ")+". The largest value is an outlier. What is the mean of the remaining five values?",
      m5,0.01,
      "Remove the outlier "+out+". The remaining values total "+fmt(m5*5)+". \\[ \\begin{aligned} \\text{mean} &= "+fmt(m5*5)+" \\div 5 \\\\ &= "+fmt(m5)+" \\end{aligned} \\] The mean is <b>"+fmt(m5)+"</b>.",{mode:"remove",shape:"remove"});
  }
  if(mode==="combine"){
    var n1=pick([4,5]),n2=pick([4,5]);var m1=ri(6,11),m2=ri(7,13);var ans=(n1*m1+n2*m2)/(n1+n2);
    return numq("Group A has "+n1+" students with a mean score of "+m1+". Group B has "+n2+" students with a mean score of "+m2+". What is the mean score of all the students combined?",
      ans,0.01,
      "Turn each mean back into a total. \\[ \\begin{aligned} \\text{total} &= "+n1+" \\times "+m1+" + "+n2+" \\times "+m2+" = "+(n1*m1+n2*m2)+" \\\\ \\text{mean} &= "+(n1*m1+n2*m2)+" \\div "+(n1+n2)+" = "+fmt(ans)+" \\end{aligned} \\] The combined mean is <b>"+fmt(ans)+"</b>.",{mode:"combine",shape:"combine"});
  }
  var cur=[ri(5,9),ri(5,9),ri(5,9),ri(5,9)];var s=cur.reduce(function(a,b){return a+b;},0);var target=ri(72,88);var need=target/10*5-s;var guard=0;
  while((need<1||need>10)&&guard<30){cur=[ri(5,9),ri(5,9),ri(5,9),ri(5,9)];s=cur.reduce(function(a,b){return a+b;},0);need=target/10*5-s;guard++;}
  if(need<1||need>10){cur=[7,7,7,7];s=28;target=76;need=10;}
  return numq("After four tests, a student's scores are "+cur.join(", ")+" out of 10. What score on the fifth test gives an overall mean of "+fmt(target/10,1)+" out of 10?",
    need,0.01,
    "Five tests with mean "+fmt(target/10,1)+" must total \\(5 \\times "+fmt(target/10,1)+" = "+fmt(target/2,1)+"\\). \\[ \\begin{aligned} \\text{fifth score} &= "+fmt(target/2,1)+" - "+s+" \\\\ &= "+fmt(need,1)+" \\end{aligned} \\] The fifth score is <b>"+fmt(need,1)+"</b>.",{mode:"target",shape:"target"});
},["Turn means into totals first; totals are what combine and compare.","Start by multiplying each mean by its number of values."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Theoretical probability, then multiply by the number of trials: the two taught steps of the expected count work 12.6 and 12.7 name. Indicator-wording ceiling.
// LEVELBASIS: u7-expected-count-cr=predict an expected count from theoretical probability (12.6, 12.7)
E("u7-expected-count-cr",7,["12.6","12.7"],2,"gen",function(){
  var fam=pick(["die","die","coin","bag","spinner","twocoin"]);
  var fav,total,trials,desc;
  if(fam==="die"){var tg=pick([["rolling a 6",1],["rolling a 1",1],["rolling an even number",3],["rolling an odd number",3],["rolling a number greater than 4",2],["rolling a number less than 3",2],["rolling a prime number",3]]);fav=tg[1];total=6;trials=6*ri(5,30);desc=tg[0]+" on a fair die";}
  else if(fam==="coin"){fav=1;total=2;trials=2*ri(10,90);desc="flipping heads on a fair coin";}
  else if(fam==="bag"){var r=ri(1,5),o=ri(1,5);fav=r;total=r+o;trials=total*ri(4,25);desc="drawing a red marble from a bag with "+r+" red and "+o+" blue marbles, replacing the marble each time";}
  else if(fam==="spinner"){var s1=pick([4,5,6,8]);var rr=ri(1,s1-1);fav=rr;total=s1;trials=s1*ri(4,25);desc="landing on red on a spinner with "+rr+" red sections out of "+s1+" equal sections";}
  else {fav=1;total=4;trials=4*ri(5,40);desc="getting two heads when two fair coins are tossed";}
  var expected=fav*trials/total;
  var who=pick(["A student","A class","A teacher","A games club"]);
  return numq(who+" repeats an experiment "+trials+" times. The experiment is "+desc+". About how many times should the outcome be expected to occur?",
    expected,0.01,
    "The theoretical probability is \\("+FR(fav,total)+"\\). Multiply by the number of trials. \\[ \\begin{aligned} \\text{expected} &= "+FR(fav,total)+" \\times "+trials+" \\\\ &= "+fmt(expected)+" \\end{aligned} \\] The expected count is <b>"+fmt(expected)+"</b>.",{mode:"expected",fam:fam});
},["Expected count is the theoretical probability times the number of trials.","Start by writing the theoretical probability as a fraction."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 1. Level 1 boundary. Each variant is settled by one recalled definition (a certain event, an impossible event, independent events as events that do not affect each other) matched to canonical examples: TIMSS knowing, recognition of standard relationships.
// LEVELBASIS: u7-zero-one=identify events with probability 0 or 1, and independent events (12.2, 12.3)
E("u7-zero-one",7,["12.2","12.3"],1,"var",varset([
  function(){return mcq("A bag holds only red and blue marbles. Which event has probability 0?",
    {t:"Drawing a green marble",fb:"Yes: there are no green marbles, so the event is impossible."},
    [{t:"Drawing a red marble",fb:"Red marbles are in the bag, so this probability is greater than 0."},{t:"Drawing a blue marble",fb:"Blue marbles are in the bag, so this probability is greater than 0."},{t:"Drawing a marble",fb:"Every draw gives a marble, so this probability is 1, not 0."}],
    "No green marbles are in the bag, so drawing one is impossible. The answer is <b>Drawing a green marble</b>.",{mode:"zero"});},
  function(){return mcq("Which event has probability 1?",
    {t:"Rolling a number less than 7 on a six-sided die",fb:"Yes: every face of the die is less than 7, so this is certain."},
    [{t:"Rolling a 6 on a six-sided die in one roll",fb:"Only one of six faces is a 6, so the probability is less than 1."},{t:"Flipping heads on a coin on the first flip",fb:"Tails is also possible, so the probability is less than 1."},{t:"Drawing a red card from a full deck of cards",fb:"Black cards are also in the deck, so this is not certain."}],
    "All six faces are less than 7, so the event always happens. The answer is <b>Rolling a number less than 7</b>.",{mode:"one"});},
  function(){return mcq("Which pair of events is independent?",
    {t:"Tossing a coin and rolling a die",fb:"Yes: the coin result cannot change the die result, and the die cannot change the coin."},
    [{t:"Drawing two cards without replacement",fb:"The first draw changes what remains, so the second draw depends on it."},{t:"Choosing a student and their partner",fb:"The first choice restricts who can be picked second, so the events are linked."},{t:"Picking two marbles without replacement",fb:"Leaving the first marble out changes the bag for the second pick."}],
    "A coin and a die do not affect each other, so the events are independent. The answer is <b>Tossing a coin and rolling a die</b>.",{mode:"indep"});},
  function(){return mcq("A spinner has 4 equal sections, all coloured yellow. What is the probability of landing on yellow, and what kind of event is it?",
    {t:"Probability 1, a certain event",fb:"Yes: every section is yellow, so the spinner always lands on yellow."},
    [{t:"Probability 0, an impossible event",fb:"Landing on yellow always happens here, the opposite of impossible."},{t:"Probability 1/4, from the 4 sections",fb:"All 4 sections are yellow, so 4 of 4 sections match, giving probability 1."},{t:"Probability 4, because 4 are yellow",fb:"Probabilities never exceed 1."}],
    "All 4 of the 4 sections are yellow: \\(P = "+FR(4,4)+" = 1\\). The answer is <b>Probability 1, a certain event</b>.",{mode:"certain"});},
  function(){return mcq("Which pair of events is independent?",
    {t:"Spinning a spinner and tossing a coin",fb:"Yes: neither result can influence the other."},
    [{t:"Drawing two names without replacement",fb:"The first name is gone, which changes the second draw."},{t:"Rolling a die, then scoring double on a 6",fb:"The scoring depends directly on the die result."},{t:"Choosing a captain, then a co-captain",fb:"The first choice removes a player, changing the second choice."}],
    "The spinner and the coin do not affect each other, so the events are independent. The answer is <b>Spinning a spinner and tossing a coin</b>.",{mode:"indep2"});}
]),["Probability 0 means impossible and probability 1 means certain; independent events cannot affect each other.","Start by asking whether the event can happen at all, always happens, or depends on the other event."]);
