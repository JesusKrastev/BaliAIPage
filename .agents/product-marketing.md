# Contexto de producto: Bali AI

Lo leen las skills de marketing y SEO de `.agents/skills/`. Solo datos verificables en este repo
(`app.md`, `data/`, `build/`) o en el repo de la app. Si algo cambia en la app, se cambia aquí.
**La app manda.** La estrategia y el estado del SEO están en `plan-seo.md`.

## Producto

- **Qué es:** app Android para preparar el examen teórico de la DGT (permiso B, España).
- **Ficha:** "Bali AI: Test DGT 2026 con IA" en Google Play, id `com.jesuskrastev.bali`.
- **Modelo:**
  - La descarga es gratuita, pero el contenido de estudio requiere suscripción: el paywall sale
    tras el onboarding (`PaywallScreen.kt`, `docs/APP_STORE_LISTING.md` de la app).
  - **No hay periodo de prueba.** Nunca escribir "app gratis", "gratis" junto al botón de descarga
    ni "pruébala gratis".
  - Lo gratis es la web.
- **iPhone:** publicado en la App Store (desde el 2026-12-19). En iPhone, la web lleva los botones de
  Play a la ficha de la App Store.
- **Funciones confirmadas en la app:**
  - tests del permiso B;
  - preguntas de práctica generadas con Gemini en sesiones de 10 (`GeneratePracticeTestUseCase`),
    más un banco fijo por lección (`LessonQuestionBank`);
  - repasos con los fallos del alumno, reformulados (`ScopedReviewComposer`);
  - simulacros de 30 preguntas en 30 minutos con 3 fallos como máximo (`ExamRules`);
  - veredicto de preparación a partir de 3 simulacros (`CalculateReadinessUseCase`);
  - práctica por temas y estadísticas;
  - chat con IA para dudas;
  - rachas, monedas y recompensas;
  - el juego Bali Drive.
- **Lo que no se promete:**
  - "preguntas oficiales de la DGT" ni un número de preguntas;
  - aprobados ni cifras (usuarios, aprobados, valoraciones) que no estén verificadas en la app;
  - la valoración de Google Play, que solo se puede mostrar como texto real y actualizado, nunca en
    el schema.
- **Mascota e identidad:** Bali, una baliza naranja. Tono cercano, de tú, con humor ligero.
- **No es oficial:** es independiente de la DGT.

## Público

- **Principal:** personas en España sacándose el permiso B que estudian el teórico desde el móvil,
  solos o además de la autoescuela. (Suposición sin datos: mayoría joven, en torno a 17-25 años.)
- **Secundario:** autoescuelas que quieren dar a sus alumnos una herramienta de práctica entre
  clases. Contactan por correo desde la portada y `autoescuelas.html`.
- **Fuera de objetivo:** cualquier tráfico que no esté preparando el carnet: curiosos de normativa,
  conductores que buscan multas o puntos, otros países.

## Objetivo de la web

Tráfico orgánico cualificado (gente preparando el teórico) → descarga en Google Play.

Embudo: página gratis que resuelve la búsqueda → resultado (el momento de más motivación) → CTA
"repasa tus fallos en la app" → ficha de Play → onboarding → paywall. Cada botón a Play lleva su
`utm_campaign` (`site.playLink`).

## Web

- Estática, en `https://apruebaconbali.app`. `baliaipage.vercel.app` redirige con un 301.
- Es la capa gratuita del producto. Páginas indexables:
  - portada;
  - `test-dgt-gratis.html` (10 preguntas);
  - `simulacro-examen-teorico-dgt.html` (30 preguntas, 30 minutos, banco de 71 del temario);
  - `estoy-preparado-teorico.html` (calculadora con el modelo de la app);
  - `aprendizaje.html` y 12 temas en `aprendizaje/`;
  - `senales-de-trafico.html` y 11 señales en `senales/`;
  - `autoescuelas.html`.

  Las legales van aparte.
- Cada tema y cada señal dicen cuándo se revisaron con el Reglamento General de Circulación.
- **Competidores:**
  - orgánicos: webs de tests DGT gratis con miles de preguntas (PracticaTest, Todotest…), la propia
    DGT y autoescuelas online;
  - en Google Play: otras apps de test DGT.

## Restricciones

- Normativa: citar BOE / DGT como fuente; la web no sustituye la información oficial.
- No anunciar en la web funciones que la app no tenga.
- Texto en español de España.
