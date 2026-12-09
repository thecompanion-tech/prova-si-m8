/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Shared Gold Standard Study Engine
   Renders data/gold/<lesson-id>.js with:
   - Adaptive editorial / split / drill (MC, I-II-III, Asserção-Razão, V/F, Essay)
   - Notebook "Para anotar no caderno" highlights + full Revisão (R) sheet
   - Universal clickable Glossary tooltips EVERYWHERE (prose + visuals + quiz)
   - KaTeX math rendering + optional Variant-E Formula UI (M8.FormulaUI)
   - Live M8AI tutor ("Perguntar A") & essay grading (/api/m8/grade)
   - Progress synced to localStorage['m8-study-<id>'] + m8-companion-v1.last
   ══════════════════════════════════════════════════════════════════════ */
window.M8GOLD = window.M8GOLD || {};

(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const IC = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    book: '<path d="M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3z"/><path d="M18 8h2v11"/><path d="M8 9h6M8 13h5"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8.5l1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2z"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  };
  const ic = (k, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;

  /* ── KaTeX math rendering ── */
  const decodeEnt = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const MATH_RE = /\$\$([\s\S]+?)\$\$|(?<![\\A-Za-z0-9$])\$(?![\s$])([^$\n]+?)(?<![\s\\])\$(?![A-Za-z0-9])/g;
  function mathHTML(s) {
    if (s == null) return '';
    s = String(s);
    if (typeof window.katex === 'undefined' || s.indexOf('$') < 0) return s;
    return s.replace(MATH_RE, (m, disp, inl) => {
      const tex = decodeEnt(disp != null ? disp : inl);
      try { return window.katex.renderToString(tex, { displayMode: disp != null, throwOnError: false, strict: 'ignore' }); }
      catch (e) { return m; }
    });
  }

  /* ── Glossary helper usable inside lesson data as {{key|label}} or T('key','label') ── */
  let TERMS = {};
  function renderTerms(html) {
    if (!html) return '';
    return String(html).replace(/\{\{([a-z0-9_-]+)\|([^}]+)\}\}/gi, (_, k, lbl) => {
      const key = k.toLowerCase();
      return `<span class="term" tabindex="0" data-term="${esc(key)}">${lbl}</span>`;
    });
  }
  const rich = html => mathHTML(renderTerms(html || ''));

  /* ── Determine lesson id from ?id=... ── */
  const params = new URLSearchParams(location.search);
  const LESSON_ID = (params.get('id') || 'comp-1-1').replace(/[^a-z0-9-]/gi, '');

  function loadLessonScript(id) {
    return new Promise((resolve, reject) => {
      if (window.M8GOLD[id]) return resolve(window.M8GOLD[id]);
      const sc = document.createElement('script');
      sc.src = `data/gold/${id}.js`;
      sc.onload = () => window.M8GOLD[id] ? resolve(window.M8GOLD[id]) : reject(new Error('Lesson did not register: ' + id));
      sc.onerror = () => reject(new Error('Failed to load data/gold/' + id + '.js'));
      document.head.appendChild(sc);
    });
  }

  /* ── Tooltip engine (universal: prose, visuals, quiz, revision) ── */
  const tip = $('#tip');
  let tipFor = null, tipPinned = false;
  function showTip(el, pin) {
    const d = TERMS[el.dataset.term];
    if (!d) return;
    $('.pt', tip).textContent = d.pt || d[0] || '';
    $('.en', tip).textContent = d.en || d[1] || '';
    $('.df', tip).innerHTML = rich(d.def || d[2] || '');
    if (tipFor && tipFor !== el) tipFor.classList.remove('open');
    tipFor = el; tipPinned = !!pin; el.classList.add('open');
    tip.classList.add('on');
    const r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    const left = Math.max(12, Math.min(innerWidth - tw - 12, r.left + r.width / 2 - tw / 2));
    const top = r.top - th - 10 > 62 ? r.top - th - 10 : r.bottom + 10;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hideTip() {
    tip.classList.remove('on');
    if (tipFor) tipFor.classList.remove('open');
    tipFor = null; tipPinned = false;
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const t = e.target.closest && e.target.closest('.term[data-term]');
    if (t) { if (!tipPinned || tipFor !== t) showTip(t, false); }
    else if (!tipPinned && !(e.target.closest && e.target.closest('.tip'))) hideTip();
  });
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('.term[data-term]');
    if (t) { e.stopPropagation(); if (tipFor === t && tipPinned) hideTip(); else showTip(t, true); return; }
    if (tipPinned && !(e.target.closest && e.target.closest('.tip'))) hideTip();
  }, true);

  /* ── Theme ── */
  function paintTheme() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('#btnTheme').innerHTML = ic(dark ? 'sun' : 'moon');
  }
  function toggleTheme() {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try { const s = JSON.parse(localStorage.getItem('m8-companion-v1') || '{}'); s.theme = t; localStorage.setItem('m8-companion-v1', JSON.stringify(s)); } catch (e) {}
    paintTheme();
  }
  paintTheme();
  $('#btnTheme').addEventListener('click', toggleTheme);

  /* ── Boot lesson ── */
  loadLessonScript(LESSON_ID).then(boot).catch(err => {
    $('#host').innerHTML = `<div class="ly-ed"><h1 class="arc-h1">Lição não encontrada</h1><p class="prose">${esc(err.message)}</p><p><a href="index.html" class="btn-g">Voltar à trilha</a></p></div>`;
  });

  function boot(L) {
    TERMS = L.terms || {};
    document.documentElement.dataset.axis = L.axis || 'comp';
    document.title = `${L.code} · ${L.title} · the Companion`;

    const STEPS = (L.steps || []).concat([{ id: 'done', kind: 'done', arc: 'Fechamento', title: 'Resumo & Próxima Lição' }]);
    const N = STEPS.length - 1; // real steps count
    const STORE_KEY = 'm8-study-' + L.id;

    const st = { cur: 0, seen: 0, answers: {}, essays: {}, done: false };
    try { Object.assign(st, JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); } catch (e) {}
    if (!st.answers || typeof st.answers !== 'object') st.answers = {};
    if (!st.essays || typeof st.essays !== 'object') st.essays = {};

    const drillSteps = STEPS.filter(s => s.kind === 'mc' || s.kind === 'multi' || s.kind === 'ar' || s.kind === 'tf');

    function computeScore() {
      let score = 0, answered = 0;
      drillSteps.forEach(d => {
        if (st.answers[d.id] != null) {
          answered++;
          if (st.answers[d.id] === d.ans) score++;
        }
      });
      return { score, answered, total: drillSteps.length };
    }

    function save() {
      const q = computeScore();
      st.n = N;
      st.at = Date.now();
      st.quiz = { score: q.score, total: q.total };
      if (cur >= N) st.done = true;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {}
      try {
        const g = JSON.parse(localStorage.getItem('m8-companion-v1') || '{}') || {};
        if (g.last !== L.id) { g.last = L.id; localStorage.setItem('m8-companion-v1', JSON.stringify(g)); }
      } catch (e) {}
    }

    const host = $('#host'), shell = $('#shell'), prog = $('#prog');
    const btnNext = $('#btnNext'), btnBack = $('#btnBack');
    let cur = -1;
    let activeCleanup = null;

    // Build progress strip
    STEPS.slice(0, N).forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      const isDr = ['mc', 'multi', 'ar', 'tf', 'essay'].includes(s.kind);
      b.className = isDr ? 'dr' : '';
      b.title = `${String(i + 1).padStart(2, '0')} · ${s.title || s.arc || ''}`;
      b.setAttribute('aria-label', b.title);
      b.addEventListener('click', () => go(i));
      prog.appendChild(b);
    });

    function paintChrome() {
      const s = STEPS[cur];
      $$('#prog button').forEach((b, i) => {
        const step = STEPS[i];
        b.classList.toggle('cur', i === cur);
        b.classList.toggle('seen', i < cur || i <= (st.seen || 0));
        const ans = st.answers[step.id];
        b.classList.toggle('ok', (ans != null && ans === step.ans) || !!st.essays[step.id]);
        b.classList.toggle('no', ans != null && ans !== step.ans);
      });
      $('#crumbArc').textContent = `${L.code} · ${s.arc || L.axisLabel || ''}`;
      $('#crumbTitle').textContent = s.title || L.title;
      $('#count').innerHTML = cur >= N ? `<b>${N}</b> / ${N}` : `<b>${String(cur + 1).padStart(2, '0')}</b> / ${N}`;
      btnBack.style.visibility = cur === 0 ? 'hidden' : 'visible';
      $('#footHint').textContent = s.hint || (['mc', 'multi', 'ar', 'tf'].includes(s.kind) ? 'Responda no estilo do simulado · teclas 1–5 ou A–E · Enter avança' : 'Enter ou → avança · R abre Guia do Caderno · A chama o tutor');
      if (cur >= N) {
        $('#nextLbl').textContent = L.nextUrl ? 'Próxima lição' : 'Voltar à trilha';
      } else if (cur === N - 1) {
        $('#nextLbl').textContent = 'Concluir lição';
      } else {
        $('#nextLbl').textContent = 'Continuar';
      }
      btnNext.disabled = false;
    }

    function cadernoHTML(note) {
      if (!note) return '';
      return `<div class="caderno"><div class="caderno-hd">${ic('pen')}Para anotar no caderno</div><div class="caderno-bd">${rich(note)}</div></div>`;
    }

    function renderStep(s) {
      if (activeCleanup) { try { activeCleanup(); } catch (e) {} activeCleanup = null; }
      const isDrill = ['mc', 'multi', 'ar', 'tf', 'essay'].includes(s.kind);
      shell.classList.toggle('is-drill', isDrill);

      /* ── DONE SCREEN ── */
      if (s.kind === 'done') {
        const q = computeScore();
        const notes = STEPS.filter(x => x.caderno).map(x => `<li><b>${esc(x.title || x.arc)}:</b> ${rich(x.caderno)}</li>`).join('');
        host.innerHTML = `<div class="done-box">
          <div class="arc-pill"><i></i>Lição ${esc(L.code)} concluída</div>
          <h1 class="arc-h1">${esc(L.title)}</h1>
          <div class="done-score">
            <div class="ds-k"><span class="v">${q.score}/${q.total}</span><span class="l">acertos nas questões estilo simulado</span></div>
            <div class="ds-k"><span class="v">${STEPS.filter(x => x.caderno).length}</span><span class="l">notas-chave pro caderno</span></div>
            <div class="ds-k"><span class="v">${Object.keys(TERMS).length}</span><span class="l">termos no glossário</span></div>
          </div>
          <div class="vis-card">
            <div class="vis-hd"><span class="lbl">${ic('pen')}<b>Checklist final do seu caderno</b></span><button type="button" class="tbtn" id="dnRev">${ic('book')}Abrir Guia Completo (R)</button></div>
            <div class="prose"><ul>${notes}</ul></div>
          </div>
          <div class="done-acts">
            ${L.nextUrl ? `<a class="btn-p" href="${esc(L.nextUrl)}">Ir para ${esc(L.nextLabel || 'próxima lição')}${ic('arrowR')}</a>` : ''}
            <a class="btn-g" href="index.html">Voltar à trilha M8</a>
            <button type="button" class="btn-g" id="dnRestart">Rever desde o passo 1</button>
          </div>
        </div>`;
        $('#dnRev', host).addEventListener('click', openReview);
        $('#dnRestart', host).addEventListener('click', () => go(0));
        return;
      }

      /* ── EDITORIAL (Opening or pure conceptual turn) ── */
      if (s.kind === 'editorial') {
        host.innerHTML = `<div class="ly-ed">
          ${s.arcBanner ? `<div class="arc-pill"><i></i>${esc(s.arcBanner)}</div>` : ''}
          ${s.heading ? `<h1 class="arc-h1">${rich(s.heading)}</h1>` : ''}
          <div class="prose">${(s.prose || []).map(p => `<p>${rich(p)}</p>`).join('')}</div>
          ${s.visualHtml ? `<div class="vis-card">${s.visualTitle ? `<div class="vis-hd"><span class="lbl"><b>${rich(s.visualTitle)}</b></span>${s.visualBadge ? `<span class="chip hi">${esc(s.visualBadge)}</span>` : ''}</div>` : ''}${rich(s.visualHtml)}</div>` : ''}
          ${cadernoHTML(s.caderno)}
        </div>`;
        return;
      }

      /* ── SPLIT (Mentor prose on left + Visual/Formula/Table on right) ── */
      if (s.kind === 'split') {
        host.innerHTML = `<div class="ly-split">
          <div class="prose-col">
            ${s.arcBanner ? `<div class="arc-pill"><i></i>${esc(s.arcBanner)}</div>` : ''}
            <div class="prose">${(s.prose || []).map(p => `<p>${rich(p)}</p>`).join('')}</div>
            ${cadernoHTML(s.caderno)}
          </div>
          <div class="vis-card" id="visCard">
            ${s.visualTitle ? `<div class="vis-hd"><span class="lbl"><b>${rich(s.visualTitle)}</b></span>${s.visualBadge ? `<span class="chip hi">${esc(s.visualBadge)}</span>` : ''}</div>` : ''}
            <div id="visBody"></div>
          </div>
        </div>`;
        const vb = $('#visBody', host);
        if (s.formulaUI && window.M8 && window.M8.FormulaUI) {
          const f = window.M8.FormulaUI.mount(vb, s.formulaUI);
          activeCleanup = () => { try { f.destroy(); } catch (e) {} };
        } else if (typeof s.renderVisual === 'function') {
          const ret = s.renderVisual(vb, { rich, esc, ic, mathHTML });
          if (typeof ret === 'function') activeCleanup = ret;
        } else {
          vb.innerHTML = rich(s.visualHtml || '');
        }
        return;
      }

      /* ── SIMULADO DRILL (mc / multi / ar / tf) ── */
      if (['mc', 'multi', 'ar', 'tf'].includes(s.kind)) {
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const picked = st.answers[s.id];
        const answered = picked != null;

        let bodyExtra = '';
        if (s.contextHtml) bodyExtra += `<div class="dr-context">${rich(s.contextHtml)}</div>`;
        if (s.kind === 'multi' && Array.isArray(s.statements)) {
          bodyExtra += `<div class="stmts">${s.statements.map((t, i) => `<div class="stmt"><b>${['I.', 'II.', 'III.', 'IV.'][i]}</b>${rich(t)}</div>`).join('')}</div>`;
        }
        if (s.kind === 'ar') {
          bodyExtra += `<div class="ar-box">
            <div class="ar-prop"><b>I.</b>${rich(s.p1)}</div>
            <div class="ar-porque">PORQUE</div>
            <div class="ar-prop"><b>II.</b>${rich(s.p2)}</div>
          </div>`;
        }
        const opts = s.kind === 'tf' ? ['Verdadeiro', 'Falso']
          : (s.kind === 'ar' && (!s.opts || !s.opts.length))
            ? [
              'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
              'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
              'A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.',
              'A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.',
              'As asserções I e II são proposições falsas.',
            ]
            : (s.opts || []);

        const badge = s.badge || ({ mc: 'Simulado · Múltipla Escolha', multi: 'Simulado · Enade I, II, III', ar: 'Simulado · Asserção-Razão', tf: 'Simulado · Verdadeiro ou Falso' }[s.kind]);

        host.innerHTML = `<div class="ly-drill">
          <div class="dr-top">
            <span class="dr-pill">${ic('target')}${esc(badge)}</span>
            ${s.examTag ? `<span class="chip hi">${esc(s.examTag)}</span>` : ''}
          </div>
          <div class="dr-card">
            <div class="dr-stem">${rich(s.stem)}</div>
            ${bodyExtra}
            <div class="opts">${opts.map((o, i) => {
              let cls = '';
              if (answered) {
                if (i === s.ans) cls = 'ok';
                else if (i === picked) cls = 'no';
              }
              return `<button type="button" class="opt ${cls}" data-i="${i}" ${answered ? 'disabled' : ''}>
                <span class="ltr">${s.kind === 'tf' ? (i === 0 ? 'V' : 'F') : letters[i]}</span>
                <span>${rich(o)}</span>
              </button>`;
            }).join('')}</div>
            ${answered ? `<div class="exp ${picked === s.ans ? 'ok' : 'no'}">
              <div><b>${picked === s.ans ? 'Correto!' : `Atenção — o gabarito é ${s.kind === 'tf' ? (s.ans === 0 ? 'Verdadeiro' : 'Falso') : letters[s.ans]}.`}</b></div>
              <div>${rich(s.exp)}</div>
            </div>` : ''}
            ${answered && s.caderno ? cadernoHTML(s.caderno) : ''}
          </div>
        </div>`;

        if (!answered) {
          $$('.opt', host).forEach(b => b.addEventListener('click', () => {
            st.answers[s.id] = +b.dataset.i;
            save();
            renderStep(s);
            paintChrome();
          }));
        }
        return;
      }

      /* ── DISSERTATIVA / RECALL ABERTO (with M8AI.grade + Rubric fallback) ── */
      if (s.kind === 'essay') {
        const saved = st.essays[s.id] || { draft: '', result: null };
        let grading = false;

        function paintEssay() {
          host.innerHTML = `<div class="ly-drill">
            <div class="dr-top">
              <span class="dr-pill essay">${ic('spark')}${esc(s.badge || 'Simulado · Dissertativa com Rubrica')}</span>
              ${s.examTag ? `<span class="chip hi">${esc(s.examTag)}</span>` : ''}
            </div>
            <div class="dr-card">
              <div class="dr-stem">${rich(s.prompt)}</div>
              ${s.contextHtml ? `<div class="dr-context">${rich(s.contextHtml)}</div>` : ''}
              <textarea id="esIn" class="essay-in" placeholder="Escreva sua resposta completa em 3–6 linhas (como você responderia na prova)…">${esc(saved.draft || '')}</textarea>
              <div class="essay-acts">
                <button type="button" class="btn-p" id="esGrade" ${grading ? 'disabled' : ''}>${ic('spark')}${grading ? 'Corrigindo com IA…' : 'Corrigir resposta'}</button>
                <button type="button" class="btn-g" id="esModel">Mostrar padrão de resposta + rubrica</button>
              </div>
              <div id="esOut"></div>
              ${saved.result && s.caderno ? cadernoHTML(s.caderno) : ''}
            </div>
          </div>`;

          const ta = $('#esIn', host);
          ta.addEventListener('input', () => { saved.draft = ta.value; });
          ta.addEventListener('keydown', e => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); submitEssay(); }
          });
          $('#esGrade', host).addEventListener('click', submitEssay);
          $('#esModel', host).addEventListener('click', () => {
            saved.result = { mode: 'self' };
            st.essays[s.id] = saved;
            save(); paintEssay(); paintChrome();
          });

          const out = $('#esOut', host);
          if (saved.result) {
            const r = saved.result;
            const rubHTML = (s.rubric || []).map(item => `<label class="rub-row"><input type="checkbox" checked><span>${rich(item.label)}</span></label>`).join('');
            if (r.mode === 'ai') {
              const cls = r.verdict === 'solid' ? 'ok' : r.verdict === 'partial' ? '' : 'no';
              out.innerHTML = `<div class="exp ${cls}">
                <div><b>Correção IA (${r.score != null ? r.score + '/100' : r.verdict}):</b> ${esc(r.feedback)}</div>
                <div class="rub-list">${(r.criteria || []).map(c => `<div class="rub-row"><b style="color:${c.met ? 'var(--ok)' : 'var(--bad)'}">${c.met ? '✓' : '✗'}</b><span>${esc(c.note || c.id)}</span></div>`).join('')}</div>
                <div style="margin-top:6px"><b>Padrão de resposta completo:</b> ${rich(s.modelAnswer)}</div>
              </div>`;
            } else {
              const loginLine = r.mode === 'login_required'
                ? `<p><b>Correção automática com IA:</b> <a href="${esc(r.loginUrl || '/login')}" style="color:var(--brand);font-weight:600">Entre no the Companion</a> para correção personalizada. Enquanto isso, confira ponto a ponto na rubrica:</p>`
                : '';
              out.innerHTML = `<div class="exp ok">
                ${loginLine}
                <div><b>Padrão de resposta:</b> ${rich(s.modelAnswer)}</div>
                <div class="rub-list">${rubHTML}</div>
              </div>`;
            }
          }
        }

        async function submitEssay() {
          const answer = (saved.draft || '').trim();
          if (answer.length < 15) {
            $('#esOut', host).innerHTML = `<div class="exp no">Escreva pelo menos 1–2 frases completas antes de corrigir (ou clique em “Mostrar padrão de resposta”).</div>`;
            return;
          }
          grading = true; paintEssay();
          let res = { mode: 'offline' };
          try {
            if (window.M8AI && typeof window.M8AI.grade === 'function') {
              res = await window.M8AI.grade({
                lessonId: L.id, itemId: s.id, kind: s.gradeKind || 'essay',
                prompt: (s.prompt || '').replace(/<[^>]+>/g, ' '),
                rubric: s.rubric || [], modelAnswer: (s.modelAnswer || '').replace(/<[^>]+>/g, ' '),
                answer,
              });
            }
          } catch (e) { res = { mode: 'offline' }; }
          grading = false;
          saved.result = res;
          st.essays[s.id] = saved;
          save(); paintEssay(); paintChrome();
        }

        paintEssay();
      }
    }

    function go(idx) {
      idx = Math.max(0, Math.min(STEPS.length - 1, idx));
      if (idx === cur) return;
      hideTip();
      cur = idx;
      st.cur = idx;
      st.seen = Math.max(st.seen || 0, idx);
      save();
      if (location.hash !== '#' + STEPS[idx].id) history.replaceState(null, '', '#' + STEPS[idx].id);
      renderStep(STEPS[idx]);
      paintChrome();
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (window.M8AI && window.M8AI.refresh) window.M8AI.refresh();
    }

    /* ── Revisão (R) — Guia Completo do Caderno + Glossário ── */
    function openReview() {
      const ov = $('#ovReview');
      $('#rvTitle').textContent = `Guia do Caderno · ${L.code} ${L.title}`;
      const notes = STEPS.filter(x => x.caderno);
      const gloss = Object.entries(TERMS);
      $('#rvBody').innerHTML = `
        <div class="rev-sec">
          <h3>Resumo para anotar no caderno (${notes.length} pontos-chave)</h3>
          <div class="rev-list">${notes.map((x, i) => `<div class="rev-item"><b>${String(i + 1).padStart(2, '0')} · ${esc(x.title || x.arc)}:</b> ${rich(x.caderno)}</div>`).join('')}</div>
        </div>
        <div class="rev-sec">
          <h3>Glossário completo da lição (${gloss.length} termos PT ↔ EN)</h3>
          <div class="gloss-grid">${gloss.map(([, d]) => `<div class="gloss-item"><div class="gt"><b>${esc(d.pt || d[0])}</b><span>${esc(d.en || d[1] || '')}</span></div><div>${rich(d.def || d[2])}</div></div>`).join('')}</div>
        </div>`;
      ov.classList.add('show');
    }
    $('#btnReview').addEventListener('click', openReview);
    $('#closeReview').addEventListener('click', () => $('#ovReview').classList.remove('show'));
    $('#printReview').addEventListener('click', () => window.print());
    $('#ovReview').addEventListener('click', e => { if (e.target.id === 'ovReview') $('#ovReview').classList.remove('show'); });

    $('#btnHelp').addEventListener('click', () => $('#ovHelp').classList.add('show'));
    $('#closeHelp').addEventListener('click', () => $('#ovHelp').classList.remove('show'));
    $('#ovHelp').addEventListener('click', e => { if (e.target.id === 'ovHelp') $('#ovHelp').classList.remove('show'); });

    btnNext.addEventListener('click', () => {
      if (cur >= N) { location.href = L.nextUrl || 'index.html'; return; }
      go(cur + 1);
    });
    btnBack.addEventListener('click', () => { if (cur > 0) go(cur - 1); });

    document.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tg = e.target;
      const typing = tg && (tg.tagName === 'TEXTAREA' || tg.tagName === 'INPUT');
      if (e.key === 'Escape') { $$('.ov.show').forEach(o => o.classList.remove('show')); hideTip(); return; }
      if (typing) return;
      if (e.key === 't' || e.key === 'T') { toggleTheme(); return; }
      if (e.key === 'r' || e.key === 'R') { $('#ovReview').classList.contains('show') ? $('#ovReview').classList.remove('show') : openReview(); return; }
      if (e.key === '?') { $('#ovHelp').classList.toggle('show'); return; }
      if ($('.ov.show')) return;

      const s = STEPS[cur];
      // Quick option keys for drills
      if (['mc', 'multi', 'ar', 'tf'].includes(s.kind) && st.answers[s.id] == null) {
        const k = e.key.toUpperCase();
        const map = s.kind === 'tf' ? { V: 0, F: 1, '1': 0, '2': 1 } : { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, A: 0, B: 1, C: 2, D: 3, E: 4 };
        if (k in map) {
          const btn = $(`.opt[data-i="${map[k]}"]`, host);
          if (btn) { e.preventDefault(); btn.click(); return; }
        }
      }
      if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (tg && tg.tagName === 'BUTTON' && e.key === 'Enter') return;
        e.preventDefault();
        if (cur >= N) location.href = L.nextUrl || 'index.html';
        else go(cur + 1);
      } else if (e.key === 'ArrowLeft') {
        if (cur > 0) { e.preventDefault(); go(cur - 1); }
      }
    });

    /* ── M8AI Tutor ── */
    function initAI() {
      if (!window.M8AI || initAI.done) return;
      initAI.done = true;
      try {
        window.M8AI.init({
          lessonId: L.id,
          lessonTitle: `${L.code} · ${L.title}`,
          mountTrigger: '#aiSlot',
          triggerClass: 'tbtn',
          iconClass: 'i',
          getSceneContext: () => {
            const s = STEPS[cur] || STEPS[0];
            const txt = (s.prose ? s.prose.join(' ') : s.stem || s.prompt || '').replace(/<[^>]+>/g, ' ').replace(/\{\{[^|]+\|([^}]+)\}\}/g, '$1').replace(/\s+/g, ' ').trim();
            return { sceneId: s.id, sceneTitle: s.title || s.arc, arc: s.arc || '', narration: txt };
          },
        });
      } catch (e) {}
    }
    if (window.M8AI) initAI(); else document.addEventListener('DOMContentLoaded', initAI);

    function syncHash() {
      const hid = location.hash.slice(1);
      const idx = STEPS.findIndex(x => x.id === hid);
      go(idx >= 0 ? idx : Math.min(st.cur || 0, N));
    }
    window.addEventListener('hashchange', syncHash);
    syncHash();
  }
})();
