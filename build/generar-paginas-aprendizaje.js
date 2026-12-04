#!/usr/bin/env node
/* ===== BALI AI — Genera una página estática por bloque de Aprendizaje =====
   Sin dependencias externas (solo fs/path de Node). Lee data/aprendizaje.js y,
   por cada bloque con `disponible:true`, escribe aprendizaje/<id>.html con:
   title/description/canonical propios, Open Graph, JSON-LD (BreadcrumbList +
   FAQPage) y el contenido del bloque ya renderizado (no una cáscara vacía a la
   espera de JS) — así cada tema puede indexarse y rankear por separado.

   Se ejecuta como paso de build en el hosting (ver package.json) y también a
   mano con: node build/generar-paginas-aprendizaje.js

   Los bloques `disponible:false` no generan página — no hay contenido real
   que indexar todavía. */

var fs = require('fs');
var path = require('path');

var ROOT = path.join(__dirname, '..');
var SITE_URL = require('../data/site').url;
var BLOQUES = require(path.join(ROOT, 'data', 'aprendizaje.js'));
var AprendizajeDetalle = require(path.join(ROOT, 'js', 'aprendizaje-detalle.js'));
var Plantillas = require(path.join(__dirname, 'plantillas.js'));
var navbarHtml = Plantillas.navbarHtml;
var footerHtml = Plantillas.footerHtml;
var ctaHtml = Plantillas.ctaHtml;
var OUT_DIR = path.join(ROOT, 'aprendizaje');

// Title (<=60 car.) y meta description (~150-160 car.) escritos a mano para
// los bloques ya publicados: da mejor resultado en buscadores que un patrón
// genérico. Si se añade un bloque nuevo sin entrada aquí, se usa un fallback
// derivado de sus propios datos (ver metaPara más abajo).
var META = {
  'senales-verticales': {
    test: 'señales verticales',
    title: 'Test de señales de tráfico DGT: significado y trucos | Bali AI',
    description: 'Señales de peligro, prohibición, obligación e indicación: qué significa cada forma y color, trucos para no confundirlas y un test con explicación. Gratis.'
  },
  'velocidad-distancias': {
    test: 'velocidad y distancias',
    title: 'Test de velocidad y distancia de seguridad DGT | Bali AI',
    description: 'Límites de velocidad, distancia de seguridad y de frenada con una calculadora interactiva y un test DGT con la explicación de cada respuesta.'
  },
  'senales-horizontales': {
    test: 'marcas viales',
    title: 'Test de marcas viales: líneas continuas y discontinuas | Bali AI',
    description: 'Cuándo puedes cruzar una línea, qué significan las amarillas y las marcas de STOP y ceda el paso. Esquemas, trucos y test DGT gratis.'
  },
  'normas-generales': {
    test: 'normas generales de circulación',
    title: 'Test de normas de circulación DGT con explicación | Bali AI',
    description: 'Prioridad, luces, cinturón y móvil: las normas generales que más caen en el teórico DGT, con esquemas y un test con la corrección de cada pregunta.'
  },
  'adelantamientos': {
    test: 'adelantamientos',
    title: 'Test de adelantamientos DGT: dónde está prohibido | Bali AI',
    description: 'Por dónde se adelanta, la distancia con ciclistas y en qué lugares está prohibido. Explicado con esquemas y un test DGT gratis con explicaciones.'
  },
  'intersecciones': {
    test: 'prioridad de paso',
    title: 'Test de prioridad de paso: cruces y rotondas DGT | Bali AI',
    description: 'Quién pasa primero: agente, semáforo, señales, rotondas y prioridad a la derecha. El orden explicado y un test DGT gratis para comprobarlo.'
  },
  'autopistas': {
    test: 'autopistas y autovías',
    title: 'Autopista y autovía: diferencias y test DGT | Bali AI',
    description: 'La diferencia real entre autopista y autovía, cómo incorporarte, el carril izquierdo, el arcén y quién no puede circular. Con test DGT gratis.'
  },
  'alcohol-drogas-fatiga': {
    test: 'alcohol, drogas y fatiga',
    title: 'Tasas de alcohol y drogas al volante: test DGT | Bali AI',
    description: 'Tasa máxima de alcohol para conductores generales y noveles, tolerancia cero con las drogas y la fatiga. Con test DGT y la explicación de cada respuesta.'
  },
  'vehiculo-mantenimiento': {
    test: 'mantenimiento del vehículo',
    title: 'Baliza V16 y mantenimiento del coche: test DGT | Bali AI',
    description: 'Neumáticos, niveles, ITV y la baliza V16 conectada que sustituye a los triángulos desde 2026. Lo que cae en el teórico, con un test DGT gratis.'
  },
  'accidentes-primeros-auxilios': {
    test: 'accidentes y primeros auxilios',
    title: 'Protocolo PAS y primeros auxilios: test DGT | Bali AI',
    description: 'Proteger, avisar y socorrer: el orden correcto, cuándo llamar al 112, cuándo mover a un herido y el casco del motorista. Con test DGT gratis.'
  },
  'sanciones-puntos': {
    test: 'puntos y sanciones',
    title: 'Puntos del carnet: cuáles te quitan y test DGT | Bali AI',
    description: 'Con cuántos puntos empiezas, qué infracciones quitan más y cómo recuperarlos antes de perder el carnet. Explicado para el teórico, con test DGT gratis.'
  },
  'casos-especiales': {
    test: 'casos especiales',
    title: 'Ciclistas, peatones y niebla: test DGT | Bali AI',
    description: 'Ciclistas en paralelo, peatones sin acera, animales en la vía y antiniebla: los casos que más se fallan en el teórico, con un test DGT gratis.'
  }
};

