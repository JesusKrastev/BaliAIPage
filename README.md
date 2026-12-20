# BaliAIPage

## System Overview

Landing, páginas legales y contenido SEO de **Bali AI**, una app Android y iPhone para preparar el
teórico de la DGT. Es un sitio estático sin framework ni runtime:

```text
data/*.js ──► build/*.js ──► HTML en la raíz y senales/ ──► dist/ ──► Vercel
                                                              (vercel.json: outputDirectory "dist")
```

En el navegador, `js/` añade la interactividad sobre el HTML ya generado.

## Local Interface & Invariants

La raíz no tiene código fuente propio. Contiene:

- **Escritos a mano:** `styles.css` y `home.css`. `styles.css` define la identidad de toda la web,
  calcada de la app (noche azul, tarjetas de pizarra con relieve, botones 3D naranjas, Nunito,
  confeti de celebración, cabeceras con Bali) y el diseño de las páginas interiores; `home.css`
  añade solo las secciones de la portada. Las ilustraciones salen del repo de la app
  (`build/app-sources/`, registradas en `data/app-assets.js` y `data/app-screens.js`).
- **Escritos a mano y retocados por la build:** las legales `privacidad.html`, `terminos.html` y
  `eliminar-cuenta.html` (`build/generar-seo.js` sustituye su navbar y su footer).
- **Generados:** `index.html`, `autoescuelas.html`, `examen-teorico-dgt.html`,
  `suspender-examen-teorico.html`, `senales-de-trafico.html`, `senales/*.html`,
  `sitemap.xml` y `robots.txt`. Se cambian en `data/` o `build/`, no a mano.
- `vercel.json` publica `dist/`, cachea `/img/(.*)` durante 7 días y redirige a la portada las URLs
  del antiguo blog (`/blog` y `/blog/*`), que se retiró el 2026-11-26, y las del temario web, el
  mini test, el simulacro y la calculadora, que se retiraron el 2026-12-13.
- `package.json` define `prebuild`, `build` y `seo:check`. La única dependencia declarada es `sharp`.

## Subdirectories & System Boundaries

- data: [./data/README.md](./data/README.md). Contenido como módulos CommonJS: señales,
  SEO de portada, `site.url` / `playUrl` y alt de las
  ilustraciones de la app.
- build: [./build/README.md](./build/README.md). Preparación de imágenes con `sharp`,
  generadores de HTML, publicación en `dist/` y verificación SEO.
- js: [./js/README.md](./js/README.md). Scripts del navegador para el menú y las
  animaciones de la portada.
- Solo recursos, sin contrato: `img/` (WebP, fuentes, señales, `og-bali.jpg` para redes), `senales/`
  (HTML generado) y `dist/` (salida, ignorado por git).

## Global Invariants

- La app manda: si la web promete algo que la app no hace, se corrige la web.
- El origen del sitio sale de `data/site.js`: `SITE_URL` o, por defecto,
  `https://apruebaconbali.app`. `verificar-seo.js` rechaza cualquier `https://baliai.es`
  que quede en `dist/`.
- La URL de Google Play está en `site.playUrl`, y los botones usan `site.playLink(campaign)` (o
  `plantillas.playHref`), que añade los UTM de cada ubicación. La de la App Store está en
  `site.appStoreUrl` (sin UTM: la atribución de Apple exige un token de proveedor, `pt`). Si cambia,
  actualízala allí.
- Cada página publicada está en `sitemap.xml`, se puede alcanzar desde la portada y tiene
  un solo `<h1>`, canonical propio y un título que no se repite.
- La portada se enlaza como `/` (o `/#sección`), nunca como `index.html`, que no es su URL canónica.
- Nunca se publican `.agents`, `.git`, `build`, `package.json`, `app.md` ni `plan-seo.md`.

## Global Side Effects

- La build reescribe los HTML generados de la raíz y `senales/`, además de
  `sitemap.xml` y `robots.txt`, y borra y rehace `dist/` entero.
- `npm run prebuild` escribe en `img/app/` y los iconos del navegador en `img/`.
- El sitio usa Nunito y Nunito Sans (`img/fonts/`, licencia OFL) y capturas reales de la app
  en `img/app/pantallas/`.
- Integraciones externas a las que enlazan las páginas: Vercel Insights
  (`/_vercel/insights/script.js`) y la ficha de Google Play. Los iconos de Font Awesome Free van
  como SVG en línea (CC BY 4.0, con la atribución en un comentario), sin cargar nada de cdnjs.

## System Verification

- Run: `npm run build` (termina con `build/verificar-seo.js`)
- Run: `npm run seo:check` (solo comprueba un `dist/` ya generado)
