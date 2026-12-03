// Genera autoescuelas.html: la página para autoescuelas. Solo describe lo que la app ya hace
// (las funciones de la portada) y los recursos gratuitos de esta web; las condiciones se hablan
// por correo. Incluye un enlace listo para copiar: cada autoescuela que lo pega en su web es un
// enlace al temario.
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const T = require('./plantillas');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const ruta = '/autoescuelas.html';
const title = 'App para autoescuelas: práctica del teórico DGT | Bali AI';
const description = 'Ofrece a tus alumnos práctica del teórico entre clases: tests con explicación, simulacros de 30 preguntas y repaso de fallos con IA. Y temario web gratis.';

const app = [
  ['Tests con explicación', 'Cada respuesta explica el porqué, para que el alumno no memorice sin entender.'],
  ['Simulacros de 30 preguntas', 'Con cronómetro de 30 minutos y el mismo criterio de aprobado: como mucho 3 fallos.'],
  ['Repaso de fallos con IA', 'Bali da más peso a las preguntas que cada alumno falla, para que vuelva sobre ellas.'],
  ['Tutor con IA para dudas', 'El chat responde dudas sobre señales y normas cuando el alumno está estudiando en casa.'],
  ['¿Estoy preparado?', 'A partir de 3 simulacros, la app estima la probabilidad de aprobar del alumno.'],
  ['Rachas y recompensas', 'Rachas, niveles y monedas para que estudiar un rato cada día se convierta en costumbre.']
];
const gratis = [
  ['aprendizaje.html', 'Temario del permiso B', '12 temas con esquemas, trucos y un test en cada uno. Sirve para proyectar en clase.'],
  ['simulacro-examen-teorico-dgt.html', 'Simulacro de 30 preguntas', 'Con cronómetro y corrección al momento, desde el navegador.'],
  ['test-dgt-gratis.html', 'Mini test DGT', '10 preguntas para la primera toma de contacto.'],
  ['estoy-preparado-teorico.html', 'Calculadora «¿Estoy preparado?»', 'El alumno mete sus notas y ve si está listo para presentarse.']
];
const mensaje = 'Para practicar el teórico entre clases, sin crear cuenta: temario con test en cada tema ' + site.url + '/aprendizaje.html y simulacro de 30 preguntas ' + site.url + '/simulacro-examen-teorico-dgt.html';
const enlace = `<a href="${site.url}/aprendizaje.html">Temario del teórico DGT con test gratis</a>`;

const faq = [
  { q: '¿Cuánto cuesta Bali AI para una autoescuela?', a: 'Depende de cómo quieras ofrecérselo a tus alumnos, así que lo hablamos por correo. Para el alumno, la app es de descarga gratuita con compras dentro de la aplicación.' },
  { q: '¿Sustituye Bali AI a las clases de la autoescuela?', a: 'No. Es práctica entre clases: tests, simulacros y repaso de fallos en el móvil del alumno. Las clases, el seguimiento y la preparación del práctico siguen siendo cosa de la autoescuela.' },
  { q: '¿Funciona en iPhone?', a: 'Todavía no. La app está en Android, en Google Play, y la versión para iPhone llegará muy pronto. Mientras tanto, el temario, el mini test y el simulacro de esta web funcionan en cualquier navegador.' },
  { q: '¿Puedo usar el temario web en mis clases?', a: 'Sí. Es gratis y no pide cuenta: puedes proyectarlo en clase o enviar los enlaces a tus alumnos.' },
  { q: '¿Bali AI es una aplicación oficial de la DGT?', a: 'No. Bali AI es una aplicación independiente y no está afiliada a la DGT. Las preguntas son educativas y no copian el banco oficial.' }
];

const migas = T.migas([['Inicio', '/'], ['Autoescuelas', ruta]]);
const main = `<header class="cabecera-pagina"><div class="container cabecera-pagina-grid"><div>${migas.html}<p class="section-tag">Para autoescuelas</p><h1>Bali AI para autoescuelas: <span class="marca">práctica del teórico entre clases</span></h1><p class="cabecera-pagina-sub">Tus alumnos practican en el móvil con tests, simulacros y repaso de sus fallos. Tú te centras en las clases. Escríbeme y vemos cómo encajarlo en tu autoescuela.</p><div class="escuela-botones"><a class="btn-hero-primary" href="${esc(T.MAILTO_AUTOESCUELA)}">Escríbeme sobre tu autoescuela</a><a class="btn-hero-secondary" href="${T.playHref('autoescuelas')}" target="_blank" rel="noopener"${T.iosAttrs('aprendizaje.html', 'Ver el temario gratis')}>Ver la app en Google Play&nbsp;↗</a></div></div><div class="cabecera-bali" aria-hidden="true"><p class="bocadillo">¡Yo repaso con ellos!</p><img src="img/happy_bali.webp" alt=""></div></div></header>
<div class="practice-page"><div class="container practice-container escuela">
<section><h2>Qué tienen tus alumnos en la app</h2><ul class="escuela-lista">${app.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></section>
<section class="practice-next"><h2>Gratis desde hoy, sin acuerdos ni cuentas</h2><p>Mientras lo hablamos, tus alumnos ya pueden usar esto desde cualquier móvil u ordenador:</p><ul class="escuela-lista escuela-gratis">${gratis.map(([h, t, d]) => `<li><h3><a href="${h}">${t}</a></h3><p>${d}</p></li>`).join('')}</ul><h3 class="escuela-sub">Mensaje listo para tus alumnos</h3><blockquote class="escuela-mensaje">${esc(mensaje)}</blockquote><a class="btn-hero-secondary" href="${esc('https://wa.me/?text=' + encodeURIComponent(mensaje))}" target="_blank" rel="noopener">Enviarlo por WhatsApp</a></section>
<section class="practice-next"><h2>¿Tu autoescuela tiene web? Enlaza el temario</h2><p>Si quieres darles a tus alumnos un sitio donde repasar, copia este enlace en tu web o en tu blog. Es gratis y no tienes que avisarme.</p><pre class="escuela-codigo"><code>${esc(enlace)}</code></pre></section>
<section class="practice-next"><h2>Cómo empezamos</h2><ol class="calc-pasos"><li><strong>Escríbeme</strong> a <a class="text-link" href="${esc(T.MAILTO_AUTOESCUELA)}">appbaliai@gmail.com</a> con el nombre de tu autoescuela, tu ciudad y cuántos alumnos tienes al año.</li><li><strong>Hablamos</strong> de cómo trabajas y de cómo encaja Bali AI con tus clases.</li><li><strong>Tus alumnos practican</strong> entre clases y llegan al examen con más simulacros hechos.</li></ol><p>Bali AI es un proyecto independiente: te responde directamente quien desarrolla la app.</p></section>
<section class="practice-next seo-faq practice-faq"><h2>Preguntas frecuentes de autoescuelas</h2>${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>
</div></div>`;

const html = T.paginaBase({
  ruta, title, description, activo: 'autoescuelas',
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: site.url + ruta, inLanguage: 'es-ES', about: { '@id': site.url + '/#app' } },
    migas.ld,
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ],
  main
});
fs.writeFileSync(path.join(__dirname, '..', ruta.slice(1)), html);
console.log('Página de autoescuelas generada.');
