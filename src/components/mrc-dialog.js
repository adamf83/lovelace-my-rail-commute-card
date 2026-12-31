import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { boardStyles } from '../styles/board.js';
import { describeStatus, getDisruptionReason } from '../core/status.js';
import { formatTime, hasClock, formatDuration } from '../core/time.js';
import { getAdditionalTrainAttributes } from '../core/attributes.js';
import { formatLeaveByTime, leaveByMinutesUntil, formatLeaveByCountdown } from '../core/leaveby.js';

/**
 * Train details dialog, shared by both cards and every view. Same status
 * colours and type as the cards; `variant="board"` switches to the amber
 * dot-matrix style. Pure function of its properties: the card passes a fresh
 * `train` on every update (live), and closes the dialog when the train leaves
 * the board.
 */
export class MrcDialog extends LitElement {
  static properties = {
    train: { type: Object },
    context: { type: Object },     // { originLabel, destLabel, rawAttrs, leaveBy, hasHistory, historyEntity }
    variant: { type: String },
    now: { type: Object },
    timeZone: { type: String },
    _copied: { state: true },
  };

  static styles = [tokens, base, boardStyles, css`
    :host { position: fixed; inset: 0; z-index: 9; display: block; }
    .overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.6); display: flex; align-items: flex-end; justify-content: center; padding: 0; }
    @media (min-width: 600px) { .overlay { align-items: center; padding: 24px; } }
    .dialog {
      width: 100%; max-width: 560px; max-height: 92vh; display: flex; flex-direction: column;
      background: var(--mrc-surface); color: var(--mrc-text); border-radius: 20px 20px 0 0; overflow: hidden;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
    }
    @media (min-width: 600px) { .dialog { border-radius: 20px; } }
    .top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 18px 20px 6px; }
    .big { font-size: calc(2.6rem * var(--mrc-scale)); font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .big.cancelled { text-decoration: line-through; text-decoration-thickness: 3px; }
    .top .status { margin-top: 10px; font-size: calc(1.05rem * var(--mrc-scale)); }
    .sub { padding: 0 20px 4px; color: var(--mrc-text-2); font-size: calc(1rem * var(--mrc-scale)); }
    .body { overflow-y: auto; padding: 8px 20px 20px; display: flex; flex-direction: column; gap: 18px; }
    .reason { padding: 10px 14px; border-radius: var(--mrc-radius-sm); background: color-mix(in srgb, var(--tone) var(--mrc-tint), var(--mrc-surface)); border-left: 4px solid var(--tone); font-weight: 600; }
    h4 { margin: 0 0 8px; font-size: calc(0.8rem * var(--mrc-scale)); font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--mrc-text-2); }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
    .field { display: flex; flex-direction: column; gap: 2px; text-align: left; padding: 10px 12px; min-height: var(--mrc-touch); border-radius: var(--mrc-radius-sm); background: var(--mrc-surface-2); position: relative; width: 100%; }
    .field .l { font-size: calc(0.78rem * var(--mrc-scale)); color: var(--mrc-text-2); }
    .field .v { font-size: calc(1.05rem * var(--mrc-scale)); font-weight: 700; overflow-wrap: anywhere; }
    .field .copied { position: absolute; top: 8px; right: 10px; display: none; align-items: center; gap: 4px; font-size: 0.75rem; font-weight: 700; color: var(--mrc-ok-fg); }
    .field.is-copied { outline: 2px solid var(--mrc-ok-fg); outline-offset: -2px; }
    .field.is-copied .copied { display: inline-flex; }
    .field .copied ha-icon { --mdc-icon-size: 14px; }
    .field .hint { position: absolute; top: 9px; right: 10px; opacity: 0; transition: opacity 0.15s; color: var(--mrc-text-2); }
    .field:hover .hint, .field:focus-visible .hint { opacity: 1; }
    .field.is-copied .hint { display: none; }
    .field .hint ha-icon { --mdc-icon-size: 14px; }
    .wide { grid-column: 1 / -1; }
    .foot { padding: 8px 20px 16px; display: flex; justify-content: space-between; align-items: center; gap: 8px; border-top: 1px solid var(--mrc-divider); }
    .changed { color: var(--mrc-warn-fg); }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  `];

