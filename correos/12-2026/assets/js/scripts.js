/* Correos · landing BC. Mejora progresiva: el texto ya está en el HTML. */
(function () {
  function boot() {
    var root = document.querySelector(".bc-correos");
    if (!root || root.getAttribute("data-bc-correos-init") === "1") return;
    root.setAttribute("data-bc-correos-init", "1");

    var bar = root.querySelector(".bc-correos-bar");
    bcCorreosPinBar(root, bar);
    bcCorreosProgress(root, bar);
    bcCorreosSpy(root, bar);
    bcCorreosFaq(root);
    bcCorreosAnchors(root);
    bcCorreosPending(root);
    bcCorreosVideo(root);
  }

  /* Mide lo que tapa arriba (cabecera de LV u otro medio) y lo guarda en --bc-correos-lv-h. */
  function bcCorreosPinBar(root, bar) {
    if (!bar || bar.getAttribute("data-bc-correos-pin") === "1") return;
    bar.setAttribute("data-bc-correos-pin", "1");
    var last = "", raf = 0, delays = [];
    function coveredBottom(el) {
      if (!el || root.contains(el)) return 0;
      var cs; try { cs = getComputedStyle(el); } catch (e) { return 0; }
      if (cs.position !== "fixed" && cs.position !== "sticky") return 0;
      if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) return 0;
      var r = el.getBoundingClientRect();
      if (r.width < window.innerWidth * 0.5 || r.height < 16 || r.height > 180) return 0;
      if (r.top > 8) return 0;
      return r.bottom;
    }
    function topCover() {
      var off = 0;
      var direct = coveredBottom(document.querySelector(".main-header"));
      if (direct > off) off = direct;
      var x = Math.round(window.innerWidth / 2);
      for (var step = 0; step < 4; step++) {
        var next = off;
        document.elementsFromPoint(x, Math.min(off + 1, window.innerHeight - 1)).forEach(function (el) {
          var bottom = coveredBottom(el);
          if (bottom > next && el.getBoundingClientRect().bottom > off + 0.5) next = bottom;
        });
        if (next <= off + 0.5) break;
        off = next;
      }
      return Math.round(off);
    }
    function measure() {
      raf = 0;
      root.style.setProperty("--bc-correos-bar-h", bar.offsetHeight + "px");
      var v = topCover() + "px";
      if (v === last) return;
      last = v;
      root.style.setProperty("--bc-correos-lv-h", v);
    }
    function request() {
      if (!raf) raf = window.requestAnimationFrame(measure);
      delays.forEach(function (id) { window.clearTimeout(id); });
      delays = [120, 320, 640].map(function (ms) {
        return window.setTimeout(measure, ms);
      });
    }
    function watchHeader() {
      var lv = document.querySelector(".main-header");
      if (!lv || lv.getAttribute("data-bc-correos-lv") === "1") return;
      lv.setAttribute("data-bc-correos-lv", "1");
      if (window.MutationObserver) new MutationObserver(request).observe(lv, { attributes: true, attributeFilter: ["class", "style"] });
      lv.addEventListener("transitionend", request);
      request();
    }
    measure();
    watchHeader();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    var tries = 0;
    var look = window.setInterval(function () {
      tries += 1;
      watchHeader();
      measure();
      if (tries >= 12) window.clearInterval(look);
    }, 400);
  }

  function bcCorreosProgress(root, bar) {
    var fill = bar && bar.querySelector(".bc-correos-progress > span");
    if (!fill) return;
    var credits = root.querySelector(".bc-correos-credits");
    var raf = 0;
    function measure() {
      raf = 0;
      var top = root.getBoundingClientRect().top + window.scrollY;
      var end = credits ? credits.getBoundingClientRect().top + window.scrollY : top + root.offsetHeight;
      var total = end - top - window.innerHeight;
      var p = total > 0 ? (window.scrollY - top) / total : 0;
      if (p < 0) p = 0;
      if (p > 1) p = 1;
      fill.style.width = (p * 100) + "%";
    }
    function request() {
      if (!raf) raf = window.requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
  }

  function bcCorreosSpy(root, bar) {
    if (!bar) return;
    var links = [].slice.call(bar.querySelectorAll("a[href^='#']"));
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    }).filter(Boolean);
    if (!sections.length) return;
    var raf = 0;
    function mark() {
      raf = 0;
      var line = 0;
      var cs = getComputedStyle(root);
      line += parseFloat(cs.getPropertyValue("--bc-correos-lv-h")) || 0;
      line += parseFloat(cs.getPropertyValue("--bc-correos-bar-h")) || bar.offsetHeight;
      line += 12;
      var current = null;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
      links.forEach(function (a) {
        var on = current && a.getAttribute("href") === "#" + current.id;
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }
    function request() {
      if (!raf) raf = window.requestAnimationFrame(mark);
    }
    mark();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
  }

  function bcCorreosFaq(root) {
    var items = [].slice.call(root.querySelectorAll(".bc-correos-faq-item"));
    items.forEach(function (item, index) {
      var btn = item.querySelector(".bc-correos-faq-q");
      var panel = item.querySelector(".bc-correos-faq-a");
      if (!btn || !panel) return;
      function set(open) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) panel.removeAttribute("hidden");
        else panel.setAttribute("hidden", "");
      }
      if (index !== 0) set(false);
      btn.addEventListener("click", function () {
        set(btn.getAttribute("aria-expanded") !== "true");
      });
    });
  }

  function bcCorreosAnchors(root) {
    root.querySelectorAll("a[href^='#']").forEach(function (a) {
      a.addEventListener("click", function (event) {
        var id = a.getAttribute("href").slice(1);
        if (!id) return;
        var el = document.getElementById(id);
        if (!el || !root.contains(el)) return;
        event.preventDefault();
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", "#" + id);
      });
    });
  }

  function bcCorreosPending(root) {
    root.querySelectorAll("[data-bc-correos-pending]").forEach(function (a) {
      a.addEventListener("click", function (event) { event.preventDefault(); });
    });
  }

  function bcCorreosVideo(root) {
    var frame = root.querySelector("[data-bc-correos-video]");
    if (!frame) return;
    var url = (frame.getAttribute("data-bc-correos-video") || "").trim();
    var btn = frame.querySelector(".bc-correos-play");
    if (!btn) return;
    if (!url) {
      btn.setAttribute("aria-disabled", "true");
      return;
    }
    btn.removeAttribute("aria-disabled");
    btn.addEventListener("click", function () {
      if (frame.querySelector("iframe, video")) return;
      var src = url;
      var yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/);
      if (yt) src = "https://www.youtube-nocookie.com/embed/" + yt[1] + "?autoplay=1&rel=0";
      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = "Vídeo: Correos se transforma para estar más cerca";
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      frame.appendChild(iframe);
      frame.classList.add("is-playing");
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
