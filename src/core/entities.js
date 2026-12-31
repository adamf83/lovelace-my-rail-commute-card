/** Entity-id derivation for a My Rail Commute summary sensor. */

/** sensor.morning_commute_summary -> morning_commute */
export function baseName(entityId) {
  return String(entityId || '')
    .replace('sensor.', '')
    .replace('_summary', '')
    .replace('_commute_summary', '');
}

export const sensorId = (base, suffix) => `sensor.${base}_${suffix}`;

/** Map a train sensor id to its Leave By sensor id (first leg only). */
export function leaveByTrainEntityId(trainId) {
  const m = /^sensor\.(.+?)_(?:leg_1_)?train_(\d+)$/.exec(String(trainId || ''));
  return m ? `sensor.${m[1]}_train_${m[2]}_leave_by` : null;
}

export function leaveByFavouriteEntityId(base, scheduledDeparture) {
  return `sensor.${base}_favourite_${String(scheduledDeparture).replace(':', '_')}_leave_by`;
}

/**
 * Every entity id the card may read for a given summary entity and config.
 * The card only re-derives when one of these changes.
 */
export function relevantEntityIds(summaryId, config = {}, extra = {}) {
  const ids = new Set();
  if (!summaryId) return ids;
  ids.add(summaryId);
  const base = baseName(summaryId);
  ids.add(config.status_entity || sensorId(base, 'status'));
  if (config.disruption_entity) ids.add(config.disruption_entity);
  ids.add(sensorId(base, 'historical_reliability'));
  ids.add(sensorId(base, 'historical_delays'));
  ids.add(sensorId(base, 'delay_repay_claims'));
  ids.add(`binary_sensor.${base}_delay_repay_eligible`);
  ids.add(sensorId(base, 'next_leave_by'));
  (extra.trainIds || []).forEach((id) => {
    ids.add(id);
    const lb = leaveByTrainEntityId(id);
    if (lb) ids.add(lb);
  });
  if (extra.returnId) {
    ids.add(extra.returnId);
    const rb = baseName(extra.returnId);
    ids.add(sensorId(rb, 'status'));
    ids.add(sensorId(rb, 'historical_reliability'));
    ids.add(sensorId(rb, 'historical_delays'));
    ids.add(sensorId(rb, 'delay_repay_claims'));
    ids.add(sensorId(rb, 'next_leave_by'));
  }
  return ids;
}

/** True when any of `ids` has a different state object in newHass than oldHass. */
export function entitiesChanged(ids, oldHass, newHass) {
  if (!oldHass || !newHass) return true;
  for (const id of ids) {
    if (oldHass.states[id] !== newHass.states[id]) return true;
  }
  return false;
}
