# ACCIONA · Código Cero — Guía para la PM durante las vacaciones
## Cómo corregir únicamente textos y cifras de las infografías en Xalok

**Artículo programado para el viernes 11/12/2026**:
https://www.lavanguardia.com/dinero/20261211/11704095/edificios-cero-emisiones-vivienda-eficiencia-energetica-streaming-brl.html

Esta guía sirve si el fragmento HTML de Xalok incorpora el mismo marcado que `acciona/cap13/index.html`. **No hemos accedido al fragmento guardado en Xalok para confirmarlo**. Si no aparecen estas clases, NO improvisar una modificación.

### Regla principal

Abrir en Xalok el bloque de HTML libre que contiene el capítulo, **en modo código/fuente HTML**. Localizar el texto exacto con Buscar (`Ctrl + F`). Modificar únicamente los caracteres visibles **entre la apertura y el cierre de la etiqueta**. Nunca borrar etiquetas, clases, atributos `data-*`, `input`, `label`, `svg`, `script` ni `style`. No pegar textos completos desde Word en un editor visual, porque puede introducir formato.

Guardar y revisar la **URL de prueba de Xalok** antes de publicar o volver a programar. No modificar la prueba de GitHub para arreglar textos del CMS.

### Infografía 1 — Cómo se acredita un edificio sostenible

Buscar `bc-acciona__infographic-title` dentro de la sección con `id="bc-acciona-acredita"` para el título; `bc-acciona__infographic-lead` para el subtítulo.

Las cuatro claves aparecen en `.bc-acciona__checks`. Cada una tiene:
- `.bc-acciona__check-num`: 01 / 02 / 03 / 04.
- `.bc-acciona__check-kicker`: categoría (Requisito legal, Medición, Certificación, Control externo).
- `.bc-acciona__check-title`: título de la clave (**dentro de un label que contiene el checkbox**).
- `.bc-acciona__check-text`: descripción de cada clave.

Por ejemplo, para corregir la descripción de la primera clave:
```html
<p class="bc-acciona__check-text">La directiva europea exige que los edificios nuevos sean de cero emisiones desde 2030 (2028 en los públicos) y que no usen combustibles fósiles.</p>
```
Sustituir **solo el texto entre `>` y `</p>`**, sin tocar el resto de la etiqueta.

**Especialmente importante:** la checklist incluye casillas nativas y un pequeño script para poder marcar/desmarcar cada apartado al hacer clic. No borrar `<input class="bc-acciona__check-input" type="checkbox">` ni `<span class="bc-acciona__check-icon"...>` si se cambia el título.

### Infografía 2 — La descarbonización de los edificios, en cifras

Buscar el encabezado con `id="bc-acciona-cifras"`. Debajo hay ocho elementos `<li class="bc-acciona__stat">`. En cada uno:
- `.bc-acciona__stat-value`: cifra principal.
- `.bc-acciona__stat-label`: explicación.

Valores actuales, en orden: **40 %**, **36 %**, **2030**, **2050**, **50 %**, **100 %**, **−74,45 %**, **−76,47 %**.

Ejemplo:
```html
<p class="bc-acciona__stat-value">40 %</p>
<p class="bc-acciona__stat-label">Consumo final de energía de la UE que corresponde a los edificios</p>
```
Si cambia una cifra, comprobar también si debe cambiar su explicación, otro párrafo del artículo o la fuente. No corregir solo una aparición y dejar datos contradictorios.

### Qué NO debería modificar la PM

- Estructura HTML, estilos, iconos, animaciones, JavaScript o tamaños de la infografía.
- Etiquetas, atributos, enlaces y rutas de los recursos.
- Texto legal, citas o cifras sustanciales sin aprobación editorial.
- URL programada, metadatos ni JSON-LD generado por Xalok.

Si el cambio implica **añadir o quitar módulos, rediseñar gráficos, cambiar interacción o añadir una cifra nueva**, necesitará soporte técnico.

### Lista de comprobación final

1. Textos de las dos infografías legibles en escritorio y móvil.
2. Las cuatro casillas de la infografía 1 se marcan y desmarcan.
3. No se rompe el formato ni desaparece ninguna cifra.
4. Si cambia un dato, la fuente y el cuerpo del artículo siguen coherentes.
5. La galería conserva sus dos fotos de igual altura en escritorio.
6. La programación de Xalok sigue activa para el viernes 11/12/2026.

### Hub de Código Cero

El hub actual de La Vanguardia es:
https://www.lavanguardia.com/vida/20251212/11350968/codigo-cero-acciona-empresas-transforman-energia-sostenibilidad-streaming-brl.html

Se ha preparado un script externo para insertar automáticamente una tarjeta nueva **desde el viernes 11/12/2026 a las 09:00 hora de Barcelona**. El script está publicado en el repositorio `BrandedContentGrupoGodo/ext`:
`https://brandedcontentgrupogodo.github.io/ext/acciona/2025/hub/assets/js/cap13-20261211.js`

**Para que funcione en el hub real, todavía hay que incluir la referencia a este archivo dentro del HTML libre del hub en Xalok.** El simple hecho de subir un archivo JS a GitHub **no modifica** el HTML ya guardado en el CMS.

Insertar una sola vez en el hub:
```html
<script src="https://brandedcontentgrupogodo.github.io/ext/acciona/2025/hub/assets/js/cap13-20261211.js" defer></script>
```

Probar antes del 11 añadiendo **`#accionaCap13Preview`** al final de la URL del hub (es preferible al parámetro `?accionaCap13Preview=1`, porque el fragmento `#` no se envía al servidor). La tarjeta debe aparecer solo en esta vista de prueba. Verificar que todas las tarjetas anteriores siguen. En la URL sin parámetro, la nueva tarjeta no debe salir antes de las 09:00 del viernes 11. Una vez pasada esa hora, aparecerá al abrir o refrescar el hub. Si el artículo se publica después de las 09:00, ajustar la hora en el JS antes de instalarlo.

**Si la vista previa no aparece:** forzar la recarga del archivo externo cambiando en el bloque HTML de Xalok únicamente la ruta del JS a `.../cap13-20261211.js?v=3`, manteniendo el atributo `defer`. No añadir un segundo script ni cambiar la fecha. Abrir el hub con `#accionaCap13Preview`, refrescar y verificar que aparece una tarjeta nueva con imagen del capítulo 13. El archivo externo también espera ahora hasta 30 s si las tarjetas del hub tardan en insertarse por el CMS.
