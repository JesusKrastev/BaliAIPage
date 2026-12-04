# build

## Overview

Scripts de Node que convierten [`../data/README.md`](../data/README.md) en el sitio
estático y lo publican en `dist/` (el `outputDirectory` de `vercel.json`). La única
dependencia declarada es `sharp`. `verificar-interfaz.js` también usa `playwright`, que no
está en `package.json`. Las páginas se escriben con plantillas de texto, sin framework.

## Interface

`npm run prebuild` (imágenes, solo cuando cambian):

- `comprimir-ilustraciones.js`: convierte `img/aprendizaje/*.png` (sin entrar en `senales/`) a
  `.webp` con calidad 82.
- `preparar-recursos-app.js`: `app-sources/<name>.png` → `img/app/<name con guiones>.webp`.
  Las portadas (`*_cover`) salen a 960 px de ancho y el resto a 640 px. También convierte las
  capturas reales de `app-sources/pantallas/<name>.jpeg` (720×1600): recorta la barra de estado
  y los botones del sistema y las publica a 560 px en `img/app/pantallas/<name>.webp`. Y saca de
  `img/bali.png` los iconos del navegador: `img/favicon-48.png` y `img/apple-touch-icon.png` (180 px).

`npm run build` (en este orden):

1. `generar-home.js` → `index.html`
2. `generar-test.js` → `test-dgt-gratis.html`
3. `generar-simulacro.js` → `simulacro-examen-teorico-dgt.html` (30 preguntas de `data/simulacro.js`
   en el HTML, el banco entero en `#sim-datos` para `js/simulacro.js`)
4. `generar-calculadora.js` → `estoy-preparado-teorico.html` (la tabla de ejemplos se calcula con
   `js/preparacion.js`, el mismo código que usa la calculadora)
5. `generar-autoescuelas.js` → `autoescuelas.html`
6. `generar-senales.js` → `senales-de-trafico.html` y `senales/<slug>.html` (`data/senales.js`)
7. `generar-paginas-aprendizaje.js` → `aprendizaje/<id>.html` (`META`, `metaPara`, `paginaHtml`).
   Cada página lleva en línea solo los datos de su tema (`window.APRENDIZAJE_BLOQUES = [bloque]`).
8. `generar-seo.js` → escribe `sitemap.xml` y `robots.txt` y copia la publicación a `dist/`.
   Antes reescribe estas páginas:
   - `index.html`: `<title>`, las metas `description`/`og:*`/`twitter:*`, el JSON-LD
     `MobileApplication`, `<h4>` → `<h3>`, y la FAQ.
   - `aprendizaje.html`: navbar, footer, CTA, `#bloquesGrid`, las migas visibles con su
     `BreadcrumbList` (región `schema`), y el texto «Aprendizaje — Bali AI» pasa a ser el título SEO.
   - `privacidad.html`, `terminos.html` y `eliminar-cuenta.html`: navbar y footer.
9. `optimizar-html.js` → añade `width`/`height` a cada `<img>` de `dist/**/*.html` y fuerza
   `fetchpriority="high" loading="eager"` en `.hero-mascot`, `.detalle-header-img` y `.senal-hero`.
   A cada imagen que casa con una de sus `REGLAS` le añade `srcset` y `sizes`, con copias `.webp`
   reducidas (`<nombre>-<ancho>w.webp`, solo en `dist/`). Las `REGLAS` copian el ancho con que
   `styles.css` y `home.css` pintan cada imagen: si cambias uno en el CSS, cámbialo allí.
10. `verificar-seo.js` → comprueba `dist/` (también como `npm run seo:check`)

Módulos compartidos:

- `plantillas.js`: `{ paginaBase(o), migas(items, pre), navbarHtml(activo), footerHtml(), ctaHtml(),
  playHref(campaign), iosAttrs(href, texto), AVISO_IPHONE, MAILTO_AUTOESCUELA, PLAY_ICON, APPLE_ICON }`.
  `playHref` es `site.playLink` escapado para un atributo HTML. `paginaBase` monta el documento
  completo de las páginas nuevas (head, Open Graph, JSON-LD, navbar, CTA, footer, scripts) y
  `migas` devuelve las migas de pan visibles y su `BreadcrumbList`. `iosAttrs` añade
  `data-ios-href`/`data-ios-text`: en iPhone, `js/nav.js` cambia ese botón de Google Play por otro
  destino. El CTA incluye el botón de App Store como «Muy pronto» (un `<span>`, no un enlace).
- `iconos.js`: `{ enLinea(html, archivo), escribirRuntime(), svg(nombre, extra) }`. Sustituye
  Font Awesome por SVG en línea con los trazados de `data/iconos.js`: `generar-seo.js` llama a
  `enLinea` con cada HTML publicado y a `escribirRuntime` para generar `js/iconos.js`.

Otros:

