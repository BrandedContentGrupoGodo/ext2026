/* ==========================================================================
   Branded Content — Santander Hub
   Código encapsulado y acotado al root del branded content.
   ========================================================================== */

(function () {
  "use strict";

  const root = document.querySelector('[data-bc-project="santander"]');

  if (!root) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const UPCOMING_LABEL = "PRÓXIMAMENTE";
  const SWAP_MS = 90;

  /* Base de imágenes a partir de la URL real de este script
     (.../assets/js/scripts.js → .../assets/img/).
     Funciona en GitHub Pages y cuando el documento es lavanguardia.com. */
  function resolveImgBase() {
    const nodes = document.querySelectorAll("script[src]");
    let i;
    let src;
    let match;
    for (i = 0; i < nodes.length; i++) {
      src = nodes[i].src || "";
      match = src.match(/^(.*\/assets\/)js\/scripts\.js(?:\?.*)?(?:#.*)?$/i);
      if (match) return match[1] + "img/";
    }
    return "https://brandedcontentgrupogodo.github.io/ext2026/santander/09-2026/assets/img/";
  }

  const IMG_BASE = resolveImgBase();

  function imgUrl(path) {
    if (!path) return null;
    if (/^https?:\/\//i.test(path)) return path;
    return IMG_BASE + String(path).replace(/^.*\//, "");
  }

  /* ----------------------------------------------------------------------
     DATOS
     Estados de publicación editables aquí (available: true/false).
     Rutas de imagen relativas a assets/img/; se resuelven con IMG_BASE.
     ---------------------------------------------------------------------- */

  const episodes = [
    {
      number: "01",
      title: "El futuro ya está aquí: cómo el 'reskilling' o reciclaje profesional ayuda a adaptarse a la era de la IA",
      description: "Silvia Leal aconseja identificar las tareas que la inteligencia artificial ya está transformando, aprender nuevas herramientas y apostar por la formación continua.",
      image: "https://brandedcontentgrupogodo.github.io/ext2026/santander/09-2026/assets/img/episode-01-silvia.webp",
      href: "https://www.lavanguardia.com/economia/20260915/11624779/futuro-esta-como-reskilling-reciclaje-profesional-ayuda-adaptarse-inteligencia-artificial-brl.html",
      available: true
    },
    {
      number: "02",
      title: "Las competencias que te ayudarán a crecer en tu puesto de trabajo antes de 2030",
      description: "Silvia Leal, experta en tendencias de futuro, aconseja aprovechar la formación online para aprender idiomas, habilidades digitales o inteligencia artificial",
      image: "https://brandedcontentgrupogodo.github.io/ext2026/santander/09-2026/assets/img/episode-02-silvia.webp",
      href: "https://www.lavanguardia.com/economia/20260929/11625483/competencias-te-ayudaran-crecer-puesto-trabajo-2030-brl.html",
      available: true
    },
    {
      number: "03",
      title: "Cómo incorporar la inteligencia artificial en el trabajo con criterio",
      description: "Para utilizarla con criterio, conviene contar con formación continua, conocer sus limitaciones y evaluar en qué tareas puede aportar valor.",
      image: "episode-03-silvia.webp",
      href: "https://www.lavanguardia.com/economia/20261013/11652636/como-incorporar-inteligencia-artificial-trabajo-criterio-brl.html",
      available: true
    },
    {
      number: "04",
      title: "¿Te han ascendido? Las habilidades que necesitas para ser un buen líder",
      description: "Silvia Leal explica que, para ejercer un buen liderazgo, habilidades como la comunicación, la escucha, la gestión de conflictos y el acompañamiento del equipo cobran especial importancia.",
      image: "episode-04-silvia.webp",
      href: "https://www.lavanguardia.com/economia/20261027/11665730/te-han-ascendido-habilidades-necesitas-buen-lider-brl.html",
      available: true
    },
    {
      number: "05",
      title: "¿Solo tienes 20 minutos? Así puedes incorporar la formación online a tu rutina profesional",
      description: "Silvia Leal explica cómo convertir la formación online en un hábito, aunque el tiempo sea limitado.",
      image: "episode-05-silvia.webp",
      href: "https://www.lavanguardia.com/economia/20261110/11675977/tienes-20-minutos-asi-puedes-incorporar-formacion-online-rutina-profesional-brl.html",
      available: true
    },
    {
      number: "06",
      title: "¿Y si tu próximo paso profesional estuviera en otro sector? Qué habilidades aprender",
      description: "Silvia Leal recomienda programas de formación diseñados para facilitar la transición a otros sectores.",
      image: "episode-06-silvia.webp",
      href: "https://www.lavanguardia.com/economia/20261124/11690941/proximo-paso-profesional-estuviera-sector-que-habilidades-aprender-brl.html",
      available: true
    }
  ];

  const stories = [
    {
      number: "01",
      title: "De dirigir RRHH a reinventarse como consultora: María y la importancia de seguir aprendiendo",
      description: "María es un ejemplo de cómo el aprendizaje constante permite rediseñar la propia carrera profesional ante el cambio de paradigma actual",
      image: "https://brandedcontentgrupogodo.github.io/ext2026/santander/09-2026/assets/img/story-01.webp",
      href: "https://www.lavanguardia.com/vida/20260922/11635295/dirigir-recursos-humanos-reinventarse-consultora-maria-llosent-importancia-seguir-aprendiendo-brl.html",
      available: true
    },
    {
      number: "02",
      title: "¿Qué puede aprender un ingeniero aeroespacial de un diplomático? Esta es la experiencia de Juan",
      description: "El Curso Santander | Jóvenes Líderes Iberoamericanos permitió a Juan Garrido salir de su entorno técnico y compartir experiencias con profesionales de otras disciplinas",
      image: "https://brandedcontentgrupogodo.github.io/ext2026/santander/09-2026/assets/img/story-02.webp",
      href: "https://www.lavanguardia.com/economia/20261006/11649440/que-aprender-ingeniero-aeroespacial-diplomatico-experiencia-juan-garrido-brl.html",
      available: true
    },
    {
      number: "03",
      title: "Eva Lain, la biotecnóloga que dejó Cambridge por la mina de Riotinto para cambiar la industria del metal",
      description: "Su startup fue una de las ganadoras del Santander X Global Challenge | Circular Economy Revolution, entre más de 500 candidaturas de 11 países.",
      image: "story-03.webp",
      href: "https://www.lavanguardia.com/economia/20261020/11662596/eva-lain-biotecnologa-dejo-cambridge-mina-riotinto-cambiar-industria-metal-brl.html",
      available: true
    },
    {
      number: "04",
      title: "De estudiar Medicina a ganar ocho mundiales: el camino al éxito de Susana Rodríguez",
      description: "Susana Rodríguez Gacio ha ganado en Pontevedra su octavo título mundial de paratriatlón. Antes estudió Fisioterapia y Medicina, con el apoyo de Fundación Universia.",
      image: "story-04.webp",
      href: "https://www.lavanguardia.com/vida/20261103/11671301/estudiar-medicina-ganar-ocho-mundiales-camino-exito-susana-rodriguez-brl.html",
      available: true
    },
    {
      number: "05",
      title: "“A liderar también se aprende”: las claves de María Cudeiro para dirigir equipos",
      description: "Farmacéutica de formación y directora general, cuenta cómo el programa Santander W50 cambió su forma de dirigir equipos.",
      image: "story-05.webp",
      href: "https://www.lavanguardia.com/economia/20261117/11682519/liderar-aprende-claves-maria-cudeiro-dirigir-equipos-brl.html",
      available: true
    },
    {
      number: "06",
      title: "La startup navarra que conquistó el mundo con una tecnología para reutilizar agua",
      description: "Javier, CEO y fundador de Uraphex, y Adrián, director de crecimiento (CGO), cuentan cómo nació la idea y qué ha supuesto el reconocimiento de Santander X.",
      image: "story-06.webp",
      href: "https://www.lavanguardia.com/economia/20261201/11696796/startup-navarra-encontro-nueva-forma-reutilizar-agua-quimicos-conquisto-mundo-brl.html",
      available: true
    }
  ];

  episodes.forEach(function (item) {
    item.image = imgUrl(item.image);
  });
  stories.forEach(function (item) {
    item.image = imgUrl(item.image);
  });

  /* ----------------------------------------------------------------------
     Microfade al cambiar contenido del destacado (episodios / historias).
     No desplaza layout ni re-ejecuta reveals.
     ---------------------------------------------------------------------- */

  function runSwapFade(container, updateFn) {
    if (!container || typeof updateFn !== "function") {
      if (typeof updateFn === "function") updateFn();
      return;
    }

    const targets = Array.from(container.querySelectorAll(".bc-swap-target"));

    if (prefersReducedMotion || !targets.length || !root.classList.contains("is-enhanced")) {
      updateFn();
      return;
    }

    targets.forEach(function (el) {
      el.classList.add("bc-is-swapping");
    });

    window.setTimeout(function () {
      updateFn();
      window.requestAnimationFrame(function () {
        targets.forEach(function (el) {
          el.classList.remove("bc-is-swapping");
        });
      });
    }, SWAP_MS);
  }

  /* ----------------------------------------------------------------------
     Selector destacado + cards, con soporte de disponibilidad.
     ---------------------------------------------------------------------- */

  function setThumb(el, item, label) {
    if (!el) return;
    if (el.tagName === "IMG") {
      if (item.image) {
        el.src = item.image;
        el.alt = label + item.number + ": " + item.title;
      }
    } else {
      el.textContent = label + item.number;
    }
  }

  /* Tras seleccionar una card (episodio / historia): si el destacado no está
     cómodamente visible (p. ej. el usuario ha bajado a las cards 5–6),
     hacer scroll hasta él. No se aplica a la carga inicial ni en desktop ≥1024. */
  function ensureFeaturedInView(featuredEl) {
    if (!featuredEl) return;

    const rect = featuredEl.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const visibleHeight =
      Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
    const topComfortable = rect.top >= -8 && rect.top <= vh * 0.4;
    const enoughVisible = visibleHeight >= Math.min(140, rect.height * 0.35);

    if (topComfortable && enoughVisible) return;

    featuredEl.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  function buildSelector(data, prefix, cardSelector, options) {
    options = options || {};
    const els = {
      eyebrow: root.querySelector("[data-" + prefix + "-eyebrow]"),
      title: root.querySelector("[data-" + prefix + "-title]"),
      desc: root.querySelector("[data-" + prefix + "-desc]"),
      link: root.querySelector("[data-" + prefix + "-link]"),
      thumb: root.querySelector("[data-" + prefix + "-thumb]")
    };
    const cards = Array.from(root.querySelectorAll(cardSelector));
    const eyebrowLabel = prefix === "ep" ? "EPISODIO " : "HISTORIA ";
    const thumbLabel = prefix === "ep" ? "Episodio " : "Historia ";
    const featuredEl =
      typeof options.featuredSelector === "string"
        ? root.querySelector(options.featuredSelector)
        : null;

    function isAvailable(index) {
      return !!(data[index] && data[index].available);
    }

    function applyContent(index) {
      const item = data[index];
      if (!item) return;

      if (els.eyebrow) els.eyebrow.textContent = eyebrowLabel + item.number;
      if (els.title) els.title.textContent = item.title;
      if (els.desc) els.desc.textContent = item.description;
      setThumb(els.thumb, item, thumbLabel);
      if (els.link) els.link.setAttribute("href", item.href);
    }

    function updateCards(index) {
      cards.forEach(function (card, i) {
        if (!isAvailable(i)) return;
        const active = i === index;
        card.classList.toggle("is-active", active);
        card.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function select(index, opts) {
      const item = data[index];
      if (!item || !item.available) return;

      opts = opts || {};
      const animate = opts.animate !== false;

      updateCards(index);

      if (animate && featuredEl) {
        runSwapFade(featuredEl, function () {
          applyContent(index);
        });
      } else {
        applyContent(index);
      }
    }

    cards.forEach(function (card, i) {
      const item = data[i];
      const titleEl = card.querySelector(".bc-card__title");
      if (titleEl && item) titleEl.textContent = item.title;

      let status = card.querySelector(".bc-card__status");
      if (!status) {
        status = document.createElement("span");
        status.className = "bc-card__status";
        card.appendChild(status);
      }

      /* Historias bloqueadas: nunca mostrar foto (aunque el asset exista). */
      const media = card.querySelector(".bc-card__media");
      if (media && item && !item.available) {
        media.classList.add("bc-card__media--locked");
        const img = media.querySelector("img");
        if (img) img.remove();
        if (!media.querySelector(".bc-lock")) {
          media.insertAdjacentHTML(
            "beforeend",
            '<svg class="bc-lock" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
              '<path fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" d="M8 11V8a4 4 0 118 0v3"/>' +
              '<rect x="6" y="11" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.75"/>' +
              "</svg>"
          );
        }
      }

      if (item && item.available) {
        /* Normalizar card publicada (también si el HTML venía bloqueado). */
        card.classList.remove("is-upcoming");
        card.disabled = false;
        card.removeAttribute("aria-disabled");
        card.removeAttribute("tabindex");
        if (!card.hasAttribute("aria-pressed")) {
          card.setAttribute("aria-pressed", "false");
        }

        const lockBadge = card.querySelector(".bc-card__lock");
        if (lockBadge) lockBadge.remove();

        if (media && media.classList.contains("bc-card__media--locked")) {
          media.classList.remove("bc-card__media--locked");
          media.removeAttribute("aria-hidden");
          const lockSvg = media.querySelector(".bc-lock");
          if (lockSvg) lockSvg.remove();
          if (item.image) {
            let img = media.querySelector("img");
            if (!img) {
              img = document.createElement("img");
              img.alt = "";
              img.width = 110;
              img.height = 140;
              img.decoding = "async";
              media.appendChild(img);
            }
            img.src = item.image;
          }
        }

        status.textContent = "";
        status.hidden = true;
        card.addEventListener("click", function () {
          select(i, { animate: true });
          if (typeof options.afterCardSelect === "function") {
            options.afterCardSelect();
          }
        });
      } else {
        card.classList.add("is-upcoming");
        card.disabled = true;
        card.setAttribute("aria-disabled", "true");
        card.setAttribute("tabindex", "-1");
        card.removeAttribute("aria-pressed");

        const titleHasUpcoming =
          item && /^pr[oó]ximamente\s*:/i.test(String(item.title || ""));
        if (titleHasUpcoming) {
          /* Evitar duplicar "PRÓXIMAMENTE" si el título ya lo dice. */
          status.textContent = "";
          status.hidden = true;
        } else {
          status.textContent = UPCOMING_LABEL;
          status.hidden = false;
        }

        if (prefix === "ep" && !card.querySelector(".bc-card__lock")) {
          const lock = document.createElement("span");
          lock.className = "bc-card__lock";
          lock.setAttribute("aria-hidden", "true");
          lock.innerHTML =
            '<svg class="bc-lock bc-lock--sm" viewBox="0 0 24 24" focusable="false">' +
            '<path fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" d="M8 11V8a4 4 0 118 0v3"/>' +
            '<rect x="6" y="11" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.75"/>' +
            "</svg>";
          const num = card.querySelector(".bc-card__num");
          if (num && num.parentNode === card) {
            card.insertBefore(lock, num.nextSibling);
          } else {
            card.appendChild(lock);
          }
        }
      }
    });

    /* Episodios: siempre el último disponible. Historias: el primero. */
    var initialIndex = -1;
    if (options.initialSelect === "last") {
      data.forEach(function (d, i) {
        if (d.available) initialIndex = i;
      });
    } else {
      initialIndex = data.findIndex(function (d) {
        return d.available;
      });
    }
    if (initialIndex >= 0) select(initialIndex, { animate: false });

    return { select: select, isAvailable: isAvailable };
  }

  function lastAvailableIndex(data) {
    var last = -1;
    data.forEach(function (d, i) {
      if (d.available) last = i;
    });
    return last;
  }

  const episodeFeatured = root.querySelector(".bc-episode-featured");
  const storyFeatured = root.querySelector(".bc-story-featured");

  function afterFeaturedCardSelect(featuredEl) {
    // En desktop (≥1024) no hace falta scroll automático (Historias es sticky).
    // En tablet/mobile sí reenfocamos el detalle si no está visible.
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      ensureFeaturedInView(featuredEl);
    }
  }

  const episodeCtrl = buildSelector(episodes, "ep", ".bc-episode-card", {
    featuredSelector: ".bc-episode-featured",
    initialSelect: "last",
    afterCardSelect: function () {
      afterFeaturedCardSelect(episodeFeatured);
    }
  });
  const storyCtrl = buildSelector(stories, "story", ".bc-story-card", {
    featuredSelector: ".bc-story-featured",
    afterCardSelect: function () {
      afterFeaturedCardSelect(storyFeatured);
    }
  });

  /* ----------------------------------------------------------------------
     Anchors internos → #episodios: scroll suave (hero + manifiesto)
     ---------------------------------------------------------------------- */

  function scrollToEpisodes(event) {
    const episodesSection = root.querySelector("#episodios");
    if (!episodesSection) return;
    event.preventDefault();
    episodesSection.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  root.querySelectorAll('a.bc-cta[href="#episodios"]').forEach(function (cta) {
    cta.addEventListener("click", scrollToEpisodes);
  });

  /* ----------------------------------------------------------------------
     Retratos del hero: navegación configurable por data-*
     El retrato de episodio apunta siempre al último capítulo disponible.
     ---------------------------------------------------------------------- */

  const lastEpisodeIndex = lastAvailableIndex(episodes);
  const heroEpisodePortrait = root.querySelector(
    '.bc-portrait[data-type="episode"]'
  );
  if (heroEpisodePortrait && lastEpisodeIndex >= 0) {
    heroEpisodePortrait.setAttribute("data-index", String(lastEpisodeIndex));
  }

  const portraits = Array.from(root.querySelectorAll(".bc-portrait"));

  portraits.forEach(function (portrait) {
    const type = portrait.getAttribute("data-type");
    const targetId = portrait.getAttribute("data-target");
    const index = parseInt(portrait.getAttribute("data-index"), 10) || 0;
    const ctrl = type === "story" ? storyCtrl : episodeCtrl;

    if (!ctrl.isAvailable(index)) {
      portrait.classList.add("is-upcoming");
      portrait.disabled = true;
      portrait.setAttribute("aria-disabled", "true");
      portrait.setAttribute("tabindex", "-1");

      const play = portrait.querySelector(".bc-play");
      if (play) play.hidden = true;

      if (!portrait.querySelector(".bc-portrait__lock")) {
        portrait.insertAdjacentHTML(
          "beforeend",
          '<span class="bc-portrait__lock" aria-hidden="true">' +
            '<svg class="bc-lock" viewBox="0 0 24 24" focusable="false">' +
            '<path fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" d="M8 11V8a4 4 0 118 0v3"/>' +
            '<rect x="6" y="11" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.75"/>' +
            "</svg>" +
            "</span>"
        );
      }

      const label = portrait.querySelector(".bc-visually-hidden");
      if (label) {
        label.textContent = "Contenido próximamente disponible";
      }
      return;
    }

    portrait.addEventListener("click", function () {
      if (!ctrl.isAvailable(index)) return;

      ctrl.select(index, { animate: true });

      const section = targetId ? root.querySelector("#" + targetId) : null;
      if (section) {
        section.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  });

  /* ----------------------------------------------------------------------
     MOTION — hero enter + reveals (IntersectionObserver + salvage)
     ---------------------------------------------------------------------- */

  function initMotion() {
    if (prefersReducedMotion) return;

    const supportsObserver = "IntersectionObserver" in window;
    if (!supportsObserver) return;

    root.classList.add("is-enhanced");

    /* Hero: entrada al cargar (no depende de scroll) */
    window.requestAnimationFrame(function () {
      root.classList.add("bc-hero-ready");
    });

    const pending = new Set(
      Array.from(root.querySelectorAll(".reveal")).filter(function (el) {
        return !el.classList.contains("is-visible");
      })
    );

    if (!pending.size) return;

    let rafId = 0;
    let observer = null;

    function cleanup() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function revealEl(el) {
      if (!pending.has(el)) return;
      el.classList.add("is-visible");
      pending.delete(el);
      if (observer) observer.unobserve(el);
      if (!pending.size) cleanup();
    }

    function revealPassed() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      pending.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        /* Visible en viewport o ya rebasado por arriba */
        if (rect.top < vh * 0.92) {
          revealEl(el);
        }
      });
    }

    function onScrollOrResize() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(function () {
        rafId = 0;
        revealPassed();
      });
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealEl(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.12
      }
    );

    pending.forEach(function (el) {
      observer.observe(el);
    });

    window.addEventListener("scroll", onScrollOrResize, { passive: true, capture: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    /* Comprobación inicial (carga desplazada / deep-link) */
    revealPassed();
  }

  initMotion();
})();
