# Estrategia SEO y Web-to-App de Bali AI

Revisión: 3 de diciembre de 2026. Basada en el código de esta web, en el repo de la app
(`JesusKrastev/BaliAI`) y en una revisión de las SERP de diciembre de 2026. No hay datos de
volumen ni de Search Console: las prioridades se basan en la intención de búsqueda y en la
competencia visible. Valida cada clúster con Search Console en cuanto tengas 4–6 semanas de datos.

Este archivo no se publica: `build/generar-seo.js` solo copia a `dist/` las rutas del sitemap y los recursos.

---

## 0. Lo que condiciona toda la estrategia (verificado en la app)

| Hecho | Dónde está | Consecuencia para la web |
| --- | --- | --- |
| **Paywall duro**: tras el onboarding aparece el paywall y no hay contenido gratis detrás | `PaywallScreen.kt`, `docs/APP_STORE_LISTING.md` | La web **es** la capa gratuita del producto. Quien busca «test DGT gratis» tiene que poder practicar aquí, no en la app. La app se vende como el paso siguiente: repaso de *tus* fallos, simulacros completos, tutor. Nunca «app gratis». |
| Las preguntas de práctica **las genera Gemini** (sesiones de 10, personalizadas) | `GeneratePracticeTestUseCase.kt` | No compitas por «preguntas oficiales DGT» ni prometas «+X mil preguntas». Tu ventaja es la **adaptación** y el **tutor**, no el tamaño del banco. |
| Simulacro: **30 preguntas, 30 minutos, máximo 3 fallos** | `ExamRules.kt`, `ExamViewModel.kt` | Cifras publicables (coinciden con el examen real). |
| **Veredicto de preparación**: desde 3 simulacros estima la probabilidad de aprobar (binomial, prior 70 %, vida media 10 días); «listo» con ≥ 90 % y el último simulacro aprobado; «casi» con ≥ 60 % | `CalculateReadinessUseCase.kt` | Es tu mejor activo *product-led*: una calculadora web gratuita con el mismo modelo (sección 4.2). |
| Solo Android; iOS compilado, sin publicar | `CLAUDE.md` de la app | Cada visita desde iPhone es una instalación imposible: hay que capturarla de otra forma (sección 6.4). |
| La app ya pide reseñas (`ReviewPromptPolicy`) | `androidMain` | La valoración real de Play es la única prueba social publicable (sección 6.6). |

Competencia en la SERP: los términos cabecera («test DGT», «test de conducir», «test DGT gratis»)
los copan dgt.es, practicatest.com, todotest y autoescuelas online, con miles de URLs (una por
pregunta). **No vas a ganar ahí con 18 URLs.** Se gana en: conceptos que confunden, tests por
tema, herramientas (simulacro y calculadora), señales una a una, y búsquedas de marca/app.

---

## 1. Fase 1 — ya aplicada en esta rama

Todo pasa `npm run build` (que termina con `verificar-seo.js`).

| Cambio | Archivo | Por qué |
| --- | --- | --- |
| `<title>` y meta description nuevos (keyword primero: «Test DGT con IA», «app», «teórico», «permiso B») | `data/seo.js` | El título anterior empezaba por la marca, que nadie busca todavía. |
| H1 de portada: «Tests DGT con IA para preparar el teórico del permiso B.» | `build/generar-home.js` | El H1 anterior («Practica el teórico DGT con Bali de copiloto») no llevaba «test» ni «permiso B». |
| H2 de las paradas con keyword sin perder el tono («Tests del permiso B: …», «Tutor con IA: …», «Repaso de fallos y simulacros: …») | `build/generar-home.js` | Densidad semántica en los encabezados, que antes eran solo eslóganes. |
| Sección «Practica el teórico por temas» con 12 enlaces con anchor descriptivo a `aprendizaje/*.html` | `build/generar-home.js`, `home.css` | La portada (la URL con más autoridad) no enlazaba a ningún tema, solo al índice. |
| Enlace secundario en el héroe: «¿Aún no? Haz el test DGT gratis» | `build/generar-home.js` | Camino de microcompromiso para quien no está listo para instalar (y para iPhone). |
| Botón «Descargar gratis» → «Descargar en Google Play» | `build/generar-home.js` | Con paywall duro, «gratis» genera desinstalaciones y reseñas de 1 estrella («dice gratis y es de pago»), que hunden el ranking en Play. El nombre de la tienda además marca a dónde vas. |
| FAQ reescrita: 9 dudas reales con la respuesta en la primera frase (formato del examen, cómo saber si estás preparado, práctica gratis en la web…) | `data/seo.js` | Lo que citan los AI Overviews y los asistentes. Cifras verificadas en la app. |
| `MobileApplication` ampliado: `applicationSubCategory`, `screenshot`, `publisher`, `sameAs`, `countriesSupported`, `featureList` verificada; `WebSite` con `alternateName` y `publisher` | `build/generar-home.js`, `build/generar-seo.js` | Entidad más clara para Google y los LLM (sección 5). |
| **Retirada de «+1.000 conductores ya han aprobado · 95.2% de aprobados»** tras los quiz del temario | `js/aprendizaje-detalle.js` | Cifra sin verificar: incumple `CLAUDE.md` y es un riesgo de publicidad engañosa. |
| UTM por ubicación en todos los botones a Google Play (`site.playLink('home-hero')`, `'test-resultado'`, `'temario-quiz'`…) | `data/site.js`, `build/plantillas.js`, `js/aprendizaje-detalle.js`, `aprendizaje.html` | Sin esto no puedes saber qué página trae instalaciones. Ver sección 7. |
| Mini test: barra fija de descarga en móvil y resultado traducido a la escala del examen («A ese ritmo, en 30 preguntas serían unos 9 fallos, y el máximo es 3») + CTA «Repasar mis fallos en Bali AI» | `build/generar-test.js`, `js/test.js`, `styles.css` | La página de más intención no tenía ningún CTA visible hasta los 7.300 px. El resultado es el momento de máxima motivación. |
| Preload de Nunito Sans (fuente del cuerpo) | `build/generar-seo.js` | CLS de las páginas del temario: **0,138 → 0** (medido con Playwright, Pixel 7). |
| `og:image` del mini test en JPG 1200×630 | `build/generar-test.js` | WhatsApp, el canal por el que se comparte en España, no previsualiza bien WebP. |
| H1 del índice del temario: «Temario del teórico DGT: 12 temas con test gratis» | `aprendizaje.html` | El anterior («a la manera de Bali») no tenía keyword. |

