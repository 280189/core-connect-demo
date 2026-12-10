/* Core Connect Empowerment · browser-only document demonstration.
   ATTACHMENTS REMAIN IN MEMORY. Nothing is sent to an API or saved on a server.
   Never use this public site for confidential, resident, payroll, identity or EAP records. */
(()=>{
"use strict";
if(typeof document==="undefined"||!document.body||document.getElementById("cc-doc-trigger"))return;
const fromPath=location.pathname;
const portal=document.body.dataset.ccPortal||
 (fromPath.includes("/employee/")?"individual":fromPath.includes("/employer/")?"employer":
  fromPath.includes("/recruiter/")?"recruiter":fromPath.includes("/master/")?"master":
  fromPath.includes("/investor/")?"investor":"atelier");
const scopes={
 individual:["Employment","Qualifications & Training","My Documents","Timekeeping Example","Transportation Example","Development Goals"],
 employer:["Staffing & JobOrders","Scheduling & Coverage","Timesheets","Invoices & Billing","Policies & Contracts","Training Compliance"],
 recruiter:["Candidate Documents","Resume Example","Training & Certifications","Screening Evidence","Interview Materials","Transport Coordination"],
 master:["Architecture & Specifications","Measurement Evidence","Quality & Audit","Operating Policy","Technical Documentation","Reports"],
 investor:["Monthly Reporting","Financial Evidence","Investment Documents","Board Materials","Reporting Notes"],
 atelier:["Discovery","Organizational Assessment","Solution Design","Operations","Measurement","Other"]
};
const options=scopes[portal]||scopes.atelier;
const maxFile=8*1024*1024,maxFiles=15,totalCap=32*1024*1024;
const extensions=["pdf","png","jpg","jpeg","webp","txt","csv","docx","xlsx"];
const mime={
 pdf:["application/pdf"],png:["image/png"],jpg:["image/jpeg"],jpeg:["image/jpeg"],webp:["image/webp"],
 txt:["text/plain"],csv:["text/csv","application/vnd.ms-excel"],
 docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
 xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"]
};
let entries=[],selected=null,open=false,pending=[],preview=null;
const t=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const makeId=()=>Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8);
const bytes=n=>n>=1024*1024?(n/1024/1024).toFixed(2)+" MB":(n/1024).toFixed(1)+" KB";
const roleName={individual:"Individual",employer:"Employer",recruiter:"Recruitment Specialist",master:"Master Architect",investor:"Investor",atelier:"Main Atelier"}[portal]||"Workspace";
const trigger=document.createElement("button");trigger.id="cc-doc-trigger";trigger.type="button";trigger.textContent="▤  My Documents";trigger.setAttribute("aria-haspopup","dialog");trigger.setAttribute("aria-expanded","false");
const modal=document.createElement("div");modal.id="cc-doc-center";modal.hidden=true;modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-label","Document Center");
document.body.append(trigger,modal);
function goodFile(file){
 if(!(file instanceof File))return"Unsupported attachment";
 const name=file.name.split(/[\\/]/).pop()||"";
 const ext=name.split(".").pop()?.toLowerCase();
 if(!ext||!extensions.includes(ext))return"File type not supported. Choose PDF, image, TXT, CSV, DOCX or XLSX.";
 if(file.size>maxFile)return"Maximum 8 MB per file.";
 if(file.size<=0)return"Empty files are not supported.";
 if(file.name.length>140)return"File name is too long.";
 const type=(file.type||"").toLowerCase();
 if(type&&!(mime[ext]||[]).includes(type) && !(ext==="csv"&&type==="text/plain"))return"File extension does not match reported file type.";
 return null;
}
function notice(text){const el=modal.querySelector("#cc-doc-msg");if(el)el.textContent=text}
function pickerFiles(files){
 const arr=Array.from(files||[]);
 const valid=[];
 for(const f of arr){const err=goodFile(f);if(err){notice(err);continue}if(entries.length+pending.length+valid.length>=maxFiles){notice("This demonstration allows 15 attachments at once.");break}
 const total=entries.reduce((n,x)=>n+x.file.size,0)+pending.reduce((n,x)=>n+x.size,0)+valid.reduce((n,x)=>n+x.size,0)+f.size;
 if(total>totalCap){notice("32 MB total memory limit reached.");break}
 valid.push(f)}
 const previousCategory=modal.querySelector('#cc-doc-form [name="category"]')?.value;
 const previousDescription=modal.querySelector('#cc-doc-form [name="description"]')?.value;
 pending.push(...valid);draw();
 const categoryField=modal.querySelector('#cc-doc-form [name="category"]');
 if(categoryField&&options.includes(previousCategory))categoryField.value=previousCategory;
 const descriptionField=modal.querySelector('#cc-doc-form [name="description"]');
 if(descriptionField&&typeof previousDescription==="string")descriptionField.value=previousDescription;
 if(arr.length&&!valid.length)notice("No attachments added. Only supported example files are accepted.");
}
function clearPreview(){if(preview){URL.revokeObjectURL(preview);preview=null}}
function clearFile(id){const i=entries.findIndex(x=>x.id===id);if(i<0)return;entries.splice(i,1);if(selected===id){selected=null;clearPreview()}draw()}
function formatDate(value){return new Date(value).toLocaleString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}
function list(){
 return entries.length?entries.map(x=>'<div class="cc-doc-item"><div><strong>'+t(x.file.name)+'</strong><small>'+t(x.category)+' · '+bytes(x.file.size)+' · Added '+formatDate(x.created)+' · '+t(x.description||"No note")+'</small></div><div class="cc-doc-actions"><button type="button" class="cc-doc-button" data-file-action="view" data-id="'+x.id+'">Preview</button><button type="button" class="cc-doc-button" data-file-action="save" data-id="'+x.id+'">Download</button><button type="button" class="cc-doc-button" data-file-action="remove" data-id="'+x.id+'">Remove</button></div></div>').join(''):
 '<p class="cc-doc-muted">No example files added. Uploads are local to this page session and disappear when it reloads.</p>';
}
function draw(){
 const current=entries.reduce((n,x)=>n+x.file.size,0);
 modal.innerHTML='<section class="cc-doc-panel"><div class="cc-doc-head"><div><span class="cc-doc-eyebrow">CORE CONNECT EMPOWERMENT · '+t(roleName.toUpperCase())+'</span><h2>Document Center</h2><p class="cc-doc-muted">Upload, categorize, preview, download, and remove example documents. File content stays in this browser tab only.</p></div><button type="button" class="cc-doc-button" id="cc-doc-close">Close ✕</button></div>'+
 '<div class="cc-doc-warning"><strong>Public prototype — no protected storage.</strong> Do not upload actual employee files, resident records, medical details, financial statements, identity documents, resumes, EAP records, or confidential employer information. Files are not transmitted or shared between portals, accounts, devices or browsers.</div>'+
 '<form id="cc-doc-form" class="cc-doc-form">'+
 '<div class="cc-doc-drop" tabindex="0" role="button" id="cc-doc-drop"><strong>Choose or drop demonstration files</strong><small>PDF, PNG, JPG, WEBP, TXT, CSV, DOCX, XLSX · Maximum 8 MB each · 15 files / 32 MB total</small><input type="file" id="cc-doc-input" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.csv,.docx,.xlsx" aria-label="Choose example documents" style="margin-top:10px"></div>'+
 '<label>Document category<select name="category" required>'+options.map(s=>'<option>'+t(s)+'</option>').join('')+'</select></label>'+
 '<label>Description / reference (fictional only)<input maxlength="110" name="description" placeholder="e.g. Example training checklist"></label>'+
 '<div class="cc-doc-wide"><small class="cc-doc-muted">Queued: '+pending.map(x=>t(x.name)).join(", ")+(pending.length?" · "+pending.length+" selected":" No files selected")+'</small></div>'+
 '<div class="cc-doc-wide"><button type="submit" class="cc-doc-button primary" '+(pending.length?"":"disabled")+' >Add '+pending.length+' example file(s)</button> <button type="button" class="cc-doc-button" id="cc-doc-clear-queue" '+(pending.length?"":"disabled")+'>Clear selection</button></div></form>'+
 '<div class="cc-doc-msg" id="cc-doc-msg" role="status" aria-live="polite"></div>'+
 '<h3 style="font:600 18px Constantia,Georgia,serif;margin:20px 0 7px">Documents added ('+entries.length+'/'+maxFiles+')</h3>'+
 '<p class="cc-doc-muted">Memory used: '+bytes(current)+' / '+bytes(totalCap)+'</p><div class="cc-doc-table">'+list()+'</div></section>';
}
function show(){open=true;trigger.setAttribute("aria-expanded","true");modal.hidden=false;draw();modal.querySelector("#cc-doc-close")?.focus()}
function hide(){open=false;modal.hidden=true;trigger.setAttribute("aria-expanded","false");clearPreview();trigger.focus()}
function download(entry){
 const url=URL.createObjectURL(entry.file);
 const a=document.createElement("a");a.href=url;a.download=entry.file.name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1500);
}
async function inspect(entry){
 clearPreview();
 const ext=entry.file.name.split(".").pop().toLowerCase(),panel=modal.querySelector(".cc-doc-panel");
 if(!panel)return;
 panel.innerHTML='<div class="cc-doc-head"><div><span class="cc-doc-eyebrow">LOCAL EXAMPLE PREVIEW</span><h2>'+t(entry.file.name)+'</h2><p class="cc-doc-muted">'+t(entry.category)+' · '+bytes(entry.file.size)+'</p></div><button type="button" class="cc-doc-button" id="cc-doc-back">Back to documents</button></div><div id="cc-doc-preview-host"></div><p class="cc-doc-warning">This preview is browser-local. No file is uploaded to a Core Connect server.</p>';
 const host=panel.querySelector("#cc-doc-preview-host");
 if(["png","jpg","jpeg","webp"].includes(ext)){
  preview=URL.createObjectURL(entry.file);const img=document.createElement("img");img.className="cc-doc-img";img.alt="Selected example attachment";img.src=preview;host.append(img);
 }else if(ext==="pdf"){
  preview=URL.createObjectURL(entry.file);const frame=document.createElement("iframe");frame.className="cc-doc-preview";frame.title="Local example PDF preview";frame.src=preview;frame.setAttribute("sandbox","");host.append(frame);
 }else if(ext==="txt"||ext==="csv"){
  const pre=document.createElement("pre");pre.style.cssText="white-space:pre-wrap;overflow:auto;max-height:400px;background:#142a34;padding:14px;border-radius:8px;color:#edf4f3;font-size:11px";
  pre.textContent=(await entry.file.text()).slice(0,50000);host.append(pre);
 }else{const p=document.createElement("p");p.className="cc-doc-muted";p.textContent="This format can be downloaded, but this preview does not render Office file contents.";host.append(p)}
 const save=document.createElement("button");save.className="cc-doc-button";save.type="button";save.dataset.fileAction="save";save.dataset.id=entry.id;save.textContent="Download example";host.append(save);
}
trigger.addEventListener("click",show);
modal.addEventListener("click",e=>{
 if(e.target===modal){hide();return}
 if(e.target.closest("#cc-doc-close")){hide();return}
 if(e.target.closest("#cc-doc-back")){clearPreview();draw();return}
 if(e.target.closest("#cc-doc-clear-queue")){pending=[];draw();return}
 const b=e.target.closest("[data-file-action]");if(!b)return;
 const entry=entries.find(x=>x.id===b.dataset.id);if(!entry)return;
 if(b.dataset.fileAction==="remove")clearFile(entry.id);
 else if(b.dataset.fileAction==="save")download(entry);
 else if(b.dataset.fileAction==="view"){selected=entry.id;inspect(entry)}
});
modal.addEventListener("change",e=>{if(e.target.id==="cc-doc-input")pickerFiles(e.target.files)});
modal.addEventListener("submit",e=>{
 if(e.target.id!=="cc-doc-form")return;e.preventDefault();
 const category=e.target.elements.category.value,description=e.target.elements.description.value.trim();
 if(!options.includes(category)||!pending.length){notice("Select an allowed document category and example file.");return}
 for(const f of pending)entries.unshift({id:makeId(),file:f,category,description,created:new Date().toISOString()});
 pending=[];draw();notice("Example documents added only to this browser tab. They were not uploaded to a server.");
});
modal.addEventListener("dragover",e=>{if(e.target.closest("#cc-doc-drop")){e.preventDefault();e.target.closest("#cc-doc-drop").classList.add("drag")}});
modal.addEventListener("dragleave",e=>{e.target.closest("#cc-doc-drop")?.classList.remove("drag")});
modal.addEventListener("drop",e=>{if(e.target.closest("#cc-doc-drop")){e.preventDefault();pickerFiles(e.dataTransfer.files)}});
modal.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.id==="cc-doc-drop"){e.preventDefault();modal.querySelector("#cc-doc-input")?.click()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open)hide()});
window.CCDocumentCenter={open:show,portal,documentCount:()=>entries.length};
})();