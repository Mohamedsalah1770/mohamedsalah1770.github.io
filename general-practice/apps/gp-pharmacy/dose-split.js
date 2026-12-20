/* Dose-cell line splitter — render time only.
   Splits a card's dose text at its own separators: existing newlines and the
   sheet's pipe «|» (both hard boundaries), the Arabic semicolon «؛», a
   sentence end, and bullet markers.
   Never splits on «،» or «:». Never rewords, reorders or drops text.
   Idempotent: a cell already split is left alone. */
(function () {
  /* a sentence end only counts when it follows a real word: an Arabic word of
     two letters or more, or a Latin word of four letters or more. That keeps
     "H. pylori", "e.g." and "0.9%" intact. */
  var SENT = /([\u0600-\u06FF]{2,}|[A-Za-z]{4,})([.!؟])\s+(?=[\u0600-\u06FF«"A-Za-z0-9])/g;
  var BULLET = /\s+(?=[•\-–*]\s)/;
  var SEMI = /(?<=؛)\s+/;
  var LEAD = /^[\s•*\-–؛.،]+(?=\S)/;

  var CONNECT = /^(و|ثم|أو|كما|ولا|ف)/;

  function splitText(raw) {
    var out = [];
    String(raw).split(/\r?\n|\s*\|\s*/).forEach(function (seg) {
      seg = seg.replace(/\s+/g, ' ').trim();
      if (!seg) return;
      seg = seg.replace(SENT, '$1$2\n');
      var parts = [seg];
      [SEMI, BULLET].forEach(function (rx) {
        var next = [];
        parts.forEach(function (p) {
          var bits = p.split(rx).filter(function (x) { return x && x.trim(); });
          next = next.concat(bits.length ? bits : [p]);
        });
        parts = next;
      });
      var flat = [];
      parts.forEach(function (p) { p.split('\n').forEach(function (q) { if (q.trim()) flat.push(q); }); });
      parts = flat;
      var lines = [];
      parts.forEach(function (p) {
        p = p.replace(/^[\s•*\-–؛.،]+/, '').trim();
        if (!p) return;
        if (lines.length && p.length < 15 && CONNECT.test(p)) lines[lines.length - 1] += ' ' + p;
        else lines.push(p);
      });
      /* a newline in the source is a hard boundary: segments never merge */
      out = out.concat(lines);
    });
    return out.length ? out : [String(raw).trim()];
  }

  var CSS = '.dose-boxes{display:flex;flex-direction:column;gap:6px;margin:2px 0}' +
            '.dose-box{background:rgba(255,255,255,.035);border:1px solid rgba(34,211,238,.18);' +
            'border-right:2px solid rgba(34,211,238,.45);border-radius:10px;padding:7px 10px;' +
            'line-height:1.6;unicode-bidi:plaintext;overflow-wrap:anywhere;' +
            'box-shadow:inset 0 1px 0 rgba(255,255,255,.03)}' +
            /* Best clinical case: a judgement line, not a dose and not a warning.
               Neutral slate, same radius and leading edge as a dose box. */
            '.bcc{margin:8px 0 2px;padding:8px 10px;border-radius:10px;' +
            'background:rgba(148,163,184,.06);border:1px solid rgba(148,163,184,.20);' +
            'border-right:2px solid rgba(203,213,225,.40);line-height:1.6;' +
            'unicode-bidi:plaintext;overflow-wrap:anywhere}' +
            '.bcc .bcl{display:block;font-size:.62rem;letter-spacing:.03em;color:#9fb0c9;margin-bottom:2px}' +
            '.bcc .bcv{display:block;font-size:.84rem;color:#dbe6f5}';

  function style() {
    if (document.getElementById('dose-split-css')) return;
    var s = document.createElement('style');
    s.id = 'dose-split-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function run(root) {
    style();
    var cells = (root || document).querySelectorAll('.dose');
    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
      if (cell.getAttribute('data-split') === '1') continue;
      var nodes = cell.querySelectorAll(':scope > div[dir="auto"], :scope > div:not(.dsrc)');
      var changed = false;
      for (var j = 0; j < nodes.length; j++) {
        var node = nodes[j];
        if (node.classList && (node.classList.contains('dsrc') || node.classList.contains('maxd') ||
            node.classList.contains('bcc') || node.closest('.bcc') || node.closest('.maxd'))) continue;
        if (node.querySelector('.dose-boxes')) continue;
        var lines = splitText(node.textContent || '');
        if (!lines.length || !lines[0].trim()) continue;
        var wrap = document.createElement('div');
        wrap.className = 'dose-boxes';
        for (var k = 0; k < lines.length; k++) {
          var box = document.createElement('div');
          box.className = 'dose-box';
          box.textContent = lines[k];
          wrap.appendChild(box);
        }
        node.parentNode.replaceChild(wrap, node);
        changed = true;
      }
      if (changed) cell.setAttribute('data-split', '1');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { run(); });
  else run();
  window.addEventListener('load', function () { run(); });
  window.doseSplit = { run: run, splitText: splitText };
})();
