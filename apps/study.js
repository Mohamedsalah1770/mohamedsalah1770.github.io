/* study.js — تقدّم المذاكرة: علامة صح على كل كارد، وبروجرس بار لكل تاب وواحد كلي.
   بيستخدم نفس متزامنة sync.js (مفاتيح SYNCED) — مفيش أي طريقة مزامنة تانية.
   تاب الرسومات مستثنى زي ما اتطلب. */
(function () {
  'use strict';
  if (window.__stpInit) return;
  window.__stpInit = true;

  var P = location.pathname;
  var APP = P.indexOf('/apps/ad/') === 0 ? 'ad'
    : P.indexOf('/apps/anxiety/') === 0 ? 'anxiety'
    : P.indexOf('/apps/antipsychotics/') === 0 ? 'antipsychotics' : '';

  var CFG = {
    ad: {
      key: 'eg-psy-study-v1', sum: 'eg-psy-study-sum-v1',
      views: {
        cards:   { ar: 'بطاقات الأدوية', sel: '#app .card', one: 1, tot: function () { return cnt('DRUGS'); },
                   id: function () { return navDrug(); } },
        compare: { ar: 'الجداول', sel: '#app .card', dom: 1, tot: function () { return 16; } },
        crit:    { ar: 'معايير التشخيص', sel: '#app .card.cr-card', tot: function () { return cnt('CRIT'); } },
        algo:    { ar: 'الخوارزميات', sel: '#app .card', need: '.algo-node', tot: function () { return cnt('ALGOS'); } },
        ladder:  { ar: 'سلم الجرعات', sel: '#app .card', tot: function () { return 6; } }
      }
    },
    anxiety: {
      key: 'eg-app3-study-v1', sum: 'eg-app3-study-sum-v1',
      views: {
        cards:   { ar: 'بطاقات الأدوية', sel: '#app .card', one: 1, tot: function () { return cnt('DRUGS'); },
                   id: function () { return navDrug(); } },
        compare: { ar: 'الجداول', sel: '#app .card', dom: 1, tot: function () { return 16; } },
        crit:    { ar: 'معايير التشخيص', sel: '#app .card.cr-card', tot: function () { return cnt('CRIT'); } },
        algo:    { ar: 'الخوارزميات', sel: '#app .card', need: '.algo-node', tot: function () { return cnt('ALGOS'); } }
      }
    },
    antipsychotics: {
      key: 'eg-antipsych-study-v1', sum: 'eg-antipsych-study-sum-v1',
      views: {
        cards:   { ar: 'بطاقات الأدوية', sel: '#app .card', one: 1, tot: function () { return cnt('DRUGS'); },
                   id: function () { return navDrug(); } },
        compare: { ar: 'الجداول', sel: '#app .card', dom: 1, tot: function () { return 16; } },
        crit:    { ar: 'معايير التشخيص', sel: '#app .card.cr-card', tot: function () { return cnt('CRIT'); } },
        algo:    { ar: 'الخوارزميات', sel: '#app .card', need: '.algo-node', tot: function () { return cnt('ALGOS'); } }
      }
    }
  };

  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD.charAt(+d); }); }
  function cnt(name) {
    try {
      if (name === 'DRUGS' && typeof DRUGS !== 'undefined') return DRUGS.length;
      if (name === 'CRIT' && typeof DATA !== 'undefined' && DATA.CRIT) return DATA.CRIT.length;
      if (name === 'ALGOS' && typeof ALGOS !== 'undefined') return ALGOS.length;
    } catch (e) {}
    return 0;
  }
  function navDrug() {
    try { if (typeof NAV !== 'undefined' && NAV && NAV.drug) return 'cards:' + NAV.drug; } catch (e) {}
    return null;
  }
  function hash(s) {
    s = String(s || '').replace(/[\u200e\u200f\u00a0]/g, ' ').replace(/\s+/g, ' ').trim();
    var h = 5381, i;
    for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function titleOf(el) {
    var t = el.querySelector('.cr-head-en') || el.querySelector('.card-title') || el.querySelector('.lad-head');
    return t ? t.textContent : '';
  }

  /* ---------- ستايل ---------- */
  var css = document.createElement('style');
  css.id = 'stp-css';
  css.textContent =
    '.stp-line{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;overflow:hidden;' +
    'max-width:1180px;margin:0 auto;padding:0 14px;font:700 11.5px/1.2 Cairo,system-ui,sans-serif;color:var(--text-secondary,#9aa7bd)}' +
    '.stp-line-all{margin:8px auto 6px}' +
    '.stp-line-tab{margin:6px auto 10px}' +
    '.stp-lab{flex:0 0 auto;white-space:nowrap;max-width:42vw;overflow:hidden;text-overflow:ellipsis}' +
    '.stp-track{flex:1 1 40px;min-width:40px;height:7px;border-radius:999px;background:var(--bg-subtle,#1b2433);border:1px solid var(--border-color,#243049);overflow:hidden}' +
    '.stp-fill{display:block;height:100%;width:0;border-radius:999px;background:var(--primary,#4f8cff);transition:width .25s ease}' +
    '.stp-num{flex:0 0 auto;color:var(--text-primary,#e8eff9);font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.stp-today{flex:0 0 auto;color:var(--success,#12b76a);white-space:nowrap}' +
    '.stp-host{position:relative}' +
    '.stp-gutter{padding-inline-start:38px !important}' +
    '.stp-cb{position:absolute;inset-inline-start:12px;top:14px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;' +
    'padding:0;border-radius:9px;border:2px solid var(--border-strong,#3a4a66);background:var(--bg-elevated,#131b2a);' +
    'color:transparent;cursor:pointer;z-index:4;-webkit-tap-highlight-color:transparent;touch-action:manipulation;box-sizing:border-box}' +
    '.stp-cb .stp-tick{font:900 17px/1 system-ui,sans-serif;transform:translateY(-1px)}' +
    '.stp-cb.stp-on{background:var(--success,#12b76a);border-color:var(--success,#12b76a);color:#fff}' +
    '.stp-cb:active{transform:scale(.94)}' +
    '.stp-find{outline:3px solid var(--primary,#4f8cff);outline-offset:3px}' +
    '.stp-hp{display:flex;align-items:center;gap:8px;margin-top:8px}' +
    '.stp-hp-track{flex:1 1 auto;height:6px;border-radius:999px;background:rgba(120,140,180,.25);overflow:hidden}' +
    '.stp-hp-fill{display:block;height:100%;border-radius:999px;background:#4f8cff}' +
    '.stp-hp-num{font:700 12px/1 Cairo,system-ui,sans-serif;color:inherit;opacity:.85}' +
    '.stp-prog{margin:0 0 12px;padding:12px 13px;border:1px solid var(--bd,#243049);border-radius:var(--r-card,16px);background:var(--card,#111827)}' +
    '.stp-phead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}' +
    '.stp-ph{margin:0;font-size:13.5px;font-weight:800;color:var(--tx,#e6edf7)}' +
    '.stp-ptoday{font-size:11.5px;font-weight:700;color:var(--acc,#8b5cf6);white-space:nowrap}' +
    '.stp-pbig{display:flex;align-items:center;gap:10px;margin-bottom:10px}' +
    '.stp-pbignum{font-size:24px;font-weight:800;line-height:1;color:var(--acc,#8b5cf6);min-width:52px;text-align:center}' +
    '.stp-ptrack{flex:1 1 auto;min-width:40px;height:7px;border-radius:999px;background:rgba(120,140,180,.22);overflow:hidden;display:block}' +
    '.stp-pbigtrack{height:9px}' +
    '.stp-pfill{display:block;height:100%;border-radius:999px;background:var(--acc,#8b5cf6)}' +
    '.stp-pof{font-size:11.5px;font-weight:700;color:var(--mut,#94a3b8);white-space:nowrap}' +
    '.stp-plist{display:flex;flex-direction:column;gap:7px}' +
    '.stp-prow{display:flex;align-items:center;gap:8px;text-decoration:none;color:var(--tx,#e6edf7);font-size:12px;font-weight:700}' +
    '.stp-par{flex:0 0 auto;max-width:44%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.stp-pnum{flex:0 0 auto;font-size:12px;color:var(--acc,#8b5cf6);min-width:34px;text-align:left}' +
    '.stp-secbar{margin:0 0 12px;padding:10px 12px;border:1px solid var(--bd,#243049);border-radius:var(--r-card,16px);background:var(--card,#111827)}' +
    '.stp-srow{display:flex;align-items:center;gap:9px;flex-wrap:nowrap}' +
    '.stp-srow2{margin-top:8px;justify-content:space-between}' +
    '.stp-slab{flex:0 0 auto;font-size:12px;font-weight:800;color:var(--tx,#e6edf7)}' +
    '.stp-strack{flex:1 1 40px;min-width:40px;height:8px;border-radius:20px;background:var(--src-bg,rgba(120,140,180,.22));overflow:hidden;display:block}' +
    '.stp-sfill{display:block;height:100%;border-radius:20px;background:var(--acc,#8b5cf6);transition:width .25s}' +
    '.stp-stxt{flex:0 0 auto;font-size:11.5px;font-weight:700;color:var(--mut,#94a3b8);white-space:nowrap}' +
    '.stp-resume{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:var(--acc,#8b5cf6);color:#fff;text-decoration:none;font-size:12px;font-weight:800}' +
    '.stp-week{font-size:11.5px;font-weight:700;color:var(--mut,#94a3b8);white-space:nowrap}' +
    '.stp-ibar{display:flex;align-items:center;gap:8px;margin-top:7px}' +
    '.stp-ibar-track{flex:1 1 40px;min-width:40px;height:6px;border-radius:20px;background:rgba(120,140,180,.22);overflow:hidden;display:block}' +
    '.stp-ibar-fill{display:block;height:100%;border-radius:20px;background:var(--acc,#8b5cf6)}' +
    '.stp-ibar-txt{flex:0 0 auto;font-size:11px;font-weight:700;color:var(--mut,#94a3b8);white-space:nowrap}' +
    '.stp-ibar.stp-off .stp-ibar-txt{opacity:.65}';
  (document.head || document.documentElement).appendChild(css);

  /* ---------- الصفحة الرئيسية: نسبة على كارت التطبيق ---------- */
  if (!APP) { homePct(); return; }

  var C = CFG[APP];
  if (!C) return;
  var VIEWS = C.views;

  /* ---------- المخزن ---------- */
  function load() {
    var j = null;
    try { j = JSON.parse(localStorage.getItem(C.key) || 'null'); } catch (e) {}
    if (!j || !j.cards) j = { v: 1, cards: {} };
    return j;
  }
  function save(o) { try { localStorage.setItem(C.key, JSON.stringify(o)); } catch (e) {} }
  function isDone(o, id) { var c = o.cards[id]; return !!(c && c.d); }
  function setDone(id, on) {
    var o = load();
    o.cards[id] = { last: Date.now(), d: on ? 1 : 0 };
    save(o);
  }
  function midnight() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

  var TOT = {};
  /* إجمالي كل تاب من الداتا من أول لحظة — عشان النسبة الكلية تبقى صح قبل ما يفتح التاب */
  Object.keys(VIEWS).forEach(function (v) { TOT[v] = VIEWS[v].tot ? (VIEWS[v].tot() || 0) : 0; });

  /* ---------- الأشرطة ---------- */
  function ensureStrips() {
    var all = document.getElementById('stp-all');
    if (!all) {
      var hero = document.querySelector('.ophtho-hero-header') || document.querySelector('.hero') || document.querySelector('.hd-hero') || document.querySelector('header.app-header') || document.querySelector('.app-header');
      if (hero && hero.parentNode) {
        all = document.createElement('div');
        all.id = 'stp-all';
        all.className = 'stp-line stp-line-all';
        all.setAttribute('dir', 'rtl');
        all.innerHTML = '<span class="stp-lab">التقدم الكلي</span>' +
          '<span class="stp-track"><span class="stp-fill" id="stp-fill-all"></span></span>' +
          '<span class="stp-num" id="stp-pct-all">٠٪</span><span class="stp-today" id="stp-today"></span>';
        hero.parentNode.insertBefore(all, hero.nextSibling);
      }
    }
    var tab = document.getElementById('stp-tab');
    if (!tab) {
      var bar = document.querySelector('.view-tabs-bar') || (document.getElementById('tabs') || {}).parentNode;
      if (bar && bar.parentNode) {
        tab = document.createElement('div');
        tab.id = 'stp-tab';
        tab.className = 'stp-line stp-line-tab';
        tab.setAttribute('dir', 'rtl');
        tab.innerHTML = '<span class="stp-lab" id="stp-lab-tab">التاب</span>' +
          '<span class="stp-track"><span class="stp-fill" id="stp-fill-tab"></span></span>' +
          '<span class="stp-num" id="stp-num-tab"></span>';
        bar.parentNode.insertBefore(tab, bar.nextSibling);
      }
    }
    return { all: all, tab: tab };
  }

  function curView() {
    var b = document.querySelector('#tabs .view-tab.active');
    return b ? b.dataset.view : '';
  }
  function perView() {
    var o = load(), out = {};
    Object.keys(VIEWS).forEach(function (v) {
      var t = TOT[v] || 0, d = 0;
      Object.keys(o.cards).forEach(function (id) {
        if (id.indexOf(v + ':') === 0 && o.cards[id].d) d++;
      });
      out[v] = { d: d, t: t };
    });
    return out;
  }

  var sumLast = '';
  function writeSum(d, t, today, week) {
    var p = t ? Math.round(d / t * 100) : 0;
    var v = JSON.stringify({ d: d, t: t, p: p, today: today, w: week });
    if (v === sumLast) return;
    sumLast = v;
    try { localStorage.setItem(C.sum, v); } catch (e) {}
  }

  function updateBars() {
    var s = ensureStrips();
    /* الإجماليات من الداتا كل مرة: السكربت بيشتغل قبل ما التطبيق يعرّف ALGOS وغيره */
    Object.keys(VIEWS).forEach(function (k) {
      if (VIEWS[k].dom) return;
      var t = VIEWS[k].tot ? VIEWS[k].tot() : 0;
      if (t) TOT[k] = t;
    });
    var v = curView(), pv = perView(), o = load();
    var dAll = 0, tAll = 0;
    Object.keys(pv).forEach(function (k) { dAll += pv[k].d; tAll += pv[k].t; });
    var pAll = tAll ? Math.round(dAll / tAll * 100) : 0;
    if (s.all) {
      var fa = document.getElementById('stp-fill-all');
      if (fa) fa.style.width = pAll + '%';
      var pa = document.getElementById('stp-pct-all');
      if (pa) pa.textContent = ar(pAll) + '٪';
      var today = 0, mid = midnight();
      Object.keys(o.cards).forEach(function (id) { var c = o.cards[id]; if (c.d && c.last >= mid) today++; });
      var td = document.getElementById('stp-today');
      if (td) td.textContent = today ? 'النهاردة (١٢ لـ ١٢) ' + ar(today) : '';
    }
    if (s.tab) {
      var cur0 = pv[v];
      if (!VIEWS[v] || !cur0 || !cur0.t) { s.tab.style.display = 'none'; }
      else {
        s.tab.style.display = 'flex';
        var cur = cur0;
        var pTab = cur.t ? Math.round(cur.d / cur.t * 100) : 0;
        document.getElementById('stp-lab-tab').textContent = VIEWS[v].ar;
        document.getElementById('stp-fill-tab').style.width = pTab + '%';
        document.getElementById('stp-num-tab').textContent = ar(cur.d) + ' من ' + ar(cur.t);
      }
    }
    var nT = 0, nW = 0, mid = midnight(), wk = Date.now() - 7 * 864e5;
    Object.keys(o.cards).forEach(function (id) {
      var c = o.cards[id];
      if (!c.d) return;
      if (c.last >= mid) nT++;
      if (c.last >= wk) nW++;
    });
    writeSum(dAll, tAll, nT, nW);
  }

  /* ---------- علامة الصح على الكارد ---------- */
  function place(card, cb) {
    var t = card.querySelector('.card-title') || card.querySelector('.lad-head') || card.querySelector('.card-header');
    if (!t) return;
    var cr = card.getBoundingClientRect(), tr = t.getBoundingClientRect();
    var lh = parseFloat(getComputedStyle(t).lineHeight) || 22;
    var top = (tr.top - cr.top) + Math.min(tr.height, lh) / 2 - 15;
    cb.style.top = Math.max(8, Math.round(top)) + 'px';
  }
  function addBox(card, id) {
    var cb = card.querySelector(':scope > .stp-cb');
    if (cb && card.getAttribute('data-stp-id') === id) { paint(cb, id); return; }
    if (cb) cb.parentNode.removeChild(cb);
    card.setAttribute('data-stp-id', id);
    card.classList.add('stp-host');
    var head = card.querySelector('.card-header');
    if (head) head.classList.add('stp-gutter');
    cb = document.createElement('button');
    cb.type = 'button';
    cb.className = 'stp-cb';
    cb.setAttribute('role', 'checkbox');
    cb.setAttribute('data-stp-id', id);
    cb.setAttribute('aria-label', 'خلصت الكارد ده');
    cb.innerHTML = '<span class="stp-tick" aria-hidden="true">✓</span>';
    card.appendChild(cb);
    place(card, cb);
    paint(cb, id);
  }
  function paint(el, id) {
    var on = isDone(load(), id);
    el.setAttribute('aria-checked', on ? 'true' : 'false');
    el.classList.toggle('stp-on', on);
  }

  function decorate() {
    var v = curView(), vc = VIEWS[v];
    if (!vc) { updateBars(); return; }
    var nodes = document.querySelectorAll(vc.sel), items = [], i;
    for (i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (vc.need && !el.querySelector(vc.need)) continue;
      if (!el.querySelector('.card-header')) continue;
      items.push(el);
    }
    if (vc.one) items = items.slice(0, 1);
    for (i = 0; i < items.length; i++) {
      var id = vc.id ? vc.id() : v + ':' + hash(titleOf(items[i]));
      if (!id) continue;
      addBox(items[i], id);
    }
    TOT[v] = vc.dom ? items.length : (vc.tot ? vc.tot() : items.length);
    updateBars();
  }

  /* ---------- التشغيل ---------- */
  document.addEventListener('click', function (e) {
    var cb = e.target && e.target.closest ? e.target.closest('.stp-cb') : null;
    if (!cb) return;
    e.preventDefault();
    e.stopPropagation();
    var id = cb.getAttribute('data-stp-id');
    setDone(id, !isDone(load(), id));
    paint(cb, id);
    updateBars();
  }, true);

  window.addEventListener('mh:local', function (e) { if (!e.detail || e.detail.key === C.key || e.detail.key === C.sum) schedule(); });
  window.addEventListener('mh:flash', function (e) { if (!e.detail || e.detail.key === C.key) schedule(); });
  window.addEventListener('mh:cloud', function () { setTimeout(schedule, 300); });
  var rt = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      var cbs = document.querySelectorAll('.stp-cb');
      for (var i = 0; i < cbs.length; i++) place(cbs[i].parentNode, cbs[i]);
    }, 150);
  });

  var pending = false;
  /* بنزيّن الكاردات في نفس الميكروتاسك بعد الرندر — قبل أول رسم، فمفيش أي قفزة في الشكل */
  function schedule() {
    if (pending) return;
    pending = true;
    try { decorate(); } catch (e) {}
    requestAnimationFrame(function () { pending = false; try { decorate(); } catch (e) {} });
  }
  function watch() {
    var app = document.getElementById('app');
    if (!app) { setTimeout(watch, 200); return; }
    new MutationObserver(schedule).observe(app, { childList: true });
    schedule();
  }

  /* آخر تطبيق فتحه — بيستخدمه زرار «كمّل من عندك» في الرئيسية */
  try { localStorage.setItem('stp:last', JSON.stringify({ href: '/apps/' + APP + '/', ar: (document.querySelector('.ophtho-hero-title') || {}).textContent || '', at: Date.now() })); } catch (e) {}

  /* كمّل من عندك: افتح أول تاب فيه كروت لسه، وعلّم على أول كارت ناقص */
  function mark(el) {
    var card = el.parentNode;
    try { card.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    card.classList.add('stp-find');
    setTimeout(function () { card.classList.remove('stp-find'); }, 3000);
  }
  function firstUndoneDrug() {
    try {
      var o = load();
      for (var i = 0; i < DRUGS.length; i++) if (!isDone(o, 'cards:' + DRUGS[i].id)) return DRUGS[i].id;
    } catch (e) {}
    return null;
  }
  function doResume() {
    var o = load(), v = null;
    Object.keys(VIEWS).forEach(function (k) {
      if (v) return;
      var tot = TOT[k] || 0, d = 0;
      Object.keys(o.cards).forEach(function (id) { if (id.indexOf(k + ':') === 0 && o.cards[id].d) d++; });
      if (tot && d < tot) v = k;
    });
    if (!v) return;
    if (v === 'cards') {
      var id = firstUndoneDrug();
      if (id && typeof navGo === 'function') {
        navGo({ drug: id });
        setTimeout(function () {
          decorate();
          var b2 = document.querySelector('#app .stp-cb[aria-checked="false"]');
          if (b2) mark(b2);
        }, 500);
        return;
      }
    }
    var btn = document.querySelector('#tabs [data-view="' + v + '"]');
    if (btn) btn.click();
    setTimeout(function () {
      decorate();
      var box = document.querySelector('#app .stp-cb[aria-checked="false"]');
      if (box) mark(box);
    }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
  if (location.search.indexOf('stp=resume') >= 0 || location.hash.indexOf('stp-resume') >= 0) {
    /* التطبيق بيرسم كذا مرة وهو بيفتح — بنجرّب لحد ما نلاقي كارت ناقص نعلّم عليه */
    var tries = 0;
    (function again() {
      if (tries++ > 6) return;
      if (document.querySelector('.stp-find')) return;
      doResume();
      setTimeout(again, 1500);
    })();
  }

  /* ---------- الرئيسية: التقدم جوّه تاب المحتوى ---------- */
  function homePct() {
    if (P !== '/' && P.indexOf('/index.html') !== 0) return;
    var APPKEY = { '/apps/ad/': 'eg-psy-study-sum-v1', '/apps/anxiety/': 'eg-app3-study-sum-v1', '/apps/antipsychotics/': 'eg-antipsych-study-sum-v1' };
    function read(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
    function go() {
      var sec = document.getElementById('content');
      if (!sec) return;
      var cards = sec.querySelectorAll('a.card.item');
      var d = 0, t = 0, today = 0, week = 0;
      var rows = [];
      Array.prototype.forEach.call(cards, function (card) {
        var href = card.getAttribute('href') || '';
        if (href.indexOf('/apps/') !== 0 && href.indexOf('/lessons/') !== 0) return;
        var s = APPKEY[href] ? read(APPKEY[href]) : null;
        var on = !!(s && s.t);
        if (on) { d += s.d || 0; t += s.t || 0; today += s.today || 0; week += s.w || 0; }
        rows.push({ card: card, s: s, on: on });
      });
      var p = t ? Math.round(d / t * 100) : 0;

      /* بار لكل عنصر تحت عنوانه */
      rows.forEach(function (r) {
        if (r.card.querySelector('.stp-ibar')) return;
        var h = r.card.querySelector('.card-h');
        if (!h) return;
        var el = document.createElement('span');
        el.className = 'stp-ibar' + (r.on ? '' : ' stp-off');
        el.innerHTML = r.on
          ? '<span class="stp-ibar-track"><span class="stp-ibar-fill" style="width:' + (r.s.p || 0) + '%"></span></span>' +
            '<span class="stp-ibar-txt">' + ar(r.s.d || 0) + ' من ' + ar(r.s.t || 0) + ' · ' + ar(r.s.p || 0) + '٪</span>'
          : '<span class="stp-ibar-track"></span><span class="stp-ibar-txt">لسه مفيش تتبع</span>';
        h.parentNode.insertBefore(el, h.nextSibling);
      });

      /* بار القسم فوق الكل + زرار كمّل من عندك + آخر ٧ أيام */
      if (!document.getElementById('stp-secbar')) {
        var sub = sec.querySelector('.sec-sub');
        var box = document.createElement('div');
        box.id = 'stp-secbar';
        box.className = 'stp-secbar';
        box.setAttribute('dir', 'rtl');
        var last = read('stp:last');
        box.innerHTML =
          '<div class="stp-srow"><span class="stp-slab">تقدّم المحتوى</span>' +
            '<span class="stp-strack"><span class="stp-sfill" style="width:' + p + '%"></span></span>' +
            '<span class="stp-stxt">' + (t ? ar(d) + ' من ' + ar(t) + ' · ' + ar(p) + '٪' : 'لسه مفيش تتبع') + '</span></div>' +
          '<div class="stp-srow stp-srow2">' +
            (last && last.href ? '<a class="stp-resume" href="' + last.href + '?stp=resume">كمّل من عندك' + (last.ar ? ' · ' + last.ar.replace(/—.*$/, '').trim() : '') + '</a>' : '') +
            '<span class="stp-week">' + (week ? ar(week) + ' كارت في آخر ٧ أيام' : '') + '</span>' +
          '</div>';
        if (sub && sub.parentNode) sub.parentNode.insertBefore(box, sub.nextSibling);
        else sec.insertBefore(box, sec.firstChild);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
    setTimeout(go, 300);
    setTimeout(go, 1200);
  }

  /* بعض الصفحات بتبني الهيدر متأخر: بنعيد المحاولة شوية لحد ما الشريط الكلي يلاقي مكانه */
  (function retryStrips() {
    if (!APP) return;
    var n = 0;
    var t = setInterval(function () {
      n++;
      if (!document.getElementById('stp-all')) { try { updateBars(); } catch (e) {} }
      if (n > 150) clearInterval(t);
    }, 600);
  })();
})();
