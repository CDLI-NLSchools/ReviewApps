// Math 1202 Unit 4 Getting Paid for Your Work question bank
// Cut verbatim from the standalone bank source
// (math-1202-review/bank-src.js, lines 2052 to 2582).
// CRMARKS: u4-hours-schedule-cr=2
// CRMARKS: u4-cpp-ei-tax-cr=2
// CRMARKS: u4-commission-only-cr=2
// CRMARKS: u4-overtime-gross-cr=3
// CRMARKS: u4-net-pay-cr=3
// CRMARKS: u4-what-if-cr=3
// CRMARKS: u4-full-pay-stub-cr=2
// CRMARKS: u4-gross-mixed-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u4-earning-methods=2
// CRMARKS: u4-jobs-and-methods=2
// CRMARKS: u4-why-net-less=2
// CRMARKS: u4-method-tradeoffs=3
// CRMARKS: u4-decimal-hours-total=2
// CRMARKS: u4-gross-overtime=2
// CRMARKS: u4-gross-with-tips=2
// CRMARKS: u4-what-if-pay-rate=2
// CRMARKS: u4-what-if-two-offers=3
// CRMARKS: u4-find-pay-error=2
// CRMARKS: u4-find-net-error=3
// CRMARKS: u4-deduction-calc=2
// CRMARKS: u4-net-from-deductions=2
// CRMARKS: u4-commission-plus-base=2
// CRMARKS: u4-job-method-match=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u4-earning-methods=a
// BIMODAL: u4-jobs-and-methods=a
// BIMODAL: u4-why-net-less=b
// BIMODAL: u4-method-tradeoffs=b
// BIMODAL: u4-decimal-hours-total=a
// BIMODAL: u4-gross-overtime=a
// BIMODAL: u4-gross-with-tips=a
// BIMODAL: u4-what-if-pay-rate=a
// BIMODAL: u4-what-if-two-offers=a
// BIMODAL: u4-find-pay-error=a
// BIMODAL: u4-find-net-error=a
// BIMODAL: u4-deduction-calc=a
// BIMODAL: u4-net-from-deductions=a
// BIMODAL: u4-commission-plus-base=a
// BIMODAL: u4-job-method-match=a
/* ===== Unit 4 ===== */
/* Unit 4: Getting Paid for Your Work. Helpers prefixed u4. */
function u4R(n){return Math.round(n*100)/100;}
function u4M(n){var s=fmtF(u4R(n),2);var p=s.split(".");p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return "$"+p.join(".");}
function u4Dist(c,ds,ff,step){var seen={};seen[ff(c)]=1;return ds.map(function(d){var v=d.v,g=0;while(seen[ff(v)]&&g<80){v=u4R(v+step);g++;}seen[ff(v)]=1;return {t:ff(v),fb:d.fb};});}
function u4Hrs(v){return fmt(v)+" hours";}
function u4TableFig(rows){
  var cols=rows[0].length,W=320,rowH=28,H=rows.length*rowH+16,colW=(W-20)/cols;
  var s='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
  rows.forEach(function(r,i){var y=8+i*rowH;
    s+='<rect x="10" y="'+y+'" width="'+(W-20)+'" height="'+rowH+'" fill="'+(i===0?FIG_SHADE:"none")+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';
    r.forEach(function(c,j){var x=10+j*colW;if(j>0)s+='<line x1="'+fmt(x,1)+'" y1="'+y+'" x2="'+fmt(x,1)+'" y2="'+(y+rowH)+'" stroke="'+FIG_INK+'" stroke-width="1"/>';
      s+='<text x="'+fmt(x+colW/2,1)+'" y="'+(y+rowH/2+4)+'" font-size="12" '+(i===0?'font-weight="bold" ':"")+'fill="'+FIG_INK+'" text-anchor="middle">'+c+'</text>';});});
  return s+'</svg>';
}
var u4NAMES=["Alex","Priya","Jordan","Sam","Taylor","Casey","Morgan","Riley","Devon","Jamie","Robin","Noor"];

E("u4-earning-methods",4,["1.9"],1,"var",varset([
 function(){return mcq("Priya is paid the same amount every two weeks, no matter how many hours she works in that period. What is this method of earning income called?",
  {t:"Salary",fb:"Yes: a salary is a fixed amount paid for a period of time."},
  [{t:"Commission",fb:"Commission is a percent of sales, so it changes when sales change. Priya's pay stays the same."},
   {t:"Hourly wage",fb:"An hourly wage is paid per hour worked, so it changes with the hours. Priya's pay does not."},
   {t:"Contract pay",fb:"Contract pay is an agreed total for finishing a whole job. Priya is paid a steady amount each period."}],
  "A fixed amount paid each pay period, no matter the hours worked, is a <b>salary</b>.",{});},
 function(){return mcq("Marcus sells cars. He earns no pay for a week with no sales, and his pay is a percent of the price of each car he sells. What is this method of earning income called?",
  {t:"Commission",fb:"Yes: pay that is a percent of sales is commission."},
  [{t:"Salary",fb:"A salary is a fixed amount each period. Marcus earns nothing in a week with no sales."},
   {t:"Piecework",fb:"Piecework pays per item made or finished. Marcus is paid a percent of the selling price."},
   {t:"Hourly wage",fb:"An hourly wage pays for time worked. Marcus is paid only when he sells."}],
  "Pay set as a percent of the value of what is sold is <b>commission</b>.",{});},
 function(){return mcq("A sewing shop pays workers for each pair of mitts they finish: 90 cents per pair. What is this method of earning income called?",
  {t:"Piecework",fb:"Yes: pay per finished item is piecework."},
  [{t:"Bonus",fb:"A bonus is an extra payment on top of regular pay, often for reaching a target. Here the whole pay is per item."},
   {t:"Salary",fb:"A salary is a fixed amount per period. These workers earn more when they finish more pairs."},
   {t:"Tips",fb:"Tips are extra money given by customers. This pay comes from the shop, per item finished."}],
  "Pay based on the number of items finished is called <b>piecework</b>.",{});},
 function(){return mcq("A painter agrees to paint a whole house for a total of $2,400, paid when the job is done. What is this method of earning income called?",
  {t:"Contract pay",fb:"Yes: one agreed total for a complete job is contract pay."},
  [{t:"Hourly wage",fb:"An hourly wage pays for each hour worked. This pay is one total for the whole job."},
   {t:"Shift premium",fb:"A shift premium is extra pay per hour for evenings or nights. This pay is a single total price."},
   {t:"Commission",fb:"Commission is a percent of sales. The painter's price is a fixed total for the job."}],
  "An agreed total price for completing a whole job is <b>contract pay</b>.",{});},
 function(){return mcq("Devon earns $19.00 per hour on day shifts. For overnight shifts the store adds $2.50 per hour on top of the regular wage. What is the extra $2.50 per hour called?",
  {t:"Shift premium",fb:"Yes: extra pay per hour for less popular shifts is a shift premium."},
  [{t:"Bonus",fb:"A bonus is usually a one-time extra payment for reaching a target. This extra is paid per overnight hour."},
   {t:"Tips",fb:"Tips come from customers. This extra comes from the store as part of the wage."},
   {t:"Salary",fb:"A salary is a fixed amount per period. Devon is paid by the hour, with an extra hourly amount."}],
  "Extra hourly pay for working evenings, nights or weekends is a <b>shift premium</b>.",{});},
 function(){return mcq("A sales team earns its regular pay all year. In December each team member gets one extra payment of $500 for passing the yearly sales target. What is the extra payment called?",
  {t:"Bonus",fb:"Yes: a one-time extra payment for reaching a target is a bonus."},
  [{t:"Commission",fb:"Commission is a percent of each sale, paid as sales happen. This is one extra payment for a target."},
   {t:"Piecework",fb:"Piecework pays per item finished. This payment is for reaching a yearly target."},
   {t:"Overtime pay",fb:"Overtime pay is a higher hourly rate for extra hours. This payment is a set extra amount."}],
  "A one-time extra payment for reaching a goal is a <b>bonus</b>.",{});}
]),["Name the method from how the pay is calculated, not from the job title.","Ask: does the pay depend on hours, on sales, on items finished, or is it a fixed amount?"]);

