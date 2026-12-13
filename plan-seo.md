# Plan de SEO de Bali AI

> **Aviso (2026-12-13):** el temario web, el mini test, el simulacro y la calculadora «¿Estoy
> preparado?» se retiraron del sitio: ese contenido no se quiere regalar en la web. `vercel.json`
> redirige sus URLs. Todo lo que este plan diga sobre «la web como capa gratuita» y sobre esas
> páginas está desfasado; del contenido solo quedan las páginas de señales.
>
> Ese mismo día se añadieron 10 páginas de señales y marcas viales (21 en total) y dos páginas
> sobre el examen (`examen-teorico-dgt.html` y `suspender-examen-teorico.html`), enlazadas desde
> la portada, el menú y el pie. Siguen pendientes los puntos del apartado 4 (Search Console, Play
> Console) y la página «Quién hace Bali AI» (5.2).

Revisión: 4 de diciembre de 2026. Documento interno: la build no lo copia a `dist/`. Reúne el
antiguo `estrategia-seo.md` y el plan anterior en un solo sitio.

**Objetivo:** visitas orgánicas de gente que se está sacando el permiso B en España, convertidas en
descargas de la app en Google Play. El tráfico de conductores que no preparan el examen no cuenta
como éxito.

## Dónde estamos

- **Hecho en código** (apartado 3): dominio propio, la web convertida en capa gratuita del producto
  (mini test, simulacro, calculadora, temario y señales), botones a Play medidos por ubicación,
  contenido revisado con el Reglamento y rendimiento en verde en móvil.
- **Te toca a ti** (apartado 4): Vercel, Search Console, Bing y Play Console. Sin eso no hay datos
  para decidir lo siguiente.
- **Pendiente en código** (apartado 5): más preguntas en la web, página de autor y más señales.
  Cada punto lleva la condición que lo desbloquea.

## 1. Lo que condiciona la estrategia (verificado en la app)

| Hecho | Dónde, en el repo de la app | Consecuencia para la web |
|---|---|---|
| El contenido de estudio requiere suscripción. El paywall sale tras el onboarding y se configura en remoto (RevenueCat) | `PaywallScreen.kt`, `OnboardingGraph.kt`, `docs/APP_STORE_LISTING.md` | La web es la capa gratuita. Nunca «app gratis» ni «pruébala gratis»: la suscripción no tiene periodo de prueba (confirmado por el propietario) |
| Las preguntas de práctica las genera Gemini en sesiones de 10. Hay además un banco fijo por lección | `GeneratePracticeTestUseCase.kt`, `domain/path/LessonQuestionBank.kt` | No competir por «preguntas oficiales DGT» ni prometer «+X mil preguntas». La ventaja es la adaptación y el tutor |
| Los repasos salen de los fallos del alumno, reformulados | `ScopedReviewComposer` | Argumento de descarga: la web no guarda tus fallos y la app sí |
| Simulacro: 30 preguntas, 30 minutos, máximo 3 fallos | `ExamRules.kt` | Cifras publicables. El simulacro de la web las copia |
| Veredicto de preparación desde 3 simulacros: binomial con prior del 70 % y vida media de 10 días. «Listo» con ≥ 90 % y el último aprobado; «casi» con ≥ 60 % | `CalculateReadinessUseCase.kt` | La calculadora usa el mismo modelo (`js/preparacion.js`). Si la app lo cambia, se cambia aquí |
| Solo Android; iOS sin publicar | `CLAUDE.md` de la app | En iPhone, los botones de Play llevan al test gratis o a «avísame» (`js/nav.js`) |

## 2. Estrategia

### Qué busca la gente y qué página le corresponde

No hay volúmenes de búsqueda fiables desde aquí: el orden es por intención y competencia visible.
Hay que validarlo con Keyword Planner y, pasadas 4-8 semanas, con Search Console.

