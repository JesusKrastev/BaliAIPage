// Genera las páginas sobre el examen: examen-teorico-dgt.html (cómo es) y
// suspender-examen-teorico.html (qué pasa si suspendes). No son temario: explican el examen.
// Las cifras del examen (30 preguntas, 30 minutos, 3 fallos) son las de ExamRules en la app. Las
// convocatorias por tasa, los dos años de vigencia, los tres meses antes de la edad mínima y los
// 15 días de la consulta de notas salen de las dos páginas de la DGT enlazadas en FUENTES. Si
// cambias un dato, contrástalo allí y cambia `site.reviewed` (o `site.lastmod`) en data/site.js.
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const T = require('./plantillas');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const root = path.join(__dirname, '..');

const DGT_EXAMEN = 'https://www.dgt.es/nuestros-servicios/permisos-de-conducir/obtener-un-nuevo-permiso-de-conducir/requisitos-preparacion-y-presentacion-a-examen/';
const DGT_NOTAS = 'https://sede.dgt.gob.es/es/servicios-sede/Consulta-notas/index.html';
const fecha = ruta => (site.lastmod || {})[ruta] || site.reviewed;
const fuente = ruta => `<p class="senal-fuente">Fuentes: <a href="${DGT_EXAMEN}" target="_blank" rel="noopener">DGT, requisitos, preparación y presentación a examen</a> y <a href="${DGT_NOTAS}" target="_blank" rel="noopener">sede electrónica de la DGT, consulta de notas</a>. Revisado el <time datetime="${fecha(ruta)}">${fecha(ruta).split('-').reverse().join('/')}</time>. Bali AI no está afiliada a la DGT: las condiciones pueden cambiar, así que confirma siempre las vigentes en la DGT o en tu autoescuela.</p>`;
const faqHtml = faq => `<section class="practice-next seo-faq practice-faq"><h2>Preguntas frecuentes</h2>${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`;
const tabla = (cabecera, filas) => `<div class="comparativa-scroll"><table class="comparativa-tabla"><thead><tr>${cabecera.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div>`;

function pagina(o) {
  const migas = T.migas([['Inicio', '/'], [o.miga, o.ruta]]);
  const main = `<header class="cabecera-pagina"><div class="container cabecera-pagina-grid"><div>${migas.html}<p class="section-tag">${o.tag}</p><h1>${o.h1}</h1><p class="cabecera-pagina-sub">${o.sub}</p></div><div class="cabecera-bali" aria-hidden="true"><p class="bocadillo">${o.bocadillo}</p><img src="img/happy_bali.webp" alt=""></div></div></header>
<div class="practice-page"><div class="container practice-container senal-pagina">
${o.cuerpo}
${faqHtml(o.faq)}
${fuente(o.ruta)}
</div></div>`;
  fs.writeFileSync(path.join(root, o.ruta.slice(1)), T.paginaBase({
    ruta: o.ruta, title: o.title, description: o.description, ogType: 'article', activo: 'examen', bodyClass: 'con-barra-descarga',
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'Article', headline: o.headline, description: o.description, image: site.url + '/img/og-bali.jpg', inLanguage: 'es-ES', dateModified: fecha(o.ruta), mainEntityOfPage: site.url + o.ruta, author: { '@id': site.url + '/#organization' }, publisher: { '@id': site.url + '/#organization' }, isPartOf: { '@id': site.url + '/#website' } },
      migas.ld,
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: o.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ],
    main,
    barra: `<a class="mobile-download" href="${T.playHref(o.campana + '-barra-movil')}" target="_blank" rel="noopener"${T.iosAttrs(T.APP_STORE, T.TEXTO_APP_STORE)}>${T.PLAY_ICON}Prepara el teórico con Bali AI</a>`
  }));
}
const boton = (campana, texto) => `<a class="btn-hero-primary" href="${T.playHref(campana)}" target="_blank" rel="noopener"${T.iosAttrs(T.APP_STORE, 'Ver Bali AI en App Store&nbsp;↗')}>${texto}&nbsp;↗</a>`;

