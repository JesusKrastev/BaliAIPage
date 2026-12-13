# data

## Overview

Contenido estructurado del sitio: señales, SEO y FAQ de la portada, e inventario de
ilustraciones y capturas de la app.
Son módulos CommonJS que leen los generadores de [`../build/README.md`](../build/README.md).
No es la única fuente de texto. Estos generadores también llevan texto escrito a mano:
- `generar-home.js`: héroe, `perks`, las paradas del camino (`stops`), la tienda (`shop`) y autoescuelas.
- `generar-autoescuelas.js`, `generar-examen.js` y `generar-senales.js`: títulos, descripciones, FAQ y textos de cada página.
- `plantillas.js`: navbar, footer y CTA.

El texto de las señales se cambia aquí, nunca en el HTML generado.

## Interface

| Archivo | Exporta | Forma |
| --- | --- | --- |
| `site.js` | `{ url, name, reviewed, lastmod, playUrl, playLink(campaign), googleVerification }` | `url` sale de `process.env.SITE_URL` (por defecto `https://apruebaconbali.app`) sin `/` final. `playLink` añade a la ficha de Google Play `utm_source=web`, `utm_campaign` y un `referrer` con los mismos UTM para medir qué botón trae cada instalación. `lastmod` (`{ '/ruta.html': 'AAAA-MM-DD' }`) es la fecha del último cambio de contenido de cada página suelta para el sitemap; `reviewed`, la de las que no están en `lastmod`. Los temas y las señales usan su propio `revisado`. `googleVerification` sale de `process.env.GOOGLE_SITE_VERIFICATION` y, si existe, pone la meta de Search Console en la portada |
| `seo.js` | `{ title, description, faq[] }` | Portada: `<title>`, meta description y FAQ (`{ pregunta, respuesta }`) |
| `senales.js` | array de señales | Una página por señal o marca vial: `slug`, `revisado` (`AAAA-MM-DD`), `codigo` (vacío si no está comprobado), `nombre`, `tipo` (Prioridad, Prohibición, Obligación, Peligro, Indicación o Marca vial; decide su grupo en el índice), `imagen` (en `img/aprendizaje/senales/`), `titulo`, `descripcion`, `resumen`, `forma`, `significa`, `hacer[]`, `errores[]`, `extra` (`titulo`, `texto`, `tabla?`), `relacionadas[]`, `pregunta` |
| `iconos.js` | `{ 'fa-<nombre>': [ancho, alto, trazado] }` | Generado por `build/extraer-iconos.js` (Font Awesome Free 6.5.0, CC BY 4.0). No se edita a mano |
| `app-assets.js` | array `{ name, alt }` | 27 ilustraciones de la app (Bali en tres poses, objetos de la tienda, coche de Bali Drive…). `name` coincide con `../build/app-sources/<name>.png` |
| `app-screens.js` | array `{ name, alt }` | 10 capturas reales de la app (camino, test, chat, resultado, racha, tienda, rango, Bali Drive…). `name` coincide con `../build/app-sources/pantallas/<name>.jpeg` |

## Invariants

- `site.js` lanza un error si `SITE_URL` no es un origen HTTPS sin ruta (`/^https:\/\/[^/]+$/`).
- `senales.js`: solo entran señales con imagen propia y con el significado contrastado con el
  Reglamento General de Circulación. El código (R-2, P-19…) solo se pone si está comprobado.
- `revisado` (señales) es la fecha de la última revisión de su contenido con el
  Reglamento: sale en la página («Revisado el …»), en el `dateModified` de las señales y en el
  `lastmod` del sitemap. Cámbiala solo al revisar ese contenido; la build falla si una señal
  no la tiene en formato `AAAA-MM-DD`.

## Side Effects

- Ninguno al importar: no hay E/S de archivos ni de red. `site.js` lee `process.env.SITE_URL` y
  `process.env.GOOGLE_SITE_VERIFICATION`.

## Verification

- Run: `npm run build` (regenera las páginas y termina con `build/verificar-seo.js`)
