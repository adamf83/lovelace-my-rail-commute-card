/**
 * Train status logic. A status is never shown by colour alone: every status
 * carries an icon (MDI) and a text label as well as a tone.
 *
 * tone: 'ok' | 'warn' | 'bad' | 'muted'
 * kind: the v1 CSS class name (kept for compatibility with `colors` mapping)
 */
import { clockMinutes, formatTime, hasClock } from './time.js';

const ON_TIME_RE = /^(on[\s-]?time|right\s*time)$/i;

/** expected_departure is a status word like "Delayed" rather than a time. */
export function isUnknownDelay(train) {
  if (!train || !train.expected_departure) return false;
  if (train.expected_departure === train.scheduled_departure) return false;
  const exp = String(train.expected_departure).trim();
  if (ON_TIME_RE.test(exp)) return false;
  return !hasClock(exp);
}

export function getStatusClass(train) {
  if (!train) return 'unknown';
  if (train.is_cancelled) return 'cancelled';
  if (train.is_no_service) return 'no-service';
  if (train.delay_minutes >= 10) return 'major-delay';
  if (train.delay_minutes > 0) return 'minor-delay';
  if (isUnknownDelay(train)) return 'minor-delay';
  return 'on-time';
}

export function getStatusText(train) {
  if (!train) return 'Unknown';
  if (train.is_cancelled) return 'Cancelled';
  if (train.is_no_service) return 'No service';
  if (train.delay_minutes > 0) {
    return `Delayed ${train.delay_minutes} min${train.delay_minutes !== 1 ? 's' : ''}`;
  }
  if (isUnknownDelay(train)) return 'Delayed';
  return 'On time';
}

/** Short status for the board: "On time", "Exp 08:17", "Cancelled". */
export function getBoardStatus(train) {
  if (!train) return 'Unknown';
  if (train.is_cancelled) return 'Cancelled';
  if (train.is_no_service) return 'No service';
  if (train.expected_departure && train.expected_departure !== train.scheduled_departure) {
    if (hasClock(train.expected_departure)) return `Exp ${formatTime(train.expected_departure)}`;
    if (!ON_TIME_RE.test(String(train.expected_departure).trim())) return 'Delayed';
  }
  return 'On time';
}

const DESCRIPTORS = {
  'on-time': { tone: 'ok', icon: 'mdi:check-circle' },
  'minor-delay': { tone: 'warn', icon: 'mdi:alert' },
  'major-delay': { tone: 'bad', icon: 'mdi:clock-alert' },
  cancelled: { tone: 'bad', icon: 'mdi:close-circle' },
  'no-service': { tone: 'muted', icon: 'mdi:minus-circle-outline' },
  unknown: { tone: 'muted', icon: 'mdi:help-circle-outline' },
};

/**
 * Everything a view needs to draw a status: class, tone, icon, label.
 * @returns {{kind:string,tone:string,icon:string,label:string}}
 */
export function describeStatus(train) {
  const kind = getStatusClass(train);
  return { kind, ...DESCRIPTORS[kind], label: getStatusText(train) };
}

/** Reason text: cancellation reason when cancelled, else delay reason. */
export function getDisruptionReason(train) {
  if (!train) return '';
  const cancel = train.cancel_reason || train.cancellation_reason ||
    train['Cancel reason'] || train['Cancellation reason'] || '';
  const delay = train.delay_reason || train.reason || train['Delay reason'] || '';
  return train.is_cancelled ? (cancel || delay) : delay;
}

/** Overall route status sensor state -> banner severity (or null). */
export function disruptionSeverity(stateText) {
  const s = String(stateText || '').toLowerCase().trim();
  if (!s || s === 'normal' || s === 'unknown' || s === 'unavailable') return null;
  if (s.includes('critical')) return 'critical';
  if (s.includes('severe')) return 'severe';
  if (s.includes('major')) return 'major';
  return 'minor';
}

/** Classify a free-text status label into a severity dot class. */
export function getSeverityDotClass(label) {
  const s = String(label || '').toLowerCase();
  if (s.includes('critical') || s.includes('severe') || s.includes('missed')) return 'status-critical';
  if (s.includes('major') || s.includes('delayed')) return 'status-major';
  if (s.includes('minor') || s.includes('tight')) return 'status-minor';
  return 'status-normal';
}