Medición móvil antes/después (servidor local, Pixel 7, red simulada ~2,4 Mbps y 150 ms de latencia):

| Página | Peso | LCP | CLS antes → después | Primer botón a Play |
| --- | --- | --- | --- | --- |
| Portada | 355 KB | 1,06 s | 0 → 0 | 474 px (sobre el pliegue) |
| Mini test | 187 KB | 1,08 s | 0 → 0 | ahora barra fija desde el primer scroll |
| Tema (`intersecciones`) | 437 KB | 1,38 s | **0,138 → 0** | widget flotante tras 500 px |


## 1b. Fase 2 — aplicada en esta rama (3 de diciembre de 2026)

Las secciones 2, 4, 5 y 6 describen estos cambios como pendientes; ya están hechos. Todo pasa
`npm run build`: **33 páginas** en el sitemap (antes 18), todas alcanzables desde la portada.

| Cambio | Archivos |
| --- | --- |
| Simulacro gratis de 30 preguntas en 30 minutos (máximo 3 fallos), con cronómetro, temas a repasar, «Hacer otro simulacro» y reto por WhatsApp | `simulacro-examen-teorico-dgt.html` ← `build/generar-simulacro.js`, `data/simulacro.js`, `js/simulacro.js` |
| Calculadora «¿Estoy preparado?» con el mismo modelo que la app (`CalculateReadinessUseCase`), rellenada con los simulacros hechos en la web y tabla de ejemplos | `estoy-preparado-teorico.html` ← `build/generar-calculadora.js`, `js/preparacion.js`, `js/calculadora.js` |
| Página para autoescuelas: lo que hace la app, recursos gratis, mensaje para alumnos y enlace listo para pegar en su web | `autoescuelas.html` ← `build/generar-autoescuelas.js` |
| Índice de señales y 11 páginas de señal (STOP, ceda el paso, entrada prohibida, velocidad máxima, prohibido adelantar, prohibido estacionar, sentido obligatorio, curvas peligrosas, pavimento deslizante, paso de peatones, autovía), cada una con migas, test y fuente | `senales-de-trafico.html`, `senales/*.html` ← `build/generar-senales.js`, `data/senales.js` |
| Navbar y footer nuevos (Temario, Señales, Test, Simulacro, Autoescuelas) y FAQ de la portada enlazando a las páginas nuevas | `build/plantillas.js`, `build/generar-home.js`, `data/seo.js` |
| `lastmod` en el sitemap para todo salvo las legales | `build/generar-seo.js` |
| Font Awesome sustituido por SVG en línea (79 iconos): el temario deja de cargar la hoja y la fuente desde cdnjs | `build/iconos.js`, `data/iconos.js`, `js/iconos.js` |
| Cada página de tema lleva en línea solo los datos de su tema, no los 82 KB de `data/aprendizaje.js`; el índice carga un resumen | `build/generar-paginas-aprendizaje.js`, `build/generar-seo.js` |
| `og:image` grande (1200×630) y `summary_large_image` en el índice del temario | `aprendizaje.html` |
| Meta de Search Console opcional con la variable `GOOGLE_SITE_VERIFICATION` | `data/site.js`, `build/generar-home.js` |
| **Dominio propio**: canonical, sitemap, `robots.txt`, Open Graph y JSON-LD apuntan a `https://apruebaconbali.app`, y `baliaipage.vercel.app` redirige con 301 a la misma ruta del dominio | `data/site.js`, `vercel.json` |
| Sin periodo de prueba: la nota del héroe deja claro el modelo (`Android · Suscripción dentro de la app · Practica gratis en la web`) y ningún botón promete una prueba gratis | `build/generar-home.js` |
| **Correcciones del temario**: límite de 100 km/h en convencional con arcén (derogado en 2019: es 90), «Paso de peatones» (señal azul de indicación) estaba entre las de peligro, «Curva peligrosa» era la de curvas peligrosas, autovía con caption «Verde = vía rápida» y bicicletas en autovía (pueden ir por el arcén, con condiciones) | `data/aprendizaje.js` |

Pendiente de revisar a mano en el temario: marcas viales y adelantamientos dicen que la línea
continua no se cruza «nunca». Comprueba con el Reglamento vigente si hay excepciones que el
examen pregunte (por ejemplo, al adelantar a ciclistas) antes de dejarlo tan tajante.

---

## 2. Auditoría On-Page: cambios pendientes, en orden de impacto

### 2.1 Páginas de tema (`aprendizaje/*.html`) — títulos orientados a «test de …»

Las búsquedas por tema con intención inmediata son «test de señales», «test de prioridad de paso»,
«test de alcohol DGT»… Cada página ya tiene 6 preguntas: que el título lo diga. Cambia el mapa
`META` de `build/generar-paginas-aprendizaje.js` (antes, mira en Search Console si alguna ya
posiciona por su título actual; si es así, deja esa).

