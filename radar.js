import {AXES} from '../content/skills.js';
import {t} from './i18n.js';
const pt=(i,r)=>{const a=Math.PI*(i/3-.5);return[180+r*Math.cos(a),140+r*Math.sin(a)]};
const poly=(v,style)=>`<polygon points="${AXES.map(([id],i)=>pt(i,v(id))).join(' ')}" style="${style}"/>`;
export function radar(now,before){return `<svg viewBox="0 0 360 280" role="img" aria-label="Radar">${[25,50,75,100].map(r=>poly(()=>r,'fill:none;stroke:var(--mute);opacity:.3')).join('')}
${before?poly(id=>before[id],'fill:none;stroke:var(--khaki);stroke-dasharray:5 4;stroke-width:2'):''}${poly(id=>now[id],'fill:var(--sky);fill-opacity:.25;stroke:var(--sky);stroke-width:2')}
${AXES.map(([id,es,en],i)=>{const[x,y]=pt(i,120);return`<text x="${x}" y="${y}" text-anchor="middle" font-size="11" style="fill:var(--ink)">${t(es,en)} ${now[id]}</text>`}).join('')}</svg>`}
