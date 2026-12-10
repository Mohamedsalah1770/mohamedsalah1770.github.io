// Service worker للهَب على /. نسخة الكاش salah-hub-v7-pin2.
// القواعد:
// - أي صفحة (navigation): نت بس، ومفيش رجوع للكاش خالص — عشان ما تفتحش نسخة قديمة أبدًا.
// - أي ملف بيانات (links.json / changelog.json / content-updates.json / reports/*.json): نت الأول، والكاش بس لو النت وقع.
// - الأيقونات والملفات الثابتة: كاش الأول مع تحديث في الخلفية.
// - التثبيت بيكاش كل ملف لوحده: أي 404 في ملف واحد ما يوقفش تفعيل الـ worker الجديد.
const BUILD = 'v7-pin2';
const CACHE = 'salah-hub-' + BUILD;
const SHELL = [
  '/links/links.json',
  '/changelog.json',
  '/content-updates.json',
  '/reports/live.json',
  '/reports/status.json',
  '/manifest.webmanifest',
  '/icons/icon.svg',
];
// دي مساحات مش بتاعتنا — التطبيقات والدروس بيحكموا نفسهم
const OTHERS = ['/apps/', '/lessons/'];

// بصمة النسخة: بنحطها في الصفحة نفسها عشان نقدر نشوف من الدوم أي نسخة شغالة على الجهاز
const GUARD = '<script>try{(function(){function go(){try{var r=document.getElementById("live");if(!r)return;var y=0,raf=0,fixed=false;function now(){raf=0;var d=r.getBoundingClientRect().top,ny=y-d;if(Math.abs(ny)<0.5)ny=0;if(Math.abs(ny-y)>0.5){y=ny;r.style.transform=ny?"translateY("+ny+"px)":"";}if(!fixed&&r.getBoundingClientRect().top<-1){var h=Math.round(r.getBoundingClientRect().height)||34;r.style.setProperty("position","fixed","important");r.style.setProperty("top","0","important");r.style.setProperty("left","0","important");r.style.setProperty("right","0","important");r.style.setProperty("transform","none","important");var sp=document.getElementById("__pinspacer");if(!sp){sp=document.createElement("div");sp.id="__pinspacer";sp.style.cssText="height:"+h+"px;flex:none";if(r.parentNode)r.parentNode.insertBefore(sp,r.nextSibling);}fixed=true;}window.__pinDebug={top:Math.round(r.getBoundingClientRect().top*10)/10,applied:y,fixed:fixed,at:Date.now()};}function q(){if(!raf)raf=requestAnimationFrame(now);}document.addEventListener("scroll",q,{passive:true,capture:true});addEventListener("resize",q);addEventListener("orientationchange",function(){y=0;r.style.transform="";setTimeout(q,150);setTimeout(q,600);});if(window.visualViewport){visualViewport.addEventListener("resize",q);visualViewport.addEventListener("scroll",q);}q();}catch(e){window.__pinDebug={error:String(e)};}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})()}catch(e){}</script>';
const CSSFIX = '<style id="__swfix">html,body{transform:none!important;filter:none!important;perspective:none!important;will-change:auto!important;contain:none!important}body.live-dismissed #live{position:sticky!important;top:0!important;height:0!important;min-height:0!important}body.live-dismissed #live-show{position:fixed!important;top:6px!important;left:6px!important;right:auto!important;bottom:auto!important;z-index:61!important}</style>';
const DBG = '<script>try{(function(){function go(){try{var d=document.createElement("div");d.id="__dbg";d.style.cssText="position:fixed;left:0;right:0;top:34px;z-index:2147483647;font:10px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;color:#8b96a8;background:rgba(0,0,0,.6);padding:2px 5px;pointer-events:none;direction:ltr;text-align:left";(document.body||document.documentElement).appendChild(d);function upd(){try{var r=document.getElementById("live");var pd=window.__pinDebug||{};var t=r?Math.round(r.getBoundingClientRect().top):"noLive";var a=r&&r.style.transform?r.style.transform:"none";d.textContent="t="+t+" a="+a+" b="+(document.documentElement.getAttribute("data-build")||"?")+" s="+Math.round(window.scrollY)+" fx="+(pd.fixed?"1":"0")+(pd.error?" E="+pd.error:"");}catch(e){d.textContent="err "+e;}}document.addEventListener("scroll",upd,{passive:true,capture:true});window.addEventListener("resize",upd);setInterval(upd,600);upd();}catch(e){}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})()}catch(e){}</script>';
const STAMP = '<script>document.documentElement.setAttribute("data-build","' + BUILD + '");</script>';

