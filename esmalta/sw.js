// Guarda o app para abrir sem internet. Os dados das clientes nao passam por aqui.
const C='esmalta-v2',FONT='https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@600;700&display=swap';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']);
  try{const r=await fetch(FONT);if(r.ok){const css=await r.clone().text();await c.put(FONT,r);await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>c.add(m[1])))}}catch{}
  self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('esmalta-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q,{signal:AbortSignal.timeout(4000)});if(r.ok)await c.put('./',r.clone());return r}catch{return await c.match('./')||Response.error()}})());return}
  if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(C),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok)c.put(q.url,r.clone());return r})())});
