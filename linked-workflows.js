/* Core Connect Empowerment · connected multi-role fictional workflow lab.
   Browser-local same-origin demo; no authentication, real records, payroll,
   actual screening, legal hiring decisions, dispatch or financial settlement. */
(()=>{
"use strict";
const KEY="cc-demo-linked-operations-v1",evidence=window.CCDemoEvidence;
const seed={
  version:1,
  jobs:[{id:"LJO-100",title:"Packaging Associates",openings:3,site:"Plant A",status:"Open"}],
  applications:[],rides:[],invoices:[],events:[],
};
const clone=x=>JSON.parse(JSON.stringify(x));
const valid=n=>typeof n==="number"&&Number.isFinite(n)&&n>=0;
const h=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cash=x=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(x);
const id=prefix=>prefix+"-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,5);
const month=()=>new Date().toISOString().slice(0,7);
function get(){try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x?.version===1&&Array.isArray(x.jobs)&&Array.isArray(x.applications)&&Array.isArray(x.rides)&&Array.isArray(x.invoices)&&Array.isArray(x.events))return x}catch(e){}return clone(seed)}
function set(x){try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}window.dispatchEvent(new Event("cc-linked-updated"))}
function record(data,kind,summary){
 data.events.unshift({at:new Date().toISOString(),kind,label:summary});data.events=data.events.slice(0,80);set(data);
 evidence?.snapshot(kind==="individual"?"individual":kind==="recruiter"?"recruiter":"employer",
  {sharedJobOrders:data.jobs.length,sharedApplications:data.applications.length,sharedPlacements:data.applications.filter(x=>x.status==="Placed").length,sharedRideRequests:data.rides.length,sharedRidesApproved:data.rides.filter(x=>x.specialist==="Approved"&&x.employer==="Approved").length,sharedInvoicesIssued:data.invoices.filter(x=>x.status!=="Draft").length,sharedInvoicesPaid:data.invoices.filter(x=>x.status==="Paid").length},
  summary.replace(/Individual 001|Worker 001/g,"fictional individual"));
}
const find=(a,id)=>a.find(x=>x.id===id);
const totalCost=n=>{const cents=Math.round(n*100),a=Math.round(cents/3),b=Math.round(cents/3);return{employer:a/100,core:b/100,individual:(cents-a-b)/100}};
function act(kind,command,rid,raw){
 const x=get(),monthKey=month();
 if(command==="job"){if(kind!=="employer")throw Error("Employer demo action only");
  const title=String(raw.title||"").trim(),openings=Number(raw.openings);
  if(title.length<3||title.length>110||!Number.isInteger(openings)||openings<1||openings>200)throw Error("Enter a valid job title and number of openings");
  x.jobs.unshift({id:id("LJO"),title,openings,site:"Plant A",status:"Open"});record(x,kind,"Fictional JobOrder created");return;
 }
 if(command==="apply"){if(kind!=="individual")throw Error("Individual demo action only");
  const job=find(x.jobs,rid);if(!job||job.status!=="Open")throw Error("JobOrder unavailable");
  if(x.applications.some(a=>a.jobId===rid&&a.status!=="Declined"))throw Error("An active fictional application already exists");
  x.applications.unshift({id:id("APP"),jobId:rid,status:"Awaiting Specialist Screening",person:"Individual 001"});
  record(x,kind,"Fictional application submitted");return;
 }
 if(command==="screen"){if(kind!=="recruiter")throw Error("Specialist-only workflow");
  const app=find(x.applications,rid);if(!app||app.status!=="Awaiting Specialist Screening")throw Error("Application no longer awaiting screening");
  app.status="Employer Review";record(x,kind,"Fictional candidate screening completed");return;
 }
 if(command==="place"||command==="decline"){if(kind!=="employer")throw Error("Employer decision only");
  const app=find(x.applications,rid),job=app&&find(x.jobs,app.jobId);
  if(!app||!job||app.status!=="Employer Review")throw Error("Specialist screening must be completed first");
  if(command==="place"){
    if(x.applications.filter(a=>a.jobId===job.id&&a.status==="Placed").length>=job.openings)throw Error("All fictional openings filled");
    app.status="Placed";
    if(x.applications.filter(a=>a.jobId===job.id&&a.status==="Placed").length>=job.openings)job.status="Filled";
  }else app.status="Declined";
  record(x,kind,"Fictional employer candidate "+(command==="place"?"placement":"decline")+" decision");
  if(command==="place"&&evidence){const ev=evidence.get(),v=evidence.monthData(ev,monthKey);evidence.update(monthKey,"placements",v.placements+1,"employer");evidence.update(monthKey,"deployed",v.deployed+1,"employer");}
  return;
 }
 if(command==="ride"){if(kind!=="individual")throw Error("Individual action only");const cost=Number(raw.cost);
  if(!valid(cost)||cost<3||cost>500)throw Error("Enter a plausible fictional trip cost between $3 and $500");
  x.rides.unshift({id:id("LRR"),person:"Individual 001",shift:"Dec 10 · Plant A · 6:00 AM",cost,employer:"Pending",specialist:"Pending",consent:true});
  record(x,kind,"Fictional shift-linked ride requested");return;
 }
 if(command==="specialistApprove"||command==="employerApprove"){const ride=find(x.rides,rid),who=command==="specialistApprove"?"specialist":"employer";
  if(kind!==(who==="specialist"?"recruiter":"employer"))throw Error("Different authorized demo step required");
  if(!ride||ride[who]!=="Pending"||!ride.consent)throw Error("Ride not eligible for this approval");
  ride[who]="Approved";record(x,kind,"Fictional "+who+" ride approval");
  return;
 }
 if(command==="invoice"){if(kind!=="employer")throw Error("Employer demo action only");const amount=Number(raw.amount);
  if(!valid(amount)||amount<1||amount>1e7||Math.round(amount*100)!==amount*100&&Math.abs(Math.round(amount*100)-amount*100)>1e-7)throw Error("Enter a valid invoice amount with at most two decimals");
  x.invoices.unshift({id:id("LIV"),amount,status:"Draft",period:monthKey});
  record(x,kind,"Fictional draft invoice created");return;
 }
 if(command==="issue"||command==="collect"){if(kind!=="employer")throw Error("Employer demo action only");
  const inv=find(x.invoices,rid);if(!inv||inv.status!==(command==="issue"?"Draft":"Issued"))throw Error("Invoice no longer eligible for this action");
  inv.status=command==="issue"?"Issued":"Paid";record(x,kind,"Fictional invoice "+(command==="issue"?"issued":"marked collected"));
  if(evidence){const ev=evidence.get(),v=evidence.monthData(ev,monthKey),field=command==="issue"?"invoiced":"collected";
    evidence.update(monthKey,field,Math.round((v[field]+inv.amount)*100)/100,"employer");}
  return;
 }
 throw Error("Unsupported demonstration action");
}
function sectionHeader(text,small){return'<div class="ccl-head"><div><span>CONNECTED DEMO · SHARED BROWSER DATA</span><h2>'+h(text)+'</h2><p>'+h(small)+'</p></div><span class="ccl-tag">Fictional records only</span></div>'}
const action=(text,command,id="")=>'<button class="ccl-button" type="button" data-ccl-action="'+command+'" data-ccl-id="'+h(id)+'">'+h(text)+'</button>';
function employer(x){
 const needs=x.applications.filter(a=>a.status==="Employer Review");
 const rides=x.rides.filter(r=>r.employer==="Pending");
 const invoices=x.invoices;
 return sectionHeader("Connected Employer Workflow","Create a test JobOrder, decide a Specialist-screened application, approve a trip contribution, and issue an illustrative invoice.")+
 '<div class="ccl-columns"><div class="ccl-group"><h3>Shared JobOrders</h3>'+x.jobs.map(j=>'<div class="ccl-item"><strong>'+h(j.title)+'</strong><small>'+h(j.id)+' · '+j.openings+' opening(s) · '+h(j.status)+'</small></div>').join('')+
 '<form data-ccl-form="job"><input name="title" maxlength="110" placeholder="New fictional job title" required><input name="openings" type="number" value="2" min="1" max="200" required><button type="submit" class="ccl-button primary">Add JobOrder</button></form></div>'+
 '<div class="ccl-group"><h3>Employer candidate decisions</h3>'+(needs.length?needs.map(a=>'<div class="ccl-item"><strong>Fictional applicant · '+h(find(x.jobs,a.jobId)?.title||"JobOrder")+'</strong><small>Specialist screened · '+h(a.id)+'</small>'+action("Approve placement","place",a.id)+action("Decline","decline",a.id)+'</div>').join(''):'<p class="ccl-muted">No screened applications awaiting employer review. Submit from the Individual Portal and screen in Recruitment Operations.</p>')+'</div>'+
 '<div class="ccl-group"><h3>Employer ride approvals</h3>'+(rides.length?rides.map(r=>'<div class="ccl-item"><strong>'+h(r.shift)+' · '+cash(r.cost)+'</strong><small>Specialist: '+r.specialist+' · Employer share '+cash(totalCost(r.cost).employer)+'</small>'+action("Approve employer share","employerApprove",r.id)+'</div>').join(''):'<p class="ccl-muted">No pending employer ride decisions.</p>')+'</div>'+
 '<div class="ccl-group"><h3>Illustrative invoicing</h3><form data-ccl-form="invoice"><input name="amount" type="number" step=".01" value="450.00" min="1" max="10000000" required aria-label="Fictional invoice amount"><button type="submit" class="ccl-button primary">Create draft invoice</button></form>'+
 (invoices.length?invoices.slice(0,6).map(i=>'<div class="ccl-item"><strong>'+h(i.id)+' · '+cash(i.amount)+'</strong><small>'+h(i.status)+' · '+h(i.period)+'</small>'+(i.status==="Draft"?action("Issue fictional invoice","issue",i.id):i.status==="Issued"?action("Record collection","collect",i.id):'<span class="ccl-tag">Collected in demo</span>')+'</div>').join(''):'<p class="ccl-muted">No linked fictional invoices yet.</p>')+'</div></div>';
}
function individual(x){
 const open=x.jobs.filter(j=>j.status==="Open");
 return sectionHeader("Connected Individual Workflow","Applications and transportation you create here become visible to the Employer and Specialist demos in the same browser.")+
 '<div class="ccl-columns"><div class="ccl-group"><h3>Available fictional JobOrders</h3>'+open.map(j=>'<div class="ccl-item"><strong>'+h(j.title)+'</strong><small>'+h(j.site)+' · '+h(j.id)+' · '+j.openings+' opening(s)</small>'+action("Submit example interest","apply",j.id)+'</div>').join('')+'</div>'+
 '<div class="ccl-group"><h3>My example application statuses</h3>'+(x.applications.length?x.applications.map(a=>'<div class="ccl-item"><strong>'+h(find(x.jobs,a.jobId)?.title||"JobOrder")+'</strong><small>'+h(a.status)+'</small></div>').join(''):'<p class="ccl-muted">Select a fictional JobOrder to test an application.</p>')+'</div>'+
 '<div class="ccl-group"><h3>Request a shift-linked example ride</h3><form data-ccl-form="ride"><label>Full trip cost (USD)<input name="cost" type="number" min="3" max="500" step=".01" value="30.00" required></label><button class="ccl-button primary" type="submit">Request example ride</button></form><p class="ccl-muted">Trip example: Dec 10 · Plant A · 6:00 AM. All three contributors pay one-third.</p></div>'+
 '<div class="ccl-group"><h3>My ride approvals</h3>'+(x.rides.length?x.rides.map(r=>{const share=totalCost(r.cost);return'<div class="ccl-item"><strong>'+h(r.shift)+' · '+cash(r.cost)+'</strong><small>Employer: '+r.employer+' · Specialist: '+r.specialist+'</small><small>Employer '+cash(share.employer)+' · Core Connect '+cash(share.core)+' · Individual '+cash(share.individual)+'</small><span class="ccl-tag">'+(r.employer==="Approved"&&r.specialist==="Approved"?"Approvals complete · no dispatch":"Awaiting independent approvals")+'</span></div>'}).join(''):'<p class="ccl-muted">No sample ride requests.</p>')+'</div></div>';
}
function recruiter(x){
 const needs=x.applications.filter(a=>a.status==="Awaiting Specialist Screening");
 const rides=x.rides.filter(r=>r.specialist==="Pending");
 return sectionHeader("Connected Specialist Workflow","Screen the same fictional applications and check ride eligibility before the employer approves cost.")+
 '<div class="ccl-columns"><div class="ccl-group"><h3>Pending application screening</h3>'+(needs.length?needs.map(a=>'<div class="ccl-item"><strong>'+h(find(x.jobs,a.jobId)?.title||"JobOrder")+'</strong><small>Generic fictional applicant · '+h(a.id)+'</small>'+action("Mark screening reviewed","screen",a.id)+'</div>').join(''):'<p class="ccl-muted">No applications awaiting screening.</p>')+'</div>'+
 '<div class="ccl-group"><h3>Operational ride eligibility</h3>'+(rides.length?rides.map(r=>'<div class="ccl-item"><strong>'+h(r.shift)+' · '+cash(r.cost)+'</strong><small>Shift example and fictional consent noted · Employer: '+r.employer+'</small>'+action("Approve Specialist step","specialistApprove",r.id)+'</div>').join(''):'<p class="ccl-muted">No rides awaiting Specialist approval.</p>')+'</div></div>';
}
function render(role,container,section="home"){
 if(!container)return;
 let node=container.querySelector("[data-ccl-root]");
 if(!node){node=document.createElement("section");node.dataset.cclRoot=role;node.className="ccl-root";container.append(node)}
 const visible=role==="employer"?["home","orders","candidates","rides","finance"].includes(section):role==="individual"?["home","work","rides"].includes(section):["home","orders","candidates","rides","pipeline"].includes(section);
 node.hidden=!visible;
 if(!visible)return;
 const data=get();
 node.innerHTML=role==="employer"?employer(data):role==="individual"?individual(data):recruiter(data);
 node.dataset.cclRole=role;
}
function refresh(){document.querySelectorAll("[data-ccl-root]").forEach(el=>{const role=el.dataset.cclRole;if(!role||el.hidden)return;const data=get();el.innerHTML=role==="employer"?employer(data):role==="individual"?individual(data):recruiter(data)})}
document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-ccl-action]");if(!btn)return;
 const scope=btn.closest("[data-ccl-root]");if(!scope)return;
 e.preventDefault();e.stopPropagation();
 try{act(scope.dataset.cclRole,btn.dataset.cclAction,btn.dataset.cclId,{})}catch(err){alert(err.message||String(err))}
 refresh();
});
document.addEventListener("submit",e=>{
 const form=e.target.closest("form[data-ccl-form]");if(!form)return;
 const scope=form.closest("[data-ccl-root]");if(!scope)return;
 e.preventDefault();e.stopPropagation();
 try{act(scope.dataset.cclRole,form.dataset.cclForm,"",Object.fromEntries(new FormData(form).entries()))}catch(err){alert(err.message||String(err))}
 refresh();
});
window.addEventListener("storage",e=>{if(e.key===KEY)refresh()});
window.addEventListener("cc-linked-updated",refresh);
window.CCLinkedDemo={render,get,act,reset:()=>set(clone(seed)),shares:totalCost};
})();