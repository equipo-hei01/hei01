/* Validación y publicación de certificados (certificados/). Envía el ID y el nombre a la web app de
   Apps Script, que los compara con la planilla. En el sitio no se guarda ningún dato de participantes.

   ?id=CLPRIA-...                 enlace del perfil de LinkedIn: trae el ID y quien valida escribe el nombre.
   ?id=CLPRIA-...#nombre=Ana%20P  botón del correo: valida solo y ofrece publicar. Lo que va después de #
                                  no llega al servidor del sitio. */
(function () {
  'use strict';
  var form = document.getElementById('cert-form');
  var boton = document.getElementById('cert-boton');
  var salida = document.getElementById('cert-resultado');
  var entrada = document.getElementById('cert-entrada');
  var vista = document.getElementById('cert-vista');
  var API = form.getAttribute('data-api');
  var MUESTRA = { id: 'DEMO-20261218-0000', nombre: 'antonia ejemplo',
    datos: { valido: true, nombre: 'Antonia Ejemplo', curso: 'Claude para Profesionales', emitido: 'diciembre de 2026', duracion: '4 horas', credencial: 'DEMO-20261218-0000',
      aptitudes: ['Automatización de procesos con IA', 'Diseño de sistemas de IA', 'Ingeniería de prompts'] } };

  var nombreDelCorreo = new URLSearchParams(location.hash.slice(1)).get('nombre') || '';
  form.elements.id.value = (new URLSearchParams(location.search).get('id') || '').slice(0, 40);
  form.elements.nombre.value = nombreDelCorreo.slice(0, 120);
  // Se quita el nombre de la barra para que no viaje si la persona copia la dirección.
  if (nombreDelCorreo) history.replaceState(null, '', location.pathname + location.search);

  function pedir(datos) {
    if (!API) return Promise.reject(new Error('sin data-api'));
    var control = new AbortController();
    var reloj = setTimeout(function () { control.abort(); }, 25000);
    return fetch(API, { method: 'POST', body: new URLSearchParams(datos), credentials: 'omit', signal: control.signal })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { if (typeof d.valido !== 'boolean') throw new Error(d.error || 'respuesta'); return d; })
      .finally(function () { clearTimeout(reloj); });
  }

  function consultar(id, nombre) {
    if (id.toUpperCase() !== MUESTRA.id) return pedir({ id: id, nombre: nombre });
    return Promise.resolve(nombre.toLowerCase() === MUESTRA.nombre ? MUESTRA.datos : { valido: false });
  }

  function traerImagen(id, nombre) {
    if (id.toUpperCase() === MUESTRA.id) return fetch(form.getAttribute('data-muestra')).then(function (r) { return r.blob(); });
    return pedir({ id: id, nombre: nombre, img: '1' }).then(function (d) {
      if (!d.png) throw new Error('sin imagen');
      return new Blob([Uint8Array.from(atob(d.png), function (c) { return c.charCodeAt(0); })], { type: 'image/png' });
    });
  }

  function mostrar(tipo) {
    var valido = tipo === 'valido';
    var destino = valido ? vista : salida;
    vista.textContent = salida.textContent = '';
    destino.appendChild(document.getElementById('cert-t-' + tipo).content.cloneNode(true));
    entrada.hidden = valido;
    vista.hidden = !valido;
    return destino;
  }

  function volver() {
    vista.textContent = '';
    vista.hidden = true;
    entrada.hidden = false;
    form.reset();
    form.elements.id.value = form.elements.nombre.value = '';
    form.elements.id.focus();
  }

  function mostrarValido(d, id, nombre) {
    var res = mostrar('valido');
    var en = function (s) { return res.querySelector(s); };
    var aviso = en('.cert-aviso');
    res.querySelectorAll('[data-campo]').forEach(function (n) { n.textContent = d[n.getAttribute('data-campo')] || 'Sin dato'; });
    aviso.hidden = d !== MUESTRA.datos;
    en('.cert-publicar').hidden = !nombreDelCorreo;
    en('.cert-otro').addEventListener('click', function () { nombreDelCorreo = ''; volver(); });
    en('h1').focus({ preventScroll: true });
    window.scrollTo(0, 0);

    var texto = en('textarea');
    texto.value = 'Terminé la formación ' + d.curso + ' con @HEI01.' +
      (d.aptitudes && d.aptitudes.length ? '\n\nLo que logré desarrollar:\n• ' + d.aptitudes.join('\n• ') : '');
    var abrir = en('.cert-abrir');
    var preparar = function () { abrir.href = 'https://www.linkedin.com/feed/?' + new URLSearchParams({ shareActive: 'true', text: texto.value }).toString().replace(/\+/g, '%20'); };
    preparar();
    texto.addEventListener('input', preparar);
    // Copia de respaldo, por si LinkedIn no carga el texto.
    abrir.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(texto.value).catch(function () {}); });

    traerImagen(id, nombre).then(function (blob) {
      if (!aviso.isConnected) return;
      var archivo = new File([blob], 'Certificado HEI01 - ' + d.curso + '.png', { type: 'image/png' });
      var img = en('.cert-img');
      img.alt = 'Certificado HEI01 de ' + d.nombre + ' por la formación ' + d.curso;
      var bajar = en('.cert-bajar');
      img.src = bajar.href = URL.createObjectURL(archivo);
      bajar.download = archivo.name;
      bajar.hidden = img.hidden = false;
      en('.cert-espera').hidden = true;

      var compartir = en('.cert-compartir');
      if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
        compartir.hidden = false;
        compartir.addEventListener('click', function () { navigator.share({ files: [archivo], text: texto.value }).catch(function () {}); });
      }
    }).catch(function () {
      if (!aviso.isConnected) return;
      en('.cert-espera').textContent = nombreDelCorreo
        ? 'No pudimos cargar la imagen. Usa el PNG adjunto en tu correo.'
        : 'No pudimos cargar la imagen. Los datos del certificado sí están confirmados.';
    });
  }

  function validar() {
    if (boton.disabled) return;
    var id = form.elements.id.value.trim();
    var nombre = form.elements.nombre.value.trim().replace(/\s+/g, ' ');
    boton.disabled = true;
    boton.textContent = 'Validando…';
    salida.textContent = '';
    consultar(id, nombre)
      .then(function (d) { if (d.valido) mostrarValido(d, id, nombre); else mostrar('no'); })
      .catch(function () { mostrar('error'); })
      .finally(function () { boton.disabled = false; boton.textContent = 'Validar certificado'; });
  }

  form.addEventListener('submit', function (ev) { ev.preventDefault(); validar(); });
  if (nombreDelCorreo && form.elements.id.value) validar();
})();
