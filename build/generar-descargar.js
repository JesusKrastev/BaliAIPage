// Genera descargar.html: la página de enlaces para la bio de TikTok e Instagram. Solo lleva los dos botones de
// tienda (Google Play en verde, App Store en azul) y la decoración de juego de la app; ningún enlace más, para que
// la visita vaya directa a descargar. Es oculta: ninguna página la enlaza, no entra en el sitemap y lleva noindex.
// vercel.json la sirve en /descargar. Para saber de qué red llega cada visita a Google Play, enlázala como
// /descargar?de=tiktok o /descargar?de=instagram: la campaña pasa de «descargar» a «descargar-tiktok» o
// «descargar-instagram».
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const T = require('./plantillas');

const title = 'Descarga Bali AI';
const description = 'Descarga Bali AI para preparar el teórico DGT en Android o iPhone.';

const boton = (clase, href, icono, para, tienda) => `<a class="tienda ${clase}" href="${href}" rel="noopener"${clase === 'tienda-play' ? ' id="enlace-play"' : ''}>
      <span class="tienda-icono">${icono}</span>
      <span class="tienda-texto"><small>${para}</small><b>${tienda}</b></span>
      <span class="tienda-flecha" aria-hidden="true">›</span>
      <span class="tienda-tuyo" aria-hidden="true">¡Tu móvil!</span>
    </a>`;

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0b1124">
<meta property="og:type" content="website"><meta property="og:site_name" content="Bali AI"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${site.url}/img/og-bali.jpg">
<link rel="icon" type="image/png" sizes="48x48" href="img/favicon-48.png"><link rel="apple-touch-icon" href="img/apple-touch-icon.png"><link rel="stylesheet" href="styles.css">
<script>
// Marca el móvil del visitante: su botón sale primero, con la etiqueta «¡Tu móvil!». Los dos se ven siempre.
(function () {
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  document.documentElement.classList.add(ios ? 'es-ios' : /Android/i.test(ua) ? 'es-android' : 'es-escritorio');
})();
</script>
</head>
<body class="enlaces">
<main class="enlaces-tarjeta">
  <div class="enlaces-hud" aria-hidden="true">
    <span class="hud-ficha hud-racha"><img src="img/racha.svg" alt="">Racha</span>
    <span class="hud-ficha hud-monedas"><img src="img/app/coin.webp" alt="">+80</span>
  </div>
  <div class="enlaces-escena">
    <div class="enlaces-luz" aria-hidden="true"></div>
    <p class="bocadillo enlaces-bocadillo" aria-hidden="true">¡Elige tu móvil y empezamos!</p>
    <img class="enlaces-moneda enlaces-moneda-a" src="img/app/coin.webp" alt="" aria-hidden="true">
    <img class="enlaces-moneda enlaces-moneda-b" src="img/app/coin.webp" alt="" aria-hidden="true">
    <img class="enlaces-bali" src="img/app/bali-login-mascot.webp" alt="Bali, la mascota de Bali AI">
  </div>
  <p class="enlaces-nivel">Nivel 1 · Tu primera misión</p>
  <h1>Prepara el teórico&nbsp;DGT <span class="fuego">jugando con Bali</span></h1>
  <p class="enlaces-texto">Tests con IA, simulacros, rachas, monedas y juegos. Descarga la app:</p>
  <div class="enlaces-botones">
    ${boton('tienda-play', T.playHref('descargar'), T.PLAY_ICON, 'Para Android', 'Google Play')}
    ${boton('tienda-apple', T.APP_STORE, T.APPLE_ICON, 'Para iPhone', 'App Store')}
  </div>
</main>
<script>
// ?de=tiktok → campaña «descargar-tiktok» en el enlace de Google Play (y en el referrer de la instalación).
(function () {
  var de = new URLSearchParams(location.search).get('de');
  if (!de || !/^[a-z0-9-]{1,24}$/.test(de)) return;
  var a = document.getElementById('enlace-play');
  a.href = a.href.split('descargar').join('descargar-' + de);
})();
</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, '..', 'descargar.html'), html);
console.log('Página de enlaces generada.');
