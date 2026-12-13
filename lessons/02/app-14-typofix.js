/* ===== l02 typography pass (app-14) =====
   - keeps a Latin parenthetical inside an Arabic line as one isolated LTR run
     (<bdi class="en-ph" dir="ltr">) so a bracket never lands alone on a line
   - marks purely English standalone lines as clean LTR blocks (starts at left)
   Re-runs when panels re-render (search / filters / tab switches / late layers).
*/
(function () {
  'use strict';
  var AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var LAT = /[A-Za-z]/;
  var SKIP = '.en-ph,script,style,textarea,code,pre,button,.subtab-btn,.en-term,.tag,.pill,.src-chip,.src-badge,.l02-grade,.trade-strength,.qz-opt,.fc-question-txt,.fc-answer-txt,.rev-v,.rev-row,.rev-k,.l02-src,.mtx';
  var ROOTS = '.micro-body,.subtab-content,.callout,.card,.cheat-card,.tab-panel';
  var busy = false;

  function isInline(node) {
    if (node.nodeType === 3) return true;
    if (node.nodeType !== 1) return false;
    var d = window.getComputedStyle(node).display;
    return d === 'inline' || d === 'inline-block' || d === 'contents';
  }

  function okText(t) {
    return LAT.test(t) && !AR.test(t) && t.length <= 70;
  }

  /* Case A: "(Latin)" inside a single text node */
  function wrapSameNode(t) {
    var s = t.nodeValue.indexOf('(');
    if (s < 0) return false;
    var e = t.nodeValue.indexOf(')', s + 1);
    if (e < 0) return false;
    if (!okText(t.nodeValue.slice(s + 1, e))) return false;
    var rest = t.splitText(s);
    var after = rest.splitText(e - s + 1);
    var bdi = document.createElement('bdi');
    var raw = rest.nodeValue;
    bdi.className = 'en-ph' + (raw.length > 28 ? ' wrap' : '');
    bdi.setAttribute('dir', 'ltr');
    rest.parentNode.insertBefore(bdi, rest);
    bdi.appendChild(rest);
    return true;
  }

  /* Case B: "(" then inline elements then ")" — wrap the whole run */
  function wrapAcross(t) {
    var s = t.nodeValue.indexOf('(');
    if (s < 0) return false;
    var rest = t.splitText(s);
    var bdi = document.createElement('bdi');
    bdi.setAttribute('dir', 'ltr');
    bdi.className = 'en-ph';
    rest.parentNode.insertBefore(bdi, rest);
    bdi.appendChild(rest);
    var sib = bdi.nextSibling, guard = 0, closed = false;
    while (sib && guard++ < 24) {
      if (sib.nodeType === 3) {
        var i = sib.nodeValue.indexOf(')');
        if (i >= 0) {
          sib.splitText(i + 1);
          bdi.appendChild(sib);
          closed = true;
          break;
        }
        var n1 = sib.nextSibling;
        bdi.appendChild(sib);
        sib = n1;
        continue;
      }
      if (sib.nodeType === 1 && isInline(sib) && !sib.matches(SKIP)) {
        var hasClose = (sib.textContent || '').indexOf(')') >= 0;
        var n2 = sib.nextSibling;
        bdi.appendChild(sib);
        sib = n2;
        if (hasClose) { closed = true; break; }
        continue;
      }
      break;
    }
    if (!closed) {                       // no closing bracket: undo
      while (bdi.firstChild) bdi.parentNode.insertBefore(bdi.firstChild, bdi);
      bdi.parentNode.removeChild(bdi);
      return false;
    }
    var raw = (bdi.textContent || '').trim();
    if (raw.length > 28) bdi.className = 'en-ph wrap';
    return true;
  }

  function wrapParens(root) {
    var nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.indexOf('(') < 0) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) nodes.push(w.currentNode);
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i];
      if (!t.parentNode) continue;
      try {
        if (!wrapSameNode(t)) wrapAcross(t);
      } catch (e) { /* leave this one alone */ }
    }
  }

  function englishBlocks(root) {
    var cand = root.querySelectorAll('p,li,small,div');
    for (var i = 0; i < cand.length; i++) {
      var e = cand[i];
      if (e.closest(SKIP) || e.classList.contains('en-block')) continue;
      var t = (e.textContent || '').trim();
      if (t.length < 8 || AR.test(t) || !LAT.test(t)) continue;
      var cs = window.getComputedStyle(e);
      if (cs.display !== 'block' && cs.display !== 'list-item') continue;
      var hasBlockKid = false;
      for (var j = 0; j < e.children.length; j++) {
        var d = window.getComputedStyle(e.children[j]).display;
        if (d !== 'inline' && d !== 'inline-block' && d !== 'none') { hasBlockKid = true; break; }
      }
      if (hasBlockKid) continue;
      e.setAttribute('dir', 'ltr');
      e.classList.add('en-block');
    }
  }

  function runAll() {
    if (busy) return;
    busy = true;
    try {
      var panels = document.querySelectorAll(ROOTS);
      for (var i = 0; i < panels.length; i++) {
        try { wrapParens(panels[i]); englishBlocks(panels[i]); } catch (e) { }
      }
    } finally { busy = false; }
  }

  function boot() {
    runAll();
    var ticks = 0;
    var timer = setInterval(function () {
      runAll();
      if (++ticks > 14) clearInterval(timer);
    }, 900);
    var mo = new MutationObserver(function () {
      if (busy) return;
      setTimeout(runAll, 200);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('click', function () { setTimeout(runAll, 260); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
