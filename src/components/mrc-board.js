import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { boardStyles } from '../styles/board.js';
import { getBoardStatus, describeStatus, getDisruptionReason, describeConnection } from '../core/status.js';
import { formatTime, formatClock, formatDuration } from '../core/time.js';
import { ordinal } from '../core/trains.js';
import { formatLeaveByTime } from '../core/leaveby.js';
import { isClaimable } from '../core/delayrepay.js';
import { registerDotFont } from '../assets/dot-font.js';

/**
 * Departure board view: amber dot-matrix on black, scrolling "Calling at" and a
 * live clock. Everything is text: status words, "PLAT CHANGED", "Leave by".
 */
export class MrcBoard extends LitElement {
  static properties = {
    model: { type: Object },
    config: { type: Object },
    now: { type: Object },
    timeZone: { type: String },
  };

  static styles = [tokens, base, boardStyles, css`
    :host { display: block; }
    .board { background: var(--b-bg); color: var(--b-amber); padding: 18px 16px 14px; display: flex; flex-direction: column; min-height: 100%; font-size: calc(1.65rem * var(--mrc-scale)); line-height: 1.1; }
    .station { text-align: center; font-size: calc(2.6rem * var(--mrc-scale)); text-transform: uppercase; letter-spacing: 0.04em; padding-bottom: 10px; border-bottom: 1px solid var(--b-line); margin-bottom: 8px; }
    .leg { margin: 10px 0 2px; color: var(--b-dim); font-size: 1.5rem; text-transform: uppercase; }
    .train { padding: 10px 0; min-height: var(--mrc-touch); cursor: pointer; border-bottom: 1px solid var(--b-line); }
    .train:focus-visible { outline: 2px solid var(--b-amber); outline-offset: 2px; border-radius: 0; }
    .line1 { display: grid; grid-template-columns: auto auto 1fr auto; gap: 0 12px; align-items: baseline; }
    .ord { color: var(--b-dim); } .dest { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .st { text-align: right; white-space: nowrap; }
    .st.bad { text-decoration: underline; text-underline-offset: 3px; }
    .meta { color: var(--b-dim); font-size: calc(1.5rem * var(--mrc-scale)); margin-top: 3px; display: flex; flex-wrap: wrap; gap: 2px 14px; }
    .meta .inv { background: var(--b-amber); color: var(--b-bg); padding: 0 6px; }
    .reason { color: var(--b-amber); font-size: calc(1.5rem * var(--mrc-scale)); margin-top: 3px; }
    .cross { overflow: hidden; white-space: nowrap; margin-top: 4px; color: var(--b-dim); font-size: calc(1.5rem * var(--mrc-scale)); }
    .cross .inner { display: inline-block; animation: scroll var(--dur, 18s) linear 2s infinite; }
    .cross .static { display: none; white-space: normal; }
    @keyframes scroll { to { transform: translateX(-100%); } }
    .cross { text-overflow: clip; }
    @media (prefers-reduced-motion: reduce) { .cross .inner { display: none; } .cross .static { display: block; } .cross { white-space: normal; } }
    :host([no-animations]) .cross .inner { display: none; } :host([no-animations]) .cross .static { display: block; } :host([no-animations]) .cross { white-space: normal; }
    .conn { color: var(--b-dim); border-top: 1px dashed var(--b-line); padding: 6px 0; font-size: 1.5rem; display: flex; gap: 8px; align-items: center; }
    .conn ha-icon { color: var(--b-amber); }
    .empty { padding: 24px 0; text-align: center; color: var(--b-dim); }
    .spacer { flex: 1; min-height: 16px; }
    .clock { text-align: center; font-size: calc(6rem * var(--mrc-scale)); line-height: 1; padding-top: 12px; }
    .clock .colon { animation: blink 2s steps(1) infinite; } @keyframes blink { 50% { opacity: 0.25; } }
    .banner-line { border: 1px solid var(--b-amber); padding: 6px 10px; margin-bottom: 8px; font-size: 1.5rem; text-transform: uppercase; }
    .banner-line b { background: var(--b-amber); color: var(--b-bg); padding: 0 6px; margin-right: 8px; font-weight: 400; }
  `];

  connectedCallback() { super.connectedCallback(); registerDotFont(); }

