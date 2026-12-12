(function(){
 var SEL='bdi[dir="ltr"],[dir="ltr"],.tw,.hl,.en-term,.math-pill,.generic-pill,.pill';
 var WJ='\u2060';
 function mk(el,pre,post,ltr){
  var w=document.createElement(ltr?'bdi':'span');
  if(ltr)w.setAttribute('dir','ltr');
  w.className='np-g';
  el.parentNode.insertBefore(w,el);
  if(pre)w.appendChild(document.createTextNode(pre));
  w.appendChild(el);
  if(post)w.appendChild(document.createTextNode(post));
  try{var vw=document.documentElement.clientWidth||390;
      var lim=Math.min((w.parentElement?w.parentElement.clientWidth:vw)-2, vw*0.6);
      if(lim>0&&w.getBoundingClientRect().width>lim){
        w.style.whiteSpace='normal';
        w.insertBefore(document.createTextNode(WJ),el);
        w.insertBefore(document.createTextNode(WJ),el.nextSibling);
      }}catch(e){}
 }
 function bind(root){
  var els=root.querySelectorAll?root.querySelectorAll(SEL):[];
  for(var i=0;i<els.length;i++){
   var el=els[i];
   if(!el.parentNode)continue;
   if((el.parentNode.className||'')==='np-g')continue;
   if((el.textContent||'').length>400)continue;
   var pv=el.previousSibling,nx=el.nextSibling,preP='',postP='',pre='',post='';
   if(pv&&pv.nodeType===3){var m=/([\s\u00A0]*)([\(\[])$/.exec(pv.nodeValue);if(m)preP=m[2];}
   if(nx&&nx.nodeType===3){var n=/^([\)\]])/.exec(nx.nodeValue);if(n)postP=n[1];}
   if(!preP&&!postP){
    if(pv&&pv.nodeType===3){var m2=/([\s\u00A0]*)([.,;:!?،؛«])$/.exec(pv.nodeValue);if(m2)pre=m2[2];}
    if(nx&&nx.nodeType===3){var n2=/^([.,;:!?،؛»])/.exec(nx.nodeValue);if(n2)post=n2[1];}
   }
   if(preP||postP){
    if(preP){pv.nodeValue=pv.nodeValue.slice(0,pv.nodeValue.length-1);el.insertBefore(document.createTextNode(preP),el.firstChild);}
    if(postP){nx.nodeValue=nx.nodeValue.slice(1);el.appendChild(document.createTextNode(postP));}
   }else if(pre||post){
    if(pre)pv.nodeValue=pv.nodeValue.slice(0,pv.nodeValue.length-1);
    if(post)nx.nodeValue=nx.nodeValue.slice(1);
    mk(el,pre,post,false);
   }
  }
 }
 function run(){try{bind(document);}catch(e){}}
 run();
 try{if(typeof window.fcRedraw==='function'&&!window.fcRedraw.__np){var _o=window.fcRedraw;var _w=function(){var r=_o.apply(this,arguments);run();return r;};_w.__np=1;window.fcRedraw=_w;}}catch(e){}
 window.__npBind=run;
 var t=null;
 try{new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;run();},80);}).observe(document.body,{childList:true,subtree:true});}catch(e){}
 document.addEventListener('click',function(){setTimeout(run,60);},true);
})();

