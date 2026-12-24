/* Hacer empresa · datos de la serie
   Este es el archivo que se edita al publicar un capítulo.

   Producción (www.lavanguardia.com y admin.lavanguardia.com):
   se usan `url` y `hub`. `urlPrueba` y `hubPrueba` no se leen.
   Publicado = hora de salida cumplida (05:00, Europe/Madrid) y `url` no vacía.
   El 01 lleva `lanzamiento: true`: con `url` está publicado siempre.
   En admin, cualquiera con `url` cuenta como publicado. Sin `url`, «Próximamente».

   Prueba (local y github.io):
   los enlaces salen de `urlPrueba` y `hubPrueba`, nunca de `url` ni de `hub`.
   Publicado solo por la fecha simulada; el 01, siempre. No hace falta `url`.
   Los episodios 03 a 06 se rellenan con lorem ipsum a partir de su fecha.
   - sin ?fecha, simula el lanzamiento: 30 nov 2026, 09:00 (Europe/Madrid)
   - ?fecha=2026-12-28T09:00  (también vale ?fecha=2026-12-28)
   - ?sinurl=1  usa `url` y `hub` también en la maqueta
   En lavanguardia.com el reloj de prueba se ignora.
   `enlaceCampaña` enlaza las menciones marcadas de «Hacer empresa» en el capítulo.
   `enlacesCampaña` hace lo mismo con cambio por fecha: se usa el último `desde` ya cumplido
   (en la maqueta, con el reloj de ?fecha). Si no hay ninguno vigente, no hay enlace.
   `enlaceCampañaHub` hace lo mismo en el hub. Vacío = el nombre queda en cursiva, sin enlace.
   `ctaTexto` y `ctaBoton` de la serie pintan la tarjeta de «La decisión» en todos los capítulos.
   Un episodio puede definir los suyos; si no, usa los de la serie. El enlace es el de campaña vigente.
   Si falta el texto, el botón o el enlace, el bloque no se pinta.
   `sobreLaSerie` es el cierre común de los capítulos. `sobreLaSerieHub` es el párrafo de «Sobre la serie» del hub: hoy es más largo y se conserva tal cual.
   `creditos` es la línea de créditos de todas las piezas. serie.js los pinta en los contenedores vacíos.

   Imagen: primero `img` / `imgMini`. Si faltan y hay `youtubeId`, la miniatura de YouTube.
   Los campos marcados como provisionales puede cambiarlos el cliente.
*/
window.HACER_EMPRESA = {
  hub: "https://www.lavanguardia.com/economia/20261130/11694871/hacer-empresa-decisiones-cambian-rumbo-empresa-sabadell-brl.html",
  hubPrueba: "index.html",
  enlaceCampañaHub: "https://www.bancsabadell.com/bsnacional/es/empresas/hub-empresa/hacer-empresa/?dlink=mc-spo:nf-lavanguardia:nc-zzzz_brn_brd_not_punct_hacerempresacomms:c-generico:t-cas:tp-all:sp-tradicional",
  sobreLaSerie: "Hacer empresa es una serie de seis conversaciones en vídeo, impulsada por Banco Sabadell, que explora los momentos decisivos de diferentes proyectos empresariales.",
  sobreLaSerieHub: "Hacer empresa es una serie de seis conversaciones en vídeo, impulsada por Banco Sabadell, que explora los momentos decisivos de diferentes proyectos empresariales: las decisiones que marcaron su futuro y las personas que hicieron posible llevarlas adelante.",
  creditos: "Coordinación: Helena Moreno | Diseño y maquetación: Alejandra Santander | Redacción: Alejandra Muñoz | Producción audiovisual: After y Linkvids | Un proyecto de Brandslab. Godó Nexus.",
  ctaTexto: "¿Qué decisiones pueden cambiar el futuro de una empresa? Emprender implica asumir riesgos, aprender de los errores y saber renunciar a determinados caminos para avanzar en otros. Descubre cómo han afrontado estos desafíos los protagonistas de Hacer empresa, un proyecto de Banco Sabadell que puedes seguir en Sabadell Hub Empresa",
  ctaBoton: "Explora más historias empresariales",
  episodios: [
    {
      n: "01",
      empresa: "NOX",
      sale: "2026-11-30T08:00:00+01:00",
      lanzamiento: true,
      url: "https://www.lavanguardia.com/economia/20261130/11694860/hacer-empresa-decisiones-cambian-rumbo-empresa-sabadell-nox-brl.html",
      urlPrueba: "01-nox.html",
      titular: "Emprender a los 40 años en un negocio donde pocos veían oportunidades",
      entradilla: "Jesús Ballvé, fundador de NOX, recuerda los errores que casi acabaron con su empresa y las decisiones que le permitieron seguir adelante",
      titularCorto: "Emprender a los 40 y desafiar las dudas", /* provisional */
      img: "img/nox.webp",
      imgSrcset: "img/nox-800.webp 800w, img/nox-1280.webp 1280w, img/nox.webp 1920w",
      imgMini: "img/nox-mini.webp",
      imgAlt: "Jesús Ballvé, Alfonso Bastida, Paula Ballvé y Miguel Lamperti en la conversación de Hacer empresa",
      imgMiniAlt: "Jesús Ballvé, fundador y CEO de NOX",
      youtubeId: "Q5CPpiYf7tk",
      enlaceCampaña: "https://www.bancsabadell.com/bsnacional/es/empresas/hub-empresa/hacer-empresa/nox/?dlink=mc-spo:nf-la_vanguardia:nc-zzzz_brn_brd_not_punct_hacerempresacomms:c-nox:f-art%C3%ADculo_:tp-all:sp-tradicional",
      decision: "Viajar a China con una pala y una última oportunidad", /* provisional */
      cita: "“Los fallos habían sido nuestros y estaba en nuestra mano rectificar y aprender, y volver a hacerlo bien”", /* provisional */
      autorCita: "Jesús Ballvé, fundador y CEO de NOX"
    },
    {
      n: "02",
      empresa: "VICIO",
      sale: "2026-12-28T05:00:00+01:00",
      url: "https://www.lavanguardia.com/economia/20261228/11716266/hacer-empresa-vicio-hamburguesas-renunciar-crecer-sabadell-brl.html",
      urlPrueba: "02-vicio.html",
      titular: "Renunciar para crecer: la decisión que ayudó a transformar una pequeña empresa en una marca de éxito",
      titularCorto: "Renunciar para crecer",
      entradilla: "VICIO empezó vendiendo pizzas y hamburguesas hasta que decidió concentrarse en un solo producto. Banco Sabadell recupera esta historia de decisiones y aprendizajes en su serie Hacer empresa",
      img: "img/vicio.webp",
      imgSrcset: "img/vicio-800.webp 800w, img/vicio-1280.webp 1280w, img/vicio.webp 1920w",
      imgMini: "img/vicio-mini.webp",
      imgAlt: "Oriol de Pablo, Mariano Citterio, Luis Daniel García y Francesc Escuert en la conversación de Hacer empresa",
      imgMiniAlt: "Tres de los participantes conversan en torno a la mesa en el episodio de VICIO de Hacer empresa",
      youtubeId: "TanLQBOmRdo",
      enlacesCampaña: [
        { desde: "2026-12-28T00:00:00+01:00", url: "https://www.bancsabadell.com/bsnacional/es/empresas/hub-empresa/hacer-empresa/vicio/?dlink=mc-spo:nf-lavanguardia:nc-zzzz_brn_brd_not_punct_hacerempresacomms:c-vicio:f-articulo_:t-cas:tp-all:sp-tradicional" },
        { desde: "2026-12-29T00:00:00+01:00", url: "https://www.bancsabadell.com/bsnacional/es/empresas/hub-empresa/hacer-empresa/?dlink=mc-spo:nf-lavanguardia:nc-zzzz_brn_brd_not_punct_hacerempresacomms:c-vicio:f-articulo_:t-cas:tp-all:sp-tradicional" }
      ],
      decision: "Dejar las pizzas para centrarse solo en las hamburguesas",
      cita: "Una gran simplicidad externa cobija una gran complejidad interna",
      autorCita: "Mariano Citterio, chef ejecutivo de VICIO"
    },
    { n: "03", sale: "2027-01-11T05:00:00+01:00", urlPrueba: "plantilla-capitulo.html?ep=03", youtubeId: "", imgAlt: "", imgMiniAlt: "" },
    { n: "04", sale: "2027-01-25T05:00:00+01:00", urlPrueba: "plantilla-capitulo.html?ep=04", youtubeId: "", imgAlt: "", imgMiniAlt: "" },
    { n: "05", sale: "2027-02-08T05:00:00+01:00", urlPrueba: "plantilla-capitulo.html?ep=05", youtubeId: "", imgAlt: "", imgMiniAlt: "" },
    { n: "06", sale: "2027-02-22T05:00:00+01:00", urlPrueba: "plantilla-capitulo.html?ep=06", youtubeId: "", imgAlt: "", imgMiniAlt: "" }
  ]
};
