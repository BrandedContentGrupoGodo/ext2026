// Los vídeos se leen de videos.json (misma carpeta que index.html en GitHub Pages).
// Para activar un vídeo basta con pegar su URL de YouTube en videos.json y hacer push:
// no hace falta tocar Xalok. Si videos.json falla, se usa este respaldo.
var RILLY_VIDEOS = {
  short1: '',   // YouTube Short vertical 01 · Empresa
  short2: '',   // YouTube Short vertical 02 · Consumo
  short3: '',   // YouTube Short vertical 03 · Futuro
  campana: ''   // Vídeo de campaña, YouTube horizontal
};
var RILLY_SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

(function () {
  var BASE = RILLY_SCRIPT_SRC ? RILLY_SCRIPT_SRC.replace(/js\/[^\/]*$/, '') : '';
  var POSTERS = {
    short1: 'img/short-01-poster.webp',
    short2: '',
    short3: '',
    campana: ''
  };
  // Fondo difuminado mientras el vídeo está pendiente
  var WAIT_BG = {
    short1: '',
    short2: 'img/hero-look.webp',
    short3: 'img/showroom.webp',
    campana: 'img/campana.webp'
  };
  var LOCK_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function lockMedia(media, key) {
    if (media.classList.contains('is-locked')) return;
    media.classList.add('is-locked');
    if (WAIT_BG[key] && !media.querySelector('img')) {
      media.style.setProperty('--rilly-wait', 'url("' + BASE + WAIT_BG[key] + '")');
      media.classList.add('has-wait-bg');
    }
    var lock = document.createElement('p');
    lock.className = 'rilly-lock';
    lock.setAttribute('data-bc-nobody', '');
    lock.innerHTML = LOCK_SVG + '<span>Próximamente</span>';
    media.appendChild(lock);
  }

  function unlockMedia(media) {
    media.classList.remove('is-locked', 'has-wait-bg');
    var lock = media.querySelector('.rilly-lock');
    if (lock) lock.parentNode.removeChild(lock);
  }

  function loadVideoConfig(done) {
    if (!BASE || typeof fetch !== 'function') { done(); return; }
    var finished = false;
    var finish = function () { if (!finished) { finished = true; done(); } };
    window.setTimeout(finish, 2500);
    fetch(BASE + 'videos.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && typeof data === 'object') {
          Object.keys(RILLY_VIDEOS).forEach(function (k) {
            if (typeof data[k] === 'string') RILLY_VIDEOS[k] = data[k];
          });
        }
        finish();
      })
      .catch(finish);
  }

  function youtubeId(value) {
    var v = String(value || '').trim();
    if (!v) return '';
    var tests = [
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
      /[?&]v=([A-Za-z0-9_-]{11})/,
      /^([A-Za-z0-9_-]{11})$/
    ];
    for (var i = 0; i < tests.length; i += 1) {
      var found = v.match(tests[i]);
      if (found) return found[1];
    }
    return '';
  }

  function setupVideos(root) {
    Object.keys(RILLY_VIDEOS).forEach(function (key) {
      var media = root.querySelector('[data-rilly-slot="' + key + '"]');
      if (!media) return;
      var button = media.querySelector('.rilly-play');
      if (!button) return;
      var id = youtubeId(RILLY_VIDEOS[key]);
      var title = button.getAttribute('data-rilly-title') || 'vídeo';
      if (!id) {
        if (key === 'campana') {
          media.hidden = true;
          return;
        }
        lockMedia(media, key);
        return;
      }
      media.hidden = false;
      unlockMedia(media);
      if (media.classList.contains('is-ready')) return;
      media.classList.add('is-ready');
      button.disabled = false;
      if (!media.querySelector('img') && POSTERS[key]) {
        addPoster(media, POSTERS[key]);
      } else if (!media.querySelector('img')) {
        var yt = 'https://i.ytimg.com/vi/' + id + '/';
        // Shorts: miniatura vertical (oardefault); campaña: horizontal en máxima calidad
        var chain = key === 'campana'
          ? [yt + 'maxresdefault.jpg', yt + 'sddefault.jpg', yt + 'hqdefault.jpg']
          : [yt + 'oardefault.jpg', yt + 'maxresdefault.jpg', yt + 'hqdefault.jpg'];
        addPoster(media, chain);
        media.classList.add('is-poster');
      }
      if (!media.querySelector('a.rilly-fallback')) {
        var link = document.createElement('a');
        link.className = 'rilly-fallback';
        link.href = 'https://www.youtube.com/watch?v=' + id;
        link.hidden = true;
        link.textContent = 'Ver el vídeo: ' + title;
        media.appendChild(link);
      }
      // Toda la tarjeta reproduce el vídeo, no solo el botón
      media.addEventListener('click', function (event) {
        if (media.classList.contains('is-playing')) return;
        if (event.target.closest('.rilly-play') || event.target.closest('a')) return;
        button.click();
      });
      button.addEventListener('click', function () {
        if (media.classList.contains('is-playing')) return;
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
        iframe.title = title;
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        iframe.setAttribute('allowfullscreen', '');
        media.classList.add('is-playing');
        media.appendChild(iframe);
      });
    });
  }

  function addPoster(media, sources) {
    var list = [].concat(sources).filter(Boolean);
    if (!list.length) return;
    var img = document.createElement('img');
    var i = 0;
    img.alt = '';
    img.width = 360;
    img.height = 640;
    img.decoding = 'async';
    function next() {
      i += 1;
      if (i < list.length) img.src = list[i];
    }
    img.addEventListener('error', next);
    // YouTube devuelve una imagen gris de 120 px cuando no existe esa miniatura
    img.addEventListener('load', function () {
      if (img.naturalWidth && img.naturalWidth <= 120) next();
    });
    img.src = list[0];
    media.insertBefore(img, media.firstChild);
  }

  function setupScroll(root) {
    var trigger = root.querySelector('.rilly-scroll');
    var target = document.getElementById('rilly-shorts');
    if (!trigger || !target) return;
    trigger.addEventListener('click', function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }

  function setupDrag(root) {
    var rail = root.querySelector('.rilly-rail');
    if (!rail) return;
    var dragging = false;
    var startX = 0;
    var startLeft = 0;
    rail.addEventListener('dragstart', function (event) { event.preventDefault(); });
    rail.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'touch') return;
      dragging = true;
      startX = event.clientX;
      startLeft = rail.scrollLeft;
      rail.classList.add('is-dragging');
      rail.setPointerCapture(event.pointerId);
    });
    rail.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      rail.scrollLeft = startLeft - (event.clientX - startX);
    });
    function endDrag() {
      dragging = false;
      rail.classList.remove('is-dragging');
    }
    rail.addEventListener('pointerup', endDrag);
    rail.addEventListener('pointercancel', endDrag);
  }

  function splitWords(el) {
    if (el.getAttribute('data-rilly-split') === '1') return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var current;
    while ((current = walker.nextNode())) nodes.push(current);
    nodes.forEach(function (node) {
      var raw = node.nodeValue;
      if (!raw || !/\S/.test(raw)) return;
      var frag = document.createDocumentFragment();
      raw.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (!/\S/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        var outer = document.createElement('span');
        outer.className = 'rilly-word';
        var inner = document.createElement('span');
        inner.className = 'rilly-word-in';
        inner.textContent = part;
        outer.appendChild(inner);
        frag.appendChild(outer);
      });
      node.parentNode.replaceChild(frag, node);
    });
    el.setAttribute('data-rilly-split', '1');
  }

  function stampDelays(el) {
    var words = el.querySelectorAll('.rilly-word-in');
    for (var i = 0; i < words.length; i += 1) {
      words[i].style.transitionDelay = (i * 40) + 'ms';
    }
  }

  function inView(el) {
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
  }

  function setupParallax(root, mobileQuery) {
    var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var items = [];

    root.querySelectorAll('[data-parallax]').forEach(function (el) {
      var img = el.querySelector('img');
      if (!img) return;
      items.push({
        el: el,
        target: img,
        factor: parseFloat(el.getAttribute('data-parallax')) || 0,
        hero: false,
        on: false
      });
    });

    root.querySelectorAll('[data-speed]').forEach(function (el) {
      items.push({
        el: el,
        target: el,
        speed: parseFloat(el.getAttribute('data-speed')) || 1,
        hero: true,
        on: false
      });
    });

    var heroEl = root.querySelector('.rilly-hero');
    var heroStart = 0;
    function measureHero() {
      if (!heroEl) return;
      var top = heroEl.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop);
      heroStart = Math.max(0, top - 120);
    }
    measureHero();
    window.addEventListener('resize', measureHero);

    function enabled() {
      return !mobileQuery.matches && !reduceQuery.matches;
    }

    function overlaps(el) {
      var rect = el.getBoundingClientRect();
      return rect.bottom > -120 && rect.top < window.innerHeight + 120;
    }

    items.forEach(function (item) {
      item.on = enabled() && overlaps(item.el);
      item.el.classList.toggle('is-parallax', item.on);
    });

    if (typeof IntersectionObserver === 'function') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          for (var i = 0; i < items.length; i += 1) {
            if (items[i].el !== entry.target) continue;
            items[i].on = entry.isIntersecting && enabled();
            items[i].el.classList.toggle('is-parallax', items[i].on);
          }
        });
      }, { rootMargin: '120px 0px', threshold: 0 });
      items.forEach(function (item) { io.observe(item.el); });
    }

    return function updateParallax() {
      var i;
      if (!enabled()) {
        for (i = 0; i < items.length; i += 1) {
          items[i].on = false;
          items[i].el.classList.remove('is-parallax');
          items[i].target.style.removeProperty('--rilly-py');
        }
        return;
      }
      var viewMid = window.innerHeight * 0.5;
      var viewH = window.innerHeight || 1;
      for (i = 0; i < items.length; i += 1) {
        var item = items[i];
        if (!item.on) continue;
        var y;
        if (item.hero) {
          // Parallax real: cada pieza se desplaza a su propia velocidad respecto al scroll
          var scrolled = Math.max(0, (window.pageYOffset || document.documentElement.scrollTop) - heroStart);
          y = scrolled * (1 - item.speed);
          if (y > 160) y = 160;
          if (y < -160) y = -160;
        } else {
          var rect = item.el.getBoundingClientRect();
          var delta = (rect.top + rect.height * 0.5) - viewMid;
          var limit = rect.height * 0.1;
          y = delta * item.factor;
          if (y > limit) y = limit;
          if (y < -limit) y = -limit;
        }
        item.target.style.setProperty('--rilly-py', y.toFixed(2) + 'px');
      }
    };
  }

  function layoutStitches(root) {
    root.querySelectorAll('.rilly-stitch').forEach(function (svg) {
      var line = svg.querySelector('.rilly-stitch-line');
      var mask = svg.querySelector('.rilly-stitch-mask');
      if (!line || !mask) return;
      var width = svg.clientWidth;
      var height = svg.clientHeight;
      if (!width || !height) return;
      svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      [line, mask].forEach(function (rect) {
        rect.setAttribute('x', '0');
        rect.setAttribute('y', '0');
        rect.setAttribute('width', String(width));
        rect.setAttribute('height', String(height));
        rect.setAttribute('rx', '14');
        rect.setAttribute('ry', '14');
      });
      var maskNode = mask.parentNode;
      if (maskNode && maskNode.tagName.toLowerCase() === 'mask') {
        maskNode.setAttribute('x', '0');
        maskNode.setAttribute('y', '0');
        maskNode.setAttribute('width', String(width));
        maskNode.setAttribute('height', String(height));
      }
      var len = line.getTotalLength();
      if (!len) return;
      line.style.strokeDasharray = '6 6';
      mask.style.strokeDasharray = len + ' ' + len;
      svg.style.setProperty('--rilly-len', String(len));
      svg.classList.add('is-ready');
    });
  }

  function setupMotion(root) {
    var mobileQuery = window.matchMedia('(max-width: 767px)');
    var watch = [];
    var initial = [];
    root.classList.add('rilly-js');
    var updateParallax = setupParallax(root, mobileQuery);

    root.querySelectorAll('[data-rilly-words]').forEach(function (el) {
      splitWords(el);
      if (el.getAttribute('data-rilly-words') === 'scrub') return;
      stampDelays(el);
      if (inView(el)) initial.push(el);
      else watch.push(el);
    });

    root.querySelectorAll('.rilly-reveal, [data-rilly-in]').forEach(function (el) {
      if (inView(el)) initial.push(el);
      else watch.push(el);
    });
    var collage = root.querySelector('.rilly-hero-collage');
    if (collage) initial.push(collage);

    root.querySelectorAll('.rilly-step').forEach(function (el) {
      watch.push(el);
    });

    var screen = root.querySelector('[data-rilly-screen]');
    var photo = screen ? screen.querySelector('.rilly-screen-photo') : null;
    var thread = root.querySelector('[data-rilly-thread]');
    var threadMask = root.querySelector('[data-rilly-thread-mask]');
    var threadLen = 0;
    if (thread && typeof thread.getTotalLength === 'function') {
      threadLen = thread.getTotalLength();
    }

    function sewSteps(shown) {
      if (mobileQuery.matches || !thread || !thread.ownerSVGElement) return;
      var svg = thread.ownerSVGElement;
      var ctm = thread.getScreenCTM();
      if (!ctm || !svg.createSVGPoint) return;
      var point = thread.getPointAtLength(Math.max(0, Math.min(threadLen, shown)));
      var svgPoint = svg.createSVGPoint();
      svgPoint.x = point.x;
      svgPoint.y = point.y;
      var screenPoint = svgPoint.matrixTransform(ctm);
      root.querySelectorAll('.rilly-step').forEach(function (step) {
        var box = step.getBoundingClientRect();
        if (screenPoint.x >= box.left + box.width * 0.5) step.classList.add('is-sewn');
      });
    }

    function drawThread() {
      if (!thread || !threadLen || !threadMask) return;
      var steps = root.querySelector('.rilly-steps');
      if (!steps) return;
      var rect = steps.getBoundingClientRect();
      var start = window.innerHeight * 0.9;
      var end = window.innerHeight * 0.35;
      var progress = (start - rect.top) / (start - end);
      progress = Math.min(1, Math.max(0, progress));
      var shown = threadLen * progress;
      threadMask.style.strokeDasharray = threadLen + ' ' + threadLen;
      threadMask.style.strokeDashoffset = String(threadLen - shown);
      sewSteps(shown);
    }

    function updateScreen() {
      if (!screen || !photo) return;
      if (mobileQuery.matches) {
        if (photo) photo.style.removeProperty('--rilly-zoom');
        screen.querySelectorAll('.rilly-word').forEach(function (word) {
          word.classList.add('is-in');
        });
        return;
      }
      var rect = screen.getBoundingClientRect();
      var total = screen.offsetHeight - window.innerHeight;
      var passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 0));
      var progress = total > 0 ? passed / total : 1;
      photo.style.setProperty('--rilly-zoom', String(1.15 - (0.15 * progress)));
      var words = screen.querySelectorAll('.rilly-word');
      for (var i = 0; i < words.length; i += 1) {
        words[i].classList.toggle('is-in', progress >= (i + 1) / (words.length + 1));
      }
    }

    layoutStitches(root);
    // Doble frame: el estado inicial se pinta antes de activar la entrada, así la transición se ve
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        initial.forEach(function (el) { el.classList.add('is-in'); });
      });
    });
    updateScreen();
    updateParallax();
    window.requestAnimationFrame(function () {
      drawThread();
      updateParallax();
    });

    if (typeof IntersectionObserver === 'function' && watch.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: '0px 0px -15% 0px' });
      watch.forEach(function (el) { io.observe(el); });
    } else {
      watch.forEach(function (el) { el.classList.add('is-in'); });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        updateScreen();
        drawThread();
        updateParallax();
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      layoutStitches(root);
      onScroll();
    });
  }

  function init() {
    var root = document.getElementById('rilly');
    if (!root || root.getAttribute('data-rilly-init') === '1') return;
    root.setAttribute('data-rilly-init', '1');
    setupVideos(root);
    loadVideoConfig(function () { setupVideos(root); });
    setupDrag(root);
    setupScroll(root);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver !== 'function') return;
    try {
      setupMotion(root);
    } catch (error) {
      root.classList.remove('rilly-js');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
