(()=>{
'use strict';
const PAGE=document.body.dataset.ccPortal|| (location.pathname.includes('/employee/')?'individual':location.pathname.includes('/employer/')?'employer':location.pathname.includes('/master/')?'master':location.pathname.includes('/recruiter/')?'recruiter':'atelier');
const KEY='cc-appearance-v2-'+PAGE;
const PRESETS=[
 {id:'standard',name:'Core Connect',base:'#233a46',accent:'#d4ae8e',secondary:'#83a9b6',mode:'dark',depth:48},
 {id:'ocean',name:'Ocean',base:'#1d3e57',accent:'#80c7d4',secondary:'#5c9ec1',mode:'dark',depth:55},
 {id:'copper',name:'Copper',base:'#49392f',accent:'#d4a17c',secondary:'#a4a4b0',mode:'dark',depth:50},
 {id:'sage',name:'Sage',base:'#2f4540',accent:'#b6c4a0',secondary:'#7eaaa0',mode:'dark',depth:42},
 {id:'plum',name:'Plum',base:'#40334d',accent:'#d4a0c6',secondary:'#a5a2ce',mode:'dark',depth:50},
 {id:'daylight',name:'Daylight',base:'#e8eef1',accent:'#527c91',secondary:'#b77e5f',mode:'light',depth:34}
];
const byId=id=>PRESETS.find(x=>x.id===id);
function hex(s){return /^#[0-9a-fA-F]{6}$/.test(String(s))?s.toLowerCase():null}
function rgb(c){const x=hex(c)||'#233a46';return [1,3,5].map(i=>parseInt(x.slice(i,i+2),16))}
function mix(a,b,ratio){const aa=rgb(a),bb=rgb(b),f=Math.min(1,Math.max(0,ratio));return '#'+aa.map((v,i)=>Math.round(v*(1-f)+bb[i]*f).toString(16).padStart(2,'0')).join('')}
function luminance(c){return rgb(c).map(n=>{let x=n/255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)}).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0)}
function textFor(c){return (luminance(c)>.23)?'#142a33':'#f3f8f8'}
function safe(v){
 const base=hex(v?.base)||'#233a46',accent=hex(v?.accent)||'#d4ae8e',secondary=hex(v?.secondary)||'#83a9b6';
 return {id:String(v?.id||'custom'),base,accent,secondary,card:hex(v?.card)||null,mode:v?.mode==='light'?'light':'dark',depth:Math.max(10,Math.min(95,Number(v?.depth)||48))}
}
let current=null,selected='standard';
try{const stored=JSON.parse(localStorage.getItem(KEY)||'null');if(stored&&stored.id){selected=stored.id;current=safe(stored)}}catch(e){}
function store(){try{if(!current)localStorage.removeItem(KEY);else localStorage.setItem(KEY,JSON.stringify({...current,id:selected}))}catch(e){}}
function palette(s){const p=safe(s),dark=p.mode==='dark',depth=p.depth/100;
 // The selected base stays recognisable while lightness, saturation and shade spacing vary.
 const bg=dark?mix(p.base,'#08131b',.30+depth*.34):mix(p.base,'#ffffff',.54+depth*.26);
 const surface=dark?mix(p.base,'#ffffff',.038+depth*.12):mix(p.base,'#ffffff',.79+depth*.15);
 const surface2=dark?mix(surface,'#ffffff',.052+depth*.07):mix(p.base,'#ffffff',.60+depth*.19);
 const sidebar=dark?mix(bg,p.secondary,.065+depth*.07):mix(p.base,p.secondary,.14+depth*.12);
 const highlight=dark?mix(surface,p.secondary,.14+depth*.18):mix(surface,p.secondary,.09+depth*.13);
 const text=dark?'#eff6f5':'#172e39',muted=dark?mix('#a2b6be',text,.30):'#516873';
 const border=dark?mix(surface,p.secondary,.32+depth*.14):mix(p.base,p.secondary,.24);
 const light=dark?'#e9f4f4':'#192f39';
 return {bg,surface,card:p.card||surface,surface2,sidebar,highlight,topbar:mix(surface,bg,.22),text,muted,border,accent:p.accent,secondary:p.secondary,accentText:textFor(p.accent),mode:p.mode}
}
function apply(){
 const body=document.body;
 if(!current){body.classList.remove('cc-user-theme');for(const k of ['--bg','--surface','--surface2','--ink','--text','--muted','--line','--nav','--nav2','--blue','--copper','--copper-soft','--blue-soft','--sidebar','--card','--border','--cc-user-bg','--cc-user-surface','--cc-user-card','--cc-user-highlight','--cc-user-topbar','--cc-user-sidebar','--cc-user-text','--cc-user-muted','--cc-user-border','--cc-user-accent','--cc-user-secondary','--cc-user-accent-text'])body.style.removeProperty(k);return}
 const p=palette(current);
 body.classList.add('cc-user-theme');
 const vars={
 '--cc-user-bg':p.bg,'--cc-user-surface':p.surface,'--cc-user-card':p.card,'--cc-user-highlight':p.highlight,'--cc-user-topbar':p.topbar,'--cc-user-sidebar':p.sidebar,'--cc-user-text':p.text,'--cc-user-muted':p.muted,'--cc-user-border':p.border,'--cc-user-accent':p.accent,'--cc-user-secondary':p.secondary,'--cc-user-accent-text':p.accentText,
 '--bg':p.bg,'--surface':p.surface,'--surface2':p.surface2,'--ink':p.text,'--text':p.text,'--muted':p.muted,'--line':p.border,'--border':p.border,'--nav':p.sidebar,'--nav2':p.highlight,'--sidebar':p.sidebar,'--card':p.surface,'--blue':p.secondary,'--copper':p.accent,'--blue-soft':p.highlight,'--copper-soft':p.highlight
 };
 for(const [k,v] of Object.entries(vars))body.style.setProperty(k,v);
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=p.bg;
}
const cssLink=()=>{};
const trigger=document.createElement('button');trigger.id='cc-appearance-fab';trigger.type='button';trigger.setAttribute('aria-label','Personalize color theme and shades');trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');trigger.textContent='◐  Personalize colors';
const panel=document.createElement('section');panel.id='cc-appearance-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-label','Personalize Core Connect theme');panel.hidden=true;
panel.innerHTML='<div class="cc-theme-top"><div><h2>Personalize appearance</h2><p>Start with Core Connect’s colors or make the workspace your own. Preview every change immediately.</p></div><button type="button" class="cc-theme-close" id="cc-theme-close" aria-label="Close appearance settings">×</button></div>'+
'<strong style="font-size:11px">Curated palettes</strong><div class="cc-theme-presets" id="cc-theme-presets"></div>'+
'<div class="cc-theme-row"><label for="cc-hex-base">Base color<small>Background and surfaces</small></label><div class="cc-theme-picker"><button type="button" class="cc-color-swatch" data-open-color="base" aria-label="Choose base color" aria-expanded="false"></button><input type="text" id="cc-hex-base" class="cc-hex-input" maxlength="7" value="#233a46" aria-label="Base color HEX code"></div></div><div class="cc-color-editor" id="cc-color-editor-base" hidden></div>'+
'<div class="cc-theme-row"><label for="cc-hex-accent">Accent color<small>Buttons and highlights</small></label><div class="cc-theme-picker"><button type="button" class="cc-color-swatch" data-open-color="accent" aria-label="Choose accent color" aria-expanded="false"></button><input type="text" id="cc-hex-accent" class="cc-hex-input" maxlength="7" value="#d4ae8e" aria-label="Accent color HEX code"></div></div><div class="cc-color-editor" id="cc-color-editor-accent" hidden></div>'+
'<div class="cc-theme-row"><label for="cc-hex-secondary">Secondary color<small>Supporting shades</small></label><div class="cc-theme-picker"><button type="button" class="cc-color-swatch" data-open-color="secondary" aria-label="Choose secondary color" aria-expanded="false"></button><input type="text" id="cc-hex-secondary" class="cc-hex-input" maxlength="7" value="#83a9b6" aria-label="Secondary color HEX code"></div></div><div class="cc-color-editor" id="cc-color-editor-secondary" hidden></div>'+
'<div class="cc-theme-row"><label for="cc-hex-card">Dashboard card color<small>Change the green-blue KPI panels separately</small></label><div class="cc-theme-picker"><button type="button" class="cc-color-swatch" data-open-color="card" aria-label="Choose dashboard card color" aria-expanded="false"></button><input type="text" id="cc-hex-card" class="cc-hex-input" maxlength="7" aria-label="Dashboard card color HEX code"></div></div><div class="cc-color-editor" id="cc-color-editor-card" hidden></div>'+ 
'<div class="cc-theme-row"><label for="cc-color-depth">Shade intensity <small id="cc-depth-readout">48%</small></label><input type="range" id="cc-color-depth" min="10" max="95" value="48"></div>'+
'<div class="cc-theme-row"><label for="cc-color-mode">Appearance<small>Light or dark surfaces</small></label><select id="cc-color-mode"><option value="dark">Dark</option><option value="light">Light</option></select></div>'+
'<div class="cc-theme-preview"><span aria-hidden="true"></span><div><strong>Live color preview</strong><small>Changes apply across the current portal</small></div></div>'+
'<div class="cc-theme-actions"><button id="cc-theme-save" type="button">Save my theme</button><button id="cc-theme-reset" type="button">Restore standard</button></div><p style="font-size:10px;margin-bottom:0">Saved in this browser for this portal. Does not affect other users or live accounts.</p>';
document.body.append(trigger,panel);
const presetsNode=panel.querySelector('#cc-theme-presets');
for(const p of PRESETS){const b=document.createElement('button');b.type='button';b.dataset.preset=p.id;b.setAttribute('aria-pressed','false');const sw=document.createElement('span');sw.className='cc-theme-swatches';for(const color of [p.base,p.secondary,p.accent]){const chunk=document.createElement('span');chunk.style.backgroundColor=color;sw.append(chunk)}const label=document.createElement('span');label.textContent=p.name;b.append(sw,label);presetsNode.append(b)}
const get=id=>panel.querySelector('#'+id);
function colorToHsl(color){const [rr,gg,bb]=rgb(color).map(n=>n/255),max=Math.max(rr,gg,bb),min=Math.min(rr,gg,bb),delta=max-min;let hue=0,saturation=0,lightness=(max+min)/2;if(delta){saturation=delta/(1-Math.abs(2*lightness-1));switch(max){case rr:hue=((gg-bb)/delta)%6;break;case gg:hue=(bb-rr)/delta+2;break;default:hue=(rr-gg)/delta+4}hue=((hue*60)+360)%360}return [Math.round(hue),Math.round(saturation*100),Math.round(lightness*100)]}
function hslToHex(h,s,l){h=Number(h)/360;s=Number(s)/100;l=Number(l)/100;const hue=(n)=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return '#'+[hue(0),hue(8),hue(4)].map(n=>n.toString(16).padStart(2,'0')).join('')}
const CHANNELS=['base','accent','secondary','card'];
function renderColorEditors(){for(const channel of CHANNELS){const box=get('cc-color-editor-'+channel);box.innerHTML='<div class="cc-color-editor-head"><strong>Choose '+channel+' color</strong><span class="cc-color-readout" data-readout="'+channel+'"></span></div><label class="cc-color-slider"><span>Hue</span><input type="range" min="0" max="360" step="1" data-color-channel="'+channel+'" data-color-axis="h" aria-label="'+channel+' hue"></label><label class="cc-color-slider"><span>Saturation</span><input type="range" min="0" max="100" step="1" data-color-channel="'+channel+'" data-color-axis="s" aria-label="'+channel+' saturation"></label><label class="cc-color-slider"><span>Lightness</span><input type="range" min="0" max="100" step="1" data-color-channel="'+channel+'" data-color-axis="l" aria-label="'+channel+' lightness"></label><div class="cc-color-shade-options" data-shades="'+channel+'"></div>';}}
renderColorEditors();
function updateInputs(){const x=safe(current||byId('standard'));for(const channel of CHANNELS){const color=x[channel]||palette(x).card;get('cc-hex-'+channel).value=color;const sw=panel.querySelector('[data-open-color="'+channel+'"]');sw.style.backgroundColor=color;sw.style.borderColor=palette(x).border;const hsl=colorToHsl(color);const editor=get('cc-color-editor-'+channel);for(const [i,axis] of ['h','s','l'].entries()){editor.querySelector('[data-color-axis="'+axis+'"]').value=hsl[i]}editor.querySelector('[data-readout]').textContent=color.toUpperCase();const options=editor.querySelector('[data-shades]');options.replaceChildren();for(const n of [-.4,-.25,-.12,0,.12,.25,.4]){const btn=document.createElement('button');btn.type='button';btn.className='cc-shade-choice';btn.setAttribute('aria-label','Select '+channel+' shade');btn.dataset.shadeChannel=channel;btn.dataset.shadeValue=(n<0?mix(color,'#000000',-n):mix(color,'#ffffff',n));btn.style.backgroundColor=btn.dataset.shadeValue;options.append(btn)}}get('cc-color-depth').value=x.depth;get('cc-color-mode').value=x.mode;get('cc-depth-readout').textContent=x.depth+'%';for(const b of presetsNode.querySelectorAll('[data-preset]'))b.setAttribute('aria-pressed',String(selected===b.dataset.preset))}
function set(next,id){current=safe(next);selected=id||'custom';apply();updateInputs();store()}
for(const b of presetsNode.querySelectorAll('[data-preset]'))b.addEventListener('click',()=>set(byId(b.dataset.preset),b.dataset.preset));
for(const channel of CHANNELS){const hexInput=get('cc-hex-'+channel);hexInput.addEventListener('input',()=>{let value=hexInput.value.trim();if(/^[0-9a-fA-F]{6}$/.test(value))value='#'+value;const valid=hex(value);hexInput.setAttribute('aria-invalid',String(!valid));if(valid){set({...current||safe(byId('standard')),[channel]:valid},'custom')}});hexInput.addEventListener('change',()=>{if(!hex(hexInput.value))updateInputs()})}
panel.addEventListener('click',e=>{const button=e.target.closest('[data-open-color]');if(button){const channel=button.dataset.openColor;const editor=get('cc-color-editor-'+channel);const opening=editor.hidden;for(const c of CHANNELS){get('cc-color-editor-'+c).hidden=true;panel.querySelector('[data-open-color="'+c+'"]').setAttribute('aria-expanded','false')}editor.hidden=!opening;button.setAttribute('aria-expanded',String(opening));return}const shade=e.target.closest('[data-shade-channel]');if(shade)set({...current||safe(byId('standard')),[shade.dataset.shadeChannel]:shade.dataset.shadeValue},'custom')});
panel.addEventListener('input',e=>{const range=e.target.closest('[data-color-channel][data-color-axis]');if(range){const channel=range.dataset.colorChannel,editor=get('cc-color-editor-'+channel);const [h,s,l]=['h','s','l'].map(a=>Number(editor.querySelector('[data-color-axis="'+a+'"]').value));set({...current||safe(byId('standard')),[channel]:hslToHex(h,s,l)},'custom');return}
if(e.target.id==='cc-color-depth'||e.target.id==='cc-color-mode'){set({...current||safe(byId('standard')),depth:Number(get('cc-color-depth').value),mode:get('cc-color-mode').value},'custom')}});

get('cc-theme-reset').addEventListener('click',()=>{current=null;selected='standard';apply();store();updateInputs()});
get('cc-theme-save').addEventListener('click',()=>{store();panel.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.focus()});
function toggle(open){panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open){updateInputs();get('cc-color-base').focus()}else trigger.focus()}
trigger.addEventListener('click',()=>toggle(panel.hidden));
get('cc-theme-close').addEventListener('click',()=>toggle(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!trigger.contains(e.target)){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}});
apply();updateInputs();
})();