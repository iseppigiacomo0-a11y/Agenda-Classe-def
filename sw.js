const C='int4bs-v5',S=['./','index.html','manifest.webmanifest','icon-192.png','vendor/supabase.js','font/Inter-400.woff2','font/Inter-500.woff2','font/Inter-600.woff2','font/Inter-700.woff2','font/Inter-800.woff2','font/Manrope-600.woff2','font/Manrope-700.woff2','font/Manrope-800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(S)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
self.addEventListener('push',e=>{let d={title:'Interrogazioni',body:''};try{if(e.data)d=e.data.json()}catch(err){}
e.waitUntil(self.registration.showNotification(d.title||'Interrogazioni',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
