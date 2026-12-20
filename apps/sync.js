/* MH shared sync — same-origin store for the three apps.
   No server, no accounts. Patient/scales keys are never read, written or exported. */
(function () {
  var MIRROR = 'mh:v1';
  var BACKUP = 'mh:v1:backup';
  /* live cross-app: settings + the بنود picks. Same value in every app. */
  /* تقدّم الفلاش كاردس بيتزامن زي الإعدادات: حالة كل كارت هي الحقيقة، وعداد المراجعة
     على أي جهاز بيقرا منها، فالشغل بيمشي معاه من جهاز لجهاز. */
  var SYNCED = ['app_mode_v1', 'egpick_v1', 'crit-pick-v1', 'ad_size',
    'eg-psy-flash-v1', 'eg-antipsych-flash-v1', 'eg-app3-flash-v1',
    /* تقدّم المذاكرة: علامة الصح على كل كارد — بيتزامن وبيتدمج زي الفلاش كاردس */
    'eg-psy-study-v1', 'eg-antipsych-study-v1', 'eg-app3-study-v1',
    'eg-psy-study-sum-v1', 'eg-antipsych-study-sum-v1', 'eg-app3-study-sum-v1'];
  /* مفاتيح التقدم دي بتتدمج كارت بكارت بدل ما تتستبدل: جهاز لسه ما شافش شغل التاني
     مكانش المفروض يمسح اللي اتجاوب عليه. */
  var MERGE_FLASH = {'eg-psy-flash-v1': 1, 'eg-antipsych-flash-v1': 1, 'eg-app3-flash-v1': 1,
    'eg-psy-study-v1': 1, 'eg-antipsych-study-v1': 1, 'eg-app3-study-v1': 1};
  /* per-app progress: never shared live (different content), but it does travel
     in the backup file so a new device keeps it. */
  var EXPORT_KEYS = SYNCED.concat([
    'app_theme_v1:ad', 'app_theme_v1:antipsychotics', 'app_theme_v1:anxiety',
    'egdx_v1', 'eg-psy-flash-v1', 'eg-antipsych-flash-v1', 'eg-app3-flash-v1',
    'eg-antidep-qb-v1', 'eg-antipsych-qb-v1', 'eg-anxiety-qb-v1',
    'eg-psy-study-v1', 'eg-antipsych-study-v1', 'eg-app3-study-v1'
  ]);
  var EXPORT_PREFIX = ['dxw:'];
  var NEVER = /^(patient|patients|scales|visit|visits)/i;
  /* الملاحظات الحرة (تظليل/كتابة حرة في تطبيق AD) محلية افتراضيًا،
     ومابتطلعش على السحابة غير لما المستخدم يفعّلها بنفسه */
  var NOTES_KEY = 'ad_hl_v1', NOTES_FLAG = 'mh:notes';
  function notesOn() { try { return localStorage.getItem(NOTES_FLAG) === '1'; } catch (e) { return false; } }
  function shared(k) { return SYNCED.indexOf(k) >= 0 || (k === NOTES_KEY && notesOn()); }

  function read() {
    try { return JSON.parse(localStorage.getItem(MIRROR) || '{}') || {}; } catch (e) { return {}; }
  }
  function write(o) {
    try { localStorage.setItem(MIRROR, JSON.stringify(o)); return true; } catch (e) { return false; }
  }
  function allowed(k) { return !NEVER.test(k); }

  function flashObj(v) { try { var j = JSON.parse(v); return (j && j.cards) ? j : null; } catch (e) { return null; } }
  /* مقارنة الكروت نفسها بس (من غير pos): ترتيب المفاتيح مش مهم، والفروق في pos
     مش سبب كافي لكتابة ولا لريپينت */
  function flashSame(x, y) {
    var a = flashObj(x), b = flashObj(y);
    if (!a || !b) return false;
    var ka = Object.keys(a.cards).sort(), kb = Object.keys(b.cards).sort();
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (ka[i] !== kb[i]) return false;
      if (JSON.stringify(a.cards[ka[i]]) !== JSON.stringify(b.cards[kb[i]])) return false;
    }
    return true;
  }
  /* دمج حالة الكروت: كل كارت بياخد نسخته الأحدث (last)، ومفيش كارت بيضيع */
  function mergeFlash(aStr, bStr) {
    var a = flashObj(aStr), b = flashObj(bStr);
    if (!a) return bStr;
    if (!b) return aStr;
    var pick = {}, ids = {};
    [a.cards, b.cards].forEach(function (src) {
      Object.keys(src || {}).forEach(function (id) {
        ids[id] = 1;
        var c = src[id] || {}, p = pick[id];
        if (!p || (c.last || 0) > (p.last || 0)) pick[id] = c;
      });
    });
    var out = { v: 1, cards: {} };
    Object.keys(ids).sort().forEach(function (id) { out.cards[id] = pick[id]; });
    var pa = a.pos == null ? null : a.pos, pb = b.pos == null ? null : b.pos;
    if (pa == null) out.pos = pb;
    else if (pb == null) out.pos = pa;
    else out.pos = JSON.stringify(pa) <= JSON.stringify(pb) ? pa : pb;   /* نفس النتيجة على كل الأجهزة */
    return JSON.stringify(out);
  }

  /* publish a local key into the mirror */
  function publish(k, val) {
    if (!allowed(k)) return;
    var m = read();
    m[k] = { v: val == null ? null : String(val), t: Date.now() };
    write(m);
  }

  /* adopt mirror values that are newer than what this page already applied */
  var applied = {};
  function pull() {
    var m = read(), changed = [];
    SYNCED.forEach(function (k) {
      if (!allowed(k)) return;
      var e = m[k];
      if (!e || e.v == null) return;
      if (applied[k] === e.t) return;
      applied[k] = e.t;
      if (localStorage.getItem(k) !== e.v) { localStorage.setItem(k, e.v); changed.push(k); }
    });
    return changed;
  }

  /* seed the mirror from whatever this app already has stored */
  function seed() {
    var m = read(), dirty = false;
    SYNCED.forEach(function (k) {
      if (!allowed(k)) return;
      var v = localStorage.getItem(k);
      if (v != null && !m[k]) { m[k] = { v: v, t: Date.now() }; dirty = true; }
    });
    if (dirty) write(m);
  }

  window.addEventListener('storage', function (e) { if (e.key === MIRROR) pull(); });

  /* الثيم لكل تطبيق لوحده: نفس مفتاح التطبيقات بيتحوّل لمفتاح خاص بكل تطبيق */
  var APP = location.pathname.indexOf('/apps/ad/') === 0 ? 'ad'
    : location.pathname.indexOf('/apps/anxiety/') === 0 ? 'anxiety'
    : location.pathname.indexOf('/apps/antipsychotics/') === 0 ? 'antipsychotics' : '';
  var THEME_KEY = 'app_theme_v1';
  function themeKey() { return THEME_KEY + ':' + (APP || 'other'); }
  function mapKey(k) {
    if (k === THEME_KEY) return themeKey();
    if (APP === 'ad' && k === 'ad_mode') return 'app_mode_v1'; /* الوضع فاتح/غامق مشترك */
    return k;
  }

  var ANXIETY = location.pathname.indexOf('/apps/anxiety/') === 0;
  var K_OLD = 'eg-antipsych-qb-v1', K_NEW = 'eg-anxiety-qb-v1';

  /* keep writes made by this app's own code in the mirror.
     Patch the prototype, never the localStorage object itself: assigning
     localStorage.setItem would store a real key called "setItem". */
  var protoSet = Storage.prototype.setItem;
  if (!protoSet.__mhPatched) {
    Storage.prototype.setItem = function (k, v) {
      if (this === window.localStorage) k = mapKey(k);
      if (this === window.localStorage && ANXIETY && k === K_OLD) k = K_NEW;
      protoSet.call(this, k, v);
      if (this === window.localStorage && shared(k)) {
        publish(k, MERGE_FLASH[k] ? mergeFlash((read()[k] || {}).v, v) : v);
        try { window.dispatchEvent(new CustomEvent('mh:local', { detail: { key: k } })); } catch (e) {}
      }
    };
    Storage.prototype.setItem.__mhPatched = true;
  }
  var rawSet = function (k, v) { protoSet.call(localStorage, k, v); };

  /* The anxiety app used to write its quiz progress into the antipsychotics
     app's key (eg-antipsych-qb-v1), so one overwrote the other. On the anxiety
     app we redirect that key to its own, and migrate the old value once. */
  var protoGet = Storage.prototype.getItem;
  if (!protoGet.__mhMap) {
    Storage.prototype.getItem = function (k) {
      if (this === window.localStorage) k = mapKey(k);
      return protoGet.call(this, k);
    };
    Storage.prototype.getItem.__mhMap = true;
  }
  /* ترحيل مرة واحدة: الثيم القديم المشترك يتنسخ لمفتاح التطبيق */
  try {
    if (protoGet.call(localStorage, themeKey()) == null) {
      var oldTheme = protoGet.call(localStorage, THEME_KEY);
      if (oldTheme != null) protoSet.call(localStorage, themeKey(), oldTheme);
    }
  } catch (e) {}

  if (ANXIETY) {
    if (!protoGet.__mhGet) {
      Storage.prototype.getItem = function (k) {
        if (this === window.localStorage) { k = mapKey(k); if (k === K_OLD) k = K_NEW; }
        return protoGet.call(this, k);
      };
      Storage.prototype.getItem.__mhGet = true;
    }
    try {
      if (protoGet.call(localStorage, K_NEW) == null) {
        var prev = protoGet.call(localStorage, K_OLD);
        if (prev != null) protoSet.call(localStorage, K_NEW, prev);
      }
    } catch (e) {}
  }

  window.MH = {
    version: 1,
    notesShared: notesOn,
    setNotesShared: function (on) {
      try {
        if (on) localStorage.setItem(NOTES_FLAG, '1'); else localStorage.removeItem(NOTES_FLAG);
      } catch (e) {}
      if (on) {
        var v = localStorage.getItem(NOTES_KEY);
        if (v != null) { publish(NOTES_KEY, v); try { window.dispatchEvent(new CustomEvent('mh:local', { detail: { key: NOTES_KEY } })); } catch (e) {} }
      }
      return notesOn();
    },
    keys: SYNCED.slice(),
    refresh: pull,
    exportObject: function () {
      var out = { app: 'salah-psych', schema: 1, exported_at: new Date().toISOString(), data: {} };
      var m = read();
      var all = EXPORT_KEYS.concat(Object.keys(m));
      for (var i = 0; i < localStorage.length; i++) {
        var lk = localStorage.key(i);
        if (EXPORT_PREFIX.some(function (p) { return lk.indexOf(p) === 0; })) all.push(lk);
      }
      all.forEach(function (k) {
        if (!allowed(k)) return;
        var v = localStorage.getItem(k);
        if (v == null && m[k]) v = m[k].v;
        if (v != null && !(k in out.data)) out.data[k] = v;
      });
      return out;
    },
    exportFile: function () {
      var o = this.exportObject();
      var d = new Date(), name = 'salah-psych-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
      var b = new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click();
      return name;
    },
    preview: function (obj) {
      if (!obj || obj.schema !== 1 || !obj.data) return { ok: false, reason: 'مش ملف نسخة احتياطية من التطبيقات' };
      var keys = Object.keys(obj.data).filter(allowed);
      return { ok: true, count: keys.length, keys: keys, exported_at: obj.exported_at || '' };
    },
    importObject: function (obj, mode) {
      var p = this.preview(obj);
      if (!p.ok) return p;
      var bk = {};
      Object.keys(obj.data).forEach(function (k) {
        if (!allowed(k)) return;
        if (mode === 'replace' || localStorage.getItem(k) == null) { bk[k] = localStorage.getItem(k); localStorage.setItem(k, obj.data[k]); }
      });
      rawSet(BACKUP, JSON.stringify({ at: Date.now(), keys: bk }));
      return { ok: true, written: p.count, mode: mode || 'merge' };
    }
  };

  /* the cloud layer applies remote values through this, then the apps re-read */
  window.MH_APPLY = function (key, val, t) {
    if (!allowed(key) || !shared(key)) return false;
    var m = read();
    var v = val == null ? null : String(val);
    if (MERGE_FLASH[key]) {
      /* دمج مش استبدال: القيمة الجاية ممكن تكون من جهاز لسه ما شافش شغل الجهاز ده */
      if (v == null) return false;
      var mine = protoGet.call(localStorage, key);
      v = mergeFlash(mine, v);
      if (flashSame(mine, v)) { if (m[key]) applied[key] = m[key].t; return false; }  /* نفس الكروت: مفيش كتابة ولا ريپينت */
      var mo = flashObj(mine), vo = flashObj(v);
      if (mo && mo.pos != null && vo) { vo.pos = mo.pos; v = JSON.stringify(vo); }   /* pos يفضل بتاع الجهاز ده */
    } else if (m[key] && m[key].t && m[key].t >= t) return false;
    m[key] = { v: v, t: t || Date.now() };
    write(m);
    applied[key] = m[key].t;
    if (v == null) localStorage.removeItem(key); else protoSet.call(localStorage, key, v);
    if (MERGE_FLASH[key]) {
      try { window.dispatchEvent(new CustomEvent('mh:flash', { detail: { key: key } })); } catch (e) {}
    }
    return true;
  };
  window.MH_STATE = function () {
    var m = read(), out = {};
    Object.keys(m).forEach(function (k) { if (allowed(k) && (SYNCED.indexOf(k) >= 0 || k === NOTES_KEY)) out[k] = m[k]; });
    return out;
  };

  seed(); pull();
  /* السحابة بتتحمّل لوحدها من sync.js، فمش محتاجة تعديل في التطبيقات */
  (function () {
    if (window.__mhCloudTag) return;
    window.__mhCloudTag = true;
    var s = document.createElement('script');
    s.src = '/apps/cloud.js?v=5';
    s.async = true;
    (document.head || document.documentElement).appendChild(s);
  })();
})();