async function stampDoc(res) {
  try {
    if (!res || !res.ok) return res;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('text/html')) return res;
    const text = await res.text();
    const m = text.match(/<head[^>]*>/i);
    const at = m ? m.index + m[0].length : 0;
    const out = text.slice(0, at) + STAMP + CSSFIX + GUARD + DBG + text.slice(at);
    const h = new Headers(res.headers);
    h.delete('content-length');
    h.delete('content-encoding');
    return new Response(out, { status: res.status, statusText: res.statusText, headers: h });
  } catch (err) {
    return res;
  }
}

const OFFLINE =
  '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1"><title>مفيش نت</title>' +
  '<body style="background:#0b1220;color:#e6edf7;font:16px/1.6 system-ui,sans-serif;padding:2rem;text-align:center">' +
  '<p>مفيش نت دلوقتي. جرّب تاني أول ما الاتصال يرجع.</p></body></html>';

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      await Promise.all(
        SHELL.map(async (u) => {
          try {
            const res = await fetch(new Request(u, { cache: 'reload' }));
            if (res && res.ok) await c.put(u, res.clone());
          } catch (err) {
            /* ملف واحد بايظ ما يمنعش التفعيل */
          }
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      await self.clients.claim();
      // بنستنى شوية قبل ما نمسح الكاش القديم: لو صفحة كانت بتتحمّل وقت التبديل،
      // الـ worker القديم لسه بيكتب في الكاش بتاعه، ومسحه في اللحظة دي بيعلّق التحميل.
      await new Promise((r) => setTimeout(r, 8000));
      try {
        const keys = await caches.keys();
        await Promise.all(
          keys.filter((k) => k.startsWith('salah-hub-') && k !== CACHE).map((k) => caches.delete(k))
        );
      } catch (err) {
        /* التنضيف ما يفشّلش التفعيل */
      }
    })()
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (OTHERS.some((p) => u.pathname.startsWith(p))) return;

  const isDoc = r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html');

  if (isDoc) {
    // نت بس — مفيش نسخة قديمة من الكاش
    e.respondWith(
      (async () => {
        try {
          return await stampDoc(await fetch(new Request(r, { cache: 'no-store' })));
        } catch (err) {
          return new Response(OFFLINE, {
            status: 503,
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
          });
        }
      })()
    );
    return;
  }

  const isData =
    u.pathname === '/links/links.json' ||
    u.pathname === '/changelog.json' ||
    u.pathname === '/content-updates.json' ||
    u.pathname === '/reports/live.json' ||
    u.pathname === '/reports/status.json';

  e.respondWith(
    (async () => {
      const c = await caches.open(CACHE);
      if (isData) {
        try {
          const res = await fetch(r, { cache: 'no-store' });
          if (res && res.ok) c.put(r, res.clone());
          return res;
        } catch (err) {
          const hit = await c.match(r, { ignoreSearch: true });
          if (hit) return hit;
          throw err;
        }
      }
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) {
        fetch(r)
          .then((res) => {
            if (res && res.ok) c.put(r, res.clone());
          })
          .catch(() => {});
        return hit;
      }
      const res = await fetch(r);
      if (res && res.ok) c.put(r, res.clone());
      return res;
    })()
  );
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'build' && e.source) {
    e.source.postMessage({ type: 'build', build: BUILD });
  }
});
