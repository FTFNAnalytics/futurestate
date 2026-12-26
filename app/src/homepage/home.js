(function(){
const rows=[
  // Year, GDP, revenue, deficit, EI premiums, OAS, health transfer, jobs, labour force, OAS recipients, base CPP contributions, outlays, net investment income
  [2026,3427,540.3,62.3,34.3,89.4,57.4,20.514,21.988,7.884,74.903,71.679,45.139],
  [2027,3552,564.2,62.5,35.5,95.2,60.3,20.768,22.188,8.143,75.440,75.521,47.642],
  [2028,3681,581.5,57.6,36.7,99.9,62.9,20.985,22.348,8.402,78.849,79.532,50.412],
  [2029,3826,607.7,53.4,38.2,104.8,65.2,21.140,22.513,8.652,81.838,83.720,53.290],
  [2030,3975,629.1,52.9,39.7,109.5,67.7,21.293,22.677,8.884,84.858,88.006,56.196]
];
const D={mode:'level',loss:10,hours:0,earn:100,raise:0,profit:30,cit:15,pit:12.5,spend:2.5,aid:6000,care:5,climate:5,old:0,rate:4,mig:0,emp:60,rel:80,cost:4000,returns:100,hires:3,persist:50,cap:100};
function solve(v){
 let debt=0,carry=0;
 return rows.map(([year,gdp,rev,def,ei,old,cht,jobs,lf,pens,cpp,exp,inv],i)=>{
  const t=i/4, wage=gdp*1426.060/3247.208, migrants=v.mig*t/1000, add=migrants*v.emp/100;
  const pool=jobs+add, before=wage*(1+add/jobs*v.rel/100);
  let missing;
  if(v.mode==='hiring'){
    carry=i>0?v.hires*v.loss/100+carry*v.persist/100:0; missing=carry;
  }else if(v.mode==='u'){
    missing=(v.loss/100-(1-jobs/lf))*lf*t;
  }else missing=pool*v.loss/100*t;
  const gonePay=before*missing/pool*v.earn/100, survivors=before-gonePay, extraWage=survivors*v.raise/100*t;
  const hoursPay=(survivors+extraWage)*v.hours/100*t;
  const pay=survivors+extraWage-hoursPay, gap=wage-pay, jobLevel=pool-missing;
  const bridge=Math.max(0,missing)*v.aid/1000;
  const pit=gap*v.pit/100, taxBase=Math.max(0,gonePay)*v.profit/100, cit=taxBase*v.cit/100;
  const gst=(gap-pit-bridge)*v.spend/100, tax=pit+gst-cit;
  const insuredGap=gap/wage*v.cap/100;
  const premium=ei*insuredGap, lost=tax+premium, stressedRev=rev-lost;
  const health=t*v.care, climate=t*v.climate, oasExtra=old*v.old/100*t, service=migrants*v.cost/1000;
  const interest=debt*v.rate/100;
  const extra=lost+bridge+health+climate+oasExtra+interest+service;
  debt+=extra;
  const cppLoss=cpp*insuredGap,cppPaid=cpp-cppLoss, deficit=def+extra;
  const cash=cppPaid-exp, invest=inv*(1+t*(v.returns/100-1));
  const breakProfit=(v.cit>0&&gonePay>0)?(pit+gst+premium)/(v.cit/100)/gonePay*100:null;
  return {year,gdp,rev,def,ei,old,cht,jobs,lf,pens,cpp,exp,inv,wage,migrants,add,pool,missing,gonePay,extraWage,hoursPay,pay,gap,jobLevel,bridge,pit,taxBase,cit,gst,tax,premium,lost,stressedRev,health,climate,oasExtra,interest,service,extra,debt,cppLoss,cppPaid,cash,invest,cppNet:cash+invest,deficit,ratio:jobLevel/pens,share:100*(old+oasExtra)/stressedRev,perWorker:(old+oasExtra)/jobLevel*1000,breakProfit};
 });
}
const end=v=>solve(v).at(-1);

const by=id=>document.getElementById(id);
let v={...D};
const fields={
loss:['Scenario size',0,25,0.5,'%'],
hours:['Paid hours lost by those still working',0,10,.5,'%'],
earn:['Pay of affected workers',50,160,5,'%'],
raise:['Hourly pay change for those staying',-10,25,1,'%'],
profit:['Payroll turned into taxable profit',0,100,5,'%'],
cit:['Federal rate on extra profit',0,25,1,'%'],
pit:['Personal tax per dollar of pay',5,25,.5,'%'],
spend:['Effective GST on spending gap',0,5,.5,'%'],
aid:['Annual support per missing job',0,20000,500,'$'],
care:['Additional health transfers',0,25,1,'B'],
climate:['Additional climate spending',0,30,1,'B'],
old:['Extra OAS program cost',0,15,1,'%'],
rate:['Cost of extra borrowing',0,10,.5,'%'],
mig:['Extra working-age residents',-1000,1000,50,'k'],
emp:['Net employment per resident',0,100,5,'%'],
rel:['Pay relative to baseline',40,140,5,'%'],
cost:['Extra services per resident',0,15000,500,'$'],
returns:['CPP investment income retained',-100,150,10,'%'],
hires:['Annual hires from outside work',.5,5,.25,'M'],
persist:['Gap carried into next year',0,100,5,'%'],
cap:['Payroll change reaching EI & CPP',0,120,5,'%']};
const groups=[
 ['Work and productivity',['earn','raise','profit'],'Affected wages are a percentage of average pay. Only extra profit booked and taxable in Canada offsets lost payroll tax.'],
 ['Health, climate and ageing',['hours','care','climate','old'],'Use average hours lost across all remaining workers to care, heat or other disruptions, counting only unpaid time. Keep the same hours out of the wage setting. Federal costs are above budget at the endpoint. The baseline already includes $109.5B in OAS and a $67.7B Canada Health Transfer.'],
 ['Immigration and work',['mig','emp','rel','cost'],'Difference from the projected population by 2030, in thousands. Apply a net employment rate before the common labour shock.'],
 ['Taxes, benefits and debt',['pit','spend','cit','aid','rate'],'Support includes extra benefits net of tax, averaged over all missing jobs. These are editable assumptions.'],
 ['Pension and insurance risks',['cap','returns'],'The contribution factor accounts for ceilings and coverage. Set investment income to 0% for a flat year or below zero for losses.']];
const money=(x,n=1)=>(x<-.5*10**-n?'−':'')+'$'+Math.abs(x).toLocaleString('en-CA',{minimumFractionDigits:n,maximumFractionDigits:n})+'B';
const n=(x,p=2)=>Number(x).toFixed(p);
const named=(k,x)=>fields[k][4]==='$'?'$'+x.toLocaleString('en-CA'):fields[k][4]==='B'?'$'+x+'B':x+fields[k][4];
const slide=k=>'<div class="slider"><label for="i-'+k+'">'+fields[k][0]+'<output id="o-'+k+'"></output></label><input type="range" min="'+fields[k][1]+'" max="'+fields[k][2]+'" step="'+fields[k][3]+'" id="i-'+k+'"></div>';
by('impact').innerHTML=slide('loss')+'<div id="hireOpts">'+slide('hires')+slide('persist')+'</div>';
by('groups').innerHTML=groups.map(([t,ks,help],i)=>'<details '+((i===0&&innerWidth>790)?'open':'')+'><summary>'+t+'</summary>'+ks.map(slide).join('')+'<p>'+help+'</p></details>').join('');
const tab=(h,rr,sel=-1)=>'<div class="scroll"><table><thead><tr>'+h.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rr.map((r,k)=>'<tr class="'+(sel===k?'sel':'')+'"><th scope="row">'+r[0]+'</th>'+r.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const levels=['Year','GDP $B','Rev. $B','Deficit $B','EI $B','OAS $B','CHT $B','Work M','LF M','OAS M','CPP in $B','Out $B','Invest $B'];
by('inputTable').innerHTML=tab(levels, rows);
const shortLab={level:'Employment gap',hiring:'Hiring drop',u:'Unemployment rate'};
function update(){
 const list=solve(v),x=list.at(-1);
 if(v.mode==='level' && [5,10,20].includes(v.loss))chart(v.loss);
 const changes=Object.keys(fields).filter(k=>k!=='loss'&&v[k]!==D[k]&&(v.mode==='hiring'||!['hires','persist'].includes(k)));
 const difference=changes.length?changes.map(k=>fields[k][0]+' '+named(k,v[k])).join(' · '):'All other settings at their starting values';
 by('estimate').innerHTML='<strong>'+v.loss+'% '+shortLab[v.mode].toLowerCase()+'</strong> &nbsp;·&nbsp; '+money(Math.abs(x.deficit))+' federal '+(x.deficit>=0?'deficit':'surplus')+' in 2030–31. <a href="#results">See the calculation ↓</a><span>'+difference+'</span>';
 by('mode').value=v.mode;
 by('hireOpts').hidden=v.mode!=='hiring';
 for(let k of Object.keys(fields)){
  by('i-'+k).value=v[k];by('o-'+k).textContent=named(k,v[k]);by('i-'+k).setAttribute('aria-valuetext',named(k,v[k]));
 }
 for(let e of by('presets').children){e.classList.toggle('on',+e.dataset.loss===v.loss);e.setAttribute('aria-pressed',+e.dataset.loss===v.loss)}
 by('meaning').textContent=({level:'A gap in the number of people employed by 2030, after any replacement jobs. The gap grows over four years.',hiring:'A smaller annual flow into work, repeated for four years. The assumed number of hires and the share staying out of work determine the employment gap.',u:'The total unemployment rate in 2030. The reference path implies about 6.1%. A lower target increases employment.'})[v.mode];
 let out='<div class="tag" style="margin-bottom:8px">2030–31 &nbsp; / &nbsp; '+shortLab[v.mode]+' '+v.loss+'%</div><div class="summary">';
 for(let [a,b,d]of [['Employment',n(x.jobLevel)+'M',n(x.jobs)+'M reference'],['Tax loss',money(x.tax),'Before EI premiums'],['Federal deficit',money(x.deficit),'$52.9B reference']])out+='<div><small>'+a+'</small><b>'+b+'</b><span>'+d+'</span></div>';
 const tests=[5,10,20];if(!tests.includes(v.loss))tests.push(v.loss);tests.sort((a,b)=>a-b);
 const cases=tests.map(loss=>end({...v,loss}));
 out+='</div><section class="panel" id="comp"><h2>Same assumptions, different shocks</h2><p class="sub">The first row holds everything at the published baseline. All other rows include your settings. Losses are positive. A negative loss means a gain.</p>';
 const fmt=y=>[n(y.jobLevel)+'M',money(y.tax),money(y.lost),money(y.deficit),n(y.share,1)+'%',money(y.cppLoss)];
 out+=tab(['Case','Employed','Tax loss','Receipts lost','Deficit','OAS share','CPP loss'],[['Budget',...fmt(end({...D,loss:0,climate:0,care:0}))],...cases.map((y,i)=>[tests[i]+'%',...fmt(y)])],tests.indexOf(v.loss)+1);
 out+='<p class="sub">Receipts include EI premiums. OAS share is the program’s cost divided by all federal revenues. CPP loss is the reduction in base contributions, kept outside the federal deficit.</p></section>';
 let bridge=[['Personal tax lost',x.pit],['GST lost',x.gst],['Corporate tax offset',-x.cit],['EI premiums lost',x.premium],['Income support',x.bridge],['Extra health costs',x.health],['Climate response',x.climate],['Extra OAS',x.oasExtra],['Resident services',x.service],['Extra interest',x.interest]];
 const top=Math.max(1,...bridge.map(e=>Math.abs(e[1])));
 out+='<section class="panel"><h2>How the deficit changes</h2><p class="sub">The model starts with '+money(x.wage)+' in wages. Your assumptions change that by '+money(-x.gap)+'. The items below show the effect on the federal deficit.</p>';
 out+='<div class="legend"><span><i style="background:var(--rust)"></i>Widens deficit</span><span><i style="background:var(--sea)"></i>Narrows deficit</span></div>';
 for(let [label,value]of bridge)out+='<div class="line"><span>'+label+'</span><div class="track"><div class="bar" style="width:'+Math.abs(value)/top*100+'%;background:var('+(value<0?'--sea':'--rust')+')"></div></div><strong>'+money(value)+'</strong></div>';
 out+='<div class="conclusion">The annual deficit '+(x.extra>=0?'rises by ':'falls by ')+'<b>'+money(Math.abs(x.extra))+'</b> to <b>'+money(x.deficit)+'</b>. '+(x.breakProfit!==null&&x.breakProfit>0?'To restore federal receipts alone, additional Canadian taxable profit would need to equal '+n(x.breakProfit,0)+'% of displaced pay at this corporate rate. '+(x.breakProfit>100?'The wage savings alone fall short.':''):'')+'</div></section>';
 out+='<section class="panel"><h2>What builds up over four years?</h2>'+tab(['Fiscal year','Payroll gap','Receipts lost','Deficit','Extra debt¹'],list.map(y=>[y.year+'–'+String(y.year+1).slice(2),money(y.gap),money(y.lost),money(y.deficit),money(y.debt)]),4)+'<p class="sub">¹ Cumulative additional borrowing through each year, including interest. 2026–27 is unchanged. No interest on new borrowing until the following year.</p>';
 const trace=end({...v,hours:v.hours?0:2});
 out+='<div class="conclusion"><b>When care cuts into paid work</b><br>'+(v.hours?'At '+v.hours+'% fewer paid hours, working households lose a further '+money(x.hoursPay)+' in aggregate wages. This adds '+money(x.deficit-trace.deficit)+' to this year’s deficit relative to the same case without this effect.':'If those still employed also lose 2% of paid hours to care or disruption, the model loses another '+money(trace.hoursPay)+' in wages. The annual deficit moves from '+money(x.deficit)+' to '+money(trace.deficit)+'. This sensitivity is separate from the totals above.')+'</div>';
 out+='<div class="two"><div><h3>OAS and care</h3><p>There are <b>'+n(x.ratio)+'</b> employed people per OAS recipient, against 2.40 in the reference case. The program costs <b>'+money(x.old+x.oasExtra)+'</b> against '+money(x.stressedRev)+' of federal receipts. That is about $'+Math.round(x.perWorker).toLocaleString('en-CA')+' per employed person as a scale comparison. General taxes fund OAS.</p></div>';
 out+='<div><h3>Base CPP</h3><p>Contributions of <b>'+money(x.cppPaid)+'</b> versus '+money(x.exp)+' in outlays leave '+money(x.cash)+' before investment income. With '+money(x.invest)+' of net investment income, the one-year change is <b>'+money(x.cppNet)+'</b>. This calculation cannot establish long-term solvency.</p></div></div></section>';
 const withM=e=>end({...v,mig:500,emp:e});
 const noM=end({...v,mig:0});
 out+='<section class="panel"><h2>Does population growth help?</h2><p class="sub">Try 500,000 more working-age residents than projected, under the same labour shock. Change earnings and service costs under “Immigration and work”. Compare with zero additional residents.</p>'+tab(['Net work rate¹','Extra workers','Extra receipts','Deficit change'],[30,60,80].map(e=>{const y=withM(e);return [e+'%',Math.round(1000000*(y.jobLevel-noM.jobLevel)).toLocaleString('en-CA'),money(y.stressedRev-noM.stressedRev,2),money(y.deficit-noM.deficit,2)]}))+'<p class="sub">¹ Before the common employment shock. Negative deficit changes mean less borrowing. One year’s federal arithmetic excludes future eligibility, family composition and local infrastructure costs.</p></section>';
 by('results').innerHTML=out;
 by('settings').innerHTML='<h3>'+shortLab[v.mode]+'</h3><p>'+Object.keys(fields).map(k=>fields[k][0]+' '+named(k,v[k])).join(' · ')+'</p>';
}
Object.keys(fields).forEach(k=>by('i-'+k).oninput=e=>{v[k]=+e.target.value;update()});
by('mode').onchange=e=>{v.mode=e.target.value;update()};
by('presets').onclick=e=>{if(e.target.dataset.loss){v.loss=+e.target.dataset.loss;update()}};
by('reset').onclick=()=>{v={...D};update()};
by('budget').onclick=()=>{v={...D,care:0,climate:0,loss:0};update()};
by('print').onclick=()=>window.print();
by('save').onclick=()=>{
 const data=[['FTFN / Canada','Annual CAD billions unless stated'],['Labour definition',shortLab[v.mode]],...Object.keys(fields).map(k=>[fields[k][0],named(k,v[k])]),[],['Year','Employed M','Reference employed M','Wage gap from lost hours','Wage gap','PIT loss','GST loss','CIT gain','Tax loss','EI loss','Receipts loss','Support','Care','Climate','OAS extra','Population cost','Interest','Deficit change','Deficit','Added debt','OAS revenue share (%)','Base CPP contribution loss','Base CPP investment income','Base CPP net change']];
 for(let x of solve(v)) data.push([x.year,...'jobLevel jobs hoursPay gap pit gst cit tax premium lost bridge health climate oasExtra service interest extra deficit debt share cppLoss invest cppNet'.split(' ').map(k=>n(x[k],5))]);
 const csv=data.map(r=>r.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(',')).join('\r\n'),a=document.createElement('a');a.download='FTFN-'+v.mode+'-'+v.loss+'.csv';a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),800);
};
update();

const stories=[
 {label:'One family, one week',section:'An imagined week in July 2030',headline:'Sam waits for a first job. Mom misses a shift.',
 chain:[
 ['Monday','The firm that offered college students summer placements now uses AI for first drafts and takes fewer trainees. It’s been three months since graduation and Sam is still looking for a first job.'],
 ['Wednesday','Three hot nights strain the local grid. Sam’s grandmother needs help getting somewhere cooler. The home-care team is short a driver. Sam has a job interview across town, so Sam’s mother gives up a paid shift.'],
 ['Friday','The missing shift and delayed first job are two ways that household earnings can fall. Multiply them across many households and both income tax and pension contributions can weaken just as governments face higher demand for care and cooling.'],
 ['The choice','The city can postpone a building retrofit to cover emergency costs. That saves cash this summer and could leave the same households exposed next summer. Could a cooling upgrade close to home cost less than repeating the emergency response?']],
 note:'This family is fictional. The example below combines 10% fewer people employed with 2% fewer paid hours among those still working. The percentages are national assumptions for the exercise. Anyone who leaves work to give care counts only in the first group.',
 refs:[['Home care and heat','#decide'],['Local power demand','#power'],['Housing and heat','/atlas/dependency-maps/retrofit-spending-is-not-safe-habitable-housing/']],
 model:{loss:10,care:5,climate:5,hours:2},cta:'Test the combined shock'},
 {label:'The missing first job',section:'AI, education and the tax base',headline:'The software does the work that used to teach you the job.',
 chain:[
 ['At work','A small accounting firm can now serve more clients without hiring another junior. The experienced staff earn more. The next graduating class has fewer places to practise on real files.'],
 ['Five years later','The partners want a new manager. Fewer people have learned to recognize a bad answer, and supervisors have less time to teach. An education system that rewards polished submissions may miss the gap.'],
 ['The second effect','If this repeats across occupations, output could rise while wages and pensionable earnings lag. How much of the gain reaches public budgets depends partly on where firms report profits.'],
 ['A way through','An employer and a college could compare paid, supervised placements with ordinary hiring. Score an unfamiliar task both with and without AI. Follow earnings, progression and paid entry jobs for a year. If new workers progress just as quickly elsewhere, revise the diagnosis.']],
 note:'Statistics Canada found little broad evidence of AI-driven hiring declines through August 2026. This scenario asks what to watch next.',
 refs:[['Paid training in Arizona','#apprentice'],['Learning and credentials','/atlas/dependency-maps/enrollment-is-not-learning/'],['Canadian hiring evidence','https://www150.statcan.gc.ca/n1/pub/36-28-0001/2026010/article/00003-eng.htm']],
 model:{mode:'hiring',loss:10},cta:'Try 10% fewer hires'},
 {label:'A nurse without a home',section:'Migration, housing and care',headline:'The hospital fills a vacancy. The town still needs a nurse.',
 chain:[
 ['The offer','A nurse recruited from abroad accepts a position. Registration is delayed. The only affordable rental is two hours away. The employment offer counts as progress long before an extra shift gets covered.'],
 ['The household','A patient stays in hospital awaiting home support. A daughter cuts back her paid hours to help. The care shortage has now reduced labour supply in a second workplace.'],
 ['The second effect','The municipality wants more apartments. Water upgrades need crews, borrowing capacity and time. A rising population can add tax revenue and put pressure on local services in different places and in different years.'],
 ['A way through','Pair credential recognition with housing and placement planning. Compare paid clinical hours six months after arrival, travel time, local rents, unfilled shifts and hours of unpaid care. Count how many incumbents and new hires stay.']],
 note:'Canada’s 2022 immigration plan cited labour shortages and population ageing. The fiscal test here is how much additional paid work materializes, at what pay and with what additional costs.',
 refs:[['Toronto homes','#homes'],['Toronto water','#water'],['Care workforce','/briefings/care-infrastructure-workforce-001/'],['IRCC’s rationale','https://www.canada.ca/en/immigration-refugees-citizenship/news/2022/11/an-immigration-plan-to-grow-the-economy.html']],
 model:{mig:500,emp:30,care:8},cta:'Try 500,000 more residents'},
 {label:'The third hot night',section:'Climate, electricity and health',headline:'A heat warning arrives on a grid already under pressure.',
 chain:[
 ['The peak','More homes need cooling. A utility is also considering new data centres and electrified industry. The issue on a hot evening is how much power can reach a particular neighbourhood at that hour.'],
 ['The next shift','In this scenario, a local outage closes a cooling space. Home-care workers take longer to reach clients. A relative misses work. Overtime, missed visits and household bills rise together.'],
 ['The second effect','After a second difficult summer, repair bills compete with prevention. If insurance costs also rise, a household may delay the very retrofit that would reduce next year’s risk. A weak tax base makes that choice harder.'],
 ['A way through','Compare targeted cooling upgrades, flexible large loads and local grid reinforcement. Record hours of unsafe indoor heat, visits missed elsewhere, peak capacity available and the bill faced by low-income households.']],
 note:'A regional electricity forecast cannot establish that a neighbourhood will have an outage. This is a test to run with local operators.',
 refs:[['Ontario demand','#power'],['Critical minerals','#materials'],['Housing after a disaster','/briefings/climate-disaster-housing-relocation-001/'],['Test a care plan','#decide']],
 model:{loss:10,climate:15,care:10,hours:2,returns:0},cta:'Add climate and care costs'},
 {label:'The last road into town',section:'Food, freight and trade',headline:'The same road carries groceries in and paycheques out.',
 chain:[
 ['Day one','Floodwater cuts a highway serving a small town. A grocer and an exporter each have a backup carrier. They discover both carriers need the same detour and the same limited ferry space.'],
 ['Day four','The grocer pays extra to keep fresh food on the shelves. The exporter misses a delivery window and cancels shifts. Some households now have less money to buy more expensive food.'],
 ['The second effect','The local food bank also relies on that route. A cash supplement might help with prices, but who gets a delivery if there is only one truck? The answer changes as the bottleneck moves.'],
 ['A way through','Ask the grocer, food bank, exporter and transport operator to run the same seven-day disruption together. Compare a priority freight agreement with rotating local reserves. Count days without essentials, wages lost, spoilage and the cost of each option.']],
 note:'Flooding disrupted roads, railways, farms and trade in B.C. in 2021. This town and its choices are fictional. The example in the budget tool changes paid hours and federal response spending. It leaves food prices and local losses unpriced.',
 refs:[['B.C. floods and trade','https://budget.canada.ca/efu-meb/2021/report-rapport/chap2-en.html'],['Access to freight','/atlas/dependency-maps/logistics-throughput-is-not-resilient-access/'],['Food access','/briefings/food-affordability-nutrition-dignity-001/'],['Food, water and energy','/briefings/food-water-energy-climate-dependencies-001/']],
 model:{loss:5,hours:1,climate:10},cta:'Test lost hours and response costs'},
 {label:'The insurance renewal',section:'Housing, credit and public debt',headline:'A flood map changes. A housing project stalls.',
 chain:[
 ['The renewal','A builder is ready to put up rental homes near a hospital. New flood estimates make insurance more expensive. In this scenario the lender wants better protection before releasing funds.'],
 ['The delay','The municipality could bring a drainage upgrade forward. The same crews are booked to extend water service to another site. Borrowing more money would pay an invoice, but it would take time to train or recruit another crew.'],
 ['The second effect','The homes remain on paper. The hospital keeps paying for temporary staff. If a public guarantee gets the project moving, taxpayers could inherit the loss in a future flood. Who carries that risk, and who can afford to stay?'],
 ['A way through','Compare moving the homes, improving drainage and guaranteeing part of the risk. Ask insurers to quote each option. Track rents, time to occupancy, hospital staffing and the largest public loss under a repeat flood. Walk away if a guarantee hides the cost without reducing exposure.']],
 note:'The federal tool can vary interest on additional federal borrowing. It cannot price a local insurance policy, a municipal loan or a guarantee. Those need separate accounts.',
 refs:[['Insurance and risk','/atlas/dependency-maps/insurance-coverage-is-not-risk-elimination/'],['Uninsurable losses','/briefings/insurance-uninsurable-public-risk-001/'],['Public guarantees','/briefings/debt-guarantees-contingent-liabilities-001/'],['Construction timing','#procurement']],
 model:null,cta:'Compare the three projects',jump:'overlap'},
 {label:'The decision nobody owns',section:'Democratic legitimacy and public services',headline:'A family loses a benefit. Nobody can explain why.',
 chain:[
 ['The notice','A public agency uses automated checks to process a surge in claims. One incorrect record triggers a refusal. An apparently official message gives the family conflicting instructions.'],
 ['The appeal','The family cannot tell which notice is genuine. A local reporter encounters the same problem. Phone lines fill, staff are diverted from new cases, and more people start to miss deadlines.'],
 ['The second effect','A fix that could save money loses its mandate. During an election, a false notice circulates about a polling place. Can voters verify the real instructions in time? Whether one agency’s failure changes trust in another is an open question.'],
 ['A way through','Test verifiable public notices, an offline route and a named official who can correct an error. Track valid claims wrongly rejected, time to reversal, repeat calls and the ability to verify genuine instructions. Give critics the same results.']],
 note:'Elections Canada found that 45% of surveyed electors saw AI-generated content as a problem in the 2025 election. In the same study, 82% trusted Elections Canada’s impartiality. These are different questions.',
 refs:[['Public AI projects','#govai'],['Local news and verification','/briefings/civic-information-media-pluralism-local-news-information-integrity-001/'],['Democratic resilience','/atlas/dependency-maps/government-continuity-is-not-democratic-resilience/'],['Elections Canada','https://elections.ca/content.aspx?dir=rec%2Feval%2Fpes2025%2Frve&document=p1&lang=e&section=res']],
 model:null,cta:'Design a public test'},
 {label:'When productivity pays back',section:'The case for optimism',headline:'The same technology could buy time for care.',
 chain:[
 ['The opening','A home-care team spends less time on routine paperwork. Schedulers use the time to protect visits during a heat warning. Some staff take paid trainees along on suitable visits with clients’ consent.'],
 ['Who benefits','Employees share in higher productivity through pay and time for supervision. Families can keep paid hours. A college verifies that trainees can recognize and escalate an error independently.'],
 ['The second effect','Better retention could reduce overtime, protect the wage base and ease pressure on hospitals. If administrative savings simply reduce headcount, the extra hours of care may never materialize.'],
 ['A way to tell','Compare the new approach with an extra paid shift and simpler forms. Publish client contact hours, continuity, costs, training quality and family time. Stop if safety worsens or gains depend on unpaid work.']],
 note:'The optimistic case must clear the same test as the bleak one. A productivity gain becomes a public benefit only if we can trace who received it.',
 refs:[['Unpaid work','/atlas/dependency-maps/unpaid-care-is-not-free-capacity/'],['Automation and work','/reference/operating-outcomes/automation-and-work/'],['Caregiver distress','https://www.cihi.ca/en/indicators/caregiver-distress']],
 model:{loss:5,raise:6,profit:10},cta:'Try 5% fewer jobs with 6% higher pay'}];
const num=i=>String(i+1).padStart(2,'0');
const showStory=(i)=>{
 const a=stories[i];Array.from(by('choices').children).forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});
 by('scene').innerHTML='<div class="tag">'+num(i)+' / '+a.section+'</div><h3>'+a.headline+'</h3>'+a.chain.map(([l,p])=>'<p><strong>'+l+'.</strong> '+p+'</p>').join('')+'<p class="sub">'+a.note+'</p><div class="evidence">'+a.refs.map(([l,h])=>'<a href="'+(h.startsWith('/')?(document.body.dataset.offline?'https://ftfn.io':''):'')+h+'">'+l+(h.startsWith('#')?' ↓':' →')+'</a>').join('')+'</div><div class="sceneend"><button id="applyStory">'+a.cta+'</button><button id="nextStory">'+(i===stories.length-1?'First story':'Next story')+' →</button></div>'+(a.model?'<p class="sub">Loads a fresh example and replaces the current settings. The fiscal calculation covers only the financial assumptions shown below.</p>':a.jump?'':'<p class="sub">The fiscal calculation assigns no dollar value to legitimacy.</p>');
 by('applyStory').onclick=()=>{if(a.model){v={...D,...a.model};by('openlab').open=true;update();by('lab').scrollIntoView()}else by(a.jump||'decide').scrollIntoView()};
 by('nextStory').onclick=()=>{showStory((i+1)%stories.length);by('walk').scrollIntoView();by('choices').children[(i+1)%stories.length].focus({preventScroll:true})};
};
const topics=['Income, care and heat','AI, work and education','Migration, housing and health','Power, climate and care','Food, trade and transport','Insurance, debt and building','Trust, benefits and elections','Productivity and public value'];
by('choices').innerHTML=stories.map((s,i)=>'<button><span>'+num(i)+'</span><div>'+s.label+'<small>'+topics[i]+'</small></div></button>').join('');
Array.from(by('choices').children).forEach((b,i)=>b.onclick=()=>showStory(i));
showStory(0);
function chart(gap){
 const bs=solve({...D,loss:0}),ss=solve({...D,loss:gap}),pt=(i,v)=>[39+i*81,160-(v-1.85)*166];
 let svg='<svg viewBox="0 0 424 200" role="img" aria-label="Employed people per Old Age Security recipient move from 2.60 to 2.40 in the reference case and '+n(ss[4].ratio)+' under the selected employment shock"><g font-family="system-ui,sans-serif" font-size="12" fill="#b5d5ce">';
 for(let t of [2.6,2.4,2.2,2,1.9]){
  let y=pt(0,t)[1];svg+='<text x="1" y="'+(y+4)+'">'+n(t,1)+'</text><path d="M38 '+y+' H373" stroke="#47706e" stroke-width=".8"/>';
 }
 for(let i=0;i<5;i++)svg+='<text x="'+pt(i,0)[0]+'" y="185" text-anchor="middle">'+(2026+i)+'</text>';
 for(let [series,color] of [[bs,'#b6ecd6'],[ss,'#ffb081']]){
   const pts=series.map((s,i)=>pt(i,s.ratio));
   svg+='<polyline points="'+pts.map(t=>t.join(',')).join(' ')+'" stroke="'+color+'" stroke-width="2.6" fill="none" '+(series===ss?'stroke-dasharray="6 3"':'')+'/>';
   svg+=pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.6" fill="'+color+'"/>').join('');
   svg+='<text x="376" y="'+(pts[4][1]+5)+'" font-weight="700" font-size="15" fill="'+color+'">'+n(series[4].ratio)+'</text>';
 }
 by('plot').innerHTML=svg+'</g></svg><div class="legend" style="color:#d6f2e3"><span><i style="background:#b6ecd6"></i>Reference</span><span><i style="background:#ffb081"></i>Employment '+gap+'% below reference by 2030</span></div>';
 for(let b of by('quick').children){b.classList.toggle('on',+b.dataset.val===gap);b.setAttribute('aria-pressed',+b.dataset.val===gap)}
 by('chartnote').textContent='With '+gap+'% fewer people working, the ratio falls to '+n(ss[4].ratio)+' in 2030. This chart changes employment alone. General revenues fund Old Age Security. The ratio is one measure of pressure on the tax base.';
}
chart(10);by('quick').onclick=e=>{if(e.target.dataset.val){let a=+e.target.dataset.val;chart(a);v={...v,mode:'level',loss:a};by('openlab').open=true;update()}};
by('estimate').addEventListener('click',()=>by('openlab').open=true);
document.querySelectorAll('a[href="#lab"]').forEach(a=>a.addEventListener('click',()=>by('openlab').open=true));
let was=[];
window.addEventListener('beforeprint',()=>{was=Array.from(document.querySelectorAll('.page details:not([open])'));was.forEach(e=>e.open=true)});
window.addEventListener('afterprint',()=>was.forEach(e=>e.open=false));

})();
document.querySelector(".page").classList.add("enhanced");