// ---------- Cómo es el examen ----------
pagina({
  ruta: '/examen-teorico-dgt.html', miga: 'Examen teórico', campana: 'examen',
  title: 'Examen teórico DGT: preguntas, fallos y tiempo | Bali AI',
  description: 'El examen teórico del permiso B tiene 30 preguntas, dura 30 minutos y se aprueba con 3 fallos como máximo. Convocatorias, edad, nota y cómo prepararlo.',
  headline: 'Examen teórico de la DGT del permiso B: preguntas, fallos y tiempo',
  tag: 'Permiso B',
  h1: 'Examen teórico de la DGT: <span class="marca">preguntas, fallos y tiempo</span>',
  sub: 'El teórico del permiso B tiene 30 preguntas tipo test, dura 30 minutos y se aprueba con un máximo de 3 fallos. Aquí tienes cómo funciona, de principio a fin.',
  bocadillo: '30 preguntas, 3 fallos.',
  cuerpo: `<section><h2>El examen, en cifras</h2>${tabla(['Dato', 'Permiso B'], [
    ['Preguntas', '30, tipo test'],
    ['Respuestas por pregunta', 'Tres opciones y solo una correcta'],
    ['Tiempo', '30 minutos'],
    ['Fallos permitidos', '3 como máximo: necesitas 27 aciertos'],
    ['Convocatorias por tasa', 'Dos'],
    ['Validez del aprobado', 'Dos años']
  ])}</section>
<section><h2>Cuántos fallos se permiten</h2><p>Puedes fallar 3 preguntas de 30. Con 4 fallos, suspendes. Una pregunta en blanco no suma como acierto, así que cuenta igual que un fallo: responde todas.</p><p>No hay preguntas que valgan más que otras ni temas eliminatorios: lo único que cuenta es llegar a 27 aciertos.</p></section>
<section><h2>Qué entra en el examen</h2><ul class="sim-consejos"><li><strong>Señales y marcas viales:</strong> qué significan y qué tienes que hacer al verlas.</li><li><strong>Normas de circulación:</strong> prioridad de paso, velocidad, adelantamientos, parada y estacionamiento.</li><li><strong>Seguridad vial:</strong> distancia de seguridad, alcohol y drogas, distracciones, cinturón y sistemas de retención.</li><li><strong>El vehículo y los demás:</strong> luces, mantenimiento básico, peatones, ciclistas y qué hacer en un accidente.</li></ul><p><a class="text-link" href="senales-de-trafico.html">Repasa las señales y marcas viales que más salen →</a></p></section>
<section><h2>Quién puede presentarse y cuándo</h2><ol class="calc-pasos"><li><strong>Edad:</strong> el permiso B se obtiene con 18 años. Según la DGT, puedes presentarte a la primera convocatoria del teórico desde tres meses antes de cumplir la edad mínima.</li><li><strong>Solicitud:</strong> si vas con autoescuela, ella presenta tu solicitud. También puedes prepararte y presentarte por libre, pidiendo el examen a la DGT.</li><li><strong>Tasa:</strong> te da derecho a dos convocatorias. Si suspendes dos veces, en la misma prueba o en pruebas distintas, hay que presentar una nueva solicitud y pagar otra tasa.</li><li><strong>El día del examen:</strong> lleva tu DNI o NIE original y en vigor, y confirma con tu autoescuela o tu Jefatura de Tráfico si necesitas algo más.</li></ol></section>
<section><h2>Cómo saber tu nota</h2><p>La nota se consulta en la sede electrónica de la DGT con tu DNI o NIE, el tipo de permiso, tu fecha de nacimiento y la fecha del examen. Solo está disponible durante los 15 días siguientes al examen.</p><p>Si apruebas, el teórico se te guarda durante dos años: es el plazo que tienes para aprobar el resto de pruebas. Si se pasa, hay que repetirlo.</p><p><a class="text-link" href="suspender-examen-teorico.html">¿Y si suspendo? Qué pasa y qué hacer →</a></p></section>
<section class="practice-next"><h2>Cómo llegar preparado</h2><ol class="calc-pasos"><li><strong>Entiende, no memorices.</strong> Las preguntas cambian de redacción; si sabes el porqué, aciertas igual.</li><li><strong>Haz simulacros completos</strong> de 30 preguntas en 30 minutos, con el mismo criterio de 3 fallos.</li><li><strong>Repasa tus fallos,</strong> no el temario entero: es donde más puntos recuperas.</li><li><strong>Preséntate cuando apruebes varios simulacros seguidos,</strong> no cuando «te suene todo».</li></ol><p>Bali AI hace justo eso en el móvil: simulacros con el formato del examen, repaso de tus fallos con IA y, a partir de tres simulacros, una estimación de si estás listo.</p>${boton('examen', 'Ver Bali AI en Google Play')}</section>`,
  faq: [
    { q: '¿Cuántas preguntas tiene el examen teórico del permiso B?', a: 'Tiene 30 preguntas tipo test. Cada una tiene tres respuestas posibles y solo una es correcta.' },
    { q: '¿Cuántos fallos se permiten en el teórico?', a: 'Tres como máximo. Se aprueba con 27 aciertos de 30; con cuatro fallos, se suspende.' },
    { q: '¿Cuánto dura el examen teórico?', a: 'Dispones de 30 minutos para responder a las 30 preguntas.' },
    { q: '¿Cuántas convocatorias tengo con una tasa?', a: 'Dos. Si suspendes dos veces, ya sea en la misma prueba o en pruebas distintas, hay que presentar una nueva solicitud y abonar una nueva tasa.' },
    { q: '¿Cuánto tiempo vale el teórico aprobado?', a: 'Dos años. Si en ese plazo no obtienes el permiso, tienes que volver a examinarte de todas las pruebas.' },
    { q: '¿Puedo hacer el teórico antes de cumplir 18 años?', a: 'Sí. Según la DGT, puedes presentarte a la primera convocatoria de la prueba de conocimientos desde tres meses antes de cumplir la edad mínima exigida.' }
  ]
});

