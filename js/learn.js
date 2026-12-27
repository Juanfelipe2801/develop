import {t} from './i18n.js';import {award,dayKey} from './xp.js';
import {AXES,SKILLS} from '../content/skills.js';import {PACKS} from '../content/index.js';
const L=PACKS.flat(),GAP=[1,3,7,14,30,90],CAP=['body.defense','body.swim','body.aid'];
let cur=null,reviewing=false,picks={},graded=false,note='';
export const reset=()=>{cur=null;reviewing=false;picks={};graded=false;note=''};
export function mastery(s,id){const base=s.tests.at(-1)?.scores[id.split('.')[0]]??0;return Math.min(CAP.includes(id)?Math.max(base,40):100,base+(s.gain[id]||0))}
export const scores=s=>Object.fromEntries(AXES.map(([a])=>{const x=SKILLS.filter(k=>k.axis===a);return[a,Math.round(x.reduce((n,k)=>n+mastery(s,k.id),0)/x.length)]}));
const later=n=>{const d=new Date();d.setDate(d.getDate()+n);return dayKey(d)};
const cards=()=>L.flatMap(l=>l.quiz.map((q,i)=>({...q,id:l.id+'#'+i})));
const due=s=>cards().filter(c=>s.reviews[c.id]?.due<=dayKey());
const b=(act,label,cls='',extra='')=>`<button data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const card=x=>`<section class="card">${x}</section>`;
const opts=(q,act,sel)=>q.options.map((o,n)=>b(`${act}:${n}`,t(...o),sel===n?'main':'',`aria-pressed="${sel===n}"`)).join('');
export function learnView(s){
if(cur){const l=L.find(x=>x.id===cur),ok=l.quiz.every((q,i)=>picks[i]===q.ok);
return `<header>${b('back','‹ '+t('Árbol','Tree'))}<h1>${t(...l.title)}</h1></header>`+card(`<h2>${t('Teoría','Theory')}</h2><p>${t(...l.theory)}</p>`)
+card(`<h2>${t('Práctica','Practice')}</h2>`+l.quiz.map((q,i)=>`<div class="q"><p>${t(...q.q)}</p>${opts(q,'pick:'+i,picks[i])}${graded?`<p class="mute">${picks[i]===q.ok?'✓':'✗'} ${t(...q.why)}</p>`:''}</div>`).join('')+(l.task?`<p class="q">${t(...l.task)}</p>`:'')+b('grade',t('Revisar respuestas','Check answers'),'main')+`<p role="status">${note}</p>`)
+card(`<h2>${t('Vida real','Real life')}</h2><p>${t('Para aplicar lo aprendido, haz esto: ','To apply what you learned, do this: ')}${t(...l.real)}</p>`+(s.done['real:'+l.id]?`<p class="mute">${t('Práctica hecha','Practice done')}</p>`:s.done[l.id]&&ok!==undefined?b('did',t('Lo hice','I did it')+' (+30 XP)'):`<p class="mute">${t('Primero aprueba el quiz.','Pass the quiz first.')}</p>`))
+card(`<h2>${t('Para profundizar','Go further')}</h2><p>${l.resources}</p>`)}
if(reviewing){const c=due(s)[0];return `<header>${b('back','‹ '+t('Árbol','Tree'))}<h1>${t('Repaso','Review')}</h1></header>`+card((c?`<p>${t(...c.q)}</p>${opts(c,'rev')}`:`<p>${t('No hay más tarjetas por hoy.','No more cards today.')}</p>`)+`<p role="status">${note}</p>`)}
return `<header><h1>${t('Aprender','Learn')}</h1><p class="mute">${t('Cada lección aprobada sube el dominio de su habilidad.','Each passed lesson raises that skill.')}</p></header>`
+card(`<div class="row"><h2>${t('Repaso de hoy','Today’s review')}</h2><span class="badge">${due(s).length}</span></div>${due(s).length?b('review',t('Repasar','Review'),'main'):`<p class="mute">${t('Las tarjetas vuelven al día siguiente de aprobar una lección.','Cards return the day after you pass a lesson.')}</p>`}`)
+AXES.map(([a,es,en])=>card(`<details><summary><strong>${t(es,en)}</strong> · ${scores(s)[a]}</summary>${SKILLS.filter(k=>k.axis===a).map(k=>{const v=mastery(s,k.id);return `<div class="q"><div class="row"><span>${t(k.es,k.en)}</span><span class="mute">${v}/100</span></div><div class="bar"><i style="width:${v}%"></i></div>${L.filter(l=>l.skill===k.id).map(l=>b('lesson:'+l.id,(s.done[l.id]?'✓ ':'')+t(...l.title))).join('')}</div>`}).join('')}</details>`)).join('')}
export function learnAct(s,a,x,y){
if(a==='lesson'){reset();cur=x}else if(a==='back')reset();else if(a==='review'){reset();reviewing=true}
else if(a==='pick'){picks[x]=+y;graded=false;note=''}
else if(a==='grade'){const l=L.find(z=>z.id===cur);graded=true;
if(l.quiz.every((q,i)=>picks[i]===q.ok)){note=t('Aprobado.','Passed.');if(award(s,l.id,20)){s.gain[l.skill]=(s.gain[l.skill]||0)+2;l.quiz.forEach((_,i)=>s.reviews[l.id+'#'+i]={step:0,due:later(1)})}}else note=t('Corrige las marcadas con ✗.','Fix the ones marked ✗.')}
else if(a==='did'){const l=L.find(z=>z.id===cur);if(award(s,'real:'+l.id,30))s.gain[l.skill]=(s.gain[l.skill]||0)+4}
else if(a==='rev'){const c=due(s)[0];if(!c)return;const good=+x===c.ok,r=s.reviews[c.id];const step=good?Math.min(r.step+1,5):0;s.reviews[c.id]={step,due:later(GAP[step])};
if(good&&Object.keys(s.done).filter(k=>k.startsWith('r:'+dayKey())).length<10)award(s,`r:${dayKey()}:${c.id}`,2);note=(good?'✓ ':'✗ ')+t(...c.why)}}
