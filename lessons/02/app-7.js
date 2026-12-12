function unwrapFullBold(root) {
  if (!root || !root.querySelectorAll) return 0;
  var BLOCK = { P: 1, DIV: 1, LI: 1, TD: 1, BLOCKQUOTE: 1, SECTION: 1, ARTICLE: 1 };
  var n = 0;
  var list = [].slice.call(root.querySelectorAll("strong,b"));
  list.forEach(function (s) {
    if (!s.isConnected) return;
    var p = s.parentElement;
    if (!p || !BLOCK[p.tagName]) return;
    if (/^(H[1-6])$/.test(p.tagName)) return;
    var cls = (p.className || "").toString();
    if (/(^|[\s-])(h|title)(\s|$)/.test(cls)) return;
    var st = (s.textContent || "").trim();
    var fullWrap = (p.children.length === 1) && (st === (p.textContent || "").trim()) && st.length >= 60;
    var paraBold = st.length > 200;
    if (!fullWrap && !paraBold) return;
    while (s.firstChild) p.insertBefore(s.firstChild, s);
    p.removeChild(s);
    n++;
  });
  if (n) { window.__unwrapped = (window.__unwrapped || 0) + n; }
  return n;
}

(function () {
  function run() { try { unwrapFullBold(document.body); } catch (e) {} }
  if (document.readyState !== "loading") { setTimeout(run, 300); }
  else { document.addEventListener("DOMContentLoaded", function () { setTimeout(run, 300); }); }
  try { var mo = new MutationObserver(function () { clearTimeout(window.__bt); window.__bt = setTimeout(run, 80); });
        mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest(".nav-tab,.subtab")) setTimeout(run, 80);
  }, true);
})();

function isolateLatinRuns(root) {
  if (!root) return;
  /* pass 0: قائمة لاتينية بين قوسين مربعين تفضل وحدة LTR واحدة، وإلا القوس بيتقلب في RTL */
  (function () {
    var bn = [], wb = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nb;
    while ((nb = wb.nextNode())) {
      var pb = nb.parentElement;
      if (!pb || nb.nodeValue.indexOf("[") < 0) continue;
      var tb = pb.tagName;
      if (tb === "SCRIPT" || tb === "STYLE" || tb === "TEXTAREA" || tb === "INPUT" || tb === "OPTION") continue;
      if (pb.closest('bdi[dir="ltr"], .qz-ltr, pre')) continue;
      bn.push(nb);
    }
    bn.forEach(function (node) {
      var txt = node.nodeValue, BRE = /\[[^\[\]]{1,120}\]/g, m, last = 0, hit = false;
      var frag = document.createDocumentFragment();
      while ((m = BRE.exec(txt))) {
        if (!/[A-Za-z]/.test(m[0])) continue;
        hit = true;
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var b = document.createElement("bdi");
        b.setAttribute("dir", "ltr");
        b.textContent = m[0];
        frag.appendChild(b);
        last = m.index + m[0].length;
      }
      if (!hit) return;
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
  })();
  var RE = /(\d+(?:[.,]\d+)?\s*[\u2013\u2014\u2212-]\s*\d+(?:[.,]\d+)?)|([<>\u2265\u2264]\s*\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?\s*%)|(\d+(?:[.,]\d+)?\s*(?:mg\/day|mcg\/day|mg\/kg|mcg\/kg|mg|mcg|\u00b5g|ml|mL|kg|mmHg|mm Hg|mEq\/L|mmol\/L|ng\/mL|U\/L|hours|days|weeks|hrs))/g;
  var nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
  while ((n = w.nextNode())) {
    var p = n.parentElement;
    if (!p || !/\d/.test(n.nodeValue)) continue;
    var tag = p.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "OPTION") continue;
    if (p.closest('bdi[dir="ltr"], .qz-ltr, pre, .brand-price')) continue;
    nodes.push(n);
  }
  nodes.forEach(function (node) {
    var txt = node.nodeValue;
    RE.lastIndex = 0;
    if (!RE.test(txt)) return;
    var frag = document.createDocumentFragment(), last = 0, m;
    RE.lastIndex = 0;
    while ((m = RE.exec(txt))) {
      if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      var b = document.createElement("bdi");
      b.setAttribute("dir", "ltr");
      b.textContent = m[0];
      frag.appendChild(b);
      last = m.index + m[0].length;
    }
    if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
    if (node.parentNode) node.parentNode.replaceChild(frag, node);
  });
}

(function () {
  function run() {
    try { if (typeof unwrapFullBold === 'function') unwrapFullBold(document.body); } catch (e) {}
    try { isolateLatinRuns(document.body); } catch (e) {}
  }
  if (document.readyState !== 'loading') { setTimeout(run, 300); }
  else { document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 300); }); }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('.nav-tab,.subtab')) setTimeout(run, 120);
  }, true);
})();
