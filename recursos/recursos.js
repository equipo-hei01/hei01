// Biblioteca de recursos HEI01 · generado por recursos/_fuente/build.py
(function(){
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // aparición al hacer scroll, escalonada
  var obs = 'IntersectionObserver' in window && !quieto ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('visto'); obs.unobserve(en.target); } });
  }, {threshold:.12}) : null;
  document.querySelectorAll('.revela').forEach(function(el, i){
    if(!obs){ el.classList.add('visto'); return; }
    el.style.transitionDelay = (el.dataset.retraso || (i % 3) * 90) + 'ms';
    obs.observe(el);
  });
  // vitrina: un recurso a la vez se muestra trabajando
  var vit = document.getElementById('vitrina');
  if(vit){
    var minis = [].slice.call(vit.querySelectorAll('.mini')), botones = [].slice.call(document.querySelectorAll('.leyenda button')), act = -1, reloj;
    function mostrar(i){
      act = i;
      minis.forEach(function(m, j){ m.classList.remove('activa'); if(j === i){ void m.offsetWidth; m.classList.add('activa'); } });
      botones.forEach(function(b, j){ b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    }
    function siguiente(){ mostrar((act + 1) % minis.length); }
    function andar(){ clearInterval(reloj); if(!quieto) reloj = setInterval(siguiente, 4500); }
    botones.forEach(function(b){ b.addEventListener('click', function(){ mostrar(+b.dataset.i); andar(); }); });
    minis.forEach(function(m){ m.addEventListener('mouseenter', function(){ mostrar(+m.dataset.i); andar(); }); });
    mostrar(1); andar();
  }
  // prompt en vivo: se escribe letra a letra la primera vez que se ve
  document.querySelectorAll('.prompt pre').forEach(function(pre){
    var texto = pre.textContent; pre.dataset.texto = texto;
    if(quieto || !('IntersectionObserver' in window)) return;
    pre.textContent = '';
    var cursor = document.createElement('span'); cursor.className = 'cursor'; cursor.textContent = ' ';
    var io = new IntersectionObserver(function(es){
      if(!es[0].isIntersecting) return; io.disconnect();
      var i = 0, nodo = document.createTextNode(''); pre.appendChild(nodo); pre.appendChild(cursor);
      var paso = Math.max(1, Math.round(texto.length / 260));
      (function escribe(){ i = Math.min(texto.length, i + paso); nodo.data = texto.slice(0, i);
        if(i < texto.length) setTimeout(escribe, 14); else setTimeout(function(){ cursor.remove(); }, 1600); })();
    }, {threshold:.3});
    io.observe(pre);
  });
  document.querySelectorAll('.copiar').forEach(function(b){
    b.addEventListener('click', function(){
      var t = b.closest('.prompt').querySelector('pre').dataset.texto;
      var antes = b.dataset.texto || (b.dataset.texto = b.textContent);
      var ok = function(){ b.textContent = 'Copiado ✓'; setTimeout(function(){ b.textContent = antes; }, 1800); };
      if(navigator.clipboard) navigator.clipboard.writeText(t).then(ok).catch(function(){});
      try{ window.dataLayer = window.dataLayer || []; dataLayer.push({event:'copiar_prompt', recurso:location.pathname}); }catch(e){}
    });
  });
  // diagnóstico con puntaje: todo se calcula en el navegador, nada se envía
  document.querySelectorAll('.dx').forEach(function(dx){
    var pasos = [].slice.call(dx.querySelectorAll('.dx-paso')), pregs = [].slice.call(dx.querySelectorAll('.dx-preg')),
        res = dx.querySelector('.dx-resultado'), aviso = dx.querySelector('.dx-aviso'), prog = dx.querySelector('.dx-progreso'), resumen = '';
    dx.addEventListener('change', function(){
      var n = dx.querySelectorAll('input:checked').length;
      prog.textContent = n + ' de ' + pregs.length + ' respondidas';
      if(n === pregs.length) aviso.hidden = true;
    });
    dx.querySelector('.dx-ver').addEventListener('click', function(){
      var falta = pregs.filter(function(p){ return !p.querySelector('input:checked'); })[0];
      if(falta){
        aviso.hidden = false;
        falta.closest('.dx-paso').classList.add('visto');
        falta.scrollIntoView({block:'center', behavior: quieto ? 'auto' : 'smooth'});
        falta.querySelector('input').focus({preventScroll:true});
        return;
      }
      var suma = 0, max = 0, partida = null, mejorAntes = -1, desorden = false, partes = [];
      pasos.forEach(function(p){
        var marcados = [].slice.call(p.querySelectorAll('input:checked')), m = marcados.length * 2,
            v = marcados.reduce(function(a, i){ return a + (+i.value); }, 0), clave = p.dataset.paso,
            barra = res.querySelector('.dx-barra[data-paso="' + clave + '"]'), firme = v >= m - 1;
        suma += v; max += m;
        if(!firme && !partida) partida = clave;
        if(mejorAntes > -1 && v / m > mejorAntes) desorden = true;
        if(!firme) mejorAntes = mejorAntes < 0 ? v / m : Math.min(mejorAntes, v / m);
        barra.classList.remove('partida');
        barra.querySelector('.dx-b-valor').textContent = v + ' de ' + m + ' · ' + (firme ? 'Firme' : v > m / 3 ? 'A medias' : 'Pendiente');
        barra.dataset.w = Math.round(v / m * 100);
        partes.push(barra.dataset.verbo + ' ' + v + '/' + m);
      });
      var nota = Math.round(suma / max * 100), clave = partida || 'todo', titular = '';
      [].slice.call(res.querySelectorAll('.dx-res')).forEach(function(r){
        r.hidden = r.dataset.paso !== clave; if(!r.hidden) titular = r.dataset.titular;
      });
      if(partida) res.querySelector('.dx-barra[data-paso="' + partida + '"]').classList.add('partida');
      res.querySelector('.dx-total').textContent = nota;
      res.querySelector('.dx-titular').textContent = 'de 100. ' + titular;
      res.querySelector('.dx-orden').hidden = !(desorden && partida);
      resumen = 'Diagnóstico Ruta 01: ' + nota + ' de 100. ' + partes.join(' · ') + '. ' + titular;
      res.querySelector('.dx-resumen').textContent = resumen;
      res.hidden = false;
      res.scrollIntoView({block:'start', behavior: quieto ? 'auto' : 'smooth'});
      res.focus({preventScroll:true});
      setTimeout(function(){ [].slice.call(res.querySelectorAll('.dx-barra')).forEach(function(b){ b.querySelector('i').style.width = b.dataset.w + '%'; }); }, 60);
      try{ window.dataLayer = window.dataLayer || []; dataLayer.push({event:'diagnostico_resultado', recurso:location.pathname, partida:clave}); }catch(e){}
    });
    var copiar = dx.querySelector('.dx-copiar');
    copiar.addEventListener('click', function(){
      var antes = copiar.dataset.texto || (copiar.dataset.texto = copiar.textContent), caja = res.querySelector('.dx-resumen');
      function dice(t){ copiar.textContent = t; setTimeout(function(){ copiar.textContent = antes; }, 2400); }
      function aMano(){
        var ok = false;
        try{ var r = document.createRange(); r.selectNodeContents(caja); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); ok = document.execCommand('copy'); }catch(e){}
        dice(ok ? 'Copiado ✓' : 'Texto seleccionado: cópialo');
      }
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(resumen).then(function(){ dice('Copiado ✓'); }).catch(aMano);
      else aMano();
    });
  });
  // buscador y filtros (solo en la portada de la biblioteca)
  var q = document.getElementById('q'); if(!q) return;
  var tarjetas = [].slice.call(document.querySelectorAll('.grilla .tarjeta')),
      cuenta = document.getElementById('cuenta'), vacio = document.getElementById('vacio'), limpiar = document.getElementById('limpiar'),
      sel = {para:[], necesidad:[], tipo:[]};
  function norm(s){ return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function aplicar(){
    var txt = norm(q.value.trim()), n = 0;
    tarjetas.forEach(function(t){
      var ok = !txt || norm(t.dataset.texto).indexOf(txt) > -1;
      ['para','necesidad','tipo'].forEach(function(g){
        if(ok && sel[g].length){ var v = t.dataset[g].split(' '); ok = sel[g].some(function(x){ return v.indexOf(x) > -1; }); }
      });
      t.style.display = ok ? '' : 'none'; if(ok){ n++; t.classList.add('visto'); }
    });
    cuenta.textContent = n + (n === 1 ? ' recurso' : ' recursos');
    vacio.style.display = n ? 'none' : 'block';
    limpiar.hidden = !(txt || sel.para.length || sel.necesidad.length || sel.tipo.length);
    var p = new URLSearchParams();
    ['para','necesidad','tipo'].forEach(function(g){ if(sel[g].length) p.set(g, sel[g].join(',')); });
    if(txt) p.set('q', q.value.trim());
    history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
  }
  document.querySelectorAll('.grupo').forEach(function(c){
    var g = c.dataset.grupo;
    c.addEventListener('click', function(ev){
      var b = ev.target.closest('.chip'); if(!b) return;
      var v = b.dataset.valor, i = sel[g].indexOf(v);
      if(i > -1){ sel[g].splice(i, 1); b.setAttribute('aria-pressed', 'false'); } else { sel[g].push(v); b.setAttribute('aria-pressed', 'true'); }
      aplicar();
    });
  });
  q.addEventListener('input', aplicar);
  limpiar.addEventListener('click', function(){
    q.value = ''; Object.keys(sel).forEach(function(g){ sel[g] = []; });
    document.querySelectorAll('.chip').forEach(function(b){ b.setAttribute('aria-pressed', 'false'); }); aplicar();
  });
  var p = new URLSearchParams(location.search);
  ['para','necesidad','tipo'].forEach(function(g){
    (p.get(g) || '').split(',').filter(Boolean).forEach(function(v){
      var b = document.querySelector('.grupo[data-grupo="' + g + '"] .chip[data-valor="' + v + '"]');
      if(b){ sel[g].push(v); b.setAttribute('aria-pressed', 'true'); }
    });
  });
  if(p.get('q')) q.value = p.get('q');
  aplicar();
})();

