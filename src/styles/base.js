import { css } from 'lit';

/** Shared building blocks: buttons, chips, status badge, banners, rows, panels. */
export const base = css`
  * { box-sizing: border-box; }
  ha-icon { --mdc-icon-size: 1.15em; flex: none; }

  /* ---- touch targets: every interactive control is at least 44px ---- */
  button {
    font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0;
    cursor: pointer; -webkit-tap-highlight-color: transparent;
  }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    min-height: var(--mrc-touch); min-width: var(--mrc-touch); padding: 0 14px;
    border-radius: 999px; border: 1px solid var(--mrc-divider);
    background: var(--mrc-surface-2); font-weight: 600; font-size: calc(0.9rem * var(--mrc-scale));
  }
  .btn.primary { background: var(--mrc-accent); border-color: transparent; color: var(--text-primary-color, #fff); }
  .btn.icon { padding: 0; }
  .btn[disabled] { opacity: 0.5; cursor: default; }
  :focus-visible { outline: 3px solid var(--mrc-accent); outline-offset: 2px; border-radius: 6px; }
  [data-train-id] { cursor: pointer; }
  [data-train-id]:focus-visible { outline-offset: -3px; }

  /* ---- status badge: icon + text, never colour alone ---- */
  .status {
    display: inline-flex; align-items: center; gap: 0.35em; font-weight: 600;
    color: var(--tone-fg, var(--mrc-text)); line-height: 1.2;
  }
  .status.strike-time { text-decoration: none; }

  /* ---- chips ---- */
  .chip {
    display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; min-height: 24px;
    border-radius: 999px; font-size: calc(0.75rem * var(--mrc-scale)); font-weight: 600; line-height: 1.3;
    border: 1px solid currentColor; background: transparent; white-space: nowrap;
  }
  .chip ha-icon { --mdc-icon-size: 14px; }
  .chip-tap { /* chips that act as buttons get a 44px hit area without growing */
    position: relative;
  }
  .chip-tap::after { content: ''; position: absolute; inset: -10px -4px; }
  .chip.leave-by { color: var(--mrc-accent); }
  .chip.leave-by.estimated { border-style: dashed; }
  .chip.leave-by.passed { text-decoration: line-through; opacity: 0.7; }
  .chip.claim { color: var(--mrc-warn-fg); }
  .chip.platform-changed { color: var(--mrc-warn-fg); background: color-mix(in srgb, var(--mrc-warn) 18%, transparent); }
  .chip.not-catchable { color: var(--mrc-major-fg); }

  /* ---- banners ---- */
  .banner {
    display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
    padding: 10px var(--mrc-pad); min-height: var(--mrc-touch);
    background: color-mix(in srgb, var(--tone, var(--mrc-muted)) var(--mrc-tint), var(--mrc-surface));
    border-left: 4px solid var(--tone, var(--mrc-muted)); color: var(--mrc-text);
    font-size: calc(0.9rem * var(--mrc-scale));
  }
  .banner > ha-icon { --mdc-icon-size: 22px; color: var(--tone-fg, var(--mrc-text)); }
  .banner .grow { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .banner .title { font-weight: 700; color: var(--tone-fg, var(--mrc-text)); }
  .banner .detail { color: var(--mrc-text-2); font-size: 0.9em; }
  button.banner { border-top: 0; border-right: 0; border-bottom: 0; cursor: pointer; }
  .banner.sev-minor { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .banner.sev-major, .banner.sev-severe { --tone: var(--mrc-major); --tone-fg: var(--mrc-major-fg); }
  .banner.sev-critical, .banner.sev-infeasible { --tone: var(--mrc-cancel); --tone-fg: var(--mrc-cancel-fg); }
  .banner.lb-later { --tone: var(--mrc-accent); --tone-fg: var(--mrc-accent); }
  .banner.lb-soon { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .banner.lb-now { --tone: var(--mrc-major); --tone-fg: var(--mrc-major-fg); }
  .banner.repay { --tone: var(--mrc-accent); --tone-fg: var(--mrc-accent); }

  /* ---- rows ---- */
  .row {
    display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 2px 12px;
    padding: 10px var(--mrc-pad); min-height: var(--mrc-touch);
  }
  .row + .row, .group + .group { border-top: 1px solid var(--mrc-divider); }
  .row .time { font-size: calc(1.35rem * var(--mrc-scale)); font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; }
  .row .time s { font-size: 0.6em; font-weight: 500; color: var(--mrc-text-2); margin-right: 4px; }
  .row .sub { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: center; }
  .row .reason { grid-column: 1 / -1; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
  .row .extra { grid-column: 1 / -1; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
  .row.k-cancelled .time { text-decoration: line-through; text-decoration-thickness: 2px; }
  .row.dim { opacity: 0.6; }

  .group-head {
    display: flex; align-items: center; gap: 8px; padding: 8px var(--mrc-pad) 4px;
    font-size: calc(0.8rem * var(--mrc-scale)); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
    color: var(--mrc-text-2); background: var(--mrc-surface-2);
  }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--tone, var(--mrc-muted)); flex: none; }
  .dot.sev-normal { --tone: var(--mrc-ok); }
  .dot.sev-minor { --tone: var(--mrc-warn); }
  .dot.sev-major { --tone: var(--mrc-major); }
  .dot.sev-critical { --tone: var(--mrc-cancel); }

  .connection {
    display: flex; align-items: center; gap: 10px; padding: 8px var(--mrc-pad);
    border-top: 1px dashed var(--mrc-divider); border-bottom: 1px dashed var(--mrc-divider);
    background: color-mix(in srgb, var(--tone) 10%, var(--mrc-surface));
  }
  .connection ha-icon { --mdc-icon-size: 22px; color: var(--tone-fg); }
  .connection .station { font-weight: 700; color: var(--tone-fg); }
  .connection .detail { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
  .connection.t-ok { --tone: var(--mrc-ok); --tone-fg: var(--mrc-ok-fg); }
  .connection.t-warn { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .connection.t-bad { --tone: var(--mrc-cancel); --tone-fg: var(--mrc-cancel-fg); }
  .connection.t-muted { --tone: var(--mrc-muted); --tone-fg: var(--mrc-muted-fg); }

  /* ---- states ---- */
  .state {
    display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center;
    padding: 32px var(--mrc-pad); color: var(--mrc-text-2);
  }
  .state ha-icon { --mdc-icon-size: 48px; opacity: 0.7; }
  .state .title { color: var(--mrc-text); font-weight: 700; font-size: calc(1.05rem * var(--mrc-scale)); }
`;
