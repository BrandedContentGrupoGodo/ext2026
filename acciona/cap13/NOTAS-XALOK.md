# ACCIONA · Código Cero — Capítulo 13
## Notas de traspaso para generar el fragmento de Xalok

**Estado:** La página de prueba está en `acciona/cap13/`. Estas notas documentan dos correcciones ya publicadas directamente en `main` después del primer desarrollo en Cursor. **No deben perderse al generar el fragmento para Xalok.**

URL de prueba: https://brandedcontentgrupogodo.github.io/ext2026/acciona/cap13/

### Cambios realizados directamente en GitHub

1. **Interacción de la infografía «Cómo se acredita un edificio sostenible»**
   - Commit: `06c577f040504e9aefea67e49e7dba38545b2aab`
   - Archivo: `acciona/cap13/assets/js/scripts.js`
   - Se añadió `mountProof(root)`, que se ejecuta en `boot()`.
   - Las cuatro filas `.bc-acciona__check` reciben un botón `.bc-acciona__check-select` para activar los pasos 01–04 con clic o toque.
   - Soporta flechas, Inicio y Fin mediante teclado, muestra el estado con `aria-pressed` y la clase `.is-active`, y actualiza el texto del sello circular `.bc-acciona__proof-badge` (01–04).
   - El texto de las cuatro claves permanece visible incluso si falla JavaScript. No volver a convertir la infografía en una rueda ni reducirla a un «04» fijo.

2. **Estados visuales de la infografía y galería de imágenes**
   - Commit: `ce4c88db8f5e28847d4f44935cb3031a0ea4ff56`
   - Archivo: `acciona/cap13/assets/css/main.css`
   - Los estados de `.bc-acciona__check[data-proof-enhanced="true"]` diferencian inactivo, hover y activo. La barra roja solo corresponde al paso seleccionado.
   - El botón superpuesto `.bc-acciona__check-select` recibe un foco visible.
   - La galería `.bc-acciona__photos` utiliza **dos columnas iguales**: `grid-template-columns: repeat(2, minmax(0, 1fr))`.
   - Cada `.bc-acciona__photo` mantiene `aspect-ratio: 16 / 10; overflow: hidden`; las imágenes tienen `width: 100%; height: 100%; object-fit: cover`, para igualar la altura sin deformarlas.
   - Se conserva la adaptación existente a una columna en pantallas estrechas.

### Antes de generar Xalok

- Ejecutar `git status` y después actualizar el árbol local con `git pull --ff-only origin main` **solo si el árbol y la rama lo permiten**. No hacer reset ni pisar cambios locales ajenos.
- Revisar la versión **actual** de `index.html`, `assets/css/main.css` y `assets/js/scripts.js` en `acciona/cap13/`. No usar una copia anterior al código de los commits citados.
- Al construir el fragmento de Xalok, incluir/servir el CSS y el JS actualizados y mantener la inicialización de `mountProof(root)`. El JS debe ejecutarse correctamente dentro de `[data-bc-project="acciona-cap13"]` y no actuar en otros contenidos.
- Mantener todos los estilos encapsulados bajo `.bc-acciona`, no depender de IDs de artículo de Xalok y respetar sus metadatos/JSON-LD y la franja «Ofrecido por».
- No confundir la prueba `index.html` con el fragmento que se pega en el CMS: adaptar rutas absolutas y carga única de recursos para producción.
- **QA obligatorio en Xalok:** seleccionar 01, 02, 03 y 04 con clic/toque/teclado; confirmar la sincronización del sello y los estados; confirmar que las dos fotos tienen idéntica altura en escritorio y distribución correcta en móvil. Verificar también el resultado en el artículo de prueba de La Vanguardia, porque sus estilos globales pueden interferir.
- El vídeo tiene `data-youtube-id` vacío hasta recibir el ID definitivo. No reutilizar el vídeo del capítulo anterior.

**No regenerar ni sobrescribir estos ajustes por accidente.**
