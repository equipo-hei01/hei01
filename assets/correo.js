/* ============================================================
   COMPONENTE: correo de contacto armado en el navegador.
   El correo no queda escrito en el HTML: los robots que juntan correos leen el código, no la página armada.
   Uso: <a href="/contact/" data-correo>formulario de contacto</a>
        data-correo-texto  -> además muestra el correo como texto del enlace.
   Sin JavaScript, el enlace lleva a /contact/.
   ============================================================ */
(function () {
  var partes = ['equipo', 'hei01.com'];
  var correo = partes[0] + String.fromCharCode(64) + partes[1];
  function armar() {
    [].forEach.call(document.querySelectorAll('[data-correo]'), function (a) {
      a.setAttribute('href', 'mailto:' + correo);
      if (a.hasAttribute('data-correo-texto')) a.textContent = correo;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armar);
  else armar();
})();
