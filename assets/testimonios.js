/* Componente compartido de testimonios de hei01.com.
   Uso: <section data-componente="testimonios"></section>                      grupo por omisión: ejecutivos
        <section data-componente="testimonios" data-grupo="claude"></section>   otro grupo
        y, al final de la página, <script src="assets/testimonios.js" data-base="" defer></script>
        (data-base="../" en páginas dentro de una carpeta).
   Para cambiar un testimonio en todo el sitio, edita solo la lista de su grupo en este archivo.

   Reglas de contenido: solo citas textuales y autorizadas por la persona (nombre y empresa).
   No resumir ni "mejorar" las citas. Fuente: banco de pruebas de HEI01. */
(function () {
  'use strict';
  var script = document.currentScript;
  var BASE = (script && script.getAttribute('data-base')) || '';

  // ---------- CONTENIDO (editar aquí) ----------
  /* Cada testimonio: cita (textual), nombre y cargo; empresa y palabra son opcionales.
       palabra: la palabra con que la persona resume la experiencia (se muestra en coral)
       video:   'assets/testimonios/nombre.mp4'   video vertical 4:5, liviano (720x900)
       poster:  'assets/testimonios/nombre.webp'  imagen que se ve antes de reproducir
     Sin video, la tarjeta muestra solo la cita.
     Un grupo puede llevar un botón (cta) que cambia solo después de una fecha:
       cta: { hasta: 'AAAA-MM-DD' (último día en que se muestra «antes»), antes: {texto, url}, despues: {texto, url} }
     Con varias fechas: cta.fechas = [{ hasta, texto, url, extra: {texto, url} (enlace opcional al lado) }, …] en orden;
     se muestra la primera que no venció y, cuando vencen todas, «despues».
     Con cta.espera el grupo lleva una lista de espera: un formulario corto (nombre y correo) que se abre en la misma
     página y guarda en la planilla de HEI01. Antes de la fecha se ofrece como enlace secundario; después, es el botón.
       espera: { enlace (texto del enlace secundario), titulo, origen (cómo queda marcado en la planilla), curso } */
  var GRUPOS = {
    ejecutivos: {
      etiqueta: 'IA para Ejecutivos',
      titulo: 'Lo que se llevan quienes ya trabajaron con nosotros.',
      testimonios: [
        { cita: 'Me llevo la tranquilidad de poder incorporar la gobernanza de la IA al día a día de nuestra empresa.',
          nombre: 'Lorena Ramis', cargo: 'Cofundadora y CCO', empresa: 'Fincloud',
          video: 'assets/testimonios/lorena-ramis.mp4?v=2', poster: 'assets/testimonios/lorena-ramis.webp?v=2' },
        { cita: 'Con herramientas prácticas logramos salir con resultados concretos, a pesar de que fueron 2 mañanas de trabajo.',
          nombre: 'Javier Ramírez', cargo: 'CEO', empresa: 'WeDo Cowork',
          video: 'assets/testimonios/javier-ramirez.mp4', poster: 'assets/testimonios/javier-ramirez.webp' },
        { cita: 'Fue bien informativo, pero también bien práctico. No solamente estuvo en la teoría: entregó la información y empezamos a aplicar.',
          nombre: 'Cristóbal Matamala', cargo: 'CEO y cofundador', empresa: 'CF Ingenieros',
          video: 'assets/testimonios/cristobal-matamala.mp4', poster: 'assets/testimonios/cristobal-matamala.webp' },
        { cita: 'Este programa genera una ruta clara, considerando todas las variables, tanto lo técnico como lo humano.',
          nombre: 'Marcelo Alvarez', cargo: 'Fundador', empresa: 'alvarezcastelli',
          video: 'assets/testimonios/marcelo-alvarez.mp4', poster: 'assets/testimonios/marcelo-alvarez.webp' }
      ]
    },
    claude: {
      etiqueta: 'Claude para profesionales',
      titulo: 'Les pedimos resumir un día con Claude en UNA palabra',
      testimonios: [
        { palabra: 'Aprendizaje',
          cita: 'Tomen esta formación, es lo que podría recomendar.',
          nombre: 'Katherine Sogamoso', cargo: 'Data & Culture IA Specialist',
          video: 'assets/testimonios/claude/katherine-sogamoso.mp4', poster: 'assets/testimonios/claude/katherine-sogamoso.webp' },
        { palabra: 'Productivo',
          cita: 'Me fui con una idea clara de los pasos a seguir para llegar a un resultado.',
          nombre: 'Ana María Hernández', cargo: 'Growth B2B Director',
          video: 'assets/testimonios/claude/ana-maria-hernandez.mp4', poster: 'assets/testimonios/claude/ana-maria-hernandez.webp' },
        { palabra: 'Automatización',
          cita: 'Realmente no hay excepciones: todo el que quiera entrar en el mundo de la inteligencia artificial.',
          nombre: 'Nicol Tatiana Sanchez', cargo: 'Asistente de administración y jurídico',
          video: 'assets/testimonios/claude/nicol-tatiana-sanchez.mp4', poster: 'assets/testimonios/claude/nicol-tatiana-sanchez.webp' }
      ],
      cta: {
        fechas: [
          { hasta: '2026-12-29', texto: 'Inscribirme · martes 29 de diciembre', url: 'https://luma.com/rnh08b6u?utm_source=hei01&utm_medium=web&utm_campaign=claude-profesionales-2026-12-29&utm_content=testimonios' },
          { hasta: '2027-01-23', texto: 'Inscribirme · Santiago, sábado 23 de enero', url: 'https://luma.com/ybtqo1g8?utm_source=hei01&utm_medium=web&utm_campaign=claude-profesionales-2027-01-23&utm_content=testimonios',
            extra: { texto: 'o inscribirme en Valparaíso, sábado 30 de enero', url: 'https://luma.com/rn5dmjlc?utm_source=hei01&utm_medium=web&utm_campaign=claude-profesionales-2027-01-30&utm_content=testimonios' } },
          { hasta: '2027-01-30', texto: 'Inscribirme · Valparaíso, sábado 30 de enero', url: 'https://luma.com/rn5dmjlc?utm_source=hei01&utm_medium=web&utm_campaign=claude-profesionales-2027-01-30&utm_content=testimonios' }
        ],
        despues: { texto: 'Inscríbete en la lista de espera', url: 'contact/?opcion=lista-espera-claude' },
        espera: {
          enlace: '¿No te calza la fecha? Anótate para la próxima',
          titulo: 'Te avisamos cuando abramos la próxima fecha',
          origen: 'Lista de espera · Claude para profesionales',
          curso: 'Claude para profesionales'
        }
      }
    }
  };
  // Lista de espera propia de una página, sin fecha: <section data-componente="testimonios" data-espera="ia-ejecutivos">.
  // Muestra el botón que abre el formulario. origen y curso son los mismos que envía formaciones.html.
  var ESPERAS = {
    'intermedia-1': { boton: 'Anotarme en la lista de espera', titulo: 'Te avisamos cuando abramos la próxima fecha de Intermedia 1', origen: 'Lista de espera · formación abierta', curso: 'Intermedia 1 · 4h' },
    'intermedia-2': { boton: 'Anotarme en la lista de espera', titulo: 'Te avisamos cuando abramos la próxima fecha de Intermedia 2', origen: 'Lista de espera · formación abierta', curso: 'Intermedia 2 · 4h' },
    'avanzada-operativa': { boton: 'Anotarme en la lista de espera', titulo: 'Te avisamos cuando abramos la próxima fecha de Avanzada Operativa', origen: 'Lista de espera · formación abierta', curso: 'Avanzada Operativa · 4h' },
    'claude-gerentes': { boton: 'Anotarme en la lista de espera', titulo: 'Te avisamos cuando abramos la próxima fecha de Claude para gerentes', origen: 'Lista de espera · formación abierta', curso: 'Claude para gerentes · 4h' },
    'apps-script': { boton: 'Quiero que me avisen', titulo: 'Te avisamos primero la fecha y el precio de Automatización de certificados', origen: 'Lista de espera · formación abierta', curso: 'Automatización de certificados · Apps Script' },
    'workspace-studio': { boton: 'Anotarme en la lista de espera', titulo: 'Te avisamos cuando abramos la próxima fecha de Agentes de IA con Google Workspace Studio', origen: 'Lista de espera · formación abierta', curso: 'Agentes de IA con Google Workspace Studio · 4h' },
    'ia-ejecutivos': {
      boton: 'Anotarme en la lista de espera',
      titulo: 'Te avisamos cuando abramos la próxima fecha de IA para Ejecutivos',
      origen: 'Lista de espera · formación abierta',
      curso: 'IA para Ejecutivos · 12h'
    }
  };
  // Destino: Apps Script «HEI01 · Lista de espera (formulario web)» → planilla «HEI01 · Lista de espera» (cuenta equipo@).
  var ESPERA_URL = 'https://script.google.com/macros/s/AKfycbwB7EPLxcryIJZINE3pDG8ma_ei1ZFSp8kzUzm9-gN9gKL6ng51WRjon5LXnyLfmW8fNw/exec';
  // ---------------------------------------------

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function local(u) { return /^assets\/[\w\/.-]+(\?v=\d+)?$/.test(u) ? BASE + u : ''; }
  function enlace(u) {
    if (/^https:\/\/[\w.-]+\/[\w\/.?=&%-]*$/.test(u)) return u;                // externo (https)
    if (/^[\w\/.-]+(\?[\w=&-]+)?(#[\w-]+)?$/.test(u)) return BASE + u;          // interno
    return '';
  }

  // Hoy en Chile, como AAAA-MM-DD (para el botón que cambia después de una fecha).
  function hoyChile() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
    } catch (e) {}
    return new Date().toISOString().slice(0, 10);
  }

  function tarjeta(t) {
    var video = t.video ? local(t.video) : '';
    var poster = t.poster ? local(t.poster) : '';
    var detalle = [t.cargo, t.empresa].filter(Boolean).map(esc).join(' · ');
    return '<li class="tst-tarjeta' + (video ? ' tst-con-video' : '') + '"><figure>' +
      (video ? '<video class="tst-video" controls playsinline preload="none"' + (poster ? ' poster="' + esc(poster) + '"' : '') +
               ' aria-label="Testimonio en video de ' + esc(t.nombre) + '" title="Testimonio en video de ' + esc(t.nombre) + '"><source src="' + esc(video) + '" type="video/mp4"></video>' : '') +
      (t.palabra ? '<p class="tst-palabra"><span class="tst-palabra-pre">Su palabra</span><strong>' + esc(t.palabra) + '</strong></p>' : '') +
      '<blockquote><p>“' + esc(t.cita) + '”</p></blockquote>' +
      '<figcaption><strong>' + esc(t.nombre) + '</strong>' + (detalle ? '<span>' + detalle + '</span>' : '') + '</figcaption>' +
      '</figure></li>';
  }

  function boton(cta, k) {
    if (!cta) return '';
    var hoy = hoyChile(), pasado, op;
    if (cta.fechas) {
      op = null;
      for (var i = 0; i < cta.fechas.length; i++) { if (hoy <= cta.fechas[i].hasta) { op = cta.fechas[i]; break; } }
      pasado = !op;
      if (pasado) op = cta.despues;
    } else {
      pasado = !!(cta.hasta && hoy > cta.hasta);
      op = pasado ? cta.despues : cta.antes;
    }
    var e = cta.espera;
    var abre = e ? ' type="button" data-espera-abre aria-expanded="false" aria-controls="tst-espera-' + k + '" data-sin-cta' : '';
    var principal = '';
    if (pasado && e) {
      principal = '<button class="tst-boton"' + abre + '>' + esc(op.texto) + ' <span aria-hidden="true">→</span></button>';
    } else {
      var url = op && enlace(op.url);
      if (url) {
        var externo = /^https:/.test(url);
        principal = '<a class="tst-boton" href="' + esc(url) + '"' + (externo ? ' target="_blank" rel="noopener"' : '') + '>' + esc(op.texto) + ' <span aria-hidden="true">→</span></a>';
      }
      var x = op && op.extra && enlace(op.extra.url);
      if (x) principal += '<a class="tst-enlace" href="' + esc(x) + '"' + (/^https:/.test(x) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(op.extra.texto) + '</a>';
    }
    if (!principal && !e) return '';
    return '<div class="tst-cta">' + principal +
      (e && !pasado ? '<button class="tst-enlace"' + abre + '>' + esc(e.enlace) + '</button>' : '') +
      '</div>' + (e ? formulario(e, k) : '');
  }

  function formulario(e, k) {
    var id = 'tst-espera-' + k;
    return '<form class="tst-espera" id="' + id + '" hidden novalidate aria-labelledby="' + id + '-t" data-origen="' + esc(e.origen) + '" data-curso="' + esc(e.curso) + '">' +
      '<h3 class="tst-espera-titulo" id="' + id + '-t">' + esc(e.titulo) + '</h3>' +
      '<div class="tst-campos">' +
        '<label>Nombre<input type="text" name="nombre" autocomplete="name" maxlength="80" required></label>' +
        '<label>Correo<input type="email" name="email" autocomplete="email" inputmode="email" maxlength="120" required></label>' +
      '</div>' +
      '<fieldset class="tst-para"><legend>¿Para quién? <span>(opcional)</span></legend>' +
        '<label><input type="radio" name="para" value="Para mí"> Para mí</label>' +
        '<label><input type="radio" name="para" value="Para mi equipo"> Para mi equipo</label>' +
      '</fieldset>' +
      '<label class="tst-busca">¿Qué quieres lograr o resolver con esta formación? <span>(opcional)</span>' +
        '<textarea name="expectativa" rows="3" maxlength="600" placeholder="Por ejemplo: saber por dónde partir con la IA en mi área."></textarea></label>' +
      '<p class="tst-trampa" aria-hidden="true"><label>No completar<input type="text" name="sitio" tabindex="-1" autocomplete="off"></label></p>' +
      '<button type="submit" class="tst-boton" data-sin-cta>Anotarme <span aria-hidden="true">→</span></button>' +
      '<p class="tst-error" role="alert" hidden></p>' +
      '<p class="tst-legal">Usaremos tu correo solo para confirmarte que quedaste en la lista y avisarte de la próxima fecha de esta formación. Puedes pedir que te saquemos cuando quieras. <a href="' + BASE + 'privacidad/">Política de privacidad</a>.</p>' +
    '</form>' +
    '<p class="tst-listo" id="' + id + '-ok" role="status" tabindex="-1" hidden>Listo, quedaste en la lista de espera. Te avisamos por correo apenas abramos la próxima fecha.</p>';
  }

  // Los enlaces a #reservar de la página abren el formulario de una vez, sin pedir un segundo clic.
  function abrirDesdeEnlace(n, f, abrirForm) {
    if (n.id !== 'reservar' || !n.querySelector('.tst-boton[data-espera-abre]')) return;
    function ir(ev) {
      if (f.id && document.getElementById(f.id + '-ok').hidden === false) return;   // ya se anotó
      if (ev) ev.preventDefault();
      abrirForm();
      var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      f.scrollIntoView({ behavior: quieto || !ev ? 'auto' : 'smooth', block: 'start' });
      f.elements.nombre.focus({ preventScroll: true });
    }
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href="#reservar"]');
      if (a && !ev.defaultPrevented) ir(ev);
    });
    if (location.hash === '#reservar') window.addEventListener('load', function () { ir(); });
  }

  function activarEspera(n) {
    var f = n.querySelector('.tst-espera');
    if (!f) return;
    var abridores = n.querySelectorAll('[data-espera-abre]');
    function mostrar(abrir) {
      f.hidden = !abrir;
      [].forEach.call(abridores, function (o) { o.setAttribute('aria-expanded', abrir ? 'true' : 'false'); });
      document.documentElement.classList.toggle('espera-abierta', abrir);   // en celular, la barra fija no tapa el formulario
      if (abrir) abierto = Date.now();
    }
    abrirDesdeEnlace(n, f, function () { if (f.hidden) mostrar(true); });
    [].forEach.call(abridores, function (b) {
      b.addEventListener('click', function () {
        mostrar(f.hidden);
        if (!f.hidden) f.elements.nombre.focus();
      });
    });
    var err = f.querySelector('.tst-error');
    var enviando = false, abierto = Date.now();
    function fallo(msg, campo) { err.textContent = msg; err.hidden = false; if (campo) campo.focus(); }
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (enviando) return;
      var nombre = f.elements.nombre.value.trim();
      var email = f.elements.email.value.trim();
      if (!nombre) return fallo('Escribe tu nombre.', f.elements.nombre);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fallo('Revisa tu correo: parece incompleto.', f.elements.email);
      err.hidden = true;
      var para = f.querySelector('input[name="para"]:checked');
      var listo = function () {
        f.hidden = true;
        [].forEach.call(abridores, function (o) { o.hidden = true; });
        var ok = document.getElementById(f.id + '-ok');
        ok.hidden = false; ok.focus();
      };
      // Campo trampa: si viene lleno (un robot, o un asistente de IA que llenó todo) igual se envía;
      // el Apps Script lo guarda en la pestaña «Revisar» y no manda correo de confirmación.
      var segundos = Math.round((Date.now() - abierto) / 1000);
      if (segundos < 3) return fallo('Revisa tus datos y vuelve a presionar el botón.');   // nadie completa esto en menos de 3 segundos
      var btn = f.querySelector('button[type="submit"]');
      enviando = true; btn.disabled = true;
      var origen = f.getAttribute('data-origen'), curso = f.getAttribute('data-curso');
      fetch(ESPERA_URL, {
        method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, email: email, cargo: '', empresa: '', pais: '',
          origen: origen, cursos_seleccionados: [origen], curso: curso, para: para ? para.value : '',
          expectativa: f.elements.expectativa.value.trim(), segundos: segundos, sitio: f.elements.sitio.value.slice(0, 200), pagina: location.pathname, fecha: new Date().toISOString() })
      }).then(function () {
        (window.dataLayer = window.dataLayer || []).push({ event: 'lista_espera', cta_texto: origen, cta_destino: curso, pagina: location.pathname });
        listo();
      }).catch(function () {
        enviando = false; btn.disabled = false;
        fallo('No pudimos guardar tus datos. Revisa tu conexión e inténtalo de nuevo, o agenda una conversación en hei01.com/contact.');
      });
    });
  }

  function ctaDe(n, g) {
    var e = ESPERAS[n.getAttribute('data-espera') || ''];
    if (!e) return g.cta;
    return { hasta: '2000-01-01', despues: { texto: e.boton }, espera: e };
  }

  function montar() {
    var nodos = document.querySelectorAll('[data-componente="testimonios"]');
    [].forEach.call(nodos, function (n, i) {
      // data-grupo="sin": solo la lista de espera, para cursos que aún no tienen testimonios propios.
      var nombre = n.getAttribute('data-grupo') || 'ejecutivos';
      var e0 = ESPERAS[n.getAttribute('data-espera') || ''];
      var g = nombre === 'sin' && e0 ? { etiqueta: 'Lista de espera', titulo: e0.titulo, testimonios: [] } : GRUPOS[nombre];
      if (!g || (!g.testimonios.length && nombre !== 'sin')) { n.hidden = true; return; }
      var id = 'tst-titulo-' + i;
      n.classList.add('tst');
      n.setAttribute('aria-labelledby', id);
      n.innerHTML = '<div class="tst-in">' +
        '<p class="tst-etiqueta">' + esc(g.etiqueta) + '</p>' +
        '<h2 class="tst-titulo" id="' + id + '">' + esc(g.titulo) + '</h2>' +
        (g.testimonios.length ? '<ul class="tst-lista tst-de-' + g.testimonios.length + '">' + g.testimonios.map(tarjeta).join('') + '</ul>' : '') +
        boton(ctaDe(n, g), i) +
      '</div>';
      activarEspera(n);
    });
    // Si la portada de un video no existe (archivo aún no subido), la tarjeta queda solo con la cita.
    [].forEach.call(document.querySelectorAll('.tst-video[poster]'), function (v) {
      var im = new Image();
      im.onerror = function () { var li = v.closest('.tst-tarjeta'); if (li) li.classList.remove('tst-con-video'); v.remove(); };
      im.src = v.getAttribute('poster');
    });
    // Un solo video suena a la vez, en toda la página.
    var vids = document.querySelectorAll('.tst-video');
    [].forEach.call(vids, function (v) {
      v.addEventListener('play', function () { [].forEach.call(vids, function (o) { if (o !== v) o.pause(); }); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
