import * as db from './storage.js';import {exportData,parseBackup} from './backup.js';
import {t,setLang} from './i18n.js';import {level,nextRank,dayKey,weekKey,award} from './xp.js';
import {radar} from './radar.js';import {avatar} from './avatar.js';import {score,complete} from './tests.js';
import {learnView,learnAct,reset,scores} from './learn.js';
import {extrasView,extrasAct} from './extras.js';
import {examView,examAct} from './exam.js';import {customView,customAct} from './custom.js';
import {chapterView,chapterAct} from './chapter.js';
import {daily,XP} from './missions.js';import {ping} from './audio.js';
import {BASE} from '../content/baseline.js';import {RANKS,AXES} from '../content/skills.js';import {WEEKLY,MONTHLY} from '../content/missions.js';
const app=document.querySelector('#app'),nav=document.querySelector('#nav');
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
let s,view='home',min=30,cmp=0;
const btn=(act,label,cls='')=>`<button data-act="${act}" class="${cls}">${label}</button>`;
const card=(x,cls='')=>`<section class="card ${cls}">${x}</section>`;
const head=(h,sub='')=>`<header><h1>${h}</h1>${sub?`<p class="mute">${sub}</p>`:''}</header>`;
const bar=p=>`<div class="bar"><i style="width:${p}%"></i></div>`;
const mission=(title,xp,text,done,act,extra='')=>card(`<div class="row"><h2>${title}</h2><span class="badge">+${xp} XP</span></div>${extra}<p>${text}</p>${done?`<p class="mute">${t('Completada','Done')}</p>`:btn(act,t('Marcar como hecha','Mark as done'),'main')}`);
const views={
learn(){const v=learnView(s);return v.includes('data-act="back"')?v:v+customView(s)},
home(){const l=level(s.xp),r=RANKS[s.rank-1],n=nextRank(s),m=daily(min);
return head(esc(s.profile.name),t('Tu siguiente umbral te espera.','Your next threshold awaits.'))
+card(`${avatar(s.rank)}<div class="row"><span class="badge">${t(r[0],r[1])}</span><strong>${t('Nivel','Level')} ${l.n}</strong></div>${bar(l.into/l.next*100)}<div class="row mute"><span>${l.into} / ${l.next} XP</span>${n?`<span>${t('Sigue','Next')}: ${t(n[0],n[1])}, ${t('nivel','level')} ${n[2]}</span>`:''}</div>${s.tests.length?'':btn('go:test',t('Hacer prueba inicial','Take baseline test'),'main')}`,'hero')
+chapterView(s)
+mission(t('Misión de hoy','Today’s mission'),XP[min],t(m[2],m[3]),s.done['d:'+dayKey()],'daily',`<div class="seg">${[10,30,60].map(x=>`<button data-act="min:${x}" aria-pressed="${x===min}">${x} min</button>`).join('')}</div>`)
+mission(t('Misión semanal','Weekly mission'),120,t(...WEEKLY),s.done[weekKey()],'weekly')
+mission(t('Misión del mes','Monthly mission'),400,t(...MONTHLY[new Date().getMonth()%MONTHLY.length]),s.done['mo'+dayKey().slice(0,7)],'monthly')
+examView(s)+extrasView(s)},
test(){const k=Object.keys(s.draft).length;
return head(t('Prueba','Test'),t('Se guarda sola. 0 = nada, 4 = muy bien. Detente si algo duele.','Saves automatically. 0 = not at all, 4 = very well. Stop if anything hurts.'))
+AXES.map(([id,es,en])=>card(`<h2>${t(es,en)}</h2>`+BASE.map((q,i)=>{if(q.axis!==id)return'';const v=s.draft[i];return `<div class="q"><label for="q${i}">${t(q.es,q.en)}</label>${q.cuts?`<input id="q${i}" data-q="${i}" type="number" inputmode="numeric" min="0" value="${v??''}">`:`<div class="seg" id="q${i}">${[0,1,2,3,4].map(n=>`<button data-act="ans:${i}:${n}" aria-pressed="${v===n}">${n}</button>`).join('')}</div>`}</div>`}).join(''))).join('')
+card(`<p class="mute">${k} / ${BASE.length} ${t('respondidas','answered')}</p>${bar(k/BASE.length*100)}${btn('finish',t('Guardar resultado','Save result'),'main')}<p id="msg" role="status"></p>`)},
radar(){if(!s.tests.length)return head('Radar')+card(`<p>${t('Haz la prueba inicial para ver tu radar.','Take the baseline test to see your radar.')}</p>${btn('go:test',t('Hacer prueba','Take test'),'main')}`);
const now=s.tests.at(-1),sel=s.tests[cmp]?cmp:0;
return head(t('Antes y ahora','Before and now'),t('Azul: última medición. Punteado: la elegida.','Blue: latest. Dashed: chosen one.'))+card(radar(scores(s),s.tests[sel].scores))
+card(`<label for="cmp">${t('Comparar con','Compare with')}</label><select id="cmp">${s.tests.map((x,i)=>`<option value="${i}" ${i===sel?'selected':''}>${esc(x.date)}${i?'':' ('+t('inicial','baseline')+')'}</option>`).join('')}</select>${btn('retest',t('Medir de nuevo','Measure again'))}`)},
more(){return head(t('Ajustes','Settings'))+card(`<label for="name">${t('Nombre','Name')}</label><input id="name" value="${esc(s.profile.name)}">${btn('lang','Español / English')}${btn('theme',t('Claro / oscuro','Light / dark'))}${btn('mute',s.profile.muted?t('Activar sonido','Unmute'):t('Silenciar','Mute'))}`)
+card(`<h2>${t('Copia de seguridad','Backup')}</h2>${btn('export',t('Exportar','Export'))}<label for="file">${t('Importar','Import')}</label><input id="file" type="file" accept=".json,application/json"><p id="msg" role="status"></p>`)}};
const ICON={home:'M3 11l9-8 9 8M5 10v10h14V10',learn:'M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4zM12 7v14',radar:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 8l4 3-2 5H9l-1-5z',more:'M4 7h16M4 17h16M9 4v6M15 14v6'};
const TABS=Object.keys(ICON);let prev=0,shown='';
function render(){setLang(s.profile.lang);document.documentElement.lang=s.profile.lang;document.documentElement.dataset.theme=s.profile.theme;
const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=s.profile.theme==='light'?'#eef0f3':'#000000';
app.className=view;app.innerHTML=views[view]();const cur=TABS.indexOf(view),label=[t('Hoy','Today'),t('Aprender','Learn'),'Radar',t('Ajustes','Settings')];
nav.innerHTML=`<i style="--from:${prev};--to:${cur}"></i>`+TABS.map((v,i)=>`<button data-act="go:${v}" ${v===view?'aria-current="page"':''}><svg viewBox="0 0 24 24"><path d="${ICON[v]}"/></svg>${label[i]}</button>`).join('');
// Entrada escalonada solo al cambiar de pantalla.
if(shown!==view&&!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches)[...(app.children||[])].forEach((el,i)=>el.animate?.([{opacity:0,transform:'translateY(14px)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'none'}],{duration:450,delay:i*60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
prev=cur;shown=view}
const say=m=>{const e=document.querySelector('#msg');if(e)e.textContent=m};
const persist=()=>db.save(s).catch(()=>alert(t('No se pudo guardar. Exporta una copia.','Could not save. Export a backup.')));
document.addEventListener('click',e=>{const act=e.target.closest('[data-act]')?.dataset.act;if(!act)return;const[a,v]=act.split(':');
if(a==='go'){if(v==='learn')reset();view=v;scrollTo(0,0);return render()}if(a==='export'){s.lastExport=Date.now();exportData(s);persist();return render()}
const xp0=s.xp;
if(a==='chk'||a==='final')chapterAct(s,a,act.split(':')[1]);
if(a==='monthly'&&award(s,'mo'+dayKey().slice(0,7),400))ping(s.profile.muted);
{const[,x,y]=act.split(':');if(['xstart','xans','xdid','xsend'].includes(a))examAct(s,a,x,y);if(['cskill','cmis','cdone','cdel'].includes(a))customAct(s,a,x)}
if(['wans','wsave','radd','redeem','rdel'].includes(a)){const[,x,y]=act.split(':');extrasAct(s,a,x,y)}
if(['lesson','back','review','pick','grade','did','rev'].includes(a)){const[,x,y]=act.split(':');learnAct(s,a,x,y);if(['lesson','back','review'].includes(a))scrollTo(0,0)}
if(a==='min')min=+v;
if(a==='ans'){const[,i,n]=act.split(':');s.draft[i]=+n}
if(a==='daily'&&award(s,'d:'+dayKey(),XP[min]))ping(s.profile.muted);
if(a==='weekly'&&award(s,weekKey(),120))ping(s.profile.muted);
if(a==='finish'){if(!complete(s.draft))return say(t('Faltan respuestas.','Some answers are missing.'));s.tests.push({date:dayKey(),scores:score(s.draft)});s.draft={};s.gain={};view='radar';scrollTo(0,0)}
if(a==='retest'){view='test';scrollTo(0,0)}
if(a==='lang')s.profile.lang=s.profile.lang==='es'?'en':'es';
if(a==='theme')s.profile.theme=s.profile.theme==='dark'?'light':'dark';
if(a==='mute')s.profile.muted=!s.profile.muted;
if(s.xp>xp0&&!s.days.includes(dayKey()))s.days.push(dayKey());
persist();render()});
document.addEventListener('change',async e=>{const el=e.target;
if(el.dataset.q){const n=el.value===''?NaN:+el.value;if(n>=0)s.draft[el.dataset.q]=n;else delete s.draft[el.dataset.q];return persist()}
if(el.id==='cmp'){cmp=+el.value;return render()}
if(el.id==='name'){s.profile.name=el.value.trim()||s.profile.name;return persist()}
if(el.id==='file'&&el.files[0]){try{const d=parseBackup(await el.files[0].text());if(d.updated<s.updated&&!confirm(t('Esta copia es más antigua que tu progreso actual. ¿Reemplazar?','This backup is older than your progress. Replace?')))return;s=d;await db.save(s);render();say(t('Copia importada.','Backup imported.'))}catch{say(t('Ese archivo no es una copia válida.','That file is not a valid backup.'))}}});
db.load().then(x=>{s=x;render()}).catch(()=>app.textContent='No se pudo abrir el almacenamiento. Sal del modo privado y recarga.');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