| Intención | Ejemplos de búsqueda | Página | Estado |
|---|---|---|---|
| Hacer un test | test dgt gratis, test permiso b, test dgt online | `test-dgt-gratis.html` (10 preguntas) | Publicada. Falta banco (5.1) |
| Test de un tema | test señales de tráfico, test prioridad de paso, test alcohol dgt | `aprendizaje/*.html` (6 preguntas cada uno) | Publicadas con títulos «Test de …» |
| Simulacro | simulacro examen teórico dgt, examen dgt 30 preguntas | `simulacro-examen-teorico-dgt.html` | Publicada |
| ¿Estoy preparado? | cuándo estoy preparado para el teórico, probabilidad de aprobar el teórico | `estoy-preparado-teorico.html` | Publicada. No hay otra herramienta así |
| Elegir app | app test dgt con ia, app para el teórico dgt | portada y ficha de Play | Publicada |
| Una señal | señal ceda el paso significado, señal prohibido adelantar | `senales/*.html` (11) | Publicadas. Ampliar con datos (5.3) |
| Duda concreta | quién pasa primero en una rotonda, se puede pisar la línea continua, tasa de alcohol novel | H3 de «Confusiones típicas» en los temas | Publicadas |
| Autoescuelas (B2B) | app para autoescuelas, test para alumnos de autoescuela | `autoescuelas.html` | Publicada |
| Novedades del examen | cambios examen teórico 2027, nuevas señales dgt | página nueva | Pendiente de validar (5.4) |
| Formato del examen | cuántos fallos se permiten, cuántas preguntas tiene el teórico | FAQ de la portada | Baja: la responde el AI Overview |

**No atacar** (no se puede ganar con este sitio o no es el producto): «test DGT» a secas, «test de
conducir», «preguntas oficiales DGT», «autoescuela online». Los copan dgt.es, PracticaTest, Todotest
y autoescuelas online con miles de URLs.

**Excluir** (traen conductores que no van a descargar): multas, consultar puntos, cursos de
recuperación de puntos, cita previa, renovar el carnet y comprar una baliza V16.

### Por qué herramientas y tests, no artículos

- **Google premia completar la tarea** en las búsquedas transaccionales. Aleyda Solis lo vio en el
  core update de mayo de 2026. Cyrus Shepard estudió más de 400 sitios: el 83,7 % de los que ganaron
  tráfico permitían completar la tarea, frente al 50,2 % de los que perdieron. Es una correlación,
  no una prueba de causa.
- **El AI Overview se come los clics informativos.** Ahrefs midió que la primera posición pierde
  alrededor de un 58 % de CTR cuando hay AI Overview. En el estudio de Kevin Indig sobre AI Mode, la
  mediana de clics hacia otras webs fue cero. Un test no se puede hacer dentro de un AI Overview.
- **El embudo sale solo:** el test de la web no guarda tus fallos y la app sí.

### Qué no hacer

- **Páginas por ciudad** («test DGT Madrid»): el examen es el mismo en toda España, serían páginas
  puerta.
- **Cientos de páginas casi iguales generadas en serie:** Google lo trata como *scaled content abuse*
  en su política de spam, las haga una IA o una persona.
- **Reabrir un blog genérico** (se retiró el 26 de noviembre de 2026).
- **Schema para conseguir resultados enriquecidos que ya no existen:** Google dejó de mostrar los de
  FAQ el 7 de mayo de 2026 y los de *practice problems* en enero de 2026.
- **Copiar la nota de Google Play a un `aggregateRating`:** las directrices de Google solo admiten
  valoraciones recogidas en tu propia web.
- **Ventanas emergentes a pantalla completa en móvil** (*intrusive interstitials*): solo la barra fija
  y los CTA en línea.
- **Comprar enlaces.**

## 3. Hecho

**Dominio y medición**

- La web vive en `https://apruebaconbali.app`, el valor por defecto de `SITE_URL` en `data/site.js`.
  `vercel.json` redirige con un 301 cualquier ruta de `baliaipage.vercel.app` a la misma ruta del
  dominio.
- Cada botón a Play lleva `utm_source=web`, su `utm_campaign` y un `referrer` con los mismos UTM
  (`site.playLink`). La lista de campañas está en el apartado 7.
- Meta de Search Console opcional con la variable `GOOGLE_SITE_VERIFICATION`.

**La web como capa gratuita** (33 URLs en el sitemap, 30 indexables y 3 legales)

- Simulacro de 30 preguntas en 30 minutos sobre un banco de 71 preguntas del temario. Tiene
  cronómetro, temas a repasar y reto por WhatsApp (`build/generar-simulacro.js`).
- Calculadora «¿Estoy preparado?» con el modelo de la app (`build/generar-calculadora.js`).
- Índice de señales y 11 páginas de señal, con el significado contrastado con el Reglamento
  (`build/generar-senales.js`, `data/senales.js`).
