import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const source=readFileSync("linked-workflows.js","utf8");
const saved=new Map(),listeners={};
const data={months:{}};
const evidence={
  snapshot:(source,stats,label)=>{assert.ok(["individual","employer","recruiter"].includes(source));assert.ok(!JSON.stringify(stats).includes("Individual 001"));},
  get:()=>data,
  monthData:(x,m)=>x.months[m]||{placements:0,deployed:0,invoiced:0,collected:0},
  update:(m,k,v)=>{data.months[m]??={placements:0,deployed:0,invoiced:0,collected:0};data.months[m][k]=v}
};
const window={
 CCDemoEvidence:evidence,
 dispatchEvent:()=>{},
 addEventListener:(key,fn)=>{(listeners[key]??=[]).push(fn)}
};
const document={addEventListener:()=>{},querySelectorAll:()=>[]};
const localStorage={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,String(v))};
class Event{constructor(type){this.type=type}}
runInNewContext(source,{window,document,localStorage,Event,Date,Math,Number,String,JSON,Array,Object,Intl,Error,Set,alert:()=>{}});
const api=window.CCLinkedDemo;
assert.ok(api);
assert.equal(api.get().jobs.length,1);
assert.equal(api.get().applications.length,0);
api.act("individual","apply","LJO-100",{});
assert.equal(api.get().applications[0].status,"Awaiting Specialist Screening");
const app=api.get().applications[0];
assert.throws(()=>api.act("employer","place",app.id,{}),/screening/);
api.act("recruiter","screen",app.id,{});
assert.equal(api.get().applications[0].status,"Employer Review");
api.act("employer","place",app.id,{});
assert.equal(api.get().applications[0].status,"Placed");
assert.throws(()=>api.act("employer","place",app.id,{}),/screening/);
const month=new Date().toISOString().slice(0,7);
assert.equal(data.months[month].placements,1);
assert.equal(data.months[month].deployed,1);
api.act("individual","ride","",{cost:"29.75"});
const ride=api.get().rides[0];
assert.equal(ride.employer,"Pending");
assert.equal(ride.specialist,"Pending");
assert.throws(()=>api.act("individual","employerApprove",ride.id,{}),/authorized/);
api.act("recruiter","specialistApprove",ride.id,{});
api.act("employer","employerApprove",ride.id,{});
assert.equal(api.get().rides[0].employer,"Approved");
assert.equal(api.get().rides[0].specialist,"Approved");
const split=api.shares(29.75);
assert.equal(Math.round((split.core+split.employer+split.individual)*100),2975);
api.act("employer","invoice","",{amount:"450.25"});
const inv=api.get().invoices[0];
assert.equal(inv.status,"Draft");
api.act("employer","issue",inv.id,{});
assert.equal(data.months[month].invoiced,450.25);
api.act("employer","collect",inv.id,{});
assert.equal(data.months[month].collected,450.25);
assert.throws(()=>api.act("employer","collect",inv.id,{}),/no longer eligible/);
api.act("employer","job","",{title:"Shipping Supervisor",openings:"2"});
assert.equal(api.get().jobs.length,2);
assert.throws(()=>api.act("individual","job","",{title:"Bad role",openings:"2"}),/Employer/);
console.log("PASS: Shared candidate, placement, ride, employer approval, invoices and investor signals test in the same browser-local mock.");
