import {RANKS} from '../content/skills.js';
export const need=n=>100+10*n;
export function level(xp){let n=1;while(n<100&&xp>=need(n)){xp-=need(n);n++}return{n,into:xp,next:need(n)}}
// El ascenso exige prueba: state.rank solo cambia al aprobarla (llega con el paquete 1).
export const nextRank=s=>RANKS[s.rank]||null;
export const dayKey=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
export function weekKey(d=new Date()){const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return 'w'+dayKey(x)}
export function award(s,id,xp){if(s.done[id])return false;s.done[id]=xp;s.xp+=xp;return true}
