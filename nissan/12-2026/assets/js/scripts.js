/* Mar de Ardora · Nissan e-POWER. El texto ya está en el HTML. */
(function () {
  function boot() {
    var roots = document.querySelectorAll(".bc-nis");
    Array.prototype.forEach.call(roots, function (root) {
      if (root.getAttribute("data-bc-nis-init") === "1") return;
      root.setAttribute("data-bc-nis-init", "1");
      var bar = root.querySelector(".bc-nis-index");
      if (bar) bcNisPinBar(root, bar);
      bcNisIndex(root);
      bcNisSpy(root);
      bcNisTrail(root);
      bcNisMedia(root);
      bcNisBleed(root);
      bcNisRoute(root);
      bcNisTechExploded(root);
      bcNisVideo(root);
      bcNisAnchors(root);
      bcNisReveal(root);
      bcNisSchedule(root);
    });
  }

  /* El HTML lleva el enlace final. Antes de data-bc-nis-desde, el script lo deja
     bloqueado. A partir de esa hora no toca nada. El articleBody ya se ha rellenado. */
  function bcNisSchedule(root) {
    window.setTimeout(function () {
      var now = Date.now();
      Array.prototype.forEach.call(root.querySelectorAll("[data-bc-nis-desde]"), function (el) {
        var at = Date.parse(el.getAttribute("data-bc-nis-desde"));
        if (isNaN(at) || now >= at) return;
        bcNisHold(el);
      });
    }, 0);
  }

  function bcNisDisponible(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
    var months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    if (!m) return "";
    var month = months[parseInt(m[2], 10) - 1];
    if (!month) return "";
    return "Disponible el " + parseInt(m[3], 10) + " de " + month;
  }

  function bcNisHold(el) {
    var link = el.matches("a[href]") ? el : el.querySelector("a[href]");
    if (!link) return;
    var cuando = bcNisDisponible(el.getAttribute("data-bc-nis-desde") || link.getAttribute("data-bc-nis-desde"));
    var lock = '<svg class="bc-nis-lock" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><rect x="3.25" y="7" width="9.5" height="6.5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 7V5.1a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.tabIndex = -1;

    if (link.classList.contains("bc-nis-card")) {
      link.classList.remove("is-available");
      var media = link.querySelector(".bc-nis-card-media");
      if (media && !media.querySelector(".bc-nis-seal")) {
        var seal = document.createElement("p");
        seal.className = "bc-nis-seal";
        seal.setAttribute("data-bc-nobody", "");
        seal.innerHTML = lock + " Próximamente";
        media.appendChild(seal);
      }
      var go = link.querySelector(".bc-nis-card-go");
      if (go) go.hidden = true;
      if (cuando && !link.querySelector(".bc-nis-card-meta")) {
        var meta = document.createElement("p");
        meta.className = "bc-nis-card-meta";
        meta.setAttribute("data-bc-nobody", "");
        meta.textContent = cuando;
        var body = link.querySelector(".bc-nis-card-body");
        if (body) body.appendChild(meta);
      }
      return;
    }

    if (link.classList.contains("bc-nis-series-num")) {
      if (!link.querySelector("[data-bc-nis-soon]")) {
        var soon = document.createElement("span");
        soon.className = "bc-nis-sr";
        soon.setAttribute("data-bc-nis-soon", "");
        soon.setAttribute("data-bc-nobody", "");
        soon.textContent = ", próximamente";
        link.appendChild(soon);
      }
      return;
    }

    if (link.classList.contains("bc-nis-next")) {
      var kicker = link.querySelector(".bc-nis-kicker");
      if (kicker && !kicker.querySelector(".bc-nis-lock")) {
        kicker.insertAdjacentHTML("afterbegin", lock + " ");
        var bit = document.createElement("span");
        bit.setAttribute("data-bc-nobody", "");
        bit.textContent = " · Próximamente";
        kicker.appendChild(bit);
      }
      if (cuando && !link.querySelector(".bc-nis-card-meta")) {
        var metaNext = document.createElement("p");
        metaNext.className = "bc-nis-card-meta";
        metaNext.setAttribute("data-bc-nobody", "");
        metaNext.textContent = cuando;
        var copy = link.querySelector(".bc-nis-next-copy");
        if (copy) copy.appendChild(metaNext);
      }
      return;
    }

    var stopMeta = link.querySelector(".bc-nis-stop-meta");
    if (stopMeta && !stopMeta.querySelector(".bc-nis-stop-state")) {
      stopMeta.appendChild(document.createTextNode(" · "));
      var state = document.createElement("span");
      state.className = "bc-nis-stop-state";
      state.setAttribute("data-bc-nobody", "");
      state.textContent = "Próximamente";
      stopMeta.appendChild(state);
    }
  }

  /* Mide lo que tapa arriba (cabecera de LV u otro medio) y lo guarda en --bc-nis-lv-h.
     En escritorio el índice va al lado y no suma altura; en móvil sí. */
  function bcNisPinBar(root, bar) {
    if (!bar || bar.getAttribute("data-bc-nis-pin") === "1") return;
    bar.setAttribute("data-bc-nis-pin", "1");
    var last = "", raf = 0, idle = 0;
    var narrow = window.matchMedia("(max-width: 1099px)");
    function topCover() {
      var x = Math.round(window.innerWidth / 2), off = 0;
      for (var step = 0; step < 4; step++) {
        var next = 0;
        document.elementsFromPoint(x, Math.min(off + 1, window.innerHeight - 1)).forEach(function (el) {
          if (root.contains(el)) return;
          var cs;
          try { cs = getComputedStyle(el); } catch (e) { return; }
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
      var barH = narrow.matches ? bar.offsetHeight : 0;
      root.style.setProperty("--bc-nis-bar-h", barH + "px");
      var v = topCover() + "px";
      if (v === last) return;
      last = v;
      root.style.setProperty("--bc-nis-lv-h", v);
    }
    function request() {
      if (!raf) raf = window.requestAnimationFrame(measure);
      window.clearTimeout(idle);
      idle = window.setTimeout(measure, 200);
    }
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    if (narrow.addEventListener) narrow.addEventListener("change", request);
    var lv = document.querySelector(".main-header");
    if (lv) {
      if (window.MutationObserver) {
        new MutationObserver(request).observe(lv, { attributes: true, attributeFilter: ["class", "style"] });
      }
      lv.addEventListener("transitionend", request);
    }
  }

  /* Sangra las bandas hasta el borde de la ventana. El 100vw del CSS solo
     vale si el padre está centrado; aquí se mide de verdad. */
  function bcNisBleed(root) {
    if (!root || root.getAttribute("data-bc-nis-bleed-on") === "1") return;
    root.setAttribute("data-bc-nis-bleed-on", "1");
    var raf = 0;
    var narrow = window.matchMedia("(max-width: 599px)");
    function apply() {
      raf = 0;
      var width = document.documentElement.clientWidth;
      var bands = root.querySelectorAll("[data-bc-nis-bleed]");
      var snapshot = [];
      Array.prototype.forEach.call(bands, function (band) {
        band.style.marginLeft = "";
        band.style.marginRight = "";
        band.style.width = "";
        band.style.paddingLeft = "";
        band.style.paddingRight = "";
        band.setAttribute("data-bc-nis-measuring", "");
      });
      Array.prototype.forEach.call(bands, function (band) {
        var rect = band.getBoundingClientRect();
        snapshot.push({ band: band, left: rect.left, bandWidth: rect.width });
      });
      var desktop = window.matchMedia("(min-width: 1100px)").matches;
      Array.prototype.forEach.call(snapshot, function (item) {
        var band = item.band;
        band.removeAttribute("data-bc-nis-measuring");
        var stage = band.classList.contains("bc-nis-tech-stage");
        if (stage && !narrow.matches) {
          band.style.marginLeft = "";
          band.style.marginRight = "";
          band.style.width = "";
          band.style.paddingLeft = "";
          band.style.paddingRight = "";
          band.removeAttribute("data-bc-nis-bled");
          return;
        }
        var left = item.left;
        var hold = band.classList.contains("bc-nis-band") || band.classList.contains("bc-nis-compare") || band.classList.contains("bc-nis-techs");
        band.style.marginLeft = (-left) + "px";
        band.style.marginRight = "0px";
        band.style.width = width + "px";
        if (hold) {
          band.style.boxSizing = "border-box";
          if (desktop) {
            band.style.paddingLeft = Math.max(0, left) + "px";
            band.style.paddingRight = Math.max(0, width - left - item.bandWidth) + "px";
          } else {
            band.style.paddingLeft = "var(--bc-nis-pad)";
            band.style.paddingRight = "var(--bc-nis-pad)";
          }
          band.setAttribute("data-bc-nis-bled", "1");
        }
      });
    }
    function request() {
      if (!raf) raf = window.requestAnimationFrame(apply);
    }
    apply();
    window.addEventListener("resize", request);
    if (window.ResizeObserver) {
      try { new ResizeObserver(request).observe(root); } catch (e) {}
    }
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(request);
    }
  }

  function bcNisIndex(root) {
    var details = root.querySelector(".bc-nis-index-details");
    if (!details) return;
    var summary = details.querySelector("summary");
    var mq = window.matchMedia("(max-width: 1099px)");
    function apply() {
      if (!summary) return;
      if (mq.matches) {
        summary.removeAttribute("tabindex");
        if (details.getAttribute("data-bc-nis-user") !== "1") details.removeAttribute("open");
      } else {
        summary.setAttribute("tabindex", "-1");
        details.setAttribute("open", "");
      }
    }
    if (summary) {
      summary.addEventListener("click", function () {
        details.setAttribute("data-bc-nis-user", "1");
      });
    }
    apply();
    if (mq.addEventListener) {
      mq.addEventListener("change", function () {
        details.removeAttribute("data-bc-nis-user");
        apply();
      });
    }
  }

  function bcNisSpy(root) {
    var nav = root.querySelector(".bc-nis-index");
    if (!nav || !("IntersectionObserver" in window)) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    }).filter(Boolean);
    if (!sections.length) return;
    var raf = 0;
    function mark() {
      raf = 0;
      var line = 12;
      var cs = getComputedStyle(root);
      line += parseFloat(cs.getPropertyValue("--bc-nis-lv-h")) || 0;
      line += parseFloat(cs.getPropertyValue("--bc-nis-bar-h")) || 0;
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

  function bcNisTrail(root) {
    var canvas = root.querySelector(".bc-nis-trail");
    if (!canvas || canvas.getAttribute("data-bc-nis-trail-init") === "1") return;
    canvas.setAttribute("data-bc-nis-trail-init", "1");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var host = canvas.parentElement;
    if (!host) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var faint = canvas.getAttribute("data-bc-nis-trail") === "tenue";
    var coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    var parts = [];
    var max = 40;
    var running = false;
    var dpr = 1;

    function resize() {
      var r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(r.width * dpr));
      var h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    if (window.ResizeObserver) {
      try { new ResizeObserver(resize).observe(host); } catch (e) {}
    }

    function point(e) {
      var rect = canvas.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
      return { x: x, y: y };
    }

    function spawn(x, y, n, spread) {
      var i;
      for (i = 0; i < n; i++) {
        if (parts.length >= max) parts.shift();
        var a = Math.random() * Math.PI * 2;
        var v = spread * (0.35 + Math.random());
        parts.push({
          x: x,
          y: y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 1,
          decay: faint ? 0.028 + Math.random() * 0.02 : 0.014 + Math.random() * 0.012,
          r: (faint ? 1.1 : 1.6) + Math.random() * (faint ? 1.1 : 1.8)
        });
      }
    }

    function frame() {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      var i;
      for (i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.life -= p.decay;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = "rgba(70,240,224," + (p.life * (faint ? 0.4 : 0.72)).toFixed(3) + ")";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (parts.length) window.requestAnimationFrame(frame);
      else running = false;
    }

    function kick() {
      if (!running) {
        running = true;
        window.requestAnimationFrame(frame);
      }
    }

    if (coarse) {
      host.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse") return;
        var p = point(e);
        if (!p) return;
        spawn(p.x, p.y, faint ? 8 : 14, faint ? 1.1 : 1.7);
        kick();
      });
      return;
    }

    host.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      var p = point(e);
      if (!p) return;
      spawn(p.x, p.y, faint ? 1 : 2, faint ? 0.35 : 0.65);
      kick();
    });
  }

  /* Lee el bloque .bc-nis-config. Sin ID no hay vídeo ni índice. El VideoObject escrito en el fragmento se conserva. */
  function bcNisRoute(root) {
    var map = root.querySelector(".bc-nis-map");
    if (!map || map.getAttribute("data-bc-nis-route") === "1") return;
    map.setAttribute("data-bc-nis-route", "1");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var draw = map.querySelector(".bc-nis-route-draw");
    if (!reduce && draw && typeof draw.getTotalLength === "function") {
      var len = draw.getTotalLength();
      if (len > 0) {
        draw.setAttribute("stroke-dasharray", String(len));
        draw.setAttribute("stroke-dashoffset", String(len));
        map._bcNisLen = len;
        map._bcNisDraw = draw;
        map.classList.add("is-motion");
      }
    }
    function formatEs(n, decimals) {
      var neg = n < 0;
      var s = Math.abs(n).toFixed(decimals);
      var bits = s.split(".");
      bits[0] = bits[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return (neg ? "-" : "") + bits[0] + (decimals ? "," + bits[1] : "");
    }
    function count() {
      if (reduce) return;
      root.querySelectorAll("[data-bc-nis-count]").forEach(function (el) {
        if (el.getAttribute("data-bc-nis-counted") === "1") return;
        el.setAttribute("data-bc-nis-counted", "1");
        var target = parseFloat(el.getAttribute("data-bc-nis-count"));
        var decimals = parseInt(el.getAttribute("data-bc-nis-decimals") || "0", 10);
        var prefix = el.getAttribute("data-bc-nis-prefix") || "";
        var suffix = el.getAttribute("data-bc-nis-suffix") || "";
        var t0 = window.performance ? performance.now() : Date.now();
        function frame(now) {
          var p = Math.min(1, ((now || Date.now()) - t0) / 1200);
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + formatEs(target * e, decimals) + suffix;
          if (p < 1) window.requestAnimationFrame(frame);
          else el.textContent = prefix + formatEs(target, decimals) + suffix;
        }
        window.requestAnimationFrame(frame);
      });
    }
    function play() {
      map.classList.add("is-in");
      var line = map._bcNisDraw;
      var len = map._bcNisLen;
      if (line && len) {
        var t0 = window.performance ? performance.now() : Date.now();
        function step(now) {
          var p = Math.min(1, ((now || Date.now()) - t0) / 1600);
          var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          line.setAttribute("stroke-dashoffset", String(len * (1 - e)));
          if (p < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
      }
      count();
    }
    if (reduce || !("IntersectionObserver" in window)) {
      if (draw) draw.setAttribute("stroke-dashoffset", "0");
      map.classList.remove("is-motion");
      return;
    }
    var io;
    try {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          play();
          io.disconnect();
        });
      }, { threshold: 0.35 });
    } catch (e) { return; }
    io.observe(map);
  }

  function bcNisTechExploded(root) {
    var block = root.querySelector("[data-bc-nis-exploded]");
    if (!block || block.getAttribute("data-bc-nis-tech-init") === "1") return;
    block.setAttribute("data-bc-nis-tech-init", "1");
    var buttons = block.querySelectorAll(".bc-nis-piece-btn");
    var halo = block.querySelector(".bc-nis-tech-halo");
    var ficha = block.querySelector(".bc-nis-tech-ficha");
    var kickerEl = ficha && ficha.querySelector(".bc-nis-tech-ficha-kicker");
    var textEl = ficha && ficha.querySelector(".bc-nis-tech-ficha-text");
    if (!buttons.length || !ficha || !kickerEl || !textEl) return;

    function activate(btn) {
      Array.prototype.forEach.call(buttons, function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      kickerEl.textContent = btn.getAttribute("data-bc-nis-kicker") || "";
      textEl.textContent = btn.getAttribute("data-bc-nis-desc") || "";
      if (halo) {
        var narrow = window.matchMedia("(max-width: 599px)").matches;
        var hx = btn.getAttribute(narrow ? "data-bc-nis-mobile-x" : "data-bc-nis-halo-x");
        var hy = btn.getAttribute(narrow ? "data-bc-nis-mobile-y" : "data-bc-nis-halo-y");
        if (hx && hy) {
          halo.style.left = hx + "%";
          halo.style.top = hy + "%";
          halo.classList.add("is-on");
        }
      }
    }

    var active = block.querySelector('.bc-nis-piece-btn[aria-pressed="true"]') || buttons[1] || buttons[0];
    activate(active);
    var pieceMq = window.matchMedia("(max-width: 599px)");
    var onPieceMq = function () {
      var current = block.querySelector('.bc-nis-piece-btn[aria-pressed="true"]') || active;
      activate(current);
    };
    if (pieceMq.addEventListener) pieceMq.addEventListener("change", onPieceMq);
    else if (pieceMq.addListener) pieceMq.addListener(onPieceMq);

    block.addEventListener("click", function (e) {
      var btn = e.target.closest(".bc-nis-piece-btn");
      if (!btn || !block.contains(btn)) return;
      activate(btn);
    });

    block.addEventListener("keydown", function (e) {
      var btn = e.target.closest(".bc-nis-piece-btn");
      if (!btn || !block.contains(btn)) return;
      var list = Array.prototype.slice.call(buttons);
      var i = list.indexOf(btn);
      if (i < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        list[(i + 1) % list.length].focus();
        activate(list[(i + 1) % list.length]);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        var j = (i - 1 + list.length) % list.length;
        list[j].focus();
        activate(list[j]);
      }
    });
  }

  function bcNisYoutubeId(raw) {
    var value = String(raw || "")
      .replace(/^\s+|\s+$/g, "")
      .replace(/^["“”'«»]+|["“”'«»]+$/g, "")
      .replace(/^\s+|\s+$/g, "");
    if (value === "[ID_YOUTUBE]") value = "";
    if (!value || value === "PRUEBA") return value;
    var found = "";
    var patterns = [
      /youtu\.be\/([\w-]{11})/i,
      /[?&]v=([\w-]{11})/i,
      /\/(?:shorts|embed|live|v)\/([\w-]{11})/i
    ];
    for (var i = 0; i < patterns.length; i++) {
      var match = value.match(patterns[i]);
      if (match) { found = match[1]; break; }
    }
    if (!found && /^[\w-]{11}$/.test(value)) found = value;
    if (!/^[\w-]{11}$/.test(found)) {
      console.warn("bc-nis: URL de YouTube no válida");
      return "";
    }
    return found;
  }

  function bcNisMedia(root) {
    var cfg = document.querySelector(".bc-nis-config");
    var id = bcNisYoutubeId(cfg ? cfg.getAttribute("data-youtube-id") : "");
    var dur = cfg ? (cfg.getAttribute("data-duracion") || "").replace(/^\s+|\s+$/g, "") : "";
    if (dur === "[duración]") dur = "";
    var preview = id === "PRUEBA";
    var valid = !preview && /^[\w-]{11}$/.test(id);

    var video = root.querySelector(".bc-nis-video");
    var nav = root.querySelector("[data-bc-nis-video-nav]");
    if (video) {
      var frame = video.querySelector("[data-bc-nis-video]");
      var yt = video.querySelector(".bc-nis-video-bar a");
      if (!valid && !preview) {
        video.hidden = true;
        video.setAttribute("aria-hidden", "true");
        if (nav) nav.hidden = true;
        if (yt && yt.parentNode) yt.parentNode.removeChild(yt);
        var liveHidden = video.querySelector(".bc-nis-video-live");
        if (liveHidden && liveHidden.parentNode) liveHidden.parentNode.removeChild(liveHidden);
        dropVideoObject();
      } else {
        video.hidden = false;
        video.removeAttribute("aria-hidden");
        if (nav) nav.hidden = false;
        if (frame) frame.setAttribute("data-bc-nis-video", preview ? "PRUEBA" : id);
        if (yt) {
          if (valid) {
            yt.hidden = false;
            yt.setAttribute("href", "https://www.youtube.com/watch?v=" + id);
          } else if (yt.parentNode) {
            yt.parentNode.removeChild(yt);
          }
        }
        var cap = video.querySelector("figcaption");
        if (cap) {
          var durSpan = cap.querySelector(".bc-nis-video-dur");
          if (durSpan) {
            if (dur) durSpan.textContent = " · " + dur;
            else if (durSpan.parentNode) durSpan.parentNode.removeChild(durSpan);
          }
          var live = cap.querySelector(".bc-nis-video-live");
          if (live && !valid && live.parentNode) live.parentNode.removeChild(live);
        }
        var barP = video.querySelector(".bc-nis-video-bar p");
        var videoName = barP ? barP.textContent.replace(/\s+/g, " ").trim() : "Mar de Ardora";
        if (frame) frame.setAttribute("data-bc-nis-title", videoName);
        if (barP && dur && barP.getAttribute("data-bc-nis-dur") !== "1") {
          barP.appendChild(document.createTextNode(" · " + dur));
          barP.setAttribute("data-bc-nis-dur", "1");
        }
        if (valid && !hasStaticVideoObject()) injectVideoObject(root, video, id, dur, videoName);
        else if (!valid) dropVideoObject();
      }
    }

    var meta = root.querySelector("[data-bc-nis-card-duracion]");
    if (meta) {
      if (!dur) meta.hidden = true;
      else {
        meta.hidden = false;
        meta.textContent = "Vídeo · " + dur;
      }
    }
  }

  function hasStaticVideoObject() {
    var found = false;
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
      if (s.getAttribute("data-bc-nis-videoobject") === "1") return;
      if (/"@type"\s*:\s*"VideoObject"/.test(s.textContent)) found = true;
    });
    return found;
  }

  function dropVideoObject() {
    document.querySelectorAll('script[data-bc-nis-videoobject="1"]').forEach(function (s) {
      if (s.parentNode) s.parentNode.removeChild(s);
    });
  }

  function isoDuration(d) {
    var p = String(d).split(":");
    var n = p.map(function (x) { return parseInt(x, 10) || 0; });
    if (p.length === 2) return "PT" + n[0] + "M" + n[1] + "S";
    if (p.length === 3) return "PT" + n[0] + "H" + n[1] + "M" + n[2] + "S";
    return "";
  }

  function posterThumb(img, id) {
    var fallback = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    var raw = "";
    if (img) raw = img.getAttribute("data-src") || "";
    if (!raw || /^data:/i.test(raw)) raw = img ? (img.getAttribute("src") || "") : "";
    if (!raw || /^data:/i.test(raw)) return fallback;
    var abs = raw;
    try { abs = new URL(raw, document.baseURI).href; } catch (e) {}
    if (/^data:/i.test(abs)) return fallback;
    if (/^https:\/\//i.test(abs)) return abs;
    var at = abs.indexOf("/nissan/12-2026/");
    if (at !== -1) return "https://brandedcontentgrupogodo.github.io/ext2026" + abs.slice(at);
    return fallback;
  }

  function injectVideoObject(root, video, id, dur, name) {
    dropVideoObject();
    var titleEl = root.querySelector(".bc-nis-chapter-title");
    var title = titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim() : "";
    var time = root.querySelector(".bc-nis-byline time");
    var upload = (time && time.getAttribute("datetime")) || "";
    var lead = root.querySelector(".bc-nis-lead");
    var desc = lead ? lead.textContent.replace(/\s+/g, " ").trim() : "";
    var data = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": title || name || "Mar de Ardora",
      "description": desc,
      "thumbnailUrl": posterThumb(video.querySelector("img"), id),
      "uploadDate": upload,
      "embedUrl": "https://www.youtube.com/embed/" + id,
      "contentUrl": "https://www.youtube.com/watch?v=" + id
    };
    var iso = isoDuration(dur);
    if (iso) data.duration = iso;
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.setAttribute("data-bc-nis-videoobject", "1");
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  function bcNisVideo(root) {
    Array.prototype.forEach.call(root.querySelectorAll("[data-bc-nis-video]"), function (frame) {
      if (frame.getAttribute("data-bc-nis-video-init") === "1") return;
      frame.setAttribute("data-bc-nis-video-init", "1");
      var id = (frame.getAttribute("data-bc-nis-video") || "").trim();
      var btn = frame.querySelector(".bc-nis-play");
      var preview = id === "PRUEBA";
      if (!btn || (!preview && !/^[\w-]{11}$/.test(id))) return;
      btn.removeAttribute("aria-disabled");
      btn.addEventListener("click", function () {
        if (frame.querySelector("iframe") || frame.querySelector(".bc-nis-video-note")) return;
        if (preview) {
          var note = document.createElement("p");
          note.className = "bc-nis-video-note";
          note.textContent = "Vídeo en montaje · se publicará con el capítulo";
          frame.appendChild(note);
          frame.classList.add("is-note");
          return;
        }
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
        iframe.title = frame.getAttribute("data-bc-nis-title") || "Mar de Ardora";
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        iframe.setAttribute("allowfullscreen", "");
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        frame.appendChild(iframe);
        frame.classList.add("is-playing");
      });
    });
  }

  function bcNisAnchors(root) {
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
        var details = root.querySelector(".bc-nis-index-details");
        if (details && window.matchMedia("(max-width: 1099px)").matches) {
          details.removeAttribute("open");
        }
      });
    });
  }

  function bcNisReveal(root) {
    var nodes = Array.prototype.slice.call(root.querySelectorAll(".bc-nis-reveal"));
    if (!nodes.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    nodes.forEach(function (n) {
      if (n.getBoundingClientRect().top < window.innerHeight * 0.92) n.classList.add("is-in");
    });
    var io;
    try {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        });
      }, { threshold: 0.12 });
    } catch (e) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    root.classList.add("is-motion");
    nodes.forEach(function (n) { io.observe(n); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
