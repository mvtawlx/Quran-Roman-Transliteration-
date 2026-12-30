const F=['./','index.html','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open('shell').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
