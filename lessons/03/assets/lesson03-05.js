
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('.table-wrap table, table.mtx').forEach(function(t){
    var hs=[].map.call(t.querySelectorAll('thead th'),function(th){return th.textContent.trim();});
    if(!hs.length) return;
    t.querySelectorAll('tbody tr').forEach(function(tr){
      [].forEach.call(tr.children,function(td,i){
        if(td.tagName==='TD' && !td.getAttribute('data-label') && hs[i]) td.setAttribute('data-label',hs[i]);
      });
    });
  });
});