- Página para autoescuelas con el enlace listo para pegar en su web (`build/generar-autoescuelas.js`).
- FAQ visible y reto por WhatsApp en el mini test (`build/generar-test.js`).

**On-page**

- Títulos y descripciones con intención de examen:
  - portada: `data/seo.js`;
  - temas: mapa `META` de `build/generar-paginas-aprendizaje.js`;
  - hub: «Temario del teórico DGT: 12 temas con test gratis».
- H1 de la portada con «test», «teórico» y «permiso B».
- En cada tema, H2 del test con la búsqueda («Test de prioridad de paso: 6 preguntas con
  explicación») y las confusiones típicas como H3.
- Fuente y fecha de revisión en cada tema y cada señal («Revisado el … con el Reglamento General de
  Circulación»). Sale de `revisado` en `data/aprendizaje.js` y `data/senales.js`, y es la misma fecha
  del `dateModified` y del `lastmod` del sitemap.
- Migas visibles y `BreadcrumbList` en todas las páginas interiores, el hub incluido.
  `build/verificar-seo.js` comprueba que coinciden. La segunda miga de los temas es «Temario», como
  en el menú.
- La portada se enlaza siempre como `/` (logo, «Inicio», «Descargar» y pie), nunca como `index.html`.
  En Vercel, `/index.html` salía como página aparte (7 visitantes en una semana, frente a 24 de `/`)
  y era la URL no canónica. `build/verificar-seo.js` falla si vuelve un enlace a `index.html`.
- La portada enlaza a los 12 temas. Navbar y footer llevan Temario, Señales, Test, Simulacro y
  Autoescuelas.
- Fuera la cifra sin verificar «+1.000 conductores ya han aprobado · 95,2 % de aprobados».
- «Descargar en Google Play» en vez de «Descargar gratis»: con paywall, «gratis» trae desinstalaciones
  y reseñas de una estrella.

**Contenido corregido con el Reglamento General de Circulación**

- **Línea continua:** ya no dice que no se cruza «nunca». El artículo 88 permite rebasarla en dos
  casos, siempre sin peligro:
  - para pasar un vehículo inmovilizado que ocupa tu carril (por avería o accidente, no por un atasco);
  - para adelantar a ciclistas, peatones y animales.

  A un turismo o un camión lentos no se les adelanta con línea continua. Desde octubre de 2026, al
  adelantar a ciclistas fuera de poblado hay que ir al menos 20 km/h por debajo del límite de la vía
  (artículo 85.4).
- **Otras correcciones:**
  - convencional con arcén: 90 km/h, no 100 (se derogó en 2019);
  - el paso de peatones es una señal de indicación;
  - la señal de curvas peligrosas;
  - la autovía;
  - bicicletas en autovía.

**Rendimiento y técnica**

- Font Awesome sustituido por SVG en línea. Cada tema lleva en línea solo sus datos.
- CLS a 0 gracias a la precarga de Nunito Sans.
- Favicon de 48 px y `apple-touch-icon` de 180 px. Antes, cada página pedía `bali.png`, de 333 KB.
- `srcset` y `sizes` en todas las imágenes: `build/optimizar-html.js` publica copias `.webp` reducidas
  y las señales dejan de servirse en PNG. Sus `REGLAS` copian los anchos del CSS: si cambias uno en
  `styles.css` o `home.css`, cámbialo allí.
- Precarga del confeti de fondo de las cabeceras, que es el elemento LCP de las páginas interiores.
- `lastmod` real por página en el sitemap.

Lighthouse móvil en local, con servidor sin compresión (en producción debería salir algo mejor):

| Página | Al empezar | Ahora |
|---|---|---|
| Portada | 80 · LCP 5,1 s | 97 · LCP 2,6 s · 336 KB |
| Tema (intersecciones) | 73 · LCP 5,6 s · CLS 0,14 | 96 · LCP 2,8 s · CLS 0 · 322 KB |
| Test gratis | 88 · LCP 3,8 s | 99 · LCP 2,3 s · 192 KB |
| Señal (paso de peatones) | — | 99 · LCP 2,2 s · 195 KB |
| Índice de señales / hub del temario | — | 98 · LCP 2,4 s |

## 4. Te toca a ti (sin código)

En este orden:

