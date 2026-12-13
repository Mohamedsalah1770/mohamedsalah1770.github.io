
    function v9Zoom(k) {
      var svg = document.getElementById('algo-svg');
      if (!svg) return;
      if (!k) { svg.dataset.z = 1; svg.style.maxWidth = '760px'; return; }
      var z = parseFloat(svg.dataset.z || '1') * k;
      z = Math.max(0.6, Math.min(3, z));
      svg.dataset.z = z;
      svg.style.maxWidth = (760 * z) + 'px';
    }
  
