import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { describeStatus, getDisruptionReason } from '../core/status.js';
import { countdownFor, ringFraction, longGapAfter } from '../core/countdown.js';
import { formatTime, hasClock } from '../core/time.js';
import { formatDuration } from '../core/time.js';
import { formatPct } from '../core/history.js';
import { statusBadge, platformLabel, platformChangedChip, leaveByChip, claimChip } from './shared.js';
import './mrc-ring.js';

/**
 * Hero view: the answer to "do I need to leave now?". Pure function of its
 * properties; the card owns data, time and actions.
 */
export class MrcHero extends LitElement {
  static properties = {
    train: { type: Object },
    following: { type: Object },
    config: { type: Object },
    now: { type: Object },
    leaveBy: { type: Object },        // reading for the hero train
    followingLeaveBy: { type: Object },
    claimable: { type: Boolean },
    followingClaimable: { type: Boolean },
    stats: { type: Object },
    historyToggle: { type: Boolean }, // chips open the history panel
    historyOpen: { type: Boolean },
    timeZone: { type: String },
    showDestination: { type: Boolean },
    hideFollowing: { type: Boolean }, // the list below already shows following trains
  };

  static styles = [tokens, base, css`
    :host { display: flex; flex-direction: column; flex: 1; gap: var(--mrc-gap); padding: 0 var(--mrc-pad) var(--mrc-pad); }
    .panel {
      display: grid; grid-template-columns: minmax(96px, 38%) 1fr; align-items: center; gap: 16px;
      padding: 16px; border-radius: var(--mrc-radius);
      background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface));
      border: 1.5px solid color-mix(in srgb, var(--tone) 45%, transparent);
    }
    .panel:focus-visible { outline-offset: 2px; }
    .time { font-size: calc(3.1rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .time.cancelled { text-decoration: line-through; text-decoration-thickness: 3px; opacity: 0.85; }
    .sched { display: block; font-size: calc(0.95rem * var(--mrc-scale)); color: var(--mrc-text-2); font-weight: 500; letter-spacing: 0; margin-bottom: 2px; }
    .sched s { text-decoration-thickness: 2px; }
    .meta { margin-top: 8px; display: flex; flex-direction: column; gap: 5px; font-size: calc(1.05rem * var(--mrc-scale)); }
    .meta .line { color: var(--tone-fg); opacity: 0.95; }
    .meta .line strong { font-weight: 800; }
    .meta .status { font-size: calc(1.15rem * var(--mrc-scale)); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
    .reason { margin-top: 2px; font-size: calc(0.9rem * var(--mrc-scale)); color: var(--mrc-text-2); }
    .dest { color: var(--mrc-text-2); font-size: calc(0.95rem * var(--mrc-scale)); }

    .next { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2px 12px; padding: 14px 16px; border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); min-height: var(--mrc-touch); }
    .next .time-s { font-size: calc(1.7rem * var(--mrc-scale)); font-weight: 800; line-height: 1.1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    .next .time-s s { font-size: 0.55em; font-weight: 500; color: var(--mrc-text-2); margin-right: 6px; }
    .next.k-cancelled .time-s { text-decoration: line-through; }
    .next .sub { color: var(--mrc-text-2); font-size: calc(0.95rem * var(--mrc-scale)); grid-column: 1; display: flex; flex-wrap: wrap; gap: 4px 6px; align-items: center; }
    .next .status { grid-row: 1; grid-column: 2; font-size: calc(1.05rem * var(--mrc-scale)); }
    .next .chips { grid-column: 1 / -1; margin: 2px 0 0; }

    .gap { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); color: var(--mrc-text-2); font-size: calc(1rem * var(--mrc-scale)); }
    .gap ha-icon { color: var(--mrc-warn-fg); --mdc-icon-size: 22px; }
    .gap strong { color: var(--mrc-warn-fg); font-weight: 800; }

    .spacer { flex: 1; min-height: 0; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .stat { display: flex; flex-direction: column; justify-content: center; gap: 2px; text-align: left; min-height: 64px; padding: 10px 14px; border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); }
    .stat .v { font-size: calc(1.55rem * var(--mrc-scale)); font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    .stat .l { font-size: calc(0.85rem * var(--mrc-scale)); color: var(--mrc-text-2); }
    button.stat { border: 1px solid transparent; }
    button.stat[aria-expanded='true'] { border-color: var(--mrc-accent); }

    @container mrc (max-width: 340px) {
      .panel { grid-template-columns: 1fr; justify-items: center; text-align: center; }
      .meta, .chips { align-items: center; justify-content: center; }
    }
    @container mrc (min-width: 560px) {
      .panel { grid-template-columns: 200px 1fr; padding: 24px; gap: 28px; }
      .time { font-size: calc(4.2rem * var(--mrc-scale)); }
      .stats { max-width: 560px; }
    }
  `];