```js
var META = {
  'senales-verticales': { title: 'Test de señales de tráfico DGT: significado y trucos | Bali AI', description: 'Señales de peligro, prohibición, obligación e indicación: qué significa cada forma y color, trucos para no confundirlas y un test con explicación. Gratis.' },
  'velocidad-distancias': { title: 'Test de velocidad y distancia de seguridad DGT | Bali AI', description: 'Límites de velocidad por vía, distancia de seguridad y de frenada con una calculadora interactiva y un test DGT con explicación de cada respuesta.' },
  'senales-horizontales': { title: 'Test de marcas viales: líneas continuas y discontinuas | Bali AI', description: 'Cuándo puedes pisar una línea, qué significan las amarillas y las marcas de STOP y ceda el paso. Esquemas, trucos y test DGT gratis.' },
  'normas-generales': { title: 'Test de normas de circulación DGT con explicación | Bali AI', description: 'Luces, cinturón, móvil y las normas base que más caen en el teórico DGT, explicadas con esquemas y un test con la corrección de cada pregunta.' },
  'adelantamientos': { title: 'Test de adelantamientos DGT: dónde está prohibido | Bali AI', description: 'Por dónde se adelanta, distancia con ciclistas y en qué lugares está prohibido. Explicado con esquemas y un test DGT gratis con explicaciones.' },
  'intersecciones': { title: 'Test de prioridad de paso: cruces y rotondas DGT | Bali AI', description: 'Quién pasa primero: agente, semáforo, señales, rotondas y prioridad a la derecha. El orden explicado y un test DGT gratis para comprobarlo.' },
  'autopistas': { title: 'Autopista y autovía: diferencias y test DGT | Bali AI', description: 'La diferencia real entre autopista y autovía, cómo incorporarte, el carril izquierdo y quién no puede circular. Con test DGT gratis.' },
  'alcohol-drogas-fatiga': { title: 'Tasas de alcohol y drogas al volante: test DGT | Bali AI', description: 'Tasa máxima de alcohol para conductores generales y noveles, tolerancia cero con las drogas y la fatiga. Con test DGT y explicación de cada respuesta.' },
  'vehiculo-mantenimiento': { title: 'Baliza V16 y mantenimiento del coche: test DGT | Bali AI', description: 'Neumáticos, niveles, ITV y la baliza V16 conectada que sustituye a los triángulos. Lo que cae en el teórico, con un test DGT gratis.' },
  'accidentes-primeros-auxilios': { title: 'Protocolo PAS y primeros auxilios: test DGT | Bali AI', description: 'Proteger, avisar y socorrer: el orden correcto, cuándo llamar al 112 y cuándo mover a un herido. Con test DGT gratis y explicaciones.' },
  'sanciones-puntos': { title: 'Puntos del carnet: cuáles te quitan y test DGT | Bali AI', description: 'Con cuántos puntos empiezas, qué infracciones quitan más y cómo recuperarlos. Explicado para el teórico, con un test DGT gratis.' },
  'casos-especiales': { title: 'Ciclistas, peatones y niebla: test DGT | Bali AI', description: 'Ciclistas en paralelo, peatones sin acera, animales en la vía y antiniebla: los casos que más se fallan, con un test DGT gratis.' }
};
```

En `js/aprendizaje-detalle.js` (`renderDetalleHTML`), cambia el H2 genérico «Ponte a prueba» por uno con keyword:

```js
html += '<div class="detalle-section"><h2>Test de ' + esc(bloque.titulo.toLowerCase()) + ': ' + bloque.quiz.length + ' preguntas con explicación</h2>' + renderQuiz(bloque.quiz, bloque.id) + '</div>';
```

Jerarquía objetivo de cada página de tema:

```
H1  {Título del tema}                         ← ya está
  H2  Esquema
  H2  Trucos para no olvidarlo
  H2  Confusiones típicas                     ← cada pregunta como H3 (hoy son botones)
    H3  ¿Quién pasa primero en una rotonda?
  H2  Test de {tema}: 6 preguntas con explicación
  H2  Otros temas
```

Las «confusiones típicas» son exactamente las preguntas que la gente teclea en Google. Hoy son
`<button>`: envuélvelas en `<h3>` (el botón dentro) para que el encabezado contenga la pregunta.

### 2.2 Rendimiento móvil de las páginas de tema (437 KB → ~250 KB)

1. **Font Awesome desde cdnjs**: CSS de terceros que bloquea el render y descarga fuentes enteras
   para unos pocos iconos (`fa-arrow-left`, `fa-google-play`, `fa-lock`, `fa-arrow-right` y los
   12 de los bloques). Sustitúyelos por SVG inline, como ya hace la portada con `PLAY_ICON`.
   Lista exacta de iconos usados:

   ```bash
   grep -ohE "fa-[a-z0-9-]+" js/*.js data/aprendizaje.js build/*.js aprendizaje.html | sort -u
   ```

2. **`data/aprendizaje.js` (82 KB) en todas las páginas de tema**, aunque cada página solo
   hidrata su bloque. En `generar-paginas-aprendizaje.js`, sustituye
   `<script src="../data/aprendizaje.js">` por los datos de ese bloque inline y un resumen para el progreso:

   ```js
   var resumen = todos.map(function (b) { return { id: b.id, titulo: b.titulo, disponible: b.disponible }; });
   '<script>window.APRENDIZAJE_BLOQUES=' + JSON.stringify(resumen.map(function (r) { return r.id === bloque.id ? bloque : r; })).replace(/</g, '\\u003c') + ';</script>\n'
   ```
   (Comprueba antes que `js/aprendizaje.js` y `actualizarProgresoGlobal` solo leen `id`, `titulo` y `disponible` de los demás bloques.)

3. `og:image` del índice (`img/bali.png`, 328 KB) → `img/og-bali.jpg`, y `twitter:card` a `summary_large_image`.

### 2.3 E-E-A-T visible en las páginas de tema

Cada tema debe mostrar arriba (no solo dos de ellos, como hoy):

```html
<p class="content-source">Revisado el 3 de diciembre de 2026 por el equipo de Bali AI con el
<a href="https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514">Reglamento General de Circulación (BOE)</a>
y la información de la <a href="https://www.dgt.es/">DGT</a>.</p>
```

