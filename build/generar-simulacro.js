// Genera simulacro-examen-teorico-dgt.html: un simulacro gratuito con el formato del examen del
// permiso B (30 preguntas, 30 minutos, máximo 3 fallos; ExamRules y ExamViewModel en la app).
// Las 30 preguntas por defecto van en el HTML para que se indexen; js/simulacro.js pone el
// cronómetro, corrige, guarda la nota para la calculadora y monta otro simulacro con el banco.
const fs = require('fs');
const path = require('path');
const sim = require('../data/simulacro');
const bloques = require('../data/aprendizaje');
const T = require('./plantillas');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const ruta = '/simulacro-examen-teorico-dgt.html';
const title = 'Simulacro examen teórico DGT gratis: 30 preguntas | Bali AI';
const description = 'Simulacro gratis del teórico del permiso B: 30 preguntas, 30 minutos y un máximo de 3 fallos. Corrección al momento, explicaciones y sin cuenta.';
const temas = bloques.filter(b => b.disponible);

const faq = [
  { q: '¿Cuántas preguntas tiene el examen teórico de la DGT?', a: 'El examen teórico del permiso B tiene 30 preguntas tipo test, dura 30 minutos y se aprueba con un máximo de 3 fallos. Este simulacro sigue ese formato. Confirma las condiciones vigentes en la web de la DGT.' },
  { q: '¿Las preguntas de este simulacro son oficiales?', a: 'No. Son preguntas educativas de Bali AI sobre los 12 temas del permiso B, cada una con su explicación. No copian el banco de preguntas de la DGT ni garantizan el resultado del examen.' },
  { q: '¿Qué pasa si se acaba el tiempo?', a: 'El simulacro se corrige solo con lo que hayas respondido. Las preguntas que dejes en blanco cuentan como fallo, así que no te quedes atascado en una: responde y sigue.' },
  { q: '¿Puedo hacer más de un simulacro?', a: 'Sí. Al terminar pulsa «Hacer otro simulacro» y te montamos uno nuevo con preguntas de los 12 temas. Tus notas se guardan en tu navegador para la calculadora «¿Estoy preparado?».' },
  { q: '¿Cuántos simulacros debo aprobar antes de presentarme?', a: 'En Bali AI el objetivo es aprobar al menos 4 de tus últimos 5 simulacros. A partir del tercero, la calculadora estima tu probabilidad de aprobar y te dice si estás listo, casi listo o si aún te falta práctica.' }
];

function pregunta(q, i) {
  return `<fieldset class="practice-question" id="question-${i}"><legend><span>Pregunta ${i + 1} de ${sim.preguntas} · ${esc(q.tema)}</span>${esc(q.pregunta)}</legend>` +
    q.opciones.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('') +
    `<details class="practice-explanation"><summary>Ver la explicación</summary><p><strong>Respuesta: ${esc(q.opciones[q.correcta])}.</strong> ${esc(q.explicacion)}</p><a class="text-link" href="aprendizaje/${q.topic}.html">Repasar este tema →</a></details></fieldset>`;
}

const migas = T.migas([['Inicio', '/'], ['Simulacro del examen teórico', ruta]]);
const iniciales = sim.porDefecto.map(i => sim.banco[i]);
const share = 'https://wa.me/?text=' + encodeURIComponent('Simulacro gratis del teórico DGT: 30 preguntas en 30 minutos. ¿Sacas apto? ' + require('../data/site').url + ruta);

