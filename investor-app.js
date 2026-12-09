(()=>{
"use strict";
const root=document.getElementById("investorApp");
const evidence=window.CCDemoEvidence;if(!root||!evidence)return;
let month="2026-12",editing="",flash="";
const formatUSD=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
const int=n=>new Intl.NumberFormat("en-US").format(n);
const pct=n=>n===null?"N/A":(n*100).toFixed(1)+"%";
const money2=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const shortMonth=x=>{const [year,m]=x.split("-").map(Number);return new Date(year,m-1,1).toLocaleString("en-US",{month:"long",year:"numeric"})};
const h=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const configs=[
 {id:"pipeline",n:1,title:"Employer Pipeline",desc:"Qualified opportunities + stage movement",color:"#7fa6b2",fields:["qualified","stageMoves"],definitions:"Qualified employers in the opportunity pipeline, with movement between documented stages during the selected month."},
 {id:"accounts",n:2,title:"Active Accounts",desc:"Clients currently generating work",color:"#8d756b",fields:["activeAccounts"],definitions:"Distinct employer accounts with qualifying active operational work in the reporting month."},
 {id:"workers",n:3,title:"Workers Deployed",desc:"Active temporary / temp-to-hire workers",color:"#769183",fields:["deployed","placements"],definitions:"Distinct individuals actively deployed in the month. Placements is a separate count of placement events."},
 {id:"billing",n:4,title:"Billing + Collections",desc:"Invoiced revenue and cash received",color:"#b7a06b",fields:["invoiced","collected"],definitions:"Invoice value issued during the month and cash collected during the same month. Collections may relate to earlier invoices; the difference is illustrative and is not an aged receivables ledger."},
 {id:"contribution",n:5,title:"Net Contribution",desc:"Account contribution after attributable costs",color:"#7fa6b2",fields:["recognized","directCost"],definitions:"Recognized account revenue minus directly attributable service delivery costs. Excludes central operating costs and income taxes."},
 {id:"acquisition",n:6,title:"Acquisition Efficiency",desc:"Source spend compared with placements and revenue",color:"#8d756b",fields:["sourceSpend","placements"],definitions:"Acquisition expenditure divided by placement events; recognized revenue divided by source spend is shown as a directional indicator, not causal attribution."},
 {id:"capital",n:7,title:"Capital Used / Remaining",desc:"Monthly draw and balance available",color:"#769183",fields:["capitalDraw"],definitions:"Monthly capital draws summed across all entered months; remaining equals committed demonstration capital less cumulative draws. This is not a bank balance."},
 {id:"replacement",n:8,title:"Revenue Replacing Capital",desc:"Operating costs now carried by earned revenue",color:"#b7a06b",fields:["operatingCosts","earnedCostCoverage"],definitions:"Operating costs funded by earned revenue divided by total monthly operating costs. Does not assume that gross revenue equals cash available."}
];
const fieldInfo={
 qualified:["Qualified opportunities","Count"],stageMoves:["Opportunity stage movements","Count"],
 activeAccounts:["Active employer accounts","Count"],deployed:["Workers deployed","Count"],
 placements:["Placements in period","Count"],invoiced:["Invoices issued","USD"],
 collected:["Cash collections received","USD"],recognized:["Recognized account revenue","USD"],
 directCost:["Attributable delivery costs","USD"],sourceSpend:["Acquisition/source spend","USD"],
 capitalDraw:["Capital draw this month","USD"],operatingCosts:["Monthly operating costs","USD"],
 earnedCostCoverage:["Operating costs covered by earned revenue","USD"]
};
function current(){return evidence.metrics(evidence.get(),month)}
function summary(id,m){switch(id){
 case"pipeline":return{value:int(m.pipeline.value),sub:int(m.pipeline.stageMoves)+" stage movements",compare:m.pipeline.value};
 case"accounts":return{value:int(m.accounts.value),sub:"Generating work this month",compare:m.accounts.value};
 case"workers":return{value:int(m.workers.value),sub:int(m.workers.placements)+" placement events",compare:m.workers.value};
 case"billing":return{value:formatUSD(m.billing.value),sub:formatUSD(m.billing.collected)+" collected · "+pct(m.billing.collectionRate)+" collection ratio",compare:m.billing.value};
 case"contribution":return{value:formatUSD(m.contribution.value),sub:pct(m.contribution.margin)+" direct contribution margin",compare:m.contribution.value};
 case"acquisition":return{value:m.acquisition.costPerPlacement===null?"N/A":formatUSD(m.acquisition.costPerPlacement),sub:int(m.acquisition.placements)+" placements · "+formatUSD(m.acquisition.sourceSpend)+" spend",compare:m.acquisition.costPerPlacement};
 case"capital":return{value:formatUSD(m.capital.remaining),sub:formatUSD(m.capital.used)+" used of "+formatUSD(m.capital.committed),compare:m.capital.remaining};
 case"replacement":return{value:pct(m.replacement.value),sub:formatUSD(m.replacement.covered)+" of "+formatUSD(m.replacement.costs)+" operating costs",compare:m.replacement.value};
 }}
function delta(id,data){
 const months=evidence.months(data).filter(x=>x<month);if(!months.length)return'<span class="iv-delta">First comparison month</span>';
 const prev=evidence.metrics(data,months[months.length-1]),now=evidence.metrics(data,month),a=summary(id,prev).compare,b=summary(id,now).compare;
 if(a===null||b===null||!Number.isFinite(a)||!Number.isFinite(b)||a===0)return'<span class="iv-delta">No comparable baseline</span>';
 const change=(b-a)/Math.abs(a);return'<span class="iv-delta '+(change>=0?'positive':'negative')+'">'+(change>=0?'▲ ':'▼ ')+Math.abs(change*100).toFixed(1)+'% vs previous</span>'
}
function card(c,m,d){const x=summary(c.id,m);return'<article class="iv-tile" style="--tile-color:'+c.color+'"><div class="iv-tile-top"><span class="iv-number">'+c.n+'</span><h2>'+c.title+'</h2></div><p class="iv-tile-description">'+c.desc+'</p><div class="iv-kpi">'+x.value+'</div><div class="iv-stat-sub">'+x.sub+'</div><div class="iv-tile-actions"><button type="button" class="iv-button alt" data-detail="'+c.id+'">Inspect + edit</button>'+delta(c.id,d)+'</div></article>'}
function compareRows(m){const vals=[
 ["Recognized revenue",m.values.recognized,"#7fa6b2"],
 ["Attributable costs",m.values.directCost,"#8d756b"],
 ["Cash collected",m.values.collected,"#769183"],
 ["Operating costs",m.values.operatingCosts,"#b7a06b"],
 ["Earned-cost coverage",m.values.earnedCostCoverage,"#7fa6b2"]
 ];const max=Math.max(1,...vals.map(x=>x[1]));return vals.map(([name,v,color])=>'<div class="iv-bar-row"><span>'+name+'</span><div class="iv-track"><div class="iv-fill" style="background:'+color+';width:'+(v/max*100).toFixed(1)+'%"></div></div><strong>'+formatUSD(v)+'</strong></div>').join('')}
function activityRows(d){const rows=d.activity.slice(0,7);if(!rows.length)return'<tr><td colspan="3">No local changes yet. Edit a metric or use the Employer/Individual portal to record demonstration activity.</td></tr>';return rows.map(x=>'<tr><td>'+h(new Date(x.at).toLocaleString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}))+'</td><td>'+h(x.source==="employer"?"Employer Portal":x.source==="individual"?"Individual Portal":x.source==="recruiter"?"Recruitment Operations":"Investor Scenario")+'</td><td>'+h(x.label)+'</td></tr>').join('')}
function snapshot(d){const rows=Object.entries(d.snapshots||{});return rows.length?rows.map(([role,v])=>'<div class="iv-notice"><strong>'+h(role==="individual"?"Individual Portal":role==="recruiter"?"Recruitment Operations":"Employer Portal")+'</strong> · '+h(new Date(v.at).toLocaleString())+' · '+Object.entries(v.counts||{}).map(([k,n])=>h(k)+": "+int(n)).join(" · ")+'</div>').join(''):'<div class="iv-notice">Portal activity snapshots appear when fictional actions occur in the Employer and Individual demos in this same browser. They do not adjust financial statements automatically.</div>'}
function render(){
 const data=evidence.get(),m=evidence.metrics(data,month),months=evidence.months(data);
 root.innerHTML='<div class="iv-shell"><header class="iv-top"><a href="../" class="iv-brand"><span class="iv-mark">✧</span><span><strong>Core Connect Empowerment</strong><small>Investor visibility · Operating evidence</small></span></a><nav class="iv-nav"><a href="../">Main Atelier</a><a href="../employer/">Employer</a><a href="../employee/">Individual</a><a href="../master/">Master Architect</a></nav></header>'+
 '<div class="iv-head"><div><span class="iv-eyebrow">MONTHLY INVESTOR REPORTING · INTERACTIVE MODEL</span><h1>Monthly Investor Dashboard</h1><p>The investor sees the same operating evidence management sees.</p></div><div class="iv-controls"><label>Reporting period<select class="iv-input" id="iv-month">'+months.map(x=>'<option value="'+x+'" '+(month===x?'selected':'')+'>'+shortMonth(x)+'</option>').join('')+'</select></label><button class="iv-button alt" id="iv-export" type="button">Export CSV</button><button class="iv-button alt" id="iv-reset" type="button">Reset fictional model</button></div></div>'+
 '<div class="iv-alert"><strong>Public demonstration · fictional financial data only.</strong> Figures are editable examples, not Core Connect actuals or independently verified investor reporting. No authenticated investor access, bank integration, payment processing or cross-device synchronization. Do not enter confidential or actual financial details.</div>'+
 '<section class="iv-grid" aria-label="Eight monthly investor measures">'+configs.map(c=>card(c,m,data)).join('')+'</section>'+
 '<div class="iv-lower"><section class="iv-panel"><h2>Monthly operating evidence</h2><p>Revenue, cost and cash measures stay independently visible.</p><div class="iv-bars">'+compareRows(m)+'</div><div class="iv-notice"><strong>Net contribution:</strong> '+formatUSD(m.contribution.value)+' · <strong>Operating cost replacement:</strong> '+pct(m.replacement.value)+' · <strong>Remaining illustrative capital:</strong> '+formatUSD(m.capital.remaining)+'</div></section>'+
 '<section class="iv-panel"><h2>Cross-portal activity</h2><p>Only aggregate demonstration signals and generic audit labels; no personal support, payroll or candidate identities.</p><div style="max-height:215px;overflow:auto"><table class="iv-table"><thead><tr><th>Time</th><th>Source</th><th>Action</th></tr></thead><tbody>'+activityRows(data)+'</tbody></table></div><h3 style="font:600 17px Georgia,serif;margin:14px 0 4px">Local operational snapshots</h3>'+snapshot(data)+'</section></div>'+
 '<p class="iv-footer-message">Monthly reporting turns the investment into visible operating evidence, not a black box.</p><footer class="iv-footer"><span>Core Connect Empowerment · Building Bridges for Better Business</span><span>Mindfulness · Humanity · Accountability</span></footer></div><div id="iv-modal" class="iv-overlay" hidden></div>';
 if(flash){const a=document.querySelector(".iv-alert");if(a){a.innerHTML='<strong>'+h(flash)+'</strong> · Public fictional demonstration only.'}flash=""}
}
function detail(id){
 const c=configs.find(c=>c.id===id);if(!c)return;
 const d=evidence.get(),v=evidence.monthData(d,month),m=evidence.metrics(d,month);
 const more=id==="capital"?'<label>Committed demonstration capital<small>Investment authorization model (USD)</small><input class="iv-input" name="committed" type="number" min="0" max="10000000000" step=".01" value="'+d.investment.committed+'" required></label>':'';
 const fields=[...new Set(c.fields)].map(k=>'<label>'+fieldInfo[k][0]+'<small>'+fieldInfo[k][1]+'</small><input class="iv-input" name="'+k+'" type="number" min="0" max="10000000000" step="'+(evidence.counts.includes(k)?"1":".01")+'" value="'+v[k]+'" required></label>').join('')+more;
 const modal=document.getElementById("iv-modal");
 modal.hidden=false;modal.innerHTML='<section class="iv-modal" role="dialog" aria-modal="true" aria-labelledby="iv-modal-title"><div class="iv-modal-head"><div><span class="iv-eyebrow">MEASURE '+c.n+' · '+shortMonth(month)+'</span><h2 id="iv-modal-title">'+c.title+'</h2></div><button type="button" data-close aria-label="Close">✕</button></div><p>'+c.definitions+'</p><div class="iv-notice">Current modeled reading: <strong>'+summary(c.id,m).value+'</strong>. Entries below update the fictional operating ledger in this browser. Source verification is required before any real investor report.</div><form id="iv-form" data-id="'+c.id+'"><div class="iv-form-grid">'+fields+'</div><p id="iv-error" class="iv-error" role="alert"></p><div class="iv-form-actions"><button class="iv-button alt" type="button" data-close>Cancel</button><button class="iv-button" type="submit">Save fictional evidence</button></div></form></section>';
 modal.querySelector("input")?.focus();
}
function exportCSV(){
 const data=evidence.get(),headers=["month",...evidence.fields,"committedCapital","cumulativeCapitalUsed","capitalRemaining","netContribution","acquisitionCostPerPlacement","earnedCostCoverageRatio"];
 const csv=[headers.join(",")];
 for(const m of evidence.months(data)){const x=evidence.metrics(data,m);csv.push([m,...evidence.fields.map(k=>x.values[k]),x.capital.committed,x.capital.used,x.capital.remaining,x.contribution.value,x.acquisition.costPerPlacement??"",x.replacement.value??""].join(","))}
 const blob=new Blob([csv.join("\r\n")],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="core-connect-fictional-investor-evidence.csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.addEventListener("change",e=>{if(e.target.id==="iv-month"){month=e.target.value;render()}});
document.addEventListener("click",e=>{
 const detailButton=e.target.closest("[data-detail]");if(detailButton){detail(detailButton.dataset.detail);return}
 if(e.target.closest("[data-close]")||e.target.id==="iv-modal"){const modal=document.getElementById("iv-modal");if(modal){modal.hidden=true;modal.innerHTML=""}return}
 if(e.target.id==="iv-export")exportCSV();
 if(e.target.id==="iv-reset"&&confirm("Restore the fictional financial model and clear all local portal activity snapshots?")){evidence.reset();flash="Fictional model reset";render()}
});
document.addEventListener("submit",e=>{if(e.target.id!=="iv-form")return;e.preventDefault();
 const form=e.target,id=form.dataset.id,c=configs.find(x=>x.id===id);if(!c)return;
 const fd=new FormData(form);try{
  const values={};for(const field of c.fields){const raw=fd.get(field);if(raw===null||String(raw).trim()==="")throw Error("Complete every field");const v=Number(raw);if(!Number.isFinite(v)||v<0||(evidence.counts.includes(field)&&!Number.isInteger(v)))throw Error("Invalid value for "+fieldInfo[field][0]);values[field]=v}
  if(id==="capital"){const committed=Number(fd.get("committed"));if(!Number.isFinite(committed)||committed<0)throw Error("Invalid committed capital");evidence.updateCapital(committed)}
  for(const [key,value] of Object.entries(values))evidence.update(month,key,value);
  const modal=document.getElementById("iv-modal");modal.hidden=true;modal.innerHTML="";
  flash=c.title+" updated in your local demonstration";render();
 }catch(err){document.getElementById("iv-error").textContent=err.message||String(err)}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const modal=document.getElementById("iv-modal");if(modal){modal.hidden=true;modal.innerHTML=""}}});
evidence.subscribe(()=>{if(document.getElementById("iv-modal")?.hidden!==false)render()});
render();
})();