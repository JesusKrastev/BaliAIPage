/* ===== BALI AI — Navbar + botón compartir, compartido por todas las páginas =====
   Shrink del navbar al hacer scroll, menú hamburguesa y el botón "Compartir"
   que aparece en la tarjeta de descarga (usa Web Share API si existe, si no
   copia el enlace al portapapeles). */
(function () {
  'use strict';

  // La app solo está en Google Play. <html> recibe es-ios, es-android o es-escritorio, y en iPhone
  // cada enlace con data-ios-href cambia a su alternativa (el test gratis o «avísame»).
  // BaliDispositivo.adaptar(raiz) repite el cambio en contenido que se pinta después.
  var ua = navigator.userAgent;
  var esIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  document.documentElement.classList.add(esIOS ? 'es-ios' : /Android/i.test(ua) ? 'es-android' : 'es-escritorio');
  function adaptar(raiz) {
    if (!esIOS) return;
    (raiz || document).querySelectorAll('[data-ios-href]').forEach(function (a) {
      a.href = a.getAttribute('data-ios-href');
      if (!/^https?:/.test(a.href) || a.href.indexOf(location.origin) === 0) a.removeAttribute('target');
      if (a.hasAttribute('data-ios-text')) a.textContent = a.getAttribute('data-ios-text');
      a.removeAttribute('data-ios-href');
    });
  }
  window.BaliDispositivo = { esIOS: esIOS, adaptar: adaptar };
  adaptar(document);

  window.addEventListener('scroll', function () {
    var nav = document.getElementById('navbar');
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.style.padding = '8px 0';
      nav.style.background = 'rgba(11,17,36,0.96)';
    } else {
      nav.style.padding = '14px 0';
      nav.style.background = 'rgba(11,17,36,0.82)';
    }
  });

  var hamburger = document.getElementById('hamburger');
  var navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    navLinks.id = 'nav-links';
    hamburger.setAttribute('aria-controls', navLinks.id);
    hamburger.setAttribute('aria-expanded', 'false');
    function closeMenu() {
      navLinks.removeAttribute('style');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    hamburger.addEventListener('click', function () {
      var opening = hamburger.getAttribute('aria-expanded') !== 'true';
      if (!opening) { closeMenu(); return; }
      hamburger.setAttribute('aria-expanded', 'true');
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(11,17,36,0.96)';
      navLinks.style.padding = '24px';
      navLinks.style.gap = '16px';
      navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
    });
    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
        closeMenu(); hamburger.focus();
      }
    });
    window.addEventListener('resize', closeMenu);
  }

  var btnCompartir = document.getElementById('btnCompartir');
  if (btnCompartir) {
    btnCompartir.addEventListener('click', function () {
      var data = { title: document.title, text: 'Repasa el temario del teórico DGT gratis con esquemas, trucos y mini tests.', url: location.origin + location.pathname };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else {
        navigator.clipboard.writeText(data.url).then(function () {
          var textoOriginal = btnCompartir.innerHTML;
          btnCompartir.innerHTML = '<i class="fas fa-check"></i> Enlace copiado';
          setTimeout(function () { btnCompartir.innerHTML = textoOriginal; }, 2200);
        }).catch(function () {});
      }
    });
  }
})();
