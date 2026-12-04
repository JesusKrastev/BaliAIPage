/* Simulacro de 30 preguntas (simulacro-examen-teorico-dgt.html): cronómetro de 30 minutos que
   empieza con la primera respuesta, corrección con el criterio del examen (máximo 3 fallos; las
   preguntas en blanco cuentan como fallo), nota guardada en el navegador para la calculadora
   (clave baliSimulacros) y un simulacro nuevo con el banco embebido. Nada sale del navegador. */
(function () {
  'use strict';
  var form = document.getElementById('sim-form');
  var datosEl = document.getElementById('sim-datos');
  if (!form || !datosEl) return;
  var datos = JSON.parse(datosEl.textContent);
  var banco = datos.banco;
  var actual = datos.actual;
  var TOTAL = 30, FALLOS_MAX = 3, SEGUNDOS = 30 * 60, CLAVE = 'baliSimulacros';
  var contenedor = document.getElementById('sim-preguntas');
  var barra = document.getElementById('sim-barra');
  var reloj = document.getElementById('sim-reloj');
  var progreso = document.getElementById('sim-progreso');
  var estado = document.getElementById('sim-estado');
  var resultado = document.getElementById('sim-resultado');
  var restantes = SEGUNDOS, intervalo = null, corregido = false;

  form.classList.add('con-js');
  barra.hidden = false;

  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function respondidas() { return form.querySelectorAll('input[type="radio"]:checked').length; }
  function pintarBarra() {
    reloj.textContent = mmss(restantes);
    reloj.classList.toggle('sim-reloj-poco', restantes <= 300);
    progreso.textContent = respondidas() + ' de ' + TOTAL + ' respondidas';
  }

  function empezar() {
    if (intervalo || corregido) return;
    estado.textContent = 'En marcha';
    intervalo = setInterval(function () {
      restantes--;
      pintarBarra();
      if (restantes <= 0) { estado.textContent = 'Se acabó el tiempo'; corregir(true); }
    }, 1000);
  }
  form.addEventListener('change', function () { empezar(); pintarBarra(); });

  function guardar(aciertos) {
    try {
      var lista = JSON.parse(localStorage.getItem(CLAVE)) || [];
      lista.push({ fecha: Date.now(), aciertos: aciertos, total: TOTAL });
      localStorage.setItem(CLAVE, JSON.stringify(lista.slice(-10)));
    } catch (e) { /* navegador sin almacenamiento: la nota solo se muestra */ }
  }

  function corregir(porTiempo) {
    if (corregido) return;
    corregido = true;
    clearInterval(intervalo);
    intervalo = null;
    var aciertos = 0, fallosPorTema = {};
    actual.forEach(function (indice, i) {
      var q = banco[indice];
      var elegida = form.querySelector('input[name="q' + i + '"]:checked');
      var bien = !!elegida && Number(elegida.value) === q.correcta;
      if (bien) aciertos++;
      else fallosPorTema[q.topic] = { tema: q.tema, n: ((fallosPorTema[q.topic] || {}).n || 0) + 1 };
      var campo = document.getElementById('question-' + i);
      campo.classList.toggle('is-correct', bien);
      campo.classList.toggle('is-wrong', !bien);
      campo.querySelectorAll('input').forEach(function (input) { input.disabled = true; });
      var fb = document.createElement('p');
      fb.className = 'answer-feedback';
      fb.textContent = bien ? 'Respuesta correcta' : elegida ? 'Respuesta incorrecta. Revisa la explicación.' : 'Sin responder: cuenta como fallo.';
      campo.appendChild(fb);
      if (!bien) campo.querySelector('details').open = true;
    });
    form.classList.add('corregido');
    var fallos = TOTAL - aciertos;
    var apto = fallos <= FALLOS_MAX;
    var usado = SEGUNDOS - restantes;
    document.getElementById('sim-veredicto').textContent = apto ? '¡Apto!' : 'No apto';
    resultado.classList.toggle('sim-no-apto', !apto);
    document.getElementById('sim-nota').textContent = aciertos + ' aciertos y ' + fallos + (fallos === 1 ? ' fallo' : ' fallos') + ' de ' + TOTAL + '. Para aprobar, como mucho ' + FALLOS_MAX + ' fallos.';
    document.getElementById('sim-detalle').textContent = (porTiempo ? 'Se acabó el tiempo. ' : 'Tiempo usado: ' + mmss(usado) + ' de 30:00. ') +
      (apto ? 'Para saber si estás listo de verdad, encadena varios simulacros aprobados.' : 'Repasa los temas donde has fallado y vuelve a intentarlo.');
    var lista = document.getElementById('sim-repasar');
    lista.innerHTML = '';
    Object.keys(fallosPorTema).sort(function (a, b) { return fallosPorTema[b].n - fallosPorTema[a].n; }).slice(0, 4).forEach(function (id) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = 'aprendizaje/' + id + '.html';
      a.textContent = 'Repasar ' + fallosPorTema[id].tema + ' (' + fallosPorTema[id].n + (fallosPorTema[id].n === 1 ? ' fallo)' : ' fallos)');
      li.appendChild(a);
      lista.appendChild(li);
    });
    var share = document.getElementById('sim-share');
    if (share) share.href = 'https://wa.me/?text=' + encodeURIComponent('He sacado ' + aciertos + '/30 en el simulacro del teórico DGT de Bali (' + (apto ? 'apto' : 'no apto') + '). ¿Te atreves? ' + location.origin + location.pathname);
    guardar(aciertos);
    estado.textContent = apto ? 'Apto' : 'No apto';
    resultado.hidden = false;
    resultado.focus({ preventScroll: true });
    resultado.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var faltan = TOTAL - respondidas();
    if (faltan > 0 && !confirm('Te quedan ' + faltan + ' preguntas sin responder y contarán como fallo. ¿Corregir ya?')) return;
    corregir(false);
  });

  // ---------- Otro simulacro: 2 preguntas de cada tema y una tercera de 6 temas al azar ----------
  function barajar(lista) {
    for (var i = lista.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = lista[i]; lista[i] = lista[j]; lista[j] = t; }
    return lista;
  }
  function nuevoSimulacro() {
    var porTema = {};
    banco.forEach(function (q, i) { (porTema[q.topic] = porTema[q.topic] || []).push(i); });
    var temas = barajar(Object.keys(porTema));
    var elegidas = [];
    temas.forEach(function (t, n) { elegidas = elegidas.concat(barajar(porTema[t].slice()).slice(0, n < TOTAL - 2 * temas.length ? 3 : 2)); });
    return barajar(elegidas).slice(0, TOTAL);
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function pintar() {
    contenedor.innerHTML = actual.map(function (indice, i) {
      var q = banco[indice];
      return '<fieldset class="practice-question" id="question-' + i + '"><legend><span>Pregunta ' + (i + 1) + ' de ' + TOTAL + ' · ' + esc(q.tema) + '</span>' + esc(q.pregunta) + '</legend>' +
        q.opciones.map(function (o, j) { return '<label><input type="radio" name="q' + i + '" value="' + j + '"><span>' + esc(o) + '</span></label>'; }).join('') +
        '<details class="practice-explanation"><summary>Ver la explicación</summary><p><strong>Respuesta: ' + esc(q.opciones[q.correcta]) + '.</strong> ' + esc(q.explicacion) + '</p><a class="text-link" href="aprendizaje/' + q.topic + '.html">Repasar este tema →</a></details></fieldset>';
    }).join('');
  }
  document.getElementById('sim-otro').addEventListener('click', function () {
    actual = nuevoSimulacro();
    pintar();
    corregido = false;
    restantes = SEGUNDOS;
    form.classList.remove('corregido');
    resultado.hidden = true;
    estado.textContent = 'El tiempo empieza con tu primera respuesta';
    pintarBarra();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  pintarBarra();
})();
