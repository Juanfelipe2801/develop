import * as db from './storage.js';import {exportData,parseBackup} from './backup.js';
import {t,setLang} from './i18n.js';import {level,nextRank,dayKey,weekKey,award} from './xp.js';
import {radar} from './radar.js';import {avatar} from './avatar.js';import {score,complete} from './tests.js';
import {learnView,learnAct,reset,scores} from './learn.js';
import {extrasView,extrasAct} from './extras.js';
import {examView,examAct} from './exam.js';import {customView,customAct} from './custom.js';
import {chapterView,chapterAct} from './chapter.js';
import {welcome} from './welcome.js';import {setRoute} from './learn.js';
import {carousel,dueCard,setStatus,skipStatus,slide,restore,statusSettings} from './status.js';
import {tap,bounce,morph} from './motion.js';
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
+dueCard(s)
+card(`${carousel(s,avatar(s.rank))}<div class="glass"><div class="row"><span class="badge">${t(r[0],r[1])}</span><strong>${t('Nivel','Level')} ${l.n}</strong></div>${bar(l.into/l.next*100)}<div class="row mute"><span>${l.into} / ${l.next} XP</span>${n?`<span>${t('Sigue','Next')}: ${t(n[0],n[1])}, ${t('nivel','level')} ${n[2]}</span>`:''}</div>${s.tests.length?'':btn('go:test',t('Hacer prueba inicial','Take baseline test'),'main')}</div>`,'hero')
+chapterView(s)
+mission(t('Misión de hoy','Today’s mission'),XP[min],t(m[2],m[3]),s.done['d:'+dayKey()],'daily',`<div class="seg">${[10,30,60].map(x=>`<button data-act="min:${x}" aria-pressed="${x===min}">${x} min</button>`).join('')}</div>`)
+mission(t('Misión semanal','Weekly mission'),120,t(...WEEKLY),s.done[weekKey()],'weekly')
+mission(t('Misión del mes','Monthly mission'),400,t(...MONTHLY[new Date().getMonth()%MONTHLY.length]),s.done['mo'+dayKey().slice(0,7)],'monthly')
+examView(s)+extrasView(s)},
test(){const k=Object.keys(s.draft).length;
return `<header><button data-act="go:home">‹ ${t('Volver','Back')}</button><h1>${t('Prueba inicial','Baseline test')}</h1><p class="mute">${t('Cada respuesta se guarda al instante: puedes salir y seguir después. El resultado cuenta al tocar Guardar resultado.','Each answer is saved instantly: leave and resume later. The result counts when you tap Save result.')}</p></header>`
+AXES.map(([id,es,en])=>card(`<h2>${t(es,en)}</h2><p class="mute">${id==='body'?t('Escribe la cifra real (0 si no lo haces). Detente si algo duele.','Enter the real number (0 if you cannot). Stop if anything hurts.'):t('En las preguntas de 0 a 4: 0 = nada, 4 = muy bien. En las de número, escribe la cifra.','For 0–4 questions: 0 = not at all, 4 = very well. For number fields, enter the figure.')}</p>`+BASE.map((q,i)=>{if(q.axis!==id)return'';const v=s.draft[i];return `<div class="q"><label for="q${i}">${t(q.es,q.en)}</label>${q.cuts?`<input id="q${i}" data-q="${i}" type="number" inputmode="numeric" min="0" value="${v??''}">`:`<div class="seg" id="q${i}">${[0,1,2,3,4].map(n=>`<button data-act="ans:${i}:${n}" aria-pressed="${v===n}">${n}</button>`).join('')}</div>`}</div>`}).join(''))).join('')
+card(`<p class="mute">${k} / ${BASE.length} ${t('respondidas','answered')}</p>${bar(k/BASE.length*100)}${btn('finish',t('Guardar resultado','Save result'),'main')}<p id="msg" role="status"></p>`)},
radar(){if(!s.tests.length)return head('Radar')+card(`<p>${t('Haz la prueba inicial para ver tu radar.','Take the baseline test to see your radar.')}</p>${btn('go:test',t('Hacer prueba','Take test'),'main')}`);
const now=s.tests.at(-1),sel=s.tests[cmp]?cmp:0;
return head(t('Antes y ahora','Before and now'),t('Azul: última medición. Punteado: la elegida.','Blue: latest. Dashed: chosen one.'))+card(radar(scores(s),s.tests[sel].scores))
+card(`<label for="cmp">${t('Comparar con','Compare with')}</label><select id="cmp">${s.tests.map((x,i)=>`<option value="${i}" ${i===sel?'selected':''}>${esc(x.date)}${i?'':' ('+t('inicial','baseline')+')'}</option>`).join('')}</select>${btn('retest',t('Medir de nuevo','Measure again'))}`)},
more(){return head(t('Ajustes','Settings'))+card(`<label for="name">${t('Nombre','Name')}</label><input id="name" value="${esc(s.profile.name)}"><div class="seg"><button data-act="lang:es" aria-pressed="${s.profile.lang==='es'}">Español</button><button data-act="lang:en" aria-pressed="${s.profile.lang==='en'}">English</button></div><div class="seg"><button data-act="theme:dark" aria-pressed="${s.profile.theme==='dark'}">${t('Oscuro','Dark')}</button><button data-act="theme:light" aria-pressed="${s.profile.theme==='light'}">${t('Claro','Light')}</button></div>${btn('mute',s.profile.muted?t('Activar sonido','Unmute'):t('Silenciar','Mute'))}`)
+statusSettings(s)
+card(`<h2>${t('Copia de seguridad','Backup')}</h2>${btn('export',t('Exportar','Export'))}${btn('pickfile',t('Importar copia','Import backup'))}<input id="file" class="sr" tabindex="-1" aria-hidden="true" type="file" accept=".json,application/json"><p id="msg" role="status"></p>`)}};
const ICON={home:'M3 11l9-8 9 8M5 10v10h14V10',learn:'M4 5h6l2 2 2-2h6v14h-6l-2 2-2-2H4zM12 7v14',radar:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 8l4 3-2 5H9l-1-5z',more:'M4 7h16M4 17h16M9 4v6M15 14v6'};
const TABS=Object.keys(ICON);let prev=0,shown='';
function render(){setLang(s.profile.lang);document.documentElement.lang=s.profile.lang;document.documentElement.dataset.theme=s.profile.theme;
const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=s.profile.theme==='light'?'#eef0f3':'#000000';
nav.hidden=!s.onboarded;if(!s.onboarded){app.className='';app.innerHTML=welcome(step);return}
app.className=view;app.innerHTML=views[view]();const cur=TABS.indexOf(view==='test'?'home':view),label=[t('Hoy','Today'),t('Aprender','Learn'),'Radar',t('Ajustes','Settings')];
nav.innerHTML=`<i style="--from:${prev};--to:${cur}"></i>`+TABS.map((v,i)=>`<button data-act="go:${v}" ${v===view?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICON[v]}"/></svg>${label[i]}</button>`).join('');
// Entrada escalonada solo al cambiar de pantalla.
if(shown!==view&&!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches)[...(app.children||[])].forEach(el=>{el.style&&(el.style.transformOrigin=`${tap.x} ${tap.y}`);el.animate?.([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.9,.3,1.15)'})});
morph(nav,prev,cur);prev=cur;shown=view;restore()}
let step=1,timer;const NAMES={home:'hoy',learn:'aprender',test:'prueba',radar:'radar',more:'ajustes'};
function go(p){const[v,x]=p.split('/');location.hash='/'+NAMES[v]+(x?'/'+x:'')}
function route(){const[,n,x]=(location.hash||'').split('/');view=Object.keys(NAMES).find(k=>NAMES[k]===n)||'home';setRoute(x);scrollTo(0,0);render()}
function toast(){const e=document.querySelector('#toast');e.textContent=t('Guardado ✓','Saved ✓');e.className='on';clearTimeout(timer);timer=setTimeout(()=>e.className='',1600)}
const say=m=>{const e=document.querySelector('#msg');if(e)e.textContent=m};
const persist=()=>db.save(s).then(()=>true,()=>{alert(t('No se pudo guardar. Exporta una copia.','Could not save. Export a backup.'));return false});
document.addEventListener('click',e=>{const act=e.target.closest('[data-act]')?.dataset.act;if(!act)return;const[a,v]=act.split(':');
if(a==='go')return go(v);if(a==='lesson')return go('learn/'+v);if(a==='review')return go('learn/review');if(a==='back')return go('learn');
if(a==='ob'){step=2;return render()}if(a==='obend'){s.onboarded=true;persist();render();return go(v)}
if(a==='pickfile')return document.querySelector('#file').click();
const before=JSON.stringify([s.done,s.tests,s.rewards,s.weekly,s.custom]);if(a==='export'){s.lastExport=Date.now();exportData(s);persist();return render()}
const xp0=s.xp;
if(a==='slide'){const n=+act.split(':')[1];bounce(n);return slide(n)}
if(a==='st'){const[,k,x]=act.split(':');setStatus(s,k,x)}if(a==='stskip')skipStatus(s,act.split(':')[1]);
if(a==='chk'||a==='final')chapterAct(s,a,act.split(':')[1]);
if(a==='monthly'&&award(s,'mo'+dayKey().slice(0,7),400))ping(s.profile.muted);
{const[,x,y]=act.split(':');if(['xstart','xans','xdid','xsend'].includes(a))examAct(s,a,x,y);if(['cskill','cmis','cdone','cdel'].includes(a))customAct(s,a,x)}
if(['wans','wsave','radd','redeem','rdel'].includes(a)){const[,x,y]=act.split(':');extrasAct(s,a,x,y)}
if(['lesson','back','review','pick','grade','did','rev','pnext','pagain','pans','ptap','pundo','pl','pr','pcheck'].includes(a)){const[,x,y]=act.split(':');if(learnAct(s,a,x,y)?.sound)ping(s.profile.muted);if(a==='pnext')scrollTo(0,0);if(['lesson','back','review'].includes(a))scrollTo(0,0)}
if(a==='min')min=+v;
if(a==='ans'){const[,i,n]=act.split(':');s.draft[i]=+n}
if(a==='daily'&&award(s,'d:'+dayKey(),XP[min]))ping(s.profile.muted);
if(a==='weekly'&&award(s,weekKey(),120))ping(s.profile.muted);
if(a==='finish'){if(!complete(s.draft))return say(t('Faltan respuestas.','Some answers are missing.'));s.tests.push({date:dayKey(),scores:score(s.draft)});s.draft={};s.gain={};go('radar')}
if(a==='retest')return go('test');
if(a==='lang')s.profile.lang=v;
if(a==='theme')s.profile.theme=v;
if(a==='mute')s.profile.muted=!s.profile.muted;
if(s.xp>xp0&&!s.days.includes(dayKey()))s.days.push(dayKey());
const changed=before!==JSON.stringify([s.done,s.tests,s.rewards,s.weekly,s.custom]);
persist().then(ok=>ok&&changed&&toast());render()});
document.addEventListener('change',async e=>{const el=e.target;
if(el.dataset.q){const n=el.value===''?NaN:+el.value;if(n>=0)s.draft[el.dataset.q]=n;else delete s.draft[el.dataset.q];return persist()}
if(el.dataset.note){s.notes[el.dataset.note]=el.value;return persist().then(ok=>ok&&toast())}
if(el.dataset.st){setStatus(s,el.dataset.st,el.value);render();return persist().then(ok=>ok&&toast())}
if(el.id==='cmp'){cmp=+el.value;return render()}
if(el.id==='name'){s.profile.name=el.value.trim()||s.profile.name;return persist().then(ok=>ok&&toast())}
if(el.id==='file'&&el.files[0]){try{const d=parseBackup(await el.files[0].text());if(d.updated<s.updated&&!confirm(t('Esta copia es más antigua que tu progreso actual. ¿Reemplazar?','This backup is older than your progress. Replace?')))return;s=d;await db.save(s);render();say(t('Copia importada.','Backup imported.'))}catch{say(t('Ese archivo no es una copia válida.','That file is not a valid backup.'))}}});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset?.q&&+el.value>=0&&el.value!==''){s.draft[el.dataset.q]=+el.value;persist()}});
db.load().then(x=>{s=x;addEventListener('hashchange',route);route()}).catch(()=>app.textContent='No se pudo abrir el almacenamiento. Sal del modo privado y recarga.');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
