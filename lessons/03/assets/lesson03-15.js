
/* btx: big-table viewer for the lessons' tbx tables (shadow DOM, fit-to-screen, pinch, PNG, share) */
(function(){
  if (window.__btx) return;
  var st = {open:false, zoom:1, tx:0, ty:0, fit:1, part:0, parts:1, cols:4, data:null, light:false};
  var FONT = 'Cairo, system-ui, -apple-system, Segoe UI, Tahoma, sans-serif';
  var MAXLONG = 5200;

  function theme(){
    var cs = getComputedStyle(document.body);
    return {bg: cs.backgroundColor || '#0b1020', fg: cs.color || '#e8eefc'};
  }

  /* ---------- read the current tbx table ---------- */
  function readTbx(){
    var host = document.getElementById('tbx-host');
    if (!host) return null;
    var tb = host.querySelector('table');
    if (!tb) return null;
    var h = host.querySelector('.tbx-h');
    var title = '';
    if (h){ var c = h.cloneNode(true); var k = c.querySelector('.tbx-kind'); if (k) k.remove(); title = (c.textContent||'').trim(); }
    var meta = host.querySelector('.tbx-meta');
    var head = [], rows = [];
    var hr = tb.tHead ? tb.tHead.rows[0] : tb.querySelector('tr');
    if (hr) [].slice.call(hr.cells).forEach(function(c){ head.push((c.textContent||'').trim()); });
    var body = tb.tBodies.length ? tb.tBodies[0] : tb;
    [].slice.call(body.rows).forEach(function(r){
      if (r.parentNode && r.parentNode.tagName === 'THEAD') return;
      var cells = [].slice.call(r.cells).map(function(c){ return (c.textContent||'').trim(); });
      if (cells.length > 1) rows.push(cells);
    });
    if (!head.length && rows.length){ head = rows.shift(); }
    return {title: title, src: meta ? (meta.textContent||'').trim() : '', head: head, rows: rows};
  }

  /* ---------- shadow overlay ---------- */
  var host = document.createElement('div');
  host.id = 'btx-root';
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:none';
  var sr = host.attachShadow({mode:'open'});
  sr.innerHTML = [
    '',
    '<div class="wrap">',
    '<div class="bar"><span class="ttl"></span>',
    '<button data-a="part">أجزاء</button>',
    '<button data-a="zo">+</button><button data-a="zm">−</button><button data-a="fit">ملاءمة</button>',
    '<button data-a="pal">الصورة: غامق</button>',
    '<button class="p" data-a="dl">نزّل الصورة</button>',
    '<button data-a="share">شارك</button>',
    '<button data-a="close">إغلاق</button></div>',
    '<div class="view"><div class="stage"></div><div class="note"></div></div>',
    '</div>'
  ].join('');
  document.documentElement.appendChild(host);
  var $ = function(s){ return sr.querySelector(s); };
  var wrapEl = $('.wrap'), barEl = $('.bar'), viewEl = $('.view'), stageEl = $('.stage'), noteEl = $('.note'), ttlEl = $('.ttl');

  function paintTheme(){
    var t = theme();
    var light = st.light;
    wrapEl.style.background = light ? '#ffffff' : t.bg;
    wrapEl.style.color = light ? '#0b1020' : t.fg;
    var cells = sr.querySelectorAll('th,td');
    var line = light ? 'rgba(11,16,32,.14)' : 'rgba(255,255,255,.14)';
    for (var i=0;i<cells.length;i++) cells[i].style.borderBottomColor = line;
    var first = sr.querySelectorAll('td:first-child');
    var bgc = light ? '#eef4ff' : 'rgba(255,255,255,.05)';
    for (var j=0;j<first.length;j++){ first[j].style.background = bgc; }
    var ths = sr.querySelectorAll('thead th');
    var hb = light ? '#e0effe' : 'rgba(255,255,255,.10)';
    for (var k=0;k<ths.length;k++) ths[k].style.background = hb;
    sr.querySelector('[data-a="pal"]').textContent = 'الصورة: ' + (light ? 'فاتح' : 'غامق');
  }

  function partCols(){
    var n = st.data.head.length;
    if (n <= 4) { st.parts = 1; st.cols = n; return; }
    var per = 3;
    st.parts = Math.ceil((n-1)/per);
    st.cols = 1 + per;
  }

  function renderPart(){
    var d = st.data, n = d.head.length, idx = [];
    if (st.parts <= 1) { for (var i=0;i<n;i++) idx.push(i); }
    else {
      idx.push(0);
      var start = 1 + st.part*3;
      for (var j=start; j<Math.min(start+3, n); j++) idx.push(j);
    }
    var html = '<table><thead><tr>' + idx.map(function(i){ return '<th>'+(d.head[i]||'')+'</th>'; }).join('') + '</tr></thead><tbody>';
    d.rows.forEach(function(r){
      html += '<tr>' + idx.map(function(i){ return '<td>'+(r[i]||'')+'</td>'; }).join('') + '</tr>';
    });
    html += '</tbody></table>';
    stageEl.innerHTML = html;
    ttlEl.textContent = d.title + (st.parts>1 ? (' — جزء '+(st.part+1)+' من '+st.parts) : '');
    sr.querySelector('[data-a="part"]').style.display = st.parts>1 ? '' : 'none';
    paintTheme();
  }

  function fitNow(){
    var tb = stageEl.querySelector('table');
    if (!tb) return;
    stageEl.style.transform = 'none';
    var w = tb.scrollWidth || tb.offsetWidth, h = tb.scrollHeight || tb.offsetHeight;
    var vw = viewEl.clientWidth - 16, vh = viewEl.clientHeight - 24;
    if (!w || !h || !vw || !vh) return;
    st.fit = Math.min(vw/w, vh/h, 1);
    st.zoom = 1; st.tx = 0; st.ty = 0;
    apply();
    noteEl.textContent = 'الملاءمة ' + Math.round(st.fit*100) + '% · اسحب بإصبعين للتكبير حتى 6×';
  }

  function apply(){
    var s = st.fit * st.zoom;
    stageEl.style.transform = 'translate(' + st.tx + 'px,' + st.ty + 'px) scale(' + s + ')';
  }

  function clampPan(){
    var tb = stageEl.querySelector('table'); if (!tb) return;
    var s = st.fit*st.zoom;
    var w = tb.scrollWidth*s, h = tb.scrollHeight*s;
    var vw = viewEl.clientWidth, vh = viewEl.clientHeight;
    var maxX = Math.max(0, (w - vw)/2 + 20), maxY = Math.max(0, (h - vh)/2 + 20);
    st.tx = Math.max(-maxX, Math.min(maxX, st.tx));
    st.ty = Math.max(-maxY, Math.min(maxY, st.ty));
  }

  /* ---------- gestures ---------- */
  var pts = {}, last = null, pinch0 = 0, zoom0 = 1;
  viewEl.addEventListener('pointerdown', function(e){
    pts[e.pointerId] = {x:e.clientX, y:e.clientY};
    var ids = Object.keys(pts);
    if (ids.length === 1){ last = {x:e.clientX, y:e.clientY}; }
    else if (ids.length === 2){ pinch0 = dist(ids); zoom0 = st.zoom; }
    try { viewEl.setPointerCapture(e.pointerId); } catch(err){}
  });
  function dist(ids){
    var a = pts[ids[0]], b = pts[ids[1]];
    return Math.hypot(a.x-b.x, a.y-b.y) || 1;
  }
  viewEl.addEventListener('pointermove', function(e){
    if (!pts[e.pointerId]) return;
    pts[e.pointerId] = {x:e.clientX, y:e.clientY};
    var ids = Object.keys(pts);
    if (ids.length >= 2){
      var z = zoom0 * (dist(ids)/pinch0);
      st.zoom = Math.max(1, Math.min(6, z));
      clampPan(); apply();
    } else if (last){
      st.tx += (e.clientX - last.x); st.ty += (e.clientY - last.y);
      last = {x:e.clientX, y:e.clientY};
      if (st.zoom > 1){ clampPan(); } else { st.tx = 0; st.ty = 0; }
      apply();
    }
  });
  function up(e){ delete pts[e.pointerId]; if (!Object.keys(pts).length){ last = null; if (st.zoom < 1.02){ st.zoom = 1; st.tx = 0; st.ty = 0; apply(); } } }
  viewEl.addEventListener('pointerup', up);
  viewEl.addEventListener('pointercancel', up);
  viewEl.addEventListener('wheel', function(e){
    if (!e.ctrlKey) return;
    e.preventDefault();
    st.zoom = Math.max(1, Math.min(6, st.zoom * (e.deltaY < 0 ? 1.12 : 0.9)));
    clampPan(); apply();
  }, {passive:false});

  /* ---------- open / close ---------- */
  function open(){
    var d = readTbx(); if (!d || !d.rows.length) return;
    st.data = d; st.part = 0; st.zoom = 1; st.tx = 0; st.ty = 0;
    partCols(); renderPart();
    host.style.display = 'block';
    st.open = true;
    requestAnimationFrame(function(){ requestAnimationFrame(fitNow); });
  }
  function close(){ host.style.display = 'none'; st.open = false; }

  /* ---------- PNG ---------- */
  function exportPng(){
    var d = st.data; if (!d) return null;
    var light = st.light;
    var t = theme();
    var bg = light ? '#ffffff' : t.bg, fg = light ? '#0b1020' : t.fg;
    var PAD = 44, GAP = 18, FS = 26, LH = 40;
    var n = d.head.length;
    var W = Math.max(1240, Math.ceil((PAD*2 + (n-1)*(190+GAP))/0.84));
    var meas = document.createElement('canvas').getContext('2d');
    function wrap(txt, w, fontStr){
      meas.font = fontStr; var out = [], line = '';
      String(txt).split(' ').forEach(function(word){
        var test = line ? line+' '+word : word;
        if (meas.measureText(test).width <= w){ line = test; return; }
        if (line){ out.push(line); line = ''; }
        var cur = '';
        for (var ci=0; ci<word.length; ci++){ var t2 = cur+word[ci]; if (meas.measureText(t2).width > w && cur){ out.push(cur); cur = word[ci]; } else { cur = t2; } }
        line = cur;
      });
      if (line) out.push(line);
      return out.length ? out : [''];
    }
    var labW = Math.round(W*0.18), rest = W - PAD*2 - labW - GAP*(n-1), colW = Math.round(rest/(n-1||1));
    var lines = function(txt, w, k){ return wrap(txt, w, (k===0?800:600)+' '+FS+'px '+FONT); };
    var rowsH = d.rows.map(function(r){ return Math.max.apply(null, r.map(function(c,k){ return lines(c, (k===0?labW:colW)-10, k).length; }))*LH + 18; });
    var headH = LH+18, titleH = 64, srcH = d.src ? 44 : 0;
    var H = PAD + titleH + headH + rowsH.reduce(function(a,b){ return a+b; }, 0) + srcH + PAD;
    var scale = 2;
    if (Math.max(W, H) * scale > MAXLONG) scale = MAXLONG / Math.max(W, H);
    var c = document.createElement('canvas');
    c.width = Math.round(W*scale); c.height = Math.round(H*scale);
    var x = c.getContext('2d');
    x.scale(scale, scale);
    x.fillStyle = bg; x.fillRect(0,0,W,H);
    x.direction = 'rtl'; x.textAlign = 'right'; x.textBaseline = 'top';
    x.fillStyle = fg; x.font = '800 '+(FS+6)+'px '+FONT;
    x.fillText(d.title || '', W-PAD, PAD);
    var y = PAD + titleH;
    x.fillStyle = light ? '#e0effe' : 'rgba(255,255,255,.10)'; x.fillRect(PAD, y, W-PAD*2, headH);
    x.fillStyle = light ? '#1d4ed8' : fg; x.font = '800 '+FS+'px '+FONT;
    var cx = W-PAD;
    d.head.forEach(function(col,k){
      var w = (k===0)?labW:colW;
      x.fillText(col || '', cx-10, y+9);
      cx -= w+GAP;
    });
    y += headH;
    d.rows.forEach(function(r, ri){
      if (ri%2===0){ x.fillStyle = light ? '#f7fbff' : 'rgba(255,255,255,.035)'; x.fillRect(PAD, y, W-PAD*2, rowsH[ri]); }
      var px = W-PAD;
      r.forEach(function(cell,k){
        var w = (k===0)?labW:colW;
        x.fillStyle = (k===0) ? (light ? '#4b6382' : fg) : fg;
        x.font = (k===0?800:600)+' '+FS+'px '+FONT;
        lines(cell||'', w-10, k).forEach(function(ln, li){ x.fillText(ln, px-10, y+9+li*LH); });
        px -= w+GAP;
      });
      y += rowsH[ri];
      x.fillStyle = light ? '#c7e2fe' : 'rgba(255,255,255,.14)';
      x.fillRect(PAD, y, W-PAD*2, 1);
    });
    if (d.src){
      x.fillStyle = light ? '#4b6382' : fg; x.font = '700 '+(FS-6)+'px '+FONT;
      x.fillText('المصدر: '+d.src, W-PAD, H-PAD-srcH+18);
    }
    window.__btxPng = [c.width, c.height];
    return new Promise(function(res){ c.toBlob(function(b){ res({blob:b, name:(d.title||'table')+'.png', w:c.width, h:c.height}); }, 'image/png'); });
  }

  function saveBlob(r){
    if (!r || !r.blob) return;
    var url = URL.createObjectURL(r.blob);
    var a = document.createElement('a');
    a.href = url; a.download = r.name; a.click();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
  }

  /* ---------- buttons ---------- */
  sr.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'close') return close();
    if (a === 'fit') return fitNow();
    if (a === 'zo'){ st.zoom = Math.min(6, st.zoom*1.25); clampPan(); apply(); return; }
    if (a === 'zm'){ st.zoom = Math.max(1, st.zoom/1.25); clampPan(); apply(); return; }
    if (a === 'part'){ st.part = (st.part+1) % st.parts; renderPart(); fitNow(); return; }
    if (a === 'pal'){ st.light = !st.light; paintTheme(); return; }
    if (a === 'dl'){ exportPng().then(saveBlob); return; }
    if (a === 'share'){
      exportPng().then(function(r){
        if (!r) return;
        try {
          var f = new File([r.blob], r.name, {type:'image/png'});
          if (navigator.canShare && navigator.canShare({files:[f]})) navigator.share({files:[f], title: st.data.title});
          else saveBlob(r);
        } catch(err){ saveBlob(r); }
      });
      return;
    }
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && st.open) close(); });

  /* hook the lessons' own buttons (capture, so the page handler never runs) */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'tbx-big'){ e.preventDefault(); e.stopImmediatePropagation(); open(); }
    else if (t.id === 'tbx-png' || t.id === 'tbx-dl'){ e.preventDefault(); e.stopImmediatePropagation(); exportPng().then(saveBlob); }
  }, true);

  window.__btx = {open: open, close: close, exportPng: exportPng, state: st, fitNow: fitNow};
})();
