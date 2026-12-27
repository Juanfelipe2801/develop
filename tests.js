import {BASE} from '../content/baseline.js';
import {AXES} from '../content/skills.js';
export const points=(q,v)=>q.cuts?q.cuts.filter(c=>v>=c).length:v;
export const complete=a=>BASE.every((_,i)=>Number.isFinite(a[i]));
export function score(a){return Object.fromEntries(AXES.map(([id])=>{const p=BASE.map((q,i)=>q.axis===id?points(q,a[i]):null).filter(x=>x!==null);return[id,Math.round(p.reduce((x,y)=>x+y,0)/(p.length*4)*100)]}))}