/* رجوع للرئيسية: شريط ثابت فوق كل صفحة تطبيق أو نسخة احتياطية (بند ١٥) */
(function () {
  if (location.pathname === '/' || location.pathname === '/index.html') return;
  function add() {
    if (document.getElementById('home-back')) return;
    var a = document.createElement('a');
    a.id = 'home-back';
    a.href = '/';
    a.textContent = '\u2192 رجوع للرئيسية';
    a.setAttribute('aria-label', 'رجوع للصفحة الرئيسية');
    a.style.cssText = 'position:fixed;top:10px;inset-inline-start:12px;z-index:9999;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:8px 14px;border-radius:999px;background:rgba(13,23,39,.92);color:#e8eff9;border:1px solid #24405f;font:600 14px/1.2 Cairo,system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.35);backdrop-filter:blur(6px)';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

/* بند ٥٠: شرايط الفلاتر والتبويبات تتسكرول أفقي بدل ما تطلع برّه الشاشة */
(function () {
  var css = '.chip-scroll-fix:not(html):not(body){overflow-x:auto!important;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:thin;max-width:100%}';
  function add() {
    var st = document.createElement('style'); st.id = 'chip-scroll-fix'; st.textContent = css;
    document.head.appendChild(st);
    var seen = [];
    /* never lock the document: a chip strip inside <body> was putting
       overflow-y:hidden on <body>, and on the second run the helper's own class
       matched [class*="chip"] and pushed it onto <html>, which killed vertical
       scrolling for the whole page. */
    document.documentElement.classList.remove('chip-scroll-fix');
    document.body.classList.remove('chip-scroll-fix');
    var chips = document.querySelectorAll('[class*="chip"]:not(.chip-scroll-fix),[class*="tab"]:not(.chip-scroll-fix)');
    for (var i = 0; i < chips.length; i++) {
      var el = chips[i], p = el.parentElement;
      if (!p || seen.indexOf(p) > -1) continue;
      if (p === document.body || p === document.documentElement) continue;
      if (p.scrollWidth > p.clientWidth + 2) { p.classList.add('chip-scroll-fix'); seen.push(p); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
  window.addEventListener('load', add);
})();

/* تقدّم المذاكرة: طبقة علامة الصح والبروجرس بارس. بتتحمّل من هنا عشان كل التطبيقات
   تاخدها من غير أي تعديل جوه ملفاتها. */
(function () {
  if (window.__stpLoader) return;
  window.__stpLoader = true;
  var s = document.createElement('script');
  s.src = '/apps/study.js?v=2';
  s.async = false;
  (document.head || document.documentElement).appendChild(s);
})();