  _statusFor(t) { return describeStatus(t); }

  _renderPanel() {
    const t = this.train;
    const cfg = this.config;
    const status = this._statusFor(t);
    const cd = countdownFor(t, this.leaveBy, cfg, this.now);
    const cancelled = !!t.is_cancelled;
    const delayed = !cancelled && hasClock(t.expected_departure) && formatTime(t.expected_departure) !== formatTime(t.scheduled_departure);
    const bigTime = delayed ? formatTime(t.expected_departure) : formatTime(t.scheduled_departure);
    const arrival = t.estimated_arrival && hasClock(t.estimated_arrival) ? t.estimated_arrival : t.scheduled_arrival;
    const reason = cfg.show_delay_reason !== false ? getDisruptionReason(t) : '';
    const platformChanged = cfg.platform_change_highlight !== false && t.platform_changed === true;
    const showPlatform = cfg.show_platform !== false;
    const showOp = cfg.show_operator !== false && t.operator;

    const desc = cancelled
      ? `Cancelled: the ${formatTime(t.scheduled_departure)}`
      : cd.mode === 'none' ? `${bigTime} departure`
        : cd.passed ? (cd.mode === 'leave-by' ? 'Time to leave now' : 'Departing now')
          : `${cd.minutes} minute${cd.minutes === 1 ? '' : 's'} ${cd.caption}`;

    const ariaLabel = `${formatTime(t.scheduled_departure)} to ${t.destination || ''}, ${status.label}${showPlatform ? `, ${platformLabel(t.platform)}` : ''}. Tap for details.`;

    return html`
      <div class="panel k-${status.kind}" data-train-id="${t.train_id}" tabindex="0" role="button" aria-label="${ariaLabel}">
        <mrc-ring
          fraction="${cancelled ? 0 : ringFraction(cd.minutes, 30)}"
          label="${cd.label}" unit="${cd.unit}" description="${desc}"
          icon="${cancelled ? 'mdi:close-circle-outline' : ''}"
          ?urgent="${cd.urgent}"></mrc-ring>
        <div>
          ${delayed ? html`<span class="sched">Scheduled <s>${formatTime(t.scheduled_departure)}</s></span>` : nothing}
          <div class="time ${cancelled ? 'cancelled' : ''}">${bigTime}</div>
          <div class="meta">
            ${this.showDestination && t.destination ? html`<div class="dest">to ${t.destination}</div>` : nothing}
            ${showPlatform || showOp ? html`<div class="line">
              ${showPlatform ? html`${platformChanged ? html`<strong>${platformLabel(t.platform)}</strong>` : platformLabel(t.platform)}` : nothing}${showPlatform && showOp ? ' · ' : ''}${showOp ? t.operator : nothing}
            </div>` : nothing}
            ${statusBadge(status, { icons: cfg.status_icons !== false })}
            ${arrival && !cancelled ? html`<div class="line">Arrives ${formatTime(arrival)}${cfg.show_journey_time && t.journey_duration ? html` · ${formatDuration(t.journey_duration)}${t.journey_time_approx ? '*' : ''}` : nothing}</div>` : nothing}
            ${cd.mode === 'leave-by' && !cancelled ? html`<div class="line">${cd.passed ? 'Time to leave now' : `Leave in ${cd.minutes} min`}</div>` : nothing}
            ${platformChanged || this.claimable || this.leaveBy ? html`<div class="chips">
              ${platformChanged ? platformChangedChip(t) : nothing}
              ${leaveByChip(this.leaveBy, this.timeZone)}
              ${this.claimable ? claimChip(t.is_cancelled ? 'Cancelled - may be eligible for Delay Repay. Open the claims panel.' : 'May be eligible for Delay Repay. Open the claims panel.') : nothing}
            </div>` : nothing}
            ${reason ? html`<div class="reason">${reason}</div>` : nothing}
          </div>
        </div>
      </div>
    `;
  }

