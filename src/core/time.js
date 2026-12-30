/**
 * Time helpers. Board times from the integration are bare "HH:MM" strings
 * with no date, so everything that needs a real moment anchors them around
 * "now" using the same rule as the integration (leave_by.anchor_time): a time
 * more than 12 hours away is taken to be on the other side of midnight.
 * All functions are pure; `now` is always injectable for tests.
 */

const CLOCK_RE = /(\d{1,2}):(\d{2})(?::\d{2})?/;

/** @returns {boolean} true if the value contains an HH:MM clock time. */
export function hasClock(value) {
  return CLOCK_RE.test(String(value == null ? '' : value));
}

/**
 * Format an ISO datetime or HH:MM(:SS) value as HH:MM. Returns an em dash
 * when it can't be read.
 */
export function formatTime(value) {
  if (value == null) return '—';
  const str = String(value).trim();
  if (!str || /^unknown$/i.test(str)) return '—';
  const m = str.match(CLOCK_RE);
  if (m) {
    const h = Number(m[1]);
    const min = Number(m[2]);
    if (h > 23 || min > 59) return '—';
    return `${String(h).padStart(2, '0')}:${m[2]}`;
  }
  const d = new Date(str);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
}

/** Minutes since midnight for an HH:MM value, or null. */
export function clockMinutes(value) {
  const m = String(value == null ? '' : value).match(CLOCK_RE);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

/**
 * Turn "HH:MM" into the Date nearest to `now` (within +/-12h), so 23:50
 * seen at 00:10 is yesterday and 00:05 seen at 23:55 is tomorrow.
 * @returns {Date|null}
 */
export function anchorTime(hhmm, now = new Date()) {
  const mins = clockMinutes(hhmm);
  if (mins == null) return null;
  const d = new Date(now.getTime());
  d.setHours(Math.floor(mins / 60), mins % 60, 0, 0);
  const diff = d.getTime() - now.getTime();
  const HALF_DAY = 12 * 3600 * 1000;
  if (diff < -HALF_DAY) d.setDate(d.getDate() + 1);
  else if (diff > HALF_DAY) d.setDate(d.getDate() - 1);
  return d;
}

/** Whole minutes from `now` until `target` (negative once passed). */
export function minutesUntil(target, now = new Date()) {
  if (!(target instanceof Date) || Number.isNaN(target.getTime())) return null;
  const m = Math.ceil((target.getTime() - now.getTime()) / 60000);
  return m === 0 ? 0 : m; // avoid -0
}

/** Seconds from `now` until `target`, rounded down; may be negative. */
export function secondsUntil(target, now = new Date()) {
  if (!(target instanceof Date) || Number.isNaN(target.getTime())) return null;
  return Math.floor((target.getTime() - now.getTime()) / 1000);
}

/**
 * Journey duration in minutes between two times. Handles ISO strings and
 * HH:MM, including arrival after midnight. Returns null when unreadable.
 */
export function calculateJourneyDuration(dep, arr) {
  if (!dep || !arr) return null;
  const d = new Date(dep);
  const a = new Date(arr);
  if (!Number.isNaN(d.getTime()) && !Number.isNaN(a.getTime())) {
    const diff = Math.round((a - d) / 60000);
    return diff > 0 ? diff : null;
  }
  const dm = clockMinutes(dep);
  const am = clockMinutes(arr);
  if (dm == null || am == null) return null;
  let diff = am - dm;
  if (diff < 0) diff += 1440; // arrives after midnight
  return diff > 0 ? diff : null;
}

/** 25 -> "25 mins", 146 -> "2 hrs 26 mins"; compact: "2h 26m". */
export function formatDuration(minutes, compact = false) {
  const total = Math.round(Number(minutes));
  if (!Number.isFinite(total)) return '';
  if (total < 60) return compact ? `${total}m` : `${total} ${total === 1 ? 'min' : 'mins'}`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (compact) return m ? `${h}h ${m}m` : `${h}h`;
  const hrs = h === 1 ? 'hr' : 'hrs';
  return m ? `${h} ${hrs} ${m} mins` : `${h} ${hrs}`;
}

/**
 * Countdown label for a number of minutes. Under an hour shows minutes,
 * otherwise "1h 05m". Zero or less is "Now".
 */
export function formatCountdown(minutes) {
  if (minutes == null || Number.isNaN(minutes)) return '';
  if (minutes <= 0) return 'Now';
  if (minutes < 60) return String(minutes);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

/** Unit label that goes under the big countdown number. */
export function countdownUnit(minutes) {
  if (minutes == null || minutes <= 0) return '';
  if (minutes < 60) return minutes === 1 ? 'min' : 'mins';
  return '';
}

/** Format a Date as HH:MM in an optional IANA time zone (HA's zone). */
export function formatClock(date, timeZone) {
  const opts = { hour: '2-digit', minute: '2-digit', hour12: false };
  try {
    return date.toLocaleTimeString('en-GB', timeZone ? { ...opts, timeZone } : opts);
  } catch (e) {
    return date.toLocaleTimeString('en-GB', opts);
  }
}

/** Local YYYY-MM-DD for a Date. */
export function isoDate(date = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** Parse YYYY-MM-DD as a local-midnight Date (no UTC shift). */
export function parseIsoDate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(str || ''));
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/** Relative "x minutes ago" text. */
export function getRelativeTime(timestamp, now = new Date()) {
  if (!timestamp) return 'Unknown';
  const then = new Date(timestamp);
  if (Number.isNaN(then.getTime())) return 'Unknown';
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) {
    const m = Math.floor(diff / 60);
    return `${m} minute${m !== 1 ? 's' : ''} ago`;
  }
  if (diff < 86400) {
    const h = Math.floor(diff / 3600);
    return `${h} hour${h !== 1 ? 's' : ''} ago`;
  }
  const d = Math.floor(diff / 86400);
  return `${d} day${d !== 1 ? 's' : ''} ago`;
}
