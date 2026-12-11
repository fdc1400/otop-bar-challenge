// OTOP Challenge V6.0.0
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){let c=r.clone();caches.open('otop-offline-v58').then(k=>k.put('./index.html',c));}return r}).catch(()=>caches.match('./index.html').then(r=>r||Response.error())));});