E("u4-jobs-and-methods",4,["1.10"],1,"var",varset([
 function(){return mcq("A real estate agent earns 5% of the selling price of each house she sells and no other pay. Which method of earning income does this job commonly use?",
  {t:"Commission",fb:"Yes: agents are commonly paid a percent of each sale."},
  [{t:"Hourly wage",fb:"An hourly wage pays for time worked. The agent is paid only when a house sells."},
   {t:"Salary",fb:"A salary is a fixed amount per period. The agent's pay depends on her sales."},
   {t:"Wage and tips",fb:"Tips are extras from customers on top of a wage. The agent's pay is a percent of the price."}],
  "A percent of each sale, with no other pay, is <b>commission</b>, the common method for real estate agents.",{});},
 function(){return mcq("A cashier at a grocery store in St. John's is paid $17.25 for each hour worked. Which method of earning income does this job commonly use?",
  {t:"Hourly wage",fb:"Yes: pay per hour worked is an hourly wage."},
  [{t:"Commission",fb:"Commission is a percent of sales. The cashier is paid for time, not for what shoppers buy."},
   {t:"Contract pay",fb:"Contract pay is one total for a finished job. The cashier is paid by the hour."},
   {t:"Salary",fb:"A salary is a fixed amount per period no matter the hours. The cashier's pay grows with hours."}],
  "Pay for each hour worked is an <b>hourly wage</b>, common for cashiers.",{});},
 function(){return mcq("A server at a downtown restaurant is paid an hourly wage, and customers leave extra money for good service. Which method of earning income does this job commonly use?",
  {t:"Wage and tips",fb:"Yes: servers commonly earn an hourly wage plus tips from customers."},
  [{t:"Piecework",fb:"Piecework pays per item finished. The server's extras come from customers, not per item."},
   {t:"Salary",fb:"A salary is fixed per period. The server's total changes with the tips received."},
   {t:"Bonus",fb:"A bonus is a one-time extra from the employer for a target. Tips are ongoing extras from customers."}],
  "An hourly wage plus customer extras is <b>wage and tips</b>, common for servers.",{});},
 function(){return mcq("A school principal is paid $96,000 per year, paid out in equal amounts each pay period. Which method of earning income does this job commonly use?",
  {t:"Salary",fb:"Yes: a yearly amount paid in equal parts is a salary."},
  [{t:"Hourly wage",fb:"An hourly wage is paid per hour worked. The principal's pay is a fixed yearly amount."},
   {t:"Commission",fb:"Commission is a percent of sales. There are no sales in this pay."},
   {t:"Shift premium",fb:"A shift premium is extra hourly pay for certain shifts. This pay is a fixed yearly amount."}],
  "A fixed yearly amount paid in equal parts is a <b>salary</b>.",{});},
 function(){return mcq("A homeowner hires a plumber to replace a bathroom's pipes for one agreed total price, paid when the work passes inspection. Which method of earning income does this job use?",
  {t:"Contract pay",fb:"Yes: one agreed total for a whole job is contract pay."},
  [{t:"Salary",fb:"A salary is ongoing fixed pay per period. This is a single price for one job."},
   {t:"Wage and tips",fb:"There is no hourly wage plus customer extras here. The price covers the whole job."},
   {t:"Commission",fb:"Commission is a percent of a sale price. The plumber charges a total for the work itself."}],
  "One agreed total for a complete job is <b>contract pay</b>.",{});},
 function(){return mcq("A warehouse worker earns extra pay per hour for working the overnight shift, on top of the regular hourly wage. Which method is the extra pay an example of?",
  {t:"Shift premium",fb:"Yes: extra hourly pay for overnight work is a shift premium."},
  [{t:"Bonus",fb:"A bonus is a one-time extra for a target. This extra is paid for every overnight hour."},
   {t:"Piecework",fb:"Piecework pays per item finished. This extra is based on the time of the shift."},
   {t:"Tips",fb:"Tips come from customers. This extra is part of the wage set by the employer."}],
  "Extra hourly pay for less popular shifts is a <b>shift premium</b>.",{});}
]),["Match the job to how its pay is described in the stem.","Ask which part of the pay decides the method: hours, sales, items, shifts, or a fixed total."]);

E("u4-why-net-less",4,["1.15"],1,"var",varset([
 function(){return mcq("Two pay stubs show the same job. One stub lists gross pay of $1,840.00 and the take-home amount is $1,402.55. Why is the take-home amount smaller?",
  {t:"Deductions such as CPP, EI and income tax were taken off the gross pay",fb:"Yes: amounts taken off gross pay leave a smaller net pay."},
  [{t:"The bank kept part of the deposit as a service charge",fb:"Banks do not set the difference between gross and net pay. The difference is deductions listed on the stub."},
   {t:"The worker was paid for fewer hours than the stub shows",fb:"The hours set the gross pay. The drop from gross to take-home comes from deductions."},
   {t:"The employer rounded the pay down to a whole dollar",fb:"Rounding would change pay by less than a dollar. This difference is hundreds of dollars in deductions."}],
  "Gross pay minus deductions gives net pay. The take-home amount is smaller because <b>deductions such as CPP, EI and income tax were taken off</b>.",{});},
 function(){return mcq("What does the word deductions mean on a pay stub?",
  {t:"Amounts taken off gross pay before the worker is paid",fb:"Yes: deductions are subtracted from gross pay."},
  [{t:"Extra amounts added to gross pay for overtime",fb:"Overtime adds to gross pay. Deductions are taken off."},
   {t:"The total hours worked in the pay period",fb:"Hours are used to work out gross pay. Deductions are dollar amounts taken off."},
   {t:"Money the worker spends after payday",fb:"Spending after payday is the worker's choice. Deductions come off before payment."}],
  "On a pay stub, <b>deductions are amounts taken off gross pay</b> before the worker receives the money.",{});},
 function(){return mcq("Lena and Omar earn the same gross pay. Lena's net pay is lower because she also pays union dues and a health plan amount each period. What does this show?",
  {t:"Net pay depends on which deductions a worker has",fb:"Yes: extra deductions lower net pay even when gross pay matches."},
  [{t:"Gross pay is always lower for union workers",fb:"Both workers have the same gross pay here. The difference is in deductions."},
   {t:"Health plan payments are added to gross pay",fb:"Health plan amounts are taken off. They lower the take-home amount."},
   {t:"Net pay is set by the number of hours only",fb:"Hours help set gross pay. Net pay also depends on the deductions taken off."}],
  "Workers with the same gross pay can take home different amounts because <b>net pay depends on which deductions a worker has</b>.",{});},
 function(){return mcq("Which list shows only deductions that can lower take-home pay?",
  {t:"CPP, EI, income tax, union dues",fb:"Yes: all four are taken off gross pay."},
  [{t:"Overtime pay, tips, CPP, EI",fb:"Overtime pay and tips add to gross pay. Only CPP and EI in this list are deductions."},
   {t:"Bonus, commission, EI, income tax",fb:"A bonus and commission add to earnings. Only EI and income tax in this list are deductions."},
   {t:"Vacation pay, salary, union dues, tips",fb:"Vacation pay, salary and tips are earnings. Only union dues in this list is a deduction."}],
  "CPP, EI, income tax and union dues are all taken off gross pay, so the list of only deductions is <b>CPP, EI, income tax, union dues</b>.",{});},
 function(){return mcq("A pay stub lists gross pay of $2,150.00, total deductions of $498.20, and net pay of $1,651.80. Which statement explains the net pay?",
  {t:"Net pay is gross pay minus total deductions",fb:"Yes: 2,150.00 minus 498.20 equals 1,651.80."},
  [{t:"Net pay is gross pay plus total deductions",fb:"Adding would give 2,648.20. Deductions are subtracted, not added."},
   {t:"Net pay is the total deductions amount",fb:"The deductions are 498.20, not 1,651.80. Net pay is what is left after they come off."},
   {t:"Net pay is gross pay divided by two weeks",fb:"Dividing by the weeks does not give this amount. Net pay is gross pay minus deductions."}],
  "\\[ 2150.00 - 498.20 = 1651.80 \\] <b>Net pay is gross pay minus total deductions</b>.",{});},
 function(){return mcq("Why do employers take CPP and EI amounts off pay cheques?",
  {t:"The amounts go to government pension and insurance plans for workers",fb:"Yes: CPP and EI deductions fund the Canada Pension Plan and Employment Insurance."},
  [{t:"The amounts are a fee the employer charges for writing cheques",fb:"CPP and EI are not employer fees. They go to government plans."},
   {t:"The amounts pay for the worker's uniforms and tools",fb:"Uniform costs can be a deduction, but CPP and EI go to government pension and insurance plans."},
   {t:"The amounts are saved by the employer until the worker quits",fb:"The employer sends CPP and EI amounts to the government. They are not held as savings."}],
  "CPP and EI amounts are taken off because <b>they go to government pension and insurance plans for workers</b>. That is one reason gross pay and net pay differ.",{});}
]),["Gross pay is the full amount earned. Net pay is what is left after amounts come off.","Look for the amounts taken off between the gross pay line and the take-home line."]);

