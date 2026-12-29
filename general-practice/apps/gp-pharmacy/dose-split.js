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

  var CSS = '.card{direction:ltr;text-align:left}' +
            '.card *{text-align:left}' +
            '.card .mol{text-align:left}' +
            /* card header sits on the midline: photo slot, brand, molecule and the strength/forma line.
               Everything below it stays left, as the rest of the card reads. */
            '.card .bn,.card .mol,.card .st,.card .phv{text-align:center!important}' +
            '.card img.ph{display:block;margin:0 auto}' +
            /* the keyword pill is a band, not a fixed-width block: a long label wraps inside the card */
            '.kw{white-space:normal!important;max-width:100%!important;overflow-wrap:anywhere!important;word-break:break-word!important}' +
            '.kwl{overflow-wrap:anywhere}' +
            /* no grey box where a pack photo is missing: a hairline keeps the header order the same */
            '.card .grey{display:none!important}' +
            '.phv:has(.grey){border:0!important;background:transparent!important;margin:6px 0 0!important;padding:0!important;min-height:0!important;height:1px;border-bottom:1px solid rgba(34,211,238,.14)!important}' +
            /* an empty company line or pack size is a blank line, not a value */
            '.card .co:empty,.card .pk:empty{display:none!important}' +
            /* the pack photo sits open on the card: full card width, nothing dimming it,
               nothing on top of it. The first photo is always visible. */
            '.phv{margin:8px 2px 2px;border:1px solid rgba(34,211,238,.18);border-radius:10px;overflow:hidden;background:#0b1a29}' +
            '.phv img{display:block;width:100%;height:auto;max-height:300px;object-fit:contain;background:#0b1a29;filter:none;opacity:1}' +
            '.phv .phlab{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 8px;' +
            'border-top:1px solid rgba(34,211,238,.14);font-size:.62rem;letter-spacing:.03em;color:#9fb0c9}' +
            '.phv .phn{font:inherit;font-size:.62rem;color:#8fe3f2;background:rgba(34,211,238,.10);' +
            'border:1px solid rgba(34,211,238,.30);border-radius:6px;padding:2px 6px;cursor:pointer}' +
            '.card .cat,.card .maxd,.card .maxd *{direction:ltr!important;text-align:left!important;text-align-last:left!important}' +
            '.dose-boxes{display:flex;flex-direction:column;gap:6px;margin:2px 0}' +
            '.dose-box{direction:ltr;text-align:left;background:rgba(255,255,255,.035);border:1px solid rgba(34,211,238,.18);' +
            'border-right:2px solid rgba(34,211,238,.45);border-radius:10px;padding:7px 10px;' +
            'line-height:1.6;overflow-wrap:anywhere;' +
            'box-shadow:inset 0 1px 0 rgba(255,255,255,.03)}' +
            /* Summary blocks above the dose boxes. Judgement lines, not doses and
               not warnings: two quiet variants, told apart by tint, never by hue
               saturation, so neither outshouts the card header. */
            '.bcu,.bpf,.bcc,.bcw,.bwhy,.btit,.bci,.bca,.bix{margin:6px 0;padding:8px 10px;border-radius:10px;line-height:1.6;' +
            'unicode-bidi:plaintext;overflow-wrap:anywhere}' +
            '.bcu{background:rgba(34,211,238,.055);border:1px solid rgba(34,211,238,.20);' +
            'border-right:2px solid rgba(34,211,238,.40)}' +
            '.bpf{background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.22);' +
            'border-right:2px solid rgba(203,213,225,.40)}' +
            '.bcc{background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.22);' +
            'border-right:2px solid rgba(203,213,225,.40)}' +
            /* the fourth block: why this product over the others in its group.
               Same family as the clinical-use block, because it is the same
               reasoning, with its own label. */
            '.bwhy{background:rgba(34,211,238,.055);border:1px solid rgba(34,211,238,.20);' +
            'border-right:2px solid rgba(34,211,238,.40)}' +
            /* titration: a dosing sequence, its own block, same family as the others */
            '.btit{background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.22);' +
            'border-right:2px solid rgba(203,213,225,.40)}' +
            /* the not-suitable family, split three ways: contraindicated, caution,
               interactions. Same quiet slate, told apart by their labels. */
            '.bci,.bca,.bix{background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.22);' +
            'border-right:2px solid rgba(203,213,225,.40)}' +
            '.bcu .bcl,.bwhy .bcl{display:block;font-size:.62rem;letter-spacing:.03em;color:#7fd8e8;margin-bottom:2px}' +
            '.bpf .bcl,.bcc .bcl,.btit .bcl,.bci .bcl,.bca .bcl,.bix .bcl{display:block;font-size:.62rem;letter-spacing:.03em;color:#9fb0c9;margin-bottom:2px}' +
            '.bcu .bcv,.bpf .bcv,.bcc .bcv,.bwhy .bcv,.btit .bcv,.bci .bcv,.bca .bcv,.bix .bcv{display:block;font-size:.84rem;color:#dbe6f5;white-space:pre-line}' +
            '.bcv.empty{color:#7f8fa6;font-style:italic}' +
            /* Colour system — four hues on a card, each carrying one meaning:
               bright = the indication, accent = the numbers, slate = duration,
               amber = a warning-shaped phrase. Source chips reuse the accent
               and slate tints rather than adding hues. */
            '[data-hl] .ind{font-weight:600;color:#e8eff9}' +
            '[data-hl] .dv{color:#22d3ee;font-weight:600}' +
            '[data-hl] .du{color:#a48bfa}' +
            '[data-hl] .wr{color:#f5b544}' +
            '.tag{display:inline-block;font-size:.62rem;line-height:1.35;padding:0 4px;border-radius:4px;' +
            'margin:0 1px;white-space:nowrap;unicode-bidi:plaintext;vertical-align:baseline}' +
            '.tag-e{background:rgba(34,211,238,.12);border:1px solid rgba(34,211,238,.32);color:#8fe3f2}' +
            '.tag-b{background:rgba(148,163,184,.14);border:1px solid rgba(148,163,184,.34);color:#c3d0e2}' +
            '.tag-x{background:rgba(148,163,184,.12);border:1px solid rgba(34,211,238,.34);color:#9fe6f4}' +
            '.bns{background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.22);' +
            'border-right:2px solid rgba(203,213,225,.40);margin:6px 0;padding:8px 10px;' +
            'border-radius:10px;line-height:1.6;unicode-bidi:plaintext;overflow-wrap:anywhere}' +
            '.bns .bcl{display:block;font-size:.62rem;letter-spacing:.03em;color:#7fd8e8;margin-bottom:2px}' +
            '.bns .bcv{display:block;font-size:.84rem;color:#dbe6f5;white-space:pre-line}' +
            /* the maximum box keeps the build's own red palette; only give it room
               to breathe at the bottom of the card */
            '.maxd{margin-bottom:10px!important}' +
            'direction:ltr!important;text-align:left!important;text-align-last:left!important}' +
            '.bcu .bcl,.bpf .bcl{color:#7fd8e8}' +
            '.bcline{margin:0 0 4px;text-align:left;direction:ltr}' +
            /* a keyword line: the keyword sits on a highlight band, the rest of the
               line stays plain. Only the keyword, never the sentence after it. */
            '.bcline.bk{margin:6px 0}' +
            '.bcline .kw,.kwl .kw,.bcv .kw{background:rgba(34,211,238,.26)!important;color:#f2fdff!important;font-weight:700!important;' +
            'border:0!important;border-radius:3px!important;padding:1px 5px!important;margin:0 3px 0 0!important;' +
            'font-size:inherit!important;display:inline!important;' +
            '-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
            /* the sheet now ships its own keyword lines: keep the line break, drop the pill */
            '.kwl{display:block;margin:4px 0}' +
            '.bcline:last-child{margin-bottom:0}' +
            '.blab{font-weight:600;color:#e8eff9}' +
            /* a URL in the source line must never widen the card */
            '.dsrc{overflow-wrap:anywhere;word-break:break-word}' +
            '.dsrc a{word-break:break-all;overflow-wrap:anywhere}' +
            /* section heading: separates the judgement half from the indications half.
               Not a box — a quiet label over a hairline, quieter than a block label. */
            '.dosehead{display:flex;align-items:center;gap:8px;margin:12px 2px 6px;' +
            'font-size:.64rem;letter-spacing:.09em;text-transform:uppercase;color:#8aa0b8;' +
            'text-align:left;direction:ltr}' +
            '.dosehead:after{content:"";flex:1;height:1px;background:rgba(148,163,184,.20)}';

  /* ---- colour system: spans only, text untouched ---- */
  var WARN = /(?:not\s+first-line|not\s+recommended|contraindicated|are\s+not\s+used\s+under\s+18\s+years|dose\s+and\s+duration\s+differ|duration\s+differs|غير\s+موصى\s+به|مضاد\s+استطباب|لا\s+يُستخدم|لا\s+يستخدم|ليس\s+الخيار\s+الأول)/i;
  var TAG = /\[(Egyptian\s+and\s+BNF\s+agree|BNF\s+only|Egyptian|BNF)\]/;
  var DOSE = /\d+(?:[.,]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?\s*(?:mg\/kg\/dose|mg\/kg|mg\/dose|mg\/day|mcg|mg|ml|g)\b|\d+(?:[.,]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?\s*(?:ميكروجرام|مجم|ملجم|جم|مل)\b/;
  var DUR = /\bfor\s+(?:at\s+least\s+|up\s+to\s+)?\d+(?:\s*[–-]\s*\d+)?\s*(?:days?|weeks?|months?|hours?)\b|لمدة\s+(?:حتى\s+|على\s+الأقل\s+)?\d+(?:\s*[–-]\s*\d+)?\s*(?:يوم|أيام|يوما|أسبوع|أسابيع|شهر|أشهر)/;
  var COMBINED = new RegExp(WARN.source + '|' + TAG.source + '|' + DOSE.source + '|' + DUR.source, 'gi');

  function span(cls, text) {
    var el = document.createElement('span');
    el.className = cls;
    el.textContent = text;
    return el;
  }

  function fill(frag, text) {
    var last = 0, m;
    COMBINED.lastIndex = 0;
    while ((m = COMBINED.exec(text))) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var t = m[0], cls;
      if (t.charAt(0) === '[') {
        var inner = t;
        cls = 'tag ' + (/Egyptian/i.test(inner) && /BNF/i.test(inner) ? 'tag-x'
                       : /^\[Egyptian/i.test(inner) ? 'tag-e' : 'tag-b');
        frag.appendChild(span(cls, inner));
      } else if (WARN.test(t)) frag.appendChild(span('wr', t));
      else if (/^for\b/i.test(t)) frag.appendChild(span('du', t));
      else frag.appendChild(span('dv', t));
      last = m.index + t.length;
      if (m.index === COMBINED.lastIndex) COMBINED.lastIndex++;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
  }

  /* a judgement block is read as lines: each rank its own line, each label its
     own line. Nothing is reworded, reordered or dropped — the text is only cut
     at its own "1)" "2)" "3)", "Suits:", "Not suitable:" and "Sources:" marks. */
  var SUMMARY_CUT = /(?=\b[1-9]\)\s)|(?=\bSources:)|(?=Not suitable:)|(?=Suits:)/;
  /* a bracketed keyword can sit anywhere in the line: [Keyword] */
  /* only a bracket that is followed by an em dash is a keyword; a bracketed
     source note such as [leaflet] or [SPC — emc] is not */
  /* a keyword bracket may be followed by any dash, and inside a judgement block
     a bracket that opens the line is a keyword even with no dash after it */
  var DASH_AFTER = /^\s*[—–―‒‐‑~-]/;
  var KW_RE = /\[([^\]\n]{1,60})\]\s*(?=[—–―‒‐‑~-])/g;
  function isSourceTag(t) {
    if (!/[A-Za-z]/.test(t)) return true;                       /* an Arabic note */
    if (/^[A-Z0-9&.\s-]{1,12}$/.test(t)) return true;           /* BNF, NICE, SPC */
    if (/^(Egyptian|BNF)\b/i.test(t)) return true;
    if (/\b(BNF|EDA|NICE|SmPC|SPC|emc|leaflet|RCP)\b/i.test(t)) return true;
    return false;
  }
  /* narrower: only an actual source name. Used when the bracket IS followed by an
     em dash, where a short all-caps word like [NSAID] or [MART] is a keyword, not
     a source. */
  function isSourceName(t) {
    if (!/[A-Za-z]/.test(t)) return true;
    if (/^(Egyptian|BNF)\b/i.test(t)) return true;
    if (/\b(BNF|EDA|NICE|SmPC|SPC|emc|leaflet|RCP)\b/i.test(t)) return true;
    return false;
  }
  /* split a line into plain runs and keyword runs, leaving source tags alone */
  function kwSplit(text) {
    var out = [], last = 0, m;
    KW_RE.lastIndex = 0;
    while ((m = KW_RE.exec(text))) {
      var inner = m[1].replace(/\s+/g, ' ').trim();
      if (!inner || isSourceTag(inner)) continue;
      if (m.index > last) out.push({ k: 0, v: text.slice(last, m.index) });
      out.push({ k: 1, v: inner });
      last = m.index + m[0].length;
    }
    if (!out.length) return [{ k: 0, v: text }];
    if (last < text.length) out.push({ k: 0, v: text.slice(last) });
    return out;
  }
  /* does this line carry a keyword band? same test as inlineScan */
  function hasKeyword(text, blockCtx) {
    var RX = /\[([^\]\n]{1,60})\]/g, m;
    while ((m = RX.exec(text))) {
      var inner = m[1].replace(/\s+/g, ' ').trim();
      if (!inner || isSourceName(inner)) continue;
      var after = text.slice(m.index + m[0].length);
      if (DASH_AFTER.test(after) && !isSourceName(inner)) return true;
    }
    return false;
  }

  /* one pass over a line: a bracket followed by an em dash is a keyword, a
     bracketed source note is a source tag (drawn as a chip, brackets dropped),
     anything else stays as the writer typed it. */
  function inlineScan(text, blockCtx) {
    var items = [], masked = '', last = 0, m;
    var RX = /\[([^\]\n]{1,60})\]/g;
    while ((m = RX.exec(text))) {
      var inner = m[1].replace(/\s+/g, ' ').trim();
      if (!inner) continue;
      var after = text.slice(m.index + m[0].length);
      /* a bracket followed by a dash is a keyword; every other bracket in this app
         is a source note (EMA monograph, Company PIL, Vademecum Egypt, BNF...), so
         it becomes a chip. The sheet writes its keyword lines as pills now, so no
         bracket reaches here as a keyword in practice. */
      var isKw = DASH_AFTER.test(after) && !isSourceName(inner);
      var isTag = !isKw;
      if (!isKw && !isTag) continue;
      if (m.index > last) masked += text.slice(last, m.index);
      if (isKw) masked += '\u0000' + (items.push({ k: 'kw', v: inner }) - 1) + '\u0000';
      else masked += '\u0001' + (items.push({ k: 'tag', v: inner }) - 1) + '\u0001';
      last = m.index + m[0].length;
    }
    masked += text.slice(last);
    return { masked: masked, items: items };
  }

  /* put a span on every text run left behind by a placeholder */
  function unmask(el, items) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) if (/[\u0000\u0001]/.test(n.nodeValue)) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var parts = node.nodeValue.split(/\u0000(\d+)\u0000|\u0001(\d+)\u0001/);
      if (parts.length < 2) continue;
      var frag = document.createDocumentFragment();
      for (var j = 0; j < parts.length; j += 3) {
        if (parts[j]) frag.appendChild(document.createTextNode(parts[j]));
        var kwI = parts[j + 1], tagI = parts[j + 2];
        if (kwI != null) {
          var it = items[+kwI];
          frag.appendChild(span('kw', (it && it.v) || ''));
        } else if (tagI != null) {
          var tg = items[+tagI];
          frag.appendChild(span('tag tag-b', (tg && tg.v) || ''));
        }
      }
      node.parentNode.replaceChild(frag, node);
    }
  }

  function summaryLines(text) {
    var out = [];
    String(text).split(/\n+/).forEach(function (para) {
      para.split(SUMMARY_CUT).forEach(function (p) {
        p = p.replace(/\s+/g, ' ').trim();
        if (p) out.push(p);
      });
    });
    return out.length ? out : [String(text).trim()];
  }

  /* a bare URL at the end of a dose cell is a source, not a dose line: it moves
     to the source line instead of becoming a box. */
  var BARE_URL = /^https?:\/\/\S+$/;

  function moveUrls(cell, wrap) {
    var boxes = wrap.querySelectorAll('.dose-box');
    var tail = [];
    for (var i = boxes.length - 1; i >= 0; i--) {
      if (BARE_URL.test(boxes[i].textContent.trim())) tail.unshift(boxes[i]);
      else break;
    }
    if (!tail.length) return;
    var dsrc = cell.querySelector('.dsrc') || document.querySelector('.dsrc');
    if (!dsrc) return;
    for (var k = 0; k < tail.length; k++) {
      var url = tail[k].textContent.trim();
      var a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = url;
      dsrc.appendChild(document.createTextNode(' — '));
      dsrc.appendChild(a);
      wrap.removeChild(tail[k]);
    }
  }

  /* the indication is everything before the first spaced dash; it stays bright
     and semibold, the rest of the line carries the colours */
  function paint(el, blockCtx) {
    if (!el || el.getAttribute('data-hl') === '1') return;
    var text = el.textContent || '';
    if (!text.trim()) return;
    /* keywords are lifted out first so the structural pass never sees the
       brackets, then put back as spans wherever they stood */
    var scan = inlineScan(text, blockCtx), words = scan.items, masked = scan.masked;
    var frag = document.createDocumentFragment();
    var lab = /^([^:：]{1,40}):\s/.exec(masked);
    var cut = masked.indexOf(' — ');
    if (lab && (cut < 0 || lab[1].length < cut)) {
      frag.appendChild(span('blab', lab[1] + ':'));
      frag.appendChild(document.createTextNode(' '));
      fill(frag, masked.slice(lab[0].length));
      el.textContent = '';
      el.appendChild(frag);
      unmask(el, words);
      el.setAttribute('data-hl', '1');
      return;
    }
    if (cut > 0) {
      frag.appendChild(span('ind', masked.slice(0, cut)));
      frag.appendChild(document.createTextNode(' — '));
      fill(frag, masked.slice(cut + 3));
    } else {
      fill(frag, masked);
    }
    el.textContent = '';
    el.appendChild(frag);
    unmask(el, words);
    el.setAttribute('data-hl', '1');
  }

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
            node.classList.contains('bcc') || node.closest('.bcc') ||
            node.classList.contains('bcu') || node.closest('.bcu') ||
            node.classList.contains('bpf') || node.closest('.bpf') ||
            node.closest('.maxd'))) continue;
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
        for (var b = 0; b < wrap.children.length; b++) paint(wrap.children[b]);
        moveUrls(cell, wrap);
        changed = true;
      }
      if (changed) cell.setAttribute('data-split', '1');
    }
  }

  /* The patient-fit field carries both halves. The half that starts at
     "Not suitable:" becomes its own block with its own label; every word stays,
     in the same order, and the first half keeps the rest of the field. */
  /* ---- the generator now emits its own labelled blocks ----
     Both judgement blocks arrive as .bcc with a label already in them. The rest of
     this file keys off the label, so read the label once and tag the block: the
     clinical-use block becomes .bcu (accent tint), the patient-fit block becomes
     .bpf (slate tint). Older builds that already ship .bcu/.bpf are untouched. */
  function blocks(root) {
    var els = (root || document).querySelectorAll('.bcc, .bcw');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.getAttribute('data-blk') === '1') continue;
      var l = e.querySelector('.bcl');
      var t = l ? (l.textContent || '') : '';
      if (/clinical use/i.test(t)) e.classList.add('bcu');
      else if (/patient fit/i.test(t)) e.classList.add('bpf');
      else if (/why this|over the others|why not|why over/i.test(t)) e.classList.add('bwhy');
      else if (/not suitable|avoid in|do not use/i.test(t)) e.classList.add('bns');
      else if (/titrat|dose escalat|step[- ]up/i.test(t)) e.classList.add('btit');
      else if (/contraindicat/i.test(t)) e.classList.add('bci');
      else if (/use with caution|caution/i.test(t)) e.classList.add('bca');
      else if (/interaction/i.test(t)) e.classList.add('bix');
      e.setAttribute('data-blk', '1');
    }
  }

  function splitFit(root) {
    var fits = (root || document).querySelectorAll('.bpf:not([data-splitfit]), .bcc:not([data-splitfit])');
    for (var i = 0; i < fits.length; i++) {
      var fit = fits[i];
      var lab = fit.querySelector('.bcl');
      if (lab && !/patient fit/i.test(lab.textContent || '')) continue;
      var body = fit.querySelector('.bcv');
      fit.setAttribute('data-splitfit', '1');
      if (!body) continue;
      /* the sheet may already deliver its own not-suitable block: never make a second */
      var cardEl = fit.closest('.card') || fit.parentNode;
      var already = cardEl && cardEl.querySelector('.bns');
      if (already && already !== fit) continue;
      var t = body.textContent || '';
      var at = t.indexOf('Not suitable:');
      if (at < 0) continue;
      var first = t.slice(0, at).replace(/\s+$/, '');
      /* the box label already says it: the body starts at the content */
      var rest = t.slice(at + 'Not suitable:'.length).replace(/^\s+/, '');
      if (!first || !rest) continue;
      body.textContent = first;
      var nb = document.createElement('div');
      nb.className = 'bns';
      var lab = document.createElement('span');
      lab.className = 'bcl';
      lab.textContent = 'Not suitable for';
      var nbBody = document.createElement('span');
      nbBody.className = 'bcv';
      nbBody.setAttribute('dir', 'auto');
      nbBody.textContent = rest;
      nb.appendChild(lab);
      nb.appendChild(nbBody);
      fit.parentNode.insertBefore(nb, fit.nextSibling);
    }
  }

  /* Card chrome the renderer owns: labels, price wording, the pack-size note.
     Sheet content is not touched — only these fixed strings, and only when they
     are still Arabic. Brand names and numbers stay exactly as they are. */
  var CHROME = [
    ['السعر:', 'Price:'],
    ['ج.م/قرص', 'EGP / tablet'],
    ['ج.م', 'EGP'],
    ['السعر موجود لكن حجم العبوة غير معروف', 'Price known, pack size unknown']
  ];

  function chrome(root) {
    var doc = root || document;
    var m1 = doc.querySelector('.maxd .mx1');
    if (m1 && /[\u0600-\u06FF]/.test(m1.textContent)) {
      m1.textContent = 'Maximum daily dose';
      var m2 = m1.parentNode.querySelector('.mx2');
      if (m2 && /maximum daily dose/i.test(m2.textContent)) m2.parentNode.removeChild(m2);
    }
    var ph = doc.querySelector('.phd .phl');
    if (ph && /[\u0600-\u06FF]/.test(ph.textContent)) ph.textContent = 'Pack photos';
    var sel = ['.pr', '.pu', '.ch'];
    for (var i = 0; i < sel.length; i++) {
      var els = doc.querySelectorAll(sel[i]);
      for (var j = 0; j < els.length; j++) {
        var el = els[j];
        if (!/[\u0600-\u06FF]/.test(el.textContent)) continue;
        for (var k = 0; k < CHROME.length; k++) {
          if (el.textContent.indexOf(CHROME[k][0]) < 0) continue;
          el.textContent = el.textContent.split(CHROME[k][0]).join(CHROME[k][1]);
          if (sel[i] === '.pr' || sel[i] === '.pu') el.setAttribute('dir', 'ltr');
        }
      }
    }
  }

  /* ---- the pack photo is open on the card ----
     The first photo of a card is always visible, directly under the header block, at
     the card's full width. Nothing dims it and nothing sits on top of it. Extra
     photos stay one tap away and only fetch when that tap happens; the first one is
     lazy like every other image in the app, so a long list never loads its photos at
     once. */
  function photo(root) {
    var doc = root || document;
    var cards = doc.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.querySelector('.phv')) continue;
      var src = '', alt = '', extra = 0, holder = null;
      var d = card.querySelector('.phd');
      if (d) {
        var inner = d.querySelectorAll('.phb img');
        if (inner.length) {
          src = inner[0].getAttribute('src') || inner[0].getAttribute('data-src') || '';
          alt = inner[0].getAttribute('alt') || '';
          extra = inner.length;
          holder = d;
        }
      }
      if (!holder) {
        /* the build's own card photo: one <img class="ph"> sitting inside the
           header. Lift it out of the header, keep its class so the app's
           lightbox and its lazy loader still find it. */
        var own = null, kids = card.children;
        for (var c = 0; c < kids.length; c++) {
          if (kids[c].tagName === 'IMG' && /(^|\s)ph(\s|$)/.test(kids[c].className)) { own = kids[c]; break; }
        }
        if (!own) continue;
        src = own.getAttribute('src') || '';
        alt = own.getAttribute('alt') || '';
        holder = own;
      }
      var box = doc.createElement('div');
      box.className = 'phv';
      var im;
      if (holder.tagName === 'IMG') {
        im = holder;
      } else {
        im = doc.createElement('img');
        if (src) im.setAttribute('src', src);
        im.setAttribute('alt', alt);
      }
      im.setAttribute('loading', 'lazy');
      im.setAttribute('decoding', 'async');
      box.appendChild(im);
      var bar = doc.createElement('div');
      bar.className = 'phlab';
      var lab = doc.createElement('span');
      lab.textContent = extra > 1 ? 'Pack photo 1 of ' + extra : 'Pack photo';
      bar.appendChild(lab);
      if (extra > 1) {
        var btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'phn';
        btn.textContent = 'Next photo';
        (function (im, inner, lab) {
          var n = 0;
          btn.addEventListener('click', function () {
            n = (n + 1) % inner.length;
            var s2 = inner[n].getAttribute('src') || inner[n].getAttribute('data-src') || '';
            if (s2) im.setAttribute('src', s2);
            lab.textContent = 'Pack photo ' + (n + 1) + ' of ' + inner.length;
          });
        })(im, inner, lab);
        bar.appendChild(btn);
      }
      box.appendChild(bar);
      /* under the header block: after the price and its status line, before the
         judgement and dose blocks. */
      var anchor = null, order = ['.ch', '.pu', '.pr', '.pk', '.st', '.co', '.bn'];
      for (var a = 0; a < order.length; a++) {
        var el = card.querySelector(order[a]);
        if (el && el.parentNode === card) { anchor = el; break; }
      }
      if (holder === d) {
        d.parentNode.replaceChild(box, d);
        if (anchor && anchor.nextSibling !== box) anchor.parentNode.insertBefore(box, anchor.nextSibling);
      } else if (anchor) {
        anchor.parentNode.insertBefore(box, anchor.nextSibling);
        if (im.parentNode !== box) { if (holder.parentNode) holder.parentNode.removeChild(holder); }
      } else if (holder.parentNode) {
        holder.parentNode.replaceChild(box, holder);
      }
    }
  }

  /* ---- app chrome in English ----
     Fixed UI strings and the generator's own labels. Sheet content is never
     translated here: a label that already carries its English in brackets keeps
     that English, and anything with no English in it is left for the writer. */
  var APP = [
    ['ملفات الفارما — دليل الأدوية المصري', 'Pharma files — Egyptian drug guide'],
    ['مانفيست موحّد بلا تكرار · صور وأسعار موثقة حيث توفرت · 2026-12-19', 'Unified manifest, no duplicates · photos and prices documented where available · 2026-12-19'],
    ['تُحمَّل الصور من المكتبة عند فتح القسم — ليبقى التطبيق خفيفًا على الهاتف.', 'Photos load from the library when a section is opened, so the app stays light on the phone.'],
    ['ابحث باسم الدوا أو البراند…', 'Search by drug or brand…'],
    ['لسه مفيش أدوية في المفضلة — دوس على النجمة', 'No favourites yet — tap the star'],
    ['اللي فوق أي كارت، والدوا هينزل هنا.', 'on any card and the drug appears here.'],
    ['أضف إلى المفضلة', 'Add to favourites'],
    ['شيل من المفضلة', 'Remove from favourites'],
    ['روح للكارت', 'Go to card'],
    ['تغيير التصنيف ▾', 'Change class ▾'],
    ['تغيير القسم ▾', 'Change section ▾'],
    ['تغيير المادة ▾', 'Change substance ▾'],
    ['كل التصنيفات', 'All classes'],
    ['كل المواد', 'All substances'],
    ['إغلاق', 'Close'],
    ['نتيجة من ', 'results from '],
    ['جرعة البالغين (Adult dosage):', 'Adult dosage:'],
    ['جرعة الأطفال (Pediatric dosage):', 'Pediatric dosage:'],
    ['السبب (Reason):', 'Reason:'],
    ['Source: الشيت — خانة الجرعة (AC) —', 'Source: sheet — dose column (AC) —'],
    ['نشرة مصرية (منقولة)', 'Egyptian leaflet (transcribed)'],
    ['نشرة EDA مصرية ✓', 'EDA Egyptian leaflet ✓'],
    ['نشرة أجنبية — ليست مصرية', 'Foreign leaflet — not Egyptian'],
    ['مصدر إلكتروني — غير مصنف', 'Online source — unclassified'],
    ['بلا رابط مصدر', 'No source link'],
    ['صورة العبوة المصرية مطابقة للبراند والتركيز والشكل', 'Egyptian pack photo matches brand, strength and form'],
    ['غير مذكور في المصدر', 'not stated in the source'],
    ['غير مذكورة', 'not stated'],
    ['الحد الأقصى اليومي', 'Maximum daily dose'],
    ['السعر موجود لكن حجم العبوة غير معروف', 'Price known, pack size unknown'],
    ['السعر:', 'Price:'],
    ['ج.م/قرص', 'EGP / tablet'],
    ['ج.م', 'EGP'],
    ['الكل', 'All'],
    ['الرابط غير صالح — الصورة غير متاحة', 'Link invalid — photo unavailable'],
    ['مفيش دواء مفضل في القسم ده — دوس على النجمة ☆ على أي كارت تحته.', 'No favourite drug in this section — tap the star ☆ on any card below.']
  ];
  var ARABIC = /[\u0600-\u06FF]/;
  var LABEL = /([\u0600-\u06FF][\u0600-\u06FF\s\u0640·\-]*?)\s*\(([^)]+)\)/g;

  function rewriteNode(node) {
    var t = node.nodeValue;
    if (!t || !ARABIC.test(t)) return;
    var out = t;
    for (var i = 0; i < APP.length; i++) {
      if (out.indexOf(APP[i][0]) > -1) out = out.split(APP[i][0]).join(APP[i][1]);
    }
    /* "Arabic (English)" keeps the English the generator already carries */
    out = out.replace(LABEL, '$2');
    if (out !== t) node.nodeValue = out;
  }

  function rewriteTree(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = walker.nextNode())) rewriteNode(n);
  }

  /* selectors whose text is pure chrome: Arabic runs are dropped and the
     generator's own English in brackets is kept */
  var STRIP_SEL = ['h1', '.sub2', '.stats', '.chip', 'details > summary', '.favempty',
                   '.card .cat', '.card .pr', '.card .pu', '.card .ch', '.card .maxd .mx1',
                   '.card .dl', '.card .dose > span[style]',
                   '.grey', '.favgrpempty'];
  /* selectors where only the fixed maps apply — the rest of the text is content */
  var MAP_SEL = ['.card .dsrc', '.card .st', '.sub', '#rc', 'button', '[aria-label]'];
  var PAREN = /\(([^()]*[A-Za-z][^()]*)\)/g;
  var AR_RUN = /[\u0600-\u06FF\u0640]+(?:\s+[\u0600-\u06FF\u0640]+)*\s*/g;

  function applyMaps(text) {
    var out = text;
    for (var i = 0; i < APP.length; i++) {
      if (out.indexOf(APP[i][0]) > -1) out = out.split(APP[i][0]).join(APP[i][1]);
    }
    return out;
  }

  function tidyLabel(text) {
    var out = text.replace(PAREN, '$1');
    out = out.replace(AR_RUN, '');
    out = out.replace(/\s*·\s*·\s*/g, ' · ');
    out = out.replace(/\s{2,}/g, ' ');
    return out;
  }

  function rewriteNodes(root, mode) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = walker.nextNode())) {
      var t = n.nodeValue;
      if (!t) continue;
      if (mode !== 'strip' && !ARABIC.test(t)) continue;
      var out = applyMaps(t);
      if (mode === 'strip') out = tidyLabel(out);
      if (out !== t) n.nodeValue = out;
    }
  }

  /* one left edge: the card runs LTR regardless of what the sheet still holds */
  function ltrCards(root) {
    var doc = root || document;
    var cards = doc.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].setAttribute('dir', 'ltr');
      var inner = cards[i].querySelectorAll('[dir]');
      for (var j = 0; j < inner.length; j++) inner[j].removeAttribute('dir');
    }
  }

  function chromeApp(root) {
    var doc = root || document;
    var i, els, e;
    /* counts first: their labels are Arabic and would be stripped below */
    var stats = doc.querySelectorAll('.stats .stat');
    var map = { 'صف': ' rows', 'براند': ' brands', 'بسعر': ' with price', 'بصورة': ' with photo', 'قسم': ' sections' };
    for (i = 0; i < stats.length; i++) {
      var h = stats[i].innerHTML;
      for (var k in map) if (h.indexOf(k) > -1) h = h.split(k).join(map[k]);
      stats[i].innerHTML = h;
    }
    for (i = 0; i < STRIP_SEL.length; i++) {
      els = doc.querySelectorAll(STRIP_SEL[i]);
      for (e = 0; e < els.length; e++) rewriteNodes(els[e], 'strip');
    }
    for (i = 0; i < MAP_SEL.length; i++) {
      els = doc.querySelectorAll(MAP_SEL[i]);
      for (e = 0; e < els.length; e++) rewriteNodes(els[e], 'map');
    }
    var q = doc.querySelector('#q');
    if (q && ARABIC.test(q.placeholder || '')) { q.placeholder = 'Search by drug or brand…'; q.setAttribute('dir', 'ltr'); }
  }

  /* one section heading per card, above the first dose cell */
  function headings(root) {
    var cards = (root || document).querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card.querySelector('.dose-boxes') || card.querySelector('.dosehead')) continue;
      var cell = card.querySelector('.dose');
      if (!cell || !cell.parentNode) continue;
      var h = document.createElement('div');
      h.className = 'dosehead';
      h.textContent = 'Indications';
      cell.parentNode.insertBefore(h, cell);
    }
  }

  /* A line in Best patient fit whose own label says the product is NOT suitable
     belongs in the not-suitable block: Caution with, Not for, Wrong tool, Not
     suitable, Avoid, ممنوع, تجنب and their like. Only the label decides; a line
     whose label does not match stays exactly where it is. If the move would empty
     the patient-fit block, nothing moves. */
  var NEG_LABEL = /^(caution( with| in| if)?|not for|not suitable|not recommended|wrong tool|wrong choice|avoid( in)?|do not use|do not give|contraindicated|ممنوع|تجنب|لا يستخدم|لا يناسب)\b/i;
  function negTarget(lab) {
    if (/^(contraindicat|not for|not suitable|do not use|do not give|never use|avoid|\u0645\u0645\u0646\u0648\u0639|\u0644\u0627 \u064a\u0633\u062a\u062e\u062f\u0645|\u0644\u0627 \u064a\u0646\u0627\u0633\u0628)/i.test(lab)) return 'bci';
    if (/^(use with caution|use cautiously|caution)/i.test(lab)) return 'bca';
    if (/^(interaction|interacts|drug interaction|interactions)/i.test(lab)) return 'bix';
    return null;
  }
  var NEG_LABELS = { bci: 'Contraindicated', bca: 'Use with caution', bix: 'Interactions' };
  /* the block for a target: the existing one, else the legacy "Not suitable for"
     for contraindications, else a fresh block after the patient-fit one */
  function targetBlock(card, cls, fit) {
    var el = card.querySelector('.' + cls);
    if (el) return el;
    if (cls === 'bci') {
      var legacy = card.querySelector('.bns');
      if (legacy) return legacy;
    }
    el = document.createElement('div');
    el.className = cls;
    var lb = document.createElement('span');
    lb.className = 'bcl';
    lb.textContent = NEG_LABELS[cls];
    var bd = document.createElement('span');
    bd.className = 'bcv';
    bd.setAttribute('dir', 'auto');
    el.appendChild(lb);
    el.appendChild(bd);
    if (fit.nextSibling) fit.parentNode.insertBefore(el, fit.nextSibling);
    else fit.parentNode.appendChild(el);
    return el;
  }
  function moveNegativeLines(root) {
    var cards = cardsIn(root);
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.getAttribute('data-negmoved') === '1') continue;
      card.setAttribute('data-negmoved', '1');
      var fit = card.querySelector('.bpf');
      if (!fit) continue;
      var body = fit.querySelector('.bcv');
      if (!body) continue;
      var lines = (body.textContent || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (!lines.length) continue;
      var keep = [], groups = {};
      for (var j = 0; j < lines.length; j++) {
        var lab = (lines[j].split(/\s+\u2014\s+|:\s/)[0] || '').replace(/^\[|\]$/g, '').trim();
        var t = negTarget(lab);
        if (t) { (groups[t] = groups[t] || []).push(lines[j]); }
        else keep.push(lines[j]);
      }
      if (!keep.length) continue;   /* never empty the patient-fit block */
      var moved = false;
      for (var cls in groups) {
        if (!groups.hasOwnProperty(cls)) continue;
        var box = targetBlock(card, cls, fit);
        var tgt = box.querySelector('.bcv');
        if (!tgt) continue;
        var already = (tgt.textContent || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
        tgt.textContent = already.concat(groups[cls]).join('\n');
        tgt.removeAttribute('data-hl');
        moved = true;
      }
      if (!moved) continue;
      body.textContent = keep.join('\n');
      body.removeAttribute('data-hl');
    }
  }

  /* In a source or reason line every bracket is a source note: draw it as a chip
     and drop the brackets. Nothing else on the line changes. */
  function tagChips(el) {
    if (!el) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.nodeValue && n.nodeValue.indexOf('[') > -1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }
    }, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i], txt = node.nodeValue || '';
      var RX = /\[([^\]\n]{1,60})\]/g, m, last = 0, frag = document.createDocumentFragment(), hit = false;
      while ((m = RX.exec(txt))) {
        var inner = m[1].replace(/\s+/g, ' ').trim();
        if (!inner) continue;
        hit = true;
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        frag.appendChild(span('tag tag-b', inner));
        last = m.index + m[0].length;
      }
      if (!hit) continue;
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    }
  }

  /* Card housekeeping for the sheet's own leftovers:
     - empty inline chips in a dose cell (they render as a stray dash),
     - a dose box holding nothing but punctuation, like ")" or "-",
     - a source line that opens with a dash ("Source: — url") or has no source at all,
     - the "No pack photo yet" placeholder. */
  var HOUSE = { photoNote: /^\s*No pack photo yet\s*$/i };
  function tidy(root) {
    var cards = cardsIn(root);
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.getAttribute('data-tidy') === '1') continue;
      card.setAttribute('data-tidy', '1');

      /* empty chips left in the dose cell */
      var chips = card.querySelectorAll('.dose > span');
      for (var c = chips.length - 1; c >= 0; c--) {
        if (!(chips[c].textContent || '').trim()) chips[c].parentNode.removeChild(chips[c]);
      }

      /* dose boxes with no word in them */
      var boxes = card.querySelectorAll('.dose-box');
      for (var b = boxes.length - 1; b >= 0; b--) {
        var box = boxes[b];
        var t = (box.textContent || '').trim();
        /* a box holding the heading word the card already prints, or nothing but
           punctuation, is not a dose */
        if (/^indications?\s*:?$/i.test(t)) { var w0 = box.parentNode; w0.removeChild(box); if (w0.classList && w0.classList.contains('dose-boxes') && !w0.children.length && w0.parentNode) w0.parentNode.removeChild(w0); continue; }
        if (/[A-Za-z0-9\u0600-\u06FF]/.test(t)) continue;
        var wrap = box.parentNode;
        wrap.removeChild(box);
        if (wrap && wrap.classList && wrap.classList.contains('dose-boxes') && !wrap.children.length && wrap.parentNode) {
          wrap.parentNode.removeChild(wrap);
        }
      }

      /* source line */
      var src = card.querySelector('.dsrc');
      if (src) {
        var node = src.firstChild;
        if (node && node.nodeType === 3) {
          var lead = node.nodeValue || '';
          var fixed = lead.replace(/^(\s*Source:)\s*[\u2014\u2013-]+\s*/, '$1 ');
          if (fixed !== lead) node.nodeValue = fixed;
        }
        var rest = (src.textContent || '').replace(/^\s*Source:\s*/, '').trim();
        if (!rest && !src.querySelector('a')) src.parentNode.removeChild(src);
      }

      /* source notes bracketed inside the source/reason line and the maximum box */
      tagChips(card.querySelector('.dsrc'));
      tagChips(card.querySelector('.maxd .mxv'));

      /* the missing-photo placeholder */
      var greys = card.querySelectorAll('.grey');
      for (var g = 0; g < greys.length; g++) {
        if (HOUSE.photoNote.test(greys[g].textContent || '')) greys[g].textContent = 'Pack photo not available';
      }
    }
  }

  /* accept either the document, a container, or the card element itself */
  function cardsIn(root) {
    if (root && root.classList && root.classList.contains('card')) return [root];
    return (root || document).querySelectorAll('.card');
  }

  /* One fixed card order, whatever order the sheet writes the pieces in:
       Best clinical use -> Best patient fit -> Not suitable for ->
       Why this over the others -> Maximum daily dose -> INDICATIONS -> source.
     Also drops the second, smaller copy of the maximum-dose label. Idempotent:
     a card already in this order is re-inserted where it already sits. */
  var BLK_RANK = ['bcu', 'bpf', 'bns', 'bci', 'bca', 'bix', 'btit', 'bwhy'];
  function orderCard(root) {
    var cards = cardsIn(root);
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var head = card.querySelector('.dosehead') || card.querySelector('.dose');
      if (!head || !head.parentNode) continue;
      var maxd = card.querySelector('.maxd');
      if (maxd) {
        /* the label is printed once. Some builds repeat it as a plain span, some
           as a keyword pill: drop any child that says the same words as the bold
           label, whatever element carries it. The dose text (.mxv) is never
           touched. */
        var m1 = maxd.querySelector('.mx1');
        if (m1) {
          var a = (m1.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
          var kids = [].slice.call(maxd.children);
          for (var d = 0; d < kids.length; d++) {
            var kid = kids[d];
            if (kid === m1 || kid.classList.contains('mxv')) continue;
            var kb = (kid.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
            if (!kb || kb === a) kid.parentNode.removeChild(kid);
          }
        }
      }
      var all = [].slice.call(card.querySelectorAll('.bcu, .bpf, .bns, .bci, .bca, .bix, .btit, .bwhy'));
      var known = [], unknown = [];
      for (var j = 0; j < all.length; j++) {
        var el = all[j], r = -1;
        for (var k = 0; k < BLK_RANK.length; k++) if (el.classList.contains(BLK_RANK[k])) { r = k; break; }
        if (r >= 0) known.push({ el: el, r: r, i: j });
        else unknown.push(el);
      }
      known.sort(function (x, y) { return x.r - y.r || x.i - y.i; });
      var seq = [];
      for (var m = 0; m < known.length; m++) seq.push(known[m].el);
      for (var u = 0; u < unknown.length; u++) seq.push(unknown[u]);
      if (maxd && seq.indexOf(maxd) < 0) seq.push(maxd);
      var parent = head.parentNode;
      /* the card order Mohamed asked for: General overview -> INDICATIONS ->
         Maximum daily dose -> the clinical sections -> notes. Anchor right
         after the overview block so the data order is respected. */
      var ovb = card.querySelector('.ovb');
      var ref = ovb ? ovb.nextSibling : head.nextSibling;
      var seq2 = [head];
      if (maxd) seq2.push(maxd);
      for (var q2 = 0; q2 < seq.length; q2++) {
        if (seq[q2] === head || seq[q2] === maxd) continue;
        seq2.push(seq[q2]);
      }
      for (var q3 = 0; q3 < seq2.length; q3++) parent.insertBefore(seq2[q3], ref);
    }
  }

  function orderBlocks(root) { orderCard(root); }
  function orderMaxd(root) { orderCard(root); }

  function paintSummary(root) {
    var bodies = (root || document).querySelectorAll('.bcu .bcv, .bpf .bcv, .bcc .bcv, .bcw .bcv, .bns .bcv, .btit .bcv, .bwhy .bcv, .bci .bcv, .bca .bcv, .bix .bcv');
    for (var i = 0; i < bodies.length; i++) {
      var body = bodies[i];
      if (body.getAttribute('data-hl') === '1') continue;
      /* the sheet now writes each keyword line itself (div.kwl with span.kw):
         keep that structure, only make sure a space follows the keyword so the
         sentence does not run into it */
      if (body.querySelector('.kwl')) {
        var pills = body.querySelectorAll('.kwl .kw');
        for (var q = 0; q < pills.length; q++) {
          var nx = pills[q].nextSibling;
          if (!nx) {
            pills[q].parentNode.appendChild(document.createTextNode(' '));
          } else if (nx.nodeType === 3 && !/^\s/.test(nx.nodeValue || '')) {
            nx.nodeValue = ' ' + nx.nodeValue;
          }
        }
        /* source tags inside those lines are still bracketed: turn them into
           chips without touching the sheet's own line structure */
        var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            if (n.parentNode && n.parentNode.closest && n.parentNode.closest('.kw')) return NodeFilter.FILTER_REJECT;
            return n.nodeValue && n.nodeValue.indexOf('[') > -1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
          }
        }, false);
        var tnodes = [], tn;
        while ((tn = walker.nextNode())) tnodes.push(tn);
        for (var w = 0; w < tnodes.length; w++) {
          var node = tnodes[w];
          var tmp = document.createElement('span');
          tmp.textContent = node.nodeValue;
          paint(tmp, true);
          var frag2 = document.createDocumentFragment();
          while (tmp.firstChild) frag2.appendChild(tmp.firstChild);
          if (node.parentNode) node.parentNode.replaceChild(frag2, node);
        }
        body.setAttribute('data-hl', '1');
        continue;
      }
      /* the block's own child lines are hard boundaries: textContent glues them
         together with no separator ("…in the source.Predilone 5 MHRA)Source
         page — …"), so join the children with a newline before splitting */
      var _raw = '';
      if (body.children && body.children.length) {
        for (var _c = 0; _c < body.children.length; _c++) {
          var _ct = body.children[_c].textContent || '';
          if (_ct.trim()) _raw += (_raw ? '\n' : '') + _ct.trim();
        }
      } else { _raw = body.textContent || ''; }
      var lines = summaryLines(_raw);
      body.textContent = '';
      for (var k = 0; k < lines.length; k++) {
        var line = document.createElement('div');
        line.className = hasKeyword(lines[k], true) ? 'bcline bk' : 'bcline';
        line.textContent = lines[k];
        body.appendChild(line);
        paint(line, true);
      }
      body.setAttribute('data-hl', '1');
    }
  }

  /* ---- a ladder shows only this card's drug ----
     A titration block arrives as one row per drug (Levodopa, Dopamine agonist,
     Rotigotine patch). On a card for one of them the other rows read as if they
     were this product's own dose. Keep the rows that name this card's molecule,
     and rows that name no drug at all; never blank a block, and never touch the
     words inside a row that stays. */
  var MOL_SUF = /(?:ine|ide|ate|one|ole|ane|ene|mycin|cillin|sartan|statin|pril|azole|dine|pam|mab|profen|caine|dipine|triptan|azine|amine|amide|oxide|olol|apine|oxetine|cycline|floxacin|conazole|fibrate|glitazone|gliptin|formin|onium|idine|zepam|tidine|zosin|triptyline|pramine|tadine|fenac|quine|sporin|lukast|tropium|terol|phylline|cort|sone|olone|asone|anide|zole|tine|mide|nide|zide|pamide|semide|dronate|parin|setron|prazole)$/i;
  var MOL_SKIP = /^(?:hydrochloride|dihydrochloride|chloride|maleate|fumarate|sodium|potassium|calcium|sulphate|sulfate|tartrate|citrate|phosphate|acetate|succinate|hydrate|mesylate|besylate|bromide|nitrate|migraine|medicine|tablet|tablets|capsule|capsules|syrup|solution|suspension|inhalation|inhalations|dose|doses|adults|children|patient|patients|clinical|review|course|treatment|disease|infection|infections|release|extended|immediate|sustained|topical|oral|nasal|systemic|active|single|double|triple|containing|combination|combined|related|includes|including|available|record|reference|leaflet|product|strength|warning|evidence|information|prescription|pregnancy|breastfeeding)$/i;
  function molWords(t) {
    var out = [], m = (t || '').match(/[A-Za-z][A-Za-z-]{3,24}/g) || [];
    for (var i = 0; i < m.length; i++) {
      var w = m[i].toLowerCase();
      if (MOL_SKIP.test(w) || !MOL_SUF.test(w)) continue;
      out.push(w);
    }
    return out;
  }
  /* spelling drifts between the sheet and the monograph (beclometasone /
     beclomethasone): treat a shared stem as the same drug, and keep a line
     whenever the doubt is small, because keeping loses nothing. */
  function sameDrug(name, own) {
    if (own.indexOf(name) > -1) return true;
    var toks = own.split(/[^a-z]+/), i;
    for (i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (t.length < 4) continue;
      if (t.indexOf(name) > -1 || name.indexOf(t) > -1) return true;
      var p = 0, lim = Math.min(t.length, name.length);
      while (p < lim && t.charAt(p) === name.charAt(p)) p++;
      if (p >= 6) return true;
      if (Math.abs(t.length - name.length) <= 2 && editDistance(t, name) <= 2) return true;
    }
    return false;
  }
  function editDistance(a, b) {
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur[0] = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prev = cur.slice();
    }
    return prev[b.length];
  }
  /* every molecule named anywhere on the page is the dictionary: a capitalised
     word that matches one of them is a drug name, whatever its spelling. */
  var MOL_FORM = /^(?:water|extract|leaf|leaves|oil|powder|granules|drops|spray|injection|tablet|tablets|capsule|capsules|suspension|solution|cream|ointment|gel|lotion|shampoo|sachets|syrup|vial|vials|ampoule|ampoules|pen|inhaler|nebuliser|nebulizer|patch|suppository|pessary|juice|seed|seeds|root|bark|flower|herb|herbal|dried|purified|natural|isotonic|hypertonic|sterile|modified|release|film|coated|effervescent|prolonged|gastro|resistant|soluble|dispersible|orodispersible|chewable|oral|topical|nasal|intranasal|steroid|steroids|corticosteroid|ophthalmic|otic|rectal|vaginal|inhalation|inhalations|injectable|infusion|concentrate|emulsion|elixir|linctus|paste|foam|mousse|serum|essence|balm|rub|wash|scrub|mask|soap|wipes|stick|kit|set|device|needle|syringe|cartridge|refill|value|pack|box|bottle|tube|sachet|unit|dose|doses|acid|acids|extracts|preparation|preparations|combined|combination|forte|plus|complex)$/i;
  function pageMols() {
    var set = {}, cards = document.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      var raw = (cards[i].getAttribute('data-m') || '') + ' ' + (cards[i].getAttribute('data-mol') || '');
      var w = raw.match(/[A-Za-z][A-Za-z-]{5,24}/g) || [];
      for (var j = 0; j < w.length; j++) {
        var t = w[j].toLowerCase();
        /* a form word in the molecule field is not a drug: "modified-release",
           "injections", "sea water" never become dictionary entries */
        if (t.indexOf('-') > -1) continue;
        var sing = t.replace(/s$/, '');
        if (MOL_SKIP.test(t) || MOL_FORM.test(t) || MOL_SKIP.test(sing) || MOL_FORM.test(sing)) continue;
        set[t] = 1;
      }
    }
    return Object.keys(set);
  }
  function namedDrugs(text, dict) {
    var out = [], lower = ' ' + (text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
    for (var i = 0; i < dict.length; i++) {
      var t = dict[i];
      if (lower.indexOf(' ' + t) > -1 || lower.indexOf(' ' + t + ' ') > -1) { out.push(t); continue; }
      /* spelling drift (beclometasone / beclomethasone): the stem must start a word */
      if (t.length >= 8 && lower.indexOf(' ' + t.slice(0, 8)) > -1) out.push(t);
    }
    return out;
  }
  function trimLadder(root) {
    var dict = pageMols();
    if (!dict.length) return;
    var cards = (root || document).querySelectorAll('.card');
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c];
      var own = ((card.getAttribute('data-m') || '') + ' ' + (card.getAttribute('data-mol') || '') + ' ' + (card.getAttribute('data-b') || '')).toLowerCase();
      if (!/\w/.test(own)) continue;
      var ladders = card.querySelectorAll('.btit .bcv');
      for (var b = 0; b < ladders.length; b++) {
        var body = ladders[b], lines = [], n;
        for (n = body.firstChild; n; n = n.nextSibling) if (n.nodeType === 1) lines.push(n);
        if (lines.length < 2) continue;
        var keep = [], drop = [];
        for (var k = 0; k < lines.length; k++) {
          /* the row's subject is its pill, not everything the row mentions:
             "Increase — by one step every 1-2 weeks, and every 2 weeks for
             lamotrigine" is class guidance and stays on every card; "Levodopa —
             start" is levodopa's row and leaves a pramipexole card. */
          var pill = lines[k].querySelector ? lines[k].querySelector('.kw') : null;
          var subject = pill ? (pill.textContent || '') : (lines[k].textContent || '').split(/[—–]/)[0];
          var names = namedDrugs(subject, dict);
          if (!names.length) { keep.push(lines[k]); continue; }
          var mine = false;
          for (var j = 0; j < names.length && !mine; j++) if (sameDrug(names[j], own)) mine = true;
          (mine ? keep : drop).push(lines[k]);
        }
        if (!keep.length || !drop.length) continue;
        for (var d = 0; d < drop.length; d++) if (drop[d].parentNode) drop[d].parentNode.removeChild(drop[d]);
        body.setAttribute('data-trimmed', '1');
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { chromeApp(); run(); tidy(); headings(); blocks(); splitFit(); moveNegativeLines(); paintSummary(); chrome(); orderBlocks(); trimLadder(); orderMaxd(); photo(); ltrCards(); });
  else { chromeApp(); run(); tidy(); headings(); blocks(); splitFit(); moveNegativeLines(); paintSummary(); chrome(); orderBlocks(); trimLadder(); orderMaxd(); photo(); ltrCards(); }
  window.addEventListener('load', function () { chromeApp(); run(); tidy(); headings(); blocks(); splitFit(); moveNegativeLines(); paintSummary(); chrome(); orderBlocks(); trimLadder(); orderMaxd(); photo(); ltrCards(); });
  window.doseSplit = { run: run, tidy: tidy, moveNegativeLines: moveNegativeLines, orderBlocks: orderBlocks, orderMaxd: orderMaxd, splitText: splitText, paint: paint, paintSummary: paintSummary, splitFit: splitFit, blocks: blocks, headings: headings, chrome: chrome, chromeApp: chromeApp, photo: photo, ltrCards: ltrCards, trimLadder: trimLadder };
})();
