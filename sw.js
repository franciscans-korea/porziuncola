// 이름에 판 번호가 붙은 파일은 저장본을 먼저, 나머지는 인터넷을 먼저 쓴다
const C='porziuncola';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','data/meta.json','manifest.webmanifest','icon-180.png','icon-192.png'])));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const keep=async r=>{ if(r.ok&&r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}));} return r; }; // 저장을 기다리지 않고 바로 건넨다
  if(/^\?[0-9a-f]{8}$/.test(u.search)) return e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(keep)));
  // 첫 화면은 주소 뒤에 무엇이 붙든 './' 하나로만 저장한다
  const nav=e.request.mode==='navigate', key=nav?'./':e.request, net=fetch(e.request).then(async r=>{ if(r.status===200){const c=await caches.open(C);try{await c.put(key,r.clone());}catch{}} return r; });
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await caches.match(key)||net)); });
