// Crecer en vez de cambiar, y estirar en los bordes en vez de frenar en seco.
const calm=()=>globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
export let tap={x:'50%',y:'30%'};
const spring='cubic-bezier(.3,1.6,.5,1)';
if(globalThis.document){
document.addEventListener('pointerdown',e=>{tap={x:e.clientX+'px',y:e.clientY+scrollY-(document.querySelector('#app')?.offsetTop||0)+'px'}},true);
// Acordeones: crecen y encogen.
document.addEventListener('click',e=>{const s=e.target.closest?.('summary');if(!s||calm())return;const d=s.parentElement;if(!d.animate)return;e.preventDefault();if(d.dataset.busy)return;d.dataset.busy=1;
const from=d.offsetHeight,opening=!d.open;if(opening)d.open=true;else d.open=false;const to=d.offsetHeight;d.open=true;d.style.overflow='hidden';
d.animate([{height:from+'px'},{height:to+'px'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>{d.open=opening;d.style.overflow='';delete d.dataset.busy}});
// Carrusel: al tirar más allá del primer o último elemento, se estira.
let el,x0,pull=0;
document.addEventListener('touchstart',e=>{el=e.target.closest?.('.track');x0=e.touches[0].clientX;pull=0},{passive:true});
document.addEventListener('touchmove',e=>{if(!el||calm())return;const d=e.touches[0].clientX-x0,start=el.scrollLeft<=1,end=el.scrollLeft>=el.scrollWidth-el.clientWidth-1;
if((start&&d>0)||(end&&d<0)){pull=Math.min(Math.abs(d)/el.clientWidth,1)*.08;el.style.transformOrigin=start&&d>0?'left':'right';el.style.transform=`scaleX(${1+pull})`}},{passive:true});
const release=()=>{if(el&&pull){el.animate([{transform:`scaleX(${1+pull})`},{transform:'none'}],{duration:420,easing:spring});el.style.transform=''}el=null;pull=0};
document.addEventListener('touchend',release);document.addEventListener('touchcancel',release);
}
export function bounce(n){const e=document.querySelector('.track');if(!e?.animate||calm())return;const end=e.scrollLeft>=e.scrollWidth-e.clientWidth-1;
if((n<0&&e.scrollLeft<=1)||(n>0&&end)){e.style.transformOrigin=n<0?'left':'right';e.animate([{transform:'none'},{transform:'scaleX(1.06)'},{transform:'none'}],{duration:420,easing:spring})}}
// Los iconos de la barra se funden con desenfoque.
export function morph(nav,a,b){if(calm()||a===b)return;const s=nav.querySelectorAll?.('svg')||[];for(const i of[a,b])s[i]?.animate?.([{filter:'blur(5px)',opacity:.2,transform:'scale(.7)'},{filter:'blur(0)',opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})}