Y un `lastmod` real por URL en el sitemap (hoy solo lo tienen 2 de 18). Fecha de revisión por
bloque en `data/aprendizaje.js` (`revisado: '2026-12-03'`) y en `generar-seo.js`:
`dated.set('/aprendizaje/' + b.id + '.html', b.revisado)`.

### 2.4 Dominio propio antes de cualquier link building (hecho)

El sitio vive en **`https://apruebaconbali.app`**. Es el valor por defecto de `SITE_URL` en
`data/site.js`, así que canonical, sitemap, `robots.txt`, Open Graph y JSON-LD ya salen con él.
`vercel.json` redirige con un 301 cualquier ruta de `baliaipage.vercel.app` a la misma ruta del
dominio, para que los enlaces viejos no dividan la autoridad. Queda en tu lado:

- En Vercel, *Settings → Domains*: que `apruebaconbali.app` sea el dominio de producción y, si
  añadiste `www.apruebaconbali.app`, que redirija al dominio sin `www` (no al revés: el canonical
  es sin `www`). Si tienes la variable `SITE_URL` en Vercel, bórrala o ponle este dominio.
- En Search Console, propiedad de **dominio** `apruebaconbali.app` (verificación por TXT en el DNS)
  y envía `https://apruebaconbali.app/sitemap.xml`. Si llegaste a dar de alta
  `baliaipage.vercel.app`, usa *Cambio de dirección* hacia la nueva.

---

## 3. Arquitectura de keywords

Leyenda de intención: **BOFU** = quiere practicar o instalar ya; **MOFU** = duda concreta del examen.
«Ataque» indica si se puede ganar con este sitio.

| Clúster | Ejemplos de búsqueda | Intención | URL destino | Ataque |
| --- | --- | --- | --- | --- |
| **App / marca** | app test DGT con IA, app para el teórico DGT, aplicación examen teórico permiso B, bali ai, test dgt ia | BOFU | `/` | Alto: poca competencia en «con IA» |
| **Simulacro online** | simulacro examen teórico DGT, examen DGT 30 preguntas online, test DGT cronometrado | BOFU | **nueva** `/simulacro-examen-teorico-dgt.html` (4.1) | Medio |
| **Test por tema** | test señales de tráfico, test prioridad de paso, test alcohol DGT, test primeros auxilios DGT, test puntos carnet | BOFU | `/aprendizaje/*.html` (2.1) | Medio-alto |
| **¿Estoy preparado?** | cuándo estoy preparado para el teórico, cuántos test hacer antes del examen, probabilidad de aprobar el teórico | MOFU→BOFU | **nueva** `/estoy-preparado-teorico.html` (4.2) | Alto: no existe una herramienta así |
| **Formato del examen** | cuántos fallos examen teórico, cuántas preguntas tiene el teórico, cuánto dura el examen teórico | MOFU | FAQ de portada + calculadora | Medio (dgt.es y medios) |
| **Señales una a una** | señal R-1 significado, señal ceda el paso, señal prohibido adelantar, señal R-101, línea amarilla discontinua | MOFU | **nuevas** `/senales/*.html` (4.3) | Alto en long-tail |
| **Confusiones** | quién pasa primero en una rotonda, diferencia autopista y autovía, se puede pisar la línea continua, tasa alcohol novel | MOFU | H3 de los temas (2.1) | Alto |
| **Novedades** | cambios examen teórico 2027, pregunta de vídeo percepción del riesgo DGT, nuevas señales DGT | MOFU | **nueva** `/examen-teorico-dgt-novedades.html` | Bajo-medio (medios), pero imán de enlaces |
| **Autoescuelas (B2B)** | app para autoescuelas, plataforma de test para alumnos de autoescuela | BOFU B2B | **nueva** `/autoescuelas.html` | Alto: nicho sin competencia en SEO |

**No ataques** (no hay forma de ganar ni es tu producto): «test DGT» a secas, «test de conducir»,
«preguntas oficiales DGT», «autoescuela online», «examen DGT oficial».

---

## 4. Páginas nuevas (product-led) y SEO programático

### 4.1 Simulacro web de 30 preguntas (BOFU)

Ya tienes 72 preguntas revisadas en `data/aprendizaje.js` (12 bloques × 6). Un simulacro con el
formato real (30 preguntas, 30 minutos, aprobado con ≤ 3 fallos) mezclando bloques es la página
que mejor responde a «simulacro examen teórico DGT» y la mejor antesala de la app.

- `build/generar-simulacro.js` → `simulacro-examen-teorico-dgt.html`, reutilizando el marcado de `generar-test.js` y `js/test.js`.
- Selección: 2–3 preguntas de cada bloque, orden aleatorio en el navegador.
- Cronómetro visible de 30:00 (no bloqueante: si se acaba, corrige).
- Resultado: «APTO / NO APTO con N fallos» + qué bloques fallaste (enlaces) + CTA «En la app, Bali te pone otro simulacro centrado en esos temas».

```
title: Simulacro examen teórico DGT gratis: 30 preguntas | Bali AI
meta:  Haz un simulacro del teórico DGT con el formato real: 30 preguntas, 30 minutos y 3 fallos como máximo. Corrección y explicación al terminar. Gratis y sin cuenta.
H1:    Simulacro del examen teórico DGT: 30 preguntas en 30 minutos
```

Añádelo a `routes` en `generar-seo.js`, a la navbar en `plantillas.js` y a la portada.

### 4.2 Calculadora «¿Estoy preparado para el teórico?» (el activo diferencial)

El mismo modelo que la app (`CalculateReadinessUseCase`), sin fechas: el usuario introduce las
notas de sus últimos simulacros (aciertos sobre 30). Respuesta honesta, sin promesas, y el CTA
natural es «la app lo calcula sola con cada simulacro».

