import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { groupTrainsByDestination } from '../core/trains.js';
import { getGroupStatus, getSeverityDotClass, describeConnection } from '../core/status.js';
import { formatTime } from '../core/time.js';
import { isClaimable } from '../core/delayrepay.js';
import './mrc-train-row.js';

/**
 * Train list: flat, grouped by destination, or leg-by-leg with connection rows.
 * Used by the `full` view (below the hero) and by `compact`.
 */
export class MrcList extends LitElement {
  static properties = {
    model: { type: Object },
    config: { type: Object },
    mode: { type: String },        // 'full' | 'compact'
    skipFirst: { type: Boolean },  // full: hero already shows the first train
    timeZone: { type: String },
  };

  static styles = [tokens, base, css`:host { display: block; } .legs-note { padding: 0 var(--mrc-pad); }`];

  _row(t, showDestination = false) {
    const m = this.model;
    return html`<mrc-train-row .train="${t}" .config="${this.config}" mode="${this.mode}"
      .leaveBy="${m.leaveBy.byTrainId[t.train_id]}" .claimable="${this.config.show_delay_repay === true && isClaimable(t, m.dr)}"
      .showDestination="${showDestination}" timeZone="${this.timeZone || ''}"></mrc-train-row>`;
  }

  _connection(conn) {
    const d = describeConnection(conn.status);
    const show = this.config.show_connection_details !== false;
    return html`<div class="connection t-${d.tone}" role="group" aria-label="Change at ${conn.station_name || conn.station}: ${conn.status}">
      <ha-icon icon="${d.icon}"></ha-icon>
      <div>
        <div class="station">Change at ${conn.station_name || conn.station}${conn.status ? html` · ${conn.status}` : nothing}</div>
        ${show ? html`<div class="detail">${conn.arrival_time ? `Arr ${formatTime(conn.arrival_time)}` : ''}${conn.connecting_departure ? ` → Dep ${formatTime(conn.connecting_departure)}` : ''}${conn.buffer_minutes != null ? ` (${conn.buffer_minutes}m buffer)` : ''}</div>
          ${conn.connecting_summary ? html`<div class="detail">${conn.connecting_summary}</div>` : nothing}` : nothing}
      </div>
    </div>`;
  }

  _groupHead(label, status, prefix) {
    return html`<div class="group-head"><span>${prefix}</span><span style="flex:1">${label}</span>
      <span class="dot sev-${getSeverityDotClass(status).replace('status-', '')}" role="img" aria-label="${status}" title="${status}"></span></div>`;
  }

  render() {
    const m = this.model;
    const cfg = this.config;
    if (m.isMultiLeg) {
      return html`${m.legs.map((leg, i) => html`
        <div class="group">${this._groupHead(`${leg.origin_name} → ${leg.destination_name}`, leg.overall_status || 'Normal', `${i + 1}.`)}
          ${(this.skipFirst && i === 0 ? leg.services.slice(1) : leg.services).map((t) => this._row(t))}</div>
        ${i < m.connections.length ? this._connection(m.connections[i]) : nothing}`)}`;
    }
    const trains = this.skipFirst ? m.trains.slice(1) : m.trains;
    if (m.multiDestination && cfg.group_by_destination !== false) {
      const groups = groupTrainsByDestination(trains);
      return html`${[...groups.entries()].map(([dest, ts]) => {
        const sg = m.servicesByDestination && m.servicesByDestination[dest];
        const status = sg && sg.status ? sg.status : getGroupStatus(ts);
        return html`<div class="group">${this._groupHead(dest, status, '→')}${ts.map((t) => this._row(t))}</div>`;
      })}`;
    }
    return html`${trains.map((t) => this._row(t, m.multiDestination))}`;
  }
}
customElements.define('mrc-list', MrcList);
