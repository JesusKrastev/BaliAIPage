// Genera senales-de-trafico.html (índice) y senales/<slug>.html (una página por señal de
// data/senales.js). Las señales sin página propia salen en el índice enlazando a su tema del temario.
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const senales = require('../data/senales');
const bloques = require('../data/aprendizaje');
const T = require('./plantillas');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const root = path.join(__dirname, '..');
const porSlug = new Map(senales.map(s => [s.slug, s]));
const tema = id => bloques.find(b => b.id === id);
const FUENTE = 'https://www.boe.es/eli/es/rd/2003/11/21/1428/con';
const IMG = 'img/aprendizaje/senales/';

for (const s of senales) {
  if (!fs.existsSync(path.join(root, IMG, s.imagen))) throw new Error('Señal sin imagen: ' + s.slug);
  if (!tema(s.tema) || !tema(s.tema).disponible) throw new Error('Tema inexistente en ' + s.slug + ': ' + s.tema);
  for (const r of s.relacionadas) if (!porSlug.has(r)) throw new Error('Relacionada inexistente en ' + s.slug + ': ' + r);
}

const etiqueta = s => s.nombre + (s.codigo ? ' (' + s.codigo + ')' : '');
const tarjeta = (s, pre) => `<li><a class="senal-tarjeta" href="${pre}senales/${s.slug}.html"><img class="senal-tarjeta-img" src="${pre}${IMG}${s.imagen}" alt="" loading="lazy"><span class="senal-tarjeta-nombre">${esc(etiqueta(s))}</span><span class="senal-tarjeta-texto">${esc(s.resumen)}</span></a></li>`;

