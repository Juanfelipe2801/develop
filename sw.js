const CACHE='umbrales-v7';
const FILES=['./','index.html','manifest.webmanifest','css/styles.css','icon.png',...[1,2,3,4,5,6,7].map(n=>`assets/avatar-${n}.webp`),'content/index.js','content/pack-01/lessons.js','js/learn.js','content/skills.js','content/baseline.js','content/missions.js',...['main','i18n','xp','storage','backup','audio','tests','radar','avatar','missions'].map(n=>`js/${n}.js`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Red primero para recibir cambios; caché si no hay conexión.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
