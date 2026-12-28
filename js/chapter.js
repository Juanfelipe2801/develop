import {t} from './i18n.js';import {award} from './xp.js';
const STEPS=[['Me presenté en 60 segundos','I introduced myself in 60 seconds'],['Sostuve 5 minutos de conversación con preguntas','I kept a 5-minute conversation with questions'],['Resumí lo que dijo la otra persona y me lo confirmó','I summarised them and they confirmed']];
let ok={};
const passed=s=>Object.keys(s.done).filter(k=>k.startsWith('p01.')).length;
export function chapterView(s){const n=passed(s);
return `<section class="card"><div class="row"><h2>${t('Capítulo 1: El primer saludo','Chapter 1: The first greeting')}</h2><span class="badge">+150 XP</span></div><p class="mute">${t('La Archivista te deja ante la primera puerta: detrás hay gente que aún no te conoce.','The Archivist leaves you at the first door: behind it are people who do not know you yet.')}</p>`
+(s.done.ch01?`<p>${t('Puerta abierta.','Door opened.')}</p>`:n<12?`<p>${t('Reto final: aprueba 12 lecciones','Final challenge: pass 12 lessons')} (${n}/12)</p><div class="bar"><i style="width:${n/12*100}%"></i></div>`
:STEPS.map((x,i)=>`<button data-act="chk:${i}" aria-pressed="${!!ok[i]}" class="${ok[i]?'main':''}">${t(...x)}</button>`).join('')+`<button data-act="final">${t('Cerrar capítulo','Close chapter')}</button>`)+'</section>'}
export function chapterAct(s,a,x){if(a==='chk')ok[x]=!ok[x];if(a==='final'&&passed(s)>=12&&STEPS.every((_,i)=>ok[i]))award(s,'ch01',150)}
