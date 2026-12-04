# Contexto de producto: Bali AI

Lo leen las skills de marketing y SEO de `.agents/skills/`. Solo datos verificables en este repo
(`app.md`, `data/`, `build/`). Si algo cambia en la app, se cambia aquí. **La app manda.**

## Producto

- **Qué es:** app Android para preparar el examen teórico de la DGT (permiso B, España).
- **Ficha:** "Bali AI: Test DGT 2026 con IA" en Google Play, id `com.jesuskrastev.bali`.
- **Modelo:** descarga gratuita con compras dentro de la app. iPhone: anunciado como "muy pronto",
  no publicado.
- **Funciones confirmadas:** tests del permiso B, repaso de fallos adaptado al historial de
  respuestas, simulacros de 30 preguntas con cronómetro de 30 minutos, práctica por temas,
  estadísticas, chat con IA para dudas, rachas, monedas y recompensas, juego Bali Drive.
- **Mascota e identidad:** Bali, una baliza naranja. Tono cercano, de tú, con humor ligero.
- **No es oficial:** independiente de la DGT. Nunca prometer aprobados ni publicar cifras
  (usuarios, aprobados, valoraciones) que no estén verificadas en la app.

## Público

- **Principal:** personas en España sacándose el permiso B que estudian el teórico desde el móvil,
  solos o además de la autoescuela. (Suposición sin datos: mayoría joven, en torno a 17-25 años.)
- **Secundario:** autoescuelas que quieren dar a sus alumnos una herramienta de práctica entre
  clases (contacto: formulario por email en la portada).
- **Fuera de objetivo:** cualquier tráfico que no esté preparando el carnet (curiosos de normativa,
  conductores veteranos buscando multas, otros países).

## Objetivo de la web

Tráfico orgánico cualificado (gente preparando el teórico) → descarga en Google Play.
Embudo: página de temario o test gratis → mini test → CTA "sigue en la app con tus fallos guardados".

## Web

- Estática, en `https://baliaipage.vercel.app` (subdominio de Vercel, sin dominio propio).
- Páginas indexables: portada, `test-dgt-gratis.html` (10 preguntas), `aprendizaje.html` (hub) y
  12 bloques del temario en `aprendizaje/`. Legales aparte.
- Competidores orgánicos típicos: webs de tests DGT gratis con miles de preguntas, la propia DGT y
  autoescuelas. Competidores en Google Play: otras apps de test DGT.

## Restricciones

- Normativa: citar BOE / DGT como fuente; la web no sustituye la información oficial.
- No anunciar en la web funciones que la app no tenga.
- Texto en español de España.
