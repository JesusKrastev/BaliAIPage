# AGENTS.md

Landing, páginas legales y contenido SEO de **Bali AI**. Sitio estático desplegado en Vercel, sin
framework ni runtime. `npm run build` genera las páginas y copia lo publicable a `dist/`, que es lo
que publica `vercel.json` (`outputDirectory: "dist"`).

La app que esta web describe vive en `C:\Users\crazy\Documents\Repositorios\BaliAI`. **La app manda:
si la web promete algo que la app no hace, se corrige la web.**

## Estructura

- Escritas a mano: `styles.css` (identidad común e interiores), `home.css` (solo secciones de la portada), `js/`.
  El diseño copia el de la app: si cambia la estética de la app, se ajusta la web.
- `privacidad.html`, `terminos.html` y `eliminar-cuenta.html` se escriben a mano, pero
  `build/generar-seo.js` sustituye su navbar y su footer.
- `aprendizaje.html` se escribe a mano, pero `build/generar-seo.js` sustituye su navbar, footer, CTA,
  migas y el grid `#bloquesGrid`.
- **Generadas — no editar a mano:**
  - `index.html` (`build/generar-home.js`)
  - `test-dgt-gratis.html` (`build/generar-test.js`)
  - `simulacro-examen-teorico-dgt.html` (`build/generar-simulacro.js`), `estoy-preparado-teorico.html`
    (`build/generar-calculadora.js`) y `autoescuelas.html` (`build/generar-autoescuelas.js`)
  - `senales-de-trafico.html` y `senales/*.html` (`build/generar-senales.js`, que sale de `data/senales.js`)
  - `js/iconos.js` (`build/iconos.js`) y `data/iconos.js` (`build/extraer-iconos.js`)
  - `aprendizaje/*.html`, que sale de `data/aprendizaje.js`
  - `sitemap.xml` y `robots.txt` (`build/generar-seo.js`). Los temas y las señales entran solos en el
    sitemap; una página suelta nueva hay que añadirla a `routes` en `build/generar-seo.js`.
- `dist/`: la salida publicada. Está ignorada por git y se regenera en cada build.
- Cada carpeta con código (`build/`, `data/`, `js/`) tiene un `README.md` con su contrato.
- `plan-seo.md`: estrategia de SEO, lo hecho, lo pendiente y lo que depende del propietario (no se
  publica). Las skills de SEO, ASO y rendimiento están en `.agents/skills/` y leen el contexto de
  `.agents/product-marketing.md`.

## Comandos

```powershell
npm run prebuild   # imágenes con sharp: img/aprendizaje/*.png → .webp e img/app/
npm run build      # regenera portada, mini test, aprendizaje/, sitemap y dist/; termina verificando el SEO
npm run seo:check  # solo verifica un dist/ ya generado
python -m http.server 8899 -d dist   # servidor local con lo que se publica
```

## Reglas

- El sitio ya no tiene blog (se retiró el 2026-11-26; `vercel.json` redirige `/blog/*` a la portada).
- El texto del temario se cambia en `data/*.js`. Navbar, footer y CTA, en
  `build/plantillas.js`. Los textos de la portada y del mini test, en `build/generar-home.js` y
  `build/generar-test.js`. Editar el HTML generado es trabajo que se pierde en la siguiente build.
- La URL de Google Play está repetida a mano en varios archivos (ver `README.md`). Si cambia,
  actualízala en todos. Cada botón lleva su `utm_campaign` (`site.playLink`): no enlaces a la ficha sin etiquetar.
- No publiques cifras ni promesas que no puedas verificar en el repo de la app.
- La app pide suscripción tras el onboarding y no tiene periodo de prueba: nada en la web dice que
  la app sea gratis ni ofrece probarla gratis. Lo gratis es la web (test, simulacro, calculadora,
  temario y señales).
- No declares en las legales ninguna herramienta que la app no tenga integrada todavía.
- Search Console: el token de verificación va en la variable de entorno `GOOGLE_SITE_VERIFICATION`
  (en Vercel), no en el código.
- La calculadora (`js/preparacion.js`) copia el modelo de `CalculateReadinessUseCase` de la app.
  Si la app lo cambia, cámbialo aquí.
- En `data/senales.js` solo entran señales con el significado contrastado con el Reglamento
  General de Circulación. Si no estás seguro de un código, déjalo vacío.
- Al revisar un tema o una señal con el Reglamento, cambia su `revisado` en `data/`: sale en la
  página, en `dateModified` y en el sitemap. Las demás páginas llevan su fecha en `lastmod` (o
  `reviewed`) de `data/site.js`. No cambies una fecha sin haber cambiado el contenido.
- `build/optimizar-html.js` publica las imágenes con `srcset`, según el ancho que les da el CSS
  (`REGLAS`). Si cambias ese ancho en `styles.css` o `home.css`, cambia también su regla.
