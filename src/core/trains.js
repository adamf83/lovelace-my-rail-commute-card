/**
 * Train data: normalising the integration's payloads into one shape.
 * Pure functions only; the card passes in `states` (hass.states).
 */
import { calculateJourneyDuration, hasClock } from './time.js';
import { baseName } from './entities.js';

const ON_TIME_RE = /^(on[\s-]?time|right\s*time)$/i;

/** Derive journey duration/approx flag shared by both data paths. */
function journeyFields(train) {
  const exp = train.expected_departure;
  const sched = train.scheduled_departure;
  const depValid = hasClock(exp);
  const approx = !depValid && !!exp && exp !== sched && !ON_TIME_RE.test(String(exp).trim());
  const arrValid = hasClock(train.estimated_arrival);
  return {
    duration: calculateJourneyDuration(depValid ? exp : sched, arrValid ? train.estimated_arrival : train.scheduled_arrival),
    approx,
  };
}

/**
 * Normalise an array of raw trains (all_trains or a leg's services).
 * Adds train_id (the slot sensor entity id), journey_duration and
 * journey_time_approx. Entity ids follow HA's slugging of "Leg {n} Train {m}"
 * => sensor.<base>_leg_{n}_train_{m}.
 */
export function normalizeTrains(rawTrains, base, legIndex) {
  if (!Array.isArray(rawTrains)) return [];
  return rawTrains.map((train, index) => {
    const rawNum = train.train_number != null && train.train_number !== ''
      ? String(train.train_number).toLowerCase().replace(/[^a-z0-9]/g, '_')
      : String(index + 1);
    const suffix = legIndex != null ? `leg_${legIndex}_train_${rawNum}` : `train_${rawNum}`;
    const j = journeyFields(train);
    return {
      ...train,
      journey_duration: train.journey_duration || j.duration,
      journey_time_approx: train.journey_time_approx || j.approx,
      train_id: `sensor.${base}_${suffix}`,
    };
  });
}

