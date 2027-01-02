import {t} from './i18n.js';import {dayKey} from './xp.js';
// [título, pregunta, días entre preguntas, opciones]
const Q={money:[['Plata','Money'],['¿Cuánta plata tienes hoy en total?','How much money do you have today?'],7,[['Hasta $500.000','Up to $500,000'],['Hasta $1 millón','Up to $1 million'],['Hasta $5 millones','Up to $5 million'],['Hasta $10 millones','Up to $10 million'],['Hasta $50 millones','Up to $50 million']]],
job:[['Trabajo','Work'],['¿Cómo son tus ingresos hoy?','What is your income setup?'],90,[['Desempleado','Unemployed'],['9-5','9-5'],['Side Hustle + 9-5','Side hustle + 9-5'],['Full Hustle','Full hustle']]],
gama:[['Vehículo propio','Own vehicle'],['¿Tienes vehículo propio?','Do you own a vehicle?'],90,[['No tengo vehículo','No vehicle'],['Sí, gama baja','Yes, entry level'],['Sí, gama media','Yes, mid range'],['Sí, gama alta','Yes, high end']]],
car:[['Mi vehículo','My vehicle'],['¿Cuál vehículo tienes actualmente?','Which vehicle do you have now?'],90,[['Cicla','Bicycle'],['Suzuki S-Cross gris','Grey Suzuki S-Cross'],['Suzuki Fronx azul','Blue Suzuki Fronx'],['Mercedes C180 Exclusive','Mercedes C180 Exclusive']]]};
let at=0,openP=false;
if(globalThis.document)document.addEventListener('toggle',e=>{if(e.target.id==='progress')openP=e.target.open},true);
const st=s=>s.status??={};
const src=(k,v)=>`assets/st/${k}-${v}.webp`;
export function setStatus(s,k,v){const x=st(s);if(k==='hide'){x.hide=!x.hide;return}if(!Q[k])return;if(v===''){delete x[k];return}x[k]={v:+v,d:dayKey()};
if(k==='money'){x.hist=(x.hist||[]).filter(h=>h.d!==dayKey());x.hist.push({d:dayKey(),v:+v});x.hist=x.hist.slice(-52)}}
export function skipStatus(s,k){(st(s).skip??={})[k]=dayKey()}
const due=(s,k)=>{const x=st(s);if(x.skip?.[k]===dayKey())return false;return!x[k]||(new Date(dayKey())-new Date(x[k].d))/864e5>=Q[k][2]};
export function dueCard(s){const k=Object.keys(Q).find(k=>due(s,k));if(!k)return'';const q=Q[k];
return `<section class="card"><h2>${t(...q[1])}</h2>${q[3].map((o,i)=>`<button data-act="st:${k}:${i}">${t(...o)}</button>`).join('')}<button class="quiet" data-act="stskip:${k}">${t('Ahora no','Not now')}</button></section>`}
export function carousel(s,av){const x=st(s);const keys=['money','job','gama','car'].filter(k=>!(k==='money'&&x.hide));
const slide=(body,cap)=>`<figure class="slide">${body}<figcaption>${cap}</figcaption></figure>`;
const slides=[slide(av,t('Mi avatar','My avatar')),...keys.map(k=>x[k]?slide(`<img class="pic ${k}" src="${src(k,x[k].v)}" alt="${t(...Q[k][3][x[k].v])}">`,`<strong>${t(...Q[k][0])}</strong> · ${t(...Q[k][3][x[k].v])}`):slide(`<p class="empty">${t('Sin responder. Puedes elegirlo en Ajustes.','Not answered. Choose it in Settings.')}</p>`,`<strong>${t(...Q[k][0])}</strong>`))];
if(at>=slides.length)at=0;
return `<div class="carousel"><div class="track">${slides.join('')}</div><div class="arrows"><button data-act="slide:-1" aria-label="${t('Anterior','Previous')}">‹</button><span class="mute">${t('Desliza','Swipe')} · ${slides.length}</span><button data-act="slide:1" aria-label="${t('Siguiente','Next')}">›</button></div></div>`}
export function slide(n){const e=document.querySelector('.track');e?.scrollBy?.({left:n*e.clientWidth,behavior:'smooth'})}
// Conserva la posición del carrusel entre redibujos.
if(globalThis.document)document.addEventListener('scroll',e=>{if(e.target.className==='track')at=Math.round(e.target.scrollLeft/e.target.clientWidth)},true);
export function restore(){const e=document.querySelector('.track');if(e?.clientWidth)e.scrollLeft=at*e.clientWidth}
export function statusSettings(s){const x=st(s),h=x.hist||[];
return `<details class="card" id="progress" ${openP?'open':''}><summary><h2>${t('Mi progreso','My progress')}</h2></summary><div class="stack">${Object.entries(Q).map(([k,q])=>`<label for="st-${k}">${t(...q[0])}</label><select id="st-${k}" data-st="${k}"><option value="">${t('Sin responder','Not answered')}</option>${q[3].map((o,i)=>`<option value="${i}" ${x[k]?.v===i?'selected':''}>${t(...o)}</option>`).join('')}</select>`).join('')}<button data-act="st:hide" aria-pressed="${!!x.hide}">${x.hide?t('Mostrar imagen de plata','Show money image'):t('Ocultar imagen de plata','Hide money image')}</button>
${h.length?`<p class="mute">${t('Historial de plata (rango por registro)','Money history (range per entry)')}</p><div class="hist">${h.slice(-12).map(e=>`<i style="height:${(e.v+1)*20}%" title="${e.d}: ${t(...Q.money[3][e.v])}"></i>`).join('')}</div>`:''}</div></details>`}