E("u4-method-tradeoffs",4,["1.19"],2,"var",varset([
 function(){return mcq("Jae sells phones on commission only. In busy months Jae earns a lot; in slow months Jae earns very little. What is the main disadvantage shown here?",
  {t:"Income changes a lot from month to month",fb:"Yes: commission-only pay rises and falls with sales."},
  [{t:"Jae must work the same hours every week",fb:"The stem is about pay changing with sales, not about set hours."},
   {t:"Jae's pay is capped at a fixed yearly amount",fb:"Commission is not capped in the stem. The problem is how much it varies."},
   {t:"Jae is paid only once a year",fb:"Nothing in the stem says that. The disadvantage is the unsteady income."}],
  "Commission-only pay can swing widely with sales, so the main disadvantage is that <b>income changes a lot from month to month</b>.",{});},
 function(){return mcq("What is an advantage of earning a salary?",
  {t:"Pay stays the same each period, so budgeting is easier",fb:"Yes: steady, predictable pay is the main advantage of a salary."},
  [{t:"Pay grows every time an extra hour is worked",fb:"A salary usually does not grow with extra hours. That describes hourly pay with overtime."},
   {t:"Pay rises with every sale made",fb:"That describes commission. A salary stays fixed."},
   {t:"There are no deductions from the pay",fb:"Salaries still have deductions such as CPP, EI and income tax."}],
  "A salary is the same amount each period, so an advantage is that <b>pay stays the same each period, so budgeting is easier</b>.",{});},
 function(){return mcq("A contract carpenter finishes a kitchen job. Until the carpenter finds the next job, there is no income from that work. What disadvantage of contract work does this show?",
  {t:"Work and income can have gaps between jobs",fb:"Yes: contract workers must line up the next job to keep income steady."},
  [{t:"The carpenter must share pay with the homeowner",fb:"The contract price belongs to the carpenter. The problem is the gap before the next job."},
   {t:"The carpenter's pay has no deductions taken off",fb:"Contract workers still deal with taxes. The disadvantage shown is the income gap."},
   {t:"The carpenter is paid per hour at a low rate",fb:"The stem describes a total price per job, not an hourly rate."}],
  "Contract work can leave gaps with no income between jobs. The disadvantage is that <b>work and income can have gaps between jobs</b>.",{});},
 function(){return mcq("What is an advantage of an hourly wage with overtime pay?",
  {t:"Extra hours worked bring extra pay at a higher rate",fb:"Yes: hourly workers gain pay for extra hours, with overtime at a higher rate."},
  [{t:"Pay is the same even in weeks with no work",fb:"Hourly pay stops when no hours are worked. That is a feature of a salary instead."},
   {t:"Income rises automatically when store sales rise",fb:"That describes commission. Hourly pay depends on hours."},
   {t:"The worker chooses the total price for each job",fb:"Choosing a total price describes contract work, not an hourly wage."}],
  "With an hourly wage and overtime, <b>extra hours worked bring extra pay at a higher rate</b>.",{});},
 function(){return mcq("Piecework pays per item finished. What is a disadvantage of piecework for the worker?",
  {t:"Slow days or machine breakdowns cut the pay directly",fb:"Yes: when fewer items get finished, piecework pay falls right away."},
  [{t:"The worker is paid even when nothing is finished",fb:"Piecework pays only for finished items, so that statement is backwards."},
   {t:"Pay is a fixed amount each week",fb:"Piecework pay is not fixed. It depends on items finished."},
   {t:"The worker earns a percent of each sale price",fb:"A percent of the sale price is commission. Piecework pays per item."}],
  "Piecework pay falls as soon as output falls, so a disadvantage is that <b>slow days or machine breakdowns cut the pay directly</b>.",{});},
 function(){return mcq("What is an advantage of wage and tips for a server in a busy restaurant?",
  {t:"Good service and busy shifts can push total earnings higher",fb:"Yes: tips let strong servers earn more than the wage alone."},
  [{t:"Earnings stay exactly the same every shift",fb:"Tips change from shift to shift, so earnings do not stay the same."},
   {t:"The server never depends on customers for income",fb:"Tips come from customers, so part of the income does depend on them."},
   {t:"The server earns a percent of the restaurant's yearly profit",fb:"Tips are extras from customers, not a percent of yearly profit."}],
  "Tips reward good service, so an advantage is that <b>good service and busy shifts can push total earnings higher</b>.",{});}
]),["Weigh the method itself: steady or changing, tied to hours, sales, items, or finished jobs.","Ask who or what controls how much the worker earns under this method."]);

E("u4-decimal-hours-total",4,["1.11"],1,"gen",function(){
 var days=["Monday","Tuesday","Wednesday"], hs=[], ms=[], tot=0, wrongMin=0, parts=[], chain=[];
 for(var i=0;i<3;i++){var h=ri(4,9), m=pick([0,15,30,45]); hs.push(h); ms.push(m); tot+=h+m/60; wrongMin+=h+m/100; parts.push(days[i]+" "+h+" h "+(m<10?"0":"")+m+" min"); chain.push(fmt(h+m/60));}
 var last=hs[2]+ms[2]/60;
 var ds=u4Dist(tot,[{v:wrongMin,fb:"That treats the minutes as hundredths of an hour. Divide minutes by 60 to change them to hours."},{v:tot-last,fb:"That leaves out one day. Add the time for all three days."},{v:tot+1,fb:"That adds a full extra hour. Convert each day's minutes by dividing by 60, then add."}],function(v){return fmt(v);},0.25);
 var _bo=balOpts({t:fmt(tot),fb:"Yes: change each day's minutes to a decimal part of an hour, then add the three days."},ds);
 var q=mcq("The table shows the time one worker put in on three days. What is the total time worked, in decimal hours?",
  _bo[0],_bo[1],
  "Change minutes to hours by dividing by 60, then add. \\[ \\begin{aligned} \\text{Total} &= "+chain.join(" + ")+" \\\\ &= "+fmt(tot)+" \\end{aligned} \\] The total time worked is <b>"+u4Hrs(tot)+"</b>.",
  {hs:hs,ms:ms});
 q.figure=u4TableFig([["Day","Time worked"]].concat(parts.map(function(p){var b=p.split(" ");return [b[0],b.slice(1).join(" ")];})));
 return q;
},["Decimal hours means the minutes become a decimal part of one hour.","For each day, divide the minutes by 60 and add that to the hours, then total the days."]);

E("u4-gross-overtime",4,["1.12","2.3"],2,"gen",function(){
 var w=ri(1500,2600)/100, R=ri(30,40), O=ri(2,10);
 var reg=u4R(R*w), ot=u4R(O*1.5*w), gross=u4R(reg+ot);
 var ds=u4Dist(gross,[{v:u4R((R+O)*w),fb:"That pays every hour at the regular rate. Overtime hours earn time and a half, not the regular rate."},
  {v:u4R(reg+O*2*w),fb:"That pays overtime at double time, which is 2 times the wage. The stem says time and a half, which is 1.5 times."},
  {v:reg,fb:"That is only the regular hours. Add pay for the overtime hours at 1.5 times the wage."}],u4M,2.50);
 return mcq("A cook earns "+u4M(w)+" per hour. In one week the cook works "+R+" regular hours and "+O+" overtime hours paid at time and a half. What is the gross pay for the week?",
  {t:u4M(gross),fb:"Yes: regular pay plus overtime pay at 1.5 times the wage."},ds,
  "Work out regular pay and overtime pay, then add. \\[ \\begin{aligned} \\text{Regular pay} &= "+R+" \\times "+fmtF(w,2)+" = "+fmtF(reg,2)+" \\\\ \\text{Overtime pay} &= "+O+" \\times 1.5 \\times "+fmtF(w,2)+" = "+fmtF(ot,2)+" \\\\ \\text{Gross pay} &= "+fmtF(reg,2)+" + "+fmtF(ot,2)+" = "+fmtF(gross,2)+" \\end{aligned} \\] The gross pay is <b>"+u4M(gross)+"</b>.",
  {w:w,R:R,O:O});
},["Split the hours into regular hours and overtime hours, and price each group at its own rate.","Start with the regular hours times the wage."]);

E("u4-gross-with-tips",4,["1.12"],2,"gen",function(){
 var w=ri(1400,2000)/100, h=ri(20,38), tips=ri(40,240);
 var wage=u4R(h*w), gross=u4R(wage+tips);
 var ds=u4Dist(gross,[{v:wage,fb:"That is the wage only. The tips are part of gross pay too, so add them."},
  {v:u4R(wage-tips),fb:"That subtracts the tips. Tips add to what the server earned."},
  {v:u4R(h*(w+tips)),fb:"That treats the tips as an hourly rate and multiplies them by the hours. Tips are one total amount, added once."}],u4M,2.50);
 return mcq("A server earns "+u4M(w)+" per hour and works "+h+" hours in a week. The server also receives "+u4M(tips)+" in tips. What is the gross pay for the week?",
  {t:u4M(gross),fb:"Yes: hours times wage, plus the full tips amount, gives gross pay."},ds,
  "Gross pay counts both the wage and the tips. \\[ \\begin{aligned} \\text{Wage} &= "+h+" \\times "+fmtF(w,2)+" = "+fmtF(wage,2)+" \\\\ \\text{Gross pay} &= "+fmtF(wage,2)+" + "+fmtF(tips,2)+" = "+fmtF(gross,2)+" \\end{aligned} \\] The gross pay is <b>"+u4M(gross)+"</b>.",
  {w:w,h:h,tips:tips});
},["Gross pay includes everything earned in the period: the wage and the tips.","Start with hours times the hourly wage."]);

