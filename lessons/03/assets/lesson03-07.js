
(function(){
  var h=document.querySelector('.app-header'); if(!h) return;
  var last=window.scrollY||0, ticking=false;
  function upd(){
    var y=window.scrollY||0;
    if(y>last+8 && y>100){ h.classList.add('hdr-hidden'); }
    else if(y<last-8 || y<100){ h.classList.remove('hdr-hidden'); }
    last=y; ticking=false;
  }
  window.addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(upd);} },{passive:true});
})();