```html
<form id="preparado" class="practice-container">
  <p>Escribe los aciertos (sobre 30) de tus últimos simulacros, del más antiguo al más reciente. Mínimo 3.</p>
  <div id="notas">
    <input type="number" min="0" max="30" inputmode="numeric" aria-label="Simulacro 1" required>
    <input type="number" min="0" max="30" inputmode="numeric" aria-label="Simulacro 2" required>
    <input type="number" min="0" max="30" inputmode="numeric" aria-label="Simulacro 3" required>
    <input type="number" min="0" max="30" inputmode="numeric" aria-label="Simulacro 4">
    <input type="number" min="0" max="30" inputmode="numeric" aria-label="Simulacro 5">
  </div>
  <button class="btn-hero-primary" type="submit">Calcular</button>
  <section id="preparado-resultado" aria-live="polite" hidden></section>
</form>
<script>
(function () {
  'use strict';
  // Mismo modelo que CalculateReadinessUseCase de la app: prior del 70 % sobre 10 preguntas,
  // probabilidad binomial de fallar 3 o menos en 30, «listo» con ≥ 90 % y el último aprobado, «casi» con ≥ 60 %.
  function comb(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  function probAprobar(notas) {
    var ok = 0.7 * 10, total = 10;
    notas.forEach(function (n) { ok += n; total += 30; });
    var p = ok / total, cola = 0;
    for (var k = 27; k <= 30; k++) cola += comb(30, k) * Math.pow(p, k) * Math.pow(1 - p, 30 - k);
    return Math.min(1, Math.max(0, cola));
  }
  var form = document.getElementById('preparado');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var notas = [].map.call(form.querySelectorAll('input'), function (i) { return i.value === '' ? null : Math.max(0, Math.min(30, Number(i.value))); })
      .filter(function (n) { return n !== null; });
    var prob = probAprobar(notas), ultimoAprobado = notas[notas.length - 1] >= 27;
    var nivel = prob >= 0.9 && ultimoAprobado ? 'Listo para el examen' : prob >= 0.6 ? 'Casi listo' : 'Aún te falta práctica';
    var out = document.getElementById('preparado-resultado');
    out.innerHTML = '<h2>' + nivel + '</h2><p>Probabilidad estimada de aprobar: <strong>' + Math.round(prob * 100) + ' %</strong>. ' +
      'Es una estimación con tus notas, no una garantía.</p>' +
      '<a class="btn-hero-primary" href="https://play.google.com/store/apps/details?id=com.jesuskrastev.bali&amp;utm_source=web&amp;utm_campaign=calculadora" target="_blank" rel="noopener">Que Bali lo calcule con cada simulacro ↗</a>';
    out.hidden = false;
  });
})();
</script>
```

```
URL:   /estoy-preparado-teorico.html
title: ¿Estoy preparado para el teórico? Calculadora DGT | Bali AI
meta:  Escribe las notas de tus últimos simulacros y calcula tu probabilidad de aprobar el examen teórico DGT: 30 preguntas y 3 fallos como máximo. Gratis.
H1:    ¿Estoy preparado para el examen teórico? Calcula tu probabilidad de aprobar
H2:    Cómo se calcula (binomial, 30 preguntas, 3 fallos)
H2:    Cuántos simulacros hacer antes del examen
H2:    Qué hacer si te sale «aún te falta práctica»
```

Schema de la calculadora:

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Calculadora: ¿estoy preparado para el teórico DGT?",
  "url": "https://apruebaconbali.app/estoy-preparado-teorico.html",
  "applicationCategory": "EducationalApplication",
  "operatingSystem": "Web",
  "inLanguage": "es-ES",
  "isAccessibleForFree": true,
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
  "publisher": { "@id": "https://apruebaconbali.app/#organization" }
}
```

### 4.3 Programático: una página por señal (`/senales/{slug}.html`)

Ya tienes 39 imágenes en `img/aprendizaje/senales/` y la explicación de muchas en `data/aprendizaje.js`.
Cada señal es una búsqueda long-tail con poca competencia de calidad («señal ceda el paso significado»).

Datos (`data/senales.js`, mismo patrón Node/navegador que `aprendizaje.js`):

```js
var SENALES = [
  {
    slug: 'ceda-el-paso',
    codigo: 'R-1',                       // código del Catálogo de señales (verifícalo en el BOE)
    nombre: 'Ceda el paso',
    imagen: 'img/aprendizaje/senales/senal-ceda-el-paso.png',
    tipo: 'prioridad',                   // peligro | prioridad | prohibicion | obligacion | indicacion | marca-vial
    significado: 'Obligación de ceder el paso a los vehículos que circulan por la vía a la que te aproximas.',
    queHacer: ['Reduce la velocidad', 'Detente solo si es necesario', 'Cede a quien circula por la vía preferente'],
    seConfundeCon: [{ slug: 'stop', motivo: 'En el STOP la detención es obligatoria siempre; en el ceda, solo si viene alguien.' }],
    bloque: 'intersecciones',            // enlace al tema
    pregunta: { enunciado: '…', opciones: ['…', '…', '…'], correcta: 0, explicacion: '…' },
    revisado: '2026-12-03'
  }
];
```

Plantilla (cada página):

```
title: Señal {codigo} «{nombre}»: significado y qué hacer | Bali AI      (≤ 60)
meta:  Qué significa la señal {codigo} de {nombre}, qué debes hacer al verla y con qué se confunde en el examen teórico DGT. Con pregunta de test.
H1:    Señal {codigo}: {nombre}
  H2  Qué significa
  H2  Qué debes hacer
  H2  Con qué se confunde en el examen     → enlaces a las señales de seConfundeCon
  H2  Pregunta de test                      → 1 pregunta con explicación
  H2  Repasa el tema completo               → aprendizaje/{bloque}.html
