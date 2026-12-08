/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.2 (Computação)
   Do Object Storage ao Lakehouse: ETL vs. ELT e Arquitetura Medalhão
   Registers M8.LESSONS['comp-1-2'] + bespoke right-stage renderers:
     comp-1-2-formats · comp-1-2-etl-elt · comp-1-2-medallion · comp-1-2-lakehouse
   Every renderer is deterministic on ctx.state and returns cleanup().
   Styles: idempotent <style id="m8-comp-stages-css">, namespaced .c12-*,
   built only on Companion tokens (light Warm Paper + dark Warm Night).
   Layer tones reuse Companion palettes: Bronze = copper (Matemática),
   Silver = Slate, Gold = Ochre.
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';

  var M8 = window.M8;

  /* ─────────────────────────────── CSS ─────────────────────────────── */
  var CSS = [
    '.c12{--c12-ok:var(--solid,#10b981);--c12-warn:var(--shaky,#f59e0b);--c12-bad:var(--danger-tx,#b91c1c);',
    '--c12-ok-tx:color-mix(in srgb,var(--c12-ok) 60%,var(--text));--c12-warn-tx:color-mix(in srgb,var(--c12-warn) 58%,var(--text));',
    '--c12-ok-bg:color-mix(in srgb,var(--c12-ok) 12%,var(--surface));--c12-warn-bg:color-mix(in srgb,var(--c12-warn) 14%,var(--surface));',
    '--c12-bad-bg:color-mix(in srgb,var(--c12-bad) 10%,var(--surface));',
    '--c12-bronze:#b4552d;--c12-silver:#4f6d8a;--c12-gold:#96690f;',
    'container-type:inline-size;width:100%;max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:14px;',
    'font-family:var(--font);font-size:13px;line-height:1.5;color:var(--text);-webkit-font-smoothing:antialiased}',
    'html[data-theme="dark"] .c12{--c12-bronze:#e09a76;--c12-silver:#8fb0cf;--c12-gold:#d9b25e}',
    '.c12 *,.c12 *::before,.c12 *::after{box-sizing:border-box}',
    '.c12-ic{width:16px;height:16px;flex:none;display:inline-block;vertical-align:-3px}',
    '.c12-ic.lg{width:20px;height:20px}',
    '.c12-eyebrow{font:700 10.5px/1.2 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--mat)}',
    '.c12-muted{color:var(--text-muted)}',
    '.c12-sec{color:var(--text-secondary)}',
    '.c12-h{font-family:var(--font-display);font-size:18px;line-height:1.25;letter-spacing:-.01em;color:var(--text);margin:2px 0 0}',
    '.c12-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px 16px}',
    '.c12-soft{background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:12px 14px}',
    '.c12-code{font-family:var(--font-mono);font-size:11.5px;background:var(--surface-soft);border:1px solid var(--border);border-radius:6px;padding:1px 6px;color:var(--text);white-space:nowrap}',
    '.c12-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}',
    '.c12-tag{display:inline-flex;align-items:center;gap:5px;font:600 10.5px/1 var(--font);letter-spacing:.06em;text-transform:uppercase;padding:5px 9px;border-radius:999px;border:1px solid var(--border);color:var(--text-secondary);background:var(--surface)}',
    '.c12-tag.mat{color:var(--mat);border-color:color-mix(in srgb,var(--mat) 40%,var(--border));background:var(--mat-soft)}',
    '.c12-tag.ok{color:var(--c12-ok-tx);border-color:color-mix(in srgb,var(--c12-ok) 45%,var(--border));background:var(--c12-ok-bg)}',
    '.c12-tag.warn{color:var(--c12-warn-tx);border-color:color-mix(in srgb,var(--c12-warn) 50%,var(--border));background:var(--c12-warn-bg)}',
    '.c12-tag.bad{color:var(--c12-bad);border-color:color-mix(in srgb,var(--c12-bad) 40%,var(--border));background:var(--c12-bad-bg)}',
    '.c12-btn{appearance:none;font:600 12.5px/1.2 var(--font);color:var(--text);background:var(--surface);border:1px solid var(--border-strong);border-radius:9px;padding:8px 12px;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:background .18s,border-color .18s,color .18s,transform .18s}',
    '.c12-btn:hover{border-color:var(--mat);transform:translateY(-1px)}',
    '.c12-btn:focus-visible,.c12-seg button:focus-visible,.c12-pick:focus-visible{outline:2px solid var(--mat);outline-offset:2px}',
    '.c12-btn.primary{background:var(--mat);border-color:var(--mat);color:var(--surface)}',
    '.c12-btn.primary:hover{background:var(--mat-strong);border-color:var(--mat-strong)}',
    '.c12-btn[disabled]{opacity:.45;cursor:not-allowed;transform:none}',
    '.c12-seg{display:inline-flex;flex-wrap:wrap;gap:3px;padding:3px;border:1px solid var(--border);border-radius:11px;background:var(--surface-soft)}',
    '.c12-seg button{appearance:none;border:0;background:transparent;color:var(--text-secondary);font:600 12px/1.2 var(--font);padding:7px 11px;border-radius:8px;cursor:pointer;transition:background .18s,color .18s}',
    '.c12-seg button:hover{color:var(--text)}',
    '.c12-seg button[aria-pressed="true"]{background:var(--surface);color:var(--mat);box-shadow:0 1px 2px rgba(0,0,0,.08),inset 0 0 0 1px var(--border)}',
    '.c12-fb{border-radius:10px;padding:10px 12px;border:1px solid var(--border);background:var(--surface-soft);font-size:12.5px;line-height:1.5;display:flex;gap:9px;align-items:flex-start}',
    '.c12-fb.ok{border-color:color-mix(in srgb,var(--c12-ok) 45%,var(--border));background:var(--c12-ok-bg)}',
    '.c12-fb.ok>.c12-ic{color:var(--c12-ok-tx)}',
    '.c12-fb.bad{border-color:color-mix(in srgb,var(--c12-bad) 40%,var(--border));background:var(--c12-bad-bg)}',
    '.c12-fb.bad>.c12-ic{color:var(--c12-bad)}',
    '.c12-fb.warn{border-color:color-mix(in srgb,var(--c12-warn) 50%,var(--border));background:var(--c12-warn-bg)}',
    '.c12-fb.warn>.c12-ic{color:var(--c12-warn-tx)}',
    '.c12-rise{animation:c12rise .55s var(--ease-open,cubic-bezier(.16,1,.3,1)) both}',
    '@keyframes c12rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '@keyframes c12shake{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
    '@keyframes c12siren{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--c12-bad) 45%,transparent)}50%{box-shadow:0 0 0 7px transparent}}',
    '@media (prefers-reduced-motion:reduce){.c12 *{animation:none!important;transition:none!important}}',
    '.c12-dots{display:flex;gap:5px;align-items:center}',
    '.c12-dots i{width:22px;height:5px;border-radius:999px;background:var(--border)}',
    '.c12-dots i.on{background:var(--mat)}',
    '.c12-dots i.done{background:var(--c12-ok)}',
    '.c12-dots i.miss{background:var(--c12-bad)}',
    '.c12-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.c12-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
    '.c12-big{font-family:var(--font-display);font-size:26px;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}',
    '.c12-dn{display:flex;justify-content:center;color:var(--text-muted)}',
    '.c12-dn svg{transform:rotate(90deg)}',

    /* sources */
    '.c12-src{border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:12px;display:flex;flex-direction:column;gap:8px}',
    '.c12-src .hd{display:flex;align-items:center;gap:8px}',
    '.c12-src .hd .ico{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;background:var(--mat-soft);color:var(--mat);flex:none}',
    '.c12-src .hd b{display:block;font-size:12.5px;line-height:1.2}',
    '.c12-src .hd small{font:500 10.5px/1.2 var(--font-mono);color:var(--text-muted)}',
    '.c12-defect{display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--surface-soft);border:1px solid var(--border)}',
    '.c12-defect code{font:500 10.5px/1.3 var(--font-mono);color:var(--c12-bad)}',
    '.c12-defect span{font-size:10.5px;line-height:1.35;color:var(--text-secondary)}',
    '.c12-land{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',

    /* object key */
    '.c12-key{display:flex;flex-wrap:wrap;gap:3px;font:500 12px/1 var(--font-mono);padding:10px;border-radius:12px;border:1px solid var(--border-strong);background:var(--surface)}',
    '.c12-key button{appearance:none;font:inherit;cursor:pointer;padding:7px 8px;border-radius:7px;border:1px solid transparent;background:var(--surface-soft);color:var(--text);transition:all .18s}',
    '.c12-key button:hover{border-color:var(--mat)}',
    '.c12-key button[aria-pressed="true"]{background:var(--mat);color:var(--surface);border-color:var(--mat)}',
    '.c12-key button.part{color:var(--mat);background:var(--mat-soft)}',
    '.c12-key button.part[aria-pressed="true"]{color:var(--surface);background:var(--mat)}',
    '.c12-prop{border:1px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface);display:flex;flex-direction:column;gap:5px}',
    '.c12-prop b{display:flex;align-items:center;gap:6px;font-size:12px;line-height:1.25}',
    '.c12-prop b .c12-ic{color:var(--mat)}',
    '.c12-prop p{margin:0;font-size:11px;line-height:1.45;color:var(--text-secondary)}',
    '.c12-bars{display:flex;flex-direction:column;gap:9px}',
    '.c12-bar{display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr);gap:10px;align-items:center}',
    '.c12-bar .lb{font-size:11px;line-height:1.3;color:var(--text-secondary)}',
    '.c12-bar .lb b{display:block;color:var(--text);font-size:11.5px}',
    '.c12-bar .tr{position:relative;height:22px;border-radius:6px;background:var(--surface-soft);border:1px solid var(--border);overflow:hidden}',
    '.c12-bar .tr i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;transition:width .7s var(--ease-open,ease)}',
    '.c12-bar .tr span{position:absolute;right:8px;top:50%;transform:translateY(-50%);font:600 10.5px/1 var(--font-mono);color:var(--text)}',

    /* x-ray */
    '.c12-xray{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:12px}',
    '.c12-blocks{display:grid;gap:3px}',
    '.c12-blk{height:20px;border-radius:3px;background:var(--surface-soft);border:1px solid var(--border);transition:all .35s}',
    '.c12-blk.dl{background:var(--c12-bad-bg);border-color:color-mix(in srgb,var(--c12-bad) 50%,var(--border))}',
    '.c12-pq{display:grid;grid-template-columns:84px repeat(5,minmax(0,1fr));gap:3px;font:500 9.5px/1 var(--font-mono)}',
    '.c12-pq .h{color:var(--text-muted);text-align:center;padding:3px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.c12-pq .rg{color:var(--text-muted);display:flex;flex-direction:column;justify-content:center;gap:2px;padding-right:4px;white-space:nowrap}',
    '.c12-pq .rg b{color:var(--text-secondary);font-weight:600}',
    '.c12-pq .cell{height:24px;border-radius:3px;background:var(--surface-soft);border:1px solid var(--border);transition:all .35s}',
    '.c12-pq .cell.hit{background:var(--c12-ok-bg);border-color:var(--c12-ok)}',
    '.c12-pq .cell.skip{opacity:.35;background:repeating-linear-gradient(135deg,transparent 0 4px,var(--border) 4px 5px)}',
    '.c12-pq .cell.dim{opacity:.55}',
    '.c12-pq .foot{grid-column:1 / -1;height:26px;border-radius:5px;border:1px dashed var(--border-strong);display:grid;place-items:center;font:600 10px/1 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted);transition:all .35s}',
    '.c12-pq .foot.hit{border-style:solid;border-color:var(--c12-ok);background:var(--c12-ok-bg);color:var(--c12-ok-tx)}',
    '.c12-tele{display:flex;flex-direction:column;gap:10px}',
    '.c12-kv{display:flex;flex-direction:column;gap:3px;padding-bottom:8px;border-bottom:1px solid var(--border)}',
    '.c12-kv:last-child{border-bottom:0}',
    '.c12-kv .k{font:700 9.5px/1.2 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted)}',
    '.c12-kv .v{font:700 17px/1.15 var(--font);font-variant-numeric:tabular-nums}',
    '.c12-meter{height:7px;border-radius:999px;background:var(--surface-soft);border:1px solid var(--border);overflow:hidden}',
    '.c12-meter i{display:block;height:100%;min-width:2px;border-radius:999px;transition:width .6s var(--ease-open,ease)}',
    '.c12-steps{display:flex;flex-direction:column;gap:5px;font-size:11.5px}',
    '.c12-steps div{display:flex;gap:7px;align-items:flex-start}',
    '.c12-steps i{font-style:normal;flex:none;width:18px;height:18px;border-radius:999px;display:grid;place-items:center;font:700 10px/1 var(--font);background:var(--c12-ok);color:var(--surface)}',

    /* traps (reader) */
    '.c12-rd{width:100%;border-collapse:collapse;font-size:11.5px}',
    '.c12-rd th{font:700 9.5px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);text-align:left;padding:6px 8px;border-bottom:1px solid var(--border-strong)}',
    '.c12-rd td{padding:8px;border-bottom:1px solid var(--border);vertical-align:top;line-height:1.4}',
    '.c12-rd tr:last-child td{border-bottom:0}',
    '.c12-rd td.in{font-family:var(--font-mono);font-size:11px;white-space:nowrap}',
    '.c12-rd td.out{font-family:var(--font-mono);font-size:11px}',
    '.c12-rd td.out.bad{color:var(--c12-bad)}',
    '.c12-rd td.out.ok{color:var(--c12-ok-tx)}',

    /* ETL / ELT lanes */
    '.c12-lane{border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:12px;display:flex;flex-direction:column;gap:10px}',
    '.c12-lane .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}',
    '.c12-lane .hd b{font:700 13px/1.2 var(--font)}',
    '.c12-lane .hd small{display:block;font:500 10.5px/1.2 var(--font-mono);color:var(--text-muted)}',
    '.c12-nodes{display:grid;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr) 18px minmax(0,1fr);align-items:stretch}',
    '.c12-nd{border:1px solid var(--border);border-radius:10px;padding:9px 10px;background:var(--surface-soft);display:flex;flex-direction:column;gap:4px;position:relative;min-height:84px;transition:all .3s}',
    '.c12-nd b{font-size:11.5px;line-height:1.25}',
    '.c12-nd span{font-size:10.5px;line-height:1.35;color:var(--text-secondary)}',
    '.c12-nd.active{border-color:var(--mat);background:var(--mat-soft)}',
    '.c12-nd.dw{border-style:solid;border-width:1.5px}',
    '.c12-nd .cpf{align-self:flex-start;display:inline-flex;align-items:center;gap:4px;font:700 9.5px/1 var(--font-mono);padding:4px 6px;border-radius:999px;background:var(--c12-bad);color:var(--surface);animation:c12siren 1.8s ease-in-out infinite}',
    '.c12-nd .cpf.gone{background:transparent;color:var(--c12-ok-tx);border:1px solid var(--c12-ok);animation:none;text-decoration:line-through}',
    '.c12-arr{display:grid;place-items:center;color:var(--text-muted)}',
    '.c12-arr svg{width:14px;height:14px}',
    '.c12-scrub{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.c12-lens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.c12-lens .c12-soft b{display:block;font-size:12px;margin-bottom:6px}',
    '.c12-mini{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font:600 10.5px/1.2 var(--font)}',
    '.c12-mini span{padding:4px 7px;border-radius:6px;border:1px solid var(--border);background:var(--surface)}',
    '.c12-mini span.hl{border-color:var(--mat);color:var(--mat);background:var(--mat-soft)}',
    '.c12-mini .c12-ic{width:12px;height:12px;color:var(--text-muted)}',

    /* assembly */
    '.c12-eq{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:600 12px/1.2 var(--font);padding:10px 12px;border-radius:12px;border:1px solid var(--border-strong);background:var(--surface)}',
    '.c12-eq .n{font:700 15px/1 var(--font);font-variant-numeric:tabular-nums}',
    '.c12-eq .op{color:var(--text-muted)}',
    '.c12-eq .sv{color:var(--c12-silver)}',
    '.c12-eq .qt{color:var(--c12-warn-tx)}',
    '.c12-eq .bd{color:var(--c12-bad)}',
    '.c12-line{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}',
    '.c12-pick{appearance:none;font:inherit;color:inherit;text-align:left;cursor:pointer;border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:10px;display:flex;flex-direction:column;gap:5px;transition:border-color .2s,background .2s,transform .2s}',
    '.c12-pick:hover{transform:translateY(-1px);border-color:var(--border-strong)}',
    '.c12-pick[aria-pressed="true"]{border-color:var(--mat);background:var(--mat-soft);box-shadow:inset 0 0 0 1px var(--mat)}',
    '.c12-pick .n{font:700 10px/1 var(--font);letter-spacing:.1em;color:var(--mat)}',
    '.c12-pick b{font-size:12px;line-height:1.25}',
    '.c12-pick span{font-size:10.5px;line-height:1.4;color:var(--text-secondary)}',
    '.c12-fork{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
    '.c12-fork div{border-radius:10px;padding:9px 11px;font-size:11.5px;line-height:1.4;border:1px solid var(--border)}',
    '.c12-fork .sv{border-color:color-mix(in srgb,var(--c12-silver) 55%,var(--border));background:color-mix(in srgb,var(--c12-silver) 10%,var(--surface))}',
    '.c12-fork .qt{border-color:color-mix(in srgb,var(--c12-warn) 50%,var(--border));background:var(--c12-warn-bg)}',
    '.c12-fork b{display:block;font-size:12.5px;margin-bottom:2px}',
    '.c12-order{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.c12-order div{border:1px solid var(--border);border-radius:10px;padding:8px 10px;background:var(--surface-soft);font-size:11px;line-height:1.4;color:var(--text-secondary)}',
    '.c12-order b{display:block;font-size:11.5px;color:var(--text);margin-bottom:2px}',

    /* loads / watermark */
    '.c12-strat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}',
    '.c12-wm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;position:relative;padding-top:18px}',
    '.c12-day{border:1px solid var(--border);border-radius:8px;padding:6px 4px;text-align:center;font:600 10.5px/1.2 var(--font-mono);color:var(--text-muted);background:var(--surface);position:relative;min-height:54px;display:flex;flex-direction:column;gap:4px;align-items:center}',
    '.c12-day.done{background:var(--surface-soft)}',
    '.c12-day.read{border-color:var(--mat);background:var(--mat-soft);color:var(--mat)}',
    '.c12-day .late{font:700 9px/1 var(--font);padding:3px 5px;border-radius:999px}',
    '.c12-day .late.miss{background:var(--c12-bad);color:var(--surface)}',
    '.c12-day .late.got{background:var(--c12-ok);color:var(--surface)}',
    '.c12-wmline{position:absolute;top:0;bottom:0;width:0;border-left:2px dashed var(--mat)}',
    '.c12-wmline span{position:absolute;top:0;left:4px;font:700 9px/1 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--mat);white-space:nowrap}',
    '.c12-props3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',

    /* pipeline lab */
    '.c12-sw{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.c12-swc{border:1px solid var(--border);border-radius:12px;padding:10px;background:var(--surface);display:flex;flex-direction:column;gap:7px}',
    '.c12-swc b{font-size:11.5px;line-height:1.3}',
    '.c12-swc .c12-seg{align-self:flex-start}',
    '.c12-tri{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:8px}',
    '.c12-col{border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:9px;display:flex;flex-direction:column;gap:4px;min-height:120px}',
    '.c12-col .ch{display:flex;justify-content:space-between;align-items:center;font:700 10px/1.2 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);margin-bottom:3px}',
    '.c12-col .ch .n{font:700 16px/1 var(--font);letter-spacing:0;color:var(--text);font-variant-numeric:tabular-nums}',
    '.c12-col.bz{border-top:3px solid var(--c12-bronze)}',
    '.c12-col.sv{border-top:3px solid var(--c12-silver)}',
    '.c12-col.qt{border-top:3px solid var(--c12-warn)}',
    '.c12-col.leak{border-color:var(--c12-bad);animation:c12siren 1.6s ease-in-out infinite}',
    '.c12-r{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font:500 10px/1.25 var(--font-mono);padding:4px 6px;border-radius:6px;background:var(--surface-soft);border:1px solid var(--border);color:var(--text-secondary)}',
    '.c12-r .flag{font:700 9px/1 var(--font);padding:2px 5px;border-radius:999px;text-transform:uppercase;letter-spacing:.04em}',
    '.c12-r .flag.bad{background:var(--c12-bad);color:var(--surface)}',
    '.c12-r .flag.warn{background:var(--c12-warn);color:#1e1d1b}',
    '.c12-r .flag.ok{background:var(--c12-ok);color:var(--surface)}',
    '.c12-r .flag.mute{background:var(--border);color:var(--text-secondary)}',
    '.c12-r.dup{border-color:var(--c12-bad);background:var(--c12-bad-bg)}',
    '.c12-r.struck{opacity:.45;text-decoration:line-through}',
    '.c12-r .cpf{color:var(--c12-bad);font-weight:700}',
    '.c12-verd{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.c12-verd div{border:1px solid var(--border);border-radius:10px;padding:8px 10px;font-size:11px;line-height:1.35;background:var(--surface)}',
    '.c12-verd b{display:flex;align-items:center;gap:5px;font-size:11.5px;margin-bottom:2px}',
    '.c12-verd .ok{border-color:var(--c12-ok);background:var(--c12-ok-bg)}',
    '.c12-verd .ok b{color:var(--c12-ok-tx)}',
    '.c12-verd .bad{border-color:var(--c12-bad);background:var(--c12-bad-bg)}',
    '.c12-verd .bad b{color:var(--c12-bad)}',
    '.c12-verd .idle b{color:var(--text-muted)}',

    /* medallion */
    '.c12-layers{display:grid;grid-template-columns:minmax(0,1fr) 26px minmax(0,1fr) 26px minmax(0,1fr);align-items:stretch}',
    '.c12-layer{appearance:none;font:inherit;color:inherit;text-align:left;cursor:pointer;border:1px solid var(--border);border-top:4px solid var(--lc);border-radius:12px;background:var(--surface);padding:11px 12px;display:flex;flex-direction:column;gap:5px;transition:all .2s}',
    '.c12-layer:hover{transform:translateY(-1px)}',
    '.c12-layer[aria-pressed="true"]{background:color-mix(in srgb,var(--lc) 10%,var(--surface));border-color:var(--lc);box-shadow:inset 0 0 0 1px var(--lc)}',
    '.c12-layer .nm{font:700 14px/1.1 var(--font);color:var(--lc)}',
    '.c12-layer .en{font:500 10.5px/1.2 var(--font-mono);color:var(--text-muted)}',
    '.c12-layer .q{font-family:var(--font-display);font-size:15px;line-height:1.25;color:var(--text)}',
    '.c12-layer .dims{display:flex;flex-wrap:wrap;gap:3px;margin-top:2px}',
    '.c12-layer .dims span{font:600 9.5px/1 var(--font);padding:3px 6px;border-radius:999px;border:1px solid color-mix(in srgb,var(--lc) 45%,var(--border));color:var(--lc)}',
    '.c12-gate{display:grid;place-items:center;color:var(--text-muted)}',
    '.c12-gate svg{width:18px;height:18px}',
    '.c12-ct{display:grid;grid-template-columns:auto 1fr;gap:8px 14px;font-size:12.5px;line-height:1.5}',
    '.c12-ct dt{font:700 10px/1.7 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted)}',
    '.c12-ct dd{margin:0}',
    '.c12-shields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.c12-shield{appearance:none;font:inherit;color:inherit;cursor:pointer;border:1.5px solid color-mix(in srgb,var(--lc) 55%,var(--border));border-radius:12px;background:color-mix(in srgb,var(--lc) 7%,var(--surface));padding:11px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;transition:all .2s}',
    '.c12-shield:hover{transform:translateY(-1px);border-color:var(--lc)}',
    '.c12-shield .c12-ic{color:var(--lc);width:22px;height:22px}',
    '.c12-shield b{font-size:12.5px;color:var(--lc)}',
    '.c12-shield small{font-size:10.5px;color:var(--text-secondary);line-height:1.3}',
    '.c12-shield.ok{border-color:var(--c12-ok);background:var(--c12-ok-bg)}',
    '.c12-shield.bad{border-color:var(--c12-bad);background:var(--c12-bad-bg);animation:c12shake .35s}',
    '.c12-shield[disabled]{cursor:default;transform:none}',
    '.c12-inc{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--border-strong);border-radius:14px;padding:13px 15px;background:var(--surface);box-shadow:0 18px 50px -32px rgba(30,41,59,.35)}',
    '.c12-inc .ico{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--c12-warn-bg);color:var(--c12-warn-tx)}',
    '.c12-inc p{margin:3px 0 0;font-family:var(--font-reading);font-size:14px;line-height:1.55}',
    '.c12-act{display:inline-flex;align-items:center;gap:6px;font:700 11.5px/1.3 var(--font);padding:6px 10px;border-radius:8px;border:1px solid var(--lc);color:var(--lc);background:color-mix(in srgb,var(--lc) 8%,var(--surface))}',
    '.c12-chart{display:flex;align-items:flex-end;gap:6px;height:84px;padding:6px 4px 0;border-bottom:1px solid var(--border-strong)}',
    '.c12-chart div{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end}',
    '.c12-chart i{width:100%;border-radius:3px 3px 0 0;background:var(--border-strong)}',
    '.c12-chart i.drop{background:var(--c12-bad)}',
    '.c12-chart span{font:600 9px/1 var(--font);color:var(--text-muted)}',
    '.c12-sk{display:grid;grid-template-columns:90px repeat(3,minmax(0,1fr));gap:4px;font-size:10.5px;line-height:1.35}',
    '.c12-sk .h{font:700 10px/1.2 var(--font);letter-spacing:.06em;text-transform:uppercase;padding:6px;border-radius:6px;text-align:center;color:var(--lc);background:color-mix(in srgb,var(--lc) 10%,var(--surface));border:1px solid color-mix(in srgb,var(--lc) 40%,var(--border))}',
    '.c12-sk .r{font:700 10px/1.2 var(--font);color:var(--text-muted);display:flex;align-items:center;letter-spacing:.04em}',
    '.c12-sk .c{padding:6px 7px;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--text-secondary)}',

    /* lakehouse */
    '.c12-mx{width:100%;border-collapse:separate;border-spacing:0;font-size:11.5px}',
    '.c12-mx th{padding:8px;text-align:left;vertical-align:bottom;border-bottom:1px solid var(--border-strong)}',
    '.c12-mx th b{display:block;font-size:12.5px}',
    '.c12-mx th small{font:600 10px/1.2 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted)}',
    '.c12-mx td{padding:7px 8px;border-bottom:1px solid var(--border);vertical-align:top;line-height:1.4;color:var(--text-secondary)}',
    '.c12-mx td:first-child{font-weight:700;color:var(--text);width:20%}',
    '.c12-mx .lh{background:color-mix(in srgb,var(--mat-soft) 70%,var(--surface));color:var(--text)}',
    '.c12-mx th.lh{border-top-left-radius:10px;border-top-right-radius:10px}',
    '.c12-fuse{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1.2fr);align-items:center;gap:4px}',
    '.c12-files{font:500 11px/1.6 var(--font-mono);border:1px solid var(--border);border-radius:12px;background:var(--surface);padding:10px 12px;display:flex;flex-direction:column}',
    '.c12-files .f{display:flex;align-items:center;gap:7px;padding:2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.c12-files .f .c12-ic{width:13px;height:13px;color:var(--text-muted)}',
    '.c12-files .f.bad{color:var(--c12-bad)}',
    '.c12-files .f.ok{color:var(--text)}',

    '@container (max-width:640px){',
    '.c12-grid2,.c12-grid3,.c12-land,.c12-xray,.c12-lens,.c12-fork,.c12-order,.c12-props3,.c12-sw,.c12-verd,.c12-shields{grid-template-columns:1fr}',
    '.c12-line,.c12-strat{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.c12-tri{grid-template-columns:1fr}',
    '.c12-nodes,.c12-layers,.c12-fuse{grid-template-columns:1fr}',
    '.c12-arr svg,.c12-gate svg{transform:rotate(90deg)}',
    '.c12-arr,.c12-gate{padding:3px 0}',
    '.c12-bar{grid-template-columns:1fr}',
    '.c12-sk{grid-template-columns:repeat(3,minmax(0,1fr))}',
    '.c12-sk .r{grid-column:1 / -1}',
    '.c12-sk .corner{display:none}',
    '}'
  ].join('\n');

  function ensureCSS() {
    if (typeof document === 'undefined' || !document.createElement) return;
    var el = document.getElementById('m8-comp-stages-css');
    if (!el) {
      el = document.createElement('style');
      el.id = 'm8-comp-stages-css';
      (document.head || document.documentElement).appendChild(el);
    }
    if (el.getAttribute('data-c12') === '1') return;
    el.setAttribute('data-c12', '1');
    el.appendChild(document.createTextNode('\n/* comp-1-2 stages */\n' + CSS + '\n'));
  }

  /* ─────────────────────────────── Icons ─────────────────────────────── */
  var ICONS = {
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>',
    box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    layers: '<path d="M12 2l10 5-10 5L2 7l10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3z"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
    next: '<path d="M9 18l6-6-6-6"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    water: '<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'
  };
  function ic(name, cls) {
    return '<svg class="c12-ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ────────────────────────── Stage plumbing ────────────────────────── */
  function mountStage(container, ctx, build) {
    ensureCSS();
    var api = (ctx && ctx.api) || {};
    var timers = [];
    var handlers = {};
    function onClick(ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!t || !container.contains(t)) return;
      var fn = handlers[t.getAttribute('data-act')];
      if (!fn) return;
      ev.preventDefault();
      fn(t, ev);
      if (ev.detail > 0 && t.blur) t.blur();
    }
    container.addEventListener('click', onClick);
    build({
      api: api,
      on: function (name, fn) { handlers[name] = fn; },
      later: function (fn, ms) { var id = setTimeout(fn, ms); timers.push(id); return id; },
      done: function () { if (typeof api.notifyInteractionComplete === 'function') { try { api.notifyInteractionComplete(); } catch (e) { /* noop */ } } }
    });
    return function cleanup() {
      container.removeEventListener('click', onClick);
      timers.forEach(function (id) { clearTimeout(id); });
      timers.length = 0;
    };
  }
  function seg(act, items, cur) {
    return '<div class="c12-seg" role="group">' + items.map(function (it) {
      return '<button type="button" data-act="' + act + '" data-v="' + it[0] + '" aria-pressed="' + (it[0] === cur ? 'true' : 'false') + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function head(eyebrow, title, right) {
    return '<div class="c12-row" style="justify-content:space-between;align-items:flex-end"><div><div class="c12-eyebrow">' + eyebrow + '</div><h3 class="c12-h">' + title + '</h3></div>' + (right || '') + '</div>';
  }
  function code(s) { return '<span class="c12-code">' + s + '</span>'; }

  /* ══════════════════ STAGE 1 · comp-1-2-formats ══════════════════ */
  var KEY_SEGS = [
    { k: 'scheme', txt: 's3://', d: '<strong>Protocolo do Object Storage</strong> (S3, MinIO, RustFS): tudo acontece por HTTP com PUT, GET, HEAD e LIST.' },
    { k: 'bucket', txt: 'pharmacy-lake/', d: '<strong>Bucket</strong>: o “galpão” do projeto, onde cada objeto tem uma etiqueta única (a chave).' },
    { k: 'layer', txt: 'bronze/', d: '<strong>Camada</strong> da Arquitetura Medalhão. Bronze guarda o que chegou, do jeito que chegou.' },
    { k: 'source', txt: 'source=pos/', d: '<strong>Sistema de origem</strong>: quem gerou o dado (aqui, o PDV dos caixas).', part: true },
    { k: 'entity', txt: 'entity=sale_line/', d: '<strong>Entidade de negócio</strong>: o objeto informacional (linha de venda).', part: true },
    { k: 'date', txt: 'ingestion_date=2026-10-17/', d: '<strong>Partição Hive</strong> no formato chave=valor: o motor vira isso numa coluna virtual e pode pular os outros dias (partition pruning).', part: true },
    { k: 'file', txt: 'batch_2300.json', d: '<strong>Arquivo original</strong>, base da linhagem: olhando a chave você sabe de onde veio, o que é e quando entrou.' }
  ];
  var XRAY = {
    csv: { label: 'CSV · 90 MiB', layout: 'Texto puro, orientado a linhas, separado por ; ou ,', carries: 'Só texto e cabeçalho: sem tipos, sem encoding declarado, sem estatísticas.',
      count: { mib: '118 MiB', gets: '62 GETs', t: '~0,22 s', rel: 51 }, sum: { mib: '120 MiB', gets: '63 GETs', t: '~0,22 s', rel: 52 } },
    json: { label: 'JSON Lines · 200 MiB', layout: 'Um objeto {…} por linha; repete o nome de cada chave em toda linha', carries: 'Nomes de campos e tipos básicos, mas cada linha pode variar. Sem rodapé.',
      count: { mib: '232 MiB', gets: '117 GETs', t: '~0,36 s', rel: 100 }, sum: { mib: '232 MiB', gets: '117 GETs', t: '~0,38 s', rel: 100 } },
    parquet: { label: 'Parquet · 25 MiB', layout: 'Binário colunar em row groups + footer no fim do arquivo', carries: 'Esquema, tipos exatos, compressão por coluna e min/max de cada coluna por bloco.',
      count: { mib: '0,03 MiB', gets: '1 GET', t: '0,006 s', rel: 0.013 }, sum: { mib: '0,12 MiB', gets: '7 GETs', t: '0,011 s', rel: 0.05 } }
  };
  var RGS = [['BAU-05', 'BAU-05'], ['BAU-05', 'CMP-01'], ['CMP-01', 'CMP-01'], ['FRA-06', 'JUN-04'], ['JUN-04', 'SOR-03'], ['SOR-03', 'STS-02']];
  var PQ_COLS = ['store_code', 'quantity', 'sale_id', 'unit_price', 'sold_at'];
  var READER = [
    { src: 'SOR-03', input: '"12,90"', naive: 'Erro: “12,90” não é DECIMAL', safe: '12.90 (troca vírgula + try_cast)', why: 'O leitor olhou as primeiras linhas, decidiu que unit_price era número, e a loja de Sorocaba quebrou o pipeline.' },
    { src: 'Olist', input: 'CEP "02728"', naive: '2728 (INTEGER)', safe: '"02728" (texto, 5 dígitos)', why: 'Inferência automática arranca o zero à esquerda de 25 mil CEPs, sem aviso.' },
    { src: 'BAU-05', input: '05/11/2026', naive: '2026-05-11 (11 de maio)', safe: '2026-11-05 (try_strptime dd/mm/aaaa)', why: 'Sem formato explícito, a data vira outro mês em silêncio.' },
    { src: 'ACME', input: 'Distribuição (Latin-1)', naive: 'DistribuiÃ§Ã£o', safe: 'Distribuição (encoding declarado)', why: 'Ler Latin-1 como UTF-8 corrompe acentos sem nenhuma mensagem de erro.' },
    { src: 'Olist', input: 'BOM + product_category_name', naive: '\\ufeffproduct_category_name', safe: 'product_category_name (utf-8-sig)', why: 'Um caractere invisível colado no cabeçalho faz o JOIN de tradução falhar para todos os produtos.' }
  ];

  M8.STAGES['comp-1-2-formats'] = function render(container, ctx) {
    var state = (ctx && ctx.state) || 'xray';
    if (['sources', 'key', 'xray', 'traps'].indexOf(state) < 0) state = 'xray';
    var keySel = 'date', fmt = 'parquet', q = 'sum', reveal = false, reader = 'naive';

    return mountStage(container, ctx, function (T) {
      function sourcesView() {
        function src(icon, name, fmtLabel, defects) {
          return '<div class="c12-src"><div class="hd"><span class="ico">' + ic(icon, 'lg') + '</span><div><b>' + name + '</b><small>' + fmtLabel + '</small></div></div>' +
            defects.map(function (d) { return '<div class="c12-defect"><code>' + d[0] + '</code><span>' + d[1] + '</span></div>'; }).join('') + '</div>';
        }
        return head('Fig. · O que aterrissa todo dia', 'Três fontes, três bagunças') +
          '<div class="c12-grid3">' +
          src('cart', 'Caixas das 6 lojas (PDV)', 'JSON Lines · 1 venda por linha', [
            ['BAU-05: 17/10/2026 14:02:11', 'data local dd/mm/aaaa; as outras mandam ISO 8601 com −03:00'],
            ['SOR-03: "12,90"', 'preço como texto com vírgula'],
            ['" cmp-01 "', '1 em cada 10 linhas: minúscula e espaços'],
            ['JUN-04: dia inteiro 2×', 'metade à noite, reenvio completo de manhã; 1% das linhas em dobro'],
            ['customer_cpf', 'dado pessoal no meio do arquivo']
          ]) +
          src('box', 'ERP de estoque', 'Apache Parquet · posição diária', [
            ['correção de D-2', 'auditorias corrigem estoques de dois dias atrás em arquivos futuros'],
            ['on_hand = NULL', 'Jundiaí às vezes fecha sem contar o estoque']
          ]) +
          src('truck', 'Fornecedor ACME', 'CSV · ; · Latin-1', [
            ['Latin-1, não UTF-8', 'acentos quebram se lido do jeito errado'],
            ['Distribuição;12,90;05/11/2026', 'cabeçalho em português, vírgula decimal, data dd/mm/aaaa']
          ]) + '</div>' +
          '<div class="c12-dn">' + ic('arrowR', 'lg') + '</div>' +
          '<div class="c12-land">' +
          '<div class="c12-fb bad">' + ic('db') + '<div><strong>Banco relacional direto:</strong> rejeita metade dos arquivos na porta e trava às 3h da manhã.</div></div>' +
          '<div class="c12-fb ok">' + ic('cloud') + '<div><strong>Object Storage:</strong> guarda qualquer coisa, intocada, com baixo custo. O ponto de partida das arquiteturas modernas.</div></div></div>';
      }
      function keyView() {
        var s = KEY_SEGS.filter(function (x) { return x.k === keySel; })[0];
        var max = 14.15;
        function bar(label, sub, mib, txt, color) {
          return '<div class="c12-bar"><div class="lb"><b>' + label + '</b>' + sub + '</div><div class="tr"><i style="width:' + Math.max(1.5, (mib / max) * 100) + '%;background:' + color + '"></i><span>' + txt + '</span></div></div>';
        }
        return head('Fig. · Anatomia de uma chave', 'O caminho é o índice do lago') +
          '<div class="c12-key" role="group">' + KEY_SEGS.map(function (k) {
            return '<button type="button" class="' + (k.part ? 'part' : '') + '" data-act="keyseg" data-k="' + k.k + '" aria-pressed="' + (k.k === keySel) + '">' + k.txt + '</button>';
          }).join('') + '</div>' +
          '<div class="c12-fb c12-rise">' + ic('key') + '<div>' + s.d + '</div></div>' +
          '<div class="c12-grid3">' +
          '<div class="c12-prop"><b>' + ic('layers') + 'Namespace plano</b><p>A chave inteira é <strong>uma única string</strong>. As barras só simulam pastas por convenção de prefixo.</p></div>' +
          '<div class="c12-prop"><b>' + ic('lock') + 'Imutável, mas com Range</b><p>Não se edita a linha 12: grava-se um objeto novo. Em troca, o GET pode pedir só uma <strong>faixa de bytes</strong>.</p></div>' +
          '<div class="c12-prop"><b>' + ic('zap') + 'Cada requisição custa</b><p>300 CSVs de 400 bytes por dia viram 100 mil objetos/ano: o pipeline gasta mais em HTTP do que lendo. Solução: <strong>compactação</strong>.</p></div>' +
          '</div>' +
          '<div class="c12-card"><div class="c12-row" style="justify-content:space-between;margin-bottom:10px"><div class="c12-eyebrow">Ler só o dia 26/10 de 15 dias · Aula 4</div><span class="c12-tag">MiB lidos</span></div><div class="c12-bars">' +
          bar('Glob de todos os dias', '48 GETs · 0,228 s', 14.15, '14,15 MiB', 'var(--c12-bad)') +
          bar('Glob JSON + WHERE da data', '18 GETs · 0,160 s · abriu os 16 arquivos', 5.35, '5,35 MiB', 'var(--c12-warn)') +
          bar('Lista explícita da partição', '2 GETs · 0,044 s (JSON)', 0.63, '0,63 MiB', 'var(--c12-ok)') +
          bar('Parquet com pruning', '&lt; 0,01 s', 0.01, '0,01 MiB', 'var(--c12-ok)') +
          '</div><div class="c12-muted" style="font-size:11px;margin-top:8px">No DuckDB 2.0, o pruning funcionou perfeitamente em Parquet; em JSON Lines com WHERE o motor ainda abriu todos os arquivos. Por isso a extração incremental calcula primeiro a lista explícita de chaves novas.</div></div>';
      }
      function xrayView() {
        var F = XRAY[fmt], tel = F[q];
        var grid = '';
        if (fmt === 'parquet') {
          grid = '<div class="c12-pq"><span></span>' + PQ_COLS.map(function (c) { return '<span class="h">' + c + '</span>'; }).join('');
          RGS.forEach(function (rg, i) {
            var has = rg[0] <= 'CMP-01' && rg[1] >= 'CMP-01';
            grid += '<span class="rg"><b>RG' + (i + 1) + '</b>' + rg[0].slice(0, 3) + '..' + rg[1].slice(0, 3) + '</span>';
            PQ_COLS.forEach(function (c, ci) {
              var cls = 'cell';
              if (q === 'count') cls += ' dim';
              else if (!has) cls += ' skip';
              else if (ci < 2) cls += ' hit';
              else cls += ' dim';
              grid += '<span class="' + cls + '"></span>';
            });
          });
          grid += '<span class="foot hit">' + ic('search') + '&nbsp;Footer · esquema, contagens e min/max por row group</span></div>';
        } else {
          var n = fmt === 'csv' ? 18 : 40, cols = fmt === 'csv' ? 9 : 10, cells = '';
          for (var i = 0; i < n; i++) cells += '<span class="c12-blk dl" style="transition-delay:' + (i * 12) + 'ms"></span>';
          grid = '<div class="c12-blocks" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' + cells + '</div>' +
            '<div class="c12-muted" style="font-size:11px;margin-top:6px">Sem rodapé nem estatísticas: o motor baixa <strong style="color:var(--c12-bad)">o arquivo inteiro</strong>, linha a linha, para qualquer consulta.</div>';
        }
        var goodTone = fmt === 'parquet';
        var steps = '';
        if (fmt === 'parquet') {
          steps = q === 'count'
            ? '<div class="c12-steps"><div><i>1</i><span>Lê <strong>só o footer</strong> via HTTP Range: ele já sabe quantas linhas há em cada row group.</span></div></div>'
            : '<div class="c12-steps"><div><i>1</i><span>Lê o footer.</span></div><div><i>2</i><span><strong>Predicate pushdown:</strong> pula os row groups cujo min..max não contém CMP-01.</span></div><div><i>3</i><span>Baixa <strong>só 2 colunas</strong> (store_code e quantity) dos grupos restantes.</span></div></div>';
        }
        var color = goodTone ? 'var(--c12-ok)' : (fmt === 'json' ? 'var(--c12-bad)' : 'var(--c12-warn)');
        return head('Mini-lab · Raio-X do Leitor', '1.046.514 vendas, três formatos') +
          '<div class="c12-row" style="justify-content:space-between">' + seg('fmt', [['csv', XRAY.csv.label], ['json', XRAY.json.label], ['parquet', XRAY.parquet.label]], fmt) +
          seg('q', [['count', 'COUNT(*)'], ['sum', "SUM(quantity) WHERE store = 'CMP-01'"]], q) + '</div>' +
          '<div class="c12-xray"><div class="c12-card"><div class="c12-row" style="justify-content:space-between;margin-bottom:8px"><b style="font-size:12.5px">' + F.layout + '</b></div>' + grid + '</div>' +
          '<div class="c12-card c12-tele">' +
          '<div class="c12-kv"><span class="k">Bytes baixados</span><span class="v" style="color:' + (goodTone ? 'var(--c12-ok-tx)' : 'var(--c12-bad)') + '">' + tel.mib + '</span><div class="c12-meter"><i style="width:' + tel.rel + '%;background:' + color + '"></i></div></div>' +
          '<div class="c12-kv"><span class="k">Requisições HTTP</span><span class="v">' + tel.gets + '</span></div>' +
          '<div class="c12-kv"><span class="k">Tempo local</span><span class="v">' + tel.t + '</span></div>' +
          '<div class="c12-kv"><span class="k">O arquivo carrega</span><span style="font-size:11.5px;color:var(--text-secondary)">' + F.carries + '</span></div>' +
          steps + '</div></div>' +
          (fmt === 'parquet' && q === 'sum'
            ? '<div class="c12-card"><div class="c12-row" style="justify-content:space-between"><b>Por que o Parquet pulou tantos row groups?</b>' +
              (reveal ? '' : '<button type="button" class="c12-btn" data-act="reveal">' + ic('eye') + 'Revelar</button>') + '</div>' +
              (reveal ? '<p class="c12-rise" style="margin:8px 0 0;font-size:12.5px">Os dados estavam <strong>ordenados por sale_id</strong>, que começa com o código da loja. Isso concentrou CMP-01 em poucos grupos, e o min/max do footer bastou para descartar o resto. Ordenação inteligente multiplica o efeito do pushdown.</p>' : '') + '</div>'
            : '<div class="c12-fb">' + ic('zap') + '<div>' + (fmt === 'parquet' ? '<strong>37× mais rápido e ~4.000× menos dados</strong> que o CSV no COUNT(*). Agora troque para o SUM com filtro.' : 'Agora compare com o <strong>Parquet</strong>: mesma consulta, mesmos dados.') + '</div></div>');
      }
      function trapsView() {
        return head('Fig. · Erros que não dão erro', 'O leitor ingênuo corrompe em silêncio') +
          '<div>' + seg('reader', [['naive', 'Leitor ingênuo (inferência automática)'], ['safe', 'Leitor seguro (tudo VARCHAR + conversão explícita)']], reader) + '</div>' +
          '<div class="c12-card" style="padding:6px 8px;overflow-x:auto"><table class="c12-rd"><thead><tr><th>Fonte</th><th>Chegou</th><th>Virou</th><th>Por quê</th></tr></thead><tbody>' +
          READER.map(function (r) {
            return '<tr><td style="font-weight:700;white-space:nowrap">' + r.src + '</td><td class="in">' + r.input + '</td><td class="out ' + (reader === 'naive' ? 'bad' : 'ok') + '">' + (reader === 'naive' ? r.naive : r.safe) + '</td><td style="color:var(--text-secondary)">' + (reader === 'naive' ? r.why : 'Conversão explícita na transformação, com função segura que devolve NULL em vez de derrubar o job.') + '</td></tr>';
          }).join('') + '</tbody></table></div>' +
          (reader === 'naive'
            ? '<div class="c12-fb bad">' + ic('alert') + '<div>Nenhuma dessas linhas gerou mensagem de erro (exceto a vírgula). Elas só corromperam o dado. <strong>Regra de ouro:</strong> na extração, leia tudo como texto; converta depois com <span class="c12-code">try_cast</span> / <span class="c12-code">try_strptime</span>.</div></div>'
            : '<div class="c12-fb ok">' + ic('check') + '<div>Encoding declarado, BOM removido, tudo lido como texto e convertido com formato explícito. O dado chega íntegro na Silver.</div></div>') +
          '<div class="c12-soft"><b style="display:flex;gap:6px;align-items:center">' + ic('layers') + 'Então por que a Bronze não converte tudo para Parquet na chegada?</b><p style="margin:6px 0 0;font-size:12px;color:var(--text-secondary);line-height:1.5">Porque converter já é <strong>transformar</strong>: exige decidir encoding, tipos e parsing. Uma regra errada na porta destrói a evidência original e impede reprocessar. A Bronze guarda o formato da fonte; o colunar otimizado entra a partir da Silver.</p></div>';
      }
      function draw() {
        var html = state === 'sources' ? sourcesView() : state === 'key' ? keyView() : state === 'traps' ? trapsView() : xrayView();
        container.innerHTML = '<div class="c12">' + html + '</div>';
      }
      T.on('keyseg', function (b) { keySel = b.getAttribute('data-k'); draw(); });
      T.on('fmt', function (b) { fmt = b.getAttribute('data-v'); reveal = false; draw(); });
      T.on('q', function (b) { q = b.getAttribute('data-v'); reveal = false; draw(); });
      T.on('reveal', function () { reveal = true; draw(); T.done(); });
      T.on('reader', function (b) { reader = b.getAttribute('data-v'); draw(); });
      draw();
    });
  };

  /* ══════════════════ STAGE 2 · comp-1-2-etl-elt ══════════════════ */
  var TPOINTS = [['0', '0 s'], ['1', '1 s'], ['2.9', '2,9 s'], ['6', '~6 s']];
  var ETL_T = {
    '0': { st: ['Arquivos brutos', 'Aguardando', 'Vazio'], cpf: 0, act: -1 },
    '1': { st: ['Lido', 'Formata · deduplica · remove CPF', 'Vazio'], cpf: 1, act: 1 },
    '2.9': { st: ['Lido', 'Valida · separa quarentena', 'Vazio'], cpf: -1, act: 1 },
    '6': { st: ['Preservado (Bronze)', 'Concluído', '1.096.943 linhas conformadas · 0 CPF'], cpf: -1, act: 2 }
  };
  var ELT_T = {
    '0': { st: ['Arquivos brutos', 'Vazio', 'Vazio'], cpf: 0, act: -1 },
    '1': { st: ['Lido', 'Carregando tudo como texto…', 'Vazio'], cpf: 1, act: 1 },
    '2.9': { st: ['Lido', '1.120.749 linhas COM CPF · 33 MiB em 2,9 s', 'Aguardando SQL'], cpf: 1, act: 1 },
    '6': { st: ['Preservado', 'Schema raw ainda com CPF (acesso restrito!)', 'Silver via SQL / dbt dentro do DW'], cpf: 1, act: 2 }
  };
  var ASSEMBLY = [
    { k: 'fmt', n: '1', t: 'Formatação', s: 'Formatting', d: 'Padroniza <strong>antes de qualquer comparação ou JOIN</strong>: ' + code('upper(trim(store_code))') + ', vírgula → ponto, fuso America/Sao_Paulo (−03:00 vs. −02:00 no horário de verão), cabeçalho com typo corrigido, CEP com zero à esquerda (2728 → 02728).' },
    { k: 'type', n: '2', t: 'Conversão de tipos', s: 'Type conversion', d: 'Converte o texto bruto com funções seguras (' + code('try_cast') + ', ' + code('try_strptime') + ') que devolvem NULL em vez de derrubar o job. O NULL vira motivo de quarentena, não um crash às 3h.' },
    { k: 'clean', n: '3', t: 'Limpeza', s: 'Cleaning', d: '<strong>Dedup pela chave do grão</strong> com desempate explícito (reenvio mais recente vence). <strong>Nulos pelo significado</strong>: on_hand NULL em Jundiaí é “não contou”. Trocar por zero cria 130 falsas rupturas.' },
    { k: 'enrich', n: '4', t: 'Enriquecimento + privacidade', s: 'Enrichment', d: 'LEFT JOIN com cadastros, campos derivados compartilhados (line_amount, is_stockout), colunas de <strong>linhagem</strong> (source_file, ingestion_date, run_id, loaded_at) e <strong>remoção do customer_cpf</strong> antes da bifurcação.' }
  ];
  var STRATS = [
    { k: 'full', t: 'Carga completa', s: 'Full rebuild', what: 'Recria as tabelas a partir de toda a Bronze.', res: ['warn', '<strong>241 linhas certas</strong> e a correção de D-2 incluída, mas o custo cresce com o histórico (14 dias: 5,36 s), e leitores nunca podem ver a tabela vazia no meio do rebuild.'] },
    { k: 'append', t: 'Anexação', s: 'Append (INSERT)', what: 'Só insere as linhas novas.', res: ['bad', '<strong>482 linhas:</strong> as 241 do reenvio da JUN-04 ficam duplicadas, e a correção de D-2 vira uma segunda linha conflitante. Não é idempotente.'] },
    { k: 'merge', t: 'Incremental MERGE', s: 'Upsert após o watermark', what: 'Lê só o que chegou depois da marca d’água; atualiza se a chave existe, insere se é nova.', res: ['ok', '<strong>241 linhas:</strong> o reenvio atualiza pela chave do grão, e a auditoria de D-2 atualiza a linha antiga. 1 dia novo em 0,67 s. Idempotente.'] },
    { k: 'overwrite', t: 'Sobrescrita de partição', s: 'Partition overwrite', what: 'Substitui a partição inteira do dia processado.', res: ['warn', 'O reenvio de hoje fica certo, mas a auditoria que <strong>corrige D-2 chegou hoje</strong>: sobrescrever só a partição de hoje perde ou duplica a correção.'] }
  ];
  /* pipeline lab rows (10 lidas → 8 únicas = 6 Silver + 2 Quarentena) */
  var BRONZE = [
    { id: 'v101', st: 'CMP-01', p: 'Dipirona', q: 2, pr: '15.00' },
    { id: 'v101', st: 'CMP-01', p: 'Dipirona', q: 2, pr: '15.00', dup: true, tag: 'cópia no mesmo arquivo' },
    { id: 'v102', st: 'JUN-04', p: 'Losartana', q: 1, pr: '22.50', old: true, tag: 'envio parcial (noite)' },
    { id: 'v102', st: 'JUN-04', p: 'Losartana', q: 1, pr: '22.90', resend: true, tag: 'reenvio corrigido' },
    { id: 'v103', st: ' cmp-01 ', p: 'Omeprazol', q: 1, pr: '"12,90"', dirty: true, tag: 'código sujo + vírgula' },
    { id: 'v104', st: 'STS-02', p: 'produto 999', q: 3, pr: '9.90', orphan: true, tag: 'product_id inexistente' },
    { id: 'v105', st: 'BAU-05', p: 'Metformina', q: 0, pr: '18.40', zero: true, tag: 'quantity = 0' },
    { id: 'v106', st: 'SOR-03', p: 'Sinvastatina', q: 2, pr: '31.00' },
    { id: 'v107', st: 'FRA-06', p: 'Loratadina', q: 1, pr: '14.70' },
    { id: 'v108', st: 'STS-02', p: 'Captopril', q: 4, pr: '6.20' }
  ];
  var CPFS = { v101: '341.***.***-07', v102: '128.***.***-55', v103: '902.***.***-31', v104: '557.***.***-18', v105: '213.***.***-90', v106: '664.***.***-42', v107: '780.***.***-03', v108: '419.***.***-66' };

  function runPipeline(cfg, runs) {
    var uniq = BRONZE.filter(function (r) { return !r.dup && !r.old; });
    var silver = [], quar = [];
    uniq.forEach(function (r) {
      var reason = null;
      if (r.orphan) reason = 'orphan_product';
      else if (r.zero) reason = 'invalid_quantity';
      else if (r.dirty && !cfg.fmt) reason = 'unknown_store';
      var row = { id: r.id, st: r.dirty && cfg.fmt ? 'CMP-01' : r.st, p: r.p, q: r.q, pr: r.dirty && cfg.fmt ? '12.90' : r.pr, fixed: r.dirty && cfg.fmt, valid: !r.orphan && !r.zero };
      if (reason) { row.reason = reason; row.cpf = cfg.cpf ? null : CPFS[r.id]; quar.push(row); }
      else silver.push(row);
    });
    var s1 = silver.length, q1 = quar.length;
    var outS = silver.slice(), outQ = quar.slice();
    if (runs >= 2 && cfg.load === 'append') {
      outS = outS.concat(silver.map(function (r) { var c = {}; for (var k in r) c[k] = r[k]; c.dupRun = true; return c; }));
      outQ = outQ.concat(quar.map(function (r) { var c = {}; for (var k in r) c[k] = r[k]; c.dupRun = true; return c; }));
    }
    return { read: BRONZE.length, uniq: uniq.length, silver: outS, quar: outQ, s1: s1, q1: q1, lostValid: !cfg.fmt, leak: !cfg.cpf && quar.length > 0, idem: runs < 2 ? null : cfg.load === 'merge' };
  }

  M8.STAGES['comp-1-2-etl-elt'] = function render(container, ctx) {
    var state = (ctx && ctx.state) || 'compare';
    if (['compare', 'assembly', 'loads', 'pipeline-lab'].indexOf(state) < 0) state = 'compare';
    var tp = '6', asm = 'fmt', strat = 'merge', wm = 'naive';
    var cfg = { fmt: false, cpf: false, load: 'append' }, runs = 0, completed = false;

    return mountStage(container, ctx, function (T) {
      function lane(title, sub, names, tbl, flavor) {
        var s = tbl[tp];
        var nodes = names.map(function (nm, i) {
          var cls = 'c12-nd' + (i === s.act ? ' active' : '') + (i === 2 || (flavor === 'elt' && i === 1) ? ' dw' : '');
          var cpf = '';
          if (s.cpf === i) cpf = '<span class="cpf">' + ic('alert') + 'CPF</span>';
          if (flavor === 'etl' && s.cpf === -1 && i === 1) cpf = '<span class="cpf gone">' + ic('check') + 'CPF removido</span>';
          return '<div class="' + cls + '"><b>' + nm + '</b><span>' + s.st[i] + '</span>' + cpf + '</div>';
        });
        var badge;
        if (flavor === 'etl') badge = s.cpf === -1 ? '<span class="c12-tag ok">' + ic('shield') + 'CPF nunca pisou no DW</span>' : '<span class="c12-tag">' + ic('gear') + 'Transformando fora do DW</span>';
        else badge = s.cpf === 1 ? '<span class="c12-tag warn">' + ic('alert') + 'CPF no DW desde o segundo 1</span>' : '<span class="c12-tag">' + ic('clock') + 'Aguardando</span>';
        return '<div class="c12-lane"><div class="hd"><div><b>' + title + '</b><small>' + sub + '</small></div>' + badge + '</div>' +
          '<div class="c12-nodes">' + nodes[0] + '<div class="c12-arr">' + ic('arrowR') + '</div>' + nodes[1] + '<div class="c12-arr">' + ic('arrowR') + '</div>' + nodes[2] + '</div></div>';
      }
      function compareView() {
        return head('Fig. · ETL vs. ELT medidos (Aula 4)', '1.120.749 vendas, dois caminhos') +
          '<div class="c12-scrub"><span class="c12-muted" style="font-size:11.5px;font-weight:600">Linha do tempo</span>' + seg('tp', TPOINTS, tp) + '</div>' +
          lane('ETL · Extract → Transform → Load', 'cozinha de pré-preparo fora do salão · ~6 s', ['Object Storage (Bronze)', 'Motor externo (DuckDB / Spark)', 'Data Warehouse · Silver'], ETL_T, 'etl') +
          lane('ELT · Extract → Load → Transform', 'cozinha central dentro do DW · carga em 2,9 s', ['Object Storage', 'DW · schema raw', 'DW · schema silver'], ELT_T, 'elt') +
          '<div class="c12-fb warn">' + ic('clock') + '<div>O ELT “aterrissou” em 2,9 s só porque não fez nada: o trabalho mudou de etapa, e o CPF entrou no DW no segundo 1.</div></div>' +
          '<div class="c12-card"><div class="c12-eyebrow" style="margin-bottom:8px">O pulo do gato · Medalhão combina os dois</div><div class="c12-lens">' +
          '<div class="c12-soft"><b>Visto do Data Lake: ELT</b><div class="c12-mini"><span>Fontes</span>' + ic('arrowR') + '<span class="hl">Load → Bronze</span>' + ic('arrowR') + '<span>Transform depois</span></div></div>' +
          '<div class="c12-soft"><b>Visto do Data Warehouse: ETL</b><div class="c12-mini"><span>Bronze</span>' + ic('arrowR') + '<span class="hl">Transform no motor</span>' + ic('arrowR') + '<span>Load Silver sem CPF</span></div></div>' +
          '</div></div>';
      }
      function assemblyView() {
        var a = ASSEMBLY.filter(function (x) { return x.k === asm; })[0];
        return head('Fig. · Linha de montagem Bronze → Silver', 'Nenhuma linha evapora') +
          '<div class="c12-eq"><span class="n">21.353</span><span class="op">lidas</span><span class="op">→</span><span class="n bd">−353</span><span class="op">duplicatas</span><span class="op">→</span><span class="n">21.000</span><span class="op">únicas =</span><span class="n sv">20.891</span><span class="op">Silver +</span><span class="n qt">109</span><span class="op">Quarentena</span></div>' +
          '<div class="c12-line">' + ASSEMBLY.map(function (s) {
            return '<button type="button" class="c12-pick" data-act="asm" data-k="' + s.k + '" aria-pressed="' + (s.k === asm) + '"><span class="n">ESTÁGIO ' + s.n + '</span><b>' + s.t + '</b><span>' + s.s + '</span></button>';
          }).join('') + '</div>' +
          '<div class="c12-fb c12-rise">' + ic('gear') + '<div>' + a.d + '</div></div>' +
          '<div class="c12-fork">' +
          '<div class="sv"><b>reason IS NULL → Silver</b>20.891 linhas conformadas, sem CPF, com linhagem até o arquivo da Bronze.</div>' +
          '<div class="qt"><b>reason IS NOT NULL → Quarentena</b>109 linhas (68 <span class="c12-code">orphan_product</span> + 41 <span class="c12-code">invalid_quantity</span>), com motivo e linhagem, e sem CPF.</div>' +
          '</div>' +
          '<div><div class="c12-eyebrow" style="margin-bottom:7px">Ordem importa</div><div class="c12-order">' +
          '<div><b>Formate antes do JOIN</b>Procurar “ cmp-01 ” antes do trim joga 2.070 vendas válidas na quarentena.</div>' +
          '<div><b>Deduplique antes de validar</b>Senão a cópia velha e corrompida vai para a quarentena à toa.</div>' +
          '<div><b>Tire o CPF antes de bifurcar</b>Senão ele entra no DW pela porta dos fundos da quarentena.</div>' +
          '</div></div>';
      }
      function loadsView() {
        var s = STRATS.filter(function (x) { return x.k === strat; })[0];
        var days = ['D-5', 'D-4', 'D-3', 'D-2', 'D-1', 'D0'];
        var wmHtml = '<div class="c12-wm">' + days.map(function (d, i) {
          var cls = 'c12-day';
          var read = wm === 'naive' ? i === 5 : i >= 2;
          cls += read ? ' read' : (i < 5 ? ' done' : '');
          var late = i === 2 ? '<span class="late ' + (wm === 'naive' ? 'miss' : 'got') + '">' + (wm === 'naive' ? 'atrasado · perdido' : 'atrasado · lido') + '</span>' : '';
          return '<div class="' + cls + '">' + d + late + '</div>';
        }).join('') + '<span class="c12-wmline" style="left:calc(' + (5 / 6 * 100) + '% - 3px)"><span>watermark</span></span></div>';
        return head('Fig. · Estratégias de carga', 'Cenário: JUN-04 reenviou o dia (241 linhas) e a auditoria corrigiu D-2') +
          '<div class="c12-strat">' + STRATS.map(function (x) {
            return '<button type="button" class="c12-pick" data-act="strat" data-k="' + x.k + '" aria-pressed="' + (x.k === strat) + '"><b>' + x.t + '</b><span>' + x.s + '</span><span>' + x.what + '</span></button>';
          }).join('') + '</div>' +
          '<div class="c12-fb ' + s.res[0] + ' c12-rise">' + ic(s.res[0] === 'ok' ? 'check' : s.res[0] === 'bad' ? 'x' : 'alert') + '<div>' + s.res[1] + '</div></div>' +
          '<div class="c12-card"><div class="c12-row" style="justify-content:space-between;margin-bottom:6px"><div class="c12-eyebrow">Marca d’água e arquivos atrasados</div>' + seg('wm', [['naive', 'Incremental simples'], ['lookback', 'Lookback de 3 dias']], wm) + '</div>' + wmHtml +
          '<div class="c12-muted" style="font-size:11px;margin-top:8px">Um arquivo atrasado gravado em D-3 fica atrás do watermark. Saídas: gravar sempre na partição da data de chegada, reler uma janela de lookback, ou comparar a lista do bucket com o load_log. Bug antigo? Backfill controlado da janela.</div></div>' +
          '<div class="c12-props3">' +
          '<div class="c12-prop"><b>' + ic('copy') + 'Idempotência</b><p>Rodar 1 ou 5 vezes com a mesma entrada dá o mesmo estado final. MERGE pela chave garante; Append não.</p></div>' +
          '<div class="c12-prop"><b>' + ic('lock') + 'Atomicidade</b><p>Tudo ou nada: transação ou troca atômica de tabelas. Ninguém vê vendas de hoje com estoque de ontem.</p></div>' +
          '<div class="c12-prop"><b>' + ic('search') + 'Rastreabilidade</b><p>load_log por execução (run_id, linhas lidas, carregadas, quarentenadas) e source_file em cada linha.</p></div>' +
          '</div>';
      }
      function rowHtml(r, mode) {
        var cls = 'c12-r' + (r.dupRun ? ' dup' : '') + (mode === 'bz' && (r.dup || r.old) && runs > 0 ? ' struck' : '');
        var flags = '';
        if (mode === 'bz') {
          if (r.tag) flags += '<span class="flag ' + (r.dup || r.old ? 'mute' : r.dirty ? 'warn' : r.resend ? 'ok' : 'bad') + '">' + r.tag + '</span>';
          flags += '<span class="cpf">cpf</span>';
        }
        if (mode === 'sv' && r.fixed) flags += '<span class="flag ok">formatado</span>';
        if (r.dupRun) flags += '<span class="flag bad">duplicada</span>';
        if (mode === 'qt') {
          flags += '<span class="flag ' + (r.reason === 'unknown_store' ? 'bad' : 'warn') + '">' + r.reason + '</span>';
          if (r.cpf) flags += '<span class="cpf">cpf ' + r.cpf + '</span>';
        }
        return '<div class="' + cls + '">' + r.id + ' · ' + r.st + ' · ' + r.p + ' ×' + r.q + ' · ' + r.pr + flags + '</div>';
      }
      function labView() {
        var res = runs > 0 ? runPipeline(cfg, runs) : null;
        var sw = '<div class="c12-sw">' +
          '<div class="c12-swc"><b>1 · Formatar antes do JOIN de lojas?</b>' + seg('cfg-fmt', [['no', 'Não'], ['yes', 'Sim']], cfg.fmt ? 'yes' : 'no') + '</div>' +
          '<div class="c12-swc"><b>2 · Remover CPF antes da quarentena?</b>' + seg('cfg-cpf', [['no', 'Não'], ['yes', 'Sim']], cfg.cpf ? 'yes' : 'no') + '</div>' +
          '<div class="c12-swc"><b>3 · Estratégia de carga</b>' + seg('cfg-load', [['append', 'Append'], ['merge', 'MERGE']], cfg.load) + '</div></div>';
        var controls = '<div class="c12-row"><button type="button" class="c12-btn primary" data-act="run1">' + ic('play') + 'Rodar 1×</button>' +
          '<button type="button" class="c12-btn" data-act="run2">' + ic('reset') + 'Rodar 2× (reexecução)</button>' +
          (runs ? '<span class="c12-muted" style="font-size:11.5px">Rodadas executadas: <strong>' + runs + '</strong> · mude os interruptores e veja o efeito ao vivo</span>' : '<span class="c12-muted" style="font-size:11.5px">Configure os 3 interruptores e rode.</span>') + '</div>';
        var eq = res
          ? '<div class="c12-eq"><span class="op">Lidas</span><span class="n">' + res.read + '</span><span class="op">→ Únicas</span><span class="n">' + res.uniq + '</span><span class="op">=</span><span class="op">Silver</span><span class="n sv">' + res.s1 + '</span><span class="op">+ Quarentena</span><span class="n qt">' + res.q1 + '</span>' +
            (runs >= 2 ? '<span class="op">· após 2 rodadas, Silver tem</span><span class="n ' + (res.idem ? 'sv' : 'bd') + '">' + res.silver.length + '</span>' : '') + '</div>'
          : '';
        var cols = '<div class="c12-tri">' +
          '<div class="c12-col bz"><div class="ch">Bronze <span class="n">' + BRONZE.length + '</span></div>' + BRONZE.map(function (r) { return rowHtml(r, 'bz'); }).join('') + '</div>' +
          '<div class="c12-col sv"><div class="ch">Silver <span class="n">' + (res ? res.silver.length : '–') + '</span></div>' + (res ? res.silver.map(function (r) { return rowHtml(r, 'sv'); }).join('') : '<span class="c12-muted" style="font-size:11px">vazia</span>') + '</div>' +
          '<div class="c12-col qt' + (res && res.leak ? ' leak' : '') + '"><div class="ch">Quarentena <span class="n">' + (res ? res.quar.length : '–') + '</span></div>' + (res ? res.quar.map(function (r) { return rowHtml(r, 'qt'); }).join('') : '<span class="c12-muted" style="font-size:11px">vazia</span>') + '</div>' +
          '</div>';
        var verd = '';
        if (res) {
          var v1 = res.lostValid ? ['bad', 'Venda válida perdida', 'O JOIN procurou “ cmp-01 ” antes do trim: Silver 5, Quarentena 3.'] : ['ok', 'Contabilidade fecha', 'Únicas 8 = Silver 6 + Quarentena 2, e nenhuma venda válida foi parar na quarentena.'];
          var v2 = res.leak ? ['bad', 'LGPD VIOLATION', 'A linha bruta foi para a quarentena com CPF: dado pessoal dentro do DW pela porta dos fundos.'] : ['ok', 'Zero CPF no DW', 'CPF removido antes da bifurcação: Silver e quarentena limpas.'];
          var v3 = res.idem === null ? ['idle', 'Idempotência?', 'Rode 2× para testar a reexecução com a mesma entrada.'] : res.idem ? ['ok', 'Idempotente', 'MERGE pela chave do grão: a Silver continua com ' + res.s1 + ' linhas.'] : ['bad', 'Falha de idempotência', 'Append duplicou tudo: ' + res.silver.length + ' linhas na Silver para a mesma entrada.'];
          verd = '<div class="c12-verd">' + [v1, v2, v3].map(function (v) {
            return '<div class="' + v[0] + '"><b>' + ic(v[0] === 'ok' ? 'check' : v[0] === 'bad' ? 'alert' : 'clock') + v[1] + '</b>' + v[2] + '</div>';
          }).join('') + '</div>';
        }
        return head('Mini-lab · Simulador de Pipeline', 'Contabilidade, LGPD e idempotência') + sw + controls + eq + verd + cols;
      }
      function draw() {
        var html = state === 'assembly' ? assemblyView() : state === 'loads' ? loadsView() : state === 'pipeline-lab' ? labView() : compareView();
        container.innerHTML = '<div class="c12">' + html + '</div>';
      }
      function checkDone() {
        if (completed || runs < 2) return;
        if (cfg.fmt && cfg.cpf && cfg.load === 'merge') { completed = true; T.done(); }
      }
      T.on('tp', function (b) { tp = b.getAttribute('data-v'); draw(); });
      T.on('asm', function (b) { asm = b.getAttribute('data-k'); draw(); });
      T.on('strat', function (b) { strat = b.getAttribute('data-k'); draw(); });
      T.on('wm', function (b) { wm = b.getAttribute('data-v'); draw(); });
      T.on('cfg-fmt', function (b) { cfg.fmt = b.getAttribute('data-v') === 'yes'; draw(); checkDone(); });
      T.on('cfg-cpf', function (b) { cfg.cpf = b.getAttribute('data-v') === 'yes'; draw(); checkDone(); });
      T.on('cfg-load', function (b) { cfg.load = b.getAttribute('data-v'); draw(); checkDone(); });
      T.on('run1', function () { runs = 1; draw(); });
      T.on('run2', function () { runs = 2; draw(); checkDone(); });
      draw();
    });
  };

  /* ══════════════════ STAGE 3 · comp-1-2-medallion ══════════════════ */
  var LAYERS = {
    bronze: { nm: 'Bronze', en: 'Raw · bruta · somente leitura', q: '“Chegou tudo?”', dims: ['Completude', 'Pontualidade', 'Formato'],
      contract: 'Preserva fielmente o que chegou (inclusive reenvios e formatos originais), particionado por source / entity / ingestion_date, com metadados mínimos (source, ingestion_date, batch_id). Schema-on-read.',
      transform: 'Nenhuma regra de negócio: só armazenamento imutável e metadados de ingestão.',
      checks: 'As 6 lojas entregaram hoje? Chegou antes das 02h? O CSV tem as colunas do contrato? Volume compatível com a média das terças?',
      fail: 'Alertar o data custodian e segurar as cargas dependentes (não propagar lacuna silenciosa).',
      rebuild: 'Apenas das fontes.' },
    silver: { nm: 'Silver', en: 'Conformed · visão corporativa única', q: '“Obedece ao modelo?”', dims: ['Unicidade', 'Validade', 'Integridade', 'Consistência'],
      contract: '1 linha por grão declarado; tipos forçados; códigos, fusos e unidades normalizados; duplicatas resolvidas; PII/CPF removido ou pseudonimizado; linhagem até o arquivo da Bronze; contabilidade únicas = Silver + Quarentena. Schema-on-write.',
      transform: 'Texto bruto → formatação antes do JOIN → try_cast → dedup pela chave do grão → nulos pelo significado → enriquecimento + remoção de CPF → MERGE idempotente e atômico.',
      checks: 'GROUP BY chave HAVING COUNT(*) > 1 devolve 0 linhas; on_hand ≥ 0 e quantity > 0; nenhum product_id órfão; zero colunas com CPF; contabilidade fecha.',
      fail: 'Quarentenar as linhas inválidas com código de motivo e linhagem (sem CPF) e monitorar a taxa de quarentena no load_log.',
      rebuild: 'A partir da Bronze.' },
    gold: { nm: 'Gold', en: 'Curated · consumo analítico', q: '“O indicador faz sentido?”', dims: ['Acurácia', 'Reconciliação', 'Freshness'],
      contract: 'Modelos dimensionais (fato + dimensões conformadas, Data Marts) e KPIs oficiais alinhados ao Data Model Canvas, livres de linhas inválidas e de PII.',
      transform: 'Modelagem dimensional, agregações pré-calculadas e cálculo oficial dos indicadores (ex.: taxa semanal de ruptura).',
      checks: 'Receita e pedidos da Gold batem com a Silver? Taxa de ruptura entre 0 e 1? Atualizado antes das 07h de segunda?',
      fail: 'Marcar o dashboard como desatualizado (stale) e notificar o data owner.',
      rebuild: 'A partir da Silver.' }
  };
  var INCIDENTS = [
    { icon: 'clock', t: 'O arquivo diário da loja <strong>JUN-04</strong> chegou às 05h. O contrato de entrega é até 02h, e a carga das 03h já ia rodar.', gate: 'bronze',
      dim: 'Pontualidade + completude', action: 'Alertar o data custodian e segurar as cargas dependentes',
      wrong: { silver: 'A Silver nem deveria começar: sem o arquivo, ela calcularia o dia com uma loja faltando. Quem responde “chegou tudo?” é a Bronze.', gold: 'Validar só na Gold é descobrir o rombo depois que o painel das 07h já saiu.' }, goldEffect: true },
    { icon: 'copy', t: 'Depois de um reenvio, duas posições de estoque têm a mesma chave <span class="c12-code">(store_id, product_id, date)</span>.', gate: 'silver',
      dim: 'Unicidade do grão', action: 'Deduplicar pela chave do grão (reenvio mais recente vence) e validar que HAVING COUNT(*) > 1 devolve 0 linhas',
      wrong: { bronze: 'A Bronze preserva reenvios de propósito: é evidência. Unicidade do grão é promessa da Silver.', gold: 'Na Gold, a duplicata já teria contado o dia em dobro no KPI.' } },
    { icon: 'alert', t: 'Uma posição de estoque chegou com <span class="c12-code">on_hand = −4</span>.', gate: 'silver',
      dim: 'Validade de invariante (on_hand ≥ 0)', action: 'Quarentenar com motivo negative_on_hand (sem CPF) e registrar o volume no load_log',
      wrong: { bronze: 'A Bronze não aplica regra de negócio: ela guarda o −4 como chegou, para auditoria.', gold: 'Se passar para a Gold, o −4 entra no cálculo do indicador. Invariante é checado na Silver.' } },
    { icon: 'lock', t: 'A rotina gravou a linha bruta do staging na quarentena, e a coluna <span class="c12-code">customer_cpf</span> foi junto.', gate: 'silver',
      dim: 'Conformidade LGPD: zero PII na Silver e na quarentena', action: 'Bloquear a publicação, remover o CPF antes da bifurcação e reprocessar; avisar o data owner',
      wrong: { bronze: 'Na Bronze o CPF pode existir sob acesso restrito, porque é o bruto. A promessa de zero CPF é do contrato da Silver, e a quarentena também está no DW.', gold: 'Até a Gold, o CPF já estaria vazado no DW. A checagem de ausência de PII é da Silver.' } },
    { icon: 'search', t: '68 vendas apontam para os produtos <strong>41</strong> e <strong>42</strong>, que ainda não existem na tabela <span class="c12-code">product</span>.', gate: 'silver',
      dim: 'Integridade referencial', action: 'Quarentenar com motivo orphan_product, sem apagar em silêncio',
      wrong: { bronze: 'A Bronze ainda não cruzou entidades: ela não sabe quais produtos existem.', gold: 'Na Gold, essas vendas já teriam sumido num INNER JOIN, sem rastro.' } },
    { icon: 'chart', t: 'Segunda, 06h40: o painel mostra <span class="c12-code">stockout_rate = 1,42</span> e vendas 15% abaixo da tabela conformada.', gate: 'gold',
      dim: 'Acurácia, reconciliação com a Silver e faixa válida do KPI (0 a 1)', action: 'Marcar o dashboard como stale e notificar o data owner antes da reunião',
      wrong: { bronze: 'Os arquivos chegaram completos. O problema está no indicador calculado: isso é a Gold.', silver: 'A Silver obedece ao modelo. Uma proporção acima de 1 e totais que não reconciliam são falhas do cálculo da Gold.' } }
  ];

  M8.STAGES['comp-1-2-medallion'] = function render(container, ctx) {
    var state = (ctx && ctx.state) || 'contracts';
    if (['contracts', 'gates-lab', 'hybrid'].indexOf(state) < 0) state = 'contracts';
    var layerSel = 'bronze';
    var lab = { i: 0, pick: null, firstTry: {}, solved: false, finished: false };

    return mountStage(container, ctx, function (T) {
      var LC = { bronze: 'var(--c12-bronze)', silver: 'var(--c12-silver)', gold: 'var(--c12-gold)' };
      function layersRow() {
        var keys = ['bronze', 'silver', 'gold'], out = [];
        keys.forEach(function (k, i) {
          var L = LAYERS[k];
          out.push('<button type="button" class="c12-layer" style="--lc:' + LC[k] + '" data-act="layer" data-k="' + k + '" aria-pressed="' + (k === layerSel) + '">' +
            '<span class="nm">' + L.nm + '</span><span class="en">' + L.en + '</span><span class="q">' + L.q + '</span>' +
            '<span class="dims">' + L.dims.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</span></button>');
          if (i < 2) out.push('<div class="c12-gate" title="Portão de qualidade">' + ic('shield') + '</div>');
        });
        return '<div class="c12-layers">' + out.join('') + '</div>';
      }
      function contractsView() {
        var L = LAYERS[layerSel];
        return head('Fig. · Contratos e portões de qualidade', 'Camada é contrato, não pasta') +
          '<div class="c12-row" style="gap:6px"><span class="c12-tag">' + ic('inbox') + 'PDV JSON</span><span class="c12-tag">' + ic('inbox') + 'ERP Parquet</span><span class="c12-tag">' + ic('inbox') + 'Fornecedor CSV</span>' + ic('arrowR') + '</div>' +
          layersRow() +
          '<div class="c12-card c12-rise" style="border-top:3px solid ' + LC[layerSel] + '"><dl class="c12-ct">' +
          '<dt>Contrato</dt><dd>' + L.contract + '</dd>' +
          '<dt>Transforma</dt><dd>' + L.transform + '</dd>' +
          '<dt>Portão</dt><dd><strong>' + L.q + '</strong> ' + L.checks + '</dd>' +
          '<dt>Se falhar</dt><dd><span class="c12-act" style="--lc:' + LC[layerSel] + '">' + ic('bell') + L.fail + '</span></dd>' +
          '<dt>Reconstrói</dt><dd>' + L.rebuild + '</dd></dl></div>' +
          '<div class="c12-fb">' + ic('layers') + '<div>Por que três camadas e não um script só? Cada atividade muda em ritmo diferente: as fontes mudam de formato (a Bronze isola), as regras de limpeza evoluem (a Silver é refeita da Bronze), e surgem novas perguntas toda semana (a Gold cria modelos sem refazer a limpeza).</div></div>';
      }
      function goldChart() {
        var bars = [['Ter', 92], ['Qua', 88], ['Qui', 95], ['Sex', 100], ['Sáb', 97], ['Dom', 70], ['Seg', 64]];
        return '<div class="c12-card c12-rise"><div class="c12-row" style="justify-content:space-between"><div class="c12-eyebrow">Painel da diretoria · publicado 07h</div><span class="c12-tag bad">' + ic('alert') + 'queda artificial −17%</span></div>' +
          '<div class="c12-chart">' + bars.map(function (b, i) { return '<div><i class="' + (i === 6 ? 'drop' : '') + '" style="height:' + b[1] + '%"></i><span>' + b[0] + '</span></div>'; }).join('') + '</div>' +
          '<p class="c12-muted" style="margin:8px 0 0;font-size:11.5px">Sem o arquivo da JUN-04, segunda-feira “vendeu” 17% menos. A diretoria corta o pedido de uma loja que não teve queda nenhuma.</p></div>';
      }
      function labView() {
        if (lab.finished) {
          var score = INCIDENTS.filter(function (x, i) { return lab.firstTry[i]; }).length;
          return head('Portões de Qualidade · resultado', score + ' de ' + INCIDENTS.length + ' na primeira tentativa') +
            '<div class="c12-grid3">' + ['bronze', 'silver', 'gold'].map(function (k) {
              return '<div class="c12-card" style="border-top:3px solid ' + LC[k] + '"><b style="color:' + LC[k] + '">' + LAYERS[k].nm + ' · ' + LAYERS[k].q + '</b><ul style="margin:8px 0 0;padding-left:16px;font-size:11.5px;line-height:1.5;color:var(--text-secondary)">' +
                INCIDENTS.filter(function (x) { return x.gate === k; }).map(function (x) { return '<li>' + x.dim + '</li>'; }).join('') + '</ul></div>';
            }).join('') + '</div>' +
            '<div class="c12-fb ok">' + ic('check') + '<div><strong>Cada camada valida exatamente o que o seu contrato promete.</strong> Validar tudo só no fim esconde onde o erro nasceu; validar regra de negócio na Bronze é impossível, porque ela ainda não cruzou entidades.</div></div>' +
            '<div><button type="button" class="c12-btn" data-act="restart">' + ic('reset') + 'Refazer</button></div>';
        }
        var inc = INCIDENTS[lab.i];
        var dots = '<div class="c12-dots">' + INCIDENTS.map(function (x, i) {
          return '<i class="' + (i < lab.i ? (lab.firstTry[i] ? 'done' : 'miss') : i === lab.i ? 'on' : '') + '"></i>';
        }).join('') + '</div>';
        var shields = '<div class="c12-shields">' + ['bronze', 'silver', 'gold'].map(function (k) {
          var cls = 'c12-shield';
          if (lab.pick === k) cls += k === inc.gate ? ' ok' : ' bad';
          if (lab.solved && k === inc.gate) cls += ' ok';
          return '<button type="button" class="' + cls + '" style="--lc:' + LC[k] + '" data-act="gate" data-k="' + k + '"' + (lab.solved ? ' disabled' : '') + '>' + ic('shield') + '<b>Portão ' + LAYERS[k].nm + '</b><small>' + LAYERS[k].q + '</small></button>';
        }).join('') + '</div>';
        var fb = '';
        if (lab.solved) {
          fb = '<div class="c12-fb ok c12-rise">' + ic('check') + '<div><strong>' + LAYERS[inc.gate].nm + ' · ' + inc.dim + '.</strong><div style="margin-top:6px"><span class="c12-act" style="--lc:' + LC[inc.gate] + '">' + ic('bell') + inc.action + '</span></div></div></div>' +
            '<div><button type="button" class="c12-btn primary" data-act="nextinc">' + (lab.i === INCIDENTS.length - 1 ? 'Ver resultado' : 'Próximo incidente') + ic('next') + '</button></div>';
        } else if (lab.pick) {
          fb = '<div class="c12-fb bad c12-rise">' + ic('x') + '<div><strong>Não é o portão ' + LAYERS[lab.pick].nm + '.</strong> ' + ((inc.wrong && inc.wrong[lab.pick]) || 'Pense em qual contrato promete essa garantia.') + '</div></div>' +
            (inc.goldEffect && lab.pick === 'gold' ? goldChart() : '');
        }
        return head('Mini-lab · Portões de Qualidade', 'Qual portão pega este incidente?', dots) +
          '<div class="c12-inc c12-rise"><span class="ico">' + ic(inc.icon, 'lg') + '</span><div><div class="c12-eyebrow">Incidente ' + (lab.i + 1) + ' de ' + INCIDENTS.length + '</div><p>' + inc.t + '</p></div></div>' +
          shields + fb;
      }
      function hybridView() {
        return head('Fig. · Silver Híbrida Auditável (Aula 5 · Olist)', 'O DW nunca tem linha que não esteja no Lake') +
          '<div class="c12-fuse">' +
          '<div class="c12-soft" style="border-top:3px solid var(--c12-bronze)"><b style="font-size:12px">Bronze</b><div class="c12-muted" style="font-size:11px">arquivos originais</div></div>' +
          '<div class="c12-arr">' + ic('arrowR') + '</div>' +
          '<div class="c12-soft" style="border-top:3px solid var(--c12-silver)"><b style="font-size:12px">Silver Lake</b><div class="c12-muted" style="font-size:11px">Parquet particionado + <span class="c12-code">manifest</span> com SHA-256 de cada arquivo</div></div>' +
          '<div class="c12-arr">' + ic('arrowR') + '</div>' +
          '<div class="c12-soft" style="border-top:3px solid var(--c12-silver)"><b style="font-size:12px">DW (ClickHouse)</b><div class="c12-muted" style="font-size:11px">carregado lendo o Silver Lake, nunca direto da Bronze · janela tática de 1 ano via TTL</div></div>' +
          '</div>' +
          '<div class="c12-grid3">' +
          '<div class="c12-prop"><b>' + ic('hash') + 'Auditabilidade total</b><p>O SHA-256 do manifesto prova que nenhum arquivo foi adulterado depois da carga.</p></div>' +
          '<div class="c12-prop"><b>' + ic('reset') + 'DW descartável</b><p>Deu problema? O DW é reconstruído em segundos a partir do Silver Lake.</p></div>' +
          '<div class="c12-prop"><b>' + ic('clock') + 'Tático vs. estratégico</b><p>DW com 1 ano para dashboards concorrentes; anos de histórico barato no Lake para ciência de dados.</p></div>' +
          '</div>' +
          '<div class="c12-card"><div class="c12-eyebrow" style="margin-bottom:8px">Esqueleto da resposta da Q21(a)</div><div class="c12-sk">' +
          '<span class="corner"></span>' + ['bronze', 'silver', 'gold'].map(function (k) { return '<span class="h" style="--lc:' + LC[k] + '">' + LAYERS[k].nm + '</span>'; }).join('') +
          '<span class="r">1 · Contrato</span><span class="c">bruto, imutável, particionado, reprocessável</span><span class="c">grão único, tipos, linhagem, sem CPF, contabilidade</span><span class="c">fato + dimensões, KPIs oficiais</span>' +
          '<span class="r">2 · Transforma</span><span class="c">nenhuma regra; só metadados de ingestão</span><span class="c">formata → tipa → deduplica → enriquece → MERGE</span><span class="c">modelagem dimensional, agregados, KPI</span>' +
          '<span class="r">3 · Valida + falha</span><span class="c">chegou tudo? → alertar custodian, segurar</span><span class="c">obedece? → quarentena com motivo</span><span class="c">faz sentido? → stale + owner</span>' +
          '</div></div>';
      }
      function draw() {
        var html = state === 'gates-lab' ? labView() : state === 'hybrid' ? hybridView() : contractsView();
        container.innerHTML = '<div class="c12">' + html + '</div>';
      }
      T.on('layer', function (b) { layerSel = b.getAttribute('data-k'); draw(); });
      T.on('gate', function (b) {
        if (lab.solved) return;
        var k = b.getAttribute('data-k');
        var inc = INCIDENTS[lab.i];
        if (lab.firstTry[lab.i] === undefined) lab.firstTry[lab.i] = k === inc.gate;
        lab.pick = k;
        if (k === inc.gate) lab.solved = true;
        draw();
      });
      T.on('nextinc', function () {
        if (lab.i >= INCIDENTS.length - 1) { lab.finished = true; draw(); T.done(); return; }
        lab.i += 1; lab.pick = null; lab.solved = false; draw();
      });
      T.on('restart', function () { lab = { i: 0, pick: null, firstTry: {}, solved: false, finished: false }; draw(); });
      draw();
    });
  };

  /* ══════════════════ STAGE 4 · comp-1-2-lakehouse ══════════════════ */
  var MATRIX = [
    ['Tipos de dados', 'Estruturados (tabelas)', 'Estruturados, semi e não estruturados', 'Todos, em <strong>formatos abertos</strong> (Parquet)'],
    ['Esquema', '<strong>Schema-on-write</strong>: valida antes de gravar', '<strong>Schema-on-read</strong>: interpreta ao ler', '<strong>Híbrido</strong>: on-read na Bronze, on-write na Silver/Gold'],
    ['Storage × compute', 'Frequentemente acoplados', 'Separados', 'Separados'],
    ['ACID e versionamento', 'Sim', 'Não (arquivos soltos)', '<strong>Sim</strong>, via Delta Lake / Apache Iceberg'],
    ['Quem lê', 'BI, SQL concorrente', 'Pipelines, cientistas de dados', 'BI, SQL <strong>e</strong> ML no mesmo repositório'],
    ['Risco típico', 'Custo alto, rigidez para fontes novas', 'Virar <strong>Data Swamp</strong>', 'Complexidade do formato de tabela']
  ];
  M8.STAGES['comp-1-2-lakehouse'] = function render(container, ctx) {
    var state = (ctx && ctx.state) || 'matrix';
    if (['matrix', 'swamp'].indexOf(state) < 0) state = 'matrix';
    var mode = 'without';

    return mountStage(container, ctx, function (T) {
      function matrixView() {
        return head('Fig. · Três gerações de armazenamento', 'Cofre, galpão e condomínio inteligente') +
          '<div class="c12-card" style="padding:6px 8px;overflow-x:auto"><table class="c12-mx"><thead><tr><th></th>' +
          '<th><small>1990s · Cofre de banco</small><b>' + ic('building') + ' Data Warehouse</b></th>' +
          '<th><small>2010s · Depósito livre</small><b>' + ic('water') + ' Data Lake</b></th>' +
          '<th class="lh"><small>2020s · Condomínio</small><b>' + ic('layers') + ' Lakehouse</b></th></tr></thead><tbody>' +
          MATRIX.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="lh">' + r[3] + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<div class="c12-fuse">' +
          '<div class="c12-soft"><b style="font-size:11.5px">Do Lake</b><div class="c12-muted" style="font-size:11px">Object Storage barato, formatos abertos, storage e compute separados</div></div>' +
          '<div class="c12-arr" style="font:700 16px/1 var(--font)">+</div>' +
          '<div class="c12-soft"><b style="font-size:11.5px">Do Warehouse</b><div class="c12-muted" style="font-size:11px">ACID, schema enforcement, time travel, SQL/BI</div></div>' +
          '<div class="c12-arr">' + ic('arrowR') + '</div>' +
          '<div class="c12-soft" style="border-color:var(--mat);background:var(--mat-soft)"><b style="font-size:11.5px;color:var(--mat)">Lakehouse (Armbrust et al., 2021)</b><div class="c12-mini" style="margin-top:5px"><span style="border-top:3px solid var(--c12-bronze)">Bronze</span>' + ic('arrowR') + '<span style="border-top:3px solid var(--c12-silver)">Silver</span>' + ic('arrowR') + '<span style="border-top:3px solid var(--c12-gold)">Gold</span></div></div>' +
          '</div>';
      }
      function swampView() {
        var good = [
          'bronze/source=pos/entity=sale_line/ingestion_date=2026-10-17/batch_2300.json',
          'bronze/source=erp/entity=stock_position/ingestion_date=2026-10-17/part-0.parquet',
          'bronze/source=acme/entity=delivery/ingestion_date=2026-10-17/acme_1710.csv',
          'silver/entity=sale_line/sale_date=2026-10-17/part-0.parquet',
          'silver/_manifest/run_id=4812.json · sha256 verificado',
          'gold/mart=compras/kpi=stockout_rate_weekly/part-0.parquet'
        ];
        var bad = [
          'vendas_final.csv',
          'vendas_final_v2_corrigido.csv',
          'vendas_final_v3_AGORA_VAI.csv',
          'export (2).csv',
          'dados_novos_NAO_APAGAR.json',
          'estoque_jundiai_bkp_old_old.parquet',
          'teste_joao/clientes_com_cpf.csv',
          '_tmp/part-00031-incompleto.parquet'
        ];
        var list = mode === 'with' ? good : bad;
        return head('Fig. · Lago sem contrato', mode === 'with' ? 'Um lago governado' : 'Data Swamp: o pântano de dados') +
          '<div>' + seg('mode', [['without', 'Sem contratos'], ['with', 'Com contratos e camadas']], mode) + '</div>' +
          '<div class="c12-files">' + list.map(function (f) { return '<span class="f ' + (mode === 'with' ? 'ok' : 'bad') + '">' + ic(mode === 'with' ? 'file' : 'alert') + f + '</span>'; }).join('') + '</div>' +
          (mode === 'with'
            ? '<div class="c12-grid3"><div class="c12-prop"><b>' + ic('key') + 'Convenção chave=valor</b><p>O caminho é o índice: origem, entidade e data em cada chave.</p></div><div class="c12-prop"><b>' + ic('hash') + 'Catálogo e manifesto</b><p>Contagem e hash por execução: dá para provar o que entrou.</p></div><div class="c12-prop"><b>' + ic('shield') + 'Contratos por camada</b><p>Cada camada diz o que garante; a quarentena tem motivo; CPF fica fora da Silver.</p></div></div>'
            : '<div class="c12-grid3"><div class="c12-prop"><b>' + ic('search') + 'Sem catálogo</b><p>Ninguém sabe qual arquivo é o mais recente nem de onde veio.</p></div><div class="c12-prop"><b>' + ic('copy') + 'Duplicatas sem controle</b><p>v2, v3, “AGORA_VAI”: qual delas a diretoria viu?</p></div><div class="c12-prop"><b>' + ic('alert') + 'Sem ACID</b><p>Uma gravação que falhou no meio deixa arquivo parcial visível para os leitores.</p></div></div>' +
              '<div class="c12-fb bad">' + ic('lock') + '<div>E um CSV com CPF solto numa pasta de teste: problema de LGPD esperando para acontecer.</div></div>');
      }
      function draw() {
        container.innerHTML = '<div class="c12">' + (state === 'swamp' ? swampView() : matrixView()) + '</div>';
      }
      T.on('mode', function (b) { mode = b.getAttribute('data-v'); draw(); });
      draw();
    });
  };

  /* ══════════════════════════ LESSON DATA ══════════════════════════ */
  function t(key, label) { return '<span class="term" data-term="' + key + '">' + label + '</span>'; }

  M8.LESSONS['comp-1-2'] = {
    id: 'comp-1-2',
    axis: 'comp',
    code: '1.2',
    title: 'Do Object Storage ao Lakehouse: ETL vs. ELT e Arquitetura Medalhão',
    subtitle: 'Onde o dado bruto aterrissa, como ele viaja limpo até o Warehouse e por que cada camada do Medalhão é um contrato.',
    examRefs: ['Q3', 'Q4', 'Q21a'],
    professor: 'Prof. Afonso Brandão',
    estimatedMin: 22,

    glossary: {
      'object-storage': { pt: 'Armazenamento de objetos', en: 'Object Storage', def: 'Repositório (Amazon S3, MinIO, RustFS) que guarda arquivos imutáveis como objetos identificados por chaves únicas dentro de buckets, via HTTP, separando armazenamento de computação.' },
      'flat-namespace': { pt: 'Namespace plano', en: 'Flat Namespace', def: 'O caminho de um objeto é uma única string; as barras só simulam pastas por convenção de prefixo.' },
      'hive-partitioning': { pt: 'Particionamento Hive', en: 'Hive Partitioning', def: 'Convenção de gravar segmentos chave=valor na chave do objeto (ingestion_date=2026-10-17), lidos pelos motores como colunas de partição.' },
      'partition-pruning': { pt: 'Poda de partições', en: 'Partition Pruning', def: 'O motor ignora arquivos de partições que não atendem ao filtro, sem baixá-los.' },
      'small-files': { pt: 'Problema dos muitos arquivos pequenos', en: 'Many Small Files Problem', def: 'Milhares de arquivos minúsculos exigem chamadas HTTP demais (LIST, HEAD, GET); resolve-se com compactação, fora da camada bruta.' },
      'json-lines': { pt: 'JSON Lines', en: 'JSON Lines (NDJSON)', def: 'Texto com um objeto JSON por linha. Flexível para eventos, mas verboso: repete o nome das chaves em toda linha.' },
      'parquet': { pt: 'Apache Parquet', en: 'Apache Parquet', def: 'Formato binário colunar aberto com esquema, tipos, compressão por coluna, row groups e estatísticas min/max no footer.' },
      'row-group': { pt: 'Grupo de linhas', en: 'Row Group', def: 'Bloco horizontal de um arquivo Parquet; dentro dele, cada coluna fica guardada junta e comprimida.' },
      'predicate-pushdown': { pt: 'Empurrar o filtro para o arquivo', en: 'Predicate Pushdown', def: 'Usar o min/max do footer do Parquet para pular row groups inteiros que não podem satisfazer o WHERE.' },
      'bom': { pt: 'Marca de ordem de bytes', en: 'Byte Order Mark (BOM)', def: 'Caractere invisível (\\ufeff) no início de arquivos UTF-8; se não for removido (utf-8-sig), cola no nome da primeira coluna e quebra JOINs.' },
      'schema-on-read': { pt: 'Esquema na leitura / na escrita', en: 'Schema-on-Read / Schema-on-Write', def: 'Se a estrutura é interpretada só na consulta (Data Lake) ou validada rigidamente antes de gravar (Data Warehouse).' },
      'data-lake': { pt: 'Lago de dados', en: 'Data Lake', def: 'Repositório barato em Object Storage que guarda dados estruturados, semi e não estruturados no formato original (schema-on-read).' },
      'data-swamp': { pt: 'Pântano de dados', en: 'Data Swamp', def: 'Data Lake degradado pela falta de governança, catálogo, contratos e convenções: ninguém sabe o que é confiável ou atual.' },
      'lakehouse': { pt: 'Data Lakehouse', en: 'Data Lakehouse', def: 'Arquivos abertos em Object Storage (como um Lake) com uma camada de metadados transacionais (Delta Lake, Iceberg) que traz ACID, schema enforcement e versionamento (como um DW).' },
      'table-format': { pt: 'Formato de tabela aberto', en: 'Open Table Format', def: 'Delta Lake ou Apache Iceberg: um log transacional sobre arquivos Parquet que dá ACID, time travel e evolução de esquema.' },
      'acid': { pt: 'Atomicidade, Consistência, Isolamento, Durabilidade', en: 'ACID', def: 'Garantias de transação: tudo ou nada, regras preservadas, leitores isolados de escritas pela metade, resultado durável.' },
      'etl': { pt: 'Extrair, Transformar, Carregar', en: 'ETL (Extract, Transform, Load)', def: 'Os dados são limpos, padronizados e mascarados num motor externo antes de chegar ao Data Warehouse.' },
      'elt': { pt: 'Extrair, Carregar, Transformar', en: 'ELT (Extract, Load, Transform)', def: 'Os dados brutos são carregados primeiro no destino e transformados lá dentro (geralmente em SQL/dbt), exigindo cuidado redobrado com PII.' },
      'pii': { pt: 'Dado pessoal identificável', en: 'PII (Personally Identifiable Information)', def: 'Informação que identifica uma pessoa, como o CPF. Pela LGPD, deve ser removida ou pseudonimizada antes das camadas analíticas.' },
      'lgpd': { pt: 'Lei Geral de Proteção de Dados', en: 'LGPD (Brazil’s General Data Protection Law)', def: 'Lei 13.709/2018: exige base legal, finalidade e necessidade no tratamento de dados pessoais.' },
      'quarantine': { pt: 'Quarentena', en: 'Quarantine', def: 'Tabela que isola registros que violam as regras da Silver, com código de motivo e linhagem, sem PII. Evita o descarte silencioso.' },
      'row-accounting': { pt: 'Contabilidade de linhas', en: 'Accounting of Rows', def: 'Invariante: linhas únicas após deduplicação = linhas na Silver + linhas na quarentena. Nada desaparece sem rastro.' },
      'lineage': { pt: 'Linhagem de dados', en: 'Data Lineage', def: 'Rastro que liga cada dado analítico à sua origem exata (source_file, ingestion_date, run_id, loaded_at).' },
      'grain': { pt: 'Grão (granularidade)', en: 'Grain', def: 'O que uma única linha representa; a chave do grão é a base da deduplicação e do MERGE.' },
      'watermark': { pt: 'Marca d’água', en: 'Watermark', def: 'A maior ingestion_date já processada, guardada no load_log, de onde parte a próxima carga incremental.' },
      'backfill': { pt: 'Reprocessamento histórico', en: 'Backfill', def: 'Reexecução controlada de uma janela de partições do passado (ex.: após corrigir um bug), sem quebrar o watermark atual.' },
      'idempotency': { pt: 'Idempotência', en: 'Idempotency', def: 'Rodar o pipeline uma ou várias vezes com a mesma entrada produz exatamente o mesmo estado final.' },
      'atomicity': { pt: 'Atomicidade', en: 'Atomicity', def: 'Tudo ou nada: via transação ou troca atômica de tabelas, ninguém vê dados pela metade.' },
      'merge-upsert': { pt: 'MERGE / Upsert', en: 'MERGE / Upsert', def: 'Atualiza registros cuja chave já existe e insere os novos: base da carga incremental idempotente.' },
      'medallion': { pt: 'Arquitetura Medalhão', en: 'Medallion Architecture', def: 'Camadas Bronze (bruto preservado), Silver (entidades conformadas) e Gold (modelos dimensionais e KPIs), definidas por contratos e portões de qualidade.' },
      'quality-gate': { pt: 'Portão de qualidade', en: 'Quality Gate', def: 'Conjunto de checagens na saída de cada camada, com uma ação definida em caso de falha.' },
      'data-custodian': { pt: 'Custodiante dos dados', en: 'Data Custodian', def: 'Quem opera a infraestrutura técnica (buckets, cargas, acessos) e é alertado quando a Bronze falha.' },
      'data-owner': { pt: 'Dono dos dados', en: 'Data Owner', def: 'Quem responde pelas decisões de negócio sobre o dado e é notificado quando um indicador da Gold fica suspeito.' },
      'stale': { pt: 'Desatualizado', en: 'Stale', def: 'Marca num dashboard avisando que o indicador não passou no portão da Gold e não deve guiar decisões até ser corrigido.' },
      'manifest': { pt: 'Manifesto e reconciliação', en: 'Manifest & Reconciliation', def: 'Arquivo de controle com contagem e hash SHA-256 por arquivo, que prova que o DW contém exatamente os dados íntegros do Lake.' }
    },

    beats: [
      /* ── Arco 1 · Object Storage e formatos ── */
      {
        id: 'b1',
        eyebrow: 'Arco 1 · Onde o dado bruto aterrissa',
        title: 'O choque de realidade quando os arquivos chegam',
        kind: 'narrative',
        bodyHtml:
          '<p>Na Lição 1.1 você viu por que a rede de farmácias precisa de um ambiente analítico separado dos caixas. Agora é a manhã seguinte no projeto da Aula 4: hora de receber os dados das <strong>três fontes</strong>. E olha o que aterrissa todo santo dia.</p>' +
          '<p>Os <strong>caixas das 6 lojas</strong> mandam ' + t('json-lines', 'JSON Lines') + ', uma venda por linha. Bauru manda data local <code>dd/mm/aaaa</code>; as outras, ISO 8601 com <code>-03:00</code>. Sorocaba manda preço como texto com vírgula (<code>"12,90"</code>). Uma em cada dez linhas vem com <code>" cmp-01 "</code>. 1% das linhas chega em dobro. Jundiaí mandou metade do dia à noite e <strong>reenviou o dia inteiro</strong> de manhã. E há uma coluna <code>customer_cpf</code> no meio.</p>' +
          '<p>O <strong>ERP</strong> manda ' + t('parquet', 'Parquet') + ' com a posição de estoque, mas auditorias corrigem dois dias atrás em arquivos futuros, e Jundiaí às vezes fecha sem contar (<code>NULL</code>). O <strong>fornecedor ACME</strong> manda CSV com <code>;</code>, em Latin-1, vírgula decimal e data <code>dd/mm/aaaa</code>.</p>' +
          '<p>Um banco relacional tradicional rejeitaria metade disso na porta. Por isso as arquiteturas modernas começam num lugar feito para guardar <em>qualquer coisa</em> com segurança e baixo custo: o ' + t('object-storage', 'Object Storage') + '.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-formats', state: 'sources', figLabel: 'FIG. 01 · O QUE ATERRISSA', caption: 'Cada fonte chega com seus defeitos. O primeiro trabalho é guardar tudo intocado.', keyHint: null },
        inlineCheck: null
      },
      {
        id: 'b2',
        eyebrow: 'Arco 1 · Object Storage',
        title: 'Guarda-volumes com etiquetas únicas, e o caminho que vira índice',
        kind: 'analogy',
        bodyHtml:
          '<p>No seu computador, arquivos vivem em pastas: você abre o texto, muda a linha 12 e salva. Num <strong>guarda-volumes gigante de aeroporto</strong> (Amazon S3, MinIO, RustFS), você entrega uma mala fechada e recebe uma etiqueta única, a <strong>chave</strong>, dentro de um galpão chamado <strong>bucket</strong>. Três propriedades físicas moldam todo pipeline:</p>' +
          '<ol><li>' + t('flat-namespace', 'Namespace plano') + ': a chave parece uma árvore de pastas, mas é <em>uma única string</em>.</li>' +
          '<li><strong>Objetos imutáveis com leitura parcial:</strong> para alterar, grava-se um objeto novo; em troca, o <code>GET</code> pode pedir só uma faixa de bytes (<em>Range</em>).</li>' +
          '<li><strong>Cada requisição custa dinheiro e latência:</strong> daí o ' + t('small-files', 'problema dos muitos arquivos pequenos') + ', resolvido com compactação.</li></ol>' +
          '<p>Com a convenção <code>chave=valor</code> do ' + t('hive-partitioning', 'particionamento Hive') + ', o caminho vira o <strong>índice do lago</strong> e carrega a ' + t('lineage', 'linhagem') + '. Um filtro por <code>ingestion_date</code> deixa o motor pular os outros dias: ' + t('partition-pruning', 'poda de partições') + '. Atenção ao achado da Aula 4: em JSON Lines com <code>WHERE</code>, o DuckDB ainda abriu todos os 16 arquivos. Por isso a extração incremental calcula primeiro a <strong>lista explícita</strong> das chaves novas.</p>',
        deepDiveHtml: '<p><strong>Por que o Object Storage virou a fundação dos Data Lakes?</strong> Porque separa armazenamento de computação: um laptop com DuckDB, um cluster Spark e um Redshift leem os mesmos arquivos no bucket, sem duplicá-los, pagando muito menos por gigabyte do que em discos de banco tradicionais.</p>',
        stage: { id: 'comp-1-2-formats', state: 'key', figLabel: 'FIG. 02 · ANATOMIA DE UMA CHAVE', caption: 'Clique em cada pedaço da chave. Embaixo, o custo real de ler um único dia de 15.', keyHint: 'Clique nos segmentos' },
        inlineCheck: null
      },
      {
        id: 'b3',
        eyebrow: 'Arco 1 · Mini-lab',
        title: 'Raio-X do leitor: CSV vs. JSON Lines vs. Parquet',
        kind: 'interactive',
        bodyHtml:
          '<p>Os mesmos <strong>1.046.514 registros de vendas</strong>, em três formatos, medidos na Aula 4. O CSV ocupa <strong>90 MiB</strong>, mas é texto sem tipos, sem encoding declarado e sem rodapé: qualquer consulta baixa o arquivo inteiro. O JSON Lines incha para <strong>200 MiB</strong>, porque repete o nome de cada chave em toda linha.</p>' +
          '<p>O Parquet ocupa <strong>25 MiB</strong>. É binário e colunar, dividido em ' + t('row-group', 'row groups') + ', com um <strong>footer</strong> no fim que guarda esquema, tipos, contagens e o mínimo e o máximo de cada coluna por bloco. Para <code>COUNT(*)</code>, lê só o footer via <em>Range</em>: <strong>0,03 MiB, 1 GET, 0,006 s</strong>, 37× mais rápido e cerca de 4.000× menos dados que o CSV. Para somar a quantidade da loja CMP-01, usa o min/max para pular blocos (' + t('predicate-pushdown', 'predicate pushdown') + ') e baixa só 2 colunas: <strong>0,12 MiB, 7 GETs</strong>.</p>' +
          '<p>Troque formato e consulta no palco e veja o que é baixado.</p>',
        deepDiveHtml: '<p><strong>Resumo para a prova:</strong> CSV é universal e legível, mas pesado e frágil (encoding, vírgula, datas), sem pushdown. JSON Lines é flexível para eventos e dados aninhados, mas verboso e lento para varrer. Parquet é o campeão analítico (lê só as colunas usadas, comprime, faz pushdown e pula row groups), mas é ruim para editar uma linha isolada.</p>',
        stage: { id: 'comp-1-2-formats', state: 'xray', figLabel: 'LAB 01 · RAIO-X DO LEITOR', caption: 'Escolha formato e consulta. Verde = lido; listrado = pulado pelo min/max do footer.', keyHint: 'Troque formato e consulta' },
        inlineCheck: null
      },
      {
        id: 'b4',
        eyebrow: 'Arco 1 · Armadilha de Prova #1',
        title: 'Os erros silenciosos da extração',
        kind: 'trap',
        bodyHtml:
          '<p>Nas Aulas 4 e 5, o Prof. Afonso mostra erros que <strong>nem dão mensagem de erro</strong>: só corrompem os dados em silêncio.</p>' +
          '<ol><li><strong>Deixar o leitor inferir tipos.</strong> Ele olha as primeiras linhas, decide que <code>unit_price</code> é decimal e quebra quando chega o <code>"12,90"</code> de Sorocaba. Pior: na Olist, lê o CEP <code>"02728"</code> como <code>2728</code> e arranca o zero à esquerda de 25 mil CEPs; e lê <code>05/11/2026</code> como 11 de maio, sem aviso.</li>' +
          '<li><strong>Ignorar encoding e ' + t('bom', 'BOM') + '.</strong> O CSV Latin-1 da ACME lido como UTF-8 vira <code>DistribuiÃ§Ã£o</code>. E sem <code>utf-8-sig</code>, um caractere invisível cola no nome da primeira coluna e o JOIN de tradução falha para todos os produtos.</li></ol>' +
          '<p><strong>Regra de ouro:</strong> na extração de CSV e JSON, leia tudo como texto e converta na transformação com funções seguras (<code>try_cast</code>, <code>try_strptime</code>).</p>' +
          '<p>E a pergunta que pega muita gente: <em>se o Parquet é tão superior, por que a Bronze não converte tudo na chegada?</em> Porque converter já é transformar. Uma regra errada na porta destrói a evidência original e impede reprocessar.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-formats', state: 'traps', figLabel: 'FIG. 03 · ERROS QUE NÃO DÃO ERRO', caption: 'Alterne entre o leitor ingênuo e o leitor seguro e compare o que cada um produz.', keyHint: 'Alterne o leitor' },
        inlineCheck: null
      },

      /* ── Arco 2 · Lake, Warehouse, Lakehouse ── */
      {
        id: 'b5',
        eyebrow: 'Arco 2 · Lake, Warehouse e Lakehouse',
        title: 'O cofre, o depósito livre e o condomínio logístico inteligente',
        kind: 'analogy',
        bodyHtml:
          '<p>O <strong>Data Warehouse é o cofre de banco</strong>: só aceita caixas padronizadas e conferidas <em>antes</em> de entrar, o que se chama schema-on-write. Tudo lá dentro é impecável, auditado e rápido. Mas é caro por metro quadrado e rígido quando chega um formato novo.</p>' +
          '<p>O ' + t('data-lake', 'Data Lake') + ' é o <strong>depósito livre</strong>: aceita qualquer coisa (tabelas, JSON, imagens, logs) em Object Storage barato, e você decide como interpretar na hora de ler (' + t('schema-on-read', 'schema-on-read') + '). O risco mortal: sem catálogo, convenção e governança, ele vira um ' + t('data-swamp', 'Data Swamp') + '. E um lago puro de arquivos não tem transações ' + t('acid', 'ACID') + ': uma gravação que falha pela metade deixa arquivos parciais visíveis.</p>' +
          '<p>O ' + t('lakehouse', 'Data Lakehouse') + ' (Armbrust e colegas, 2021) é o <strong>condomínio logístico inteligente</strong>. Os dados continuam em arquivos abertos sobre Object Storage barato, mas ganham por cima uma camada de metadados transacionais, um ' + t('table-format', 'formato de tabela aberto') + ' como Delta Lake ou Iceberg, que traz ACID, imposição de esquema, time travel e governança dignos de um DW. Dentro dele, as faixas Bronze, Silver e Gold.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-lakehouse', state: 'matrix', figLabel: 'FIG. 04 · TRÊS GERAÇÕES', caption: 'O Lakehouse herda o custo e a abertura do Lake e as garantias do Warehouse.', keyHint: null },
        inlineCheck: null
      },
      {
        id: 'b6',
        eyebrow: 'Arco 2 · Checagem rápida',
        title: 'Diagnóstico de arquitetura: lago, lakehouse ou pântano?',
        kind: 'check',
        bodyHtml:
          '<p>Três cenários, três diagnósticos. Vídeos de inspeção, JSONs de sensores e CSVs brutos guardados com o menor custo possível, para cientistas decidirem a estrutura na hora do experimento? <strong>Data Lake</strong> (schema-on-read, variedade, custo baixo).</p>' +
          '<p>Um lago que recebeu arquivos de 12 sistemas durante um ano, sem convenção de nomes, sem catálogo e sem controle de duplicatas, e hoje ninguém sabe qual arquivo é o mais recente? <strong>Data Swamp</strong>: o modo clássico de falha de um lago sem contratos. Compare os dois lagos no palco.</p>' +
          '<p>Falta o terceiro cenário. Responda na checagem abaixo.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-lakehouse', state: 'swamp', figLabel: 'FIG. 05 · DATA SWAMP', caption: 'Alterne entre o lago sem contratos e o lago governado.', keyHint: 'Alterne o modo' },
        inlineCheck: {
          type: 'mc',
          prompt: 'A empresa quer um único repositório aberto em Object Storage que atenda modelos de ML sobre dados brutos e também dashboards de BI que exigem transações ACID, esquema validado e histórico versionado, sem manter duas cópias desconectadas. Qual arquitetura?',
          options: ['Data Warehouse clássico', 'Data Lake puro', 'Data Lakehouse', 'Data Swamp'],
          correctIndex: 2,
          feedbackCorrect: 'Isso: arquivos abertos no Object Storage mais metadados transacionais (Delta Lake, Iceberg) atendem BI e ML no mesmo repositório.',
          feedbackWrong: 'Releia as exigências: Object Storage aberto (não é o DW clássico) com ACID e versionamento (o Lake puro não tem). Isso é o Lakehouse.'
        }
      },

      /* ── Arco 3 · ETL vs. ELT ── */
      {
        id: 'b7',
        eyebrow: 'Arco 3 · ETL vs. ELT',
        title: 'Cozinha de pré-preparo vs. cozinha central',
        kind: 'diagram',
        bodyHtml:
          '<p>Todo pipeline faz três verbos: extrair, transformar e carregar. A diferença entre ' + t('etl', 'ETL') + ' e ' + t('elt', 'ELT') + ' é a ordem dos dois últimos, e essa troca muda quem paga o processamento, o que fica guardado no DW e como você se protege da ' + t('lgpd', 'LGPD') + '.</p>' +
          '<p>Pense num restaurante com clientes alérgicos a amendoim, o nosso ' + t('pii', 'dado pessoal') + ' (CPF). No <strong>ETL</strong>, os ingredientes passam por uma <strong>cozinha externa de pré-preparo</strong> (Python, Spark, DuckDB), onde todo traço de amendoim é removido; só o alimento seguro entra no salão. No <strong>ELT</strong>, o caminhão descarrega tudo cru <strong>dentro da cozinha central</strong> (BigQuery, Snowflake, Redshift), e a limpeza acontece lá, em SQL, muitas vezes com dbt.</p>' +
          '<p>Os números da Aula 4, com 1.120.749 vendas: o ETL levou cerca de <strong>6 s</strong> e entregou 1.096.943 linhas conformadas com zero CPF. O ELT “aterrissou” em <strong>2,9 s</strong>, só porque não fez nada: o CPF entrou no DW no segundo 1. Arraste a linha do tempo no palco.</p>' +
          '<p>E o pulo do gato: <strong>o Medalhão é ELT para o Lake e ETL para o DW</strong>. Carrega o bruto na Bronze e transforma depois (ELT, visto do Lake); um motor transforma a Bronze antes de gravar a Silver limpa e sem CPF no DW (ETL, visto do DW).</p>',
        deepDiveHtml: '<p><strong>Quando cada um brilha:</strong> ETL quando o DW é caro por byte, quando PII precisa sair <em>antes</em> de pousar no DW ou quando a lógica exige código que SQL não expressa bem (risco: operar uma segunda plataforma). ELT quando o DW em nuvem é elástico e barato, o time domina SQL e o bruto fica sob a mesma governança; corrigir uma regra é reexecutar o SQL sobre as tabelas brutas (risco: CPF no DW desde o primeiro segundo e tabelas brutas que ninguém limpa).</p>',
        stage: { id: 'comp-1-2-etl-elt', state: 'compare', figLabel: 'FIG. 06 · ETL VS. ELT', caption: 'Arraste a linha do tempo e acompanhe onde o CPF está em cada caminho.', keyHint: 'Mude o segundo' },
        inlineCheck: null
      },
      {
        id: 'b8',
        eyebrow: 'Arco 3 · Transformação',
        title: 'As 4 técnicas, a quarentena e a contabilidade de linhas',
        kind: 'diagram',
        bodyHtml:
          '<p>Entre a Bronze e a Silver existe uma linha de montagem com quatro estágios, sempre nesta ordem: <strong>formatação</strong>, <strong>conversão de tipos</strong>, <strong>limpeza</strong> (deduplicação pela chave do ' + t('grain', 'grão') + ' e nulos tratados pelo significado) e <strong>enriquecimento</strong>, que inclui linhagem e a remoção do CPF. No fim, uma bifurcação: o que passa vai para a Silver; o que viola uma regra vai para a ' + t('quarantine', 'quarentena') + ', com motivo e linhagem.</p>' +
          '<p>A regra mais impiedosa da Aula 4 é a ' + t('row-accounting', 'contabilidade de linhas') + ': <strong>únicas = Silver + Quarentena</strong>. Entraram 21.000 vendas únicas e 20.891 chegaram à Silver? Então você precisa provar onde estão as outras 109 (68 órfãs e 41 com quantidade inválida). Nenhuma linha pode evaporar num INNER JOIN mal feito ou num WHERE silencioso, mesmo que o gráfico pareça bonito.</p>' +
          '<p>E a ordem importa: <strong>formate antes do JOIN</strong> (senão 2.070 vendas válidas viram “loja desconhecida”), <strong>deduplique antes de validar</strong> e <strong>remova o CPF antes de bifurcar</strong>, senão ele entra no DW pela porta dos fundos da quarentena.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-etl-elt', state: 'assembly', figLabel: 'FIG. 07 · LINHA DE MONTAGEM', caption: 'Clique em cada estágio. A equação no topo nunca pode deixar de fechar.', keyHint: 'Clique nos estágios' },
        inlineCheck: null
      },
      {
        id: 'b9',
        eyebrow: 'Arco 3 · Cargas',
        title: 'Full, Append, MERGE e watermark: como carregar sem duplicar',
        kind: 'narrative',
        bodyHtml:
          '<p>Transformado o dado, como carregá-lo sem multiplicar custo nem linhas? Quatro estratégias, cada uma com seu perigo. A <strong>carga completa</strong> recria tudo da Bronze: simples, mas o custo cresce com o histórico. O <strong>Append</strong> só insere: se a JUN-04 reenviar o dia, as 241 linhas ficam duplicadas. O <strong>MERGE incremental</strong> (' + t('merge-upsert', 'upsert') + ') lê só o que chegou depois do ' + t('watermark', 'watermark') + ', atualiza o que já existe e insere o novo. A <strong>sobrescrita de partição</strong> troca o dia inteiro, mas perde a auditoria que corrige D-2.</p>' +
          '<p>No benchmark (73.500 vendas por dia), a carga completa de 14 dias levou <strong>5,36 s</strong> e a incremental de 1 dia, <strong>0,67 s</strong>. Mas arquivo atrasado gravado atrás do watermark some do incremental simples: grave na partição da data de chegada, use uma janela de lookback ou compare a lista do bucket com o <code>load_log</code>. Bug de 10 dias atrás pede um ' + t('backfill', 'backfill') + ' controlado.</p>' +
          '<p>Três propriedades tornam qualquer carga segura: ' + t('idempotency', 'idempotência') + ' (rodar 1 ou 5 vezes dá o mesmo estado), ' + t('atomicity', 'atomicidade') + ' (tudo ou nada) e rastreabilidade (<code>load_log</code> por execução e <code>source_file</code> em cada linha).</p>',
        deepDiveHtml: '<p><strong>Dica da Aula 4:</strong> bancos colunares como ClickHouse e Redshift não impõem chave primária única, para não perder desempenho. No DuckDB, manter a PK indexada fez a tabela crescer de 23 MiB para 142 MiB, e <code>DELETE + MERGE</code> ficou 10× mais lento (32,4 s) do que <code>DROP + rebuild</code> (3,4 s). A unicidade do grão é garantida pelo pipeline e verificada por consultas de integridade depois de cada carga.</p>',
        stage: { id: 'comp-1-2-etl-elt', state: 'loads', figLabel: 'FIG. 08 · ESTRATÉGIAS DE CARGA', caption: 'Escolha a estratégia e veja o que acontece com o reenvio da JUN-04 e a correção de D-2.', keyHint: 'Clique nas estratégias' },
        inlineCheck: null
      },
      {
        id: 'b10',
        eyebrow: 'Arco 3 · Mini-lab',
        title: 'Simulador de Pipeline: contabilidade, LGPD e idempotência',
        kind: 'interactive',
        bodyHtml:
          '<p>Dez linhas saem da Bronze: uma duplicada no mesmo arquivo, um reenvio corrigido da JUN-04, uma com <code>" cmp-01 "</code> e <code>"12,90"</code>, um produto 999 órfão, uma com quantidade zero e cinco normais. Todas trazem CPF. Os interruptores começam na configuração ingênua. Rode, veja o que quebra e conserte até os três selos ficarem verdes depois de <strong>Rodar 2×</strong>.</p>' +
          '<p>Enquanto isso, as cinco ciladas da <strong>Armadilha de Prova #2</strong>:</p>' +
          '<ol><li><strong>Deduplicar pela linha inteira</strong> (<code>SELECT DISTINCT *</code>): o reenvio corrigido não é idêntico byte a byte e sobrevive. Deduplique pela chave do grão, com desempate.</li>' +
          '<li><strong>Imputar zero em nulo sem saber o significado:</strong> 130 falsas rupturas no KPI.</li>' +
          '<li><strong>Gravar o registro bruto na quarentena:</strong> o CPF entra no DW.</li>' +
          '<li><strong>Confiar em Append ou em DELETE + MERGE cego:</strong> o primeiro duplica, o segundo custou 10× mais tempo.</li>' +
          '<li><strong>Validar tudo só no final:</strong> esconde onde o erro nasceu. Validação mora em cada fronteira, que é o que o Medalhão formaliza.</li></ol>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-etl-elt', state: 'pipeline-lab', figLabel: 'LAB 02 · SIMULADOR DE PIPELINE', caption: 'Configure os 3 interruptores, rode 1× e depois 2×.', keyHint: 'Interruptores + Rodar 2×' },
        inlineCheck: null
      },

      /* ── Arco 4 · Medalhão ── */
      {
        id: 'b11',
        eyebrow: 'Arco 4 · Arquitetura Medalhão',
        title: 'Do grão colhido à xícara: camadas são contratos, não pastas',
        kind: 'diagram',
        bodyHtml:
          '<p>Pense num café especial. No <strong>armazém da colheita</strong> (Bronze), os sacos chegam com casca e a etiqueta de fazenda, lote e dia; ninguém torra nem descarta nada, para poder auditar depois. No <strong>beneficiamento</strong> (Silver), os grãos são lavados e separados, e os defeituosos vão para um saco à parte, contado, para avisar a fazenda. No <strong>balcão</strong> (Gold), o barista prepara a receita certa para cada pedido.</p>' +
          '<p>A frase mais importante das Aulas 3 e 4: <strong>uma camada da ' + t('medallion', 'Arquitetura Medalhão') + ' não é definida pela pasta, e sim pelo contrato que entrega à camada seguinte</strong>. Três caixas sem dizer o que garantem, transformam e validam são só três pastas.</p>' +
          '<p>Cada saída tem um ' + t('quality-gate', 'portão de qualidade') + ' com uma pergunta e uma ação. A Bronze pergunta <em>“chegou tudo?”</em> e, se falhar, alerta o ' + t('data-custodian', 'data custodian') + ' e segura as cargas. A Silver pergunta <em>“obedece ao modelo?”</em> e quarentena com motivo. A Gold pergunta <em>“o indicador faz sentido?”</em> e marca o dashboard como ' + t('stale', 'stale') + ', notificando o ' + t('data-owner', 'data owner') + '. Clique em cada camada no palco: esta tabela é a base da Q4 e da Q21(a).</p>',
        deepDiveHtml: '<p><strong>Dimensões de qualidade por camada (ISO/IEC 25012):</strong> Bronze = completude, pontualidade e conformidade de formato. Silver = unicidade, validade, integridade referencial e consistência. Gold = acurácia, reconciliação e atualidade (freshness).</p>',
        stage: { id: 'comp-1-2-medallion', state: 'contracts', figLabel: 'FIG. 09 · CONTRATOS DO MEDALHÃO', caption: 'Clique em Bronze, Silver e Gold para ver contrato, transformação, portão e ação na falha.', keyHint: 'Clique nas camadas' },
        inlineCheck: null
      },
      {
        id: 'b12',
        eyebrow: 'Arco 4 · Mini-lab',
        title: 'Portões de Qualidade: cada incidente no seu portão',
        kind: 'interactive',
        bodyHtml:
          '<p>Seis incidentes reais da rede de farmácias e da Olist. Para cada um, escolha o portão que deveria pegá-lo e veja a ação exata. Tente mandar o arquivo atrasado para a Gold e veja o painel da diretoria que sai às 07h.</p>' +
          '<p>Guarde os quatro erros fatais da <strong>Armadilha de Prova #3</strong>:</p>' +
          '<ol><li><strong>Tratar Bronze, Silver e Gold como pastas</strong>, sem declarar contrato.</li>' +
          '<li><strong>Concentrar todas as validações na Gold:</strong> o rombo aparece depois do indicador publicado. E regra de negócio na Bronze também falha, porque ela ainda não cruzou entidades. Cada camada valida o que o seu contrato promete.</li>' +
          '<li><strong>Limpar ou sobrescrever a Bronze no local:</strong> perde-se a capacidade de reconstruir a Silver quando um bug aparecer semanas depois. A Bronze é somente leitura.</li>' +
          '<li><strong>Esquecer de monitorar a quarentena:</strong> sem medir o volume, ela vira o tapete onde a sujeira some. A taxa de quarentena é ela própria um indicador.</li></ol>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-medallion', state: 'gates-lab', figLabel: 'LAB 03 · PORTÕES DE QUALIDADE', caption: 'Leia o incidente e clique no portão que deveria pegá-lo.', keyHint: 'Clique nos portões' },
        inlineCheck: null
      },
      {
        id: 'b13',
        eyebrow: 'Arco 4 · Rumo à Q21(a)',
        title: 'A Silver híbrida auditável e o esqueleto da dissertativa',
        kind: 'narrative',
        bodyHtml:
          '<p>Na Aula 5, com a Olist, o Prof. Afonso mostra um padrão de produção elegante: a Silver grava <strong>primeiro no Data Lake</strong> (Parquet particionado mais um ' + t('manifest', 'manifesto') + ' com o hash SHA-256 de cada arquivo) e <strong>só depois carrega o DW</strong> (ClickHouse) lendo esses arquivos, nunca direto da Bronze. Três ganhos: auditabilidade total (o DW não tem linha que não esteja no Lake), DW descartável (reconstruído em segundos) e separação entre o tático (1 ano no DW, via TTL) e o estratégico (anos de histórico barato no Lake).</p>' +
          '<p>Agora o mais importante: a <strong>Q21</strong> vale <strong>1,5 ponto</strong>, mais de quatro vezes uma objetiva. O comando (a) pede, para <em>cada camada</em>, três coisas: (1) o contrato, (2) as transformações e (3) as validações e a ação na falha. O palco mostra o esqueleto 3 × 3 que a resposta precisa preencher.</p>' +
          '<p>No Quiz de Fechamento há uma oficina dissertativa com a rubrica do corretor. Dica de ouro: cite o <strong>caso do enunciado</strong> em cada camada (as fontes, os campos defeituosos e o KPI citado). Resposta genérica perde pontos na rubrica de aplicação.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-2-medallion', state: 'hybrid', figLabel: 'FIG. 10 · SILVER HÍBRIDA + ESQUELETO Q21(a)', caption: 'O DW nasce do Silver Lake; a resposta da Q21(a) nasce desta grade 3 × 3.', keyHint: null },
        inlineCheck: null
      }
    ],

    quiz: {
      title: 'Quiz de Fechamento · Lição 1.2',
      subtitle: 'Q3, Q4 e a oficina da Q21(a): interpretação de fluxo, contratos do Medalhão e governança.',
      questions: [
        {
          id: 'q1',
          type: 'mc',
          badge: 'Enade · Q3 · Interpretação de Fluxo',
          promptHtml:
            '<p>Considere o fluxo simplificado do pipeline de uma rede varejista:</p>' +
            '<ol>' +
            '<li><strong>Fontes:</strong> PDV em JSON (com CPF), ERP em Parquet, fornecedor em CSV Latin-1.</li>' +
            '<li><strong>Ingestão bruta</strong> num bucket de Object Storage particionado por <code>ingestion_date</code>.</li>' +
            '<li><strong>Extração</strong> com leitores de inferência automática de tipos e filtro <code>ingestion_date &gt; watermark</code>.</li>' +
            '<li><strong>Motor de transformação:</strong> (3) LEFT JOIN com a tabela de lojas usando o <code>store_code</code> bruto; (4) padronização <code>upper(trim(store_code))</code> e conversão da vírgula decimal; (5) descarte silencioso de linhas com quantidade ≤ 0 ou produto inexistente; (6) remoção da coluna CPF e carga via INSERT (Append) no Data Warehouse.</li>' +
            '</ol>' +
            '<p>Assinale a alternativa que identifica corretamente os problemas arquiteturais e a correção adequada.</p>',
          options: [
            { key: 'A', label: 'O fluxo está correto nas etapas de extração, JOIN e padronização, pois inferir tipos na extração e fazer o JOIN antes de padronizar economizam processamento.', feedback: 'Inverte tudo: a inferência quebra em “12,90” e corrompe CEPs; o JOIN antes do trim rejeita vendas válidas.' },
            { key: 'B', label: 'Na etapa (6), INSERT (Append) garante idempotência automática caso o pipeline seja reexecutado após uma falha de rede.', feedback: 'Append é o exemplo clássico de operação não idempotente: rodar 2× duplica tudo.' },
            { key: 'C', label: 'Há falhas críticas: (i) inferir tipos quebra com vírgula decimal e Latin-1 (ler como texto e usar try_cast); (ii) a padronização precisa vir antes do JOIN; (iii) descartar linhas em silêncio viola a contabilidade de linhas (inválidas vão para quarentena com motivo); (iv) Append sem controle de chave viola a idempotência (usar MERGE/upsert pela chave do grão).', feedback: 'Identifica os quatro defeitos e a correção de cada um.' },
            { key: 'D', label: 'Deve-se adotar ELT puro, carregando todos os arquivos brutos, incluindo o CPF, direto nas tabelas finais do DW, e eliminar o Object Storage.', feedback: 'CPF nas tabelas finais viola a LGPD, e eliminar o Object Storage destrói a camada bruta reprocessável.' },
            { key: 'E', label: 'A única falha é manter os arquivos originais no Object Storage, pois a camada inicial deveria converter e sobrescrever tudo no local para economizar espaço.', feedback: 'Sobrescrever a camada bruta impede reprocessar quando uma regra de parsing mudar.' }
          ],
          correctKey: 'C',
          explanationHtml: '<p><strong>Alternativa C.</strong> Leitura como texto + conversão segura; formatar antes do JOIN; inválidas para a quarentena com motivo (únicas = Silver + Quarentena); MERGE pela chave do grão para garantir idempotência. A Bronze no Object Storage fica preservada para reprocessar.</p>'
        },
        {
          id: 'q2',
          type: 'enade-multi',
          badge: 'Enade · Q4 · Resposta Múltipla',
          promptHtml:
            '<p>Uma empresa de e-commerce implementou um <strong>Data Lakehouse</strong> organizado segundo a <strong>Arquitetura Medalhão</strong> para alimentar análises exploratórias e painéis gerenciais de desempenho regional. Sobre os contratos de cada camada e a gestão de qualidade, avalie as afirmações.</p>' +
            '<p><strong>I.</strong> A camada Bronze deve preservar os dados exatamente como chegaram, com metadados de origem e ingestão, funcionando como fonte imutável para reprocessamento; suas validações concentram-se em completude das entregas, pontualidade e conformidade básica de formato, sem aplicar regras de negócio que destruam a evidência original.</p>' +
            '<p><strong>II.</strong> A camada Silver garante entidades conformadas com grão único declarado, tipos forçados, padronização de códigos e fusos e remoção ou pseudonimização de dados pessoais sensíveis; registros que violam invariantes ou integridade referencial vão para uma quarentena com código de motivo e linhagem, preservando a contabilidade de linhas e sem vazar dados sensíveis.</p>' +
            '<p><strong>III.</strong> Como a Gold entrega os indicadores finais, recomenda-se concentrar nela todas as checagens de completude, duplicidade e tipos, simplificando as camadas anteriores e evitando alertas precoces no pipeline.</p>' +
            '<p>É correto o que se afirma em:</p>',
          options: [
            { key: 'A', label: 'I, apenas.', feedback: 'A II também está correta: descreve exatamente o contrato da Silver.' },
            { key: 'B', label: 'III, apenas.', feedback: 'A III é justamente a armadilha: concentrar tudo na Gold atrasa a detecção.' },
            { key: 'C', label: 'I e II, apenas.', feedback: 'I descreve a Bronze; II, a Silver; III é a armadilha da Aula 3.' },
            { key: 'D', label: 'II e III, apenas.', feedback: 'A III está errada e a I está correta.' },
            { key: 'E', label: 'I, II e III.', feedback: 'A III contradiz o princípio de que cada camada valida o que o seu contrato promete.' }
          ],
          correctKey: 'C',
          explanationHtml: '<p><strong>Alternativa C (I e II).</strong> I descreve o contrato e o portão da Bronze (“chegou tudo?”). II descreve o contrato da Silver (grão, tipagem, LGPD, quarentena rastreável sem PII, contabilidade). III é a armadilha clássica: concentrar tudo na Gold descobre arquivo faltante depois do indicador publicado. Na Gold ficam acurácia, reconciliação com a Silver, limites do KPI e freshness.</p>'
        },
        {
          id: 'q3',
          type: 'tf',
          badge: 'V ou F · Pegadinha',
          statementHtml: '<p>Como a tabela de quarentena fica fora da Silver oficial, é aceitável gravar nela a linha bruta do staging, <strong>incluindo a coluna customer_cpf</strong>; e uma carga em modo Append é idempotente desde que a entrada reprocessada seja a mesma.</p>',
          falseHighlight: 'incluindo a coluna customer_cpf',
          correctBool: false,
          explanationHtml: '<p><strong>Falso, nas duas metades.</strong> A quarentena também mora no DW: gravar a linha bruta com CPF viola a mesma política de LGPD que a Silver prometeu cumprir. O CPF sai <em>antes</em> da bifurcação. E Append nunca é idempotente: reprocessar a mesma entrada duplica as linhas. Idempotência vem de MERGE pela chave do grão ou de sobrescrita determinística.</p>'
        },
        {
          id: 'q4',
          type: 'assertion-reason',
          badge: 'Enade · Asserção-Razão',
          promptHtml: '<p>Uma rede varejista avalia migrar seu pipeline de ETL para ELT num Data Warehouse em nuvem. A equipe de governança levanta uma preocupação sobre dados pessoais. Avalie as asserções e a relação proposta entre elas.</p>',
          assertion1: 'Em um pipeline ELT, dados pessoais sensíveis, como o CPF do cliente, podem pousar no Data Warehouse antes de qualquer transformação, exigindo controle rígido de acesso ao esquema bruto dentro do próprio DW.',
          assertion2: 'No ELT, os dados brutos são carregados primeiro no destino, e a limpeza, a padronização e o mascaramento acontecem depois, dentro do próprio Data Warehouse, geralmente em SQL.',
          a1True: true,
          a2True: true,
          justifies: true,
          explanationHtml: '<p><strong>As duas são verdadeiras, e a II justifica a I.</strong> É exatamente porque o ELT carrega antes de transformar que o CPF entra no DW no primeiro segundo (no experimento da Aula 4, 1.120.749 linhas com CPF em 2,9 s). No ETL, um motor externo remove o CPF antes da carga. O Medalhão combina os dois: ELT para o Lake (Bronze bruta) e ETL para o DW (Silver sem CPF).</p>'
        },
        {
          id: 'q5',
          type: 'essay-rubric',
          badge: 'Oficina Dissertativa · Q21(a) · 1,5 pt',
          promptHtml:
            '<p><strong>Comando modelo da Q21(a).</strong> Um marketplace recebe diariamente arquivos de pedidos em JSON com o CPF do cliente, posição de estoque em Parquet e entregas de fornecedores em CSV com erros de formatação, duplicatas e registros inválidos. A diretoria acompanha a taxa semanal de ruptura de estoque.</p>' +
            '<p>Descreva o fluxo de dados na <strong>Arquitetura Medalhão (Bronze, Silver e Gold)</strong>, especificando para <strong>cada camada</strong>: (1) o contrato/garantia, (2) as principais transformações aplicadas e (3) as validações de qualidade e a ação esperada em caso de falha.</p>',
          placeholder: 'Bronze — contrato: … · transformações: … · validações e ação: …\nSilver — contrato: … · transformações (na ordem): … · validações e ação: …\nGold — contrato: … · transformações: … · validações e ação: …',
          criteria: [
            { id: 'c1', label: 'Bronze · contrato', detail: 'Preserva os arquivos exatamente como chegaram (JSON, Parquet, CSV), somente leitura, particionados por origem, entidade e data de ingestão, com metadados (source_file, ingestion_date, batch_id). Permite reprocessar sem reextrair das fontes. Nenhuma regra de negócio.' },
            { id: 'c2', label: 'Bronze · validação e ação', detail: '“Chegou tudo?”: completude dos arquivos esperados, pontualidade, conformidade estrutural (legível, encoding, cabeçalhos) e volume compatível. Falha: alertar o data custodian e segurar as cargas dependentes.' },
            { id: 'c3', label: 'Silver · contrato', detail: 'Grão único declarado, tipos explícitos, formatos padronizados, linhagem (source_file, ingestion_date, run_id, loaded_at), LGPD (sem CPF) e contabilidade de linhas (únicas = Silver + Quarentena).' },
            { id: 'c4', label: 'Silver · transformações na ordem segura', detail: 'Leitura como texto; formatação antes de qualquer JOIN (caixa, espaços, vírgula decimal, fuso, encoding/BOM, padding); conversão segura (try_cast/try_strptime); dedup pela chave do grão (entrega mais recente vence); nulos preservados pelo significado; enriquecimento e remoção do CPF antes de gravar na Silver e na quarentena; carga MERGE idempotente e atômica.' },
            { id: 'c5', label: 'Silver · validação e ação', detail: '“Obedece ao modelo?”: unicidade (HAVING COUNT(*) > 1 = 0), invariantes (quantity > 0, on_hand ≥ 0), integridade referencial, ausência de PII. Falha: linhas inválidas para a quarentena com código de motivo e linhagem, sem CPF, e taxa de quarentena monitorada no load_log.' },
            { id: 'c6', label: 'Gold · contrato e transformações', detail: 'Modelagem dimensional (fato no grão do negócio + dimensões conformadas, Data Marts) e cálculo oficial dos KPIs (ex.: taxa semanal de ruptura), livre de linhas inválidas e de PII.' },
            { id: 'c7', label: 'Gold · validação e ação', detail: '“O indicador faz sentido?”: reconciliação de totais com a Silver, limites lógicos do KPI (proporção entre 0 e 1) e freshness dentro do prazo da reunião. Falha: marcar o dashboard como stale e notificar o data owner.' },
            { id: 'c8', label: 'Aplicação ao caso', detail: 'Cita as fontes do enunciado (JSON com CPF, Parquet de estoque, CSV de fornecedor), os defeitos concretos (duplicatas, vírgula, registros inválidos) e o KPI citado. Resposta genérica perde pontos.' }
          ],
          modelAnswerHtml:
            '<p><strong>1. Bronze (bruta, Object Storage, schema-on-read).</strong> <em>Contrato:</em> preservar exatamente os arquivos recebidos (pedidos JSON com CPF, estoque Parquet, entregas CSV), somente leitura, particionados como <code>source=…/entity=…/ingestion_date=…</code>, com <code>source_file</code>, <code>ingestion_date</code> e <code>batch_id</code>, garantindo linhagem inicial e reprocessamento sem reextrair das fontes. <em>Transformações:</em> nenhuma regra de negócio; só armazenamento imutável e metadados de ingestão. <em>Validações:</em> “chegou tudo?”: todos os arquivos esperados por fonte e dia, entregues no prazo, legíveis, com encoding e cabeçalhos do contrato e volume compatível com o histórico do mesmo dia da semana. <em>Falha:</em> alertar o data custodian e segurar as cargas dependentes.</p>' +
            '<p><strong>2. Silver (conformada, schema-on-write).</strong> <em>Contrato:</em> uma linha por grão declarado (ex.: pedido-item; posição por produto, loja e dia), tipos explícitos, formatos padronizados, linhagem completa (<code>source_file</code>, <code>ingestion_date</code>, <code>run_id</code>, <code>loaded_at</code>), sem CPF e com contabilidade de linhas (únicas = Silver + Quarentena). <em>Transformações, na ordem:</em> ler como texto; formatar antes de qualquer JOIN (trim e caixa dos códigos, vírgula decimal do CSV, fuso America/Sao_Paulo, encoding e BOM); converter com <code>try_cast</code>/<code>try_strptime</code>; deduplicar pela chave do grão mantendo a entrega mais recente; preservar nulos pelo significado (estoque não contado não vira zero); enriquecer com cadastros e campos derivados; remover o CPF antes de gravar na Silver e na quarentena; carregar com MERGE idempotente dentro de uma transação. <em>Validações:</em> “obedece ao modelo?”: zero chaves duplicadas, <code>quantity &gt; 0</code> e <code>on_hand ≥ 0</code>, nenhum produto órfão, nenhuma coluna de PII, contabilidade fechando. <em>Falha:</em> desviar as linhas inválidas para a quarentena com código de motivo e linhagem, sem CPF, e alertar se a taxa de quarentena disparar no <code>load_log</code>.</p>' +
            '<p><strong>3. Gold (curada, consumo analítico).</strong> <em>Contrato:</em> Data Mart dimensional (fato de estoque diário no grão produto-loja-dia, dimensões conformadas de data, produto e loja) e o KPI oficial de taxa semanal de ruptura, sem registros inválidos e sem PII. <em>Transformações:</em> modelagem em estrela, agregados semanais e cálculo do indicador conforme a definição de negócio. <em>Validações:</em> “o indicador faz sentido?”: totais reconciliados com a Silver, taxa entre 0 e 1, dados atualizados antes da reunião da diretoria. <em>Falha:</em> marcar o dashboard como stale e notificar o data owner antes que a decisão seja tomada.</p>'
        }
      ]
    },

    revisionSummary: {
      traps: [
        { title: 'Converter para Parquet na Bronze', body: 'Converter já é transformar. Uma regra errada na porta destrói a evidência e impede reprocessar.' },
        { title: 'Inferência automática de tipos', body: '“12,90” quebra, CEP 02728 vira 2728, 05/11 vira 11 de maio. Leia como texto e use try_cast.' },
        { title: 'Ignorar encoding e BOM', body: 'Latin-1 lido como UTF-8 vira DistribuiÃ§Ã£o; o BOM cola no nome da coluna e quebra o JOIN.' },
        { title: 'Lago sem contratos', body: 'Sem catálogo, convenção e camadas, o Data Lake vira Data Swamp. Lake puro também não tem ACID.' },
        { title: 'ELT sem governança de PII', body: 'No ELT o CPF entra no DW no segundo 1. Exige acesso restrito ao schema bruto.' },
        { title: 'JOIN antes de formatar', body: '“ cmp-01 ” sem trim joga 2.070 vendas válidas na quarentena como loja desconhecida.' },
        { title: 'DISTINCT * em vez da chave do grão', body: 'O reenvio corrigido não é idêntico byte a byte e sobrevive. Deduplique pela chave, com desempate.' },
        { title: 'Imputar zero em nulo', body: 'on_hand NULL é “não contou”. Zero inventa 130 rupturas falsas.' },
        { title: 'Linha bruta na quarentena', body: 'O CPF entra no DW pela porta dos fundos. Remova antes de bifurcar.' },
        { title: 'Append é idempotente', body: 'Não é: reexecutar duplica. MERGE pela chave do grão ou sobrescrita determinística.' },
        { title: 'Validar tudo na Gold', body: 'Arquivo faltante descoberto só depois do painel publicado. Cada camada valida o seu contrato.' },
        { title: 'Quarentena sem monitoramento', body: 'Vira o tapete onde a sujeira some. A taxa de quarentena é um indicador.' }
      ],
      takeaways: [
        'Object Storage: namespace plano, objetos imutáveis com Range GET, cada requisição custa; separa storage de compute.',
        'Particionamento Hive (chave=valor) faz do caminho o índice do lago e permite partition pruning.',
        'CSV 90 MiB, JSON Lines 200 MiB, Parquet 25 MiB; Parquet lê só o footer no COUNT (0,03 MiB, 1 GET) e faz predicate pushdown.',
        'Warehouse = schema-on-write; Lake = schema-on-read; Lakehouse = arquivos abertos + ACID (Delta/Iceberg).',
        'ETL transforma fora do DW (CPF nunca entra); ELT carrega antes e transforma dentro. Medalhão: ELT pro Lake, ETL pro DW.',
        'Linha de montagem: formatação → tipos → limpeza → enriquecimento + remoção de CPF → Silver ou Quarentena.',
        'Contabilidade de linhas: únicas = Silver + Quarentena (21.000 = 20.891 + 109).',
        'Cargas seguras: idempotentes (MERGE), atômicas (transação) e rastreáveis (load_log, source_file).',
        'Bronze “chegou tudo?” → alertar custodian; Silver “obedece ao modelo?” → quarentena com motivo; Gold “faz sentido?” → stale + owner.',
        'Q21(a): para cada camada, contrato + transformações + validações e ação na falha, sempre aplicados ao caso.'
      ]
    }
  };
})();