function metaPara(bloque) {
  return META[bloque.id] || {
    test: bloque.titulo.toLowerCase(),
    title: (bloque.titulo + ' — examen teórico DGT | Bali AI').slice(0, 60),
    description: (bloque.resumenCorto + ' Repásalo gratis con esquemas, trucos y un mini test en Bali AI.').slice(0, 160)
  };
}

// Fecha de la última revisión de cada tema (`revisado` en data/aprendizaje.js, la misma que su lastmod
// en el sitemap) y fuentes que se citan en cada tema.
var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function fechaLarga(iso) {
  var p = iso.split('-');
  return Number(p[2]) + ' de ' + MESES[Number(p[1]) - 1] + ' de ' + p[0];
}
var RGC = { nombre: 'el Reglamento General de Circulación (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514' };
var FUENTES_EXTRA = {
  'sanciones-puntos': [{ nombre: 'la información de la DGT sobre cómo recuperar puntos', url: 'https://revista.dgt.es/es/tramites/2025/0403-Recuperar-puntos.shtml' }]
};
function fuentesHtml(bloque) {
  var esc = AprendizajeDetalle.esc;
  var fuentes = [RGC].concat(FUENTES_EXTRA[bloque.id] || []);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(bloque.revisado || '')) throw new Error('Falta `revisado` (AAAA-MM-DD) en el bloque ' + bloque.id);
  return '<p class="content-source">Revisado el <time datetime="' + bloque.revisado + '">' + fechaLarga(bloque.revisado) + '</time> con ' +
    fuentes.map(function (f) { return '<a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.nombre) + '</a>'; }).join(' y ') +
    '. Contenido educativo independiente de la DGT: consulta la norma vigente para cada caso.</p>';
}

function jsonLd(obj) {
  return '<script type="application/ld+json">' + JSON.stringify(obj) + '</script>';
}

function breadcrumbJsonLd(bloque) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: 'Temario', item: SITE_URL + '/aprendizaje.html' },
      { '@type': 'ListItem', position: 3, name: bloque.titulo, item: SITE_URL + '/aprendizaje/' + bloque.id + '.html' }
    ]
  });
}

function faqJsonLd(bloque) {
  if (!bloque.confusionesTipicas || !bloque.confusionesTipicas.length) return '';
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: bloque.confusionesTipicas.map(function (c) {
      return {
        '@type': 'Question',
        name: c.pregunta,
        acceptedAnswer: { '@type': 'Answer', text: c.respuesta }
      };
    })
  });
}

function otrosTemasHtml(bloque, todos) {
  var esc = AprendizajeDetalle.esc;
  var otros = todos.filter(function (b) { return b.disponible && b.id !== bloque.id; });
  if (!otros.length) return '';
  var tarjetas = otros.map(function (b) {
    return '<a href="' + esc(b.id) + '.html" class="bloque-card fi-' + esc(b.color) + '">' +
      '<div class="bloque-card-icon"><i class="fas ' + esc(b.icono) + '"></i></div>' +
      '<h3>' + esc(b.titulo) + '</h3>' +
      '<p>' + esc(b.resumenCorto) + '</p>' +
      '</a>';
  }).join('\n        ');
  return '' +
    '<div class="detalle-section otros-temas">\n' +
    '        <h2>Otros temas</h2>\n' +
    '        <div class="otros-temas-grid">\n        ' + tarjetas + '\n        </div>\n' +
    '      </div>';
}

