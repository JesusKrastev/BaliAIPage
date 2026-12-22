# build

## Overview

Scripts de Node que convierten [`../data/README.md`](../data/README.md) en el sitio
estático y lo publican en `dist/` (el `outputDirectory` de `vercel.json`). La única
dependencia declarada es `sharp`. `verificar-interfaz.js` también usa `playwright`, que no
está en `package.json`. Las páginas se escriben con plantillas de texto, sin framework.

## Interface

`npm run prebuild` (imágenes, solo cuando cambian):

- `preparar-recursos-app.js`: `app-sources/<name>.png` → `img/app/<name con guiones>.webp`.
  Las portadas (`*_cover`) salen a 960 px de ancho y el resto a 640 px. También convierte las
  capturas reales de `app-sources/pantallas/<name>.jpeg` (720×1600): recorta la barra de estado
  y los botones del sistema y las publica a 560 px en `img/app/pantallas/<name>.webp`. Y saca de
  `img/bali.png` los iconos del navegador: `img/favicon-48.png` y `img/apple-touch-icon.png` (180 px).

`npm run build` (en este orden):

1. `generar-home.js` → `index.html`
2. `generar-autoescuelas.js` → `autoescuelas.html`
3. `generar-examen.js` → `examen-teorico-dgt.html` y `suspender-examen-teorico.html`. Los textos van
   en el propio archivo; la fecha «Revisado el…» es `site.lastmod[ruta]` o `site.reviewed`.
4. `generar-senales.js` → `senales-de-trafico.html` y `senales/<slug>.html` (`data/senales.js`)
5. `generar-descargar.js` → `descargar.html`: los dos botones de tienda para la bio de TikTok e Instagram.
   Es oculta: `noindex`, fuera del sitemap y sin enlaces desde el sitio. `vercel.json` la sirve en `/descargar`;
   con `?de=tiktok` (o cualquier `[a-z0-9-]`) la campaña de Google Play pasa a `descargar-tiktok`.
6. `generar-seo.js` → escribe `sitemap.xml` y `robots.txt`, borra `dist/` y copia allí la publicación.
   Antes reescribe estas páginas:
   - `index.html`: `<title>`, las metas `description`/`og:*`/`twitter:*`, el JSON-LD
     `MobileApplication`, `<h4>` → `<h3>`, y la FAQ.
   - `privacidad.html`, `terminos.html` y `eliminar-cuenta.html`: navbar y footer.
7. `optimizar-html.js` → añade `width`/`height` a cada `<img>` de `dist/**/*.html` y fuerza
   `fetchpriority="high" loading="eager"` en `.hero-mascot` y `.senal-hero`.
   A cada imagen que casa con una de sus `REGLAS` le añade `srcset` y `sizes`, con copias `.webp`
   reducidas (`<nombre>-<ancho>w.webp`, solo en `dist/`). Las `REGLAS` copian el ancho con que
   `styles.css` y `home.css` pintan cada imagen: si cambias uno en el CSS, cámbialo allí.
8. `verificar-seo.js` → comprueba `dist/` (también como `npm run seo:check`)

Módulos compartidos:

- `plantillas.js`: `{ paginaBase(o), migas(items, pre), navbarHtml(activo), footerHtml(), ctaHtml(campaign, senales),
  playHref(campaign), iosAttrs(href, texto), APP_STORE, TEXTO_APP_STORE, MAILTO_AUTOESCUELA, PLAY_ICON, APPLE_ICON }`.
  `playHref` es `site.playLink` escapado para un atributo HTML. `paginaBase` monta el documento
  completo de las páginas interiores generadas (head, Open Graph, JSON-LD, navbar, CTA, footer, scripts) y
  `migas` devuelve las migas de pan visibles y su `BreadcrumbList`. `iosAttrs` añade
  `data-ios-href`/`data-ios-text`: en iPhone, `js/nav.js` cambia ese botón de Google Play por otro
  destino. `APP_STORE` es `site.appStoreUrl` (sin UTM). El CTA lleva los botones de Google Play (oculto en iPhone) y de App Store (oculto en Android).
