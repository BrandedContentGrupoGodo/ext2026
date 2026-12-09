/*
 * Publica el episodio 04 el 10/12/2026 a las 12:00 (Europe/Madrid, CET).
 * Antes de esa hora el capítulo publicado permanece fuera del DOM.
 * #octopusPreview lo muestra solo en esa pestaña.
 */
(function () {
  var RELEASE = Date.parse("2026-12-10T12:00:00+01:00");
  var TITLE = "Manuela Carmena: \u201cA la vida, di que s\u00ed. Pru\u00e9balo todo\u201d";
  var LEAD = "La exjueza y exalcaldesa de Madrid repasa una vida de cambios y explica por qu\u00e9 lo nuevo le sigue atrayendo como a los veinte";
  var HREF = "https://www.lavanguardia.com/vida/20261210/11703820/manuela-carmena-recuerda-noche-marco-siempre-cicatriz-absoluta-brl.html";
  var WEBP = "https://brandedcontentgrupogodo.github.io/ext2026/octopus/11-2026/assets/img/episodio-04-abierto.webp?v=20261209";
  var JPG = "https://brandedcontentgrupogodo.github.io/ext2026/octopus/11-2026/assets/img/episodio-04-abierto.jpg?v=20261209";
  var placed = null;
  var timer = 0;

  function hub() {
    return document.querySelector(".oe-hub");
  }

  function isPreview() {
    return /(^|#)octopusPreview(&|$)/.test(location.hash);
  }

  function due() {
    return Date.now() >= RELEASE;
  }

  function el(tag, cls) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    return node;
  }

  function playIcon(big) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", big ? "oe-play" : "oe-play oe-play--sm");
    svg.setAttribute("width", big ? "60" : "42");
    svg.setAttribute("height", big ? "60" : "42");
    svg.setAttribute("viewBox", "0 0 61 61");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", "30.2046");
    circle.setAttribute("cy", "30.2046");
    circle.setAttribute("r", "29.2046");
    circle.setAttribute("fill", "currentColor");
    circle.setAttribute("fill-opacity", "0.8");
    circle.setAttribute("stroke", "#ffffff");
    circle.setAttribute("stroke-width", "2");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M39.4659 28.7609C40.0501 29.1577 40.0501 30.0186 39.4659 30.4154L26.5269 39.204C25.863 39.655 24.9651 39.1794 24.9651 38.3768L24.9651 20.7996C24.9651 19.9969 25.863 19.5214 26.5269 19.9723L39.4659 28.7609Z");
    path.setAttribute("fill", "#ffffff");
    svg.appendChild(circle);
    svg.appendChild(path);
    return svg;
  }

  function picture(webp, jpg, width, height, lazy) {
    var pic = el("picture");
    var source = el("source");
    source.type = "image/webp";
    source.setAttribute("srcset", webp);
    var img = el("img");
    img.setAttribute("src", jpg);
    img.setAttribute("alt", "");
    img.setAttribute("width", String(width));
    img.setAttribute("height", String(height));
    img.removeAttribute("srcset");
    if (lazy) img.setAttribute("loading", "lazy");
    pic.appendChild(source);
    pic.appendChild(img);
    return pic;
  }

  function featureArticle() {
    var article = el("article", "oe-feature oe-feature--link");
    article.setAttribute("data-oe-scheduled", "04");
    var media = el("div", "oe-feature__media");
    media.appendChild(picture(WEBP, JPG, 830, 529, false));
    media.appendChild(playIcon(true));
    var body = el("div", "oe-feature__body");
    var head = el("div", "oe-feature__head");
    var kicker = el("p", "oe-kicker");
    kicker.textContent = "Nuevo \u00b7 Episodio 04";
    var title = el("h3", "oe-feature__title");
    var link = el("a", "oe-hit");
    link.href = HREF;
    link.textContent = TITLE;
    title.appendChild(link);
    head.appendChild(kicker);
    head.appendChild(title);
    var foot = el("div", "oe-feature__foot");
    var text = el("p", "oe-feature__text");
    text.textContent = LEAD;
    var button = el("span", "oe-btn");
    button.setAttribute("data-oe-nobody", "");
    button.textContent = "Ver episodio";
    foot.appendChild(text);
    foot.appendChild(button);
    body.appendChild(head);
    body.appendChild(foot);
    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function readPicture(node) {
    var source = node.querySelector("source");
    var img = node.querySelector("img");
    return {
      webp: source ? (source.getAttribute("srcset") || "") : "",
      jpg: img ? (img.getAttribute("src") || "") : ""
    };
  }

  function publishedFrom(feature) {
    var currentLink = feature.querySelector(".oe-hit");
    var currentKicker = feature.querySelector(".oe-kicker");
    var currentText = feature.querySelector(".oe-feature__text");
    var currentPic = feature.querySelector("picture");
    var image = currentPic ? readPicture(currentPic) : { webp: "", jpg: "" };
    var li = el("li", "oe-card oe-card--pub oe-card--link");
    li.setAttribute("data-oe-scheduled", "03");
    var media = el("div", "oe-card__media");
    media.appendChild(picture(image.webp, image.jpg, 400, 209, true));
    media.appendChild(playIcon(false));
    var body = el("div", "oe-card__body");
    var head = el("div", "oe-card__head");
    var kicker = el("p", "oe-kicker");
    kicker.textContent = (currentKicker ? currentKicker.textContent : "Episodio 03").replace(/^Nuevo\s*·\s*/, "");
    var title = el("h3", "oe-card__title");
    var link = el("a", "oe-hit");
    link.href = currentLink ? currentLink.getAttribute("href") : "";
    link.textContent = currentLink ? currentLink.textContent : "";
    title.appendChild(link);
    head.appendChild(kicker);
    head.appendChild(title);
    var text = el("p", "oe-card__text");
    text.textContent = currentText ? currentText.textContent : "";
    var more = el("span", "oe-more");
    more.setAttribute("data-oe-nobody", "");
    more.textContent = "Ver episodio";
    body.appendChild(head);
    body.appendChild(text);
    body.appendChild(more);
    li.appendChild(media);
    li.appendChild(body);
    return li;
  }

  function soonManuela(root) {
    var cards = root.querySelectorAll(".oe-card--soon");
    var i;
    for (i = 0; i < cards.length; i++) {
      var title = cards[i].querySelector(".oe-card__title");
      if (title && title.textContent.replace(/\s+/g, " ").trim() === "Manuela Carmena") return cards[i];
    }
    return null;
  }

  function show() {
    var root = hub();
    if (!root || placed || root.querySelector('[data-oe-scheduled="04"]')) return;
    var old = root.querySelector(".oe-feature");
    var pubs = root.querySelector(".oe-grid__pubs");
    if (!old || !old.parentNode || !pubs) return;
    var neu = featureArticle();
    var card = publishedFrom(old);
    var soon = soonManuela(root);
    placed = {
      section: old.parentNode,
      next: old.nextSibling,
      old: old,
      neu: neu,
      card: card,
      soon: soon,
      soonParent: soon ? soon.parentNode : null,
      soonNext: soon ? soon.nextSibling : null,
      preview: !due()
    };
    old.parentNode.insertBefore(neu, old);
    old.parentNode.removeChild(old);
    pubs.insertBefore(card, pubs.firstChild);
    if (soon && soon.parentNode) soon.parentNode.removeChild(soon);
    root.setAttribute("data-oe-ep04", "1");
  }

  function revert() {
    if (!placed || due()) return;
    var p = placed;
    if (p.neu.parentNode) p.neu.parentNode.removeChild(p.neu);
    if (p.card.parentNode) p.card.parentNode.removeChild(p.card);
    p.section.insertBefore(p.old, p.next);
    if (p.soon && p.soonParent) p.soonParent.insertBefore(p.soon, p.soonNext);
    var root = hub();
    if (root) root.removeAttribute("data-oe-ep04");
    placed = null;
  }

  function sync() {
    if (due() || isPreview()) show();
    else revert();
  }

  function arm() {
    sync();
    if (timer || due()) return;
    var wait = RELEASE - Date.now();
    if (wait < 0) wait = 0;
    timer = window.setTimeout(sync, wait);
  }

  function start() {
    arm();
    window.addEventListener("hashchange", sync);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
