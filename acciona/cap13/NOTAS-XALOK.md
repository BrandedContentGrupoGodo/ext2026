# ACCIONA · Código Cero — Capítulo 13
## Notas vigentes para preparar Xalok

URL de prueba: https://brandedcontentgrupogodo.github.io/ext2026/acciona/cap13/

### Infografía 1 — «Cómo se acredita un edificio sostenible»

**Versión final: animación narrativa de entrada en scroll, sin selección ficticia.**

- El contenido editorial de los cuatro apartados permanece **exactamente como estaba**, visible y legible.
- El sello del edificio dice **«VERIFICADO»** (en vez del ambiguo «04»). Es el cierre gráfico de las cuatro comprobaciones, no una acreditación real de un edificio concreto.
- Al entrar el módulo en viewport, se anima **una sola vez**:
  1. Entrada sutil del panel izquierdo.
  2. Aparición de la ilustración del edificio.
  3. Activación secuencial de las cuatro barras rojas (01 → 04), con leve movimiento de los bloques.
  4. Aparición final del sello «VERIFICADO».
- JS: `mountProofStory(root)` en `acciona/cap13/assets/js/scripts.js`; usa `IntersectionObserver`, con fallback sin movimiento.
- CSS: `assets/css/main.css` tiene animaciones `accionaProof*`, bajo `prefers-reduced-motion: no-preference`.
- **No reintroducir** `mountProof`, botones invisibles, selección por clic o teclado, `aria-pressed`, número cambiante del sello ni rueda interactiva.
- Si JavaScript no carga o el usuario solicita menos movimiento, se debe mostrar la infografía completa y el sello sin animación.
- Los textos dentro de los cuatro bloques y todo el artículo **no se han modificado**.

### Galería de dos fotografías — corrección que se mantiene

- `.bc-acciona__photos`: `grid-template-columns: repeat(2, minmax(0, 1fr))` para columnas iguales.
- Cada `.bc-acciona__photo`: `aspect-ratio: 16 / 10; overflow: hidden`.
- `.bc-acciona__photo img`: `width: 100%; height: 100%; object-fit: cover`.
- En móvil sigue pasando a una sola columna.

### Traspaso para Xalok

1. Ejecutar `git status` y actualizar la copia local de `main` sin perder cambios (`git pull --ff-only origin main` si procede).
2. Leer el `index.html`, `assets/css/main.css` y `assets/js/scripts.js` **más recientes** de `acciona/cap13/`.
3. Preparar el fragmento con estilos encapsulados bajo `.bc-acciona`, scripts aislados para `[data-bc-project="acciona-cap13"]` y rutas absolutas.
4. Preservar el funcionamiento de `mountProofStory(root)` en el HTML integrado y comprobar `IntersectionObserver` dentro del artículo de prueba de La Vanguardia.
5. Evitar ID de artículo hardcodeado, cambios en JSON-LD o metadatos de Xalok y alteraciones en «Ofrecido por».
6. QA: orden visual de animación, sello «VERIFICADO» al final, respetar movimiento reducido, legibilidad sin JS, alturas iguales de ambas fotos y responsive.
7. El ID definitivo de YouTube sigue pendiente: no usar el de otro capítulo.

**No sustituir estos archivos por versiones previas de Cursor.**
