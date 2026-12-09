/* Código Cero — ACCIONA capítulo 13
   Inicialización acotada al root. El vídeo solo se monta si hay un ID válido. */
(function () {
  "use strict";

  var YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

  function mountVideo(root) {
    var slot = root.querySelector(".bc-acciona__video");
    if (!slot || slot.getAttribute("data-bc-acciona-video") === "1") return;
    slot.setAttribute("data-bc-acciona-video", "1");

    var videoId = (slot.getAttribute("data-youtube-id") || "").trim();
    if (!YOUTUBE_ID.test(videoId)) return;

    var frame = slot.querySelector(".bc-acciona__video-frame");
    if (!frame || frame.querySelector("iframe")) return;

    var title = slot.getAttribute("data-video-title") || "Vídeo de ACCIONA";
    var iframe = document.createElement("iframe");
    iframe.className = "bc-acciona__video-embed";
    iframe.src = "https://www.youtube.com/embed/" + videoId;
    iframe.title = title;
    iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    var note = frame.querySelector(".bc-acciona__sr");
    if (note) note.remove();
    var link = document.createElement("p");
    link.className = "bc-acciona__video-note";
    link.setAttribute("data-bc-nobody", "");
    link.innerHTML = '<a href="https://www.youtube.com/watch?v=' + videoId + '">Ver el vídeo en YouTube</a>';
    frame.appendChild(link);
    frame.appendChild(iframe);
  }

  // Animación suave del panel al entrar: los checks solo se activan al pulsar cada clave.
  // Permite marcar toda la fila; el checkbox nativo junto al título funciona sin JS.
  function mountProofChecklist(root) {
    var proof = root.querySelector(".bc-acciona__proof");
    if (!proof || proof.getAttribute("data-proof-checklist") === "ready") return;
    proof.setAttribute("data-proof-checklist", "ready");

    proof.addEventListener("click", function (event) {
      var row = event.target.closest(".bc-acciona__check");
      if (!row || !proof.contains(row)) return;
      // El label y el input ya activan la casilla de forma nativa.
      if (event.target.closest(".bc-acciona__check-label")) return;
      var input = row.querySelector(".bc-acciona__check-input");
      if (input) input.click();
    });
  }

  function mountProofStory(root) {
    var proof = root.querySelector(".bc-acciona__proof");
    if (!proof || proof.getAttribute("data-proof-motion") === "ready") return;

    if (!window.IntersectionObserver ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      return; // Infografía estática completa como fallback accesible.
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        proof.classList.add("is-animated");
        observer.unobserve(proof); // Solo una vez.
        observer.disconnect();
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

    proof.setAttribute("data-proof-motion", "ready");
    observer.observe(proof);
  }

  function mountNavOffset(root) {
    var bar = root.querySelector(".bc-acciona__nav");
    if (!bar || bar.getAttribute("data-bc-acciona-pin") === "1") return;
    bar.setAttribute("data-bc-acciona-pin", "1");

    var last = "";
    var raf = 0;
    var idle = 0;

    function topCover() {
      var x = Math.round(window.innerWidth / 2);
      var off = 0;
      for (var step = 0; step < 4; step++) {
        var next = 0;
        var stack;
        try {
          stack = document.elementsFromPoint(x, Math.min(off + 1, window.innerHeight - 1));
        } catch (error) {
          break;
        }
        stack.forEach(function (el) {
          if (root.contains(el)) return;
          var cs;
          try { cs = getComputedStyle(el); } catch (e) { return; }
          if (cs.position !== "fixed" && cs.position !== "sticky") return;
          if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) return;
          var rect = el.getBoundingClientRect();
          if (rect.width < window.innerWidth * 0.5 || rect.height < 16 || rect.height > 180) return;
          if (rect.top > off + 8 || rect.bottom <= off + 0.5) return;
          if (rect.bottom > next) next = rect.bottom;
        });
        if (next <= off + 0.5) break;
        off = next;
      }
      return Math.round(off);
    }

    function measure() {
      raf = 0;
      root.style.setProperty("--acciona-bar-h", bar.offsetHeight + "px");
      var next = topCover() + "px";
      if (next === last) return;
      last = next;
      root.style.setProperty("--acciona-nav-offset", next);
    }

    function request() {
      if (!raf) raf = window.requestAnimationFrame(measure);
      window.clearTimeout(idle);
      idle = window.setTimeout(measure, 200);
    }

    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    var lv = document.querySelector(".main-header");
    if (lv) {
      if (window.MutationObserver) {
        new MutationObserver(request).observe(lv, { attributes: true, attributeFilter: ["class", "style"] });
      }
      lv.addEventListener("transitionend", request);
    }
  }

  function boot() {
    var root = document.querySelector('[data-bc-project="acciona-cap13"]');
    if (!root || root.getAttribute("data-bc-acciona-init") === "true") return;
    root.setAttribute("data-bc-acciona-init", "true");
    mountVideo(root);
    mountProofChecklist(root);
    mountProofStory(root);
    mountNavOffset(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
