/* Core Connect Empowerment — LOCAL FICTIONAL OPERATING EVIDENCE STORE.
   No authentication, cloud sync, real investment records, payroll or customer data.
   Cross-portal demonstration works only on same origin and same browser profile. */
(()=>{
"use strict";
const KEY="cc-demo-operating-evidence-v1",VERSION=1;
const template={
 version:VERSION,
 months:{
 "2026-09":{qualified:7,stageMoves:4,activeAccounts:2,deployed:12,placements:4,invoiced:46200,collected:39800,recognized:44300,directCost:30800,sourceSpend:2100,capitalDraw:10000,operatingCosts:11800,earnedCostCoverage:6800},
 "2026-10":{qualified:9,stageMoves:6,activeAccounts:3,deployed:17,placements:6,invoiced:57800,collected:51600,recognized:55200,directCost:38500,sourceSpend:2600,capitalDraw:8200,operatingCosts:12200,earnedCostCoverage:8500},
 "2026-11":{qualified:12,stageMoves:8,activeAccounts:3,deployed:21,placements:7,invoiced:71200,collected:64600,recognized:68800,directCost:48100,sourceSpend:2900,capitalDraw:6500,operatingCosts:13000,earnedCostCoverage:10600},
 "2026-12":{qualified:14,stageMoves:10,activeAccounts:4,deployed:26,placements:9,invoiced:84250,collected:73400,recognized:81600,directCost:56200,sourceSpend:3400,capitalDraw:4900,operatingCosts:14200,earnedCostCoverage:12300}
 },
 investment:{committed:75000},
 activity:[],
 snapshots:{}
};
const numeric=["qualified","stageMoves","activeAccounts","deployed","placements","invoiced","collected","recognized","directCost","sourceSpend","capitalDraw","operatingCosts","earnedCostCoverage"];
const countSet=new Set(["qualified","stageMoves","activeAccounts","deployed","placements"]);
const clone=x=>JSON.parse(JSON.stringify(x));
const validMonth=m=>typeof m==="string"&&/^20\d\d-(0[1-9]|1[0-2])$/.test(m);
const nowMonth=()=>new Date().toISOString().slice(0,7);
function get(){
 let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
 const data=clone(template);
 if(saved?.version!==VERSION)return data;
 if(saved.months&&typeof saved.months==="object")for(const [month,values] of Object.entries(saved.months)){
  if(!validMonth(month)||!values||typeof values!=="object")continue;
  const base={...data.months[month]};for(const field of numeric)if(Number.isFinite(values[field])&&values[field]>=0&&(!countSet.has(field)||Number.isInteger(values[field])))base[field]=values[field];
  data.months[month]=base;
 }
 if(Number.isFinite(saved.investment?.committed)&&saved.investment.committed>=0)data.investment.committed=saved.investment.committed;
 if(Array.isArray(saved.activity))data.activity=saved.activity.filter(x=>x&&typeof x==="object"&&typeof x.label==="string").slice(0,80);
 if(saved.snapshots&&typeof saved.snapshots==="object")data.snapshots=saved.snapshots;
 return data;
}
function save(data){try{localStorage.setItem(KEY,JSON.stringify(data));window.dispatchEvent(new CustomEvent("cc-demo-evidence-updated"))}catch(e){}}
function monthData(data,month){return data.months[month]||Object.fromEntries(numeric.map(k=>[k,0]))}
function rows(data){return Object.keys(data.months).sort()}
function capital(data,month){const used=rows(data).filter(m=>m<=month).reduce((a,m)=>a+monthData(data,m).capitalDraw,0);return{used,remaining:Math.max(0,data.investment.committed-used),committed:data.investment.committed}}
function metrics(data,month){
 const v=monthData(data,month),cap=capital(data,month);
 const contribution=v.recognized-v.directCost;
 const cac=v.placements>0?v.sourceSpend/v.placements:null;
 const efficiency=v.sourceSpend>0?v.recognized/v.sourceSpend:null;
 const replacement=v.operatingCosts>0?v.earnedCostCoverage/v.operatingCosts:null;
 return {
 month,values:v,capital:cap,
 pipeline:{value:v.qualified,stageMoves:v.stageMoves},
 accounts:{value:v.activeAccounts},
 workers:{value:v.deployed,placements:v.placements},
 billing:{value:v.invoiced,collected:v.collected,outstanding:Math.max(0,v.invoiced-v.collected),collectionRate:v.invoiced>0?v.collected/v.invoiced:null},
 contribution:{value:contribution,recognized:v.recognized,directCost:v.directCost,margin:v.recognized>0?contribution/v.recognized:null},
 acquisition:{costPerPlacement:cac,placements:v.placements,sourceSpend:v.sourceSpend,revenuePerSourceDollar:efficiency},
 capital:{...cap,draw:v.capitalDraw},
 replacement:{value:replacement,covered:v.earnedCostCoverage,costs:v.operatingCosts,gap:Math.max(0,v.operatingCosts-v.earnedCostCoverage)}
 };
}
function update(month,field,value,actor="investor-demo"){
 if(!validMonth(month)||!numeric.includes(field))throw Error("Unknown month or measure");
 const n=Number(value);
 if(!Number.isFinite(n)||n<0||n>1e10||(countSet.has(field)&&!Number.isInteger(n)))throw Error("Enter a nonnegative "+(countSet.has(field)?"whole number":"amount"));
 const data=get(),v={...monthData(data,month)};v[field]=n;
 // Accounting independence: invoice and cash collection are distinct ledger inputs.
 // Demonstration lets values be edited separately for correction scenarios.
 data.months[month]=v;
 data.activity.unshift({at:new Date().toISOString(),source:actor,month,label:field+" updated (fictional)"});
 data.activity=data.activity.slice(0,80);save(data);return metrics(data,month);
}
function updateCapital(value){
 const n=Number(value);if(!Number.isFinite(n)||n<0||n>1e10)throw Error("Invalid committed capital");
 const data=get();data.investment.committed=n;data.activity.unshift({at:new Date().toISOString(),source:"investor-demo",month:nowMonth(),label:"Committed capital updated (fictional)"});data.activity=data.activity.slice(0,80);save(data);
}
function snapshot(source,statistics,label){
 if(!["employer","individual","recruiter"].includes(source))return;
 const data=get(),counts={};
 // only share aggregated numerical counts, not individual/support/financial details.
 for(const [key,val] of Object.entries(statistics||{}))if(/^[a-zA-Z][a-zA-Z0-9]{0,25}$/.test(key)&&Number.isFinite(val)&&val>=0)counts[key]=Math.floor(val);
 data.snapshots[source]={at:new Date().toISOString(),counts};
 data.activity.unshift({at:new Date().toISOString(),source,month:nowMonth(),label:String(label||"Portal activity updated").slice(0,85)});
 data.activity=data.activity.slice(0,80);save(data);
}
function reset(){const data=clone(template);save(data);return data}
function subscribe(callback){window.addEventListener("storage",e=>{if(e.key===KEY)callback()});window.addEventListener("cc-demo-evidence-updated",callback)}
window.CCDemoEvidence={get,save,metrics,monthData,months:rows,update,updateCapital,snapshot,subscribe,reset,fields:numeric,counts:[...countSet],key:KEY};
})();