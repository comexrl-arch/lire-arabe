// Hors ligne : garde l'appli et les sons déjà écoutés.
importScripts('audio-list.js');
const V='lire-arabe-v16', A='lire-arabe-audio-1', CORE=['./','index.html','data.js','data2.js','data3.js','data4.js','data5.js','data6.js','data7.js','data8.js','data9.js','hw.js','scenes.js','pics.js','gloss.js','quran.js','schemes.js','fonts/NotoNaskhArabic.woff2','fonts/ArefRuqaa.woff2','fonts/ScheherazadeNew.woff2','fonts/Amiri.woff2','fonts/Lateef.woff2','audio-list.js','manifest.webmanifest','icon.svg','mosquee.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));}return res;}).catch(()=>r)));});
const precache=()=>caches.open(A).then(async c=>{const have=new Set((await c.keys()).map(r=>new URL(r.url).pathname.split('/').pop()));for(const f of self.AUDIO_FILES){if(have.has(f.split('/').pop()))continue;try{const r=await fetch(f);if(r.ok)await c.put(f,r);}catch(e){}}});
self.addEventListener('message',e=>{if(e.data==='audio')e.waitUntil(precache());});
