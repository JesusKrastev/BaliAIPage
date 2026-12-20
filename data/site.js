const url = (process.env.SITE_URL || 'https://apruebaconbali.app').replace(/\/$/, '');
if (!/^https:\/\/[^/]+$/.test(url)) throw new Error('SITE_URL debe ser un origen HTTPS sin ruta');
const playUrl = 'https://play.google.com/store/apps/details?id=com.jesuskrastev.bali';
// Ficha de la App Store (España). Sin etiquetas de campaña: App Store Connect exige un token de proveedor (pt) para atribuir.
const appStoreUrl = 'https://apps.apple.com/es/app/bali-ai-test-dgt-2026-con-ia/id6842575503';
// Enlace a Google Play etiquetado con el sitio de la web desde el que se pulsa. Play Console agrupa las visitas
// a la ficha por utm_source/utm_campaign, y `referrer` llega a la app (Install Referrer) en la primera apertura.
const playLink = campaign => playUrl + '&utm_source=web&utm_campaign=' + campaign + '&referrer=' + encodeURIComponent('utm_source=web&utm_medium=organic&utm_campaign=' + campaign);
// Token de la meta google-site-verification de Search Console (método «Etiqueta HTML»). Vacío = sin meta.
const googleVerification = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
if (googleVerification && !/^[\w-]+$/.test(googleVerification)) throw new Error('GOOGLE_SITE_VERIFICATION no parece un token de Search Console');
// Fecha del último cambio de contenido de cada página para el lastmod del sitemap. `reviewed` vale para las
// páginas que no estén en `lastmod`; las señales llevan su propio `revisado` en data/senales.js.
const reviewed = '2026-12-13';
const lastmod = {};
module.exports = { url, name: 'Bali AI', reviewed, lastmod, playUrl, playLink, appStoreUrl, googleVerification };
