/* يعمل دون اتصال: يحفظ واجهة الموقع وكل صفحة تُفتح */
const V='wiratha-v3',SHELL=['./','index.html','assets/css/style.css?v=3','assets/js/app.js?v=3','assets/js/models.js?v=3','assets/fonts/NotoSansArabic-Regular.woff2','assets/fonts/NotoSansArabic-Bold.woff2','assets/img/icon.svg','assets/img/192.png','data/bank.json','data/config.json','app.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return
 const fresh=e.request.mode==='navigate'||u.pathname.includes('/data/')
 e.respondWith(fresh
  ? fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html')))
  : caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})))
})
