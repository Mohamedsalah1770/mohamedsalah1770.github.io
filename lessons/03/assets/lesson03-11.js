
(function(){
  var SRC='(?:\\d+(?:[.,]\\d+)?\\s*[–—-]\\s*\\d+(?:[.,]\\d+)?|\\d+(?:[.,]\\d+)?\\s*%|\\d+[.,]\\d+|\\d+(?:[.,]\\d+)?\\s*(?:mg|mcg|mL|ml|IU)\\b)';
  var AR=/[\u0600-\u06FF]/;
  var SKIP={SCRIPT:1,STYLE:1,CODE:1,PRE:1,TEXTAREA:1,BDI:1,INPUT:1};
  window.__numIso=0;
  function walk(node){
    if(node.nodeType===3){
      var t=node.nodeValue;
      if(!t||!AR.test(t)) return;
      var re=new RegExp(SRC,'g');
      if(!re.test(t)) return;
      var p=node.parentElement;
      while(p){ if(SKIP[p.tagName]) return; p=p.parentElement; }
      var frag=document.createDocumentFragment(),last=0,m,any=false,re2=new RegExp(SRC,'g');
      while((m=re2.exec(t))){
        if(m.index>last) frag.appendChild(document.createTextNode(t.slice(last,m.index)));
        var b=document.createElement('bdi'); b.setAttribute('dir','ltr'); b.textContent=m[0];
        frag.appendChild(b); last=m.index+m[0].length; any=true;
      }
      if(!any) return;
      if(last<t.length) frag.appendChild(document.createTextNode(t.slice(last)));
      node.parentNode.replaceChild(frag,node); window.__numIso++;
    } else if(node.nodeType===1 && !SKIP[node.tagName]){
      for(var i=node.childNodes.length-1;i>=0;i--) walk(node.childNodes[i]);
    }
  }
  window.runNumIso=function(root){ try{walk(root||document.body);}catch(e){} return window.__numIso; };
  if(document.readyState!=='loading') setTimeout(function(){window.runNumIso();},400);
  else document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){window.runNumIso();},400);});
  document.addEventListener('click',function(){setTimeout(function(){window.runNumIso();},250);},true);
})();
