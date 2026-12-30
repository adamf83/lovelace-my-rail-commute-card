/** Delay Repay helpers (pure): discovery, claimability, grouping, safe links. */
import { baseName } from './entities.js';
import { isoDate } from './time.js';

/**
 * Read the Delay Repay sensors for an entity.
 * @returns {{available:boolean, entityId:string|null, attrs:Object|null, count:number,
 *   pending:Array, pendingTotal:number, serviceIds:Set<string>, departures:Set<string>}}
 */
export function discoverDelayRepay(states, summaryId, today = isoDate()) {
  const base = baseName(summaryId);
  const claimsId = `sensor.${base}_delay_repay_claims`;
  const claims = states[claimsId];
  const eligible = states[`binary_sensor.${base}_delay_repay_eligible`];
  const attrs = claims ? (claims.attributes || {}) : null;
  const n = claims ? parseInt(claims.state, 10) : NaN;
  const pending = Array.isArray(attrs && attrs.pending_claims) ? attrs.pending_claims : [];

  const serviceIds = new Set();
  const departures = new Set();
  const consider = (c) => {
    if (!c) return;
    if (c.date && c.date !== today) return; // service ids can repeat on other days
    if (c.service_id) serviceIds.add(String(c.service_id));
    if (c.scheduled_departure) departures.add(String(c.scheduled_departure));
  };
  ((attrs && attrs.claims) || []).forEach(consider);
  pending.forEach(consider);
  consider(eligible && eligible.attributes ? eligible.attributes.latest : null);

  return {
    available: !!(claims || eligible),
    entityId: claims ? claimsId : null,
    attrs,
    count: Number.isFinite(n) ? n : 0,
    pending,
    pendingTotal: attrs && typeof attrs.pending_count === 'number' ? attrs.pending_count : pending.length,
    serviceIds,
    departures,
  };
}

/** A train is flagged only if the integration has recorded it (or it is cancelled and recorded). */
export function isClaimable(train, dr) {
  if (!dr || !dr.available) return false;
  if (train.service_id && dr.serviceIds.has(String(train.service_id))) return true;
  return !!train.scheduled_departure && dr.departures.has(String(train.scheduled_departure));
}

/** There is something to claim now: unclaimed journeys exist. */
export function hasSomethingToClaim(dr) {
  return !!(dr && dr.available && dr.count > 0);
}

/** Recurring service key: leg, origin, destination, scheduled time (not the day). */
export const serviceGroupKey = (c) => `${c.leg ?? 1}|${c.origin}|${c.destination}|${c.scheduled_departure}`;

export function groupClaimsByService(claims, pending) {
  const groups = new Map();
  const groupFor = (c) => {
    const key = serviceGroupKey(c);
    if (!groups.has(key)) {
      groups.set(key, { key, origin: c.origin, destination: c.destination, scheduled_departure: c.scheduled_departure, claims: [], pending: [] });
    }
    return groups.get(key);
  };
  claims.forEach((c) => groupFor(c).claims.push(c));
  pending.forEach((c) => groupFor(c).pending.push(c));
  return [...groups.values()];
}

/** Only plain web links; a bad attribute can't inject javascript: or data: URLs. */
export function safeClaimUrl(url) {
  if (!url || typeof url !== 'string') return null;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null;
  } catch (e) {
    return null;
  }
}

/** Bulk-all button visibility, from sensor totals (not the truncated lists). */
export function bulkVisibility(dr) {
  return {
    showClaimAll: dr.count > 1,
    showDismissAll: dr.count + dr.pendingTotal > 1,
    dismissTotal: dr.count + dr.pendingTotal,
  };
}

/** Keys the whole-commute action should send. Claim: eligible only; dismiss: eligible + pending. */
export function keysForBulk(allClaims, service) {
  const wantPending = service === 'dismiss_delay_repay';
  return allClaims.filter((c) => c.status === 'eligible' || (wantPending && c.status === 'pending')).map((c) => c.key);
}
