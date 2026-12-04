// Imágenes del HTML publicado: dimensiones intrínsecas (sin saltos de diseño), prioridad de la imagen
// principal y copias .webp reducidas con srcset/sizes, para que cada pantalla baje solo el tamaño que pinta.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '../dist');

// Ancho con que styles.css y home.css pintan cada imagen. Manda la primera regla que casa con la etiqueta
// <img>. `sizes` es el atributo que recibe el navegador y `max` el mayor ancho, en px CSS, que puede llegar a
// tener (si no se da, el mayor px de `sizes` fuera de los paréntesis). Si cambias un ancho en el CSS, cámbialo aquí.
const REGLAS = [
  // Temas: la cabecera ocupa una columna de 250 px y, en móvil, el ancho de la tarjeta; la ilustración lateral, 280-320 px.
  { img: /class="[^"]*\bdetalle-header-img\b/, sizes: '(max-width: 768px) calc(100vw - 92px), 250px', max: 676 },
  { img: /class="[^"]*\bdetalle-ilustracion-secundaria\b/, sizes: '(max-width: 1024px) 320px, 280px' },
  // Señales: la grande de su página, las tarjetas del índice y las de los temas (.senal-grid).
  { img: /class="[^"]*\bsenal-hero\b/, sizes: '(max-width: 768px) 96px, 244px' },
  { img: /class="[^"]*\bsenal-tarjeta-img\b/, sizes: '92px' },
  { img: /src="[^"]*\/senales\/senal-/, sizes: '(max-width: 480px) 130px, 180px' },
  // Comunes: logo de navbar y footer, mascota del CTA y la de las cabeceras interiores (.cabecera-bali).
  { img: /src="[^"]*img\/bali\.webp"/, sizes: '42px' },
  { img: /class="[^"]*\bcta-mascot\b/, sizes: '150px' },
  { img: /src="[^"]*img\/happy_bali\.webp"/, sizes: '(max-width: 768px) 100px, 200px' },
  // Portada.
  { img: /class="[^"]*\bhero-mascot\b/, sizes: '(max-width: 640px) 230px, (max-width: 900px) 280px, 400px' },
  { img: /class="[^"]*\bobjeto-bali\b/, sizes: '130px' },
  { img: /class="[^"]*\bobjeto-moneda\b/, sizes: '80px' },
  { img: /class="[^"]*\bobjeto\b/, sizes: '104px' },
  { img: /class="[^"]*\binicio-cofre\b/, sizes: '92px' },
  { img: /class="[^"]*\btienda-bali\b/, sizes: '170px' },
  { img: /class="[^"]*\bdrive-coche\b/, sizes: '84px' },
  { img: /src="[^"]*img\/app\/pantallas\//, sizes: '(max-width: 640px) 222px, 272px' },
  { img: /src="[^"]*img\/app\/happy-bali\.webp"/, sizes: '190px' },
  { img: /src="[^"]*img\/app\/coin\.webp"/, sizes: '30px' },
  { img: /src="[^"]*img\/app\//, sizes: '88px' }
];
// 640 cubre el móvil más común (unos 360-412 px CSS con densidad 1,75-2) en las imágenes a todo el ancho.
const ANCHOS = [64, 128, 256, 384, 512, 640, 768, 1024, 1536];

// Copias entre la mitad y el doble del ancho máximo; la última es el original si hace falta todo.
function anchosPara(max, original) {
  const lista = [];
  for (const ancho of ANCHOS) {
    if (ancho >= original) break;
    if (ancho < max / 2) continue;
    lista.push(ancho);
    if (ancho >= 2 * max) return lista;
  }
  if (lista.length && lista[lista.length - 1] > original * 0.85) lista.pop();
  return [...lista, original];
}

const metadatos = new Map();
const copias = new Map();
async function procesar(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { await procesar(file); continue; }
    if (!entry.name.endsWith('.html')) continue;
    let html = fs.readFileSync(file, 'utf8');
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      const src = tag.match(/\bsrc="([^"]+)"/);
      if (!src || /^(https?:|data:)/.test(src[1])) continue;
      const asset = path.resolve(path.dirname(file), src[1]);
      if (!asset.startsWith(root + path.sep)) throw new Error('Imagen fuera de dist: ' + asset);
      if (!metadatos.has(asset)) metadatos.set(asset, await sharp(asset).metadata());
      const { width, height } = metadatos.get(asset);
      let optimized = tag.replace(/\s(?:width|height|srcset|sizes)="[^"]*"/g, '');
      optimized = optimized.replace('<img', '<img width="' + width + '" height="' + height + '"');
      const hero = /class="[^"]*(?:hero-mascot|detalle-header-img|senal-hero)/.test(tag);
      if (hero) optimized = optimized.replace(/\s(?:loading|fetchpriority)="[^"]*"/g, '').replace('<img', '<img fetchpriority="high" loading="eager"');
      const regla = /\.(?:webp|png|jpe?g)$/i.test(src[1]) && REGLAS.find(r => r.img.test(tag));
      if (regla) {
        const max = regla.max || Math.max(...regla.sizes.replace(/\([^)]*\)/g, '').match(/\d+(?=px)/g).map(Number));
        const candidatos = anchosPara(max, width).map(ancho => {
          if (ancho === width && /\.webp$/i.test(src[1])) return src[1] + ' ' + ancho + 'w';
          const nombre = src[1].replace(/\.[a-z]+$/i, '-' + ancho + 'w.webp');
          copias.set(path.resolve(path.dirname(file), nombre), { origen: asset, ancho });
          return nombre + ' ' + ancho + 'w';
        });
        // Con loading="lazy", `auto` deja que el navegador use el ancho real; los que no lo entienden leen el resto.
        const sizes = (/\bloading="lazy"/.test(optimized) ? 'auto, ' : '') + regla.sizes;
        optimized = optimized.replace('<img', '<img srcset="' + candidatos.join(', ') + '" sizes="' + sizes + '"');
      }
      html = html.replace(tag, () => optimized);
    }
    fs.writeFileSync(file, html);
  }
}

// Solo se rehacen las copias que faltan o son más viejas que la imagen del repo (la de dist/ se copia en cada build).
async function generarCopias() {
  const enRepo = origen => path.join(root, '..', path.relative(root, origen));
  const pendientes = [...copias].filter(([destino, { origen }]) => !fs.existsSync(destino) || fs.statSync(destino).mtimeMs < fs.statSync(enRepo(origen)).mtimeMs);
  const trabajar = async () => {
    for (let siguiente = pendientes.shift(); siguiente; siguiente = pendientes.shift()) {
      const [destino, { origen, ancho }] = siguiente;
      await sharp(origen).resize({ width: ancho }).webp({ quality: 80, effort: 5 }).toFile(destino);
    }
  };
  const total = pendientes.length;
  await Promise.all([1, 2, 3, 4].map(trabajar));
  return total;
}

procesar(root)
  .then(generarCopias)
  .then(nuevas => console.log('Imágenes: dimensiones explícitas, prioridad de portada y srcset (' + copias.size + ' copias .webp, ' + nuevas + ' nuevas).'))
  .catch(error => { console.error(error); process.exitCode = 1; });
