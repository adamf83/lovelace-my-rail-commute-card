import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { describeStatus, getDisruptionReason } from '../core/status.js';
import { formatTime, hasClock, formatDuration } from '../core/time.js';
import { formatCallingPoints } from '../core/trains.js';
import { statusBadge, platformLabel, platformChangedChip, leaveByChip, claimChip } from './shared.js';

/** One train as a list row (full) or a dense line (compact). */
export class MrcTrainRow extends LitElement {
  static properties = {
    train: { type: Object },
    config: { type: Object },
    mode: { type: String },
    leaveBy: { type: Object },
    claimable: { type: Boolean },
    showDestination: { type: Boolean },
    statusOverride: { type: Object }, // favourites: departed / later today / not running
    timeZone: { type: String },
  };

  static styles = [tokens, base, css`
    :host { display: block; }
    .row { cursor: pointer; }
    .row.compact { padding-top: 6px; padding-bottom: 6px; }
    .row.compact .time { font-size: calc(1.1rem * var(--mrc-scale)); }
    .bar { width: 4px; align-self: stretch; border-radius: 2px; background: var(--tone); margin-right: -4px; }
    .main { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .chips { display: inline-flex; flex-wrap: wrap; gap: 4px; align-items: center; }
    .dest { font-weight: 600; color: var(--mrc-text); }
  `];

  render() {
    const t = this.train;
    if (!t) return nothing;
    const cfg = this.config;
    const compact = this.mode === 'compact';
    const status = this.statusOverride || describeStatus(t);
    const delayed = !t.is_cancelled && hasClock(t.expected_departure) && formatTime(t.expected_departure) !== formatTime(t.scheduled_departure);
    const reason = cfg.show_delay_reason !== false && !compact ? getDisruptionReason(t) : '';
    const changed = cfg.platform_change_highlight !== false && t.platform_changed === true;
    const notCatchable = cfg.show_non_catchable_indicator !== false && t.catchable === false;
    const bits = [];
    if (this.showDestination && t.destination) bits.push(html`<span class="dest">to ${t.destination}</span>`);
    if (cfg.show_platform !== false) bits.push(changed ? html`<strong>${platformLabel(t.platform, compact ? 'Plat' : 'Platform')}</strong>` : platformLabel(t.platform, compact ? 'Plat' : 'Platform'));
    if (cfg.show_operator !== false && t.operator && !compact) bits.push(t.operator);
    if (cfg.show_journey_time && t.journey_duration) bits.push(`${formatDuration(t.journey_duration, true)}${t.journey_time_approx ? '*' : ''}`);

    const label = `${formatTime(t.scheduled_departure)}${t.destination ? ` to ${t.destination}` : ''}, ${status.label}`;
    return html`
      <div class="row k-${status.kind} ${compact ? 'compact' : ''}" data-train-id="${t.train_id}" tabindex="0" role="button" aria-label="${label}. Tap for details.">
        <div class="time">${delayed ? html`<s>${formatTime(t.scheduled_departure)}</s>${formatTime(t.expected_departure)}` : formatTime(t.scheduled_departure)}</div>
        <div class="main">
          <div class="sub">${bits.map((b, i) => html`${i ? html`<span aria-hidden="true">·</span>` : nothing}${b}`)}</div>
        </div>
        <div class="chips-status">
          ${statusBadge(status, { icons: cfg.status_icons !== false })}
        </div>
        ${changed || notCatchable || this.leaveBy || this.claimable ? html`<div class="extra"><span class="chips">
          ${changed ? platformChangedChip(t) : nothing}
          ${notCatchable ? html`<span class="chip not-catchable" title="Won't make the next connection"><ha-icon icon="mdi:content-cut"></ha-icon>Won't make the connection</span>` : nothing}
          ${leaveByChip(this.leaveBy, this.timeZone)}
          ${this.claimable ? claimChip('May be eligible for Delay Repay. Open the claims panel.') : nothing}
        </span></div>` : nothing}
        ${reason ? html`<div class="reason">${reason}</div>` : nothing}
        ${cfg.show_calling_points && !compact && t.calling_points && t.calling_points.length
          ? html`<div class="extra">Calling at: ${formatCallingPoints(t.calling_points, cfg.max_calling_points)}</div>` : nothing}
      </div>`;
  }
}
customElements.define('mrc-train-row', MrcTrainRow);
