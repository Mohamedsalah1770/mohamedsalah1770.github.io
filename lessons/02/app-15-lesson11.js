(()=>{
 const html=document.documentElement;
 // Preserve the existing theme choices and content; adapt only the presentation.
 function ready(){
  const ver=document.getElementById('l02-version');const row=document.querySelector('header.app-header .utility-group:last-child');if(ver&&row)row.append(ver);
  const quizStart=document.getElementById('qz-start');const hero=quizStart?.querySelector('.qz-hero');const rules=quizStart?.querySelector('.qz-rules');if(hero&&rules&&!hero.contains(rules))hero.append(rules);
  const drawer=document.getElementById('l02-drawer');let focusOrigin=null;
  if(drawer){
   const close=drawer.querySelector('button');
   drawer.showModal=function(){if(!this.open){focusOrigin=document.activeElement;this.show();}html.classList.add('l02-exopen');close?.focus({preventScroll:true});};
   drawer.addEventListener('submit',event=>{event.preventDefault();drawer.close();});
   drawer.addEventListener('close',()=>{html.classList.remove('l02-exopen');if(focusOrigin?.isConnected)focusOrigin.focus({preventScroll:true});focusOrigin=null;});
   document.addEventListener('keydown',event=>{if(event.key==='Escape'&&drawer.open){event.preventDefault();drawer.close();}});
  }
  function labelTables(){for(const table of document.querySelectorAll('.table-wrap table,.tbx-scroll table')){const labels=Array.from(table.querySelectorAll('thead th'),h=>h.textContent.trim());for(const row of table.querySelectorAll('tbody tr'))Array.from(row.cells).forEach((cell,i)=>{if(labels[i]&&!cell.hasAttribute('data-label'))cell.setAttribute('data-label',labels[i]);});}}
  function alignLatinLines(){
   for(const e of document.querySelectorAll('.tab-panel :is(h1,h2,h3,h4,h5,p,small,cite,.qz-sub),.ophtho-hero-title > bdi')){
    const t=e.textContent.trim();if(!/[A-Za-z]/.test(t)||/\p{Script=Arabic}/u.test(t)||e.closest('.tag,.en-term,.en-ph'))continue;
    e.setAttribute('data-l02-latin-line','');e.dir='ltr';
   }
  }
  function refresh(){labelTables();alignLatinLines();}
  refresh();let timer=0;new MutationObserver(()=>{cancelAnimationFrame(timer);timer=requestAnimationFrame(refresh);}).observe(document.querySelector('main'),{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