Breadcrumb: Inicio › Señales de tráfico › {nombre}
Schema: BreadcrumbList + ImageObject de la señal
```

Más el índice `/senales/index.html` («Señales de tráfico DGT: significado de todas»), agrupado por tipo.

**Filtro de calidad (obligatorio en el generador):** no se genera la página si falta `significado`,
`queHacer`, `seConfundeCon` o `pregunta`. Mejor 25 páginas completas que 39 finas: las páginas
programáticas finas son lo que Google penaliza en los *core updates*.

### 4.4 Página `/autoescuelas.html`

Saca la sección de autoescuelas de la portada a una URL propia (la portada conserva un resumen y el enlace).

```
title: App de test DGT para autoescuelas: práctica entre clases | Bali AI
meta:  Ofrece a tus alumnos tests, simulacros de 30 preguntas y un tutor con IA para el teórico. Escríbenos y vemos cómo encajarlo en tu autoescuela.
H1:    Bali AI para autoescuelas: tus alumnos practican el teórico entre clase y clase
```

---

## 5. Datos estructurados (JSON-LD)

Dos avisos antes de copiar nada:

1. **Las FAQ ya no dan resultado enriquecido.** Google las limitó en 2023 a webs oficiales de
   gobierno y salud, y según varios medios del sector las ha retirado del todo en 2026 (no he podido
   confirmarlo en la documentación de Google desde esta sesión). El `FAQPage` sigue siendo útil para
   que Google y los LLM entiendan pregunta y respuesta, pero no esperes el desplegable en la SERP.
2. **El resultado enriquecido de app (estrellas + precio) exige `aggregateRating` o `review`.**
   Copiar la valoración de Google Play va contra las directrices de Google (las valoraciones deben
   ser de tu propia web) y contra la regla de `CLAUDE.md` de no publicar cifras sin verificar.
   Hoy no hay forma limpia de conseguir las estrellas: no las inventes.

Lo que sí funciona hoy: migas de pan (ya las tienen el mini test y los temas), nombre del sitio
(`WebSite` con `name`/`alternateName`) y entidad de la app/organización.

### 5.1 Portada (ya aplicado; así queda publicado)

```json
{
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": "https://apruebaconbali.app/#app",
  "name": "Bali AI",
  "alternateName": "Bali AI: Test DGT con IA",
  "url": "https://apruebaconbali.app/",
  "description": "Prepara el teórico DGT en el móvil: simulacros de 30 preguntas, repaso de tus fallos con IA y un tutor para tus dudas. Haz antes el test gratis en la web.",
  "operatingSystem": "Android",
  "applicationCategory": "EducationalApplication",
  "applicationSubCategory": "Preparación del examen teórico de conducir (DGT, permiso B)",
  "image": "https://apruebaconbali.app/img/bali.png",
  "screenshot": [
    "https://apruebaconbali.app/img/app/pantallas/test.webp",
    "https://apruebaconbali.app/img/app/pantallas/chat.webp",
    "https://apruebaconbali.app/img/app/pantallas/resultado.webp",
    "https://apruebaconbali.app/img/app/pantallas/racha-iniciada.webp"
  ],
  "installUrl": "https://play.google.com/store/apps/details?id=com.jesuskrastev.bali",
  "downloadUrl": "https://play.google.com/store/apps/details?id=com.jesuskrastev.bali",
  "sameAs": ["https://play.google.com/store/apps/details?id=com.jesuskrastev.bali"],
  "inLanguage": "es-ES",
  "countriesSupported": "ES",
  "publisher": { "@id": "https://apruebaconbali.app/#organization" },
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR", "description": "Descarga gratuita con compras dentro de la aplicación" },
  "featureList": [
    "Tests del permiso B con explicación",
    "Simulacros de 30 preguntas en 30 minutos",
    "Repaso de fallos adaptado a tu historial",
    "Estimación de preparación a partir de 3 simulacros",
    "Tutor con IA para dudas del teórico",
    "Rachas, niveles y monedas",
    "Juego Bali Drive"
  ]
}
```

El `FAQPage` de la portada se genera desde `data/seo.js` (`build/generar-seo.js`), así que la FAQ
visible y la marcada nunca se desincronizan.

### 5.2 FAQ del mini test (pendiente; pegar en `build/generar-test.js`)

Visible bajo «¿Qué repasar después del test?» y como `FAQPage` en el `<head>`:

```js
const faq = [
  { q: '¿Este test es como el examen teórico real?', a: 'No del todo. Son 10 preguntas educativas para empezar. El examen teórico del permiso B tiene 30 preguntas, dura 30 minutos y se aprueba con un máximo de 3 fallos.' },
  { q: '¿Las preguntas son oficiales de la DGT?', a: 'No. Son preguntas educativas de Bali AI sobre el temario del permiso B, con su explicación. Para ver el formato oficial, consulta la información de la DGT.' },
  { q: '¿Qué hago con las preguntas que fallo?', a: 'Abre la explicación y repasa el tema enlazado en cada pregunta. En la app, Bali da más peso a las preguntas que fallas para que vuelvas sobre ellas.' },
  { q: '¿Cuándo estoy preparado para presentarme?', a: 'Cuando apruebas con margen varios simulacros completos seguidos. En Bali AI, el veredicto «listo» pide una probabilidad estimada de aprobar de al menos el 90 % y haber aprobado el último simulacro.' }
];
const faqHtml = '<section class="practice-next"><h2>Preguntas frecuentes sobre el test DGT</h2>' + faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('') + '</section>';
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
```

---

## 6. Conversión Web-to-App en móvil

### 6.1 El embudo que encaja con un paywall duro

```
Google (búsqueda de tema / test / duda)
  → página web gratis que resuelve YA (test, tema, calculadora, señal)
    → momento de máxima motivación: el resultado («serían 9 fallos; el máximo es 3»)
      → CTA específico: «Repasar mis fallos en Bali AI»  (utm_campaign por ubicación)
        → ficha de Play → instalación → onboarding → paywall
