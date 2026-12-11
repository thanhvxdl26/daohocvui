const C='dao-hoc-vui-v22';
const FILES=['./','./index.html','./islands.css','./fonts/nunito-vi.woff','./img/learning-islands.webp','./img/game-park.webp','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  /* Video: không lưu vào bộ nhớ máy của bé (file lớn, trình duyệt tải từng đoạn) */
  if(u.origin!==location.origin||u.pathname.includes('/video/')||e.request.headers.has('range'))return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