const pick = (attrs, keys, fallback = '') => {
  for (const k of keys) {
    const v = attrs[k];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return fallback;
};

/** Find the per-train sensors for a summary entity (several naming patterns). */
export function findTrainSensorIds(states, summaryId) {
  const base = baseName(summaryId);
  const patterns = [
    `sensor.${base}_train_`,
    `sensor.${base}_train`,
    `sensor.${base.replace(/_/g, '-')}_train_`,
    `sensor.${base.replace(/_/g, '')}_train_`,
  ];
  let found = [];
  for (const p of patterns) {
    found = Object.keys(states).filter((id) => id.startsWith(p) && !id.endsWith('_leave_by'));
    if (found.length) break;
  }
  const n = (id) => parseInt((id.match(/train[_-]?(\d+)$/i) || [])[1] || '0', 10);
  return found.sort((a, b) => n(a) - n(b));
}

/** Build a train object from one per-train sensor state. */
export function trainFromSensor(id, entity) {
  const a = entity.attributes || {};
  let calling = pick(a, ['calling_points', 'stops', 'calling_at', 'Calling at'], []);
  if (typeof calling === 'string') calling = calling.split(',').map((s) => s.trim()).filter(Boolean);

  const scheduled = pick(a, ['scheduled_departure', 'scheduled', 'departure', 'departure_time', 'std',
    'aimed_departure_time', 'Scheduled Departure'], entity.state);
  const expected = pick(a, ['expected_departure', 'expected', 'estimated', 'estimated_departure', 'etd',
    'expected_arrival', 'Expected Departure'], scheduled);
  const schedArr = pick(a, ['scheduled_arrival', 'sta', 'Scheduled Arrival'], null);
  const estArr = pick(a, ['estimated_arrival', 'eta', 'Estimated Arrival'], schedArr);

  const train = {
    train_id: id,
    scheduled_departure: scheduled,
    expected_departure: expected,
    scheduled_arrival: schedArr,
    estimated_arrival: estArr,
    platform: pick(a, ['platform', 'Platform']),
    platform_changed: a.platform_changed === true,
    previous_platform: a.previous_platform || null,
    operator: pick(a, ['operator', 'service_operator', 'Operator']),
    service_id: a.service_id,
    is_cancelled: !!(a.is_cancelled || a.cancelled || entity.state === 'Cancelled' || entity.state === 'Canceled'),
    is_no_service: !!(a.is_no_service || a.no_service || entity.state === 'No service' || entity.state === 'No Service'),
    delay_minutes: parseInt(pick(a, ['delay_minutes', 'delay', 'minutes_late', 'Delay minutes'], '0'), 10) || 0,
    delay_reason: pick(a, ['delay_reason', 'reason', 'Delay reason']),
    cancel_reason: pick(a, ['cancel_reason', 'cancellation_reason', 'Cancel reason', 'Cancellation reason']),
    calling_points: calling,
    service_type: pick(a, ['service_type', 'type']),
    catchable: a.catchable,
  };
  const j = journeyFields(train);
  train.journey_duration = pick(a, ['journey_duration', 'duration'], null) || j.duration;
  train.journey_time_approx = j.approx;
  return train;
}

export function trainsFromIndividualSensors(states, summaryId) {
  return findTrainSensorIds(states, summaryId)
    .map((id) => (states[id] ? trainFromSensor(id, states[id]) : null))
    .filter(Boolean);
}

/**
 * Remembers each service's first-seen platform so a change can be flagged
 * when the integration doesn't supply platform_changed (all_trains path).
 * Only a fallback: it can't know about changes that happened before the
 * page loaded. See the integration issue to expose the fields directly.
 */
export class PlatformTracker {
  constructor() {
    this._first = new Map();
    this._changed = new Map();
  }

  /** @returns {{changed:boolean, previous:string|null}} */
  observe(train) {
    if (train.platform_changed === true) {
      return { changed: true, previous: train.previous_platform || null };
    }
    const key = train.service_id || `${train.scheduled_departure}|${train.destination || ''}`;
    const platform = String(train.platform == null ? '' : train.platform).trim();
    if (!platform || /bus/i.test(platform)) return this._changed.get(key) || { changed: false, previous: null };

    if (!this._first.has(key)) {
      this._first.set(key, platform);
      return { changed: false, previous: null };
    }
    const first = this._first.get(key);
    if (first !== platform) {
      const res = { changed: true, previous: first };
      this._changed.set(key, res);
      return res;
    }
    return this._changed.get(key) || { changed: false, previous: null };
  }

  /** Drop services that are no longer on the board. */
  prune(trains) {
    const live = new Set(trains.map((t) => t.service_id || `${t.scheduled_departure}|${t.destination || ''}`));
    for (const k of [...this._first.keys()]) {
      if (!live.has(k)) {
        this._first.delete(k);
        this._changed.delete(k);
      }
    }
  }
}

/** Attach platform_changed / previous_platform to each train. */
export function annotatePlatformChanges(trains, tracker, states) {
  return trains.map((t) => {
    // Preferred: the per-train sensor knows (platform_changed is not in all_trains yet)
    const sensor = t.train_id && states && states[t.train_id];
    const attrs = sensor && sensor.attributes;
    if (attrs && attrs.platform_changed === true && t.platform_changed !== true) {
      return { ...t, platform_changed: true, previous_platform: attrs.previous_platform || null };
    }
    const r = tracker.observe(t);
    return r.changed ? { ...t, platform_changed: true, previous_platform: r.previous } : t;
  });
}

export function formatPlatform(platform, label = 'Platform') {
  if (!platform) return `${label} —`;
  if (/bus/i.test(platform)) return platform;
  return `${label} ${platform}`;
}

export function formatCallingPoints(points, max = 3) {
  if (!points || !points.length) return '';
  const shown = points.slice(0, max);
  const rest = points.length - max;
  return shown.join(', ') + (rest > 0 ? ` +${rest} more` : '');
}

export function groupTrainsByDestination(trains) {
  const groups = new Map();
  for (const t of trains) {
    const dest = (t.destination && String(t.destination).trim()) || 'Unknown';
    if (!groups.has(dest)) groups.set(dest, []);
    groups.get(dest).push(t);
  }
  return groups;
}

/**
 * Stops to emphasise on the line map: origin, destination, connection
 * stations of a multi-leg journey, and any user-configured names.
 * Comparison is case-insensitive.
 */
export function highlightedStops({ origin, destination, connections = [], extra = [] }) {
  const set = new Set();
  const add = (s) => { if (s) set.add(String(s).trim().toLowerCase()); };
  add(origin);
  add(destination);
  connections.forEach((c) => add(c.station_name || c.station));
  extra.forEach(add);
  return set;
}

/** 1 -> "1st", 2 -> "2nd", 11 -> "11th" */
export function ordinal(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'}`;
}

/**
 * Stops for the line map: origin, calling points, destination. A bare list of
 * station names has no times, so none are shown here.
 * @returns {Array<{name:string, role:'origin'|'stop'|'destination'|'change', key:boolean}>}
 */
export function buildStops({ origin, destination, calling = [], highlight = new Set() }) {
  const key = (n) => highlight.has(String(n || '').trim().toLowerCase());
  const stops = [];
  if (origin) stops.push({ name: origin, role: 'origin', key: true });
  const mid = (calling || []).filter((n) => n && String(n).trim().toLowerCase() !== String(destination || '').trim().toLowerCase()
    && String(n).trim().toLowerCase() !== String(origin || '').trim().toLowerCase());
  mid.forEach((n) => stops.push({ name: n, role: 'stop', key: key(n) }));
  if (destination) stops.push({ name: destination, role: 'destination', key: true });
  return stops;
}

/** Position of the estimated-train marker on a list of n stops, as 0..n-1 (fractional), or null. */
export function markerPosition(progress, stopCount) {
  if (progress == null || stopCount < 2) return null;
  return Math.max(0, Math.min(1, progress)) * (stopCount - 1);
}
