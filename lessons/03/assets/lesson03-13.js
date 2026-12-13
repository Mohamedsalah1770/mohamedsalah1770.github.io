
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