// ---------- Si suspendes ----------
pagina({
  ruta: '/suspender-examen-teorico.html', miga: 'Si suspendes el teórico', campana: 'suspender',
  title: 'He suspendido el teórico: qué pasa y qué hacer | Bali AI',
  description: 'Si suspendes el teórico de la DGT, tu tasa incluye una segunda convocatoria. Qué pasa si suspendes dos veces, cómo ver tus fallos y cómo preparar el siguiente.',
  headline: 'He suspendido el examen teórico: qué pasa y qué hacer',
  tag: 'Permiso B',
  h1: 'He suspendido el teórico: <span class="marca">qué pasa y qué hacer ahora</span>',
  sub: 'Suspender el teórico tiene arreglo: la tasa incluye una segunda convocatoria. Esto es lo que pasa y cómo preparar el siguiente intento.',
  bocadillo: '¡A por la siguiente!',
  cuerpo: `<section><h2>Qué pasa si suspendes</h2><ul class="sim-consejos"><li><strong>Primera vez:</strong> te queda otra convocatoria con la misma tasa. No tienes que pagarla de nuevo.</li><li><strong>Segunda vez:</strong> se agotan las dos convocatorias. Para volver a presentarte hay que hacer una nueva solicitud y abonar otra tasa.</li><li><strong>Las convocatorias son compartidas:</strong> cuentan los suspensos en la misma prueba o en pruebas distintas. Si gastas una en el teórico, te queda una para lo que venga después.</li></ul><p>La fecha del siguiente examen depende de tu autoescuela y de tu Jefatura de Tráfico: pregúntales cuándo puedes volver a presentarte.</p></section>
<section><h2>Mira en qué has fallado</h2><p>Consulta tu resultado en la sede electrónica de la DGT con tu DNI o NIE, el tipo de permiso, tu fecha de nacimiento y la fecha del examen. Hazlo pronto: solo está disponible durante los 15 días siguientes.</p><p>Con 4 fallos ya se suspende, así que puedes haberte quedado muy cerca. No hace falta empezar de cero: hace falta saber qué temas te han costado.</p></section>
<section><h2>Cómo preparar el siguiente intento</h2><ol class="calc-pasos"><li><strong>Apunta los temas que fallaste</strong> mientras lo recuerdas: señales, prioridad, velocidades, alcohol…</li><li><strong>Repasa primero esos temas.</strong> Volver a leer todo el temario por igual es la forma más lenta de mejorar.</li><li><strong>Lee cada pregunta entera.</strong> Muchos fallos vienen de un «no», un «siempre» o un «salvo» que se pasó por alto.</li><li><strong>Haz simulacros con las condiciones reales:</strong> 30 preguntas, 30 minutos y 3 fallos como máximo.</li><li><strong>Vuelve a presentarte cuando apruebes varios seguidos.</strong> Un simulacro aprobado puede ser suerte; varios, no.</li></ol><p><a class="text-link" href="examen-teorico-dgt.html">Repasa cómo es el examen teórico →</a> <a class="text-link" href="senales-de-trafico.html">Señales y marcas viales →</a></p></section>
<section class="practice-next"><h2>Repasa justo lo que fallas</h2><p>Bali AI guarda tu historial de respuestas y da más peso a las preguntas que te cuestan. Puedes preguntarle tus dudas a un tutor con IA y, a partir de tres simulacros, la app estima si estás listo para volver a presentarte. Es una orientación, no una garantía de aprobado.</p>${boton('suspender', 'Ver Bali AI en Google Play')}</section>`,
  faq: [
    { q: '¿Tengo que pagar otra vez si suspendo el teórico?', a: 'La primera vez, no: la tasa da derecho a dos convocatorias. Si suspendes dos veces, en la misma prueba o en pruebas distintas, hay que presentar una nueva solicitud y abonar una nueva tasa.' },
    { q: '¿Con cuántos fallos se suspende el teórico?', a: 'Con cuatro o más. El examen tiene 30 preguntas y se permiten tres fallos como máximo.' },
    { q: '¿Dónde veo mi nota y mis fallos?', a: 'En la consulta de notas de la sede electrónica de la DGT, con tu DNI o NIE, el tipo de permiso, tu fecha de nacimiento y la fecha del examen. Las notas solo están disponibles durante los 15 días siguientes al examen.' },
    { q: 'Aprobé el teórico pero suspendí el práctico, ¿tengo que repetir el teórico?', a: 'No mientras no pasen dos años. El aprobado de una prueba se guarda durante dos años; si en ese plazo no obtienes el permiso, tendrás que volver a examinarte de todas las pruebas.' },
    { q: '¿Cuándo puedo volver a presentarme?', a: 'Depende de las fechas de tu Jefatura de Tráfico y de tu autoescuela. Pregúntales por la siguiente convocatoria disponible.' }
  ]
});
console.log('Examen: 2 páginas generadas.');