```

La web no debe intentar vender la app en el primer pantallazo de una página de tema: debe resolver
la duda y vender en el resultado. Las popups a pantalla completa en móvil penalizan en Google
(*intrusive interstitials*): usa solo la barra fija y los CTA en línea.

### 6.2 Expectativas: lo que más mueve tu ranking en Play

Con paywall duro, cada instalación que se sorprende con el precio es una desinstalación y quizá una
reseña de 1 estrella. **La suscripción no tiene periodo de prueba** (confirmado), así que ningún botón
puede decir «Pruébala gratis». La nota del héroe deja claro el modelo:
`Android · Suscripción dentro de la app · Practica gratis en la web` (aplicado). Lo gratis es la web:
mini test, simulacro, calculadora y temario.

(La pregunta «¿Bali AI es gratis?» la quitaste de la FAQ. Es la duda nº 1 de quien busca una app;
si la vuelves a poner, la respuesta honesta es: descarga gratuita, para usarla hace falta la
suscripción y en la web puedes practicar gratis sin cuenta.)

### 6.3 Android: botón del iPhone fuera del primer pantallazo

En el héroe móvil, «iPhone, muy pronto» ocupa un botón a ancho completo que no sirve a quien está en
Android. Añade en `js/home.js`:

```js
var esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var esAndroid = /Android/i.test(navigator.userAgent);
document.documentElement.classList.add(esIOS ? 'es-ios' : esAndroid ? 'es-android' : 'es-escritorio');
```

```css
.es-android .inicio-botones .boton-pronto { display: none; }
```

### 6.4 iPhone: no perder la visita

Hoy un visitante de iPhone llega a un botón de Google Play que no le sirve. Con la clase `es-ios`
de arriba, cambia el destino de los CTA a lo que sí puede hacer:

```js
if (esIOS) {
  document.querySelectorAll('.mobile-download, .inicio-botones .boton-naranja').forEach(function (a) {
    a.href = 'test-dgt-gratis.html';
    a.removeAttribute('target');
    a.lastChild.textContent = 'Haz el test DGT gratis';
  });
  var aviso = document.createElement('a');
  aviso.className = 'inicio-escuelas';
  aviso.href = 'mailto:appbaliai@gmail.com?subject=' + encodeURIComponent('Avísame cuando Bali AI salga en iPhone');
  aviso.innerHTML = '<strong>¿Tienes iPhone?</strong> Te aviso cuando salga en la App Store →';
  document.querySelector('.inicio-nota').after(aviso);
}
```

Uso `mailto` a propósito: un formulario de terceros sería un nuevo encargado de tratamiento que
tendrías que declarar en `privacidad.html`.

### 6.5 Bucle de compartir el resultado por WhatsApp

En `js/test.js`, tras calcular `score`, añade un enlace que convierte cada resultado en una visita nueva:

```js
var share = document.getElementById('practice-share');
var texto = 'He sacado ' + score + '/' + questions.length + ' en el test DGT de Bali. ¿Te atreves? ' + location.origin + '/test-dgt-gratis.html';
share.href = 'https://wa.me/?text=' + encodeURIComponent(texto);
```

```html
<a id="practice-share" class="btn-hero-secondary" target="_blank" rel="noopener">Retar a un amigo por WhatsApp</a>
```

(La `og:image` del mini test ya es un JPG 1200×630, así que la vista previa en WhatsApp sale bien.)

### 6.6 Prueba social sin inventar

- Muestra la **valoración real de Google Play** como texto, actualizada a mano, cuando tengas
  al menos ~30 reseñas: `★ 4,6 en Google Play (52 valoraciones)` con enlace a la ficha. No en el schema.
- Capturas reales (ya las tienes) > cifras. Testimonios solo con nombre de pila, ciudad y permiso
  por escrito.
- Cuando la app pueda contarlo de forma verificable (por ejemplo, un evento «he aprobado el teórico»
  en la app), publica el dato con su fuente.

---

## 7. Medición (sin esto no sabes qué trae instalaciones)

Desde esta rama, cada botón a Play lleva `utm_source=web` y un `utm_campaign` por ubicación:

| `utm_campaign` | Dónde |
| --- | --- |
| `home-hero`, `home-menu`, `home-drive`, `home-barra-movil` | Portada |
| `test-resultado`, `test-barra-movil` | Mini test |
| `temario-quiz`, `temario-progreso`, `temario-widget` | Temario |
| `cta-final`, `footer` | Bloques compartidos de todas las páginas |

- **Play Console → informes de rendimiento de la ficha de Play Store**: tienen las dimensiones
  *UTM source* y *UTM campaign*; filtra por `web` y desglosa por campaña. (Google avisa de que desde
  julio de 2026 esos informes cuentan clics en vez de adquisiciones: compruébalo en tu consola.)
- **Firebase Analytics** (ya integrado en la app): el `referrer` llega por Install Referrer y debería
  aparecer como campaña en `first_open`. Compruébalo con una instalación de prueba desde un enlace
  etiquetado; si llega, puedes medir por campaña cuántos pasan el paywall.
- **Search Console**: da de alta la propiedad de dominio `apruebaconbali.app` (verificación por TXT
  en el DNS; si prefieres prefijo de URL con etiqueta HTML, pon el token en la variable
  `GOOGLE_SITE_VERIFICATION` de Vercel) y envía `https://apruebaconbali.app/sitemap.xml`. Revisa cada semana: consultas por página, CTR y posición media de cada clúster de la sección 3.

---

## 8. Autoridad off-page sin presupuesto

En orden de retorno por hora invertida:

1. **Dominio propio + Search Console + Bing Webmaster Tools** (2.4 y 7). Requisito previo de todo lo demás.
2. **Enlace desde la ficha de Google Play**: en Play Console → *Ficha de Play Store → Detalles de contacto → Sitio web*,
   pon la web. Es el enlace más fácil y más relevante que vas a conseguir.
