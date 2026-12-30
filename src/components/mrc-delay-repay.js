import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';
import { groupClaimsByService, safeClaimUrl, bulkVisibility } from '../core/delayrepay.js';
import { formatTime, parseIsoDate } from '../core/time.js';

const fmtDate = (iso) => {
  const d = parseIsoDate(iso);
  return d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
};
const isClock = (v) => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v);

function stopTime(scheduled, expected) {
  if (!scheduled && !expected) return '';
  const base = scheduled ? formatTime(scheduled) : '';
  if (isClock(expected) && expected !== scheduled) return html`<s>${base}</s> <strong>${formatTime(expected)}</strong>`;
  if (expected && !isClock(expected) && String(expected).toLowerCase() !== 'on time') return html`${base} <em>${expected}</em>`;
  return base;
}

/** Claims panel: grouped journeys, claim/dismiss, bulk actions and per-claim service details. */
export class MrcDelayRepay extends LitElement {
  static properties = {
    dr: { type: Object },
    state: { type: Object }, // DelayRepayController.state
  };

  static styles = [tokens, base, css`
    :host { display: block; }
    .panel { padding: var(--mrc-pad); border-top: 1px solid var(--mrc-divider); display: flex; flex-direction: column; gap: 10px; }
    .head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; font-weight: 700; }
    .head .deadline { color: var(--mrc-text-2); font-weight: 500; font-size: 0.9em; }
    .bulk, .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .note { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
    .error { color: var(--mrc-major-fg); font-weight: 600; font-size: calc(0.9rem * var(--mrc-scale)); }
    .empty { text-align: center; padding: 16px 0; color: var(--mrc-text-2); display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .empty ha-icon { --mdc-icon-size: 32px; color: var(--mrc-ok-fg); }
    .group { display: flex; flex-direction: column; gap: 8px; }
    .group-head { background: none; padding: 6px 0 0; text-transform: none; letter-spacing: 0; flex-wrap: wrap; }
    .claim { background: var(--mrc-surface-2); border-radius: var(--mrc-radius-sm); padding: 4px 12px 12px; display: flex; flex-direction: column; gap: 6px; }
    .sum { display: flex; flex-direction: column; gap: 2px; min-height: var(--mrc-touch); justify-content: center; cursor: pointer; padding-top: 6px; }
    .l1 { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-weight: 600; }
    .l1 .chev { margin-left: auto; transition: transform 0.2s; } .chev.open { transform: rotate(180deg); }
    .when { font-variant-numeric: tabular-nums; }
    .delay { font-weight: 800; }
    .delay.minor { color: var(--mrc-warn-fg); } .delay.major { color: var(--mrc-major-fg); } .delay.cancelled { color: var(--mrc-cancel-fg); }
    .l2 { display: flex; gap: 10px; flex-wrap: wrap; color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); align-items: center; }
    .l2 a { color: var(--mrc-accent); font-weight: 600; display: inline-flex; align-items: center; min-height: var(--mrc-touch); }
    dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 0; font-size: calc(0.9rem * var(--mrc-scale)); }
    dt { color: var(--mrc-text-2); } dd { margin: 0; }
    ol.stops { margin: 4px 0 0; padding: 0; list-style: none; font-size: calc(0.9rem * var(--mrc-scale)); }
    ol.stops li { display: flex; justify-content: space-between; gap: 8px; padding: 3px 0; border-bottom: 1px solid var(--mrc-divider); }
    li.cancelled { text-decoration: line-through; color: var(--mrc-text-2); }
  `];

