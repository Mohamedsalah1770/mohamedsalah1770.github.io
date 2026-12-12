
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
      if (!hasLatin || (bare.length <= 2 && bare !== bare.toUpperCase())) {
        el.replaceWith(document.createTextNode(bare));
        continue;
      }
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
