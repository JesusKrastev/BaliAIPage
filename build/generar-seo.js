// Ejecutar tras los generadores de contenido. Conserva las URLs publicadas.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const site = require('../data/site').url;
const seo = require('../data/seo');
const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const region = (html, name, content) => {
  const re = new RegExp('<!-- SEO:' + name + ':start -->[\\s\\S]*?<!-- SEO:' + name + ':end -->');
  const block = '<!-- SEO:' + name + ':start -->\n' + content + '\n<!-- SEO:' + name + ':end -->';
  return re.test(html) ? html.replace(re, () => block) : html.replace('</head>', () => block + '\n</head>');
};
let home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
home = home.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(seo.title) + '</title>');
home = home.replace(/(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/g, '$1' + esc(seo.description));
home = home.replace(/(<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/g, '$1' + esc(seo.title));
home = home.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag, body) => {
  const data = JSON.parse(body);
  if (data['@type'] !== 'MobileApplication') return tag;
  data.description = seo.description;
  data.inLanguage = 'es-ES';
  return '<script type="application/ld+json">' + json(data) + '</script>';
});
home = home.replace(/<h4>/g, '<h3>').replace(/<\/h4>/g, '</h3>');
const schemas = {
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': site + '/#website', name: 'Bali AI', alternateName: ['BaliAI', 'Bali AI Test DGT'], url: site + '/', inLanguage: 'es-ES', publisher: { '@id': site + '/#organization' } },
    { '@type': 'FAQPage', '@id': site + '/#faq', mainEntity: seo.faq.map(f => ({ '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } })) }
  ]
};
home = region(home, 'schema', '<script type="application/ld+json">' + json(schemas) + '</script>');
const faqHtml = '<section class="seo-faq" id="faq"><div class="container"><h2 class="section-title">Preguntas frecuentes sobre <span>Bali AI y el teórico DGT</span></h2>' + seo.faq.map(f => '<details><summary>' + esc(f.pregunta) + '</summary><p>' + esc(f.respuesta) + '</p><a href="' + esc(f.enlace) + '">Más información</a></details>').join('\n') + '</div></section>';
const content = '<!-- SEO:content:start -->\n' + faqHtml + '\n<!-- SEO:content:end -->';
home = /<!-- SEO:content:start -->/.test(home) ? home.replace(/<!-- SEO:content:start -->[\s\S]*?<!-- SEO:content:end -->/, () => content) : home.replace('  <!-- CTA -->', content + '\n  <!-- CTA -->');
fs.writeFileSync(path.join(root, 'index.html'), home);

const templates = require('./plantillas');

// Las legales se escriben a mano, pero comparten navbar y footer con el resto del sitio.
for (const file of ['privacidad.html', 'terminos.html', 'eliminar-cuenta.html', 'soporte.html']) {
  let legal = fs.readFileSync(path.join(root, file), 'utf8');
  legal = legal.replace(/<nav class="navbar" id="navbar">[\s\S]*?<\/nav>/, () => templates.navbarHtml('').replace(/\.\.\//g, ''));
  legal = legal.replace(/<footer>[\s\S]*?<\/footer>/, () => templates.footerHtml().replace(/\.\.\//g, ''));
  fs.writeFileSync(path.join(root, file), legal);
}

const legales = ['/privacidad.html', '/terminos.html', '/eliminar-cuenta.html', '/soporte.html'];
const routes = ['/', '/examen-teorico-dgt.html', '/suspender-examen-teorico.html', '/senales-de-trafico.html', ...require('../data/senales').map(x => '/senales/' + x.slug + '.html'), '/autoescuelas.html', ...legales];
// lastmod solo donde la fecha es cierta: cada señal lleva su `revisado` (la misma fecha que
// muestra en la página); el resto, `lastmod[ruta]` de data/site.js o, si no está, `reviewed`. Las legales
// llevan su propia fecha de actualización en el texto y no se tocan al regenerar.
const siteData = require('../data/site');
const fechaDe = route => {
  const senal = require('../data/senales').find(x => '/senales/' + x.slug + '.html' === route);
  if (senal) return senal.revisado;
  return (siteData.lastmod || {})[route] || siteData.reviewed;
};
const dated = new Map(routes.filter(r => !legales.includes(r)).map(r => [r, fechaDe(r)]));
for (const [route, fecha] of dated) if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) throw new Error('Fecha de revisión no válida para ' + route);
fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(route => '  <url><loc>' + site + route + '</loc>' + (dated.has(route) ? '<lastmod>' + dated.get(route) + '</lastmod>' : '') + '</url>').join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + site + '/sitemap.xml\n');

// Publicar solo HTML y recursos, sin scripts de build, skills ni archivos internos.
// dist/ se rehace entera: una página retirada del sitio no debe quedarse publicada.
const iconos = require('./iconos');
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
// descargar.html (los enlaces para la bio de redes) se publica, pero no entra en el sitemap ni se enlaza.
for (const file of [...new Set(routes.map(r => r === '/' ? 'index.html' : r.slice(1))), 'descargar.html', 'styles.css', 'home.css', 'robots.txt', 'sitemap.xml']) {
  const destination = path.join(dist, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  if (file.endsWith('.html')) {
    let html = fs.readFileSync(path.join(root, file), 'utf8').replace(/https:\/\/baliai\.es/g, site);
    // Las dos fuentes: Nunito (títulos) y Nunito Sans (texto). Sin la segunda, el cambio de fuente mueve el contenido (CLS).
    const pre = file.includes('/') ? '../' : '';
    const fonts = ['nunito-latin', 'nunito-sans-latin'].map(name => '<link rel="preload" href="' + pre + 'img/fonts/' + name + '.woff2" as="font" type="font/woff2" crossorigin>').join('\n');
    // El confeti de fondo de la cabecera es el elemento LCP de las páginas interiores (Lighthouse). Sin precarga,
    // el navegador no lo pide hasta haber leído styles.css.
    const confeti = /class="(?:inicio|cabecera-pagina|detalle-header)"/.test(html) ? '\n<link rel="preload" href="' + pre + 'img/confeti.svg" as="image" type="image/svg+xml" fetchpriority="high">' : '';
    html = html.replace('</head>', () => fonts + confeti + '\n</head>');
    html = html.replace(/<a href="#" class="footer-link">(?:Instagram|Twitter \/ X)<\/a>/g, '');
    html = html.replace(/(?:(?:\.\.\/)*index\.html)?#opiniones/g, '/#juegos');
    html = iconos.enLinea(html, file);
    fs.writeFileSync(destination, html);
  } else fs.copyFileSync(path.join(root, file), destination);
}
for (const dir of ['img', 'js']) fs.cpSync(path.join(root, dir), path.join(dist, dir), { recursive: true });
console.log('SEO: FAQ, enlaces estáticos, sitemap y publicación en dist preparados.');
