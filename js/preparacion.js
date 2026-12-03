/* Veredicto «¿estoy preparado?»: el mismo modelo que CalculateReadinessUseCase y los textos de
   StatsCopy en la app. Lo usan js/calculadora.js en el navegador y build/generar-calculadora.js
   para la tabla de ejemplos. Si la app cambia el modelo o sus umbrales, se cambia aquí. */
(function (raiz) {
  'use strict';
  var PREGUNTAS = 30;       // ExamRules.QUESTION_COUNT
  var APROBADO = 27;        // ExamRules.PASS_SCORE: 30 preguntas, máximo 3 fallos
  var MIN_SIMULACROS = 3;   // sin 3 simulacros no se da porcentaje
  var VENTANA = 5;          // últimos simulacros que cuentan como «recientes»
  var OBJETIVO = 4;         // aprobados de esos 5 antes del examen
  var LISTO = 0.9;
  var CASI = 0.6;
  var VIDA_MEDIA_DIAS = 10; // un simulacro de hace 10 días pesa la mitad que uno de hoy
  var PRIOR_ACIERTO = 0.7;  // suavizado: como si sumaras 10 preguntas al 70 %
  var PRIOR_PREGUNTAS = 10;

  function combinatorio(n, k) {
    var r = 1;
    for (var i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return r;
  }

  /* Probabilidad de hacer como mucho 3 fallos en 30 preguntas con ese acierto por pregunta. */
  function probabilidadAprobar(acierto) {
    var cola = 0;
    for (var c = APROBADO; c <= PREGUNTAS; c++) cola += combinatorio(PREGUNTAS, c) * Math.pow(acierto, c) * Math.pow(1 - acierto, PREGUNTAS - c);
    return Math.min(1, Math.max(0, cola));
  }

  /* simulacros: [{ aciertos, total, dias }] del más antiguo al más reciente. */
  function calcular(simulacros) {
    var bien = PRIOR_ACIERTO * PRIOR_PREGUNTAS;
    var total = PRIOR_PREGUNTAS;
    simulacros.forEach(function (s) {
      var peso = Math.pow(0.5, Math.max(0, s.dias) / VIDA_MEDIA_DIAS);
      bien += peso * s.aciertos;
      total += peso * (s.total || PREGUNTAS);
    });
    var p = simulacros.length >= MIN_SIMULACROS ? probabilidadAprobar(bien / total) : null;
    var recientes = simulacros.slice(-VENTANA);
    var ultimo = recientes[recientes.length - 1];
    var nivel = p === null ? 'sin-datos'
      : p >= LISTO && ultimo && ultimo.aciertos >= APROBADO ? 'listo'
      : p >= CASI ? 'casi' : 'todavia';
    return {
      nivel: nivel,
      probabilidad: p,
      hechos: simulacros.length,
      faltan: Math.max(0, MIN_SIMULACROS - simulacros.length),
      recientes: recientes.length,
      aprobadosRecientes: recientes.filter(function (s) { return s.aciertos >= APROBADO; }).length
    };
  }

  /* Como percentOf de la app: nunca muestra 0 ni 100 si no es exacto. */
  function porcentaje(p) {
    var r = Math.round(p * 100);
    return p > 0.0001 && p < 0.9999 ? Math.min(99, Math.max(1, r)) : Math.min(100, Math.max(0, r));
  }
  function plural(n, palabra) { return n + ' ' + palabra + (n === 1 ? '' : 's'); }

  /* Textos de la tarjeta, copiados de readinessCopyOf y recentSummaryOf. */
  function textos(r) {
    var pct = r.probabilidad === null ? null : porcentaje(r.probabilidad);
    var t;
    if (r.nivel === 'sin-datos') {
      t = {
        estado: 'Sin datos suficientes', titulo: 'Aún no podemos decirlo',
        cuerpo: r.hechos === 0
          ? 'Necesitamos ' + plural(r.faltan, 'simulacro') + ' para calcular tus opciones reales de aprobar.'
          : 'Llevas ' + plural(r.hechos, 'simulacro') + '. Con ' + MIN_SIMULACROS + ' podemos estimar tus opciones de aprobar.',
        siguiente: 'Haz ' + plural(r.faltan, 'simulacro') + ' más para ver tu estimación.'
      };
    } else if (r.nivel === 'todavia') {
      t = { estado: 'Todavía no', titulo: 'Todavía no es seguro', cuerpo: 'Con tus simulacros, aprobarías aproximadamente ' + pct + ' de cada 100 exámenes.', siguiente: 'Repasa tus temas más flojos y haz otro simulacro.' };
    } else if (r.nivel === 'casi') {
      t = { estado: 'Casi listo', titulo: 'Vas muy bien encaminado', cuerpo: 'Con tus simulacros, aprobarías aproximadamente ' + pct + ' de cada 100 exámenes.', siguiente: 'Encadena simulacros con 3 fallos o menos para afianzarlo.' };
    } else {
      t = { estado: 'Listo', titulo: 'Estás para presentarte', cuerpo: 'Tus últimos simulacros apuntan a un aprobado: aprobarías aproximadamente ' + pct + ' de cada 100 exámenes.', siguiente: 'Mantén el ritmo hasta el día del examen: un repaso diario basta.' };
    }
    t.recientes = r.recientes === 0 ? 'Todavía no has hecho ningún simulacro.'
      : r.recientes === 1 ? (r.aprobadosRecientes === 1 ? 'Has hecho 1 simulacro y lo has aprobado.' : 'Has hecho 1 simulacro y no has llegado al aprobado.')
      : 'Has aprobado ' + r.aprobadosRecientes + ' de tus últimos ' + r.recientes + ' simulacros. Objetivo antes del examen: ' + OBJETIVO + ' de ' + VENTANA + '.';
    t.porcentaje = pct;
    return t;
  }

  var api = { calcular: calcular, textos: textos, porcentaje: porcentaje, probabilidadAprobar: probabilidadAprobar, PREGUNTAS: PREGUNTAS, APROBADO: APROBADO, MIN_SIMULACROS: MIN_SIMULACROS, VENTANA: VENTANA, OBJETIVO: OBJETIVO };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.BaliPreparacion = api;
})(this);