1. **Vercel → Settings → Domains.** Que `apruebaconbali.app` sea el dominio de producción. Si añades
   `www.apruebaconbali.app`, que redirija al dominio sin `www`: el canonical va sin `www`. Si tienes
   la variable `SITE_URL` en Vercel, bórrala o ponle este dominio.
   **Comprueba que `https://apruebaconbali.app` sirve la web antes de fusionar con `main`.** Con la
   regla 301, `baliaipage.vercel.app` redirige al dominio.
2. **Search Console.** Crea una propiedad de dominio `apruebaconbali.app` (verificación por TXT en el
   DNS) y envía `https://apruebaconbali.app/sitemap.xml`. Si tenías una propiedad de
   `baliaipage.vercel.app`, usa *Cambio de dirección* hacia la nueva. Si prefieres una propiedad de
   prefijo de URL, pon el token en la variable `GOOGLE_SITE_VERIFICATION` de Vercel.
3. **Bing Webmaster Tools.** Importa el sitio desde Search Console. Tiene un informe de citas en
   Copilot.
4. **Play Console.**
   - En *Ficha de Play Store → Detalles de contacto → Sitio web*, pon `https://apruebaconbali.app`.
     Es el enlace más fácil y más relevante que vas a conseguir.
   - Revisa las dimensiones *UTM source* y *UTM campaign* de los informes de la ficha.
5. **Firebase.** Instala la app desde un enlace etiquetado de la web y comprueba que la campaña llega
   en `first_open` (Install Referrer). Si llega, podrás medir cuántos de la web pasan el paywall.
6. **Keyword Planner.** Saca los rangos de volumen de la tabla del apartado 2.
7. **PageSpeed Insights.** Pásalo sobre la URL publicada para tener datos de campo (CrUX) cuando haya
   tráfico.
8. **El 1 de enero**, cambia «2026» por «2027» en el título de la ficha de Play
   («Bali AI: Test DGT 2026 con IA»).

## 5. Pendiente en código

**5.1 Más preguntas en la web.** Hoy hay 10 en el mini test, 6 por tema y un simulacro con un banco
de 71. La competencia tiene cientos.

- La fuente natural es `LessonQuestionBank` de la app: preguntas propias, sin problema de derechos.
- Antes de publicar cada pregunta, hay que comprobarla con el Reglamento.
- **Decide tú** cuántas se publican. Nunca el banco entero: la app tiene que seguir aportando algo
  más (repaso de tus fallos, tutor, veredicto).

**5.2 Página «Quién hace Bali AI».** Debe decir:

- la persona real detrás de la app;
- un contacto;
- cómo se revisa el contenido.

Según Lily Ray, el E-E-A-T es reputación externa, así que esto no posiciona por sí solo. Pero en un
tema de seguridad vial es lo mínimo, y ayuda a que la IA cite la web. **Necesita tus datos y tu
permiso.**

**5.3 Más señales.** Hay 11 páginas y 39 imágenes en `img/aprendizaje/senales/`.

- Solo con el significado contrastado con el Reglamento (regla de `CLAUDE.md`).
- Primero las que tengan impresiones en Search Console y las nuevas del catálogo de 2025 (Real
  Decreto 465/2025).
- La skill `programmatic-seo` sirve para el control de calidad. Mejor 25 páginas completas que 39
  finas.

**5.4 Novedades del examen.** Solo si Keyword Planner o Search Console muestran demanda. Los medios
de motor dominan esa búsqueda, pero la página puede atraer enlaces.

**5.5 Prueba social.** Cuando la ficha tenga unas 30 reseñas, mostrar la valoración real de Google
Play como texto, con enlace a la ficha y actualizada a mano. Nunca en el schema.

**5.6 «Las preguntas que más se fallan».** Un estudio con datos agregados y anónimos de la app, y
solo con cifras que se puedan enseñar. Es lo que cita la prensa de motor.

**5.7 Correo de contacto.**

- La web usa `appbaliai@gmail.com` (33 enlaces, legales incluidas).
- La app usa `soporte@apruebaconbali.app` (`SupportLinks.kt`).
- **Decide tú** cuál queda. El del dominio da más confianza.

**5.8 CSS que bloquea el render.** `styles.css` pesa 54 KB, unos 10 KB comprimido. Partirlo o meter
en línea el CSS crítico solo compensa si los datos de campo dan un LCP por encima de 2,5 s.

## 6. De la web a la app

