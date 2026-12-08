/* ══════════════════════════════════════════════════════════════════════
   the Companion · M8 — Lição 1.1 (Computação) · Gold Standard v2
   Organização Data-Driven, Ciclo de Vida & OLTP vs. OLAP (DW e Data Mart)

   Registers M8.LESSONS['comp-1-1'] + bespoke stage renderers:
     comp-1-1-vignette   editorial spotlight illustrations
                         (shelf · noise-to-signal · batch · two-worlds)
     comp-1-1-chain      dikw · chain · repair-lab
     comp-1-1-dlm        passport-lab · ttl-lab · cycles-discovery
     comp-1-1-oltp-olap  disk-and-dispatch
     comp-1-1-dw-mart    bridge

   Every renderer is deterministic on ctx.state (unknown states fall back to
   a safe default), renders a calm final state when ctx.mode === 'static'
   (Modo Revisão) and returns a handle { cleanup, sync?, onKey? } that tears
   down every listener, timer and animation frame it created.
   Styles: idempotent <style id="m8-comp-stages-css">, namespaced .c11-*,
   built only on Companion tokens (Warm Paper light + Warm Night dark).
   Zero emojis: inline SVG line icons, stroke-width 2, currentColor.
   ══════════════════════════════════════════════════════════════════════ */
window.M8 = window.M8 || {};
window.M8.LESSONS = window.M8.LESSONS || {};
window.M8.STAGES = window.M8.STAGES || {};

