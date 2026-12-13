

  /* ================= v9 term panel (بند ١٣١–١٣٥) ================= */
  function v9Terms() { return window.V9_TERMS || {}; }
  function v9Panel() {
    var el = document.getElementById('term-panel');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'term-panel';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'false');
    el.setAttribute('aria-label', 'شرح المصطلح');
    document.body.appendChild(el);
    return el;
  }
  function v9CloseTerm() {
    var el = document.getElementById('term-panel');
    if (el) el.classList.remove('open');
  }
  function v9Derive(term) {
    var nodes = document.querySelectorAll('p,li,td,.unit-prose,.unit-def,.unit-block,.mini-case,.safety-note');
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i].textContent || '';
      var idx = t.indexOf(term);
      if (idx < 0) continue;
      var a = Math.max(t.lastIndexOf('.', idx), t.lastIndexOf('؟', idx), t.lastIndexOf('!', idx), t.lastIndexOf('\n', idx));
      var b = t.indexOf('.', idx + term.length);
      var sent = t.slice(a + 1, b > 0 ? b + 1 : idx + 240).trim();
      if (sent.length > 24) return sent;
    }
    return '';
  }
  function v9OpenTerm(term) {
    var D = v9Terms();
    var info = D[term];
    if (!info) {
      var k = term.replace(/^[\(\[]+|[)\]]+$/g, '').replace(/\s+/g, ' ').trim();
      info = D[k];
      if (!info) { for (var kk in D) { if (k.indexOf(kk) === 0 || kk.indexOf(k) === 0) { info = D[kk]; break; } } }
    }
    if (typeof info === 'string') info = { ar: info, src: 'مدخل الشرح في قاموس المصطلحات (v9)' };
    if (info && !String(info.ar || '').trim()) {
      var dd = v9Derive(term);
      info = { ar: dd || 'المصطلح ده مستخدم في نص الدرس.', full: info.full || '',
               src: 'الشرح من نص الدرس نفسه — المدخل المستقل لسه مش مكتوب' };
    }
    if (!info) {
      var d = v9Derive(term);
      info = { ar: (d ? d : 'المصطلح ده مستخدم في الدرس من غير شرح مكتوب لسه.') +
        '<div style="margin-top:6px;font-size:.78rem;color:var(--text-muted)">الشرح ده مأخوذ من نص الدرس نفسه؛ المدخل المستقل لسه مش مكتوب.</div>',
        src: 'من نص الدرس — مدخل الشرح المستقل: لسه' };
    }
    var el = v9Panel();
    var full = info.full ? '<div class="tp-full" dir="ltr">' + info.full + '</div>' : '';
    el.innerHTML = '<div class="tp-head"><div><div class="tp-title" dir="ltr">' + term + '</div>' + full +
      '</div><button type="button" class="tp-close" aria-label="إغلاق" onclick="v9CloseTerm()">✕</button></div>' +
      '<div class="tp-body">' + info.ar + '</div>' +
      (info.src ? '<div class="tp-src">' + info.src + '</div>' : '');
    el.classList.add('open');
  }
  window.v9CloseTerm = v9CloseTerm;
  window.v9OpenTerm = v9OpenTerm;

  /* v9: بند ٢٢/٨٥ — مفيش إنجليزي بره هايلايت في نص الدرس */
  function v9WrapStray() {
    var SEL = 'p,li,td,th,.unit-prose,.unit-def,.unit-block,.mini-case,.safety-note,.callout-title';
    var SKIP = '.en-term,.src-line,.en-block,svg,.math-pill,#tab-quiz,.fc-question-txt,.fc-answer-txt,code,pre,.tag,.pill,.src-chip,bdi,script,style,.v9-baseline,.tp-title,.tp-body,.app-header,.nav-bar,.hero-text,.qz-kicker,.section-sub,.brand,[class*=kicker],[class*=hero],[class*=stat],[class*=badge],[class*=label],.rev-pill,.src-badge';
    var RE = /[A-Za-z][A-Za-z0-9'\u2019\-\/\.]{1,}(?:[ ]+[A-Za-z][A-Za-z0-9'\u2019\-\/\.]{1,}){0,3}/g;
    var made = 0;
    var roots = document.querySelectorAll(SEL);
    for (var i = 0; i < roots.length; i++) {
      var root = roots[i];
      if (root.closest(SKIP)) continue;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [], n;
      while ((n = w.nextNode())) {
        if (!n.nodeValue || !/[A-Za-z]/.test(n.nodeValue)) continue;
        if (n.parentElement && n.parentElement.closest(SKIP)) continue;
        nodes.push(n);
      }
      for (var j = 0; j < nodes.length; j++) {
        var t = nodes[j], txt = t.nodeValue, m, last = 0, frag = null;
        RE.lastIndex = 0;
        while ((m = RE.exec(txt))) {
          var run = m[0];
          if (/^Micro\s+[\d.]+$/.test(run)) continue;
          if (/[•|]/.test(run)) continue;
          if (run.length > 30) continue;
          var words = run.split(/\s+/);
          if (words.length > 3) continue;
          if (words.length > 1 && run === run.toUpperCase()) continue;
          var letters = run.replace(/[^A-Za-z]/g, '');
          if (letters.length < 3 && !(/^[A-Z0-9]{2,6}$/.test(run) || /[A-Za-z]+\d/.test(run))) continue;
          if (!frag) frag = document.createDocumentFragment();
          if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
          var sp = document.createElement('span');
          sp.className = 'en-term';
          sp.setAttribute('role', 'button');
          sp.setAttribute('tabindex', '0');
          sp.textContent = run;
          frag.appendChild(sp);
          last = m.index + run.length;
          made++;
        }
        if (frag) {
          if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
          t.parentNode.replaceChild(frag, t);
        }
      }
    }
    return made;
  }
  window.v9WrapStray = v9WrapStray;

  /* v9: بند ٦٨ — المصطلح الإنجليزي مرة واحدة في البلوك */
  function v9DedupeTerms() {
    var blocks = document.querySelectorAll('p,li,td');
    var removed = 0;
    for (var i = 0; i < blocks.length; i++) {
      var seen = {};
      var terms = blocks[i].querySelectorAll('.en-term');
      for (var j = 0; j < terms.length; j++) {
        var key = (terms[j].textContent || '').trim().toLowerCase();
        if (!key) continue;
        if (seen[key]) {
          var txt = document.createTextNode(terms[j].textContent);
          terms[j].parentNode.replaceChild(txt, terms[j]);
          removed++;
        } else seen[key] = 1;
      }
    }
    return removed;
  }
  window.v9DedupeTerms = v9DedupeTerms;

  /* v9: بند ٦٥ — تمييز الجرعة الابتدائية (باهت) عن القصوى (بولد) */
  function v9DoseHierarchy() {
    var fields = document.querySelectorAll('.med-field, .unit-prose, li, td');
    var n = 0;
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if (f.dataset.v9dose) continue;
      var t = f.textContent || '';
      if (/الجرعة الابتدائي|جرعة البداية|البداية/.test(t)) { f.classList.add('v9-dose-start'); f.dataset.v9dose = '1'; n++; }
      else if (/الجرعة القصو|الحد الأقصى|الجرعة العليا/.test(t)) { f.classList.add('v9-dose-max'); f.dataset.v9dose = '1'; n++; }
    }
    return n;
  }
  window.v9DoseHierarchy = v9DoseHierarchy;

  /* v9: بند ١٩ — أداة التشخيص تفتح على اضطراب الدرس من غير اختيار */
  function v9AutoDx() {
    var tool = document.getElementById('tab-dx');
    if (!tool) return 0;
    var cards = tool.querySelectorAll('.dx-dz-card, .dx-card, [data-dx], button[data-dz]');
    if (!cards.length) {
      var btns = [].slice.call(tool.querySelectorAll('button')).filter(function (b) {
        return /قلق عام|Generalized Anxiety|هلع|Panic/.test(b.textContent || '');
      });
      cards = btns;
    }
    if (!cards.length) return 0;
    var active = tool.querySelector('.dx-dz-card.on, .dx-dz-card.active, .dx-card.on, [data-dx].on');
    if (active) return 0;
    cards[0].click();
    return 1;
  }
  window.v9AutoDx = v9AutoDx;
  try { setTimeout(v9AutoDx, 800); } catch (e) {}

  /* v9: بند ٣٣ — شيل التكرار الحرفي بين التابات */
  function v9DedupeBlocks() {
    var seen = {}, removed = 0;
    var els = document.querySelectorAll('.tab-panel li, .tab-panel p');
    for (var i = 0; i < els.length; i++) {
      var t = (els[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 45) continue;
      if (seen[t]) { els[i].remove(); removed++; } else seen[t] = 1;
    }
    return removed;
  }
  window.v9DedupeBlocks = v9DedupeBlocks;

  /* v9: بند ٤١ — تقسيم الجمل الطويلة عند الفاصلة المنقوطة */
  function v9SplitLong() {
    var els = document.querySelectorAll('.tab-panel li, .tab-panel p');
    var n = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      var t = (el.textContent || '').trim();
      if (t.split(/\s+/).length <= 32) continue;
      if (t.indexOf('؛') < 0) continue;
      var parts = t.split('؛');
      el.textContent = '';
      for (var k = 0; k < parts.length; k++) {
        var seg = parts[k].trim();
        if (!seg) continue;
        el.appendChild(document.createTextNode(seg + (k < parts.length - 1 ? '؛' : '')));
        if (k < parts.length - 1) el.appendChild(document.createElement('br'));
      }
      n++;
    }
    return n;
  }
  window.v9SplitLong = v9SplitLong;
  try { setTimeout(v9SplitLong, 1100); setTimeout(v9SplitLong, 2600); } catch (e) {}
  try { setTimeout(function(){ v9DoseHierarchy(); v9DedupeBlocks(); }, 1000); setTimeout(v9DoseHierarchy, 2400); } catch (e) {}
  try { setTimeout(v9DedupeTerms, 900); setTimeout(v9DedupeTerms, 2200); } catch (e) {}

  /* v9: بند ٣٧ — كل توكن رقمي في نص عربي معزول LTR */
  function v9WrapNumbers() {
    var SEL = 'p,li,td,th,.unit-prose,.unit-def,.mini-case,.safety-note,.callout-title';
    var SKIP = '.en-term,.src-line,.en-block,bdi,.math-pill,.tp-body,.v9-baseline,svg,code,pre,.tag,.pill,.src-chip,#tab-quiz';
    var RE = /(?:[0-9\u0660-\u0669]+(?:[.,][0-9\u0660-\u0669]+)?)(?:\s*[\u2013\u2014-]\s*[0-9\u0660-\u0669]+(?:[.,][0-9\u0660-\u0669]+)?)?(?:\s*(?:mg|mcg|µg|g|ml|%|IU))?/g;
    var made = 0;
    var roots = document.querySelectorAll(SEL);
    for (var i = 0; i < roots.length; i++) {
      var root = roots[i];
      if (root.closest(SKIP)) continue;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
      while ((n = w.nextNode())) {
        if (!n.nodeValue || !/[0-9]/.test(n.nodeValue)) continue;
        if (n.parentElement && n.parentElement.closest(SKIP)) continue;
        nodes.push(n);
      }
      for (var j = 0; j < nodes.length; j++) {
        var t = nodes[j], txt = t.nodeValue, m, last = 0, frag = null;
        RE.lastIndex = 0;
        while ((m = RE.exec(txt))) {
          var tok = m[0];
          if (!/[0-9]/.test(tok)) continue;
          if (!frag) frag = document.createDocumentFragment();
          if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
          var b = document.createElement('bdi');
          b.setAttribute('dir', 'ltr');
          b.textContent = tok;
          frag.appendChild(b);
          last = m.index + tok.length;
          made++;
        }
        if (frag) {
          if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
          t.parentNode.replaceChild(frag, t);
        }
      }
    }
    return made;
  }
  window.v9WrapNumbers = v9WrapNumbers;

  /* v9: بند ١٤٥ — إغلاق الأقواس المفتوحة في نص الدرس */
  function v9CloseParens() {
    var SEL = 'p,li,td,.callout-title,.unit-prose,.unit-def,.mini-case,.safety-note,svg text,.en-term,.flow-node,.pathway-flow div,.np-g';
    var fixed = 0;
    var els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('#tab-quiz,.tp-body,code,pre')) continue;
      if (el.classList && el.classList.contains('en-term')) {
        var et = el.textContent || '';
        var eo = (et.match(/\(/g) || []).length, ec = (et.match(/\)/g) || []).length;
        if (eo > ec) {
          var nx = el.nextSibling;
          if (!(nx && nx.nodeType === 3 && /^\s*\)/.test(nx.nodeValue))) {
            el.textContent = et + ')'.repeat(eo - ec);
            fixed++;
          }
        }
        continue;
      }
      var t = el.textContent || '';
      var o = (t.match(/\(/g) || []).length, c = (t.match(/\)/g) || []).length;
      if (o <= c) continue;
      var sib = el.nextSibling;
      while (sib && sib.nodeType === 3 && !sib.nodeValue.trim()) sib = sib.nextSibling;
      if (sib && sib.nodeType === 3 && /^\s*\)/.test(sib.nodeValue)) continue;
      if (sib && sib.nodeType === 1 && /^\s*\)/.test(sib.textContent || '')) continue;
      var need = o - c, last = el.lastChild;
      if (!last) continue;
      var add = ')'.repeat(need);
      if (last.nodeType === 3) {
        var v = last.nodeValue;
        var mEnd = v.match(/(\s*[\.\u06D4]?\s*)$/);
        if (mEnd && /[\.\u06D4]/.test(mEnd[0])) {
          last.nodeValue = v.slice(0, v.length - mEnd[0].length) + add + mEnd[0];
        } else {
          last.nodeValue = v + add;
        }
      } else {
        el.appendChild(document.createTextNode(add));
      }
      fixed++;
    }
    return fixed;
  }
  window.v9CloseParens = v9CloseParens;

  /* v9: بند ٢٨ — تاب الجداول لازم يرندر، وبند ٦١ — زرار جدول كبير لكل جدول */
  function v9Tables() {
    try { if (window.__tbxRender) { var h = document.getElementById('tbx-host'); if (h && !h.children.length) window.__tbxRender(); } } catch (e) {}
    try {
      var tb = document.getElementById('tab-tables');
      if (tb && typeof window.render === 'function' && tb.classList.contains('active')) {
        var host = document.getElementById('tbx-host');
        if (host && !host.children.length) window.render();
      }
    } catch (e) {}
  }
  function v9BigButtons() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i];
      if (t.dataset.v9big) continue;
      t.dataset.v9big = '1';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v9-bigbtn';
      btn.textContent = '⛶ جدول كبير';
      btn.onclick = (function (tbl) {
        return function () { v9OpenBig(tbl); };
      })(t);
      var wrap = t.parentElement;
      if (wrap) wrap.insertBefore(btn, t);
    }
  }
  function v9OpenBig(tbl) {
    var ov = document.getElementById('v9-big');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v9-big';
      ov.setAttribute('role', 'dialog');
      ov.onclick = function (e) { if (e.target === ov || e.target.classList.contains('v9-big-close')) ov.classList.remove('open'); };
      document.body.appendChild(ov);
    }
    var clone = tbl.cloneNode(true);
    clone.removeAttribute('style');
    ov.innerHTML = '<div class="v9-big-bar"><span>الجدول كامل</span><button type="button" class="v9-big-close">✕</button></div>';
    var box = document.createElement('div');
    box.className = 'v9-big-box';
    box.appendChild(clone);
    ov.appendChild(box);
    ov.classList.add('open');
  }
  window.v9OpenBig = v9OpenBig;
  try {
    setTimeout(function () { v9Tables(); v9BigButtons(); }, 600);
    setTimeout(function () { v9Tables(); v9BigButtons(); }, 2000);
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.nav-tab')) { setTimeout(function () { v9Tables(); v9BigButtons(); }, 350); }
    }, true);
  } catch (e) {}
  try { setTimeout(v9CloseParens, 700); setTimeout(v9CloseParens, 2000); } catch (e) {}
  try { setTimeout(v9WrapNumbers, 400); setTimeout(v9WrapNumbers, 1600); } catch (e) {}
  try { setTimeout(v9WrapStray, 300); setTimeout(v9WrapStray, 1500); } catch (e) {}

  /* v9: تنظيف المصطلحات في الـDOM — بند ١٣٦/١٣٧/١٤٤ (مفيش regex على HTML) */
  function v9CleanTerms() {
    var els = document.querySelectorAll('.en-term');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      // فك أي مصطلح جوه مصطلح
      var inner = el.querySelector('.en-term');
      if (inner) { el.replaceWith(document.createTextNode(inner.textContent)); continue; }
      var t = (el.textContent || '').trim();
      var bare = t.replace(/^[\(\[]+/, '').replace(/[\)\]]+$/, '').trim();
      var hasLatin = /[A-Za-z\u0370-\u03ff]/.test(bare);
      if (/[\u2190-\u21FF\u2022\u00B7:]/.test(bare) || bare.split(/\s+/).length > 4) {
        el.replaceWith(document.createTextNode(bare));
        continue;
      }
      if (!hasLatin || (bare.length <= 2 && bare !== bare.toUpperCase())) {
        el.replaceWith(document.createTextNode(bare));
        continue;
      }
      bare = bare.replace(/[.,;:!\u061F\u060C]+$/, '').trim();
      if (bare !== t) el.textContent = bare;
    }
  }
  window.v9CleanTerms = v9CleanTerms;

  document.addEventListener('DOMContentLoaded', function () { try { v9CleanTerms(); } catch (e) {} });
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.classList) return;
    if (t.classList.contains('en-term')) {
      var sel = window.getSelection && window.getSelection();
      if (sel && String(sel).length > 1) return;
      e.preventDefault(); e.stopPropagation();
      var y = window.pageYOffset;
      v9OpenTerm(t.textContent.trim());
      if (window.pageYOffset !== y) window.scrollTo(0, y);
      return;
    }
    var p = document.getElementById('term-panel');
    if (p && p.classList.contains('open') && !p.contains(t)) v9CloseTerm();
  }, true);

