import {t} from './i18n.js';import {award,dayKey} from './xp.js';
import {AXES,SKILLS} from '../content/skills.js';import {PACKS} from '../content/index.js';
import {playerView,playerAct,playerReset} from './player.js';import {mapView,unlocked} from './map.js';
import {listen,habit} from '../content/pack-01/rich-2.js';
import {facts,praise} from '../content/pack-01/rich-3.js';
import {posture,ask} from '../content/pack-01/rich-4.js';
import {invest,sayNo} from '../content/pack-01/rich-5.js';
import {pressure,reading} from '../content/pack-01/rich-6.js';
import {strength,speak} from '../content/pack-01/rich-7.js';
import {time,reject} from '../content/pack-01/rich-8.js';
import {decide,conflict,aid} from '../content/pack-01/rich-9.js';
import {money} from '../content/pack-01/rich-money.js';
const RICH={'p01.life.l01':money,'p01.com.l01':listen,'p01.char.l01':habit,'p01.mind.l01':facts,'p01.people.l01':praise,'p01.body.l01':posture,'p01.com.l03':ask,'p01.life.l02':invest,'p01.char.l03':sayNo,'p01.mind.l02':pressure,'p01.people.l03':reading,'p01.body.l02':strength,'p01.com.l02':speak,'p01.life.l03':time,'p01.char.l02':reject,'p01.mind.l03':decide,'p01.people.l02':conflict,'p01.body.l03':aid};
const L=PACKS.flat(),GAP=[1,3,7,14,30,90],CAP=['body.defense','body.swim','body.aid'];
let cur=null,reviewing=false,picks={},graded=false,note='';
// Tu papá acompaña la lección con sus frases.
let mood='neutro',line=null,run=0;
function react(a,out){
if(a==='pnext'){if(out){mood=out.done?'emocionado':'triste';line=out.done?['Muy bien.','Very good.']:['Vamos papito.','Come on, champ.']}else{mood='neutro';line=null}return}
if(a==='pagain'){mood='neutro';line=null;run=0;return}
if(a==='pcheck'){if(!out){mood='pensativo';line=null;return}
if(out.sound){run=run>0?run+1:1;const top=run%3===0;mood=top?'emocionado':'feliz';line=top?['¡Vamos papito!','Come on, champ!']:['Muy bien.','Very good.']}
else{run=run<0?run-1:-1;mood=run===-1?'confundido':run===-2?'triste':'enojado';line=['Ud no es bruto, entonces concéntrese.','You are not dumb, so focus.']}return}
mood='pensativo';line=null}
const coach=()=>`<div class="coach"><img src="assets/papa-${mood}.webp" alt="${t('Tu papá','Your dad')}: ${mood}">${line?`<p role="status">${t(...line)}</p>`:''}</div>`;
export const reset=()=>{mood='neutro';line=null;run=0;playerReset();cur=null;reviewing=false;picks={};graded=false;note=''};
export const setRoute=x=>{reset();if(x==='review')reviewing=true;else if(L.some(l=>l.id===x))cur=x};
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const ES={'TED Talks':'Charlas TED','La psicología':'','The Psychology of Money':'La psicología del dinero','Thinking, Fast and Slow':'Pensar rápido, pensar despacio','Influence':'Influencia','Atomic Habits':'Hábitos atómicos','How to Win Friends':'Cómo ganar amigos e influir sobre las personas','Crucial Conversations':'Conversaciones cruciales','What Every Body':'El cuerpo habla','A Random Walk':'Un paseo aleatorio por Wall Street','Four Thousand Weeks':'Cuatro mil semanas','Positive No':'El poder de un no positivo'};
function book(l){const k=Object.keys(ES).find(k=>ES[k]&&l.resources.includes(k));return `<p>${l.resources}</p>${k?`<p class="mute">${t('En español: '+ES[k],'Spanish title: '+ES[k])}</p>`:''}<a href="https://www.google.com/search?q=${encodeURIComponent(l.resources)}" target="_blank" rel="noopener noreferrer">${t('Buscar esta referencia','Search this reference')}</a>`}
export function mastery(s,id){const base=s.tests.at(-1)?.scores[id.split('.')[0]]??0;return Math.min(CAP.includes(id)?Math.max(base,40):100,base+(s.gain[id]||0))}
export const scores=s=>Object.fromEntries(AXES.map(([a])=>{const x=SKILLS.filter(k=>k.axis===a);return[a,Math.round(x.reduce((n,k)=>n+mastery(s,k.id),0)/x.length)]}));
const later=n=>{const d=new Date();d.setDate(d.getDate()+n);return dayKey(d)};
const cards=()=>L.flatMap(l=>l.quiz.map((q,i)=>({...q,id:l.id+'#'+i})));
const due=s=>cards().filter(c=>s.reviews[c.id]?.due<=dayKey());
const b=(act,label,cls='',extra='')=>`<button data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const card=x=>`<section class="card">${x}</section>`;
const opts=(q,act,sel)=>q.options.map((o,n)=>b(`${act}:${n}`,t(...o),sel===n?'main':'',`aria-pressed="${sel===n}"`)).join('');
export function learnView(s){
if(cur&&!unlocked(s,cur))cur=null;
if(cur&&RICH[cur]){const l=L.find(x=>x.id===cur),r=RICH[cur];return playerView(r,coach()+`<header>${b('back','‹ '+t('Mapa','Map'))}<h1>${t(...l.title)}</h1><p class="mute">${t(...r.teacher)}${r.source?` <a href="${r.source}" target="_blank" rel="noopener noreferrer">${t('Fuente','Source')}</a>`:''}</p></header>`)
+(s.done[cur]?card(`<h2>${t('Vida real','Real life')}</h2><p>${t('Para aplicar lo aprendido, haz esto: ','To apply it, do this: ')}${t(...l.real)}</p>${s.done['real:'+cur]?`<p class="mute">${t('Práctica hecha','Practice done')}</p>`:b('did',t('Lo hice','I did it')+' (+30 XP)')}<label for="note">${t('Mis notas','My notes')}</label><textarea id="note" data-note="${cur}">${esc(s.notes[cur]||'')}</textarea>`):'')}
if(cur){const l=L.find(x=>x.id===cur),ok=l.quiz.every((q,i)=>picks[i]===q.ok);
return `<header>${b('back','‹ '+t('Árbol','Tree'))}<h1>${t(...l.title)}</h1></header>`+card(`<h2>${t('Teoría','Theory')}</h2><p>${t(...l.theory)}</p>`)
+card(`<h2>${t('Práctica','Practice')}</h2>`+l.quiz.map((q,i)=>`<div class="q"><p>${t(...q.q)}</p>${opts(q,'pick:'+i,picks[i])}${graded?`<p class="mute">${picks[i]===q.ok?'✓':'✗'} ${t(...q.why)}</p>`:''}</div>`).join('')+(l.task?`<p class="q">${t(...l.task)}</p>`:'')+b('grade',t('Revisar respuestas','Check answers'),'main')+`<p role="status">${note}</p>`)
+card(`<h2>${t('Vida real','Real life')}</h2><p>${t('Para aplicar lo aprendido, haz esto: ','To apply what you learned, do this: ')}${t(...l.real)}</p>`+(s.done['real:'+l.id]?`<p class="mute">${t('Práctica hecha','Practice done')}</p>`:s.done[l.id]&&ok!==undefined?b('did',t('Lo hice','I did it')+' (+30 XP)'):`<p class="mute">${t('Primero aprueba el cuestionario.','Pass the quiz first.')}</p>`))
+card(`<h2>${t('Para profundizar','Go further')}</h2>${book(l)}<label for="note">${t('Mis notas','My notes')}</label><textarea id="note" data-note="${l.id}">${esc(s.notes[l.id]||'')}</textarea>`)}
if(reviewing){const c=due(s)[0];return `<header>${b('back','‹ '+t('Árbol','Tree'))}<h1>${t('Repaso','Review')}</h1></header>`+card((c?`<p>${t(...c.q)}</p>${opts(c,'rev')}`:`<p>${t('No hay más tarjetas por hoy.','No more cards today.')}</p>`)+`<p role="status">${note}</p>`)}
return `<header><h1>${t('Aprender','Learn')}</h1><p class="mute">${t('El dominio sube al aprobar el cuestionario (+2) y al hacer la práctica real (+4). Las habilidades «Próximamente» se abrirán con nuevos paquetes.','Mastery rises when you pass a quiz (+2) and do the real practice (+4). “Coming soon” skills open with new packs.')}</p></header>`
+card(`<div class="row"><h2>${t('Repaso de hoy','Today’s review')}</h2><span class="badge">${due(s).length}</span></div>${due(s).length?b('review',t('Repasar','Review'),'main'):`<p class="mute">${t('Las tarjetas vuelven al día siguiente de aprobar una lección.','Cards return the day after you pass a lesson.')}</p>`}`)
+mapView(s,L)+AXES.map(([a,es,en])=>{const ks=SKILLS.filter(k=>k.axis===a),has=k=>L.some(l=>l.skill===k.id),n=L.filter(l=>l.skill.startsWith(a+'.')).length,soon=ks.filter(k=>!has(k));
return card(`<details><summary><strong>${t(es,en)}</strong> · ${scores(s)[a]}<br><span class="mute">${n} ${t('lecciones disponibles','lessons available')} · ${soon.length} ${t('en desarrollo','in development')}</span></summary>${ks.filter(has).map(k=>{const v=mastery(s,k.id);return `<div class="q"><div class="row"><span>${t(k.es,k.en)}</span><span class="mute">${v}/100</span></div><div class="bar"><i style="width:${v}%"></i></div>${L.filter(l=>l.skill===k.id&&unlocked(s,l.id)).map(l=>b('lesson:'+l.id,(s.done[l.id]?'✓ ':'')+t(...l.title))).join('')}</div>`}).join('')}<div class="q"><strong>${t('Próximamente','Coming soon')}</strong><p class="mute">${soon.map(k=>t(k.es,k.en)).join(' · ')}</p></div></details>`)}).join('')}
export function learnAct(s,a,x,y){
if(a[0]==='p'&&a!=='pick'){const r=RICH[cur];if(!r)return;const out=playerAct(r,a,x);react(a,out);
if(out?.done){const l=L.find(z=>z.id===cur);if(award(s,cur,20)){s.gain[l.skill]=(s.gain[l.skill]||0)+2;l.quiz.forEach((_,i)=>s.reviews[cur+'#'+i]={step:0,due:later(1)})}}return out}
if(a==='lesson'){reset();cur=x}else if(a==='back')reset();else if(a==='review'){reset();reviewing=true}
else if(a==='pick'){picks[x]=+y;graded=false;note=''}
else if(a==='grade'){const l=L.find(z=>z.id===cur);graded=true;
if(l.quiz.every((q,i)=>picks[i]===q.ok)){note=t('Aprobado.','Passed.');if(award(s,l.id,20)){s.gain[l.skill]=(s.gain[l.skill]||0)+2;l.quiz.forEach((_,i)=>s.reviews[l.id+'#'+i]={step:0,due:later(1)})}}else note=t('Corrige las marcadas con ✗.','Fix the ones marked ✗.')}
else if(a==='did'){const l=L.find(z=>z.id===cur);if(award(s,'real:'+l.id,30))s.gain[l.skill]=(s.gain[l.skill]||0)+4}
else if(a==='rev'){const c=due(s)[0];if(!c)return;const good=+x===c.ok,r=s.reviews[c.id];const step=good?Math.min(r.step+1,5):0;s.reviews[c.id]={step,due:later(GAP[step])};
if(good&&Object.keys(s.done).filter(k=>k.startsWith('r:'+dayKey())).length<10)award(s,`r:${dayKey()}:${c.id}`,2);note=(good?'✓ ':'✗ ')+t(...c.why)}}
