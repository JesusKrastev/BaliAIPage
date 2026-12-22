// Genera descargar.html: la página de enlaces para la bio de TikTok e Instagram. Solo lleva los dos botones de
// tienda. Es oculta: ninguna página la enlaza, no entra en el sitemap y lleva noindex. vercel.json la sirve en
// /descargar. Para saber de qué red llega cada visita a Google Play, enlázala como /descargar?de=tiktok o
// /descargar?de=instagram: la campaña pasa de «descargar» a «descargar-tiktok» o «descargar-instagram».
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const T = require('./plantillas');

const title = 'Descarga Bali AI';
const description = 'Descarga Bali AI para preparar el teórico DGT en Android o iPhone.';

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
</head>
<body class="enlaces">
<main class="enlaces-tarjeta">
  <img src="img/happy_bali.webp" alt="" class="enlaces-bali">
  <h1>Bali<span>AI</span></h1>
  <p class="enlaces-texto">Prepara el teórico DGT con Bali AI. Descarga la app en tu móvil:</p>
  <div class="enlaces-botones">
    <a id="enlace-play" href="${T.playHref('descargar')}" class="store-btn" rel="noopener">
      ${T.PLAY_ICON}
      <div class="store-btn-text">
        <div class="store-btn-label">Android · Descargar en</div>
        <div class="store-btn-name">Google Play</div>
      </div>
    </a>
    <a href="${T.APP_STORE}" class="store-btn" rel="noopener">
      ${T.APPLE_ICON}
      <div class="store-btn-text">
        <div class="store-btn-label">iPhone · Descargar en</div>
        <div class="store-btn-name">App Store</div>
      </div>
    </a>
  </div>
  <a href="/" class="enlaces-web">${site.url.replace(/^https:\/\//, '')}</a>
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
