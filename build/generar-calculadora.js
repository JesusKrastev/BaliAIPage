// Genera estoy-preparado-teorico.html: la calculadora «¿Estoy preparado?» con el mismo modelo que
// el veredicto de la app (js/preparacion.js, copia de CalculateReadinessUseCase). La tabla de
// ejemplos se calcula aquí con ese mismo código, así que nunca se desalinea de la calculadora.
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const P = require('../js/preparacion');
const T = require('./plantillas');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const ruta = '/estoy-preparado-teorico.html';
const title = '¿Estoy preparado para el teórico? Calculadora gratis | Bali AI';
const description = 'Calcula tu probabilidad de aprobar el teórico DGT con las notas de tus últimos simulacros. Gratis, sin cuenta y con el mismo modelo que la app Bali AI.';

const CUANDO = [[0, 'Hoy'], [1, 'Ayer'], [2, 'Hace 2 días'], [3, 'Hace 3 días'], [5, 'Hace 4-6 días'], [7, 'Hace una semana'], [10, 'Hace 10 días'], [14, 'Hace dos semanas'], [21, 'Hace tres semanas'], [30, 'Hace un mes'], [60, 'Hace dos meses o más']];
const FILAS = P.VENTANA;
const filas = Array.from({ length: FILAS }, (_, i) => `<div class="calc-fila"><span class="calc-fila-num">${i + 1}</span><label>Aciertos de 30${i === 0 ? ' <small>(el más reciente)</small>' : ''}<input type="number" name="a${i}" min="0" max="30" step="1" inputmode="numeric" placeholder="Ej.: ${[28, 27, 29, 26, 27][i]}"></label><label>Cuándo<select name="d${i}">${CUANDO.map(([d, t]) => `<option value="${d}"${d === Math.min(i, 3) ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>`).join('');

// Ejemplos: tres o más simulacros hechos en los últimos días (del más antiguo al más reciente).
const ejemplos = [[[30, 29, 30], 'Casi perfecto'], [[28, 28, 28], 'Dos fallos en cada uno'], [[27, 28, 27], 'Aprobando por los pelos'], [[30, 30, 30, 26], 'Tres perfectos y un suspenso'], [[25, 26, 27], 'Rozando el aprobado'], [[20, 21, 19], 'Lejos del aprobado']];
// El texto de debajo de la tabla comenta la tercera fila: si el modelo cambia, hay que revisarlo.
if (P.calcular([27, 28, 27].map((a, i) => ({ aciertos: a, total: 30, dias: 2 - i }))).nivel !== 'todavia') throw new Error('Revisa el comentario de la tabla de ejemplos');
const filasEjemplo = ejemplos.map(([notas, nombre]) => {
  const r = P.calcular(notas.map((a, i) => ({ aciertos: a, total: 30, dias: notas.length - 1 - i })));
  const t = P.textos(r);
  return `<tr><th scope="row">${nombre}</th><td>${notas.join(' · ')}</td><td>${t.porcentaje} %</td><td><span class="calc-chip calc-${r.nivel}">${t.estado}</span></td></tr>`;
}).join('');

const faq = [
  { q: '¿Cómo sé si estoy preparado para el examen teórico?', a: 'Fíjate en tus últimos simulacros completos, no en tests sueltos. Si apruebas con margen varios seguidos, con 3 fallos o menos, vas bien. Esta calculadora lo convierte en una probabilidad: con 3 simulacros o más te dice si estás listo, casi listo o si aún te falta práctica.' },
  { q: '¿Cuántos simulacros tengo que aprobar antes de presentarme?', a: 'En Bali AI el objetivo es aprobar al menos 4 de tus últimos 5 simulacros. Además, el veredicto «listo» pide una probabilidad estimada de aprobar del 90 % o más y que el último simulacro esté aprobado.' },
  { q: '¿Por qué hacen falta al menos 3 simulacros?', a: 'Con uno o dos simulacros, una buena racha o un mal día pesan demasiado. Decirle a alguien que está listo y que suspenda es peor que pedirle uno o dos simulacros más.' },
  { q: '¿Por qué pesan más los simulacros recientes?', a: 'Porque reflejan cómo vas ahora. Un simulacro de hace 10 días cuenta la mitad que uno de hoy, y uno de hace 20 días, una cuarta parte. Así, si estás mejorando, la estimación lo refleja.' },
  { q: '¿La calculadora garantiza que voy a aprobar?', a: 'No. Es una estimación a partir de tus simulacros, no una garantía. El día del examen influyen los nervios, las preguntas que te toquen y cómo leas cada enunciado.' }
];

const migas = T.migas([['Inicio', '/'], ['¿Estoy preparado para el teórico?', ruta]]);
const main = `<header class="cabecera-pagina"><div class="container cabecera-pagina-grid"><div>${migas.html}<p class="section-tag">Calculadora gratuita</p><h1>¿Estoy preparado para el teórico? <span class="marca">Calcula tu probabilidad de aprobar</span></h1><p class="practice-intro">Escribe los aciertos de tus últimos simulacros de 30 preguntas. La calculadora usa el mismo modelo que el veredicto de la app Bali AI y te dice si estás listo, casi listo o si aún te falta práctica.</p></div><div class="cabecera-bali" aria-hidden="true"><p class="bocadillo">¿Lo tienes ya?</p><img src="img/happy_bali.webp" alt=""></div></div></header>
<div class="practice-page"><div class="container practice-container">
<p class="practice-disclaimer">Es una estimación a partir de tus simulacros, no una garantía de aprobado. No guardamos nada: el cálculo se hace en tu navegador.</p>
<form id="calc-form" class="calc" novalidate><h2>Tus últimos simulacros</h2><p class="calc-ayuda" id="calc-guardados">Rellena al menos 3. ¿Aún no tienes notas? <a class="text-link" href="simulacro-examen-teorico-dgt.html">Haz el simulacro gratis</a> y vuelve: lo rellenamos por ti.</p>${filas}<p class="calc-error" id="calc-error" role="alert" hidden></p><button class="btn-hero-primary" type="submit">Calcular mi probabilidad</button></form>
<section id="calc-resultado" class="calc-resultado" aria-live="polite" tabindex="-1" hidden><p class="calc-estado" id="calc-estado"></p><h2 id="calc-titulo"></h2><p class="calc-pct" id="calc-pct" hidden></p><p id="calc-cuerpo"></p><p id="calc-recientes"></p><p class="calc-siguiente" id="calc-siguiente"></p><div class="practice-result-botones"><a class="btn-hero-primary" href="${T.playHref('calculadora-resultado')}" target="_blank" rel="noopener"${T.iosAttrs(T.AVISO_IPHONE, 'Avísame cuando salga en iPhone')}>Sigue tu progreso en Bali AI&nbsp;↗</a><a class="btn-hero-secondary" href="simulacro-examen-teorico-dgt.html">Hacer otro simulacro</a></div></section>
<noscript><p>La calculadora necesita JavaScript. Abajo tienes ejemplos ya calculados.</p></noscript>
<section class="practice-next"><h2>Cómo se calcula tu probabilidad de aprobar</h2><ol class="calc-pasos"><li><strong>Tu acierto por pregunta.</strong> Se suman tus aciertos de todos los simulacros, dando más peso a los recientes: uno de hace 10 días cuenta la mitad que uno de hoy.</li><li><strong>Un poco de prudencia.</strong> Al cálculo se le suman 10 preguntas imaginarias al 70 % de acierto, para que un único simulacro brillante no haga parecer listo a quien empieza.</li><li><strong>La cuenta del examen.</strong> Con ese acierto, se calcula la probabilidad de cometer 3 fallos o menos en 30 preguntas, que es lo que pide el examen para aprobar.</li><li><strong>El veredicto.</strong> Desde el 90 % y con el último simulacro aprobado, estás listo. Desde el 60 %, casi listo. Por debajo, todavía no. Con menos de 3 simulacros no se da porcentaje.</li></ol><p>Es el mismo cálculo que hace la app Bali AI con tus simulacros, que además los guarda por ti y te dice qué temas repasar.</p></section>
<section class="practice-next"><h2>Ejemplos: ¿cuántos fallos son demasiados?</h2><p>Simulacros hechos en días seguidos, del más antiguo al más reciente.</p><div class="comparativa-scroll"><table class="comparativa-tabla calc-tabla"><thead><tr><th scope="col">Caso</th><th scope="col">Aciertos de 30</th><th scope="col">Probabilidad</th><th scope="col">Veredicto</th></tr></thead><tbody>${filasEjemplo}</tbody></table></div><p>Fíjate en la tercera fila: los tres simulacros están aprobados, pero por los pelos, y eso todavía no basta. Para llegar tranquilo al examen, apunta a 1 o 2 fallos por simulacro.</p></section>
<section class="practice-next seo-faq practice-faq"><h2>Preguntas frecuentes</h2>${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}<p class="practice-faq-links"><a class="text-link" href="simulacro-examen-teorico-dgt.html">Hacer un simulacro de 30 preguntas →</a> <a class="text-link" href="aprendizaje.html">Repasar el temario →</a></p></section>
</div></div>`;

const html = T.paginaBase({
  ruta, title, description, activo: '', bodyClass: 'con-barra-descarga',
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Calculadora ¿Estoy preparado para el teórico?', url: site.url + ruta, description, applicationCategory: 'EducationalApplication', operatingSystem: 'Cualquiera (navegador)', inLanguage: 'es-ES', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@id': site.url + '/#organization' } },
    migas.ld,
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ],
  main,
  scripts: ['js/preparacion.js', 'js/calculadora.js'],
  barra: `<a class="mobile-download" href="${T.playHref('calculadora-barra-movil')}" target="_blank" rel="noopener"${T.iosAttrs('simulacro-examen-teorico-dgt.html', 'Haz el simulacro gratis')}>${T.PLAY_ICON}Sigue tu progreso en Bali AI</a>`
});
fs.writeFileSync(path.join(__dirname, '..', ruta.slice(1)), html);
console.log('Calculadora «¿Estoy preparado?» generada.');