```text
Google (test, tema, duda, señal)
  → página gratis que resuelve ya (test, tema, simulacro, calculadora, señal)
    → resultado: el momento de más motivación («serían 9 fallos; el máximo es 3»)
      → CTA concreto: «Repasar mis fallos en Bali AI» (utm_campaign por ubicación)
        → ficha de Play → instalación → onboarding → paywall
```

- La web resuelve la duda primero y vende en el resultado, no en el primer pantallazo de un tema.
- En iPhone, los botones de Play cambian a su alternativa (`data-ios-href` en `js/nav.js`): el
  test gratis o «avísame».
- El mini test y el simulacro se comparten por WhatsApp. Su `og:image` es un JPG de 1200×630, porque
  WhatsApp no previsualiza bien WebP.

## 7. Medición

| `utm_campaign` | Dónde |
|---|---|
| `home-hero`, `home-menu`, `home-drive`, `home-barra-movil` | Portada |
| `test-resultado`, `test-barra-movil` | Mini test |
| `simulacro-resultado`, `simulacro-barra-movil` | Simulacro |
| `calculadora-resultado`, `calculadora-barra-movil` | Calculadora |
| `senal-barra-movil` | Páginas de señal |
| `temario-quiz`, `temario-progreso`, `temario-widget` | Temario |
| `autoescuelas` | Página de autoescuelas |
| `cta-final`, `footer` | Bloques comunes de todas las páginas |

- **Play Console:** filtra *UTM source* = `web` y desglosa por campaña. Comprueba en tu consola si
  los informes cuentan clics o adquisiciones.
- **Firebase:** campaña en `first_open` y cuántos pasan el paywall.
- **Search Console:** impresiones y clics de búsquedas que no son de marca y llevan test, examen,
  teórico o permiso. Hay filtro de marca desde noviembre de 2025.
- **Vercel Analytics** (ya instalado): visitas por página.

Indicadores, por orden de importancia:

1. instalaciones con `utm_source=web` que pasan el paywall (Firebase);
2. clics a Play por `utm_campaign` (Play Console);
3. clics orgánicos por intención (Search Console);
4. posición media.

Revísalo cada mes. En una web nueva, el SEO tarda meses en notarse y nadie puede garantizar
posiciones.

### Punto de partida

Vercel Web Analytics, producción, los 7 días anteriores al 4 de diciembre de 2026. Es la web de `main`,
sin los cambios de este plan:

| Dato | Valor |
|---|---|
| Visitantes / páginas vistas | 45 / 80 |
| Desde buscadores | 16: google.com 14, app de Google en Android 1, Bing 1 |
| Países | España 56 %, EE. UU. 42 %, Colombia 2 % |
| Dispositivo | móvil 50 %, escritorio 47 %, tableta 3 % |
| Páginas (visitantes) | `/` 24, privacidad 14, eliminar cuenta 7, `/index.html` 7, temario 3, mini test 3, señales verticales 2 |

- EE. UU. (42 %) y Linux (19 %) apuntan a robots y herramientas, no a alumnos: los visitantes reales
  rondan los 25.
- Las legales llegan desde la ficha de Play y la app, no desde Google. Las 7 visitas a eliminar
  cuenta pueden ser bajas tras el paywall: compáralo con las bajas de la app.
- El rebote (58 %) no sirve aquí: quien pulsa el botón de Play cuenta como rebote.

A las 4-8 semanas de publicar, compara visitantes desde España, visitas desde buscadores y páginas de
entrada.

## 8. Datos estructurados

- **Publicado:**
  - `MobileApplication`, `Organization` y `WebSite` en la portada;
  - `BreadcrumbList` en todas las páginas interiores;
  - `Article` con `dateModified` en las señales;
  - `FAQPage` donde hay FAQ visible.
- **FAQ:** no da resultado enriquecido desde mayo de 2026, pero no estorba, porque marca lo mismo
  que se ve. La de la portada sale de `data/seo.js`, así que la visible y la marcada no se
  desincronizan.
- **Comprobar** con el Rich Results Test tras publicar en el dominio.

## 9. Autoridad fuera de la web

Por orden de retorno por hora invertida:

