(function(){
'use strict';
const host=document.getElementById('cc-portal-interactive');
if(!host)return;
const mode=host.dataset.mode==='employee'?'employee':'employer';
const sections=mode==='employee'?[
 ['My Overview','My overview','Explore employment details'],
 ['Opportunities','Opportunities','View available roles and interview progress'],
 ['My Schedule','My schedule','Inspect shifts and published schedules'],
 ['My Hours','My hours','Request a punch correction'],
 ['Reliable Rides','Reliable Rides','Request transportation linked to an assignment or shift'],
 ['Personal Development','Personal development','Set goals and review developmental progress'],
 ['Employee Assistance','Employee assistance','Explore confidential support and resource navigation'],
 ['My Specialist','My specialist','Message your specialist'],
 ['Messages','Support messages','See support conversations'],
 ['Documents','Documents','View sample acknowledgments'],
 ['My Pay','My pay','Review fictional pay statements']
]:[
 ['Overview','Overview','Inspect employer service activity'],
 ['My JobOrders','Job orders','Submit staffing requirements'],
 ['Schedules','Schedules','Review coverage by location'],
 ['Hours Review','Hours review','Review and approve submitted hours'],
 ['Messages','Messages','Review employer communications'],
 ['Service Requests','Service requests','Submit workforce assistance requests'],
 ['Ride Approvals','Ride approvals','Decide shift-linked transport exceptions'],
 ['Invoices & Billing','Invoices & billing','Review time-linked invoices and payment status'],
 ['Workforce Insights','Workforce insights','Review staffing coverage, retention and operational trends'],
 ['Discovery & Improvement','Discovery & improvement','Track organizational findings and improvement requests'],
 ['Documents','Documents','Review employer agreements, reports and shared files']
];
const config={
 employer:{
 'Overview':[['Client profile · Employer 001','Manufacturing / Site A','Active'],['Workforce health · Site A','5 assignments / 2 upcoming shifts','Review'],['Open JobOrders · Operations','3 open requests','Open']],
 'My JobOrders':[['JO-1042 · Packaging associates','4 openings · 6:00 AM to 2:30 PM','Open'],['JO-1047 · Production lead','1 opening · day shift','Review'],['JO-1049 · Forklift operator','2 openings · weekend','Draft']],
 'Schedules':[['Site A · Early shift','Monday–Friday · 6 AM–2:30 PM','Published'],['Site B · Weekend shift','Friday–Sunday · 7 AM–7 PM','Coverage gap'],['Site A · Evening','Monday–Friday · 3 PM–11 PM','Published']],
 'Hours Review':[['Timesheet · Worker 001','Week ending Dec 6 · 39.5 hours','Pending'],['Timesheet · Worker 002','Week ending Dec 6 · 40.0 hours','Pending'],['Time exception · Worker 003','Missing check-out · Dec 2','Needs correction']],
 'Messages':[['Staffing update','Recruiter · Job order JO-1042','Unread'],['Coverage concern','Workforce coordinator · Site B','Open']],
 'Service Requests':[['Replacement request · Site B','Overnight coverage · Dec 5','New'],['Staffing consultation · Site A','Retention and schedule review','In review']],
 'Ride Approvals':[['Ride · Worker 004 → Site A','Pickup 5:15 AM · verified shift','Pending'],['Ride · Worker 005 ← Site B','Pickup 11:15 PM · manual exception','Review']],
 'Invoices & Billing':[['INV-2026-1042 · Staffing services','$8,425.60 · Week ending Nov 29 · 318 approved hours','Ready for review'],['INV-2026-1043 · Workforce operations','$3,180.00 · Week ending Dec 6 · 120 approved hours','Draft'],['Billing adjustment · Site B','$175.00 · Example credit request','In review']],
 'Workforce Insights':[['Coverage · Site A','92% of sample shifts covered · 5 active assignments','Monitor'],['Retention · Site A','Fictional 30-day continuity: 83%','Review'],['Workforce risks · Site B','2 example gaps identified · follow-up requested','Action needed']],
 'Discovery & Improvement':[['DISC-01 · Shift coverage','Scheduling handoffs need clearer ownership','Diagnosis'],['DISC-02 · Attendance patterns','Review shift timing, transport and operational conditions','Discovery'],['IMP-03 · Process improvement','Proposed monthly schedule publication checkpoint','Proposed']],
 'Documents':[['Service agreement · Demo.pdf','Account document · Authorized employer view','Current'],['Weekly workforce summary · Demo.pdf','Staffing and coverage overview','Shared'],['Invoice attachment · Demo.pdf','Billing backup linked to approved hours','Review']]
 },
 employee:{
 'My Overview':[['Current assignment','Employer 001 · Site A · Production associate','Active'],['Upcoming shift','Dec 7 · 6:00 AM–2:30 PM','Published'],['Open request','Schedule clarification','Open']],
 'Opportunities':[['Production Lead · Site A','Day shift · full time','Interview'],['Warehouse Associate · Site B','7 AM–3 PM · weekdays','Available'],['Logistics Floor Lead · Site C','Early shift preferred','Saved']],
 'My Schedule':[['Monday · Site A','6:00 AM–2:30 PM · production','Published'],['Tuesday · Site A','6:00 AM–2:30 PM · production','Published'],['Friday · Site A','6:00 AM–2:30 PM · production','Published']],
 'My Hours':[['Monday punch · Site A','6:01 AM – 2:32 PM','Recorded'],['Tuesday punch · Site A','Missing clock-out','Needs correction'],['Weekly time summary','Week ending Dec 6 · 31.5 hours','Review']],
 'Reliable Rides':[['Morning ride · Site A','Dec 7 · Pickup 5:15 AM · Shift starts 6:00 AM','Requested'],['Return ride · Site A','Dec 7 · Pickup 2:45 PM · Shift ends 2:30 PM','Review'],['Transit plan · Week 2','Site A · Early day schedule','Draft']],
 'Personal Development':[['Goal · Reliable attendance','Build a dependable work routine · Weekly review','In progress'],['Goal · Leadership development','Explore shift lead readiness and training','Planning'],['Goal · Skills & education','Identify a relevant learning pathway','In progress']],
 'Employee Assistance':[['Resource inquiry · Transportation','Explore local commute support options','Open'],['Support check-in · Work-life needs','Confidential discussion request · Demo only','Requested'],['Resource navigation · Education','Explore training and learning resources','Planning']],
 'My Specialist':[['Assigned specialist · Specialist A','Your assigned support contact · Example thread','Active']],
 'Messages':[['Payroll question','Support specialist · Example thread','Open'],['Schedule change','Scheduling team · Example thread','Unread']],
 'Documents':[['Employee handbook','Acknowledgment needed','Needs review'],['Safety orientation','Completion acknowledged','Complete'],['Resume · Demo worker','Employment document','Current']],
 'My Pay':[['Pay statement · Nov 27','Gross $750.00 · Sample only','Available'],['Pay statement · Nov 20','Gross $727.50 · Sample only','Available'],['Earned pay request · Example','Eligibility not calculated','Preview only']]
 }
};
const presets=mode==='employee'?{
 'My Hours':['Needs correction','Submitted','In review','Resolved'],
 'Reliable Rides':['Draft','Requested','Awaiting approval','Scheduled','Completed','Cancelled'],
 'Personal Development':['Planning','In progress','Needs support','Achieved'],
 'Employee Assistance':['Draft','Requested','In review','Resource shared','Closed'],
 'My Schedule':['Published','Request change','Change requested','Confirmed'],
 'Documents':['Needs review','Acknowledged','Complete'],
 'Opportunities':['Available','Saved','Applied','Interview','Offer'],
 'My Specialist':['Active','Awaiting reply','Follow-up needed'],
 'Messages':['Open','Sent','Resolved']
}:{
 'Hours Review':['Pending','Needs correction','Approved','Rejected'],
 'My JobOrders':['Draft','Submitted','Open','On hold','Filled','Closed'],
 'Schedules':['Draft','Published','Coverage gap','Acknowledged'],
 'Ride Approvals':['Pending','Review','Approved','Declined'],
 'Messages':['Unread','Open','Responded','Resolved'],
 'Service Requests':['New','Submitted','Assigned','In review','Resolved'],
 'Invoices & Billing':['Draft','Ready for review','Disputed','Approved','Paid'],
 'Workforce Insights':['Monitor','Review','Action needed','Follow-up assigned','Resolved'],
 'Discovery & Improvement':['Discovery','Diagnosis','Proposed','Implementing','Measuring','Completed'],
 'Documents':['Draft','Shared','Review','Current','Archived']
};
const safeKey='cc-public-preview-'+mode+'-v1';
const clone=x=>JSON.parse(JSON.stringify(x));
const base={};
Object.entries(config[mode]).forEach(([key,rows])=>base[key]=rows.map((a,i)=>({id:key.replace(/\W/g,'').slice(0,4)+'-'+(i+1),title:a[0],detail:a[1],status:a[2],notes:[],at:'Demonstration record'})));
let data=clone(base);
try{const stored=JSON.parse(localStorage.getItem(safeKey)||'null');if(stored&&typeof stored==='object'){if(mode==='employee'&&Array.isArray(stored['My Empowerment Specialist'])&&!stored['My Specialist'])stored['My Specialist']=stored['My Empowerment Specialist'].map(r=>({...r,title:String(r.title||'').replace(/Empowerment Specialist A/g,'Specialist A').replace(/empowerment specialist/gi,'specialist')}));if(mode==='employee'&&Array.isArray(stored['My Recruiter'])&&!stored['My Specialist']){stored['My Specialist']=stored['My Recruiter'].map(r=>({...r,title:String(r.title||'').replace(/Recruiter A/g,'Specialist A').replace(/Assigned recruiter/gi,'Assigned specialist'),detail:String(r.detail||'').replace(/recruiting contact/gi,'empowerment support contact')}));}for(const section in base)if(Array.isArray(stored[section]))data[section]=stored[section].filter(v=>v&&typeof v.title==='string'&&typeof v.status==='string').slice(0,50)}}catch{}
const save=()=>{try{localStorage.setItem(safeKey,JSON.stringify(data))}catch{}};
let current=sections[0][0],selected='',query='',monthOffset=0,chosenDay=0;
function el(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}
function btn(label,fn,cls='p-action'){const b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
function detailAction(record,label,status){record.status=status;record.notes.push({at:new Date().toLocaleString(),text:label+' → '+status});save();render();notice(label+' saved in this browser (demo only).')}
function notice(txt){const eln=host.querySelector('#p-flash');if(eln)eln.textContent=txt}
function makeModal(title,fields,onSubmit){const back=el('div','p-modal-backdrop'),dialog=el('div','p-modal'),h=el('h3','',title),note=el('p','','Fictional demonstration only — do not enter personal or confidential information.'),form=el('form','p-fields');dialog.append(h,note);const controls={};for(const f of fields){const label=el('label','',f.label);let input;if(f.options){input=el('select');for(const option of f.options){let o=el('option','',option);o.value=option;input.append(o)}}else{input=el(f.multiline?'textarea':'input');if(!f.multiline)input.type='text';input.placeholder=f.placeholder||'Example only';input.maxLength=250}input.required=f.required!==false;label.append(input);form.append(label);controls[f.name]=input}
const footer=el('div','p-tools');footer.style.justifyContent='flex-end';footer.append(btn('Cancel',()=>back.remove()),btn('Save demo record',()=>{if(!form.reportValidity())return;const values={};for(const [k,input] of Object.entries(controls))values[k]=input.value.trim();onSubmit(values);back.remove()},'p-action primary'));form.onsubmit=e=>{e.preventDefault();const saveButton=footer.lastChild;saveButton.click()};dialog.append(form,footer);back.append(dialog);back.addEventListener('click',e=>{if(e.target===back)back.remove()});document.body.append(back);const first=form.querySelector('input,select,textarea');if(first)first.focus()}
function newRecord(){makeModal('Create '+current.toLowerCase()+' example',[{name:'title',label:'Title / reference',required:true},{name:'detail',label:'Relevant details',required:true},{name:'status',label:'Initial status',options:presets[current]||['New','Review','Complete']}],v=>{let r={id:'D-'+Date.now(),title:v.title,detail:v.detail,status:v.status,notes:[],at:new Date().toLocaleString()};data[current].unshift(r);selected=r.id;save();render();notice('New example created.')})}
function sendMessage(){makeModal('Compose a demo message',[{name:'title',label:'Subject',required:true},{name:'detail',label:'Message',multiline:true,required:true}],v=>{data.Messages.unshift({id:'MSG-'+Date.now(),title:v.title,detail:v.detail,status:'Sent',notes:[{at:new Date().toLocaleString(),text:'Message prepared in preview; nothing was transmitted.'}],at:'Just now'});current='Messages';selected='';save();render();notice('Example message saved locally. No message was sent.')})}
function sectionAction(){if(mode==='employer')return employerNewAction();if(mode==='employee'&&current==='Reliable Rides'){makeModal('Request a Reliable Ride (demo)',[
 {name:'title',label:'Trip purpose',options:['To work · Scheduled shift','From work · Scheduled shift','Approved appointment · Support']},
 {name:'detail',label:'Date, shift and pickup details',placeholder:'Example: Dec 7 · 5:15 AM · Site A',required:true}
 ],v=>{data[current].unshift({id:'RIDE-'+Date.now(),title:v.title,detail:v.detail,status:'Requested',notes:[{at:new Date().toLocaleString(),text:'Demo ride request entered; no dispatch or transportation booking.'}],at:'Just now'});save();render();notice('Ride request preview created. No driver has been dispatched.')});return}
 if(mode==='employee'&&current==='Personal Development'){makeModal('Create a development goal (demo)',[
 {name:'title',label:'Area of development',options:['Career direction','Skills and education','Leadership growth','Personal routine and consistency','Other goal']},
 {name:'detail',label:'Goal and next step',placeholder:'Example: Explore a training course',required:true}
 ],v=>{data[current].unshift({id:'GOAL-'+Date.now(),title:v.title,detail:v.detail,status:'Planning',notes:[],at:'Just now'});save();render();notice('Fictional development goal saved for preview.')});return}
 if(mode==='employer'&&current==='Invoices & Billing')host.append(el('div','p-alert','COREPAY BILLING PREVIEW · Invoices originate from approved timesheets and agreed commercial rates. This page shows fictional numbers only; no payment is accepted or initiated.'));if(mode==='employer'&&current==='Discovery & Improvement')host.append(el('div','p-alert','ORGANIZATIONAL INTELLIGENCE · Employer need → discovery → diagnosis → solution design → implementation → measurement and learning. This preview shows how requests, evidence, decisions and outcomes could be tracked.'));if(mode==='employer'&&current==='Workforce Insights')host.append(el('div','p-alert','INSIGHTS PREVIEW · Fictional operational metrics illustrate coverage, retention and trends. No sensitive individual EAP or personal development information is included in employer reporting.'));if(mode==='employee'&&current==='Employee Assistance'){makeModal('Explore support resources (demo)',[
 {name:'title',label:'Support topic',options:['Transportation','Financial education','Education and training','Childcare resources','Well-being and EAP referral','Other community resources']},
 {name:'detail',label:'General request (fictional only)',placeholder:'Example: I would like to learn about available transportation resources',required:true}
 ],v=>{data[current].unshift({id:'SUP-'+Date.now(),title:v.title,detail:v.detail,status:'Requested',notes:[],at:'Just now'});save();render();notice('Demo support request recorded locally; no staff were notified.')});return}
 if(current==='My Specialist'&&mode==='employee'){recruiterComposer();return}if(current==='Messages'){sendMessage();return}if(mode==='employee'&&current==='My Hours'){makeModal('Request a time correction',[{name:'title',label:'Shift / date',placeholder:'Example: Dec 2 · Site A'},{name:'detail',label:'Correction explanation',multiline:true}],v=>{data[current].unshift({id:'COR-'+Date.now(),title:v.title,detail:v.detail,status:'Submitted',notes:[],at:'Just now'});save();render();notice('Correction request preview created locally.')});return}newRecord()}
function recruiterMessages(){
 let rec=data['My Specialist'][0];
 if(!rec){rec={id:'RECR-1',title:'Assigned specialist · Specialist A',detail:'Your assigned support contact · Example thread',status:'Active',notes:[],messages:[],at:'Demonstration record'};data['My Specialist']=[rec];save()}
 if(!Array.isArray(rec.messages))rec.messages=[
  {from:'recruiter',text:'Welcome to Core Connect Empowerment. I am Specialist A, your assigned specialist. You can use this space for questions about your placement, availability, and next steps.',at:'Today · 9:00 AM'},
  {from:'employee',text:'Thank you! Can you confirm the expected start time for the upcoming assignment?',at:'Today · 9:12 AM'},
  {from:'recruiter',text:'The sample assignment begins at 6:00 AM. I will share any confirmed updates in your schedule.',at:'Today · 9:18 AM'}
 ];
 return rec;
}
function recruiterComposer(){
 const rec=recruiterMessages();
 makeModal('Message your specialist',[
  {name:'message',label:'Your message to Specialist A (fictional)',multiline:true,required:true}
 ],v=>{rec.messages.push({from:'employee',text:v.message.slice(0,400),at:new Date().toLocaleString()});rec.status='Awaiting reply';save();render();notice('Demo message added to the conversation. No text was transmitted.')});
}
function renderRecruiterThread(){
 const rec=recruiterMessages();
 const shell=el('section','p-recruiter-shell');
 const banner=el('div','p-recruiter-contact');
 const avatar=el('div','p-recruiter-avatar','ES');
 const profile=el('div');profile.append(el('strong','','Specialist A · Assigned specialist'),el('small','','Core Connect Empowerment · Individual support team · Demo identity'));
 const state=el('span','p-status',rec.status);
 banner.append(avatar,profile,state);shell.append(banner);
 const thread=el('div','p-recruiter-thread');
 thread.setAttribute('aria-label','Fictional message thread with assigned specialist');
 for(const msg of rec.messages){
  const item=el('div','p-chat-row '+(msg.from==='employee'?'outgoing':'incoming'));
  const bubble=el('div','p-chat-bubble');
  bubble.append(el('small','',msg.from==='employee'?'You · Demo worker':'Specialist A · Demo specialist'));
  bubble.append(el('p','',msg.text));
  bubble.append(el('time','',msg.at));
  item.append(bubble);thread.append(item)
 }
 shell.append(thread);
 const compose=el('div','p-recruiter-compose');
 const box=el('textarea','p-input');box.rows=3;box.maxLength=400;box.placeholder='Type a fictional question about a shift, interview or assignment…';box.setAttribute('aria-label','Compose a demo message');
 compose.append(box);
 const actions=el('div','p-tools');
 actions.append(btn('Send demo message',()=>{
  const txt=box.value.trim();if(!txt)return;
  rec.messages.push({from:'employee',text:txt,at:new Date().toLocaleString()});
  rec.status='Awaiting reply';save();render();notice('Message shown in the demo conversation. No SMS was sent.')
 },'p-action primary'));
 actions.append(btn('Simulate specialist response',()=>{
  rec.messages.push({from:'recruiter',text:'Thank you for reaching out. I have noted your question and will confirm the next steps for this demonstration assignment.',at:new Date().toLocaleString()});
  rec.status='Active';save();render();notice('A fictional specialist response was added.')
 }));
 actions.append(btn('Reset conversation',()=>{
  if(!confirm('Reset this fictional recruiter conversation?'))return;
  delete rec.messages;rec.status='Active';recruiterMessages();save();render()
 }));
 compose.append(actions);shell.append(compose);
 shell.append(el('div','p-alert','This is a demonstration conversation, not live SMS or a real specialist inbox. Messages remain in this browser; no text is sent, no specialist is notified, and no personal information should be entered.'));
 host.append(shell);
}
function employerNewAction(){
 const cfg={
  'My JobOrders':{heading:'Submit a staffing request',fields:[{name:'title',label:'Position or role'},{name:'site',label:'Site / location and shift'},{name:'openings',label:'Number of positions',options:['1 opening','2 openings','3 openings','4 openings','5+ openings']}],status:'Submitted'},
  'Service Requests':{heading:'Request Core Connect support',fields:[{name:'title',label:'Service topic',options:['Coverage or replacement','Workforce consultation','Scheduling and operations','HR partnership','Other employer support']},{name:'site',label:'Site / department'},{name:'openings',label:'Describe the operational need',multiline:true}],status:'Submitted'},
  'Discovery & Improvement':{heading:'Start a discovery request',fields:[{name:'title',label:'Operational challenge or opportunity'},{name:'site',label:'Site / business function'},{name:'openings',label:'Observation or desired outcome',multiline:true}],status:'Discovery'},
  'Messages':{heading:'Compose employer message',fields:[{name:'title',label:'Subject'},{name:'site',label:'Assigned team / topic',options:['Core Connect account team','Scheduling coordinator','Empowerment and placement','Billing support']},{name:'openings',label:'Message',multiline:true}],status:'Sent'},
  'Invoices & Billing':{heading:'Request a billing adjustment',fields:[{name:'title',label:'Invoice reference'},{name:'site',label:'Adjustment type',options:['Hours clarification','Billing calculation','Invoice document','Other']},{name:'openings',label:'Reason for review',multiline:true}],status:'Disputed'},
  'Schedules':{heading:'Request a schedule change',fields:[{name:'title',label:'Shift or coverage need'},{name:'site',label:'Site and requested date / time'},{name:'openings',label:'Context',multiline:true}],status:'Draft'},
  'Ride Approvals':{heading:'Review a ride exception',fields:[{name:'title',label:'Ride request reference'},{name:'site',label:'Related shift and site'},{name:'openings',label:'Decision context',multiline:true}],status:'Review'},
  'Workforce Insights':{heading:'Request a workforce analysis',fields:[{name:'title',label:'Analysis subject',options:['Staffing coverage','Retention and continuity','Shift attendance','Hiring and placement pipeline']},{name:'site',label:'Site or business function'},{name:'openings',label:'Questions to examine',multiline:true}],status:'Review'},
  'Documents':{heading:'Request a shared document',fields:[{name:'title',label:'Document type',options:['Agreement or policy','Staffing report','Invoice supporting record','Workforce summary']},{name:'site',label:'Account or site'},{name:'openings',label:'Additional information',multiline:true}],status:'Review'}
 };
 const x=cfg[current]||{heading:'Create employer request',fields:[{name:'title',label:'Request title'},{name:'site',label:'Related site'},{name:'openings',label:'Context',multiline:true}],status:'Review'};
 makeModal(x.heading+' (fictional)',x.fields,v=>{
 const title=v.title||'New request';const detail=[v.site,v.openings].filter(Boolean).join(' · ');
 const rec={id:'EM-'+Date.now(),title,detail,status:x.status,notes:[{at:new Date().toLocaleString(),text:'Created in public demonstration; no staff notified.'}],at:'Just now'};
 data[current].unshift(rec);selected=rec.id;save();render();notice('Example saved locally. No production record or notification was created.');
 })
}
function renderCalendar(parent){const block=el('section','p-calendar');const nav=el('div','p-calbar'),date=new Date(2026,11+monthOffset,1);nav.append(btn('←',()=>{monthOffset--;render()}),el('strong','',date.toLocaleString('en-US',{month:'long',year:'numeric'})),btn('→',()=>{monthOffset++;render()}));block.append(nav);const g=el('div','p-caldays');['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d=>g.append(el('div','p-week',d)));for(let i=0;i<date.getDay();i++)g.append(el('div','p-blank'));const days=new Date(date.getFullYear(),date.getMonth()+1,0).getDate();for(let d=1;d<=days;d++){const day=el('button',chosenDay===d?'p-picked':'');day.type='button';day.append(el('strong','',String(d)));let weekday=new Date(date.getFullYear(),date.getMonth(),d).getDay();day.append(el('small','',weekday===0?'No scheduled shift':mode==='employer'?weekday===6?'Weekend coverage':'Site A · Day':weekday===6?'Off':'6 AM–2:30 PM'));day.onclick=()=>{chosenDay=d;selected='';render();notice('Selected '+date.toLocaleString('en-US',{month:'short'})+' '+d+' (fictional shift preview).')};g.append(day)}block.append(g);parent.append(block)}
function render(){host.replaceChildren();const head=el('div','p-head');const a=el('div');a.append(el('span','eyebrow','CORE CONNECT EMPOWERMENT · '+(mode==='employee'?'EMPLOYEE':'EMPLOYER')+' EXPERIENCE'),el('h2','',mode==='employee'?'Individual workspace':'Employer operations workspace'),el('p','p-muted','Select a section below. Every action shows a fictional example; changes are saved only in this browser.'));head.append(a,el('span','p-tag','Interactive preview · No login'));host.append(head);
const tabs=el('nav','p-tabs');tabs.setAttribute('aria-label','Portal sections');for(const section of sections){let b=el('button','',section[1]);b.type='button';b.setAttribute('aria-selected',String(section[0]===current));b.onclick=()=>{current=section[0];selected='';query='';render()};tabs.append(b)}host.append(tabs);
if(mode==='employee'&&current==='My Specialist'){renderRecruiterThread();host.append(el('p','p-flash',''));host.querySelector('.p-flash').id='p-flash';return}
if(mode==='employee'&&current==='Employee Assistance'){
 const n=el('div','p-alert','CONFIDENTIALITY BY DESIGN · In the production platform, personal support and EAP requests must be permission-restricted, consent-based, and separate from employer performance records. This public preview does not collect confidential information, deliver counseling, or contact an EAP provider.');host.append(n)
}
if(mode==='employee'&&current==='Reliable Rides'){
 const n=el('div','p-alert','RELIABLE RIDES · Requests reference assigned work shifts. The employer approves the ride and contributes one-third of total trip cost; Core Connect Empowerment and the individual contribute one-third each. Scheduling, consent, pickup details and authorization must be verified before dispatch. This demonstration does not book rides.');host.append(n)
}
if(mode==='employee'&&current==='Personal Development'){
 const n=el('div','p-alert','PERSONAL DEVELOPMENT · An individual can explore goals, learning, career direction, and follow-through. Goal details should be visible only to the individual and explicitly authorized support staff in production.');host.append(n)
}
if(mode==='employer'&&current==='Overview'){
 const jump=el('div','p-summary');
 for(const [label,section,desc] of [['Staffing requests','My JobOrders','New roles and candidate needs'],['Schedule coverage','Schedules','Site-based shift planning'],['Approved hours','Hours Review','Review before CorePay'],['Billing','Invoices & Billing','Invoice and payment states'],['Organizational insight','Discovery & Improvement','Understand the root cause'],['Transportation approvals','Ride Approvals','Shift-linked ride exceptions']]){
 const link=el('button','p-quickcard');link.type='button';link.append(el('strong','',label),el('small','',desc));link.onclick=()=>{current=section;selected='';render()};jump.append(link)
 }host.append(jump);
}
const intro=el('div','p-contenthead'),info=el('div');info.append(el('h3','',current),el('p','p-muted',sections.find(x=>x[0]===current)[2]));const actions=el('div','p-tools');actions.append(btn(current==='Messages'?'Compose message':mode==='employer'&&current==='My JobOrders'?'Submit job order':mode==='employer'&&current==='Service Requests'?'Request service':mode==='employer'&&current==='Invoices & Billing'?'Request billing review':mode==='employer'&&current==='Discovery & Improvement'?'Start discovery':mode==='employer'&&current==='Workforce Insights'?'Request analysis':mode==='employee'&&current==='Reliable Rides'?'Request a ride':mode==='employee'&&current==='Personal Development'?'Add development goal':mode==='employee'&&current==='Employee Assistance'?'Explore support':mode==='employee'&&current==='My Hours'?'Request time correction':'+ Create example',sectionAction,'p-action primary'),btn('Reset examples',()=>{if(confirm('Reset this fictional section to its original records?')){data[current]=clone(base[current]);selected='';save();render()} }));intro.append(info,actions);host.append(intro);
if(current==='Overview'||current==='My Overview'){let grid=el('div','p-summary');let metrics=mode==='employee'?[['3','Upcoming demo shifts'],['1','Open support question'],['2','Pay statements']]:[['3','Active JobOrders'],['5','Sample workers'],['2','Pending hour reviews']];for(const m of metrics){let box=el('div');box.append(el('strong','',m[0]),el('small','',m[1]));grid.append(box)}host.append(grid)}
if(current==='My Schedule'||current==='Schedules')renderCalendar(host);
const layout=el('div','p-layout'),left=el('div','p-box'),right=el('div','p-box p-detail');left.append(el('h4','',current+' · example records'));const search=el('input','p-search');search.type='search';search.placeholder='Find fictional records...';search.value=query;search.setAttribute('aria-label','Search example records');left.append(search);const rows=el('div');left.append(rows);
function renderRows(){rows.replaceChildren();const list=data[current].filter(r=>(r.title+' '+r.detail+' '+r.status).toLowerCase().includes(query.toLowerCase()));for(const record of list){const b=el('button','p-record'+(selected===record.id?' selected':'')),txt=el('span');txt.append(el('strong','',record.title),el('small','',record.detail));b.append(txt,el('span','p-status',record.status));b.onclick=()=>{selected=record.id;render()};rows.append(b)}if(!list.length)rows.append(el('p','p-empty','No matching examples. Create one to explore this workflow.'))}
search.oninput=()=>{query=search.value;renderRows()};renderRows();const record=data[current].find(r=>r.id===selected)||data[current][0];if(record){right.append(el('h4','',record.title),el('p','p-muted',record.detail));const dl=el('dl');[['Stage',record.status],['Source','Core Connect demo'],['Recorded',record.at]].forEach(([label,value])=>{dl.append(el('dt','',label),el('dd','',value))});right.append(dl);
const options=presets[current]||['New','In review','Completed'];let statuses=el('div','p-tools');for(const status of options)statuses.append(btn(status,()=>detailAction(record,'Status',status),status===record.status?'p-action primary':'p-action'));right.append(el('p','p-muted','Choose an example status to see the record update:'),statuses);
if(current==='Hours Review'){right.append(el('p','p-muted','An employer approval is recorded only in this fictional preview. No time is sent to payroll.'),btn('Approve example hours',()=>detailAction(record,'Hours reviewed','Approved'),'p-action primary'),btn('Request correction',()=>detailAction(record,'Correction requested','Needs correction')))}
if(mode==='employer'&&current==='Ride Approvals'){right.append(el('p','p-muted','Employer approval confirms the ride and the employer’s one-third cost share only. Core Connect Empowerment and the individual each cover one-third. A decision here does not dispatch a driver, charge anyone or trigger payroll.'),btn('Approve ride · one-third employer share',()=>detailAction(record,'Ride approval preview','Approved'),'p-action primary'),btn('Decline ride exception',()=>detailAction(record,'Ride declined','Declined')))}
if(mode==='employer'&&current==='Invoices & Billing')right.append(el('p','p-muted','Invoice approval is demonstrated only. No actual payment, collection, or accounting entry occurs.'),btn('Approve demo invoice',()=>detailAction(record,'Invoice review','Approved'),'p-action primary'),btn('Dispute calculation',()=>detailAction(record,'Billing discrepancy','Disputed')));
if(mode==='employer'&&current==='My JobOrders')right.append(el('p','p-muted','Review positions, shift requirements and hiring progress. The ATS-Empower recruitment process is simulated here.'));
if(mode==='employer'&&current==='Documents')right.append(el('p','p-muted','Document names are illustrative; there are no real files, e-signatures or downloads in this public preview.'));
if(mode==='employer'&&current==='Workforce Insights')right.append(el('p','p-muted','These are fictional aggregate metrics and example organizational observations, never sensitive employee assistance data.'));
if(current==='Reliable Rides')right.append(el('p','p-muted','Demo lifecycle: request → verified shift → employer ride approval and one-third contribution → Core Connect and individual one-third contributions → dispatch eligibility → completion. No dispatch or charges are performed.'));
if(current==='Personal Development')right.append(el('p','p-muted','Use the stage buttons and activity notes to test how an individual and an authorized specialist might review next steps.'));
if(current==='Employee Assistance')right.append(el('p','p-muted','A request for support is not an employment performance record. Access and consent controls are required before any production use.'));
if(current==='My Pay')right.append(el('p','p-alert','This is a fictional statement preview. No bank details or earned-wage transactions are available.'));
const noteTitle=el('p','p-muted','Add a demo activity note');right.append(noteTitle);const field=el('textarea','p-input');field.rows=2;field.placeholder='Only fictional observations...';right.append(field,btn('Save activity',()=>{if(!field.value.trim())return;record.notes.push({at:new Date().toLocaleString(),text:field.value.trim().slice(0,300)});save();render();notice('Activity saved in browser.')}));const history=el('div','p-history');history.append(el('strong','','Activity history'));if(!record.notes.length)history.append(el('p','','No notes yet. Try a status change or add a note.'));for(const n of record.notes.slice(-5).reverse())history.append(el('p','',n.at+' · '+n.text));right.append(history)
}else right.append(el('p','p-empty','Choose or create a sample record.'));layout.append(left,right);host.append(layout);host.append(el('p','p-flash',''));host.querySelector('.p-flash').id='p-flash';host.append(el('div','p-alert','PUBLIC DEMO · There is no authentication, production database, actual employer/employee access, payroll execution, or real messaging. Do not enter confidential information. Changes remain in this browser.'));
}
render();
for(const link of document.querySelectorAll('a.tile[href*="portal="]')){let u;try{u=new URL(link.href)}catch{continue}const tab=u.searchParams.get('tab');if(!tab)continue;link.href='#cc-portal-interactive';link.addEventListener('click',e=>{e.preventDefault();if(!sections.some(s=>s[0]===tab))return;current=tab;selected='';query='';render();host.scrollIntoView({behavior:'smooth',block:'start'})})}
})();