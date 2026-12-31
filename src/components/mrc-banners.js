import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { formatLeaveByTime, leaveByMinutesUntil, formatLeaveByCountdown, leaveByUrgency, leaveByTooltip } from '../core/leaveby.js';

const SEVERITY = {
  minor: { label: 'Minor delays', icon: 'mdi:alert' },
  major: { label: 'Major delays', icon: 'mdi:alert' },
  severe: { label: 'Severe disruption', icon: 'mdi:alert-circle' },
  critical: { label: 'Critical disruption', icon: 'mdi:alert-octagon' },
};

/** Disruption, infeasible-journey, Leave By and Delay Repay banners. */
export class MrcBanners extends LitElement {
  static properties = {
    disruption: { type: Object },
    infeasible: { type: Boolean },
    leaveBy: { type: Object },
    leaveByTrainLabel: { type: String },
    repayCount: { type: Number },
    now: { type: Object },
    timeZone: { type: String },
  };
  static styles = [tokens, base, css`:host { display: block; } .banner { margin-bottom: var(--mrc-gap); } .banner + .banner { margin-top: calc(var(--mrc-gap) * -0.5); } .chev { margin-left: auto; color: var(--mrc-text-2); } .count { font-variant-numeric: tabular-nums; }`];

  _disruption() {
    const d = this.disruption;
    if (!d) return nothing;
    const s = SEVERITY[d.severity] || SEVERITY.minor;
    const clickable = !!d.entityId;
    const inner = html`<ha-icon icon="${s.icon}"></ha-icon>
      <span class="grow"><span class="title">${s.label} on this route</span>${d.message ? html`<span class="detail">${d.message}</span>` : nothing}</span>
      ${clickable ? html`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : nothing}`;
    return clickable
      ? html`<button class="banner sev-${d.severity}" data-no-gesture data-action="open-disruption">${inner}</button>`
      : html`<div class="banner sev-${d.severity}" role="alert">${inner}</div>`;
  }

  _leaveBy() {
    const info = this.leaveBy;
    if (!info) return nothing;
    const mins = leaveByMinutesUntil(info.at, this.now);
    const urgency = leaveByUrgency(mins);
    return html`<div class="banner lb-${urgency}" title="${leaveByTooltip(info)}" role="status">
      <ha-icon icon="${info.source === 'live' ? 'mdi:car-clock' : 'mdi:walk'}"></ha-icon>
      <span class="grow"><span class="title">Leave by ${info.confirmed ? '' : '~'}${formatLeaveByTime(info.at, this.timeZone)}${info.departureTime ? html` for the ${info.departureTime}` : nothing}</span>
        <span class="detail">${urgency === 'now' ? 'Time to go now' : formatLeaveByCountdown(mins)}</span></span>
    </div>`;
  }

  _repay() {
    if (!(this.repayCount > 0)) return nothing;
    const n = this.repayCount;
    return html`<button class="banner repay" data-no-gesture data-action="open-delay-repay">
      <ha-icon icon="mdi:cash-refund"></ha-icon>
      <span class="grow"><span class="title"><span class="count">${n}</span> journey${n === 1 ? '' : 's'} may be eligible for Delay Repay</span>
        <span class="detail">Review and claim</span></span>
      <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></button>`;
  }

  render() {
    return html`${this._disruption()}
      ${this.infeasible ? html`<div class="banner sev-infeasible" role="alert"><ha-icon icon="mdi:alert-octagon"></ha-icon>
        <span class="grow"><span class="title">This journey is not currently achievable</span><span class="detail">A connection will be missed.</span></span></div>` : nothing}
      ${this._leaveBy()}${this._repay()}`;
  }
}
customElements.define('mrc-banners', MrcBanners);
