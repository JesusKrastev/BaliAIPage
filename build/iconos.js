// Iconos en SVG en línea en lugar de la hoja y la fuente de Font Awesome (unos 250 KB desde otro
// dominio). Los trazados están en data/iconos.js (build/extraer-iconos.js los regenera).
//  - enLinea(html): cambia cada <i class="fas fa-x ..."></i> del HTML publicado por su <svg>.
//  - escribirRuntime(): genera js/iconos.js, que hace lo mismo con los iconos que los scripts
//    del temario pintan en el navegador (solo los que aparecen en esos scripts y en data/aprendizaje.js).
const fs = require('fs');
const path = require('path');
const ICONOS = require('../data/iconos');
const ATRIBUCION = 'Iconos: Font Awesome Free 6.5.0, CC BY 4.0, https://fontawesome.com/license/free';
const ETIQUETA = /<i class="(?:fas|fab|far|fa-solid|fa-brands|fa-regular) (fa-[a-z0-9-]+)((?: [a-z0-9-]+)*)"(?: aria-hidden="true")?><\/i>/g;

function svg(nombre, extra) {
  const icono = ICONOS[nombre];
  if (!icono) throw new Error('Icono sin trazado en data/iconos.js: ' + nombre + ' (ejecuta build/extraer-iconos.js)');
  const [w, h, d] = icono;
  return '<svg class="icono ' + nombre + (extra || '') + '" width="' + +(w / h).toFixed(3) + 'em" height="1em" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
}

function enLinea(html, archivo) {
  let usados = 0;
  const salida = html.replace(ETIQUETA, (_, nombre, extra) => { usados++; return svg(nombre, extra); });
  const resto = salida.match(/<i class="[^"]*\bfa-[^"]*"[^>]*>/);
  if (resto) throw new Error((archivo || 'HTML') + ': icono con un formato que no se convierte: ' + resto[0]);
  const sinHoja = salida.replace(/\s*<link[^>]+font-awesome[^>]*>/g, '');
  return usados ? sinHoja.replace('</head>', '<!-- ' + ATRIBUCION + ' -->\n</head>') : sinHoja;
}

function escribirRuntime() {
  const root = path.join(__dirname, '..');
  const nombres = new Set();
  for (const f of ['js/aprendizaje-detalle.js', 'js/aprendizaje.js']) for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/\bfa-[a-z0-9]+(?:-[a-z0-9]+)*/g)) nombres.add(m[0]);
  for (const b of require('../data/aprendizaje')) nombres.add(b.icono);
  const mapa = {};
  for (const n of [...nombres].sort()) if (ICONOS[n]) mapa[n] = ICONOS[n];
  const js = '/* Generado por build/iconos.js: no editar a mano.\n   ' + ATRIBUCION + '. Copyright 2023 Fonticons, Inc.\n' +
    '   Cambia los <i class="fas fa-x"> que pintan los scripts del temario por el SVG en línea. */\n' +
    '(function () {\n  \'use strict\';\n  var I = ' + JSON.stringify(mapa) + ';\n' +
    '  function cambiar(el) {\n' +
    '    var nombre = null, extra = [];\n' +
    '    el.classList.forEach(function (c) { if (I[c] && !nombre) nombre = c; else if (!/^fa[srb]?$|^fa-(solid|brands|regular)$/.test(c)) extra.push(c); });\n' +
    '    if (!nombre) return;\n' +
    '    var d = I[nombre];\n' +
    '    var s = document.createElementNS(\'http://www.w3.org/2000/svg\', \'svg\');\n' +
    '    s.setAttribute(\'class\', [\'icono\', nombre].concat(extra).join(\' \'));\n' +
    '    s.setAttribute(\'width\', +(d[0] / d[1]).toFixed(3) + \'em\'); s.setAttribute(\'height\', \'1em\');\n' +
    '    s.setAttribute(\'viewBox\', \'0 0 \' + d[0] + \' \' + d[1]); s.setAttribute(\'aria-hidden\', \'true\'); s.setAttribute(\'focusable\', \'false\');\n' +
    '    var p = document.createElementNS(\'http://www.w3.org/2000/svg\', \'path\'); p.setAttribute(\'d\', d[2]); s.appendChild(p);\n' +
    '    el.parentNode.replaceChild(s, el);\n' +
    '  }\n' +
    '  function revisar(raiz) { if (raiz.nodeType !== 1) return; if (raiz.tagName === \'I\') cambiar(raiz); else Array.prototype.forEach.call(raiz.querySelectorAll(\'i[class*="fa-"]\'), cambiar); }\n' +
    '  new MutationObserver(function (cambios) { cambios.forEach(function (c) { Array.prototype.forEach.call(c.addedNodes, revisar); }); }).observe(document.documentElement, { childList: true, subtree: true });\n' +
    '})();\n';
  fs.writeFileSync(path.join(root, 'js/iconos.js'), js);
  return Object.keys(mapa).length;
}

module.exports = { enLinea, escribirRuntime, svg };
