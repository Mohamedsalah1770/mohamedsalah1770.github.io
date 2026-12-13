
(function(){
 function splitTitles(){
  document.querySelectorAll('.unit-title').forEach(function(h){
    if(h.getAttribute('data-split')) return;
    var html=h.innerHTML;
    var m=html.match(/^([\s\S]*?)\s*(\([^)]*[A-Za-z][^)]*\)[\s\S]*)$/);
    if(!m) return;
    var ar=m[1].trim(), en=m[2].trim();
    if(!ar || !/[A-Za-z]/.test(en)) return;
    h.innerHTML='<span class="ttl-ar">'+ar+'</span><span class="ttl-en" dir="ltr">'+en+'</span>';
    h.setAttribute('data-split','1');
  });
 }
 setTimeout(splitTitles,400);
 setTimeout(splitTitles,1500);
 window.addEventListener('load',function(){ setTimeout(splitTitles,300); });
})();