- `verificar-interfaz.js`: QA con Playwright. No forma parte de ningún script de npm.
- `extraer-iconos.js`: regenera `data/iconos.js` desde el paquete `@fortawesome/fontawesome-free`
  descargado aparte (instrucciones en el propio archivo). Ejecútalo al usar un icono nuevo:
  la build falla si un `fa-*` no tiene trazado.

## Invariants

- `plantillas.js` genera rutas con `../` para páginas que están a un nivel de profundidad. Para
  las páginas de la raíz, `generar-home.js`, `generar-test.js` y `generar-seo.js` quitan ese `../`.
  Los enlaces a la portada son la excepción: van siempre a `/` o `/#sección`, nunca a `index.html`,
  y valen en cualquier nivel.
- `generar-seo.js` debe ir después de los generadores de contenido. Sustituye las regiones
  `<!-- SEO:<name>:start --> … <!-- SEO:<name>:end -->` (`schema`, `content`) y
  conserva las URLs publicadas.
- `generar-seo.js` publica en `dist/` solo las rutas del sitemap, `styles.css`, `home.css`, `robots.txt`,
  `sitemap.xml`, `img/`, `js/` y `data/aprendizaje-indice.js`, que genera con los campos de las
  tarjetas del índice del temario. Es el único archivo de `data/` que carga el navegador.
- El `lastmod` del sitemap es el `revisado` de cada tema y de cada señal (la misma fecha que
  muestran) y, en el resto de páginas, `site.lastmod[ruta]` o `site.reviewed`. Las legales no lo
  llevan. `generar-seo.js` lanza un error si una fecha no es `AAAA-MM-DD`, y
  `generar-paginas-aprendizaje.js` si un tema no tiene `revisado`.
- `iconos.enLinea` lanza un error si queda un `<i class="… fa-…">` que no sabe convertir o si un
  icono no está en `data/iconos.js`.
- `generar-senales.js` lanza un error si una señal no tiene imagen, apunta a un tema que no existe
  o enlaza una relacionada que no existe. `generar-calculadora.js` lo lanza si el modelo deja de
  dar «todavía no» al caso que comenta el texto bajo la tabla de ejemplos.
- `verificar-seo.js` exige, entre otras cosas:
  - sin URLs repetidas en el sitemap;
  - un solo `<h1>` por página;
  - canonical igual a la URL;
  - ningún enlace a `index.html`: la portada se enlaza como `/`;
  - meta description presente y títulos sin repetir;
  - JSON-LD válido;
  - todos los `href`/`src` internos y anclas existen;
  - todos los `<img>` con `width`/`height`, y que existan las copias de su `srcset`;
  - el `BreadcrumbList` de cada página igual a sus migas visibles;
  - todas las páginas alcanzables desde la portada;
  - la FAQ de `seo.js` visible en la portada;
  - en `dist/` no aparece `https://baliai.es` ni se publican `.agents`, `.git`, `build`,
    `package.json`, `app.md` o `plan-seo.md`.
- `optimizar-html.js` lanza un error si un `<img>` apunta fuera de `dist/`.
- `preparar-recursos-app.js` solo regenera un WebP si falta o si
  es más antiguo que su PNG. `comprimir-ilustraciones.js` procesa cada PNG que encuentra.

## Side Effects

- Escriben en la raíz `index.html`, `test-dgt-gratis.html`, `simulacro-examen-teorico-dgt.html`,
  `estoy-preparado-teorico.html`, `autoescuelas.html`, `senales-de-trafico.html`, `aprendizaje.html`,
  `sitemap.xml`, `robots.txt`, `senales/*.html`, `aprendizaje/*.html` y `js/iconos.js`.
- `generar-seo.js` crea `dist/` y copia allí los archivos. En el HTML publicado sustituye
  `https://baliai.es` por `site.url`, inyecta el preload de `nunito-latin.woff2` y
  `nunito-sans-latin.woff2` (y el de `img/confeti.svg` en las páginas con cabecera de confeti, que
  es su elemento LCP), quita los enlaces vacíos a Instagram y Twitter / X, cambia
  `#opiniones` por `/#juegos`, convierte los iconos a SVG en línea y quita la hoja de
  Font Awesome.
- `optimizar-html.js` reescribe en el sitio los HTML de `dist/` y escribe las copias `-<ancho>w.webp`
  junto a cada imagen de `dist/img/`. Solo rehace las que faltan o son más viejas que la imagen del repo.
- `comprimir-ilustraciones.js` **borra** cada `.png` de `img/aprendizaje/` después de
  convertirlo.
- `preparar-recursos-app.js` escribe en `img/app/`, `img/favicon-48.png` e `img/apple-touch-icon.png`.
- `verificar-interfaz.js` abre Chrome sin interfaz contra `http://127.0.0.1:4173`. Si existe
  `QA_SCREENSHOTS`, guarda capturas en esa carpeta.

## Verification

- Run: `npm run build`
- Run: `npm run seo:check` (solo comprueba un `dist/` ya generado)