// ---------- Una página por señal ----------
for (const s of senales) {
  const ruta = '/senales/' + s.slug + '.html';
  const t = tema(s.tema);
  const migas = T.migas([['Inicio', '/'], ['Señales de tráfico', '/senales-de-trafico.html'], [s.nombre, ruta]], '../');
  const extra = s.extra.tabla
    ? `<p>${esc(s.extra.texto)}</p><div class="comparativa-scroll"><table class="comparativa-tabla"><thead><tr><th scope="col">Vía</th><th scope="col">Turismos</th></tr></thead><tbody>${s.extra.tabla.map(([v, l]) => `<tr><th scope="row">${esc(v)}</th><td>${esc(l)}</td></tr>`).join('')}</tbody></table></div>`
    : `<p>${esc(s.extra.texto)}</p>`;
  const q = s.pregunta;
  const main = `<header class="cabecera-pagina"><div class="container cabecera-pagina-grid"><div>${migas.html}<p class="section-tag">Señal de ${s.tipo.toLowerCase()}${s.codigo ? ' · ' + s.codigo : ''}</p><h1>${esc(s.nombre)}${s.codigo ? ' <span class="sin-corte">(' + s.codigo + ')</span>' : ''}: <span class="marca">qué significa y qué hacer</span></h1><p class="cabecera-pagina-sub">${esc(s.resumen)} ${esc(s.forma)}</p></div><div class="senal-hero-marco"><img class="senal-hero" src="../${IMG}${s.imagen}" alt="${esc(s.nombre)}: ${esc(s.forma)}"></div></div></header>
<div class="practice-page"><div class="container practice-container senal-pagina">
<section><h2>Qué significa</h2><p>${esc(s.significa)}</p></section>
<section><h2>Qué tienes que hacer</h2><ol class="calc-pasos">${s.hacer.map(h => `<li>${esc(h)}</li>`).join('')}</ol></section>
<section><h2>Errores típicos en el examen</h2><ul class="sim-consejos">${s.errores.map(e => `<li>${esc(e)}</li>`).join('')}</ul></section>
<section><h2>${esc(s.extra.titulo)}</h2>${extra}</section>
<section class="senal-test"><h2>Pon a prueba lo que sabes</h2><p class="senal-test-q">${esc(q.enunciado)}</p><ol class="senal-test-opciones" type="a">${q.opciones.map(o => `<li>${esc(o)}</li>`).join('')}</ol><details class="practice-explanation"><summary>Ver la respuesta</summary><p><strong>Respuesta: ${esc(q.opciones[q.correcta])}.</strong> ${esc(q.explicacion)}</p></details><p class="practice-faq-links"><a class="text-link" href="../aprendizaje/${t.id}.html">Tema: ${esc(t.titulo)} →</a> <a class="text-link" href="../simulacro-examen-teorico-dgt.html">Simulacro de 30 preguntas →</a></p></section>
<section><h2>Señales relacionadas</h2><ul class="senal-grid-paginas">${s.relacionadas.map(r => tarjeta(porSlug.get(r), '../')).join('')}</ul><p><a class="text-link" href="../senales-de-trafico.html">Ver todas las señales →</a></p></section>
<p class="senal-fuente">Fuente: <a href="${FUENTE}" target="_blank" rel="noopener">Reglamento General de Circulación (Real Decreto 1428/2003)</a>. Revisado el <time datetime="${s.revisado}">${s.revisado.split('-').reverse().join('/')}</time>. Bali AI no está afiliada a la DGT: ante cualquier duda, manda la normativa vigente.</p>
</div></div>`;
  const html = T.paginaBase({
    ruta, title: s.titulo, description: s.descripcion, ogType: 'article', activo: 'senales', bodyClass: 'con-barra-descarga',
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'Article', headline: etiqueta(s) + ': qué significa y qué hacer', description: s.descripcion, image: site.url + '/' + IMG + s.imagen, inLanguage: 'es-ES', dateModified: s.revisado, mainEntityOfPage: site.url + ruta, author: { '@id': site.url + '/#organization' }, publisher: { '@id': site.url + '/#organization' }, isPartOf: { '@id': site.url + '/#website' } },
      migas.ld
    ],
    main,
    barra: `<a class="mobile-download" href="${T.playHref('senal-barra-movil')}" target="_blank" rel="noopener"${T.iosAttrs('../simulacro-examen-teorico-dgt.html', 'Haz el simulacro gratis')}>${T.PLAY_ICON}Practica señales en Bali AI</a>`
  });
  fs.mkdirSync(path.join(root, 'senales'), { recursive: true });
  fs.writeFileSync(path.join(root, ruta.slice(1)), html);
}

