const CACHE='sombrela360-cache-v5';
const ASSETS=[
  './','./index.html','./manifest.webmanifest','./service-worker-v5.js','./favicon.ico','./apple-touch-icon.png','./Diseño sin título.jpg',
  './icons/icon-32-v5.png','./icons/icon-48-v5.png','./icons/icon-72-v5.png','./icons/icon-96-v5.png','./icons/icon-120-v5.png','./icons/icon-128-v5.png','./icons/icon-144-v5.png','./icons/icon-152-v5.png','./icons/icon-167-v5.png','./icons/icon-180-v5.png','./icons/icon-192-v5.png','./icons/icon-256-v5.png','./icons/icon-384-v5.png','./icons/icon-512-v5.png'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE&&caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});