3. **Listas de «mejores apps para el teórico»**: hay artículos vivos que se actualizan cada año
   (por ejemplo [tuapppara.com](https://tuapppara.com/aplicaciones/android/test-conducir/) y
   [Mapfre Motor](https://www.motor.mapfre.es/consejos-practicos/seguridad-vial/5-apps-sacarte-carnet-conducir/)).
   Escribe al autor con lo que te diferencia (tutor con IA, veredicto de preparación) y el enlace a la ficha.
   Plantilla:

   > Asunto: App para el teórico DGT con tutor con IA, para vuestra lista de 2027
   >
   > Hola, {nombre}: he visto vuestro artículo «{título}». Hago Bali AI, una app Android para el
   > teórico del permiso B. Lo que no hace ninguna de la lista: un tutor con IA al que preguntar
   > cualquier duda y un cálculo de la probabilidad de aprobar a partir de tus simulacros. Si os
   > encaja para la actualización de 2027, os paso capturas y acceso completo para probarla.
   > Ficha: {url de Play}. Web: {url}. Gracias, {firma}

4. **Autoescuelas**: ya tienes el gancho comercial. Pide que enlacen el mini test o la calculadora
   desde su web como recurso para sus alumnos. Código para pegar:

   ```html
   <p><a href="https://apruebaconbali.app/test-dgt-gratis.html">Test DGT gratis de 10 preguntas</a>
   y <a href="https://apruebaconbali.app/aprendizaje.html">temario del permiso B</a>, de Bali AI.</p>
   ```

5. **Datos propios para prensa (el mayor imán de enlaces)**: los medios de motor publican sobre el
   teórico cada semana (Motor16, Carwow, RACE, coches.com, Vozpópuli). Con los resultados agregados y
   anónimos de los simulacros de la app (Firestore), un estudio del tipo «Las 10 preguntas del teórico
   que más se fallan» es noticia y lleva enlace. Solo con datos que puedas enseñar y de forma agregada.
6. **Centros educativos**: profesores de ESO/FP que dan seguridad vial y bibliotecas municipales
   enlazan recursos gratuitos. Ofrece el temario web como material de clase.
7. **Comunidades** (Reddit r/askspain, Forocoches, grupos de Facebook de autoescuela): responde
   dudas concretas del teórico con la explicación completa y el enlace al tema solo cuando aporte. Nada de spam.
8. **Vídeo corto (TikTok, Shorts, Reels)**: el público tiene 17–20 años y busca allí. Formato:
   «¿Quién pasa primero?» con un esquema de la página de tema, 15 s, Bali como narrador y el enlace
   en la bio al tema. Los Shorts aparecen en la SERP de Google y alimentan las búsquedas de marca.
9. **Ficha de Play (ASO)**: el 1 de enero cambia «2026» por «2027» en el título de la ficha
   («Bali AI: Test DGT 2026 con IA») y usa en la descripción corta las mismas palabras que el H1 de la web.

---

## 9. Hoja de ruta

| Cuándo | Qué | Esfuerzo |
| --- | --- | --- |
| Esta semana | Revisar y fusionar las fases 1 y 2 · Search Console del dominio + sitemap · Sitio web en Play Console (`https://apruebaconbali.app`) | 2 h |
| Semana 2 | Títulos de tema y H2 del test (2.1) · Android/iPhone en el héroe (6.3, 6.4) · FAQ del mini test (5.2) | 1 día |
| Semanas 3–4 | Calculadora (4.2) · Simulacro de 30 preguntas (4.1) · Font Awesome a SVG y datos por bloque (2.2) | 3–4 días |
| Mes 2 | Señales programáticas, primero las 15 más buscadas (4.3) · `/autoescuelas.html` (4.4) · Outreach a listas (8.3) | 1 semana |
| Mes 3 | Estudio de datos para prensa (8.5) · Página de novedades del examen · Vídeos cortos | continuo |

KPI por orden de importancia: **instalaciones con `utm_source=web` que pasan el paywall** (Firebase) →
clics a Play por `utm_campaign` (Play Console) → clics orgánicos por clúster (Search Console) → posición media.

---

## Fuentes consultadas

- Formato del examen y novedades de 2026: [DGT, requisitos y presentación a examen](https://www.dgt.es/nuestros-servicios/permisos-de-conducir/obtener-un-nuevo-permiso-de-conducir/requisitos-preparacion-y-presentacion-a-examen/), [Motor16](https://www.motor16.com/las-ultimas-noticias/examen-teorico-conducir-dgt/), [RACE](https://www.race.es/cambios-teorico-coche), [Carwow](https://www.carwow.es/noticias/6260/examen-teorico-dgt-cambios-videos-riesgo), [Vozpópuli](https://www.vozpopuli.com/motor/aviso-de-la-dgt-estos-son-los-cambios-en-el-examen-teorico-de-conducir-este-2026.html).
- Competencia: [PracticaTest](https://practicatest.com/tests/permiso-B), [Todotest (App Store)](https://apps.apple.com/app/todotest/id488225258), [Test de conducir 2026 (Play)](https://play.google.com/store/apps/details?id=com.test.dgt), [Aptorr (Play)](https://play.google.com/store/apps/details?id=com.aptorr.app), [TraficoTest (App Store)](https://apps.apple.com/app/id6742774337).
- Datos estructurados: [Google, FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage), [Google, cambios de HowTo y FAQ (2023)](https://developers.google.com/search/blog/2023/08/howto-faq-changes), [Search Engine Journal, retirada de las FAQ](https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/), [Google, Software App](https://developers.google.com/search/docs/appearance/structured-data/software-app?hl=es-419).
- Atribución en Play: [Play Console, adquisición y UTM](https://support.google.com/googleplay/android-developer/answer/9859173).