  _renderFollowing() {
    const t = this.following;
    if (!t) return nothing;
    const cfg = this.config;
    const status = this._statusFor(t);
    const delayed = !t.is_cancelled && hasClock(t.expected_departure) && formatTime(t.expected_departure) !== formatTime(t.scheduled_departure);
    const arrival = t.estimated_arrival && hasClock(t.estimated_arrival) ? t.estimated_arrival : t.scheduled_arrival;
    const bits = [];
    if (arrival && !t.is_cancelled) bits.push(`Arrives ${formatTime(arrival)}`);
    if (cfg.show_platform !== false) bits.push(platformLabel(t.platform, 'platform').replace(/^platform TBC$/, 'platform TBC'));
    const changed = cfg.platform_change_highlight !== false && t.platform_changed === true;
    return html`
      <div class="next k-${status.kind}" data-train-id="${t.train_id}" tabindex="0" role="button"
        aria-label="Following train ${formatTime(t.scheduled_departure)}, ${status.label}">
        <div class="time-s">${delayed ? html`<s>${formatTime(t.scheduled_departure)}</s>${formatTime(t.expected_departure)}` : formatTime(t.scheduled_departure)}</div>
        ${statusBadge(status, { icons: cfg.status_icons !== false })}
        <div class="sub">${bits.join(' · ')}</div>
        ${changed || this.followingLeaveBy || this.followingClaimable ? html`<div class="chips">
          ${changed ? platformChangedChip(t) : nothing}
          ${leaveByChip(this.followingLeaveBy, this.timeZone)}
          ${this.followingClaimable ? claimChip('May be eligible for Delay Repay. Open the claims panel.') : nothing}
        </div>` : nothing}
      </div>
    `;
  }

  _renderGap() {
    if (!this.following) return nothing;
    const gap = longGapAfter(this.train, this.following, this.config.long_gap_minutes, this.now);
    if (!gap) return nothing;
    return html`<div class="gap" role="note"><ha-icon icon="mdi:timer-sand"></ha-icon>
      <span>After ${gap.after} there's a <strong>${gap.minutes} min wait</strong> for the next one.</span></div>`;
  }

  _renderStats() {
    const s = this.stats;
    if (!s || this.config.show_reliability_chips === false) return nothing;
    const tiles = [['today', 'on time today'], ['d7', '7 days'], ['d30', '30 days']];
    const body = (k, label) => html`<span class="v">${formatPct(s[k])}</span><span class="l">${label}</span>`;
    return html`<div class="stats" role="group" aria-label="On-time reliability">
      ${tiles.map(([k, label]) => this.historyToggle
        ? html`<button class="stat" data-no-gesture data-action="toggle-history" aria-expanded="${this.historyOpen ? 'true' : 'false'}"
            aria-label="${label}: ${formatPct(s[k])}. ${this.historyOpen ? 'Hide' : 'Show'} reliability history">${body(k, label)}</button>`
        : html`<div class="stat">${body(k, label)}</div>`)}
    </div>`;
  }

  render() {
    if (!this.train) return nothing;
    return html`${this._renderPanel()}${this.hideFollowing ? nothing : this._renderFollowing()}${this._renderGap()}<div class="spacer"></div>${this._renderStats()}`;
  }
}
customElements.define('mrc-hero', MrcHero);
