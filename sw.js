/* Offline-Speicher: legt das Spiel auf dem Gerät ab. Wird von bauen.py nach spiel/ geschrieben.
   Die Fassung ändert sich mit jeder Änderung am Spiel, dann holt das Gerät alles neu.
   Stempel liegen im localStorage und werden hier nie angefasst. */
const FASSUNG="ceaaea",VORNE="flaggen-reise-",LAGER=VORNE+FASSUNG;
const DATEIEN=["./index.html","./manifest.json","./symbol-180.png","./symbol-192.png","./symbol-512.png"];

// Erst wenn alles vollständig geladen ist, wird die neue Fassung gültig. Sonst bleibt die alte.
self.addEventListener("install",e=>e.waitUntil(
  caches.open(LAGER).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:"reload"})))).then(()=>self.skipWaiting())));

self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith(VORNE)&&k!==LAGER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(LAGER).then(c=>c.match(r.mode==="navigate"?"./index.html":r,{ignoreSearch:true})).then(a=>a||fetch(r)));
});
