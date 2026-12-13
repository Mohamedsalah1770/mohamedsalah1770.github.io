
function unwrapFullBold(root) {
  if (!root || !root.querySelectorAll) return 0;
  var BLOCK = { P: 1, DIV: 1, LI: 1, TD: 1, BLOCKQUOTE: 1, SECTION: 1, ARTICLE: 1 };
  var n = 0;
  var list = [].slice.call(root.querySelectorAll("strong,b"));
  list.forEach(function (s) {
    var p = s.parentElement;
    if (!p || !BLOCK[p.tagName]) return;
    if (p.children.length !== 1) return;
    if (/^(H[1-6])$/.test(p.tagName)) return;
    var cls = (p.className || "").toString();
    if (/(^|[\s-])(h|title)(\s|$)/.test(cls)) return;
    var st = (s.textContent || "").trim();
    if (st.length < 60) return;
    if (st !== (p.textContent || "").trim()) return;
    while (s.firstChild) p.insertBefore(s.firstChild, s);
    p.removeChild(s);
    n++;
  });
  if (n) { window.__unwrapped = (window.__unwrapped || 0) + n; }
  return n;
}

(function () {
  function run() { try { unwrapFullBold(document.body); } catch (e) {} if (window.v9CleanTerms) { try { window.v9CleanTerms(); } catch (e) {} } }
  if (document.readyState !== "loading") { setTimeout(run, 300); }
  else { document.addEventListener("DOMContentLoaded", function () { setTimeout(run, 300); }); }
  try { var mo = new MutationObserver(function () { clearTimeout(window.__bt); window.__bt = setTimeout(run, 80); });
        mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest(".nav-tab,.subtab")) setTimeout(run, 80);
  }, true);
})();
