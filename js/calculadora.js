/* Calculadora «¿Estoy preparado?» (estoy-preparado-teorico.html). El modelo está en
   js/preparacion.js. Rellena las filas con los simulacros hechos en esta web (clave
   baliSimulacros, que guarda js/simulacro.js). Todo se calcula en el navegador. */
(function () {
  'use strict';
  var form = document.getElementById('calc-form');
  var P = window.BaliPreparacion;
  if (!form || !P) return;
  var FILAS = P.VENTANA, DIA = 24 * 60 * 60 * 1000;
  var resultado = document.getElementById('calc-resultado');
  var error = document.getElementById('calc-error');

  // Prellenado con los simulacros guardados, el más reciente en la primera fila.
  try {
    var guardados = (JSON.parse(localStorage.getItem('baliSimulacros')) || []).slice(-FILAS).reverse();
    guardados.forEach(function (s, i) {
      form.elements['a' + i].value = s.aciertos;
      var dias = Math.max(0, Math.floor((Date.now() - s.fecha) / DIA));
      var select = form.elements['d' + i];
      for (var j = select.options.length - 1; j >= 0; j--) {
        if (Number(select.options[j].value) <= dias) { select.selectedIndex = j; break; }
      }
    });
    if (guardados.length) {
      document.getElementById('calc-guardados').textContent = 'Hemos rellenado ' + (guardados.length === 1 ? 'el simulacro que hiciste' : 'los ' + guardados.length + ' simulacros que hiciste') + ' en esta web. Puedes cambiar o añadir notas.';
    }
  } catch (e) { /* sin almacenamiento: se rellena a mano */ }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var filas = [];
    for (var i = 0; i < FILAS; i++) {
      var bruto = form.elements['a' + i].value.trim();
      if (bruto === '') continue;
      var aciertos = Number(bruto);
      if (!Number.isInteger(aciertos) || aciertos < 0 || aciertos > 30) {
        error.textContent = 'En la fila ' + (i + 1) + ', escribe un número de aciertos entre 0 y 30.';
        error.hidden = false;
        form.elements['a' + i].focus();
        return;
      }
      filas.push({ aciertos: aciertos, total: 30, dias: Number(form.elements['d' + i].value), fila: i });
    }
    error.hidden = true;
    // Del más antiguo al más reciente; a igualdad de día, la fila de arriba es la más reciente.
    filas.sort(function (a, b) { return b.dias - a.dias || b.fila - a.fila; });
    var r = P.calcular(filas);
    var t = P.textos(r);
    resultado.className = 'calc-resultado calc-' + r.nivel;
    document.getElementById('calc-estado').textContent = t.estado;
    document.getElementById('calc-titulo').textContent = t.titulo;
    var pct = document.getElementById('calc-pct');
    pct.hidden = t.porcentaje === null;
    pct.textContent = t.porcentaje === null ? '' : t.porcentaje + ' %';
    document.getElementById('calc-cuerpo').textContent = t.cuerpo;
    document.getElementById('calc-recientes').textContent = t.recientes;
    document.getElementById('calc-siguiente').textContent = t.siguiente;
    resultado.hidden = false;
    resultado.focus({ preventScroll: true });
    resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
