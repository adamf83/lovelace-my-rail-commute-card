import { html, nothing } from 'lit';
import { formatTime } from '../core/time.js';
import { formatLeaveByTime, leaveByTooltip } from '../core/leaveby.js';
import { clock } from '../core/clock.js';

/** Icon + text status. `icons:false` (v1 status_icons) hides the icon, the label always stays. */
export function statusBadge(status, { icons = true, extra = nothing } = {}) {
  return html`<span class="status">${icons ? html`<ha-icon icon="${status.icon}"></ha-icon>` : nothing}<span>${status.label}</span>${extra}</span>`;
}

/** "Plat 3" / "Platform TBC" / bus text */
export function platformLabel(platform, word = 'Platform') {
  const p = platform == null ? '' : String(platform).trim();
  if (!p) return `${word} TBC`;
  if (/bus/i.test(p)) return p;
  return `${word} ${p}`;
}

export function platformChangedChip(train) {
  return html`<span class="chip platform-changed" title="Platform changed${train.previous_platform ? ` from ${train.previous_platform}` : ''}">
    <ha-icon icon="mdi:swap-horizontal-bold"></ha-icon>Platform changed${train.previous_platform ? html` · was ${train.previous_platform}` : nothing}</span>`;
}

export function leaveByChip(info, timeZone) {
  if (!info) return nothing;
  const passed = info.at.getTime() < clock.now().getTime();
  return html`<span class="chip leave-by ${passed ? 'passed' : ''} ${info.confirmed ? '' : 'estimated'}" title="${leaveByTooltip(info)}">
    <ha-icon icon="${info.source === 'live' ? 'mdi:car-clock' : 'mdi:walk'}"></ha-icon>Leave by ${info.confirmed ? '' : '~'}${formatLeaveByTime(info.at, timeZone)}</span>`;
}

export function claimChip(label) {
  return html`<button class="chip chip-tap claim" data-no-gesture data-action="open-delay-repay" title="${label}" aria-label="${label}">Claim</button>`;
}

export const t = formatTime;
