import {t} from './i18n.js';import {award,level,dayKey,weekKey} from './xp.js';
const QS=[['Cumplí lo que me propuse','I did what I planned'],['Hice algo que me incomodaba','I did something uncomfortable'],['Traté bien a la gente, incluso bajo presión','I treated people well, even under pressure'],['Cuidé mi cuerpo y mi sueño','I looked after my body and sleep']];
const TYPES={level:['Llegar al nivel','Reach level'],lessons:['Lecciones aprobadas','Lessons passed'],days:['Días activos','Active days']};
let ans={},focus='',msg='';
if(globalThis.document)document.addEventListener('input',e=>{if(e.target.id==='wnote')focus=e.target.value});
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const b=(act,label,cls='',extra='')=>`<button data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const card=x=>`<section class="card">${x}</section>`;
const days=s=>new Set([...s.days,...Object.keys(s.done).filter(k=>k.startsWith('d:')).map(k=>k.slice(2))]).size;
const lessons=s=>Object.keys(s.done).filter(k=>/^p\d+\./.test(k)).length;
const value=(s,type)=>type==='level'?level(s.xp).n:type==='days'?days(s):lessons(s);
const badges=s=>[['Punto de partida','Baseline set',s.tests.length],['Primera lección','First lesson',lessons(s)],['Al mundo real','Into the real world',Object.keys(s.done).some(k=>k.startsWith('real:'))],['Primera revisión','First review',Object.keys(s.weekly).length],['Primer respaldo','First backup',s.lastExport],['Nivel 10','Level 10',level(s.xp).n>=10],['30 días activos','30 active days',days(s)>=30],['Primera recompensa','First reward',s.rewards.some(r=>r.redeemed)]];
export function extrasView(s){
const done=s.weekly[weekKey()],old=s.xp>0&&Date.now()-s.lastExport>6048e5,all=badges(s);
return (old?card(`<h2>${t('Guarda tu progreso','Back up your progress')}</h2><p class="mute">${t('Hace más de una semana que no exportas, o nunca lo has hecho.','No export in over a week, or ever.')}</p>${b('export',t('Exportar copia','Export backup'))}`):'')
+card(`<div class="row"><h2>${t('Revisión semanal','Weekly review')}</h2><span class="badge">+40 XP</span></div>`+(done?`<p class="mute">${t('Hecha.','Done.')} ${done.note?t('Tu foco: ','Your focus: ')+esc(done.note):''}</p>`:`<p class="mute">${t('0 = nada, 4 = del todo','0 = not at all, 4 = fully')}</p>`+QS.map((q,i)=>`<div class="q"><p>${t(...q)}</p><div class="seg">${[0,1,2,3,4].map(n=>b(`wans:${i}:${n}`,n,'',`aria-pressed="${ans[i]===n}"`)).join('')}</div></div>`).join('')+`<label for="wnote">${t('Una sola cosa para la próxima semana','One thing for next week')}</label><input id="wnote" maxlength="120" value="${esc(focus)}">${b('wsave',t('Guardar revisión','Save review'),'main')}<p role="status">${msg}</p>`))
+card(`<h2>${t('Recompensas','Rewards')}</h2>`+s.rewards.map((r,i)=>{const v=value(s,r.type);return `<div class="q"><div class="row"><strong>${esc(r.name)}</strong><span class="mute">${t(...TYPES[r.type])}: ${Math.min(v,r.n)}/${r.n}</span></div><div class="row">${r.redeemed?`<span class="badge">${t('Canjeada','Redeemed')}</span>`:b('redeem:'+i,t('Canjear','Redeem'),v>=r.n?'main':'',v>=r.n?'':'disabled')}${b('rdel:'+i,t('Quitar','Remove'))}</div></div>`}).join('')
+`<div class="q"><input id="rname" maxlength="60" placeholder="${t('Tu recompensa','Your reward')}" aria-label="${t('Recompensa','Reward')}"><select id="rtype" aria-label="${t('Condición','Condition')}">${Object.entries(TYPES).map(([k,v])=>`<option value="${k}">${t(...v)}</option>`).join('')}</select><input id="rn" type="number" inputmode="numeric" min="1" placeholder="${t('Meta','Target')}" aria-label="${t('Meta','Target')}">${b('radd',t('Añadir','Add'))}</div>`)
+card(`<div class="row"><h2>${t('Logros','Achievements')}</h2><span class="badge">${all.filter(x=>x[2]).length}/${all.length}</span></div><div class="badges">${all.map(([es,en,ok])=>`<span class="badge" style="opacity:${ok?1:.4}">${ok?'✓ ':''}${t(es,en)}</span>`).join('')}</div>`)}
export function extrasAct(s,a,x,y){
if(a==='wans'){ans[x]=+y;msg=''}
if(a==='wsave'){if(QS.some((_,i)=>ans[i]===undefined)){msg=t('Faltan respuestas.','Some answers are missing.');return}
if(award(s,'rev'+weekKey(),40)){s.weekly[weekKey()]={scores:QS.map((_,i)=>ans[i]),note:focus.trim()};ans={};focus=''}}
if(a==='radd'){const v=id=>document.querySelector(id).value,name=v('#rname').trim(),n=+v('#rn');if(name&&n>0)s.rewards.push({name,type:v('#rtype'),n})}
if(a==='redeem'){const r=s.rewards[x];if(r&&value(s,r.type)>=r.n)r.redeemed=dayKey()}
if(a==='rdel')s.rewards.splice(+x,1)}
