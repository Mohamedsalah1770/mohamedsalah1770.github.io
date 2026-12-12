/* ==== term-sweep layer: parentheses around English terms, missing English
   glosses, and «اشرح» explanation chips. Added by Instinct; additive only. ==== */
(function () {
  var P = window.__TSW__ || { chips: [], gloss: [] };
  var CHIP_LABEL = 'اشرح';

  function isLatin(s) { return /[A-Za-z]/.test(s || ''); }
  function isArabic(ch) { return /[\u0621-\u064A]/.test(ch || ''); }

  function skipNode(n) {
    var el = n.parentElement;
    if (!el) return true;
    if (el.closest('script,style,noscript,button,input,select,textarea,code,bdi,svg,.en-term,.math-pill,.generic-pill,.trade-pill,.tag,.pill,.term-unit,.ex-wrap,.np-g,.chain-label,.nb,.atlas-node')) return true;
    var block = el.closest('p,li,td,th,div,h1,h2,h3,h4,h5,h6');
    if (block && (block.textContent || '').replace(/\s+/g, ' ').trim().length < 25) return true;
    return false;
  }

  function textAfter(node, end, win) {
    var s = node.nodeValue.slice(end, end + win);
    var n = node.nextSibling, guard = 0;
    while (s.length < win && n && guard++ < 6) {
      if (n.nodeType === 3) s += n.nodeValue;
      else if (n.nodeType === 1) s += (n.textContent || '');
      n = n.nextSibling;
    }
    return s;
  }

  /* --- 1. add missing English glosses, first occurrence per panel --- */
  function glossPanel(panel) {
    if (!panel || !P.gloss || !P.gloss.length) return 0;
    var made = 0;
    P.gloss.forEach(function (pair) {
      var ar = pair[0], en = pair[1];
      var w = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (!n.nodeValue || n.nodeValue.indexOf(ar) < 0) return NodeFilter.FILTER_REJECT;
          if (skipNode(n)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var n;
      while ((n = w.nextNode())) {
        var i = n.nodeValue.indexOf(ar);
        if (i > 0 && isArabic(n.nodeValue.charAt(i - 1))) continue;
        if (isArabic(n.nodeValue.charAt(i + ar.length))) continue;
        if (isLatin(textAfter(n, i + ar.length, 70))) continue;
        var scope = (n.parentElement && n.parentElement.closest('.fc-face, .qz-card, .rev-row')) || panel;
        if (scope.querySelector('[data-tsg="' + ar + '"]')) { if (scope === panel) return; else continue; }
        var before = n.nodeValue.slice(0, i);
        var rest = n.nodeValue.slice(i + ar.length);
        var span = document.createElement('span');
        span.className = 'en-term';
        span.setAttribute('data-tsg', ar);
        span.textContent = en;
        var parent = n.parentNode, ref = n.nextSibling;
        n.nodeValue = before + ar + ' ';
        parent.insertBefore(span, ref);
        parent.insertBefore(document.createTextNode(rest), ref);
        made++;
        return;
      }
    });
    return made;
  }

  /* --- 2. parentheses around English pills that lack them --- */
  function parens(root) {
    var els = root.querySelectorAll('.en-term:not([data-tsp])');
    var made = 0;
    Array.prototype.forEach.call(els, function (el) {
      if (el.closest('.ex-wrap')) return;
      el.setAttribute('data-tsp', '1');
      var prev = el.previousSibling, next = el.nextSibling;
      var pv = prev && prev.nodeType === 3 ? prev.nodeValue : '';
      var nv = next && next.nodeType === 3 ? next.nodeValue : '';
      if (/[\(\u0028]\s*$/.test(pv)) return;
      if (/^\s*[\)\u0029]/.test(nv)) return;
      made++; /* v9: الهايلايت هو العلامة، مفيش أقواس (بند ٩٠/١٣٤) */
    });
    return made;
  }

  /* --- 3. «اشرح» chips --- */
  /* keep Latin runs (and their parentheses) from breaking the Arabic flow */
  function appendBidi(host, text) {
    var re = /\([^)]*[A-Za-z][^)]*\)/g;
    var last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) host.appendChild(document.createTextNode(text.slice(last, m.index)));
      var b = document.createElement('bdi');
      b.setAttribute('dir', 'ltr');
      b.className = 'ex-ltr';
      b.textContent = m[0];
      host.appendChild(b);
      last = m.index + m[0].length;
    }
    if (last < text.length) host.appendChild(document.createTextNode(text.slice(last)));
  }

  function chipEl(c) {
    var wrap = document.createElement('span');
    wrap.className = 'ex-wrap';
    wrap.setAttribute('data-exc', c.id);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ex-chip-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'exb-' + c.id);
    var lbl = document.createElement('span');
    lbl.textContent = CHIP_LABEL;
    var car = document.createElement('span');
    car.className = 'ex-car';
    car.setAttribute('aria-hidden', 'true');
    car.textContent = '\u25be';
    btn.appendChild(lbl); btn.appendChild(car);
    var body = document.createElement('span');
    body.className = 'ex-body';
    body.id = 'exb-' + c.id;
    c.lines.forEach(function (t) {
      var d = document.createElement('span');
      d.className = 'ex-line';
      appendBidi(d, t);
      body.appendChild(d);
    });
    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var y = window.pageYOffset;
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (open) body.classList.remove('ex-open'); else body.classList.add('ex-open');
      if (window.pageYOffset !== y) {
        var prev = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(window.pageXOffset, y);
        document.documentElement.style.scrollBehavior = prev;
        if (window.pageYOffset !== y) window.scrollTo(0, y);
      }
    });
    wrap.appendChild(btn); wrap.appendChild(body);
    return wrap;
  }

  function placeChips(panel) {
    if (!panel || !P.chips || !P.chips.length) return 0;
    var made = 0;
    P.chips.forEach(function (c) {
      if (panel.querySelector('[data-exc="' + c.id + '"]')) return;
      var outer = (panel.closest && panel.closest('.tab-panel')) || panel;
      var allP = document.querySelectorAll('.tab-panel');
      for (var q = 0; q < allP.length; q++) {
        if (allP[q].textContent.indexOf(c.anchor) >= 0) {
          if (allP[q] !== outer && !allP[q].contains(outer) && !outer.contains(allP[q])) return;
          break;
        }
      }
      var all = panel.querySelectorAll('p,li,td,th,div,h1,h2,h3,h4,h5,h6');
      var best = null, bestLen = 1e9;
      for (var i = 0; i < all.length; i++) {
        var e = all[i];
        if (e.querySelector('.ex-wrap')) continue;
        if (e.textContent.indexOf(c.anchor) < 0) continue;
        var L = e.textContent.length;
        if (L < bestLen) { best = e; bestLen = L; }
      }
      if (!best) return;
      var host = best.closest('p,li,td,th') || best;
      if (!host || !host.parentNode) return;
      var wrap = chipEl(c);
      if (host.parentNode) host.parentNode.insertBefore(wrap, host.nextSibling);
      made++;
    });
    return made;
  }

  function panels() {
    var out = [];
    Array.prototype.forEach.call(document.querySelectorAll('.tab-panel'), function (p) {
      var visible = p.offsetParent !== null || p.classList.contains('active') || !p.hasAttribute('hidden');
      if (visible) out.push(p);
    });
    return out;
  }

  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    try {
      var ps = panels();
      for (var i = 0; i < ps.length; i++) {
        glossPanel(ps[i]);
        placeChips(ps[i]);
      }
    } finally { busy = false; }
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; run(); }, 120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  window.addEventListener('load', schedule);
  document.addEventListener('click', schedule, true);
  try {
    var mo = new MutationObserver(function () { schedule(); });
    mo.observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
})();
