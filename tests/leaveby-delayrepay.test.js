import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLeaveBy, formatLeaveByCountdown, leaveByUrgency, leaveByMinutesUntil, leaveByTooltip } from '../src/core/leaveby.js';
import { discoverDelayRepay, isClaimable, hasSomethingToClaim, groupClaimsByService, safeClaimUrl, bulkVisibility, keysForBulk } from '../src/core/delayrepay.js';

test('parseLeaveBy rejects missing/unknown/garbage, reads attributes', () => {
  assert.equal(parseLeaveBy(undefined), null);
  assert.equal(parseLeaveBy({ state: 'unavailable' }), null);
  assert.equal(parseLeaveBy({ state: 'not a date' }), null);
  const p = parseLeaveBy({ state: '2026-12-20T22:50:00Z', attributes: { departure_confirmed: false, travel_time_source: 'live', travel_minutes: 8, buffer_minutes: 2, departure_time: '23:00' } });
  assert.equal(p.confirmed, false);
  assert.equal(p.source, 'live');
  assert.equal(p.departureTime, '23:00');
});

test('leave-by countdown text and urgency', () => {
  assert.equal(formatLeaveByCountdown(0), 'now');
  assert.equal(formatLeaveByCountdown(12), 'in 12 min');
  assert.equal(formatLeaveByCountdown(125), 'in 2h 5m');
  assert.equal(leaveByUrgency(0), 'now');
  assert.equal(leaveByUrgency(5), 'soon');
  assert.equal(leaveByUrgency(6), 'later');
  const now = new Date(2026, 11, 20, 22, 35);
  assert.equal(leaveByMinutesUntil(new Date(2026, 11, 20, 22, 50), now), 15);
});

test('leaveByTooltip flags an unconfirmed departure', () => {
  const t = leaveByTooltip({ travelMinutes: 8, bufferMinutes: 2, source: 'live', departureTime: '23:00', confirmed: false });
  assert.match(t, /8 min live travel time \+ 2 min buffer before the 23:00 departure/);
  assert.match(t, /using the scheduled time/);
});

const states = {
  'sensor.m_delay_repay_claims': { state: '2', attributes: {
    claims: [{ key: 'a', date: '2026-12-20', service_id: 'S1', scheduled_departure: '08:15' }, { key: 'b', date: '2026-12-19', service_id: 'S9', scheduled_departure: '09:00' }],
    pending_claims: [{ key: 'c', date: '2026-12-20', service_id: 'S2', scheduled_departure: '08:30' }], pending_count: 4 } },
  'binary_sensor.m_delay_repay_eligible': { state: 'on', attributes: { latest: { date: '2026-12-20', service_id: 'S3' } } },
};

test('discovery only flags today\'s services', () => {
  const dr = discoverDelayRepay(states, 'sensor.m_summary', '2026-12-20');
  assert.equal(dr.available, true);
  assert.equal(dr.count, 2);
  assert.equal(dr.pendingTotal, 4);
  assert.ok(dr.serviceIds.has('S1') && dr.serviceIds.has('S2') && dr.serviceIds.has('S3'));
  assert.equal(dr.serviceIds.has('S9'), false); // yesterday
  assert.equal(isClaimable({ service_id: 'S1' }, dr), true);
  assert.equal(isClaimable({ service_id: 'nope', scheduled_departure: '08:30' }, dr), true);
  assert.equal(isClaimable({ service_id: 'nope', scheduled_departure: '07:00' }, dr), false);
  assert.equal(hasSomethingToClaim(dr), true);
});

test('not available / nothing to claim', () => {
  const none = discoverDelayRepay({}, 'sensor.m_summary');
  assert.equal(none.available, false);
  assert.equal(isClaimable({ service_id: 'S1' }, none), false);
  assert.equal(hasSomethingToClaim(none), false);
  const zero = discoverDelayRepay({ 'sensor.m_delay_repay_claims': { state: '0', attributes: {} } }, 'sensor.m_summary');
  assert.equal(hasSomethingToClaim(zero), false);
});

test('grouping by recurring service, not by day', () => {
  const c = (key, date) => ({ key, date, origin: 'A', destination: 'B', scheduled_departure: '08:15' });
  const g = groupClaimsByService([c('1', 'd1'), c('2', 'd2')], [c('3', 'd3'), { ...c('4', 'd4'), scheduled_departure: '09:00' }]);
  assert.equal(g.length, 2);
  assert.equal(g[0].claims.length, 2);
  assert.equal(g[0].pending.length, 1);
});