  _details(claim) {
    const s = this.state.details[claim.key] || { status: 'loading', claim };
    const full = s.claim || claim;
    const d = full.details || null;
    const stops = d && Array.isArray(d.calling_points) ? d.calling_points : [];
    const cancelled = full.is_cancelled === true;
    const confirmed = full.confirmation === 'confirmed';
    const arrival = full.arrival && full.arrival !== 'On time' ? formatTime(full.arrival) : null;
    return html`<div role="region" aria-label="Service details">
      ${s.status === 'loading' ? html`<div class="note" role="status">Loading service details…</div>` : nothing}
      ${s.status === 'error' ? html`<div class="error" role="alert">${s.error}</div>` : nothing}
      <dl>
        <dt>Status</dt><dd>${confirmed ? (cancelled ? 'Confirmed cancellation' : 'Confirmed against the actual arrival') : 'Estimated from the live forecast - verify before claiming'}</dd>
        ${full.operator ? html`<dt>Operator</dt><dd>${full.operator}</dd>` : nothing}
        ${full.service_id ? html`<dt>Service ID</dt><dd>${full.service_id}</dd>` : nothing}
        ${d && d.platform ? html`<dt>Platform</dt><dd>${d.platform}</dd>` : nothing}
        <dt>Departs</dt><dd>${stopTime(full.scheduled_departure, d && d.expected_departure)} from ${full.origin}</dd>
        ${full.scheduled_arrival ? html`<dt>${confirmed && !cancelled ? 'Arrived' : 'Arrives'}</dt>
          <dd>${cancelled ? `${formatTime(full.scheduled_arrival)} at ${full.destination} (cancelled)` : html`${stopTime(full.scheduled_arrival, arrival)} at ${full.destination}`}</dd>` : nothing}
        ${full.delay_minutes != null && !cancelled ? html`<dt>Delay</dt><dd>${full.delay_minutes} min${full.tier ? ` (${full.tier}+ min band)` : ''}</dd>` : nothing}
        ${full.delay_reason ? html`<dt>Reason</dt><dd>${full.delay_reason}</dd>` : nothing}
        ${full.claim_deadline ? html`<dt>Claim by</dt><dd>${fmtDate(full.claim_deadline)}</dd>` : nothing}
      </dl>
      ${stops.length ? html`<div class="note" style="margin-top:8px">Calling at</div><ol class="stops">
        ${stops.map((st) => html`<li class="${st.is_cancelled ? 'cancelled' : ''}"><span>${st.name}</span><span>${st.is_cancelled ? 'Cancelled' : stopTime(st.scheduled, st.expected)}</span></li>`)}</ol>`
        : (s.status === 'ready' ? html`<div class="note">Stop details were not recorded for this journey.</div>` : nothing)}
    </div>`;
  }

  _row(claim, inProgress = false) {
    const st = this.state;
    const busy = st.busy.has(claim.key);
    const cancelled = claim.is_cancelled === true;
    const delay = cancelled ? 'Cancelled' : (claim.delay_minutes != null ? `${claim.delay_minutes} min late` : 'Delayed');
    const tone = cancelled ? 'cancelled' : ((claim.tier || claim.delay_minutes || 0) >= 30 ? 'major' : 'minor');
    const open = st.expanded.has(claim.key);
    const url = safeClaimUrl(claim.claim_url);
    return html`<div class="claim">
      <div class="sum" role="button" tabindex="0" aria-expanded="${open ? 'true' : 'false'}" data-no-gesture
        data-action="dr-details" data-key="${claim.key}"
        aria-label="Service details for the ${formatTime(claim.scheduled_departure)} ${claim.origin} to ${claim.destination}">
        <div class="l1"><span class="when">${fmtDate(claim.date)} ${formatTime(claim.scheduled_departure)}</span>
          <span>${claim.origin} → ${claim.destination}</span><span class="delay ${tone}">${delay}</span>
          <ha-icon class="chev ${open ? 'open' : ''}" icon="mdi:chevron-down"></ha-icon></div>
        <div class="l2">${claim.operator ? html`<span>${claim.operator}</span>` : nothing}
          ${claim.confirmation === 'estimated' ? html`<span class="chip" title="Estimated - verify before claiming">estimated</span>` : nothing}
          ${url && !inProgress ? html`<a href="${url}" target="_blank" rel="noopener noreferrer" data-no-gesture>Claim online</a>` : nothing}</div>
      </div>
      ${open ? this._details(claim) : nothing}
      ${inProgress ? nothing : html`<div class="acts">
        <button class="btn primary" ?disabled="${busy}" data-no-gesture data-action="dr-claim" data-key="${claim.key}">Mark claimed</button>
        <button class="btn" ?disabled="${busy}" data-no-gesture data-action="dr-dismiss" data-key="${claim.key}">Dismiss</button></div>`}
    </div>`;
  }

