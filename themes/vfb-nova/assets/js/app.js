/* =============================================================================
   app.js — theme, navigation, scroll behaviour and the ⌘K palette.
   No framework, no dependencies.
   ============================================================================= */

(function () {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* --- theme -------------------------------------------------------------- */
  const root = document.documentElement;
  const setTheme = (t) => {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('vfb-theme', t); } catch (e) { /* private mode */ }
    $$('.js-theme i').forEach((i) => {
      i.className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
  };
  $$('.js-theme').forEach((b) => b.addEventListener('click', () => {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }));
  setTheme(root.getAttribute('data-theme') || 'dark');

  /* --- sticky nav + reading progress -------------------------------------- */
  const nav = $('.nav');
  const bar = $('.progress');
  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('is-stuck', y > 8);
    if (bar) {
      const max = document.body.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? (y / max) * 100 + '%' : '0';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- mobile menu -------------------------------------------------------- */
  const burger = $('.nav__burger');
  const links = $('.nav__links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  /* --- docs sidebar: collapsed on narrow screens --------------------------- */
  const side = $('.doc__side');
  if (side) {
    const narrow = window.matchMedia('(max-width: 900px)');
    const sync = () => { if (narrow.matches) side.removeAttribute('open'); else side.setAttribute('open', ''); };
    sync();
    narrow.addEventListener('change', sync);
  }

  /* --- reveal on scroll --------------------------------------------------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    : null;
  const revealables = $$('.reveal');
  revealables.forEach((el, i) => {
    el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
    if (io) io.observe(el); else el.classList.add('is-in');
  });
  /* Safety net: never leave content invisible if the observer never fires
     (printing, in-page find, a browser that throttles the callback). */
  setTimeout(() => revealables.forEach((el) => el.classList.add('is-in')), 4000);
  window.addEventListener('beforeprint', () => revealables.forEach((el) => el.classList.add('is-in')));

  /* blocks/link-down: scroll to whatever follows the hero */
  $$('.link-down').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const hero = $('.hero');
    const next = hero && (hero.nextElementSibling || hero.parentElement.nextElementSibling);
    (next || document.body).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  /* --- hosted films: play while visible, on a loop ------------------------
     Every film placed by the vfb-video shortcode (they are silent) starts,
     muted, the moment any part of it is visible, loops, and pauses when it is
     scrolled out of sight. It begins buffering when it is within a screen or
     so, so that it is ready by then. A pause the visitor makes is kept. With
     reduced motion or Save-Data nothing loads or starts until play is pressed:
     the markup alone is a click-to-play looping player. The home page film has
     its own script (timeline-film.js) and is not matched here. */
  (function () {
    const films = $$('.video-hosted video');
    if (!films.length || !('IntersectionObserver' in window)) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (navigator.connection && navigator.connection.saveData);
    if (calm) return;
    const state = new WeakMap();
    films.forEach((v) => {
      v.muted = true; v.loop = true;
      const st = { inView: false, autoPause: false, userPaused: false };
      state.set(v, st);
      v.addEventListener('pause', () => { if (st.autoPause) st.autoPause = false; else if (st.inView && !v.seeking) st.userPaused = true; });
      v.addEventListener('playing', () => { st.userPaused = false; });
    });
    const near = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      near.unobserve(e.target);
      if (e.target.readyState === 0) { e.target.preload = 'auto'; try { e.target.load(); } catch (err) { /* plays on demand */ } }
    }), { rootMargin: '700px 0px' });
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target, st = state.get(v);
      st.inView = e.isIntersecting;
      if (st.inView) {
        if (!st.userPaused && v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      } else if (!v.paused) { st.autoPause = true; v.pause(); }
    }), { threshold: 0 });
    films.forEach((v) => { near.observe(v); seen.observe(v); });
  })();

  /* --- pointer sheen on cards --------------------------------------------- */
  $$('.card').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      c.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  });

  /* --- copy buttons on code blocks ---------------------------------------- */
  $$('.highlight, .prose pre').forEach((block) => {
    const pre = block.matches('pre') ? block : block.querySelector('pre');
    if (!pre) return;
    const host = block.matches('.highlight') ? block : pre.parentElement;
    if (!host || host.querySelector('.copy-btn')) return;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'copy';
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(pre.innerText).then(() => {
        btn.textContent = 'copied';
        setTimeout(() => (btn.textContent = 'copy'), 1600);
      });
    });
    host.appendChild(btn);
  });

  /* --- on-this-page scroll spy -------------------------------------------- */
  const tocLinks = $$('.doc__toc a');
  if (tocLinks.length) {
    const targets = tocLinks
      .map((a) => {
        const id = decodeURIComponent(a.getAttribute('href') || '').replace(/^.*#/, '');
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        tocLinks.forEach((a) => a.classList.remove('is-active'));
        const hit = tocLinks.find((a) => decodeURIComponent(a.getAttribute('href')).endsWith('#' + e.target.id));
        if (hit) hit.classList.add('is-active');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    targets.forEach((t) => spy.observe(t));
  }

  /* --- search engine -------------------------------------------------------
     Shared by the ⌘K palette and the standalone /search/ page. Config comes
     from whichever element is on the page; both carry the same data-*. */
  const cfgEl = $('.palette') || $('#search-page');
  if (!cfgEl) return;
  const indexURL = cfgEl.dataset.index;
  const solrURL = cfgEl.dataset.solr;
  const browserURL = cfgEl.dataset.browser;

  /* --- the workshop site's own index ---------------------------------------
     workshop.virtualflybrain.org is a separate Hugo site built from the same
     theme, and its search already reaches back into this one. This is the
     other direction: its /index.json is fetched cross-origin (it sends
     Access-Control-Allow-Origin: *) and only once per palette session.

     Both sites are served with a year-long immutable Cache-Control, so the URL
     carries the hour to stop a stale copy outliving the day. Failure is
     silent: this site's own pages and the anatomy terms must never depend on
     another host being up. */
  const remoteIndexURL = cfgEl.dataset.remoteIndex;
  const remoteBase = cfgEl.dataset.remoteBase || '';
  const remoteLabel = cfgEl.dataset.remoteLabel || 'workshop.virtualflybrain.org';
  const remoteBadge = cfgEl.dataset.remoteBadge || remoteLabel;
  let remoteDocs = null;
  let remoteLoading = null;
  let docs = null;
  let seq = 0;            /* guards against out-of-order SOLR responses */
  let termCtl = null;     /* aborts the in-flight SOLR request when typing */

  const ICONS = {
    docs: 'fa-book', blog: 'fa-newspaper', about: 'fa-circle-info',
    hosted: 'fa-server', term: 'fa-diagram-project', '': 'fa-file-lines',
    /* sections that only exist on the workshop site */
    sessions: 'fa-graduation-cap', setup: 'fa-gear',
    'no-code': 'fa-comments', questions: 'fa-circle-question',
  };

  async function load() {
    if (docs) return docs;
    try {
      const r = await fetch(indexURL, { credentials: 'same-origin' });
      docs = await r.json();
    } catch (e) { docs = []; }
    return docs;
  }

  function loadRemote() {
    if (remoteDocs) return Promise.resolve(remoteDocs);
    if (remoteLoading) return remoteLoading;
    if (!remoteIndexURL) { remoteDocs = []; return Promise.resolve(remoteDocs); }
    const stamp = new Date().toISOString().slice(0, 13);
    remoteLoading = fetch(remoteIndexURL + (remoteIndexURL.includes('?') ? '&' : '?') + 'v=' + stamp)
      .then((r) => (r.ok ? r.json() : []))
      .then((j) => { remoteDocs = (Array.isArray(j) ? j : []).map((d) => Object.assign({}, d, { url: remoteBase + d.url, remote: true })); return remoteDocs; })
      .catch(() => { remoteDocs = []; return remoteDocs; });
    return remoteLoading;
  }

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function mark(text, q) {
    if (!q) return esc(text);
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }

  /* Does q appear in s at the start of a word? "api" is in "SOLR API"; "mb" is
     in "Thumbnails" too, but only mid-word — and a two-letter query buried
     inside a longer word is a coincidence, not a hit. Without this, "MB"
     answered with Thumbnails and "EB" with Website Features, both ranked as
     title matches above the mushroom body and the ellipsoid body. */
  function wordHit(s, q) {
    let i = s.indexOf(q);
    while (i > -1) {
      if (i === 0 || !/[a-z0-9]/.test(s[i - 1])) return true;
      i = s.indexOf(q, i + 1);
    }
    return false;
  }

  function score(d, q) {
    const t = d.title.toLowerCase();
    if (t === q) return 0;
    if (t.startsWith(q)) return 1;
    if (wordHit(t, q)) return 2;
    /* Front-matter keywords: the words a reader searches by that the title
       does not carry. A word hit on a curated keyword ranks with a word hit
       on the title, because that is what it is for — and because results
       are laid out as strong page hits, then anatomy terms, then weak page
       hits: a page that matches "larval" only in its body sits under the
       eight-term block, which is where the datasets-by-stage page was. */
    if ((d.keywords || []).some((k) => wordHit(String(k).toLowerCase(), q))) return 2;
    if (t.includes(q)) return 3;                                  /* mid-word only */
    if ((d.section || '').toLowerCase().includes(q)) return 4;
    if ((d.desc || '').toLowerCase().includes(q)) return 5;
    if ((d.body || '').toLowerCase().includes(q)) return 7;
    return 99;
  }

  /* --- anatomy terms, live from SOLR ---------------------------------------
     The ~763k generated term pages are not in the Hugo index, so the site
     search alone answers "medulla" with nothing. These come from the same
     ontology core and the same query the 3D browser's own search uses
     (geppetto-vfb searchConfiguration.js): identical qf/pf/bq/fq weighting, so
     ranking matches what users get in the browser. rows is 8 rather than 500
     because this is a palette, not a results page.

     Fails silently. SOLR being down must never break search over site pages. */
  const SOLR_FQ = [
    '(short_form:VFB* OR short_form:FB* OR facets_annotation:DataSet OR facets_annotation:pub) AND NOT short_form:VFBc_*',
    'NOT facets_annotation:Deprecated',
  ];
  const SOLR_BQ = 'short_form:VFBexp*^10.0 short_form:VFB*^50.0 facets_annotation:Class^200.0 ' +
    'short_form:FBbt*^150.0 short_form:FBbt_00003982^2 facets_annotation:Deprecated^0.001 ' +
    'facets_annotation:DataSet^500.0 facets_annotation:pub^100.0';

  /* SOLR labels can carry a stray backslash before a quote from over-escaped
     source data ("y5B\'2a" for "y5B'2a"). Never legitimate; safe to strip. */
  const cleanLabel = (l) => (typeof l === 'string' ? l.replace(/\\(['"])/g, '$1') : l);

  /* --- exact-match promotion -----------------------------------------------
     edismax scores a long label containing the query above a short label that
     *is* the query, because more matched text earns more. So "medulla" came
     back under "medulla anlage", "MB" under a dataset title, "EB" under two
     split-GAL4 collections. The 3D browser hides this in its autocomplete's
     own reordering; a plain list has nowhere to hide it.

     So: ask SOLR for a deeper page, lift the rows that match the query
     *exactly* — on ID, on label, then on a synonym — and leave everything
     else in SOLR's order. Only exact equality promotes. A prefix rule was
     tried and rejected: it pushed "lobe system of adult mushroom body" over
     the optic lobe connectome for "lobe", which is worse than the problem. */
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim();

  function exactness(t, q) {
    if (norm(t.short_form) === q) return 0;
    if (norm(cleanLabel(t.label)) === q) return 1;
    if ((t.synonym || []).some((s) => norm(cleanLabel(s)) === q)) return 2;
    return 3;
  }

  const TERM_ROWS = 8;      /* shown */
  const TERM_FETCH = 40;    /* fetched, so a buried exact match can be found */

  async function fetchTerms(q, mine) {
    if (!solrURL || q.length < 2) return null;
    if (termCtl) termCtl.abort();
    termCtl = new AbortController();
    const p = new URLSearchParams({
      q: q, 'q.op': 'OR', defType: 'edismax', mm: '45%',
      qf: 'label^110 synonym^100 label_autosuggest synonym_autosuggest shortform_autosuggest',
      pf: 'label^250 synonym^120', ps: '0',
      fl: 'short_form,label,synonym,unique_facets',
      bq: SOLR_BQ, rows: String(TERM_FETCH), start: '0', wt: 'json',
    });
    SOLR_FQ.forEach((f) => p.append('fq', f));
    try {
      const r = await fetch(solrURL + '?' + p.toString(), { signal: termCtl.signal });
      if (!r.ok) return null;
      const j = await r.json();
      if (mine !== seq) return null;      /* a newer query has since been typed */
      const docs = (j.response && j.response.docs) || [];
      const qn = norm(q);
      return docs
        .map((t, i) => ({ t: t, e: exactness(t, qn), i: i }))
        .sort((a, b) => a.e - b.e || a.i - b.i)   /* stable: SOLR order within a tier */
        .slice(0, TERM_ROWS)
        .map((x) => x.t);
    } catch (e) { return null; }
  }

  function termsHTML(terms, q) {
    if (!terms || !terms.length) return '';
    return '<li class="palette__group" aria-hidden="true">Anatomy terms &middot; opens in the 3D browser</li>' +
      terms.map((t) => {
        const label = cleanLabel(t.label) || t.short_form;
        const facets = (t.unique_facets || []).slice(0, 3).join(' · ');
        return '<li class="res">' +
          '<a href="' + browserURL + '?id=' + encodeURIComponent(t.short_form) + '" target="_blank" rel="noopener">' +
            '<i class="r-icon fas fa-diagram-project"></i>' +
            '<span class="r-title">' + mark(label, q) +
              '<span class="r-desc">' + esc(t.short_form) + (facets ? ' — ' + esc(facets) : '') + '</span>' +
            '</span>' +
            '<span class="r-sec">term</span>' +
          '</a></li>';
      }).join('');
  }

  function render(q, list, selectFirst) {
    const items = (docs || [])
      .map((d) => ({ d, s: score(d, q) }))
      .filter((x) => x.s < 99)
      .sort((a, b) => a.s - b.s || a.d.title.length - b.d.title.length)
      .slice(0, 24);

    sel = 0;
    const pageHTML = (x) => {
      const d = x.d;
      const icon = ICONS[d.section] || ICONS[''];
      return '<li class="res">' +
        '<a href="' + d.url + '"' + (d.remote ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<i class="r-icon fas ' + icon + '"></i>' +
          '<span class="r-title">' + mark(d.title, q) +
            (d.desc ? '<span class="r-desc">' + esc(d.desc) + '</span>' : '') +
          '</span>' +
          '<span class="r-sec">' + esc(d.remote ? remoteBadge : (d.section || 'page')) + '</span>' +
        '</a></li>';
    };

    /* Capped well below the local 24: the workshop is a supplement to this
       site's documentation, not a competitor for the top of the list. */
    const REMOTE_ROWS = 6;
    const remoteItems = (remoteDocs || [])
      .map((d) => ({ d, s: score(d, q) }))
      .filter((x) => x.s < 99)
      .sort((a, b) => a.s - b.s || a.d.title.length - b.d.title.length)
      .slice(0, REMOTE_ROWS);
    const groupHTML = (label) => '<li class="palette__group" aria-hidden="true">' + label + '</li>';
    const remoteStrong = remoteItems.filter((x) => x.s <= 2).map(pageHTML).join('');
    const remoteWeak = remoteItems.filter((x) => x.s > 2).map(pageHTML).join('');

    /* A page whose *title* matches outranks any anatomy term: someone typing
       "solr api" wants the doc. A page that merely mentions the word in its
       body does not — "medulla" must not bury the medulla under two API
       tutorials that happen to use it as their example query. So title-tier
       hits sit above the terms group and the rest below it. */
    /* This site's pages first, then the workshop's title matches, then anatomy
       terms, then the body-only matches from both. */
    const strongHTML = items.filter((x) => x.s <= 2).map(pageHTML).join('');
    const weakHTML = items.filter((x) => x.s > 2).map(pageHTML).join('');
    const remoteStrongHTML = remoteStrong ? groupHTML(esc(remoteLabel) + ' &middot; sessions and worked examples') + remoteStrong : '';
    const remoteWeakHTML = remoteWeak ? groupHTML(esc(remoteLabel) + ' &middot; mentions') + remoteWeak : '';
    const pagesHTML = strongHTML + remoteStrongHTML + weakHTML + remoteWeakHTML;

    const mine = ++seq;
    list.innerHTML = pagesHTML || '<li class="palette__empty">Searching anatomy terms…</li>';
    if (selectFirst) markFirst(list);

    /* The workshop index arrives once; the first query re-renders when it
       lands so its rows appear without another keystroke. */
    if (!remoteDocs) loadRemote().then(() => { if (mine === seq) render(q, list, selectFirst); });

    fetchTerms(q, mine).then((terms) => {
      if (mine !== seq) return;
      const th = termsHTML(terms, q);
      if (!pagesHTML && !th) {
        list.innerHTML = '<li class="palette__empty">No match for “' + esc(q) + '”.</li>';
        return;
      }
      list.innerHTML = th ? strongHTML + remoteStrongHTML + th + weakHTML + remoteWeakHTML : pagesHTML;
      if (selectFirst) markFirst(list);
      list.dispatchEvent(new CustomEvent('vfb:results'));
    });
  }

  function markFirst(list) {
    const first = list.querySelector('li.res');
    if (first) first.classList.add('is-sel');
    sel = 0;
  }

  /* --- the palette itself --------------------------------------------------- */
  const pal = $('.palette');
  const input = pal ? $('#palette-input') : null;
  const list = pal ? $('#palette-results') : null;
  let sel = 0;

  function recent() {
    list.innerHTML = (docs || []).filter((d) => d.pinned).slice(0, 8).map((d, i) =>
      '<li class="res ' + (i === 0 ? 'is-sel' : '') + '"><a href="' + d.url + '">' +
      '<i class="r-icon fas ' + (ICONS[d.section] || ICONS['']) + '"></i>' +
      '<span class="r-title">' + esc(d.title) + '</span>' +
      '<span class="r-sec">' + esc(d.section || 'page') + '</span></a></li>').join('');
    sel = 0;
  }

  /* A trigger may carry data-q: the palette then opens on that query, which is
     how the home page's example terms work. A trigger that is a link (it goes
     to /search/ or to the term itself when this script has not run) is stopped
     from navigating. */
  async function open(e) {
    const from = e && e.currentTarget;
    const preset = (from && from.dataset && from.dataset.q) || '';
    if (from && from.tagName === 'A') e.preventDefault();
    pal.hidden = false;
    document.body.style.overflow = 'hidden';
    await load();
    recent();
    input.value = preset;
    input.focus();
    if (preset) input.dispatchEvent(new Event('input'));
  }
  function close() {
    pal.hidden = true;
    document.body.style.overflow = '';
  }

  if (pal) {
  $$('.js-search').forEach((b) => b.addEventListener('click', open));
  pal.addEventListener('click', (e) => { if (e.target === pal) close(); });
  $('.js-close-palette')?.addEventListener('click', close);

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) return recent();
    render(q, list, true);
  });

  function move(step) {
    const items = $$('#palette-results li.res');
    if (!items.length) return;
    items[sel]?.classList.remove('is-sel');
    sel = (sel + step + items.length) % items.length;
    items[sel].classList.add('is-sel');
    items[sel].scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? open() : close(); return; }
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && pal.hidden) { e.preventDefault(); open(); return; }
    if (pal.hidden) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') {
      const a = $('#palette-results li.is-sel a');
      if (a) {
        e.preventDefault();
        /* term results carry target=_blank; Enter should honour that too */
        if (a.target === '_blank') window.open(a.href, '_blank', 'noopener');
        else window.location.href = a.getAttribute('href');
      }
    }
  });
  }   /* end palette */

  /* --- the /search/ page ---------------------------------------------------
     A real URL that takes a query string, so an external search engine — or a
     link, or a bookmark — can hand VFB a term: /search/?q=medulla. Same engine
     and same ranking as the palette; the difference is that this one is a page
     you can land on. */
  const page = $('#search-page');
  if (page) {
    const pInput = $('#search-input');
    const pList = $('#search-results');
    const pStatus = $('#search-status');
    const getQ = () => new URLSearchParams(window.location.search).get('q') || '';

    function announce(q) {
      if (!q) { pStatus.textContent = ''; return; }
      const n = pList.querySelectorAll('li.res').length;
      pStatus.textContent = n
        ? n + ' result' + (n === 1 ? '' : 's') + ' for “' + q + '”'
        : 'No results for “' + q + '”';
    }

    async function run(q, push) {
      pInput.value = q;
      if (push) {
        const u = q ? '?q=' + encodeURIComponent(q) : window.location.pathname;
        history.replaceState(null, '', u);
      }
      if (!q) {
        pList.innerHTML = '';
        pStatus.textContent = '';
        return;
      }
      document.title = q + ' — Search | Virtual Fly Brain';
      await load();
      render(q.toLowerCase(), pList, false);
      announce(q);
    }

    pList.addEventListener('vfb:results', () => announce(pInput.value.trim()));

    $('#search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      run(pInput.value.trim(), true);
    });

    window.addEventListener('popstate', () => run(getQ(), false));

    const initial = getQ();
    if (initial) run(initial, false);
    else pInput.focus();
  }
})();
