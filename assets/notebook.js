// The notebook's behaviour: cards that open, fold and light up, the light and dark theme, and the page art that follows the
// scroll. No library and no build step. Everything it needs to know it reads from index.html.
(() => {
  const HERE = document.currentScript.src;
  const R = document.querySelector('.nb'), sw = R.querySelector('[data-themesw]');
  const SHELF = {}, SHELVES = {};
  {
    const make = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstElementChild; };
    const CHEV = '<span data-chev aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M1.4 6.2c2.9-.3 5.8-.3 8.7-.1M7 3.1c1.1 1 2.2 2 3.2 3c-1 1-2.1 2-3.2 3.1"></path></svg></span>', CLOSE = '<button type="button" data-x aria-label="Close details"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.8 1.9c2.1 2 4.2 4.1 6.3 6.3M8.2 1.7c-2.1 2.1-4.2 4.3-6.4 6.5"></path></svg></button>', MARK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.4V10.6M2 3.7L10 8.3M10 3.7L2 8.3" style="fill:none;stroke:var(--accent);stroke-width:1.35;stroke-linecap:round"></path></svg>', LINK = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.2 7.9c1.8-1.9 3.7-3.7 5.6-5.6M3.6 2.1c1.4-.1 2.8-.1 4.3 0c.1 1.4 .1 2.8 0 4.2"></path></svg>';
    const bind = el => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, last = null;
      while ((n = w.nextNode())) if (n.data.trim()) last = n;
      if (last && /\S\s+\S+\s*$/.test(last.data) && el.textContent.trim().split(/\s+/).length > 3) last.data = last.data.replace(/\s+(\S{1,14})\s*$/, '\u00a0$1');
    };
    const note = (id, text) => { if (!document.getElementById(id)) document.body.append(Object.assign(document.createElement('span'), {id, hidden: true, textContent: text})); };
    const used = new Set(), named = (li, i) => {
      const text = li.dataset.k || (li.querySelector('[data-kind]') || li.querySelector('[data-t]')).textContent;
      const k = text.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').slice(0, 6).join('-') || 'card';
      let key = k; for (let n = 2; used.has(key); n++) key = k + '-' + n;
      used.add(key); return key;
    };
    R.querySelectorAll('[data-shelf]').forEach((ul, n) => {
      const sh = 's' + n, papers = ul.dataset.shelf === 'papers';
      ul.dataset.sh = sh; SHELF[sh] = ul;
      SHELVES[sh] = [...ul.querySelectorAll(':scope > [data-item]')].map((li, i) => {
        const k = li.dataset.k = named(li, i), at = s => li.querySelector(s), face = at('[data-face]'), page = at('[data-page]'), title = at('[data-t]'), kind = at('[data-kind]'), jy = at('[data-jy]');
        li.dataset.state = 'rest'; li.dataset.side = 'r';
        at('[data-h]').style.viewTransitionName = 'nb-f-' + k;
        title.id = 'nb-t-' + k; page.id = 'nb-d-' + k; face.id = 'nb-f-' + k;
        page.setAttribute('role', 'region'); page.setAttribute('aria-labelledby', title.id); face.setAttribute('aria-controls', page.id); face.tabIndex = 0;
        li.querySelectorAll('[data-t],[data-q],[data-ft],[data-body],[data-sum]').forEach(bind);
        const pic = at('[data-faceinner] > :is(svg,img)'); if (pic && pic.matches('svg')) pic.setAttribute('aria-hidden', 'true');
        const spine = make('<span data-spine aria-hidden="true"><span data-sdot></span><em></em></span>');
        if (jy) {
          const j = jy.querySelector('[data-short]');
          if (j) { const [jl, js] = ['jl', 'js'].map(q => Object.assign(document.createElement('span'), {textContent: q === 'jl' ? j.textContent : j.dataset.short, [q]: 0})); jl.dataset.jl = ''; js.dataset.js = ''; js.setAttribute('aria-hidden', 'true'); j.replaceChildren(jl, js); }
          spine.lastChild.append(...[...jy.firstElementChild.childNodes].map(e => e.cloneNode(true)));
        } else if (kind) spine.lastChild.textContent = kind.textContent;
        face.append(spine);
        if (kind) kind.prepend(make(MARK));
        (jy || kind || title).append(make(CHEV));
        const head = page.querySelector('[data-q],[data-ft]'), ph = make('<div data-ph></div>');
        page.prepend(ph); if (head) ph.append(head);
        ph.append(make(CLOSE));
        if (!papers) ph.after(make('<span data-tick aria-hidden="true"></span>'));
        page.querySelectorAll('[data-read]').forEach(a => a.append(make(LINK)));
        return k;
      });
      if (papers) {
        const L = SHELVES[sh].length, rows = [];
        for (let i = 0; i < L;) { const left = L - i, n = left === 4 || left === 2 ? 2 : Math.min(3, left); rows.push(n); i += n; }
        let i = 0;
        rows.forEach((n, r) => { for (let j = 0; j < n; j++, i++) { ul.children[i].style.order = 2 * r; ul.children[i].dataset.in = n; } });
        rows.slice(1).forEach((_, r) => { const br = document.createElement('li'); br.setAttribute('aria-hidden', 'true'); br.dataset.br = ''; br.style.order = 2 * r + 1; ul.append(br); });
      }
      const label = ul.closest('[data-sec]').querySelector('[data-label]'); if (label) label.style.viewTransitionName = 'nb-l-' + n;
    });
    R.querySelectorAll('[data-div]').forEach((d, n) => { d.style.viewTransitionName = 'nb-div-' + n; });
    R.querySelectorAll('[data-tagline]').forEach(bind);
    note('nb-newtab', 'opens in a new tab'); note('nb-pdf', 'PDF, opens in a new tab'); note('nb-lk', 'lights this part of the drawing');
    R.querySelectorAll('a[href]').forEach(a => {
      const pdf = /\.pdf($|[?#])/i.test(a.pathname || ''); if (a.target || !(pdf || (/^http/.test(a.protocol) && a.host !== location.host))) return;
      a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-describedby', pdf ? 'nb-pdf' : 'nb-newtab');
    });
  }
  const each = v => Object.fromEntries(Object.keys(SHELVES).map(sh => [sh, v]));
  const cur = each('none');

  // ---- still or moving: reduced motion, printing, and the view transitions that carry a card from folded to open ----
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => R.dataset.motion === 'off';
  let held = [];
  addEventListener('beforeprint', () => { held = R.getAnimations({subtree: true}).filter(a => a.effect.target.closest('[data-anim]')).map(a => [a, a.currentTime]); held.forEach(([a]) => { a.currentTime = 0; }); });
  addEventListener('afterprint', () => { held.forEach(([a, t]) => { a.currentTime = t; }); held = []; });
  let vtOk = !!document.startViewTransition, running = null;
  const animate = () => vtOk && !still();
  const vt = cb => {
    let ran = false;
    const t = document.startViewTransition(() => { ran = true; return cb(); });
    const wd = setTimeout(() => { if (!ran) { vtOk = false; t.skipTransition(); } }, 400);
    const clr = () => clearTimeout(wd); t.updateCallbackDone.then(clr, clr);
    t.ready.catch(() => {});
    running = t; R.setAttribute('data-vt', ''); const end = () => { if (running === t) { running = null; R.removeAttribute('data-vt'); } }; t.finished.then(end, end);
    return t;
  };
  // A press that lands while a transition is running is replayed on what is under the pointer once the page can take it.
  let replay = false, px = 0, py = 0, mx = -1, my = -1, fading = () => null;
  document.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, {capture: true, passive: true});
  const onSw = (x, y) => { const r = sw.getBoundingClientRect(); return x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 4 && y <= r.bottom + 4; };
  document.addEventListener('pointerdown', e => {
    replay = !!running; px = e.clientX; py = e.clientY;
    if (running && !(fading() && onSw(px, py))) { e.preventDefault(); running.skipTransition(); }
  }, true);
  const control = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest('[data-face],[data-x],[data-themesw]'); };
  document.addEventListener('click', e => {
    if (!replay || e.target !== document.documentElement) return;
    replay = false;
    if (fading() && onSw(px, py)) { if (onSw(e.clientX, e.clientY)) { sw.focus({preventScroll: true}); sw.click(); } return; }
    const c = control(e.clientX, e.clientY);
    if (c && c === control(px, py) && R.contains(c) && !c.closest('[inert]')) { c.focus({preventScroll: true}); c.click(); }
  });

  // ---- the layout: which cards share a row, where the theme switch rests, the slice of its drawing a folded card shows ----
  let sbw = 0;
  const bar = () => { const v = window.visualViewport, d = Math.max(0, Math.min(30, innerWidth - document.documentElement.clientWidth));
    if (d !== sbw && (!v || Math.abs(v.scale - 1) < .01)) document.documentElement.style.setProperty('--sbw', (sbw = d) + 'px'); };
  bar(); addEventListener('resize', bar);
  const item = k => R.querySelector('[data-item][data-k="' + k + '"]');
  const shelfOf = sh => SHELF[sh];
  const spread = sh => getComputedStyle(shelfOf(sh)).display === 'flex';
  const sig = (sh, rows) => (spread(sh) ? 'spread:' : 'drawer:') + SHELVES[sh].map(k => rows[k]).join();
  const layout = sh => sig(sh, rowsOf(sh));
  const lay = {};
  const foot = R.querySelector(':scope > footer'), floor = document.querySelector('[data-floor]');
  const lift = () => {
    const rise = parseFloat((getComputedStyle(foot).translate || '').split(' ')[1]) || 0;
    const gap = Math.max(0, Math.round((R.getBoundingClientRect().bottom - foot.getBoundingClientRect().bottom + rise) * 100) / 100) + 'px';
    sw.style.setProperty('--sw-lift', gap);
    if (floor) { const f = floor.getBoundingClientRect(), t = [...foot.children].map(e => e.getBoundingClientRect()), l = Math.min(...t.map(r => r.left)), w = Math.max(...t.map(r => r.right)) - l;
      floor.style.setProperty('--ft-x', Math.round(l + w / 2 - f.left) + 'px'); floor.style.setProperty('--ft-w', Math.round(w / 2) + 'px'); floor.style.setProperty('--ft-u', gap); }
  };
  const sides = (sh, rows) => SHELVES[sh].forEach((k, i, ks) => {
    const last = rows[ks[i + 1]] !== rows[k], first = rows[ks[i - 1]] !== rows[k], side = last && !first ? 'l' : 'r';
    if (item(k).dataset.side !== side) item(k).dataset.side = side;
  });
  const CUT = '150 20 60 200';
  const slice = (li, k) => {
    const sp = li.querySelector('[data-spine]');
    const pic = li.querySelector('[data-faceinner] > :is(svg,img)');
    if (!pic || sp.querySelector('[data-slice]')) return;
    const c = pic.cloneNode(true);
    c.querySelectorAll('defs, [data-veil]').forEach(e => e.remove());
    c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    c.querySelectorAll('[style*="visibility"]').forEach(e => { e.style.visibility = ''; });
    c.removeAttribute('data-bleed'); c.style.opacity = '';
    if (c.matches('svg')) { c.setAttribute('viewBox', pic.dataset.cut || CUT); c.setAttribute('preserveAspectRatio', 'xMidYMax slice'); }
    c.setAttribute('data-slice', '');
    sp.append(c);
  };

  // ---- drawing the state: open, folded to a spine, or at rest ----
  let unlight = () => {};
  const render = sh => {
    unlight();
    const sp = spread(sh), rows = rowsOf(sh), o = cur[sh], was = lay[sh];
    lay[sh] = sig(sh, rows);
    if (sp) sides(sh, rows);
    SHELVES[sh].forEach(k => {
      const li = item(k);
      li.dataset.state = o === 'none' ? 'rest' : o === k ? 'open' : sp && rows[k] === rows[o] ? 'spine' : 'rest';
      if (li.dataset.state === 'spine') slice(li, k);
      li.querySelector('[data-face]').setAttribute('aria-expanded', String(cur[sh] === k));
      const pg = li.querySelector('[data-page]');
      pg.style.gridRow = '';
      pg.inert = cur[sh] !== k;
    });
    if (cur[sh] !== 'none' && !sp) drawer(cur[sh]).style.gridRow = String(rowOf(sh, cur[sh]) + 2);
    if (R.dataset.intro !== 'done' && !sp) {
      const rise = el => el.getAnimations().find(a => /-rise$/.test(a.animationName || ''));
      const join = (b, a) => { if (a && b) { if (a.startTime !== null) b.startTime = a.startTime; else b.currentTime = a.currentTime; } };
      SHELVES[sh].forEach(k => {
        const h = item(k).querySelector(':scope > [data-h]');
        if (was && was.startsWith('spread:')) join(rise(h), rise(item(k)));
        if (cur[sh] === k) join(rise(drawer(k)), rise(h));
      });
    }
    tight(); aim();
    lift();
  };
  const tight = () => Object.keys(SHELVES).forEach(sh => SHELVES[sh].forEach(k => {
    const li = item(k), pg = drawer(k), sp = li.querySelector('[data-spine]');
    if (pg.hasAttribute('data-tight')) pg.removeAttribute('data-tight');
    if (cur[sh] === k && spread(sh) && pg.scrollHeight > pg.clientHeight + 1) pg.setAttribute('data-tight', '');
    if (shelfOf(sh).dataset.shelf !== 'papers' || li.dataset.state !== 'spine') return;
    if (sp.hasAttribute('data-short')) sp.removeAttribute('data-short');
    if (sp.querySelector('em').getBoundingClientRect().bottom > li.getBoundingClientRect().top + li.clientTop + li.clientHeight)
      sp.setAttribute('data-short', '');
  }));
  const fit = k => {
    const li = item(k), f = li.querySelector('[data-h]').getBoundingClientRect(), p = li.querySelector('[data-page]').getBoundingClientRect();
    if (spread(li.closest('[data-shelf]').dataset.sh) && f.top >= 0 && Math.max(f.bottom, p.bottom) <= innerHeight) return 0;
    const pad = 16, padB = room(li);
    if (p.top - f.top + pad >= innerHeight - padB) { const t = (innerHeight - padB) * .4; return p.top >= 0 && p.top <= t ? 0 : Math.round(p.top - t); }
    let dy = 0;
    if (p.bottom > innerHeight - padB) dy = Math.min(p.bottom - (innerHeight - padB), f.top - pad);
    if (f.top - dy < pad) dy = f.top - pad;
    return Math.round(dy);
  };
  const room = li => {
    const col = li.closest('[data-shelf]').getBoundingClientRect(), s = sw.getBoundingClientRect();
    return s.height && s.left < col.right && s.right > col.left ? Math.max(16, innerHeight - s.top + 8) : 16;
  };
  const reveal = (k, instant) => {
    const li = item(k), f = li.querySelector('[data-h]').getBoundingClientRect(), pad = 16;
    if (f.top >= 0 && f.bottom <= innerHeight) return;
    const dy = f.top < 0 ? f.top - pad : Math.min(f.bottom - (innerHeight - room(li)), f.top - pad);
    scrollBy({top: Math.round(dy), behavior: instant ? 'instant' : 'smooth'});
  };
  const drawer = k => item(k).querySelector('[data-page]');
  const aim = () => Object.keys(SHELVES).forEach(sh => { const k = cur[sh]; if (k === 'none') return;
    const pg = drawer(k), h = item(k).querySelector('[data-h]');
    if (spread(sh)) pg.style.removeProperty('--at'); else pg.style.setProperty('--at', Math.round((h.offsetLeft + h.offsetWidth / 2 - pg.offsetLeft - pg.clientLeft) * 2) / 2 + 'px'); });
  const colsOf = sh => getComputedStyle(shelfOf(sh)).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
  const rowsOf = sh => {
    if (spread(sh)) {
      const tops = [], rows = {};
      SHELVES[sh].forEach(k => { const t = item(k).offsetTop; let r = tops.findIndex(y => Math.abs(y - t) < 2); if (r < 0) r = tops.push(t) - 1; rows[k] = r; });
      return rows;
    }
    const cols = colsOf(sh), rows = {}; let r = 0, c = 0;
    SHELVES[sh].forEach(k => {
      const cs = getComputedStyle(item(k).querySelector('[data-h]')), m = /span (\d+)/.exec(cs.gridColumnStart + ' ' + cs.gridColumnEnd);
      const n = Math.min(cols, m ? +m[1] : 1);
      if (c + n > cols) { r++; c = 0; }
      rows[k] = r; c += n;
    });
    return rows;
  };
  const rowOf = (sh, k) => rowsOf(sh)[k];
  const seed = (sh, k, on) => {
    const li = item(k), pg = drawer(k);
    if (!on) { delete li.dataset.seed; pg.style.removeProperty('--seed-top'); pg.style.removeProperty('--seed-w'); return; }
    const shelf = shelfOf(sh), cs = getComputedStyle(shelf), gap = parseFloat(cs.rowGap) || 0, rows = rowsOf(sh);
    let bottom = 0;
    SHELVES[sh].filter(kk => rows[kk] === rows[k]).forEach(kk => { const h = item(kk).querySelector('[data-h]'); bottom = Math.max(bottom, h.offsetTop + h.offsetHeight); });
    const tracks = cs.gridTemplateColumns.split(' ').filter(Boolean).map(parseFloat);
    const w = innerWidth < 700 ? shelf.clientWidth : tracks.reduce((a, b) => a + b, 0) + gap * (tracks.length - 1);
    pg.style.setProperty('--seed-top', (bottom + gap) + 'px'); pg.style.setProperty('--seed-w', w + 'px'); li.dataset.seed = '';
  };
  const seq = each(0);
  const cleanup = sh => SHELVES[sh].forEach(kk => { seed(sh, kk, false); drawer(kk).style.viewTransitionName = ''; delete drawer(kk).dataset.grow; });
  const scrollTo_ = (k, instant) => { if (k === 'none') return; const dy = fit(k); if (dy) scrollBy({top: dy, behavior: instant ? 'instant' : 'smooth'}); };
  const opened = each(0); let clock = 0;
  const slug = k => k;

  // ---- every card has a link of its own: #its-data-k ----
  const LINKS = {};
  Object.entries(SHELVES).forEach(([sh, keys]) => keys.forEach(k => { LINKS[k] = LINKS[slug(k)] = [sh, k]; }));
  const linked = (h = location.hash) => { try { return LINKS[decodeURIComponent(h.slice(1)).toLowerCase()] || null; } catch (e) { return null; } };
  const kept = each('none');
  const mark = (sh, prev, k) => {
    kept[sh] = k;
    try {
      const st = {...history.state, cards: {...kept}};
      if (k !== 'none') history.replaceState(st, '', '#' + slug(k));
      else {
        const l = linked(), o = Object.keys(SHELVES).find(s => s !== sh && cur[s] !== 'none');
        history.replaceState(st, '', l && l[1] === prev ? (o ? '#' + slug(cur[o]) : location.pathname + location.search) : location.href);
      }
    } catch (e) {}
  };
  const pin = el => {
    const r = el && el.getBoundingClientRect();
    if (!r || r.bottom <= 0 || r.top >= innerHeight) return () => {};
    return () => { const dy = Math.round(el.getBoundingClientRect().top - r.top); if (dy) scrollBy({top: dy, behavior: 'instant'}); };
  };
  const set = (sh, k, show, keep) => {
    const prev = cur[sh], tok = ++seq[sh], stay = pin(keep);
    if (k !== 'none') opened[sh] = ++clock;
    mark(sh, prev, k);
    cleanup(sh);
    if (spread(sh) || !animate()) {
      cur[sh] = k; render(sh); stay(); scrollTo_(k, still()); if (show && prev !== 'none') reveal(prev, still()); return;
    }
    const same = prev !== 'none' && k !== 'none' && rowOf(sh, prev) === rowOf(sh, k);
    const nOld = same ? 'nb-d-' + sh : 'nb-dk-' + prev, nNew = same ? 'nb-d-' + sh : 'nb-dk-' + k;
    if (prev !== 'none') drawer(prev).style.viewTransitionName = nOld;
    if (k !== 'none' && !same) { seed(sh, k, true); drawer(k).style.viewTransitionName = nNew; }
    const t = vt(() => {
      if (k !== 'none') seed(sh, k, false);
      cur[sh] = k; render(sh);
      if (prev !== 'none' && prev !== k) {
        if (same) drawer(prev).style.viewTransitionName = '';
        else { seed(sh, prev, true); drawer(prev).style.viewTransitionName = nOld; }
      }
      if (k !== 'none') { drawer(k).style.viewTransitionName = nNew; drawer(k).dataset.grow = ''; }
      stay();
      scrollTo_(k, true);
      if (show && prev !== 'none') reveal(prev, true);
    });
    const clean = () => { if (seq[sh] === tok) cleanup(sh); };
    t.finished.then(clean, clean);
  };
  const back = k => { if (k !== 'none') setTimeout(() => { const b = R.querySelector('#nb-f-' + k); if (b) b.focus({preventScroll: true}); }, 40); };
  const start = k => {
    const a = document.activeElement, f = R.querySelector('#nb-f-' + k);
    if ((!a || a === document.body) && f) { f.focus({preventScroll: true}); f.blur(); }
  };
  const seen = k => [item(k).querySelector('[data-h]'), drawer(k)].some(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
  const first = linked();
  if (first) {
    const [sh, k] = first;
    const nav = performance.getEntriesByType ? (performance.getEntriesByType('navigation')[0] || {}).type : '';
    const restored = nav === 'reload' || nav === 'back_forward';
    if (restored) {
      try {
        const cards = (history.state && history.state.cards) || {};
        Object.keys(SHELVES).forEach(s => { if (s !== sh && SHELVES[s].includes(cards[s])) { cur[s] = cards[s]; opened[s] = ++clock; } });
      } catch (e) {}
    }
    cur[sh] = k; opened[sh] = ++clock; Object.assign(kept, cur);
    if (location.hash !== '#' + slug(k)) mark(sh, 'none', k);
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    if (!restored) fonts.then(() => requestAnimationFrame(() => { scrollTo_(k, true); start(k); }));
    else {
      const loaded = new Promise(r => { if (document.readyState === 'complete') r(); else addEventListener('load', r, {once: true}); });
      Promise.all([fonts, loaded]).then(() => requestAnimationFrame(() => { if (seen(k)) start(k); }));
    }
  }
  addEventListener('hashchange', e => {
    const l = linked(), o = e.oldURL ? linked(new URL(e.oldURL).hash) : null;
    const opens = l && cur[l[0]] !== l[1], shuts = o && cur[o[0]] === o[1] && (!l || l[0] !== o[0]);
    const a = document.activeElement, held = [shuts && o[1], opens && cur[l[0]]].find(k => k && k !== 'none' && drawer(k).contains(a));
    if (held && opens) a.blur();
    if (shuts) set(o[0], 'none', !!held && !opens);
    if (held && !opens) back(held);
    if (opens) { set(l[0], l[1]); start(l[1]); }
  });
  Object.entries(SHELVES).forEach(([sh, keys]) => {
    keys.forEach(k => {
      item(k).querySelector('[data-face]').addEventListener('click', () => set(sh, cur[sh] === k ? 'none' : k));
      item(k).querySelector('[data-x]').addEventListener('click', e => { const was = cur[sh]; set(sh, 'none', e.isTrusted && !e.detail); back(was); });
    });
    render(sh);
  });
  // Escape closes the open card, and the keyboard comes back to it.
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    const a = document.activeElement, s = a && a.closest ? a.closest('[data-shelf]') : null;
    const open = Object.keys(SHELVES).filter(sh => cur[sh] !== 'none').sort((x, y) => opened[y] - opened[x]);
    const sh = s && open.includes(s.dataset.sh) ? s.dataset.sh : open[0];
    if (!sh) return;
    const was = cur[sh], ret = (s && s.dataset.sh === sh) || !a || a === document.body || a === document.documentElement;
    set(sh, 'none', ret, ret ? null : a);
    if (ret) back(was);
  });

  // ---- light and dark: the page fades while an eclipse plays inside the switch ----
  const H = document.documentElement, OS = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => { const t = R.dataset.theme; return t === 'dark' || (t !== 'light' && OS.matches); };
  const syncSw = () => { const d = isDark(); sw.setAttribute('aria-pressed', String(d)); sw.title = d ? 'Switch to light mode' : 'Switch to dark mode'; };
  const TC = [...document.querySelectorAll('meta[name="theme-color"][media]')];
  TC.forEach(m => { if (!m.hasAttribute('data-c')) m.setAttribute('data-c', m.content); });
  const tint = () => { const t = isDark() ? 'dark' : 'light', own = TC.find(m => m.getAttribute('media').includes(t)); if (own) TC.forEach(m => { m.content = own.getAttribute('data-c'); }); };
  const applyTheme = next => {
    if ((next === 'dark') === OS.matches) { H.removeAttribute('data-theme'); R.dataset.theme = 'system'; try { localStorage.removeItem('theme'); } catch (e) {} }
    else { H.dataset.theme = next; R.dataset.theme = next; try { localStorage.setItem('theme', next); } catch (e) {} }
    tint(); syncSw();
  };
  const flip = () => applyTheme(isDark() ? 'light' : 'dark');
  const eclipse = (() => {
    const SUN = sw.querySelector('[data-sun]'), MOON = sw.querySelector('[data-moon]');
    if (!SUN || !MOON || !window.Path2D || !window.DOMMatrix) return null;
    const [sDisc, sRays] = SUN.querySelectorAll('path'), [mBody, mStar] = MOON.querySelectorAll('path');
    if (!sDisc || !sRays || !mBody || !mStar) return null;
    const P2 = el => new Path2D(el.getAttribute('d'));
    const G = {disc: P2(sDisc), rays: P2(sRays), moon: P2(mBody), star: P2(mStar)};
    const cv = document.createElement('canvas'), mc = cv.getContext('2d');
    if (!mc) return null;
    let ctx = mc;
    const OFF = [0, 1].map(() => { const c = document.createElement('canvas'); return {c, x: c.getContext('2d')}; });
    cv.setAttribute('data-ecl', ''); cv.setAttribute('aria-hidden', 'true'); sw.appendChild(cv);
    const FC = matchMedia('(forced-colors: active)');
    const S0 = [12.084, 12.047, 4.822], S1 = [11.775, 11.847, 8.266], RM = 7.572;
    const BITE = [15.542, 8.307], DE = Math.hypot(BITE[0] - S1[0], BITE[1] - S1[1]), U = [(BITE[0] - S1[0]) / DE, (BITE[1] - S1[1]) / DE];
    const PI = Math.PI, TAU = 2 * PI, cl = x => x < 0 ? 0 : x > 1 ? 1 : x, lerp = (a, b, k) => a + (b - a) * k;
    const ss = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
    const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * k * (k * (k * 6 - 15) + 10); };
    const mono = (K, m0, m1) => {
      const n = K.length, h = [], s = [], m = [];
      for (let i = 0; i < n - 1; i++) { h.push(K[i + 1][0] - K[i][0]); s.push((K[i + 1][1] - K[i][1]) / h[i]); }
      for (let i = 1; i < n - 1; i++) {
        const a = s[i - 1], b = s[i], w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
        m[i] = a * b <= 0 ? 0 : (w1 + w2) / (w1 / a + w2 / b);
      }
      m[0] = m0 == null ? s[0] : m0; m[n - 1] = m1 == null ? s[n - 2] : m1;
      return t => {
        if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1];
        let i = 0; while (t > K[i + 1][0]) i++;
        const u = (t - K[i][0]) / h[i], u2 = u * u, u3 = u2 * u;
        return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h[i] * m[i] + (-2 * u3 + 3 * u2) * K[i + 1][1] + (u3 - u2) * h[i] * m[i + 1];
      };
    };
    const stops = P => x => { if (x <= 0) return P[0]; if (x >= 1) return P[P.length - 1]; const u = x * (P.length - 1), i = Math.floor(u); return lerp(P[i], P[i + 1], u - i); };
    const FADE = {dark: stops([0,0,0.035,0.103,0.189,0.283,0.376,0.466,0.55,0.628,0.701,0.766,0.816,0.832,0.843,0.854,0.867,0.88,0.894,0.907,0.921,0.934,0.947,0.958,0.969,0.977,0.985,0.991,0.995,0.998,0.999,1,1]), light: stops([0,0.003,0.008,0.016,0.027,0.04,0.054,0.07,0.086,0.102,0.118,0.133,0.147,0.164,0.193,0.236,0.285,0.335,0.385,0.436,0.488,0.541,0.595,0.649,0.703,0.756,0.808,0.857,0.902,0.942,0.974,0.993,0.999,1])};
    const lens = (r, d) => {
      if (d >= r + RM) return 0; if (d <= Math.abs(RM - r)) return PI * Math.min(r, RM) ** 2;
      const a = r * r * Math.acos((d * d + r * r - RM * RM) / (2 * d * r)) + RM * RM * Math.acos((d * d + RM * RM - r * r) / (2 * d * RM));
      return a - 0.5 * Math.sqrt((-d + r + RM) * (d + r - RM) * (d - r + RM) * (d + r + RM));
    };
    const vis = (r, d) => 1 - lens(r, Math.abs(d)) / (PI * r * r);
    const dD = mono([[0, -13.5], [0.06, -12.4], [0.70, -1.6], [1.1, 1.6], [2.0, DE]], null, 0);
    const ECL = t => {
      const r = S0[2] + (6 - S0[2]) * sm(0, 0.7, t) + (S1[2] - 6) * sm(1.08, 1.95, t), d = dD(t), k = sm(0, 1.9, t);
      return {x: lerp(S0[0], S1[0], k), y: lerp(S0[1], S1[1], k), r, d,
        rays: d < 0 ? vis(r, d) ** 1.5 : 0, rk: 1 - 0.15 * ss(0, 0.7, t), gold: 0.9 * ss(0.1, 0.6, t) * (1 - ss(1.45, 1.95, t)), glow: 0,
        star: ss(1.15, 1.75, t), iS: 1 - ss(0, 0.1, t), iM: ss(1.62, 2.0, t), hS: 1 - ss(0.1, 0.6, t), hM: ss(1.45, 1.95, t)};
    };
    const wD = mono([[0, 0], [0.5, 0.7], [0.78, 1.1], [1.3, 2.0]], null, null), wL = mono([[0, 0], [0.24, 0.9], [0.44, 1.3], [1.1, 2.0]], null, null);
    const RUN = {
      dark: {T: 1.3, at: t => { const S = ECL(wD(t)); S.bs = 1; return S; }},
      light: {T: 1.1, at: t => { const S = ECL(2 - wL(t)); S.bs = -1; S.glow = 0.6 * ss(0.56, 0.82, t) * (1 - ss(0.84, 1.08, t)); return S; }}
    };
    const derive = S => {
      const b = S.bs || 1, v = vis(S.r, S.d), gap = b * S.d - (RM - S.r);
      return {v, co: 1 - ss(0, 0.4, v), bead: b * S.d > 0 ? ss(-0.75, 0.3, gap) * (1 - ss(0.35, 3.2, gap)) : 0};
    };
    const one = document.createElement('canvas'); one.width = one.height = 1;
    const pc = one.getContext('2d', {willReadFrequently: true}), SEEN = new Map();
    const rgb = c => {
      let o = SEEN.get(c); if (o) return o;
      ctx.fillStyle = '#000'; ctx.fillStyle = c; const v = ctx.fillStyle;
      if (v[0] === '#') o = [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)).concat(1);
      else if (/^rgba?\(/.test(v)) { const m = v.match(/[\d.]+/g) || [0, 0, 0, 1]; o = [+m[0], +m[1], +m[2], m[3] == null ? 1 : +m[3]]; }
      else if (pc) { pc.clearRect(0, 0, 1, 1); pc.fillStyle = v; pc.fillRect(0, 0, 1, 1); const d = pc.getImageData(0, 0, 1, 1).data, al = d[3] / 255; o = al ? [d[0], d[1], d[2], al] : [0, 0, 0, 0]; }
      else o = [0, 0, 0, 1];
      if (SEEN.size > 64) SEEN.clear();
      SEEN.set(c, o); return o;
    };
    const mixa = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), css = (c, k = 1) => `rgba(${c.slice(0, 3).map(Math.round).join(',')},${(c[3] * k).toFixed(3)})`;
    const HOV = matchMedia('(hover: hover)'), lit = () => sw.hasAttribute('data-lit') || sw.matches(':focus-visible') || (HOV.matches && sw.matches(':hover'));
    const pal = () => {
      const cs = getComputedStyle(sw), v = n => cs.getPropertyValue(n).trim();
      return {color: rgb(cs.color), muted: rgb(v('--muted') || cs.color), accent: rgb(v('--accent') || cs.color), gold: rgb(v('--sw-wash') || '#E8CD8A'), card: mixa(rgb(v('--card') || '#888'), rgb(v('--bg') || '#888'), 0.5)};
    };
    const mat = el => {
      const cs = getComputedStyle(el); if (!cs.transform || cs.transform === 'none') return [1, 0, 0, 1, 0, 0];
      const o = cs.transformOrigin.split(' ').map(parseFloat), m = new DOMMatrix().translate(o[0], o[1]).multiply(new DOMMatrix(cs.transform)).translate(-o[0], -o[1]);
      return [m.a, m.b, m.c, m.d, m.e, m.f];
    };
    const fil = el => { const f = getComputedStyle(el).fill; return f && f !== 'none' && !/^url/.test(f) ? rgb(f) : null; };
    const EL = [sDisc, sRays, mBody, mStar], EDGE = [232, 205, 138, 1];
    let F = null, F1 = null, fT = 0;
    const follow = (A, tg, k) => {
      ['i0', 'i1', 'g0', 'g1', 'c0', 'c1'].forEach(n => { A[n] = mixa(A[n], tg[n], k); }); A.m = A.m.map((m, i) => mixa(m, tg.m[i], k));
      tg.fc.forEach((c, i) => { if (tg.fa[i] > 0.01) A.fc[i] = A.fa[i] > 0.01 ? mixa(A.fc[i], c, k) : c; A.fa[i] = lerp(A.fa[i], tg.fa[i], k); });
    };
    const look = now => {
      const L = pal(), fill = EL.map(fil);
      const tg = {i0: lit() ? base.accent : base.muted, i1: L.color, g0: base.gold, g1: L.gold, c0: base.card, c1: L.card, m: EL.map(mat), fc: fill.map(c => c || [0, 0, 0, 0]), fa: fill.map(c => c ? 1 : 0)};
      if (!F) { const cp = () => ({...tg, fc: tg.fc.slice(), fa: tg.fa.slice()}); F = cp(); F1 = cp(); fT = now; return [F, tg]; }
      const k = 1 - Math.exp(-Math.max(0, now - fT) / 60); fT = now;
      follow(F1, tg, k); follow(F, F1, k);
      return [F, tg];
    };
    const ex = (F, tg, w, f, dir) => {
      const c = ss(0.3, 0.95, w), mm = (a, b) => mixa(a, b, c);
      const i0 = mm(F.i0, tg.i0), i1 = mm(F.i1, tg.i1), gk = ss(0.4, 0.6, f);
      const lean = dir === 'light' ? ss(0.05, 0.3, f) * (1 - ss(0.42, 0.56, f)) : ss(0.44, 0.58, f) * (1 - ss(0.7, 0.95, f));
      const g = mixa(mm(F.g0, tg.g0), mm(F.g1, tg.g1), f), ink = mixa(i0, i1, gk), edge = mixa(ink, EDGE, 0.75 * lean);
      const Y = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2], disc = mixa(F.c0, F.c1, f);
      return {ink, edge, rim: 1 - ss(30, 70, Math.abs(Y(edge) - Y(disc))), gold: g, m: F.m.map((m, i) => mm(m, tg.m[i])),
        fc: F.fc.map((x, i) => tg.fa[i] > 0.01 ? (F.fa[i] > 0.01 ? mm(x, tg.fc[i]) : tg.fc[i]) : x), fa: F.fa.map((a, i) => lerp(a, tg.fa[i], c))};
    };
    const withM = (m, fn) => { ctx.save(); ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]); fn(); ctx.restore(); };
    const crescent = (sx, sy, r, mx, my) => {
      const p = new Path2D(), dx = mx - sx, dy = my - sy, d = Math.hypot(dx, dy);
      if (d >= r + RM) { p.arc(sx, sy, r, 0, TAU); return p; }
      if (d <= RM - r) return null;
      const f = Math.atan2(dy, dx), al = Math.acos((d * d + r * r - RM * RM) / (2 * d * r)), be = Math.acos((d * d + RM * RM - r * r) / (2 * d * RM));
      p.arc(sx, sy, r, f + al, f + TAU - al, false); p.arc(mx, my, RM, f + PI + be, f + PI - be, true); p.closePath();
      return p;
    };
    const STREAM = Array.from({length: 14}, (_, i) => [i * TAU / 14 + 0.35 * Math.sin(i * 2.3), 0.45 + 0.5 * Math.abs(Math.sin(i * 1.7 + 0.4)), Math.sin(i * 3.1) * 0.18]);
    let box = null, dpr = 1, run = null, raf = 0, base = null;
    const measure = () => {
      dpr = Math.min(3, devicePixelRatio || 1);
      const c = cv.getBoundingClientRect(), iw = parseFloat(getComputedStyle(SUN).width) || 22;
      const w = Math.round(c.width * dpr), h = Math.round(c.height * dpr);
      [cv, OFF[0].c, OFF[1].c].forEach(e => { if (e.width !== w || e.height !== h) { e.width = w; e.height = h; } });
      box = {w: c.width, h: c.height, x: (c.width - iw) / 2, y: (c.height - iw) / 2, k: iw / 24, rc: c.width / 2 / (iw / 24)};
    };
    const icon = (which, L) => {
      const [i, p0, p1] = which === 'sun' ? [0, G.disc, G.rays] : [2, G.moon, G.star];
      ctx.strokeStyle = css(L.ink);
      withM(L.m[i], () => { if (L.fa[i] > 0.002) { ctx.fillStyle = css(L.fc[i], L.fa[i]); ctx.fill(p0); } ctx.stroke(p0); });
      withM(L.m[i + 1], () => ctx.stroke(p1));
    };
    const on = c => {
      ctx = c; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, box.w, box.h);
      ctx.translate(box.x, box.y); ctx.scale(box.k, box.k);
      ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    };
    const draw = (S, f, now, dir) => {
      const w = Math.max(S.iS, S.iM), which = S.iS >= S.iM ? 'sun' : 'moon', [F0, tg] = look(now), L = ex(F0, tg, w, f, dir);
      if (w >= 0.998) { on(mc); icon(which, L); return; }
      if (w <= 0.002) { on(mc); scene(S, L); return; }
      on(OFF[0].x); icon(which, L); on(OFF[1].x); scene(S, L);
      ctx = mc; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.globalAlpha = w; ctx.drawImage(OFF[0].c, 0, 0);
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - w; ctx.drawImage(OFF[1].c, 0, 0);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    };
    const scene = (S, L) => {
      const ink = css(L.edge), goldA = a => css(L.gold, a), a = 1;
      const rim = fn => { if (L.rim < 0.01) return; ctx.save(); ctx.globalAlpha *= 0.9 * L.rim; ctx.strokeStyle = css(EDGE); ctx.lineWidth = 2.6; fn(); ctx.restore(); };
      const th = Math.atan2(L.m[2][1], L.m[2][0]), ct = Math.cos(th), st = Math.sin(th);
      const rot = (x, y) => [12 + (x - 12) * ct - (y - 12) * st, 12 + (x - 12) * st + (y - 12) * ct];
      const [sx, sy] = rot(S.x, S.y), ux = U[0] * ct - U[1] * st, uy = U[0] * st + U[1] * ct;
      const mx = sx + S.d * ux, my = sy + S.d * uy, r = S.r, {co, bead} = derive(S);
      ctx.globalAlpha = a;
      if (co > 0.002) {
        const g = ctx.createRadialGradient(mx, my, RM, mx, my, box.rc - 1), ring = new Path2D();
        [[0, 0.24], [0.2, 0.17], [0.45, 0.08], [0.72, 0.02], [1, 0]].forEach(([o, k]) => g.addColorStop(o, goldA(k * co)));
        ring.arc(12, 12, box.rc, 0, TAU); ring.moveTo(mx + RM, my); ring.arc(mx, my, RM, 0, TAU, true);
        ctx.fillStyle = g; ctx.fill(ring);
      }
      if (S.glow > 0.002) {
        const g = ctx.createRadialGradient(sx, sy, r * 0.6, sx, sy, r * 2.4);
        g.addColorStop(0, goldA(0.55 * S.glow)); g.addColorStop(1, goldA(0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, r * 2.4, 0, TAU); ctx.fill();
      }
      if (co > 0.002) {
        const g = ctx.createRadialGradient(mx, my, RM, mx, my, RM * 2.1);
        g.addColorStop(0, goldA(0.85 * co)); g.addColorStop(0.22, goldA(0.36 * co)); g.addColorStop(1, goldA(0));
        const ring = new Path2D(); ring.arc(mx, my, RM * 2.1, 0, TAU); ring.moveTo(mx + RM, my); ring.arc(mx, my, RM, 0, TAU, true);
        ctx.fillStyle = g; ctx.fill(ring);
        const drift = performance.now() / 1000 * 0.05;
        ctx.strokeStyle = goldA(0.6 * co); ctx.lineWidth = 0.55;
        ctx.beginPath();
        STREAM.forEach(([an, len, bend]) => {
          const A = an + drift, L = RM * (1.04 + len * (0.25 + 0.75 * co)), ca = Math.cos(A), sa = Math.sin(A), b = bend * L * 0.4;
          ctx.moveTo(mx + ca * RM * 1.04, my + sa * RM * 1.04);
          ctx.quadraticCurveTo(mx + ca * (RM + L) / 2 - sa * b, my + sa * (RM + L) / 2 + ca * b, mx + ca * L, my + sa * L);
        });
        ctx.stroke();
        ctx.strokeStyle = goldA(0.9 * co); ctx.lineWidth = 0.6; ctx.beginPath(); ctx.arc(mx, my, RM + 0.3, 0, TAU); ctx.stroke();
        ctx.lineWidth = 1.5;
      }
      const cr = crescent(sx, sy, r, mx, my);
      if (cr) {
        const wash = Math.max(S.gold, S.hS * L.fa[0], S.hM * L.fa[2]);
        if (wash > 0.002) { ctx.fillStyle = goldA(wash); ctx.fill(cr); }
        rim(() => ctx.stroke(cr)); ctx.strokeStyle = ink; ctx.stroke(cr);
      }
      if (S.rays > 0.002) {
        ctx.globalAlpha = a * S.rays; ctx.strokeStyle = ink;
        withM(L.m[1], () => { ctx.translate(12, 12); ctx.scale(S.rk, S.rk); ctx.translate(-12, -12); ctx.stroke(G.rays); });
        ctx.globalAlpha = a;
      }
      if (bead > 0.002) {
        const b = S.bs || 1, bx = sx - b * r * ux, by = sy - b * r * uy, g = ctx.createRadialGradient(bx, by, 0, bx, by, 4.2 * bead);
        g.addColorStop(0, `rgba(255,251,240,${0.95 * bead})`); g.addColorStop(0.35, goldA(0.6 * bead)); g.addColorStop(1, goldA(0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 4.2 * bead, 0, TAU); ctx.fill();
        ctx.fillStyle = `rgba(255,251,240,${bead})`;
        const L = 2.2 + 6.5 * bead, w = 0.45, rs = [[ux, uy], [-uy, ux]];
        ctx.beginPath();
        rs.forEach(([px, py], i) => {
          const l = i ? L * 0.7 : L;
          ctx.moveTo(bx - px * l, by - py * l); ctx.lineTo(bx - py * w, by + px * w); ctx.lineTo(bx + px * l, by + py * l); ctx.lineTo(bx + py * w, by - px * w); ctx.closePath();
        });
        ctx.fill();
      }
      if (S.star > 0.002) {
        ctx.globalAlpha = a * S.star; ctx.strokeStyle = ink;
        const k = 1 + 0.55 * Math.sin(PI * S.star);
        withM(L.m[3], () => { ctx.translate(17.1, 5.6); ctx.scale(k, k); ctx.translate(-17.1, -5.6); ctx.stroke(G.star); });
      }
    };
    const RAMP = 0.07, TB = 0.5;
    const KEYS = ['x', 'y', 'r', 'd', 'rays', 'rk', 'gold', 'glow', 'star', 'iS', 'iM', 'hS', 'hM'];
    const UNIT = new Set(['rays', 'gold', 'glow', 'star', 'iS', 'iM', 'hS', 'hM']);
    const stateAt = (r, t) => {
      const T = RUN[r.trk], u = Math.min(T.T, Math.max(0, t)), S = T.at(u);
      if (!r.res || u >= TB) return S;
      const x = u / TB, h0 = 2 * x * x * x - 3 * x * x + 1, h1 = TB * (x * x * x - 2 * x * x + x), o = {...S};
      KEYS.forEach(k => { const [a, v] = r.res[k], y = S[k] + a * h0 + v * h1; o[k] = UNIT.has(k) ? cl(y) : y; });
      o.r = Math.max(0.5, o.r); return o;
    };
    const EPS = 1 / 240;
    const rateOf = (r, t) => { const a = stateAt(r, t - EPS), b = stateAt(r, t + EPS), o = {}; KEYS.forEach(k => { o[k] = (b[k] - a[k]) / (2 * EPS); }); return o; };
    const offSun = S => Math.abs(S.d) >= S.r + RM - 0.05;
    const residual = (p, trk) => {
      const B = RUN[trk].at(0), Bv = rateOf({trk}, EPS), res = {};
      KEYS.forEach(k => { res[k] = [p.S[k] - B[k], p.V[k] - Bv[k]]; });
      if (offSun(p.S) && offSun(B)) res.d = [0, 0];
      return res;
    };
    const anim = () => {
      if (!run.vt) return 1; if (!run.ready) return 0;
      if (!run.fa) run.fa = document.getAnimations().find(a => a.effect && a.effect.pseudoElement === '::view-transition-new(root)' && /fade-in/.test(a.animationName || '')) || 1;
      return run.fa;
    };
    const tick = now => {
      const dt = Math.max(0, Math.min(0.1, (now - run.last) / 1000)); run.last = now;
      const a = anim(); if (a === 0) return;
      if (run.rt0 != null) {
        const k = ss(0, RAMP, (now - run.rt0) / 1000); run.rate = lerp(run.r0, run.tgt, k); if (k >= 1) run.rt0 = null;
        if (run.anims) run.anims.forEach(x => { try { if (x.playState !== 'finished' && x.playState !== 'idle') x.playbackRate = run.rate; } catch (e) {} });
      }
      if (a !== 1) {
        const ps = a.playState;
        if ((ps === 'running' || ps === 'paused') && a.currentTime != null) { run.seen = true; run.tau = a.currentTime / 1000; return; }
        if (!run.seen) return;
      }
      run.tau += run.rate * dt;
    };
    const fade = () => {
      const a = anim(); if (a === 0) return 0; if (a === 1) return 1;
      const k = a.effect.getComputedTiming().progress;
      return k == null ? (a.playbackRate < 0 ? 0 : 1) : FADE[run.dir](k);
    };
    const end = () => {
      cancelAnimationFrame(raf); raf = 0; run = null; from = null;
      [SUN, MOON].forEach(el => { el.style.transition = 'none'; });
      sw.removeAttribute('data-eclipse'); void getComputedStyle(MOON).opacity;
      [SUN, MOON].forEach(el => { el.style.transition = ''; });
    };
    const over = () => run.tgt > 0 ? run.tau >= RUN[run.trk].T : run.tau <= 0 && !run.vt;
    const frame = now => {
      raf = 0; if (!run) return;
      if (still() || FC.matches) { end(); return; }
      tick(now); if (over()) { end(); return; }
      const f = fade(); draw(stateAt(run, run.tau), f, now, run.dir); raf = requestAnimationFrame(frame);
    };
    let from = null;
    return {
      ok: () => !FC.matches && !still(),
      prime: () => {
        const now = performance.now();
        sw.setAttribute('data-eclipse', '');
        if (run) {
          if (raf) cancelAnimationFrame(raf); raf = 0;
          tick(now);
          const t = run.tau, S = stateAt(run, t), v = rateOf(run, t), V = {};
          KEYS.forEach(k => { V[k] = v[k] * run.rate; });
          from = {S, V, trk: run.trk, fresh: !run.seen && run.tau <= 0 && run.tgt > 0};
          const f = fade(), kf = [ss(0.4, 0.6, f), f];
          if (F) [['i0', 'i1'], ['g0', 'g1']].forEach(([a, b], i) => [F, F1].forEach(A => { A[a] = mixa(A[a], A[b], kf[i]); A[b] = A[a].slice(); }));
          run = null; base = pal(); draw(S, 0, now, from.trk);
        } else {
          from = null; F = null; measure(); base = pal();
          draw(isDark() ? RUN.dark.at(RUN.dark.T) : RUN.light.at(RUN.light.T), 0, now, isDark() ? 'dark' : 'light');
        }
      },
      go: vt => {
        const now = performance.now(), dir = isDark() ? 'dark' : 'light', p = from; from = null;
        if (p && p.fresh && p.trk !== dir) { end(); return; }
        const r = run = {trk: dir, dir, tau: 0, rate: 1, tgt: 1, r0: 1, rt0: null, last: now, vt: !!vt, ready: !vt, seen: false, fa: null, anims: null, res: p ? residual(p, dir) : null};
        if (vt && vt.ready) vt.ready.then(() => { if (run === r) { r.ready = true; r.last = fT = performance.now(); } }, () => { r.vt = false; r.ready = true; });
        draw(stateAt(r, 0), fade(), now, dir); raf = requestAnimationFrame(frame);
      },
      turn: anims => {
        if (!run || !run.vt || !run.ready) return false;
        tick(performance.now());
        run.anims = anims; run.tgt = -run.tgt; run.r0 = run.rate; run.rt0 = performance.now();
        if (!raf) raf = requestAnimationFrame(frame);
        return true;
      },
      settle: () => { if (run) run.vt = false; },
      stop: () => { if (run || sw.hasAttribute('data-eclipse')) end(); }
    };
  })();
  let themeVT = 0, themeT = null, undo = false;
  const HOVER = matchMedia('(hover: hover)');
  const fadeAnims = () => document.getAnimations().filter(a => { const ps = a.effect && a.effect.pseudoElement || ''; return ps.startsWith('::view-transition-old(') || ps.startsWith('::view-transition-new('); });
  fading = () => { if (!themeT || themeT !== running) return null; const A = fadeAnims().filter(a => a.playState !== 'finished' && a.playState !== 'idle'); return A.length ? A : null; };
  sw.addEventListener('click', () => {
    const ecl = eclipse && eclipse.ok();
    if (!ecl && eclipse) eclipse.stop();
    if (!animate()) { if (ecl) eclipse.prime(); flip(); if (ecl) eclipse.go(false); return; }
    const A = fading();
    if (A) {
      const mine = themeVT; undo = !undo;
      if (!(ecl && eclipse.turn(A))) { A.forEach(a => { try { a.reverse(); } catch (e) {} }); if (eclipse) eclipse.stop(); }
      const back = () => { if (undo && mine === themeVT) { undo = false; flip(); if (eclipse) eclipse.settle(); } };
      if (undo) Promise.all(A.map(a => a.finished.catch(() => {}))).then(back);
      return;
    }
    const toDark = !isDark();
    H.classList.add('nb-vt-theme'); H.classList.toggle('nb-vt-ecl-dark', !!ecl && toDark); H.classList.toggle('nb-vt-ecl-light', !!ecl && !toDark);
    const mine = ++themeVT, done = () => {
      if (mine !== themeVT) return;
      if (undo) { undo = false; flip(); if (eclipse) eclipse.settle(); }
      themeT = null; H.classList.remove('nb-vt-theme', 'nb-vt-ecl-dark', 'nb-vt-ecl-light');
      if (HOVER.matches && onSw(mx, my)) setTimeout(() => { if (mine === themeVT) sw.removeAttribute('data-lit'); }, 250);
      else sw.removeAttribute('data-lit');
    };
    undo = false; themeT = null;
    if (HOVER.matches && sw.matches(':hover')) sw.setAttribute('data-lit', '');
    if (ecl) eclipse.prime();
    const t = vt(() => { flip(); if (ecl) eclipse.go(t); });
    t.ready.then(() => { if (mine === themeVT) themeT = t; }, () => {});
    t.finished.then(done, done);
  });
  OS.addEventListener('change', () => { tint(); syncSw(); }); tint(); syncSw();
  RM.addEventListener('change', () => {
    R.dataset.motion = RM.matches ? 'off' : 'on';
    if (!RM.matches) R.querySelectorAll('[data-draw]').forEach(el => el.getAnimations().forEach(a => { try { a.finish(); } catch (e) {} }));
  });
  Promise.all(document.getAnimations().filter(a => /^nb-(rise|rule)$/.test(a.animationName || '')).map(a => a.finished.catch(() => {})))
    .then(() => { R.dataset.intro = 'done'; });

  // ---- the paper's grain, painted once on one still layer ----
  const grain = () => {
    const tiles = ['tex-mottle.webp', 'tex-tooth.webp'].map(n => new URL(n, HERE).href).map(src => { const i = new Image(); i.crossOrigin = 'anonymous'; i.src = src; return i.decode ? i.decode().catch(() => {}) : Promise.resolve(); });
    Promise.all(tiles).then(() => {
      H.classList.add('nb-grain-in'); H.classList.remove('nb-grain-wait');
      const g = document.querySelector('[data-paper] > div'), faded = () => H.classList.remove('nb-grain-in');
      if (!g || RM.matches) faded();
      else { g.addEventListener('animationend', faded, {once: true}); g.addEventListener('animationcancel', faded, {once: true}); }
    });
  };
  if (document.readyState === 'complete') grain(); else addEventListener('load', grain, {once: true});
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver(es => es.forEach(e => { const li = e.target.closest('[data-item]'); if (e.isIntersecting) delete li.dataset.idle; else li.dataset.idle = ''; }), {rootMargin: '64px 0px'});
    R.querySelectorAll('[data-item] > [data-h]').forEach(h => io.observe(h));
  }
  const fx = v => Math.round(v * 100) / 100;

  // ---- a paper's drawing takes its colours and moves while it is touched; the research cards' play all the time ----
  const TOUCH = (() => {
    const UP = 380, MIX = 650, BACK = 260, STAY = 60;
    const C = [...R.querySelectorAll('[data-item]')].map(li => ({li, face: li.querySelector('[data-faceinner]'), own: !!li.closest('[data-shelf="research"]'), seen: !window.IntersectionObserver, on: false, up: false, A: null, s: 0, copy: null, mix: 0, raf: 0, last: 0}));
    C.forEach(c => c.face.querySelectorAll('[data-anim]').forEach(el => { el.dataset.st = ''; }));
    R.dataset.touch = '';
    const over = (svg, o) => {
      const f = svg.closest('[data-face]'), a = svg.getBoundingClientRect(), b = f.getBoundingClientRect(), k = b.width / f.offsetWidth || 1;
      const v = [(a.left - b.left) / k - f.clientLeft, (a.top - b.top) / k - f.clientTop, a.width / k, a.height / k];
      ['left', 'top', 'width', 'height'].forEach((q, i) => { const x = fx(v[i]) + 'px'; if (o.style[q] !== x) o.style[q] = x; });
    };
    const rate = (c, v) => { c.s = v; c.A.forEach(a => { a.playbackRate = v; }); };
    const wake = c => {
      c.A = c.face.getAnimations({subtree: true}).filter(a => a.effect.target.dataset.st !== undefined);
      c.up = true; rate(c, 0); c.A.forEach(a => { a.effect.target.dataset.st = 'on'; });
    };
    const still1 = c => {
      const svg = c.face.querySelector(':scope > :is(svg,img)'), o = svg.cloneNode(true);
      o.querySelectorAll('defs').forEach(e => e.remove()); o.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
      o.querySelectorAll('[data-st]').forEach(e => { e.dataset.st = ''; }); o.querySelectorAll('[style*="visibility"]').forEach(e => { e.style.visibility = ''; });
      o.setAttribute('data-ov', '');
      o.style.cssText += ';position: absolute; margin: 0; max-width: none; max-height: none; pointer-events: none; mix-blend-mode: plus-lighter';
      c.old = [...c.face.children].filter(e => e.matches('svg,img')); c.face.style.isolation = 'isolate'; svg.after(o); c.copy = o; c.mix = 0; over(svg, o);
    };
    const blend = (c, m) => { c.mix = m; const u = m * m * (3 - 2 * m); c.copy.style.opacity = fx(u); c.old.forEach(e => { e.style.opacity = fx(1 - u); }); };
    const clear = c => { if (!c.copy) return; c.copy.remove(); c.copy = null; c.old.forEach(e => { e.style.opacity = ''; }); c.face.style.isolation = ''; };
    const rest = c => { if (c.up) c.A.forEach(a => { a.playbackRate = 0; a.currentTime = 0; a.effect.target.dataset.st = ''; });
      c.up = false; c.A = null; c.s = 0; if (c.done) c.done(); clear(c); };
    const step = (c, now) => {
      const dt = c.last ? Math.min(50, now - c.last) : 16; c.last = now; c.raf = 0;
      if (!document.documentElement.classList.contains('nb-vt-theme')) {
        if (c.on && !c.up) wake(c);
        const to = c.on ? 1 : 0;
        if (c.s !== to) rate(c, Math.abs(to - c.s) <= dt / UP ? to : c.s + Math.sign(to - c.s) * dt / UP);
        if (!c.on && !c.copy) still1(c);
        if (c.copy) { over(c.old[0], c.copy); blend(c, Math.min(1, Math.max(0, c.mix + (c.on ? -dt / BACK : dt / MIX)))); }
        if (c.on) { if (c.copy && !c.mix) clear(c); if (c.s === 1 && !c.copy) { c.last = 0; return; } }
        else if (c.mix === 1) { rest(c); c.last = 0; return; }
      }
      c.raf = requestAnimationFrame(n => step(c, n));
    };
    const run = c => { if (!c.raf) { c.last = 0; c.raf = requestAnimationFrame(n => step(c, n)); } };
    const drop = c => { c.on = false; cancelAnimationFrame(c.raf); c.raf = 0; if (c.up) rest(c); if (c.turn) c.turn(); };
    let hot = null, finger = null, key = null, wait = 0;
    const settle = () => {
      if (R.dataset.intro !== 'done' || R.hasAttribute('data-vt')) return;
      C.forEach(c => {
        const st = c.li.dataset.state, live = c === hot || c === finger || c === key || st === 'open', on = (live || c.own) && !!c.seen && st !== 'spine' && !still();
        if (live !== ('live' in c.li.dataset)) { if (live) c.li.dataset.live = ''; else delete c.li.dataset.live; }
        if (on === c.on) return;
        c.on = on;
        if (!c.seen || still()) { drop(c); return; }
        if (on || c.up) run(c);
        if (c.turn) c.turn();
      });
    };
    const soon = ms => { clearTimeout(wait); wait = setTimeout(settle, ms); };
    const at = el => C.find(c => c.li === (el.closest && el.closest('[data-item]')));
    if (window.IntersectionObserver) {
      const io = new IntersectionObserver(es => { es.forEach(e => { const c = at(e.target); c.seen = e.isIntersecting; if (!c.seen) { if (c === finger) finger = null; drop(c); } }); soon(0); });
      C.forEach(c => io.observe(c.li.querySelector(':scope > [data-h]')));
    }
    C.forEach(c => {
      c.li.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hot = c; soon(STAY); } });
      c.li.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch' && hot === c) { hot = null; soon(STAY); } });
      c.li.addEventListener('focusin', e => { key = e.target.matches(':focus-visible') ? c : null; soon(0); });
      c.li.addEventListener('focusout', () => { if (key === c) { key = null; soon(0); } });
    });
    document.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { finger = at(e.target) || null; soon(0); } }, {passive: true});
    const mo = new MutationObserver(() => soon(0));
    C.forEach(c => mo.observe(c.li, {attributes: true, attributeFilter: ['data-state']}));
    mo.observe(R, {attributes: true, attributeFilter: ['data-vt', 'data-intro', 'data-motion']});
    const of = li => C.find(c => c.li === li);
    return {on: li => of(li).on, follow: (li, turn, done) => { Object.assign(of(li), {turn, done}); }};
  })();

  // ---- the page art: a plant and a paper plane that follow the scroll, and a book that slides up now and then ----
  const PLANT = R.querySelector('[data-plant]'), PLANE = document.querySelector('[data-plane]');
  if ((PLANT || PLANE) && window.ResizeObserver) {
    const SV = 'http://www.w3.org/2000/svg', TAU = 2 * Math.PI;
    const add = (p, t, a) => { const e = p.appendChild(document.createElementNS(SV, t)); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const put = (e, k, v) => { if (e['nb' + k] !== v) { e['nb' + k] = v; e.setAttribute(k, v); } };
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = u => (u = clamp(u), u * u * (3 - 2 * u));
    const f1 = v => Math.round(v * 10) / 10, f2 = v => Math.round(v * 1000) / 1000;
    const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
    const pen = rn => ({w: [0, 1, 2].map(k => [1 + rn() * 3 + 2 * k, rn() * TAU]), p: [.8 + rn() * 1.2, rn() * TAU]});
    const brush = (P, h, w, amp = .4, taper = .18, thin = 1) => {
      const n = P.length;
      let A = '', B = '';
      for (let i = 0; i < n; i++) {
        const s = i / (n - 1), a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m, o = amp * h.w.reduce((t, [q, ph], k) => t + Math.sin(TAU * q * s + ph) / (k + 1), 0);
        const hw = w * (1 + (thin - 1) * s) * .5 * (.65 + .35 * (.5 + .5 * Math.sin(TAU * h.p[0] * s + h.p[1]))) * (.15 + .85 * Math.pow(Math.min(1, Math.min(s, 1 - s) / taper), .6));
        const x = P[i][0] + nx * o, y = P[i][1] + ny * o;
        A += (i ? 'L' : 'M') + f1(x + nx * hw) + ' ' + f1(y + ny * hw); B = 'L' + f1(x - nx * hw) + ' ' + f1(y - ny * hw) + B;
      }
      return A + B + 'Z';
    };
    const curve = (K, n) => {
      const Q = [], at = i => K[clamp(i, 0, K.length - 1)];
      for (let i = 0; i < K.length - 1; i++) for (let j = 0; j < 20; j++) {
        const u = j / 20, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
        Q.push([0, 1].map(q => b[q] + .5 * u * (c[q] - a[q] + u * (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q] + u * (3 * (b[q] - c[q]) + d[q] - a[q])))));
      }
      Q.push(K[K.length - 1]);
      const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
      const P = []; let j = 0;
      for (let i = 0; i < n; i++) { const s = L[L.length - 1] * i / (n - 1); while (j < L.length - 2 && L[j + 1] < s) j++; const u = (s - L[j]) / (L[j + 1] - L[j] || 1); P.push([Q[j][0] + (Q[j + 1][0] - Q[j][0]) * u, Q[j][1] + (Q[j + 1][1] - Q[j][1]) * u]); }
      P.len = L[L.length - 1];
      return P;
    };
    const ink = (g, o, d) => add(g, 'path', {class: 'mi', opacity: o, d}), wash = (g, c, P) => add(g, 'path', {class: c, d: 'M' + P.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z'});
    const plant = {lay: () => { plant.on = false; }, paint: () => {}};
    if (PLANT) {
      let stem, line, leaves, flower, S, N = 60;
      const hs = pen(seeded(7));
      plant.lay = () => {
        const W = PLANT.clientWidth, H = PLANT.clientHeight, rn = seeded(41);
        plant.on = W > 80 && H > 190; PLANT.replaceChildren();
        if (!plant.on) return;
        const k = clamp(W / 190, .72, 1.08), cx = W * .47, ph = 46 * k, pw = 27 * k, top = H - 3 - ph, tall = Math.min(top - 26 * k, 400);
        S = curve([[cx, top + 3], [cx - 5 * k, top - tall * .2], [cx + 9 * k, top - tall * .44], [cx - 8 * k, top - tall * .7], [cx + 3 * k, top - tall]], N);
        line = add(PLANT, 'g', {}); stem = ink(line, .62, '');
        leaves = [.12, .18, .3, .41, .52, .62, .71, .79].map((s, i) => {
          const g = add(PLANT, 'g', {}), L = [25, 29, 60, 66, 64, 56, 46, 34][i] * k, b = L * (i < 2 ? .3 : .24), side = i % 2 ? 1 : -1, c = -L * .1 * side;
          const up = curve([[0, 0], [L * .25, -b * .82], [L * .58, -b + c * .5], [L, c * 1.4]], 18), low = curve([[0, 0], [L * .3, b * .7], [L * .66, b * .62 + c * .5], [L, c * 1.4]], 18), mid = curve([[1, 0], [L * .5, c * .2], [L * .86, c]], 12);
          wash(g, 'mg', up.concat(low.slice().reverse())); ink(g, .58, brush(up, pen(rn), 1.25, .25, .12) + brush(low, pen(rn), 1.25, .25, .12)); ink(g, .34, brush(mid, pen(rn), .9, .2));
          return {g, s, side, i};
        });
        const fg = add(PLANT, 'g', {});
        flower = {g: fg, petals: [0, 1, 2, 3, 4, 5].map(i => {
          const g = add(fg, 'g', {}), L = 17 * k, b = 6.6 * k, P = curve([[0, -2 * k], [-b * .85, -L * .45], [-b * .7, -L * .86], [0, -L], [b * .7, -L * .86], [b * .85, -L * .45], [0, -2 * k]], 26);
          wash(g, 'mp', P); ink(g, .55, brush(P, pen(rn), 1.15, .25, .1)); return g;
        }), eye: add(fg, 'g', {})};
        const E = curve([...Array(9)].map((_, i) => [4.6 * k * Math.cos(i * TAU / 8), 4.6 * k * Math.sin(i * TAU / 8)]), 20);
        wash(flower.eye, 'my', E); ink(flower.eye, .55, brush(E, pen(rn), 1.1, .2, .1));
        const pot = add(PLANT, 'g', {}), y1 = H - 3, rim = 9 * k, q = pw * .74;
        wash(pot, 'mt', [[cx - pw, top], [cx + pw, top], [cx + pw, top + rim], [cx + pw * .9, top + rim], [cx + q, y1], [cx - q, y1], [cx - pw * .9, top + rim], [cx - pw, top + rim]]);
        ink(pot, .62, brush(curve([[cx - pw - 1, top], [cx, top - .6], [cx + pw + 1.4, top + .2]], 16), pen(rn), 1.4, .3, .08) + brush(curve([[cx - pw, top], [cx - pw - .4, top + rim], [cx, top + rim + .6], [cx + pw + .3, top + rim], [cx + pw, top]], 30), pen(rn), 1.25, .25, .06)
          + brush(curve([[cx - pw * .9, top + rim + 1], [cx - pw * .82, (top + y1) / 2 + 3], [cx - q, y1]], 14), pen(rn), 1.35, .3, .1) + brush(curve([[cx + pw * .9, top + rim + 1], [cx + pw * .83, (top + y1) / 2 + 3], [cx + q, y1]], 14), pen(rn), 1.35, .3, .1));
        ink(pot, .5, brush(curve([[cx - pw * 1.5, y1 + .4], [cx, y1], [cx + pw * 1.7, y1 + .5]], 20), pen(rn), 1.2, .3, .1));
        ink(pot, .24, brush(curve([[cx + pw * .5, top + rim + 6], [cx + pw * .46, y1 - 8]], 8), pen(rn), .9, .4) + brush(curve([[cx + pw * .66, top + rim + 8], [cx + pw * .62, y1 - 14]], 8), pen(rn), .8, .4));
      };
      plant.paint = q => {
        if (!plant.on) return;
        const g = .17 + .83 * q, m = Math.max(3, Math.round(g * N)), P = S.slice(0, m), u = g * (N - 1), i0 = Math.min(N - 2, Math.floor(u)), tip = [0, 1].map(j => S[i0][j] + (S[i0 + 1][j] - S[i0][j]) * (u - i0));
        P[m - 1] = tip;
        put(stem, 'd', brush(P, hs, 3.4, .35, .06, .45));
        const dir = i => Math.atan2(S[Math.min(N - 1, i + 1)][1] - S[Math.max(0, i - 1)][1], S[Math.min(N - 1, i + 1)][0] - S[Math.max(0, i - 1)][0]) * 360 / TAU;
        leaves.forEach(({g: e, s, side, i}) => {
          const o = ease((g - s) / .24), at = Math.round(s * (N - 1)), a = dir(at) + side * (16 + (i < 2 ? 46 : 40) * o);
          put(e, 'transform', `translate(${f1(S[at][0])} ${f1(S[at][1])}) rotate(${f1(a)}) scale(${f2(.04 + .96 * o)})`); put(e, 'opacity', o ? 1 : 0);
        });
        const o = ease((g - .84) / .16), bud = ease((g - .72) / .14);
        put(flower.g, 'transform', `translate(${f1(tip[0])} ${f1(tip[1])}) rotate(${f1(dir(i0) + 90)}) scale(${f2(.3 + .7 * bud)})`); put(flower.g, 'opacity', f2(bud));
        flower.petals.forEach((e, i) => put(e, 'transform', `rotate(${f1((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 60 * o)}) scale(${f2(.62 + .38 * o)} ${f2(.8 + .2 * o)})`));
        put(flower.eye, 'opacity', f2(ease((o - .35) / .4)));
      };
    }
    const plane = {lay: () => {}, paint: () => {}};
    if (PLANE) {
      let P, dashes, body, on = false;
      const WAY = [[58, 6], [104, 40], [146, 96], [122, 152], [64, 186], [30, 236], [58, 288], [108, 278], [116, 232], [80, 214], [50, 250], [70, 322], [130, 378], [148, 440], [112, 490], [62, 480], [58, 432], [98, 422], [122, 468], [98, 548], [44, 606]];
      plane.lay = () => {
        PLANE.replaceChildren(); on = false;
        const p = PLANE.parentElement.getBoundingClientRect(), now = R.querySelector('[data-shelf]'), foot = R.querySelector(':scope > footer');
        if (!now) return;
        const n = now.getBoundingClientRect(), x0 = n.right - p.left + 22, x1 = Math.min(PLANE.parentElement.clientWidth - 62, x0 + 176), y0 = n.top - p.top + 10, y1 = foot.getBoundingClientRect().top - p.top - 8, w = x1 - x0;
        on = innerWidth >= 1180 && w > 52 && y1 - y0 > 300;
        PLANE.style.display = on ? 'block' : 'none';
        if (!on) return;
        const kx = w / 176, ky = (y1 - y0) / 616, rn = seeded(17), K = WAY.map(([x, y]) => [x0 + x * kx, y0 + y * ky]);
        P = curve(K, 420);
        const step = P.len / 419, n1 = Math.round(P.len / 17.5);
        dashes = [...Array(n1)].map((_, i) => { const s = (i + .3) / n1, a = Math.floor(s * 419), b = Math.min(419, a + Math.max(3, Math.round(9 / step))); return {s: b / 419, e: ink(PLANE, 0, brush(P.slice(a, b + 1), pen(rn), 1.7, .25, .25))}; });
        body = add(PLANE, 'g', {});
        const g = add(body, 'g', {transform: `scale(${f2(clamp(.72 + .28 * kx, .8, 1))})`});
        wash(g, 'mw', [[19, 0], [-13, -12.5], [-7, -2.4], [-10, 0], [-7, 2.4], [-13, 12.5]]); add(g, 'path', {class: 'mi', opacity: .13, d: 'M19 0L-7 2.4L-13 12.5Z'});
        ink(g, .66, brush(curve([[19.6, .2], [4, -6], [-13.4, -12.8]], 14), pen(rn), 1.35, .2, .1) + brush(curve([[19.6, -.2], [4, 6], [-13.4, 12.8]], 14), pen(rn), 1.35, .2, .1) + brush([[-13, -12.4], [-10, -7.4], [-7, -2.2]], pen(rn), 1.25, .1) + brush([[-13, 12.4], [-10, 7.4], [-7, 2.2]], pen(rn), 1.25, .1));
        ink(g, .5, brush(curve([[18, -.3], [4, -1.4], [-7.4, -2.6]], 12), pen(rn), 1.05, .15) + brush(curve([[18, .3], [4, 1.4], [-7.4, 2.6]], 12), pen(rn), 1.05, .15) + brush([[-7, -2.4], [-10.4, 0], [-7, 2.4]], pen(rn), 1, .1));
      };
      plane.paint = q => {
        if (!on) return;
        const s = .045 + .945 * q, u = s * 419, i = Math.min(418, Math.floor(u)), a = P[Math.max(0, i - 5)], b = P[Math.min(419, i + 6)], t = u - i;
        put(body, 'transform', `translate(${f1(P[i][0] + (P[i + 1][0] - P[i][0]) * t)} ${f1(P[i][1] + (P[i + 1][1] - P[i][1]) * t)}) rotate(${f1(Math.atan2(b[1] - a[1], b[0] - a[0]) * 360 / TAU)})`);
        dashes.forEach(d => put(d.e, 'opacity', f2(.46 * clamp((s - d.s - .012) / .02))));
      };
    }
    let sy = scrollY, v = 0, raf = 0, last = 0, span = 0;
    const paint = () => { const q = still() ? .86 : clamp(sy / Math.max(span, 500) + .86 * Math.max(0, 1 - span / 500)); plant.paint(q); plane.paint(q); };
    const spring = now => {
      const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60, W0 = 14; last = now;
      v += (W0 * W0 * (scrollY - sy) - 2 * W0 * v) * dt; sy += v * dt;
      if (Math.abs(scrollY - sy) < .3 && Math.abs(v) < 2) { sy = scrollY; v = 0; }
      paint();
      raf = sy === scrollY && !v ? 0 : requestAnimationFrame(spring);
      if (!raf) last = 0;
    };
    const kick = () => { if (!raf && !still()) raf = requestAnimationFrame(spring); };
    addEventListener('scroll', kick, {passive: true});
    let pend = 0;
    const relayArt = () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; span = Math.max(0, document.documentElement.scrollHeight - innerHeight); plant.lay(); plane.lay(); paint(); kick(); }); };
    new ResizeObserver(relayArt).observe(R); addEventListener('resize', relayArt); RM.addEventListener('change', relayArt);
  }
  const BOOKS = floor ? [...floor.querySelectorAll('[data-book]')] : [];
  if (BOOKS.length) {
    let seen = !window.IntersectionObserver;
    if (!seen) new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; }).observe(floor);
    const pick = () => {
      setTimeout(pick, 4200 + Math.random() * 5200);
      if (!seen || still() || document.hidden || R.dataset.intro !== 'done' || R.hasAttribute('data-vt') || R.hasAttribute('data-resizing')) return;
      const f = floor.getBoundingClientRect(), words = Math.max(...[...foot.children].map(e => e.getBoundingClientRect().right)) + 60;
      const free = BOOKS.filter(b => { const r = b.getBoundingClientRect(); return r.left > words && r.right < f.right - 80; }), b = free[Math.floor(Math.random() * free.length)];
      if (b) b.animate([{transform: 'none'}, {transform: 'translateY(-11px)', offset: .34}, {transform: 'translateY(-11px)', offset: .62}, {transform: 'none'}], {duration: 3200, easing: 'cubic-bezier(.45,.05,.35,1)'});
    };
    setTimeout(pick, 2600);
  }

  // ---- words that light a part of their drawing: <span data-lk="ring"> and <g data-part="ring"> ----
  const lkOf = e => e.target.closest && e.target.closest('[data-lk]');
  let lit = null;
  {
    const mark = (li, k) => li.querySelectorAll('[data-faceinner] [data-part]').forEach(p => p.toggleAttribute('data-lit', p.dataset.part.split(' ').includes(k)));
    unlight = () => {
      if (!lit) return;
      const {el, li} = lit; lit = null;
      delete li.dataset.spot; delete el.dataset.on; el.setAttribute('aria-pressed', 'false');
    };
    const light = (el, pin) => {
      if (lit && lit.el === el) { lit.pin = lit.pin || pin; return; }
      const li = el.closest('[data-item]'), k = el.dataset.lk;
      const was = pin || !lit || lit.li !== li ? null : lit.pin ? lit.el : lit.was;
      if (lit) { delete lit.el.dataset.on; lit.el.setAttribute('aria-pressed', 'false'); if (lit.li !== li) delete lit.li.dataset.spot; }
      lit = {el, li, pin, was}; mark(li, k); li.dataset.spot = k; el.dataset.on = ''; el.setAttribute('aria-pressed', 'true');
    };
    const show = el => {
      const li = el.closest('[data-item]'), f = li.querySelector('[data-faceinner] > :is(svg,img)').getBoundingClientRect();
      if (f.bottom > f.height * .5) return;
      const dy = Math.round(Math.max(f.top - 16, el.getBoundingClientRect().bottom + room(li) - innerHeight));
      if (dy < 0) scrollBy({top: dy, behavior: still() ? 'instant' : 'smooth'});
    };
    let wait = 0;
    const soon = (f, ms) => { clearTimeout(wait); wait = setTimeout(f, ms); };
    R.querySelectorAll('[data-lk]').forEach(el => {
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-pressed', 'false'); el.setAttribute('aria-describedby', 'nb-lk');
      el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') soon(() => light(el), 90); });
      el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') soon(() => { if (lit && lit.was) light(lit.was, true); else if (lit && !lit.pin) unlight(); }, 140); });
      el.addEventListener('focus', () => { if (el.matches(':focus-visible')) light(el); });
      el.addEventListener('blur', () => { if (lit && lit.was === el) lit.was = null; if (lit && lit.el === el) unlight(); });
      el.addEventListener('click', () => { clearTimeout(wait); if (lit && lit.el === el && lit.pin) unlight(); else { light(el, true); show(el); } });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
    });
    let dx = 0, dy = 0;
    document.addEventListener('pointerdown', e => { dx = e.clientX; dy = e.clientY; });
    document.addEventListener('pointerup', e => { if (lit && lit.pin && !lkOf(e) && Math.hypot(e.clientX - dx, e.clientY - dy) < 10) unlight(); });
  }

  // ---- while the window changes its width, everything glides and nothing plays ----
  const SNAP = '[data-item],[data-page],[data-spine],[data-faceinner],[data-chev],[data-corner]';
  let snap = 0, width = innerWidth;
  const relay = () => {
    if (!snap) { R.querySelectorAll(SNAP).forEach(el => { el.style.transition = 'none'; }); R.setAttribute('data-resizing', ''); }
    clearTimeout(snap); snap = setTimeout(() => { snap = 0; R.querySelectorAll(SNAP).forEach(el => { el.style.transition = ''; }); R.removeAttribute('data-resizing'); }, 150);
    Object.keys(SHELVES).forEach(sh => { if (layout(sh) !== lay[sh]) render(sh); });
  };
  addEventListener('resize', () => { if (innerWidth === width) return; width = innerWidth; relay(); });
  if (window.ResizeObserver) {
    let w = R.clientWidth;
    new ResizeObserver(() => {
      if (R.clientWidth === w) return;
      w = R.clientWidth;
      requestAnimationFrame(() => { bar(); if (Object.keys(SHELVES).some(sh => layout(sh) !== lay[sh])) relay(); });
    }).observe(R);
  }
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { lift(); tight(); aim(); }); [R, ...R.querySelectorAll(':scope > header, :scope > main > *, :scope > footer'), ...(floor ? [floor] : [])].forEach(el => ro.observe(el)); }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', tight);
})();
