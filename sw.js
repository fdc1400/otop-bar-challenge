// OTOP Challenge V6.0.23
const CACHE='otop-offline-v6023';
const HOME=new URL('index.html',self.registration.scope).href;
const ROOT=new URL('./',self.registration.scope).pathname;
const LIB=['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 const r=await fetch(HOME,{cache:'reload'});
 if(!r.ok||!(await r.clone().text()).includes('Brothers Edition · V6.0.23'))throw new Error('Appversie nog niet beschikbaar');
 await c.put(HOME,r);
 await Promise.all(LIB.map(async url=>{const r=await fetch(url,{cache:'reload',mode:'cors'});if(!r.ok)throw new Error('Leaflet niet beschikbaar');await c.put(url,r)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 if(LIB.includes(u.href)){e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(u.href))||fetch(e.request)})());return;}
 if(e.request.mode==='navigate'&&u.origin===self.location.origin&&[ROOT,new URL(HOME).pathname].includes(u.pathname)){
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok){const html=await r.clone().text();if(html.includes('Brothers Edition · V6.0.23'))await c.put(HOME,r.clone());return r;}throw new Error('Netwerkrespons niet beschikbaar');}catch{return (await c.match(HOME))||Response.error();}})());
 }
});
