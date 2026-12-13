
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
