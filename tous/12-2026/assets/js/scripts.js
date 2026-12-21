/* TOUS · Life is a jewel. Mejora progresiva: sin JS el contenido queda visible. */
(function () {
  function revealHero() {
    var d = document.documentElement;
    if (d.classList.contains("bc-tous-fonts")) return;
    var done = false;
    function ready() {
      if (done) return;
      done = true;
      d.classList.add("bc-tous-fonts");
    }
    try {
      if (!d.classList.contains("bc-tous-js")) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        d.classList.add("bc-tous-js");
      }
      if (!document.fonts || !document.fonts.load) { ready(); return; }
      window.setTimeout(ready, 1500);
      Promise.all([
        document.fonts.load('800 64px "Archivo"'),
        document.fonts.load('italic 400 124px "Instrument Serif"')
      ]).then(ready, ready);
    } catch (e) { ready(); }
  }

  function boot() {
    var root = document.querySelector(".bc-tous");
    if (!root || root.getAttribute("data-bc-tous-init") === "1") return;
    root.setAttribute("data-bc-tous-init", "1");
    revealHero();
    var reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

    root.querySelectorAll(".bc-tous-quote span").forEach(function (word, i) {
      word.style.setProperty("--i", String(i));
    });

    var nodes = root.querySelectorAll(".bc-tous-rise, .bc-tous-quote");
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var above = en.boundingClientRect.top < 0 && !en.isIntersecting;
          if (!en.isIntersecting && !above) return;
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        });
      }, { threshold: 0.2 });
      nodes.forEach(function (el) { io.observe(el); });
    }

    bindScroll(root);
    bindCover(root);
    bindAnchor(root, reduce);
    bindPacks(root, reduce);
    bindParallax(root, reduce);
  }

  function bindScroll(root) {
    /* Se oculta cuando el hero empieza a salir por arriba, no por el scroll de la página:
       en La Vanguardia el contenido no empieza en 0. */
    var hero = root.querySelector(".bc-tous-hero");
    function apply() {
      var top = hero ? hero.getBoundingClientRect().top : -window.scrollY;
      root.classList.toggle("is-scrolled", top < -24);
    }
    apply();
    window.addEventListener("scroll", apply, { passive: true });
  }

  function bindCover(root) {
    var last = "";
    var raf = 0;
    var idle = 0;
    function topCover() {
      if (!document.elementsFromPoint) return 0;
      var x = Math.round(window.innerWidth / 2);
      var off = 0;
      for (var step = 0; step < 4; step++) {
        var next = 0;
        var stack;
        try { stack = document.elementsFromPoint(x, Math.min(off + 1, window.innerHeight - 1)); }
        catch (e) { break; }
        if (!stack) break;
        stack.forEach(function (el) {
          if (root.contains(el)) return;
          var cs;
          try { cs = getComputedStyle(el); } catch (e2) { return; }
          if (cs.position !== "fixed" && cs.position !== "sticky") return;
          if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) return;
          var r = el.getBoundingClientRect();
          if (r.width < window.innerWidth * 0.5 || r.height < 16 || r.height > 180) return;
          if (r.top > off + 8 || r.bottom <= off + 0.5) return;
          if (r.bottom > next) next = r.bottom;
        });
        if (next <= off + 0.5) break;
        off = next;
      }
      return Math.round(off);
    }
    function measure() {
      raf = 0;
      var v = topCover() + "px";
      if (v === last) return;
      last = v;
      root.style.setProperty("--bc-tous-lv-h", v);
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

  function bindAnchor(root, reduce) {
    var link = root.querySelector(".bc-tous-scroll");
    if (!link) return;
    link.addEventListener("click", function (e) {
      var el = document.getElementById("introduccion");
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (window.history && history.pushState) history.pushState(null, "", "#introduccion");
    });
  }

  function bindPacks(root, reduce) {
    root.querySelectorAll(".bc-tous-row").forEach(function (row) {
      var pack = row.querySelector(".bc-tous-pack");
      var thumbs = [].slice.call(row.querySelectorAll(".bc-tous-thumb"));
      if (!pack || !thumbs.length) return;
      var busy = false;

      function show(btn) {
        if (busy || btn.classList.contains("is-active")) return;
        var pic = pack.querySelector("picture");
        var img = pic && pic.querySelector("img");
        var source = pic && pic.querySelector("source");
        if (!img) return;
        var src = btn.getAttribute("data-src");
        function write() {
          if (source) source.setAttribute("srcset", src + ".webp");
          img.setAttribute("src", src + ".jpg");
          img.setAttribute("alt", btn.getAttribute("data-alt") || "");
          img.style.setProperty("--z", btn.getAttribute("data-z") || "1");
          img.style.setProperty("--y", btn.getAttribute("data-y") || "0%");
        }
        thumbs.forEach(function (t) {
          var on = t === btn;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (reduce) { write(); return; }
        busy = true;
        var ghost = pic.cloneNode(true);
        ghost.setAttribute("class", "bc-tous-pack-ghost");
        ghost.setAttribute("aria-hidden", "true");
        pack.appendChild(ghost);
        img.style.transition = "none";
        img.style.opacity = "0";
        write();
        var done = false;
        function reveal() {
          if (done) return;
          done = true;
          img.style.transition = "";
          img.style.opacity = "1";
          ghost.style.opacity = "0";
          window.setTimeout(function () {
            if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
            img.style.opacity = "";
            busy = false;
          }, 320);
        }
        if (img.complete && img.naturalWidth) { void img.offsetWidth; reveal(); }
        else { img.addEventListener("load", reveal, { once: true }); window.setTimeout(reveal, 600); }
      }

      thumbs.forEach(function (btn) {
        btn.addEventListener("click", function () { show(btn); });
      });

      function next() {
        var i = thumbs.findIndex(function (t) { return t.classList.contains("is-active"); });
        show(thumbs[(i + 1) % thumbs.length]);
      }
      pack.addEventListener("click", next);
      pack.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); }
      });
    });
  }

  function bindParallax(root, reduce) {
    var photo = root.querySelector(".bc-tous-close-photo");
    if (!photo) return;
    var img = photo.querySelector("img");
    if (!img) return;
    var raf = 0;
    var desktop = window.matchMedia("(min-width: 768px)");
    function frame() {
      raf = 0;
      if (reduce || !desktop.matches) {
        img.style.transform = "";
        return;
      }
      var r = photo.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var p = (vh - r.top) / (vh + r.height);
      if (p < 0) p = 0;
      if (p > 1) p = 1;
      img.style.transform = "translateY(" + ((p - 0.5) * 80).toFixed(2) + "px)";
    }
    function request() {
      if (!raf) raf = window.requestAnimationFrame(frame);
    }
    desktop.addEventListener("change", request);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    frame();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
