const C="dd-v12";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.hostname==="www.gstatic.com"&&u.pathname.indexOf("/firebasejs/")===0){
  e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{
  const net=fetch(r).then(async res=>{if(res.ok){const cp=res.clone();if(m&&(u.pathname.endsWith("/")||u.pathname.endsWith(".html"))){try{const a=await m.clone().text(),b=await cp.clone().text();if(a!==b){const cl=await self.clients.matchAll();cl.forEach(x=>x.postMessage("upd"))}}catch(_){}}c.put(r,cp)}return res}).catch(()=>m);
  return m||net})))});
