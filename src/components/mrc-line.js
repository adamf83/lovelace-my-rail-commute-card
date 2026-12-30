import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { describeStatus, getDisruptionReason } from '../core/status.js';
import { buildStops, markerPosition, highlightedStops } from '../core/trains.js';
import { estimatedProgress, countdownFor } from '../core/countdown.js';
import { formatTime, formatDuration } from '../core/time.js';
import { platformLabel } from './shared.js';

const ROW = 56; // px per stop: also the touch-target height

/**
 * Line view: one train's journey as a vertical route map. Origin, destination,
 * interchanges and configured stops are emphasised. The moving train marker is
 * interpolated from the timetable (the integration publishes no live position)
 * and is always labelled as an estimate.
 */
export class MrcLine extends LitElement {
  static properties = {
    model: { type: Object },
    config: { type: Object },
    selectedId: { type: String },
    now: { type: Object },
  };

  static styles = [tokens, base, css`
    :host { display: block; padding: 0 var(--mrc-pad) var(--mrc-pad); }
    .tabs { display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 12px; scrollbar-width: thin; }
    .tab { min-height: var(--mrc-touch); padding: 0 14px; border-radius: 999px; border: 1px solid var(--mrc-divider); background: var(--mrc-surface-2); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
    .tab[aria-pressed='true'] { background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface)); border-color: var(--tone); color: var(--tone-fg); }
    .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .time { font-size: calc(3rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .time.cancelled { text-decoration: line-through; text-decoration-thickness: 3px; }
    .sum { color: var(--mrc-text-2); margin: 6px 0 14px; font-size: calc(1rem * var(--mrc-scale)); }
    .status { font-size: calc(1.05rem * var(--mrc-scale)); text-align: right; }
    .reason { margin: 0 0 12px; padding: 8px 12px; border-left: 4px solid var(--tone); background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface)); border-radius: 0 8px 8px 0; }
    ol { list-style: none; margin: 0; padding: 0; position: relative; }
    li { position: relative; height: ${ROW}px; display: flex; align-items: center; padding-left: 44px; font-size: calc(1.2rem * var(--mrc-scale)); }
    li.key { font-weight: 800; }
    li::before { content: ''; position: absolute; left: 13px; top: 0; bottom: 0; width: 8px; background: var(--tone); }
    li.first::before { top: 50%; } li.last::before { bottom: 50%; }
    li .node { position: absolute; left: 7px; width: 20px; height: 20px; border-radius: 50%; box-sizing: border-box; background: var(--mrc-surface); border: 5px solid var(--tone); }
    li.key .node, li.first .node, li.last .node { width: 26px; height: 26px; left: 4px; background: var(--tone); border: 0; }
    li .tag { margin-left: 10px; }
    .marker { position: absolute; left: 0; width: 34px; height: 34px; border-radius: 50%; background: var(--tone-fg); color: var(--mrc-surface); display: flex; align-items: center; justify-content: center; z-index: 2; box-shadow: 0 0 0 4px var(--mrc-surface); transform: translateY(-50%); transition: top 0.8s ease; }
    .marker ha-icon { --mdc-icon-size: 20px; }
    .est { position: absolute; left: 44px; z-index: 2; transform: translateY(-50%); }
    .est .chip { background: var(--mrc-surface); color: var(--mrc-text); }
    .note { margin-top: 10px; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); display: flex; gap: 6px; align-items: flex-start; }
    .empty { color: var(--mrc-text-2); padding: 8px 0; }
  `];

  _train() {
    const m = this.model;
    return m.trains.find((t) => t.train_id === this.selectedId) || m.trains[0];
  }

