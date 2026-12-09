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

  // Las cuatro comprobaciones son seleccionables sin perder los textos visibles.
  function mountProof(root) {
    var proof = root.querySelector(".bc-acciona__proof");
    if (!proof || proof.getAttribute("data-bc-proof-ready") === "1") return;

    var steps = Array.prototype.slice.call(proof.querySelectorAll(".bc-acciona__check"));
    var badge = proof.querySelector(".bc-acciona__proof-badge");
    if (steps.length !== 4 || !badge) return;

    var buttons = [];

    function activate(index, moveFocus) {
      steps.forEach(function (step, i) {
        var active = i === index;
        step.classList.toggle("is-active", active);
        buttons[i].setAttribute("aria-pressed", active ? "true" : "false");
      });
      // El número del sello indica el apartado seleccionado (no uno fijo).
      badge.textContent = String(index + 1).padStart(2, "0");
      if (moveFocus) buttons[index].focus();
    }

    steps.forEach(function (step, index) {
      var heading = step.querySelector(".bc-acciona__check-title");
      var button = document.createElement("button");
      button.type = "button";
      button.className = "bc-acciona__check-select";
      button.setAttribute("aria-label", "Seleccionar clave " + (index + 1) + ": " + (heading ? heading.textContent.trim() : ""));
      button.setAttribute("aria-pressed", "false");
      step.insertBefore(button, step.firstChild);
      step.setAttribute("data-proof-enhanced", "true");
      buttons.push(button);

      button.addEventListener("click", function () {
        activate(index, false);
      });
      button.addEventListener("keydown", function (event) {
        var next = index;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % steps.length;
        else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + steps.length - 1) % steps.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = steps.length - 1;
        else return;
        event.preventDefault();
        activate(next, true);
      });
    });

    proof.setAttribute("data-bc-proof-ready", "1");
    activate(0, false);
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
    mountProof(root);
    mountNavOffset(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
