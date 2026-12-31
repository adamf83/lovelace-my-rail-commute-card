import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { buildHeatGrid, gridTitle, resolveBands, BAND_LABELS, formatPct, shortDate } from '../core/history.js';

/** Month heat grid: headline 30-day %, a day-by-day grid, best and worst day. */
export class MrcHistory extends LitElement {
  static properties = {
    breakdown: { type: Array },
    stats: { type: Object },
    bands: { type: Object },
    days: { type: Number },
  };

  static styles = [tokens, base, css`
    :host { display: block; }
    .panel { padding: var(--mrc-pad); display: flex; flex-direction: column; gap: var(--mrc-gap); border-top: 1px solid var(--mrc-divider); }
    h3 { margin: 0; font-size: calc(1.2rem * var(--mrc-scale)); font-weight: 800; }
    .headline { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
    .big { font-size: calc(3.2rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .cap { color: var(--mrc-text-2); font-size: calc(1rem * var(--mrc-scale)); }
    .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
    .cell {
      position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;
      min-height: var(--mrc-touch); border-radius: 10px; font-weight: 600; font-variant-numeric: tabular-nums;
      color: #0b1f0e; font-size: calc(1rem * var(--mrc-scale)); line-height: 1.1;
    }
    .cell .p { display: none; font-size: 0.65em; font-weight: 500; opacity: 0.85; }
    .good { background: #8be39a; }
    .ok { background: #2d6a43; color: #fff; }
    .poor { background: #ffc857; color: #2a1c00; }
    .poor::after { content: '!'; position: absolute; top: 2px; right: 6px; font-weight: 900; font-size: 0.8em; }
    .none { background: transparent; color: var(--mrc-text-2); border: 2px dashed var(--mrc-divider); }
    :host([scheme='light']) .good { background: #5fcf75; }
    .legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: calc(0.9rem * var(--mrc-scale)); }
    .legend span { display: inline-flex; align-items: center; gap: 6px; }
    .sw { width: 14px; height: 14px; border-radius: 4px; display: inline-block; }
    .legend .good-t { color: var(--mrc-ok-fg); } .legend .ok-t { color: var(--mrc-ok-fg); } .legend .poor-t { color: var(--mrc-warn-fg); } .legend .none-t { color: var(--mrc-text-2); }
    .bw { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .bw > div { background: var(--mrc-surface-2); border-radius: var(--mrc-radius-sm); padding: 12px 14px; font-size: calc(0.95rem * var(--mrc-scale)); }
    .bw strong { font-weight: 800; }
    .empty { display: flex; align-items: center; gap: 10px; color: var(--mrc-text-2); padding: 8px 0; }
    @container mrc (min-width: 480px) { .cell .p { display: block; } .grid { grid-template-columns: repeat(10, 1fr); } }
    @container mrc (min-width: 680px) { .grid { grid-template-columns: repeat(15, 1fr); } }
  `];

  render() {
    const bands = resolveBands(this.bands);
    const grid = buildHeatGrid(this.breakdown, this.days || 30, bands);
    const labels = BAND_LABELS(bands);
    if (!grid.hasData && !(this.stats && this.stats.d30 != null)) {
      return html`<div class="panel"><div class="empty" role="status"><ha-icon icon="mdi:chart-box-outline"></ha-icon>
        No reliability data yet. It builds up after a few updates.</div></div>`;
    }
    const d30 = this.stats && this.stats.d30;
    const worst = grid.worst || null;
    const best = grid.best || null;
    return html`<div class="panel">
      <h3>${gridTitle(grid.cells)}</h3>
      <div class="headline"><span class="big">${formatPct(d30)}</span><span class="cap">on time, 30 days</span></div>
      ${grid.cells.length ? html`<div class="grid" role="list" aria-label="Daily on-time percentage">
        ${grid.cells.map((c) => html`<div class="cell ${c.band}" role="listitem"
          title="${shortDate(c.date)}: ${c.pct == null ? 'no data' : `${formatPct(c.pct)} on time (${labels[c.band]})`}"
          aria-label="${shortDate(c.date)}: ${c.pct == null ? 'no data' : `${formatPct(c.pct)} on time, ${labels[c.band]}`}">
          <span>${c.day}</span><span class="p">${c.pct == null ? '' : Math.round(c.pct)}</span></div>`)}
      </div>` : nothing}
      <div class="legend" aria-hidden="true">
        ${['good', 'ok', 'poor', 'none'].map((b) => html`<span class="${b}-t"><i class="sw ${b}"></i>${labels[b]}</span>`)}
      </div>
      ${best || worst ? html`<div class="bw">
        ${worst ? html`<div>Worst day: <strong>${shortDate(worst.date)}, ${formatPct(worst.pct)}</strong></div>` : html`<div></div>`}
        ${best ? html`<div>Best day: <strong>${shortDate(best.date)}, ${formatPct(best.pct)}</strong></div>` : nothing}
      </div>` : nothing}
    </div>`;
  }
}
customElements.define('mrc-history', MrcHistory);
