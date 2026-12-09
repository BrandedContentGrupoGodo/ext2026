# ACCIONA · Código Cero — Capítulo 13
## Notas vigentes para generar el fragmento de Xalok

URL de prueba: https://brandedcontentgrupogodo.github.io/ext2026/acciona/cap13/

**Atención:** Hubo una prueba de interacción en la infografía 1 que se descartó por no aportar valor editorial. **El estado final aprobado de la infografía es estático**, igual que el diseño de Figma. No restablecer la versión interactiva de los commits antiguos.

### Infografía 1 — Cómo se acredita un edificio sostenible

- La infografía explica cuatro claves completas, visibles simultáneamente y numeradas del 01 al 04.
- El «04» rojo que aparece sobre el edificio es un elemento decorativo fijo que representa el total de claves; **NO es un indicador de selección ni un botón**.
- No implementar `mountProof`, ni agregar botones superpuestos, cambio de número en la insignia, `aria-pressed`, estado `.is-active` o controles de teclado artificiales.
- Esta decisión se aplicó en `main` en los commits:
  - `9c89e258e585c9a96f44dfd002866e8b87f9e390` — `assets/js/scripts.js`
  - `4d0fd58138a9bda92ab227c5cc6980ee19dfe90c` — `assets/css/main.css`
- **NO copiar de versiones anteriores** a estos commits. El contenido debe ser accesible de forma nativa y leíble sin JavaScript.

### Galería de dos fotografías — corrección que SÍ se conserva

- Commit de referencia: `ce4c88db8f5e28847d4f44935cb3031a0ea4ff56`.
- `.bc-acciona__photos`: dos columnas del mismo ancho (`grid-template-columns: repeat(2, minmax(0, 1fr))`).
- Cada `.bc-acciona__photo`: `aspect-ratio: 16 / 10; overflow: hidden`.
- `.bc-acciona__photo img`: `width: 100%; height: 100%; object-fit: cover`.
- Mantener la adaptación móvil a una columna y evitar deformar las fotografías.

### Instrucciones de traspaso a Xalok

1. Revisar `git status` y actualizar la copia local con seguridad. Si es posible y sin perder cambios locales, usar `git pull --ff-only origin main`.
2. Trabajar desde los archivos actuales de `acciona/cap13/index.html`, `assets/css/main.css`, `assets/js/scripts.js`.
3. Preparar el fragmento de Xalok con CSS encapsulado en `.bc-acciona`, scripts aislados para `[data-bc-project="acciona-cap13"]` y rutas absolutas de recursos.
4. No depender de IDs de artículo de Xalok, no modificar los metadatos/JSON-LD que genera el CMS ni interferir con «Ofrecido por».
5. En QA comprobar: las cuatro claves visibles y legibles, el «04» fijo, las dos fotografías de igual altura en escritorio, la galería a una columna en móvil, y los estilos dentro de la página de prueba de La Vanguardia.
6. El vídeo continúa sin ID de YouTube validado; no reutilizar el del capítulo anterior.

**Estado definitivo: primera infografía estática; fotografías alineadas.**
