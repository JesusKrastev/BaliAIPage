// Iconos en SVG en línea en lugar de la hoja y la fuente de Font Awesome (unos 250 KB desde otro
// dominio). Los trazados están en data/iconos.js (build/extraer-iconos.js los regenera).
// enLinea(html) cambia cada <i class="fas fa-x ..."></i> del HTML publicado por su <svg>.
const fs = require('fs');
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

module.exports = { enLinea, svg };
