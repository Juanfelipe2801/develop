import {t} from './i18n.js';
const PERM={3:[2,0,1],4:[2,0,3,1],5:[2,0,4,1,3]};
let q=null,i,sel,picked,checked,good,first,left;
export const playerReset=()=>{q=null};
const b=(act,label,cls='',extra='')=>`<button data-act="${act}" class="${cls}" ${extra}>${label}</button>`;
const card=x=>`<section class="card">${x}</section>`;
function init(l){q=l.steps.map((_,n)=>n);i=0;first={};clear()}
function clear(){sel=[];picked=undefined;checked=false;left=undefined}
export const score=l=>{const n=l.steps.filter(x=>['pick','order','match'].includes(x.t)).length;return Object.values(first).filter(Boolean).length/n};
export function playerView(l,head){if(!q)init(l);
if(i>=q.length){const p=score(l),ok=p>=.85;return head+card(`<h2>${ok?t('Lección aprobada','Lesson passed'):t('Casi','Almost')}</h2><p>${Math.round(p*100)} % ${t('al primer intento (se aprueba con 85).','first try (85 to pass).')}</p>${ok?b('back',t('Volver al mapa','Back to map'),'main'):b('pagain',t('Repetir lección','Retry lesson'),'main')}`)}
const x=l.steps[q[i]];let h='',ready=false;
if(x.t==='read')h=`<h2>${t(...x.title)}</h2><p style="white-space:pre-line">${t(...x.text)}</p><p class="mute">${t('Lee con calma: no podrás volver al texto.','Take your time: you cannot go back.')}</p>`+b('pnext',t('Continuar','Continue'),'main');
else{h=`<span class="badge">${x.h?t(...x.h):x.t==='order'?t('Ordena','Order'):x.t==='match'?t('Empareja','Match'):x.t==='story'?t('Decide','Decide'):t('Comprende','Understand')}</span><h2>${t(...x.q)}</h2>`;
if(x.t==='pick'||x.t==='story'){h+=x.o.map((o,n)=>b('pans:'+n,t(...o),picked===n?'main':'',`aria-pressed="${picked===n}"`)).join('');ready=picked!==undefined}
if(x.t==='order'){h+=`<div class="q">${sel.map((n,k)=>`<p>${k+1}. ${t(...x.items[n])}</p>`).join('')}</div>`+PERM[x.items.length].filter(n=>!sel.includes(n)).map(n=>b('ptap:'+n,t(...x.items[n]))).join('')+(sel.length?b('pundo',t('Deshacer','Undo')):'');ready=sel.length===x.items.length}
if(x.t==='match'){h+=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">`+x.pairs.map((p,n)=>{const m=PERM[x.pairs.length][n],li=sel.findIndex(z=>z[0]===n),ri=sel.findIndex(z=>z[1]===m);return b('pl:'+n,(li>=0?li+1+'. ':'')+t(...p[0]),left===n?'main':'')+b('pr:'+m,(ri>=0?ri+1+'. ':'')+t(...x.pairs[m][1]))}).join('')+'</div>'+(sel.length?b('pundo',t('Deshacer','Undo')):'');ready=sel.length===x.pairs.length}
if(checked)h+=`<p role="status"><strong>${x.t==='story'?'':good?t('Correcto. ','Correct. '):t('No todavía. Volverá al final. ','Not yet. It will return. ')}</strong>${t(...(x.t==='story'?x.out[picked]:x.why))}</p>`+b('pnext',t('Continuar','Continue'),'main');
else h+=b('pcheck',t('Comprobar','Check'),'main',ready?'':'disabled')}
return head+`<div class="bar"><i style="width:${i/q.length*100}%"></i></div>`+card(h)}
export function playerAct(l,a,v){if(a==='pagain'){init(l);return}if(!q||i>=q.length)return;const x=l.steps[q[i]];
if(a==='pnext'){i++;clear();return i>=q.length?{done:score(l)>=.85}:null}
if(checked)return;
if(a==='pans')picked=+v;if(a==='ptap'&&!sel.includes(+v))sel.push(+v);if(a==='pundo')sel.pop();
if(a==='pl')left=+v;if(a==='pr'&&left!==undefined&&!sel.some(z=>z[0]===left||z[1]===+v)){sel.push([left,+v]);left=undefined}
if(a==='pcheck'){checked=true;if(x.t==='story')return;good=x.t==='pick'?picked===x.ok:x.t==='order'?sel.every((n,k)=>n===k):sel.every(z=>z[0]===z[1]);
if(!(q[i] in first))first[q[i]]=good;if(!good)q.push(q[i]);return{sound:good}}}
