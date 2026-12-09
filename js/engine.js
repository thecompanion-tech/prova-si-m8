/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Engine
   Hash router · Home (Trilha de Estudo) · Split-Stage Lesson Player ·
   Quiz de Fechamento · Modo Revisão (Manuscript / Study Sheet) ·
   bilingual glossary popovers · keyboard engine · progress store.

   Routes:  #/home   #/lesson/<id>   #/lesson/<id>/quiz   #/lesson/<id>/revisao

   Stage renderer contract (M8.STAGES[id]):
     function render(container, ctx) → cleanup() | handle | undefined
       ctx = { beat, state, lesson, index, direction, mode: 'study'|'static',
               checkAnswer, api }
       api = {
         renderMath(el)             KaTeX auto-render on an element
         mountFormulaUI(el, cfg)    Variant-E Formula UI (auto-destroyed with the stage;
                                    ←/→ are delegated to it automatically)
         setStageCaption(html)      dynamic caption under the stage
         setStageHint(html)         dynamic key hint in the stage header
         syncNarrative(key|null)    lights .sync[data-sync=key] in the current beat
         notifyInteractionComplete()
         reducedMotion              boolean
       }
     Optional handle (object return): {
       cleanup(),                   tear down listeners / timers
       update(ctx) → bool           same stage id on the next beat: morph in place
                                    (return false to force a fresh render)
       onKey(e) → bool              stage-first keyboard (return true = consumed)
       onCheck(answer)              inline check answered in the narrative
       sync(key|null)               narrative hover on .sync[data-sync]
     }
     Beat layout (v2):
       beat.layout = 'split' (default) | 'spotlight'
         spotlight → .studio.is-spotlight: the right stage folds away and the narrative
         becomes a centered editorial column. On first reveal the beat arrives as a
         paced word wave (Enter snaps it to 100%). If the beat also has `stage`, the
         renderer mounts in a centered .spotlight-visual slot under the prose
         (optional stage.spotHeight: px | 'auto'); it is destroyed when the beat is left
         and replaced by a static still, so the column never jumps.
       Keyword ink inside bodyHtml (split or spotlight):
         <span class="kw" data-fx="underline|mark|circle|pop">…</span>
     Optional static props on the renderer function:
       figureHeight: number | 'auto'   height of the figure in Modo Revisão
       noFigure: true                  skip the figure in Modo Revisão
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';
  const M8 = window.M8;

  /* ════════════ utilities ════════════ */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad2 = (n) => String(n).padStart(2, '0');
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const hasK = () => typeof window.katex !== 'undefined';
  const svgI = (d, cls, extra) => `<svg class="${cls || 'ic'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${d}</svg>`;
  const IC = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    up: '<path d="M18 15l-6-6-6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    chevL: '<path d="M15 6l-6 6 6 6"/>',
    chevR: '<path d="M9 6l6 6-6 6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M19 19v2H6"/><path d="M8 7h7M8 11h5"/>',
    quiz: '<path d="M9 11l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="3"/>',
    study: '<path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    replay: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    dot: '<circle cx="12" cy="12" r="3"/>',
  };
  const AXIS_IC = {
    comp: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    mat: '<path d="M18 5H7l6 7-6 7h11"/>',
    neg: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    ux: '<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
    lid: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    arena: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  };
  const KIND_LABEL = { narrative: 'Narrativa', analogy: 'Analogia', diagram: 'Diagrama + prosa', formula: 'Fórmula anatomizada', interactive: 'Laboratório', trap: 'Armadilha da prova', check: 'Check rápido' };

  /* math: $...$ / $$...$$ inside HTML strings (R$ safe: opener cannot follow a letter/digit) */
  const decodeEnt = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const MATH_RE = /\$\$([\s\S]+?)\$\$|(?<![\\A-Za-z0-9$])\$(?![\s$])([^$\n]+?)(?<![\s\\])\$(?![A-Za-z0-9])/g;
  function mathHTML(s) {
    if (s == null) return '';
    s = String(s);
    if (!hasK() || s.indexOf('$') < 0) return s;
    return s.replace(MATH_RE, (m, disp, inl) => {
      const tex = decodeEnt(disp != null ? disp : inl);
      try { return katex.renderToString(tex, { displayMode: disp != null, throwOnError: false, strict: 'ignore' }); } catch (e) { return m; }
    });
  }
  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
          ignoredClasses: ['nomath', 'katex'], throwOnError: false, strict: 'ignore',
        });
      } catch (e) { /* noop */ }
    }
  }
  const textOf = (html) => { const d = document.createElement('div'); d.innerHTML = html || ''; d.querySelectorAll('table, .katex-mathml').forEach((x) => x.remove()); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };

  /* ════════════ store (localStorage m8-companion-v1) ════════════ */
  const STORE_KEY = 'm8-companion-v1';
  let store = { theme: null, lessons: {}, last: null };
  try { const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); if (raw && typeof raw === 'object') store = Object.assign(store, raw); } catch (e) { /* private mode */ }
  if (!store.lessons || typeof store.lessons !== 'object') store.lessons = {};
  let saveT = 0;
  function save(now) {
    clearTimeout(saveT);
    const w = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* noop */ } };
    if (now) w(); else saveT = setTimeout(w, 120);
  }
  const LS = (id) => (store.lessons[id] = store.lessons[id] || { cur: 0, max: 0, checks: {}, visited: false, quiz: { answers: {}, idx: 0, done: false } });
  function lessonStatus(id) {
    const ce = catEntry(id);
    if (ce && ce.cinemaUrl) return cinemaStatus(ce);
    const L = M8.LESSONS[id];
    if (!L) return { kind: 'soon', frac: 0 };
    const s = store.lessons[id];
    const n = (L.beats || []).length || 1;
    if (s && s.quiz && s.quiz.done) return { kind: 'done', frac: 1, score: s.quiz.score, total: s.quiz.total };
    if (s && s.visited) return { kind: 'progress', frac: Math.min(0.9, ((s.max || 0) + 1) / n * 0.85), beat: (s.cur || 0) + 1, max: (s.max || 0) + 1, n, studied: (s.max || 0) >= n - 1 };
    return { kind: 'new', frac: 0, n };
  }

  /* ════════════ catalog helpers ════════════ */
  const CAT = M8.CATALOG || { exam: {}, axes: [] };
  const allCatLessons = () => CAT.axes.reduce((a, ax) => a.concat(ax.lessons.map((l) => Object.assign({ axis: ax.id }, l))), []);
  const axisOf = (id) => CAT.axes.find((a) => a.id === id) || { id, label: id, lessons: [] };
  /* Cinema v3 lessons live in their own page (catalog cinemaUrl, relative) */
  function catEntry(id) { return allCatLessons().find((l) => l.id === id) || null; }
  function cinemaUrlOf(id) { const c = catEntry(id); return c && c.cinemaUrl ? c.cinemaUrl : null; }
  const isReady = (id) => !!(M8.LESSONS[id] || cinemaUrlOf(id));
  const lessonHref = (id) => cinemaUrlOf(id) || `#/lesson/${id}`;
  function cinemaStatus(c) {
    const key = c.cinemaStore || ('m8-' + String(c.cinemaUrl).replace(/^.*\//, '').replace(/\.html?$/i, ''));
    let st = null;
    try { st = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { /* private mode */ }
    if (!st || typeof st !== 'object') return { kind: 'new', frac: 0, n: 0, cinema: true };
    const n = +st.n > 0 ? +st.n : 0;
    const cur = Math.max(0, +st.cur || 0), seen = Math.max(cur, +st.seen || 0);
    const q = st.quiz && st.quiz.total ? st.quiz : null;
    if (st.done || (n && cur >= n)) return { kind: 'done', frac: 1, n, cinema: true, score: q ? q.score : undefined, total: q ? q.total : undefined };
    if (st.at || cur > 0 || seen > 0) {
      return { kind: 'progress', cinema: true, studied: false, n, beat: n ? Math.min(cur + 1, n) : cur + 1, max: seen, frac: n ? Math.min(0.95, (seen + 1) / n) : 0 };
    }
    return { kind: 'new', frac: 0, n, cinema: true };
  }
  const sceneLabel = (s) => `Cena ${pad2(s.beat)}${s.n ? ` de ${pad2(s.n)}` : ''}`;
  function lessonMeta(id) {
    const c = allCatLessons().find((l) => l.id === id) || {};
    const L = c.cinemaUrl ? {} : (M8.LESSONS[id] || {});
    return { id, axis: L.axis || c.axis, code: L.code || c.code, title: L.title || c.title, examRefs: L.examRefs || c.examRefs || [], estimatedMin: L.estimatedMin || c.estimatedMin };
  }
  function nextLessonId(id) {
    const list = allCatLessons(); const i = list.findIndex((l) => l.id === id);
    for (let k = i + 1; k < list.length; k++) if (isReady(list[k].id)) return list[k].id;
    return null;
  }

  /* ════════════ theme ════════════ */
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    store.theme = t; save();
  }
  const toggleTheme = () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  const themeBtn = () => `<button type="button" class="hbtn icon" data-act="theme" aria-label="Alternar tema claro/escuro (T)" title="Tema claro/escuro (T)"><span class="theme-ico" aria-hidden="true">${svgI(IC.sun, 'sun')}${svgI(IC.moon, 'moon')}</span></button>`;
  const helpBtn = () => `<button type="button" class="hbtn icon help-btn" data-act="help" aria-label="Atalhos de teclado (?)" title="Atalhos (?)">${svgI(IC.keyboard)}</button>`;
  const wordmark = (href) => `<a class="wordmark" href="${href || '#/home'}" aria-label="The Companion · Trilha M8"><span class="sr-only">The Companion</span><span class="the" aria-hidden="true">the</span><span class="companion" aria-hidden="true">Companion</span></a>`;

  /* ════════════ global overlays: tooltip, help, toast ════════════ */
  const app = document.getElementById('app');
  const tip = document.createElement('div');
  tip.className = 'tip'; tip.setAttribute('role', 'tooltip'); tip.id = 'm8-tip';
  tip.innerHTML = '<div class="tl"><span class="pt"></span><span class="en"></span></div><div class="df"></div>';
  document.body.appendChild(tip);
  const help = document.createElement('div');
  help.className = 'scrim'; help.setAttribute('aria-hidden', 'true');
  document.body.appendChild(help);
  let toastEl = null, toastT = 0;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600);
  }

  let currentLesson = null;
  function glossaryLookup(key) {
    if (currentLesson && currentLesson.glossary && currentLesson.glossary[key]) return currentLesson.glossary[key];
    for (const id in M8.LESSONS) { const g = M8.LESSONS[id].glossary; if (g && g[key]) return g[key]; }
    return null;
  }
  let tipFor = null, tipPinned = false;
  function showTip(t, pin) {
    const d = glossaryLookup(t.dataset.term); if (!d) return;
    $('.pt', tip).textContent = d.pt || ''; $('.en', tip).textContent = d.en || ''; $('.df', tip).textContent = d.def || d.d || '';
    if (tipFor && tipFor !== t) tipFor.classList.remove('open');
    tipFor = t; tipPinned = !!pin; t.classList.add('open');
    t.setAttribute('aria-describedby', 'm8-tip');
    tip.classList.add('on');
    const rects = t.getClientRects(); const r = rects.length ? rects[0] : t.getBoundingClientRect();
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const cx = r.left + r.width / 2;
    const left = clamp(cx - tw / 2, 10, innerWidth - tw - 10);
    let top = r.top - th - 10, below = false;
    if (top < 66) { top = r.bottom + 10; below = true; }
    tip.classList.toggle('below', below);
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
    tip.style.setProperty('--ax', clamp(cx - left, 14, tw - 14) + 'px');
  }
  function hideTip() { tip.classList.remove('on'); if (tipFor) { tipFor.classList.remove('open'); tipFor.removeAttribute('aria-describedby'); } tipFor = null; tipPinned = false; }
  const termOf = (e) => e.target && e.target.closest && e.target.closest('.term[data-term]');
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const t = termOf(e);
    if (t && !t.closest('.sheet')) { if (!tipPinned || tipFor !== t) showTip(t, false); }
    else if (!tipPinned && !(e.target.closest && e.target.closest('.tip'))) hideTip();
  });
  document.addEventListener('click', (e) => {
    const t = termOf(e);
    if (t && !t.closest('.sheet')) { e.stopPropagation(); if (tipFor === t && tipPinned) hideTip(); else showTip(t, true); return; }
    if (tipPinned && !(e.target.closest && e.target.closest('.tip'))) hideTip();
  }, true);
  document.addEventListener('focusin', (e) => { const t = termOf(e); if (t && !t.closest('.sheet')) showTip(t, false); });
  document.addEventListener('focusout', (e) => { if (termOf(e) && !tipPinned) hideTip(); });
  window.addEventListener('scroll', () => { if (tipFor) hideTip(); }, true);
  window.addEventListener('resize', () => { if (tipFor) hideTip(); });

  const HELP_ROWS = {
    home: [['Continuar de onde parou', ['↵']], ['Tema claro / escuro', ['T']], ['Atalhos', ['?']], ['Fechar', ['Esc']]],
    study: [
      ['Revelar o próximo beat', ['↵']], ['Beat anterior / próximo', ['↑', '↓']],
      ['Passos da fórmula (quando houver)', ['←', '→']], ['Responder checks', ['1', '–', '4', 'V', 'F']],
      ['Ir mais fundo', ['D']], ['Expandir o palco', ['F']], ['Expandir em checks V/F', ['⇧F']],
      ['Modo Revisão', ['R']], ['Tema claro / escuro', ['T']], ['Voltar / fechar', ['Esc']],
    ],
    quiz: [
      ['Responder', ['1', '–', '5', 'A', '–', 'E']], ['Verdadeiro / Falso', ['V', 'F']], ['Asserção-Razão: justifica?', ['1', '2']],
      ['Confirmar / próxima', ['↵']], ['Questão anterior / próxima', ['←', '→']], ['Conferir rubrica', ['⌘', '↵']],
      ['Modo Revisão', ['R']], ['Tema claro / escuro', ['T']], ['Voltar ao estudo', ['Esc']],
    ],
    rev: [['Voltar ao estudo', ['R']], ['Buscar no texto', ['⌘', 'F']], ['Imprimir', ['⌘', 'P']], ['Tema da interface', ['T']], ['Voltar', ['Esc']]],
  };
  let helpOpen = false;
  function toggleHelp(on) {
    helpOpen = on == null ? !helpOpen : on;
    if (helpOpen) {
      const rows = HELP_ROWS[(view && view.kind) || 'home'] || HELP_ROWS.home;
      help.innerHTML = `<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="helpT"><div class="dh"><h3 id="helpT">Atalhos de teclado</h3><span class="sp"></span><button type="button" class="sbtn ghost" data-act="help-x" aria-label="Fechar">${svgI(IC.x)}</button></div>
        <p class="sub">Dá para estudar a lição inteira sem tocar no mouse. Cada tecla responde no próprio botão.</p>
        <div class="keys">${rows.map(([l, ks]) => `<div><span>${l}</span><span>${ks.map((k) => (k === '–' ? '–' : `<kbd>${k}</kbd>`)).join('')}</span></div>`).join('')}</div></div>`;
    }
    help.classList.toggle('on', helpOpen); help.setAttribute('aria-hidden', String(!helpOpen));
  }
  help.addEventListener('click', (e) => { if (e.target === help || (e.target.closest && e.target.closest('[data-act="help-x"]'))) toggleHelp(false); });

  /* keycaps pulse on press */
  const KEYLAB = { Enter: '↵', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', ' ': 'Espaço', Escape: 'Esc', Backspace: '⌫' };
  function flashKey(e) {
    let lab = KEYLAB[e.key] || (e.key.length === 1 ? e.key.toUpperCase() : null);
    if (!lab) return;
    if (e.shiftKey && lab === 'F') lab = '⇧F';
    $$('kbd').forEach((k) => {
      if (k.textContent.trim() !== lab || !k.offsetParent) return;
      k.classList.remove('hit'); void k.offsetWidth; k.classList.add('hit');
      setTimeout(() => k.classList.remove('hit'), 170);
    });
  }

  /* ════════════ shared top bar for lesson views ════════════ */
  function lessonTop(L, active, counterHTML) {
    const ax = axisOf(L.axis);
    const refs = (L.examRefs || []).join(', ');
    const tab = (k, href, ic, label, key) => `<a href="${href}" ${active === k ? 'aria-current="page"' : ''}>${svgI(ic)}<span class="lbl-s">${label}</span>${key ? `<kbd>${key}</kbd>` : ''}</a>`;
    return `<header class="top">
      <span class="wm-full">${wordmark('#/home')}</span>
      <span class="vr"></span>
      <a class="back" href="#/home" title="Voltar à Trilha (Esc)">${svgI(IC.chevL)}Trilha</a>
      <div class="crumb">
        ${svgI(AXIS_IC[L.axis] || AXIS_IC.arena, 'materia')}
        <span class="eyebrow">${esc(ax.label)} <span class="m">·</span> ${esc(L.code)}${active === 'quiz' && refs ? ` <span class="m">·</span> ${esc(refs)}` : ''}</span>
        <span class="vr"></span>
        <span class="ltitle">${esc(L.title)}</span>
      </div>
      <span class="sp"></span>
      ${counterHTML || ''}
      <nav class="tabs" aria-label="Modos da lição">
        ${tab('study', `#/lesson/${L.id}`, IC.study, 'Estudar')}
        ${tab('quiz', `#/lesson/${L.id}/quiz`, IC.quiz, 'Quiz')}
        ${tab('rev', `#/lesson/${L.id}/revisao`, IC.book, 'Revisão', 'R')}
      </nav>
      ${themeBtn()}
      ${helpBtn()}
    </header>`;
  }
  function bindTop(root) {
    root.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'theme') toggleTheme();
      else if (b.dataset.act === 'help') toggleHelp(true);
    });
  }

  /* ════════════ HOME · Sala de leitura editorial ════════════ */
  function HomeView() {
    currentLesson = null;
    document.documentElement.dataset.axis = 'comp';
    document.title = 'Trilha M8 · the Companion';
    const ex = CAT.exam || {};
    const list = allCatLessons();
    const ready = list.filter((l) => isReady(l.id));
    const soon = list.filter((l) => !isReady(l.id));

    /* exam footnote (quiet) */
    let examWhen = '';
    const examDate = ex.date ? new Date(ex.date) : null;
    if (examDate && !isNaN(examDate)) {
      const now = new Date();
      const days = Math.round((new Date(examDate.getFullYear(), examDate.getMonth(), examDate.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
      examWhen = days > 1 ? `faltam ${days} dias` : days === 1 ? 'é amanhã' : days === 0 ? 'é hoje' : 'já realizada';
    }

    /* one primary resume / start target */
    const firstOpen = () => ready.find((l) => lessonStatus(l.id).kind !== 'done');
    const last = store.last && isReady(store.last) ? store.last : null;
    let resume = null;
    if (last && lessonStatus(last).kind === 'progress') resume = { id: last, mode: 'continue' };
    else if (last) { const nx = firstOpen(); resume = nx ? { id: nx.id, mode: lessonStatus(nx.id).kind === 'progress' ? 'continue' : 'next' } : { id: last, mode: 'review' }; }
    else if (ready.length) resume = { id: ready[0].id, mode: 'start' };
    let resumeHTML = '';
    let resumeHref = null;
    if (resume) {
      const m = lessonMeta(resume.id), s = lessonStatus(resume.id), ax = axisOf(m.axis);
      const studied = s.kind === 'progress' && s.studied;
      resumeHref = s.cinema ? lessonHref(resume.id)
        : resume.mode === 'review' ? `#/lesson/${resume.id}/revisao` : studied ? `#/lesson/${resume.id}/quiz` : `#/lesson/${resume.id}`;
      const eyebrow = { continue: 'Continuar de onde parou', next: 'Próxima lição', start: 'Comece por aqui', review: 'Trilha em dia · hora de revisar' }[resume.mode];
      const lead = resume.mode === 'start' ? `Começar pela Lição ${esc(m.code)}` : resume.mode === 'review' ? `Revisar a Lição ${esc(m.code)}` : esc(m.title);
      const sub = resume.mode === 'start' || resume.mode === 'review' ? esc(m.title)
        : resume.mode === 'continue' ? (s.cinema ? `${esc(ax.label)} · Lição ${esc(m.code)} · ${sceneLabel(s)}` : studied ? `${esc(ax.label)} · Lição ${esc(m.code)} · narrativa concluída, falta o quiz` : `${esc(ax.label)} · Lição ${esc(m.code)} · Beat ${s.beat} de ${s.n}`)
        : `${esc(ax.label)} · Lição ${esc(m.code)}${m.estimatedMin ? ` · ${m.estimatedMin} min de leitura` : ''}`;
      const frac = s.kind === 'done' ? 100 : s.kind !== 'progress' ? 0 : s.cinema ? Math.round(s.frac * 100) : Math.round(s.max / s.n * 100);
      resumeHTML = `<a class="resume" href="${resumeHref}" data-axis="${esc(m.axis)}">
        <span class="rs-main">
          <span class="rs-eyebrow">${eyebrow}</span>
          <span class="rs-title">${lead}</span>
          <span class="rs-sub">${sub}</span>
          ${resume.mode === 'continue' ? `<span class="rs-bar" aria-hidden="true"><i style="width:${frac}%"></i></span>` : ''}
        </span>
        <span class="rs-go">${svgI(IC.right)}<kbd>↵</kbd></span>
      </a>`;
    }

    const stHTML = (id) => {
      const s = lessonStatus(id);
      if (s.kind === 'done') return `<span class="ch-st done">${svgI(IC.check)}Concluída${s.total ? ` · quiz ${s.score}/${s.total}` : ''}</span>`;
      if (s.kind === 'progress' && s.cinema) return `<span class="ch-st part"><span class="ch-mini" aria-hidden="true"><i style="width:${Math.round(s.frac * 100)}%"></i></span>${sceneLabel(s)}</span>`;
      if (s.kind === 'progress') return s.studied ? `<span class="ch-st part">Falta o quiz</span>`
        : `<span class="ch-st part"><span class="ch-mini" aria-hidden="true"><i style="width:${Math.round(s.max / s.n * 100)}%"></i></span>${pad2(s.beat)} / ${pad2(s.n)}</span>`;
      return `<span class="ch-st new">Nova</span>`;
    };
    const groups = CAT.axes.map((a) => ({ a, ls: a.lessons.filter((l) => isReady(l.id)) })).filter((g) => g.ls.length);
    const soonGroups = CAT.axes.map((a) => ({ a, ls: a.lessons.filter((l) => !isReady(l.id)) })).filter((g) => g.ls.length);
    const totalMin = ready.reduce((acc, l) => acc + (lessonMeta(l.id).estimatedMin || 0), 0);

    app.innerHTML = `<header class="top">
      ${wordmark('#/home')}
      <span class="sp"></span>
      ${themeBtn()}${helpBtn()}
    </header>
    <main class="home" id="main">
      <div class="home-in">
        <section class="hero">
          <div class="hero-eyebrow"><i></i>Sistemas de Informação <span class="m">·</span> Módulo 8</div>
          <h1>Do dado bruto <em>à decisão.</em></h1>
          <p class="lede">Lições em forma de estúdio: um raciocínio guiado passo a passo, demonstrações vivas que você manipula e uma revisão rápida para fixar o essencial.</p>
          ${resumeHTML}
        </section>

        <section class="chapters" aria-labelledby="chT">
          <div class="ch-head">
            <h2 id="chT">Prontas para estudar</h2>
            <span class="ch-count">${ready.length} ${ready.length === 1 ? 'lição' : 'lições'}${totalMin ? ` · cerca de ${Math.round(totalMin / 5) * 5} min de leitura` : ''}</span>
          </div>
          ${groups.map((g, gi) => `<div class="chapter" data-axis="${esc(g.a.id)}" style="animation-delay:${80 + gi * 70}ms">
            <div class="ch-axis"><span class="ink" aria-hidden="true"></span>${svgI(AXIS_IC[g.a.id] || AXIS_IC.arena, 'ic ch-ic')}<h3>${esc(g.a.label)}</h3></div>
            <ol class="ch-list">${g.ls.map((l) => {
              const m = lessonMeta(l.id), L = M8.LESSONS[l.id], cin = !!l.cinemaUrl, stMode = !!l.studyMode;
              const n = cin ? (lessonStatus(l.id).n || 0) : ((L && L.beats) || []).length;
              const unit = stMode ? `${n} passos` : cin ? `${n} cenas` : `${n} passos`;
              const kindLbl = stMode ? 'estudo + simulado' : cin ? 'aula-filme interativa' : '';
              const meta = [m.estimatedMin ? `${m.estimatedMin} min${cin ? '' : ' de leitura'}` : '', kindLbl, n ? unit : ''].filter(Boolean).join(' · ');
              return `<li><a class="ch-row" href="${esc(lessonHref(l.id))}">
                <span class="code">${esc(m.code)}</span>
                <span class="ch-main"><span class="t">${esc(m.title)}</span><span class="meta">${meta}</span></span>
                ${stHTML(l.id)}
                ${svgI(IC.chevR, 'ic go-ic')}
              </a></li>`;
            }).join('')}</ol>
          </div>`).join('')}
        </section>

        ${soon.length ? `<details class="roadmap">
          <summary>${svgI(IC.chevR, 'ic rm-chev')}<span>Próximas lições do roteiro</span><span class="rm-note">em preparo · ${soon.length}</span></summary>
          <div class="rm-in">${soonGroups.map((g) => `<div class="rm-axis" data-axis="${esc(g.a.id)}"><span class="rm-lab"><i></i>${esc(g.a.label)}</span>
            <ul>${g.ls.map((l) => `<li><span class="code">${esc(l.code)}</span><span>${esc(l.title)}</span></li>`).join('')}</ul></div>`).join('')}</div>
        </details>` : ''}

        <footer class="home-foot">
          <span class="exam-note">${svgI(IC.clock)}<span>${esc(ex.title || 'Prova M8')}${ex.dateLabel ? ` · ${esc(ex.dateLabel)}` : ''}${ex.format ? ` · ${esc(ex.format)}` : ''}${examWhen ? ` · <b>${examWhen}</b>` : ''}</span></span>
          <span class="keys-inline">${resumeHref ? '<span><kbd>↵</kbd> continuar</span>' : ''}<span><kbd>T</kbd> tema</span><span><kbd>?</kbd> atalhos</span></span>
        </footer>
      </div>
    </main>`;
    bindTop(app);
    return {
      kind: 'home',
      onKey(e) {
        if (e.key === 'Enter' && resumeHref) {
          const t = e.target;
          if (t && t !== document.body && t.closest && t.closest('a, button, summary')) return false;
          e.preventDefault();
          if (resumeHref.charAt(0) === '#') location.hash = resumeHref; else location.href = resumeHref;
          return true;
        }
        return false;
      },
      destroy() {},
    };
  }

  /* ════════════ default stage: Key Concept / Comparison card ════════════ */
  M8.STAGES._default = M8.STAGES._default || function renderDefault(container, ctx) {
    const b = ctx.beat || {}, s = b.stage || {}, c = s.concept || {};
    const title = c.title || b.title || '';
    const lead = c.lead || (b.takeaway ? b.takeaway : '');
    const points = c.points || [];
    const cmp = c.compare;
    container.innerHTML = `<div class="concept">
      <div class="concept-card">
        <div class="mini-eyebrow">${esc(c.kicker || 'Conceito-chave')}</div>
        <h3>${mathHTML(title)}</h3>
        ${lead ? `<p class="lead">${mathHTML(lead)}</p>` : ''}
        ${points.length ? `<ul>${points.map((p, i) => `<li style="animation-delay:${120 + i * 70}ms"><span class="n">${i + 1}</span><span>${mathHTML(p)}</span></li>`).join('')}</ul>` : ''}
      </div>
      ${cmp ? `<div class="compare">${['left', 'right'].map((k) => cmp[k] ? `<div class="${cmp[k].tone || ''}"><h4>${esc(cmp[k].title || '')}</h4><ul>${(cmp[k].items || []).map((it) => `<li>${mathHTML(it)}</li>`).join('')}</ul></div>` : '').join('')}</div>` : ''}
    </div>`;
  };
  M8.STAGES._default.figureHeight = 'auto';

  /* ════════════ stage host (shared by study & revision) ════════════ */
  function normalizeHandle(r) {
    if (typeof r === 'function') return { cleanup: r };
    if (r && typeof r === 'object') return r;
    return {};
  }
  function mountStageInto(layer, L, beat, index, opts) {
    const formulas = [];
    const sdef = beat.stage || {};
    const id = sdef.id && typeof M8.STAGES[sdef.id] === 'function' ? sdef.id : '_default';
    const api = {
      renderMath,
      mountFormulaUI(el, cfg) {
        if (!M8.FormulaUI) return null;
        const f = M8.FormulaUI.mount(el, Object.assign({}, cfg, opts.mode === 'static' ? { static: true } : {}));
        formulas.push(f); return f;
      },
      notifyInteractionComplete: opts.onComplete || (() => {}),
      setStageCaption: opts.setCaption || (() => {}),
      setStageHint: opts.setHint || (() => {}),
      syncNarrative: opts.syncNarrative || (() => {}),
      reducedMotion: reduced() || opts.mode === 'static',
      mathHTML,
    };
    const ctx = { beat, state: sdef.state, lesson: L, index, direction: opts.direction || 0, mode: opts.mode || 'study', checkAnswer: opts.checkAnswer, api };
    let handle = {};
    try { handle = normalizeHandle(M8.STAGES[id](layer, ctx)); }
    catch (err) {
      console.warn('[M8] stage renderer failed:', id, err); // eslint-disable-line no-console
      try { handle = normalizeHandle(M8.STAGES._default(layer, ctx)); } catch (e2) { handle = {}; }
    }
    return {
      id, handle, formulas, ctx,
      update(newCtx) { return handle.update ? handle.update(newCtx) : false; },
      destroy() {
        try { if (handle.cleanup) handle.cleanup(); } catch (e) { /* noop */ }
        formulas.forEach((f) => { try { f.destroy(); } catch (e) { /* noop */ } });
        formulas.length = 0;
      },
    };
  }

  /* ════════════ keyword ink (.kw[data-fx]) ════════════ */
  const KW_INK = {
    underline: '<svg class="kw-ink" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M2 7.6C17 5.2 31 9.2 48 7.1S80 4.4 98 6.6"/></svg>',
    circle: '<svg class="kw-ink" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M66 4.5C95 3.5 116 12 115 24.5C114 37.5 86 45 56 44C26 43 5 35.5 5.5 23C6 12 27 5 53 5.2C71 5.4 85 7.8 94 11.5"/></svg>',
  };
  function prepKw(root, lit) {
    $$('.kw', root).forEach((k) => {
      if (k.dataset.kwReady) return;
      k.dataset.kwReady = '1';
      const want = k.dataset.fx;
      const fx = KW_INK[want] || want === 'mark' || want === 'pop' ? want : 'mark';
      k.dataset.fx = fx;
      if (KW_INK[fx]) k.insertAdjacentHTML('beforeend', KW_INK[fx]);
      if (lit) k.classList.add('on', 'kw-instant');
    });
  }

  /* ════════════ paced kinetic reveal (spotlight beats) ════════════ */
  const RV_ATOMIC = '.katex, .katex-display, .term, .kw, .sig, .sync, code, svg, img, table, .callout, button, figure, .icheck';
  function rvCollect(node, out) {
    if (node.nodeType === 3) {
      const txt = node.textContent;
      if (!txt.trim()) return;
      const frag = document.createDocumentFragment();
      txt.split(/([ \t\r\n]+)/).forEach((p) => {
        if (!p) return;
        if (!p.trim()) { frag.appendChild(document.createTextNode(p)); return; }
        const w = document.createElement('span'); w.className = 'rv-w rv-u'; w.textContent = p;
        frag.appendChild(w); out.push(w);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === 1) {
      if (node.matches(RV_ATOMIC)) { node.classList.add('rv-u'); out.push(node); return; }
      [...node.childNodes].forEach((c) => rvCollect(c, out));
    }
  }

  /* ════════════ SPLIT-STAGE / SPOTLIGHT LESSON PLAYER ════════════ */
  function StudyView(L) {
    currentLesson = L;
    document.documentElement.dataset.axis = L.axis;
    document.title = `${L.code} · ${L.title} · the Companion`;
    const beats = L.beats || [];
    const N = beats.length;
    const S = LS(L.id);
    S.visited = true; store.last = L.id;
    S.cur = clamp(S.cur || 0, 0, Math.max(0, N - 1));
    S.max = clamp(Math.max(S.max || 0, S.cur), 0, Math.max(0, N - 1));
    S.checks = S.checks || {};
    save();
    const dived = new Set();
    let full = false, collapsed = false, spotOn = false;
    const disposers = [];
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    const cancel = (t) => { if (t) { clearTimeout(t); timers.delete(t); } };
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); disposers.push(() => t.removeEventListener(ev, fn, o)); };
    const isSpot = (i) => !!beats[i] && beats[i].layout === 'spotlight';

    const counter = () => `<span class="counter" aria-live="polite"><b>${pad2(S.cur + 1)}</b> / ${pad2(N)}</span>`;
    app.innerHTML = `${lessonTop(L, 'study', `<span class="counter-slot">${counter()}</span>`)}
    <main class="studio" id="main">
      <section class="narr" aria-label="Narrativa">
        <div class="stream" tabindex="-1"></div>
        <div class="bar">
          <button type="button" class="go"><span class="lbl">Continuar</span><kbd>↵</kbd></button>
          <div class="pdots" role="group" aria-label="Progresso dos beats"></div>
          <span class="sp"></span>
          <a class="gbtn" href="#/lesson/${L.id}/quiz">${svgI(IC.quiz)}Quiz</a>
        </div>
      </section>
      <section class="stage" aria-label="Palco visual">
        <div class="stage-head">
          <span class="stage-label"><span class="fig"></span><span class="dotsep"></span><span class="nm"></span></span>
          <span class="sp"></span>
          <span class="stage-hint"></span>
          <button type="button" class="sbtn ghost collapse-btn" data-act="collapse" aria-label="Recolher o palco">${svgI(IC.up)}</button>
          <button type="button" class="sbtn ghost" data-act="full" title="Expandir o palco (F)">${svgI(IC.expand, 'ic ex')}<span class="fl">Expandir</span><kbd>F</kbd></button>
        </div>
        <div class="stage-body"><div class="stage-canvas"></div></div>
        <div class="stage-cap"><span class="lb">Legenda</span><span class="tx"></span></div>
      </section>
    </main>`;
    bindTop(app);
    const studio = $('.studio', app), stream = $('.stream', app), goBtn = $('.go', app), pdots = $('.pdots', app);
    const stageEl = $('.stage', app), canvas = $('.stage-canvas', app), capEl = $('.stage-cap .tx', app), hintEl = $('.stage-hint', app);
    const figEl = $('.stage-label .fig', app), nmEl = $('.stage-label .nm', app);

    /* ── beats ── */
    function checkHTML(b) {
      const c = b.inlineCheck; if (!c) return '';
      const a = S.checks[b.id];
      let opts = '';
      if (c.type === 'tf') {
        opts = `<div class="opts row">${[['V', 'Verdadeiro'], ['F', 'Falso']].map(([k, t]) => `<button type="button" class="sbtn opt" data-ans="${k}"><kbd>${k}</kbd>${t}</button>`).join('')}</div>`;
      } else {
        opts = `<div class="opts">${(c.options || []).map((o, i) => `<button type="button" class="sbtn opt" data-ans="${i}"><kbd>${i + 1}</kbd><span>${mathHTML(typeof o === 'string' ? o : o.label)}</span></button>`).join('')}</div>`;
      }
      return `<div class="icheck" data-check="${esc(b.id)}">
        <div class="hd">${svgI(IC.target, 'ic', 'style="width:14px;height:14px;color:var(--mat)"')}<span class="mini-eyebrow">${esc(c.label || 'Palpite rápido · sem nota')}</span><span class="sp"></span></div>
        ${c.prompt ? `<p class="pr">${mathHTML(c.prompt)}</p>` : ''}
        ${opts}
        <div class="fb${a ? ' on' : ''}"><div class="fb-in"><div class="fb-pad"></div></div></div>
      </div>`;
    }
    function spotVisualHTML(b) {
      const sd = b.stage;
      if (!sd || !sd.id || typeof M8.STAGES[sd.id] !== 'function') return '';
      const fn = M8.STAGES[sd.id];
      const h = sd.spotHeight || sd.height || (typeof fn.figureHeight === 'number' ? fn.figureHeight : 380);
      const auto = h === 'auto';
      return `<figure class="spotlight-visual">
        <div class="sv-box${auto ? ' auto' : ''}"${auto ? '' : ` style="--sv-h:${+h}px"`}></div>
        ${sd.caption || sd.figLabel ? `<figcaption class="sv-cap">${sd.figLabel ? `<span class="lb">${esc(sd.figLabel)}</span>` : ''}<span class="tx">${mathHTML(sd.caption || '')}</span></figcaption>` : ''}
      </figure>`;
    }
    function beatHTML(b, i) {
      const kind = b.kindLabel || KIND_LABEL[b.kind] || b.kind || '';
      const spot = b.layout === 'spotlight';
      return `<article class="beat${spot ? ' spot' : ''}" data-i="${i}" data-kind="${esc(b.kind || '')}" data-layout="${spot ? 'spotlight' : 'split'}" aria-label="Beat ${i + 1}: ${esc(b.title)}">
        <div class="beat-head"><span class="beat-num">${pad2(i + 1)}</span><span class="beat-kind">${esc(b.eyebrow || kind)}</span><span class="sp"></span>
          <span class="beat-jump">${svgI(IC.up)}Focar aqui</span></div>
        <h2>${mathHTML(b.title)}</h2>
        <div class="prose">${mathHTML(b.bodyHtml || '')}</div>
        ${spot ? spotVisualHTML(b) : ''}
        ${checkHTML(b)}
        ${b.deepDiveHtml ? `<button type="button" class="dive-btn" data-act="dive" aria-expanded="false">${svgI(IC.down)}Ir mais fundo<kbd>D</kbd></button>
          <div class="dive"><div class="dive-in"><div class="dive-pad"><span class="lb">Aprofundamento</span>${mathHTML(b.deepDiveHtml)}</div></div></div>` : ''}
        ${i === N - 1 ? `<div class="end-cta-slot"></div>` : ''}
      </article>`;
    }
    /* appended beats light their keyword ink instantly, except `fresh` (the one being revealed now) */
    function appendBeats(upto, fresh) {
      const have = stream.children.length;
      if (upto < have) return;
      const frag = document.createElement('div');
      frag.innerHTML = beats.slice(have, upto + 1).map((b, k) => beatHTML(b, have + k)).join('');
      [...frag.children].forEach((el) => {
        stream.appendChild(el);
        prepKw(el, +el.dataset.i !== fresh);
        paintCheck(+el.dataset.i);
        if (+el.dataset.i !== fresh) mountSpotSnapshot(+el.dataset.i);
      });
    }
    function endCTA() {
      const slot = $('.end-cta-slot', stream); if (!slot || slot.childElementCount) return;
      const q = (L.quiz && L.quiz.questions) || [];
      slot.innerHTML = `<div class="end-cta">
        <span class="mini-eyebrow">Fim da narrativa · próxima etapa</span>
        <h3>${esc((L.quiz && L.quiz.title) || 'Quiz de Fechamento')}</h3>
        <p>${q.length} questões para fixar o que você acabou de construir: ${[...new Set(q.map((x) => ({ mc: 'múltipla escolha', tf: 'V/F', 'enade-multi': 'I, II, III', 'assertion-reason': 'Asserção-Razão', 'essay-rubric': 'dissertativa com rubrica' }[x.type])))].filter(Boolean).join(', ')}.</p>
        <div class="acts"><a class="btn primary" href="#/lesson/${L.id}/quiz">Começar o quiz<kbd>↵</kbd></a><a class="btn ghost" href="#/lesson/${L.id}/revisao">${svgI(IC.book)}Modo Revisão<kbd>R</kbd></a></div>
      </div>`;
    }

    /* ── inline checks ── */
    function paintCheck(i) {
      const b = beats[i], c = b && b.inlineCheck; if (!c) return;
      const art = stream.children[i]; if (!art) return;
      const box = $('.icheck', art), a = S.checks[b.id];
      $$('[data-ans]', box).forEach((btn) => {
        btn.classList.remove('ok', 'no', 'sel');
        if (!a) return;
        const isPick = String(a.pick) === btn.dataset.ans;
        const isRight = c.type === 'tf' ? btn.dataset.ans === (c.correct ? 'V' : 'F') : +btn.dataset.ans === c.correctIndex;
        if (isPick) btn.classList.add(isRight ? 'ok' : 'no');
        else if (isRight) btn.classList.add('ok');
      });
      const fb = $('.fb', box), pad = $('.fb-pad', box);
      if (!a) { fb.classList.remove('on'); return; }
      const opt = c.type !== 'tf' && c.options ? c.options[a.pick] : null;
      const per = opt && typeof opt === 'object' && opt.feedback ? `<p style="margin-top:6px">${mathHTML(opt.feedback)}</p>` : '';
      pad.innerHTML = `<span class="fb-tag ${a.correct ? 'ok' : 'no'}">${svgI(a.correct ? IC.check : IC.x)}${a.correct ? (c.tagCorrect || 'Boa') : (c.tagWrong || 'Quase')}</span>${mathHTML(a.correct ? (c.feedbackCorrect || '') : (c.feedbackWrong || ''))}${a.correct ? '' : per}`;
      fb.classList.add('on');
    }
    function answerCheck(i, pick) {
      const b = beats[i], c = b.inlineCheck; if (!c) return;
      const correct = c.type === 'tf' ? (pick === 'V') === !!c.correct : +pick === c.correctIndex;
      S.checks[b.id] = { pick, correct, at: Date.now() };
      save(); paintCheck(i);
      const h = activeHost();
      if (i === S.cur && h && h.handle.onCheck) { try { h.handle.onCheck(S.checks[b.id]); } catch (e) { /* noop */ } }
      const fb = $('.icheck .fb', stream.children[i]);
      if (fb) later(() => ensureVisible(fb), reduced() ? 0 : 520);
    }

    /* ── scrolling: clean focus snap (active beat owns the top of the column) ── */
    const SNAP_TOP = 28;
    let glideRAF = 0;
    function cancelGlide() { if (glideRAF) { cancelAnimationFrame(glideRAF); glideRAF = 0; } }
    function sizeSpacer() { stream.style.setProperty('--spacer', Math.max(160, stream.clientHeight - 40) + 'px'); }
    /* rAF glide whose target is re-measured every frame, so the beat still lands
       exactly at the top while the column is reflowing (spotlight ↔ split) */
    function glideTo(el, instant) {
      cancelGlide();
      if (!el) return;
      const target = () => clamp(el.offsetTop - SNAP_TOP, 0, Math.max(0, stream.scrollHeight - stream.clientHeight));
      if (instant || reduced()) { stream.scrollTop = target(); return; }
      const from = stream.scrollTop, t0 = performance.now(), D = 760;
      const ease = (x) => 1 - Math.pow(1 - x, 4);
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / D);
        stream.scrollTop = from + (target() - from) * ease(p);
        glideRAF = p < 1 ? requestAnimationFrame(tick) : 0;
      };
      glideRAF = requestAnimationFrame(tick);
    }
    function scrollToCur(instant) { glideTo(stream.children[S.cur], instant); }
    function ensureVisible(x) {
      if (!x || glideRAF) return;
      const r = x.getBoundingClientRect(), s = stream.getBoundingClientRect();
      const d = r.bottom - (s.bottom - 24);
      if (d > 0) stream.scrollBy({ top: Math.min(d, r.top - s.top - 16), behavior: reduced() ? 'auto' : 'smooth' });
    }

    /* ── stage hosts: right split stage + centered spotlight visual ── */
    let host = null, layer = null, syncKey = null, stageT = 0, retireT = 0;
    let spot = null;                 /* live spotlight visual: { i, host, timer } */
    const spotSnaps = new Map();     /* i → static snapshot host for past spotlight beats */
    const activeHost = () => (isSpot(S.cur) ? (spot && spot.host) : host);
    function setCaption(html) { capEl.innerHTML = mathHTML(html || ''); }
    function setHint(html) { hintEl.innerHTML = html || ''; }
    function syncNarrative(key) {
      syncKey = key;
      const art = stream.children[S.cur]; if (!art) return;
      $$('.sync[data-sync], .sig[data-sync]', art).forEach((s) => s.classList.toggle('on', !!key && s.dataset.sync === key));
    }
    function stageCtxOpts(i, dir) {
      return { mode: 'study', direction: dir, checkAnswer: S.checks[beats[i].id], setCaption, setHint, syncNarrative, onComplete: () => {} };
    }
    const svBox = (i) => { const art = stream.children[i]; return art ? $('.spotlight-visual .sv-box', art) : null; };
    function freshLayer(box, cls) {
      box.innerHTML = '';
      const lay = document.createElement('div');
      lay.className = 'stage-layer' + (cls ? ' ' + cls : '');
      box.appendChild(lay);
      return lay;
    }
    function mountSpotSnapshot(i) {
      const box = svBox(i); if (!box || spotSnaps.has(i) || (spot && spot.i === i)) return;
      const b = beats[i];
      const lay = freshLayer(box, 'still'); lay.inert = true;
      try { spotSnaps.set(i, mountStageInto(lay, L, b, i, { mode: 'static', direction: 0, checkAnswer: { pick: (b.inlineCheck || {}).correctIndex, correct: true, static: true } })); }
      catch (e) { box.innerHTML = ''; }
    }
    function mountSpotLive(i, dir, delay) {
      if (spot && spot.i === i) return;
      unmountSpotLive();
      const box = svBox(i); if (!box) return;
      const snap = spotSnaps.get(i);
      if (snap) { snap.destroy(); spotSnaps.delete(i); }
      const art = stream.children[i];
      const mount = () => {
        if (!spot || spot.i !== i) return;
        spot.timer = 0;
        const lay = freshLayer(box);
        spot.host = mountStageInto(lay, L, beats[i], i, Object.assign(stageCtxOpts(i, dir), {
          setCaption: (h) => { const c = $('.sv-cap .tx', art); if (c) c.innerHTML = mathHTML(h || ''); },
          setHint: () => {},
        }));
      };
      spot = { i, host: null, timer: 0, mount };
      if (delay > 0) spot.timer = later(mount, delay); else mount();
    }
    function flushSpotMount() { if (spot && spot.timer) { cancel(spot.timer); spot.mount(); } }
    /* leaving a spotlight beat: destroy the live visual, keep a still snapshot in place (no layout jump) */
    function unmountSpotLive() {
      if (!spot) return;
      const { i, host: h, timer } = spot; spot = null;
      cancel(timer);
      if (h) h.destroy();
      const box = svBox(i); if (!box) return;
      if (!box.classList.contains('auto')) box.style.minHeight = box.offsetHeight + 'px';
      mountSpotSnapshot(i);
    }
    function retireSplitStage() {
      cancel(stageT); stageT = 0;
      if (host) { host.destroy(); host = null; }
      if (layer) { layer.remove(); layer = null; }
    }
    function labelStage(i) {
      const b = beats[i], sd = b.stage || {};
      const lab = sd.figLabel || `FIG. ${pad2(i + 1)} · ${b.title}`;
      figEl.textContent = lab.split(' · ')[0];
      nmEl.textContent = lab.split(' · ').slice(1).join(' · ') || b.title;
      setHint(sd.keyHint || '');
      setCaption(sd.caption || '');
    }
    function showStage(i, dir, o) {
      o = o || {};
      cancel(stageT); stageT = 0;
      if (isSpot(i)) {
        mountSpotLive(i, dir, o.spotDelay || 0);
        /* the split stage fades out with its panel, then is torn down */
        cancel(retireT);
        retireT = later(() => { if (spotOn) retireSplitStage(); }, reduced() ? 0 : 640);
        return;
      }
      cancel(retireT);
      unmountSpotLive();
      labelStage(i);
      const b = beats[i], sd = b.stage || {};
      const id = sd.id && typeof M8.STAGES[sd.id] === 'function' ? sd.id : '_default';
      if (host && host.id === id && id !== '_default' && host.handle.update) {
        const opts = stageCtxOpts(i, dir);
        const ctx = Object.assign({}, host.ctx, { beat: b, state: sd.state, index: i, direction: dir, checkAnswer: opts.checkAnswer });
        let ok = false;
        try { ok = host.update(ctx) !== false; } catch (e) { ok = false; }
        if (ok) { host.ctx = ctx; return; }
      }
      if (host) { host.destroy(); host = null; }
      if (layer) {
        const old = layer; old.classList.add('out'); old.inert = true;
        later(() => old.remove(), reduced() ? 0 : 340);
        layer = null;
      }
      const mount = () => {
        stageT = 0;
        layer = document.createElement('div');
        layer.className = 'stage-layer';
        canvas.appendChild(layer);
        host = mountStageInto(layer, L, b, i, stageCtxOpts(i, dir));
      };
      /* gliding in from spotlight: let the panel open before the figure rises into it */
      if (o.fromSpot && !reduced()) stageT = later(mount, 300); else mount();
    }

    /* ── layout: spotlight ↔ split ── */
    function setSpot(v) {
      if (v === spotOn) return false;
      spotOn = v;
      if (v && full) toggleFull(false);
      studio.classList.toggle('is-spotlight', v);
      stageEl.inert = v;
      stageEl.setAttribute('aria-hidden', String(v));
      return true;
    }

    /* ── paced kinetic reveal ── */
    let rv = null;
    function startReveal(art) {
      const groups = [];
      const h2 = $('h2', art);
      if (h2) { const u = []; rvCollect(h2, u); if (u.length) groups.push({ u, k: 0.7 }); }
      const prose = $('.prose', art);
      if (prose) [...prose.childNodes].forEach((n) => { const u = []; rvCollect(n, u); if (u.length) groups.push({ u, k: 1 }); });
      const tail = $$(':scope > .spotlight-visual, :scope > .icheck, :scope > .dive-btn', art);
      const words = groups.reduce((a, g) => a + g.u.length, 0) || 1;
      const step = clamp(Math.round(5400 / words), 18, 42);
      let t = 140, visualDelay = 0;
      groups.forEach((g, gi) => {
        g.u.forEach((u) => {
          u.style.setProperty('--d', Math.round(t) + 'ms');
          t += u.classList.contains('rv-w') ? step * g.k : step * 2.2;
        });
        t += gi === 0 ? 220 : 180;
      });
      tail.forEach((el) => {
        el.classList.add('rv-u', 'rv-blk');
        el.style.setProperty('--d', Math.round(t) + 'ms');
        if (el.classList.contains('spotlight-visual')) visualDelay = Math.max(0, t - 120);
        t += 260;
      });
      art.classList.add('rv-run');
      void art.offsetWidth;
      art.classList.add('rv-go');
      $$('.kw', art).forEach((k) => k.classList.add('on'));
      const units = $$('.rv-u', art);
      const done = () => {
        if (!rv || rv.art !== art) return;
        cancel(rv.timer);
        rv = null;
        art.classList.remove('rv-run', 'rv-go');
      };
      rv = {
        art, units, visualDelay,
        timer: later(done, t + 700),
        finish() { snapReveal(); },
      };
      return rv;
    }
    /* Enter while the wave runs: cancel every pending transition (changing delays would not
       reschedule them), land on the final state and give the not-yet-seen words a quick fade */
    function snapReveal() {
      if (!rv) return;
      const { art, units } = rv;
      cancel(rv.timer); rv = null;
      const pend = reduced() ? [] : units.filter((u) => +getComputedStyle(u).opacity < 0.98);
      art.classList.add('rv-snap');
      void art.offsetWidth;
      art.classList.remove('rv-run', 'rv-go');
      void art.offsetWidth;
      art.classList.remove('rv-snap');
      flushSpotMount();
      pend.forEach((u) => { try { u.animate([{ opacity: 0.2, filter: 'blur(1px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }); } catch (e) { /* noop */ } });
    }
    const finishRevealNow = snapReveal;
    /* keyword ink in split beats: a soft wave once the beat has landed */
    function kwWave(art) {
      $$('.kw', art).forEach((k, n) => k.style.setProperty('--d', (520 + n * 180) + 'ms'));
      void art.offsetWidth;
      $$('.kw', art).forEach((k) => k.classList.add('on'));
    }

    /* ── progress dots ── */
    function paintDots() {
      pdots.innerHTML = beats.map((b, i) => `<button type="button" class="pdot${i === S.cur ? ' cur' : i <= S.max ? ' seen' : ' locked'}${b.layout === 'spotlight' ? ' sp' : ''}" data-go="${i}" ${i > S.max ? 'tabindex="-1" aria-disabled="true"' : ''} aria-label="Beat ${i + 1}: ${esc(b.title)}" title="${pad2(i + 1)} · ${esc(b.title)}"><i></i></button>`).join('');
    }
    function paintBar() {
      const last = S.cur === N - 1;
      $('.lbl', goBtn).textContent = last ? 'Ir para o Quiz' : S.cur < S.max ? 'Próximo beat' : 'Continuar';
      $('.counter-slot', app).innerHTML = counter();
    }

    /* ── focus / navigation ── */
    function focus(i, dir, o) {
      o = o || {};
      i = clamp(i, 0, N - 1);
      const fresh = i > S.max;
      if (fresh) { S.max = i; appendBeats(i, i); }
      const prev = S.cur;
      if (i === prev && !o.force) return;
      if (rv && rv.art !== stream.children[i]) finishRevealNow();
      S.cur = i; save();
      $$('.beat', stream).forEach((a, j) => { a.classList.toggle('cur', j === i); a.classList.toggle('past', j < i); a.classList.toggle('dived', dived.has(j)); });
      const cur = stream.children[i];
      const wasSpot = spotOn;
      setSpot(isSpot(i));
      const animate = fresh && o.reveal && !reduced();
      let r = null;
      if (fresh) {
        if (animate && isSpot(i)) r = startReveal(cur);
        else if (animate) { cur.classList.remove('entering'); void cur.offsetWidth; cur.classList.add('entering'); kwWave(cur); }
        else $$('.kw', cur).forEach((k) => k.classList.add('on', 'kw-instant'));
      }
      if (i === N - 1) endCTA();
      paintDots(); paintBar();
      syncKey = null;
      showStage(i, dir, { spotDelay: r ? r.visualDelay : 0, fromSpot: wasSpot && !spotOn });
      if (!o.noScroll) scrollToCur(!!o.instant);
    }
    function advance() {
      if (rv) { rv.finish(); return; }
      if (S.cur < S.max) return focus(S.cur + 1, 1);
      if (S.cur < N - 1) return focus(S.cur + 1, 1, { reveal: true });
      location.hash = `#/lesson/${L.id}/quiz`;
    }
    function toggleDive(i) {
      i = i == null ? S.cur : i;
      const b = beats[i]; if (!b || !b.deepDiveHtml) { nudge(goBtn); return; }
      if (dived.has(i)) dived.delete(i); else dived.add(i);
      const art = stream.children[i];
      art.classList.toggle('dived', dived.has(i));
      const btn = $('.dive-btn', art); if (btn) btn.setAttribute('aria-expanded', String(dived.has(i)));
      if (dived.has(i)) later(() => ensureVisible($('.dive', art)), reduced() ? 0 : 580);
    }
    function toggleFull(v) {
      const want = v == null ? !full : v;
      if (want && spotOn) { nudge(goBtn); toast('Este momento é só leitura: o palco volta no próximo beat.'); return; }
      full = want;
      studio.classList.toggle('full', full);
      const fb = $('[data-act="full"]', app);
      fb.innerHTML = `${svgI(full ? IC.shrink : IC.expand)}<span class="fl">${full ? 'Recolher' : 'Expandir'}</span><kbd>F</kbd>`;
      fb.title = full ? 'Recolher o palco (F)' : 'Expandir o palco (F)';
    }
    function nudge(x) { if (!x || reduced()) return; x.classList.remove('nudge'); void x.offsetWidth; x.classList.add('nudge'); later(() => x.classList.remove('nudge'), 400); }

    /* ── events ── */
    on(goBtn, 'click', advance);
    on(pdots, 'click', (e) => { const d = e.target.closest('[data-go]'); if (d && +d.dataset.go <= S.max) focus(+d.dataset.go, +d.dataset.go >= S.cur ? 1 : -1); });
    on(stream, 'click', (e) => {
      if (e.target.closest('.term, a')) return;
      const ans = e.target.closest('[data-ans]');
      if (ans) { const art = ans.closest('.beat'); const i = +art.dataset.i; if (i !== S.cur) focus(i, i > S.cur ? 1 : -1, { noScroll: true }); answerCheck(i, beats[i].inlineCheck.type === 'tf' ? ans.dataset.ans : +ans.dataset.ans); return; }
      const dv = e.target.closest('[data-act="dive"]');
      if (dv) { toggleDive(+dv.closest('.beat').dataset.i); return; }
      const art = e.target.closest('.beat');
      if (art && rv && rv.art === art) { rv.finish(); return; }
      if (art && !art.classList.contains('cur') && !(window.getSelection && String(window.getSelection()).length)) {
        const i = +art.dataset.i; focus(i, i > S.cur ? 1 : -1);
      }
    });
    on(stream, 'animationend', (e) => { if (e.target.classList && e.target.classList.contains('beat')) e.target.classList.remove('entering'); });
    on(stream, 'wheel', cancelGlide, { passive: true });
    on(stream, 'touchstart', cancelGlide, { passive: true });
    on(window, 'resize', sizeSpacer);
    on(stageEl, 'click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'full') toggleFull();
      else if (b.dataset.act === 'collapse') { collapsed = !collapsed; stageEl.classList.toggle('collapsed', collapsed); b.innerHTML = svgI(collapsed ? IC.down : IC.up); }
    });
    /* narrative ↔ stage hover sync */
    on(stream, 'pointerover', (e) => {
      const s = e.target.closest && e.target.closest('[data-sync]');
      const k = s && s.closest('.beat.cur') ? s.dataset.sync : null;
      if (k === syncKey) return;
      syncKey = k;
      const h = activeHost(); if (!h) return;
      if (h.handle.sync) { try { h.handle.sync(k); } catch (er) { /* noop */ } }
      h.formulas.forEach((f) => f.setActive(k));
    });
    on(stream, 'pointerleave', () => {
      if (syncKey == null) return; syncKey = null;
      const h = activeHost(); if (!h) return;
      if (h.handle.sync) { try { h.handle.sync(null); } catch (er) { /* noop */ } }
      h.formulas.forEach((f) => f.setActive(null));
    });

    /* ── boot ── */
    appendBeats(S.max, -1);
    sizeSpacer();
    focus(S.cur, 0, { force: true, instant: true });
    /* fonts / KaTeX may shift metrics after first paint: re-pin the active beat once */
    later(() => { if (!glideRAF && stream.children[S.cur]) { sizeSpacer(); scrollToCur(true); } }, 450);

    function curCheckOpen() {
      const b = beats[S.cur]; const c = b && b.inlineCheck;
      return c && !S.checks[b.id] ? c : null;
    }

    return {
      kind: 'study',
      onKey(e) {
        const key = e.key, k = key.length === 1 ? key.toLowerCase() : key;
        const t = e.target;
        const onButton = t && t !== document.body && t.closest && t.closest('button, a, [role="button"], [role="slider"]');
        /* 0 · a running reveal snaps to 100% before anything else advances */
        if (rv && ((key === 'Enter' && !onButton) || key === 'ArrowDown' || key === ' ')) { rv.finish(); return true; }
        /* 1 · open inline check gets its keys first */
        const c = curCheckOpen();
        if (c) {
          if (c.type === 'tf' && (k === 'v' || (k === 'f' && !e.shiftKey))) { answerCheck(S.cur, k.toUpperCase()); return true; }
          if (c.type !== 'tf' && /^[1-9]$/.test(key) && +key <= (c.options || []).length) { answerCheck(S.cur, +key - 1); return true; }
        }
        const h = activeHost();
        /* 2 · stage-first keys */
        if (h && h.handle.onKey) { try { if (h.handle.onKey(e)) return true; } catch (er) { /* noop */ } }
        /* 3 · Formula UI delegation for ← → */
        if ((key === 'ArrowRight' || key === 'ArrowLeft') && h && h.formulas.length) {
          const f = h.formulas[0];
          if (f.step(key === 'ArrowRight' ? 1 : -1)) return true;
        }
        if (key === 'Escape' && h && h.formulas.length && h.formulas[0].escape && h.formulas[0].escape()) return true;
        /* 4 · player keys */
        switch (k) {
          case 'Enter': if (onButton) return false; advance(); return true;
          case 'ArrowDown': case 'ArrowRight': if (S.cur < N - 1) focus(S.cur + 1, 1, { reveal: S.cur >= S.max }); else nudge(goBtn); return true;
          case 'ArrowUp': case 'ArrowLeft': if (S.cur > 0) focus(S.cur - 1, -1); return true;
          case 'd': toggleDive(); return true;
          case 'f': toggleFull(); return true;
          case 'r': location.hash = `#/lesson/${L.id}/revisao`; return true;
          case 'Escape': if (full) { toggleFull(false); return true; } location.hash = '#/home'; return true;
          default: return false;
        }
      },
      destroy() {
        cancelGlide();
        rv = null;
        if (spot) { cancel(spot.timer); if (spot.host) spot.host.destroy(); spot = null; }
        spotSnaps.forEach((s) => s.destroy()); spotSnaps.clear();
        if (host) host.destroy();
        host = null;
        timers.forEach((t) => clearTimeout(t)); timers.clear();
        disposers.forEach((d) => d());
        save(true);
      },
    };
  }

  /* ════════════ QUIZ DE FECHAMENTO ════════════ */
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const AR_ALTS = {
    A: 'As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.',
    B: 'As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.',
    C: 'A asserção I é verdadeira, e a II é falsa.',
    D: 'A asserção I é falsa, e a II é verdadeira.',
    E: 'As asserções I e II são falsas.',
  };
  const arLetter = (I, II, J) => {
    if (I == null || II == null) return null;
    if (I && II) return J == null ? null : (J ? 'A' : 'B');
    if (I) return 'C';
    if (II) return 'D';
    return 'E';
  };
  const TYPE_LABEL = { mc: 'Múltipla escolha', tf: 'Verdadeiro ou falso', 'enade-multi': 'Enade · I, II, III', 'assertion-reason': 'Enade · Asserção-Razão', 'essay-rubric': 'Dissertativa · rubrica' };
  const isObjective = (q) => q.type !== 'essay-rubric';
  function correctOf(q) {
    if (q.type === 'tf') return q.correctBool ? 'V' : 'F';
    if (q.type === 'assertion-reason') return arLetter(!!q.a1True, !!q.a2True, q.a1True && q.a2True ? !!q.justifies : null);
    return q.correctKey;
  }

  function QuizView(L) {
    currentLesson = L;
    document.documentElement.dataset.axis = L.axis;
    document.title = `Quiz · ${L.code} · ${L.title} · the Companion`;
    const S = LS(L.id);
    S.visited = true; store.last = L.id;
    const quiz = L.quiz || { questions: [] };
    const Q = quiz.questions || [];
    S.quiz = S.quiz || { answers: {}, idx: 0, done: false };
    const A = S.quiz.answers = S.quiz.answers || {};
    let idx = clamp(S.quiz.idx || 0, 0, Math.max(0, Q.length - 1));
    let showSummary = !!S.quiz.done;
    let qctl = null;
    save();

    app.innerHTML = `${lessonTop(L, 'quiz')}
    <main class="quiz" id="main"><div class="quiz-in">
      <div class="quiz-head"><div><span class="eyebrow">Quiz de Fechamento · ${esc(axisOf(L.axis).label)} ${esc(L.code)}</span>
        <h1>${esc(quiz.title || 'Quiz de Fechamento')}</h1><p>${mathHTML(quiz.subtitle || '')}</p></div></div>
      <div class="qprog" role="tablist" aria-label="Questões"></div>
      <div class="qslot"></div>
    </div></main>`;
    bindTop(app);
    const slot = $('.qslot', app), prog = $('.qprog', app);
    if (!Q.length) { slot.innerHTML = `<div class="qcard"><p class="qprompt">Este quiz ainda está em construção.</p></div>`; return { kind: 'quiz', onKey: () => false, destroy() {} }; }

    function paintProg() {
      prog.innerHTML = Q.map((q, i) => {
        const a = A[q.id];
        const cls = [i === idx && !showSummary ? 'cur' : '', a && a.done ? (isObjective(q) ? (a.correct ? 'ok' : 'no') : 'done') : ''].join(' ');
        return `<button type="button" class="${cls}" data-q="${i}" role="tab" aria-selected="${i === idx && !showSummary}" aria-label="Questão ${i + 1}${a && a.done ? (isObjective(q) ? (a.correct ? ' · certa' : ' · errada') : ' · feita') : ''}"><i></i></button>`;
      }).join('');
    }
    function record(q, data) {
      A[q.id] = Object.assign({}, A[q.id] || {}, data, { done: true });
      save();
      paintProg(); paintFoot();
    }
    function allDone() { return Q.every((q) => A[q.id] && A[q.id].done); }
    function goQ(i) {
      if (qctl && qctl.destroy) qctl.destroy();
      showSummary = false; idx = clamp(i, 0, Q.length - 1); S.quiz.idx = idx; save();
      renderQ();
    }
    function next() {
      if (idx < Q.length - 1) goQ(idx + 1);
      else if (allDone()) summary();
      else { const k = Q.findIndex((q) => !(A[q.id] && A[q.id].done)); toast('Falta responder a questão ' + (k + 1) + '.'); goQ(k); }
    }

    function footHTML() {
      return `<div class="qfoot">
        <button type="button" class="btn ghost" data-nav="prev" ${idx === 0 ? 'disabled style="opacity:.45"' : ''}>${svgI(IC.chevL)}Anterior</button>
        <span class="hint"></span><span class="sp"></span>
        <button type="button" class="btn primary" data-nav="next">${idx === Q.length - 1 ? 'Ver resultado' : 'Próxima'}<kbd>↵</kbd></button>
      </div>`;
    }
    function paintFoot() {
      const q = Q[idx], a = A[q.id], h = $('.qfoot .hint', slot); if (!h) return;
      const typeHint = { mc: '<kbd>1</kbd>–<kbd>5</kbd> ou <kbd>A</kbd>–<kbd>E</kbd> para responder', 'enade-multi': '<kbd>1</kbd>–<kbd>5</kbd> ou <kbd>A</kbd>–<kbd>E</kbd> para responder', tf: '<kbd>V</kbd> ou <kbd>F</kbd> para responder', 'assertion-reason': '<kbd>V</kbd>/<kbd>F</kbd> julga · <kbd>1</kbd>/<kbd>2</kbd> porquê · <kbd>↵</kbd> confirma', 'essay-rubric': '<kbd>⌘</kbd><kbd>↵</kbd> confere a rubrica' }[q.type] || '';
      h.innerHTML = a && a.done ? `<kbd>↵</kbd> ${idx === Q.length - 1 ? 'ver resultado' : 'próxima questão'}` : typeHint;
    }

    function explainHTML(q, on) {
      return `<div class="explain${on ? ' on' : ''}"><div class="explain-in"><div class="explain-pad"><span class="lb">Por quê</span>${mathHTML(q.explanationHtml || '')}</div></div></div>`;
    }

    /* — option-based (mc · enade-multi) — */
    function mcQ(q, card) {
      const a = A[q.id];
      const stm = q.type === 'enade-multi' && q.statements ? `<ol class="stmts">${q.statements.map((s, i) => `<li><span class="r">${['I', 'II', 'III', 'IV', 'V'][i]}.</span><span>${mathHTML(s)}</span></li>`).join('')}</ol>${q.stemAfterHtml ? `<div class="qprompt" style="margin-top:10px">${mathHTML(q.stemAfterHtml)}</div>` : '<p class="qprompt" style="margin-top:10px">É correto o que se afirma em</p>'}` : '';
      card.insertAdjacentHTML('beforeend', `${stm}<div class="opts" role="group" aria-label="Alternativas">${q.options.map((o, i) => `<button type="button" class="opt" data-k="${esc(o.key || LETTERS[i])}"><span class="l">${esc(o.key || LETTERS[i])}</span><span>${mathHTML(o.label)}</span>${o.feedback ? `<span class="fbk">${mathHTML(o.feedback)}</span>` : ''}</button>`).join('')}</div>${explainHTML(q, !!(a && a.done))}`);
      const box = $('.opts', card);
      function paint() {
        const a2 = A[q.id];
        box.classList.toggle('locked', !!(a2 && a2.done));
        $$('.opt', box).forEach((b) => {
          b.classList.remove('right', 'wrong');
          if (!a2 || !a2.done) return;
          if (b.dataset.k === q.correctKey) b.classList.add('right');
          else if (b.dataset.k === a2.pick) b.classList.add('wrong');
          b.disabled = true;
        });
        $('.explain', card).classList.toggle('on', !!(a2 && a2.done));
      }
      function pick(k) {
        if (A[q.id] && A[q.id].done) return;
        if (!q.options.some((o, i) => (o.key || LETTERS[i]) === k)) return;
        record(q, { pick: k, correct: k === q.correctKey });
        paint();
      }
      box.addEventListener('click', (e) => { const b = e.target.closest('.opt'); if (b) pick(b.dataset.k); });
      paint();
      return {
        onKey(e) {
          const k = e.key.toUpperCase();
          if (/^[1-6]$/.test(e.key)) { const o = q.options[+e.key - 1]; if (o) { pick(o.key || LETTERS[+e.key - 1]); return true; } }
          if (/^[A-F]$/.test(k) && !e.shiftKey) { pick(k); return true; }
          return false;
        },
      };
    }

    /* — V/F with false phrase highlight — */
    function tfQ(q, card) {
      let stmt = mathHTML(q.statementHtml || '');
      if (q.falseHighlight && !q.correctBool) {
        const h = mathHTML(q.falseHighlight);
        const at = stmt.indexOf(h);
        if (at >= 0) stmt = stmt.slice(0, at) + `<mark class="bad">${h}</mark>` + stmt.slice(at + h.length);
      }
      card.insertAdjacentHTML('beforeend', `<div class="tf"><div class="tf-stmt">${stmt}</div>
        <div class="tf-row opts">${[['V', 'Verdadeiro'], ['F', 'Falso']].map(([k, t]) => `<button type="button" class="opt" data-k="${k}"><span class="l">${k}</span><span>${t}</span></button>`).join('')}</div></div>${explainHTML(q, false)}`);
      const wrap = $('.tf', card), box = $('.tf-row', card);
      function paint() {
        const a = A[q.id], done = !!(a && a.done);
        wrap.classList.toggle('done', done); box.classList.toggle('locked', done);
        const right = q.correctBool ? 'V' : 'F';
        $$('.opt', box).forEach((b) => { b.classList.remove('right', 'wrong'); if (!done) return; b.disabled = true; if (b.dataset.k === right) b.classList.add('right'); else if (b.dataset.k === a.pick) b.classList.add('wrong'); });
        $('.explain', card).classList.toggle('on', done);
      }
      function pick(k) { if (A[q.id] && A[q.id].done) return; record(q, { pick: k, correct: (k === 'V') === !!q.correctBool }); paint(); }
      box.addEventListener('click', (e) => { const b = e.target.closest('.opt'); if (b) pick(b.dataset.k); });
      paint();
      return { onKey(e) { const k = e.key.toUpperCase(); if ((k === 'V' || k === 'F') && !e.shiftKey) { pick(k); return true; } return false; } };
    }

    /* — Enade Asserção-Razão Studio — */
    function arQ(q, card) {
      const right = correctOf(q);
      let s = { I: null, II: null, J: null };
      const a0 = A[q.id];
      if (a0 && a0.done && a0.sel) s = Object.assign({}, a0.sel);
      card.insertAdjacentHTML('beforeend', `<div class="ar">
        <div class="ar-q">
          <div class="aslot" data-s="I"><div class="hd"><span class="mini-eyebrow">Asserção I</span><span class="mk"></span></div>
            <p class="tx">${mathHTML(q.assertion1)}</p>
            <div class="seg"><button type="button" class="sbtn" data-s="I" data-v="1"><kbd>V</kbd>Verdadeira</button><button type="button" class="sbtn" data-s="I" data-v="0"><kbd>F</kbd>Falsa</button></div></div>
          <div class="because na"><span class="pill-why">PORQUE</span><div class="seg"><button type="button" class="sbtn" data-s="J" data-v="1"><kbd>1</kbd>Justifica</button><button type="button" class="sbtn" data-s="J" data-v="0"><kbd>2</kbd>Não justifica</button></div><span class="mk"></span></div>
          <div class="aslot" data-s="II"><div class="hd"><span class="mini-eyebrow">Asserção II</span><span class="mk"></span></div>
            <p class="tx">${mathHTML(q.assertion2)}</p>
            <div class="seg"><button type="button" class="sbtn" data-s="II" data-v="1"><kbd>V</kbd>Verdadeira</button><button type="button" class="sbtn" data-s="II" data-v="0"><kbd>F</kbd>Falsa</button></div></div>
          <div class="seg" style="margin-top:12px"><button type="button" class="sbtn" data-act="ok" style="color:var(--mat)"><kbd>↵</kbd>Confirmar</button><button type="button" class="sbtn ghost" data-act="clr"><kbd>⌫</kbd>Limpar</button></div>
          <p class="ar-st" aria-live="polite"></p>
        </div>
        <div class="alts"><h4>Alternativas clássicas</h4>${Object.entries(AR_ALTS).map(([l, t]) => `<div class="alt" data-l="${l}"><span class="l">${l}</span><span>${t}</span></div>`).join('')}</div>
      </div>${explainHTML(q, false)}`);
      const box = $('.ar', card);
      const truth = { I: !!q.a1True, II: !!q.a2True, J: !!q.justifies };
      const locked = () => !!(A[q.id] && A[q.id].done);
      const both = () => s.I === true && s.II === true;
      const letter = () => arLetter(s.I, s.II, both() ? s.J : null);
      const focusSlot = () => (s.I == null ? 'I' : s.II == null ? 'II' : both() && s.J == null ? 'J' : null);
      function paint() {
        const L2 = letter(), f = focusSlot(), lk = locked();
        $$('.aslot', box).forEach((sl) => sl.classList.toggle('focus', !lk && f === sl.dataset.s));
        $('.because', box).classList.toggle('na', !both());
        $('.because', box).classList.toggle('focus', !lk && f === 'J');
        $$('[data-s][data-v]', box).forEach((b) => {
          b.classList.remove('sel', 'ok', 'no');
          const v = b.dataset.v === '1';
          if (s[b.dataset.s] === v) b.classList.add(lk ? (truth[b.dataset.s] === v ? 'ok' : 'no') : 'sel');
          b.disabled = lk;
        });
        $$('.aslot', box).forEach((sl) => { const m = $('.mk', sl), k = sl.dataset.s; m.className = 'mk'; m.textContent = ''; if (lk && s[k] != null) { const ok = s[k] === truth[k]; m.classList.add(ok ? 'ok' : 'no'); m.textContent = ok ? 'correto' : 'revise'; } });
        const jm = $('.because .mk', box); jm.className = 'mk'; jm.textContent = '';
        if (lk && both() && s.J != null && truth.I && truth.II) { const ok = s.J === truth.J; jm.classList.add(ok ? 'ok' : 'no'); jm.textContent = ok ? 'correto' : 'revise'; }
        const alts = $('.alts', box); alts.classList.toggle('live', !!L2 || lk);
        $$('.alt', box).forEach((x) => {
          x.classList.remove('match', 'right', 'wrong');
          if (lk) { if (x.dataset.l === right) x.classList.add('right'); else if (x.dataset.l === L2) x.classList.add('wrong'); }
          else if (x.dataset.l === L2) x.classList.add('match');
        });
        $('.ar-st', box).textContent = lk ? (L2 === right ? `Alternativa ${right}.` : `Você montou ${L2}; a correta é ${right}.`)
          : L2 ? `Sua combinação = alternativa ${L2}. Confirme com Enter.`
          : f === 'I' ? 'Comece julgando a Asserção I, sozinha.' : f === 'II' ? 'Agora julgue a Asserção II, sozinha.' : f === 'J' ? 'As duas são verdadeiras: a II justifica a I?' : '';
        $('.explain', card).classList.toggle('on', lk);
        $$('[data-act]', box).forEach((b) => { b.disabled = lk; b.style.opacity = lk ? 0.45 : ''; });
      }
      function set(slotK, v) {
        if (locked()) return;
        if (slotK === 'J' && !both()) return;
        s[slotK] = v;
        if (!both()) s.J = null;
        paint();
      }
      function setByKey(v) { const f = focusSlot() || 'II'; if (f === 'J') { nudgeEl($('.because', box)); return; } set(f, v); }
      function confirm() {
        const L2 = letter(); if (!L2 || locked()) { if (!L2) nudgeEl($('.ar-st', box)); return false; }
        record(q, { pick: L2, correct: L2 === right, sel: Object.assign({}, s) });
        paint(); return true;
      }
      box.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.act === 'ok') confirm();
        else if (b.dataset.act === 'clr') { if (!locked()) { s = { I: null, II: null, J: null }; paint(); } }
        else if (b.dataset.s) set(b.dataset.s, b.dataset.v === '1');
      });
      paint();
      return {
        onKey(e) {
          const k = e.key.toUpperCase();
          if ((k === 'V' || k === 'F') && !e.shiftKey) { setByKey(k === 'V'); return true; }
          if (k === '1' || k === '2') { set('J', k === '1'); return true; }
          if (e.key === 'Backspace') { if (!locked()) { s = { I: null, II: null, J: null }; paint(); } return true; }
          if (e.key === 'Enter' && !locked()) { confirm(); return true; }
          return false;
        },
      };
    }

    /* — Essay with rubric self-check + model answer — */
    function essayQ(q, card) {
      const a0 = A[q.id] || {};
      const crit = q.criteria || [];
      let st = { text: a0.text || '', open: !!a0.open, marks: a0.marks || {}, model: !!a0.model };
      card.insertAdjacentHTML('beforeend', `<div class="essay">
        <div>
          <textarea placeholder="${esc(q.placeholder || 'Escreva seu rascunho…')}" aria-label="Sua resposta dissertativa">${esc(st.text)}</textarea>
          <div class="essay-meta"><span class="wc tnum"></span>${q.targetWords ? `<span>· meta: ${esc(q.targetWords)} palavras</span>` : ''}<span class="sp"></span>
            <button type="button" class="sbtn" data-act="rub" style="color:var(--mat)">${svgI(IC.check)}Conferir rubrica<kbd>⌘↵</kbd></button></div>
        </div>
        <div class="rub"><div class="rub-head"><span class="mini-eyebrow">Rubrica da banca · autoavaliação</span><span class="mini-eyebrow rs"></span></div>
          ${crit.map((c, i) => `<div class="crit" data-c="${esc(c.id)}"><div class="ct"><span class="n">${i + 1}</span>${esc(c.label)}</div><div class="cd">${mathHTML(c.detail || '')}</div><div class="det"></div>
            <div class="row"><button type="button" class="sbtn" data-m="1">${svgI(IC.check)}Cobri</button><button type="button" class="sbtn" data-m="0">${svgI(IC.x)}Faltou</button></div></div>`).join('')}
          <div style="padding:10px 14px 14px"><button type="button" class="sbtn" data-act="model" style="width:100%;justify-content:center">${svgI(IC.book)}Ver resposta modelo</button></div>
        </div>
        <div class="model${st.model ? ' on' : ''}"><div class="model-in"><div class="model-pad"><span class="lb">Resposta modelo · padrão da banca</span>${mathHTML(q.modelAnswerHtml || '')}</div></div></div>
      </div>`);
      const ta = $('textarea', card), rub = $('.rub', card);
      const words = () => (ta.value.trim().match(/\S+/g) || []).length;
      function persist(done) {
        const prev = A[q.id] || {};
        const covered = crit.filter((c) => st.marks[c.id] === 1).length;
        A[q.id] = Object.assign({}, prev, { text: ta.value, open: st.open, marks: st.marks, model: st.model, covered, of: crit.length, done: !!(prev.done || done) });
        save(); if (done) { paintProg(); paintFoot(); }
      }
      function paint() {
        $('.wc', card).textContent = `${words()} palavra${words() === 1 ? '' : 's'}`;
        rub.classList.toggle('open', st.open);
        $$('.crit', card).forEach((el) => {
          const c = crit.find((x) => x.id === el.dataset.c);
          const det = $('.det', el);
          let hit = null;
          (c.keywords || []).some((kw) => { const m = ta.value.match(new RegExp(kw, 'i')); if (m) { hit = m[0]; return true; } return false; });
          det.classList.toggle('y', !!hit);
          det.textContent = c.keywords && c.keywords.length ? (hit ? `Encontrei no seu texto: “${hit}”` : 'Não encontrei esse ponto no seu rascunho.') : '';
          $$('[data-m]', el).forEach((b) => { b.classList.remove('ok', 'no'); if (st.marks[c.id] === +b.dataset.m) b.classList.add(+b.dataset.m ? 'ok' : 'no'); });
        });
        const n = crit.filter((c) => st.marks[c.id] === 1).length;
        $('.rs', card).textContent = st.open ? `${n} de ${crit.length} cobertos` : 'abre depois do rascunho';
        $('.model', card).classList.toggle('on', st.model);
      }
      function openRub() { st.open = true; persist(false); paint(); }
      ta.addEventListener('input', () => { paint(); persist(false); });
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openRub(); }
        if (e.key === 'Escape') { e.preventDefault(); ta.blur(); }
      });
      card.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.act === 'rub') openRub();
        else if (b.dataset.act === 'model') { st.model = true; st.open = true; persist(true); paint(); }
        else if (b.dataset.m != null) { const c = b.closest('.crit').dataset.c; st.marks[c] = +b.dataset.m; const all = crit.every((x) => st.marks[x.id] != null); persist(all); paint(); }
      });
      paint();
      return { onKey() { return false; } };
    }

    function renderQ() {
      paintProg();
      const q = Q[idx];
      slot.innerHTML = `<article class="qcard" aria-label="Questão ${idx + 1} de ${Q.length}">
        <div class="qtop"><span class="n">Questão ${pad2(idx + 1)} / ${pad2(Q.length)}</span>${q.badge ? `<span class="pill q">${esc(q.badge)}</span>` : ''}<span class="type">${esc(TYPE_LABEL[q.type] || '')}</span><span class="sp"></span></div>
        ${q.promptHtml ? `<div class="qprompt">${mathHTML(q.promptHtml)}</div>` : ''}
      </article>${footHTML()}`;
      const card = $('.qcard', slot);
      const fn = { mc: mcQ, 'enade-multi': mcQ, tf: tfQ, 'assertion-reason': arQ, 'essay-rubric': essayQ }[q.type] || mcQ;
      qctl = fn(q, card) || {};
      paintFoot();
    }

    function summary() {
      if (qctl && qctl.destroy) qctl.destroy();
      showSummary = true;
      const obj = Q.filter(isObjective);
      const score = obj.filter((q) => A[q.id] && A[q.id].correct).length;
      S.quiz.done = true; S.quiz.score = score; S.quiz.total = obj.length; S.quiz.at = Date.now();
      save(true);
      paintProg();
      const r = 48, C = 2 * Math.PI * r, frac = obj.length ? score / obj.length : 0;
      const nxt = nextLessonId(L.id);
      const msg = frac >= 0.85 ? 'Pronto para a prova neste tema.' : frac >= 0.6 ? 'Base firme. Revise os pontos abaixo antes da prova.' : 'Vale reler a lição no Modo Revisão e tentar de novo.';
      slot.innerHTML = `<section class="qsum" aria-label="Resultado do quiz">
        <div class="top-row">
          <div class="ring"><svg viewBox="0 0 112 112"><circle class="trk" cx="56" cy="56" r="${r}" fill="none" stroke-width="9"/><circle class="val" cx="56" cy="56" r="${r}" fill="none" stroke-width="9" pathLength="1" style="--off:${(1 - frac).toFixed(4)}"/></svg>
            <div class="lbl"><div>${score}/${obj.length}<small>objetivas</small></div></div></div>
          <div><span class="eyebrow" style="color:var(--mat)">Resultado · ${esc(L.code)}</span><h2 style="margin-top:8px">${esc(msg)}</h2>
            <p class="sub">${Math.round(frac * 100)}% de acerto nas objetivas${Q.some((q) => !isObjective(q)) ? ' · a dissertativa conta pela sua autoavaliação na rubrica' : ''}.</p></div>
        </div>
        <h3>Questão por questão</h3>
        <ul class="miss">${Q.map((q, i) => {
          const a = A[q.id] || {};
          const cls = !isObjective(q) ? 'es' : a.correct ? 'ok' : 'no';
          const label = textOf(q.promptHtml || q.statementHtml || q.assertion1 || '').slice(0, 120);
          const extra = !isObjective(q) ? ` · rubrica ${a.covered || 0}/${a.of || (q.criteria || []).length}` : a.correct ? '' : ` · resposta: ${correctOf(q)}`;
          return `<li class="${cls}">${svgI(cls === 'ok' ? IC.check : cls === 'no' ? IC.x : IC.pen)}<span><b>Q${i + 1}</b> · ${esc(label)}${label.length >= 120 ? '…' : ''}<span style="color:var(--text-muted)">${esc(extra)}</span></span><button type="button" data-q="${i}">Rever</button></li>`;
        }).join('')}</ul>
        <div class="acts">
          <a class="btn primary" href="#/lesson/${L.id}/revisao">${svgI(IC.book)}Modo Revisão<kbd>R</kbd></a>
          ${nxt ? `<a class="btn ghost" href="#/lesson/${nxt}">Próxima lição · ${esc(lessonMeta(nxt).code)}${svgI(IC.right)}</a>` : `<a class="btn ghost" href="#/home">Voltar à Trilha${svgI(IC.right)}</a>`}
          <button type="button" class="btn ghost" data-act="redo">${svgI(IC.replay)}Refazer o quiz</button>
        </div>
      </section>`;
    }

    function nudgeEl(x) { if (!x || reduced()) return; x.classList.remove('nudge'); void x.offsetWidth; x.classList.add('nudge'); setTimeout(() => x.classList.remove('nudge'), 400); }
    const onClick = (e) => {
      const qb = e.target.closest('[data-q]'); if (qb && (prog.contains(qb) || slot.contains(qb))) { goQ(+qb.dataset.q); return; }
      const nv = e.target.closest('[data-nav]');
      if (nv) { if (nv.dataset.nav === 'prev') { if (idx > 0) goQ(idx - 1); } else next(); return; }
      const rd = e.target.closest('[data-act="redo"]');
      if (rd) { Q.forEach((q) => delete A[q.id]); S.quiz.done = false; S.quiz.score = 0; save(true); goQ(0); }
    };
    $('.quiz', app).addEventListener('click', onClick);

    if (showSummary && allDone()) summary(); else { showSummary = false; renderQ(); }

    return {
      kind: 'quiz',
      onKey(e) {
        const key = e.key, k = key.length === 1 ? key.toLowerCase() : key;
        const t = e.target;
        const onButton = t && t !== document.body && t.closest && t.closest('button, a');
        if (k === 'r' && !e.shiftKey) { location.hash = `#/lesson/${L.id}/revisao`; return true; }
        if (key === 'Escape') { location.hash = `#/lesson/${L.id}`; return true; }
        if (showSummary) {
          if (key === 'Enter' && !onButton) { location.hash = `#/lesson/${L.id}/revisao`; return true; }
          return false;
        }
        if (qctl && qctl.onKey && qctl.onKey(e)) return true;
        if (key === 'Enter') {
          if (onButton) return false;
          const a = A[Q[idx].id];
          if (a && a.done) next(); else nudgeEl($('.qfoot .hint', slot));
          return true;
        }
        if (key === 'ArrowRight') { if (idx < Q.length - 1) goQ(idx + 1); else if (allDone()) summary(); return true; }
        if (key === 'ArrowLeft') { if (idx > 0) goQ(idx - 1); return true; }
        return false;
      },
      destroy() { save(true); },
    };
  }

  /* ════════════ MODO REVISÃO · Quadro-Resumo + Modo Apostila (Formato B) ════════════ */
  function RevisionView(L) {
    currentLesson = L;
    document.documentElement.dataset.axis = L.axis;
    document.title = `Revisão · ${L.code} · ${L.title} · the Companion`;
    const ax = axisOf(L.axis);
    const beats = L.beats || [];
    const rs = L.revisionSummary || {};
    const gl = L.glossary || {};
    const Q = (L.quiz && L.quiz.questions) || [];
    const S = LS(L.id);
    const curIdx = clamp(S.cur || 0, 0, Math.max(0, beats.length - 1));
    const maxIdx = clamp(S.max || 0, 0, Math.max(0, beats.length - 1));
    const hosts = [];
    const glEntries = Object.keys(gl).map((k) => Object.assign({ key: k }, gl[k])).sort((a, b) => String(a.pt).localeCompare(String(b.pt), 'pt-BR'));
    let revTab = 'board'; /* 'board' (Quadro-Resumo) | 'sheet' (Modo Apostila) */

    const IC_GRID = '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>';

    const answerText = (q) => {
      if (q.type === 'tf') return q.correctBool ? 'Verdadeiro' : 'Falso';
      if (q.type === 'assertion-reason') { const l = correctOf(q); return `${l} — ${AR_ALTS[l]}`; }
      if (q.type === 'essay-rubric') return 'Dissertativa: ' + (q.criteria || []).map((c) => c.label).join(' · ');
      const o = (q.options || []).find((x, i) => (x.key || LETTERS[i]) === q.correctKey);
      return `${q.correctKey}${o ? ' — ' + textOf(mathHTML(o.label)) : ''}`;
    };

    const summaryOf = (b) => {
      const cap = b.stage && b.stage.caption ? textOf(mathHTML(b.stage.caption)) : '';
      if (cap) return cap;
      const body = textOf(mathHTML(b.bodyHtml || ''));
      return body.slice(0, 140) + (body.length > 140 ? '…' : '');
    };

    app.innerHTML = `${lessonTop(L, 'rev')}
    <main class="rev" id="main">
      <div class="rev-tools" style="max-width:1180px">
        <div class="rev-seg" role="group" aria-label="Formato de revisão">
          <button type="button" data-rtab="board" aria-pressed="true">${svgI(IC_GRID)}Quadro-Resumo</button>
          <button type="button" data-rtab="sheet" aria-pressed="false">${svgI(IC.book)}Modo Apostila</button>
        </div>
        <span class="sp"></span>
        <button type="button" class="hbtn" data-act="print">${svgI(IC.print)}Imprimir</button>
        <a class="hbtn" href="#/lesson/${L.id}">${svgI(IC.study)}Voltar ao estudo<kbd>R</kbd></a>
      </div>

      <section class="rev-board-wrap" data-rpanel="board">
        <div class="rev-board-meta">
          <div>
            <div class="mini-eyebrow">${esc(ax.label)} · Lição ${esc(L.code)} ${(L.examRefs || []).map((q) => `· ${esc(q)}`).join(' ')}</div>
            <h1>${mathHTML(L.title)}</h1>
            <p>Clique em qualquer cartão para voltar direto àquele ponto da lição, ou alterne para o <b>Modo Apostila</b> para ler tudo linearmente e buscar com <kbd>⌘</kbd><kbd>F</kbd>.</p>
          </div>
        </div>
        <div class="rev-board">
          ${beats.map((b, i) => {
            const isCur = i === curIdx;
            const seen = i <= maxIdx;
            return `<button type="button" class="bcard${isCur ? ' cur' : ''}" data-jump="${i}">
              <div class="th"><div class="th-inner" data-bi="${i}"></div></div>
              <div class="bd">
                <div class="lb"><span>${pad2(i + 1)} · ${esc((b.stage && b.stage.figLabel) || b.eyebrow || KIND_LABEL[b.kind] || '')}</span><span class="sp"></span><span class="st${isCur ? ' cur' : ''}">${isCur ? 'Atual' : seen ? 'Visto' : ''}</span></div>
                <h5>${mathHTML(b.title)}</h5>
                <p>${esc(summaryOf(b))}</p>
              </div>
            </button>`;
          }).join('')}
        </div>
        ${(rs.traps || []).length ? `<div class="bcard-traps">
          <h2>Armadilhas da prova nesta lição</h2>
          <div class="tgrid">${rs.traps.map((t) => `<div class="titem"><b>${mathHTML(t.title)}</b><span>${mathHTML(t.body)}</span></div>`).join('')}</div>
        </div>` : ''}
      </section>

      <article class="sheet" data-axis="${esc(L.axis)}" data-rpanel="sheet" hidden>
        <div class="s-eyebrow">${esc(ax.label)} · Lição ${esc(L.code)} ${(L.examRefs || []).map((q) => `<span class="pill q">${esc(q)}</span>`).join('')}</div>
        <h1>${mathHTML(L.title)}</h1>
        ${L.subtitle ? `<p class="lede">${mathHTML(L.subtitle)}</p>` : ''}
        <div class="meta">${L.professor ? `<span>${esc(L.professor)}</span>` : ''}${L.estimatedMin ? `<span>${L.estimatedMin} min de estudo</span>` : ''}<span>${beats.length} seções</span>${Q.length ? `<span>${Q.length} questões no quiz</span>` : ''}</div>

        ${(rs.takeaways || []).length ? `<h2 class="sec">O essencial</h2><ol class="takeaways">${rs.takeaways.map((t) => `<li><span>${mathHTML(t)}</span></li>`).join('')}</ol>` : ''}
        ${(rs.traps || []).length ? `<div class="traps"><div class="hd">${svgI(IC.alert)}Armadilhas da prova</div><dl>${rs.traps.map((t) => `<div><dt>${mathHTML(t.title)}</dt><dd>${mathHTML(t.body)}</dd></div>`).join('')}</dl></div>` : ''}

        <h2 class="sec">A lição, do começo ao fim</h2>
        ${beats.map((b, i) => `<section class="sbeat" id="rv-${esc(b.id)}">
          <div class="num">${pad2(i + 1)} <span class="k${b.kind === 'trap' ? ' trap' : ''}">${esc(b.eyebrow || KIND_LABEL[b.kind] || '')}</span></div>
          <h3>${mathHTML(b.title)}</h3>
          <div class="prose">${mathHTML(b.bodyHtml || '')}</div>
          ${b.inlineCheck ? `<div class="scheck"><b>Check rápido:</b> ${mathHTML(b.inlineCheck.prompt || '')} <b>Resposta:</b> ${b.inlineCheck.type === 'tf' ? (b.inlineCheck.correct ? 'Verdadeiro' : 'Falso') : mathHTML((b.inlineCheck.options || [])[b.inlineCheck.correctIndex] && (typeof b.inlineCheck.options[b.inlineCheck.correctIndex] === 'string' ? b.inlineCheck.options[b.inlineCheck.correctIndex] : b.inlineCheck.options[b.inlineCheck.correctIndex].label))}. ${mathHTML(b.inlineCheck.feedbackCorrect || '')}</div>` : ''}
          ${b.deepDiveHtml ? `<div class="sdive"><span class="lb">Aprofundamento</span>${mathHTML(b.deepDiveHtml)}</div>` : ''}
          <div class="fig-slot" data-i="${i}"></div>
        </section>`).join('')}

        ${Q.length ? `<h2 class="sec">Gabarito comentado do quiz</h2><ul class="qindex">${Q.map((q, i) => `<li><b>Q${i + 1}${q.badge ? ' · ' + esc(q.badge) : ''}.</b> ${esc(textOf(mathHTML(q.promptHtml || q.statementHtml || q.assertion1 || '')).slice(0, 220))} <span class="a">Resposta: ${esc(answerText(q))}.</span> ${q.explanationHtml ? `<span style="color:#475569">${mathHTML(q.explanationHtml)}</span>` : ''}</li>`).join('')}</ul>` : ''}

        ${glEntries.length ? `<h2 class="sec">Glossário bilíngue · PT ↔ EN</h2>
        <table class="gl"><thead><tr><th>Português</th><th>English</th><th>Definição</th></tr></thead><tbody>
          ${glEntries.map((g) => `<tr><td>${esc(g.pt)}</td><td class="en">${esc(g.en)}</td><td class="df">${mathHTML(g.def || g.d || '')}</td></tr>`).join('')}
        </tbody></table>` : ''}
        <div class="sheet-foot"><span class="wordmark"><span class="the">the</span><span class="companion">Companion</span></span><span>${esc((CAT.exam || {}).title || 'Prova M8')} · ${esc((CAT.exam || {}).course || '')} · ${esc(ax.label)} ${esc(L.code)}</span></div>
      </article>
    </main>`;
    bindTop(app);

    /* bilingual inline gloss: term (en) */
    $$('.sheet .term[data-term]', app).forEach((t) => {
      const g = gl[t.dataset.term]; if (!g || !g.en) return;
      if (String(g.en).toLowerCase() === t.textContent.trim().toLowerCase()) return;
      t.insertAdjacentHTML('beforeend', `<span class="en-gloss"> (${esc(g.en)})</span>`);
    });

    /* keyword ink renders already drawn in the sheet */
    prepKw($('.sheet', app), true);

    /* mount live static thumbnails in Quadro-Resumo */
    $$('.th-inner', app).forEach((slotEl) => {
      const i = +slotEl.dataset.bi, b = beats[i];
      const lay = document.createElement('div');
      lay.className = 'stage-layer';
      lay.inert = true;
      slotEl.appendChild(lay);
      try { hosts.push(mountStageInto(lay, L, b, i, { mode: 'static', direction: 0, checkAnswer: { pick: (b.inlineCheck || {}).correctIndex, correct: true, static: true } })); }
      catch (e) { slotEl.innerHTML = ''; }
    });

    /* figures in Modo Apostila: mount lazily on first switch (or print) */
    let sheetFiguresMounted = false;
    function mountSheetFigures() {
      if (sheetFiguresMounted) return;
      sheetFiguresMounted = true;
      $$('.fig-slot', app).forEach((slotEl) => {
        const i = +slotEl.dataset.i, b = beats[i], sd = b.stage || {};
        const id = sd.id && typeof M8.STAGES[sd.id] === 'function' ? sd.id : '_default';
        const fn = M8.STAGES[id];
        if (fn.noFigure || sd.revision === false) return;
        if (id === '_default' && !sd.concept) return;
        const h = sd.figureHeight || fn.figureHeight || 360;
        const label = sd.figLabel || `FIG. ${pad2(i + 1)}`;
        slotEl.innerHTML = `<figure class="sfig"><div class="box${h === 'auto' ? ' auto' : ''}" ${h !== 'auto' ? `style="height:${+h}px"` : ''}><div class="stage-layer"></div></div>
          <figcaption class="cap"><span class="lb">${esc(label)}</span><span>${mathHTML(sd.caption || '')}</span></figcaption></figure>`;
        const lay = $('.stage-layer', slotEl);
        lay.inert = true;
        try { hosts.push(mountStageInto(lay, L, b, i, { mode: 'static', direction: 0, checkAnswer: { pick: (b.inlineCheck || {}).correctIndex, correct: true, static: true } })); }
        catch (e) { slotEl.innerHTML = ''; }
      });
    }

    function setRevTab(nextTab) {
      revTab = nextTab;
      $$('[data-rtab]', app).forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.rtab === nextTab)));
      $$('[data-rpanel]', app).forEach((p) => { p.hidden = p.dataset.rpanel !== nextTab; });
      if (nextTab === 'sheet') mountSheetFigures();
    }

    const onClick = (e) => {
      const tb = e.target.closest('[data-rtab]');
      if (tb) { setRevTab(tb.dataset.rtab); return; }
      const jmp = e.target.closest('[data-jump]');
      if (jmp) {
        const idx = +jmp.dataset.jump;
        S.cur = idx;
        S.max = Math.max(S.max || 0, idx);
        save(true);
        location.hash = `#/lesson/${L.id}`;
        return;
      }
      const p = e.target.closest('[data-act="print"]');
      if (p) { setRevTab('sheet'); setTimeout(() => window.print(), 60); }
    };
    app.addEventListener('click', onClick);
    window.scrollTo(0, 0);

    return {
      kind: 'rev',
      onKey(e) {
        const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (k === 'r' || e.key === 'Escape') { location.hash = `#/lesson/${L.id}`; return true; }
        return false;
      },
      destroy() { app.removeEventListener('click', onClick); hosts.forEach((h) => h.destroy()); hosts.length = 0; },
    };
  }

  /* ════════════ router ════════════ */
  let view = null;
  function parseHash() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    if (parts[0] === 'lesson' && parts[1]) return { name: parts[2] === 'quiz' ? 'quiz' : parts[2] === 'revisao' ? 'rev' : 'study', id: decodeURIComponent(parts[1]) };
    return { name: 'home' };
  }
  function route() {
    hideTip(); toggleHelp(false);
    if (view && view.destroy) { try { view.destroy(); } catch (e) { /* noop */ } }
    view = null;
    const r = parseHash();
    const L = r.id ? M8.LESSONS[r.id] : null;
    // lessons upgraded to Cinema v3 open their own page (old bookmarks keep working)
    const cin = r.id ? cinemaUrlOf(r.id) : null;
    if (cin && (r.name === 'study' || !L)) { location.replace(cin); return; }
    document.body.classList.toggle('locked', r.name === 'study' && !!L);
    if (r.name !== 'home' && !L) {
      if (r.id) toast('Essa lição ainda está em construção.');
      if (location.hash !== '#/home') { history.replaceState(null, '', '#/home'); }
      view = HomeView();
    } else if (r.name === 'study') view = StudyView(L);
    else if (r.name === 'quiz') view = QuizView(L);
    else if (r.name === 'rev') view = RevisionView(L);
    else view = HomeView();
    if (r.name !== 'study') window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ════════════ keyboard engine ════════════ */
  const isField = (t) => t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]');
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.isComposing) return;
    if (isField(e.target)) return;
    flashKey(e);
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key, k = key.length === 1 ? key.toLowerCase() : key;
    if (helpOpen) { if (key === 'Escape' || key === '?') { e.preventDefault(); toggleHelp(false); } return; }
    if (key === '?') { e.preventDefault(); toggleHelp(true); return; }
    if (key === 'Escape' && tipFor) { e.preventDefault(); hideTip(); return; }
    if (k === 't' && !e.shiftKey) { e.preventDefault(); toggleTheme(); return; }
    if (view && view.onKey && view.onKey(e)) e.preventDefault();
  });

  /* public surface (debug + other modules) */
  M8.engine = { route, mathHTML, renderMath, store: () => store, toast };

  route();
})();
