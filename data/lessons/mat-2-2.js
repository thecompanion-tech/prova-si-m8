/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 2.2 · PCA & Covariância (Q10 · ponte Q22)
   Ported from Prototype B (Split-Stage Studio). Registers the lesson in
   M8.LESSONS['mat-2-2'] and its bespoke stages in M8.STAGES:
     mat-2-2-world   (states: redundancy · bet · signs — same points morph)
     mat-2-2-formula (Guilherme's Variant-E Formula UI via M8.FormulaUI)
     mat-2-2-lab     (6 draggable points, live Σ, λ, PC1/PC2)
     mat-2-2-zero    (Cov = 0 with perfect dependence: the parabola)
     mat-2-2-scree   (Q10 explained-variance table + scree, P = raw scale)
     mat-2-2-scale   (raw-scale pipeline, P = standardize)
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';
  const M8 = window.M8;

  /* ════════════ helpers ════════════ */
  const $ = (s, r) => r.querySelector(s);
  const $$ = (s, r) => [...r.querySelectorAll(s)];
  const svgNS = 'http://www.w3.org/2000/svg';
  const MINUS = '−';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const fmt = (x, d) => {
    d = d == null ? 1 : d;
    const s = Math.abs(x).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (x < 0 && Math.abs(x) >= 0.5 * Math.pow(10, -d) ? MINUS : '') + s;
  };
  const fmtS = (x, d) => (x > 0.5 * Math.pow(10, -(d == null ? 1 : d)) ? '+' : '') + fmt(x, d);
  const svgI = (d, cls, extra) => `<svg class="${cls || 'ic'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${d}</svg>`;
  const IC = {
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    replay: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  };
  function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  let uid = 0;
  const tex = (s) => (M8.FormulaUI ? M8.FormulaUI.texHTML(s) : s);
  const T = (key, word) => `<span class="term" data-term="${key}" tabindex="0">${word}</span>`;
  const K = (k) => `<kbd>${k}</kbd>`;
  const S = (key, tone, html) => `<span class="sync" data-sync="${key}" data-tone="${tone}">${html}</span>`;
  /* timer bag: every timeout is cancelled on cleanup */
  function timerBag(staticMode) {
    const list = new Set();
    return {
      add(fn, ms) { if (staticMode) { fn(); return 0; } const t = setTimeout(() => { list.delete(t); fn(); }, ms); list.add(t); return t; },
      clear() { list.forEach(clearTimeout); list.clear(); },
    };
  }

  /* ════════════ shared data ════════════ */
  // 12 alunos: horas × páginas (r ≈ 0,87) · 6 alunos: horas × nota (dados da variante C do Guilherme)
  const HP = { h: [2, 3, 3.5, 4, 5, 5.5, 6, 7, 7.5, 8, 9, 10], p: [60, 40, 90, 55, 70, 115, 85, 140, 100, 120, 175, 150] };
  const HN = { h: [2, 4, 5, 7, 8, 10], n: [4.5, 5.0, 6.5, 6.0, 8.0, 9.0] };
  function stats2(x, y) {
    const n = x.length, mx = mean(x), my = mean(y);
    let sxx = 0, syy = 0, sxy = 0;
    for (let i = 0; i < n; i++) { const dx = x[i] - mx, dy = y[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
    const vx = sxx / (n - 1), vy = syy / (n - 1), c = sxy / (n - 1);
    const tr = (vx + vy) / 2, det = Math.sqrt(((vx - vy) / 2) ** 2 + c * c);
    return { n, mx, my, vx, vy, c, sx: Math.sqrt(vx), sy: Math.sqrt(vy), r: c / Math.sqrt(vx * vy || 1), l1: tr + det, l2: tr - det, th: 0.5 * Math.atan2(2 * c, vx - vy) };
  }
  const ST_HP = stats2(HP.h, HP.p);
  const ST_HN = stats2(HN.h, HN.n);
  const BET_PCT = { 1: 50, 2: 50, 3: Math.round((1 + ST_HP.r) / 2 * 100) };

  /* ══════════════════════════════════════════════════════════════════════
     STAGE · mat-2-2-world — the same points morph across beats 1 → 2 → 3
     ══════════════════════════════════════════════════════════════════════ */
  M8.STAGES['mat-2-2-world'] = function renderWorld(container, ctx) {
    const STATIC = ctx.mode === 'static';
    const reduced = () => ctx.api.reducedMotion;
    container.classList.add('fill');
    const id = 'w' + (++uid);
    const VW = 640, VH = 440, PL = { l: 64, r: 616, t: 22, b: 398 };
    const cx0 = 340, cy0 = 210, NP = 40;
    const R = rng(7);
    const cloud = [];
    for (let i = 0; i < NP; i++) { const t = clamp(gauss(R) * 0.95, -2.1, 2.1), e = gauss(R) * 0.2; cloud.push({ t, e }); }
    const s0 = 88, c45 = Math.SQRT1_2;
    const P0 = cloud.map(({ t, e }) => [cx0 + (t * c45 - e * c45) * s0, cy0 - (t * c45 + e * c45) * s0]);
    const P0proj = cloud.map(({ t }) => [cx0 + t * c45 * s0, cy0 - t * c45 * s0]);
    const vt = mean(cloud.map((c) => c.t * c.t)), ve = mean(cloud.map((c) => c.e * c.e));
    const keep0 = Math.round(vt / (vt + ve) * 100);
    const s1 = 88;
    const Z1 = HP.h.map((h, i) => [(h - ST_HP.mx) / ST_HP.sx, (HP.p[i] - ST_HP.my) / ST_HP.sy]);
    const P1 = Z1.map(([zx, zy]) => [cx0 + zx * s1, cy0 - zy * s1]);
    const proj1 = (k, i) => {
      const [zx, zy] = Z1[i];
      if (k === 1) return [cx0 + zx * s1, cy0];
      if (k === 2) return [cx0, cy0 - zy * s1];
      const t = (zx + zy) / 2; return [cx0 + t * s1, cy0 - t * s1];
    };
    const hx = (h) => cx0 + (h - ST_HP.mx) / ST_HP.sx * s1;
    const py = (p) => cy0 - (p - ST_HP.my) / ST_HP.sy * s1;
    const X2 = (h) => PL.l + (h / 12) * (PL.r - PL.l);
    const Y2 = (n) => PL.b - ((n - 3) / 7) * (PL.b - PL.t);
    const P2 = HN.h.map((h, i) => [X2(h), Y2(HN.n[i])]);
    const MX = X2(ST_HN.mx), MY = Y2(ST_HN.my);
    const D2 = HN.h.map((h, i) => [h - ST_HN.mx, HN.n[i] - ST_HN.my]);
    const prod2 = D2.map(([a, b]) => a * b);
    const quad = (i) => { const [a, b] = D2[i]; if (!a || !b) return 'z'; return a > 0 && b > 0 ? 'pp' : a < 0 && b < 0 ? 'mm' : 'pm'; };
    const tick = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    let ax0 = '', ax1 = '', ax2 = '';
    for (let k = -2; k <= 2; k++) ax0 += `<line class="grid" x1="${cx0 + k * s0}" y1="${PL.t}" x2="${cx0 + k * s0}" y2="${PL.b}"/><line class="grid" x1="${PL.l}" y1="${cy0 - k * s0}" x2="${PL.r}" y2="${cy0 - k * s0}"/>`;
    ax0 += tick(PL.l, PL.b, PL.r, PL.b) + tick(PL.l, PL.t, PL.l, PL.b);
    ax0 += `<text class="ttl" x="${cx0}" y="${PL.b + 30}" text-anchor="middle">coluna 37 · gasto no cartão (padronizado)</text>`;
    ax0 += `<text class="ttl" transform="translate(${PL.l - 22} ${cy0}) rotate(-90)" text-anchor="middle">coluna 38 · ticket médio (padronizado)</text>`;
    [2, 4, 6, 8, 10].forEach((h) => { ax1 += `<line class="grid" x1="${hx(h)}" y1="${PL.t}" x2="${hx(h)}" y2="${PL.b}"/><text x="${hx(h)}" y="${PL.b + 16}" text-anchor="middle">${h}</text>`; });
    [50, 100, 150].forEach((p) => { ax1 += `<line class="grid" x1="${PL.l}" y1="${py(p)}" x2="${PL.r}" y2="${py(p)}"/><text x="${PL.l - 8}" y="${py(p) + 4}" text-anchor="end">${p}</text>`; });
    ax1 += tick(PL.l, PL.b, PL.r, PL.b) + tick(PL.l, PL.t, PL.l, PL.b);
    ax1 += `<text class="ttl" x="${cx0}" y="${PL.b + 34}" text-anchor="middle">horas estudadas na semana</text>`;
    ax1 += `<text class="ttl" transform="translate(${PL.l - 36} ${cy0}) rotate(-90)" text-anchor="middle">páginas lidas</text>`;
    [0, 2, 4, 6, 8, 10, 12].forEach((h) => { ax2 += `<line class="grid" x1="${X2(h)}" y1="${PL.t}" x2="${X2(h)}" y2="${PL.b}"/><text x="${X2(h)}" y="${PL.b + 16}" text-anchor="middle">${h}</text>`; });
    [4, 5, 6, 7, 8, 9, 10].forEach((n) => { ax2 += `<line class="grid" x1="${PL.l}" y1="${Y2(n)}" x2="${PL.r}" y2="${Y2(n)}"/><text x="${PL.l - 8}" y="${Y2(n) + 4}" text-anchor="end">${n}</text>`; });
    ax2 += tick(PL.l, PL.b, PL.r, PL.b) + tick(PL.l, PL.t, PL.l, PL.b);
    ax2 += `<text class="ttl" x="${cx0}" y="${PL.b + 34}" text-anchor="middle">horas de estudo · a₁</text>`;
    ax2 += `<text class="ttl" transform="translate(${PL.l - 34} ${cy0}) rotate(-90)" text-anchor="middle">nota na prova · a₂</text>`;
    const LL = 172;
    const cands = [
      { k: 1, x1: PL.l + 8, y1: cy0, x2: PL.r - 8, y2: cy0, lx: PL.r - 8, ly: cy0 - 9, a: 'end', t: '1 · só horas' },
      { k: 2, x1: cx0, y1: PL.t + 4, x2: cx0, y2: PL.b - 4, lx: cx0 + 9, ly: PL.t + 14, a: 'start', t: '2 · só páginas' },
      { k: 3, x1: cx0 - LL, y1: cy0 + LL, x2: cx0 + LL, y2: cy0 - LL, lx: cx0 + LL + 6, ly: cy0 - LL + 4, a: 'start', t: '3 · diagonal' },
    ];
    container.innerHTML = `<div class="fitbox"><div class="figbox" style="--ar:${VW}/${VH}">
      <svg class="world" viewBox="0 0 ${VW} ${VH}" data-b="0" role="img" aria-label="Gráfico de dispersão do palco" style="--hatch:url(#hatch-${id})">
        <defs>
          <pattern id="hatch-${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="hatch-line"/></pattern>
          <clipPath id="clip-${id}"><rect x="${PL.l}" y="${PL.t}" width="${PL.r - PL.l}" height="${PL.b - PL.t}"/></clipPath>
        </defs>
        <g class="wgrp b0 ax">${ax0}</g><g class="wgrp b1 ax">${ax1}</g><g class="wgrp b2 ax">${ax2}</g>
        <g class="wgrp b0"><g class="res"></g>
          <line class="axline pc1" pathLength="1" x1="${cx0 - 2.3 * s0 * c45}" y1="${cy0 + 2.3 * s0 * c45}" x2="${cx0 + 2.3 * s0 * c45}" y2="${cy0 - 2.3 * s0 * c45}"/>
          <text class="pc1t" x="${cx0 + 2.3 * s0 * c45 + 8}" y="${cy0 - 2.3 * s0 * c45 + 4}" style="font:700 11px var(--font);letter-spacing:.06em;fill:var(--mat);opacity:0">PC1</text></g>
        <g class="wgrp b1">${cands.map((c) => `<line class="cand" data-k="${c.k}" x1="${c.x1}" y1="${c.y1}" x2="${c.x2}" y2="${c.y2}"/><text class="candl" data-k="${c.k}" x="${c.lx}" y="${c.ly}" text-anchor="${c.a}">${c.t}</text>`).join('')}<g class="prls"></g><g class="prjs"></g></g>
        <g class="wgrp b2"><g class="rects" clip-path="url(#clip-${id})"></g>
          <line class="mean mh" x1="${PL.l}" y1="${MY}" x2="${PL.r}" y2="${MY}"/><line class="mean mv" x1="${MX}" y1="${PL.t}" x2="${MX}" y2="${PL.b}"/>
          <text class="q pos" data-q="pp" x="${PL.r - 12}" y="${PL.t + 20}" text-anchor="end">+ · +</text>
          <text class="q neg" data-q="mp" x="${PL.l + 12}" y="${PL.t + 20}">${MINUS} · +</text>
          <text class="q pos" data-q="mm" x="${PL.l + 12}" y="${PL.b - 12}">${MINUS} · ${MINUS}</text>
          <text class="q neg" data-q="pm" x="${MX + 12}" y="${PL.b - 12}">+ · ${MINUS}</text>
          <text x="${MX + 6}" y="${PL.t + 38}" style="font:600 11px var(--font);fill:var(--text-secondary)">ā₁ = 6 h</text>
          <text x="${PL.l + 10}" y="${MY - 7}" style="font:600 11px var(--font);fill:var(--text-secondary)">ā₂ = 6,5</text></g>
        <g class="pts"></g>
      </svg>
      <div class="ov wov off w0" style="right:1.5%;bottom:11%"><div class="readout"><div class="from"><s>2 colunas</s>${svgI(IC.right, 'ic', 'style="width:13px;height:13px"')}<span>1 eixo</span></div><div class="big tnum">${keep0}%<span class="u">da variância preservada</span></div>
        ${STATIC ? '' : `<button type="button" class="sbtn ghost" data-act="replay" style="margin:6px 0 -4px -8px;font-size:11.5px">${svgI(IC.replay)}Rever<kbd>Espaço</kbd></button>`}</div></div>
      <div class="ov wov off w1" style="left:12%;top:4%"><div class="panel" style="padding:12px"><div class="bet-wait">Guardar <b>um único número</b> por aluno. Qual régua preserva mais a diferença entre eles? Aposte na narrativa com ${K('1')} ${K('2')} ${K('3')}.</div>
        <div class="bet-view" hidden><div class="mini-eyebrow" style="margin-bottom:2px">Comparar projeções</div>
          ${[1, 2, 3].map((k) => `<button type="button" class="sbtn" data-k="${k}"><kbd>${k}</kbd>${['Só horas', 'Só páginas', 'A diagonal'][k - 1]}</button>`).join('')}</div></div></div>
      <div class="ov wov off w1m" style="right:1.5%;bottom:11%"><div class="panel meters"><div class="mini-eyebrow" style="margin-bottom:8px">Variância preservada</div>
        ${[1, 2, 3].map((k) => `<div class="meter${k === 3 ? ' best' : ''}" data-k="${k}"><span class="lbl">${['Horas', 'Páginas', 'Diagonal'][k - 1]}</span><span class="tr"><i></i></span><span class="v tnum">${BET_PCT[k]}%</span></div>`).join('')}</div></div>
      <div class="ov wov off w2" style="right:1.5%;bottom:10%"><div class="panel tally"><table><thead><tr><th>aluno</th><th>Δ horas</th><th>Δ nota</th><th>produto</th></tr></thead><tbody>
        ${D2.map(([a, b], i) => `<tr data-i="${i}" class="pend ${prod2[i] > 0 ? 'p' : prod2[i] < 0 ? 'n' : ''}"><td>${i + 1}</td><td>${fmtS(a, 0)}</td><td>${fmtS(b, 1)}</td><td class="pr">${fmtS(prod2[i], 1)}</td></tr>`).join('')}
        </tbody></table><div class="sum pend"><span>Σ = ${fmt(prod2.reduce((s, v) => s + v, 0), 1)} ÷ (6 ${MINUS} 1)</span><b>Cov = ${fmt(ST_HN.c, 1)}</b></div></div></div>
    </div></div>`;
    const svg = $('svg', container), gPts = $('.pts', svg), gRes = $('.res', svg), gPrl = $('.prls', svg), gPrj = $('.prjs', svg), gRects = $('.rects', svg);
    const pc1 = $('.pc1', svg), pc1t = $('.pc1t', svg);
    const pts = [], prj = [], prl = [], res = [], rects = [];
    for (let i = 0; i < NP; i++) {
      const c = document.createElementNS(svgNS, 'circle'); c.setAttribute('r', '1'); c.setAttribute('class', 'pt'); c.setAttribute('vector-effect', 'non-scaling-stroke'); gPts.appendChild(c); pts.push(c);
      const l = document.createElementNS(svgNS, 'line'); l.setAttribute('class', 'prl'); l.style.opacity = 0; gRes.appendChild(l); res.push(l);
    }
    for (let i = 0; i < 12; i++) {
      const l = document.createElementNS(svgNS, 'line'); l.setAttribute('class', 'prl'); l.style.opacity = 0; gPrl.appendChild(l); prl.push(l);
      const c = document.createElementNS(svgNS, 'circle'); c.setAttribute('r', '3.6'); c.setAttribute('class', 'prj'); c.style.opacity = 0; gPrj.appendChild(c); prj.push(c);
    }
    P2.forEach(([x, y], i) => {
      const r = document.createElementNS(svgNS, 'rect');
      r.setAttribute('x', Math.min(x, MX)); r.setAttribute('y', Math.min(y, MY));
      r.setAttribute('width', Math.max(0.01, Math.abs(x - MX))); r.setAttribute('height', Math.max(0.01, Math.abs(y - MY)));
      r.setAttribute('class', 'rr ' + (prod2[i] > 0 ? 'rect-p' : 'rect-n')); r.dataset.i = i; r.dataset.q = quad(i);
      r.style.opacity = 0; gRects.appendChild(r); rects.push(r);
    });
    const ov = (c) => $('.' + c, container);
    const timers = timerBag(STATIC);
    const place = (c, xy, r, delay, instant) => {
      c.style.transitionDelay = delay ? delay + 'ms' : '';
      if (instant || STATIC) c.style.transition = 'none';
      c.style.transform = `translate(${xy[0]}px, ${xy[1]}px) scale(${r})`;
      if (instant || STATIC) { c.getBoundingClientRect(); c.style.transition = ''; }
    };
    const setOv = (onn) => ['w0', 'w1', 'w1m', 'w2'].forEach((c) => ov(c).classList.toggle('off', !onn.includes(c)));
    let wb = -1, view1 = 0, answered = ctx.checkAnswer || null;
    function drawPc1(show, animate) {
      pc1.getAnimations().forEach((a) => a.cancel());
      if (!show) { pc1.style.strokeDashoffset = 1; pc1t.style.opacity = 0; return; }
      if (!animate || reduced()) { pc1.style.strokeDashoffset = 0; pc1t.style.opacity = 1; return; }
      pc1.style.strokeDashoffset = 1;
      pc1.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }).onfinish = () => { pc1.style.strokeDashoffset = 0; };
      pc1t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 900, fill: 'forwards' }).onfinish = () => { pc1t.style.opacity = 1; };
    }
    function play0(fromOther) {
      timers.clear();
      ov('w0').classList.add('off');
      res.forEach((l) => { l.style.opacity = 0; });
      drawPc1(false);
      if (STATIC || reduced()) { final0(); return; }
      const order = cloud.map((c, i) => [c.t, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      pts.forEach((c, i) => { c.classList.remove('off'); place(c, P0[i], 4.6, fromOther ? (i % 12) * 14 : 0, !fromOther); });
      timers.add(() => drawPc1(true, true), fromOther ? 700 : 350);
      timers.add(() => {
        res.forEach((l, i) => { l.setAttribute('x1', P0[i][0]); l.setAttribute('y1', P0[i][1]); l.setAttribute('x2', P0proj[i][0]); l.setAttribute('y2', P0proj[i][1]); l.style.opacity = 0.5; });
        order.forEach((i, k) => place(pts[i], P0proj[i], 4.6, k * 18));
      }, fromOther ? 1700 : 1350);
      timers.add(() => { res.forEach((l) => { l.style.opacity = 0; }); ov('w0').classList.remove('off'); }, fromOther ? 3100 : 2750);
    }
    function final0() {
      timers.clear();
      pts.forEach((c, i) => { c.classList.remove('off'); place(c, P0proj[i], 4.6, 0, true); });
      drawPc1(true, false); ov('w0').classList.remove('off');
    }
    function show1(k, animate) {
      view1 = k;
      $$('.cand', svg).forEach((c) => { const onn = +c.dataset.k === k; c.classList.toggle('sel', onn); c.classList.toggle('dim', !!k && !onn); });
      $$('.candl', svg).forEach((c) => c.classList.toggle('sel', +c.dataset.k === k));
      const pick = answered ? +answered.pick + 1 : 0;
      $$('.bet-view .sbtn', container).forEach((b) => {
        const kk = +b.dataset.k; b.classList.remove('sel', 'ok', 'no');
        if (kk === k) b.classList.add(kk === pick ? (kk === 3 ? 'ok' : 'no') : 'sel');
      });
      $('.bet-wait', container).hidden = !!answered;
      $('.bet-view', container).hidden = !answered;
      $$('.meter', container).forEach((m) => { m.classList.toggle('sel', +m.dataset.k === k); $('i', m).style.width = k ? BET_PCT[+m.dataset.k] + '%' : '0%'; });
      ov('w1m').classList.toggle('off', !k);
      for (let i = 0; i < 12; i++) {
        if (!k) { prj[i].style.opacity = 0; prl[i].style.opacity = 0; place(prj[i], P1[i], 1, 0, true); continue; }
        const q = proj1(k, i);
        if (!animate || reduced()) place(prj[i], q, 1, 0, true);
        else { if (prj[i].style.opacity === '0') place(prj[i], P1[i], 1, 0, true); place(prj[i], q, 1, 120 + i * 30); }
        prj[i].style.opacity = 1;
        prl[i].setAttribute('x1', P1[i][0]); prl[i].setAttribute('y1', P1[i][1]); prl[i].setAttribute('x2', q[0]); prl[i].setAttribute('y2', q[1]);
        prl[i].style.transitionDelay = animate && !reduced() ? (500 + i * 30) + 'ms' : '';
        prl[i].style.opacity = 0.45;
      }
    }
    function setRects(n, animate) {
      rects.forEach((r, i) => {
        r.getAnimations().forEach((a) => a.cancel());
        const onn = i < n;
        r.style.opacity = onn ? 1 : 0;
        if (onn && animate && !reduced()) {
          r.style.transformOrigin = `${MX}px ${MY}px`;
          r.animate([{ transform: 'scale(0)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        }
      });
      $$('.tally tbody tr', container).forEach((tr, i) => tr.classList.toggle('pend', i >= n));
      $('.tally .sum', container).classList.toggle('pend', n < rects.length);
    }
    function drawMeans(animate) {
      [['.mh', 'scaleX'], ['.mv', 'scaleY']].forEach(([s, f]) => {
        const l = $(s, svg); l.getAnimations().forEach((a) => a.cancel());
        if (!animate || reduced()) return;
        l.style.transformOrigin = `${MX}px ${MY}px`;
        l.animate([{ transform: `${f}(0)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
      });
    }
    function play2(fromOther) {
      timers.clear();
      pts.forEach((c, i) => { if (i < 6) { c.classList.remove('off'); place(c, P2[i], 6.5, i * 40); } else c.classList.add('off'); });
      if (STATIC || reduced()) { setRects(rects.length, false); return; }
      setRects(0, false); drawMeans(true);
      for (let k = 0; k < rects.length; k++) timers.add(() => setRects(k + 1, true), (fromOther ? 1000 : 700) + k * 210);
    }
    const B = { redundancy: 0, bet: 1, signs: 2 };
    function enter(state, same) {
      const b = B[state] != null ? B[state] : 0;
      const from = wb; wb = b;
      svg.dataset.b = b;
      if (b === 0) { setOv([]); play0(same && from !== 0); }
      else if (b === 1) {
        timers.clear();
        pts.forEach((c, k) => { if (k < 12) { c.classList.remove('off'); place(c, P1[k], 5.6, same ? k * 22 : 0, !same); } else c.classList.add('off'); });
        setOv(['w1']);
        show1(answered ? (view1 || +answered.pick + 1) : 0, false);
      } else { setOv(['w2']); play2(same); }
    }
    function choose(k) { if (wb !== 1 || !answered) return; show1(k, true); }
    function focusQ(q, idx) {
      gRects.classList.toggle('focus', !!(q || idx != null));
      rects.forEach((r, i) => r.classList.toggle('on', (q && r.dataset.q === q) || idx === i));
      $$('.tally tbody tr', container).forEach((tr, i) => tr.classList.toggle('on', (q && quad(i) === q) || idx === i));
      $$('.q', svg).forEach((t) => { t.style.opacity = q && t.dataset.q !== q ? 0.3 : 1; });
      ctx.api.syncNarrative(q || (idx != null ? quad(idx) : null));
    }
    const onClick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.act === 'replay') play0(false);
      else if (b.dataset.k) choose(+b.dataset.k);
    };
    const onRectOver = (e) => { const r = e.target.closest('.rr'); focusQ(null, r ? +r.dataset.i : null); };
    const onRectLeave = () => focusQ(null, null);
    const onTallyOver = (e) => { const tr = e.target.closest('tr[data-i]'); if (tr) focusQ(null, +tr.dataset.i); };
    container.addEventListener('click', onClick);
    gRects.addEventListener('pointerover', onRectOver);
    gRects.addEventListener('pointerleave', onRectLeave);
    $('.tally tbody', container).addEventListener('pointerover', onTallyOver);
    $('.tally', container).addEventListener('pointerleave', onRectLeave);
    if (STATIC && ctx.state === 'bet') answered = { pick: 2, correct: true };
    enter(ctx.state, false);
    if (STATIC && ctx.state === 'bet') show1(3, false);
    return {
      update(c2) { answered = c2.checkAnswer || answered; enter(c2.state, true); return true; },
      onCheck(a) { answered = a; if (wb === 1) show1(+a.pick + 1, true); },
      onKey(e) {
        if (wb === 1 && answered && ['1', '2', '3'].includes(e.key)) { choose(+e.key); return true; }
        if (e.key === ' ') { if (wb === 0) play0(false); else if (wb === 2) play2(false); return true; }
        return false;
      },
      sync(key) { if (wb === 2) focusQ(key, null); },
      cleanup() { timers.clear(); container.removeEventListener('click', onClick); },
    };
  };

  /* ══════════════════════════════════════════════════════════════════════
     STAGE · mat-2-2-formula — Guilherme's Variant-E Formula UI
     ══════════════════════════════════════════════════════════════════════ */
  function covarianceFormula() {
    const { Pt, A, PA } = M8.FormulaUI.tex;
    const { W, M, G } = M8.FormulaUI.say;
    const val = (k) => PA(`a${k}i`, `a_{${k}i}`);
    const meanT = (k) => PA(`mean${k}`, String.raw`\bar{a}_${k}`);
    const dev = (k) => Pt(`dev${k}`, A(`lp${k}`, '(') + val(k) + A(`mi${k}`, '-') + meanT(k) + A(`rp${k}`, ')'));
    const PROD = Pt('prod', dev(1) + dev(2));
    const SUM = PA('sum', String.raw`\sum_{i=1}^{n}`);
    const FRAC = String.raw`\frac{${SUM} ${PROD}}{${PA('den', 'n - 1')}}`;
    const FULL = String.raw`\displaystyle ${PA('cov', String.raw`\operatorname{Cov}(a_1, a_2)`)} ${A('eq', '=')} ${FRAC}`;
    const sDev = (k, end) => G(`dev${k}`, W(`q${k}`, 'quanto'), G(`a${k}i`, M(`x${k}`, `a_${k}`)), W(`f${k}`, 'fugiu'), G(`mean${k}`, W(`d${k}`, 'da'), W(`m${k}`, 'média'), ...(end ? [end] : [])));
    const sProd = (comma) => G('prod', sDev(1), W('vz', 'vezes'), sDev(2, comma && W('c3', ',', 1)));
    const sSum = [W('a0', 'a'), G('sum', W('so', 'soma'), W('c1', ',', 1), W('pa', 'para'), W('ca', 'cada'), W('ob', 'observação'), M('ii', 'i'), W('de1', 'de'), W('um', '1'), W('at', 'até'), M('nn', 'n', 1), W('c2', ',', 1)), W('de2', 'de')];
    const sDen = (stop) => [G('den', W('dv', 'dividida'), W('po', 'por'), M('n1', 'n - 1', 1), ...(stop ? [W('pt', '.', 1)] : []))];
    const sCov = [W('A', 'A'), G('cov', W('cv', 'covariância'), W('en', 'entre'), M('ca1', 'a_1'), W('ee', 'e'), M('ca2', 'a_2')), W('eh', 'é')];
    return {
      hello: 'Para dois atributos $a_1$ e $a_2$, medidos nas mesmas $n$ observações:',
      full: FULL,
      plain: String.raw`\displaystyle \operatorname{Cov}(a_1, a_2) = \frac{\sum_{i=1}^{n}(a_{1i}-\bar{a}_1)(a_{2i}-\bar{a}_2)}{n-1}`,
      steps: [
        { tex: String.raw`\textstyle ${val(1)}`, say: [G('a1i', W('o', 'o'), W('va', 'valor'), W('dd', 'de'), M('x1', 'a_1'), W('na', 'na'), W('o1', 'observação'), M('i1', 'i'))], why: 'Comece por uma observação só. Por exemplo, as horas de estudo do aluno número $i$.' },
        { tex: String.raw`\textstyle ${dev(1)}`, say: [sDev(1)], why: 'Tire a média. Sobra o quanto ela fugiu do normal: acima dá positivo, abaixo dá negativo.' },
        { tex: String.raw`\textstyle ${PROD}`, say: [sProd()], why: 'Faça o mesmo com $a_2$, na mesma observação, e multiplique os dois desvios.' },
        { tex: String.raw`\textstyle ${PROD}`, say: [sProd()], why: 'Mesmo lado da média dá positivo. Lados opostos dão negativo.', signs: true },
        { tex: String.raw`\textstyle ${SUM} ${PROD}`, say: [...sSum, sProd()], why: 'Cada observação entra com a sua parcela, e a soma junta todas.' },
        { tex: String.raw`\displaystyle ${FRAC}`, say: [...sSum, sProd(true), ...sDen()], why: 'Dividir transforma a soma numa média, e o tamanho da turma deixa de pesar.' },
        { tex: FULL, say: [...sCov, ...sSum, sProd(true), ...sDen(true)], why: 'Positivo: os dois andam juntos. Negativo: um sobe quando o outro desce.' },
      ],
      parts: {
        cov: { tex: String.raw`\operatorname{Cov}(a_1, a_2)`, title: 'Covariância entre $a_1$ e $a_2$', s: 'Um número só, que diz se os dois atributos sobem e descem juntos.', tone: 'ink' },
        sum: { tex: String.raw`\textstyle\sum_{i=1}^{n}`, title: 'Soma, observação por observação', s: 'O $i$ começa em 1 e vai até $n$, a última observação. Cada uma entra na soma com uma parcela.', tone: 'ochre' },
        a1i: { tex: 'a_{1i}', title: 'Valor de $a_1$ na observação $i$', s: 'Por exemplo, as horas de estudo do aluno número $i$.', tone: 'mat' },
        mean1: { tex: String.raw`\bar{a}_1`, title: 'Média de $a_1$', s: 'O valor típico de $a_1$: a soma de todos os valores dividida por $n$.', tone: 'mat' },
        dev1: { tex: String.raw`(a_{1i} - \bar{a}_1)`, title: 'Quanto $a_1$ fugiu da média', s: 'Positivo se a observação ficou acima da média, negativo se ficou abaixo.', tone: 'mat' },
        a2i: { tex: 'a_{2i}', title: 'Valor de $a_2$ na observação $i$', s: 'Na mesma observação: a nota do aluno número $i$.', tone: 'slate' },
        mean2: { tex: String.raw`\bar{a}_2`, title: 'Média de $a_2$', s: 'O valor típico de $a_2$, calculado do mesmo jeito.', tone: 'slate' },
        dev2: { tex: String.raw`(a_{2i} - \bar{a}_2)`, title: 'Quanto $a_2$ fugiu da média', s: 'Positivo acima da média, negativo abaixo.', tone: 'slate' },
        prod: { tex: String.raw`(a_{1i} - \bar{a}_1)(a_{2i} - \bar{a}_2)`, title: 'Os dois desvios multiplicados', s: 'Positivo quando os dois estão do mesmo lado da média; negativo em lados opostos.', tone: 'ink' },
        den: { tex: 'n - 1', title: 'Divide por $n - 1$', s: 'Transforma a soma numa média. O «menos um» compensa o fato de as médias terem saído dos mesmos dados.', tone: 'plum' },
      },
      top: ['sum', 'dev1', 'dev2', 'den'],
      order: ['cov', 'sum', 'prod', 'dev1', 'a1i', 'mean1', 'dev2', 'a2i', 'mean2', 'den'],
      barTone: 'plum', barPart: 'den',
      signs: { left: 'dev1', right: 'dev2', group: 'prod' },
      readyDelay: 1100,
    };
  }
  M8.STAGES['mat-2-2-formula'] = function renderFormula(container, ctx) {
    if (!M8.FormulaUI) { container.innerHTML = '<p class="verdict">Fórmula indisponível.</p>'; return null; }
    const cfg = covarianceFormula();
    cfg.onActive = (id) => ctx.api.syncNarrative(id);
    const fx = ctx.api.mountFormulaUI(container, cfg);
    // rewinding from a later beat: arrive with the formula already assembled
    if (fx && ctx.direction < 0 && ctx.mode !== 'static') fx.open(cfg.steps.length - 1, { animate: false });
    return { cleanup() { /* engine destroys the Formula UI */ } };
  };
  M8.STAGES['mat-2-2-formula'].figureHeight = 'auto';

  /* ══════════════════════════════════════════════════════════════════════
     STAGE · mat-2-2-lab — draggable points, live Σ, λ and PC1/PC2
     ══════════════════════════════════════════════════════════════════════ */
  M8.STAGES['mat-2-2-lab'] = function renderLab(container, ctx) {
    const STATIC = ctx.mode === 'static';
    container.classList.add('fill');
    const id = 'l' + (++uid);
    const VW = 520, VH = 440, u = 36, ox = 50, oy = 18;
    const X = (x) => ox + x * u, Y = (y) => oy + (10 - y) * u;
    const hex = Array.from({ length: 6 }, (_, k) => [+(6 + 2.6 * Math.cos(k * Math.PI / 3)).toFixed(2), +(5 + 2.6 * Math.sin(k * Math.PI / 3)).toFixed(2)]);
    const PRE = { pos: HN.h.map((h, i) => [h, HN.n[i]]), neg: [[2, 8.5], [4, 8], [5, 6], [7, 6.5], [8, 4], [10, 3]], round: hex };
    const PRE_ORDER = ['pos', 'neg', 'round'];
    let P = PRE.pos.map((p) => p.slice()), preset = 'pos';
    let grid = '';
    for (let x = 0; x <= 12; x += 2) grid += `<line class="grid" x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(10)}"/><text x="${X(x)}" y="${Y(0) + 16}" text-anchor="middle">${x}</text>`;
    for (let y = 0; y <= 10; y += 2) grid += `<line class="grid" x1="${X(0)}" y1="${Y(y)}" x2="${X(12)}" y2="${Y(y)}"/><text x="${X(0) - 8}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
    container.innerHTML = `<div class="lab">
      <div class="lab-plot"><div class="fitbox"><div class="figbox" style="--ar:${VW}/${VH}">
        <svg viewBox="0 0 ${VW} ${VH}" role="group" aria-label="Plano com seis pontos arrastáveis">
          <defs><clipPath id="clip-${id}"><rect x="${X(0)}" y="${Y(10)}" width="${12 * u}" height="${10 * u}"/></clipPath></defs>
          <g class="ax">${grid}<line x1="${X(0)}" y1="${Y(0)}" x2="${X(12)}" y2="${Y(0)}"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(10)}"/>
            <text class="ttl" x="${X(6)}" y="${Y(0) + 36}" text-anchor="middle">a₁</text><text class="ttl" x="${X(0) - 32}" y="${Y(5)}" text-anchor="middle">a₂</text></g>
          <g clip-path="url(#clip-${id})"><ellipse class="ell"/><line class="mx mxh"/><line class="mx mxv"/><line class="pcl p2"/><line class="pcl p1"/></g>
          <text class="pcl-t p1">PC1</text><text class="pcl-t p2">PC2</text>
          <g class="dps"></g>
        </svg></div></div></div>
      <aside class="lab-panel">
        <div class="panel lab-card"><div class="mini-eyebrow" style="margin-bottom:9px">Predefinições</div>
          <div class="seg">${PRE_ORDER.map((k, i) => `<button type="button" class="sbtn" data-pre="${k}"><kbd>${i + 1}</kbd>${['Positiva', 'Negativa', 'Redonda'][i]}</button>`).join('')}</div></div>
        <div class="panel lab-card"><div class="mini-eyebrow">Covariância ao vivo</div><div class="big cov tnum">0</div>
          <div class="row" style="margin-top:8px"><span>Var(a₁)</span><b class="v1"></b></div><div class="row"><span>Var(a₂)</span><b class="v2"></b></div></div>
        <div class="panel lab-card"><div class="mini-eyebrow" style="margin-bottom:8px">Matriz de covariância Σ</div><div class="mtx"></div></div>
        <div class="panel lab-card"><div class="mini-eyebrow">Autovalores</div>
          <div class="row" style="margin-top:8px"><span style="color:var(--mat)">λ₁ · PC1</span><b class="l1"></b></div>
          <div class="row"><span style="color:var(--tone-slate)">λ₂ · PC2</span><b class="l2"></b></div>
          <div class="split"><i class="s1"></i><i class="s2"></i></div>
          <div class="row"><span>PC1 explica</span><b class="pp"></b></div>
          <div class="row"><span>ângulo da PC1</span><b class="ang"></b></div>
          <p class="lab-note" style="margin-top:8px"></p></div>
      </aside></div>`;
    const svg = $('svg', container), gD = $('.dps', svg);
    const ell = $('.ell', svg), l1 = $('.pcl.p1', svg), l2 = $('.pcl.p2', svg), t1 = $('.pcl-t.p1', svg), t2 = $('.pcl-t.p2', svg);
    const dps = P.map((_, i) => {
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'dp'); g.setAttribute('tabindex', STATIC ? '-1' : '0'); g.setAttribute('role', 'slider'); g.dataset.i = i;
      g.innerHTML = '<circle class="hit" r="18"/><circle class="ring" r="13"/><circle class="vis" r="7"/>';
      gD.appendChild(g); return g;
    });
    const setLine = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); };
    function render() {
      P.forEach(([x, y], i) => { dps[i].setAttribute('transform', `translate(${X(x)} ${Y(y)})`); dps[i].setAttribute('aria-label', `Ponto ${i + 1}: a₁ ${fmt(x, 2)}, a₂ ${fmt(y, 2)}`); dps[i].setAttribute('aria-valuetext', `${fmt(x, 1)}, ${fmt(y, 1)}`); });
      const s = stats2(P.map((p) => p[0]), P.map((p) => p[1]));
      const cxp = X(s.mx), cyp = Y(s.my);
      setLine($('.mxh', svg), X(0), cyp, X(12), cyp); setLine($('.mxv', svg), cxp, Y(0), cxp, Y(10));
      const round = Math.abs(s.l1 - s.l2) / (s.l1 + s.l2 || 1) < 0.06;
      const th = s.th, c = Math.cos(th), sn = Math.sin(th);
      const a1 = 2 * Math.sqrt(Math.max(s.l1, 0)), a2 = 2 * Math.sqrt(Math.max(s.l2, 0));
      setLine(l1, X(s.mx - a1 * c), Y(s.my - a1 * sn), X(s.mx + a1 * c), Y(s.my + a1 * sn));
      setLine(l2, X(s.mx + a2 * sn), Y(s.my - a2 * c), X(s.mx - a2 * sn), Y(s.my + a2 * c));
      const ex = X(s.mx + a1 * c), ey = Y(s.my + a1 * sn);
      t1.setAttribute('x', ex + (c >= 0 ? 8 : -8)); t1.setAttribute('y', ey + (sn >= 0 ? -6 : 14)); t1.setAttribute('text-anchor', c >= 0 ? 'start' : 'end');
      const fx = X(s.mx - a2 * sn), fy = Y(s.my + a2 * c);
      t2.setAttribute('x', fx + (-sn >= 0 ? 8 : -8)); t2.setAttribute('y', fy + (c >= 0 ? -6 : 14)); t2.setAttribute('text-anchor', -sn >= 0 ? 'start' : 'end');
      ell.setAttribute('cx', 0); ell.setAttribute('cy', 0); ell.setAttribute('rx', a1 * u); ell.setAttribute('ry', Math.max(a2 * u, 0.5));
      ell.setAttribute('transform', `translate(${cxp} ${cyp}) rotate(${-th * 180 / Math.PI})`);
      const cov = $('.cov', container);
      cov.textContent = fmt(s.c, 2); cov.classList.toggle('pos', s.c > 0.05); cov.classList.toggle('neg', s.c < -0.05);
      $('.v1', container).textContent = fmt(s.vx, 2); $('.v2', container).textContent = fmt(s.vy, 2);
      $('.mtx', container).innerHTML = `<span>${fmt(s.vx, 2)}</span><span class="c">${fmt(s.c, 2)}</span><span class="c">${fmt(s.c, 2)}</span><span>${fmt(s.vy, 2)}</span>`;
      $('.l1', container).textContent = fmt(s.l1, 2); $('.l2', container).textContent = fmt(s.l2, 2);
      const pp = s.l1 / (s.l1 + s.l2 || 1) * 100;
      $('.s1', container).style.width = pp + '%'; $('.s2', container).style.width = (100 - pp) + '%';
      $('.pp', container).textContent = fmt(pp, 0) + '%';
      let ang = th * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      $('.ang', container).textContent = round ? '—' : fmt(ang, 0) + '°';
      $('.lab-note', container).innerHTML = round
        ? 'λ₁ ≈ λ₂: nenhuma direção domina. Reduzir para 1 eixo jogaria fora metade da variância.'
        : s.c > 0.05 ? `Covariância positiva: a PC1 sobe. Uma reta só guarda ${fmt(pp, 0)}% da variância.`
        : s.c < -0.05 ? `Covariância negativa: a PC1 desce. Uma reta só guarda ${fmt(pp, 0)}% da variância.`
        : 'Covariância perto de zero: a PC1 fica alinhada a um dos eixos originais.';
      $$('[data-pre]', container).forEach((b) => b.classList.toggle('sel', b.dataset.pre === preset));
    }
    let anim = 0;
    function toPreset(k, animate) {
      preset = k; cancelAnimationFrame(anim);
      const from = P.map((p) => p.slice()), to = PRE[k];
      if (animate === false || ctx.api.reducedMotion) { P = to.map((p) => p.slice()); render(); return; }
      const t0 = performance.now(), D = 720;
      const step = (now) => {
        const t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 4);
        P = from.map(([x, y], i) => [x + (to[i][0] - x) * e, y + (to[i][1] - y) * e]);
        render();
        if (t < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    }
    let drag = null;
    const toData = (e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return [clamp((q.x - ox) / u, 0, 12), clamp(10 - (q.y - oy) / u, 0, 10)]; };
    const onDown = (e) => {
      const g = e.target.closest('.dp'); if (!g) return;
      e.preventDefault(); cancelAnimationFrame(anim);
      drag = +g.dataset.i; g.classList.add('drag'); try { svg.setPointerCapture(e.pointerId); } catch (er) { /* noop */ }
      preset = null; ctx.api.notifyInteractionComplete();
    };
    const onMove = (e) => { if (drag == null) return; const [x, y] = toData(e); P[drag] = [Math.round(x * 4) / 4, Math.round(y * 4) / 4]; render(); };
    const end = () => { if (drag == null) return; dps[drag].classList.remove('drag'); drag = null; };
    const onKeyPt = (e) => {
      const g = e.target.closest('.dp'); if (!g) return;
      const d = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[e.key];
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      const i = +g.dataset.i; cancelAnimationFrame(anim);
      P[i] = [clamp(P[i][0] + d[0], 0, 12), clamp(P[i][1] + d[1], 0, 10)]; preset = null; render();
    };
    const onClick = (e) => { const b = e.target.closest('[data-pre]'); if (b) toPreset(b.dataset.pre); };
    if (!STATIC) {
      gD.addEventListener('pointerdown', onDown);
      svg.addEventListener('pointermove', onMove);
      svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
      gD.addEventListener('keydown', onKeyPt);
      container.addEventListener('click', onClick);
    }
    render();
    return {
      onKey(e) {
        const m = { 1: 'pos', 2: 'neg', 3: 'round' }[e.key];
        if (m) { toPreset(m); return true; }
        if (e.key === ' ') { toPreset(PRE_ORDER[(PRE_ORDER.indexOf(preset) + 1) % 3]); return true; }
        return false;
      },
      sync(key) { l1.classList.toggle('hl', key === 'pc1'); l2.classList.toggle('hl', key === 'pc2'); },
      cleanup() { cancelAnimationFrame(anim); end(); },
    };
  };
  M8.STAGES['mat-2-2-lab'].figureHeight = 400;

  /* ══════════════════════════════════════════════════════════════════════
     STAGE · mat-2-2-zero — Cov = 0 with perfect dependence (a₂ = a₁²)
     ══════════════════════════════════════════════════════════════════════ */
  M8.STAGES['mat-2-2-zero'] = function renderZero(container, ctx) {
    const STATIC = ctx.mode === 'static';
    const anim = !STATIC && !ctx.api.reducedMotion;
    container.classList.add('fill');
    const id = 'z' + (++uid);
    const VW = 600, VH = 330, X = (x) => 60 + (x + 3.5) / 7 * 480, Y = (y) => 70 + (10 - y) / 11 * 226;
    const xs = [-3, -2, -1, 0, 1, 2, 3], ys = xs.map((x) => x * x), my = mean(ys);
    const prods = xs.map((x, i) => x * (ys[i] - my));
    let curve = ''; for (let x = -3.3; x <= 3.31; x += 0.1) curve += (curve ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(x * x).toFixed(1);
    let ax = '';
    for (let x = -3; x <= 3; x++) ax += `<line class="grid" x1="${X(x)}" y1="${Y(-1)}" x2="${X(x)}" y2="${Y(10)}"/><text x="${X(x)}" y="${Y(-1) + 16}" text-anchor="middle">${x < 0 ? MINUS + -x : x}</text>`;
    [0, 4, 8].forEach((y) => { ax += `<line class="grid" x1="${X(-3.5)}" y1="${Y(y)}" x2="${X(3.5)}" y2="${Y(y)}"/><text x="${X(-3.5) - 8}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`; });
    container.innerHTML = `<div class="zero">
      <div class="panel zero-card"><div class="mini-eyebrow" style="color:var(--bad-tx)">Afirmação típica de prova · falsa</div>
        <p class="zero-stmt">Se duas variáveis têm covariância zero, então elas são <mark>totalmente independentes</mark>.</p></div>
      <div class="zero-fig"><div class="fitbox"><div class="figbox" style="--ar:${VW}/${VH}">
        <svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Parábola com covariância zero" style="--hatch:url(#hatch-${id})">
          <defs><pattern id="hatch-${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="hatch-line"/></pattern></defs>
          <g class="ax">${ax}<line x1="${X(-3.5)}" y1="${Y(-1)}" x2="${X(3.5)}" y2="${Y(-1)}"/><text class="ttl" x="${X(0)}" y="${Y(-1) + 34}" text-anchor="middle">a₁</text><text class="ttl" x="${X(-3.5) - 30}" y="${Y(5)}" text-anchor="middle">a₂</text></g>
          <g class="vrects"></g>
          <line x1="${X(0)}" y1="${Y(-1)}" x2="${X(0)}" y2="${Y(10)}" style="stroke:var(--text-muted);stroke-dasharray:4 4"/>
          <path class="curve" d="${curve}"/>
          <line class="flat" pathLength="1" x1="${X(-3.5)}" y1="${Y(my)}" x2="${X(3.5)}" y2="${Y(my)}"/>
          <text x="${X(2.14)}" y="${Y(my) + 18}" style="font:600 11px var(--font);fill:var(--text-secondary)">melhor reta: plana</text>
          <text x="${X(-3.3)}" y="${Y(1.1)}" style="font:600 12px var(--font);fill:var(--tone-plum)">a₂ = a₁²</text>
          <g class="vpts"></g>
        </svg>
        <div class="ov wov${anim ? ' off' : ''} vread" style="left:50%;top:0;--tx:-50%"><div class="readout" style="text-align:center;padding:7px 14px 8px"><div class="tnum" style="font:500 11.5px/1.4 var(--font-mono)">${prods.map((p) => fmtS(p, 0)).join(' ')} = 0</div><div class="big tnum" style="font-size:19px">Cov(a₁, a₂) = 0</div><div style="font-size:11.5px">e mesmo assim a₂ depende 100% de a₁</div></div></div>
      </div></div></div></div>`;
    const gR = $('.vrects', container), gP = $('.vpts', container), flat = $('.flat', container), read = $('.vread', container);
    xs.forEach((x, i) => {
      const y = ys[i];
      if (prods[i]) {
        const r = document.createElementNS(svgNS, 'rect');
        r.setAttribute('x', Math.min(X(x), X(0))); r.setAttribute('y', Math.min(Y(y), Y(my)));
        r.setAttribute('width', Math.abs(X(x) - X(0))); r.setAttribute('height', Math.abs(Y(y) - Y(my)));
        r.setAttribute('class', prods[i] > 0 ? 'rect-p' : 'rect-n'); gR.appendChild(r);
      }
      const c = document.createElementNS(svgNS, 'circle'); c.setAttribute('cx', X(x)); c.setAttribute('cy', Y(y)); c.setAttribute('r', 6.5); c.setAttribute('class', 'vpt'); gP.appendChild(c);
    });
    let readT = 0;
    function play() {
      clearTimeout(readT);
      flat.getAnimations().forEach((a) => a.cancel());
      if (!anim) { flat.style.strokeDashoffset = 0; read.classList.remove('off'); return; }
      flat.style.strokeDashoffset = 1; read.classList.add('off');
      $$('.vpt', container).forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 200 + i * 70, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }));
      $$('rect', gR).forEach((r, i) => { r.style.transformOrigin = `${X(0)}px ${Y(my)}px`; r.animate([{ transform: 'scale(0)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 650, delay: 900 + i * 140, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }); });
      flat.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, delay: 1600, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }).onfinish = () => { flat.style.strokeDashoffset = 0; };
      readT = setTimeout(() => read.classList.remove('off'), 2100);
    }
    play();
    return { onKey(e) { if (e.key === ' ') { play(); return true; } return false; }, cleanup() { clearTimeout(readT); } };
  };
  M8.STAGES['mat-2-2-zero'].figureHeight = 420;

  /* ══════════════════════════════════════════════════════════════════════
     STAGE · mat-2-2-scree — Q10 explained-variance table + scree plot
     ══════════════════════════════════════════════════════════════════════ */
  M8.STAGES['mat-2-2-scree'] = function renderScree(container, ctx) {
    container.classList.add('fill');
    const STD = { lam: [3.2, 1.1, 0.45, 0.15, 0.1], pct: [64, 22, 9, 3, 2] };
    const RAW = { lamTxt: ['4,00 mi', '20,1 mil', '3,2 mil', '0,4 mil', '0,02 mil'], pct: [99.4, 0.5, 0.08, 0.01, 0.01] };
    const cum = (a) => a.reduce((o, v) => (o.push((o[o.length - 1] || 0) + v), o), []);
    const VW = 560, VH = 210, bx = (k) => 70 + k * 96, Yp = (p) => 182 - p * 1.6;
    let raw = ctx.state === 'raw', hov = null;
    let grid = '';
    [0, 25, 50, 75, 100].forEach((p) => { grid += `<line class="grid" x1="44" y1="${Yp(p)}" x2="${VW - 14}" y2="${Yp(p)}"/><text x="36" y="${Yp(p) + 4}" text-anchor="end">${p}%</text>`; });
    container.innerHTML = `<div class="scree">
      <div class="scree-top"><div class="seg"><button type="button" class="sbtn sel" data-m="std">Padronizado</button><button type="button" class="sbtn" data-m="raw"><kbd>P</kbd>Escala bruta (R&#36; × anos)</button></div><span class="sp"></span>
        <div class="legend"><span class="lk"><i></i>componente mantida</span><span class="lc"><i></i>% acumulada</span><span class="lb"><i></i>85–90%</span><span class="lkai"><i></i>Kaiser</span></div></div>
      <div class="scree-fig"><div class="fitbox"><div class="figbox" style="--ar:${VW}/${VH}">
        <svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Scree plot">
          <g class="ax">${grid}<line x1="44" y1="${Yp(0)}" x2="${VW - 14}" y2="${Yp(0)}"/></g>
          <rect class="band" x="44" y="${Yp(90)}" width="${VW - 58}" height="${Yp(85) - Yp(90)}"/>
          <text class="band-t" x="${VW - 16}" y="${Yp(90) - 5}" text-anchor="end">corte 85–90%</text>
          <line class="kai" x1="44" y1="${Yp(20)}" x2="${VW - 14}" y2="${Yp(20)}"/>
          <text class="kai-t" x="${VW - 16}" y="${Yp(20) - 5}" text-anchor="end">Kaiser · λ = 1</text>
          <g class="bars">${[0, 1, 2, 3, 4].map((k) => `<rect class="bar-r" data-k="${k}" x="${bx(k) - 22}" width="44" rx="3"/><text class="bl" data-k="${k}" x="${bx(k)}" text-anchor="middle"></text><text x="${bx(k)}" y="${Yp(0) + 16}" text-anchor="middle" style="font:600 11px var(--font);fill:var(--text-secondary)">PC${k + 1}</text>`).join('')}</g>
          <path class="cum"/>
          <g>${[0, 1, 2, 3, 4].map((k) => `<circle class="cumd" data-k="${k}" cx="${bx(k)}" r="4"/>`).join('')}</g>
          <text class="cum-t" style="font:700 12px var(--font);fill:var(--text)" text-anchor="middle"></text>
          <g>${[0, 1, 2, 3, 4].map((k) => `<rect class="hitcol" data-k="${k}" x="${bx(k) - 48}" y="10" width="96" height="${Yp(0) - 10}"/>`).join('')}</g>
        </svg></div></div></div>
      <table class="qt"><thead><tr><th>Componente</th><th class="lh" style="text-transform:none">λ</th><th>% variância</th><th>% acumulada</th><th style="text-transform:none">λ &gt; 1?</th></tr></thead><tbody>
        ${[0, 1, 2, 3, 4].map((k) => `<tr tabindex="0" data-k="${k}"><td>PC${k + 1}</td><td class="lam"></td><td class="pc"></td><td class="cu"></td><td class="ka"></td></tr>`).join('')}
      </tbody></table>
      <div class="verdict" aria-live="polite"></div></div>`;
    const root = $('.scree', container);
    const VERD = [
      'Só a PC1: <b>64%</b>. Abaixo da faixa de 85–90%, e a PC2 ainda tem λ = 1,10 &gt; 1. <b>Corte cedo demais.</b>',
      'PC1 + PC2: <b>86%</b> acumulado, dentro da faixa, e as duas têm λ &gt; 1. <b>Corte recomendado: 2 componentes.</b>',
      'Até a PC3: <b>95%</b>. Passou da faixa, e λ₃ = 0,45 &lt; 1: a PC3 carrega menos que meio atributo original.',
      'Até a PC4: <b>98%</b>. Os 3% da PC4 têm cara de ruído; quase nada a ganhar.',
      'As 5: <b>100%</b>. Nenhuma redução de dimensão: você só girou os eixos.',
    ];
    function paint() {
      const pct = raw ? RAW.pct : STD.pct, cu = cum(pct);
      const k = hov == null ? (raw ? 0 : 1) : hov;
      root.classList.toggle('raw', raw);
      $$('[data-m]', container).forEach((b) => b.classList.toggle('sel', (b.dataset.m === 'raw') === raw));
      $$('.bar-r', container).forEach((r, i) => { const h = Math.max(1.5, pct[i] * 1.6); r.setAttribute('y', Yp(0) - h); r.setAttribute('height', h); r.classList.toggle('keep', i <= k); r.classList.toggle('drop', i > k); });
      $$('.bl', container).forEach((t, i) => { t.setAttribute('y', Yp(0) - Math.max(1.5, pct[i] * 1.6) - 6); t.textContent = fmt(pct[i], pct[i] < 1 ? 2 : pct[i] % 1 ? 1 : 0) + '%'; });
      $('.cum', container).setAttribute('d', cu.map((v, i) => `${i ? 'L' : 'M'}${bx(i)} ${Yp(Math.min(v, 100))}`).join(''));
      $$('.cumd', container).forEach((c, i) => { c.setAttribute('cy', Yp(Math.min(cu[i], 100))); c.classList.toggle('on', i === k); });
      const ct = $('.cum-t', container); ct.setAttribute('x', bx(k) + (k === 4 ? -6 : 0)); ct.setAttribute('y', Yp(Math.min(cu[k], 100)) - 12); ct.textContent = fmt(cu[k], cu[k] % 1 ? 1 : 0) + '%'; ct.style.opacity = k === 0 ? 0 : 1;
      $('.band', container).classList.toggle('hl', !raw && cu[k] >= 85 && cu[k] <= 90);
      $('.qt .lh', container).textContent = raw ? 'λ (bruto)' : 'λ';
      $$('.qt tbody tr', container).forEach((tr, i) => {
        $('.lam', tr).textContent = raw ? RAW.lamTxt[i] : fmt(STD.lam[i], 2);
        $('.pc', tr).textContent = fmt(pct[i], pct[i] < 1 ? 2 : pct[i] % 1 ? 1 : 0) + '%';
        $('.cu', tr).textContent = fmt(Math.min(cu[i], 100), raw ? 2 : 0) + '%';
        const ok = raw ? true : STD.lam[i] > 1;
        $('.ka', tr).innerHTML = ok ? '<span class="k-ok">sim</span>' : '<span class="k-no">não</span>';
        tr.classList.toggle('keep', i <= k); tr.classList.toggle('on', hov === i);
      });
      $('.verdict', container).innerHTML = raw
        ? '<span class="warn">Escala bruta:</span> a PC1 “explica” 99,4% só porque a renda está em reais. Kaiser manda ficar com as 5 (todos os λ passam de 1) e a regra dos 85% manda ficar com 1. <b>As regras brigam porque a escala está mentindo.</b>'
        : VERD[k];
    }
    function setRaw(v) { raw = v; paint(); }
    const onClick = (e) => { const b = e.target.closest('[data-m]'); if (b) setRaw(b.dataset.m === 'raw'); const tr = e.target.closest('tr[data-k]'); if (tr) { hov = +tr.dataset.k; paint(); } };
    const onOver = (e) => { const t = e.target.closest('.hitcol, tr[data-k]'); if (t) { hov = +t.dataset.k; paint(); } };
    const onLeave = () => { hov = null; paint(); };
    container.addEventListener('click', onClick);
    container.addEventListener('pointerover', onOver);
    $('svg', container).addEventListener('pointerleave', onLeave);
    $('.qt', container).addEventListener('pointerleave', onLeave);
    $('.qt', container).addEventListener('focusin', (e) => { const tr = e.target.closest('tr[data-k]'); if (tr) { hov = +tr.dataset.k; paint(); } });
    $('.qt', container).addEventListener('focusout', onLeave);
    paint();
    return {
      onKey(e) { if (e.key.toLowerCase() === 'p' && !e.metaKey) { setRaw(!raw); return true; } return false; },
      sync(key) {
        $('.kai', container).classList.toggle('hl', key === 'kaiser');
        if (key === 'band') { hov = 1; paint(); $('.band', container).classList.add('hl'); }
        else if (key === null) { hov = null; paint(); }
      },
      cleanup() { container.removeEventListener('click', onClick); container.removeEventListener('pointerover', onOver); },
    };
  };
  M8.STAGES['mat-2-2-scree'].figureHeight = 470;

  /* ══════════════════════════════════════════════════════════════════════
     STAGE · mat-2-2-scale — the raw-scale pipeline (P = standardize)
     ══════════════════════════════════════════════════════════════════════ */
  M8.STAGES['mat-2-2-scale'] = function renderScale(container, ctx) {
    const STATIC = ctx.mode === 'static';
    let solved = STATIC;
    const steps = [
      { t: 'Coletar', d: 'renda (R&#36;) · idade (anos) · tempo de casa (meses) · ticket (R&#36;) · frequência (compras/mês)' },
      { t: 'Limpar', d: 'remover duplicatas e nulos · tratar outliers' },
      { t: ['PCA na matriz de covariância', 'PCA na matriz de correlação'], d: ['dados brutos → autovetores e λ', 'dados padronizados → autovetores e λ'] },
      { t: ['Reportar: “a PC1 basta”', 'Reportar: PC1 + PC2'], d: ['PC1 explica 99,4% → usar só a PC1 no dashboard', 'PC1 64% + PC2 22% = 86% → guardar 2 componentes'] },
    ];
    const EV = [['Renda', 'R&#36;', 4000000, '4.000.000'], ['Ticket médio', 'R&#36;', 22500, '22.500'], ['Tempo de casa', 'meses', 400, '400'], ['Idade', 'anos', 144, '144'], ['Frequência', 'compras/mês', 9, '9']];
    const conn = `<div class="pconn">${svgI(IC.arrowDown)}</div>`;
    container.innerHTML = `<div class="pipe">
      <div class="pipe-col">${steps.map((s, i) => `${i ? conn : ''}${i === 2 ? `<div class="zslot"><div class="zslot-in"><div class="zcard"><span class="n">${svgI(IC.check)}</span><div><div class="t">Padronizar (z-score)</div><div class="d">${tex('z = \\dfrac{x - \\bar{x}}{s}')} · média 0 e variância 1 em todas as colunas</div></div></div>${conn}</div></div>` : ''}<div class="pstep" data-k="${i + 1}"><span class="n">${i + 1}</span><span><div class="t"></div><div class="d"></div></span></div>`).join('')}</div>
      <div class="panel evid"><div class="hd"><span class="mini-eyebrow">Variância de cada coluna</span>${STATIC ? '' : `<button type="button" class="sbtn" data-act="z"><kbd>P</kbd><span class="zl">Padronizar</span></button>`}</div>
        ${EV.map(([n, un, , txt], i) => `<div class="ev${i === 0 ? ' dom' : ''}"><span>${n}<span class="u">${un}</span></span><span class="tr"><i></i></span><span class="v">${txt}</span></div>`).join('')}
        <p class="cap"></p></div></div>`;
    const root = $('.pipe', container);
    function paint() {
      root.classList.toggle('solved', solved);
      $$('.pstep', container).forEach((b, i) => {
        const s = steps[i], pick = (v) => (Array.isArray(v) ? v[solved ? 1 : 0] : v);
        $('.t', b).innerHTML = pick(s.t); $('.d', b).innerHTML = pick(s.d);
        b.classList.toggle('bug', !solved && i === 2);
        b.classList.toggle('fixed', solved && i === 2);
      });
      $$('.ev', container).forEach((r, i) => { const v = EV[i][2]; $('i', r).style.width = solved ? '100%' : Math.max(0.8, v / 4000000 * 100) + '%'; $('.v', r).textContent = solved ? '1,00' : EV[i][3]; });
      $('.cap', container).innerHTML = solved ? 'Depois do z-score, cada coluna vale 1 de variância: ninguém grita mais alto só por causa da unidade.' : 'A renda responde por <b style="color:var(--bad-tx)">99,4%</b> da variância total, só por estar medida em reais.';
      const zb = $('[data-act="z"]', container);
      if (zb) { zb.classList.toggle('ok', solved); $('.zl', zb).textContent = solved ? 'Padronizado' : 'Padronizar'; }
    }
    const onClick = (e) => { if (e.target.closest('[data-act="z"]')) { solved = !solved; paint(); } };
    container.addEventListener('click', onClick);
    paint();
    return {
      onKey(e) { if (e.key.toLowerCase() === 'p') { solved = !solved; paint(); return true; } return false; },
      cleanup() { container.removeEventListener('click', onClick); },
    };
  };
  M8.STAGES['mat-2-2-scale'].figureHeight = 'auto';

  /* ══════════════════════════════════════════════════════════════════════
     LESSON
     ══════════════════════════════════════════════════════════════════════ */
  M8.LESSONS['mat-2-2'] = {
    id: 'mat-2-2',
    axis: 'mat',
    code: '2.2',
    title: 'PCA & Covariância',
    subtitle: 'Como trocar colunas redundantes por poucos eixos que guardam quase toda a informação, ler a tabela de variância explicada da Q10 e não cair nas pegadinhas de escala.',
    examRefs: ['Q10', 'Q22'],
    professor: 'Eixo de Matemática · M8',
    estimatedMin: 18,
    glossary: {
      redundancia: { pt: 'Redundância', en: 'Redundancy', def: 'Colunas diferentes que contam a mesma história: sobem e descem juntas.' },
      variancia: { pt: 'Variância', en: 'Variance', def: 'O quanto os valores se espalham em torno da média. No PCA, variância é informação.' },
      covariancia: { pt: 'Covariância', en: 'Covariance', def: 'Se duas colunas se espalham juntas: positiva, negativa ou perto de zero. Tem unidade.' },
      correlacao: { pt: 'Correlação de Pearson', en: 'Pearson correlation', def: 'A covariância dividida pelos dois desvios-padrão: sem unidade, sempre entre −1 e 1.' },
      autovetor: { pt: 'Autovetor', en: 'Eigenvector', def: 'Direção que a matriz só estica, sem girar. No PCA, cada novo eixo (PC1, PC2…).' },
      autovalor: { pt: 'Autovalor', en: 'Eigenvalue', def: 'Quanto a matriz estica o autovetor. No PCA, a variância carregada por aquele eixo.' },
      padronizacao: { pt: 'Padronização', en: 'Standardization', def: 'Subtrair a média e dividir pelo desvio-padrão (z-score): todas as colunas na mesma régua.' },
      pca: { pt: 'Análise de Componentes Principais', en: 'Principal Component Analysis', def: 'Troca colunas correlacionadas por eixos novos, não correlacionados, ordenados por variância.' },
      media: { pt: 'Média', en: 'Mean', def: 'O valor típico: a soma de todos os valores dividida pela quantidade.' },
      desvio: { pt: 'Desvio', en: 'Deviation', def: 'Quanto uma observação fugiu da média: positivo acima, negativo abaixo.' },
      varexp: { pt: 'Variância explicada', en: 'Explained variance', def: 'Fração da variância total que uma componente (ou um conjunto delas) carrega.' },
      loadings: { pt: 'Cargas', en: 'Loadings', def: 'Os pesos de cada atributo original dentro de uma componente principal.' },
      independencia: { pt: 'Independência', en: 'Independence', def: 'Saber o valor de uma variável não muda nada sobre a outra.' },
      kaiser: { pt: 'Critério de Kaiser', en: 'Kaiser criterion', def: 'Manter as componentes com autovalor maior que 1. Só vale com dados padronizados.' },
      scree: { pt: 'Gráfico de cotovelo', en: 'Scree plot', def: 'Barras com a variância de cada componente; corta-se onde a curva para de cair forte.' },
      multicolinearidade: { pt: 'Multicolinearidade', en: 'Multicollinearity', def: 'Atributos explicativos muito correlacionados entre si, que deixam coeficientes instáveis.' },
    },
    beats: [
      {
        id: 'b1', eyebrow: 'Arco 1 · Gancho + analogia', kind: 'analogy',
        title: 'Duzentas colunas contando quase a mesma história',
        bodyHtml: `<p>Imagine que a sua squad recebeu a base de clientes de uma varejista com <strong>200 colunas</strong>: renda, ticket médio, gasto no cartão, gasto no Pix, compras no mês, compras no trimestre… Ao abrir a planilha, bate uma sensação estranha: muitas colunas sobem e descem juntas. Quem gasta mais no cartão quase sempre tem ticket médio maior. Isso é ${T('redundancia', 'redundância')}: a mesma informação repetida com outro nome.</p>
<p>Pense num fotógrafo contratado para mostrar um restaurante no site. Ele volta com 200 fotos, mas 190 são o mesmo ângulo da fachada, um passo para o lado. Você não precisa das 200: precisa de <strong>dois ângulos bem escolhidos</strong>, o que mostra mais do lugar e o que revela o que o primeiro escondeu. O ${T('pca', 'PCA')} faz isso com dados: procura os ângulos de maior ${T('variancia', 'variância')}. No palco, duas dessas colunas se acomodam num eixo só.</p>`,
        deepDiveHtml: `<b>Por que redundância atrapalha?</b> Não é só desperdício de memória. Em regressão, colunas redundantes causam ${T('multicolinearidade', 'multicolinearidade')}: coeficientes instáveis, que trocam de sinal com pequenas mudanças nos dados. Em modelos de distância, como k-NN e k-means, a mesma informação contada 30 vezes pesa 30 vezes. O PCA troca as colunas originais por eixos novos, <b>não correlacionados entre si</b> e ordenados do que mais carrega informação para o que menos carrega.`,
        stage: { id: 'mat-2-2-world', state: 'redundancy', figLabel: 'FIG. 01 · REDUNDÂNCIA', caption: 'Cada ponto é um cliente. Duas colunas quase idênticas formam uma nuvem esticada; um eixo inclinado descreve quase tudo.', keyHint: `${K('Espaço')} rever` },
        takeaway: 'PCA troca colunas redundantes por poucos eixos novos, ordenados pela variância que carregam.',
      },
      {
        id: 'b2', eyebrow: 'Arco 1 · Micro-previsão', kind: 'interactive',
        title: 'Aposta rápida: qual eixo guarda mais?',
        bodyHtml: `<p>Vamos encolher o problema para duas colunas que você conhece bem: <strong>horas estudadas</strong> e <strong>páginas lidas</strong> por 12 alunos na semana da prova. Quem estuda mais tende a ler mais, então a nuvem sai inclinada.</p>
<p>Agora a restrição: você só pode guardar <strong>um número por aluno</strong>. Pode ser só as horas, só as páginas, ou a posição do aluno numa régua nova, inclinada na diagonal da nuvem. Qual escolha preserva mais da diferença entre os alunos, isto é, mais ${T('variancia', 'variância')}?</p>`,
        inlineCheck: {
          type: 'mc', label: 'Palpite rápido · sem nota',
          prompt: 'Guardando um único número por aluno, qual régua preserva mais variância?',
          options: [
            { label: 'Só as horas estudadas', feedback: 'Projetados só nas horas, alunos que leram muito diferente viram empate: sobra 50% da variância.' },
            { label: 'Só as páginas lidas', feedback: 'Mesma coisa do outro lado: 50%. Cada coluna sozinha carrega metade da história.' },
            { label: 'A diagonal de maior espalhamento', feedback: '' },
          ],
          correctIndex: 2,
          tagCorrect: 'Boa aposta', tagWrong: 'Quase',
          feedbackCorrect: `Na diagonal, os alunos continuam bem separados: <strong>${BET_PCT[3]}%</strong> da variância sobrevive. Esse eixo tem nome: <strong>primeira componente principal</strong>, a PC1. Use ${K('1')} ${K('2')} ${K('3')} para comparar as projeções no palco.`,
          feedbackWrong: `Tentador: uma coluna “de verdade” é fácil de explicar. Mas veja o palco: projetados nela, alunos diferentes se amontoam. A diagonal guarda <strong>${BET_PCT[3]}%</strong>. Aperte ${K('3')} para comparar; essa tensão entre interpretável e informativo volta na ponte da Q22.`,
        },
        deepDiveHtml: `<b>Por que as duas réguas originais empatam em 50%?</b> Antes de comparar, horas e páginas foram postas na mesma escala (cada uma dividida pelo seu desvio-padrão). Assim, cada coluna carrega exatamente 1 unidade de variância, de um total de 2. A diagonal carrega $1 + r$, onde $r$ é a ${T('correlacao', 'correlação')} entre elas: com $r \\approx 0{,}87$, sobra $(1 + 0{,}87)/2 \\approx 93\\%$. Guarde isso: <b>a escala muda a resposta</b>. Vamos voltar a esse ponto na armadilha da escala bruta.`,
        stage: { id: 'mat-2-2-world', state: 'bet', figLabel: 'FIG. 02 · QUAL EIXO GUARDA MAIS?', caption: '12 alunos, horas × páginas, em escalas comparáveis. Cada régua candidata passa pelo centro da nuvem.', keyHint: `${K('1')} ${K('2')} ${K('3')} apostar` },
        takeaway: `A diagonal (PC1) guardou ${BET_PCT[3]}% da variância; cada coluna sozinha, 50%.`,
      },
      {
        id: 'b3', eyebrow: 'Arco 2 · Diagrama + prosa', kind: 'diagram',
        title: 'O jogo dos sinais em torno da média',
        bodyHtml: `<p>Para achar a diagonal, o PCA precisa de um número que diga se duas colunas andam juntas. Ele nasce de uma ideia simples. Primeiro, risque a ${T('media', 'média')} de cada coluna: no palco, as linhas tracejadas em 6 horas e nota 6,5. Elas dividem o plano em quatro quadrantes.</p>
<p>Para cada aluno, meça o ${T('desvio', 'desvio')}: quanto ele fugiu da média em horas e quanto fugiu em nota. Acima nas duas, <span class="sig pos" data-sync="pp">+ · +</span>, e o produto é positivo. Abaixo nas duas, <span class="sig pos" data-sync="mm">${MINUS} · ${MINUS}</span>, positivo também. Lados opostos, <span class="sig neg" data-sync="pm">+ · ${MINUS}</span>, dão negativo. Cada produto vira um retângulo: terracota soma, hachurado subtrai. Some tudo, divida por $n - 1$ e você tem a ${T('covariancia', 'covariância')}: aqui, <strong>4,7</strong>.</p>`,
        deepDiveHtml: `<b>Covariância tem unidade.</b> Medir horas em minutos multiplicaria o número por 60, sem mudar nada na relação. Para ter uma medida sem unidade, divide-se pelos desvios-padrão das duas colunas: é a ${T('correlacao', 'correlação de Pearson')}, $r = \\operatorname{Cov}(a_1, a_2) / (s_1 s_2)$, sempre entre $-1$ e $1$. Com estes seis alunos, $r = 4{,}7 / (2{,}90 \\cdot 1{,}73) \\approx 0{,}94$.`,
        stage: { id: 'mat-2-2-world', state: 'signs', figLabel: 'FIG. 03 · JOGO DOS SINAIS', caption: 'Médias tracejadas, quatro quadrantes. Terracota: produto positivo. Hachurado: produto negativo. Passe o mouse num retângulo ou numa linha da tabela.', keyHint: `${K('Espaço')} rever` },
        takeaway: 'Covariância = soma dos produtos dos desvios ÷ (n − 1). Mesmo lado da média: +; lados opostos: −.',
      },
      {
        id: 'b4', eyebrow: 'Arco 2 · Fórmula anatomizada', kind: 'formula',
        title: 'A mesma ideia, escrita em uma linha',
        bodyHtml: `<p>Tudo o que você viu no palco cabe numa linha. A fórmula parece intimidadora só até você lê-la em português, pedaço por pedaço.</p>
<p>No palco ela está quieta, no formato de sempre. Aperte ${K('→')} (ou o botão redondo na borda) e ela se <strong>monta passo a passo</strong>, junto com a leitura em cores: ${S('dev1', 'mat', 'o desvio de $a_1$')}, ${S('dev2', 'slate', 'o desvio de $a_2$')}, ${S('sum', 'ochre', 'a soma')} e ${S('den', 'plum', 'a divisão por $n - 1$')}. Passe o mouse num pedaço, na fórmula, na frase ou aqui no texto, e o par acende dos dois lados. Clique para fixar a explicação.</p>
<p>Ande no seu ritmo com ${K('←')} ${K('→')}. Quando quiser seguir, ${K('↵')}.</p>`,
        deepDiveHtml: `<b>Por que $n - 1$ e não $n$?</b> As médias $\\bar{a}_1$ e $\\bar{a}_2$ saíram dos mesmos dados, então os pontos ficam um pouco mais perto delas do que ficariam da média verdadeira da população. Dividir por $n$ subestimaria a covariância; tirar 1 do denominador (correção de Bessel) compensa esse encolhimento. Com amostras grandes, a diferença some.`,
        stage: { id: 'mat-2-2-formula', figLabel: 'FIG. 04 · COVARIÂNCIA', caption: 'A covariância da figura anterior em notação. Σ ocre · desvio de a₁ terracota · desvio de a₂ ardósia · n − 1 ameixa.', keyHint: `${K('←')} ${K('→')} passos` },
        takeaway: 'Leia: a covariância é a soma, observação por observação, de quanto a₁ fugiu da média vezes quanto a₂ fugiu da média, dividida por n − 1.',
      },
      {
        id: 'b5', eyebrow: 'Arco 3 · Micro-lab', kind: 'interactive',
        title: 'Arraste os pontos e veja os eixos girarem',
        bodyHtml: `<p>Agora é com você. No palco estão os mesmos seis alunos, com a covariância calculada ao vivo. Arraste qualquer ponto (ou use ${K('Tab')} e as setas) e observe as duas retas que cruzam o centro da nuvem.</p>
<p>A mais longa é a ${S('pc1', 'mat', 'PC1')}: a direção de maior espalhamento, o ${T('autovetor', 'autovetor')} principal da matriz de covariância. A mais curta, perpendicular, é a ${S('pc2', 'slate', 'PC2')}. O comprimento de cada uma vem do ${T('autovalor', 'autovalor')} $\\lambda$: quanta variância aquela direção carrega.</p>
<p>Teste as predefinições com ${K('1')} ${K('2')} ${K('3')} ou ${K('Espaço')}. Covariância positiva: a PC1 sobe. Negativa: desce. Nuvem redonda: $\\lambda_1 \\approx \\lambda_2$, nenhuma direção ganha, e cortar dimensão ali jogaria fora metade da história.</p>`,
        deepDiveHtml: `<b>Por baixo do capô.</b> O PCA monta a matriz de covariância $\\Sigma = \\begin{bmatrix} \\operatorname{Var}(a_1) & \\operatorname{Cov} \\\\ \\operatorname{Cov} & \\operatorname{Var}(a_2) \\end{bmatrix}$ e resolve $\\Sigma v = \\lambda v$. Os autovetores $v$ dão as direções; os autovalores $\\lambda$, a variância ao longo delas. A soma $\\lambda_1 + \\lambda_2$ é sempre igual a $\\operatorname{Var}(a_1) + \\operatorname{Var}(a_2)$: o PCA não cria nem destrói variância, só a redistribui nos novos eixos.`,
        stage: { id: 'mat-2-2-lab', figLabel: 'FIG. 05 · LAB PC1/PC2', caption: 'Retas: PC1 e PC2 (comprimento proporcional a √λ). Elipse tracejada: dois desvios-padrão.', keyHint: `${K('1')}${K('2')}${K('3')} predefinições · ${K('Tab')} ponto` },
        takeaway: 'PC1 e PC2 são autovetores da matriz de covariância; λ é a variância em cada direção; λ₁ + λ₂ = Var(a₁) + Var(a₂).',
      },
      {
        id: 'b6', eyebrow: 'Arco 3 · Armadilha da prova', kind: 'trap',
        title: 'Covariância zero não quer dizer independência',
        bodyHtml: `<p>Covariância positiva quer dizer “andam juntas”; negativa, “andam em sentidos opostos”. Parece natural concluir que covariância zero quer dizer “não têm nada a ver uma com a outra”. É exatamente aí que a banca arma a pegadinha.</p>
<p>Olhe o palco: sete pontos sobre a parábola $a_2 = a_1^2$. A dependência é <strong>perfeita</strong>: sabendo $a_1$, você sabe $a_2$. Mas os retângulos da esquerda cancelam os da direita, a soma dá exatamente zero e a melhor reta é horizontal. A covariância só enxerga relação <strong>linear</strong>.</p>
<p>No Enade, a armadilha costuma morar num advérbio: “sempre”, “nunca”, <strong>“totalmente”</strong>. A implicação só vale num sentido: ${T('independencia', 'independência')} ⇒ Cov = 0. A volta falha.</p>`,
        deepDiveHtml: `<b>Quando a volta vale?</b> Num caso especial: se as duas variáveis forem conjuntamente normais, Cov = 0 implica independência. Fora disso, para dependências curvas, cíclicas ou em forma de U, olha-se o gráfico (sempre!) ou medidas como informação mútua.`,
        stage: { id: 'mat-2-2-zero', figLabel: 'FIG. 06 · COV = 0 ≠ INDEPENDÊNCIA', caption: 'a₂ = a₁²: dependência perfeita, retângulos que se cancelam e covariância exatamente zero.', keyHint: `${K('Espaço')} rever` },
        takeaway: 'Cov = 0 não implica independência: só ausência de relação linear (ex.: a₂ = a₁²).',
      },
      {
        id: 'b7', eyebrow: 'Arco 4 · Tabela + scree plot · Q10', kind: 'diagram',
        title: 'Quantas componentes guardar? A tabela da Q10',
        bodyHtml: `<p>Na Q10, uma varejista rodou PCA em cinco atributos de clientes (renda, idade, tempo de casa, ticket médio e frequência de compra) e recebeu a tabela do palco. Cada linha é uma componente; o $\\lambda$ diz quanta variância ela carrega.</p>
<p>Duas regras de bolso decidem o corte. A primeira é a ${T('varexp', 'variância explicada')} acumulada: pare quando a soma cair na ${S('band', 'ochre', 'faixa de 85% a 90%')}. A segunda é o ${S('kaiser', 'plum', 'critério de Kaiser')}: fique com quem tem $\\lambda > 1$, ou seja, quem carrega mais do que um atributo original sozinho. Aqui as duas concordam: PC1 + PC2 somam <strong>86%</strong>.</p>
<p>Um alerta: esses números só valem porque os atributos foram ${T('padronizacao', 'padronizados')}. Aperte ${K('P')} para ver o que acontece com renda em R&#36; e idade em anos na mesma conta.</p>`,
        deepDiveHtml: `<b>${T('kaiser', 'Kaiser')} só faz sentido com dados padronizados</b> (matriz de correlação): cada atributo vale 1 de variância, e a soma dos $\\lambda$ é igual ao número de atributos. Aqui, $3{,}20 + 1{,}10 + 0{,}45 + 0{,}15 + 0{,}10 = 5$. O “cotovelo” do ${T('scree', 'scree plot')} é uma terceira regra, visual: corte onde a curva para de cair forte. Em prova, diga qual critério usou e por quê.`,
        stage: { id: 'mat-2-2-scree', figLabel: 'Q10 · VARIÂNCIA EXPLICADA', caption: 'Barras: % de cada componente. Linha: % acumulada. Faixa ocre: 85–90%. Tracejado ameixa: Kaiser (λ = 1 ↔ 20%).', keyHint: `${K('P')} escala bruta` },
        takeaway: 'Corte: 85–90% acumulado ou Kaiser (λ > 1, só com dados padronizados). Aqui, 2 PCs = 86%.',
      },
      {
        id: 'b8', eyebrow: 'Arco 4 · Armadilha da prova', kind: 'trap',
        title: 'A coluna que grita mais alto sequestra a PC1',
        bodyHtml: `<p>Um colega montou o pipeline do palco para segmentar os clientes da Q10 e chegou animado: “a PC1 explica <strong>99,4%</strong> da variância, então um eixo basta”. O número está certo. A conclusão, não.</p>
<p>Olhe o quadro de variâncias: a renda, em reais, varia na casa dos <strong>milhões</strong>; a idade, na casa das centenas. Como o PCA persegue variância, ele aponta a PC1 quase inteira para a renda. Os 99,4% medem a <strong>unidade</strong> da renda, não a importância dela. O defeito mora na etapa 3: PCA sobre a matriz de covariância dos dados brutos.</p>
<p>Aperte ${K('P')} para inserir a ${T('padronizacao', 'padronização')} (z-score) entre a limpeza e o PCA. Com todos na mesma régua, a tabela volta a ser a da Q10: PC1 64% + PC2 22%.</p>`,
        deepDiveHtml: `<b>O conserto: z-score.</b> Para cada coluna, $z = (x - \\bar{x}) / s$. Depois disso, toda coluna tem média 0 e variância 1, e o PCA passa a trabalhar sobre a matriz de correlação. <b>Quando não padronizar?</b> Quando todas as colunas já estão na mesma unidade e a diferença de escala é informação real, como pixels de uma imagem ou gastos em reais por categoria.`,
        stage: { id: 'mat-2-2-scale', state: 'raw', figLabel: 'FIG. 08 · ESCALA BRUTA', caption: 'Pipeline com o defeito em vermelho. O quadro de variâncias é a pista; P insere o z-score.', keyHint: `${K('P')} padronizar` },
        takeaway: 'Sem padronização, a coluna de maior escala (renda em R$) sequestra a PC1.',
      },
      {
        id: 'b9', eyebrow: 'Arco 5 · Ponte transversal · Q22', kind: 'narrative',
        title: 'PC1 na mesa do diretor',
        bodyHtml: `<p>Para fechar, uma ponte com o eixo de Negócios, no formato das dissertativas transversais (Q22). A equipe gostou do resultado e quer levar a PC1 direto ao diretor comercial como um “índice de valor do cliente”. Parece elegante: um número só, resumindo cinco colunas.</p>
<p>Mas a PC1 é uma <strong>combinação linear</strong> com pesos, os ${T('loadings', 'loadings')}, que ninguém na diretoria escolheu. Ela deixa de fora 36% da variância, e o sinal dela é arbitrário: o mesmo eixo poderia apontar para o lado oposto.</p>
<p>No quiz de fechamento você vai escrever essa resposta em 3 a 5 linhas e conferir com a rubrica da banca. Por enquanto, compare no palco o pedido original com uma comunicação honesta.</p>`,
        deepDiveHtml: `<b>Traduzindo loadings para a diretoria.</b> Se a PC1 tem pesos altos e positivos em renda, ticket e frequência, uma tradução honesta é “clientes que gastam mais e compram mais vezes”, não “valor do cliente”, que soa como lucro e não é. Mostre também o que ficou de fora (36%) e proponha validar o índice contra um KPI real, como receita dos próximos 6 meses, antes de usá-lo em decisões.`,
        stage: {
          figLabel: 'PONTE · Q22 · PRÉ-DISSERTATIVA',
          caption: 'Card-resumo: o que a PC1 é, o que ela não é, e como levá-la à diretoria.',
          concept: {
            kicker: 'Ponte Matemática × Negócios',
            title: 'A PC1 não é um KPI pronto',
            lead: 'É uma combinação linear dos atributos padronizados, com pesos (loadings) escolhidos pela variância, não pela estratégia.',
            compare: {
              left: { title: 'Como foi pedido', tone: 'bad', items: ['“Índice de valor do cliente” num dashboard', 'Um número só, sem explicar os pesos', 'Silêncio sobre os 36% descartados', 'Sinal do eixo tratado como “bom” ou “ruim”'] },
              right: { title: 'Como comunicar', tone: 'good', items: ['Nome honesto a partir dos loadings: “intensidade de compra”', 'Declarar que a PC1 guarda 64% e a PC2 mais 22%', 'Validar contra um KPI real (ex.: receita em 6 meses)', 'Usar como apoio, não como métrica única'] },
            },
          },
        },
        takeaway: 'PC1 não é KPI pronto: traduza loadings, declare a variância descartada e valide com o negócio.',
      },
      {
        id: 'b10', eyebrow: 'Fechamento · Síntese', kind: 'narrative',
        title: 'O mapa da Q10 em cinco frases',
        bodyHtml: `<p>Antes do quiz, junte as peças. Covariância diz se duas colunas andam juntas. A matriz de covariância (ou de correlação, com dados padronizados) guarda todas essas relações de uma vez. Os autovetores dela são os novos eixos; os autovalores, a variância que cada eixo carrega.</p>
<p>Para decidir quantos eixos guardar, some a variância explicada até a faixa de 85–90% ou aplique Kaiser ($\\lambda > 1$), sempre com dados padronizados. E desconfie de duas frases: “Cov = 0 implica independência” e “a PC1 explica 99%, então basta”.</p>
<p>Pronto para o ${K('↵')} final? O <strong>Quiz de Fechamento</strong> traz V/F, ache a falha, a tabela da Q10, um I-II-III, a Asserção-Razão e a dissertativa da Q22.</p>`,
        deepDiveHtml: null,
        stage: {
          figLabel: 'SÍNTESE · CHECKLIST DA Q10',
          caption: 'Cinco frases para levar à prova.',
          concept: {
            kicker: 'Checklist da Q10',
            title: 'O que a banca espera que você saiba de cor',
            points: [
              'PCA troca atributos correlacionados por componentes <b>não correlacionadas</b>, ordenadas por variância.',
              'Direções = <b>autovetores</b> da matriz de covariância; variância em cada uma = <b>autovalores</b> $\\lambda$.',
              'Corte: acumulado em <b>85–90%</b> ou <b>Kaiser</b> ($\\lambda > 1$, só padronizado). Na Q10: 2 PCs = 86%.',
              '<b>Padronize</b> quando as escalas diferem; sem isso, a renda em R&#36; sequestra a PC1.',
              '<b>Cov = 0</b> só nega relação linear; não prova independência.',
            ],
          },
        },
        takeaway: 'Cinco ideias: componentes não correlacionadas, autovetores/autovalores, regra de corte, padronização, Cov = 0 ≠ independência.',
      },
    ],
    quiz: {
      title: 'Quiz de Fechamento · Lição 2.2',
      subtitle: 'Fixe a Q10 e prepare a Q22 no padrão real do Enade: pegadinhas, interpretação de tabela, I-II-III, Asserção-Razão e dissertativa com rubrica.',
      questions: [
        {
          id: 'q1', type: 'tf', badge: 'Enade · Q10',
          promptHtml: '<p>Julgue a afirmação a seguir, com atenção a cada palavra.</p>',
          statementHtml: 'Se duas variáveis têm covariância zero, então elas são totalmente independentes.',
          falseHighlight: 'totalmente independentes',
          correctBool: false,
          explanationHtml: '<p>É <b>falsa</b>. Covariância só mede relação <b>linear</b>. Na parábola $a_2 = a_1^2$, a dependência é perfeita e mesmo assim os retângulos de sinal se cancelam: Cov = 0. A implicação só vale no outro sentido: independência ⇒ Cov = 0.</p>',
        },
        {
          id: 'q2', type: 'mc', badge: 'Ache a falha · Q10',
          promptHtml: `<p>Um analista montou o pipeline abaixo para segmentar clientes e concluiu: <b>“a PC1 explica 99,4% da variância, então um eixo basta”</b>.</p>
<table><thead><tr><th>Etapa</th><th>O que foi feito</th></tr></thead><tbody>
<tr><td>1 · Coletar</td><td>renda (R&#36;), idade (anos), tempo de casa (meses), ticket (R&#36;), frequência</td></tr>
<tr><td>2 · Limpar</td><td>remover duplicatas e nulos, tratar outliers</td></tr>
<tr><td>3 · PCA</td><td>matriz de covariância dos dados brutos</td></tr>
<tr><td>4 · Reportar</td><td>“a PC1 basta” no dashboard</td></tr></tbody></table>
<p>Em qual etapa nasce o defeito que invalida a conclusão?</p>`,
          options: [
            { key: 'A', label: 'Na coleta, porque atributos em unidades diferentes não podem entrar no mesmo modelo.', feedback: 'Coletar em unidades diferentes é normal: cada atributo vem do seu sistema. O problema é o que se faz depois.' },
            { key: 'B', label: 'Na limpeza, porque tratar outliers distorce a variância.', feedback: 'A limpeza está correta; ela não explica uma PC1 com 99,4%.' },
            { key: 'C', label: 'No PCA sobre dados brutos: sem padronização, a renda em reais domina a variância e sequestra a PC1.' },
            { key: 'D', label: 'No relatório, porque 99,4% é alto demais para ser verdade.', feedback: 'O número está certo; a etapa 4 só repete o sintoma. A causa vem antes.' },
            { key: 'E', label: 'Não há defeito: com 99,4%, um eixo realmente basta.', feedback: 'É exatamente a conclusão que a banca quer que você recuse: os 99,4% medem a unidade da renda.' },
          ],
          correctKey: 'C',
          explanationHtml: '<p>O PCA persegue variância. Com a renda em reais (variância na casa dos milhões) e a idade em anos (centenas), a PC1 vira praticamente “a coluna renda”. <b>Conserto:</b> padronizar (z-score) entre a limpeza e o PCA, ou seja, usar a matriz de correlação. Aí a tabela volta a ser PC1 64% + PC2 22%.</p>',
        },
        {
          id: 'q3', type: 'mc', badge: 'Enade · Q10',
          promptHtml: `<p>Uma varejista aplicou PCA a cinco atributos <b>padronizados</b> de clientes e obteve:</p>
<table><thead><tr><th>Componente</th><th>λ</th><th>% variância</th><th>% acumulada</th></tr></thead><tbody>
<tr><td>PC1</td><td>3,20</td><td>64%</td><td>64%</td></tr><tr><td>PC2</td><td>1,10</td><td>22%</td><td>86%</td></tr><tr><td>PC3</td><td>0,45</td><td>9%</td><td>95%</td></tr><tr><td>PC4</td><td>0,15</td><td>3%</td><td>98%</td></tr><tr><td>PC5</td><td>0,10</td><td>2%</td><td>100%</td></tr></tbody></table>
<p>Considerando o critério de Kaiser e a regra de 85–90% de variância acumulada, quantas componentes devem ser retidas?</p>`,
          options: [
            { key: 'A', label: 'Uma, porque a PC1 sozinha concentra a maior parte da variância.', feedback: '64% fica abaixo da faixa de 85–90%, e a PC2 ainda tem λ = 1,10 > 1.' },
            { key: 'B', label: 'Duas, porque PC1 e PC2 têm λ > 1 e somam 86% da variância.' },
            { key: 'C', label: 'Três, porque só com 95% a redução é segura.', feedback: 'λ₃ = 0,45 < 1: a PC3 carrega menos que meio atributo original.' },
            { key: 'D', label: 'Cinco, porque descartar componentes sempre perde informação.', feedback: 'Guardar as cinco não reduz dimensão nenhuma: você só girou os eixos.' },
            { key: 'E', label: 'Não é possível decidir sem a matriz de covariância original.', feedback: 'A tabela de autovalores já basta para aplicar os dois critérios.' },
          ],
          correctKey: 'B',
          explanationHtml: '<p>As duas regras concordam: PC1 e PC2 têm $\\lambda > 1$ (Kaiser) e somam <b>86%</b>, dentro da faixa de 85–90%. Lembre: Kaiser só vale com dados padronizados, quando cada atributo vale 1 de variância e a soma dos $\\lambda$ é 5.</p>',
        },
        {
          id: 'q4', type: 'enade-multi', badge: 'Enade · Q10',
          promptHtml: '<p>Sobre a Análise de Componentes Principais (PCA), avalie as afirmações a seguir.</p>',
          statements: [
            'As direções das componentes principais são os autovetores da matriz de covariância, e os autovalores indicam a variância ao longo de cada uma.',
            'As componentes principais são combinações lineares dos atributos originais e são não correlacionadas entre si.',
            'O PCA é uma técnica supervisionada: usa o rótulo de cada cliente para escolher a direção da PC1.',
          ],
          options: [
            { key: 'A', label: 'I, apenas.' },
            { key: 'B', label: 'III, apenas.' },
            { key: 'C', label: 'I e II, apenas.' },
            { key: 'D', label: 'II e III, apenas.', feedback: 'A III é falsa: o PCA é não supervisionado.' },
            { key: 'E', label: 'I, II e III.', feedback: 'A III é falsa: o PCA não usa rótulo nenhum.' },
          ],
          correctKey: 'C',
          explanationHtml: '<p><b>I</b> e <b>II</b> são verdadeiras: autovetores dão as direções, autovalores a variância, e as componentes são combinações lineares não correlacionadas. <b>III</b> é falsa: o PCA é <b>não supervisionado</b>, olha só para a variância dos atributos. Quem usa rótulo para achar direções é, por exemplo, a LDA.</p>',
        },
        {
          id: 'q5', type: 'assertion-reason', badge: 'Enade · Q10',
          promptHtml: '<p>Monte a sua lógica uma peça por vez: julgue a I, julgue a II e, só se as duas forem verdadeiras, decida se a II justifica a I.</p>',
          assertion1: 'Ao aplicar PCA a atributos medidos em escalas diferentes, como renda (R&#36;) e idade (anos), deve-se padronizar os dados antes.',
          assertion2: 'O PCA busca as direções de máxima variância, e atributos com escala numericamente maior dominam a matriz de covariância.',
          a1True: true, a2True: true, justifies: true,
          explanationHtml: '<p>Alternativa <b>A</b>. As duas são verdadeiras, e a II é o <b>motivo</b> da I. Teste do PORQUE: “padronizo <i>porque</i> o PCA maximiza variância e a escala infla a variância”. A frase explica o motivo. Cuidado com o caso B: duas verdades soltas, como “padronizar é recomendável” e “PCA é não supervisionado”.</p>',
        },
        {
          id: 'q6', type: 'essay-rubric', badge: 'Dissertativa · Q22',
          promptHtml: '<p>A equipe quer levar a PC1 direto ao diretor comercial como <b>“índice de valor do cliente”</b>. Em 3 a 5 linhas: quais são os limites dessa decisão, e como você comunicaria o resultado?</p>',
          placeholder: 'Comece pelo que a PC1 é, e pelo que ela não é…',
          targetWords: '50–90',
          criteria: [
            { id: 'c1', label: 'Interpretabilidade', detail: 'Explica que a PC1 é uma combinação linear dos atributos e traduz os loadings em linguagem de negócio.', keywords: ['loading', 'carga', 'peso', 'combina[cç][aã]o', 'interpret', 'tradu'] },
            { id: 'c2', label: 'Variância descartada', detail: 'Diz que a PC1 guarda 64% e que 36% (incluindo a PC2, com 22%) fica fora da decisão.', keywords: ['64', '36', '22', 'descart', 'perd', 'fora', 'pc2'] },
            { id: 'c3', label: 'Comunicação e risco', detail: 'Propõe como apresentar: nome honesto, validação contra um KPI real, não usar como métrica única.', keywords: ['valid', 'kpi', 'm[eé]trica', 'diretor', 'comunic', 'apresent', 'nome', 'receita', 'risco'] },
          ],
          modelAnswerHtml: '<p>A PC1 é uma combinação linear dos cinco atributos padronizados, com pesos (loadings) escolhidos para maximizar variância, não lucro. Pelos loadings altos em renda, ticket e frequência, um nome honesto seria “intensidade de compra”, não “valor do cliente”. Ela guarda 64% da variância: 36% ficam de fora, incluindo a PC2 (22%), e o sinal do eixo é arbitrário. Eu apresentaria o índice como apoio, mostrando os pesos e o que foi descartado, e o validaria contra um KPI real, como a receita dos próximos 6 meses, antes de usá-lo em decisões.</p>',
        },
      ],
    },
    revisionSummary: {
      takeaways: [
        'PCA troca atributos correlacionados por componentes não correlacionadas, ordenadas da maior para a menor variância.',
        'Covariância = soma dos produtos dos desvios ÷ (n − 1). Mesmo lado da média: +; lados opostos: −. Tem unidade; a correlação não.',
        'As componentes são autovetores da matriz de covariância (ou de correlação); os autovalores λ são a variância em cada direção, e λ₁ + λ₂ + … = variância total.',
        'Na Q10: PC1 + PC2 = 86%, dentro da faixa de 85–90%, e as duas têm λ > 1 (Kaiser). Guardar 2 componentes.',
        'Com escalas diferentes, padronize (z-score) antes do PCA.',
        'A PC1 não é KPI pronto: traduza os loadings, declare a variância descartada e valide com um indicador de negócio.',
      ],
      traps: [
        { title: 'Cov = 0 ⇒ “totalmente independentes”', body: 'Falso. Covariância só mede relação linear: em a₂ = a₁² a dependência é perfeita e Cov = 0. A volta (independência ⇒ Cov = 0) é que vale.' },
        { title: '“A PC1 explica 99,4%, então basta”', body: 'Sem padronização, a coluna de maior escala (renda em R$) sequestra a PC1. Os 99,4% medem a unidade, não a importância.' },
        { title: 'Kaiser com dados brutos', body: 'λ > 1 só tem sentido na matriz de correlação (dados padronizados), em que cada atributo vale 1 de variância.' },
        { title: '“O PCA é supervisionado”', body: 'Falso. O PCA olha só a variância dos atributos; não usa rótulo nenhum.' },
        { title: 'Asserção-Razão com duas verdades soltas', body: 'Julgue I, julgue II e só então o PORQUE. Duas afirmações verdadeiras sem relação de causa são alternativa B, não A.' },
      ],
    },
  };
})();
