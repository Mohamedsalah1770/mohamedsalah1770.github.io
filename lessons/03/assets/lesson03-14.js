
(function(){
var T=[{"kind": "تجنب", "title": "أنماط التجنب الأربعة: الأساس العصبي والمصيدة والتصحيح", "short": "أنماط التجنب", "source": "من تاب مختبر التجنب في الدرس نفسه", "cols": ["النمط", "الأساس العصبي", "المصيدة الشائعة", "التصحيح"], "rows": [["التعلم التثبيطي", "CS←US خوف، ثم CS←لا US أمان (Craske & Barlow)", "قياس النجاح بهبوط القلق (Habituation)", "كسر التوقع وتنويع السياقات"], ["فرط الاستثارة الجلوتامية", "حلقة قشرة–جسم–مخطط (CSTC)", "تفسير التحسن الدوائي كدليل على حل المشكلة", "استبدل الدواء بمهارة تنظيم محددة"], ["قمع الأفكار وأثر الارتداد", "محاولة الكبح ترفع التواتر (White Bear)", "تعليم المريض «لا تفكر في الكارثة»", "استبدل القمع بالفك المعرفي"], ["سلوكيات الأمان", "سلوكيات خفية: طمأنة، فحص النبض", "اعتبارها غير مؤثرة لأن المريض لا يذكرها", "اجردها وازلها تدريجياً من التعرض"]]}, {"kind": "سلوك", "title": "السلوك المدفوع بالانفعال وعكسه", "short": "سلوك الانفعال EDB", "source": "من تاب مختبر التجنب في الدرس نفسه", "cols": ["الانفعال", "الميل السلوكي", "السلوك العكسي", "التعديل"], "rows": [["الخوف والهلع", "انكماش، هروب سريع، حمل مهدئ", "ابقَ 20 دقيقة بلا مهدئ", "UP Mod 5 + 7"], ["الحزن والاكتئاب", "تمدد في السرير، انعزال", "نشاط معاكس 10 دقائق + تواصل", "UP Mod 5"], ["الغضب والاندفاع", "صراخ، هجوم لفظي حاد", "سحب منظم 90 ثانية ثم جملة واحدة", "UP Mod 3 + 5"], ["القلق العام والاجترار", "فحص قهري، قياس النبض، تشتيت", "أوقف الفحص 24 ساعة", "UP Mod 4 + 7"]]}], i=0, fs=12;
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
 var cellLines=function(txt,w,k){return wrap(txt,w,(k===0?800:600)+' '+FS+'px Cairo, system-ui, sans-serif');};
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
function __tbxBoot(){window.__tbxRender=render;try{render();}catch(e){}}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",__tbxBoot);}else{setTimeout(__tbxBoot,0);}})();
