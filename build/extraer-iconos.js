// Herramienta de mantenimiento, no forma parte de `npm run build`. Regenera data/iconos.js con los
// iconos de Font Awesome Free que usa el sitio (clases fa-* en js/, build/, data/ y los HTML
// escritos a mano). Uso, con el paquete descargado y descomprimido en cualquier carpeta:
//   npm pack @fortawesome/fontawesome-free@6.5.0 && tar xzf fortawesome-fontawesome-free-6.5.0.tgz
//   node build/extraer-iconos.js <ruta a package/svgs>
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const svgs = process.argv[2];
if (!svgs) throw new Error('Indica la carpeta svgs de @fortawesome/fontawesome-free');
const ALIAS = { 'exclamation-triangle': 'triangle-exclamation' };
const fuentes = [...['js', 'build', 'data'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => path.join(root, d, f))), ...['aprendizaje.html', 'privacidad.html', 'terminos.html', 'eliminar-cuenta.html'].map(f => path.join(root, f))]
  .filter(f => !/iconos\.js$/.test(f));
const nombres = new Set();
for (const f of fuentes) for (const m of fs.readFileSync(f, 'utf8').matchAll(/\bfa-([a-z0-9]+(?:-[a-z0-9]+)*)/g)) nombres.add(m[1]);
const iconos = {};
for (const nombre of [...nombres].sort()) {
  const real = ALIAS[nombre] || nombre;
  const archivo = ['solid', 'brands', 'regular'].map(e => path.join(svgs, e, real + '.svg')).find(fs.existsSync);
  if (!archivo) { console.warn('Sin SVG (¿modificador?): fa-' + nombre); continue; }
  const svg = fs.readFileSync(archivo, 'utf8');
  const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  iconos['fa-' + nombre] = [Number(w), Number(h), svg.match(/<path d="([^"]+)"/)[1]];
}
fs.writeFileSync(path.join(root, 'data/iconos.js'), '// Generado por build/extraer-iconos.js: no editar a mano.\n// Font Awesome Free 6.5.0 by @fontawesome - https://fontawesome.com\n// Licencia de los iconos: CC BY 4.0 (https://fontawesome.com/license/free). Copyright 2023 Fonticons, Inc.\n// [ancho, alto, trazado] del viewBox de cada icono.\nmodule.exports = ' + JSON.stringify(iconos, null, 0).replace(/\],"/g, '],\n  "').replace(/^\{/, '{\n  ').replace(/\}$/, '\n}') + ';\n');
console.log('data/iconos.js: ' + Object.keys(iconos).length + ' iconos.');
