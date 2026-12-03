const url = (process.env.SITE_URL || 'https://baliaipage.vercel.app').replace(/\/$/, '');
if (!/^https:\/\/[^/]+$/.test(url)) throw new Error('SITE_URL debe ser un origen HTTPS sin ruta');
const playUrl = 'https://play.google.com/store/apps/details?id=com.jesuskrastev.bali';
// Enlace a Google Play etiquetado con el sitio de la web desde el que se pulsa. Play Console agrupa las visitas
// a la ficha por utm_source/utm_campaign, y `referrer` llega a la app (Install Referrer) en la primera apertura.
const playLink = campaign => playUrl + '&utm_source=web&utm_campaign=' + campaign + '&referrer=' + encodeURIComponent('utm_source=web&utm_medium=organic&utm_campaign=' + campaign);
// Token de la meta google-site-verification de Search Console (método «Etiqueta HTML»). Vacío = sin meta.
const googleVerification = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
if (googleVerification && !/^[\w-]+$/.test(googleVerification)) throw new Error('GOOGLE_SITE_VERIFICATION no parece un token de Search Console');
module.exports = { url, name: 'Bali AI', reviewed: '2026-12-03', playUrl, playLink, googleVerification };