// ---------- Índice ----------
const verticales = tema('senales-verticales');
const horizontales = tema('senales-horizontales');
const conPagina = new Set(senales.map(s => s.imagen));
// Ejemplos del temario sin página propia: se enlazan a su tema.
const delTemario = (b) => b.esquema.tabs.flatMap(tab => tab.ejemplos.map(e => ({ ...e, grupo: tab.nombre, tema: b.id }))).filter(e => !conPagina.has(e.archivo));
const otras = [...delTemario(verticales), ...delTemario(horizontales)].filter((e, i, todas) => todas.findIndex(o => o.archivo === e.archivo) === i);
const grupos = [['Prioridad', 'Deciden quién pasa primero en un cruce.'], ['Prohibición', 'Círculo con borde rojo: prohíben algo desde ese punto.'], ['Obligación', 'Círculo azul: obligan a hacer algo concreto.'], ['Peligro', 'Triángulo con borde rojo: avisan de un peligro.'], ['Indicación', 'Cuadradas o rectangulares: informan.']];
const tarjetaTemario = e => `<li><a class="senal-tarjeta" href="aprendizaje/${e.tema}.html"><img src="${IMG}${e.archivo}" alt="" loading="lazy"><span class="senal-tarjeta-nombre">${esc(e.texto)}</span><span class="senal-tarjeta-texto">${esc(e.porque)}</span></a></li>`;
const faq = [
  { q: '¿Qué manda más, un agente, un semáforo o una señal?', a: 'Por este orden: primero las indicaciones de los agentes; después la señalización circunstancial, como conos o paneles de mensaje variable; luego los semáforos; después las señales verticales y, por último, las marcas viales.' },
  { q: '¿Cómo distingo una señal por su forma?', a: 'Triángulo con borde rojo, peligro. Círculo con borde rojo, prohibición. Círculo azul, obligación. Cuadrado o rectángulo, indicación. El STOP es el único octógono y el ceda el paso, el único triángulo con el vértice hacia abajo.' },
  { q: '¿Qué diferencia hay entre el STOP y el ceda el paso?', a: 'Los dos te obligan a dejar pasar a quien circula por la vía a la que llegas. Con el STOP, además, tienes que detenerte siempre, aunque no venga nadie; con el ceda el paso, solo si viene alguien.' }
];
const ruta = '/senales-de-trafico.html';
const migas = T.migas([['Inicio', '/'], ['Señales de tráfico', ruta]]);
const main = `<header class="cabecera-pagina"><div class="container cabecera-pagina-grid"><div>${migas.html}<p class="section-tag">Gratis y sin cuenta</p><h1>Señales de tráfico: <span class="marca">qué significan y qué hacer</span></h1><p class="cabecera-pagina-sub">Las señales que más salen en el teórico del permiso B, explicadas una a una: qué significan, qué tienes que hacer al verlas y los errores típicos del examen.</p></div><div class="cabecera-bali" aria-hidden="true"><p class="bocadillo">¡Por la forma ya sabes mucho!</p><img src="img/happy_bali.webp" alt=""></div></div></header>
<div class="practice-page"><div class="container senales-indice">
<section><h2>Cómo reconocer una señal por su forma y color</h2><ul class="senales-formas"><li><strong>Triángulo con borde rojo</strong> Avisa de un peligro.</li><li><strong>Círculo con borde rojo</strong> Prohíbe algo.</li><li><strong>Círculo azul</strong> Obliga a hacer algo.</li><li><strong>Octógono rojo</strong> STOP: para siempre.</li><li><strong>Cuadrado o rectángulo</strong> Informa.</li></ul></section>
${grupos.map(([g, d]) => { const lista = senales.filter(s => s.tipo === g); return lista.length ? `<section><h2>Señales de ${g.toLowerCase()}</h2><p>${d}</p><ul class="senal-grid-paginas">${lista.map(s => tarjeta(s, '')).join('')}</ul></section>` : ''; }).join('\n')}
<section><h2>Más señales y marcas viales del temario</h2><p>Estas señales las tienes explicadas dentro de su tema, con esquemas y un test.</p><ul class="senal-grid-paginas">${otras.map(tarjetaTemario).join('')}</ul></section>
<section class="seo-faq practice-faq"><h2>Preguntas frecuentes sobre señales</h2>${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}<p class="practice-faq-links"><a class="text-link" href="aprendizaje/senales-verticales.html">Tema: señales verticales →</a> <a class="text-link" href="aprendizaje/senales-horizontales.html">Tema: marcas viales →</a> <a class="text-link" href="simulacro-examen-teorico-dgt.html">Simulacro de 30 preguntas →</a></p></section>
</div></div>`;
fs.writeFileSync(path.join(root, ruta.slice(1)), T.paginaBase({
  ruta, title: 'Señales de tráfico en España: significado y test | Bali AI',
  description: 'Las señales de tráfico del teórico del permiso B explicadas: qué significa cada una, qué hacer al verlas y los errores típicos del examen. Con test.',
  activo: 'senales',
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Señales de tráfico: qué significan y qué hacer', url: site.url + ruta, inLanguage: 'es-ES', isPartOf: { '@id': site.url + '/#website' }, hasPart: senales.map(s => ({ '@type': 'Article', headline: etiqueta(s), url: site.url + '/senales/' + s.slug + '.html' })) },
    migas.ld,
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ],
  main
}));
console.log('Señales: índice y ' + senales.length + ' páginas generadas.');
