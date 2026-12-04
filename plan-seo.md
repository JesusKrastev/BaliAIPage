# Plan de SEO de Bali AI

Revisión: 4 de diciembre de 2026. No se publica (la build no lo copia a `dist/`).

**Objetivo:** visitas orgánicas de gente que se está sacando el permiso B en España, convertidas en
descargas de la app en Google Play. El tráfico de conductores que no están preparando el examen no
cuenta como éxito.

## Resumen

- **La base técnica está bien.** El HTML es estático y el contenido viene ya renderizado. Cada página
  tiene título y canonical propios y un solo H1, y hay sitemap. Lighthouse da 100 en SEO.
- **El problema es otro: casi no hay nada que hacer en la web.** Son 15 páginas y un único test de
  10 preguntas. En este nicho ganan las webs donde se hacen tests de verdad, con cientos de
  preguntas, tests por temas y simulacros.
- **Lo que más va a mover la aguja, por orden:**
  1. Dominio propio, antes de conseguir enlaces.
  2. Convertir la web en un sitio donde se hacen tests (por tema y simulacro), con la app como sitio
     donde se guardan los fallos.
  3. Medir qué descargas vienen de la web.
  4. Hacer marca fuera de la web: autoescuelas y vídeo corto.
- **Lo que no compensa:** artículos para preguntas que ya responde el AI Overview, páginas por ciudad,
  contenido generado en serie y el schema de FAQ o de cuestionario.

## 1. Diagnóstico

Auditoría del `dist/` que genera `npm run build` (lo mismo que se publica). Desde la sesión no se
podía abrir la web en producción, así que los datos de rendimiento son de laboratorio en local.

### Lo que ya está bien

- Contenido en el HTML, sin depender de JavaScript para verse (unas 800 palabras por tema).
- Títulos de 43 a 57 caracteres y descripciones de 142 a 162, todos distintos.
- Canonical propio en todas las páginas, `robots.txt` abierto, sitemap con todas las URLs.
- `MobileApplication`, `Organization`, `WebSite` y `BreadcrumbList` en JSON-LD.
- Cada tema enlaza a los demás y lleva un mini test de 6 preguntas.
- `build/verificar-seo.js` comprueba en cada build canonical, metadatos, JSON-LD y enlaces.

### Problemas, por impacto

**1. Dominio `baliaipage.vercel.app` (impacto alto).**
John Mueller (Google) avisó en enero de 2026 de que los subdominios de hosting gratuito atraen mucho
spam y contenido de poco esfuerzo, y que eso hace el SEO más difícil. Además pesan dos cosas:

- Una URL de Vercel transmite poca confianza en un tema de seguridad vial.
- Toda la autoridad que se gane ahora habrá que migrarla después.

*Arreglo:* comprar un dominio propio (un `.es` cuesta pocos euros al año) y configurarlo en Vercel.
`data/site.js` ya lee `SITE_URL`. Después:

- Añadir en `vercel.json` una redirección 301 condicionada al host `baliaipage.vercel.app`.
- Dar de alta el dominio en Search Console.
- Si el dominio es `baliai.es`, cambiar la regla de `build/verificar-seo.js` que hoy lo rechaza.

Hacerlo **antes** de pedir enlaces a autoescuelas.

**2. Poco que hacer en la web (impacto alto).**
Lo único interactivo es `test-dgt-gratis.html` (10 preguntas) y las 6 preguntas de cada tema.
Búsquedas como "test dgt" son transaccionales: la gente quiere hacer un test, no leer.

- Aleyda Solis, analizando el core update de mayo de 2026: en las búsquedas transaccionales ganaron
  los sitios donde se completa la tarea.
- Cyrus Shepard estudió más de 400 sitios: el 83,7 % de los que ganaron tráfico permitían completar
  la tarea, frente al 50,2 % de los que perdieron. Es una correlación, no una prueba de causa.
- La competencia (PracticaTest, Todotest, TigerTest, testdgt.eu…) tiene tests por tema, simulacros
  y repaso de fallos.

*Arreglo:* fase 2.

