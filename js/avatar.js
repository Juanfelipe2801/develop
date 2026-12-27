// Capas SVG. El rostro es fijo; cambian ropa y detalles según el rango 1..7.
const COAT=['#6b7a45','#6b7a45','#5d6b3a','#14284b','#14284b','#1b1d22','#22242b'];
export function avatar(r){const c=COAT[r-1];return `<svg viewBox="0 0 200 220" width="200" role="img" aria-label="Avatar ${r}">
${r>1?'<path d="M45 150h18v60H45zM137 150h18v60h-18z" fill="#3b3428"/>':''}
<path d="M28 220q4-60 48-70h48q44 10 48 70z" fill="${c}"/><path d="M84 148l16 34 16-34z" fill="${r>3&&r<7?'#c3b091':r===7?'#fff':'#050505'}"/>
<path d="M100 182v38" stroke="#bbb" stroke-width="2"/><path d="M86 125h28v28q-14 12-28 0z" fill="#a96f50"/>
<ellipse cx="62" cy="90" rx="7" ry="12" fill="#bd8262"/><ellipse cx="138" cy="90" rx="7" ry="12" fill="#bd8262"/>
<path d="M65 68q35-26 70 0v35q-4 28-22 39-13 6-26 0-18-11-22-39z" fill="#c58c6a"/>
<path d="M63 82q-6-52 32-56 30-10 43 12 6 14-1 44l-5-24q-30 6-62 0l-3 25z" fill="#0c0b0b"/>
<path d="M75 80l19-2M106 78l19 2" stroke="#16100d" stroke-width="5"/><path d="M80 89h10M110 89h10" stroke="#20130c" stroke-width="5" stroke-linecap="round"/>
<path d="M100 90l-5 20h10" fill="none" stroke="#9a6045" stroke-width="2"/>
<path d="M68 105q2 36 32 38 30-2 32-38-10 22-18 16-14-12-28 0-8 6-18-16z" fill="#2a1b14" opacity=".75"/>
<path d="M87 121q13-6 26 0" stroke="#8b4c43" stroke-width="4" fill="none"/><path d="M96 127h8l-4 7z" fill="#160e0a"/>
${r>2?'<rect x="35" y="196" width="18" height="10" rx="2" fill="#c3b091"/>':''}${r>5?'<path d="M76 152l20 40M124 152l-20 40" stroke="#7b2038" stroke-width="7"/>':''}${r===7?'<circle cx="135" cy="180" r="6" fill="#87ceeb"/>':''}</svg>`}
