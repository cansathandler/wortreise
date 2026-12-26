const CACHE='wortreise-2.5';
const AUDIO_CACHE='wortreise-audio-1';
const FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png',
 'pixelify-sans-latin-400-normal.woff2','pixelify-sans-latin-600-normal.woff2','pixelify-sans-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==AUDIO_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==location.origin)return;
 const isAudio=/\/audio-[\w-]+\.json$/.test(url.pathname),cname=isAudio?AUDIO_CACHE:CACHE;
 e.respondWith(caches.open(cname).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))))});