**3. Títulos que atraen a conductores, no a alumnos (impacto medio).**
La baliza V16 y los puntos del carnet los busca cualquier conductor. Eso da impresiones que no
acaban en descargas. Los títulos afectados:

- "Puntos del carnet: cuáles te quitan y cuáles no"
- "Mantenimiento del coche y baliza V16"
- "Tasas de alcohol y drogas al volante DGT"

*Arreglo:* añadir la intención de examen ("…en el examen teórico DGT", "permiso B", "conductor
novel"). Los títulos de los temas están en `build/generar-paginas-aprendizaje.js`. Cambiar también
el H1 del hub `aprendizaje.html` ("El temario DGT, a la manera de Bali") por uno con la búsqueda:
"Temario del examen teórico DGT (permiso B)".

**4. Sin fuentes, autor ni fecha de revisión (impacto medio).**
Solo 2 de los 12 temas enlazan al BOE o a la DGT, y ninguna página dice quién la escribe ni cuándo
se revisó. Según Lily Ray, el E-E-A-T es reputación externa, así que esto no posiciona por sí solo.
Pero en un tema de seguridad es lo mínimo, y ayuda a que la IA cite la página.

*Arreglo:*

- Añadir `fuentes` y `revisado` a cada bloque de `data/aprendizaje.js` y mostrarlos al final.
- Crear una página "Quién hace Bali AI" con la persona real detrás de la app y un contacto.

**5. Los mismos H2 genéricos en los 12 temas (impacto bajo-medio).**
Los 12 temas repiten "Esquema", "Trucos para no olvidarlo" y "Confusiones típicas". AI Mode y AI
Overviews citan fragmentos concretos de una página (Mike King lo llama "query fan-out"). Un H2 como
"¿Quién tiene prioridad en una rotonda?" encaja con lo que se pregunta; "Esquema", no.

*Arreglo:* en el render compartido `js/aprendizaje-detalle.js`, con el texto del H2 sacado de
`data/aprendizaje.js`.

**6. Rendimiento en móvil (impacto medio: el público estudia desde el móvil).**
Lighthouse móvil, en local:

| Página | Rendimiento | LCP | CLS |
|---|---|---|---|
| Portada | 80 | 5,1 s | 0 |
| Tema (intersecciones) | 73 | 5,6 s | 0,14 |
| Test gratis | 88 | 3,8 s | 0 |

Causas:

- Font Awesome entero, cargado desde cdnjs, bloquea el render en 14 páginas para unos veinte iconos.
- `styles.css` (44 KB) y `home.css` también bloquean el render.
- En los temas, `#detalleContenido` se desplaza al hidratarse (la causa exacta está por confirmar).
- Hay imágenes más grandes que el tamaño al que se muestran (unos 210-240 KB de ahorro posible).
- El favicon `img/bali.png` pesa 333 KB.

Lighthouse también pide comprimir el texto, pero eso ya lo hace Vercel en producción.

*Arreglo:* fase 1. Confirmar antes con PageSpeed Insights sobre la URL publicada.

**7. No se sabe qué descargas vienen de la web (impacto alto para decidir).**
Los enlaces a Google Play no llevan el parámetro `referrer`. Tampoco hay verificación de Search
Console en el HTML. Si la propiedad no existe, hay que crearla. Ojo: en `*.vercel.app` no se puede
usar la propiedad de dominio (pide DNS), solo la de prefijo de URL.

*Arreglo:* añadir a cada enlace a Play
`&referrer=utm_source%3Dweb%26utm_medium%3Dorganic%26utm_campaign%3D<página>`. Play Console muestra
las referencias de terceros por `utm_source` y `utm_campaign`. La URL de Play está repetida en:

- `data/site.js`
- `js/aprendizaje-detalle.js`
- `build/plantillas.js`
- `build/generar-paginas-aprendizaje.js`

**8. Detalles (impacto bajo).**

- El sitemap solo tiene `lastmod` en 2 URLs, y es de octubre. Hay que poner la fecha real en todas o
  quitarlo.
- Al hub `aprendizaje.html` le falta el JSON-LD de `BreadcrumbList`.
- Las 13 páginas con `FAQPage` ya no tendrán resultados enriquecidos: Google los dejó de mostrar en
  todas las webs el 7 de mayo de 2026. Conviene mantener las FAQ visibles y no añadir más schema de
  ese tipo.
- No hay que copiar la nota de Google Play a un `aggregateRating`: las directrices de Google no
  permiten marcar valoraciones recogidas en otras webs.

## 2. Estrategia

### Qué busca la gente y qué página le corresponde

No hay volúmenes de búsqueda fiables desde aquí. El orden es por intención y hay que validarlo con
Keyword Planner (da rangos gratis) y, pasadas 4-8 semanas, con Search Console.

| Intención | Ejemplos de búsqueda | Página | Prioridad |
|---|---|---|---|
| Hacer tests | test dgt, test dgt gratis, test permiso b, test dgt online | hub de tests (evolución de `test-dgt-gratis.html`) | Máxima |
| Test de un tema | test señales de tráfico, test prioridad de paso, test rotondas | un test por bloque (nuevo) | Máxima |
| Simulacro | simulacro examen teórico dgt, examen dgt 30 preguntas | simulacro (nuevo) | Alta |
| Elegir app | app test dgt, mejor app para el teórico, app para aprobar el carnet | portada y ficha de Play | Alta |
| Duda concreta de examen | quién tiene prioridad en una rotonda, distancia de seguridad examen, tasa de alcohol conductor novel | los 12 temas, reforzados | Media |
| Novedades del examen | nuevas señales DGT examen, catálogo de señales 2025 | página nueva | Media (validar) |
| Cómo es el examen | cuántas preguntas tiene el teórico, cuántos fallos se permiten | una página corta | Baja: la responde el AI Overview |

**Excluir** (atraen conductores que no van a descargar): multas, consultar puntos, cursos de
recuperación de puntos, cita previa, renovar el carnet y comprar una baliza V16.

### Por qué tests y no artículos

- **Google premia completar la tarea** en las búsquedas transaccionales: es lo que encontraron
  Shepard y Aleyda Solis (apartado 1, punto 2).
- **El AI Overview se come los clics informativos.** Ahrefs midió que la primera posición pierde
  alrededor de un 58 % de CTR cuando hay un AI Overview. En el estudio de Kevin Indig sobre AI Mode,
  la mediana de clics hacia otras webs fue cero. "¿Cuántos fallos se permiten?" se responde sin
  entrar en ninguna web; un test no se puede hacer dentro de un AI Overview.
- **El embudo sale solo:** el test de la web no guarda tus fallos y la app sí. Ese es el argumento
  de descarga.

### Qué no hacer

- **Páginas por ciudad** ("test DGT Madrid"): el examen es el mismo en toda España, así que serían
  páginas puerta.
- **Cientos de páginas casi iguales generadas en serie:** Google lo trata como "scaled content
  abuse" en su política de spam, da igual que las haga una IA o una persona.
- **Reabrir un blog genérico.**
- **Schema de FAQ o de cuestionario para conseguir resultados enriquecidos:** Google dejó de mostrar
  los de FAQ en mayo de 2026 y los de "practice problems" en enero de 2026.
- **Comprar enlaces.**

## 3. Plan por fases

### Fase 0. Decisiones y alta en herramientas (sin código)

- [ ] Decidir y comprar el dominio.
- [ ] Search Console: crear la propiedad (de dominio si hay dominio propio; si no, de prefijo de URL
      con meta etiqueta) y enviar `sitemap.xml`.
- [ ] Bing Webmaster Tools: importar el sitio desde Search Console. Tiene un informe de citas en
      Copilot.
- [ ] Keyword Planner: sacar los rangos de la tabla del apartado 2.
- [ ] Play Console: ver en el informe de adquisición qué búsquedas dentro de Play traen
      instalaciones. Auditar la ficha con la skill `aso`.

### Fase 1. Arreglos técnicos y on-page

- [ ] Parámetro `referrer` con UTM en todos los enlaces a Play.
- [ ] Títulos, descripciones y H1 con intención de examen (apartado 1, punto 3).
- [ ] H2 en forma de pregunta en los temas.
- [ ] Fuentes oficiales, fecha de revisión y autor en cada tema, y la página "Quién hace Bali AI".
- [ ] Quitar Font Awesome (iconos en SVG inline), arreglar el CLS de los temas, `srcset` y tamaños
      de imagen, favicon ligero.
- [ ] `lastmod` real en el sitemap.
- [ ] Con dominio propio: `SITE_URL`, redirección 301 por host y regla de `verificar-seo.js`.

### Fase 2. El activo principal: tests en la web

- [ ] Hub de tests con un test por bloque del temario: 20-30 preguntas por test, cada una con su
      explicación y un enlace a la teoría.
- [ ] Simulacro con el formato real del examen (30 preguntas, 30 minutos, aprobado con 3 fallos como
      máximo), igual que el modo examen de la app.
- [ ] Al terminar, mostrar los fallos y explicar que en la app se guardan y Bali los vuelve a
      preguntar. Botón a Play con su `referrer`.
- [ ] No publicar el banco entero: la app tiene que seguir aportando algo más (repaso adaptativo,
      historial, chat).
- [ ] Antes de publicar, comprobar en el repo de la app de dónde salen las preguntas. Solo preguntas
      propias o con derechos claros, nunca copiadas de otras webs. La app manda.

### Fase 3. Contenido diferencial, midiendo

- [ ] **Señales.** Empezar por las nuevas o rediseñadas del catálogo de 2025 (Real Decreto 465/2025)
      y por las parejas que más se confunden. Primero 20-40 páginas buenas, no 400, y ampliar solo si
      Search Console muestra impresiones. La skill `programmatic-seo` sirve para la plantilla y el
      control de calidad.
- [ ] **"Examen teórico DGT: cómo es".** Una página corta, con fuentes, que haga de hub de enlaces
      internos.
- [ ] **"Las preguntas que más se fallan".** Cuando la app tenga datos suficientes, con datos propios
      anonimizados y solo con cifras verificables. Es el tipo de contenido que cita la prensa.

### Fase 4. Marca y enlaces (continuo)

- [ ] **Autoescuelas.** Cada una que use Bali AI y la enlace desde su web aporta un enlace del sector
      y una mención. Hacer una página de autoescuelas con material listo para ellas.
- [ ] **Vídeo corto** (TikTok, Shorts, Reels), por ejemplo "la pregunta trampa del día" con Bali. Es
      donde está el público. Según Ahrefs (diciembre de 2025), las menciones en YouTube son lo que
      más correlaciona con aparecer en respuestas de IA.
- [ ] **Foros y Reddit:** responder dudas de verdad, sin spam.

## 4. Cómo medir

- **Search Console:** impresiones y clics de búsquedas que no son de marca y llevan test, examen,
  teórico o permiso. Tiene un filtro de marca desde noviembre de 2025.
- **Play Console:** referencias de terceros por `utm_campaign` (qué página trae descargas) y términos
  de búsqueda dentro de Play.
- **Vercel Analytics** (ya instalado): clics en los botones de descarga.
- **Frecuencia:** revisarlo cada mes. En una web nueva, el SEO tarda meses en notarse y nadie puede
  garantizar posiciones.

## 5. Herramientas gratuitas

| Herramienta | Qué da gratis | Uso aquí |
|---|---|---|
| Google Search Console | Búsquedas reales, indexación, Core Web Vitals | Imprescindible. La fuente principal de keywords en cuanto haya impresiones |
| Google Keyword Planner | Rangos de volumen (p. ej. 1K-10K) con una cuenta de Ads sin gasto | Ordenar las keywords de España por tamaño |
| Google Trends | Interés relativo en el tiempo | Ver la estacionalidad (hipótesis por comprobar) |
| PageSpeed Insights | Datos de campo (CrUX) y laboratorio | Confirmar LCP, CLS e INP en producción |
| Rich Results Test | Valida el JSON-LD | Comprobar `MobileApplication` y `BreadcrumbList` |
| Bing Webmaster Tools | Importa desde Search Console. Informe de citas en Copilot y Bing | Los únicos datos propios de citas en IA |
| Ahrefs Webmaster Tools | Auditoría y backlinks de tus sitios verificados | Auditoría técnica mensual y enlaces que entran |
| Screaming Frog | Rastreo de hasta 500 URLs | De sobra para todo el sitio |
| Google Play Console | Adquisición por término de búsqueda, experimentos de ficha, fichas personalizadas | Lo que más rinde: ASO y medir la web |
| Semrush, Ubersuggest, AnswerThePublic | Unas pocas consultas al día (límites según terceros) | Mirar competidores y preguntas long tail de vez en cuando |

## 6. Fuentes

Salen de la investigación web de esta sesión. developers.google.com no se podía abrir desde aquí,
así que lo de Google viene de su documentación vía buscador y de medios que la citan. Tres datos de
los que dependen recomendaciones (fin del FAQ, aviso sobre subdominios y estudio de Shepard) se
contrastaron en varias fuentes.

**Google**

- Políticas de spam ("scaled content abuse"): https://developers.google.com/search/docs/essentials/spam-policies
- Funciones de IA en la búsqueda: https://developers.google.com/search/docs/appearance/ai-features
- Fin de los resultados de FAQ (7 de mayo de 2026): https://www.seroundtable.com/google-drops-faq-rich-results-41298.html
- Fin de "practice problems": https://www.seroundtable.com/google-drops-practice-problems-structured-data-help-docs-40705.html
- Mueller sobre subdominios gratuitos: https://www.searchenginejournal.com/googles-mueller-free-subdomain-hosting-makes-seo-harder/565249/
- Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals

**Especialistas y estudios**

- Cyrus Shepard, más de 400 sitios: https://www.searchenginejournal.com/what-400-sites-reveal-about-organic-traffic-gains/571632/
- Aleyda Solis, core update de mayo de 2026: https://www.aleydasolis.com/en/ai-search/google-may-2026-core-update-analysis-intent-market-fit-and-source-type-drove-the-biggest-visibility-shifts
- Lily Ray sobre E-E-A-T y búsqueda con IA: https://peec.ai/blog/the-future-of-seo-and-ai-search-a-conversation-with-lily-ray
- Marie Haynes, core update de junio de 2025: https://www.mariehaynes.com/analyzing-pages-that-improved-following-the-june-2025-core-update/
- Kevin Indig, comportamiento en AI Mode: https://www.growth-memo.com/p/what-our-ai-mode-user-behavior-study
- Mike King, cómo funciona AI Mode: https://ipullrank.com/how-ai-mode-works
- Ahrefs, AI Overviews y CTR: https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/
- Ahrefs, menciones de marca y AI Overviews: https://ahrefs.com/blog/ai-overview-brand-correlation/

## 7. Skills instaladas

Están en `.agents/skills/` (con enlace desde `.claude/skills/`) y leen el contexto de
`.agents/product-marketing.md`. Las cifras de instalaciones son de agregadores de skills.sh y
aproximadas.

| Skill | Origen | Para qué aquí |
|---|---|---|
| `seo-audit` | coreyhaines31/marketingskills (la más instalada de SEO, unas 240.000) | Repetir esta auditoría |
| `ai-seo` | ídem (unas 153.000) | AI Overviews, ChatGPT y Perplexity |
| `programmatic-seo` | ídem (unas 152.000) | Plantillas de señales y de tests sin caer en contenido fino |
| `schema` | ídem | JSON-LD |
| `site-architecture` | ídem | Estructura de URLs del hub de tests |
| `aso` | ídem | Ficha de Google Play |
| `competitors` | ídem | Páginas de comparación, si algún día compensan |
| `content-strategy`, `copywriting`, `marketing-psychology` | ídem (ya estaban) | Textos y planificación |
| `performance`, `core-web-vitals` | addyosmani/web-quality-skills (Addy Osmani, equipo de Chrome) | Fase 1: rendimiento |

No se instaló AgriciDaniel/claude-seo: es una suite grande, con subagentes, que solapa con estas.
