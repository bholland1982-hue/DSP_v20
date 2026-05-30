const CACHE='dsp-command-v20-fixed-schedule-open-events';
const ASSETS=['./','./index.html','./manifest.json','./service-worker.js','./dsp_logo.png','./dsp-logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dsp-command-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{try{const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}catch(err){} return resp}).catch(()=>caches.match('./index.html'))))});
