const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
const root = path.join(__dirname, '../dist');
const site = require('../data/site').url;
const seo = require('../data/seo');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.equal(new Set(urls).size, urls.length, 'URLs duplicadas en sitemap');
const titles = new Set();
const pageLinks = new Map();
for (const url of urls) {
  const file = new URL(url).pathname === '/' ? 'index.html' : new URL(url).pathname.slice(1);
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(!html.includes('https://baliai.es'), file + ': dominio anterior publicado');
  pageLinks.set(url, []);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, file + ': debe tener un H1');
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), file + ': canonical');
  // La portada se enlaza como «/». Un enlace a index.html reparte sus visitas y sus señales entre dos URL.
  assert.ok(!/\bhref="(?:\.\.\/)*index\.html/.test(html), file + ': enlace a index.html en vez de a /');
  assert.ok(/<meta name="description"\s+content="[^"]+"/.test(html), file + ': descripción');
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  assert.ok(!titles.has(title), file + ': título duplicado');
  titles.add(title);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => { const data = JSON.parse(m[1]); return [data, ...(data['@graph'] || [])]; });
  // Google pide que el BreadcrumbList repita las migas que ve el usuario.
  const migas = ld.find(o => o['@type'] === 'BreadcrumbList');
  if (migas) {
    const nav = html.match(/<nav class="breadcrumb"[\s\S]*?<\/nav>/);
    assert.ok(nav, file + ': BreadcrumbList sin migas visibles');
    const visibles = nav[0].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
    for (const item of migas.itemListElement) assert.ok(visibles.includes(item.name), file + ': miga «' + item.name + '» no visible');
  }
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1].replace(/&amp;/g, '&');
    if (/^(?:mailto:|tel:|data:|#)/.test(value) || value.startsWith('/_vercel/')) continue;
    const resolved = new URL(value, url);
    if (resolved.hostname === 'play.google.com') {
      const params = resolved.searchParams;
      const referrer = new URLSearchParams(params.get('referrer'));
      assert.ok(params.get('utm_campaign'), file + ': Google Play sin campaña');
      assert.equal(params.get('utm_source'), 'web', file + ': origen de Play');
      assert.equal(referrer.get('utm_campaign'), params.get('utm_campaign'), file + ': campaña de instalación distinta');
      assert.equal(referrer.get('utm_source'), 'web', file + ': origen de instalación');
    }
    if (resolved.origin !== site) continue;
    const target = path.join(root, resolved.pathname === '/' ? 'index.html' : resolved.pathname.slice(1));
    assert.ok(fs.existsSync(target), file + ': recurso inexistente ' + value);
    if (resolved.hash && /\.html$/.test(target)) {
      const targetHtml = fs.readFileSync(target, 'utf8');
      assert.ok(targetHtml.includes('id="' + decodeURIComponent(resolved.hash.slice(1)) + '"'), file + ': ancla inexistente ' + value);
    }
    resolved.hash = ''; resolved.search = '';
    const canonical = resolved.pathname === '/index.html' ? site + '/' : resolved.href;
    if (urls.includes(canonical)) pageLinks.get(url).push(canonical);
  }
  for (const match of html.matchAll(/<meta\s+(?:property|name)="(?:og:image|twitter:image)"\s+content="([^"]+)"/g)) {
    const image = new URL(match[1]);
    if (image.origin === site) assert.ok(fs.existsSync(path.join(root, image.pathname.slice(1))), file + ': imagen social inexistente');
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    assert.ok(/\bwidth="\d+"/.test(match[0]) && /\bheight="\d+"/.test(match[0]), file + ': imagen sin dimensiones');
    const responsive = match[0].match(/\bsrcset="([^"]+)"/);
    if (responsive) for (const candidate of responsive[1].split(',')) {
      const imageUrl = new URL(candidate.trim().split(/\s+/)[0], url);
      assert.ok(fs.existsSync(path.join(root, imageUrl.pathname.slice(1))), file + ': variante inexistente ' + candidate);
    }
  }
}
const reachable = new Set([site + '/']);
let frontier = [...reachable];
while (frontier.length) {
  const next = [];
  for (const page of frontier) for (const link of pageLinks.get(page) || []) if (!reachable.has(link)) { reachable.add(link); next.push(link); }
  frontier = next;
}
assert.equal(reachable.size, urls.length, 'Todas las páginas deben ser accesibles desde la portada');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const graph = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(o => o['@graph']);
const faq = graph['@graph'].find(o => o['@type'] === 'FAQPage');
assert.deepEqual(faq.mainEntity.map(q => q.name), seo.faq.map(f => f.pregunta));
for (const f of seo.faq) {
  assert.ok(home.includes('<summary>' + f.pregunta + '</summary>'), 'FAQ visible: ' + f.pregunta);
  assert.ok(home.includes('<p>' + f.respuesta + '</p>'), 'Respuesta visible: ' + f.pregunta);
}
// La página de enlaces para redes se publica, pero oculta: con noindex, fuera del sitemap y sin enlaces hacia ella.
const descargar = fs.readFileSync(path.join(root, 'descargar.html'), 'utf8');
assert.ok(descargar.includes('<meta name="robots" content="noindex">'), 'descargar.html: falta noindex');
assert.ok(!urls.some(u => u.includes('descargar')), 'descargar.html no debe estar en el sitemap');
assert.ok(descargar.includes('utm_campaign=descargar&amp;') && descargar.includes(require('../data/site').appStoreUrl), 'descargar.html: enlaces a las tiendas');
for (const url of urls) {
  const file = new URL(url).pathname === '/' ? 'index.html' : new URL(url).pathname.slice(1);
  assert.ok(!/href="(?:[^"#]*\/)?descargar(?:\.html)?["?#]/.test(fs.readFileSync(path.join(root, file), 'utf8')), file + ': enlaza la página oculta de descargar');
}
assert.ok(fs.readFileSync(path.join(root, 'robots.txt'), 'utf8').includes('Sitemap: ' + site + '/sitemap.xml'));
for (const privatePath of ['.agents', '.git', 'build', 'package.json', 'app.md', 'plan-seo.md']) assert.ok(!fs.existsSync(path.join(root, privatePath)), 'Archivo interno publicado: ' + privatePath);
console.log('SEO verificado: ' + urls.length + ' páginas con canonical, metadatos, JSON-LD y enlaces internos válidos.');