  _group(g) {
    const st = this.state;
    const elig = g.claims; const prog = g.pending;
    const claimAll = elig.length > 1; const dismissAll = elig.length + prog.length > 1;
    const cBusy = elig.some((c) => st.busy.has(c.key));
    const dBusy = elig.concat(prog).some((c) => st.busy.has(c.key));
    return html`<div class="group">
      ${claimAll || dismissAll ? html`<div class="group-head"><span style="font-weight:700">${g.origin} → ${g.destination} · ${formatTime(g.scheduled_departure)}</span>
        <span class="note">${elig.length + prog.length} outstanding against this service</span>
        <div class="acts">
          ${claimAll ? html`<button class="btn primary" ?disabled="${cBusy}" data-no-gesture data-action="dr-claim-group" data-group="${g.key}">Claim all (${elig.length})</button>` : nothing}
          ${dismissAll ? html`<button class="btn" ?disabled="${dBusy}" data-no-gesture data-action="dr-dismiss-group" data-group="${g.key}">Dismiss all (${elig.length + prog.length})</button>` : nothing}
        </div></div>` : nothing}
      ${elig.map((c) => this._row(c))}
      ${prog.length ? html`<div class="note">In progress - claimable once the journey has finished:</div>${prog.map((c) => this._row(c, true))}` : nothing}
    </div>`;
  }

  render() {
    const dr = this.dr;
    const st = this.state;
    if (!dr || !dr.attrs) {
      return html`<div class="panel"><div class="empty">Delay Repay sensors not found. Enable "Track Delay Repay claims" in the My Rail Commute integration options.</div></div>`;
    }
    const attrs = dr.attrs;
    const claims = Array.isArray(attrs.claims) ? attrs.claims : [];
    const pending = dr.pending || [];
    const estimated = claims.concat(pending).some((c) => c.confirmation === 'estimated');
    const vis = bulkVisibility(dr);
    return html`<div class="panel" role="region" aria-label="Delay Repay claims">
      <div class="head"><span>${dr.count} to claim${dr.pendingTotal ? ` · ${dr.pendingTotal} in progress` : ''}</span>
        ${attrs.oldest_claim_deadline ? html`<span class="deadline">claim by ${fmtDate(attrs.oldest_claim_deadline)}</span>` : nothing}</div>
      ${vis.showClaimAll || vis.showDismissAll ? html`<div class="bulk">
        ${vis.showClaimAll ? html`<button class="btn primary" ?disabled="${!!st.allBusy}" data-no-gesture data-action="dr-claim-all">Claim all (${dr.count})</button>` : nothing}
        ${vis.showDismissAll ? html`<button class="btn" ?disabled="${!!st.allBusy}" data-no-gesture data-action="dr-dismiss-all">Dismiss all (${vis.dismissTotal})</button>` : nothing}</div>` : nothing}
      ${attrs.claims_truncated ? html`<div class="note">Showing the latest ${claims.length} of ${dr.count} journeys.</div>` : nothing}
      ${estimated ? html`<div class="note">Estimated times may differ from the official record - verify before claiming.</div>` : nothing}
      ${st.error ? html`<div class="error" role="alert">${st.error}</div>` : nothing}
      ${!claims.length && !pending.length ? html`<div class="empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon>Nothing to claim - you're all caught up</div>` : nothing}
      ${groupClaimsByService(claims, pending).map((g) => this._group(g))}
    </div>`;
  }
}
customElements.define('mrc-delay-repay', MrcDelayRepay);
