/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — AI helper (window.M8AI)
   Classic <script defer src="js/m8-ai.js">. Zero dependencies.

   M8AI.init({ lessonId, lessonTitle, getSceneContext, mountTrigger, triggerClass })
   M8AI.grade(payload)  → Promise<{ mode:'ai', verdict, score, feedback, criteria }
                                 | { mode:'login_required', loginUrl }
                                 | { mode:'offline' }>
   M8AI.getAuthState()  → 'ready' | 'login_required' | 'offline'
   M8AI.open() / M8AI.close() / M8AI.isOpen() / M8AI.whenReady()

   Auth policy: lessons are public; /api/m8/ask and /api/m8/grade need a
   Companion session. API paths are root-absolute on purpose (the static
   site lives under a sub-path, the API does not); site assets stay relative.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.M8AI) return;

  var API = (window.M8AI_API_BASE || '') + '/api/m8';
  var PROBE_TIMEOUT = 4000;
  var ASK_TIMEOUT = 30000;
  var MAX_HISTORY = 8; // 4 turns (user + assistant)

  var state = 'offline';        // public auth state
  var probing = true;
  var userName = '';
  var probePromise = null;
  var opts = {};
  var trigger = null, pop = null, lastFocus = null, openFlag = false;
  var histories = {};           // sceneId → [{ role, text }]
  var busy = false;

  /* ───────── icons (stroke-width 2, currentColor) ───────── */
  var IC = {
    ask: '<path d="M5 18.5V6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9z"/><path d="M9.6 8.9a2.4 2.4 0 1 1 3.3 2.2c-.5.2-.9.7-.9 1.3"/><path d="M12 14.3v.01"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    send: '<path d="M5 12h13M13 6l6 6-6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    plug: '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8.5l1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2z"/>',
  };
  function svg(name, cls) { return '<svg class="' + (cls || 'm8ai-i') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[name] + '</svg>'; }

  /* ───────── safe formatting ───────── */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inline(s) {
    // s is already escaped
    var codes = [];
    s = s.replace(/`([^`\n]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/__([^_\n]+)__/g, '<b>$1</b>');
    s = s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<i>$2</i>').replace(/(^|[^_\w])_([^_\n]+)_(?!\w)/g, '$1<i>$2</i>');
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + codes[+i] + '</code>'; });
  }
  function fmt(text) {
    var lines = esc(String(text || '').trim()).split(/\n/);
    var out = [], list = null, para = [];
    function flushPara() { if (para.length) { out.push('<p>' + inline(para.join('<br>')) + '</p>'); para = []; } }
    function flushList() { if (list) { out.push('<' + list.tag + '>' + list.items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</' + list.tag + '>'); list = null; } }
    lines.forEach(function (ln) {
      var m = ln.match(/^\s*(?:[-*•]|(\d+)[.)])\s+(.*)$/);
      if (m) { flushPara(); var tag = m[1] ? 'ol' : 'ul'; if (!list || list.tag !== tag) { flushList(); list = { tag: tag, items: [] }; } list.items.push(m[2]); return; }
      if (!ln.trim()) { flushPara(); flushList(); return; }
      flushList(); para.push(ln.replace(/^#{1,6}\s+/, ''));
    });
    flushPara(); flushList();
    return out.join('');
  }

  function loginUrl() {
    var next = location.pathname + location.search + location.hash;
    return '/login?next=' + encodeURIComponent(next);
  }

  /* ───────── network ───────── */
  function withTimeout(ms) {
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
    return { signal: ctl ? ctl.signal : undefined, done: function () { clearTimeout(t); } };
  }
  function readJSON(res) {
    var ct = (res.headers && res.headers.get('content-type')) || '';
    if (ct.indexOf('json') < 0) return Promise.reject(new Error('not-json'));
    return res.json();
  }
  function setState(s) {
    state = s; probing = false;
    if (trigger) { trigger.dataset.state = s; trigger.setAttribute('title', s === 'ready' ? 'Perguntar ao tutor (A)' : 'Perguntar (A)'); }
    if (openFlag) renderBody();
  }
  function probe() {
    if (probePromise) return probePromise;
    if (location.protocol === 'file:' || typeof fetch !== 'function') { setState('offline'); probePromise = Promise.resolve(state); return probePromise; }
    var to = withTimeout(PROBE_TIMEOUT);
    probePromise = fetch(API + '/me', { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal: to.signal })
      .then(function (res) { if (!res.ok) throw new Error('http-' + res.status); return readJSON(res); })
      .then(function (j) {
        if (j && j.authenticated === true) { userName = j.name || ''; setState('ready'); }
        else if (j && j.authenticated === false) setState('login_required');
        else setState('offline');
        return state;
      })
      .catch(function () { setState('offline'); return state; })
      .then(function (s) { to.done(); return s; });
    return probePromise;
  }
  function post(path, body, ms) {
    var to = withTimeout(ms || ASK_TIMEOUT);
    return fetch(API + path, {
      method: 'POST', credentials: 'same-origin', signal: to.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    }).then(function (res) {
      to.done();
      if (res.status === 401) { setState('login_required'); return { status: 401 }; }
      return readJSON(res).then(function (j) { return { status: res.status, ok: res.ok, json: j }; }, function () { return { status: res.status, ok: false, json: null }; });
    }, function (err) { to.done(); throw err; });
  }

  /* ───────── styles ───────── */
  var CSS = [
    '.m8ai-i{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.m8ai-pop,.m8ai-float{--a-card:var(--card,#ffffff);--a-bg:var(--bg,#fbf9f5);--a-soft:var(--surface,#f3f1ec);--a-ink:var(--ink,#262522);--a-ink2:var(--ink-2,#4c4944);--a-muted:var(--muted,#777168);--a-hair:var(--hair,#dedad2);--a-hair2:var(--hair-2,#c8c2b8);--a-brand:var(--brand,#0f766e);--a-mat:var(--mat,#275d7d);--a-bad:var(--bad,#b84438);--a-on-brand:#ffffff;--a-shadow:0 1px 0 rgba(30,41,59,.04),0 24px 60px -24px rgba(30,41,59,.32)}',
    'html[data-theme="dark"] .m8ai-pop,html[data-theme="dark"] .m8ai-float{--a-card:var(--card,#2a2926);--a-bg:var(--bg,#1d1d1b);--a-soft:var(--surface,#262522);--a-ink:var(--ink,#ebe8e2);--a-ink2:var(--ink-2,#c3beb5);--a-muted:var(--muted,#8d887f);--a-hair:var(--hair,#3a3835);--a-hair2:var(--hair-2,#4a4742);--a-brand:var(--brand,#2ea99a);--a-mat:var(--mat,#6aa6c8);--a-on-brand:#10201d;--a-shadow:0 1px 0 rgba(0,0,0,.3),0 30px 70px -26px rgba(0,0,0,.7)}',
    /* floating trigger (only when no mount container is given) */
    '.m8ai-float{position:fixed;right:20px;top:64px;z-index:40;display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:9px;border:1px solid var(--a-hair);background:var(--a-card);color:var(--a-ink2);font:500 12px Inter,-apple-system,BlinkMacSystemFont,sans-serif;box-shadow:var(--a-shadow);cursor:pointer;transition:transform .18s cubic-bezier(.4,0,.2,1),color .18s,border-color .18s}',
    '.m8ai-float:hover{color:var(--a-ink);border-color:var(--a-hair2);transform:translateY(-1px)}',
    '.m8ai-float kbd,.m8ai-trig kbd{font:500 10px "IBM Plex Mono",ui-monospace,Menlo,monospace;color:var(--a-muted,inherit);opacity:.85;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 30%,transparent);border-radius:4px;padding:0 4px;line-height:15px}',
    '.m8ai-trig[aria-expanded="true"]{color:var(--brand,#0f766e);border-color:color-mix(in srgb,var(--brand,#0f766e) 45%,transparent)}',
    /* popover */
    '.m8ai-pop{position:fixed;z-index:75;top:62px;right:16px;width:380px;max-width:calc(100vw - 24px);max-height:min(460px,calc(100vh - 80px));display:flex;flex-direction:column;background:var(--a-card);color:var(--a-ink);border:1px solid var(--a-hair);border-radius:14px;box-shadow:var(--a-shadow);font:400 14px/1.55 Inter,-apple-system,BlinkMacSystemFont,sans-serif;opacity:0;transform:translateY(-6px) scale(.985);transform-origin:top right;pointer-events:none;visibility:hidden;transition:opacity .2s cubic-bezier(.4,0,.2,1),transform .45s cubic-bezier(.16,1,.3,1),visibility 0s .2s}',
    '.m8ai-pop.on{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .2s cubic-bezier(.4,0,.2,1),transform .45s cubic-bezier(.16,1,.3,1),visibility 0s}',
    '.m8ai-pop.float-pos{top:auto;bottom:20px;right:auto;left:20px;transform-origin:bottom left}',
    '.m8ai-hd{display:flex;align-items:flex-start;gap:10px;padding:13px 14px 11px 16px;border-bottom:1px solid var(--a-hair)}',
    '.m8ai-hd .tx{flex:1;min-width:0}',
    '.m8ai-eb{display:block;font:700 10px/1.3 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--a-mat);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.m8ai-tt{display:block;font:400 18px/1.25 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;letter-spacing:-.01em;color:var(--a-ink);margin-top:3px}',
    '.m8ai-x{flex:none;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:var(--a-muted);border:1px solid var(--a-hair);background:none;cursor:pointer}',
    '.m8ai-x:hover{color:var(--a-ink);border-color:var(--a-hair2)}',
    '.m8ai-bd{flex:1;min-height:0;overflow:auto;padding:12px 16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}',
    '.m8ai-ft{padding:10px 12px 12px;border-top:1px solid var(--a-hair);display:flex;flex-direction:column;gap:8px}',
    '.m8ai-pills{display:flex;flex-wrap:wrap;gap:6px}',
    '.m8ai-pill{font:500 12px/1.3 Inter,sans-serif;color:var(--a-ink2);background:var(--a-soft);border:1px solid var(--a-hair);border-radius:99px;padding:6px 11px;cursor:pointer;text-align:left;transition:border-color .18s,color .18s,transform .18s}',
    '.m8ai-pill:hover{color:var(--a-ink);border-color:var(--a-mat);transform:translateY(-1px)}',
    '.m8ai-row{display:flex;gap:8px;align-items:flex-end}',
    '.m8ai-in{flex:1;resize:none;min-height:40px;max-height:110px;font:400 14px/1.45 "IBM Plex Sans",-apple-system,sans-serif;color:var(--a-ink);background:var(--a-bg);border:1px solid var(--a-hair2);border-radius:10px;padding:9px 11px;outline:none;transition:border-color .18s,box-shadow .18s}',
    '.m8ai-in:focus{border-color:var(--a-brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--a-brand) 14%,transparent)}',
    '.m8ai-in::placeholder{color:var(--a-muted)}',
    '.m8ai-send{flex:none;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;border:0;background:var(--a-brand);color:var(--a-on-brand);cursor:pointer;transition:transform .15s,opacity .2s}',
    '.m8ai-send:hover{transform:translateY(-1px)}',
    '.m8ai-send:disabled{opacity:.45;cursor:default;transform:none}',
    '.m8ai-hint{font:500 11px Inter,sans-serif;color:var(--a-muted)}',
    '.m8ai-msg{font:400 14px/1.6 "IBM Plex Sans",-apple-system,sans-serif;color:var(--a-ink2);animation:m8aiRise .4s cubic-bezier(.22,1,.36,1)}',
    '.m8ai-msg.u{align-self:flex-end;max-width:88%;background:var(--a-soft);border:1px solid var(--a-hair);border-radius:12px 12px 4px 12px;padding:7px 11px;color:var(--a-ink)}',
    '.m8ai-msg.a p+p,.m8ai-msg.a p+ul,.m8ai-msg.a ul+p,.m8ai-msg.a p+ol,.m8ai-msg.a ol+p{margin-top:7px}',
    '.m8ai-msg.a ul,.m8ai-msg.a ol{margin:4px 0 0 18px}',
    '.m8ai-msg b{color:var(--a-ink);font-weight:600}',
    '.m8ai-msg code{font:500 .9em "IBM Plex Mono",ui-monospace,Menlo,monospace;background:color-mix(in srgb,var(--a-mat) 10%,transparent);color:var(--a-ink);padding:.05em .35em;border-radius:5px}',
    '.m8ai-msg.err{color:var(--a-bad);font-size:13px}',
    '.m8ai-dots{display:inline-flex;gap:4px;padding:6px 0}',
    '.m8ai-dots i{width:6px;height:6px;border-radius:50%;background:var(--a-muted);animation:m8aiDot 1.1s infinite ease-in-out}',
    '.m8ai-dots i:nth-child(2){animation-delay:.15s}.m8ai-dots i:nth-child(3){animation-delay:.3s}',
    '@keyframes m8aiDot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}',
    '@keyframes m8aiRise{from{opacity:0;transform:translateY(6px)}}',
    '.m8ai-empty{font:400 13.5px/1.55 "IBM Plex Sans",sans-serif;color:var(--a-muted)}',
    '.m8ai-note{display:flex;gap:12px;align-items:flex-start;padding:4px 0 2px}',
    '.m8ai-note .ic{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--a-brand);background:color-mix(in srgb,var(--a-brand) 11%,transparent)}',
    '.m8ai-note p{font:400 14px/1.6 "IBM Plex Sans",-apple-system,sans-serif;color:var(--a-ink2)}',
    '.m8ai-note p b{color:var(--a-ink);font-weight:600}',
    '.m8ai-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;align-self:flex-start;font:600 13.5px Inter,sans-serif;color:var(--a-on-brand);background:var(--a-brand);border-radius:10px;padding:10px 16px;text-decoration:none;box-shadow:0 2px 8px color-mix(in srgb,var(--a-brand) 22%,transparent);transition:transform .15s,box-shadow .2s}',
    '.m8ai-cta:hover{transform:translateY(-1px);box-shadow:0 4px 12px color-mix(in srgb,var(--a-brand) 30%,transparent)}',
    '.m8ai-pop :focus-visible{outline:2px solid var(--a-brand);outline-offset:2px}',
    '@media (max-width:760px){.m8ai-pop{left:12px;right:12px;width:auto;top:60px}.m8ai-pop.float-pos{top:auto;bottom:64px}.m8ai-float{top:auto;right:auto;bottom:14px;left:14px}.m8ai-trig kbd{display:none}}',
    '@media (prefers-reduced-motion:reduce){.m8ai-pop,.m8ai-msg{transition-duration:.01ms!important;animation:none!important}}',
  ].join('\n');
  function injectCSS() {
    if (document.getElementById('m8-ai-css')) return;
    var st = document.createElement('style'); st.id = 'm8-ai-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ───────── scene context ───────── */
  function sceneCtx() {
    var c = {};
    try { c = (opts.getSceneContext && opts.getSceneContext()) || {}; } catch (e) { c = {}; }
    return c;
  }
  function summaryOf(c) {
    var parts = [];
    if (c.arc) parts.push('Arco: ' + c.arc);
    if (c.sceneTitle) parts.push('Cena: ' + c.sceneTitle);
    if (c.narration) parts.push('Narração: ' + c.narration);
    if (c.visual) parts.push('Palco visual: ' + c.visual);
    if (c.summary) parts.push(c.summary);
    return parts.join(' · ').slice(0, 1800);
  }
  function suggestions(c) {
    var s = Array.isArray(c.suggestions) ? c.suggestions.filter(Boolean) : [];
    if (s.length < 2 && c.sceneTitle) s = s.concat(['Explica “' + c.sceneTitle + '” com outro exemplo', 'Onde as pessoas mais se confundem aqui?']);
    if (s.length < 2) s = s.concat(['Me explica esta cena com outras palavras', 'Qual é a ideia central aqui?']);
    return s.slice(0, 2);
  }

  /* ───────── popover ───────── */
  function buildPop() {
    pop = document.createElement('div');
    pop.className = 'm8ai-pop' + (opts._floating ? ' float-pos' : '');
    pop.id = 'm8aiPop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-modal', 'false');
    pop.setAttribute('aria-labelledby', 'm8aiTitle');
    pop.innerHTML = '<div class="m8ai-hd"><div class="tx"><span class="m8ai-eb" id="m8aiEb"></span><span class="m8ai-tt" id="m8aiTitle">Perguntar ao tutor</span></div>' +
      '<button type="button" class="m8ai-x" aria-label="Fechar (Esc)">' + svg('x') + '</button></div>' +
      '<div class="m8ai-bd" id="m8aiBody" aria-live="polite"></div><div class="m8ai-ft" id="m8aiFoot"></div>';
    document.body.appendChild(pop);
    pop.querySelector('.m8ai-x').addEventListener('click', function () { close(); });
    // keys inside the popover never reach the lesson's Enter / arrow flow
    pop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      e.stopPropagation();
    });
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
  }

  function renderBody() {
    if (!pop) return;
    var c = sceneCtx();
    var eb = pop.querySelector('#m8aiEb'), body = pop.querySelector('#m8aiBody'), foot = pop.querySelector('#m8aiFoot');
    eb.textContent = c.sceneTitle ? 'Nesta cena · ' + c.sceneTitle : (opts.lessonTitle || 'Nesta aula');
    eb.title = eb.textContent;
    if (probing) {
      body.innerHTML = '<div class="m8ai-dots" aria-label="Conectando"><i></i><i></i><i></i></div>';
      foot.innerHTML = ''; foot.style.display = 'none';
      return;
    }
    if (state === 'login_required') {
      body.innerHTML = '<div class="m8ai-note"><span class="ic">' + svg('lock') + '</span><p>A aula é aberta para todos. Entre no <b>the Companion</b> para tirar dúvidas com o tutor de IA e corrigir suas respostas abertas.</p></div>' +
        '<a class="m8ai-cta" href="' + esc(loginUrl()) + '">Entrar no the Companion' + svg('send') + '</a>';
      foot.innerHTML = ''; foot.style.display = 'none';
      return;
    }
    if (state === 'offline') {
      body.innerHTML = '<div class="m8ai-note"><span class="ic">' + svg('plug') + '</span><p>Modo local detectado — o tutor de IA ativa automaticamente quando a página roda no the Companion.</p></div>';
      foot.innerHTML = ''; foot.style.display = 'none';
      return;
    }
    // ready
    foot.style.display = '';
    paintThread(body, c);
    var hadInput = foot.querySelector('.m8ai-in');
    var draft = hadInput ? hadInput.value : '';
    var sug = suggestions(c);
    foot.innerHTML = '<div class="m8ai-pills">' + sug.map(function (q) { return '<button type="button" class="m8ai-pill">' + esc(q) + '</button>'; }).join('') + '</div>' +
      '<div class="m8ai-row"><textarea class="m8ai-in" rows="1" placeholder="Pergunte sobre esta cena…" aria-label="Sua pergunta"></textarea>' +
      '<button type="button" class="m8ai-send" aria-label="Enviar pergunta">' + svg('send') + '</button></div>' +
      '<span class="m8ai-hint">Enter envia · Shift+Enter quebra linha · Esc volta para a aula</span>';
    var input = foot.querySelector('.m8ai-in'), send = foot.querySelector('.m8ai-send');
    input.value = draft;
    function grow() { input.style.height = 'auto'; input.style.height = Math.min(110, input.scrollHeight + 2) + 'px'; }
    input.addEventListener('input', grow);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); }
    });
    send.addEventListener('click', function () { ask(input.value); });
    Array.prototype.forEach.call(foot.querySelectorAll('.m8ai-pill'), function (b) { b.addEventListener('click', function () { ask(b.textContent); }); });
    send.disabled = busy;
    grow();
  }

  function paintThread(body, c) {
    var h = histories[c.sceneId || '_'] || [];
    if (!h.length) {
      body.innerHTML = '<p class="m8ai-empty">' + (userName ? esc(userName.split(' ')[0]) + ', pergunte' : 'Pergunte') + ' o que ficou nebuloso nesta cena. O tutor responde a partir do que está no palco agora.</p>';
    } else {
      body.innerHTML = h.map(function (m) {
        return m.role === 'user' ? '<div class="m8ai-msg u">' + esc(m.text) + '</div>'
          : m.role === 'error' ? '<div class="m8ai-msg err">' + esc(m.text) + '</div>'
          : '<div class="m8ai-msg a">' + fmt(m.text) + '</div>';
      }).join('');
    }
    if (busy) body.insertAdjacentHTML('beforeend', '<div class="m8ai-dots" aria-label="Pensando"><i></i><i></i><i></i></div>');
    body.scrollTop = body.scrollHeight;
  }

  function ask(q) {
    q = String(q || '').trim();
    if (!q || busy || state !== 'ready') return;
    var c = sceneCtx(), key = c.sceneId || '_';
    var h = histories[key] = histories[key] || [];
    var history = h.filter(function (m) { return m.role === 'user' || m.role === 'assistant'; }).slice(-MAX_HISTORY);
    h.push({ role: 'user', text: q });
    busy = true;
    var input = pop.querySelector('.m8ai-in'); if (input) input.value = '';
    renderBody();
    post('/ask', {
      lessonId: opts.lessonId, lessonTitle: opts.lessonTitle, sceneId: c.sceneId || null,
      sceneSummary: summaryOf(c), question: q, history: history,
    }).then(function (r) {
      busy = false;
      if (r.status === 401) { h.pop(); renderBody(); return; }
      if (r.ok && r.json && r.json.answer) h.push({ role: 'assistant', text: String(r.json.answer) });
      else if (r.status === 429) h.push({ role: 'error', text: 'Muitas perguntas seguidas — respire um pouco e tente de novo em alguns minutos.' });
      else h.push({ role: 'error', text: 'Não consegui falar com o tutor agora. Tente de novo em instantes.' });
      renderBody(); focusInput();
    }, function () {
      busy = false;
      h.push({ role: 'error', text: 'Sem conexão com o tutor agora. Tente de novo em instantes.' });
      renderBody(); focusInput();
    });
  }

  function focusInput() {
    if (!openFlag || !pop) return;
    var t = pop.querySelector('.m8ai-in') || pop.querySelector('.m8ai-cta') || pop.querySelector('.m8ai-x');
    if (t) try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); }
  }

  function open() {
    if (!pop) buildPop();
    if (openFlag) { focusInput(); return; }
    lastFocus = document.activeElement;
    openFlag = true;
    renderBody();
    pop.classList.add('on');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    setTimeout(focusInput, 30);
    if (probing) probe();
  }
  function close() {
    if (!openFlag) return;
    openFlag = false;
    pop.classList.remove('on');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    var a = document.activeElement;
    if (a && pop.contains(a)) a.blur();
    // hand focus back to the page so Enter resumes the lesson flow
    if (lastFocus && lastFocus !== document.body && document.contains(lastFocus) && lastFocus !== trigger && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    } else if (document.activeElement && document.activeElement !== document.body) {
      try { document.activeElement.blur(); } catch (e) { /* noop */ }
    }
    lastFocus = null;
  }
  function toggle() { openFlag ? close() : open(); }

  /* ───────── trigger ───────── */
  function mountTrigger() {
    var host = opts.mountTrigger;
    if (typeof host === 'string') host = document.querySelector(host);
    trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'm8aiTrigger';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'm8aiPop');
    trigger.setAttribute('title', 'Perguntar (A)');
    trigger.innerHTML = svg('ask', opts.iconClass || 'm8ai-i') + '<span class="lbl">Perguntar</span><kbd>A</kbd>';
    if (host) {
      trigger.className = 'm8ai-trig ' + (opts.triggerClass || '');
      host.appendChild(trigger);
    } else {
      opts._floating = true;
      trigger.className = 'm8ai-trig m8ai-float';
      document.body.appendChild(trigger);
    }
    trigger.dataset.state = state;
    trigger.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
  }

  function onKey(e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    var t = e.target;
    var typing = t && t.closest && t.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]');
    if (e.key === 'Escape' && openFlag) { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (typing) return;
    if ((e.key === 'a' || e.key === 'A') && !e.shiftKey) { e.preventDefault(); e.stopPropagation(); toggle(); }
  }
  function onDocClick(e) {
    if (!openFlag || !pop) return;
    if (pop.contains(e.target) || (trigger && trigger.contains(e.target))) return;
    close();
  }

  /* ───────── public API ───────── */
  var inited = false;
  function init(o) {
    if (inited) return api;
    inited = true;
    opts = o || {};
    injectCSS();
    function go() {
      mountTrigger();
      // capture phase so Esc/A are handled before the lesson's own key handler
      document.addEventListener('keydown', onKey, true);
      document.addEventListener('mousedown', onDocClick, true);
      probe();
    }
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
    return api;
  }

  function grade(payload) {
    return probe().then(function () {
      if (state === 'offline') return { mode: 'offline' };
      if (state === 'login_required') return { mode: 'login_required', loginUrl: loginUrl() };
      var body = Object.assign({ lessonId: opts.lessonId }, payload || {});
      return post('/grade', body).then(function (r) {
        if (r.status === 401) return { mode: 'login_required', loginUrl: loginUrl() };
        var j = r.json;
        if (!r.ok || !j || !j.verdict) return { mode: 'offline', reason: r.status === 429 ? 'rate_limited' : 'error' };
        return {
          mode: 'ai',
          verdict: j.verdict === 'solid' || j.verdict === 'partial' ? j.verdict : 'miss',
          score: typeof j.score === 'number' ? Math.max(0, Math.min(100, j.score)) : null,
          feedback: String(j.feedback || ''),
          criteria: Array.isArray(j.criteria) ? j.criteria : [],
        };
      }, function () { return { mode: 'offline', reason: 'error' }; });
    });
  }

  var api = {
    init: init,
    grade: grade,
    getAuthState: function () { return state; },
    whenReady: function () { return probe(); },
    open: open,
    close: close,
    isOpen: function () { return openFlag; },
    refresh: function () { if (openFlag && !busy) renderBody(); },
    loginUrl: loginUrl,
    format: fmt,
  };
  window.M8AI = api;
})();