// Medición de descargas y UTM (utm_source, utm_medium, utm_campaign, utm_content).
// Las UTM de la visita se guardan en la sesión, viajan en el evento de descarga y se agregan a los enlaces externos marcados con data-utm.
(function(){
  var u = {};
  try {
    var q = new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){ var v = q.get(k); if(v) u[k] = v.slice(0, 60); });
    if (Object.keys(u).length) sessionStorage.setItem('hei01_utm', JSON.stringify(u));
    else u = JSON.parse(sessionStorage.getItem('hei01_utm') || '{}');
  } catch (e) {}
  if (Object.keys(u).length) {
    document.querySelectorAll('a[data-utm]').forEach(function(a){
      if (a.host === location.host) return;
      try { var url = new URL(a.href); Object.keys(u).forEach(function(k){ url.searchParams.set(k, u[k]); }); a.href = url.toString(); } catch (e) {}
    });
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[data-descarga]');
    if (!a) return;
    window.dataLayer = window.dataLayer || [];
    var ev = { event: 'descarga_recurso', recurso: a.getAttribute('data-descarga'), archivo: a.getAttribute('href'), pagina: location.pathname };
    Object.keys(u).forEach(function(k){ ev[k] = u[k]; });
    window.dataLayer.push(ev);
  });
})();
