import {AXES} from '../content/skills.js';
import {t} from './i18n.js';
const pt=(i,r)=>{const a=Math.PI*(i/3-.5);return[180+r*Math.cos(a),140+r*Math.sin(a)]};
const poly=(v,style)=>`<polygon points="${AXES.map(([id],i)=>pt(i,v(id))).join(' ')}" stroke-linejoin="round" style="${style}"/>`;
export function radar(now,before){return `<svg viewBox="0 0 360 280" width="100%" role="img" aria-label="Radar">${[25,50,75,100].map(r=>poly(()=>r,'fill:none;stroke:var(--line)')).join('')}
${AXES.map((_,i)=>`<path d="M180 140L${pt(i,100)}" style="stroke:var(--line)"/>`).join('')}
${before?poly(id=>before[id],'fill:none;stroke:var(--khaki);stroke-dasharray:4 4;stroke-width:1.5'):''}${poly(id=>now[id],'fill:var(--sky);fill-opacity:.2;stroke:var(--sky);stroke-width:2')}
${AXES.map(([id],i)=>{const[x,y]=pt(i,now[id]);return`<circle cx="${x}" cy="${y}" r="3.5" style="fill:var(--sky)"/>`}).join('')}
${AXES.map(([id,es,en],i)=>{const[x,y]=pt(i,124);return`<text x="${x}" y="${y}" text-anchor="middle" font-size="11" style="fill:var(--mute)">${t(es,en)}<tspan x="${x}" dy="14" font-weight="700" style="fill:var(--ink)">${now[id]}</tspan></text>`}).join('')}</svg>`}
