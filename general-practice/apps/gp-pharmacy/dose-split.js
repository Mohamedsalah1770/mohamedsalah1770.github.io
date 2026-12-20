/* Dose-cell line splitter — render time only.
   Splits a card's dose text at its own separators: existing newlines (hard
   boundaries), the Arabic semicolon «؛», a sentence end, and bullet markers.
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
    String(raw).split(/\r?\n/).forEach(function (seg) {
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

  var CSS = '.dose-lines{list-style:none;margin:1px 0;padding:0}' +
            '.dose-lines>li{position:relative;padding-right:13px;margin:0 0 5px;' +
            'line-height:1.55;unicode-bidi:plaintext}' +
            '.dose-lines>li:last-child{margin-bottom:0}' +
            '.dose-lines>li::before{content:"•";position:absolute;right:0;top:0;' +
            'color:#22d3ee;opacity:.7;font-size:.85em}';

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
        if (node.classList && node.classList.contains('dsrc')) continue;
        if (node.querySelector('.dose-lines')) continue;
        var lines = splitText(node.textContent || '');
        if (lines.length < 2) continue;
        var ul = document.createElement('ul');
        ul.className = 'dose-lines';
        for (var k = 0; k < lines.length; k++) {
          var li = document.createElement('li');
          li.textContent = lines[k];
          ul.appendChild(li);
        }
        node.parentNode.replaceChild(ul, node);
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
