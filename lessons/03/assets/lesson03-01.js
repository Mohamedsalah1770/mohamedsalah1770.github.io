
    (function(){ try {
      var t = localStorage.getItem('engine_act_theme'), m = localStorage.getItem('engine_act_mode'), f = localStorage.getItem('engine_act_font');
      var ok = ['engine','act','up','maudsley'];
      if (t && ok.indexOf(t) > -1) document.documentElement.setAttribute('data-theme', t);
      if (m === 'dark' || m === 'light') document.documentElement.setAttribute('data-mode', m);
      if (f) document.documentElement.setAttribute('data-font', f);
    } catch (e) {} })();
  