(function () {
  'use strict';

  var M8 = window.M8;

  /* ─────────────────────────────── CSS ─────────────────────────────── */
  var CSS = `
.c11{--c11-card:var(--card,#fff);--c11-ok:var(--ok,#10b981);--c11-ok-tx:var(--ok-tx,#047857);--c11-ok-bg:var(--ok-bg,#ecfdf5);
--c11-bad:var(--bad-tx,#b84438);--c11-bad-bg:var(--bad-bg,#fbeeea);--c11-warn:var(--warn,#f59e0b);--c11-warn-tx:var(--warn-tx,#92400e);--c11-warn-bg:var(--warn-bg,#fef7e6);
--c11-gold:var(--tone-ochre-tx,#96690f);--c11-gold-line:var(--tone-ochre,#a8781d);--c11-gold-bg:color-mix(in srgb,var(--tone-ochre,#a8781d) 13%,var(--card,#fff));
container-type:inline-size;width:100%;max-width:920px;margin:0 auto;display:flex;flex-direction:column;gap:16px;
font-family:var(--font);font-size:13px;line-height:1.5;color:var(--text);-webkit-font-smoothing:antialiased}
.c11 *,.c11 *::before,.c11 *::after{box-sizing:border-box}
.c11-ic{width:16px;height:16px;flex:none;display:inline-block;vertical-align:-3px}
.c11-ic.lg{width:20px;height:20px}
.c11-ic.xl{width:24px;height:24px}
.c11-eyebrow{font:700 10.5px/1.2 var(--font);letter-spacing:.14em;text-transform:uppercase;color:var(--mat)}
.c11-muted{color:var(--text-muted)}
.c11-sec{color:var(--text-secondary)}
.c11-h{font-family:var(--font-display);font-size:19px;line-height:1.25;letter-spacing:-.01em;color:var(--text);margin:3px 0 0;font-weight:600}
.c11-card{background:var(--c11-card);border:1px solid var(--border);border-radius:14px;padding:16px 18px}
.c11-code{font-family:var(--font-mono);font-size:11.5px;background:var(--surface-soft);border:1px solid var(--border);border-radius:6px;padding:1px 6px;color:var(--text);white-space:nowrap}
.c11-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.c11-between{justify-content:space-between}
.c11-tag{display:inline-flex;align-items:center;gap:5px;font:600 10.5px/1 var(--font);letter-spacing:.06em;text-transform:uppercase;padding:5px 9px;border-radius:999px;border:1px solid var(--border);color:var(--text-secondary);background:var(--c11-card)}
.c11-tag.mat{color:var(--mat);border-color:color-mix(in srgb,var(--mat) 40%,var(--border));background:var(--mat-soft)}
.c11-tag.ok{color:var(--c11-ok-tx);border-color:color-mix(in srgb,var(--c11-ok) 45%,var(--border));background:var(--c11-ok-bg)}
.c11-tag.bad{color:var(--c11-bad);border-color:color-mix(in srgb,var(--c11-bad) 40%,var(--border));background:var(--c11-bad-bg)}
.c11-btn{appearance:none;font:600 12.5px/1.2 var(--font);color:var(--text);background:var(--c11-card);border:1px solid var(--border-strong);border-radius:10px;padding:9px 13px;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:background .18s var(--ease),border-color .18s var(--ease),color .18s var(--ease),transform .18s var(--ease)}
.c11-btn:hover{border-color:var(--mat);transform:translateY(-1px)}
.c11-btn.primary{background:var(--mat);border-color:var(--mat);color:var(--btn-ink,#fff)}
.c11-btn.primary:hover{background:var(--mat-strong);border-color:var(--mat-strong)}
.c11-btn[disabled]{opacity:.4;cursor:not-allowed;transform:none}
.c11 button:focus-visible{outline:2px solid var(--mat);outline-offset:2px}
.c11-seg{display:inline-flex;flex-wrap:wrap;gap:3px;padding:3px;border:1px solid var(--border);border-radius:12px;background:var(--surface-soft)}
.c11-seg button{appearance:none;border:0;background:transparent;color:var(--text-secondary);font:600 12px/1.2 var(--font);padding:8px 12px;border-radius:9px;cursor:pointer;transition:background .18s,color .18s,box-shadow .18s;display:inline-flex;align-items:center;gap:6px}
.c11-seg button:hover{color:var(--text)}
.c11-seg button[aria-pressed="true"]{background:var(--c11-card);color:var(--mat);box-shadow:0 1px 2px rgba(0,0,0,.08),inset 0 0 0 1px var(--border)}
.c11-seg button.hint{box-shadow:inset 0 0 0 1.5px var(--mat)}
.c11-fb{border-radius:12px;padding:11px 13px;border:1px solid var(--border);background:var(--c11-card);font-size:12.5px;line-height:1.55;display:flex;gap:10px;align-items:flex-start}
.c11-fb>.c11-ic{margin-top:1px}
.c11-fb.ok{border-color:color-mix(in srgb,var(--c11-ok) 45%,var(--border));background:var(--c11-ok-bg)}
.c11-fb.ok>.c11-ic{color:var(--c11-ok-tx)}
.c11-fb.bad{border-color:color-mix(in srgb,var(--c11-bad) 40%,var(--border));background:var(--c11-bad-bg)}
.c11-fb.bad>.c11-ic{color:var(--c11-bad)}
.c11-fb.warn{border-color:color-mix(in srgb,var(--c11-warn) 50%,var(--border));background:var(--c11-warn-bg)}
.c11-fb.warn>.c11-ic{color:var(--c11-warn-tx)}
.c11-fb.mat{border-color:color-mix(in srgb,var(--mat) 35%,var(--border));background:var(--mat-soft)}
.c11-fb.mat>.c11-ic{color:var(--mat)}
.c11-dots{display:flex;gap:5px;align-items:center}
.c11-dots i{width:20px;height:5px;border-radius:999px;background:var(--border)}
.c11-dots i.on{background:var(--mat)}
.c11-dots i.done{background:var(--c11-ok)}
.c11-rise{animation:c11rise .55s var(--ease-open) both}
@keyframes c11rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes c11fade{from{opacity:0}to{opacity:1}}
@keyframes c11shake{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@keyframes c11draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes c11breathe{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes c11snap{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
.c11.static *,.c11.static *::before,.c11.static *::after{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){.c11 *,.c11 *::before,.c11 *::after{animation:none!important;transition:none!important}}

/* ── vignette: shared ── */
.c11-vig{gap:12px;max-width:760px}
.c11-vig svg.art{display:block;width:100%;height:auto;overflow:visible}
.c11-vig .ln{fill:none;stroke:var(--text-secondary);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.c11-vig .ln.soft{stroke:var(--border-strong)}
.c11-vig .fill{fill:var(--c11-card)}
.c11-vig .it{animation:c11rise .6s var(--ease-open) both}

/* shelf */
.c11-shelf{position:relative}
.c11-shelf .gap{fill:color-mix(in srgb,var(--mat-soft) 70%,transparent);stroke:var(--mat);stroke-width:2;stroke-dasharray:6 6;animation:c11fade .8s .9s both,c11breathe 2.8s 1.8s ease-in-out infinite}
.c11-shelf .tag{position:absolute;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 10px 6px;border:1.5px solid var(--mat);border-radius:7px;background:var(--c11-card);font:600 11px/1.2 var(--font);color:var(--text);white-space:nowrap;animation:c11rise .6s 1.2s var(--ease-open) both}
.c11-shelf .tag b{font:700 11px/1.2 var(--font-mono);color:var(--mat)}
.c11-shelf .tag::before{content:"";position:absolute;top:-9px;left:50%;width:1.5px;height:8px;background:var(--mat)}

/* noise → signal */
.c11-n2s .field{position:relative;height:310px}
.c11-n2s .wires{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.c11-n2s .wires path{stroke:var(--c11-gold-line);stroke-width:1.6;stroke-linecap:round;opacity:0;stroke-dasharray:1;stroke-dashoffset:1;vector-effect:non-scaling-stroke}
.c11-n2s .wires path.beam{stroke:var(--mat);stroke-width:2.4}
.c11-n2s .chip{position:absolute;transform:translateY(-50%);font:500 11.5px/1 var(--font-mono);padding:6px 9px;border-radius:7px;border:1px solid var(--border);background:var(--c11-card);color:var(--text-secondary);white-space:nowrap;transition:opacity .45s var(--ease),color .3s,background .3s,border-color .3s,box-shadow .3s;z-index:1}
.c11-n2s .more{position:absolute;left:1%;bottom:0;font:500 11px/1 var(--font-mono);color:var(--text-muted)}
.c11-n2s .lens{position:absolute;left:64%;top:50%;width:46px;height:96px;transform:translate(-50%,-50%);z-index:1;color:var(--mat)}
.c11-n2s .lens svg{width:100%;height:100%;display:block}
.c11-n2s .lens path{fill:color-mix(in srgb,var(--mat-soft) 80%,transparent);stroke:var(--mat);stroke-width:2}
.c11-n2s .deck{position:absolute;left:71%;right:0;top:50%;transform:translateY(-50%);border:1px solid var(--border-strong);border-radius:14px;background:var(--c11-card);padding:14px 15px;display:flex;flex-direction:column;gap:6px;transition:border-color .3s,box-shadow .3s;z-index:1}
.c11-n2s .deck .t{font-family:var(--font-display);font-size:17px;line-height:1.25;color:var(--text)}
.c11-n2s .deck .s{font-size:12px;line-height:1.45;color:var(--text-secondary)}
.c11-n2s[data-q="sup"] .deck,.c11-n2s[data-q="profit"] .deck{border-color:var(--mat);box-shadow:0 0 0 3px color-mix(in srgb,var(--mat) 14%,transparent)}
.c11-n2s[data-q="none"] .chip:nth-child(odd){transform:translateY(-50%) rotate(-1.5deg)}
.c11-n2s[data-q="none"] .chip:nth-child(even){transform:translateY(-50%) rotate(1.2deg)}
.c11-n2s[data-q="sup"] .chip:not([data-q="sup"]),.c11-n2s[data-q="profit"] .chip:not([data-q="profit"]){opacity:.28}
.c11-n2s[data-q="sup"] .chip[data-q="sup"],.c11-n2s[data-q="profit"] .chip[data-q="profit"]{color:var(--c11-gold);border-color:var(--c11-gold-line);background:var(--c11-gold-bg);box-shadow:0 0 0 3px color-mix(in srgb,var(--tone-ochre) 16%,transparent);font-weight:600}
.c11-n2s[data-q="sup"] .wires path[data-q="sup"],.c11-n2s[data-q="profit"] .wires path[data-q="profit"]{opacity:.85;animation:c11draw .9s var(--ease-stroke) forwards}
.c11-n2s[data-q="sup"] .wires path.beam,.c11-n2s[data-q="profit"] .wires path.beam{opacity:1;animation:c11draw .5s .7s var(--ease-stroke) forwards}

/* batch arc */
.c11-arc{position:relative}
.c11-arc svg.curve{position:absolute;left:0;top:0;width:100%;height:120px;overflow:visible;pointer-events:none}
.c11-arc svg.curve path{fill:none;stroke:color-mix(in srgb,var(--mat) 45%,var(--border));stroke-width:2;stroke-dasharray:1;stroke-dashoffset:1;vector-effect:non-scaling-stroke;animation:c11draw 1.3s var(--ease-stroke) forwards}
.c11-arc .nodes{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.c11-arc .nd{display:flex;flex-direction:column;align-items:center;text-align:center;gap:7px}
.c11-arc .ring{width:46px;height:46px;border-radius:999px;display:grid;place-items:center;border:2px solid var(--mat);background:var(--c11-card);color:var(--mat)}
.c11-arc .nd.cold .ring{border-color:color-mix(in srgb,var(--mat) 55%,var(--border-strong));color:var(--text-secondary)}
.c11-arc .nd.end .ring{border-style:dashed;border-color:var(--text-muted);color:var(--text-muted)}
.c11-arc .nd b{font:700 12.5px/1.2 var(--font);color:var(--text)}
.c11-arc .nd span{font-size:11.5px;line-height:1.35;color:var(--text-secondary)}
.c11-arc .nd em{font:500 10px/1.2 var(--font-mono);font-style:normal;color:var(--text-muted)}
.c11-arc .split{display:grid;grid-template-columns:4fr 2fr;gap:6px;margin-top:14px;font:600 10.5px/1.2 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted)}
.c11-arc .split span{border-top:1.5px solid currentColor;padding-top:6px;text-align:center}
.c11-arc .split span:first-child{color:var(--mat)}

/* two worlds */
.c11-worlds{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:18px;align-items:start}
.c11-worlds .vs{align-self:center;font:italic 600 15px/1 var(--font-display);color:var(--text-muted)}
.c11-worlds .w{display:flex;flex-direction:column;gap:10px}
.c11-worlds .w b{font:700 13px/1.25 var(--font);display:flex;align-items:center;gap:7px}
.c11-worlds .w b .c11-ic{color:var(--mat)}
.c11-worlds .w p{margin:0;font-size:12.5px;line-height:1.5;color:var(--text-secondary)}
.c11-worlds svg{display:block;width:100%;height:auto}
.c11-worlds .blip{fill:var(--border);animation:c11blip 2.4s ease-in-out infinite}
@keyframes c11blip{0%,70%,100%{fill:var(--border)}78%{fill:var(--mat)}88%{fill:color-mix(in srgb,var(--mat) 40%,var(--border))}}
.c11-worlds .stripe{stroke:color-mix(in srgb,var(--text-muted) 55%,transparent);stroke-width:1.2}
.c11-worlds .scan{fill:color-mix(in srgb,var(--mat) 22%,transparent);stroke:var(--mat);stroke-width:1.5;animation:c11scan 4.2s var(--ease-stroke) infinite}
@keyframes c11scan{0%{transform:translateX(0)}50%{transform:translateX(236px)}100%{transform:translateX(0)}}
.c11-worlds .yr{font:500 10px var(--font-mono);fill:var(--text-muted)}

/* ── chain · dikw ── */
.c11-rail{display:grid;grid-template-columns:minmax(0,1fr) 40px minmax(0,1fr) 40px minmax(0,1fr);align-items:center}
.c11-rail .st{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:11px;border:1px solid var(--border);background:var(--c11-card);color:var(--text-muted);font:600 12px/1.2 var(--font);transition:all .3s var(--ease)}
.c11-rail .st i{font-style:normal;width:22px;height:22px;flex:none;border-radius:999px;display:grid;place-items:center;font:700 11px/1 var(--font);border:1.5px solid currentColor}
.c11-rail .st.on{color:var(--mat);border-color:color-mix(in srgb,var(--mat) 45%,var(--border));background:var(--mat-soft)}
.c11-rail .st.bad{color:var(--c11-bad);border-color:color-mix(in srgb,var(--c11-bad) 45%,var(--border));background:var(--c11-bad-bg)}
.c11-rail .cn{display:grid;place-items:center;color:var(--border-strong)}
.c11-rail .cn.on{color:var(--mat)}
.c11-rail .cn.bad{color:var(--c11-bad)}
.c11-spec{border:1px solid var(--border);border-radius:16px;background:var(--c11-card);padding:26px 22px 22px;min-height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;position:relative}
.c11-spec .val{font-family:var(--font-display);font-size:64px;line-height:1;letter-spacing:-.03em;color:var(--text);display:flex;align-items:baseline;gap:6px;transition:color .3s,opacity .3s}
.c11-spec .val .u{font-size:32px;color:var(--mat);animation:c11rise .5s var(--ease-open) both}
.c11-spec .val.ignored{color:var(--text-muted);opacity:.55;text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:var(--c11-bad)}
.c11-spec .ctx{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.c11-spec .ctx span{font:600 11.5px/1 var(--font);padding:6px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--mat) 35%,var(--border));background:var(--mat-soft);color:var(--mat);animation:c11rise .5s var(--ease-open) both}
.c11-spec .ask{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.c11-spec .ask span{font:500 12px/1 var(--font);padding:6px 10px;border-radius:999px;border:1px dashed var(--border-strong);color:var(--text-muted)}
.c11-spec .cap{max-width:46ch;font-family:var(--font-reading);font-size:13.5px;line-height:1.55;color:var(--text-secondary)}
.c11-spec .act{display:flex;gap:10px;align-items:flex-start;text-align:left;border-radius:12px;padding:12px 14px;max-width:440px;width:100%;animation:c11rise .55s var(--ease-open) both}
.c11-spec .act.ok{border:1.5px solid var(--mat);background:var(--mat-soft)}
.c11-spec .act.ok .c11-ic{color:var(--mat)}
.c11-spec .act.bad{border:1.5px solid var(--c11-bad);background:var(--c11-bad-bg)}
.c11-spec .act.bad .c11-ic{color:var(--c11-bad)}
.c11-spec .act strong{display:block;font-size:14px;line-height:1.3}
.c11-spec .act small{display:block;margin-top:3px;font-size:11.5px;line-height:1.45;color:var(--text-secondary)}

/* ── chain · traceability ── */
.c11-legend{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font:600 11px/1.3 var(--font);color:var(--text-muted)}
.c11-chain{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1fr) 22px minmax(0,1fr);align-items:stretch}
.c11-node{appearance:none;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:6px;padding:12px 11px 13px;border-radius:13px;border:1px solid var(--border);background:var(--c11-card);cursor:pointer;min-height:128px;transition:border-color .25s,background .25s,opacity .3s,transform .2s,box-shadow .25s}
.c11-node:hover{transform:translateY(-1px);border-color:var(--border-strong)}
.c11-node .vp{font:700 9.5px/1.2 var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--text-muted)}
.c11-node .ttl{display:flex;align-items:center;gap:6px;font:700 13px/1.2 var(--font);color:var(--text)}
.c11-node .ttl .c11-ic{color:var(--mat)}
.c11-node .ex{font-size:11.5px;line-height:1.4;color:var(--text-secondary)}
.c11-node.sel{border-color:var(--mat);box-shadow:inset 0 0 0 1px var(--mat);background:var(--mat-soft)}
.c11-node.lit{border-color:color-mix(in srgb,var(--mat) 45%,var(--border));background:color-mix(in srgb,var(--mat-soft) 60%,var(--c11-card))}
.c11-node.ghost{opacity:.4}
.c11-node.wave{animation:c11wave .9s var(--ease-open) both}
@keyframes c11wave{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--mat) 0%,transparent)}35%{box-shadow:0 0 0 4px color-mix(in srgb,var(--mat) 28%,transparent)}100%{box-shadow:0 0 0 0 transparent}}
.c11-link{display:grid;place-items:center;color:var(--border-strong);transition:color .3s}
.c11-link.on{color:var(--mat)}
.c11-link svg{width:16px;height:16px}
.c11-odp{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
.c11-odp button{appearance:none;font:600 11px/1.25 var(--font);text-align:left;padding:8px 9px;border-radius:9px;border:1px dashed var(--border-strong);background:transparent;color:var(--text-muted);cursor:pointer;transition:all .2s}
.c11-odp button.why{border-style:solid;border-color:color-mix(in srgb,var(--mat) 40%,var(--border));background:color-mix(in srgb,var(--mat-soft) 70%,transparent);color:var(--mat)}
.c11-odp button[aria-pressed="true"]{box-shadow:inset 0 0 0 1.5px var(--mat);border-color:var(--mat);color:var(--mat)}
.c11-odp-cap{display:grid;grid-template-columns:2fr 3fr;gap:5px;font:600 10px/1.2 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted);margin-top:6px}
.c11-odp-cap span{border-top:1.5px solid currentColor;padding-top:5px}
.c11-odp-cap span:first-child{color:var(--mat)}
.c11-detail{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;font-size:12.5px;line-height:1.5}
.c11-detail dt{font:700 10px/1.7 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted)}
.c11-detail dd{margin:0;color:var(--text)}
.c11-anat{display:flex;gap:6px;flex-wrap:wrap}
.c11-anat span{display:inline-flex;flex-direction:column;gap:2px;padding:7px 10px;border-radius:9px;border:1px solid color-mix(in srgb,var(--mat) 35%,var(--border));background:var(--mat-soft);font:600 11.5px/1.2 var(--font);color:var(--text)}
.c11-anat span small{font:700 9px/1 var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--mat)}

/* ── chain · repair lab ── */
.c11-spec-list{display:flex;flex-direction:column;border:1px solid var(--border);border-radius:14px;background:var(--c11-card);overflow:hidden}
.c11-srow{appearance:none;font:inherit;color:inherit;text-align:left;display:grid;grid-template-columns:34px 96px minmax(0,1fr) 18px;gap:12px;align-items:center;padding:13px 16px;border:0;border-top:1px solid var(--border);background:transparent;cursor:pointer;transition:background .2s}
.c11-srow:first-child{border-top:0}
.c11-srow:hover{background:var(--surface-soft)}
.c11-srow[aria-pressed="true"]{background:color-mix(in srgb,var(--mat-soft) 65%,transparent)}
.c11-srow .lb b{display:block;font:700 12.5px/1.2 var(--font)}
.c11-srow .lb small{display:block;font:600 9.5px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);margin-top:2px}
.c11-srow .vl{font-size:13px;line-height:1.4}
.c11-srow .vl.broken{color:var(--c11-bad)}
.c11-srow .vl.fixed{color:var(--text)}
.c11-srow .chev{color:var(--text-muted)}
.c11-seal{width:30px;height:30px;border-radius:999px;display:grid;place-items:center}
.c11-seal.broken{border:2px dashed var(--c11-bad);color:var(--c11-bad);background:var(--c11-bad-bg)}
.c11-seal.fixed{border:2px solid var(--c11-ok);color:var(--c11-ok-tx);background:var(--c11-ok-bg)}
.c11-seal.snap{animation:c11snap .5s var(--ease-open) both}
.c11-seal .c11-ic{width:15px;height:15px}
.c11-seals{display:flex;gap:4px;align-items:center}
.c11-seals .c11-seal{width:20px;height:20px}
.c11-seals .c11-seal .c11-ic{width:11px;height:11px}
.c11-bench{display:flex;flex-direction:column;gap:12px}
.c11-bench .diag{font-family:var(--font-reading);font-size:13.5px;line-height:1.6;color:var(--text-secondary)}
.c11-bench .ask{font:700 12.5px/1.3 var(--font);color:var(--text)}
.c11-opts{display:flex;flex-direction:column;gap:7px}
.c11-opt{appearance:none;font:500 13px/1.45 var(--font);color:var(--text);text-align:left;padding:11px 13px;border-radius:11px;border:1px solid var(--border-strong);background:var(--c11-card);cursor:pointer;display:flex;gap:10px;align-items:flex-start;transition:border-color .2s,background .2s}
.c11-opt:hover{border-color:var(--mat)}
.c11-opt .k{flex:none;width:22px;height:22px;border-radius:999px;display:grid;place-items:center;font:700 11px/1 var(--font);border:1.5px solid var(--border-strong);color:var(--text-secondary)}
.c11-opt.ok{border-color:var(--c11-ok);background:var(--c11-ok-bg)}
.c11-opt.ok .k{border-color:var(--c11-ok);color:var(--c11-ok-tx)}
.c11-opt.bad{border-color:var(--c11-bad);background:var(--c11-bad-bg);animation:c11shake .35s}
.c11-opt.bad .k{border-color:var(--c11-bad);color:var(--c11-bad)}
.c11-opt[disabled]{cursor:default}
.c11-mini{width:100%;border-collapse:separate;border-spacing:0;font-size:12px}
.c11-mini th{font:700 9.5px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);text-align:left;padding:6px 10px;border-bottom:1px solid var(--border-strong)}
.c11-mini td{padding:0;border-bottom:1px solid var(--border)}
.c11-mini tr:last-child td{border-bottom:0}
.c11-mini td button{appearance:none;width:100%;border:0;background:transparent;font:500 12px/1.3 var(--font-mono);color:var(--text);text-align:left;padding:8px 10px;cursor:pointer}
.c11-mini tr:hover td{background:var(--surface-soft)}
.c11-mini tr.dup td{background:var(--c11-bad-bg)}
.c11-mini tr.dup td button{color:var(--c11-bad);font-weight:600}
.c11-mini tr.miss td{animation:c11shake .35s}
.c11-mini tr.flag td{background:var(--c11-warn-bg)}
.c11-mini tr.logged td{background:var(--c11-ok-bg)}
.c11-math{display:flex;gap:12px;flex-wrap:wrap;align-items:stretch}
.c11-math>div{flex:1 1 150px;border:1px solid var(--border);border-radius:11px;padding:10px 12px;background:var(--surface-soft)}
.c11-math .k{font:700 9.5px/1.2 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted)}
.c11-math .v{font-family:var(--font-display);font-size:24px;line-height:1.15;margin-top:3px}
.c11-math .v.bad{color:var(--c11-bad)}
.c11-math .v.ok{color:var(--c11-ok-tx)}
.c11-math small{display:block;font-size:11px;color:var(--text-secondary);margin-top:2px}

/* ── dlm · passport ── */
.c11-track{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.c11-track::before{content:"";position:absolute;left:8%;right:8%;top:22px;height:2px;background:linear-gradient(90deg,var(--mat),color-mix(in srgb,var(--mat) 30%,var(--border)));border-radius:2px}
.c11-st{appearance:none;font:inherit;color:inherit;position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:0 2px 6px;background:transparent;border:0;cursor:pointer;border-radius:12px}
.c11-st .dot{width:44px;height:44px;border-radius:999px;display:grid;place-items:center;background:var(--c11-card);border:1.5px solid var(--border-strong);color:var(--text-secondary);position:relative;z-index:1;transition:all .22s}
.c11-st .num{position:absolute;top:-5px;right:-7px;width:18px;height:18px;border-radius:999px;display:grid;place-items:center;font:700 10px/1 var(--font);background:var(--surface-soft);border:1px solid var(--border);color:var(--text-secondary)}
.c11-st .pt{font:700 12px/1.2 var(--font);color:var(--text)}
.c11-st .en{font:500 10px/1.2 var(--font-mono);color:var(--text-muted)}
.c11-st:hover .dot{border-color:var(--mat);color:var(--mat)}
.c11-st.ok .dot{background:var(--c11-ok-bg);border-color:var(--c11-ok);color:var(--c11-ok-tx)}
.c11-st.ok.just .dot{animation:c11snap .5s var(--ease-open) both}
.c11-st.bad .dot{background:var(--c11-bad-bg);border-color:var(--c11-bad);color:var(--c11-bad);animation:c11shake .35s}
.c11-st .stamp{font:600 10.5px/1.3 var(--font);color:var(--c11-ok-tx);min-height:28px;max-width:120px}
.c11-evt{display:flex;gap:14px;align-items:flex-start;border:1px solid var(--border-strong);border-radius:16px;padding:16px 18px;background:var(--c11-card);box-shadow:var(--shadow-card)}
.c11-evt .ico{flex:none;width:40px;height:40px;border-radius:11px;display:grid;place-items:center;background:var(--mat-soft);color:var(--mat)}
.c11-evt p{margin:4px 0 0;font-family:var(--font-reading);font-size:14.5px;line-height:1.6;color:var(--text)}

/* ── dlm · ttl lab ── */
.c11-tl{position:relative;height:150px;border-radius:14px;background:var(--c11-card);border:1px solid var(--border);overflow:hidden}
.c11-tl .win{position:absolute;top:10px;bottom:30px;border:2px solid var(--c11-ok);border-radius:10px;background:color-mix(in srgb,var(--c11-ok) 10%,transparent)}
.c11-tl .win span{position:absolute;top:-1px;left:50%;transform:translate(-50%,-100%);font:700 9.5px/1 var(--font);letter-spacing:.08em;text-transform:uppercase;color:var(--c11-ok-tx);white-space:nowrap;padding-bottom:2px}
.c11-tl .now{position:absolute;top:8px;bottom:26px;width:2px;background:var(--text);border-radius:2px}
.c11-tl .axis{position:absolute;left:0;right:0;bottom:24px;height:1px;background:var(--border-strong)}
.c11-tl .yr{position:absolute;bottom:7px;transform:translateX(-50%);font:600 10px/1 var(--font-mono);color:var(--text-muted)}
.c11-tl .od{position:absolute;width:9px;height:9px;border-radius:999px;margin:-4.5px 0 0 -4.5px;background:var(--c11-ok);transition:left 1.1s var(--ease-open),background .4s,opacity .5s,transform .5s}
.c11-tl.out .od{background:var(--c11-bad);opacity:.35;transform:scale(.8)}
.c11-tl .band{position:absolute;bottom:30px;height:3px;border-radius:3px;background:color-mix(in srgb,var(--mat) 35%,transparent)}
.c11-tl .bandlab{position:absolute;bottom:36px;font:600 9.5px/1 var(--font);color:var(--text-muted);transform:translateX(-50%);white-space:nowrap}
.c11-count{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 16px;align-items:center}
.c11-count .big{font-family:var(--font-display);font-size:40px;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums;transition:color .4s}
.c11-count .big.ok{color:var(--c11-ok-tx)}
.c11-count .big.bad{color:var(--c11-bad)}
.c11-meter{height:10px;border-radius:999px;background:var(--surface-soft);border:1px solid var(--border);overflow:hidden}
.c11-meter i{display:block;height:100%;border-radius:999px;background:var(--c11-ok);transition:width .9s var(--ease-open),background .4s}
.c11-meter.bad i{background:var(--c11-bad)}
.c11-cfg{font:500 12px/1.4 var(--font-mono);padding:9px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-soft);color:var(--text-secondary)}
.c11-cfg b{color:var(--mat);font-weight:600}
.c11-bet{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.c11-bet button{appearance:none;font:600 12px/1.2 var(--font);padding:7px 11px;border-radius:999px;border:1px solid var(--border-strong);background:var(--c11-card);color:var(--text-secondary);cursor:pointer}
.c11-bet button[aria-pressed="true"]{border-color:var(--mat);color:var(--mat);background:var(--mat-soft)}

/* ── dlm · cycles & discovery ── */
.c11-cyc .q{font-family:var(--font-display);font-size:20px;line-height:1.3;color:var(--text);margin:6px 0 0}
.c11-steps{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.c11-steps span.s{font:600 12px/1.2 var(--font);padding:8px 11px;border-radius:10px;border:1px solid color-mix(in srgb,var(--mat) 35%,var(--border));background:var(--mat-soft);color:var(--text);animation:c11rise .45s var(--ease-open) both}
.c11-steps .c11-ic{color:var(--text-muted);width:14px;height:14px}
.c11-strip{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}
.c11-strip span{font:600 10.5px/1.2 var(--font);text-align:center;padding:7px 4px;border-radius:7px;border:1px solid var(--border);color:var(--text-muted);background:var(--c11-card);transition:all .3s}
.c11-strip span.on{border-color:var(--mat);background:var(--mat-soft);color:var(--mat)}
.c11-pills{display:flex;gap:6px;flex-wrap:wrap}
.c11-pills button{appearance:none;font:600 11.5px/1.2 var(--font);padding:7px 11px;border-radius:999px;border:1px solid var(--border);background:var(--c11-card);color:var(--text-muted);cursor:pointer;display:inline-flex;gap:6px;align-items:center}
.c11-pills button i{font-style:normal;font-weight:700}
.c11-pills button.seen{color:var(--text-secondary);border-color:var(--border-strong)}
.c11-pills button[aria-pressed="true"]{border-color:var(--mat);background:var(--mat-soft);color:var(--mat)}
.c11-log{width:100%;border-collapse:collapse;font-size:11.5px}
.c11-log th{font:700 9.5px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);text-align:left;padding:6px 8px;border-bottom:1px solid var(--border-strong)}
.c11-log td{padding:7px 8px;border-bottom:1px solid var(--border);vertical-align:top;color:var(--text);animation:c11rise .45s var(--ease-open) both}
.c11-log td:first-child{font-family:var(--font-mono);font-size:10.5px;color:var(--mat);white-space:nowrap}
.c11-log tr:last-child td{border-bottom:0}
.c11-log .empty td{color:var(--text-muted);font-family:var(--font);font-size:11.5px;text-align:center;padding:12px}

/* ── oltp/olap · disk ── */
.c11-disk{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));column-gap:1px;row-gap:1px;transition:column-gap .6s var(--ease-open),row-gap .6s var(--ease-open)}
.c11-disk[data-m="row"]{row-gap:6px}
.c11-disk[data-m="col"]{column-gap:5px}
.c11-disk i{height:13px;border-radius:2px;background:var(--surface-soft);border:1px solid var(--border);transition:background .35s,border-color .35s}
.c11-disk[data-m="row"] i{background:color-mix(in srgb,var(--c11-bad) 22%,var(--c11-card));border-color:color-mix(in srgb,var(--c11-bad) 40%,var(--border));animation:c11fade .4s both}
.c11-disk[data-m="col"] i.k{background:color-mix(in srgb,var(--mat) 45%,var(--c11-card));border-color:var(--mat);animation:c11fade .4s both}
.c11-colhead{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));column-gap:1px;font:600 9.5px/1 var(--font-mono);color:var(--text-muted);transition:column-gap .6s var(--ease-open)}
.c11-colhead span{white-space:nowrap;overflow:visible}
.c11-colhead span.k{color:var(--mat)}
.c11-colhead[data-m="col"]{column-gap:5px}
.c11-io{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;align-items:center}
.c11-io .v{font:700 22px/1 var(--font-display);font-variant-numeric:tabular-nums}
.c11-io .v.bad{color:var(--c11-bad)}
.c11-io .v.ok{color:var(--mat)}
.c11-io .c11-meter i{transition:width .7s var(--ease-open)}

/* ── oltp/olap · dispatcher ── */
.c11-qcard{border:1px solid var(--border-strong);border-radius:15px;background:var(--c11-card);padding:14px 16px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--shadow-card)}
.c11-qcard .t{font-family:var(--font-display);font-size:18px;line-height:1.25}
.c11-qcard .d{font-size:12.5px;color:var(--text-secondary)}
.c11-engines{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.c11-engine{border:1px solid var(--border);border-radius:13px;padding:12px;background:var(--c11-card);display:flex;flex-direction:column;gap:10px;transition:border-color .25s,background .25s}
.c11-engine.hit-ok{border-color:var(--c11-ok);background:var(--c11-ok-bg)}
.c11-engine.hit-bad{border-color:var(--c11-bad);background:var(--c11-bad-bg)}
.c11-engine.hit-warn{border-color:var(--c11-warn);background:var(--c11-warn-bg)}
.c11-engine .hd{display:flex;align-items:center;gap:9px}
.c11-engine .hd .c11-ic{color:var(--mat)}
.c11-engine .hd b{font-size:13px}
.c11-engine .hd small{display:block;font-size:10.5px;color:var(--text-muted)}
.c11-engine .c11-btn{justify-content:center}
.c11-queue{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.c11-till{display:flex;flex-direction:column;align-items:center;gap:5px}
.c11-till .box{width:100%;height:18px;border-radius:5px;border:1px solid color-mix(in srgb,var(--c11-ok) 50%,var(--border));background:var(--c11-ok-bg);display:grid;place-items:center;font:700 9px/1 var(--font);color:var(--c11-ok-tx);transition:all .3s}
.c11-till .ppl{display:flex;flex-direction:column;gap:3px;align-items:center;min-height:66px}
.c11-till .ppl i{width:9px;height:9px;border-radius:999px;background:var(--text-muted);opacity:.65}
.c11-queue.frozen .c11-till .box{border-color:var(--c11-bad);color:var(--c11-bad);background:var(--c11-bad-bg)}
.c11-queue.frozen .c11-till .ppl i{background:var(--c11-bad);opacity:1;animation:c11rise .4s both}
.c11-res{width:100%;border-collapse:collapse;font-size:12px}
.c11-res th{font:700 9.5px/1.3 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);text-align:left;padding:6px 8px;border-bottom:1px solid var(--border-strong)}
.c11-res td{padding:8px;border-bottom:1px solid var(--border);vertical-align:top}
.c11-res tr:last-child td{border-bottom:0}

/* ── dw / mart ── */
.c11-temple{display:flex;flex-direction:column;align-items:stretch;max-width:560px;width:100%;margin:0 auto}
.c11-roof{clip-path:polygon(50% 0,100% 100%,0 100%);background:var(--mat);color:var(--btn-ink,#fff);text-align:center;padding:30px 22% 10px;font:700 12px/1.25 var(--font);letter-spacing:.1em;text-transform:uppercase}
.c11-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:10px 12px;border-left:1px solid var(--border);border-right:1px solid var(--border);background:color-mix(in srgb,var(--mat-soft) 40%,transparent)}
.c11-col{appearance:none;font:inherit;color:inherit;cursor:pointer;border:1px solid color-mix(in srgb,var(--mat) 30%,var(--border));border-radius:9px;background:var(--c11-card);padding:14px 8px;min-height:120px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;gap:4px;transition:all .25s}
.c11-col:hover{border-color:var(--mat)}
.c11-col b{font-size:12px;line-height:1.2}
.c11-col em{font-style:normal;font:500 9.5px/1.2 var(--font-mono);color:var(--text-muted)}
.c11-col[aria-pressed="true"]{background:var(--mat);border-color:var(--mat);color:var(--btn-ink,#fff)}
.c11-col[aria-pressed="true"] em{color:inherit;opacity:.8}
.c11-plinth{background:var(--surface-soft);border:1px solid var(--border);border-radius:0 0 10px 10px;padding:8px 12px;text-align:center;font:600 11px/1.3 var(--font);color:var(--text-secondary)}
.c11-ba{display:grid;grid-template-columns:minmax(0,1fr) 26px minmax(0,1fr);gap:8px;align-items:stretch}
.c11-ba>div{border-radius:11px;padding:10px 12px;font-size:12.5px;line-height:1.45}
.c11-ba .bf{border:1px solid color-mix(in srgb,var(--c11-bad) 35%,var(--border));background:var(--c11-bad-bg)}
.c11-ba .af{border:1px solid color-mix(in srgb,var(--c11-ok) 45%,var(--border));background:var(--c11-ok-bg)}
.c11-ba .k{display:block;font:700 9.5px/1.2 var(--font);letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);margin-bottom:4px}
.c11-ba .ar{display:grid;place-items:center;color:var(--text-muted)}
.c11-flow{display:flex;flex-direction:column;align-items:center;gap:7px}
.c11-flow .lvl{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;width:100%}
.c11-flow .dn{color:var(--text-muted);display:flex;align-items:center;gap:6px;font:600 10.5px/1 var(--font)}
.c11-flow .dn svg{width:16px;height:16px}
.c11-pill{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1px solid var(--border);background:var(--c11-card);font:600 11px/1.2 var(--font);color:var(--text)}
.c11-box{border:1px solid var(--border-strong);border-radius:11px;background:var(--c11-card);padding:9px 13px;text-align:center;font:700 12.5px/1.25 var(--font)}
.c11-box small{display:block;font:500 11px/1.35 var(--font);color:var(--text-secondary);margin-top:2px}
.c11-box.mat{border-color:var(--mat);background:var(--mat-soft);color:var(--mat)}
.c11-box.wide{width:min(100%,440px)}
.c11-bus{width:100%;border:1.5px solid var(--mat);border-radius:999px;padding:7px 12px;text-align:center;font:600 11px/1.3 var(--font);color:var(--mat);background:var(--mat-soft)}
.c11-marts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
.c11-star{border:1px solid var(--border-strong);border-radius:11px;background:var(--c11-card);padding:9px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}
.c11-star .c11-ic{color:var(--mat)}
.c11-star b{font-size:11.5px}
.c11-star small{font:500 9.5px/1.3 var(--font-mono);color:var(--text-muted)}
.c11-silo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.c11-silo .m{border:1.5px solid var(--c11-bad);border-radius:14px;background:var(--c11-bad-bg);padding:14px;display:flex;flex-direction:column;gap:6px;transition:all .4s}
.c11-silo .m.ok{border-color:var(--c11-ok);background:var(--c11-ok-bg)}
.c11-silo .m b{font-size:12.5px}
.c11-silo .m small{font-size:11.5px;color:var(--text-secondary);line-height:1.4}
.c11-silo .m .n{font-family:var(--font-display);font-size:30px;line-height:1;letter-spacing:-.02em;color:var(--c11-bad);font-variant-numeric:tabular-nums}
.c11-silo .m.ok .n{color:var(--c11-ok-tx)}

/* ── container responsive ── */
@container (max-width:600px){
.c11-n2s .field{height:auto;display:flex;flex-wrap:wrap;gap:7px}
.c11-n2s .chip{position:static;transform:none!important}
.c11-n2s .wires,.c11-n2s .lens,.c11-n2s .more{display:none}
.c11-n2s .deck{position:static;transform:none;width:100%;margin-top:6px}
.c11-arc svg.curve{display:none}
.c11-arc .nodes{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:18px}
.c11-arc .nd{padding-top:0!important}
.c11-arc .split{display:none}
.c11-worlds{grid-template-columns:1fr}
.c11-worlds .vs{justify-self:center}
.c11-rail{grid-template-columns:1fr;gap:4px}
.c11-rail .cn{transform:rotate(90deg)}
.c11-spec .val{font-size:48px}
.c11-chain{grid-template-columns:1fr}
.c11-node{min-height:0}
.c11-link{padding:3px 0}
.c11-link svg{transform:rotate(90deg)}
.c11-odp{grid-template-columns:repeat(2,minmax(0,1fr))}
.c11-odp-cap{display:none}
.c11-srow{grid-template-columns:30px minmax(0,1fr) 16px}
.c11-srow .lb{grid-column:2}
.c11-srow .vl{grid-column:2}
.c11-srow .chev{grid-row:1;grid-column:3}
.c11-srow .c11-seal{grid-row:1 / span 2}
.c11-track{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:14px}
.c11-track::before{display:none}
.c11-strip{grid-template-columns:repeat(3,minmax(0,1fr))}
.c11-engines,.c11-silo{grid-template-columns:1fr}
.c11-cols{grid-template-columns:repeat(2,minmax(0,1fr))}
.c11-col{min-height:70px}
.c11-ba{grid-template-columns:1fr}
.c11-ba .ar{transform:rotate(90deg)}
.c11-marts{grid-template-columns:1fr}
.c11-roof{padding:24px 14% 8px}
.c11-colhead{display:none}
}
`;

  function ensureCSS() {
    if (typeof document === 'undefined' || !document.createElement) return;
    var el = document.getElementById('m8-comp-stages-css');
    if (!el) {
      el = document.createElement('style');
      el.id = 'm8-comp-stages-css';
      (document.head || document.documentElement).appendChild(el);
    }
    if (el.getAttribute('data-c11') === '2') return;
    el.setAttribute('data-c11', '2');
    el.textContent = '\n/* comp-1-1 stages v2 */\n' + CSS;
  }

  /* ─────────────────────────────── Icons ─────────────────────────────── */
  var ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a9 9 0 1 1 17.4 0"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    archive: '<rect x="2" y="4" width="20" height="5" rx="1"/><path d="M4 9v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>',
    layers: '<path d="M12 2l10 5-10 5L2 7l10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowD: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    loop: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    thermo: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    rows: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18"/>',
    columns: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18"/>',
    star: '<path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01"/>',
    next: '<path d="M9 18l6-6-6-6"/>',
    prev: '<path d="M15 18l-6-6 6-6"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/>',
    package: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    snow: '<path d="M12 2v20M4.9 7l14.2 10M4.9 17L19.1 7"/>',
    hand: '<path d="M7 11V6a2 2 0 0 1 4 0v5"/><path d="M11 10V4a2 2 0 0 1 4 0v6"/><path d="M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.4L3 14a2 2 0 0 1 3.4-2L8 14"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    unlink: '<path d="M18.8 13.3l1.7-1.8a5 5 0 0 0-7-7l-1.8 1.7"/><path d="M5.2 10.7l-1.7 1.8a5 5 0 0 0 7 7l1.8-1.7"/><path d="M8 2v3M2 8h3M16 22v-3M22 16h-3"/>',
    notebook: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 2v20M12 7h4M12 11h4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  };
  function ic(name, cls) {
    return '<svg class="c11-ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ────────────────────────── Stage plumbing ────────────────────────── */
  /* mountStage: delegated click handling on [data-c11], tracked timers and
     animation frames, and a handle object the engine understands. */
  function mountStage(container, ctx, build) {
    ensureCSS();
    var api = (ctx && ctx.api) || {};
    var timers = [];
    var frames = [];
    var handlers = {};
    var handle = {};
    var isStatic = !!(ctx && ctx.mode === 'static');
    function onClick(ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-c11]') : null;
      if (!t || !container.contains(t) || t.disabled) return;
      var fn = handlers[t.getAttribute('data-c11')];
      if (!fn) return;
      ev.preventDefault();
      fn(t, ev);
      // a mouse click must not trap Enter inside the stage (Enter = advance beat)
      if (ev.detail > 0 && t.blur) t.blur();
    }
    container.addEventListener('click', onClick);
    var T = {
      api: api,
      isStatic: isStatic,
      reduced: !!api.reducedMotion || isStatic,
      on: function (name, fn) { handlers[name] = fn; },
      later: function (fn, ms) { var id = setTimeout(fn, ms); timers.push(id); return id; },
      frame: function (fn) {
        if (typeof requestAnimationFrame !== 'function') { fn(Date.now()); return 0; }
        var id = requestAnimationFrame(fn); frames.push(id); return id;
      },
      done: function () { if (typeof api.notifyInteractionComplete === 'function') { try { api.notifyInteractionComplete(); } catch (e) { /* noop */ } } },
      caption: function (txt) { if (typeof api.setStageCaption === 'function') { try { api.setStageCaption(txt); } catch (e) { /* noop */ } } },
      expose: function (obj) { Object.keys(obj).forEach(function (k) { handle[k] = obj[k]; }); },
      root: function (cls, html) {
        container.innerHTML = '<div class="c11 ' + (cls || '') + (isStatic ? ' static' : '') + '">' + html + '</div>';
        return container.firstChild;
      }
    };
    build(T);
    handle.cleanup = function () {
      container.removeEventListener('click', onClick);
      timers.forEach(function (id) { clearTimeout(id); });
      timers.length = 0;
      if (typeof cancelAnimationFrame === 'function') frames.forEach(function (id) { cancelAnimationFrame(id); });
      frames.length = 0;
      Object.keys(handlers).forEach(function (k) { delete handlers[k]; });
    };
    return handle;
  }
  function seg(act, items, cur, extraCls) {
    return '<div class="c11-seg" role="group">' + items.map(function (it) {
      return '<button type="button" data-c11="' + act + '" data-v="' + it[0] + '" aria-pressed="' + (it[0] === cur ? 'true' : 'false') + '"' + (extraCls && extraCls[it[0]] ? ' class="' + extraCls[it[0]] + '"' : '') + '>' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function head(eyebrow, title, right) {
    return '<div class="c11-row c11-between" style="align-items:flex-end"><div><div class="c11-eyebrow">' + eyebrow + '</div><h3 class="c11-h">' + title + '</h3></div>' + (right || '') + '</div>';
  }
  function pick(list, valid, fallback) { return valid.indexOf(list) >= 0 ? list : fallback; }
  function byK(arr, k) { for (var i = 0; i < arr.length; i++) if (arr[i].k === k) return arr[i]; return null; }
  function fmtInt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ══════════════════ STAGE 0 · comp-1-1-vignette ══════════════════
     Light, borderless editorial illustrations for spotlight beats.
     One idea each. Deterministic; animations are pure CSS. */
  function shelfArt() {
    var items = [['box', 52, 78], ['bottle', 36, 92], ['bottle', 36, 92], ['box', 60, 64], ['bottle', 30, 74], ['gap', 54, 96],
      ['box', 52, 78], ['bottle', 40, 104], ['blister', 46, 88], ['bottle', 34, 80], ['box', 58, 62]];
    var base = 170, x = 21, parts = [], gapCx = 0;
    items.forEach(function (it, i) {
      var w = it[1], h = it[2], y = base - h, g = '';
      if (it[0] === 'gap') {
        parts.push('<rect class="gap" x="' + x + '" y="' + (y + 1) + '" width="' + w + '" height="' + (h - 2) + '" rx="7"/>');
        gapCx = x + w / 2;
      } else {
        if (it[0] === 'bottle') {
          var bh = h - 18;
          g = '<rect class="ln fill" x="' + x + '" y="' + (y + 18) + '" width="' + w + '" height="' + bh + '" rx="7"/>' +
            '<rect class="ln fill" x="' + (x + w * 0.28) + '" y="' + (y + 9) + '" width="' + (w * 0.44) + '" height="10" rx="2"/>' +
            '<rect class="ln fill" x="' + (x + w * 0.18) + '" y="' + y + '" width="' + (w * 0.64) + '" height="10" rx="3"/>' +
            '<rect class="ln soft" x="' + (x + 6) + '" y="' + (y + 18 + bh * 0.34) + '" width="' + (w - 12) + '" height="' + (bh * 0.3) + '" rx="2"/>';
        } else if (it[0] === 'box') {
          g = '<rect class="ln fill" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>' +
            '<path class="ln soft" d="M' + x + ' ' + (y + 11) + 'h' + w + '"/>' +
            '<path class="ln soft" d="M' + (x + w / 2) + ' ' + (y + h * 0.45) + 'v14M' + (x + w / 2 - 7) + ' ' + (y + h * 0.45 + 7) + 'h14"/>';
        } else {
          g = '<rect class="ln fill" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>';
          for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) {
            g += '<circle class="ln soft" cx="' + (x + w * (c ? 0.68 : 0.32)) + '" cy="' + (y + 16 + r * ((h - 26) / 3)) + '" r="5"/>';
          }
        }
        parts.push('<g class="it" style="animation-delay:' + (i * 70) + 'ms">' + g + '</g>');
      }
      x += w + 10;
    });
    var frame = '<path class="ln soft" d="M10 14V222M630 14V222"/>' +
      '<path class="ln soft" d="M10 34H630"/>' +
      '<rect class="ln fill" x="10" y="170" width="620" height="10" rx="2"/>';
    return '<div class="c11-shelf"><svg class="art" viewBox="0 0 640 230" role="img" aria-label="Prateleira de farmácia com um espaço vazio marcado">' + frame + parts.join('') + '</svg>' +
      '<span class="tag" style="left:' + (gapCx / 640 * 100).toFixed(2) + '%;top:' + (192 / 230 * 100).toFixed(2) + '%">Losartana 50 mg<b>0 un.</b></span></div>';
  }

  var N2S = [
    { k: 'data_entrega_fornecedor', q: 'sup', x: 1, y: 9 },
    { k: 'cep_cliente', q: null, x: 37, y: 7 },
    { k: 'receita_liquida', q: 'profit', x: 6, y: 24 },
    { k: 'id_fornecedor', q: 'sup', x: 33, y: 22 },
    { k: 'cor_embalagem', q: null, x: 2, y: 39 },
    { k: 'aluguel_loja', q: 'profit', x: 30, y: 37 },
    { k: 'data_prometida', q: 'sup', x: 9, y: 54 },
    { k: 'hora_cupom', q: null, x: 37, y: 52 },
    { k: 'custo_mercadoria', q: 'profit', x: 3, y: 69 },
    { k: 'num_pedido_compra', q: 'sup', x: 31, y: 67 },
    { k: 'nome_atendente', q: null, x: 8, y: 84 },
    { k: 'loja_id', q: 'profit', x: 38, y: 82 }
  ];
  var N2S_DECK = {
    none: ['Segunda, 8h · Compras', 'Qual decisão?', 'Sem uma pergunta, as 120 colunas parecem igualmente importantes. E nenhuma ajuda.'],
    sup: ['Segunda, 8h · Compras', 'Renegociar com o fornecedor que mais atrasa a reposição', '4 de 120 colunas decidem. <span class="c11-code">data_entrega_fornecedor</span> vale ouro.'],
    profit: ['Segunda, 8h · Diretoria', 'Rever o mix da loja de menor margem', 'Outras 4 colunas acendem. A mesma <span class="c11-code">data_entrega_fornecedor</span> agora é ruído.']
  };
  function n2sDeck(q) {
    var d = N2S_DECK[q];
    return '<span class="c11-eyebrow">' + d[0] + '</span><span class="t">' + d[1] + '</span><span class="s">' + d[2] + '</span>';
  }
  function noiseArt(q) {
    var wires = N2S.filter(function (c) { return c.q; }).map(function (c) {
      return '<path data-q="' + c.q + '" pathLength="1" d="M' + (c.x + 3) + ' ' + c.y + ' L61 50"/>';
    }).join('') + '<path class="beam" pathLength="1" d="M67 50 L70.6 50"/>';
    var chips = N2S.map(function (c) {
      return '<span class="chip" data-q="' + (c.q || 'x') + '" style="left:' + c.x + '%;top:' + c.y + '%">' + c.k + '</span>';
    }).join('');
    return '<div class="c11-row c11-between"><span class="c11-eyebrow">Escolha a pergunta</span>' +
      seg('q', [['none', 'Sem pergunta'], ['sup', 'Quais fornecedores atrasam?'], ['profit', 'Qual loja dá mais lucro?']], q) + '</div>' +
      '<div class="c11-n2s" data-q="' + q + '"><div class="field">' +
      '<svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + wires + '</svg>' +
      chips + '<span class="more">+ 108 colunas</span>' +
      '<span class="lens" aria-hidden="true"><svg viewBox="0 0 46 96"><path d="M23 3 C 41 22, 41 74, 23 93 C 5 74, 5 22, 23 3 Z"/></svg></span>' +
      '<div class="deck" aria-live="polite">' + n2sDeck(q) + '</div></div></div>';
  }

  var BATCH = [
    { k: 'col', icon: 'inbox', pt: 'Coleta', en: 'Collection', ph: 'Recebido na doca e conferido na nota' },
    { k: 'arm', icon: 'snow', pt: 'Armazenamento', en: 'Storage', ph: 'Geladeira ou prateleira seca' },
    { k: 'pro', icon: 'package', pt: 'Processamento', en: 'Processing', ph: 'Separado conforme o pedido' },
    { k: 'uso', icon: 'user', pt: 'Uso', en: 'Usage', ph: 'Entregue ao paciente certo' },
    { k: 'arq', icon: 'archive', pt: 'Arquivamento', en: 'Archival', ph: 'Receita guardada pelo prazo legal', cls: 'cold' },
    { k: 'des', icon: 'trash', pt: 'Descarte', en: 'Disposal', ph: 'Eliminado, com registro', cls: 'end' }
  ];
  function batchArt() {
    var ys = [95, 58, 40, 40, 58, 95];
    return '<div class="c11-arc"><svg class="curve" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M50 95 Q300 -20 550 95"/></svg>' +
      '<div class="nodes">' + BATCH.map(function (b, i) {
        return '<div class="nd ' + (b.cls || '') + ' it c11-rise" style="padding-top:' + (ys[i] - 23) + 'px;animation-delay:' + (300 + i * 140) + 'ms">' +
          '<span class="ring">' + ic(b.icon, 'lg') + '</span><b>' + b.pt + '</b><em>' + b.en + '</em><span>' + b.ph + '</span></div>';
      }).join('') + '</div>' +
      '<div class="split"><span>Vida ativa · gera valor</span><span>Fim de vida · guardar não é eliminar</span></div></div>';
  }

  function worldsArt() {
    var blips = '';
    for (var r = 0; r < 6; r++) for (var c = 0; c < 12; c++) {
      blips += '<rect class="blip" x="' + (8 + c * 24) + '" y="' + (10 + r * 22) + '" width="18" height="12" rx="2" style="animation-delay:' + (((r * 7 + c * 13) % 24) * 0.1).toFixed(1) + 's"/>';
    }
    var blocks = '';
    for (var i = 0; i < 5; i++) {
      var bx = 10 + i * 58;
      blocks += '<rect x="' + bx + '" y="10" width="50" height="112" rx="4" fill="none" stroke="var(--border-strong)" stroke-width="1.5"/>';
      for (var l = 0; l < 21; l++) blocks += '<path class="stripe" d="M' + (bx + 6) + ' ' + (16 + l * 5) + 'h38"/>';
      blocks += '<text class="yr" x="' + (bx + 25) + '" y="142" text-anchor="middle">' + (2021 + i) + '</text>';
    }
    return '<div class="c11-worlds">' +
      '<div class="w"><svg viewBox="0 0 300 150" aria-hidden="true">' + blips + '</svg>' +
      '<b>' + ic('cart') + 'OLTP · o caixa do supermercado</b><p>Quinhentas compras por minuto. Cada uma grava ou lê poucas linhas, em milissegundos, e não pode falhar pela metade.</p></div>' +
      '<span class="vs">vs.</span>' +
      '<div class="w"><svg viewBox="0 0 300 150" aria-hidden="true">' + blocks + '<rect class="scan" x="6" y="5" width="58" height="122" rx="6"/></svg>' +
      '<b>' + ic('chart') + 'OLAP · a sala de contabilidade</b><p>Uma pergunta por vez, mas que varre cinco anos e milhões de linhas, lendo poucas colunas de cada uma.</p></div>' +
      '</div>';
  }

  M8.STAGES['comp-1-1-vignette'] = function render(container, ctx) {
    var state = pick(ctx && ctx.state, ['shelf', 'noise-to-signal', 'batch', 'two-worlds'], 'shelf');
    return mountStage(container, ctx, function (T) {
      if (state === 'shelf') { T.root('c11-vig', shelfArt()); return; }
      if (state === 'batch') { T.root('c11-vig', batchArt()); return; }
      if (state === 'two-worlds') { T.root('c11-vig', worldsArt()); return; }
      // noise-to-signal: interactive question toggle, updated in place
      var q = T.isStatic ? 'sup' : 'none';
      var fired = false;
      var root = T.root('c11-vig', noiseArt(q));
      T.on('q', function (b) {
        q = b.getAttribute('data-v');
        var box = root.querySelector('.c11-n2s');
        box.setAttribute('data-q', q);
        root.querySelectorAll('[data-c11="q"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        box.querySelector('.deck').innerHTML = n2sDeck(q);
        if (q !== 'none' && !fired) { fired = true; T.done(); }
      });
    });
  };
  M8.STAGES['comp-1-1-vignette'].figureHeight = 'auto';

  /* ══════════════════ STAGE 1 · comp-1-1-chain ══════════════════ */
  var CHAIN = [
    { k: 'obj', odp: 'ent', vp: 'Empresarial', t: 'Objetivo', icon: 'target', ex: 'Reduzir a falta de medicamentos de uso contínuo',
      full: '<strong>Reduzir a ruptura de medicamentos de uso contínuo</strong> (pressão, diabetes) nas seis lojas.',
      test: 'Tem <em>direção</em> (reduzir), <em>escopo</em> (uso contínuo) e dá para verificar, daqui a três meses, se foi atingido?',
      back: 'É aqui que toda a cadeia precisa chegar. Se um elo à direita não serve a este objetivo, ele sobra.' },
    { k: 'q', odp: 'ent', vp: 'Empresarial', t: 'Pergunta', icon: 'help', ex: 'Quais lojas ficam sem estoque, e de quais produtos?',
      full: '<strong>Quais lojas ficam sem estoque com mais frequência, e de quais produtos?</strong>',
      test: 'Aponta para uma decisão recorrente de alguém? A equipe de compras decide o pedido toda semana.',
      back: 'O KPI responde a esta pergunta? Se a pergunta muda, o KPI certo também muda.' },
    { k: 'kpi', odp: 'inf', vp: 'Informacional', t: 'KPI', icon: 'gauge', ex: 'Taxa semanal de ruptura, de 0 a 1',
      full: 'Taxa semanal de ruptura = produto-loja-dias com <span class="c11-code">on_hand = 0</span> ÷ produto-loja-dias observados.',
      test: 'Uma coluna solta não é KPI. Indicador de verdade tem as três partes abaixo.',
      back: 'Esse número muda a decisão de compra? Se ninguém agiria diferente ao vê-lo subir, é só curiosidade.',
      anat: [['Fórmula', 'dias zerados ÷ dias observados'], ['Unidade', 'proporção de 0 a 1'], ['Periodicidade', 'semanal']] },
    { k: 'grain', odp: 'inf', vp: 'Informacional', t: 'Grão', icon: 'grid', ex: '1 linha por produto, loja e dia',
      full: '<strong>1 linha = 1 posição de estoque por produto, loja e dia.</strong> Dá para calcular a taxa semanal, mas não a hora em que o remédio acabou.',
      test: 'A chave <span class="c11-code">(loja, produto, dia)</span> é única? Se o banco nem tem posição de estoque, essa ausência já é um achado.',
      back: 'O grão é fino o bastante para o KPI? Com 1 linha por mês, a taxa semanal seria impossível.' },
    { k: 'tab', odp: 'ds', vp: 'Dataset', t: 'Tabelas', icon: 'db', ex: 'stock_position · product · store',
      full: '<span class="c11-code">stock_position</span> · <span class="c11-code">product</span> · <span class="c11-code">store</span>: tabelas reais do ERP e do caixa.',
      test: 'As tabelas entregam o grão prometido, com as colunas que a fórmula do KPI pede?',
      back: 'Cada tabela que você limpa serve a pelo menos um KPI ou política? Se não serve, é curiosidade, não prioridade.' }
  ];
  var ODP = [
    { k: 'ent', t: 'Empresarial', en: 'Enterprise', q: '<strong>Por quê</strong> e sob <strong>quais regras</strong>: objetivos, papéis, processos e políticas, como a LGPD.' },
    { k: 'inf', t: 'Informacional', en: 'Information', q: '<strong>Quais informações</strong>: grãos, objetos e invariantes (estoque nunca negativo), ainda sem falar de tecnologia.' },
    { k: 'cmp', t: 'Computacional', en: 'Computational', q: '<strong>Quais funções</strong>: componentes de extração, transformação e carga, e as interfaces entre eles.' },
    { k: 'eng', t: 'Engenharia', en: 'Engineering', q: '<strong>Como distribuir</strong> com confiabilidade: particionamento, reprocessamento, tolerância a falhas.' },
    { k: 'tec', t: 'Tecnologia', en: 'Technology', q: '<strong>Com quais ferramentas</strong> e a que custo: Python, Spark, DuckDB, ClickHouse, nuvem.' }
  ];

  var REPAIRS = [
    { k: 'obj', label: 'Objetivo', vp: 'Empresarial',
      broken: '“Melhorar a gestão de estoque com dados”',
      fixed: 'Reduzir a falta semanal de medicamentos de uso contínuo nas 6 lojas',
      diag: 'Esta frase serve para qualquer empresa do planeta. Não tem direção mensurável nem escopo: daqui a três meses, ninguém saberá dizer se foi atingida.',
      ask: 'Qual versão deixa a cadeia verificável?',
      opts: [
        { t: 'Migrar os CSVs do ERP para Spark até sexta', ok: false, fb: 'Isso é um <strong>meio técnico</strong>, do ponto de vista de Tecnologia. Pode até ser necessário, mas não diz o que melhora para quem precisa do remédio.' },
        { t: 'Reduzir a falta semanal de medicamentos de uso contínuo nas 6 lojas', ok: true, fb: '<strong>Elo selado.</strong> Direção (reduzir), escopo (uso contínuo, 6 lojas) e algo que dá para medir semana a semana.' },
        { t: 'Tornar a rede uma referência em cultura de dados', ok: false, fb: 'Soa ambicioso, mas continua <strong>inverificável</strong>: sem métrica, sem escopo, sem prazo.' }
      ] },
    { k: 'kpi', label: 'KPI', vp: 'Informacional',
      broken: '“Coluna on_hand do ERP”',
      fixed: 'Taxa semanal de ruptura · proporção de 0 a 1 · semanal',
      diag: '<span class="c11-code">on_hand</span> é a quantidade em estoque num instante: matéria-prima, não indicador. Falta fórmula, unidade e periodicidade.',
      ask: 'Qual destes é o KPI de verdade?',
      opts: [
        { t: 'Média de on_hand por loja', ok: false, fb: 'Uma média alta pode esconder vários dias zerados. Mede volume, não falta, e ainda não tem periodicidade.' },
        { t: 'Soma de on_hand das 6 lojas', ok: false, fb: 'O estoque total pode estar ótimo enquanto Santos está sem Losartana. A soma apaga exatamente o que a decisão precisa ver.' },
        { t: 'Taxa semanal de ruptura = produto-loja-dias com on_hand = 0 ÷ produto-loja-dias observados', ok: true, fb: '<strong>Elo selado.</strong> Fórmula explícita, unidade (proporção de 0 a 1) e periodicidade (semanal), amarrada ao objetivo.' }
      ] },
    { k: 'grain', label: 'Grão', vp: 'Informacional',
      broken: '1 linha por (loja, produto, dia), mas a carga veio com chaves repetidas',
      fixed: '1 linha por (loja, produto, dia) · chave única testada a cada carga',
      diag: 'A especificação promete 1 linha por (loja, produto, dia). Esta é a carga que chegou ontem. <strong>Clique na linha que quebra a promessa.</strong>',
      ask: 'Como selar o grão?',
      opts: [
        { t: 'Excluir a loja JUN-04 da análise', ok: false, fb: 'Esconde o problema e tira do painel justamente uma loja que pode estar em ruptura.' },
        { t: 'Declarar a invariante “(loja, produto, dia) é único” e deduplicar pela chave, com o reenvio mais recente vencendo', ok: true, fb: '<strong>Elo selado.</strong> A invariante vira teste automático: um reenvio duplicado é barrado antes de chegar ao KPI.' },
        { t: 'Deixar como está: é só uma linha', ok: false, fb: 'Cada reenvio repete dias inteiros. A taxa fica inflada em silêncio, e compras pede remédio que não precisava.' }
      ] }
  ];
  var GRAIN_ROWS = [
    ['CMP-01', 'Losartana 50 mg', '03/11', '14'],
    ['JUN-04', 'Losartana 50 mg', '03/11', '0'],
    ['JUN-04', 'Metformina 850 mg', '03/11', '22'],
    ['JUN-04', 'Losartana 50 mg', '03/11', '0'],
    ['STS-02', 'Losartana 50 mg', '03/11', '0']
  ];
  var GRAIN_DUP = { 1: true, 3: true };

  M8.STAGES['comp-1-1-chain'] = function render(container, ctx) {
    var state = pick(ctx && ctx.state, ['dikw', 'chain', 'repair-lab'], 'chain');

    return mountStage(container, ctx, function (T) {
      /* ── dikw ── */
      if (state === 'dikw') {
        var D = { mode: 'data', step: T.isStatic ? 3 : 1 };
        var preview = null;
        var drawDikw = function () {
          var v = preview || D;
          var hip = v.mode === 'hippo';
          var labels = ['Dado', 'Informação', 'Decisão'];
          var rail = '';
          labels.forEach(function (l, i) {
            var n = i + 1, cls = 'st';
            if (hip) cls += n === 3 ? ' bad' : '';
            else if (n <= v.step) cls += ' on';
            rail += '<div class="' + cls + '"><i>' + n + '</i>' + l + '</div>';
            if (n < 3) rail += '<div class="cn' + (hip ? ' bad' : (n < v.step ? ' on' : '')) + '">' + ic(hip ? 'arrowL' : 'arrowR') + '</div>';
          });
          var spec;
          if (hip) {
            spec = '<div class="act bad">' + ic('user', 'lg') + '<div><strong>“Conheço essa paciente. Alta amanhã.”</strong><small>Chefe de plantão: a opinião mais bem paga da sala decide primeiro.</small></div></div>' +
              '<div class="val ignored">39,2 °C</div>' +
              '<div class="cap">Depois, pede-se um número que confirme o que já foi decidido. O dado que contraria vira ruído.</div>';
          } else {
            var ctxTags = ['Paciente Ana', 'Leito 12', '14h', '2º dia após a cirurgia'];
            spec = (v.step === 1 ? '<div class="ask"><span>De quem?</span><span>Em qual unidade?</span><span>Quando?</span></div>' : '') +
              '<div class="val">39,2' + (v.step >= 2 ? '<span class="u">°C</span>' : '') + '</div>' +
              (v.step >= 2 ? '<div class="ctx">' + ctxTags.map(function (c, i) { return '<span style="animation-delay:' + (i * 90) + 'ms">' + c + '</span>'; }).join('') + '</div>' : '') +
              (v.step === 1 ? '<div class="cap">Um número solto. Pode ser temperatura, glicemia ou o preço de alguma coisa.</div>' : '') +
              (v.step === 2 ? '<div class="cap">Com unidade, pessoa e hora, o mesmo número vira <strong>informação</strong>.</div>' : '') +
              (v.step === 3 ? '<div class="act ok">' + ic('zap', 'lg') + '<div><strong>Iniciar o protocolo de infecção agora.</strong><small>Conhecimento: febre persistente há 48h no pós-operatório, cruzada com o protocolo do hospital, vira uma ação clara.</small></div></div>' : '');
          }
          var controls = hip || T.isStatic ? '' :
            '<div class="c11-row c11-between"><button type="button" class="c11-btn" data-c11="back"' + (D.step <= 1 ? ' disabled' : '') + '>' + ic('prev') + 'Voltar</button>' +
            (D.step < 3 ? '<button type="button" class="c11-btn primary" data-c11="fwd">Próximo degrau' + ic('next') + '</button>'
              : '<button type="button" class="c11-btn" data-c11="restart">' + ic('reset') + 'Recomeçar</button>') + '</div>';
          T.root('', '<div class="c11-row c11-between">' + seg('mode', [['data', 'Orientada a dados'], ['hippo', 'Por HiPPO']], v.mode) +
            '<span class="c11-muted" style="font-size:11.5px">' + (hip ? 'A seta se inverte: decisão antes da evidência' : 'Degrau ' + v.step + ' de 3') + '</span></div>' +
            '<div class="c11-rail">' + rail + '</div>' +
            '<div class="c11-spec">' + spec + '</div>' + controls);
        };
        var go = function (d) {
          var n = Math.max(1, Math.min(3, D.step + d));
          if (n === D.step) return false;
          D.step = n; drawDikw();
          if (n === 3) T.done();
          return true;
        };
        T.on('mode', function (b) { D.mode = b.getAttribute('data-v'); drawDikw(); });
        T.on('fwd', function () { go(1); });
        T.on('back', function () { go(-1); });
        T.on('restart', function () { D.step = 1; drawDikw(); });
        T.expose({
          sync: function (k) {
            if (T.isStatic) return;
            if (k === 's1' || k === 's2' || k === 's3') preview = { mode: 'data', step: +k.charAt(1) };
            else if (k === 'hippo') preview = { mode: 'hippo', step: D.step };
            else preview = null;
            drawDikw();
          },
          onKey: function (e) {
            if (T.isStatic || D.mode !== 'data' || e.metaKey || e.ctrlKey || e.altKey) return false;
            if (e.key === 'ArrowRight') return go(1);
            if (e.key === 'ArrowLeft') return go(-1);
            return false;
          }
        });
        drawDikw();
        return;
      }

      /* ── chain (traceability + RM-ODP) ── */
      if (state === 'chain') {
        var C = { dir: 'ltr', sel: 'obj', odp: null };
        var P = null, wave = false;
        var drawChain = function () {
          var v = P ? Object.assign({}, C, P) : C;
          var parts = [];
          var order = v.dir === 'ltr' ? [0, 1, 2, 3, 4] : [4, 3, 2, 1, 0];
          CHAIN.forEach(function (n, i) {
            var cls = 'c11-node';
            if (v.odp) cls += (v.odp === 'why' ? (n.odp === 'ent' || n.odp === 'inf') : n.odp === v.odp) ? ' lit' : ' ghost';
            else if (n.k === v.sel) cls += ' sel';
            if (wave) cls += ' wave';
            parts.push('<button type="button" class="' + cls + '" data-c11="node" data-k="' + n.k + '" aria-pressed="' + (!v.odp && n.k === v.sel) + '" style="animation-delay:' + (order.indexOf(i) * 140) + 'ms">' +
              '<span class="vp">' + n.vp + '</span><span class="ttl">' + ic(n.icon) + n.t + '</span><span class="ex">' + n.ex + '</span></button>');
            if (i < CHAIN.length - 1) parts.push('<div class="c11-link on" aria-hidden="true">' + ic(v.dir === 'ltr' ? 'arrowR' : 'arrowL') + '</div>');
          });
          var detail;
          if (v.odp) {
            var o = v.odp === 'why' ? null : byK(ODP, v.odp);
            detail = o
              ? '<div class="c11-card c11-rise"><div class="c11-eyebrow">Ponto de vista ' + o.t + ' · ' + o.en + '</div><p style="margin:7px 0 0;font-size:13px;line-height:1.55">' + o.q + '</p>' +
                (o.k === 'ent' || o.k === 'inf' ? '' : '<p class="c11-muted" style="margin:7px 0 0;font-size:12px">Nenhum elo da cadeia mora aqui: são decisões de <em>como</em>, que só fazem sentido depois de objetivo e grão estarem claros.</p>') + '</div>'
              : '<div class="c11-card c11-rise"><div class="c11-eyebrow">Empresarial + Informacional</div><p style="margin:7px 0 0;font-size:13px;line-height:1.55">Os dois primeiros pontos de vista respondem <strong>por quê</strong> e <strong>o quê</strong>. Objetivo, pergunta, KPI e grão moram aqui, antes de qualquer escolha de ferramenta.</p></div>';
          } else {
            var n = byK(CHAIN, v.sel);
            detail = '<div class="c11-card c11-rise"><dl class="c11-detail">' +
              '<dt>Elo</dt><dd><strong>' + n.t + '</strong> · ponto de vista ' + n.vp + '</dd>' +
              '<dt>Na farmácia</dt><dd>' + n.full + '</dd>' +
              '<dt>' + (v.dir === 'ltr' ? 'Teste do elo' : 'Lendo de volta') + '</dt><dd>' + (v.dir === 'ltr' ? n.test : n.back) + '</dd>' +
              (n.anat && v.dir === 'ltr' ? '<dt></dt><dd><div class="c11-anat">' + n.anat.map(function (a) { return '<span><small>' + a[0] + '</small>' + a[1] + '</span>'; }).join('') + '</div></dd>' : '') +
              '</dl></div>';
          }
          T.root('', '<div class="c11-row c11-between">' + seg('dir', [['ltr', ic('arrowR') + 'Da decisão à tabela'], ['rtl', ic('arrowL') + 'Da tabela à decisão']], v.dir) +
            '<span class="c11-legend"><span>' + (v.dir === 'ltr' ? '<b style="color:var(--mat)">traduz em</b> · cada elo aterrissa no próximo' : '<b style="color:var(--mat)">serve a</b> · cada elo justifica o anterior') + '</span></span></div>' +
            '<div class="c11-chain">' + parts.join('') + '</div>' +
            '<div><div class="c11-eyebrow" style="margin-bottom:7px;color:var(--text-muted)">RM-ODP · cinco pontos de vista</div><div class="c11-odp">' + ODP.map(function (o) {
              return '<button type="button" class="' + (o.k === 'ent' || o.k === 'inf' ? 'why' : '') + '" data-c11="odp" data-k="' + o.k + '" aria-pressed="' + (v.odp === o.k || (v.odp === 'why' && (o.k === 'ent' || o.k === 'inf'))) + '">' + o.t + '</button>';
            }).join('') + '</div><div class="c11-odp-cap"><span>Por quê e o quê</span><span>Como</span></div></div>' + detail);
          wave = false;
        };
        T.on('dir', function (b) { var d = b.getAttribute('data-v'); if (d !== C.dir) { C.dir = d; wave = !T.reduced; } drawChain(); });
        T.on('node', function (b) { C.sel = b.getAttribute('data-k'); C.odp = null; drawChain(); });
        T.on('odp', function (b) { var k = b.getAttribute('data-k'); C.odp = C.odp === k ? null : k; drawChain(); });
        T.expose({
          sync: function (k) {
            if (T.isStatic) return;
            if (k === 'ltr' || k === 'rtl') { P = { dir: k }; wave = !T.reduced && k !== C.dir; }
            else if (k === 'kpi' || k === 'grain' || k === 'obj' || k === 'tab') P = { sel: k, odp: null };
            else if (k === 'odp-why') P = { odp: 'why' };
            else if (k === 'odp-how') P = { odp: 'tec' };
            else P = null;
            drawChain();
          }
        });
        drawChain();
        return;
      }

      /* ── repair lab ── */
      var R = { fixed: {}, active: 'obj', wrong: {}, okMsg: {}, grainPhase: 'spot', miss: null, just: null };
      if (T.isStatic) { R.fixed = { obj: true, kpi: true, grain: true }; R.active = null; R.grainPhase = 'fix'; }
      var allFixed = function () { return R.fixed.obj && R.fixed.kpi && R.fixed.grain; };
      var seal = function (k, extra) {
        var f = !!R.fixed[k];
        return '<span class="c11-seal ' + (f ? 'fixed' : 'broken') + (f && R.just === k ? ' snap' : '') + (extra || '') + '">' + ic(f ? 'check' : 'unlink') + '</span>';
      };
      var optsHtml = function (rp) {
        var done = !!R.fixed[rp.k];
        return '<div class="c11-opts">' + rp.opts.map(function (o, i) {
          var cls = 'c11-opt';
          if (done && o.ok) cls += ' ok';
          else if (!done && R.wrong[rp.k] === i) cls += ' bad';
          return '<button type="button" class="' + cls + '" data-c11="opt" data-k="' + rp.k + '" data-i="' + i + '"' + (done ? ' disabled' : '') + '><span class="k">' + 'ABC'.charAt(i) + '</span><span>' + o.t + '</span></button>';
        }).join('') + '</div>';
      };
      var fbHtml = function (rp) {
        if (R.fixed[rp.k]) return '<div class="c11-fb ok c11-rise">' + ic('check') + '<div>' + rp.opts.filter(function (o) { return o.ok; })[0].fb + '</div></div>';
        if (R.wrong[rp.k] != null) return '<div class="c11-fb bad c11-rise">' + ic('x') + '<div>' + rp.opts[R.wrong[rp.k]].fb + '</div></div>';
        return '';
      };
      var grainTable = function () {
        return '<div class="c11-card" style="padding:4px 6px"><table class="c11-mini"><thead><tr><th>loja</th><th>produto</th><th>dia</th><th>on_hand</th></tr></thead><tbody>' +
          GRAIN_ROWS.map(function (r, i) {
            var cls = (R.grainPhase === 'fix' && GRAIN_DUP[i]) ? 'dup' : (R.miss === i ? 'miss' : '');
            return '<tr class="' + cls + '">' + r.map(function (c) {
              return '<td><button type="button" data-c11="row" data-i="' + i + '"' + (R.grainPhase === 'fix' ? ' disabled' : '') + '>' + c + '</button></td>';
            }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      };
      var benchHtml = function () {
        if (!R.active) return '';
        var rp = byK(REPAIRS, R.active);
        var next = REPAIRS.filter(function (x) { return !R.fixed[x.k]; })[0];
        var nextBtn = R.fixed[rp.k] && next ? '<div><button type="button" class="c11-btn primary" data-c11="open" data-k="' + next.k + '">Abrir o próximo selo' + ic('next') + '</button></div>' : '';
        var body;
        if (rp.k === 'grain') {
          body = '<div class="diag">' + rp.diag + '</div>' + grainTable();
          if (R.grainPhase === 'spot') {
            if (R.miss != null) body += '<div class="c11-fb bad c11-rise">' + ic('x') + '<div>Essa linha é única: nenhuma outra tem a mesma loja, o mesmo produto e o mesmo dia.</div></div>';
          } else {
            body += '<div class="c11-math c11-rise"><div><span class="k">Taxa real · JUN-04 · Losartana</span><div class="v ok">1 ÷ 7 = 0,14</div><small>um dia sem estoque numa semana de sete</small></div>' +
              '<div><span class="k">Taxa com a linha repetida</span><div class="v bad">2 ÷ 8 = 0,25</div><small>o mesmo dia contado duas vezes</small></div></div>' +
              '<div class="c11-muted" style="font-size:12px">Quase o dobro, sem que nenhum remédio a mais tenha faltado. Ninguém vê o erro: o painel só mostra um número maior.</div>' +
              '<div class="ask">' + rp.ask + '</div>' + optsHtml(rp) + fbHtml(rp);
          }
        } else {
          body = '<div class="diag">' + rp.diag + '</div><div class="ask">' + rp.ask + '</div>' + optsHtml(rp) + fbHtml(rp);
        }
        return '<div class="c11-card c11-bench c11-rise" data-k="' + rp.k + '"><div class="c11-row" style="gap:8px">' + seal(rp.k) +
          '<div><div class="c11-eyebrow">Selo · ' + rp.label + '</div></div></div>' + body + nextBtn + '</div>';
      };
      var drawRepair = function () {
        var count = REPAIRS.filter(function (x) { return R.fixed[x.k]; }).length;
        var rows = REPAIRS.map(function (rp) {
          var f = !!R.fixed[rp.k];
          return '<button type="button" class="c11-srow" data-c11="open" data-k="' + rp.k + '" aria-pressed="' + (R.active === rp.k) + '">' + seal(rp.k) +
            '<span class="lb"><b>' + rp.label + '</b><small>' + rp.vp + '</small></span>' +
            '<span class="vl ' + (f ? 'fixed' : 'broken') + '">' + (f ? rp.fixed : rp.broken) + '</span><span class="chev">' + ic('next') + '</span></button>';
        }).join('');
        var final = allFixed()
          ? '<div class="c11-fb ok c11-rise">' + ic('link') + '<div><strong>Cadeia selada.</strong> Objetivo verificável → KPI com fórmula, unidade e periodicidade → grão único e testado. Agora qualquer número do painel pode ser rastreado até a decisão que o justifica.</div></div>'
          : '';
        T.root('', head('Especificação · projeto de ruptura', count === 3 ? 'Três elos selados' : 'Três falhas escondidas',
          '<span class="c11-row" style="gap:8px"><span class="c11-seals">' + REPAIRS.map(function (x) { return seal(x.k); }).join('') + '</span><span class="c11-muted" style="font-size:11.5px">' + count + ' de 3</span></span>') +
          '<div class="c11-spec-list">' + rows + '</div>' + final + benchHtml());
        R.just = null;
      };
      var fix = function (k) {
        R.fixed[k] = true; R.just = k; R.wrong[k] = null;
        if (allFixed()) T.done();
      };
      T.on('open', function (b) { R.active = b.getAttribute('data-k'); R.miss = null; drawRepair(); });
      T.on('opt', function (b) {
        var k = b.getAttribute('data-k'), i = +b.getAttribute('data-i');
        var rp = byK(REPAIRS, k);
        if (R.fixed[k]) return;
        if (rp.opts[i].ok) fix(k); else R.wrong[k] = i;
        drawRepair();
      });
      T.on('row', function (b) {
        var i = +b.getAttribute('data-i');
        if (GRAIN_DUP[i]) { R.grainPhase = 'fix'; R.miss = null; }
        else R.miss = i;
        drawRepair();
      });
      drawRepair();
    });
  };
  M8.STAGES['comp-1-1-chain'].figureHeight = 'auto';

  /* ══════════════════ STAGE 2 · comp-1-1-dlm ══════════════════ */
  var PHASES = [
    { k: 'col', pt: 'Coleta', en: 'Collection', icon: 'inbox' },
    { k: 'arm', pt: 'Armazenamento', en: 'Storage', icon: 'db' },
    { k: 'pro', pt: 'Processamento', en: 'Processing', icon: 'gear' },
    { k: 'uso', pt: 'Uso', en: 'Usage', icon: 'chart' },
    { k: 'arq', pt: 'Arquivamento', en: 'Archival', icon: 'archive' },
    { k: 'des', pt: 'Descarte', en: 'Disposal', icon: 'trash' }
  ];
  var PASSPORT = [
    { phase: 'pro', icon: 'gear', short: 'Deduplicar e retirar o CPF',
      txt: 'Um script remove os reenvios duplicados da loja de Jundiaí, troca a vírgula decimal por ponto e retira a coluna <span class="c11-code">cpf</span> antes da análise.',
      ok: '<strong>Processamento.</strong> Deduplicar, padronizar e retirar dado pessoal transformam o bruto em confiável.',
      hints: { des: 'Retirar a coluna de CPF numa transformação é minimizar, não descartar: o registro continua existindo, só que sem o dado pessoal.', uso: 'Ninguém decidiu nada ainda: o dado está sendo preparado para ser usado.' },
      hint: 'Limpar, padronizar e mascarar são verbos de transformação.' },
    { phase: 'col', icon: 'cart', short: 'Venda nasce no caixa',
      txt: 'O caixa da loja de Campinas registra a venda de uma caixa de Losartana às 14h22 e gera o cupom.',
      ok: '<strong>Coleta.</strong> O dado nasce aqui. Já nesta fase importam a origem e a base legal para tratá-lo.',
      hints: { arm: 'Ainda não há o que guardar: o fato acabou de nascer no caixa. Isso é captura.', pro: 'Nada foi limpo nem transformado: o cupom acabou de ser gerado.' },
      hint: 'O dado está nascendo ou entrando na organização agora?' },
    { phase: 'arq', icon: 'archive', short: 'Parquet em camada fria',
      txt: 'Pedidos de um e-commerce feitos em 2017 e 2018 saem do banco analítico rápido e viram arquivos Parquet num armazenamento barato, para auditorias futuras.',
      ok: '<strong>Arquivamento.</strong> Do quente e caro para o frio e barato: o dado envelheceu, mas ainda precisa existir.',
      hints: { des: 'Nada foi eliminado: os pedidos continuam guardados para consulta rara. Isso é arquivar.', arm: 'Já estava armazenado. O que mudou foi a camada: saiu do dia a dia porque envelheceu.' },
      hint: 'O dado envelheceu, mas ainda precisa existir.' },
    { phase: 'uso', icon: 'chart', short: 'Pedido de compra ajustado',
      txt: 'Na segunda, às 8h, a diretora de compras abre o painel e aumenta em 20% o pedido de medicamentos de uso contínuo para Santos.',
      ok: '<strong>Uso.</strong> O momento em que o dado gera valor: virou decisão de compra.',
      hints: { pro: 'O dado já está pronto. Aqui alguém agiu com base nele: isso é uso.' },
      hint: 'Teve decisão? Então o dado está gerando valor.' },
    { phase: 'arm', icon: 'lock', short: 'Bucket criptografado',
      txt: 'O arquivo bruto do dia é gravado num bucket criptografado, que só a equipe de plataforma consegue acessar.',
      ok: '<strong>Armazenamento.</strong> Guardar com criptografia, réplica e controle de acesso: território do <em>data custodian</em>.',
      hints: { arq: 'Arquivar é tirar do dia a dia o que já envelheceu. Este arquivo acabou de chegar e ainda será processado.', col: 'A coleta já aconteceu no caixa. Agora a questão é onde e como guardar com segurança.' },
      hint: 'Repare em bucket, criptografado e acesso: o foco é guardar com segurança.' },
    { phase: 'des', icon: 'trash', short: 'Eliminação documentada',
      txt: 'Terminado o prazo legal e sem finalidade ativa, um job documentado elimina de vez os dados pessoais de clientes inativos.',
      ok: '<strong>Descarte.</strong> Planejado e registrado, cumpre a LGPD (necessidade e eliminação) e reduz custo e risco de vazamento.',
      hints: { arq: 'Arquivar mantém o dado guardado para consulta rara. Aqui ele deixou de existir.' },
      hint: 'O dado deixou de existir. Qual fase encerra o ciclo?' }
  ];

  var TTL_DOTS = 36;
  function ttlPos(y) { return ((y - 2015.5) / (2027.3 - 2015.5)) * 100; }
  function ttlDot(i, clock) {
    var y = clock === 'B' ? 2016.7 + ((i * 37) % 36) / 36 * 2.1 : 2026.3 + ((i * 13) % 36) / 36 * 0.55;
    return ttlPos(y).toFixed(2) + '%';
  }

  var CYCLES = {
    data: { name: 'Ciclo de Vida dos Dados', en: 'Data Lifecycle Management · DLM', q: 'O que acontece com o ativo dado, do nascimento ao fim?',
      steps: ['Coleta', 'Armazenamento', 'Processamento', 'Uso', 'Arquivamento', 'Descarte'], on: [0, 1, 2, 3, 4, 5],
      fact: 'É o único dos três com <strong>Arquivamento e Descarte</strong> como fases próprias. É a visão de governança: quem responde pelo dado, por quanto tempo guardar, quando eliminar.',
      who: 'Governança, data owners e stewards, jurídico' },
    an: { name: 'Ciclo de Vida da Análise', en: 'Data Analytics Lifecycle', q: 'Como uma pergunta de negócio vira insight testado e em produção?',
      steps: ['Descoberta do problema', 'Preparação', 'Planejamento do modelo', 'Construção', 'Comunicação', 'Operacionalização'], loop: true, on: [2, 3],
      fact: '<strong>Iterativo:</strong> um achado na construção do modelo pode mandar de volta à preparação. Vive dentro de Processamento e Uso.',
      who: 'Cientistas de dados, analistas de BI, áreas de negócio' },
    eng: { name: 'Ciclo da Engenharia de Dados', en: 'Data Engineering Lifecycle · Reis & Housley', q: 'Quais estágios técnicos movem e sustentam o dado?',
      steps: ['Geração', 'Ingestão', 'Armazenamento', 'Transformação', 'Entrega'], on: [0, 1, 2, 3],
      fact: 'Estágios técnicos atravessados por <strong>correntes transversais</strong>: segurança, gestão de dados, DataOps, arquitetura, orquestração e engenharia de software.',
      who: 'Engenharia de dados e de plataforma' }
  };
  var DISC_STEPS = [
    { t: 'Definir a necessidade', d: 'Antes de abrir qualquer arquivo: qual pergunta de negócio, qual grão esperado, quais invariantes precisam valer.', out: 'Taxa semanal de ruptura por loja · 1 linha por (loja, produto, dia) · estoque nunca negativo.' },
    { t: 'Identificar as fontes', d: 'Inventário: caixa, ERP de estoque, notas de fornecedor. Quantas linhas, quais tipos, qual período cada uma cobre?', out: 'Achado: o extrato de estoque cobre só duas semanas. Não dá para prometer sazonalidade anual.' },
    { t: 'Coletar uma amostra', d: 'Extrair preservando os tipos e as datas reais, sem tocar no original.', out: 'Amostra de uma semana das seis lojas, com a carga original intacta.' },
    { t: 'Explorar e perfilar', d: 'Grão único? Nulos com padrão? Linhas órfãs? A amostra abaixo esconde três anomalias. Clique em cada uma.' },
    { t: 'Interpretar e agir', d: 'Cada achado registrado vira regra oficial do pipeline versionado, testável e visível para todos. E a etapa 5 realimenta a 1: descoberta é iterativa.' }
  ];
  var DISC_ROWS = [
    ['CMP-01', 'P-102 · Losartana', 'seg 03/11', '14', null],
    ['JUN-04', 'P-102 · Losartana', 'sex 07/11', 'nulo', 'null'],
    ['SOR-03', 'P-999 · ?', 'sex 07/11', '6', 'orphan'],
    ['STS-02', 'P-205 · Metformina', 'sex 07/11', '0', 'dup'],
    ['STS-02', 'P-205 · Metformina', 'sex 07/11', '0', 'dup'],
    ['BAU-05', 'P-102 · Losartana', 'sex 07/11', '31', null]
  ];
  var ANOM = {
    'null': { test: 'completude', found: '<span class="c11-code">on_hand</span> nulo na JUN-04 às sextas', rule: 'Nulo = “não contado”: nunca imputar zero; alertar a loja',
      patch: 'Trocar o nulo por 0 no notebook transforma “não contei” em “acabou”: a ruptura de Jundiaí sobe sem motivo, e ninguém saberá por quê.' },
    orphan: { test: 'consistência', found: 'produto <span class="c11-code">P-999</span> não existe no catálogo', rule: 'Quarentena com motivo <span class="c11-code">orphan_product</span>',
      patch: 'Apagar a linha no notebook some com a evidência: a próxima carga traz o mesmo órfão e ninguém investiga a origem.' },
    dup: { test: 'grão', found: '(STS-02, P-205, 07/11) aparece 2 vezes', rule: 'Deduplicar pela chave; o reenvio mais recente vence',
      patch: 'Remover a cópia à mão resolve hoje, só no seu notebook. Amanhã o reenvio volta, e o pipeline oficial continua contando em dobro.' }
  };

  M8.STAGES['comp-1-1-dlm'] = function render(container, ctx) {
    var state = pick(ctx && ctx.state, ['passport-lab', 'ttl-lab', 'cycles-discovery'], 'passport-lab');

    return mountStage(container, ctx, function (T) {
      /* ── passport lab ── */
      if (state === 'passport-lab') {
        var L = { i: 0, solved: {}, wrong: null, wrongKey: null, just: null, finished: false, rise: true };
        if (T.isStatic) { PASSPORT.forEach(function (s) { L.solved[s.phase] = s; }); L.finished = true; }
        var track = function () {
          return '<div class="c11-track">' + PHASES.map(function (p, i) {
            var s = L.solved[p.k];
            var cls = 'c11-st' + (s ? ' ok' : '') + (L.just === p.k ? ' just' : '') + (L.wrongKey === p.k ? ' bad' : '');
            return '<button type="button" class="' + cls + '" data-c11="place" data-k="' + p.k + '"' + (L.finished ? ' disabled' : '') + '>' +
              '<span class="dot">' + ic(s ? 'check' : p.icon, 'lg') + '<span class="num">' + (i + 1) + '</span></span><span class="pt">' + p.pt + '</span><span class="en">' + p.en + '</span>' +
              '<span class="stamp">' + (s ? s.short : '') + '</span></button>';
          }).join('') + '</div>';
        };
        var drawPass = function () {
          var n = Object.keys(L.solved).length;
          var dots = '<div class="c11-dots">' + PASSPORT.map(function (s, i) { return '<i class="' + (L.solved[s.phase] ? 'done' : (i === L.i && !L.finished ? 'on' : '')) + '"></i>'; }).join('') + '</div>';
          var html;
          if (L.finished) {
            html = head('Passaporte do dado', 'O mapa completo do ciclo', dots) + track() +
              '<div class="c11-fb ok c11-rise">' + ic('check') + '<div><strong>Seis estações, seis carimbos.</strong> Coleta → Armazenamento → Processamento → Uso → Arquivamento → Descarte, com governança, segurança e LGPD atravessando todas. Repare nas duas últimas: arquivar guarda barato para consulta rara; descartar elimina de vez.</div></div>' +
              (T.isStatic ? '' : '<div><button type="button" class="c11-btn" data-c11="restart">' + ic('reset') + 'Carimbar de novo</button></div>');
          } else {
            var s = PASSPORT[L.i];
            var solvedNow = !!L.solved[s.phase];
            var fb = solvedNow ? '<div class="c11-fb ok c11-rise">' + ic('check') + '<div>' + s.ok + '</div></div>'
              : (L.wrong ? '<div class="c11-fb bad c11-rise">' + ic('x') + '<div>' + L.wrong + '</div></div>' : '');
            html = head('Passaporte do dado', 'Em qual estação isto acontece?', dots) +
              '<div class="c11-evt' + (L.rise ? ' c11-rise' : '') + '"><span class="ico">' + ic(s.icon, 'lg') + '</span><div><div class="c11-eyebrow">Cartão ' + (L.i + 1) + ' de ' + PASSPORT.length + '</div><p>' + s.txt + '</p></div></div>' +
              track() + fb +
              (solvedNow ? '<div><button type="button" class="c11-btn primary" data-c11="next">' + (n === PASSPORT.length ? 'Ver o mapa completo' : 'Próximo cartão') + ic('next') + '</button></div>'
                : '<div class="c11-muted" style="font-size:11.5px">Clique na estação da esteira onde este momento acontece.</div>');
          }
          T.root('', html);
          L.just = null; L.rise = false;
        };
        T.on('place', function (b) {
          if (L.finished) return;
          var s = PASSPORT[L.i];
          if (L.solved[s.phase]) return;
          var k = b.getAttribute('data-k');
          if (k === s.phase) { L.solved[k] = s; L.just = k; L.wrong = null; L.wrongKey = null; }
          else {
            L.wrongKey = k;
            L.wrong = '<strong>Não é ' + byK(PHASES, k).pt + '.</strong> ' + ((s.hints && s.hints[k]) || s.hint);
            T.later(function () { L.wrongKey = null; drawPass(); }, 650);
          }
          drawPass();
        });
        T.on('next', function () {
          if (Object.keys(L.solved).length === PASSPORT.length) { L.finished = true; drawPass(); T.done(); return; }
          L.i += 1; L.wrong = null; L.wrongKey = null; L.rise = true; drawPass();
        });
        T.on('restart', function () { L = { i: 0, solved: {}, wrong: null, wrongKey: null, just: null, finished: false, rise: true }; drawPass(); });
        drawPass();
        return;
      }

      /* ── TTL lab (built once, updated in place so the dots can travel) ── */
      if (state === 'ttl-lab') {
        var TOTAL = 99433;
        var X = { clock: T.isStatic ? 'B' : 'A', bet: null, triedB: false, shown: T.isStatic ? 0 : TOTAL };
        var dotsHtml = '';
        for (var i = 0; i < TTL_DOTS; i++) dotsHtml += '<span class="od" style="left:' + ttlDot(i, X.clock) + ';top:' + (22 + (i % 5) * 17) + 'px"></span>';
        var winL = ttlPos(2025.93), winW = ttlPos(2026.93) - winL;
        var years = [2016, 2018, 2020, 2022, 2024, 2026].map(function (y) { return '<span class="yr" style="left:' + ttlPos(y) + '%">' + y + '</span>'; }).join('');
        var root = T.root('', head('Experimento · relógio do TTL', 'Mesmos pedidos, outro relógio') +
          '<div>' + seg('clock', [['A', ic('inbox') + 'Relógio A · <span class="c11-code">data_ingestao</span>'], ['B', ic('cart') + 'Relógio B · <span class="c11-code">data_da_compra</span>']], X.clock) + '</div>' +
          '<div class="c11-tl' + (X.clock === 'B' ? ' out' : '') + '" aria-hidden="true">' +
          '<span class="band" style="left:' + ttlPos(2016.7) + '%;width:' + (ttlPos(2018.8) - ttlPos(2016.7)) + '%"></span><span class="bandlab" style="left:' + ttlPos(2017.75) + '%">compras · 2016–2018</span>' +
          '<span class="win" style="left:' + winL + '%;width:' + winW + '%"><span>janela de 1 ano</span></span>' +
          '<span class="now" style="left:' + ttlPos(2026.93) + '%"></span>' +
          '<span class="axis"></span>' + years + dotsHtml + '</div>' +
          '<div class="c11-card"><div class="c11-count"><span class="big ok" data-r="num">' + fmtInt(X.shown) + '</span>' +
          '<div><div class="c11-muted" style="font-size:12px;margin-bottom:6px">pedidos sobrevivem na camada rápida</div><div class="c11-meter" data-r="meter"><i style="width:' + (X.shown / TOTAL * 100) + '%"></i></div></div></div></div>' +
          '<div class="c11-cfg" data-r="cfg"></div>' +
          '<div data-r="bet"></div><div data-r="fb" aria-live="polite"></div>');
        var q = function (r) { return root.querySelector('[data-r="' + r + '"]'); };
        var tl = root.querySelector('.c11-tl');
        var animTo = function (target) {
          var from = X.shown, t0 = null, dur = 750;
          var num = q('num');
          if (T.reduced) { X.shown = target; num.textContent = fmtInt(target); return; }
          var step = function (ts) {
            if (t0 == null) t0 = ts;
            var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
            X.shown = from + (target - from) * e;
            num.textContent = fmtInt(X.shown);
            if (p < 1) T.frame(step);
          };
          T.frame(step);
        };
        var paint = function (animate) {
          var b = X.clock === 'B';
          root.querySelectorAll('[data-c11="clock"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === X.clock)); });
          tl.classList.toggle('out', b);
          root.querySelectorAll('.od').forEach(function (d, i) { d.style.left = ttlDot(i, X.clock); });
          var num = q('num');
          num.className = 'big ' + (b ? 'bad' : 'ok');
          q('meter').className = 'c11-meter' + (b ? ' bad' : '');
          q('meter').firstChild.style.width = (b ? 0 : 100) + '%';
          if (animate) animTo(b ? 0 : TOTAL); else { X.shown = b ? 0 : TOTAL; num.textContent = fmtInt(X.shown); }
          q('cfg').innerHTML = 'retencao: <b>365 dias</b> · relogio: <b>' + (b ? 'data_da_compra' : 'data_ingestao') + '</b>';
          var bets = [['all', '99.433 · todos'], ['half', 'cerca de metade'], ['zero', '0 · nenhum']];
          q('bet').innerHTML = X.triedB || T.isStatic ? '' :
            '<div class="c11-bet"><span class="c11-muted" style="font-size:12px;margin-right:4px">Antes de trocar para o Relógio B, aposte: quantos sobram?</span>' +
            bets.map(function (x) { return '<button type="button" data-c11="bet" data-v="' + x[0] + '" aria-pressed="' + (X.bet === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
          var fb = '';
          if (b) {
            var betLine = X.bet ? (X.bet === 'zero' ? ' <strong>Sua aposta acertou.</strong>' : ' Sua aposta foi “' + (X.bet === 'all' ? 'todos' : 'cerca de metade') + '”: o relógio pesa mais do que parece.') : '';
            fb = '<div class="c11-fb bad c11-rise">' + ic('alert') + '<div><strong>Zero pedidos.</strong> Contada pela data da compra, nenhuma venda de 2016–2018 cai na janela que termina hoje. Uma palavra na configuração apagou o histórico inteiro.' + betLine + '</div></div>';
          } else if (X.triedB) {
            fb = '<div class="c11-fb mat c11-rise">' + ic('help') + '<div>De volta ao Relógio A, tudo reaparece. Nenhum dos dois é “o certo” por natureza: quem escolhe a janela e o relógio é o negócio, com jurídico e governança. O engenheiro só escreve a linha.</div></div>';
          }
          q('fb').innerHTML = fb;
        };
        T.on('clock', function (btn) {
          var c = btn.getAttribute('data-v');
          if (c === X.clock) return;
          X.clock = c;
          if (c === 'B' && !X.triedB) { X.triedB = true; T.done(); }
          paint(true);
        });
        T.on('bet', function (btn) { X.bet = btn.getAttribute('data-v'); paint(false); });
        T.expose({
          sync: function (k) {
            root.querySelectorAll('[data-c11="clock"]').forEach(function (x) { x.classList.toggle('hint', !!k && x.getAttribute('data-v') === k); });
          }
        });
        paint(false);
        return;
      }

      /* ── 3 cycles + data discovery ── */
      var V = { tab: 'cycles', cyc: 'data', step: 1, seen: { 1: true }, sel: null, patched: {}, logged: {}, order: [] };
      var cyclesView = function () {
        var c = CYCLES[V.cyc];
        var steps = c.steps.map(function (s, i) {
          return (i ? ic('arrowR') : '') + '<span class="s" style="animation-delay:' + (i * 60) + 'ms">' + s + '</span>';
        }).join('') + (c.loop ? ' ' + ic('loop') + '<span class="c11-muted" style="font-size:11.5px">volta atrás quando um achado pede</span>' : '');
        return '<div>' + seg('cyc', [['data', 'Dados'], ['an', 'Análise'], ['eng', 'Engenharia']], V.cyc) + '</div>' +
          '<div class="c11-card c11-cyc c11-rise"><div class="c11-eyebrow">' + c.name + ' · ' + c.en + '</div><p class="q">' + c.q + '</p>' +
          '<div class="c11-steps" style="margin-top:14px">' + steps + '</div></div>' +
          '<div><div class="c11-eyebrow" style="color:var(--text-muted);margin-bottom:7px">Onde ele vive, nas seis fases do dado</div><div class="c11-strip">' +
          PHASES.map(function (p, i) { return '<span class="' + (c.on.indexOf(i) >= 0 ? 'on' : '') + '">' + p.pt + '</span>'; }).join('') + '</div></div>' +
          '<div class="c11-fb mat">' + ic('search') + '<div>' + c.fact + ' <span class="c11-muted">Quem pensa assim: ' + c.who + '.</span></div></div>';
      };
      var logHtml = function () {
        var rows = V.order.map(function (k) { var a = ANOM[k]; return '<tr><td>' + a.test + '</td><td>' + a.found + '</td><td>' + a.rule + '</td></tr>'; }).join('');
        return '<div class="c11-card" style="padding:12px 14px"><div class="c11-row c11-between"><div class="c11-eyebrow">' + ic('book') + ' Data Quality Log</div><span class="c11-muted" style="font-size:11.5px">' + V.order.length + ' de 3 achados registrados</span></div>' +
          '<div style="overflow-x:auto;margin-top:8px"><table class="c11-log"><thead><tr><th>Teste</th><th>Achado</th><th>Vira regra do pipeline</th></tr></thead><tbody>' +
          (rows || '<tr class="empty"><td colspan="3">Nada registrado ainda. Encontre as anomalias na amostra da etapa 4.</td></tr>') + '</tbody></table></div></div>';
      };
      var discView = function () {
        var s = DISC_STEPS[V.step - 1];
        var pills = '<div class="c11-pills">' + DISC_STEPS.map(function (d, i) {
          return '<button type="button" data-c11="dstep" data-v="' + (i + 1) + '" class="' + (V.seen[i + 1] ? 'seen' : '') + '" aria-pressed="' + (V.step === i + 1) + '"><i>' + (i + 1) + '</i>' + d.t + '</button>';
        }).join('') + '</div>';
        var body = '<div class="c11-card c11-rise"><div class="c11-eyebrow">Etapa ' + V.step + ' de 5</div><h3 class="c11-h">' + s.t + '</h3><p style="margin:8px 0 0;font-family:var(--font-reading);font-size:13.5px;line-height:1.6;color:var(--text-secondary)">' + s.d + '</p>' +
          (s.out ? '<div class="c11-fb" style="margin-top:12px">' + ic('arrowR') + '<div>' + s.out + '</div></div>' : '') + '</div>';
        if (V.step === 4) {
          body += '<div class="c11-card" style="padding:4px 6px"><table class="c11-mini"><thead><tr><th>loja</th><th>produto</th><th>dia</th><th>on_hand</th></tr></thead><tbody>' +
            DISC_ROWS.map(function (r, i) {
              var a = r[4];
              var cls = a && V.logged[a] ? 'logged' : (V.sel && V.sel.i === i ? 'flag' : '');
              return '<tr class="' + cls + '">' + r.slice(0, 4).map(function (c) { return '<td><button type="button" data-c11="drow" data-i="' + i + '">' + c + '</button></td>'; }).join('') + '</tr>';
            }).join('') + '</tbody></table></div>';
          if (V.sel) {
            var a = V.sel.a ? ANOM[V.sel.a] : null;
            if (!a) body += '<div class="c11-fb c11-rise">' + ic('check') + '<div>Essa linha passa nos testes de grão, completude e consistência.</div></div>';
            else if (V.logged[V.sel.a]) body += '<div class="c11-fb ok c11-rise">' + ic('book') + '<div><strong>Registrado.</strong> ' + a.found + ' → vira regra: ' + a.rule + '.</div></div>';
            else {
              body += '<div class="c11-card c11-rise" style="display:flex;flex-direction:column;gap:10px"><div><div class="c11-eyebrow">Achado · teste de ' + a.test + '</div><div style="margin-top:4px;font-size:13px">' + a.found + '</div></div>' +
                '<div class="c11-row"><button type="button" class="c11-btn" data-c11="patch">' + ic('notebook') + 'Corrigir aqui no notebook</button><button type="button" class="c11-btn primary" data-c11="log">' + ic('book') + 'Registrar no Data Quality Log</button></div>' +
                (V.patched[V.sel.a] ? '<div class="c11-fb warn">' + ic('alert') + '<div>' + a.patch + '</div></div>' : '') + '</div>';
            }
          }
        }
        if (V.step >= 4) body += logHtml();
        if (V.step === 5 && V.order.length === 3) body += '<div class="c11-fb ok">' + ic('check') + '<div><strong>Exploração honesta:</strong> você mediu e registrou; nada foi consertado no escuro. Cada regra agora vive no pipeline, testável e visível para quem vier depois.</div></div>';
        var nav = '<div class="c11-row c11-between"><button type="button" class="c11-btn" data-c11="dprev"' + (V.step === 1 ? ' disabled' : '') + '>' + ic('prev') + 'Etapa anterior</button>' +
          (V.step < 5 ? '<button type="button" class="c11-btn primary" data-c11="dnext">Próxima etapa' + ic('next') + '</button>' : '<span></span>') + '</div>';
        return pills + body + nav;
      };
      var drawCyc = function () {
        T.root('', head('Ciclos & sondagem', V.tab === 'cycles' ? 'Três engrenagens, uma de cada vez' : 'Sondar o terreno antes de construir',
          seg('tab', [['cycles', '3 Ciclos'], ['discovery', 'Data Discovery']], V.tab)) +
          (V.tab === 'cycles' ? cyclesView() : discView()));
      };
      var goStep = function (n) { V.step = Math.max(1, Math.min(5, n)); V.seen[V.step] = true; V.sel = null; drawCyc(); };
      T.on('tab', function (b) { V.tab = b.getAttribute('data-v'); drawCyc(); });
      T.on('cyc', function (b) { V.cyc = b.getAttribute('data-v'); drawCyc(); });
      T.on('dstep', function (b) { goStep(+b.getAttribute('data-v')); });
      T.on('dnext', function () { goStep(V.step + 1); });
      T.on('dprev', function () { goStep(V.step - 1); });
      T.on('drow', function (b) { var i = +b.getAttribute('data-i'); V.sel = { i: i, a: DISC_ROWS[i][4] }; drawCyc(); });
      T.on('patch', function () { if (V.sel && V.sel.a) { V.patched[V.sel.a] = true; drawCyc(); } });
      T.on('log', function () {
        if (!V.sel || !V.sel.a || V.logged[V.sel.a]) return;
        V.logged[V.sel.a] = true; V.order.push(V.sel.a);
        if (V.order.length === 3) T.done();
        drawCyc();
      });
      drawCyc();
    });
  };
  M8.STAGES['comp-1-1-dlm'].figureHeight = 'auto';

  /* ══════════════════ STAGE 3 · comp-1-1-oltp-olap ══════════════════ */
  var DISK_ROWS = 8, DISK_COLS = 30, DISK_KEYS = { 3: 'estado', 7: 'valor' };
  var QUERIES = [
    { kind: 'oltp', icon: 'cart', t: 'Registrar a venda no caixa 3 de Campinas', d: 'Duas caixas de Dipirona; o cliente está esperando no balcão.', sql: 'INSERT INTO venda …',
      res: { oltp: ['ok', '3 ms · uma linha gravada de uma vez. ACID garante que o cliente não é cobrado duas vezes.'],
             olap: ['warn', 'O banco colunar abriria um arquivo por coluna para gravar uma única venda, e não foi feito para milhares de escritas concorrentes. O cliente fica esperando.'] } },
    { kind: 'olap', icon: 'chart', t: 'Vendas por estado nos últimos 5 anos', d: 'A diretoria quer a tendência regional para o planejamento anual.', sql: 'SELECT estado, SUM(valor) … GROUP BY estado',
      res: { oltp: ['bad', 'O banco do caixa varre cinco anos de cupons linha a linha, com as 30 colunas de cada um. Locks e CPU a 98%: os seis caixas congelam no sábado de manhã.'],
             olap: ['ok', 'Lê só estado e valor, comprimidos, em segundos. A fila do caixa nem percebe.'] } },
    { kind: 'oltp', icon: 'package', t: 'Baixar 1 unidade de Losartana do estoque após a venda', d: 'Uma linha, um produto, uma loja, agora.', sql: 'UPDATE estoque … WHERE produto_id = 102',
      res: { oltp: ['ok', '2 ms · o dado mora num único lugar (3FN), então a baixa acontece sem anomalia.'],
             olap: ['warn', 'Editar uma linha solta num banco colunar é caro e lento. Bancos analíticos preferem cargas em lote, não edições pontuais.'] } },
    { kind: 'olap', icon: 'gauge', t: 'Taxa semanal de ruptura das 6 lojas em 52 semanas', d: 'O KPI da equipe de compras, sobre milhões de posições de estoque.', sql: 'SELECT loja, AVG(on_hand = 0) … GROUP BY …',
      res: { oltp: ['bad', 'Agregar milhões de posições históricas no banco de produção disputa CPU e disco com as vendas. Caixas lentos, clientes indo embora.'],
             olap: ['ok', 'Varredura colunar de loja e on_hand, vetorizada. Exatamente o trabalho para o qual o OLAP existe.'] } },
    { kind: 'oltp', icon: 'user', t: 'Cliente atualiza o endereço de entrega no app', d: 'Um único registro precisa refletir a mudança imediatamente.', sql: 'UPDATE cliente … WHERE cliente_id = 8841',
      res: { oltp: ['ok', '2 ms · transação curta e isolada, visível na hora para o próximo pedido.'],
             olap: ['warn', 'O banco analítico recebe cargas periódicas: o endereço novo só apareceria na próxima carga, e o pedido sairia para o endereço antigo.'] } }
  ];

  M8.STAGES['comp-1-1-oltp-olap'] = function render(container, ctx) {
    var state = pick(ctx && ctx.state, ['disk-and-dispatch'], 'disk-and-dispatch');
    return mountStage(container, ctx, function (T) {
      var S = { tab: 'disk', mode: T.isStatic ? 'col' : 'row', lab: { i: 0, choice: null, score: 0, finished: false, log: [] } };
      var root = null;

      var diskView = function () {
        var cells = '';
        for (var r = 0; r < DISK_ROWS; r++) for (var c = 0; c < DISK_COLS; c++) {
          var k = DISK_KEYS[c] ? ' class="k"' : '';
          var delay = S.mode === 'row' ? r * 70 : 0;
          cells += '<i' + k + ' style="animation-delay:' + delay + 'ms"></i>';
        }
        var head2 = '';
        for (var h = 0; h < DISK_COLS; h++) head2 += '<span' + (DISK_KEYS[h] ? ' class="k"' : '') + '>' + (DISK_KEYS[h] || '') + '</span>';
        return '<div class="c11-row c11-between">' + seg('mode', [['row', ic('rows') + 'Row-store · OLTP'], ['col', ic('columns') + 'Column-store · OLAP']], S.mode) +
          '<span class="c11-muted" style="font-size:11.5px">Tabela de vendas · 30 colunas · 8 linhas de amostra</span></div>' +
          '<div class="c11-qcard" style="box-shadow:none"><span class="c11-eyebrow">Consulta · soma de vendas por estado</span><span class="c11-code" style="white-space:normal;align-self:flex-start">SELECT estado, SUM(valor) FROM vendas GROUP BY estado</span></div>' +
          '<div class="c11-card"><div class="c11-colhead" data-m="' + S.mode + '" style="margin-bottom:6px">' + head2 + '</div>' +
          '<div class="c11-disk" data-m="' + S.mode + '" role="img" aria-label="Blocos do disco lidos pela consulta">' + cells + '</div>' +
          '<div class="c11-muted" style="font-size:11px;margin-top:8px" data-r="layout"></div></div>' +
          '<div class="c11-card"><div class="c11-io"><span class="v" data-r="v"></span><div><div class="c11-meter" data-r="meter"><i style="width:100%"></i></div></div></div>' +
          '<p data-r="why" style="margin:10px 0 0;font-size:12.5px;line-height:1.55;color:var(--text-secondary)"></p></div>' +
          '<div class="c11-muted" style="font-size:11.5px">O preço do colunar: gravar uma venda solta toca 30 arquivos de coluna. Por isso o OLAP prefere cargas em lote.</div>';
      };
      var paintDisk = function () {
        var row = S.mode === 'row';
        var q = function (r) { return root.querySelector('[data-r="' + r + '"]'); };
        root.querySelectorAll('[data-c11="mode"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === S.mode)); });
        root.querySelector('.c11-disk').setAttribute('data-m', S.mode);
        root.querySelector('.c11-colhead').setAttribute('data-m', S.mode);
        q('layout').textContent = row ? 'No disco, cada linha é um bloco contíguo (faixas horizontais).' : 'No disco, cada coluna é um bloco contíguo (faixas verticais).';
        q('v').className = 'v ' + (row ? 'bad' : 'ok');
        q('v').textContent = row ? '100%' : '6,7%';
        var m = q('meter');
        m.className = 'c11-meter' + (row ? ' bad' : '');
        m.firstChild.style.width = row ? '100%' : '6.7%';
        m.firstChild.style.background = row ? '' : 'var(--mat)';
        q('why').innerHTML = row
          ? '<strong>30 de 30 colunas lidas.</strong> Para somar <span class="c11-code">valor</span> por <span class="c11-code">estado</span>, o disco lê cada linha inteira, CPF e endereço inclusive. Ótimo para gravar uma venda; péssimo para varrer cinco anos.'
          : '<strong>2 de 30 colunas lidas.</strong> Só <span class="c11-code">estado</span> e <span class="c11-code">valor</span> saem do disco. Valores parecidos lado a lado ainda comprimem muito, e a CPU processa blocos inteiros de uma vez (execução vetorizada).';
      };

      var tills = function (frozen) {
        var out = '';
        for (var i = 0; i < 6; i++) {
          var n = frozen ? 6 + (i * 3) % 4 : 1 + (i % 2), ppl = '';
          for (var j = 0; j < n; j++) ppl += '<i style="animation-delay:' + (j * 60) + 'ms"></i>';
          out += '<div class="c11-till"><span class="box">CX ' + (i + 1) + '</span><span class="ppl">' + ppl + '</span></div>';
        }
        return '<div class="c11-queue' + (frozen ? ' frozen' : '') + '">' + out + '</div>';
      };
      var dispatchView = function () {
        var lab = S.lab;
        if (lab.finished) {
          return '<div class="c11-card" style="padding:6px 10px"><table class="c11-res"><thead><tr><th>Carga de trabalho</th><th>Você mandou</th><th>Motor certo</th></tr></thead><tbody>' +
            QUERIES.map(function (qq, i) {
              var c = lab.log[i], good = c === qq.kind;
              return '<tr><td>' + qq.t + '</td><td style="font-weight:700;color:' + (good ? 'var(--c11-ok-tx)' : 'var(--c11-bad)') + '">' + (c || '').toUpperCase() + '</td><td>' + qq.kind.toUpperCase() + '</td></tr>';
            }).join('') + '</tbody></table></div>' +
            '<div class="c11-fb ok">' + ic('check') + '<div><strong>' + lab.score + ' de ' + QUERIES.length + ' no motor certo.</strong> Poucas linhas, escrita concorrente e ACID vão para o OLTP. Muitas linhas, leitura, agregação e histórico vão para o OLAP.</div></div>' +
            '<div><button type="button" class="c11-btn" data-c11="restart">' + ic('reset') + 'Despachar de novo</button></div>';
        }
        var qq = QUERIES[lab.i];
        var res = lab.choice ? qq.res[lab.choice] : null;
        var frozen = !!(res && res[0] === 'bad');
        var engine = function (kind, title, sub, icon) {
          var hit = lab.choice === kind && res ? ' hit-' + res[0] : '';
          return '<div class="c11-engine' + hit + '"><div class="hd">' + ic(icon, 'lg') + '<div><b>' + title + '</b><small>' + sub + '</small></div></div>' +
            '<button type="button" class="c11-btn' + (lab.choice ? '' : ' primary') + '" data-c11="send" data-v="' + kind + '"' + (lab.choice ? ' disabled' : '') + '>Mandar para ' + kind.toUpperCase() + ic('arrowR') + '</button></div>';
        };
        var dots = '<div class="c11-dots">' + QUERIES.map(function (x, i) { return '<i class="' + (i < lab.i ? 'done' : i === lab.i ? 'on' : '') + '"></i>'; }).join('') + '</div>';
        return '<div class="c11-qcard' + (lab.choice ? '' : ' c11-rise') + '"><div class="c11-row c11-between"><span class="c11-tag mat">' + ic(qq.icon) + 'Carga ' + (lab.i + 1) + ' de ' + QUERIES.length + '</span>' + dots + '</div>' +
          '<div class="t">' + qq.t + '</div><div class="d">' + qq.d + ' <span class="c11-code">' + qq.sql + '</span></div></div>' +
          '<div class="c11-engines">' + engine('oltp', 'Motor OLTP', 'Linhas · 3FN · ACID', 'cart') + engine('olap', 'Motor OLAP', 'Colunar · estrela · lote', 'chart') + '</div>' +
          '<div class="c11-card"><div class="c11-row c11-between" style="margin-bottom:10px"><div class="c11-eyebrow">Fila dos 6 caixas · sábado, 11h</div>' +
          (frozen ? '<span class="c11-tag bad">' + ic('alert') + 'Locks · CPU 98%</span>' : '<span class="c11-tag ok">' + ic('activity') + 'Fluindo</span>') + '</div>' + tills(frozen) + '</div>' +
          (res ? '<div class="c11-fb ' + res[0] + ' c11-rise">' + ic(res[0] === 'ok' ? 'check' : res[0] === 'bad' ? 'x' : 'alert') + '<div>' + res[1] + '</div></div>' +
            '<div><button type="button" class="c11-btn primary" data-c11="nextq">' + (lab.i === QUERIES.length - 1 ? 'Ver resultado' : 'Próxima carga') + ic('next') + '</button></div>' : '');
      };
      var draw = function () {
        root = T.root('', head(S.tab === 'disk' ? 'Disco · linha vs. coluna' : 'Despachante de consultas',
          S.tab === 'disk' ? 'Ler 2 colunas, ler o disco inteiro' : 'Qual motor recebe cada carga?',
          seg('tab', [['disk', 'Disco: Linha vs. Coluna'], ['dispatch', 'Despachante de Consultas']], S.tab)) +
          (S.tab === 'disk' ? diskView() : dispatchView()));
        if (S.tab === 'disk') paintDisk();
      };
      T.on('tab', function (b) { S.tab = b.getAttribute('data-v'); draw(); });
      T.on('mode', function (b) {
        S.mode = b.getAttribute('data-v');
        root.querySelectorAll('.c11-disk i').forEach(function (cell, idx) { cell.style.animationDelay = (S.mode === 'row' ? Math.floor(idx / DISK_COLS) * 70 : 0) + 'ms'; });
        paintDisk();
      });
      T.on('send', function (b) {
        var lab = S.lab;
        if (lab.choice) return;
        lab.choice = b.getAttribute('data-v');
        lab.log[lab.i] = lab.choice;
        if (lab.choice === QUERIES[lab.i].kind) lab.score += 1;
        draw();
      });
      T.on('nextq', function () {
        var lab = S.lab;
        if (lab.i >= QUERIES.length - 1) { lab.finished = true; draw(); T.done(); return; }
        lab.i += 1; lab.choice = null; draw();
      });
      T.on('restart', function () { S.lab = { i: 0, choice: null, score: 0, finished: false, log: [] }; draw(); });
      T.expose({
        sync: function (k) {
          if (T.isStatic) return;
          if ((k === 'row' || k === 'col') && S.tab === 'disk' && k !== S.mode) {
            S.mode = k; paintDisk();
          } else if (k === 'dispatch' && S.tab !== 'dispatch') {
            root.querySelectorAll('[data-c11="tab"]').forEach(function (x) { x.classList.toggle('hint', x.getAttribute('data-v') === 'dispatch'); });
          } else if (!k) {
            root.querySelectorAll('[data-c11="tab"]').forEach(function (x) { x.classList.remove('hint'); });
          }
        }
      });
      void state;
      draw();
    });
  };
  M8.STAGES['comp-1-1-oltp-olap'].figureHeight = 'auto';

  /* ══════════════════ STAGE 4 · comp-1-1-dw-mart ══════════════════ */
  var PILLARS = [
    { t: 'Orientado a assunto', en: 'Subject-oriented',
      bf: 'Organizado por aplicação: tela do caixa, emissão de nota, módulo de compras.',
      af: 'Organizado por assunto do negócio: Cliente, Produto, Venda, Estoque.',
      why: 'Quem decide pensa em assuntos do negócio, não nas telas do sistema que gerou o dado.' },
    { t: 'Integrado', en: 'Integrated',
      bf: '“sp”, “SP ” e “São Paulo”; CEP 2728 sem o zero; horário sem fuso.',
      af: '“SP”; CEP “02728”; datas ISO 8601 com −03:00.',
      why: 'Uma verdade só: comercial e financeiro deixam de calcular dois faturamentos diferentes.' },
    { t: 'Variante no tempo', en: 'Time-variant',
      bf: '“Qual é o estoque agora?” O valor antigo é sobrescrito.',
      af: 'Fotos datadas: o estoque de cada dia, de cada ano, preservado.',
      why: 'Permite comparar novembro deste ano com novembro do ano passado.' },
    { t: 'Não volátil', en: 'Non-volatile',
      bf: 'Edições avulsas, linha a linha, o dia inteiro.',
      af: 'Carrega e lê. Correções entram por nova carga, não por edição do histórico.',
      why: 'O relatório de hoje é reproduzível amanhã. Não significa “nunca recebe dado novo”: as cargas continuam chegando.' }
  ];

  M8.STAGES['comp-1-1-dw-mart'] = function render(container, ctx) {
    var state = pick(ctx && ctx.state, ['bridge'], 'bridge');
    return mountStage(container, ctx, function (T) {
      var W = { tab: 'pillars', pillar: 0, school: 'inmon', conformed: !!T.isStatic };
      var dn = function (label) { return '<div class="dn">' + ic('arrowD') + (label || '') + '</div>'; };
      var sources = '<div class="lvl">' + ['Caixa (PDV)', 'ERP de estoque', 'Entregas', 'Financeiro'].map(function (s) { return '<span class="c11-pill">' + ic('db') + s + '</span>'; }).join('') + '</div>';
      var pillarsView = function () {
        var p = PILLARS[W.pillar];
        return '<div class="c11-temple"><div class="c11-roof">Data Warehouse</div><div class="c11-cols">' +
          PILLARS.map(function (x, i) { return '<button type="button" class="c11-col" data-c11="pillar" data-i="' + i + '" aria-pressed="' + (i === W.pillar) + '"><b>' + x.t + '</b><em>' + x.en + '</em></button>'; }).join('') +
          '</div><div class="c11-plinth">Fontes OLTP · caixa, ERP, entregas, financeiro</div></div>' +
          '<div class="c11-card c11-rise"><div class="c11-eyebrow">Pilar ' + (W.pillar + 1) + ' de 4 · ' + p.t + '</div>' +
          '<div class="c11-ba" style="margin-top:10px"><div class="bf"><span class="k">Nas fontes</span>' + p.bf + '</div><div class="ar">' + ic('arrowR') + '</div><div class="af"><span class="k">No DW</span>' + p.af + '</div></div>' +
          '<p style="margin:10px 0 0;font-size:12.5px;line-height:1.55;color:var(--text-secondary)">' + p.why + '</p></div>';
      };
      var schoolsView = function () {
        var inm = W.school === 'inmon';
        var flow = inm
          ? '<div class="c11-flow">' + sources + dn(' ETL') +
            '<div class="c11-box mat wide">Data Warehouse corporativo integrado<small>normalizado (3FN) · visão única da empresa</small></div>' + dn(' deriva') +
            '<div class="c11-marts">' + ['Compras', 'Vendas', 'Finanças'].map(function (m) { return '<div class="c11-star">' + ic('star') + '<b>Mart ' + m + '</b><small>dependente</small></div>'; }).join('') + '</div></div>'
          : '<div class="c11-flow">' + sources + dn(' ETL por processo de negócio') +
            '<div class="c11-marts">' + [['Vendas', 'fato_venda'], ['Estoque', 'fato_estoque'], ['Compras', 'fato_pedido']].map(function (m) { return '<div class="c11-star">' + ic('star') + '<b>Mart ' + m[0] + '</b><small>' + m[1] + ' · estrela</small></div>'; }).join('') + '</div>' +
            '<div class="c11-bus">' + ic('layers') + ' Barramento de dimensões conformadas: dim_data · dim_loja · dim_produto</div></div>';
        var tags = inm
          ? '<span class="c11-tag ok">' + ic('check') + 'Consistência desde o início</span><span class="c11-tag">' + ic('clock') + 'Primeira entrega lenta e cara</span>'
          : '<span class="c11-tag ok">' + ic('zap') + 'Valor rápido por área</span><span class="c11-tag ok">' + ic('check') + 'Coerente pelas dimensões conformadas</span>';
        return '<div>' + seg('school', [['inmon', 'Inmon · Top-Down'], ['kimball', 'Kimball · Bottom-Up']], W.school) + '</div>' +
          '<div class="c11-card c11-rise">' + flow + '</div><div class="c11-row">' + tags + '</div>' +
          '<div class="c11-fb mat">' + ic('help') + '<div>' + (inm ? 'Primeiro a biblioteca central, depois as estantes temáticas: os marts <strong>nascem do</strong> DW.' : 'Primeiro as estantes, amarradas pelas mesmas dimensões: o conjunto de marts conformados <strong>forma</strong> o DW.') + '</div></div>';
      };
      var silosView = function () {
        var c = W.conformed;
        return '<div class="c11-card"><div class="c11-flow">' + sources + dn(c ? ' uma definição compartilhada' : ' cada área puxa do seu jeito') +
          '<div class="c11-silo" style="width:100%">' +
          '<div class="m' + (c ? ' ok' : '') + '"><b>Mart Vendas</b><small>' + (c ? 'faturado − devoluções − cancelamentos' : 'soma tudo o que foi faturado no mês') + '</small><span class="n">' + (c ? 'R$ 8,7M' : 'R$ 10,0M') + '</span></div>' +
          '<div class="m' + (c ? ' ok' : '') + '"><b>Mart Finanças</b><small>faturado − devoluções − cancelamentos</small><span class="n">R$ 8,7M</span></div></div>' +
          (c ? '<div class="c11-bus">' + ic('layers') + ' Receita líquida conformada · dim_data · dim_loja · dim_produto</div>' : '') + '</div></div>' +
          (c
            ? '<div class="c11-fb ok c11-rise">' + ic('check') + '<div><strong>Uma verdade só.</strong> Com a mesma definição e as mesmas dimensões, os dois marts concordam. A reunião volta a discutir a decisão, não o número.</div></div>'
            : '<div class="c11-fb bad">' + ic('alert') + '<div><strong>Mesmo mês, dois faturamentos.</strong> Nenhuma área errou a conta: cada uma institucionalizou a própria regra. É o silo de dados.</div></div>' +
              '<div><button type="button" class="c11-btn primary" data-c11="conform">' + ic('link') + 'Conformar a definição de receita líquida</button></div>');
      };
      var bridgeView = function () {
        return '<div class="c11-card"><div class="c11-flow">' +
          '<div class="c11-box wide">Bronze<small>bruto preservado, como chegou das fontes</small></div>' + dn(' integra') +
          '<div class="c11-box mat wide">Silver ≈ o papel do DW de Inmon<small>entidades integradas e conformadas, visão corporativa única, sem dado pessoal exposto</small></div>' + dn(' modela') +
          '<div class="c11-marts">' + ['Compras', 'Vendas', 'Finanças'].map(function (m) { return '<div class="c11-star">' + ic('star') + '<b>Gold · ' + m + '</b><small>≈ Data Mart de Kimball</small></div>'; }).join('') + '</div>' +
          '<div class="c11-bus">' + ic('layers') + ' Dimensões conformadas compartilhadas pela Gold</div></div></div>' +
          '<div class="c11-fb ok">' + ic('check') + '<div><strong>As escolas viram camadas.</strong> A Silver integra como o DW de Inmon; a Gold entrega marts dimensionais como Kimball. DW e Data Mart são complementares, não “um ou outro”.</div></div>';
      };
      var TITLES = { pillars: 'Os quatro pilares do Data Warehouse', schools: 'Quem nasce primeiro: o DW ou os marts?', silos: 'Mesmo mês, dois números', bridge: 'Lakehouse: as duas escolas em camadas' };
      var draw = function () {
        T.root('', head('Data Warehouse & Data Mart', TITLES[W.tab]) +
          '<div>' + seg('tab', [['pillars', '4 Pilares'], ['schools', 'Inmon vs. Kimball'], ['silos', 'Bug dos Silos'], ['bridge', 'Ponte Moderna']], W.tab) + '</div>' +
          (W.tab === 'pillars' ? pillarsView() : W.tab === 'schools' ? schoolsView() : W.tab === 'silos' ? silosView() : bridgeView()));
      };
      T.on('tab', function (b) { W.tab = b.getAttribute('data-v'); draw(); });
      T.on('pillar', function (b) { W.pillar = +b.getAttribute('data-i'); draw(); });
      T.on('school', function (b) { W.school = b.getAttribute('data-v'); draw(); });
      T.on('conform', function () { W.conformed = true; draw(); T.done(); });
      void state;
      draw();
    });
  };
  M8.STAGES['comp-1-1-dw-mart'].figureHeight = 'auto';

  /* ══════════════════════════ LESSON DATA ══════════════════════════ */
  function t(key, label) { return '<span class="term" data-term="' + key + '">' + label + '</span>'; }
  function kw(fx, label) { return '<span class="kw" data-fx="' + fx + '">' + label + '</span>'; }
  function sy(key, label) { return '<span class="sync" data-sync="' + key + '">' + label + '</span>'; }

  M8.LESSONS['comp-1-1'] = {
    id: 'comp-1-1',
    axis: 'comp',
    code: '1.1',
    title: 'Organização Data-Driven, Ciclo de Vida & OLTP vs. OLAP',
    subtitle: 'Por que dados sozinhos não falam, como eles nascem e morrem, e a diferença entre o banco do caixa e o banco de análise.',
    examRefs: ['Q1', 'Q2'],
    professor: 'Prof. Afonso Brandão',
    estimatedMin: 22,

    glossary: {
      'data-driven': { pt: 'Organização orientada a dados', en: 'Data-Driven Organization', def: 'Empresa cujas decisões recorrentes (estratégicas, táticas e operacionais) são guiadas sistematicamente por evidências de dados confiáveis, e não por achismo ou hierarquia.' },
      'stock-out': { pt: 'Ruptura de estoque', en: 'Stock-out', def: 'Falta do produto na prateleira ou no depósito (on_hand = 0): a venda não acontece e o cliente vai para a concorrência.' },
      'hippo': { pt: 'Opinião da pessoa mais bem paga', en: 'HiPPO (Highest Paid Person’s Opinion)', def: 'Decidir pela hierarquia ou intuição e depois pedir um gráfico que confirme. É o oposto de ser orientado a dados.' },
      'data-roles': { pt: 'Dono, guardião e custodiante dos dados', en: 'Data Owner / Data Steward / Data Custodian', def: 'Owner responde pelas decisões de negócio sobre o dado; steward cuida das definições e da qualidade no dia a dia; custodian opera a infraestrutura técnica (acesso, backup, criptografia).' },
      'lgpd': { pt: 'Lei Geral de Proteção de Dados', en: 'LGPD (Brazil’s General Data Protection Law)', def: 'Lei 13.709/2018. Exige base legal, finalidade e necessidade no tratamento de dados pessoais; dados de saúde são sensíveis.' },
      'kpi': { pt: 'Indicador-chave de desempenho', en: 'Key Performance Indicator (KPI)', def: 'Métrica verificável ligada a um objetivo, sempre com fórmula, unidade e periodicidade. Coluna bruta não é KPI.' },
      'grain': { pt: 'Grão (granularidade)', en: 'Grain (Granularity)', def: 'A frase exata que diz o que uma única linha da tabela representa (ex.: uma posição de estoque por produto, loja e dia).' },
      'rm-odp': { pt: 'RM-ODP (cinco pontos de vista)', en: 'Reference Model of Open Distributed Processing', def: 'Padrão ISO/IEC 10746 que separa a especificação em cinco pontos de vista: Empresarial, Informacional, Computacional, Engenharia e Tecnologia.' },
      'invariant': { pt: 'Invariante', en: 'Invariant', def: 'Regra que precisa valer em qualquer instante (ex.: estoque nunca negativo; chave do grão única) e vira teste automático de qualidade.' },
      'dlm': { pt: 'Ciclo de vida dos dados', en: 'Data Lifecycle Management (DLM)', def: 'Jornada do dado como ativo em seis fases: coleta, armazenamento, processamento, uso, arquivamento e descarte, com governança atravessando todas.' },
      'analytics-lifecycle': { pt: 'Ciclo de vida da análise de dados', en: 'Data Analytics Lifecycle', def: 'Fluxo iterativo que transforma uma pergunta de negócio em insight: descoberta, preparação, planejamento e construção de modelo, comunicação e operacionalização.' },
      'de-lifecycle': { pt: 'Ciclo de vida da engenharia de dados', en: 'Data Engineering Lifecycle', def: 'Estágios técnicos de Reis & Housley: geração, ingestão, armazenamento, transformação e entrega, com correntes transversais (segurança, gestão de dados, DataOps, orquestração).' },
      'data-discovery': { pt: 'Descoberta de dados', en: 'Data Discovery', def: 'Processo sistemático de localizar fontes, perfilar estrutura, grão e qualidade e achar padrões e lacunas antes de construir painéis ou modelos.' },
      'dq-log': { pt: 'Log de qualidade de dados', en: 'Data Quality Log', def: 'Registro durável dos achados da exploração (duplicatas, nulos, órfãos) que vira regra oficial do pipeline de limpeza.' },
      'ttl': { pt: 'Tempo de vida (retenção)', en: 'Time to Live (TTL)', def: 'Por quanto tempo o dado fica numa camada antes de expirar, ser arquivado ou descartado. A janela e o relógio (ingestão ou evento) são decisões de negócio.' },
      'oltp': { pt: 'Processamento de transações online', en: 'OLTP (Online Transaction Processing)', def: 'Sistemas da operação diária (caixas, apps, ERP): muitas escritas e leituras curtas e concorrentes, normalizados, orientados a linhas, ACID.' },
      'olap': { pt: 'Processamento analítico online', en: 'OLAP (Online Analytical Processing)', def: 'Sistemas de análise histórica: consultas de leitura e agregação sobre grandes volumes, geralmente colunares e dimensionais.' },
      'acid': { pt: 'Atomicidade, Consistência, Isolamento, Durabilidade', en: 'ACID', def: 'Garantias de transação: tudo ou nada, regras preservadas, transações concorrentes isoladas e resultado gravado mesmo se a luz piscar.' },
      'normalization': { pt: 'Normalização (3ª Forma Normal)', en: 'Normalization (3NF)', def: 'Organizar tabelas para que cada fato more em um único lugar, evitando redundância e anomalias de atualização. Típico de OLTP.' },
      'row-store': { pt: 'Armazenamento orientado a linhas', en: 'Row-oriented Storage', def: 'Grava todos os campos de um registro juntos: ótimo para inserir ou ler uma linha inteira (OLTP).' },
      'column-store': { pt: 'Armazenamento orientado a colunas', en: 'Columnar Storage', def: 'Grava juntos os valores de cada coluna: lê só as colunas pedidas, comprime muito e acelera agregações (OLAP).' },
      'star-schema': { pt: 'Esquema estrela', en: 'Star Schema', def: 'Modelo dimensional com uma tabela fato no centro ligada a dimensões descritivas, desnormalizado de propósito para leitura analítica.' },
      'dw': { pt: 'Armazém de dados', en: 'Data Warehouse (DW)', def: 'Segundo Inmon: coleção de dados orientada a assunto, integrada, variante no tempo e não volátil, em apoio às decisões gerenciais.' },
      'data-mart': { pt: 'Mercado de dados', en: 'Data Mart', def: 'Recorte analítico focado em um departamento ou processo (Compras, Vendas), mais rápido e simples para aquela área.' },
      'inmon': { pt: 'Abordagem Top-Down (Inmon)', en: 'Top-Down Approach (Inmon)', def: 'Constrói primeiro o DW corporativo integrado e normalizado e deriva dele Data Marts dependentes.' },
      'kimball': { pt: 'Abordagem Bottom-Up (Kimball)', en: 'Bottom-Up Approach (Kimball)', def: 'Constrói Data Marts dimensionais por processo de negócio, de forma incremental, integrados por dimensões conformadas (arquitetura de barramento).' },
      'conformed-dim': { pt: 'Dimensão conformada', en: 'Conformed Dimension', def: 'Dimensão (dim_data, dim_produto) com as mesmas chaves, atributos e significados, reutilizada por vários marts para evitar números conflitantes.' },
      'data-silo': { pt: 'Silo de dados', en: 'Data Silo', def: 'Base isolada de um departamento, sem integração nem definições compartilhadas, que gera métricas divergentes.' },
      'medallion': { pt: 'Arquitetura Medalhão', en: 'Medallion Architecture', def: 'Organização de um Lakehouse em camadas Bronze (bruto), Silver (integrado e conformado) e Gold (modelos e KPIs prontos para decidir).' }
    },

    beats: [
      /* ── Arco 1 · Da Decisão ao Dado ── */
      {
        id: 'b1',
        layout: 'spotlight',
        eyebrow: 'Arco 1 · Da decisão ao dado',
        title: 'Seis farmácias, uma prateleira vazia',
        kind: 'narrative',
        bodyHtml:
          '<p>Você acaba de ser contratado por uma rede de farmácias com seis lojas no interior de São Paulo: Campinas, Santos, Sorocaba, Jundiaí, Bauru e Franca. A diretoria tem uma preocupação bem concreta. Quem toma remédio de uso contínuo, para pressão ou diabetes, chega ao balcão, encontra a ' + kw('underline', 'prateleira vazia') + ' e vai comprar na concorrência. Muitas vezes, não volta.</p>' +
          '<p>Essa ' + kw('mark', 'falta de produto na prateleira') + ' tem nome no varejo: ' + t('stock-out', 'ruptura de estoque') + '. Cada ruptura é uma venda perdida hoje e, pior, um cliente crônico que aprende a comprar em outro lugar.</p>' +
          '<p>Guarde a imagem abaixo. Tudo o que vem a seguir, da primeira pergunta à última tabela, existe para que aquele espaço vazio apareça cada vez menos.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-1-vignette', state: 'shelf', figLabel: 'FIG. 01 · A PRATELEIRA', caption: 'Uma lacuna na prateleira: o problema de negócio que dá sentido a todo o resto.', keyHint: null },
        inlineCheck: null
      },
      {
        id: 'b2',
        layout: 'spotlight',
        eyebrow: 'Arco 1 · Da decisão ao dado',
        title: '120 colunas de cor — e nenhuma resposta para segunda-feira',
        kind: 'narrative',
        bodyHtml:
          '<p>No primeiro dia, a TI libera o banco. O impulso da maioria das equipes é abrir as tabelas, contar linhas, gerar 20 gráficos de tudo que é número e apresentar médias e histogramas. No fim da semana você sabe descrever 120 colunas de cor e <strong>ainda não sabe qual decisão a equipe de compras precisa tomar na segunda-feira</strong>.</p>' +
          '<p>A saída é inverter a ordem: ' + kw('circle', 'relevância não mora no dado') + ', ela nasce da decisão. A coluna “data de entrega do fornecedor” vale ouro se a pergunta é <em>quais fornecedores atrasam?</em> e vira ruído se a pergunta é <em>qual loja dá mais lucro?</em>.</p>' +
          '<p>Teste logo abaixo: escolha uma pergunta e veja quais colunas acendem e quais se apagam no fundo.</p>',
        deepDiveHtml: '<p><strong>Quatro perguntas humanas antes de abrir o banco.</strong> <em>Quem decide?</em> A equipe de compras. <em>Qual decisão, e com que frequência?</em> Quanto pedir de cada medicamento por loja, toda semana. <em>Qual processo gera os fatos?</em> Vendas baixam o estoque, contagens conferem a prateleira, entregas repõem. <em>Quais regras não podem quebrar?</em> Receita médica é dado sensível de saúde para a ' + t('lgpd', 'LGPD') + ', e cada gerente vê só a própria loja.</p>',
        stage: { id: 'comp-1-1-vignette', state: 'noise-to-signal', figLabel: 'FIG. 02 · DO RUÍDO AO SINAL', caption: 'A mesma coluna muda de valor quando a pergunta muda.', keyHint: 'Escolha uma pergunta' },
        inlineCheck: null
      },
      {
        id: 'b3',
        layout: 'split',
        eyebrow: 'Arco 1 · Da decisão ao dado',
        title: 'Ter um termômetro não é ser orientado a dados',
        kind: 'analogy',
        bodyHtml:
          '<p>Pense num pronto-socorro. Caixas de exames empilhadas no porão não tornam um hospital “orientado a evidências”. O que transforma exame em cuidado é um raciocínio em degraus, e o palco mostra cada um. Comece pelo ' + sy('s1', 'dado') + ': “39,2”, um número solto. Avance um degrau e ele vira ' + sy('s2', 'informação') + ': “39,2 °C na paciente Ana às 14h”. Avance de novo e, cruzado com o histórico e o protocolo do hospital, vira ' + sy('s3', 'conhecimento e decisão') + ': febre persistente há 48h no pós-operatório, iniciar o protocolo de infecção agora.</p>' +
          '<p>Agora troque o palco para ' + sy('hippo', 'Por HiPPO') + '. Muita empresa se diz moderna porque acumula terabytes, mas na hora H decide pela ' + t('hippo', 'HiPPO') + ', a opinião de quem ganha mais na sala, e depois pede um gráfico que confirme. Repare que a seta se inverte: a decisão chega antes da evidência. Uma ' + t('data-driven', 'organização orientada a dados') + ' é o contrário: <strong>decisões recorrentes guiadas sistematicamente por evidências confiáveis</strong>.</p>' +
          '<p>Isso não se sustenta só com ferramenta. Pede três pilares ao mesmo tempo: <strong>cultura e processos</strong> (perguntas claras e abertura para o dado contrariar uma crença antiga), <strong>qualidade e governança</strong> (papéis definidos de ' + t('data-roles', 'owner, steward e custodian') + ' e as leis que limitam o uso) e <strong>tecnologia a serviço da decisão</strong>, nunca o contrário.</p>',
        deepDiveHtml: '<p><strong>Os três papéis de governança na rede de farmácias:</strong> a diretora de compras é a <em>data owner</em> do indicador de ruptura (decide quem acessa e para quê); a analista que define o que conta como ruptura e acompanha nulos e duplicatas é a <em>data steward</em>; a equipe de plataforma que mantém o bucket, os backups e as permissões é o <em>data custodian</em>.</p>',
        stage: { id: 'comp-1-1-chain', state: 'dikw', figLabel: 'FIG. 03 · DO DADO À DECISÃO', caption: 'Avance os degraus; depois compare com a decisão por HiPPO, em que a seta se inverte.', keyHint: '← → degrau a degrau' },
        inlineCheck: null
      },
      {
        id: 'b4',
        layout: 'split',
        eyebrow: 'Arco 1 · Da decisão ao dado',
        title: 'Da estratégia à tabela: a cadeia de rastreabilidade',
        kind: 'diagram',
        bodyHtml:
          '<p>Leia o palco ' + sy('ltr', 'da esquerda para a direita') + '. Todo objetivo precisa aterrissar numa pergunta clara; a pergunta, num ' + t('kpi', 'KPI') + ', um indicador com <strong>fórmula, unidade e periodicidade</strong>, nunca uma coluna solta; e o KPI, num ' + t('grain', 'grão') + ': a frase que diz o que ' + sy('grain', 'uma única linha da tabela representa') + '. Com o grão “1 linha por produto, loja e dia”, você calcula a taxa semanal de ruptura, mas não descobre a que horas o remédio acabou. E se o banco tem vendas mas nenhuma posição de estoque, essa ausência já é um achado, a ser reportado antes de prometer qualquer indicador.</p>' +
          '<p>Agora leia ' + sy('rtl', 'da direita para a esquerda') + ': toda tabela que você gasta tempo limpando deveria servir a pelo menos um KPI ou política. Se não chega a objetivo nenhum, é curiosidade, não prioridade.</p>' +
          '<p>Repare na faixa de baixo do palco. Ela vem do ' + t('rm-odp', 'RM-ODP') + ', um padrão que separa qualquer sistema em cinco pontos de vista para não misturar perguntas de naturezas diferentes. Os dois primeiros respondem ' + sy('odp-why', 'por quê e o quê') + ': Empresarial (objetivos, papéis, regras como a LGPD) e Informacional (grãos, objetos e ' + t('invariant', 'invariantes') + ', como “estoque nunca negativo”). Os outros três respondem ' + sy('odp-how', 'como') + ': Computacional, Engenharia e Tecnologia. Escolher banco antes de definir objetivo e grão é construir o telhado antes da planta.</p>',
        deepDiveHtml: '<p><strong>Os três pontos de vista do “como”, em uma frase cada:</strong> Computacional = quais funções (extração, transformação, carga) e suas interfaces; Engenharia = como distribuir com confiabilidade (particionamento, reprocessamento, tolerância a falhas); Tecnologia = com quais ferramentas (Python, Spark, DuckDB, ClickHouse) e a que custo.</p>',
        stage: { id: 'comp-1-1-chain', state: 'chain', figLabel: 'FIG. 04 · RASTREABILIDADE', caption: 'Troque a direção de leitura e clique em cada elo para ver o teste que o valida.', keyHint: 'Clique nos elos' },
        inlineCheck: null
      },
      {
        id: 'b5',
        layout: 'split',
        eyebrow: 'Arco 1 · Mão na massa',
        title: 'Três falhas escondidas no plano da farmácia',
        kind: 'interactive',
        bodyHtml:
          '<p>Um colega deixou pronta a especificação do projeto de ruptura. Parece razoável à primeira leitura, mas a cadeia está quebrada em três pontos, e cada quebra mora num elo diferente. Os selos vermelhos no palco mostram onde.</p>' +
          '<p>Abra cada selo e conserte o elo:</p>' +
          '<ol><li>No <strong>objetivo</strong>, escolha a versão que tem direção, escopo e pode ser verificada daqui a três meses. Cuidado com o <em>meio</em> técnico disfarçado de <em>fim</em>.</li>' +
          '<li>No <strong>KPI</strong>, troque a coluna bruta por um indicador com fórmula, unidade e periodicidade.</li>' +
          '<li>No <strong>grão</strong>, encontre a linha que aparece duas vezes e veja o que ela faz com a taxa da semana, sem que nenhum remédio a mais tenha faltado.</li></ol>' +
          '<p>Quando os três selos ficarem verdes, a cadeia volta a ser rastreável de ponta a ponta.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-1-chain', state: 'repair-lab', figLabel: 'LAB 01 · CONSERTE A CADEIA', caption: 'Cada selo quebrado é um elo da cadeia. Abra, diagnostique e sele.', keyHint: 'Clique nos selos' },
        inlineCheck: null
      },

      /* ── Arco 2 · A Vida (e a Morte) de um Dado ── */
      {
        id: 'b6',
        layout: 'spotlight',
        eyebrow: 'Arco 2 · A vida (e a morte) de um dado',
        title: 'Dados envelhecem — e guardar tudo para sempre custa caro',
        kind: 'narrative',
        bodyHtml:
          '<p>Um lote de medicamentos não “simplesmente existe” na prateleira. Ele é <strong>recebido</strong> na doca e conferido na nota, <strong>armazenado</strong> na geladeira ou na prateleira seca, <strong>separado</strong> conforme o pedido e <strong>entregue</strong> ao paciente certo. As receitas controladas ficam <strong>arquivadas</strong> pelo prazo que a lei exige e, depois, passam por um <strong>descarte seguro</strong> e documentado.</p>' +
          '<p>Com dados é igual. Achar que ' + kw('underline', 'guardar tudo para sempre') + ' no mesmo banco é o jeito seguro é um erro de iniciante: dados envelhecem, custam dinheiro, perdem relevância e carregam obrigações legais. Por isso existe a ' + t('dlm', 'Gestão do Ciclo de Vida dos Dados') + ', em seis fases, com governança, segurança e ' + t('lgpd', 'LGPD') + ' atravessando todas.</p>' +
          '<p>Repare nas duas últimas estações do arco. ' + kw('pop', 'Arquivar não é descartar') + ': arquivar tira o dado do dia a dia e o guarda barato para consulta rara; descartar o elimina de vez, quando acabam o prazo e a finalidade.</p>',
        deepDiveHtml: '<p><strong>Arquivamento ≠ Descarte.</strong> Arquivar é mover do armazenamento quente (rápido e caro) para o frio (barato, como arquivos Parquet num Data Lake ou uma camada de arquivo na nuvem), mantendo o dado para auditoria, obrigação fiscal ou ciência de dados histórica. Descartar é eliminar de vez, ou anonimizar de forma irreversível, quando acabam prazo e finalidade. O descarte planejado reduz custo, diminui a superfície de vazamento e cumpre os princípios de necessidade e eliminação da LGPD.</p>',
        stage: { id: 'comp-1-1-vignette', state: 'batch', figLabel: 'FIG. 05 · O ARCO DE VIDA', caption: 'Seis fases, do nascimento ao descarte seguro. As duas últimas parecem iguais e não são.', keyHint: null },
        inlineCheck: null
      },
      {
        id: 'b7',
        layout: 'split',
        eyebrow: 'Arco 2 · Mão na massa',
        title: 'Passaporte do dado: onde cada evento acontece?',
        kind: 'interactive',
        bodyHtml:
          '<p>Seis momentos reais, da farmácia e de um e-commerce, aparecem um de cada vez no palco, fora de ordem. Para cada cartão, clique na estação da esteira onde ele acontece. Errou? A estação balança e explica a confusão.</p>' +
          '<p>Três pares costumam enganar. <strong>Armazenamento × Arquivamento</strong>: os dois guardam, mas arquivar é mover o que envelheceu para uma camada fria e barata. <strong>Processamento × Descarte</strong>: retirar a coluna de CPF numa transformação é minimizar, não descartar o registro. <strong>Processamento × Uso</strong>: o dado só gera valor quando alguém decide com ele.</p>' +
          '<p>No fim, as seis estações carimbadas formam o mapa completo do ciclo.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-1-dlm', state: 'passport-lab', figLabel: 'LAB 02 · PASSAPORTE DO DADO', caption: 'Leia o cartão e carimbe a estação certa.', keyHint: 'Clique nas estações' },
        inlineCheck: null
      },
      {
        id: 'b8',
        layout: 'split',
        eyebrow: 'Arco 2 · Mão na massa',
        title: 'O bug silencioso que apaga 99.433 pedidos em um segundo',
        kind: 'interactive',
        bodyHtml:
          '<p>Uma regra de retenção parece a coisa mais técnica do mundo: uma linha de configuração dizendo que, na cópia analítica rápida, cada registro vive no máximo um ano. Esse tempo de vida se chama ' + t('ttl', 'TTL') + '.</p>' +
          '<p>No palco estão 99.433 pedidos reais de um e-commerce brasileiro, feitos entre 2016 e 2018 e carregados na plataforma em 2026. A moldura verde é a janela de um ano que termina hoje. Por enquanto, o TTL segue o ' + sy('A', 'Relógio A, a data de ingestão') + ': quando o pedido chegou à plataforma. Tudo sobrevive.</p>' +
          '<p>Antes de mexer, faça sua aposta. Depois troque para o ' + sy('B', 'Relógio B, a data da compra') + ' e observe os pedidos.</p>' +
          '<p>A configuração mudou uma única palavra. No sentido contrário, o Relógio A pode manter dados pessoais muito além da finalidade. Por isso <strong>a janela e o relógio são decisões de negócio e de jurídico</strong>, tomadas com a governança; o engenheiro só as escreve.</p>',
        deepDiveHtml: '<p><strong>Por que os dois relógios divergem tanto?</strong> A data de ingestão mede a vida do dado <em>na plataforma</em>; a data do evento mede a vida do <em>fato de negócio</em>. Em cargas históricas (migrações, reprocessamentos, compras de bases antigas), a distância entre as duas pode ser de anos. Retenção fiscal costuma seguir a data do evento; custo de armazenamento quente costuma seguir a ingestão. Escolher sem perguntar ao negócio é decidir por ele.</p>',
        stage: { id: 'comp-1-1-dlm', state: 'ttl-lab', figLabel: 'LAB 03 · O RELÓGIO DO TTL', caption: 'Mesmos pedidos, mesma janela. Só o relógio muda.', keyHint: 'Aposte e troque o relógio' },
        inlineCheck: null
      },
      {
        id: 'b9',
        layout: 'split',
        eyebrow: 'Arco 2 · A vida (e a morte) de um dado',
        title: 'Três engrenagens diferentes — e por que nunca consertar dados no escuro',
        kind: 'diagram',
        bodyHtml:
          '<p>Três ciclos costumam ser confundidos, e o palco mostra um de cada vez. Na aba <strong>3 Ciclos</strong>, alterne entre eles e repare na faixa de baixo, que mostra onde cada um vive dentro das seis fases do dado.</p>' +
          '<ul><li>O <strong>' + t('dlm', 'Ciclo de Vida dos Dados') + '</strong> pergunta <em>o que acontece com o ativo dado, do nascimento ao fim?</em> É a visão de governança, e o único com arquivamento e descarte como fases próprias.</li>' +
          '<li>O <strong>' + t('analytics-lifecycle', 'Ciclo de Vida da Análise') + '</strong> pergunta <em>como uma pergunta de negócio vira insight testado e em produção?</em> É iterativo e vive sobretudo em Processamento e Uso.</li>' +
          '<li>O <strong>' + t('de-lifecycle', 'Ciclo da Engenharia de Dados') + '</strong> pergunta <em>quais estágios técnicos movem o dado?</em> Geração, ingestão, armazenamento, transformação e entrega, com segurança, governança e orquestração como correntes transversais.</li></ul>' +
          '<p>Eles se encaixam como engrenagens, mas não são sinônimos. E todos dependem de conhecer o terreno antes de construir. Na aba <strong>Data Discovery</strong>, faça a ' + t('data-discovery', 'descoberta de dados') + ' em cinco etapas, como quem sonda o solo antes de despejar concreto. Na etapa 4, a amostra esconde três anomalias: para cada uma, escolha entre <em>corrigir ali mesmo no notebook</em> ou <em>registrar no ' + t('dq-log', 'Data Quality Log') + '</em>. Na exploração você mede e registra; a correção oficial pertence ao pipeline versionado, onde fica testável e visível para todos.</p>',
        deepDiveHtml: '<p><strong>A ordem da sondagem importa.</strong> Primeiro o inventário (linhas, tipos, período coberto: duas semanas não provam sazonalidade anual), depois o grão (a chave identifica cada linha de forma única?), só então completude (nulos seguem padrão, como uma loja falhando toda sexta?), perfil estatístico e consistência entre tabelas (linhas órfãs). Inverter a ordem produz gráficos bonitos sobre dados que contam dias em dobro.</p>',
        stage: { id: 'comp-1-1-dlm', state: 'cycles-discovery', figLabel: 'FIG. 06 · CICLOS & SONDAGEM', caption: 'Um ciclo por vez; depois, sonde a amostra e registre cada anomalia.', keyHint: 'Alterne as abas' },
        inlineCheck: null
      },

      /* ── Arco 3 · Dois Mundos ── */
      {
        id: 'b10',
        layout: 'spotlight',
        eyebrow: 'Arco 3 · Dois mundos',
        title: 'O caixa do supermercado e a sala de contabilidade',
        kind: 'analogy',
        bodyHtml:
          '<p>Hipermercado, sábado, 11h. Trinta caixas abertos, quinhentas compras por minuto. Cada operador lê o código de barras, baixa uma unidade do estoque, aprova o cartão e emite a nota em frações de segundo, sem cobrar duas vezes nem sumir com um pagamento se a luz piscar.</p>' +
          '<p>Agora o diretor comercial senta no caixa 4: <em>“Segura a fila quinze minutos, preciso da tendência de vendas por região dos últimos cinco anos.”</em> A fila trava, os carrinhos se acumulam e a loja para de faturar. O mesmo banco que registra ' + kw('underline', '500 compras por minuto') + ' desaba diante de ' + kw('circle', 'uma única pergunta histórica') + '.</p>' +
          '<p>Por isso existem dois mundos. ' + t('oltp', 'OLTP') + ' é o <strong>caixa</strong>: milhares de transações curtas e simultâneas, cada uma tocando poucas linhas, com garantias ' + t('acid', 'ACID') + '. ' + t('olap', 'OLAP') + ' é a <strong>sala de contabilidade</strong>: poucas consultas enormes que varrem anos de histórico, cruzam tempo, região e produto e agregam.</p>',
        deepDiveHtml: '<p><strong>Por que a modelagem muda entre os dois?</strong> No OLTP, se o endereço de um cliente muda, você quer atualizar um único lugar: a ' + t('normalization', 'normalização em 3FN') + ' evita inconsistência. No OLAP quase não se edita registro solto; lê-se histórico em massa. Repetir alguns atributos numa dimensão (desnormalização deliberada, como no ' + t('star-schema', 'esquema estrela') + ') economiza JOINs caros e simplifica as consultas.</p>',
        stage: { id: 'comp-1-1-vignette', state: 'two-worlds', figLabel: 'FIG. 07 · DOIS MUNDOS', caption: 'Muitas escritas minúsculas de um lado; uma varredura enorme do outro.', keyHint: null },
        inlineCheck: null
      },
      {
        id: 'b11',
        layout: 'split',
        eyebrow: 'Arco 3 · Mão na massa',
        title: 'Por que ler 2 colunas lê 100% do disco (e trava o caixa)',
        kind: 'interactive',
        bodyHtml:
          '<p>A diferença mais física entre os dois mundos está em <strong>como os bytes ficam no disco</strong>. No palco, a mesma tabela de vendas, com 30 colunas, e uma consulta: soma de vendas por estado.</p>' +
          '<p>Comece no ' + sy('row', 'Row-store') + '. No ' + t('row-store', 'armazenamento orientado a linhas') + ', típico do OLTP, cada venda é um bloco contíguo. Gravar uma venda é instantâneo, porque a linha inteira vai junta. Mas para somar <code>valor</code> por <code>estado</code>, o disco lê cada linha inteira, CPF e endereço inclusive: 100% dos bytes para usar 2 colunas.</p>' +
          '<p>Troque para o ' + sy('col', 'Column-store') + '. No ' + t('column-store', 'armazenamento colunar') + ', típico do OLAP, os valores de cada coluna ficam juntos. A mesma soma lê só 2 das 30 colunas, cerca de 6,7% do disco. Valores parecidos lado a lado comprimem muito e permitem <strong>execução vetorizada</strong>: a CPU processa blocos inteiros de uma coluna de uma vez. O preço é a escrita: gravar uma venda solta toca 30 arquivos de coluna, por isso o OLAP prefere cargas em lote.</p>' +
          '<p>Agora abra o ' + sy('dispatch', 'Despachante de Consultas') + ' e mande cinco cargas de trabalho reais para o motor certo. Observe os seis caixas da farmácia: um relatório histórico no banco transacional congela a fila. O padrão: <strong>poucas linhas, escrita concorrente e ACID</strong> vão para o OLTP; <strong>muitas linhas, leitura, agregação e histórico</strong>, para o OLAP.</p>',
        deepDiveHtml: null,
        stage: { id: 'comp-1-1-oltp-olap', state: 'disk-and-dispatch', figLabel: 'LAB 04 · DISCO & DESPACHANTE', caption: 'Compare o que cada formato lê do disco; depois despache as cargas e observe a fila.', keyHint: 'Alterne e despache' },
        inlineCheck: {
          type: 'tf',
          prompt: 'Para economizar infraestrutura, a melhor prática é conectar o painel executivo direto no banco OLTP de produção: dados em tempo real, sem efeito colateral.',
          correct: false,
          feedbackCorrect: 'Isso: é falso. Um painel pesado no OLTP disputa CPU e locks com as transações dos clientes, trava o caixa e ainda expõe quem analisa a um esquema normalizado, sem histórico integrado.',
          feedbackWrong: 'Cuidado: é falso. O painel executivo varre histórico e agrega. No OLTP de produção isso trava as transações dos clientes, e o esquema 3FN não tem o histórico consolidado de várias fontes.'
        }
      },
      {
        id: 'b12',
        layout: 'split',
        eyebrow: 'Arco 3 · Dois mundos',
        title: 'Um arquivo histórico que não muda — e recortes prontos para decidir',
        kind: 'diagram',
        bodyHtml:
          '<p>A rede tem vários OLTPs em paralelo: caixa, ERP de estoque, entregas, financeiro. Cada um usa códigos e formatos de data próprios e guarda só o retrato do momento. Para cruzar vendas, estoque e entregas de três anos, copiar um deles não basta. É preciso um ' + t('dw', 'Data Warehouse') + ': na definição clássica de William Inmon, uma coleção de dados <strong>orientada a assunto</strong>, <strong>integrada</strong>, <strong>variante no tempo</strong> e <strong>não volátil</strong>, em apoio às decisões gerenciais. Na aba <strong>4 Pilares</strong>, clique em cada coluna do templo para ver o antes e o depois. Atenção ao último: não volátil não significa “nunca recebe dado novo”, e sim que o histórico carregado não sofre edição avulsa.</p>' +
          '<p>Um ' + t('data-mart', 'Data Mart') + ' é um recorte desse acervo pronto para uma área decidir: Compras, Vendas, Finanças. Duas escolas discutiram por décadas a ordem de construção (aba <strong>Inmon vs. Kimball</strong>). Na ' + t('inmon', 'abordagem Top-Down de Inmon') + ', primeiro o DW corporativo integrado, depois os marts dependentes. Na ' + t('kimball', 'abordagem Bottom-Up de Kimball') + ', marts dimensionais por processo de negócio, amarrados por ' + t('conformed-dim', 'dimensões conformadas') + ' que todos compartilham.</p>' +
          '<p>Sem essa amarração, cada área calcula do seu jeito e nascem os ' + t('data-silo', 'silos de dados') + ': na aba <strong>Bug dos Silos</strong>, Vendas diz R$ 10M e Finanças diz R$ 8,7M para o mesmo mês. Conforme a definição e veja os números convergirem. Por fim, a <strong>Ponte Moderna</strong>: num Lakehouse em ' + t('medallion', 'arquitetura Medalhão') + ', a camada Silver integra como o DW de Inmon e a Gold entrega marts dimensionais como Kimball. As duas escolas deixam de competir e viram camadas.</p>',
        deepDiveHtml: '<p><strong>DW e Data Mart, lado a lado:</strong> escopo corporativo vs. departamental; múltiplas fontes integradas vs. alimentado pelo DW (dependente) ou por fontes restritas; histórico extenso vs. enxuto e muitas vezes agregado; meses ou anos vs. semanas para implantar; modelagem integrada e normalizada (Inmon) ou marts conformados (Kimball) vs. dimensional (estrela ou floco de neve).</p>',
        stage: { id: 'comp-1-1-dw-mart', state: 'bridge', figLabel: 'FIG. 08 · DW & DATA MART', caption: 'Uma aba por ideia: pilares, escolas, o bug dos silos e a ponte moderna.', keyHint: 'Alterne as abas' },
        inlineCheck: null
      }
    ],

    quiz: {
      title: 'Quiz de Fechamento · Lição 1.1',
      subtitle: 'Fixe Q1 e Q2 no padrão do Enade: teoria, interpretação e pegadinhas.',
      questions: [
        {
          id: 'q1',
          type: 'mc',
          badge: 'Caça ao Erro · Q1',
          promptHtml: '<p>A equipe de dados da rede de farmácias redigiu entradas para o planejamento analítico. <strong>Apenas uma</strong> segue a disciplina orientada a dados com rastreabilidade verificável. Qual?</p>',
          options: [
            { key: 'A', label: 'Objetivo: “Melhorar a gestão de estoque com Big Data.” · KPI: “Coluna on_hand do ERP.”', feedback: 'Objetivo genérico demais e um “KPI” que é só o nome de uma coluna bruta: sem fórmula, unidade nem periodicidade.' },
            { key: 'B', label: 'Objetivo: “Reduzir a taxa semanal de ruptura de medicamentos de uso contínuo.” · KPI: “Proporção de produto-loja-dias com on_hand = 0 sobre os produto-loja-dias observados na semana, restrita a uso contínuo (0 a 1, semanal).”', feedback: 'Objetivo com direção e escopo, ligado a um KPI completo: fórmula, unidade (proporção 0 a 1) e periodicidade (semanal).' },
            { key: 'C', label: 'Objetivo: “Migrar todos os CSVs para Apache Spark até sexta-feira.” · KPI: “Número de tabelas carregadas no cluster.”', feedback: 'Confunde meio tecnológico (ponto de vista de Tecnologia) com objetivo de negócio, e mede entrega técnica em vez de resultado.' },
            { key: 'D', label: 'Objetivo: “Gerar valor com dados em todas as lojas.” · KPI: “Média de quantity por venda.”', feedback: 'Objetivo inverificável (serve para qualquer empresa) e uma média sem ligação com a decisão de compra nem periodicidade definida.' }
          ],
          correctKey: 'B',
          explanationHtml: '<p><strong>Alternativa B.</strong> A cadeia de rastreabilidade só fecha quando o objetivo é verificável (direção + escopo) e aterrissa num KPI com <strong>fórmula, unidade e periodicidade</strong>. A e D chamam coluna ou média solta de KPI; C confunde a ferramenta com o objetivo.</p>'
        },
        {
          id: 'q2',
          type: 'mc',
          badge: 'Enade · Q1 · Complementação Simples',
          promptHtml: '<p>Uma rede de varejo farmacêutico decidiu revisar sua gestão de dados após constatar que diferentes diretorias apresentavam números conflitantes sobre ruptura de estoque e que cópias de arquivos com CPFs de clientes permaneciam espalhadas em pastas sem prazo de exclusão.</p><p>À luz dos princípios de uma organização orientada a dados (<em>data-driven</em>) e do ciclo de vida dos dados (<em>data lifecycle</em>), assinale a alternativa correta.</p>',
          options: [
            { key: 'A', label: 'Para tornar-se data-driven, a rede deve manter todos os dados coletados de forma permanente no banco principal, eliminando a fase de descarte para evitar perda de histórico analítico.', feedback: 'Guardar dado pessoal indefinidamente, sem finalidade, viola a LGPD e ignora arquivamento e descarte.' },
            { key: 'B', label: 'O ciclo de vida dos dados encerra-se na fase de uso, quando o painel gerencial é publicado, cabendo apenas ao ciclo de vida da análise tratar de armazenamento frio e exclusão segura.', feedback: 'Inverte os conceitos: arquivamento e descarte são fases do Ciclo de Vida dos Dados, não do ciclo analítico.' },
            { key: 'C', label: 'Uma organização data-driven parte das decisões de negócio e das regras de governança para orientar a descoberta e o uso dos dados, gerenciando-os ponta a ponta, da coleta ao arquivamento e descarte planejado, em conformidade com políticas como a LGPD.', feedback: 'Decisão e governança primeiro, ciclo de vida completo e descarte planejado conforme a LGPD.' },
            { key: 'D', label: 'Na descoberta de dados (data discovery), a primeira etapa recomendada é gerar visualizações estatísticas e remover imediatamente registros discrepantes ou nulos, antes de verificar o grão das tabelas e as perguntas de negócio.', feedback: 'Nunca se começa por gráficos, nem se “conserta” dado na exploração antes de checar pergunta, grão e completude: mede-se e registra-se.' },
            { key: 'E', label: 'O ciclo de vida da análise de dados e o ciclo de vida dos dados são sinônimos exatos, pois ambos descrevem exclusivamente o treinamento e a implantação de modelos preditivos.', feedback: 'O ciclo dos dados governa o ativo ponta a ponta; o da análise vai da pergunta ao insight operacionalizado.' }
          ],
          correctKey: 'C',
          explanationHtml: '<p><strong>Alternativa C.</strong> Orientação a dados começa pela decisão e pela governança. O ciclo de vida dos dados tem seis fases (coleta, armazenamento, processamento, uso, arquivamento e descarte), e o descarte planejado é exigência da LGPD, não perda.</p>'
        },
        {
          id: 'q3',
          type: 'tf',
          badge: 'V ou F · Pegadinha',
          statementHtml: '<p>Bancos OLAP adotam armazenamento orientado a colunas e <strong>mantêm alta normalização (3FN)</strong> para evitar redundância, o que acelera agregações sobre milhões de linhas.</p>',
          falseHighlight: 'mantêm alta normalização (3FN)',
          correctBool: false,
          explanationHtml: '<p><strong>Falso.</strong> A primeira metade está certa: o colunar lê só as colunas pedidas, comprime e vetoriza. Mas a 3FN é típica do <strong>OLTP</strong>, que precisa atualizar um único lugar em milhares de escritas concorrentes. O OLAP é <strong>desnormalizado/dimensional</strong> (esquema estrela) de propósito, para reduzir JOINs em leituras massivas.</p>'
        },
        {
          id: 'q4',
          type: 'mc',
          badge: 'Enade · Q2 · Resposta Única',
          promptHtml: '<p>Uma plataforma de e-commerce enfrenta lentidão severa no <em>checkout</em> toda segunda-feira de manhã, justamente quando gerentes comerciais e financeiros executam consultas pesadas, com múltiplos agrupamentos e junções sobre três anos de pedidos, direto no banco transacional de produção. Além disso, as duas áreas chegam a números distintos de faturamento mensal, porque cada uma extrai e filtra os dados à sua maneira.</p><p>Qual solução arquitetural resolve, simultaneamente, o impacto operacional e a divergência analítica?</p>',
          options: [
            { key: 'A', label: 'Adicionar mais índices de chave estrangeira e normalizar ainda mais o banco transacional (OLTP), mantendo os relatórios gerenciais rodando sobre ele.', feedback: 'As consultas pesadas continuam travando o checkout, e mais normalização aumenta os JOINs analíticos.' },
            { key: 'B', label: 'Migrar o checkout para um banco analítico colunar (OLAP), substituindo o OLTP por um Data Mart departamental.', feedback: 'Colunar não foi feito para alta concorrência de transações curtas: isso destruiria a operação.' },
            { key: 'C', label: 'Separar a carga analítica num ambiente OLAP com um Data Warehouse corporativo (orientado a assunto, integrado, variante no tempo e não volátil) que consolide a visão única do histórico e alimente Data Marts para as áreas comercial e financeira.', feedback: 'Tira a análise do OLTP e cria uma verdade única integrada, com marts dependentes para cada área.' },
            { key: 'D', label: 'Criar dois Data Marts independentes, cada um conectado às tabelas brutas do OLTP com regras de limpeza próprias de cada gerência, garantindo autonomia total.', feedback: 'Institucionaliza a divergência (silos) e continua sobrecarregando o OLTP.' },
            { key: 'E', label: 'Substituir o banco transacional por planilhas exportadas diariamente em CSV, dispensando camada OLAP ou modelagem dimensional.', feedback: 'Planilhas não escalam, não garantem governança nem integração.' }
          ],
          correctKey: 'C',
          explanationHtml: '<p><strong>Alternativa C.</strong> Dois problemas, duas propriedades: separar OLTP de OLAP protege o checkout; o DW <strong>integrado</strong> acaba com os faturamentos divergentes, e os Data Marts dependentes entregam a visão de cada área sem virar silo.</p>'
        }
      ]
    },

    revisionSummary: {
      traps: [
        { title: 'Chamar coluna bruta de KPI', body: '“on_hand” ou “quantidade” é matéria-prima. KPI tem fórmula, unidade e periodicidade (ex.: taxa semanal de ruptura entre 0 e 1).' },
        { title: 'Objetivo inverificável ou meio disfarçado de fim', body: '“Melhorar a gestão com dados” serve para qualquer empresa; “migrar para Spark” é ferramenta. Objetivo bom tem direção e escopo.' },
        { title: 'Gráfico antes de grão e completude', body: 'Uma chave (loja, produto, dia) duplicada transforma 1 ÷ 7 em 2 ÷ 8: quase o dobro de ruptura, sem nenhum remédio a mais faltando.' },
        { title: 'Descarte como “perda de dados”', body: 'Descarte é fase planejada do ciclo de vida e exigência da LGPD (necessidade e eliminação). Arquivar ≠ descartar.' },
        { title: 'TTL como decisão só técnica', body: 'Janela e relógio (data de ingestão vs. data do evento) são decisões de negócio. Pela data da compra, 99.433 pedidos de 2016–2018 somem na hora.' },
        { title: 'Consertar dados no notebook de exploração', body: 'Na Data Discovery mede-se e registra-se no Data Quality Log; a correção vai para o pipeline versionado.' },
        { title: 'Painel pesado direto no OLTP de produção', body: 'Trava o caixa (locks, CPU) e expõe um esquema 3FN sem histórico integrado.' },
        { title: 'OLAP normalizado / OLTP colunar', body: 'OLTP: linhas, 3FN, ACID, escrita concorrente. OLAP: colunas, desnormalizado (estrela), leitura massiva e cargas em lote.' },
        { title: 'Data Mart independente', body: 'Sem dimensões conformadas, vira silo: Vendas diz R$ 10M, Finanças diz R$ 8,7M.' },
        { title: '“Não volátil” = “não recebe dado novo”', body: 'O DW recebe cargas regulares; o que não acontece é edição avulsa do histórico.' }
      ],
      takeaways: [
        'Relevância nasce da decisão, não do dataset: objetivo → pergunta → KPI → grão → tabelas, e de volta.',
        'Dado → informação → decisão. HiPPO inverte a seta: decide primeiro e procura o número depois.',
        'RM-ODP separa o porquê (Empresarial) e o quê (Informacional) do como (Computacional, Engenharia, Tecnologia).',
        'Ciclo de vida dos dados: Coleta → Armazenamento → Processamento → Uso → Arquivamento → Descarte, com governança em todas as fases.',
        'O ciclo da análise é iterativo e vive em Processamento e Uso; o da engenharia descreve estágios técnicos. Nenhum é sinônimo do ciclo dos dados.',
        'Data Discovery: necessidade → fontes → amostra → perfil → agir, registrando tudo no Data Quality Log.',
        'OLTP = caixa (linhas, 3FN, ACID, milissegundos). OLAP = sala de análise (colunas, estrela, varredura, lote).',
        'O colunar lê só as colunas pedidas (2 de 30, cerca de 6,7%), comprime e vetoriza.',
        'DW de Inmon: orientado a assunto, integrado, variante no tempo, não volátil.',
        'Inmon (Top-Down, marts dependentes) vs. Kimball (Bottom-Up, dimensões conformadas); no Medalhão, Silver ≈ Inmon e Gold ≈ Kimball.'
      ]
    }
  };
})();
