/* Keep picker answers in view across all three study apps. */
(function(){
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#app .pk-opt,#app .pk-go,#app .pk-step .dx-mini,#app .pk-top .danger,#app .pk-toggle');
    if(!b||!document.querySelector(".view-tab[data-view=\'pick\'].active"))return;
    var y=window.pageYOffset||document.documentElement.scrollTop||0, orig=window.scrollTo;
    window.scrollTo=function(){};
    setTimeout(function(){
      window.scrollTo=orig;
      function restore(){var max=Math.max(0,document.documentElement.scrollHeight-innerHeight);orig.call(window,0,Math.min(y,max));}
      requestAnimationFrame(function(){restore();requestAnimationFrame(restore);});
    },0);
  },true);
})();
