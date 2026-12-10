const C='warung-1';
const F=['./','index.html','app.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Pakai versi terbaru kalau online, versi tersimpan kalau offline
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  const cached=()=>caches.match(e.request,{ignoreSearch:true});
  const slow=new Promise((_,x)=>setTimeout(x,2500));
  e.respondWith(Promise.race([net,slow]).catch(()=>cached().then(r=>r||net)));
});