  _train(t, idx, showCalling, legDest) {
    const cfg = this.config;
    const bs = getBoardStatus(t);
    const kind = describeStatus(t).kind;
    const bad = kind === 'cancelled' || kind === 'major-delay';
    const changed = cfg.platform_change_highlight !== false && t.platform_changed === true;
    const dest = t.destination || legDest || this.model.destination || '';
    const reason = cfg.show_delay_reason !== false ? getDisruptionReason(t) : '';
    const lb = this.model.leaveBy.byTrainId[t.train_id];
    const calling = (t.calling_points || []).join(', ');
    const durText = cfg.show_journey_time && t.journey_duration ? ` · ${formatDuration(t.journey_duration, true)}${t.journey_time_approx ? '*' : ''}` : '';
    const dur = Math.max(10, Math.round(calling.length / 5));
    return html`<div class="train" data-train-id="${t.train_id}" tabindex="0" role="button"
      aria-label="${ordinal(idx + 1)} train, ${formatTime(t.scheduled_departure)} to ${dest}, ${bs}. Tap for details.">
      <div class="line1"><span class="ord">${ordinal(idx + 1)}</span><span>${formatTime(t.scheduled_departure)}</span>
        <span class="dest">${dest}</span><span class="st ${bad ? 'bad' : ''}">${bs}${durText}</span></div>
      <div class="meta">
        ${cfg.show_platform !== false ? html`<span>${t.platform ? (/bus/i.test(t.platform) ? t.platform : `Plat ${t.platform}`) : 'Plat TBC'}</span>` : nothing}
        ${changed ? html`<span class="inv">PLAT CHANGED${t.previous_platform ? ` - WAS ${t.previous_platform}` : ''}</span>` : nothing}
        ${cfg.show_operator !== false && t.operator ? html`<span>${t.operator}</span>` : nothing}
        ${lb ? html`<span>Leave by ${lb.confirmed ? '' : '~'}${formatLeaveByTime(lb.at, this.timeZone)}</span>` : nothing}
        ${cfg.show_delay_repay === true && isClaimable(t, this.model.dr) ? html`<span class="inv">CLAIM</span>` : nothing}
        ${cfg.show_non_catchable_indicator !== false && t.catchable === false ? html`<span class="inv">NO CONNECTION</span>` : nothing}
      </div>
      ${reason ? html`<div class="reason">${reason}</div>` : nothing}
      ${showCalling && calling ? html`<div class="cross" aria-label="Calling at ${calling}">
        <span class="inner" style="--dur:${dur}s" aria-hidden="true">Calling at: ${calling}</span>
        <span class="static">Calling at: ${calling}</span></div>` : nothing}
    </div>`;
  }

  _conn(c) {
    const d = describeConnection(c.status);
    return html`<div class="conn"><ha-icon icon="${d.icon}"></ha-icon>Change at ${c.station_name || c.station}${c.status ? ` - ${c.status}` : ''}${this.config.show_connection_details !== false && c.connecting_summary ? ` - ${c.connecting_summary}` : ''}</div>`;
  }

  _bannerLines() {
    const m = this.model;
    const lines = [];
    if (m.disruption) lines.push(html`<div class="banner-line" role="alert"><b>${m.disruption.severity}</b>${m.disruption.message || 'Disruption on this route'}</div>`);
    if (m.isMultiLeg && !m.journeyFeasible) lines.push(html`<div class="banner-line" role="alert"><b>!</b>This journey is not currently achievable</div>`);
    return lines;
  }

  render() {
    const m = this.model;
    const cfg = this.config;
    const station = (m.origin || 'Departures');
    const clock = formatClock(this.now, this.timeZone);
    const [hh, mm] = clock.split(':');
    return html`<div class="board">
      <div class="station">${station}</div>
      ${this._bannerLines()}
      ${m.isMultiLeg
        ? m.legs.map((leg, i) => html`<div class="leg">Leg ${i + 1}: ${leg.origin_name} to ${leg.destination_name}</div>
          ${leg.services.length ? leg.services.map((t, j) => this._train(t, j, j === 0 || cfg.show_calling_points, leg.destination_name)) : html`<div class="empty">No trains</div>`}
          ${i < m.connections.length ? this._conn(m.connections[i]) : nothing}`)
        : m.trains.map((t, i) => this._train(t, i, i === 0 || cfg.show_calling_points))}
      <div class="spacer"></div>
      <div class="clock" role="timer" aria-label="Current time ${clock}">${hh}<span class="colon">:</span>${mm}</div>
    </div>`;
  }
}
customElements.define('mrc-board', MrcBoard);