E("u4-what-if-pay-rate",4,["1.13"],2,"gen",function(){
 var w1=ri(1500,2300)/100, raise=ri(50,300)/100, w2=u4R(w1+raise), h=ri(24,40), mode=ri(1,2);
 var oldG=u4R(h*w1), newG=u4R(h*w2), inc=u4R(newG-oldG);
 if(mode===1){
  var ds=u4Dist(newG,[{v:oldG,fb:"That is the old weekly pay. Use the new rate after the raise."},
   {v:inc,fb:"That is only the increase for the week. The question asks for the full new weekly pay."},
   {v:u4R(h*w2+raise),fb:"That adds the hourly raise once more at the end. The raise is already inside the new rate."}],u4M,2.50);
  return mcq("A retail worker earns "+u4M(w1)+" per hour for "+h+" hours a week. The wage rises to "+u4M(w2)+" per hour, with the same hours. What is the new gross pay per week?",
   {t:u4M(newG),fb:"Yes: multiply the hours by the new rate."},ds,
   "Use the new rate with the same hours. \\[ \\begin{aligned} \\text{New weekly pay} &= "+h+" \\times "+fmtF(w2,2)+" \\\\ &= "+fmtF(newG,2)+" \\end{aligned} \\] The new gross pay per week is <b>"+u4M(newG)+"</b>.",
   {mode:mode,w1:w1,w2:w2,h:h});
 }
 var ds2=u4Dist(inc,[{v:newG,fb:"That is the full new weekly pay. The question asks how much more that is than before."},
  {v:oldG,fb:"That is the old weekly pay. Compare the new pay with the old pay and subtract."},
  {v:raise,fb:"That is the raise per hour only. Multiply the hourly raise by the hours worked each week."}],u4M,2.50);
 return mcq("A retail worker earns "+u4M(w1)+" per hour for "+h+" hours a week. The wage rises to "+u4M(w2)+" per hour, with the same hours. How much more gross pay does the worker earn per week after the raise?",
  {t:u4M(inc),fb:"Yes: the weekly increase is the hourly raise times the hours."},ds2,
  "Find both weekly amounts and subtract, or multiply the raise by the hours. \\[ \\begin{aligned} \\text{New pay} &= "+h+" \\times "+fmtF(w2,2)+" = "+fmtF(newG,2)+" \\\\ \\text{Old pay} &= "+h+" \\times "+fmtF(w1,2)+" = "+fmtF(oldG,2)+" \\\\ \\text{Increase} &= "+fmtF(newG,2)+" - "+fmtF(oldG,2)+" = "+fmtF(inc,2)+" \\end{aligned} \\] The worker earns <b>"+u4M(inc)+"</b> more per week.",
  {mode:mode,w1:w1,w2:w2,h:h});
},["A what-if question needs both versions: before the change and after it.","Work out the weekly pay at the old rate and at the new rate, then use the one the question asks for."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Total each offer for one week and subtract; a fixed taught chain, as with the plan totals in Math 2202 and 3202.
// LEVELBASIS: u4-what-if-two-offers=comparing two weekly job offers (1.13, 1.9)
E("u4-what-if-two-offers",4,["1.13","1.9"],2,"gen",function(){
 var name=pick(u4NAMES), mode=ri(1,2), guard=0, aTot=0, bTot=0, bDesc="", bCalc="";
 var wA=ri(1600,2200)/100, hA=ri(30,40); aTot=u4R(wA*hA);
 do{ if(mode===1){var sal=ri(560,940); bTot=sal; bDesc="a salary of "+u4M(sal)+" per week"; bCalc="\\text{Job B} &= "+fmtF(sal,2);}
   else {var wB=ri(1500,2100)/100, hB=ri(28,38), tp=ri(60,200); bTot=u4R(wB*hB+tp); bDesc=u4M(wB)+" per hour for "+hB+" hours a week plus about "+u4M(tp)+" a week in tips"; bCalc="\\text{Job B} &= "+hB+" \\times "+fmtF(wB,2)+" + "+fmtF(tp,2)+" = "+fmtF(bTot,2);}
   guard++; }while(Math.abs(aTot-bTot)<20&&guard<40);
 if(Math.abs(aTot-bTot)<20){bTot=u4R(aTot+60); bDesc="a salary of "+u4M(bTot)+" per week"; bCalc="\\text{Job B} &= "+fmtF(bTot,2);}
 var diff=u4R(Math.abs(aTot-bTot)), better=aTot>bTot?"Job A":"Job B";
 var ds=u4Dist(diff,[{v:u4R(aTot+bTot),fb:"That adds the two weekly amounts. To compare offers, subtract the smaller total from the larger one."},
  {v:u4R(Math.min(aTot,bTot)),fb:"That is just the lower-paying offer's weekly total. The question asks for the gap between the two offers."},
  {v:u4R(Math.abs(wA-(mode===2?15:18))*10),fb:"That compares hourly rates only. Weekly pay depends on hours, salary and tips as well."}],u4M,2.50);
 return mcq(name+" is choosing between two jobs. Job A pays "+u4M(wA)+" per hour for "+hA+" hours a week. Job B pays "+bDesc+". How much more gross pay per week does the better-paying job give?",
  {t:u4M(diff),fb:"Yes: total each offer for the week, then subtract the smaller from the larger."},ds,
  "Total each offer for one week, then subtract. \\[ \\begin{aligned} \\text{Job A} &= "+hA+" \\times "+fmtF(wA,2)+" = "+fmtF(aTot,2)+" \\\\ "+bCalc+" \\\\ \\text{Difference} &= "+fmtF(Math.max(aTot,bTot),2)+" - "+fmtF(Math.min(aTot,bTot),2)+" = "+fmtF(diff,2)+" \\end{aligned} \\] "+better+" pays <b>"+u4M(diff)+"</b> more per week.",
  {mode:mode,aTot:aTot,bTot:bTot});
},["Turn each offer into the same thing: total gross pay for one week.","Start by totalling Job A for the week, then do the same for Job B."]);

E("u4-find-pay-error",4,["1.14"],2,"gen",function(){
 var mode=ri(1,3);
 if(mode===1){
  var w=ri(1600,2400)/100, h=ri(30,42), good=u4R(h*w), wrong=u4R(good-pick([10,20,30,40]));
  var ds=u4Dist(good,[{v:wrong,fb:"That repeats the student's multiplication slip. Multiply the hours by the wage again and compare."},
   {v:u4R(good+w),fb:"That adds one extra hour of pay. The hours and wage in the stem give the total directly."},
   {v:u4R(good-w),fb:"That drops one hour of pay. Multiply the full hours by the full wage."}],u4M,2.50);
  return mcq("A student works out a gross pay. The worker put in "+h+" hours at "+u4M(w)+" per hour, and the student wrote: "+h+" x "+fmtF(w,2)+" = "+fmtF(wrong,2)+". What is the correct gross pay?",
   {t:u4M(good),fb:"Yes: the student's multiplication was off. Hours times wage gives this total."},ds,
   "The setup is right; the multiplication is wrong. \\[ \\begin{aligned} \\text{Gross pay} &= "+h+" \\times "+fmtF(w,2)+" \\\\ &= "+fmtF(good,2)+" \\end{aligned} \\] The correct gross pay is <b>"+u4M(good)+"</b>.",
   {mode:mode, shape:"mode-"+(mode)});
 }
 if(mode===2){
  var w2=ri(1500,2300)/100, R=ri(35,40), O=ri(3,8), reg=u4R(R*w2), good2=u4R(reg+O*1.5*w2), student=u4R((R+O)*w2);
  var ds2=u4Dist(good2,[{v:student,fb:"That repeats the student's error: the overtime hours were paid at the regular rate instead of time and a half."},
   {v:u4R(reg+O*2*w2),fb:"That pays overtime at double time. The stem says time and a half, which is 1.5 times the wage."},
   {v:reg,fb:"That leaves the overtime hours out. Add them at 1.5 times the wage."}],u4M,2.50);
  return mcq("A student works out a gross pay. The worker put in "+R+" regular hours and "+O+" overtime hours at "+u4M(w2)+" per hour, with overtime at time and a half. The student paid all "+(R+O)+" hours at the regular rate. What is the correct gross pay?",
   {t:u4M(good2),fb:"Yes: regular hours at the wage, overtime hours at 1.5 times the wage."},ds2,
   "The error is the overtime rate. Correct it and add the parts. \\[ \\begin{aligned} \\text{Regular pay} &= "+R+" \\times "+fmtF(w2,2)+" = "+fmtF(reg,2)+" \\\\ \\text{Overtime pay} &= "+O+" \\times 1.5 \\times "+fmtF(w2,2)+" = "+fmtF(u4R(O*1.5*w2),2)+" \\\\ \\text{Gross pay} &= "+fmtF(reg,2)+" + "+fmtF(u4R(O*1.5*w2),2)+" = "+fmtF(good2,2)+" \\end{aligned} \\] The correct gross pay is <b>"+u4M(good2)+"</b>.",
   {mode:mode, shape:"mode-"+(mode)});
 }
 var w3=ri(1400,1900)/100, h3=ri(22,36), tp3=ri(50,180), wage3=u4R(h3*w3), good3=u4R(wage3+tp3);
 var ds3=u4Dist(good3,[{v:wage3,fb:"That repeats the student's error: the tips were left out of gross pay."},
  {v:u4R(good3+tp3),fb:"That counts the tips twice. Tips are added to the wage once."},
  {v:u4R(wage3-tp3),fb:"That subtracts the tips. Tips are earnings, so they are added."}],u4M,2.50);
 return mcq("A student works out a server's gross pay. The server worked "+h3+" hours at "+u4M(w3)+" per hour and earned "+u4M(tp3)+" in tips. The student's answer counted only the hourly wage. What is the correct gross pay?",
  {t:u4M(good3),fb:"Yes: gross pay includes both the wage and the tips."},ds3,
  "The error is the missing tips. Add them to the wage. \\[ \\begin{aligned} \\text{Wage} &= "+h3+" \\times "+fmtF(w3,2)+" = "+fmtF(wage3,2)+" \\\\ \\text{Gross pay} &= "+fmtF(wage3,2)+" + "+fmtF(tp3,2)+" = "+fmtF(good3,2)+" \\end{aligned} \\] The correct gross pay is <b>"+u4M(good3)+"</b>.",
  {mode:mode, shape:"mode-"+(mode)});
},["Compare the student's steps with what the pay should include, and find the step that went wrong.","Rebuild the pay from the stem: hours, rate, overtime or tips, whichever apply."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem states the student's error outright, so nothing has to be diagnosed; the graded work is total the deductions and subtract once.
// LEVELBASIS: u4-find-net-error=correct net pay where a stated error was made (1.14)
E("u4-find-net-error",4,["1.14"],2,"gen",function(){
 var G=ri(1700,2900), d1=ri(80,160), d2=ri(25,60), d3=ri(15,45);
 var tot=d1+d2+d3, good=G-tot, mode=ri(1,3), student=0, errText="";
 if(mode===1){student=G-tot+d3; errText="added the union dues of "+u4M(d3)+" instead of subtracting them";}
 else if(mode===2){student=G-(d1+d2); errText="left out the union dues of "+u4M(d3)+" completely";}
 else {student=G-2*tot; errText="subtracted the total deductions twice";}
 var ds=u4Dist(good,[{v:student,fb:"That repeats the student's error: the student "+errText+"."},
  {v:G+tot,fb:"That adds the deductions to gross pay. Deductions come off, so net pay is smaller than gross pay."},
  {v:tot,fb:"That is the total of the deductions, not the take-home pay. Subtract the total from gross pay."}],u4M,2.50);
 return mcq("A student works out a net pay. Gross pay is "+u4M(G)+", with deductions of "+u4M(d1)+" for CPP, "+u4M(d2)+" for EI and "+u4M(d3)+" for union dues. The student "+errText+". What is the correct net pay?",
  {t:u4M(good),fb:"Yes: add all the deductions, then subtract the total from gross pay."},ds,
  "Add the deductions first, then subtract once. \\[ \\begin{aligned} \\text{Total deductions} &= "+fmtF(d1,2)+" + "+fmtF(d2,2)+" + "+fmtF(d3,2)+" = "+fmtF(tot,2)+" \\\\ \\text{Net pay} &= "+fmtF(G,2)+" - "+fmtF(tot,2)+" = "+fmtF(good,2)+" \\end{aligned} \\] The correct net pay is <b>"+u4M(good)+"</b>.",
  {mode:mode,G:G,tot:tot});
},["Net pay problems go wrong in the deductions: a missed item, a wrong sign, or a double subtraction.","Start by adding every deduction in the stem into one total."]);

E("u4-deduction-calc",4,["1.16"],2,"gen",function(){
 var G=ri(1500,3400), mode=ri(1,4), name="", rate=0, ded=0, cap=0, stem="";
 if(mode===1){name="CPP"; rate=pick([5,5.5,6,6.5]); ded=u4R(G*rate/100); stem="The CPP rate given for this problem is "+fmt(rate)+"% of gross pay.";}
 else if(mode===2){name="EI"; rate=pick([1.5,2,2.5]); ded=u4R(G*rate/100); stem="The EI rate given for this problem is "+fmt(rate)+"% of gross pay.";}
 else if(mode===3){name="income tax"; rate=pick([10,12,15,20]); ded=u4R(G*rate/100); stem="The income tax rate given for this problem is "+fmt(rate)+"% of gross pay.";}
 else {name="CPP"; rate=pick([6,6.5,7]); cap=ri(150,210); var raw=u4R(G*rate/100); ded=Math.min(raw,cap); stem="The CPP rate given for this problem is "+fmt(rate)+"% of gross pay, up to a maximum deduction of "+u4M(cap)+" per pay period.";}
 var ds=u4Dist(ded,[{v:u4R(G-ded),fb:"That is the pay left after this one deduction. The question asks for the deduction itself."},
  {v:u4R(ded/2),fb:"That takes half of the deduction. Apply the stated percent to the full gross pay for the period."},
  {v:u4R(G*(rate+2)/100),fb:"That uses a rate 2 percent higher than the stated rate. Use the rate given in the stem."}],u4M,2.50);
 var capNote=(mode===4)?" The percent gives "+fmtF(u4R(G*rate/100),2)+", which is over the maximum, so the deduction is capped at "+fmtF(cap,2)+".":"";
 return mcq("A worker's gross pay for one pay period is "+u4M(G)+". "+stem+" What is the "+name+" deduction for this period?",
  {t:u4M(ded),fb:"Yes: apply the stated rate to the gross pay"+(mode===4?", and respect the stated maximum":"")+"."},ds,
  "A percent deduction is the rate times the gross pay. \\[ \\begin{aligned} \\text{"+name+" deduction} &= "+fmt(rate)+"\\% \\times "+fmtF(G,2)+" \\\\ &= "+fmtF(u4R(G*rate/100),2)+" \\end{aligned} \\]"+capNote+" The "+name+" deduction is <b>"+u4M(ded)+"</b>.",
  {mode:mode, shape:"ded-"+((mode)===4?"capped":"plain"),G:G,rate:rate});
},["Percent deduction means rate times gross pay. Watch for a stated maximum.","Start by writing the rate as a decimal or as a fraction of 100."]);

E("u4-net-from-deductions",4,["1.17"],2,"gen",function(){
 var G=ri(1500,3000), mode=ri(1,2);
 var items=[["health plan",ri(30,90)],["union dues",ri(20,60)],["uniform cost",ri(10,40)],["charitable donation",ri(5,30)]];
 var use=items.slice(0,ri(3,4)), tot=0, list=use.map(function(x){tot+=x[1]; return x[0]+" "+u4M(x[1]);}).join(", ");
 var vp=0, vpText="", earn=G;
 if(mode===2){var pct=pick([4,6]); vp=u4R(G*pct/100); vpText=" Vacation pay of "+pct+"% of gross pay is added before deductions."; earn=u4R(G+vp);}
 var good=u4R(earn-tot);
 var ds=u4Dist(good,[{v:u4R(G-tot),fb:mode===2?"That leaves out the vacation pay. Add the vacation pay to gross pay first, then subtract deductions.":"That subtracts from gross pay only. Check every amount that should come off."},
  {v:u4R(earn+tot),fb:"That adds the deductions. Deductions come off, so net pay is smaller."},
  {v:u4R(earn-use[0][1]),fb:"That subtracts only the first deduction. Subtract the total of all the deductions listed."}],u4M,2.50);
 return mcq("A worker's gross pay for a period is "+u4M(G)+"."+vpText+" The deductions for the period are: "+list+". What is the net pay?",
  {t:u4M(good),fb:"Yes: total the deductions and subtract them"+(mode===2?" after adding the vacation pay":"")+"."},ds,
  "Add any extra earnings, total the deductions, then subtract. \\[ \\begin{aligned} \\text{Total deductions} &= "+use.map(function(x){return fmtF(x[1],2);}).join(" + ")+" = "+fmtF(tot,2)+" \\\\ \\text{Net pay} &= "+fmtF(earn,2)+" - "+fmtF(tot,2)+" = "+fmtF(good,2)+" \\end{aligned} \\] The net pay is <b>"+u4M(good)+"</b>.",
  {mode:mode,G:G,tot:tot,vp:vp});
},["Net pay is what remains after every listed deduction comes off the earnings.","Start by adding all the deductions into one total."]);

E("u4-commission-plus-base",4,["1.18","2.3"],2,"gen",function(){
 var base=ri(1200,2400), sales=ri(40,300)*100, rate=pick([3,4,5,6,8,10]);
 var comm=u4R(sales*rate/100), gross=u4R(base+comm);
 var ds=u4Dist(gross,[{v:comm,fb:"That is the commission only. Add the base salary to get gross pay."},
  {v:u4R(base+sales*2*rate/100),fb:"That doubles the commission rate. Use the single rate stated in the stem."},
  {v:u4R(base+sales),fb:"That adds the full sales amount. The worker earns only the stated percent of sales."}],u4M,2.50);
 return mcq("A salesperson earns a base salary of "+u4M(base)+" per month plus commission at "+rate+"% of sales. In one month the salesperson sells "+u4M(sales)+" of furniture. What is the gross pay for the month?",
  {t:u4M(gross),fb:"Yes: base salary plus the percent of sales."},ds,
  "Apply the commission formula, then add the base. \\[ \\begin{aligned} \\text{Commission} &= "+fmt(rate)+"\\% \\times "+fmtF(sales,2)+" = "+fmtF(comm,2)+" \\\\ \\text{Gross pay} &= "+fmtF(base,2)+" + "+fmtF(comm,2)+" = "+fmtF(gross,2)+" \\end{aligned} \\] The gross pay is <b>"+u4M(gross)+"</b>.",
  {base:base,sales:sales,rate:rate});
},["Gross pay here has two parts: a fixed base and a percent of sales.","Start with the commission: the rate times the sales."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Each deal is settled by one recalled taught fact, a method's defining feature or its named disadvantage; no procedure runs.
// LEVELBASIS: u4-method-advantage-match=matching income methods to their features and disadvantages (1.19)
E("u4-method-advantage-match",4,["1.19"],1,"gen",function(){
 var name=pick(u4NAMES);
 var temps=[
  function(){var w=ri(1500,2100)/100; return mcq(name+" wants work where extra hours always mean extra pay, and weeks with no shifts mean no pay is expected. Which method of earning income fits this description best?",
   {t:"Hourly wage",fb:"Yes: hourly pay rises with hours and stops when no hours are worked."},
   [{t:"Salary",fb:"A salary pays the same amount even when hours change, so extra hours would not add pay."},
    {t:"Commission",fb:"Commission follows sales, not hours. The description is built on hours worked."},
    {t:"Contract pay",fb:"Contract pay is a total per job. The description is built on hours worked."}],
   "Pay tied directly to hours worked, rising with extra hours, is an <b>hourly wage</b>.",{});},
  function(){var s=ri(6000,14000); return mcq(name+" earned commission on "+u4M(s)+" of sales last month, then sales fell by half the next month and the pay cheques shrank with them. Which disadvantage of commission does this show?",
   {t:"Income is unpredictable when sales change",fb:"Yes: commission pay follows sales up and down."},
   [{t:"Income tax is never deducted from the pay",fb:"Taxes still apply to commission earnings. The problem shown is pay changing with sales."},
    {t:"The worker must pay the employer in slow months",fb:"Slow sales mean low pay, not payments to the employer."},
    {t:"Hours of work are fixed by the employer",fb:"The stem is about pay amounts changing, not about fixed hours."}],
   "Because commission follows sales, a drop in sales cuts pay. The disadvantage is that <b>income is unpredictable when sales change</b>.",{});},
  function(){var p=ri(8,20); return mcq(name+" is paid per bin of berries picked, about "+p+" bins on a good day and far fewer on rainy days. Which statement gives a disadvantage of this method?",
   {t:"Pay drops on days when the weather slows the work",fb:"Yes: piecework pay depends on output, and weather can cut output."},
   [{t:"Pay stays the same no matter how many bins are picked",fb:"That is the opposite of piecework. Pay follows the bins finished."},
    {t:"The picker earns a percent of the farm's land value",fb:"Piecework pays per item, not a percent of land value."},
    {t:"Bins are paid for before they are picked",fb:"Piecework pays for finished work. The disadvantage is pay falling when output falls."}],
   "Under piecework, pay follows finished items, so <b>pay drops on days when the weather slows the work</b>.",{});},
  function(){var pr=ri(200,400)/100; return mcq(name+" earns an extra "+u4M(pr)+" per hour for overnight shifts. The trade-off is regular night work. Which statement best describes this arrangement?",
   {t:"The shift premium raises pay, but the hours are hard on sleep and family time",fb:"Yes: premium pay is the gain; unsocial hours are the cost."},
   [{t:"The premium means no other pay is earned at night",fb:"A premium is added on top of the regular wage, not instead of it."},
    {t:"Night workers trade all their daytime pay for the premium",fb:"The premium is an extra per hour. Nothing is traded away from the base wage."},
    {t:"The arrangement is a salary with set yearly pay",fb:"The pay here is hourly with an extra amount for night shifts."}],
   "A shift premium of "+u4M(pr)+" per hour <b>raises pay, but the hours are hard on sleep and family time</b>.",{});},
  function(){var j=ri(1500,4500); return mcq(name+" just finished a contract job worth "+u4M(j)+" and has no next job booked yet. Which statement best describes the disadvantage "+name+" faces?",
   {t:"Income stops until another contract is signed",fb:"Yes: between contracts, a contract worker has no pay from that work."},
   [{t:"The finished job's pay must be returned",fb:"Earned contract pay is kept. The problem is the gap ahead."},
    {t:"Contract workers are paid the same during gaps",fb:"Pay during gaps is exactly what contract work does not provide."},
    {t:"The next job's price is set by the last customer",fb:"Each contract price is agreed for that job. The disadvantage is the income gap."}],
   "For contract work, <b>income stops until another contract is signed</b>, which is its main disadvantage here.",{});},
  function(){var y=ri(55,95)*1000; return mcq(name+" earns a salary of "+u4M(y)+" per year. Business is slow this month, yet the pay is unchanged. Which statement best describes the advantage shown?",
   {t:"Income stays steady even when work is slow",fb:"Yes: a salary does not drop when business slows."},
   [{t:"Pay rises with each extra hour worked",fb:"A salary usually stays fixed instead of rising per hour."},
    {t:"Income depends on how much is sold",fb:"That describes commission. This pay stays the same."},
    {t:"Tips from customers top up the pay",fb:"No tips are involved. The advantage is the steady amount."}],
   "A salary keeps coming at the same rate, so <b>income stays steady even when work is slow</b>.",{});}
 ];
 return pick(temps)();
},["Judge the method by its trade-off: what the worker gains and what the worker gives up.","Ask whether the pay in the situation is steady or changing, and what it depends on."]);

E("u4-job-method-match",4,["1.10"],2,"gen",function(){
 var name=pick(u4NAMES);
 var temps=[
  function(){var w=ri(1500,1900)/100,t=ri(60,220); return mcq(name+" drives a taxi, earning "+u4M(w)+" per hour from the company plus cash extras that riders leave after trips. Which method of earning income is this?",
   {t:"Wage and tips",fb:"Yes: an hourly wage plus extras from customers is wage and tips."},
   [{t:"Commission",fb:"Commission is a percent of sales set by the employer. The extras here are tips from riders."},
    {t:"Piecework",fb:"Piecework pays per item finished. This pay is hourly plus customer extras."},
    {t:"Salary",fb:"A salary is a fixed amount per period. This pay is hourly and changes with tips."}],
   "An hourly wage plus customer extras is <b>wage and tips</b>.",{});},
  function(){var r=pick([4,5,6,8]); return mcq(name+" sells appliances and earns "+r+"% of the price of every item sold, with no base pay. Which method of earning income is this?",
   {t:"Commission",fb:"Yes: a percent of each sale is commission."},
   [{t:"Hourly wage",fb:"An hourly wage pays for time. This pay comes only from sales."},
    {t:"Bonus",fb:"A bonus is a one-time extra for a target. This percent is paid on every sale."},
    {t:"Contract pay",fb:"Contract pay is a total price for a job. This pay is a percent of sales."}],
   "A percent of the selling price is <b>commission</b>.",{});},
  function(){var n=ri(30,70); return mcq(name+" works in a fish plant and is paid for each of the "+n+" trays packed on an average day, at a set amount per tray. Which method of earning income is this?",
   {t:"Piecework",fb:"Yes: pay per item or tray finished is piecework."},
   [{t:"Salary",fb:"A salary is fixed per period. This pay changes with trays packed."},
    {t:"Shift premium",fb:"A shift premium is extra hourly pay for certain shifts. This pay is per tray."},
    {t:"Commission",fb:"Commission is a percent of a sale price. This pay is a set amount per tray."}],
   "Pay per item finished is <b>piecework</b>.",{});},
  function(){var p=ri(1800,3600); return mcq("A town hires "+name+" to repaint the community hall for one total price of "+u4M(p)+", paid when the hall is finished. Which method of earning income is this?",
   {t:"Contract pay",fb:"Yes: one total price for a finished job is contract pay."},
   [{t:"Hourly wage",fb:"No hourly rate is given. The price covers the whole job."},
    {t:"Wage and tips",fb:"There is no wage plus customer extras here, just one total price."},
    {t:"Bonus",fb:"A bonus is an extra on top of regular pay. This total is the pay for the job."}],
   "One total price for a whole job is <b>contract pay</b>.",{});},
  function(){var x=ri(150,350)/100; return mcq(name+" works at a call centre and earns an extra "+u4M(x)+" per hour for evening shifts, on top of the regular wage. Which method is the extra pay an example of?",
   {t:"Shift premium",fb:"Yes: extra hourly pay for evening shifts is a shift premium."},
   [{t:"Tips",fb:"Tips come from customers. This extra is part of the wage from the employer."},
    {t:"Commission",fb:"Commission is a percent of sales. This extra is per evening hour."},
    {t:"Piecework",fb:"Piecework pays per item finished. This extra is per hour on certain shifts."}],
   "Extra hourly pay for less popular shifts is a <b>shift premium</b>.",{});},
  function(){var b=ri(300,900); return mcq(name+" earns a steady wage at a hardware store, and in March the store paid every worker an extra "+u4M(b)+" for beating the winter sales target. Which method is the extra payment an example of?",
   {t:"Bonus",fb:"Yes: a one-time extra for beating a target is a bonus."},
   [{t:"Commission",fb:"Commission is a percent of each sale as sales happen. This is one extra payment for a group target."},
    {t:"Overtime pay",fb:"Overtime pay is a higher rate for extra hours. This extra is for beating a sales target."},
    {t:"Vacation pay",fb:"Vacation pay is a percent of earnings paid for time off. This extra rewards a target."}],
   "A one-time extra payment for reaching a target is a <b>bonus</b>.",{});},
  function(){var y=ri(48,78)*1000; return mcq(name+" is an office administrator paid "+u4M(y)+" per year in equal biweekly amounts. Which method of earning income is this?",
   {t:"Salary",fb:"Yes: a yearly amount in equal payments is a salary."},
   [{t:"Hourly wage",fb:"The pay is described as a yearly amount, not a rate per hour."},
    {t:"Contract pay",fb:"Contract pay is a total for one job. This is ongoing yearly pay."},
    {t:"Wage and tips",fb:"No tips are mentioned, and the amount is fixed for the year."}],
   "A fixed yearly amount paid in equal parts is a <b>salary</b>.",{});},
  function(){var w=ri(1600,2100)/100; return mcq(name+" loads trucks at a warehouse for "+u4M(w)+" for every hour on the clock. Which method of earning income is this?",
   {t:"Hourly wage",fb:"Yes: pay per hour on the clock is an hourly wage."},
   [{t:"Piecework",fb:"Piecework pays per item finished. This pay is per hour."},
    {t:"Salary",fb:"A salary is fixed per period. This pay grows with hours worked."},
    {t:"Commission",fb:"Commission is a percent of sales. This pay is based on time."}],
   "Pay for each hour worked is an <b>hourly wage</b>.",{});}
 ];
 return pick(temps)();
},["Read how the pay is built in the description, then name the method.","Ask: is the pay based on hours, sales, items, shifts, a target, or one total price?"]);

E("u4-hours-schedule-cr",4,["1.11"],2,"gen",function(){
 function tstr(m){var h=Math.floor(m/60), mm=m%60, ap=h>=12?"PM":"AM", hh=h%12; if(hh===0)hh=12; return hh+":"+(mm<10?"0":"")+mm+" "+ap;}
 var days=["Monday","Wednesday","Friday"], lines=[], chain=[], tot=0;
 for(var i=0;i<3;i++){
  var start=pick([450,480,510,540]), dur=pick([480,510,540,570]), brk=pick([30,60]);
  var paid=(dur-brk)/60; tot+=paid;
  lines.push(days[i]+": "+tstr(start)+" to "+tstr(start+dur)+", with an unpaid meal break of "+brk+" minutes");
  chain.push(fmt(paid));
 }
 tot=u4R(tot);
 return numq("A part-time worker's schedule for the week is listed below. "+lines.join(". ")+". Find the total paid time worked for the week, in decimal hours. Give your answer in hours.",
  tot,0.02,
  "For each day, subtract the start time from the end time, take off the unpaid break, and write the result in decimal hours. \\[ \\begin{aligned} \\text{Paid time each day} &= "+chain.join(", ")+" \\\\ \\text{Total} &= "+chain.join(" + ")+" = "+fmt(tot)+" \\end{aligned} \\] The total paid time worked is <b>"+fmt(tot)+" hours</b>.",
  {tot:tot});
},["Paid time is shift length minus unpaid break time, and the answer goes in decimal hours.","For the first day, work out end time minus start time, then subtract the break."]);

E("u4-cpp-ei-tax-cr",4,["1.16"],2,"gen",function(){
 var G=ri(140,320)*10, cppR=pick([5,5.5,6]), eiR=pick([1.5,2]), taxR=pick([10,12,15]);
 var cpp=u4R(G*cppR/100), ei=u4R(G*eiR/100), tax=u4R(G*taxR/100), tot=u4R(cpp+ei+tax);
 return numq("A worker's gross pay for a pay period is "+u4M(G)+". For this problem, use these deduction rates: CPP is "+fmt(cppR)+"% of gross pay, EI is "+fmt(eiR)+"% of gross pay, and income tax is "+fmt(taxR)+"% of gross pay. Find the total of these three deductions. Give your answer in dollars.",
  tot,0.05,
  "Apply each stated rate to the gross pay, then add. \\[ \\begin{aligned} \\text{CPP} &= "+fmt(cppR)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(cpp,2)+" \\\\ \\text{EI} &= "+fmt(eiR)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(ei,2)+" \\\\ \\text{Income tax} &= "+fmt(taxR)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(tax,2)+" \\\\ \\text{Total} &= "+fmtF(cpp,2)+" + "+fmtF(ei,2)+" + "+fmtF(tax,2)+" = "+fmtF(tot,2)+" \\end{aligned} \\] The total deductions are <b>"+u4M(tot)+"</b>.",
  {G:G,cppR:cppR,eiR:eiR,taxR:taxR});
},["Each deduction is its stated percent of the same gross pay.","Start with the CPP amount: rate times gross pay, with the percent changed to a decimal."]);

E("u4-commission-only-cr",4,["1.18"],2,"gen",function(){
 var sales=ri(30,240)*100, rate=pick([4,5,6,8,10]), item=pick(["snowmobiles","appliances","boats","office equipment","truck accessories"]);
 var comm=u4R(sales*rate/100);
 return numq("A salesperson is paid by commission only, at a single rate of "+rate+"% of sales. In one month the salesperson sells "+u4M(sales)+" worth of "+item+". Find the gross pay for the month. Give your answer in dollars.",
  comm,0.05,
  "Commission-only gross pay is the rate times the sales. \\[ \\begin{aligned} \\text{Gross pay} &= "+fmt(rate)+"\\% \\times "+fmtF(sales,2)+" \\\\ &= "+fmtF(comm,2)+" \\end{aligned} \\] The gross pay is <b>"+u4M(comm)+"</b>.",
  {sales:sales,rate:rate});
},["With commission only, the whole gross pay is the percent of sales.","Start by changing the percent to a decimal and multiplying by the sales."]);

E("u4-overtime-gross-cr",4,["1.12"],2,"gen",function(){
 var w=ri(1600,2500)/100, R=ri(30,38), O=ri(3,8), D=ri(2,6);
 var reg=u4R(R*w), ot=u4R(O*1.5*w), dt=u4R(D*2*w), gross=u4R(reg+ot+dt);
 return numq("A trades helper earns "+u4M(w)+" per hour. In one week the helper works "+R+" regular hours, "+O+" overtime hours paid at time and a half, and "+D+" hours on a holiday paid at double time. Find the gross pay for the week. Give your answer in dollars.",
  gross,0.05,
  "Price each group of hours at its own rate, then add. \\[ \\begin{aligned} \\text{Regular} &= "+R+" \\times "+fmtF(w,2)+" = "+fmtF(reg,2)+" \\\\ \\text{Time and a half} &= "+O+" \\times 1.5 \\times "+fmtF(w,2)+" = "+fmtF(ot,2)+" \\\\ \\text{Double time} &= "+D+" \\times 2 \\times "+fmtF(w,2)+" = "+fmtF(dt,2)+" \\\\ \\text{Gross pay} &= "+fmtF(reg,2)+" + "+fmtF(ot,2)+" + "+fmtF(dt,2)+" = "+fmtF(gross,2)+" \\end{aligned} \\] The gross pay is <b>"+u4M(gross)+"</b>.",
  {w:w,R:R,O:O,D:D});
},["Split the week into three groups of hours and price each group at its own rate.","Start with the regular hours times the wage."]);

E("u4-net-pay-cr",4,["1.17"],2,"gen",function(){
 var G=ri(190,280)*10, pct=pick([4,6]), vp=u4R(G*pct/100);
 var deds=[["CPP",ri(90,170)],["EI",ri(30,60)],["Income tax",ri(200,420)],["Health plan",ri(35,85)],["Union dues",ri(20,55)]];
 var tot=0; deds.forEach(function(d){tot+=d[1];});
 var earn=u4R(G+vp), net=u4R(earn-tot);
 var q=numq("The pay stub figure shows one worker's pay period. Vacation pay of "+pct+"% of gross pay is added to the earnings, and the stub lists the deductions. Find the net pay for the period. Give your answer in dollars.",
  net,0.05,
  "Add the vacation pay to gross pay, total the deductions, then subtract. \\[ \\begin{aligned} \\text{Vacation pay} &= "+fmt(pct)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(vp,2)+" \\\\ \\text{Total earnings} &= "+fmtF(G,2)+" + "+fmtF(vp,2)+" = "+fmtF(earn,2)+" \\\\ \\text{Total deductions} &= "+deds.map(function(d){return fmtF(d[1],2);}).join(" + ")+" = "+fmtF(tot,2)+" \\\\ \\text{Net pay} &= "+fmtF(earn,2)+" - "+fmtF(tot,2)+" = "+fmtF(net,2)+" \\end{aligned} \\] The net pay is <b>"+u4M(net)+"</b>.",
  {G:G,pct:pct,tot:tot});
 q.figure=u4TableFig([["Pay stub","Amount"],["Gross pay",u4M(G)],["Vacation pay",u4M(vp)]].concat(deds.map(function(d){return [d[0],u4M(d[1])];})));
 return q;
},["Net pay is total earnings minus total deductions. Vacation pay is an earning, not a deduction.","Start by adding the gross pay and the vacation pay, then total the deduction rows."]);

E("u4-what-if-cr",4,["1.13"],2,"gen",function(){
 var mode=ri(1,2);
 if(mode===1){
  var w1=ri(1500,2200)/100, raise=ri(75,300)/100, w2=u4R(w1+raise), h=ri(25,40), inc=u4R(h*raise);
  return numq("A worker earns "+u4M(w1)+" per hour and works "+h+" hours per week. The wage is raised to "+u4M(w2)+" per hour, with the same hours. How much more gross pay does the worker earn per week after the raise? Give your answer in dollars.",
   inc,0.05,
   "Multiply the hourly raise by the weekly hours. \\[ \\begin{aligned} \\text{Hourly raise} &= "+fmtF(w2,2)+" - "+fmtF(w1,2)+" = "+fmtF(raise,2)+" \\\\ \\text{Weekly increase} &= "+h+" \\times "+fmtF(raise,2)+" = "+fmtF(inc,2)+" \\end{aligned} \\] The worker earns <b>"+u4M(inc)+"</b> more per week.",
   {mode:mode});
 }
 var w=ri(1600,2400)/100, h1=ri(20,28), add=ri(4,10), h2=h1+add, inc2=u4R(add*w);
 return numq("A worker earns "+u4M(w)+" per hour. The worker's schedule grows from "+h1+" hours per week to "+h2+" hours per week at the same wage. How much more gross pay does the worker earn per week? Give your answer in dollars.",
  inc2,0.05,
  "Only the added hours change the pay, so multiply them by the wage. \\[ \\begin{aligned} \\text{Added hours} &= "+h2+" - "+h1+" = "+add+" \\\\ \\text{Weekly increase} &= "+add+" \\times "+fmtF(w,2)+" = "+fmtF(inc2,2)+" \\end{aligned} \\] The worker earns <b>"+u4M(inc2)+"</b> more per week.",
  {mode:mode});
},["A what-if question compares two versions of the pay. The change is what matters here.","Find how much one thing changed: the hourly rate, or the weekly hours, then scale it up."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Every deduction rule is stated in the stem, the CPP cap included; a fixed chain of percent computations, a total and a subtraction.
// LEVELBASIS: u4-full-pay-stub-cr=net pay from stated deduction rules with a capped CPP (1.16, 1.17)
E("u4-full-pay-stub-cr",4,["1.16","1.17"],2,"gen",function(){
 var G=ri(280,420)*10, cppR=pick([5.5,6,6.5]), cap=ri(160,240), eiR=pick([1.5,2]), taxR=pick([12,15,18]), dues=ri(25,60);
 var cppRaw=u4R(G*cppR/100), cpp=Math.min(cppRaw,cap), ei=u4R(G*eiR/100), tax=u4R(G*taxR/100);
 var tot=u4R(cpp+ei+tax+dues), net=u4R(G-tot);
 var capLine=(cppRaw>cap)?"\\text{CPP} &= \\text{maximum stated} = "+fmtF(cpp,2)+" \\\\":"\\text{CPP} &= "+fmt(cppR)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(cpp,2)+" \\\\";
 return numq("A worker's gross pay for a pay period is "+u4M(G)+". For this problem, use these stated deduction rules: CPP is "+fmt(cppR)+"% of gross pay, up to a maximum of "+u4M(cap)+" per period; EI is "+fmt(eiR)+"% of gross pay; income tax is "+fmt(taxR)+"% of gross pay; union dues are "+u4M(dues)+". Find the net pay for the period. Give your answer in dollars.",
  net,0.10,
  "Work out each deduction with its stated rule, total them, and subtract from gross pay. The CPP percent gives "+fmtF(cppRaw,2)+", and the maximum is "+fmtF(cap,2)+", so the CPP deduction is "+fmtF(cpp,2)+". \\[ \\begin{aligned} "+capLine+" \\text{EI} &= "+fmt(eiR)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(ei,2)+" \\\\ \\text{Income tax} &= "+fmt(taxR)+"\\% \\times "+fmtF(G,2)+" = "+fmtF(tax,2)+" \\\\ \\text{Total deductions} &= "+fmtF(cpp,2)+" + "+fmtF(ei,2)+" + "+fmtF(tax,2)+" + "+fmtF(dues,2)+" = "+fmtF(tot,2)+" \\\\ \\text{Net pay} &= "+fmtF(G,2)+" - "+fmtF(tot,2)+" = "+fmtF(net,2)+" \\end{aligned} \\] The net pay is <b>"+u4M(net)+"</b>.",
  {G:G,cppR:cppR,cap:cap});
},["Handle one deduction at a time, using the rule stated for it. One of them has a maximum.","Start with CPP: apply the percent, then compare the result with the stated maximum."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Regular pay, overtime at time and a half, and commission, added; the taught gross pay chain.
// LEVELBASIS: u4-gross-mixed-cr=gross pay combining hours, overtime and commission (1.18, 1.12)
E("u4-gross-mixed-cr",4,["1.18","1.12"],2,"gen",function(){
 var w=ri(1500,2200)/100, R=ri(30,38), O=ri(2,8), sales=ri(20,120)*100, rate=pick([3,5,6,8]);
 var reg=u4R(R*w), ot=u4R(O*1.5*w), comm=u4R(sales*rate/100), gross=u4R(reg+ot+comm);
 return numq("A worker at an electronics store earns "+u4M(w)+" per hour. In one week the worker puts in "+R+" regular hours and "+O+" overtime hours paid at time and a half. The worker also earns commission at "+rate+"% on "+u4M(sales)+" of sales that week. Find the total gross pay for the week. Give your answer in dollars.",
  gross,0.10,
  "Gross pay combines the hourly parts and the commission. \\[ \\begin{aligned} \\text{Regular pay} &= "+R+" \\times "+fmtF(w,2)+" = "+fmtF(reg,2)+" \\\\ \\text{Overtime pay} &= "+O+" \\times 1.5 \\times "+fmtF(w,2)+" = "+fmtF(ot,2)+" \\\\ \\text{Commission} &= "+fmt(rate)+"\\% \\times "+fmtF(sales,2)+" = "+fmtF(comm,2)+" \\\\ \\text{Gross pay} &= "+fmtF(reg,2)+" + "+fmtF(ot,2)+" + "+fmtF(comm,2)+" = "+fmtF(gross,2)+" \\end{aligned} \\] The total gross pay is <b>"+u4M(gross)+"</b>.",
  {w:w,R:R,O:O,sales:sales,rate:rate});
},["Total gross pay is every part of the earnings added together.","Start with the regular hours, then the overtime hours, then the commission."]);