(function(){
var T=[
 {
  "kind": "اختيار",
  "title": "قرار البداية حسب التشخيص",
  "short": "خطوط العلاج",
  "source": "اقرأ المصدر في كل صف",
  "cols": [
   "التشخيص",
   "إيه اللي يوجّه البداية؟",
   "المصدر"
  ],
  "rows": [
   [
    "القلق العام",
    "علاج نفسي مكثف أو دواء حسب التفضيل. لو اختار الدوا: SSRI.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §§1.2.17, 1.2.23</a></small>"
   ],
   [
    "الهلع",
    "لو الدوا مناسب: SSRI مرخص للهلع؛ راجع اختيار العلاج المعرفي السلوكي.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §§1.3.12, 1.3.25</a></small>"
   ],
   [
    "القلق الاجتماعي",
    "العلاج المعرفي السلوكي الفردي المخصص أولًا؛ لو الشخص اختار الدوا: Escitalopram أو Sertraline.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG159/chapter/recommendations\">NICE CG159, §§1.3.2–1.3.6</a></small>"
   ]
  ]
 },
 {
  "kind": "تحذير",
  "title": "سؤال قبل ما تسمي الحالة مقاومة",
  "short": "قبل التصعيد",
  "source": "مصادر الصفوف تحت المضمون",
  "cols": [
   "سؤال",
   "ليه يغيّر القرار؟",
   "المصدر"
  ],
  "rows": [
   [
    "إيه العلاج اللي اتجرّب فعليًا؟",
    "فرّق بين مشكلة في الالتزام أو التحمل وبين تجربة كافية من غير استجابة.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §1.2.38</a></small>"
   ],
   [
    "هل الدوا كان مناسب للتشخيص؟",
    "الهلع والقلق العام مش نفس ترتيب العلاج ولا نفس مدة الاستمرار.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://www.nice.org.uk/guidance/CG113/chapter/Recommendations\">NICE CG113, §§1.2.33, 1.3.27</a></small>"
   ]
  ]
 },
 {
  "kind": "سحب",
  "title": "السحب: فرّق بين وتيرة الخفض وفترة الرصد",
  "short": "المتابعة",
  "source": "مصدرين مختلفين؛ الأرقام مش قاعدة واحدة",
  "cols": [
   "الموضع",
   "القاعدة",
   "المصدر"
  ],
  "rows": [
   [
    "ماودزلي: اقتراح بداية",
    "حوالي <bdi dir=\"ltr\">5–10%</bdi> من آخر جرعة في الشهر لبعض المرضى، حسب التحمل. <bdi dir=\"ltr\">٢–٤</bdi> أسابيع هنا لرصد الأعراض بعد الخفض، أو لحد ما تهدى؛ مش فاصل إلزامي.",
    "<small class=\"l02-src\" dir=\"ltr\">Maudsley 15e, pp. 467–469</small>"
   ],
   [
    "الإرشاد المشترك: اقتراح بداية",
    "عادةً <bdi dir=\"ltr\">5–10%</bdi> كل <bdi dir=\"ltr\">٢–٤</bdi> أسابيع. التوصية بتقول عادةً ما تتجاوزش <bdi dir=\"ltr\">25%</bdi> خلال أسبوعين؛ الحد المعتاد مش هدف بداية.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://link.springer.com/article/10.1007/s11606-025-09499-2\">Joint BZD Tapering Guideline, Rec. 6</a></small>"
   ],
   [
    "علامات انسحاب مهمة",
    "راجع كل خطوة وفكّر في التباطؤ أو الوقف المؤقت.",
    "<small class=\"l02-src\" dir=\"ltr\"><a href=\"https://link.springer.com/article/10.1007/s11606-025-09499-2\">Joint BZD Tapering Guideline, Recs. 8–9</a></small>"
   ]
  ]
 }
], i=0, fs=12;
var chips=document.getElementById('tbx-chips'), host=document.getElementById('tbx-host');
function colsOf(t){return t.cols.map(function(c,k){return (k===0&&!c)?'البند':c;});}
function chipBar(){var c={};T.forEach(function(t){c[t.kind]=(c[t.kind]||0)+1;});
 chips.innerHTML=T.map(function(t,k){return '<button class="tbx-chip'+(k===i?' on':'')+'" data-k="'+k+'">'+(c[t.kind]>1?(t.kind+' · '+t.short):t.kind)+'</button>';}).join('');
 Array.prototype.forEach.call(chips.querySelectorAll('.tbx-chip'),function(b){b.onclick=function(){i=+b.dataset.k;render();};});}
function tableHTML(t){return '<div class="tbx-scroll"><table><thead><tr>'+colsOf(t).map(function(c){return '<th>'+c+'</th>';}).join('')+'</tr></thead><tbody>'+
 t.rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';}
function render(){var t=T[i];
 host.innerHTML='<p class="tbx-h">'+t.title+'<span class="tbx-kind">'+t.kind+'</span></p><p class="tbx-meta">'+t.source+'</p>'+tableHTML(t)+
  '<div style="display:flex;gap:8px;margin-top:12px"><button class="tbx-btn p" id="tbx-big">عرض كبير</button><button class="tbx-btn" id="tbx-png">تنزيل صورة</button></div>';
 document.getElementById('tbx-big').onclick=openBig;
 document.getElementById('tbx-png').onclick=function(){exportPNG(T[i]);};
 chipBar();}
function openBig(){var t=T[i];document.getElementById('tbx-ovt').textContent=t.title;
 document.getElementById('tbx-ovbody').innerHTML=tableHTML(t);
 var tb=document.querySelector('#tbx-ovbody table');tb.style.fontSize=fs+'px';
 document.getElementById('tbx-ov').classList.add('on');}
document.getElementById('tbx-cl').onclick=function(){document.getElementById('tbx-ov').classList.remove('on');};
document.getElementById('tbx-zo').onclick=function(){fs=Math.min(26,fs+2);var tb=document.querySelector('#tbx-ovbody table');if(tb)tb.style.fontSize=fs+'px';};
document.getElementById('tbx-zm').onclick=function(){fs=Math.max(9,fs-2);var tb=document.querySelector('#tbx-ovbody table');if(tb)tb.style.fontSize=fs+'px';};
document.getElementById('tbx-prev').onclick=function(){i=(i-1+T.length)%T.length;render();};
document.getElementById('tbx-next').onclick=function(){i=(i+1)%T.length;render();};
document.getElementById('tbx-dl').onclick=function(){exportPNG(T[i]);};
function exportPNG(t){
 var PAD=44,COLGAP=18,FS=26,LH=40,HFS=26;
 var n0=t.cols.length, W=Math.max(1240,Math.ceil((PAD*2+(n0-1)*(190+COLGAP))/0.84));
 var tmp=document.createElement('canvas').getContext('2d');
 var wrap=function(txt,w,fontStr){tmp.font=fontStr;var out=[],line='';String(txt).split(' ').forEach(function(word){
   var test=line?line+' '+word:word;
   if(tmp.measureText(test).width<=w){line=test;return;}
   if(line){out.push(line);line='';}
   var cur='';for(var ci=0;ci<word.length;ci++){var t2=cur+word[ci];if(tmp.measureText(t2).width>w&&cur){out.push(cur);cur=word[ci];}else{cur=t2;}}
   line=cur;});
  if(line)out.push(line);return out;};
 var cellLines=function(txt,w,k){var v=document.createElement("div");v.innerHTML=txt;return wrap(v.textContent,w,(k===0?800:600)+' '+FS+'px Cairo, system-ui, sans-serif');};
 var labW=Math.round(W*0.16), rest=W-PAD*2-labW-COLGAP*(n0-1), colW=Math.round(rest/(n0-1));
 var rowsH=t.rows.map(function(r){return Math.max.apply(null,r.map(function(c,k){return cellLines(c,k===0?labW:colW,k).length;}))*LH+18;});
 var headH=LH+18, titleH=64, srcH=44;
 var H=PAD+titleH+headH+rowsH.reduce(function(a,b){return a+b;},0)+srcH+PAD;
 var c=document.createElement('canvas');c.width=W*2;c.height=H*2;var x=c.getContext('2d');x.scale(2,2);
 x.fillStyle='#ffffff';x.fillRect(0,0,W,H);
 x.direction='rtl';x.textAlign='right';x.textBaseline='top';
 x.fillStyle='#091a2e';x.font='800 '+(FS+6)+'px Cairo, system-ui, sans-serif';
 x.fillText(t.title,W-PAD,PAD);
 x.textAlign='left';x.fillStyle='#1d4ed8';x.font='800 '+(FS-8)+'px Cairo, system-ui, sans-serif';x.fillText(t.kind,PAD,PAD+12);x.textAlign='right';
 var y=PAD+titleH;
 x.fillStyle='#e0effe';x.fillRect(PAD,y,W-PAD*2,headH);
 x.fillStyle='#1d4ed8';x.font='800 '+HFS+'px Cairo, system-ui, sans-serif';
 var cx=W-PAD;
 colsOf(t).forEach(function(col,k){var w=(k===0)?labW:colW;x.fillText(col,cx-10,y+9);cx-=w+COLGAP;});
 y+=headH;
 t.rows.forEach(function(r,ri){
  if(ri%2===0){x.fillStyle='#f7fbff';x.fillRect(PAD,y,W-PAD*2,rowsH[ri]);}
  var px=W-PAD;
  r.forEach(function(cell,k){var w=(k===0)?labW:colW;
   x.fillStyle=(k===0)?'#4b6382':'#091a2e';x.font=(k===0?800:600)+' '+FS+'px Cairo, system-ui, sans-serif';
   cellLines(cell,w-10,k).forEach(function(ln,li){x.fillText(ln,px-10,y+9+li*LH);});
   px-=w+COLGAP;});
  y+=rowsH[ri];
  x.fillStyle='#c7e2fe';x.fillRect(PAD,y,W-PAD*2,1);});
 x.fillStyle='#4b6382';x.font='700 '+(FS-6)+'px Cairo, system-ui, sans-serif';
 x.fillText('المصدر: '+t.source,W-PAD,H-PAD-srcH+18);
 c.toBlob(function(b){var url=URL.createObjectURL(b);var a=document.createElement('a');a.href=url;a.download=t.title+'.png';a.click();},'image/png');
 window.__pngSize=[c.width,c.height];}
render();})();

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
      var cells = [].slice.call(r.cells).map(function(c){var cl=c.cloneNode(true);cl.querySelectorAll('bdi[dir=ltr],small[dir=ltr]').forEach(function(v){v.replaceWith(document.createTextNode('\u2066'+v.textContent+'\u2069'));});return (cl.textContent||'').trim();});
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
    '<style>',
    ':host{all:initial}',
    '.wrap{position:fixed;inset:0;display:flex;flex-direction:column;background:#0b1020;color:#e8eefc;font-family:'+FONT+'}',
    '.bar{display:flex;align-items:center;gap:6px;padding:8px 10px;flex-wrap:wrap;border-bottom:1px solid rgba(255,255,255,.14)}',
    '.ttl{font-weight:800;font-size:13px;flex:1 1 220px;min-width:120px}',
    'button{font-family:inherit;font-size:12px;font-weight:800;padding:8px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:inherit;cursor:pointer}',
    'button.p{background:#2563eb;border-color:#2563eb;color:#fff}',
    '.view{position:relative;flex:1;overflow:hidden;touch-action:none}',
    '.stage{position:absolute;top:0;right:0;transform-origin:top right;will-change:transform}',
    'table{border-collapse:separate;border-spacing:0;font-size:15px;line-height:1.5;background:transparent}',
    'th,td{padding:9px 11px;border-bottom:1px solid rgba(255,255,255,.12);vertical-align:top;text-align:right;white-space:normal}',
    'thead th{font-weight:800;font-size:14px;position:sticky;top:0}',
    'td:first-child,th:first-child{position:sticky;right:0;font-weight:800;z-index:2}',
    'td:first-child{box-shadow:-1px 0 0 rgba(255,255,255,.12) inset}',
    '.note{position:absolute;bottom:6px;left:10px;font-size:11px;opacity:.75}',
    '</style>',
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
        lines(cell||'', w-10, k).forEach(function(ln, li){ x.direction=k===n-1?'ltr':'rtl'; x.fillText(ln, px-10, y+9+li*LH); });
        px -= w+GAP;
      });
      y += rowsH[ri];
      x.fillStyle = light ? '#c7e2fe' : 'rgba(255,255,255,.14)';
      x.fillRect(PAD, y, W-PAD*2, 1);
    });
    if (d.src){
      x.fillStyle = light ? '#4b6382' : fg; x.font = '700 '+(FS-6)+'px '+FONT;
      x.direction='rtl'; x.fillText('المصدر: '+d.src, W-PAD, H-PAD-srcH+18);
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

(function(){
  var KEY='fc_srs_v1|'+location.pathname;
  var INT=[0,1,3,7,16,35];
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){ return {}; } }
  function save(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
  function iso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function today(){ return iso(new Date()); }
  function addDays(t,n){ var p=t.split('-'); var d=new Date(+p[0],+p[1]-1,+p[2]); d.setDate(d.getDate()+n); return iso(d); }
  function diffDays(a,b){ var pa=a.split('-'),pb=b.split('-'); return Math.round((new Date(+pb[0],+pb[1]-1,+pb[2])-new Date(+pa[0],+pa[1]-1,+pa[2]))/86400000); }
  function toast(m){ try{ showToast(m); }catch(e){} }

  function adapter(){
    try{
      if (typeof flashcardsData!=='undefined' && typeof renderFlashcard==='function' && typeof fcFiltered!=='undefined'){
        return {all:function(){return flashcardsData;}, deck:function(){return fcFiltered;}, setDeck:function(a){fcFiltered=a;},
                idx:function(){return fcIndex;}, setIdx:function(i){fcIndex=i;}, render:function(){renderFlashcard();},
                key:function(c){return String(c&&c.q||'');}};
      }
      if (typeof flashcardsData!=='undefined' && typeof renderFlashcard==='function' && typeof activeFlashcards!=='undefined'){
        return {all:function(){return flashcardsData;}, deck:function(){return activeFlashcards;}, setDeck:function(a){activeFlashcards=a;},
                idx:function(){return fcIndex;}, setIdx:function(i){fcIndex=i;}, render:function(){renderFlashcard();},
                key:function(c){return String((c&&(c.id||c.q))||'');}};
      }
      if (typeof flashcardsMasterData!=='undefined' && typeof renderCurrentFlashcard==='function' && typeof fcDeck!=='undefined'){
        return {all:function(){return flashcardsMasterData;}, deck:function(){return fcDeck;}, setDeck:function(a){fcDeck=a;},
                idx:function(){return fcIndex;}, setIdx:function(i){fcIndex=i;}, render:function(){renderCurrentFlashcard();},
                key:function(c){return String((c&&(c.id||c.q))||'');}};
      }
    }catch(e){}
    return null;
  }
  var A=null, S=load(), queue=[], session=false;
  function ad(){ if(!A) A=adapter(); return A; }

  var style=document.createElement('style');
  style.textContent='#fcSrsBar{max-width:880px;margin:0 auto 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}'
   +'#fcSrsBar .fc-srs-note{font-size:.82rem;font-weight:800;color:var(--text-muted)}'
   +'#fcSrsBar button{font-size:13px;padding:10px 14px}'
   +'#fcSrsBar .fc-srs-rate{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;width:100%}'
   +'#fcSrsBar .fc-srs-rate button{flex:1 1 0;min-width:88px}'
   +'#fcSrsBar .fc-srs-session{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;width:100%}'
   +'#fcSrsBar #fcSrsDueN{font-weight:900}';
  document.head.appendChild(style);

  function buildBar(){
    if(document.getElementById('fcSrsBar')) return;
    var panel=document.getElementById('tab-flashcards'); if(!panel) return;
    var anchor=panel.querySelector('.flashcard-stage')||panel.querySelector('.fc-studio')||panel.querySelector('#fcCard3D')||panel.querySelector('#fcActionBar')||panel.querySelector('.fc-bar')||panel.querySelector('#fcCardEl');
    if(!anchor) return;
    var d=document.createElement('div'); d.id='fcSrsBar';
    d.innerHTML='<button type="button" class="btn-primary" id="fcSrsStart">ابدأ مراجعة النهاردة (<span id="fcSrsDueN">0</span>)</button>'
      +'<span class="fc-srs-note" id="fcSrsNote"></span>'
      +'<div class="fc-srs-rate" id="fcSrsRate" style="display:none">'
      +'<button type="button" class="btn-outline" data-srs="again">🔁 صعبة</button>'
      +'<button type="button" class="btn-outline" data-srs="good">👍 حسناً</button>'
      +'<button type="button" class="btn-outline" data-srs="easy">✨ سهلة</button></div>'
      +'<div class="fc-srs-session" id="fcSrsSession" style="display:none">'
      +'<button type="button" class="btn-outline" id="fcSrsShuffle">🔀 خلط</button>'
      +'<button type="button" class="btn-outline" id="fcSrsEnd">إنهاء المراجعة</button></div>';
    anchor.parentNode.insertBefore(d, anchor);
    d.querySelector('#fcSrsStart').addEventListener('click', startReview);
    d.querySelector('#fcSrsShuffle').addEventListener('click', shuffleQueue);
    d.querySelector('#fcSrsEnd').addEventListener('click', function(){ endReview(false); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-srs]'), function(b){ b.addEventListener('click', function(){ rate(b.getAttribute('data-srs')); }); });
  }

  function dueCount(){ var a=ad(); if(!a) return 0; var t=today(), n=0;
    a.all().forEach(function(c){ var st=S[a.key(c)]; if(!st||!st.due||st.due<=t) n++; }); return n; }

  function ui(){
    buildBar();
    var a=ad(); if(!a) return;
    var n=dueCount(), start=document.getElementById('fcSrsStart'), dn=document.getElementById('fcSrsDueN');
    var note=document.getElementById('fcSrsNote'), rate=document.getElementById('fcSrsRate'), sess=document.getElementById('fcSrsSession');
    if(dn) dn.textContent=n;
    if(start) start.style.display=session?'none':'';
    if(rate) rate.style.display=session?'flex':'none';
    if(sess) sess.style.display=session?'flex':'none';
    if(note){
      if(session) note.textContent='مراجعة النهاردة: '+Math.min(a.idx()+1,queue.length)+' من '+queue.length;
      else if(n===0) note.textContent='مفيش مراجعة مستحقة النهاردة — تقدر تتصفح البطاقات عادي.';
      else note.textContent=n+' بطاقة مستحقة النهاردة. مفيش حاجة بتفتح لوحدها.';
    }
  }

  function decorate(){
    var a=ad(); if(!a) return;
    var card=a.deck()[a.idx()];
    var el=document.getElementById('fcSrsBadge');
    if(!el){
      var face=document.getElementById('fcFrontFace')||document.querySelector('#tab-flashcards .flashcard-front')||document.querySelector('#tab-flashcards .fc-scene')||document.querySelector('#tab-flashcards .flashcard-face')||document.getElementById('fcFrontText');
      var stg=null;
      if(!face){ stg=document.getElementById('fcStage')||document.querySelector('#tab-flashcards .flashcard-stage'); if(!stg) return; }
      el=document.createElement('span'); el.id='fcSrsBadge'; el.className='tag';
      el.style.cssText='border-color:var(--primary);color:var(--primary);display:block;width:fit-content;margin:0 0 8px';
      if(face) face.insertBefore(el, face.firstChild); else stg.parentNode.insertBefore(el, stg);
    }
    if(!card){ el.textContent=''; return; }
    var st=S[a.key(card)];
    if(!st||!st.due){ el.textContent='🆕 جديدة'; return; }
    var n=diffDays(today(), st.due);
    el.textContent=(n<=0)?'📅 مستحقة النهاردة':('⏳ بعد '+n+' يوم');
  }

  function startReview(){
    var a=ad(); if(!a) return;
    var t=today(), due=[];
    a.all().forEach(function(c){ var st=S[a.key(c)]; if(!st||!st.due||st.due<=t) due.push(c); });
    if(!due.length){ toast('مفيش بطاقات مستحقة النهاردة ✅'); return; }
    due.sort(function(x,y){ var p=S[a.key(x)]||{}, q=S[a.key(y)]||{}; return String(p.last||'0')<String(q.last||'0')?-1:1; });
    queue=due.slice(); session=true;
    a.setDeck(queue); a.setIdx(0); a.render(); ui();
    toast('ابدأنا مراجعة النهاردة — '+queue.length+' بطاقة');
  }

  function rate(kind){
    var a=ad(); if(!a||!session) return;
    var card=a.deck()[a.idx()]; if(!card) return;
    var k=a.key(card), st=S[k]||{box:0,seen:0}, t=today();
    if(kind==='again'){ st.box=0; st.due=addDays(t,1); }
    else if(kind==='good'){ st.box=Math.min((st.box||0)+1,5); st.due=addDays(t,INT[st.box]); }
    else { st.box=Math.min((st.box||0)+2,5); st.due=addDays(t,INT[st.box]); }
    st.last=t; st.seen=(st.seen||0)+1; S[k]=st; save(S);
    if(a.idx()+1>=queue.length){ endReview(true); return; }
    a.setIdx(a.idx()+1); a.render(); ui();
  }

  function shuffleQueue(){
    var a=ad(); if(!a||!session) return;
    var i0=a.idx()+1;
    for(var i=queue.length-1;i>i0;i--){ var j=i0+Math.floor(Math.random()*(i-i0+1)); var tmp=queue[i]; queue[i]=queue[j]; queue[j]=tmp; }
    a.setDeck(queue); a.render(); ui();
    toast('🔀 تم خلط باقي بطاقات المراجعة');
  }

  function endReview(finished){
    var a=ad(); if(!a) return;
    var done=queue.length; session=false; queue=[];
    a.setDeck(a.all().slice()); a.setIdx(0);
    try{ if(typeof applyFlashcardFilters==='function'){ applyFlashcardFilters(); } }catch(e){}
    a.render(); ui();
    if(finished===true) toast('خلصت مراجعة النهاردة ✅ ('+done+' بطاقة)');
  }

  function wrapRender(){
    var fn = (typeof renderFlashcard==='function') ? 'renderFlashcard' : ((typeof renderCurrentFlashcard==='function') ? 'renderCurrentFlashcard' : null);
    if(!fn || window['__srsWrapped']) return;
    var orig=window[fn];
    if(typeof orig!=='function') return;
    window[fn]=function(){ var r=orig.apply(this,arguments); try{ decorate(); ui(); }catch(e){} return r; };
    window['__srsWrapped']=true;
  }

  function boot(){ buildBar(); wrapRender(); ui(); }
  document.addEventListener('DOMContentLoaded', function(){ boot(); setTimeout(boot,600); });
  if(document.readyState!=='loading'){ boot(); }
  document.addEventListener('click', function(e){ if(e.target && e.target.classList && e.target.classList.contains('nav-tab')) setTimeout(ui,150); }, true);
  [300,900,1800,3000].forEach(function(t){ setTimeout(function(){ try{ boot(); }catch(e){} }, t); });
})();