  constructor() {
    super();
    this._copied = null;
    this._copyTimer = null;
    this._onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); this._close(); return; }
      if (e.key === 'Tab') this._trapFocus(e);
    };
  }

  connectedCallback() {
    super.connectedCallback();
    this._returnFocus = document.activeElement;
    document.addEventListener('keydown', this._onKey, true);
  }

  firstUpdated() {
    const btn = this.renderRoot.querySelector('.close');
    if (btn) btn.focus();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._onKey, true);
    if (this._copyTimer) { clearTimeout(this._copyTimer); this._copyTimer = null; }
    const r = this._returnFocus;
    if (r && typeof r.focus === 'function' && r.isConnected) r.focus();
  }

  _trapFocus(e) {
    const items = [...this.renderRoot.querySelectorAll('button:not([disabled])')];
    if (!items.length) return;
    const root = this.renderRoot;
    const active = root.activeElement;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (active === first || !active)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  }

  _close() { this.dispatchEvent(new CustomEvent('mrc-close', { bubbles: true, composed: true })); }
  _history() { this.dispatchEvent(new CustomEvent('mrc-history', { bubbles: true, composed: true })); }

  async _copy(key, value) {
    const text = String(value == null ? '' : value).trim();
    if (!text || text === '—') return;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { /* insecure context: fall back */ }
    if (!ok) {
      const area = document.createElement('textarea');
      area.value = text; area.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(area); area.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
    }
    if (!ok) return;
    this._copied = key;
    if (this._copyTimer) clearTimeout(this._copyTimer);
    this._copyTimer = setTimeout(() => { this._copied = null; this._copyTimer = null; }, 1600);
  }

  _field(key, label, value, wide = false) {
    const v = value == null || value === '' ? '—' : value;
    const copied = this._copied === key;
    return html`<button class="field ${wide ? 'wide' : ''} ${copied ? 'is-copied' : ''}" @click="${() => this._copy(key, v)}"
      aria-label="${label}: ${v}. Tap to copy.">
      <span class="l">${label}</span><span class="v">${v}</span>
      <span class="hint" aria-hidden="true"><ha-icon icon="mdi:content-copy"></ha-icon></span>
      <span class="copied" aria-hidden="true"><ha-icon icon="mdi:check"></ha-icon>Copied</span></button>`;
  }

  render() {
    const t = this.train;
    if (!t) return nothing;
    const ctx = this.context || {};
    const status = describeStatus(t);
    const reason = getDisruptionReason(t);
    const expectedIsTime = hasClock(t.expected_departure);
    const delayed = expectedIsTime && formatTime(t.expected_departure) !== formatTime(t.scheduled_departure);
    const additional = getAdditionalTrainAttributes(ctx.rawAttrs || t);
    const lb = ctx.leaveBy;
    const lbMin = lb ? leaveByMinutesUntil(lb.at, this.now) : null;
    const board = this.variant === 'board';
    const platform = t.platform || '';
    const route = [t.operator, ctx.destLabel ? `to ${ctx.destLabel}` : '', t.journey_duration ? formatDuration(t.journey_duration) : ''].filter(Boolean).join(' · ');
    const title = `${formatTime(t.scheduled_departure)}${ctx.originLabel ? ` ${ctx.originLabel}` : ''}${ctx.destLabel ? ` to ${ctx.destLabel}` : ''}`;

    return html`
      <div class="overlay ${board ? 'board' : ''}" @click="${this._close}">
        <div class="dialog k-${status.kind}" role="dialog" aria-modal="true" aria-label="Train details: ${title}" @click="${(e) => e.stopPropagation()}">
          <div class="top">
            <div>
              <div class="big ${t.is_cancelled ? 'cancelled' : ''}">${formatTime(t.scheduled_departure)}</div>
              <div class="status"><ha-icon icon="${status.icon}"></ha-icon><span>${status.label}${platform ? ` · Plat ${platform}` : ''}</span></div>
            </div>
            <button class="btn icon close" @click="${this._close}" title="Close" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="sub">${route}${ctx.originLabel ? html`<br>${ctx.originLabel}${ctx.destLabel ? ` → ${ctx.destLabel}` : ''}` : nothing}</div>
          <div class="body">
            ${reason ? html`<div class="reason">${reason}</div>` : nothing}
            <div class="grid">
              ${this._field('sd', 'Scheduled departure', formatTime(t.scheduled_departure))}
              ${this._field('ed', 'Expected departure', expectedIsTime ? formatTime(t.expected_departure) : (t.expected_departure || '—'))}
              ${t.scheduled_arrival ? this._field('sa', 'Scheduled arrival', formatTime(t.scheduled_arrival)) : nothing}
              ${t.estimated_arrival ? this._field('ea', 'Estimated arrival', formatTime(t.estimated_arrival)) : nothing}
              ${this._field('pl', 'Platform', platform || '—')}
              ${t.platform_changed && t.previous_platform ? this._field('pp', 'Previous platform', t.previous_platform) : nothing}
              ${this._field('op', 'Operator', t.operator || '—')}
              ${t.service_type ? this._field('st', 'Service type', t.service_type) : nothing}
              ${t.journey_duration ? this._field('jt', 'Journey time', `${formatDuration(t.journey_duration)}${t.journey_time_approx ? ' (approx)' : ''}`) : nothing}
              ${delayed ? this._field('dl', 'Delay', `${t.delay_minutes || '—'} min`) : nothing}
            </div>
            ${t.calling_points && t.calling_points.length ? html`<div><h4>Calling at</h4>
              <div class="grid">${this._field('cp', `${t.calling_points.length} stops`, t.calling_points.join(', '), true)}</div></div>` : nothing}
            ${lb ? html`<div><h4>Leave by</h4><div class="grid">
              ${this._field('lb', 'Leave by', `${lb.confirmed ? '' : '~'}${formatLeaveByTime(lb.at, this.timeZone)}${lbMin > 0 ? ` (${formatLeaveByCountdown(lbMin)})` : ' (passed)'}`)}
              ${lb.travelMinutes != null ? this._field('lt', 'Travel time', `${lb.travelMinutes} min (${lb.source === 'live' ? 'live' : 'fixed'})`) : nothing}
              ${lb.bufferMinutes != null ? this._field('lbf', 'Buffer', `${lb.bufferMinutes} min`) : nothing}
              ${lb.departureTime ? this._field('lbd', 'Based on departure', `${lb.departureTime}${lb.confirmed ? '' : ' (scheduled, no new time given)'}`) : nothing}
            </div></div>` : nothing}
            ${additional.length ? html`<div><h4>Additional information</h4><div class="grid">
              ${additional.map((a) => this._field(`x-${a.key}`, a.label, a.value))}</div></div>` : nothing}
          </div>
          ${ctx.hasHistory ? html`<div class="foot"><button class="btn" @click="${this._history}"><ha-icon icon="mdi:chart-line"></ha-icon>View sensor history</button></div>` : nothing}
          <div class="sr" role="status" aria-live="polite">${this._copied ? 'Copied to clipboard' : ''}</div>
        </div>
      </div>`;
  }
}
customElements.define('mrc-dialog', MrcDialog);