test('safeClaimUrl allows only http(s)', () => {
  assert.equal(safeClaimUrl('https://x.test/a'), 'https://x.test/a');
  assert.equal(safeClaimUrl('javascript:alert(1)'), null);
  assert.equal(safeClaimUrl('data:text/html,hi'), null);
  assert.equal(safeClaimUrl('nope'), null);
  assert.equal(safeClaimUrl(null), null);
});

test('bulk visibility and keys (dismiss includes in-progress, claim does not)', () => {
  assert.deepEqual(bulkVisibility({ count: 1, pendingTotal: 0 }), { showClaimAll: false, showDismissAll: false, dismissTotal: 1 });
  assert.deepEqual(bulkVisibility({ count: 1, pendingTotal: 2 }), { showClaimAll: false, showDismissAll: true, dismissTotal: 3 });
  const all = [{ key: 'a', status: 'eligible' }, { key: 'b', status: 'pending' }, { key: 'c', status: 'claimed' }];
  assert.deepEqual(keysForBulk(all, 'mark_delay_repay_claimed'), ['a']);
  assert.deepEqual(keysForBulk(all, 'dismiss_delay_repay'), ['a', 'b']);
});

import { resolveDelayRepayEntryId } from '../src/core/delayrepay-actions.js';
import { DelayRepayController } from '../src/delay-repay-controller.js';

test('entry id: attribute first, then entity registry, else null', () => {
  assert.equal(resolveDelayRepayEntryId({ attrs: { entry_id: 'A' }, entityId: 'x' }, {}), 'A');
  assert.equal(resolveDelayRepayEntryId({ attrs: {}, entityId: 'x' }, { entities: { x: { config_entry_id: 'B' } } }), 'B');
  assert.equal(resolveDelayRepayEntryId({ attrs: {}, entityId: 'x' }, { entities: {} }), null);
  assert.equal(resolveDelayRepayEntryId(null, null), null);
});

function ctl(hass, dr = { attrs: { entry_id: 'E' }, entityId: 'x' }) {
  const host = { n: 0, requestUpdate() { this.n++; } };
  return { c: new DelayRepayController(host, () => hass, () => dr), host };
}

test('controller: act calls the service with the entry id and clears busy', async () => {
  const calls = [];
  const { c } = ctl({ callService: async (...a) => { calls.push(a); } });
  await c.act('mark_delay_repay_claimed', ['k1', 'k2']);
  assert.deepEqual(calls, [['my_rail_commute', 'mark_delay_repay_claimed', { entry_id: 'E', journeys: ['k1', 'k2'] }]]);
  assert.equal(c.state.busy.size, 0);
  assert.equal(c.state.error, '');
});

test('controller: failure shows an error and still clears busy', async () => {
  const { c } = ctl({ callService: async () => { throw new Error('boom'); } });
  await c.act('dismiss_delay_repay', ['k1']);
  assert.match(c.state.error, /Could not dismiss: boom/);
  assert.equal(c.state.busy.size, 0);
});

test('controller: missing entry id is reported, no call made', async () => {
  let called = false;
  const { c } = ctl({ callService: async () => { called = true; } }, { attrs: {}, entityId: 'x' });
  await c.act('dismiss_delay_repay', ['k1']);
  assert.equal(called, false);
  assert.match(c.state.error, /config entry/);
});

test('controller: actAll fetches every outstanding key first; claim skips pending', async () => {
  const calls = [];
  const hass = {
    callWS: async () => ({ response: { claims: [{ key: 'a', status: 'eligible' }, { key: 'b', status: 'pending' }] } }),
    callService: async (...a) => { calls.push(a[2].journeys); },
  };
  const { c } = ctl(hass);
  await c.actAll('mark_delay_repay_claimed');
  await c.actAll('dismiss_delay_repay');
  assert.deepEqual(calls, [['a'], ['a', 'b']]);
  assert.equal(c.state.allBusy, null);
});

test('controller: toggling details fetches on open, not on close', async () => {
  let fetches = 0;
  const hass = { callWS: async () => { fetches++; return { response: { claims: [{ key: 'a', details: { calling_points: [] } }] } }; } };
  const { c } = ctl(hass);
  await c.toggleDetails({ key: 'a' });
  assert.equal(c.state.details.a.status, 'ready');
  assert.equal(fetches, 1);
  await c.toggleDetails({ key: 'a' });
  assert.equal(c.state.expanded.has('a'), false);
  assert.equal(fetches, 1);
});