- `iconos.js`: `{ enLinea(html, archivo), svg(nombre, extra) }`. Sustituye
  Font Awesome por SVG en línea con los trazados de `data/iconos.js`: `generar-seo.js` llama a
  `enLinea` con cada HTML publicado.

Otros:

- `verificar-interfaz.js`: QA con Playwright. No forma parte de ningún script de npm.
- `extraer-iconos.js`: regenera `data/iconos.js` desde el paquete `@fortawesome/fontawesome-free`
  descargado aparte (instrucciones en el propio archivo). Ejecútalo al usar un icono nuevo:
  la build falla si un `fa-*` no tiene trazado.

## Invariants

- `plantillas.js` genera rutas con `../` para páginas que están a un nivel de profundidad. Para
  las páginas de la raíz, `generar-home.js`, `paginaBase` y `generar-seo.js` quitan ese `../`.
  Los enlaces a la portada son la excepción: van siempre a `/` o `/#sección`, nunca a `index.html`,
  y valen en cualquier nivel.
- `generar-seo.js` debe ir después de los generadores de contenido. Sustituye las regiones
  `<!-- SEO:<name>:start --> … <!-- SEO:<name>:end -->` (`schema`, `content`) y
  conserva las URLs publicadas.
- `generar-seo.js` publica en `dist/` solo las rutas del sitemap, `descargar.html`, `styles.css`, `home.css`, `robots.txt`,
  `sitemap.xml`, `img/` y `js/`. Antes borra `dist/`, para que una página retirada no siga publicada.
- El `lastmod` del sitemap es el `revisado` de cada señal (la misma fecha que
  muestra) y, en el resto de páginas, `site.lastmod[ruta]` o `site.reviewed`. Las legales no lo
  llevan. `generar-seo.js` lanza un error si una fecha no es `AAAA-MM-DD`.
- `iconos.enLinea` lanza un error si queda un `<i class="… fa-…">` que no sabe convertir o si un
  icono no está en `data/iconos.js`.
- `generar-senales.js` lanza un error si una señal no tiene imagen o enlaza una relacionada
  que no existe.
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
  - `descargar.html` con `noindex`, fuera del sitemap y sin enlaces desde las páginas publicadas;
  - en `dist/` no aparece `https://baliai.es` ni se publican `.agents`, `.git`, `build`,
    `package.json`, `app.md` o `plan-seo.md`.
- `optimizar-html.js` lanza un error si un `<img>` apunta fuera de `dist/`.
- `preparar-recursos-app.js` solo regenera un WebP si falta o si
  es más antiguo que su PNG.

## Side Effects

- Escriben en la raíz `index.html`, `autoescuelas.html`, `descargar.html`, `examen-teorico-dgt.html`,
  `suspender-examen-teorico.html`, `senales-de-trafico.html`,
  `sitemap.xml`, `robots.txt` y `senales/*.html`.
- `generar-seo.js` **borra** `dist/`, lo vuelve a crear y copia allí los archivos. En el HTML publicado sustituye
  `https://baliai.es` por `site.url`, inyecta el preload de `nunito-latin.woff2` y
  `nunito-sans-latin.woff2` (y el de `img/confeti.svg` en las páginas con cabecera de confeti, que
  es su elemento LCP), quita los enlaces vacíos a Instagram y Twitter / X, cambia
  `#opiniones` por `/#juegos`, convierte los iconos a SVG en línea y quita la hoja de
  Font Awesome.
- `optimizar-html.js` reescribe en el sitio los HTML de `dist/` y escribe las copias `-<ancho>w.webp`
  junto a cada imagen de `dist/img/`. Solo rehace las que faltan o son más viejas que la imagen del repo.
- `preparar-recursos-app.js` escribe en `img/app/`, `img/favicon-48.png` e `img/apple-touch-icon.png`.
- `verificar-interfaz.js` abre Chrome sin interfaz contra `http://127.0.0.1:4173`. Si existe
  `QA_SCREENSHOTS`, guarda capturas en esa carpeta.

## Verification

- Run: `npm run build`
- Run: `npm run seo:check` (solo comprueba un `dist/` ya generado)