function paginaHtml(bloque, todos) {
  var esc = AprendizajeDetalle.esc;
  var meta = metaPara(bloque);
  var url = SITE_URL + '/aprendizaje/' + bloque.id + '.html';
  var ogImage = SITE_URL + '/' + bloque.ilustracionHeader.src;
  var detalleHTML = AprendizajeDetalle.renderDetalleHTML(bloque, '../', 'Test de ' + meta.test + ': ' + bloque.quiz.length + ' preguntas con explicación');

  return '<!DOCTYPE html>\n' +
'<html lang="es">\n\n' +
'<head>\n' +
'  <meta charset="UTF-8">\n' +
'  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
'  <title>' + esc(meta.title) + '</title>\n' +
'  <meta name="description" content="' + esc(meta.description) + '">\n' +
'  <link rel="canonical" href="' + url + '">\n' +
'  <meta name="theme-color" content="#060B18">\n\n' +
'  <!-- Open Graph -->\n' +
'  <meta property="og:type" content="article">\n' +
'  <meta property="og:url" content="' + url + '">\n' +
'  <meta property="og:site_name" content="Bali AI">\n' +
'  <meta property="og:locale" content="es_ES">\n' +
'  <meta property="og:title" content="' + esc(meta.title) + '">\n' +
'  <meta property="og:description" content="' + esc(meta.description) + '">\n' +
'  <meta property="og:image" content="' + ogImage + '">\n\n' +
'  <!-- Twitter Card -->\n' +
'  <meta name="twitter:card" content="summary_large_image">\n' +
'  <meta name="twitter:title" content="' + esc(meta.title) + '">\n' +
'  <meta name="twitter:description" content="' + esc(meta.description) + '">\n' +
'  <meta name="twitter:image" content="' + ogImage + '">\n\n' +
'  <link rel="icon" type="image/png" sizes="48x48" href="../img/favicon-48.png">\n' +
'  <link rel="apple-touch-icon" href="../img/apple-touch-icon.png">\n' +
'  <link rel="stylesheet" href="../styles.css">\n' +
'\n' +
'  ' + breadcrumbJsonLd(bloque) + '\n' +
'  ' + faqJsonLd(bloque) + '\n' +
'</head>\n\n' +
'<body data-bloque-id="' + esc(bloque.id) + '">\n\n' +
'  <!-- NAVBAR -->\n' +
'  ' + navbarHtml('aprendizaje') + '\n\n' +
'  <section class="aprendizaje-detalle">\n' +
'    <div class="container">\n' +
'      <nav class="breadcrumb" aria-label="Ruta de navegación">\n' +
'        <a href="../index.html">Inicio</a><span>/</span>\n' +
'        <a href="../aprendizaje.html">Temario</a><span>/</span>\n' +
'        <span aria-current="page">' + esc(bloque.titulo) + '</span>\n' +
'      </nav>\n' +
'      <a class="btn-volver" href="../aprendizaje.html"><i class="fas fa-arrow-left"></i> Todos los bloques</a>\n' +
'      ' + fuentesHtml(bloque) + '\n' +
'      <div id="detalleContenido">\n' + detalleHTML + '\n      </div>\n\n' +
'      ' + otrosTemasHtml(bloque, todos) + '\n' +
'    </div>\n' +
'  </section>\n\n' +
'  <!-- CTA -->\n' +
'  ' + ctaHtml() + '\n\n' +
'  <!-- FOOTER -->\n' +
'  ' + footerHtml() + '\n\n' +
'  <!-- Widget flotante: aparece tras hacer scroll, fijo -->\n' +
'  <div class="widget-flotante" id="widgetFlotante">\n' +
'    <a href="' + Plantillas.playHref('temario-widget') + '" target="_blank" rel="noopener"' + Plantillas.iosAttrs(Plantillas.AVISO_IPHONE, 'Avísame cuando salga en iPhone') + '>\n' +
'      <i class="fab fa-google-play"></i> <span>¡No pierdas tu progreso! Sigue en la app</span>\n' +
'    </a>\n' +
'  </div>\n\n' +
'  <script src="../js/iconos.js"></script>\n' +
'  <script src="../js/nav.js"></script>\n' +
// Solo los datos de este tema: el archivo completo (data/aprendizaje.js) pesa más de 80 KB.
'  <script>window.APRENDIZAJE_BLOQUES = [' + JSON.stringify(bloque).replace(/</g, '\\u003c') + '];</script>\n' +
'  <script src="../js/aprendizaje-detalle.js"></script>\n' +
'  <script src="../js/aprendizaje.js"></script>\n' +
'  <script src="../js/aprendizaje-bloque.js"></script>\n' +
'  <script defer src="/_vercel/insights/script.js"></script>\n' +
'</body>\n\n' +
'</html>\n';
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  var disponibles = BLOQUES.filter(function (b) { return b.disponible; });
  disponibles.forEach(function (bloque) {
    var html = paginaHtml(bloque, BLOQUES);
    var destino = path.join(OUT_DIR, bloque.id + '.html');
    fs.writeFileSync(destino, html, 'utf8');
    console.log('Generado: aprendizaje/' + bloque.id + '.html');
  });
  console.log(disponibles.length + ' página(s) generada(s) en aprendizaje/');
}

main();
