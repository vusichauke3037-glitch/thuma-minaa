self.addEventListener('install',e=>{ e.waitUntil(caches.open('thuma-v1').then(c=>c.addAll(['thuma-mina.html','logo.png','discussion.jpg','manifest.json']))); });
self.addEventListener('fetch',e=>{ e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))); });