const main = `<header class="cabecera-pagina"><div class="container cabecera-pagina-grid"><div>${migas.html}<p class="section-tag">Gratis y sin cuenta</p><h1>Simulacro del examen teórico DGT: <span class="marca">30 preguntas en 30&nbsp;minutos</span></h1><p class="practice-intro">El mismo formato que el examen del permiso B: 30 preguntas, 30 minutos y un máximo de 3 fallos. Al corregir verás si sales apto, la explicación de cada pregunta y qué temas repasar.</p></div><div class="cabecera-bali" aria-hidden="true"><p class="bocadillo">¿Apto a la primera?</p><img src="img/happy_bali.webp" alt=""></div></div></header>
<div class="practice-page"><div class="container practice-container">
<p class="practice-disclaimer">Simulacro educativo independiente con preguntas de Bali AI sobre los 12 temas del permiso B. No son preguntas oficiales de la DGT y tu nota no garantiza el resultado del examen.</p>
<div class="sim-barra" id="sim-barra" hidden><span class="sim-reloj" id="sim-reloj" role="timer" aria-label="Tiempo restante">30:00</span><span class="sim-progreso" id="sim-progreso">0 de 30 respondidas</span><span class="sim-estado" id="sim-estado">El tiempo empieza con tu primera respuesta</span></div>
<form id="sim-form" class="sim-form"><div id="sim-preguntas">${iniciales.map(pregunta).join('')}</div><button class="btn-hero-primary" type="submit">Corregir el simulacro</button></form>
<section id="sim-resultado" class="practice-result sim-resultado" aria-live="polite" tabindex="-1" hidden><h2 id="sim-veredicto">Tu resultado</h2><p id="sim-nota"></p><p id="sim-detalle"></p><ul class="sim-repasar" id="sim-repasar"></ul><div class="practice-result-botones"><a class="btn-hero-primary" href="${T.playHref('simulacro-resultado')}" target="_blank" rel="noopener"${T.iosAttrs(T.AVISO_IPHONE, 'Avísame cuando salga en iPhone')}>Más simulacros y repaso de fallos en Bali AI&nbsp;↗</a><button class="btn-hero-secondary" id="sim-otro" type="button">Hacer otro simulacro</button></div><p class="sim-enlaces"><a class="text-link" href="estoy-preparado-teorico.html">Calcular si estoy preparado →</a> <a class="text-link" id="sim-share" href="${esc(share)}" target="_blank" rel="noopener">Retar a un amigo por WhatsApp</a></p></section>
<noscript><p>Para el cronómetro y la corrección automática, activa JavaScript. Sin él puedes leer cada pregunta y su explicación.</p></noscript>
<section class="practice-next"><h2>Cómo es el examen teórico del permiso B</h2><p>Son 30 preguntas tipo test con una sola respuesta correcta. Tienes 30 minutos y apruebas con 27 aciertos o más: el cuarto fallo ya es un no apto. Por eso entrenar con simulacros completos importa más que hacer tests sueltos: aprendes a gestionar el tiempo y a no regalar fallos por leer deprisa.</p><ul class="sim-consejos"><li><strong>Lee la pregunta entera.</strong> Palabras como «siempre», «nunca» o «salvo» cambian la respuesta.</li><li><strong>Descarta primero.</strong> Si dudas entre dos opciones, quita la que contradice una norma general.</li><li><strong>No te atasques.</strong> Responde, sigue y vuelve al final: una pregunta en blanco también es un fallo.</li><li><strong>Repasa por temas.</strong> Tras cada simulacro, mira en qué temas fallas y vuelve a ellos.</li></ul></section>
<section class="practice-next"><h2>Temas que entran en el simulacro</h2><p>Cada simulacro mezcla preguntas de los 12 temas del temario gratuito. Si fallas en uno, repásalo con su esquema y su test.</p><ul class="sim-temas">${temas.map(b => `<li><a href="aprendizaje/${b.id}.html">${esc(b.titulo)}</a></li>`).join('')}</ul></section>
<section class="practice-next seo-faq practice-faq"><h2>Preguntas frecuentes sobre el simulacro</h2>${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}<p class="practice-faq-links"><a class="text-link" href="test-dgt-gratis.html">Empezar por el mini test de 10 preguntas →</a> <a class="text-link" href="estoy-preparado-teorico.html">Calcular si estoy preparado →</a></p></section>
</div></div>
<script id="sim-datos" type="application/json">${JSON.stringify({ banco: sim.banco, actual: sim.porDefecto }).replace(/</g, '\\u003c')}</script>`;

const html = T.paginaBase({
  ruta, title, description, activo: 'simulacro', bodyClass: 'con-barra-descarga',
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: require('../data/site').url + ruta, inLanguage: 'es-ES', isAccessibleForFree: true },
    migas.ld,
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ],
  main,
  scripts: ['js/simulacro.js'],
  barra: `<a class="mobile-download" href="${T.playHref('simulacro-barra-movil')}" target="_blank" rel="noopener"${T.iosAttrs('aprendizaje.html', 'Practica el temario gratis')}>${T.PLAY_ICON}Más simulacros en Bali AI</a>`
});
fs.writeFileSync(path.join(__dirname, '..', ruta.slice(1)), html);
console.log('Simulacro de ' + sim.preguntas + ' preguntas generado (banco de ' + sim.banco.length + ').');