export function getGroupStatus(trains) {
  if (!trains || !trains.length) return 'normal';
  if (trains.some((t) => t.is_cancelled)) return 'critical';
  const max = Math.max(...trains.map((t) => t.delay_minutes || 0));
  if (max >= 15) return 'severe';
  if (max >= 10) return 'major';
  if (max > 0) return 'minor';
  return 'normal';
}

const CONNECTION = {
  'Missed Connection': { cls: 'connection-critical', icon: 'mdi:alert-octagon', tone: 'bad' },
  'Delayed Connection': { cls: 'connection-major', icon: 'mdi:clock-alert', tone: 'bad' },
  'Tight Connection': { cls: 'connection-minor', icon: 'mdi:clock-alert-outline', tone: 'warn' },
  'Connection OK': { cls: 'connection-normal', icon: 'mdi:transit-connection-variant', tone: 'ok' },
  Unknown: { cls: 'connection-normal', icon: 'mdi:help-circle-outline', tone: 'muted' },
};

export function describeConnection(status) {
  return CONNECTION[status] || CONNECTION.Unknown;
}

/** Keep or drop trains per hide_on_time_trains / min_delay_to_show. */
export function filterTrains(trains, config = {}) {
  if (!trains || !trains.length) return [];
  let out = [...trains];
  const disrupted = (t) => t.is_cancelled || t.is_no_service || t.delay_minutes > 0 || isUnknownDelay(t);
  if (config.hide_on_time_trains) out = out.filter(disrupted);
  if (config.min_delay_to_show > 0) {
    out = out.filter((t) => t.is_cancelled || t.is_no_service || isUnknownDelay(t) ||
      t.delay_minutes >= config.min_delay_to_show);
  }
  return out;
}

export function shouldShowTrains(hasDisruption, onlyShowDisrupted) {
  return !onlyShowDisrupted || hasDisruption;
}

/**
 * Sort by departure. Bare HH:MM values are compared as minutes after `now`'s
 * 12-hour anchoring, so a 00:10 train sorts after a 23:50 one. Unreadable
 * times go last; ties keep the integration's order.
 */
export function sortTrains(trains, now = new Date()) {
  if (!trains || !trains.length) return [];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const key = (t) => {
    const m = clockMinutes(t.scheduled_departure);
    if (m == null) return null;
    let off = m - nowMin;
    if (off < -720) off += 1440;
    else if (off > 720) off -= 1440;
    return off;
  };
  return trains
    .map((t, i) => ({ t, i, k: key(t) }))
    .sort((a, b) => {
      if (a.k == null && b.k == null) return a.i - b.i;
      if (a.k == null) return 1;
      if (b.k == null) return -1;
      return a.k - b.k || a.i - b.i;
    })
    .map((x) => x.t);
}

/**
 * Freshness of the data, for the header indicator. The integration publishes
 * `next_update` (it polls every 2-15 minutes depending on time of day), so
 * "Live" means we are not overdue for an update by more than a grace period.
 * Falls back to the age of `last_updated` when `next_update` is missing.
 * @returns {{kind:'live'|'stale'|'offline'|'unknown', label:string}}
 */
export function liveState({ lastUpdated, nextUpdate, available = true } = {}, now = new Date()) {
  if (!available) return { kind: 'offline', label: 'Offline' };
  const last = lastUpdated ? new Date(lastUpdated) : null;
  const next = nextUpdate ? new Date(nextUpdate) : null;
  const lastOk = last && !Number.isNaN(last.getTime());
  const nextOk = next && !Number.isNaN(next.getTime());
  const GRACE = 2 * 60000;
  const FALLBACK = 20 * 60000;

  let fresh;
  if (nextOk) fresh = now.getTime() <= next.getTime() + GRACE;
  else if (lastOk) fresh = now.getTime() - last.getTime() <= FALLBACK;
  else return { kind: 'unknown', label: '' };

  if (fresh) return { kind: 'live', label: 'Live' };
  if (!lastOk) return { kind: 'stale', label: 'Out of date' };
  const mins = Math.max(1, Math.floor((now.getTime() - last.getTime()) / 60000));
  return { kind: 'stale', label: mins < 60 ? `Updated ${mins} min ago` : `Updated ${Math.floor(mins / 60)}h ago` };
}
