import * as db from './storage.js';import {exportData,parseBackup} from './backup.js';
import {t,setLang} from './i18n.js';import {level,nextRank,dayKey,weekKey,award} from './xp.js';
import {radar} from './radar.js';import {avatar} from './avatar.js';import {score,complete} from './tests.js';
import {daily,XP} from './missions.js';import {ping} from './audio.js';
import {BASE} from '../content/baseline.js';import {RANKS} from '../content/skills.js';import {WEEKLY} from '../content/missions.js';
const app=document.querySelector('#app'),nav=document.querySelector('#nav');
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
let s,view='home',min=30,cmp=0;
const btn=(act,label,cls='')=>`<button data-act="${act}" class="${cls}">${label}</button>`;
const views={
home(){const l=level(s.xp),r=RANKS[s.rank-1],n=nextRank(s),m=daily(min),id=`d:${dayKey()}`,wid=weekKey();
return `<h1>${esc(s.profile.name)}</h1>${avatar(s.rank)}<p>${t(r[0],r[1])}. ${t('Nivel','Level')} ${l.n} (${l.into}/${l.next} XP)</p><progress value="${l.into}" max="${l.next}"></progress>
${n?`<p class="mute">${t('Siguiente rango','Next rank')}: ${t(n[0],n[1])}. ${t('Nivel','Level')} ${n[2]}, radar ${n[3]}/${n[4]} ${t('y prueba (llega con el paquete 1).','and an exam (arrives with pack 1).')}</p>`:''}
${s.tests.length?'':`<p>${t('Antes de empezar, fija tu punto de partida.','Before starting, set your baseline.')}</p>${btn('go:test',t('Hacer prueba inicial','Take baseline test'),'main')}`}
<section><h2>${t('Misión de hoy','Today’s mission')}</h2><div class="row">${[10,30,60].map(x=>btn('min:'+x,x+' min',x===min?'main':'')).join('')}</div>
<p>${t(m[2],m[3])}</p>${s.done[id]?`<p>${t('Completada hoy.','Done for today.')}</p>`:btn('daily',t('Marcar como hecha','Mark as done')+` (+${XP[min]} XP)`)}</section>
<section><h2>${t('Misión semanal','Weekly mission')}</h2><p>${t(...WEEKLY)}</p>${s.done[wid]?t('Completada.','Done.'):btn('weekly',t('Marcar como hecha','Mark as done')+' (+120 XP)')}</section>`},
test(){return `<h1>${t('Prueba inicial','Baseline test')}</h1><p class="mute">${t('Se guarda sola; puedes hacerla por partes. 0 = nada, 4 = siempre o muy bien. En las físicas, para si hay dolor.','Saves automatically; do it in parts. 0 = not at all, 4 = always or very well. Stop physical tests if anything hurts.')}</p>
${BASE.map((q,i)=>{const v=s.draft[i];return `<label for="q${i}">${t(q.es,q.en)}</label>${q.cuts?`<input id="q${i}" data-q="${i}" type="number" inputmode="numeric" min="0" value="${v??''}">`:`<select id="q${i}" data-q="${i}"><option value="">…</option>${[0,1,2,3,4].map(n=>`<option ${v===n?'selected':''}>${n}</option>`).join('')}</select>`}`}).join('')}
<p>${btn('finish',t('Guardar resultado','Save result'),'main')}</p><p id="msg" role="status"></p>`},
radar(){if(!s.tests.length)return `<h1>Radar</h1><p>${t('Haz la prueba inicial para ver tu radar.','Take the baseline test to see your radar.')}</p>${btn('go:test',t('Hacer prueba','Take test'),'main')}`;
const a=s.tests[0],now=s.tests.at(-1),sel=s.tests[cmp]?cmp:0;
return `<h1>${t('Antes y ahora','Before and now')}</h1>${radar(now.scores,s.tests[sel].scores)}<p class="mute">${t('Línea punteada: la medición elegida. Azul: la última. Son autoevaluaciones estimadas.','Dashed: chosen test. Blue: latest. Self-assessed estimates.')}</p>
<label for="cmp">${t('Comparar con','Compare with')}</label><select id="cmp">${s.tests.map((x,i)=>`<option value="${i}" ${i===sel?'selected':''}>${esc(i?x.date:a.date+' ('+t('inicial','baseline')+')')}</option>`).join('')}</select><p>${btn('retest',t('Medir de nuevo','Measure again'))}</p>`},
more(){return `<h1>${t('Ajustes','Settings')}</h1><label for="name">${t('Nombre','Name')}</label><input id="name" value="${esc(s.profile.name)}">
<p class="row">${btn('lang','Español / English')}${btn('theme',t('Claro / oscuro','Light / dark'))}${btn('mute',s.profile.muted?t('Activar sonido','Unmute'):t('Silenciar','Mute'))}</p>
<section><h2>${t('Copia de seguridad','Backup')}</h2><p>${btn('export',t('Exportar','Export'))}</p><label for="file">${t('Importar','Import')}</label><input id="file" type="file" accept=".json,application/json"><p id="msg" role="status"></p></section>`}};
function render(){setLang(s.profile.lang);document.documentElement.lang=s.profile.lang;document.documentElement.dataset.theme=s.profile.theme;
app.innerHTML=views[view]();nav.innerHTML=[['home',t('Hoy','Today')],['test',t('Prueba','Test')],['radar','Radar'],['more',t('Ajustes','Settings')]].map(([v,l])=>`<button data-act="go:${v}" ${v===view?'aria-current="page"':''}>${l}</button>`).join('')}
const say=m=>{const e=document.querySelector('#msg');if(e)e.textContent=m};
const persist=()=>db.save(s).catch(()=>alert(t('No se pudo guardar. Exporta una copia.','Could not save. Export a backup.')));
document.addEventListener('click',e=>{const act=e.target.closest('[data-act]')?.dataset.act;if(!act)return;const[a,v]=act.split(':');
if(a==='go'){view=v;scrollTo(0,0);return render()}if(a==='export')return exportData(s);
if(a==='min')min=+v;
if(a==='daily'&&award(s,'d:'+dayKey(),XP[min]))ping(s.profile.muted);
if(a==='weekly'&&award(s,weekKey(),120))ping(s.profile.muted);
if(a==='finish'){if(!complete(s.draft))return say(t('Faltan respuestas.','Some answers are missing.'));s.tests.push({date:dayKey(),scores:score(s.draft)});s.draft={};view='radar';scrollTo(0,0)}
if(a==='retest'){view='test';scrollTo(0,0)}
if(a==='lang')s.profile.lang=s.profile.lang==='es'?'en':'es';
if(a==='theme')s.profile.theme=s.profile.theme==='dark'?'light':'dark';
if(a==='mute')s.profile.muted=!s.profile.muted;
persist();render()});
document.addEventListener('change',async e=>{const el=e.target;
if(el.dataset.q){const n=el.value===''?NaN:+el.value;if(n>=0)s.draft[el.dataset.q]=n;else delete s.draft[el.dataset.q];return persist()}
if(el.id==='cmp'){cmp=+el.value;return render()}
if(el.id==='name'){s.profile.name=el.value.trim()||s.profile.name;return persist()}
if(el.id==='file'&&el.files[0]){try{const d=parseBackup(await el.files[0].text());if(d.updated<s.updated&&!confirm(t('Esta copia es más antigua que tu progreso actual. ¿Reemplazar?','This backup is older than your progress. Replace?')))return;s=d;await db.save(s);render();say(t('Copia importada.','Backup imported.'))}catch{say(t('Ese archivo no es una copia válida.','That file is not a valid backup.'))}}});
db.load().then(x=>{s=x;render()}).catch(()=>app.textContent='No se pudo abrir el almacenamiento. Sal del modo privado y recarga.');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
