/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Formula UI («Monta e lê», variante E do Guilherme)
   ----------------------------------------------------------------------
   A boxed KaTeX formula that stays quiet at rest and unfolds in place:
   learner-paced ←/→ Dual FLIP assembly of the formula AND its colour-coded
   Portuguese reading, bidirectional hover spotlight, adaptive note line,
   zero layout shift. No chat composer in V1.

   Usage (from a stage renderer):
     const fx = M8.FormulaUI.mount(container, config);
     fx.step(+1) / fx.step(-1)  → boolean (true = handled, engine should not navigate)
     fx.isOpen() / fx.open(at) / fx.close() / fx.setActive(id) / fx.destroy()

   Config:
     {
       hello: 'Sentence above the box ($math$ allowed)',
       full:  'TeX of the fully assembled formula (with \htmlData{part=..,atom=..})',
       plain: 'Fallback TeX without \htmlData (optional)',
       steps: [{ tex, say: [nodes], why: 'note ($math$ ok)', signs: bool }],
       parts: { id: { tex, title, s, tone: 'ink'|'ochre'|'mat'|'slate'|'plum' } },
       top:   ['sum', ...]    // top-level groups (light-mode tinted pills)
       order: ['cov', ...]    // keyboard reading order (KaTeX puts denominators first)
       barTone: 'plum',       // fraction bar tone when coloured
       signs: { left, right, group } // optional ± pills (step.signs = true)
       readyDelay: 900,       // ms of «gerando» before the trigger arrives
       onActive: (id|null) => {}   // bidirectional sync with narrative
       static: false          // revision mode: assembled + reading, no controls
     }

   Builders: M8.FormulaUI.tex.{H, Pt, A, PA}   ·   M8.FormulaUI.say.{W, M, G}
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';

  const KX = { throwOnError: false, strict: 'ignore' };
  const KX_PARTS = { throwOnError: false, strict: 'ignore', trust: (c) => c.command === '\\htmlData' };
  const hasK = () => typeof window.katex !== 'undefined';
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const texCache = new Map();
  function texHTML(s) {
    if (!texCache.has(s)) {
      let out;
      try { out = hasK() ? katex.renderToString(s, KX) : `<span class="tex-fb">${esc(s)}</span>`; }
      catch (e) { out = `<span class="tex-fb">${esc(s)}</span>`; }
      texCache.set(s, out);
    }
    return texCache.get(s);
  }
  // inline $math$ + **bold** for notes
  const md = (s) => String(s).split(/(\$[^$]+\$)/).map((p) => (p.length > 1 && p[0] === '$' && p[p.length - 1] === '$'
    ? texHTML(p.slice(1, -1)) : p.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'))).join('');
  const plain = (s) => String(s).replace(/\$([^$]+)\$/g, '$1').replace(/\*\*/g, '');
  const svgI = (d, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  /* ── TeX builders: part = semantic hover group (nests), atom = FLIP-tracked token ── */
  const H = (attrs, body) => String.raw`\htmlData{${attrs}}{${body}}`;
  const Pt = (id, body) => H(`part=${id}`, body);
  const A = (id, body) => H(`atom=${id}`, body);
  const PA = (id, body) => H(`part=${id},atom=${id}`, body);
  /* ── Sentence builders: W word, M inline-math token, G coloured group ── */
  const W = (id, w, glue) => ({ id, w, glue });       // glue = punctuation stuck to previous word
  const M = (id, m, nb) => ({ id, m, nb });            // nb = no break before
  const G = (part, ...kids) => ({ part, kids });

  /* ── Shared FLIP engine (math atoms AND sentence word atoms) ── */
  const EASE_OPEN = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const EASE_CONTENT = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const EASE_STROKE = 'cubic-bezier(0.65, 0, 0.35, 1)';
  const ENTER = [
    { opacity: 0, filter: 'blur(0.75px)', transform: 'translateY(6px)' },
    { opacity: 1, filter: 'blur(0.15px)', transform: 'translateY(1px)', offset: 0.6 },
    { opacity: 1, filter: 'blur(0)', transform: 'none' },
  ];
  const snapshot = (root) => new Map([...root.querySelectorAll('[data-atom]')].map((x) => [x.dataset.atom, x.getBoundingClientRect()]));
  function ghostOut(clone, keep) {
    clone.querySelectorAll('[data-atom]').forEach((x) => { if (keep.has(x.dataset.atom)) x.style.visibility = 'hidden'; });
    clone.querySelectorAll('[data-part]').forEach((x) => { x.removeAttribute('tabindex'); x.dataset.gpart = x.dataset.part; x.removeAttribute('data-part'); });
    clone.setAttribute('aria-hidden', 'true');
    const a = clone.animate([{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(1px)' }], { duration: 340, easing: 'ease-out', fill: 'forwards' });
    a.onfinish = () => clone.remove();
  }
  function playIn(root, old, opts) {
    let entering = 0;
    root.querySelectorAll('[data-atom]').forEach((x) => {
      const id = x.dataset.atom, o = old.get(id), n = x.getBoundingClientRect();
      if (o) {
        const dx = o.left - n.left, dy = o.top - n.top;
        const sx = opts.scale && n.width ? o.width / n.width : 1;
        if (Math.abs(dx) + Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01) return;
        x.style.transformOrigin = '0 0';
        x.animate([{ transform: `translate(${dx}px, ${dy}px) scaleX(${sx})` }, { transform: 'none' }], { duration: 950, easing: EASE_OPEN });
      } else if (id === 'bar') {
        x.style.transformOrigin = '50% 50%';
        x.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 900, delay: 160, easing: EASE_STROKE, fill: 'backwards' });
      } else {
        x.animate(ENTER, { duration: 700, delay: (old.size ? 260 : 120) + entering++ * opts.stagger, easing: EASE_CONTENT, fill: 'backwards' });
      }
    });
  }
  const atomsOfTex = (tex) => new Set([...tex.matchAll(/atom=(\w+)/g)].map((m) => m[1]).concat(tex.includes('\\frac') ? ['bar'] : []));
  const toneVar = (tone) => `var(--c-${tone || 'ink'})`;

  function mount(container, cfg) {
    const STEPS = cfg.steps || [];
    const LAST = STEPS.length - 1;
    const P = cfg.parts || {};
    const TOP = new Set(cfg.top || []);
    const ORDER = cfg.order || Object.keys(P);
    const SIGNS = cfg.signs || null;
    const isStatic = !!cfg.static;
    const disposers = [];
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    const clearT = (t) => { if (t) { clearTimeout(t); timers.delete(t); } };
    const on = (target, ev, fn, opt) => { target.addEventListener(ev, fn, opt); disposers.push(() => target.removeEventListener(ev, fn, opt)); };

    const root = document.createElement('div');
    root.className = 'fx-col';
    root.innerHTML = `${cfg.hello ? `<p class="fx-hello">${md(cfg.hello)}</p>` : ''}
    <figure class="fx${isStatic ? ' static montage colored' : ''}" data-state="gerando" style="--c-bar:${toneVar(cfg.barTone || 'plum')}">
      <div class="fx-stage">
        <div class="fx-math"></div>
        ${SIGNS ? `<div class="fx-signs" aria-hidden="true">
          <span class="fx-sign" style="--pc:${toneVar((P[SIGNS.left] || {}).tone)}"><b><span>+</span></b></span>
          <span class="fx-sign" style="--pc:${toneVar((P[SIGNS.right] || {}).tone)}"><b><span>+</span></b></span>
          <span class="fx-sign res"><i>=</i><b><span>+</span></b></span>
        </div>` : ''}
      </div>
      <div class="fx-foot"></div>
      <svg class="fx-stroke" aria-hidden="true"><path pathLength="1"/></svg>
      <button type="button" class="fx-entry" aria-keyshortcuts="ArrowRight"><span class="lb">Ver passo a passo<kbd>→</kbd></span><span class="ico" aria-hidden="true"><svg class="spin" viewBox="0 0 24 24" fill="none" stroke-width="1.75"><circle class="trk" cx="12" cy="12" r="8"/><circle class="arc" cx="12" cy="12" r="8" pathLength="100" stroke-dasharray="28 100" stroke-linecap="round"/></svg>${svgI('<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>', 'list')}</span></button>
      <div class="fx-panel"><div class="fx-panel-in"><div class="fx-panel-pad">
        <div class="fx-rule"></div>
        <div class="fx-say"><p class="fx-sentence"></p></div>
        <div class="fx-note" aria-live="polite"><div class="fx-note-in"></div></div>
        <div class="fx-ctl">
          <div class="fx-steps">
            <button type="button" class="fx-btn fx-step fx-prev" aria-label="Passo anterior">${svgI('<path d="M15 6l-6 6 6 6"/>', '')}</button>
            <div class="fx-dots" role="group" aria-label="Passos">${STEPS.map((_, k) => `<button type="button" class="fx-dot" data-step="${k}" aria-label="Passo ${k + 1}"><i></i></button>`).join('')}</div>
            <button type="button" class="fx-btn fx-step fx-next" aria-label="Próximo passo">${svgI('<path d="M9 6l6 6-6 6"/>', '')}</button>
          </div>
          <div class="fx-hints" aria-hidden="true">
            <span class="fx-hint fx-key-hint"><kbd>←</kbd><kbd>→</kbd><span>para andar</span></span>
            <span class="fx-hint fx-ask-hint">${svgI('<path d="M5 3l6.5 16 2.2-6.8L20.5 10z"/>', '')}Passe o mouse num pedaço para ler</span>
          </div>
          <span class="sp"></span>
          <button type="button" class="fx-btn fx-close">${svgI('<path d="M6 6l12 12M18 6L6 18"/>', '')}Fechar</button>
        </div>
      </div></div></div>
    </figure>`;
    container.appendChild(root);

    const $ = (s) => root.querySelector(s);
    const fx = $('.fx'), stage = $('.fx-stage'), math = $('.fx-math'), signs = $('.fx-signs'), entry = $('.fx-entry');
    const panelIn = $('.fx-panel-in'), stroke = $('.fx-stroke'), strokePath = stroke.firstElementChild;
    const say = $('.fx-say'), sentence = $('.fx-sentence'), note = $('.fx-note'), noteIn = $('.fx-note-in');
    const prevBtn = $('.fx-prev'), nextBtn = $('.fx-next'), stepsBox = $('.fx-steps'), dots = [...root.querySelectorAll('.fx-dot')];
    panelIn.inert = !isStatic;
    if (isStatic) { $('.fx-ctl').remove(); entry.remove(); }

    let html = null;
    const partEl = (id) => html && html.querySelector && html.querySelector(`[data-part="${id}"]`);
    let mode = isStatic ? 'montage' : 'plain', step = -1, active = null, pinned = null, plainH = 0, state = 'gerando';
    let readyT = 0, peekT = 0, strokeAnims = [], signsT = 0, slowT = 0, clearSayT = 0, combo = 0;
    let destroyed = false;

    function paintParts(scope, attr) {
      scope.querySelectorAll(`[${attr}]`).forEach((x) => {
        const p = P[x.getAttribute(attr)];
        if (p) x.style.setProperty('--pc', toneVar(p.tone));
      });
    }

    function renderFormula(tex, opts) {
      opts = opts || {};
      const animate = opts.animate !== false && !reduced();
      if (!hasK()) { math.innerHTML = `<span class="tex-fb">${esc(plain('$' + (cfg.plain || cfg.full) + '$'))}</span>`; html = math; return; }
      const old = html && html !== math ? snapshot(html) : new Map();
      if (animate && html && html !== math) {
        const ghost = math.cloneNode(true); ghost.className = 'fx-ghost';
        stage.insertBefore(ghost, math); ghostOut(ghost, atomsOfTex(tex));
      }
      try { katex.render(tex, math, KX_PARTS); } catch (e) { math.textContent = cfg.plain || ''; }
      html = math.querySelector('.katex-html') || math;
      const bar = html.querySelector('.frac-line'); if (bar) bar.dataset.atom = 'bar';
      html.querySelectorAll('[data-part]').forEach((x) => {
        x.tabIndex = -1;
        if (TOP.has(x.dataset.part)) x.classList.add('tp');
        const p = P[x.dataset.part];
        if (p) { x.style.setProperty('--pc', toneVar(p.tone)); x.setAttribute('aria-label', plain(p.title)); }
      });
      if (opts.before) opts.before();
      if (animate) playIn(html, old, { stagger: 85, scale: true });
    }

    function sayHTML(nodes) {
      let pending = false;
      const firstLeaf = (n) => (n.kids ? firstLeaf(n.kids[0]) : n);
      const leaf = (n) => `<span class="w${n.glue ? ' gl' : ''}" data-atom="${n.id}">${n.m ? texHTML(n.m) : esc(n.w)}</span>`;
      const walk = (list) => {
        let out = '';
        for (let i = 0; i < list.length; i++) {
          const n = list[i];
          if (n.kids) {
            let pre = '';
            if (pending && !firstLeaf(n).glue) { pre = ' '; pending = false; }
            out += `${pre}<span class="ph${TOP.has(n.part) ? ' tp' : ''}" data-part="${n.part}">${walk(n.kids)}</span>`;
            continue;
          }
          const sep = n.glue ? '⁠' : pending ? ' ' : '';
          pending = true;
          let run = leaf(n);
          const single = run;
          while (list[i + 1] && !list[i + 1].kids && (list[i + 1].glue || list[i + 1].nb)) { const nx = list[++i]; run += (nx.glue ? '' : ' ') + leaf(nx); }
          out += sep + (run === single ? run : `<span class="nobr">${run}</span>`);
        }
        return out;
      };
      return walk(nodes);
    }
    const idsOf = (nodes, out) => { out = out || new Set(); nodes.forEach((n) => (n.kids ? idsOf(n.kids, out) : out.add(n.id))); return out; };
    const SAY = STEPS.map((s) => sayHTML(s.say || []));
    const SAY_IDS = STEPS.map((s) => idsOf(s.say || []));

    function renderSay(k, opts) {
      const animate = opts && opts.animate === false ? false : !reduced();
      const old = snapshot(sentence);
      if (animate && sentence.childNodes.length) {
        const ghost = sentence.cloneNode(true); ghost.classList.add('fx-sentence-ghost');
        Object.assign(ghost.style, { top: `${sentence.offsetTop}px`, left: `${sentence.offsetLeft}px`, width: `${sentence.offsetWidth}px` });
        say.appendChild(ghost); ghostOut(ghost, SAY_IDS[k] || new Set());
      }
      sentence.innerHTML = k < 0 ? '' : SAY[k];
      paintParts(sentence, 'data-part');
      if (animate) playIn(sentence, old, { stagger: 42, scale: false });
    }

    const stepNote = (k) => `<span class="pos">${k + 1} de ${STEPS.length}</span>${md(STEPS[k].why || '')}`;
    const labelNote = (id) => `<span class="sym">${texHTML(P[id].tex)}</span><b>${md(P[id].title)}.</b> ${md(P[id].s || '')}`;
    function reserve() {
      if (!STEPS.length) return;
      const m = document.createElement('div'); m.className = 'fx-measure';
      m.innerHTML = `<p class="fx-sentence">${SAY[LAST]}</p><div class="fx-note-in"></div>`;
      say.appendChild(m);
      say.style.minHeight = `${m.firstElementChild.offsetHeight + 14}px`;
      const n = m.lastElementChild; let h = 0;
      STEPS.map((_, k) => stepNote(k)).concat(Object.keys(P).map(labelNote)).forEach((t) => { n.innerHTML = t; h = Math.max(h, n.offsetHeight); });
      note.style.minHeight = `${h}px`;
      m.remove();
    }

    let noteKey = null;
    function setNote() {
      let key = null, body = '', part = null;
      if (active && P[active]) { key = `p:${active}`; body = labelNote(active); part = active; }
      else if (mode === 'montage' && step >= 0) { key = `s:${step}`; body = stepNote(step); }
      if (key === noteKey) return;
      const wasPart = noteKey && noteKey[0] === 'p';
      noteKey = key; noteIn.innerHTML = body;
      if (part) noteIn.style.setProperty('--pc', toneVar(P[part].tone)); else noteIn.style.removeProperty('--pc');
      if (reduced() || !key) return;
      if (part || wasPart) noteIn.animate([{ opacity: 0.25, transform: 'translateY(2px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: EASE_CONTENT });
      else noteIn.animate(ENTER, { duration: 600, delay: 240, easing: EASE_CONTENT, fill: 'backwards' });
    }

    function applyActive() {
      if (!html || !html.querySelectorAll) return;
      if (active && !partEl(active)) active = null;
      math.classList.toggle('dim', !!active); sentence.classList.toggle('dim', !!active);
      if (active) fx.dataset.active = active; else delete fx.dataset.active;
      fx.classList.toggle('den-on', !!active && active === cfg.barPart);
      html.querySelectorAll('[data-part]').forEach((p) => p.classList.toggle('on', p.dataset.part === active));
      sentence.querySelectorAll('.ph').forEach((p) => p.classList.toggle('on', p.dataset.part === active));
      fx.querySelectorAll('.pinned').forEach((x) => x.classList.remove('pinned'));
      if (pinned) {
        const a = partEl(pinned); if (a) a.classList.add('pinned');
        const b = sentence.querySelector(`.ph[data-part="${pinned}"]`); if (b) b.classList.add('pinned');
      }
    }
    let lastNotified;
    function setActive(id, fromOutside) {
      if (mode !== 'montage') id = null;
      if (!id && pinned) id = pinned;
      if (id === active) return;
      active = id; applyActive(); setNote();
      if (!fromOutside && cfg.onActive && lastNotified !== active) { lastNotified = active; try { cfg.onActive(active); } catch (e) { /* noop */ } }
    }
    function rovingTab() {
      if (!html || !html.querySelectorAll) return;
      const first = ORDER.find((id) => partEl(id));
      html.querySelectorAll('[data-part]').forEach((x) => { x.tabIndex = mode === 'montage' && x.dataset.part === first ? 0 : -1; });
    }

    /* true glyph rect (KaTeX struts distort getBoundingClientRect) */
    const range = document.createRange();
    function rectOf(x) {
      const s = stage.getBoundingClientRect();
      let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
      const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        if (!w.currentNode.textContent.trim()) continue;
        range.selectNodeContents(w.currentNode);
        for (const q of range.getClientRects()) { if (!q.width) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
      }
      if (l === Infinity) return { x: 0, y: 0, w: 0, h: 0 };
      return { x: l - s.left, y: t - s.top, w: r - l, h: b - t };
    }

    /* ± sign pills over the two factors */
    const COMBOS = (SIGNS && SIGNS.combos) || [['+', '+', '+'], ['−', '−', '+'], ['+', '−', '−'], ['−', '+', '−']];
    const signEls = signs ? [...signs.querySelectorAll('.fx-sign')] : [];
    function placeSigns() {
      if (!SIGNS || !partEl(SIGNS.left) || !partEl(SIGNS.right)) return;
      const s1 = rectOf(partEl(SIGNS.left)), s2 = rectOf(partEl(SIGNS.right));
      const g = partEl(SIGNS.group) ? rectOf(partEl(SIGNS.group)) : { x: s2.x, y: s2.y, w: s2.w, h: s2.h };
      const put = (x, a, b) => { x.style.transform = `translate(${Math.round(a)}px, ${Math.round(b)}px)`; };
      put(signEls[0], s1.x + s1.w / 2 - 10, s1.y - 30); put(signEls[1], s2.x + s2.w / 2 - 10, s2.y - 30); put(signEls[2], g.x + g.w + 10, g.y + g.h / 2 - 10);
    }
    function setCombo(k, animate) {
      combo = k; const c = COMBOS[k];
      signEls.forEach((x, i) => {
        const span = x.querySelector('b span');
        if (span.textContent === c[i]) return;
        const swap = () => { span.textContent = c[i]; };
        if (!animate) { swap(); return; }
        span.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-5px)' }], { duration: 150, delay: i === 2 ? 140 : 0, easing: 'ease-in', fill: 'forwards' })
          .onfinish = () => { swap(); span.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE_OPEN, fill: 'forwards' }); };
      });
    }
    function signsLoop(left) {
      clearT(signsT);
      if (!left || mode !== 'montage' || !STEPS[step] || !STEPS[step].signs || reduced()) return;
      signsT = later(() => { setCombo((combo + 1) % COMBOS.length, true); signsLoop(left - 1); }, combo === 0 ? 1300 : 1050);
    }
    function showSigns(onn) {
      if (!signs) return;
      clearT(signsT);
      if (onn) { setCombo(0, false); signs.classList.add('show'); signsLoop(COMBOS.length * 2); } else signs.classList.remove('show');
    }

    function syncControls() {
      dots.forEach((d, k) => { d.classList.toggle('done', mode === 'montage' && k < step); d.classList.toggle('cur', k === step); d.setAttribute('aria-current', k === step ? 'step' : 'false'); });
      prevBtn.setAttribute('aria-disabled', String(step <= 0)); nextBtn.setAttribute('aria-disabled', String(step >= LAST));
    }
    function goTo(k, opts) {
      opts = opts || {};
      step = k;
      const anim = opts.animate !== false;
      renderFormula(STEPS[k].tex, { animate: anim, before: () => { if (STEPS[k].signs) placeSigns(); } });
      renderSay(k, { animate: anim });
      applyActive(); rovingTab(); showSigns(!!STEPS[k].signs); syncControls(); setNote();
    }
    function nudge(dir) { if (reduced()) return; (mode === 'montage' ? stepsBox : entry).animate([{ transform: 'none' }, { transform: `translateX(${dir * 3}px)` }, { transform: 'none' }], { duration: 260, easing: EASE_CONTENT }); }
    function stepBy(dir) {
      if (mode !== 'montage') return;
      const k = step + dir;
      if (k < 0 || k > LAST) { nudge(dir); return; }
      fx.classList.add('stepped'); goTo(k);
    }
    function slowColor() { fx.classList.add('slow'); clearT(slowT); slowT = later(() => fx.classList.remove('slow'), 1000); }

    function open(at, opts) {
      opts = opts || {};
      if (!hasK() || !STEPS.length || isStatic) return false;
      if (state !== 'pronto') setPronto({ arrive: false });
      clearT(clearSayT);
      stage.style.minHeight = '';
      plainH = stage.offsetHeight;
      stage.style.minHeight = `${plainH}px`; void stage.offsetHeight; stage.style.minHeight = `${plainH + 30}px`;
      mode = 'montage';
      if (opts.animate !== false) slowColor();
      fx.classList.add('montage', 'colored');
      panelIn.inert = false; entry.inert = true;
      clearArrival();
      sentence.innerHTML = '';
      reserve();
      step = -1;
      goTo(Math.max(0, Math.min(LAST, at || 0)), { animate: opts.animate });
      return true;
    }
    function close(opts) {
      opts = opts || {};
      if (mode !== 'montage' || isStatic) return;
      const from = step;
      pinned = null; setActive(null);
      mode = 'plain'; showSigns(false); step = -1;
      if (!opts.instant) slowColor();
      fx.classList.remove('montage', 'colored', 'kbd', 'stepped');
      panelIn.inert = true; entry.inert = false;
      stage.style.minHeight = plainH ? `${plainH}px` : '';
      if (from !== LAST || opts.instant) renderFormula(cfg.full, { animate: !opts.instant });
      rovingTab(); syncControls();
      noteKey = null;
      clearT(clearSayT);
      if (opts.instant || reduced()) { sentence.innerHTML = ''; noteIn.innerHTML = ''; }
      else clearSayT = later(() => { sentence.innerHTML = ''; noteIn.innerHTML = ''; }, 450);
    }

    /* gerando → pronto: border stroke arrival + label peek */
    function setGerando() { clearT(readyT); clearArrival(); state = 'gerando'; fx.dataset.state = state; entry.setAttribute('aria-busy', 'true'); entry.setAttribute('aria-disabled', 'true'); entry.setAttribute('aria-label', 'Preparando o passo a passo'); }
    function setPronto(o) {
      clearT(readyT); state = 'pronto'; fx.dataset.state = state;
      entry.removeAttribute('aria-busy'); entry.removeAttribute('aria-disabled'); entry.setAttribute('aria-label', 'Ver passo a passo (→)');
      if ((!o || o.arrive !== false) && !reduced() && mode === 'plain') arrival();
    }
    function strokeD() {
      const w = fx.offsetWidth, h = fx.offsetHeight, r = 11.5, e = 0.5, x0 = w - 1 - 16 - 14;
      return `M${x0} ${h - e}H${r + e}A${r} ${r} 0 0 1 ${e} ${h - r - e}V${r + e}A${r} ${r} 0 0 1 ${r + e} ${e}`
        + `H${w - r - e}A${r} ${r} 0 0 1 ${w - e} ${r + e}V${h - r - e}A${r} ${r} 0 0 1 ${w - r - e} ${h - e}Z`;
    }
    function arrival() {
      clearArrival();
      if (!fx.offsetWidth) return;
      strokePath.setAttribute('d', strokeD());
      strokeAnims = [
        strokePath.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1300, easing: EASE_STROKE, fill: 'forwards' }),
        stroke.animate([{ opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 1, offset: 0.62 }, { opacity: 0 }], { duration: 2100, easing: 'linear', fill: 'forwards' }),
      ];
      peekT = later(() => { entry.classList.add('peek'); peekT = later(() => entry.classList.remove('peek'), 2500); }, 280);
    }
    function clearArrival() { clearT(peekT); entry.classList.remove('peek'); strokeAnims.forEach((a) => a.cancel()); strokeAnims = []; }

    /* events */
    if (!isStatic) {
      on(entry, 'click', () => { if (state === 'pronto') open(0); });
      on($('.fx-close'), 'click', () => close());
      on(prevBtn, 'click', () => stepBy(-1));
      on(nextBtn, 'click', () => stepBy(1));
      dots.forEach((d, k) => on(d, 'click', () => { if (k === step) return; fx.classList.add('stepped'); goTo(k); }));
      on($('.fx-ctl'), 'mousedown', (e) => { if (e.target.closest('button')) e.preventDefault(); });
    }
    const innermost = (e, sel) => e.target.closest && e.target.closest(sel);
    on(math, 'pointerover', (e) => { const p = innermost(e, '[data-part]'); setActive(p ? p.dataset.part : null); if (p) fx.classList.add('learned'); });
    on(math, 'pointerleave', () => { if (!fx.classList.contains('kbd')) setActive(null); });
    on(sentence, 'pointerover', (e) => { const p = innermost(e, '.ph'); setActive(p ? p.dataset.part : null); if (p) fx.classList.add('learned'); });
    on(sentence, 'pointerleave', () => setActive(null));
    const togglePin = (id) => { pinned = pinned === id ? null : id; active = null; setActive(pinned || id); };
    on(math, 'click', (e) => { const p = mode === 'montage' && innermost(e, '[data-part]'); if (p) togglePin(p.dataset.part); });
    on(sentence, 'click', (e) => { const p = innermost(e, '.ph'); if (p) togglePin(p.dataset.part); });
    on(math, 'mousedown', (e) => { if (e.target.closest('[data-part]')) e.preventDefault(); });
    on(sentence, 'mousedown', (e) => { if (e.target.closest('.ph')) e.preventDefault(); });
    on(math, 'focusin', (e) => { const x = e.target.closest('[data-part]'); if (!x || mode !== 'montage') return; fx.classList.toggle('kbd', x.matches(':focus-visible')); setActive(x.dataset.part); });
    on(math, 'focusout', (e) => { if (e.relatedTarget && math.contains(e.relatedTarget)) return; fx.classList.remove('kbd'); if (!math.matches(':hover')) setActive(null); });
    on(fx, 'keydown', (e) => {
      const x = e.target.closest && e.target.closest('.katex-html [data-part]'); if (!x) return;
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); togglePin(x.dataset.part); return; }
      if (e.key !== 'Tab') return;
      const present = ORDER.filter((id) => partEl(id));
      const nx = present[present.indexOf(x.dataset.part) + (e.shiftKey ? -1 : 1)];
      if (!nx) return;
      e.preventDefault(); partEl(nx).focus();
    });

    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { if (step >= 0 && STEPS[step] && STEPS[step].signs) placeSigns(); });
      ro.observe(stage);
    }
    const onResize = () => { if (mode === 'montage' && !destroyed) reserve(); };
    on(window, 'resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!destroyed) onResize(); });

    /* boot */
    if (isStatic) {
      renderFormula(cfg.full, { animate: false });
      sentence.innerHTML = SAY[LAST] || '';
      paintParts(sentence, 'data-part');
      step = LAST;
    } else {
      renderFormula(cfg.full, { animate: false });
      rovingTab(); syncControls();
      if (!hasK() || !STEPS.length) entry.style.display = 'none';
      setGerando();
      readyT = later(() => setPronto(), reduced() ? 0 : (cfg.readyDelay == null ? 900 : cfg.readyDelay));
    }

    return {
      el: root,
      isOpen: () => mode === 'montage' && !isStatic,
      isReady: () => state === 'pronto',
      getStep: () => step,
      open: (at, o) => open(at, o),
      close: (o) => close(o),
      setActive: (id) => { if (mode === 'montage') { active = null; setActive(id && partEl(id) ? id : null, true); } },
      /* Keyboard delegation for engine.js: returns true when the key was consumed */
      step(dir) {
        if (isStatic) return false;
        if (dir > 0) {
          if (mode === 'montage') { stepBy(1); return true; }
          if (state === 'pronto') { open(0); return true; }
          nudge(1); return true;
        }
        if (mode === 'montage') { if (step <= 0) close(); else stepBy(-1); return true; }
        return false;
      },
      escape() {
        if (mode !== 'montage' || isStatic) return false;
        if (pinned) { pinned = null; active = null; setActive(null); return true; }
        if (fx.classList.contains('kbd') && math.contains(document.activeElement)) { document.activeElement.blur(); setActive(null); return true; }
        close(); return true;
      },
      destroy() {
        destroyed = true;
        timers.forEach(clearTimeout); timers.clear();
        clearArrival();
        disposers.forEach((d) => d());
        if (ro) ro.disconnect();
        root.remove();
      },
    };
  }

  window.M8.FormulaUI = { mount, tex: { H, Pt, A, PA }, say: { W, M, G }, texHTML, md };
})();
