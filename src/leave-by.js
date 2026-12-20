import { html } from 'lit';

/**
 * Helpers for the integration's opt-in "Leave By" timestamp sensors:
 *   sensor.<base>_next_leave_by
 *   sensor.<base>_train_<n>_leave_by
 *   sensor.<base>_favourite_<hh>_<mm>_leave_by
 * Each one's state is the latest moment to leave and still catch a train.
 */

/**
 * Derive the sensor base name from a summary entity id.
 * @param {string} entityId - e.g. sensor.morning_commute_summary
 * @returns {string} e.g. morning_commute
 */
export function leaveByBase(entityId) {
  return String(entityId || '')
    .replace('sensor.', '')
    .replace('_summary', '')
    .replace('_commute_summary', '');
}

/**
 * Map a train sensor id to its Leave By sensor id. Only the first leg of a
 * multi-leg journey has Leave By sensors (they are named without a leg).
 * @param {string} trainId - e.g. sensor.x_train_2 or sensor.x_leg_0_train_2
 * @returns {string|null}
 */
export function leaveByTrainEntityId(trainId) {
  const match = /^sensor\.(.+?)_(?:leg_0_)?train_(\d+)$/.exec(String(trainId || ''));
  return match ? `sensor.${match[1]}_train_${match[2]}_leave_by` : null;
}

/**
 * Leave By sensor id of a favourite departure.
 * @param {string} base - Sensor base name
 * @param {string} scheduledDeparture - HH:MM
 * @returns {string}
 */
export function leaveByFavouriteEntityId(base, scheduledDeparture) {
  return `sensor.${base}_favourite_${String(scheduledDeparture).replace(':', '_')}_leave_by`;
}

/**
 * Read a Leave By sensor. Returns null when it is missing, unknown or
 * unavailable (no train to leave for, or the train is cancelled or gone).
 * @param {Object|undefined} stateObj - Home Assistant state object
 * @returns {Object|null}
 */
export function parseLeaveBy(stateObj) {
  if (!stateObj) return null;
  const state = stateObj.state;
  if (!state || state === 'unknown' || state === 'unavailable') return null;
  const at = new Date(state);
  if (isNaN(at.getTime())) return null;
  const a = stateObj.attributes || {};
  return {
    at,
    confirmed: a.departure_confirmed !== false,
    source: a.travel_time_source === 'live' ? 'live' : 'fixed',
    travelMinutes: a.travel_minutes,
    bufferMinutes: a.buffer_minutes,
    departureTime: a.departure_time || '',
    delayMinutes: Number(a.delay_minutes) || 0,
  };
}

/**
 * Format the leave-by moment as HH:MM in Home Assistant's time zone.
 * @param {Date} at
 * @param {Object} [hass]
 * @returns {string}
 */
export function formatLeaveByTime(at, hass) {
  const options = { hour: '2-digit', minute: '2-digit', hour12: false };
  const timeZone = hass && hass.config && hass.config.time_zone;
  try {
    return at.toLocaleTimeString('en-GB', timeZone ? { ...options, timeZone } : options);
  } catch (e) {
    return at.toLocaleTimeString('en-GB', options);
  }
}

/**
 * Whole minutes from now until the leave-by moment (negative once passed).
 * @param {Date} at
 * @param {number} [now]
 * @returns {number}
 */
export function leaveByMinutesUntil(at, now = Date.now()) {
  return Math.round((at.getTime() - now) / 60000);
}

/**
 * Countdown text for a number of minutes until leaving.
 * @param {number} minutes
 * @returns {string}
 */
export function formatLeaveByCountdown(minutes) {
  if (minutes <= 0) return 'now';
  if (minutes < 60) return `in ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `in ${h}h ${m}m` : `in ${h}h`;
}

/**
 * Tooltip explaining how the time was worked out.
 * @param {Object} info - Result of parseLeaveBy
 * @returns {string}
 */
export function leaveByTooltip(info) {
  const parts = [];
  if (info.travelMinutes != null) {
    parts.push(`${info.travelMinutes} min ${info.source === 'live' ? 'live travel time' : 'travel time'}`);
  }
  if (info.bufferMinutes != null) parts.push(`${info.bufferMinutes} min buffer`);
  let text = parts.join(' + ');
  if (info.departureTime) {
    text += `${text ? ' before the ' : 'Before the '}${info.departureTime} departure`;
    if (!info.confirmed) text += ' (no new time given, using the scheduled time)';
  }
  return text;
}

/**
 * Small "Leave by HH:MM" chip for a train row.
 * @param {Object|null} info - Result of parseLeaveBy
 * @param {Object} [hass]
 * @returns {import('lit').TemplateResult|string}
 */
export function renderLeaveByChip(info, hass) {
  if (!info) return '';
  const passed = info.at.getTime() < Date.now();
  return html`<span
    class="leave-by-chip ${passed ? 'passed' : ''} ${info.confirmed ? '' : 'estimated'}"
    title="${leaveByTooltip(info)}"
  ><ha-icon icon="${info.source === 'live' ? 'mdi:car-clock' : 'mdi:walk'}"></ha-icon>Leave by ${info.confirmed ? '' : '~'}${formatLeaveByTime(info.at, hass)}</span>`;
}

/**
 * "Leave by" section for the train details dialog.
 * @param {Object|null} info - Result of parseLeaveBy
 * @param {Object} [hass]
 * @returns {import('lit').TemplateResult|string}
 */
export function renderLeaveByDetails(info, hass) {
  if (!info) return '';
  const minutes = leaveByMinutesUntil(info.at);
  const field = (label, value) => html`
    <div class="train-details-field">
      <span class="field-label">${label}</span>
      <span class="field-value copyable" title="Tap to copy">${value}</span>
    </div>
  `;
  return html`
    <div class="train-details-section">
      <div class="train-details-section-title">Leave by</div>
      <div class="train-details-grid">
        ${field('Leave by', `${info.confirmed ? '' : '~'}${formatLeaveByTime(info.at, hass)}${minutes > 0 ? ` (${formatLeaveByCountdown(minutes)})` : ' (passed)'}`)}
        ${info.travelMinutes != null ? field('Travel time', `${info.travelMinutes} min (${info.source === 'live' ? 'live' : 'fixed'})`) : ''}
        ${info.bufferMinutes != null ? field('Buffer', `${info.bufferMinutes} min`) : ''}
        ${info.departureTime ? field('Based on departure', `${info.departureTime}${info.confirmed ? '' : ' (scheduled, no new time given)'}`) : ''}
      </div>
    </div>
  `;
}
