
(function(){
  function boot(){
    var card=document.getElementById('fcCard3D');
    var front=document.getElementById('fcFrontFace'), back=document.getElementById('fcBackFace');
    if(!card||!front||!back) return;
    function naturalH(face){
      var p=face.style.position, t=face.style.transform, v=face.style.visibility;
      face.style.position='static'; face.style.transform='none'; face.style.visibility='hidden';
      var h=face.offsetHeight;
      face.style.position=p; face.style.transform=t; face.style.visibility=v;
      return h;
    }
    function fit(){
      var h=Math.max(330, naturalH(front), naturalH(back))+4;
      card.style.height=h+'px';
    }
    function later(){ setTimeout(fit,60); setTimeout(fit,320); setTimeout(fit,900); }
    ['flipFlashcard','nextFlashcard','prevFlashcard','renderCurrentFlashcard','applyFlashcardFilters','markFlashcardStatus','toggleDifficultReviewMode','shuffleFlashcards'].forEach(function(fn){
      var orig=window[fn];
      if(typeof orig!=='function') return;
      window[fn]=function(){ var r=orig.apply(this,arguments); later(); return r; };
    });
    window.addEventListener('resize',later);
    var tick=setInterval(function(){
      var panel=document.getElementById('tab-flashcards');
      if(!panel||!panel.classList.contains('active')) return;
      var need=Math.max(330, naturalH(front), naturalH(back))+4;
      if(Math.abs(parseFloat(card.style.height||0)-need)>2) card.style.height=need+'px';
    },900);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){later();});
    later();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
