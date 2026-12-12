
    (function(){ try {
      var t = localStorage.getItem('arsenal_anxiety_theme'), m = localStorage.getItem('arsenal_anxiety_mode'), f = localStorage.getItem('arsenal_anxiety_font');
      var ok = ['arsenal','sedative','gabaviolet','maudsley'];
      if (t && ok.indexOf(t) > -1) document.documentElement.setAttribute('data-theme', t);
      if (m === 'dark' || m === 'light') document.documentElement.setAttribute('data-mode', m);
      if (f) document.documentElement.setAttribute('data-font', f);
    } catch (e) {} })();
  
