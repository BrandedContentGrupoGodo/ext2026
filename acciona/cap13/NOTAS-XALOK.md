# ACCIONA · Código Cero — Capítulo 13
## Notas vigentes para preparar Xalok

URL de prueba: https://brandedcontentgrupogodo.github.io/ext2026/acciona/cap13/

### Infografía 1 — «Cómo se acredita un edificio sostenible»

**Versión vigente: checklist interactiva dentro de los cuatro apartados, SIN sello ni círculo sobre el edificio.**

- El círculo/badge «VERIFICADO» se ha eliminado por completo del HTML y CSS, porque no correspondía a ningún dato concreto y se desbordaba.
- Cada paso 01–04 tiene una **casilla de verificación visible justo después de su título**, dentro del texto de la tarjeta.
- Pulsar cualquier parte de la fila marca/desmarca la casilla; en teclado se puede enfocar la casilla nativa y usar barra espaciadora. Las cuatro casillas son independientes y se pueden desmarcar.
- Se emplean `input[type="checkbox"]` nativos dentro de `.bc-acciona__check-label`, con estado visual mediante `.bc-acciona__check-input:checked + .bc-acciona__check-icon` y `.bc-acciona__check:has(...:checked)`.
- `mountProofChecklist(root)` en `assets/js/scripts.js` permite pulsar también la fila completa. Sin JavaScript, pulsar el título/casilla sigue funcionando.
- El edificio solo conserva una aparición sutil cuando entra en pantalla (`mountProofStory(root)`, `IntersectionObserver`); los **checks jamás se marcan automáticamente**, solo con intervención del lector.
- Los textos editoriales existentes (títulos, párrafos, cifras y fuentes) no se han reescrito.
- No reintroducir la antigua rueda, el badge 04, el sello VERIFICADO, `aria-pressed`, botones superpuestos ni selección ficticia.
- No guardar el estado del checklist automáticamente entre visitas; es una lectura de comprobación, no una acreditación real de ningún edificio.
- Respetar `prefers-reduced-motion`; el módulo sigue siendo legible sin animaciones.

### Galería de dos fotografías — corrección que se mantiene

- `.bc-acciona__photos`: `grid-template-columns: repeat(2, minmax(0, 1fr))` para columnas iguales.
- Cada `.bc-acciona__photo`: `aspect-ratio: 16 / 10; overflow: hidden`.
- `.bc-acciona__photo img`: `width: 100%; height: 100%; object-fit: cover`.
- En móvil sigue pasando a una sola columna.

### Traspaso para Xalok

1. Ejecutar `git status` y actualizar la copia local de `main` sin perder cambios (`git pull --ff-only origin main` si procede).
2. Leer el `index.html`, `assets/css/main.css` y `assets/js/scripts.js` **más recientes** de `acciona/cap13/`.
3. Preparar el fragmento con estilos encapsulados bajo `.bc-acciona`, scripts aislados para `[data-bc-project="acciona-cap13"]` y rutas absolutas.
4. Preservar el control nativo de checkbox y `mountProofChecklist(root)` en Xalok. Evitar que estilos globales del CMS oculten las casillas o afecten el estado `:checked`.
5. Evitar ID de artículo hardcodeado, cambios en JSON-LD o metadatos de Xalok y alteraciones en «Ofrecido por».
6. QA: cada fila marca y desmarca su check, se puede accionar con teclado, no aparece sello en el edificio, las dos fotografías tienen la misma altura en escritorio y correcta disposición móvil.
7. El ID definitivo de YouTube sigue pendiente: no usar el de otro capítulo.

**No sustituir estos archivos por versiones previas de Cursor.**
