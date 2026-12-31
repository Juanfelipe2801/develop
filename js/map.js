import {t} from './i18n.js';
// Camino de lo básico a lo avanzado. Cada nodo abre al aprobar el anterior.
const ORDER='life.l01,com.l01,char.l01,mind.l01,people.l01,body.l01,com.l03,life.l02,char.l03,mind.l02,people.l03,body.l02,com.l02,life.l03,char.l02,mind.l03,people.l02,body.l03'.split(',').map(x=>'p01.'+x);
export const unlocked=(s,id)=>{const n=ORDER.indexOf(id);return n<=0||!!s.done[id]||!!s.done[ORDER[n-1]]};
export function mapView(s,L){return `<section class="card"><h2>${t('Mapa','Map')}</h2><div class="path">${ORDER.map((id,n)=>{const l=L.find(z=>z.id===id),open=unlocked(s,id),done=s.done[id];
return `${n%6===0?`<span class="badge">${[t('Bases','Basics'),t('En práctica','In practice'),t('Bajo presión','Under pressure')][n/6]}</span>`:''}<div class="stop s${n%4}"><button class="node ${done?'done':open?'main':''}" data-act="lesson:${id}" ${open?'':'disabled'} aria-label="${t(...l.title)}">${done?'✓':open?'★':'•'}</button><span class="mute">${t(...l.title)}</span></div>`}).join('')}</div></section>`}