1. **Sitio web en la ficha de Play** (apartado 4).
2. **Artículos de «mejores apps para el teórico»** que se actualizan cada año, por ejemplo
   [tuapppara.com](https://tuapppara.com/aplicaciones/android/test-conducir/) y
   [Mapfre Motor](https://www.motor.mapfre.es/consejos-practicos/seguridad-vial/5-apps-sacarte-carnet-conducir/).
   Plantilla:

   > Asunto: App para el teórico DGT con tutor con IA, para vuestra lista de 2027
   >
   > Hola, {nombre}: he visto vuestro artículo «{título}». Hago Bali AI, una app Android para el
   > teórico del permiso B. Lo que no hace ninguna de la lista: un tutor con IA al que preguntar
   > cualquier duda y un cálculo de la probabilidad de aprobar a partir de tus simulacros. Si os
   > encaja para la actualización de 2027, os paso capturas y acceso completo para probarla.
   > Ficha: {url de Play}. Web: https://apruebaconbali.app. Gracias, {firma}

3. **Autoescuelas.** Cada una que enlace el mini test o el temario aporta un enlace del sector.
   `autoescuelas.html` tiene el código listo para pegar.
4. **Vídeo corto** (TikTok, Shorts, Reels). Formato: «¿Quién pasa primero?» en 15 segundos, con un
   esquema de un tema, Bali como narrador y el enlace al tema en la bio. Según Ahrefs (diciembre de
   2025), las menciones en YouTube son lo que más se relaciona con aparecer en respuestas de IA.
5. **Centros educativos.** Profesores de ESO y FP que dan seguridad vial, y bibliotecas: ofrece el
   temario como material de clase.
6. **Comunidades** (Reddit, Forocoches, grupos de autoescuela). Responder dudas concretas con la
   explicación completa, y el enlace solo cuando aporte. Nada de spam.
7. **Datos para prensa** (5.6), cuando los haya.

## 10. Herramientas gratuitas

| Herramienta | Qué da gratis | Uso aquí |
|---|---|---|
| Google Search Console | Búsquedas reales, indexación, Core Web Vitals | Imprescindible. La fuente principal de keywords en cuanto haya impresiones |
| Google Keyword Planner | Rangos de volumen (p. ej. 1K-10K) con una cuenta de Ads sin gasto | Ordenar las keywords por tamaño |
| Google Trends | Interés relativo en el tiempo | Estacionalidad (hipótesis por comprobar) |
| PageSpeed Insights | Datos de campo (CrUX) y de laboratorio | Confirmar LCP, CLS e INP en producción |
| Rich Results Test | Valida el JSON-LD | `MobileApplication` y `BreadcrumbList` |
| Bing Webmaster Tools | Importa desde Search Console; informe de citas en Copilot y Bing | Los únicos datos propios de citas en IA |
| Ahrefs Webmaster Tools | Auditoría y backlinks de tus sitios verificados | Auditoría mensual y enlaces que entran |
| Screaming Frog | Rastreo de hasta 500 URLs | De sobra para todo el sitio |
| Google Play Console | Adquisición por término de búsqueda, experimentos de ficha, UTM | ASO y medir la web |
| Semrush, Ubersuggest, AnswerThePublic | Unas pocas consultas al día | Competidores y preguntas long tail de vez en cuando |

## 11. Fuentes

developers.google.com no se podía abrir desde la sesión. Lo de Google viene de su documentación
vía buscador y de medios que la citan. Tres datos de los que dependen recomendaciones se
contrastaron en varias fuentes:

- el fin de los resultados de FAQ;
- el aviso sobre subdominios gratuitos;
- el estudio de Shepard.

**Google**

- [Políticas de spam (*scaled content abuse*)](https://developers.google.com/search/docs/essentials/spam-policies)
- [Funciones de IA en la búsqueda](https://developers.google.com/search/docs/appearance/ai-features)
- [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Datos estructurados de aplicaciones](https://developers.google.com/search/docs/appearance/structured-data/software-app?hl=es-419)
- [Fin de los resultados de FAQ (7 de mayo de 2026)](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html)
- [Fin de *practice problems*](https://www.seroundtable.com/google-drops-practice-problems-structured-data-help-docs-40705.html)
- [Mueller sobre subdominios gratuitos](https://www.searchenginejournal.com/googles-mueller-free-subdomain-hosting-makes-seo-harder/565249/)
- [Play Console: adquisición y UTM](https://support.google.com/googleplay/android-developer/answer/9859173)

**Especialistas y estudios**

- [Cyrus Shepard, más de 400 sitios](https://www.searchenginejournal.com/what-400-sites-reveal-about-organic-traffic-gains/571632/)
- [Aleyda Solis, core update de mayo de 2026](https://www.aleydasolis.com/en/ai-search/google-may-2026-core-update-analysis-intent-market-fit-and-source-type-drove-the-biggest-visibility-shifts)
- [Lily Ray sobre E-E-A-T y búsqueda con IA](https://peec.ai/blog/the-future-of-seo-and-ai-search-a-conversation-with-lily-ray)
- [Marie Haynes, core update de junio de 2025](https://www.mariehaynes.com/analyzing-pages-that-improved-following-the-june-2025-core-update/)
- [Kevin Indig, comportamiento en AI Mode](https://www.growth-memo.com/p/what-our-ai-mode-user-behavior-study)
- [Mike King, cómo funciona AI Mode](https://ipullrank.com/how-ai-mode-works)
- [Ahrefs, AI Overviews y CTR](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)
- [Ahrefs, menciones de marca y AI Overviews](https://ahrefs.com/blog/ai-overview-brand-correlation/)

**Normativa y examen**

- [Reglamento General de Circulación (BOE, texto consolidado)](https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514)
- [Artículo 88 del Reglamento (Iberley)](https://www.iberley.es/legislacion/articulo-88-reglamento-general-circulacion)
- [RACE: rebasar la línea continua para adelantar](https://www.race.es/rebasar-linea-continua-para-adelantar)
- [Diariomotor: adelantar con línea continua](https://www.diariomotor.com/dgt/normativa/adelantar-linea-continua)
- [Motor.es: adelantar a un ciclista con línea continua](https://www.motor.es/practicos/adelantar-ciclista-linea-continua-2024101302.html)
- [Sportlife: reforma del Reglamento en vigor y ciclistas](https://www.sportlife.es/noticias/ya-esta-en-vigor-la-reforma-del-reglamento-general-de-circulacion-como-afecta-a-los-ciclistas_333658_102.html)
- [Motorpasión: 20 km/h menos para adelantar a ciclistas](https://www.motorpasion.com/seguridad/ha-entrado-vigor-dgt-obligaa-reducir-velocidad-20-km-h-para-adelantar-a-ciclistas)
- [DGT: requisitos y presentación a examen](https://www.dgt.es/nuestros-servicios/permisos-de-conducir/obtener-un-nuevo-permiso-de-conducir/requisitos-preparacion-y-presentacion-a-examen/)
- [DGT: actualización del catálogo de señales (2025)](https://www.dgt.es/comunicacion/notas-de-prensa/20250610-el-gobierno-aprueba-la-actualizacion-del-catalogo-oficial-de-senales-de-trafico)
- [RACE: cambios en el teórico](https://www.race.es/cambios-teorico-coche)

**Competencia**

- [PracticaTest](https://practicatest.com/tests/permiso-B)
- [Todotest (App Store)](https://apps.apple.com/app/todotest/id488225258)
- [Test de conducir 2026 (Play)](https://play.google.com/store/apps/details?id=com.test.dgt)
- [Aptorr (Play)](https://play.google.com/store/apps/details?id=com.aptorr.app)
- [TraficoTest (App Store)](https://apps.apple.com/app/id6742774337)

## 12. Skills instaladas

Están en `.agents/skills/` (con enlace desde `.claude/skills/`) y leen el contexto de
`.agents/product-marketing.md`. Las cifras de instalaciones son de agregadores de skills.sh y
aproximadas.

| Skill | Origen | Para qué aquí |
|---|---|---|
| `seo-audit` | coreyhaines31/marketingskills (la más instalada de SEO, unas 240.000) | Repetir la auditoría |
| `ai-seo` | ídem (unas 153.000) | AI Overviews, ChatGPT y Perplexity |
| `programmatic-seo` | ídem (unas 152.000) | Señales y tests en serie sin caer en contenido fino |
| `schema` | ídem | JSON-LD |
| `site-architecture` | ídem | Estructura de URLs y enlazado interno |
| `aso` | ídem | Ficha de Google Play |
| `competitors` | ídem | Páginas de comparación, si algún día compensan |
| `content-strategy`, `copywriting`, `marketing-psychology` | ídem (ya estaban) | Textos y planificación |
| `performance`, `core-web-vitals` | addyosmani/web-quality-skills (Addy Osmani, equipo de Chrome) | Rendimiento |

No se instaló AgriciDaniel/claude-seo: es una suite grande, con subagentes, que solapa con estas.
