import {t} from './i18n.js';import {level,nextRank,dayKey,award} from './xp.js';import {scores} from './learn.js';
import {BANK,CHALLENGE} from '../content/exams.js';
let open=false,ans={},did=false,msg='';
const b=(act,label,cls='',extra='')=>`<button data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const questions=r=>Array.from({length:6},(_,i)=>BANK[(r*2+i)%BANK.length]);
export function requirements(s){const n=nextRank(s);if(!n)return null;const v=Object.values(scores(s)),avg=v.reduce((a,c)=>a+c,0)/v.length,min=Math.min(...v);
const list=[[t('Nivel','Level')+' '+n[2],level(s.xp).n>=n[2]],[t('Radar promedio','Radar average')+' '+n[3],s.tests.length>0&&avg>=n[3]],[t('Cada eje mínimo','Each axis at least')+' '+n[4],s.tests.length>0&&min>=n[4]]];
if(s.rank===6)list.push([t('12 meses desde la prueba inicial','12 months since baseline'),s.tests.length>0&&Date.now()-new Date(s.tests[0].date)>=365*864e5]);
const wait=s.retry>dayKey();return{n,list,ready:list.every(x=>x[1])&&!wait,wait}}
export function examView(s){const r=requirements(s);if(!r)return'';
let h=`<div class="row"><h2>${t('Ascenso a ','Promotion to ')}${t(r.n[0],r.n[1])}</h2><span class="badge">+200 XP</span></div>${r.list.map(([x,ok])=>`<p class="${ok?'':'mute'}">${ok?'✓':'○'} ${x}</p>`).join('')}`;
if(r.wait)h+=`<p class="mute">${t('Puedes repetir el ','You can retry on ')}${s.retry}.</p>`;
if(r.ready&&!open)h+=b('xstart',t('Hacer prueba','Take exam'),'main');
if(r.ready&&open)h+=questions(s.rank).map((q,i)=>`<div class="q"><p>${t(...q.q)}</p>${q.o.map((o,n)=>b(`xans:${i}:${n}`,t(...o),ans[i]===n?'main':'',`aria-pressed="${ans[i]===n}"`)).join('')}</div>`).join('')
+`<div class="q"><p>${t(...CHALLENGE[s.rank-1])}</p>${b('xdid',t('Cumplí el reto','I completed the challenge'),did?'main':'',`aria-pressed="${did}"`)}</div>${b('xsend',t('Entregar','Submit'),'main')}`;
return `<section class="card">${h}<p role="status">${msg}</p></section>`}
export function examAct(s,a,x,y){const r=requirements(s);if(!r?.ready)return;
if(a==='xstart'){open=true;ans={};did=false;msg=''}if(a==='xans')ans[x]=+y;if(a==='xdid')did=!did;
if(a==='xsend'){const q=questions(s.rank);if(q.some((_,i)=>ans[i]===undefined)||!did){msg=t('Responde todo y cumple el reto antes de entregar.','Answer everything and complete the challenge first.');return}
if(q.filter((c,i)=>ans[i]===c.ok).length>=5){s.rank++;award(s,'rank'+s.rank,200);msg=t('¡Ascendiste!','Promoted!')}else{const d=new Date();d.setDate(d.getDate()+3);s.retry=dayKey(d);msg=t('Necesitas 5 de 6. No pierdes nada.','You need 5 of 6. Nothing is lost.')}open=false}}
