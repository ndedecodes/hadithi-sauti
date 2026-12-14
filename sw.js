const V="hadithi-v16",CORE=["./", "index.html", "manifest.webmanifest", "styles.css", "fx.js", "script.js", "stories/s0.js", "stories/s1.js", "stories/s2.js", "stories/s3.js", "stories/s4.js", "stories/s5.js", "stories/s6.js", "stories/s7.js", "images/icon-192.png", "images/icon-512.png", "images/hero.webp", "images/listen.webp", "images/read.webp", "images/learn.webp", "images/parents.webp", "images/teachers.webp", "images/partners.webp", "images/about.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Cache-first for everything, including Google Fonts, so pages and fonts work offline after the first visit.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n&&(n.ok||n.type==="opaque")){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n}).catch(()=>caches.match("index.html"))))});
