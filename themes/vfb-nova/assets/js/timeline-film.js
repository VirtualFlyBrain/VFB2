/* ==========================================================================
   Home page data timeline (shortcode data-timeline).

   Progressive: without this script the section is a plain <video controls>
   with its caption and text version. With it:
     - a year rail under the film: one tick per dataset, the film's stops as
       rings, a playhead that follows the film; point at a tick to name the
       dataset, click a year or a stop to send the film there;
     - a "now showing" panel naming the dataset on screen, linking to its page
       and counting the datasets published up to the year under the playhead;
     - a silent nine-second time-lapse of the whole film in place of the poster,
       played once each time the section comes into view (not with reduced
       motion or Save-Data).
   The schedule (data/timeline_film.json, resolved by the shortcode) is fetched
   only when the section comes near the viewport; the film loads only on play.
   ========================================================================== */
(function () {
  'use strict';
  var root = document.getElementById('data-timeline');
  if (!root || !('IntersectionObserver' in window) || !window.fetch) return;

  var film = root.querySelector('.tlf__film');
  var screen = root.querySelector('.tlf__screen');
  var playBtn = root.querySelector('.tlf__play');
  var rail = root.querySelector('.tlf__rail');
  var track = root.querySelector('.tlf__track');
  var svg = root.querySelector('.tlf__svg');
  var tip = root.querySelector('.tlf__tip');
  var q = function (k) { return root.querySelector('[data-tlf="' + k + '"]'); };
  var el = { year: q('year'), kind: q('kind'), name: q('name'), sub: q('sub'), count: q('count'), link: q('link'), sofar: q('sofar'), legend: q('legend'), stops: q('stops') };

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;

  var S = null, dates = [], teaser = null, mode = 'idle', raf = 0, shown = null, geom = null, chips = {};

  var clamp01 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var inOut = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var span = function (t, a, d) { return inOut(clamp01((t - a) / d)); };
  var lerp = function (a, b, p) { return a + (b - a) * p; };

  /* the date under the film's playhead at film time t: the same rule the film was rendered with */
  function dateAt(t) {
    var st = S.stops;
    if (t < S.intro) return lerp(S.start_date, st[0].date - 0.55, span(t, 1.0, S.intro - 1.0));
    for (var i = 0; i < st.length; i++) {
      var s = st[i], from = i ? st[i - 1].date : st[0].date - 0.55;
      if (t < s.t0) return lerp(from, s.date, span(t, s.travel0, s.t0 - s.travel0));
      if (t < s.t1) return s.date;
    }
    return lerp(st[st.length - 1].date, S.end_date, span(t, S.end0, 1.6));
  }
  function stopAt(t) { for (var i = 0; i < S.stops.length; i++) { var s = S.stops[i]; if (t >= s.travel0 + 0.8 && t < s.t1) return s; } return null; }
  function nextStop(t) { for (var i = 0; i < S.stops.length; i++) if (S.stops[i].t0 > t) return S.stops[i]; return null; }
  function publishedBy(d) { var lo = 0, hi = dates.length; while (lo < hi) { var m = (lo + hi) >> 1; if (dates[m] <= d) lo = m + 1; else hi = m; } return lo; }

  var NS = 'http://www.w3.org/2000/svg';
  function node(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---- the rail ------------------------------------------------------- */
  function draw() {
    var W = Math.max(320, Math.round(track.clientWidth)), H = 104, pad = 18, base = H - 30;
    var d0 = S.first - 0.35, d1 = S.last + 1.05;
    var x = function (d) { return pad + (d - d0) / (d1 - d0) * (W - 2 * pad); };
    geom = { W: W, H: H, x: x, date: function (px) { return d0 + (px - pad) / (W - 2 * pad) * (d1 - d0); }, base: base, marks: [] };
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W); svg.setAttribute('height', H);

    var defs = node('defs', {}, svg);
    var g = node('linearGradient', { id: 'tlf-past', x1: '0', x2: '1', y1: '0', y2: '0' }, defs);
    node('stop', { offset: '0', 'stop-color': 'var(--violet)', 'stop-opacity': '0.02' }, g);
    node('stop', { offset: '1', 'stop-color': 'var(--cyan)', 'stop-opacity': '0.16' }, g);
    geom.past = node('rect', { x: pad, y: 4, width: 0, height: base - 4, fill: 'url(#tlf-past)', rx: 6 }, svg);

    var step = W < 560 ? 3 : W < 900 ? 2 : 1;
    for (var y = S.first; y <= S.last + 1; y++) {
      node('line', { x1: x(y), x2: x(y), y1: 6, y2: base + 5, class: 'tlf-grid' }, svg);
      if ((y - S.first) % step === 0 && y <= S.last) node('text', { x: x(y) + 4, y: H - 8, class: 'tlf-yr' }, svg).textContent = y;
    }
    node('line', { x1: pad, x2: W - pad, y1: base, y2: base, class: 'tlf-base' }, svg);

    S.ticks.forEach(function (t) {
      var cx = x(t.date), cy = base - 12 - t.row * 10;
      node('circle', { cx: cx, cy: cy, r: W < 560 ? 1.9 : 2.7, fill: S.kinds[t.kind][1], class: 'tlf-tick' }, svg);
      geom.marks.push({ x: cx, y: cy, label: t.label, year: Math.floor(t.date), kind: t.kind });
    });
    S.stops.forEach(function (s) {
      var cx = x(s.date), film_ = s.type === 'film', c = S.kinds[s.kind][1];
      s._ring = node('circle', { cx: cx, cy: base, r: (film_ ? 5.5 : 4) * (W < 560 ? 0.72 : 1), fill: film_ ? c : 'var(--bg)', stroke: c, 'stroke-width': 2, class: 'tlf-stop' }, svg);
      geom.marks.push({ x: cx, y: base, label: s.name + (s.count ? ' · ' + s.count : ''), year: Math.floor(s.date), kind: s.kind, stop: s });
    });
    geom.head = node('g', { class: 'tlf-head' }, svg);
    node('line', { x1: 0, x2: 0, y1: 2, y2: base + 8 }, geom.head);
    node('circle', { cx: 0, cy: base, r: 7.5 }, geom.head);
    place(lastT);
  }

  var lastT = 0;
  function place(t) {
    if (!geom) return;
    var px = geom.x(Math.max(S.first - 0.3, Math.min(S.last + 1, dateAt(t))));
    geom.head.setAttribute('transform', 'translate(' + px.toFixed(1) + ',0)');
    geom.past.setAttribute('width', Math.max(0, px - 18).toFixed(1));
  }

  /* ---- the panel ------------------------------------------------------ */
  function show(t) {
    lastT = t; place(t);
    var d = dateAt(t), s = stopAt(t), n = publishedBy(d + 0.0001);
    el.year.textContent = Math.floor(Math.max(S.first, Math.min(S.last, d)));
    el.sofar.textContent = n;
    var key = s ? s.key : 'travel:' + ((nextStop(t) || {}).key || 'end');
    if (key === shown) return;
    shown = key;
    S.stops.forEach(function (o) { if (o._ring) o._ring.classList.toggle('is-on', o === s); });
    for (var k in chips) chips[k].classList.toggle('is-on', !!s && k === s.key);
    if (s) {
      var kd = S.kinds[s.kind];
      el.kind.innerHTML = '<span class="tlf__dot" style="background:' + kd[1] + '"></span><span></span>';
      el.kind.lastChild.textContent = kd[0];
      el.name.textContent = s.name;
      el.sub.textContent = s.sub;
      el.count.textContent = s.count || '';
      el.link.href = s.url; el.link.firstChild.textContent = s.type === 'film' ? 'About this dataset ' : 'About these datasets ';
      el.link.hidden = false;
      var chip = chips[s.key], list = el.stops;
      if (chip && list.scrollWidth > list.clientWidth) list.scrollTo({ left: chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    } else {
      var nx = nextStop(t);
      el.kind.innerHTML = '<span class="tlf__dot"></span><span></span>';
      el.kind.lastChild.textContent = nx ? 'Next stop' : 'Up to date';
      el.name.textContent = nx ? nx.name : S.ticks.length + ' datasets and counting';
      el.sub.textContent = nx ? nx.sub : 'New datasets are added with each release.';
      el.count.textContent = '';
      el.link.hidden = !nx; if (nx) { el.link.href = nx.url; el.link.firstChild.textContent = 'About this dataset '; }
    }
  }

  /* ---- playing -------------------------------------------------------- */
  function loop() {
    cancelAnimationFrame(raf);
    var step = function () {
      if (mode === 'film') { show(film.currentTime); if (film.paused || film.ended) return; }
      else if (mode === 'teaser' && teaser) { show(Math.min(S.end0 - 0.05, teaser.currentTime * S.teaserSpeed)); if (teaser.paused || teaser.ended) return; }
      else return;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function startFilm(t) {
    if (teaser) { teaser.pause(); teaser.remove(); teaser = null; }
    root.classList.remove('is-lapse');
    mode = 'film'; playBtn.hidden = true; film.controls = true; screen.classList.add('is-playing');
    /* a click on the rail or a stop below the film should bring the film back into view */
    var r = screen.getBoundingClientRect();
    if (r.top < 72 || r.bottom > window.innerHeight) screen.scrollIntoView({ block: r.height > window.innerHeight - 160 ? 'start' : 'center', behavior: reduce ? 'auto' : 'smooth' });
    var seek = function () { try { film.currentTime = t; } catch (e) { /* not seekable yet */ } };
    if (film.readyState >= 1) seek(); else film.addEventListener('loadedmetadata', seek, { once: true });
    var p = film.play(); if (p && p.catch) p.catch(function () { playBtn.hidden = false; });
    loop();
  }
  function nearestStop(d) { var best = S.stops[0]; S.stops.forEach(function (s) { if (Math.abs(s.date - d) < Math.abs(best.date - d)) best = s; }); return best; }

  function build(data) {
    S = data;
    dates = S.ticks.map(function (t) { return t.date; }).sort(function (a, b) { return a - b; });
    film.controls = false; playBtn.hidden = false; rail.hidden = false; root.classList.add('is-live');

    var per = {}; S.ticks.forEach(function (t) { per[t.kind] = (per[t.kind] || 0) + 1; });
    Object.keys(S.kinds).forEach(function (k) {
      if (!per[k]) return;
      var li = document.createElement('li');
      li.innerHTML = '<span class="tlf__dot" style="background:' + S.kinds[k][1] + '"></span>';
      li.appendChild(document.createTextNode(S.kinds[k][0] + ' '));
      var b = document.createElement('b'); b.textContent = per[k]; li.appendChild(b);
      el.legend.appendChild(li);
    });
    S.stops.forEach(function (s) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = 'tlf__chip'; b.style.setProperty('--c', S.kinds[s.kind][1]);
      var y = document.createElement('span'); y.textContent = Math.floor(s.date); b.appendChild(y);
      b.appendChild(document.createTextNode(s.name));
      b.addEventListener('click', function () { startFilm(s.t0 + 0.05); });
      li.appendChild(b); el.stops.appendChild(li); chips[s.key] = b;
    });

    draw();
    show(S.posterAt);   /* the panel starts on the dataset the poster shows */
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(draw, 120); });

    var hit = function (ev) {
      var r = track.getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top, best = null, bd = 81;
      geom.marks.forEach(function (m) { var dx = m.x - px, dy = (m.y - py) * 0.8, dd = dx * dx + dy * dy + (m.stop ? -12 : 0); if (dd < bd) { bd = dd; best = m; } });
      return { px: px, mark: best };
    };
    track.addEventListener('pointermove', function (ev) {
      var h = hit(ev);
      if (!h.mark) { tip.hidden = true; return; }
      tip.textContent = ''; var b = document.createElement('b'); b.textContent = h.mark.year; tip.appendChild(b); tip.appendChild(document.createTextNode(' ' + h.mark.label));
      tip.style.setProperty('--c', S.kinds[h.mark.kind][1]);
      tip.hidden = false;
      var w = tip.offsetWidth, left = Math.max(4, Math.min(geom.W - w - 4, h.mark.x - w / 2));
      tip.style.left = left + 'px'; tip.style.top = Math.max(0, h.mark.y - 34) + 'px';
    });
    track.addEventListener('pointerleave', function () { tip.hidden = true; });
    track.addEventListener('click', function (ev) {
      var h = hit(ev), s = h.mark && h.mark.stop ? h.mark.stop : nearestStop(h.mark ? h.mark.year + 0.5 : geom.date(h.px));
      startFilm(s.t0 + 0.05);
    });

    playBtn.addEventListener('click', function () { startFilm(film.ended || film.currentTime > S.total - 1 ? 0 : film.currentTime); });
    film.addEventListener('play', function () { mode = 'film'; playBtn.hidden = true; loop(); });
    film.addEventListener('seeked', function () { if (mode === 'film') show(film.currentTime); });
    film.addEventListener('ended', function () { playBtn.hidden = false; playBtn.querySelector('.tlf__play-text').firstChild.textContent = 'Play again '; });

    /* The time-lapse: runs through once each time the screen comes into view,
       then rests on its last frame, until the film itself is started. */
    if (!reduce && !saveData && S.teaser) {
      teaser = document.createElement('video');
      teaser.className = 'tlf__teaser'; teaser.muted = true; teaser.playsInline = true; teaser.preload = 'none';
      teaser.setAttribute('muted', ''); teaser.setAttribute('playsinline', ''); teaser.setAttribute('aria-hidden', 'true'); teaser.tabIndex = -1;
      teaser.src = S.teaser;
      screen.insertBefore(teaser, playBtn);
      teaser.addEventListener('playing', function () {
        if (mode === 'film') return;
        mode = 'teaser'; screen.classList.add('is-teasing'); root.classList.add('is-lapse'); loop();
      });
      teaser.addEventListener('ended', function () { root.classList.remove('is-lapse'); screen.classList.remove('is-teasing'); shown = null; show(S.posterAt); });
      new IntersectionObserver(function (es) {
        if (!teaser) return;
        if (es[0].isIntersecting) {
          if (teaser.ended) teaser.currentTime = 0;
          var p = teaser.play(); if (p && p.catch) p.catch(function () {});
        } else if (!teaser.ended) teaser.pause();
      }, { threshold: 0.45 }).observe(screen);
    }
  }

  var once = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    once.disconnect();
    fetch(root.getAttribute('data-schedule')).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }).then(build).catch(function () { /* the plain player stays */ });
  }, { rootMargin: '700px 0px' });
  once.observe(root);
})();
