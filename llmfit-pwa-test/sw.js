const CACHE='llmfit-pack-v1';
const ASSETS=['.','index.html','marked.umd.js','content.js','manifest.webmanifest',
'icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(
caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(
caches.match(e.request).then(r=>r||fetch(e.request)));});