  _stops(t) {
    const m = this.model;
    const highlight = highlightedStops({ origin: m.origin, destination: m.destination, connections: m.connections, extra: this.config.line_highlight_stops || [] });
    if (m.isMultiLeg && m.legs.length) {
      const out = [];
      m.legs.forEach((leg, i) => {
        const svc = leg.services[0] || {};
        const s = buildStops({ origin: leg.origin_name, destination: leg.destination_name, calling: svc.calling_points || [], highlight });
        if (i > 0 && out.length) { out[out.length - 1] = { ...out[out.length - 1], role: 'change', key: true }; s.shift(); }
        if (i < m.legs.length - 1) s[s.length - 1] = { ...s[s.length - 1], role: 'change', key: true };
        out.push(...s);
      });
      return out;
    }
    return buildStops({ origin: m.origin, destination: m.destination || t.destination, calling: t.calling_points || [], highlight });
  }

  render() {
    const m = this.model;
    const t = this._train();
    if (!t) return nothing;
    const cfg = this.config;
    const status = describeStatus(t);
    const stops = this._stops(t);
    const cd = countdownFor(t, null, {}, this.now);
    const progress = estimatedProgress(t, this.now);
    const pos = markerPosition(progress, stops.length);
    const reason = cfg.show_delay_reason !== false ? getDisruptionReason(t) : '';
    const dur = t.journey_duration ? formatDuration(t.journey_duration) : '';
    const summary = [t.operator, t.destination || m.destination ? `to ${t.destination || m.destination}` : '', dur].filter(Boolean).join(' ');
    return html`
      ${m.trains.length > 1 ? html`<div class="tabs" role="group" aria-label="Choose a train">
        ${m.trains.map((x) => { const s = describeStatus(x); return html`<button class="tab k-${s.kind}" data-no-gesture data-action="select-train" data-id="${x.train_id}"
          aria-pressed="${x.train_id === t.train_id ? 'true' : 'false'}"><ha-icon icon="${s.icon}"></ha-icon>${formatTime(x.scheduled_departure)}</button>`; })}</div>` : nothing}
      <div class="k-${status.kind}" data-train-id="${t.train_id}">
        <div class="head" tabindex="0" role="button" aria-label="${formatTime(t.scheduled_departure)} ${status.label}. Tap for details.">
          <div class="time ${t.is_cancelled ? 'cancelled' : ''}">${formatTime(t.scheduled_departure)}</div>
          <div class="status"><span class="status">${cfg.status_icons !== false ? html`<ha-icon icon="${status.icon}"></ha-icon>` : nothing}<span>${status.label}${cfg.show_platform !== false ? ` · ${platformLabel(t.platform, 'Plat')}` : ''}</span></span></div>
        </div>
        <div class="sum">${summary}${cd.mode !== 'none' && !cd.passed && !t.is_cancelled ? ` · departs in ${cd.minutes} min` : ''}</div>
        ${reason ? html`<div class="reason">${reason}</div>` : nothing}
        ${stops.length > 1 ? html`<ol aria-label="Route">
          ${stops.map((s, i) => html`<li class="${s.key ? 'key' : ''} ${i === 0 ? 'first' : ''} ${i === stops.length - 1 ? 'last' : ''}">
            <span class="node" aria-hidden="true"></span>${s.name}
            ${s.role === 'change' ? html`<span class="chip tag">Change</span>` : nothing}</li>`)}
          ${pos != null && !t.is_cancelled ? html`
            <span class="marker" style="top:${pos * ROW + ROW / 2}px; left:1px" role="img" aria-label="Estimated train position, from the timetable"><ha-icon icon="mdi:train"></ha-icon></span>
            <span class="est" style="top:${pos * ROW + ROW / 2}px"><span class="chip">Estimated from timetable</span></span>` : nothing}
        </ol>` : html`<div class="empty">Route not available for this train.</div>`}
        ${pos != null ? html`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon><span>The train marker is an estimate from the timetable, not live tracking.</span></div>` : nothing}
        ${t.calling_points && t.calling_points.length ? nothing : html`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon><span>Calling points aren't available for this train.</span></div>`}
      </div>`;
  }
}
customElements.define('mrc-line', MrcLine);
