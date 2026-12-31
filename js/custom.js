import {t} from './i18n.js';import {award,dayKey} from './xp.js';
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const b=(act,label,cls='',extra='')=>`<button data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const today=s=>Object.keys(s.done).filter(k=>k.startsWith('c:'+dayKey())).length;
export function customView(s){const{skills,missions}=s.custom;
return `<section class="card"><h2>${t('Mis habilidades','My skills')}</h2><p class="mute">${t('No cuentan en el radar. Suben 5 puntos por misión propia.','Not on the radar. +5 per custom mission.')}</p>`
+skills.map(k=>`<div class="row"><span>${esc(k.name)}</span><span class="mute">${k.v}/100</span></div><div class="bar"><i style="width:${+k.v}%"></i></div>`).join('')
+`<input id="sname" maxlength="40" aria-label="${t('Nueva habilidad','New skill')}" placeholder="${t('Nueva habilidad','New skill')}">${b('cskill',t('Crear habilidad','Create skill'))}</section>`
+`<section class="card"><h2>${t('Mis misiones','My missions')}</h2><p class="mute">+20 XP, ${t('máximo 3 al día','up to 3 a day')}.</p>`
+missions.map((m,i)=>`<div class="q"><p>${esc(m.text)}</p><div class="row">${s.done[`c:${dayKey()}:${m.id}`]?`<span class="badge">${t('Hecha hoy','Done today')}</span>`:b('cdone:'+i,t('Hecha','Done'),'main')}${b('cdel:'+i,t('Quitar','Remove'))}</div></div>`).join('')
+`<input id="mtext" maxlength="140" aria-label="${t('Nueva misión','New mission')}" placeholder="${t('Nueva misión','New mission')}"><select id="mskill" aria-label="${t('Habilidad','Skill')}"><option value="">${t('Sin habilidad','No skill')}</option>${skills.map((k,i)=>`<option value="${i}">${esc(k.name)}</option>`).join('')}</select>${b('cmis',t('Crear misión','Create mission'))}</section>`}
export function customAct(s,a,x){const v=id=>document.querySelector(id).value.trim(),{skills,missions}=s.custom;
if(a==='cskill'&&v('#sname'))skills.push({name:v('#sname'),v:0});
if(a==='cmis'&&v('#mtext'))missions.push({id:Date.now(),text:v('#mtext'),skill:v('#mskill')});
if(a==='cdel')missions.splice(+x,1);
if(a==='cdone'){const m=missions[x];if(m&&today(s)<3&&award(s,`c:${dayKey()}:${m.id}`,20)){const k=skills[m.skill];if(m.skill!==''&&k)k.v=Math.min(100,k.v+5)}}}
