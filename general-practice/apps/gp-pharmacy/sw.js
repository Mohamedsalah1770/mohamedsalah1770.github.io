/* GP pharmacy service worker — offline shell + newest build when online */
const V='v1';
const SHELL='gpp-shell-'+V;
const RUNTIME='gpp-runtime-'+V;
const SCOPE=new URL('./',self.location).href;

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(SHELL);
    try{
      const r=await fetch(SCOPE+'index.html',{cache:'reload'});
      const t=await r.clone().text();
      await c.put(SCOPE+'index.html',r);
      await c.put(SCOPE,new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
      const m=t.match(/url=builds\/[A-Za-z0-9]+\.html/);
      if(m){
        const u=SCOPE+m[0].slice(4);
        const br=await fetch(u,{cache:'reload'});
        if(br&&br.ok) await c.put(u,br);
      }
    }catch(_){}
    self.skipWaiting();
  })());
});

self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const ks=await caches.keys();
    await Promise.all(ks.filter(k=>k.indexOf('gpp-')===0&&k!==SHELL&&k!==RUNTIME).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

async function netFirst(req){
  const rt=await caches.open(RUNTIME);
  const sh=await caches.open(SHELL);
  try{
    const ctrl=new AbortController();
    const t=setTimeout(()=>ctrl.abort(),6000);
    const r=await fetch(req,{signal:ctrl.signal});
    clearTimeout(t);
    if(r&&r.ok){
      rt.put(req,r.clone());
      if(req.mode==='navigate'){
        const u=req.url;
        if(u.indexOf(SCOPE)===0&&(u===SCOPE||u===SCOPE+'index.html')){
          const txt=await r.clone().text();
          const m=txt.match(/url=builds\/[A-Za-z0-9]+\.html/);
          if(m){
            const bu=SCOPE+m[0].slice(4);
            if(bu!==req.url){ fetch(bu,{cache:'reload'}).then(x=>{if(x&&x.ok) sh.put(bu,x);}).catch(()=>{}); }
          }
        }
      }
    }
    return r;
  }catch(_){
    const hit=(await rt.match(req))||(await sh.match(req));
    if(hit) return hit;
    return (await sh.match(SCOPE))||(await sh.match(SCOPE+'index.html'))||
      new Response('<!doctype html><meta name=viewport content="width=device-width"><body style="background:#060c16;color:#e8eff9;font-family:system-ui;padding:28px"><h2>GP pharmacy</h2><p>Offline — open once with internet to store the app.</p></body>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
  }
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  if(req.mode==='navigate'){ e.respondWith(netFirst(req)); return; }
  const d=req.destination;
  if(d==='image'||d==='font'||d==='style'||d==='script'){
    e.respondWith((async()=>{
      const c=await caches.open(RUNTIME);
      const hit=await c.match(req);
      if(hit) return hit;
      try{
        const r=await fetch(req);
        if(r&&(r.ok||r.type==='opaque')) c.put(req,r.clone());
        return r;
      }catch(_){ return new Response('',{status:504,statusText:'offline'}); }
    })());
  }
});
