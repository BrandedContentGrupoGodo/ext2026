/* Hacer empresa · pinta el hub y los capítulos a partir de episodios.js */
(function () {
  var PREVIEW_DAYS = [
    { n: "01", label: "30 nov", fecha: "2026-11-30T09:00", page: "01-nox.html" },
    { n: "02", label: "28 dic", fecha: "2026-12-28T09:00", page: "02-vicio.html" },
    { n: "03", label: "11 ene", fecha: "2027-01-11T09:00", page: "plantilla-capitulo.html?ep=03" },
    { n: "04", label: "25 ene", fecha: "2027-01-25T09:00", page: "plantilla-capitulo.html?ep=04" },
    { n: "05", label: "8 feb", fecha: "2027-02-08T09:00", page: "plantilla-capitulo.html?ep=05" },
    { n: "06", label: "22 feb", fecha: "2027-02-22T09:00", page: "plantilla-capitulo.html?ep=06" }
  ];
  var LOREM = {
    titular: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    titularCorto: "Lorem ipsum dolor sit amet",
    entradilla: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    decision: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    cita: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"
  };
  var BASE = "";
  var SCRIPT_SRC = "";
  try { SCRIPT_SRC = (document.currentScript && document.currentScript.src) || ""; } catch (e) { SCRIPT_SRC = ""; }
  var PUBLIC_BASE = "https://brandedcontentgrupogodo.github.io/ext2026/sabadell/11-2026/";
  var fechaQuery = "";
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var MESES_C = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  var TOTAL = 6;

  function boot() {
    var root = document.querySelector(".bc-sabadell[data-hacer-empresa]");
    if (!root) return false;
    if (root.getAttribute("data-bc-sabadell-init") === "1") return true;
    var data = window.HACER_EMPRESA;
    if (!data || !data.episodios) return false;
    root.setAttribute("data-bc-sabadell-init", "1");
    BASE = detectBase();

    var local = previewClock();
    var admin = adminHost();
    var params = local ? new URLSearchParams(window.location.search) : new URLSearchParams();
    var sinurl = local && params.get("sinurl") === "1";
    var now = resolveNow(local, params);
    fechaQuery = "";
    if (local) {
      var rawFecha = params.get("fecha");
      fechaQuery = rawFecha ? String(rawFecha).trim() : "2026-11-30T09:00";
    }
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add(reduce ? "is-reduced" : "is-motion");

    var eps = data.episodios.map(function (ep) {
      var n = ep.n || "";
      var fill = local && !sinurl && /^0[3-6]$/.test(n) && fechaCumplida(ep, now);
      var href = resolveHref(ep, local, sinurl);
      return {
        raw: ep,
        n: n,
        empresa: fill ? "Empresa " + n : (ep.empresa || ""),
        sale: ep.sale || "",
        titular: fill ? LOREM.titular : (ep.titular || ""),
        titularCorto: fill ? LOREM.titularCorto : (ep.titularCorto || ep.titular || ""),
        entradilla: fill ? LOREM.entradilla : (ep.entradilla || ""),
        img: ep.img || "",
        imgSrcset: ep.imgSrcset || "",
        imgMini: ep.imgMini || "",
        imgAlt: ep.imgAlt || "",
        imgMiniAlt: ep.imgMiniAlt || "",
        youtubeId: (ep.youtubeId || "").trim(),
        decision: fill ? LOREM.decision : (ep.decision || ""),
        cita: fill ? LOREM.cita : (ep.cita || ""),
        autorCita: fill ? "Lorem ipsum" : (ep.autorCita || ""),
        href: href,
        preview: fill,
        publicado: isPublicado(ep, now, admin, local)
      };
    });

    var pieza = root.getAttribute("data-hacer-empresa");
    if (local && pieza === "00") {
      var asked = (params.get("ep") || "").trim();
      if (/^0[3-6]$/.test(asked)) pieza = asked;
    }
    var hubHref = local && !sinurl
      ? withFecha((data.hubPrueba && String(data.hubPrueba).trim()) || "index.html")
      : ((data.hub && String(data.hub).trim()) || "");
    applyHubLinks(root, hubHref);
    paintCommon(root, pieza, eps);

    if (pieza === "hub") renderHub(root, eps);
    else renderCapitulo(root, pieza, eps, hubHref, local, now);

    bindVideo(root);
    bindFalls(root);
    bindFloat(root, reduce);
    bindAncla(root, reduce);
    bindReading(root, reduce);
    pinChapterBar(root);
    if (local) renderSim(root, now, root.getAttribute("data-hacer-empresa") === "hub");
    return true;
  }

  function pinChapterBar(root) {
    var bar = root.querySelector(".bc-sabadell-bar");
    if (!bar || bar.getAttribute("data-bc-sabadell-pin") === "1") return;
    bar.setAttribute("data-bc-sabadell-pin", "1");
    var last = "";
    var scheduled = false;
    function measure() {
      scheduled = false;
      var offset = 0;
      var x = Math.max(8, Math.round(window.innerWidth / 2));
      for (var step = 0; step < 5; step++) {
        var stack = document.elementsFromPoint(x, Math.min(offset + 1, window.innerHeight - 1));
        var next = 0;
        for (var i = 0; i < stack.length; i++) {
          var el = stack[i];
          if (!el || el === bar || bar.contains(el) || root.contains(el)) continue;
          var style;
          try { style = getComputedStyle(el); } catch (e) { continue; }
          if (style.position !== "fixed" && style.position !== "sticky") continue;
          if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) === 0) continue;
          var rect = el.getBoundingClientRect();
          if (rect.width < window.innerWidth * 0.5) continue;
          if (rect.height < 16 || rect.height > 180) continue;
          if (rect.bottom <= offset + 0.5) continue;
          if (rect.top > offset + 8) continue;
          if (rect.bottom > next) next = rect.bottom;
        }
        if (next <= offset + 0.5) break;
        offset = next;
      }
      var value = offset > 0 ? Math.round(offset) + "px" : "0px";
      if (value === last) return;
      last = value;
      bar.style.top = value;
    }
    function request() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
  }

  function pageHost() {
    try { return String(window.location.hostname || "").toLowerCase(); } catch (e) { return ""; }
  }

  function adminHost() {
    return pageHost() === "admin.lavanguardia.com";
  }

  function episodeUrl(ep) {
    return ep.url && String(ep.url).trim();
  }

  function fechaCumplida(ep, now) {
    return !!(ep.sale && now.getTime() >= new Date(ep.sale).getTime());
  }

  function isPublicado(ep, now, admin, local) {
    if (local) return !!(ep.lanzamiento || fechaCumplida(ep, now));
    if (!episodeUrl(ep)) return false;
    if (ep.lanzamiento || admin) return true;
    return fechaCumplida(ep, now);
  }

  function previewClock() {
    var host = pageHost();
    if (/(^|\.)lavanguardia\.com$/.test(host)) return false;
    if (/(^|\.)github\.io$/.test(host)) return true;
    return host === "" || host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
  }

  function resolveNow(local, params) {
    if (local) {
      var q = params.get("fecha");
      var parsed = q ? parseFecha(q) : null;
      if (parsed) return parsed;
      return new Date("2026-11-30T09:00:00+01:00");
    }
    return new Date();
  }

  function parseFecha(value) {
    var v = String(value).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) v += "T09:00:00+01:00";
    else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) v += ":00+01:00";
    var d = new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }

  function withFecha(href) {
    if (!fechaQuery || !href || /^(https?:|mailto:|#)/.test(href) || /[?&]fecha=/.test(href)) return href;
    return href + (href.indexOf("?") >= 0 ? "&" : "?") + "fecha=" + fechaQuery;
  }

  function resolveHref(ep, local, sinurl) {
    if (local && !sinurl) {
      var prueba = ep.urlPrueba && String(ep.urlPrueba).trim();
      return prueba ? withFecha(prueba) : "";
    }
    return episodeUrl(ep) || "";
  }

  function detectBase() {
    var src = SCRIPT_SRC;
    if (!src) {
      var s = document.querySelector("script[src*='serie.js']");
      if (s) src = s.src;
    }
    try {
      return new URL("../../", src || PUBLIC_BASE).href;
    } catch (e) {
      return PUBLIC_BASE;
    }
  }

  function asset(path) {
    if (!path) return "";
    var value = String(path).trim();
    if (/^(https?:|data:|blob:)/i.test(value)) return value;
    try {
      return new URL(value.replace(/^\//, ""), BASE || PUBLIC_BASE).href;
    } catch (e) {
      return (BASE || PUBLIC_BASE) + value.replace(/^\//, "");
    }
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function madrid(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    var s = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      day: "numeric",
      month: "numeric",
      year: "numeric"
    }).format(d);
    var bits = s.split("/");
    return { day: Number(bits[0]), month: Number(bits[1]) - 1, year: Number(bits[2]) };
  }

  function fechaCorta(iso) {
    var p = madrid(iso);
    if (!p) return "";
    return p.day + " " + MESES_C[p.month] + " " + p.year;
  }

  function fechaLarga(iso) {
    var p = madrid(iso);
    if (!p) return "";
    return p.day + " de " + MESES[p.month];
  }

  function nPlain(n) {
    var v = parseInt(n, 10);
    return isNaN(v) ? n : String(v);
  }

  function conCursiva(texto) {
    var t = esc(texto);
    return t.replace(/Hacer empresa/g, "<em>Hacer empresa</em>");
  }

  function citaHtml(texto) {
    var t = String(texto || "").replace(/^["“]|["”]$/g, "");
    return "“" + esc(t) + "”";
  }

  function youtubeList(ep) {
    if (!ep.youtubeId) return [];
    var base = "https://i.ytimg.com/vi/" + encodeURIComponent(ep.youtubeId) + "/";
    return [base + "maxresdefault.jpg", base + "sddefault.jpg", base + "hqdefault.jpg"];
  }

  function isMini(donde) {
    return donde === "thumb" || donde === "mini" || donde === "float";
  }

  function sources(ep, mini) {
    var own = mini ? (ep.imgMini || ep.img) : ep.img;
    if (own) return [asset(own)];
    return youtubeList(ep);
  }

  function srcsetValue(ep) {
    if (!ep.img || !ep.imgSrcset) return "";
    return String(ep.imgSrcset).split(",").map(function (part) {
      var bits = part.trim().split(/\s+/);
      if (!bits[0]) return "";
      bits[0] = asset(bits[0]);
      return bits.join(" ");
    }).filter(Boolean).join(", ");
  }

  function posterAttrs(ep) {
    var urls = sources(ep, true);
    if (!urls.length) return "";
    var falls = urls.length > 1 ? '" data-falls="' + esc(urls.slice(1).join("|")) : "";
    return ' data-poster="' + esc(urls[0]) + falls + '"';
  }

  function still(ep, donde) {
    var mini = isMini(donde);
    var urls = sources(ep, mini);
    if (!urls.length) return "";
    var alt = mini ? (ep.imgMiniAlt || ep.imgAlt || "") : (ep.imgAlt || "");
    var srcset = !mini && ep.img ? srcsetValue(ep) : "";
    var sizes = "";
    if (srcset && donde === "cover") sizes = "(min-width: 1024px) 656px, 100vw";
    if (srcset && donde === "stage") sizes = "(min-width: 1440px) 1280px, 100vw";
    var wh = mini ? ' width="800" height="450"' : ' width="1920" height="1080"';
    var load = donde === "cover"
      ? ' loading="eager" fetchpriority="high"'
      : ' loading="lazy"';
    var falls = urls.length > 1 ? ' data-bc-falls="' + esc(urls.slice(1).join("|")) + '"' : "";
    return '<img class="bc-sabadell-still is-' + donde + '" src="' + esc(urls[0]) + '"'
      + (srcset ? ' srcset="' + esc(srcset) + '"' : "")
      + (sizes ? ' sizes="' + sizes + '"' : "")
      + falls
      + ' alt="' + esc(alt) + '"' + wh + load + ">";
  }

  function arrowSvg(extra) {
    return '<svg class="bc-sabadell-arrow' + (extra ? " " + extra : "") + '" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" focusable="false"><path d="M4.58333 11H17.4167M11.9167 16.5L17.4167 11L11.9167 5.5" stroke="currentColor" stroke-width="1.83333" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function bindFalls(scope) {
    scope.querySelectorAll("img[data-bc-falls]").forEach(function (img) {
      if (img.getAttribute("data-bc-fall") === "1") return;
      img.setAttribute("data-bc-fall", "1");
      function advance() {
        var rest = (img.getAttribute("data-bc-falls") || "").split("|").filter(Boolean);
        img.removeAttribute("srcset");
        img.removeAttribute("sizes");
        if (!rest.length) {
          img.remove();
          return;
        }
        img.setAttribute("data-bc-falls", rest.slice(1).join("|"));
        img.src = rest[0];
      }
      function tooSmall() {
        return img.complete && (!img.naturalWidth || img.naturalWidth < 200);
      }
      img.addEventListener("error", advance);
      img.addEventListener("load", function () {
        if (tooSmall()) advance();
      });
      if (tooSmall()) advance();
    });
  }

  function bindAncla(root, reduce) {
    root.querySelectorAll("a.bc-sabadell-ancla[href^='#']").forEach(function (a) {
      a.addEventListener("click", function (event) {
        var id = a.getAttribute("href").slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", "#" + id);
      });
    });
  }

  function play(size) {
    var lg = size === "lg";
    var file = asset(lg ? "img/icon-play-lg.svg" : "img/icon-play.svg");
    var px = lg ? 38 : 30;
    return '<span class="bc-sabadell-play is-' + size + '" aria-hidden="true"><img src="' + file + '" width="' + px + '" height="' + px + '" alt=""></span>';
  }

  function ultimoPublicado(eps) {
    var last = null;
    eps.forEach(function (ep) { if (ep.publicado) last = ep; });
    return last;
  }

  function applyHubLinks(root, hubHref) {
    if (!hubHref) return;
    root.querySelectorAll("[data-bc-sabadell-hub]").forEach(function (a) {
      a.setAttribute("href", hubHref);
    });
  }

  function trackSobreLaSerie(pieza, eps) {
    if (pieza === "hub") return "hub-utm-sobre-la-serie";
    var ep = null;
    (eps || []).forEach(function (item) { if (item.n === pieza) ep = item; });
    var empresa = ep && ep.empresa ? String(ep.empresa).toLowerCase() : "";
    if (empresa === "nox" || empresa === "vicio") return empresa + "-utm-sobre-la-serie";
    return "capitulo-utm-cierre";
  }

  function paintCommon(root, pieza, eps) {
    var data = window.HACER_EMPRESA || {};
    var sobre = root.querySelector("[data-bc-sobre-la-serie]");
    if (sobre) {
      var texto = campo(pieza === "hub" ? data.sobreLaSerieHub : data.sobreLaSerie);
      if (texto && texto.indexOf("Hacer empresa") === 0) {
        var campana = pieza === "hub" ? ' data-bc-enlace-campana="hub"' : " data-bc-enlace-campana";
        sobre.innerHTML = "<em" + campana + ' data-track="' + esc(trackSobreLaSerie(pieza, eps)) + '">Hacer empresa</em>' + esc(texto.slice("Hacer empresa".length));
      } else if (texto) {
        sobre.textContent = texto;
      }
    }
    var creditos = root.querySelector("[data-bc-creditos]");
    var linea = campo(data.creditos);
    if (creditos && linea) {
      var wrap = creditos.querySelector(".bc-sabadell-wrap") || creditos;
      wrap.innerHTML = '<p class="bc-sabadell-credits-label">Créditos</p><p>' + esc(linea) + "</p>";
    }
  }

  function renderHub(root, eps) {
    var feature = root.querySelector("[data-bc-sabadell-feature]");
    var list = root.querySelector("[data-bc-sabadell-index]");
    var decision = root.querySelector("[data-bc-sabadell-decision]");
    var destacado = ultimoPublicado(eps);
    if (feature && destacado) feature.innerHTML = featurePublicado(destacado);
    if (list) list.innerHTML = eps.map(fila).join("");
    if (decision && destacado && (destacado.decision || destacado.cita)) {
      decision.hidden = false;
      decision.innerHTML = decisionHtml(destacado, true, true);
    }
    var nota = root.querySelector("[data-bc-sabadell-rango]");
    if (nota && eps.length) nota.textContent = eps.length + " episodios";
    applyCampaignLinks(root, null);
  }

  function featurePublicado(ep) {
    return ''
      + '<div class="bc-sabadell-feature-tag">'
      + '<p class="bc-sabadell-badge">Nuevo</p>'
      + '<p class="bc-sabadell-feature-ep">Episodio ' + esc(ep.n) + " · " + esc(fechaCorta(ep.sale)) + "</p>"
      + "</div>"
      + '<a class="bc-sabadell-cover" href="' + esc(ep.href) + '" data-track="hub-portada" aria-label="Ver el episodio ' + esc(nPlain(ep.n)) + ': ' + esc(ep.empresa) + '">'
      + still(ep, "cover", true)
      + '<span class="bc-sabadell-playrow">' + play("md") + '<span class="bc-sabadell-play-label">Ver episodio</span></span>'
      + "</a>"
      + '<div class="bc-sabadell-feature-copy">'
      + '<p class="bc-sabadell-feature-brand">' + esc(ep.empresa) + "</p>"
      + '<p class="bc-sabadell-feature-title">' + esc(ep.titular) + "</p>"
      + '<p class="bc-sabadell-feature-lead">' + conCursiva(ep.entradilla) + "</p>"
      + "</div>"
      + '<a class="bc-sabadell-btn" href="' + esc(ep.href) + '" data-track="hub-cta-episodio" data-bc-nobody>'
      + "<span>Ver el episodio</span><span aria-hidden=\"true\">→</span></a>";
  }

  function fila(ep) {
    if (ep.publicado) {
      return ''
        + "<li>"
        + '<a class="bc-sabadell-row is-live" href="' + esc(ep.href) + '" data-track="hub-indice"' + posterAttrs(ep) + ' aria-label="Ver el episodio ' + esc(nPlain(ep.n)) + ': ' + esc(ep.empresa) + '">'
        + '<p class="bc-sabadell-num">' + esc(ep.n) + "</p>"
        + '<p class="bc-sabadell-row-name">' + esc(ep.empresa) + "</p>"
        + '<span class="bc-sabadell-row-copy">'
        + still(ep, "thumb", false)
        + "<div>"
        + '<p class="bc-sabadell-row-meta"><time datetime="' + esc(ep.sale) + '">' + esc(fechaCorta(ep.sale)) + "</time></p>"
        + '<p class="bc-sabadell-row-title">' + esc(ep.titularCorto) + "</p>"
        + "</div></span>"
        + '<span class="bc-sabadell-go" aria-hidden="true">' + arrowSvg() + "</span>"
        + "</a></li>";
    }
    return ''
      + "<li>"
      + '<div class="bc-sabadell-row is-soon">'
      + '<p class="bc-sabadell-num">' + esc(ep.n) + "</p>"
      + '<p class="bc-sabadell-row-state">Próximamente</p>'
      + '<p class="bc-sabadell-row-when"><time datetime="' + esc(ep.sale) + '">' + esc(fechaCorta(ep.sale)) + "</time></p>"
      + "</div></li>";
  }

  function decisionHtml(ep, conCta, comoH2) {
    var etiqueta = comoH2
      ? '<h2 class="bc-sabadell-kicker" id="bc-sabadell-decision-title">La decisión</h2>'
      : '<p class="bc-sabadell-kicker">La decisión</p>';
    return ''
      + '<div class="bc-sabadell-wrap bc-sabadell-decision-grid">'
      + '<div class="bc-sabadell-decision-label">'
      + '<div class="bc-sabadell-rule" aria-hidden="true"><img src="' + asset("img/punto-blanco.svg") + '" width="14" height="14" alt=""><span class="bc-sabadell-rule-line"></span></div>'
      + etiqueta
      + '<p class="bc-sabadell-decision-ep">Episodio ' + esc(ep.n) + " · " + esc(ep.empresa) + "</p>"
      + "</div>"
      + '<div class="bc-sabadell-decision-copy">'
      + '<p class="bc-sabadell-decision-phrase">' + esc(ep.decision) + "</p>"
      + '<blockquote class="bc-sabadell-decision-quote">'
      + "<p>" + citaHtml(ep.cita) + "</p>"
      + '<p class="bc-sabadell-decision-by">' + esc(ep.autorCita) + "</p>"
      + "</blockquote>"
      + (conCta
        ? '<a class="bc-sabadell-btn is-ghost" href="' + esc(ep.href) + '" data-track="hub-decision" data-bc-nobody><span>Ver el episodio</span><span aria-hidden="true">→</span></a>'
        : "")
      + "</div></div>";
  }

  function renderCapitulo(root, pieza, eps, hubHref, local, now) {
    var idx = -1;
    eps.forEach(function (ep, i) { if (ep.n === pieza) idx = i; });
    var actual = idx >= 0 ? eps[idx] : null;
    var count = root.querySelector("[data-bc-sabadell-count]");
    if (count && actual) count.textContent = "Episodio " + actual.n + " de " + TOTAL;

    var dots = root.querySelector("[data-bc-sabadell-dots]");
    if (dots) dots.innerHTML = eps.map(function (ep, i) { return punto(ep, i, idx); }).join("");

    var nav = root.querySelector("[data-bc-sabadell-nav]");
    if (nav && idx >= 0) {
      var prev = idx > 0 ? eps[idx - 1] : null;
      var next = idx < eps.length - 1 ? eps[idx + 1] : null;
      var html = "";
      if (prev) html += tarjetaNav(prev, "prev");
      if (next) html += tarjetaNav(next, "next");
      nav.innerHTML = html;
    }

    if (actual && actual.preview && root.getAttribute("data-hacer-empresa") === "00") paintPreviewChapter(root, actual);

    if (actual) {
      var stage = root.querySelector("[data-youtube-id]");
      if (stage) {
        if (actual.youtubeId) {
          stage.setAttribute("data-youtube-id", actual.youtubeId);
          stage.setAttribute("data-video-title", "Hacer empresa · Episodio " + actual.n + " · " + (actual.empresa || ""));
        }
        var existing = stage.querySelector(".bc-sabadell-still");
        var ph = stage.querySelector(".bc-sabadell-ph");
        var img = still(actual, "stage");
        if (img) {
          if (existing) existing.outerHTML = img;
          else if (ph) ph.outerHTML = img;
          else stage.insertAdjacentHTML("afterbegin", img);
        } else {
          if (existing) existing.remove();
          if (ph) ph.remove();
        }
        var facade = stage.querySelector(".bc-sabadell-facade");
        if (facade && actual.youtubeId) facade.disabled = false;
      }
    }

    var decision = root.querySelector("[data-bc-sabadell-decision-capitulo]");
    if (decision && actual && (actual.decision || actual.cita)) {
      decision.innerHTML = decisionHtml(actual, false, false);
      var cta = ctaCapituloHtml(actual, now);
      var copy = decision.querySelector(".bc-sabadell-decision-copy");
      if (cta && copy) copy.insertAdjacentHTML("beforeend", cta);
    }
    applyCampaignLinks(root, actual, now);
  }

  function enlaceCampañaDe(raw, now) {
    var lista = raw && raw.enlacesCampaña;
    if (lista && lista.length) {
      var elegido = "";
      var marca = -Infinity;
      var momento = now && now.getTime();
      for (var i = 0; i < lista.length; i++) {
        var item = lista[i];
        var url = campo(item && item.url);
        if (!url || !item.desde || momento == null || isNaN(momento)) continue;
        var desde = new Date(item.desde).getTime();
        if (isNaN(desde) || momento < desde || desde < marca) continue;
        marca = desde;
        elegido = url;
      }
      return elegido;
    }
    return campo(raw && raw.enlaceCampaña);
  }

  function campo(valor) {
    return valor && String(valor).trim();
  }

  function ctaCapituloHtml(ep, now) {
    var raw = (ep && ep.raw) || {};
    var data = window.HACER_EMPRESA || {};
    var href = enlaceCampañaDe(raw, now);
    var texto = campo(raw.ctaTexto) || campo(data.ctaTexto);
    var boton = campo(raw.ctaBoton) || campo(data.ctaBoton);
    if (!(href && texto && boton)) return "";
    var flecha = '<span aria-hidden="true">→</span>';
    return '<div class="bc-sabadell-decision-cta">'
      + '<p class="bc-sabadell-decision-cta-text">' + conCursiva(texto) + "</p>"
      + '<a class="bc-sabadell-btn is-on-blue" href="' + esc(href) + '" target="_blank" rel="sponsored noopener" data-track="capitulo-cta-sabadell" data-bc-nobody><span>' + esc(boton) + "</span>" + flecha + "</a>"
      + "</div>";
  }

  function applyCampaignLinks(root, ep, now) {
    var data = window.HACER_EMPRESA || {};
    var hubHref = campo(data.enlaceCampañaHub);
    var episodioHref = enlaceCampañaDe(ep && ep.raw, now);
    root.querySelectorAll("[data-bc-enlace-campana]").forEach(function (el) {
      if (el.closest("a")) return;
      var href = el.getAttribute("data-bc-enlace-campana") === "hub" ? hubHref : episodioHref;
      if (!href) return;
      var a = document.createElement("a");
      a.className = "bc-sabadell-utm";
      a.href = href;
      a.target = "_blank";
      a.rel = "sponsored noopener";
      var track = el.getAttribute("data-track");
      if (track) {
        a.setAttribute("data-track", track);
        el.removeAttribute("data-track");
      }
      el.parentNode.insertBefore(a, el);
      a.appendChild(el);
    });
  }

  function punto(ep, i, idx) {
    var clase = "bc-sabadell-dot";
    var estado = "pendiente";
    if (i === idx) { clase += " is-current"; estado = "en lectura"; }
    else if (ep.publicado) { clase += " is-done"; estado = "publicado"; }
    var label = "Episodio " + nPlain(ep.n) + (ep.empresa ? ": " + ep.empresa : "") + ", " + estado;
    var dot = '<span class="' + clase + '" aria-hidden="true"></span><span class="bc-sabadell-sr">' + esc(label) + "</span>";
    if (ep.publicado && i !== idx) {
      return '<li><a href="' + esc(ep.href) + '" data-track="capitulo-progreso" aria-label="Ver el episodio ' + esc(nPlain(ep.n)) + ': ' + esc(ep.empresa || "sin título") + '">' + dot + "</a></li>";
    }
    return "<li><span>" + dot + "</span></li>";
  }

  function tarjetaNav(ep, lado) {
    if (ep.publicado) {
      var anterior = lado === "prev";
      var flecha = anterior
        ? '<span class="bc-sabadell-jump-arrow" aria-hidden="true">←</span> '
        : "";
      var flechaFin = anterior
        ? ""
        : ' <span class="bc-sabadell-jump-arrow is-next" aria-hidden="true">→</span>';
      var kicker = (anterior ? "Episodio anterior · " : "Siguiente episodio · ") + ep.n;
      var track = anterior ? "capitulo-anterior" : "capitulo-siguiente";
      return ''
        + '<a class="bc-sabadell-jump is-live" href="' + esc(ep.href) + '" data-track="' + track + '" aria-label="Ver el episodio ' + esc(nPlain(ep.n)) + ': ' + esc(ep.empresa) + '">'
        + '<span class="bc-sabadell-jump-media">' + still(ep, "mini", false) + "</span>"
        + "<div>"
        + '<p class="bc-sabadell-jump-kicker">' + flecha + esc(kicker) + flechaFin + "</p>"
        + '<p class="bc-sabadell-jump-name">' + esc(ep.empresa) + "</p>"
        + '<p class="bc-sabadell-jump-title">' + esc(ep.titularCorto) + "</p>"
        + "</div></a>";
    }
    var kickerSoon = lado === "prev" ? "Episodio anterior · " + ep.n : "Siguiente episodio · " + ep.n;
    var cuando = ep.sale
      ? 'Disponible el <time datetime="' + esc(ep.sale) + '">' + esc(fechaLarga(ep.sale)) + "</time>"
      : "Disponible el [fecha]";
    return ''
      + '<div class="bc-sabadell-jump is-soon">'
      + "<div>"
      + '<p class="bc-sabadell-jump-kicker">' + esc(kickerSoon) + "</p>"
      + '<p class="bc-sabadell-jump-name">' + cuando + "</p>"
      + "</div></div>";
  }

  function bindVideo(root) {
    root.querySelectorAll("[data-youtube-id]").forEach(function (stage) {
      var id = (stage.getAttribute("data-youtube-id") || "").trim();
      var facade = stage.querySelector(".bc-sabadell-facade");
      if (!id || !facade || facade.getAttribute("data-bc-sabadell-video") === "1") return;
      facade.setAttribute("data-bc-sabadell-video", "1");
      if (!facade.getAttribute("data-track")) facade.setAttribute("data-track", "capitulo-play");
      if (facade.tagName === "A" && !facade.getAttribute("href")) {
        facade.setAttribute("href", "https://www.youtube.com/watch?v=" + encodeURIComponent(id));
      }
      facade.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) return;
        event.preventDefault();
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
        iframe.title = stage.getAttribute("data-video-title") || "Vídeo de la conversación";
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        iframe.setAttribute("allowfullscreen", "");
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        iframe.setAttribute("tabindex", "0");
        stage.replaceChildren(iframe);
        iframe.addEventListener("load", function () {
          iframe.focus();
        });
      });
    });
  }

  function bindFloat(root, reduce) {
    var list = root.querySelector("[data-bc-sabadell-index]");
    if (!list) return;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    var float = document.createElement("div");
    float.className = "bc-sabadell-float";
    float.setAttribute("hidden", "");
    float.setAttribute("aria-hidden", "true");
    root.appendChild(float);
    var current = null;

    function show(row, event) {
      var live = row.classList.contains("is-live") ? row : null;
      if (!live) { hide(); return; }
      if (current !== live) {
        current = live;
        var src = live.getAttribute("data-poster") || "";
        if (!src) { hide(); return; }
        float.innerHTML = '<img class="bc-sabadell-still is-float" src="' + esc(src) + '"' + (live.getAttribute("data-falls") ? ' data-bc-falls="' + esc(live.getAttribute("data-falls")) + '"' : "") + ' alt="" width="800" height="450">'
          + '<span class="bc-sabadell-float-play">' + play("sm") + '<span>Ver episodio</span></span>';
        bindFalls(float);
      }
      float.removeAttribute("hidden");
      place(live, event);
    }

    function place(row, event) {
      var w = 296;
      var h = w * 9 / 16;
      var x;
      var y;
      if (reduce || !event) {
        var rect = row.getBoundingClientRect();
        x = rect.left + Math.min(360, rect.width * 0.28);
        y = rect.top + 8;
      } else {
        x = event.clientX + 22;
        y = event.clientY - h * 0.45;
      }
      var pad = 12;
      if (x + w > window.innerWidth - pad) x = (event ? event.clientX : x) - w - 22;
      if (x < pad) x = pad;
      if (y < pad) y = pad;
      if (y + h > window.innerHeight - pad) y = window.innerHeight - h - pad;
      var tilt = reduce ? "rotate(0deg)" : "rotate(-3deg)";
      float.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0) " + tilt;
    }

    function hide() {
      current = null;
      float.setAttribute("hidden", "");
    }

    list.addEventListener("pointerover", function (event) {
      var row = event.target.closest(".bc-sabadell-row");
      if (!row || !list.contains(row)) return;
      show(row, reduce ? null : event);
    });
    list.addEventListener("pointermove", function (event) {
      if (reduce) return;
      var row = event.target.closest(".bc-sabadell-row");
      if (!row || !row.classList.contains("is-live")) return;
      show(row, event);
    });
    list.addEventListener("pointerleave", hide);
    list.addEventListener("focusin", function (event) {
      var row = event.target.closest(".bc-sabadell-row");
      if (!row) return;
      show(row, null);
    });
    list.addEventListener("focusout", function (event) {
      if (!list.contains(event.relatedTarget)) hide();
    });
  }

  function bindReading(root, reduce) {
    var bar = root.querySelector("[data-bc-sabadell-read]");
    if (!bar) return;
    var ticking = false;
    function update() {
      ticking = false;
      var rect = root.getBoundingClientRect();
      var total = root.offsetHeight - window.innerHeight;
      var scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 0));
      var p = total > 0 ? scrolled / total : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (reduce) bar.style.transition = "none";
  }

  function sameDay(now, fecha) {
    var parsed = parseFecha(fecha);
    if (!parsed) return false;
    var a = madrid(now.toISOString());
    var b = madrid(parsed.toISOString());
    return !!(a && b && a.day === b.day && a.month === b.month && a.year === b.year);
  }

  function paintPreviewChapter(root, ep) {
    var badge = root.querySelector(".bc-sabadell-badge");
    if (badge) badge.textContent = "Episodio " + ep.n;
    var series = root.querySelector(".bc-sabadell-mast-series");
    if (series) series.textContent = "Hacer empresa · " + ep.empresa;
    var title = root.querySelector(".bc-sabadell-chapter-title");
    if (title) title.textContent = ep.titular;
    var lead = root.querySelector(".bc-sabadell-chapter-lead");
    if (lead) lead.textContent = ep.entradilla;
    var meta = root.querySelector(".bc-sabadell-meta");
    if (meta) {
      meta.innerHTML = '<time datetime="' + esc(ep.sale) + '">' + esc(fechaCorta(ep.sale)) + "</time> · 6 min de lectura";
    }
  }

  function renderSim(root, now, onHub) {
    if (root.querySelector(".bc-sabadell-sim")) return;
    var data = window.HACER_EMPRESA || {};
    var byN = {};
    (data.episodios || []).forEach(function (ep) { byN[ep.n] = ep; });
    var hub = (data.hubPrueba && String(data.hubPrueba).trim()) || "index.html";
    var links = PREVIEW_DAYS.map(function (item) {
      var prueba = byN[item.n] && byN[item.n].urlPrueba && String(byN[item.n].urlPrueba).trim();
      var base = onHub ? hub : (prueba || item.page);
      var href = base + (base.indexOf("?") >= 0 ? "&" : "?") + "fecha=" + item.fecha;
      var label = sameDay(now, item.fecha) ? "<strong>" + esc(item.label) + "</strong>" : esc(item.label);
      return '<a href="' + esc(href) + '">' + label + "</a>";
    }).join(" · ");
    var nota = document.createElement("div");
    nota.className = "bc-sabadell-sim";
    nota.setAttribute("data-bc-nobody", "");
    nota.innerHTML = "<p>Versión de prueba · Ver la serie el: " + links
      + ' · <a href="' + esc(withFecha(hub)) + '">Ver hub</a></p>';
    root.appendChild(nota);
  }

  function start() {
    if (boot()) return;
    var tries = 0;
    var timer = window.setInterval(function () {
      tries += 1;
      if (boot() || tries >= 50) window.clearInterval(timer);
    }, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
