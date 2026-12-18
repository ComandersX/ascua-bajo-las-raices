// Caché del juego para jugar sin conexión. Cambia CACHE en cada versión para que se actualice.
const CACHE='ascua-202612180818';
const ARCHIVOS=['./', 'index.html', 'precuela/index.html', 'secuela/index.html', 'manifest.webmanifest', 'fonts/fonts.css', 'fonts/alegreya-400.woff2', 'fonts/alegreya-700.woff2', 'fonts/fell.woff2', 'iconos/apple-180.png', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/mascara-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // Primero la red (para recibir actualizaciones); sin conexión, la copia guardada.
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
