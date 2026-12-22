# CLAUDE.md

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
- **Generadas — no editar a mano:**
  - `index.html` (`build/generar-home.js`)
  - `autoescuelas.html` (`build/generar-autoescuelas.js`)
  - `examen-teorico-dgt.html` y `suspender-examen-teorico.html` (`build/generar-examen.js`)
  - `senales-de-trafico.html` y `senales/*.html` (`build/generar-senales.js`, que sale de `data/senales.js`)
  - `descargar.html` (`build/generar-descargar.js`): enlaces a las dos tiendas para la bio de TikTok e
    Instagram, servida en `/descargar`. Es oculta a propósito: no la enlaces ni la metas en el sitemap.
  - `data/iconos.js` (`build/extraer-iconos.js`)
  - `sitemap.xml` y `robots.txt` (`build/generar-seo.js`). Las señales entran solas en el
    sitemap; una página suelta nueva hay que añadirla a `routes` en `build/generar-seo.js`.
- `dist/`: la salida publicada. Está ignorada por git y se regenera en cada build.
- Cada carpeta con código (`build/`, `data/`, `js/`) tiene un `README.md` con su contrato.
- `plan-seo.md`: estrategia de SEO, lo hecho, lo pendiente y lo que depende del propietario (no se
  publica). Las skills de SEO, ASO y rendimiento están en `.agents/skills/` y leen el contexto de
  `.agents/product-marketing.md`.

## Comandos

```powershell
npm run prebuild   # imágenes con sharp: build/app-sources/ → img/app/ y los iconos del navegador
npm run build      # regenera portada, autoescuelas, examen, señales, sitemap y dist/; termina verificando el SEO
npm run seo:check  # solo verifica un dist/ ya generado
python -m http.server 8899 -d dist   # servidor local con lo que se publica
```

## Reglas

- El sitio ya no tiene blog (se retiró el 2026-11-26; `vercel.json` redirige `/blog/*` a la portada).
- El sitio tampoco tiene temario web, mini test, simulacro ni calculadora «¿Estoy preparado?»: se
  retiraron el 2026-12-13 porque ese contenido no se quiere regalar en la web. `vercel.json`
  redirige sus URLs. No los vuelvas a proponer ni enlaces a ellos.
- El texto de las señales se cambia en `data/senales.js`. Navbar, footer y CTA, en
  `build/plantillas.js`. Los textos de la portada, en `build/generar-home.js`. Editar el HTML generado es trabajo que se pierde en la siguiente build.
- La URL de Google Play está repetida a mano en varios archivos (ver `README.md`). Si cambia,
  actualízala en todos. Cada botón lleva su `utm_campaign` (`site.playLink`): no enlaces a la ficha sin etiquetar.
- No publiques cifras ni promesas que no puedas verificar en el repo de la app.
- La app pide suscripción tras el onboarding y no tiene periodo de prueba: nada en la web dice que
  la app sea gratis ni ofrece probarla gratis. Lo único gratis en la web son las páginas de señales y las dos del examen.
- No declares en las legales ninguna herramienta que la app no tenga integrada todavía.
- Search Console: el token de verificación va en la variable de entorno `GOOGLE_SITE_VERIFICATION`
  (en Vercel), no en el código.
- Las páginas del examen (`build/generar-examen.js`) explican el examen, no el temario. Sus datos
  salen de `ExamRules` de la app y de las dos páginas de la DGT enlazadas en el propio archivo: no
  añadas cifras (tasas en euros, plazos, porcentajes de aprobados) sin contrastarlas allí.
- En `data/senales.js` solo entran señales con el significado contrastado con el Reglamento
  General de Circulación. Si no estás seguro de un código, déjalo vacío.
- Al revisar una señal con el Reglamento, cambia su `revisado` en `data/senales.js`: sale en la
  página, en `dateModified` y en el sitemap. Las demás páginas llevan su fecha en `lastmod` (o
  `reviewed`) de `data/site.js`. No cambies una fecha sin haber cambiado el contenido.
- `build/optimizar-html.js` publica las imágenes con `srcset`, según el ancho que les da el CSS
  (`REGLAS`). Si cambias ese ancho en `styles.css` o `home.css`, cambia también su regla.
