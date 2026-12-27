// Ilustración por rango: reemplaza assets/avatar-N.webp para cambiar postura o ropa.
const RING=['#8a9a55','#87ceeb','#c3b091','#87ceeb','#c3b091','#8a2440','#f5f6f7'];
export const avatar=r=>`<img src="assets/avatar-${r}.webp" alt="Avatar, rango ${r}" width="600" height="758" style="display:block;margin:auto;width:min(100%,260px);height:auto;border-radius:24px;background:radial-gradient(circle at 50% 35%,#4a6496,#0e172b 80%);border:2px solid ${RING[r-1]}">`;
