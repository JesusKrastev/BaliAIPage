# js

## Overview

JavaScript del navegador, sin dependencias ni bundler. Cada archivo es una IIFE en modo
estricto. Las páginas generadas lo cargan con `<script>` y `build/generar-seo.js` lo copia
tal cual a `dist/js/`.

## Interface

- `nav.js`: `window.BaliDispositivo` = `{ esIOS, adaptar(raiz) }`. Marca `<html>` con `es-ios`,
  `es-android` o `es-escritorio` y, en iPhone, cambia cada enlace con `data-ios-href`. Encoge `#navbar` al hacer scroll, abre y cierra el menú
  `#hamburger` / `.nav-links` (con `aria-expanded`, cierre con Escape y al redimensionar) y
  conecta `#btnCompartir` a `navigator.share` o, si no existe, al portapapeles.
- `home.js`: no expone nada. Solo la portada. Revela los bloques `.reveal` con
  `IntersectionObserver` y añade la clase `js` a `<html>` solo si el observador existe, así que sin
  JavaScript todo queda visible.

## Invariants

- Sin JavaScript, todo el contenido queda visible y los enlaces funcionan.

## Side Effects

- Portapapeles y Web Share API desde `nav.js`.
- Modifican el DOM y registran listeners de `scroll`, `resize`, `keydown` y `click`.

## Verification

- Run: `node build/verificar-interfaz.js` (necesita `playwright`, que no está en
  `package.json`, Chrome en `C:/Program Files/Google/Chrome/Application/chrome.exe` y el
  sitio servido en `http://127.0.0.1:4173`)
