import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getStatusClass, getStatusText, getBoardStatus, describeStatus, getDisruptionReason,
  disruptionSeverity, liveState, filterTrains, sortTrains, getGroupStatus, describeConnection,
} from '../src/core/status.js';

const t = (o) => ({ scheduled_departure: '08:00', expected_departure: '08:00', delay_minutes: 0, ...o });

test('status class and text', () => {
  assert.equal(getStatusClass(t({})), 'on-time');
  assert.equal(getStatusText(t({})), 'On time');
  assert.equal(getStatusClass(t({ delay_minutes: 3, expected_departure: '08:03' })), 'minor-delay');
  assert.equal(getStatusText(t({ delay_minutes: 1 })), 'Delayed 1 min');
  assert.equal(getStatusText(t({ delay_minutes: 12 })), 'Delayed 12 mins');
  assert.equal(getStatusClass(t({ delay_minutes: 10 })), 'major-delay');
  assert.equal(getStatusClass(t({ is_cancelled: true })), 'cancelled');
  assert.equal(getStatusClass(t({ is_no_service: true })), 'no-service');
});

test('"Delayed" with no time is a minor delay; "On time" word is not', () => {
  assert.equal(getStatusClass(t({ expected_departure: 'Delayed' })), 'minor-delay');
  assert.equal(getStatusText(t({ expected_departure: 'Delayed' })), 'Delayed');
  assert.equal(getStatusClass(t({ expected_departure: 'On time' })), 'on-time');
});

test('every status has an icon and a label (never colour alone)', () => {
  for (const train of [t({}), t({ delay_minutes: 2 }), t({ delay_minutes: 20 }), t({ is_cancelled: true }), t({ is_no_service: true }), null]) {
    const d = describeStatus(train);
    assert.ok(d.icon.startsWith('mdi:'));
    assert.ok(d.label.length > 0);
    assert.ok(['ok', 'warn', 'bad', 'muted'].includes(d.tone));
  }
});

test('board status', () => {
  assert.equal(getBoardStatus(t({})), 'On time');
  assert.equal(getBoardStatus(t({ expected_departure: '08:07', delay_minutes: 7 })), 'Exp 08:07');
  assert.equal(getBoardStatus(t({ expected_departure: 'Delayed' })), 'Delayed');
  assert.equal(getBoardStatus(t({ is_cancelled: true })), 'Cancelled');
});

test('disruption reason: cancellation vs delay, key variants', () => {
  assert.equal(getDisruptionReason(t({ is_cancelled: true, cancellation_reason: 'Fault', delay_reason: 'x' })), 'Fault');
  assert.equal(getDisruptionReason(t({ is_cancelled: true, delay_reason: 'Late crew' })), 'Late crew');
  assert.equal(getDisruptionReason(t({ delay_reason: 'Signal failure' })), 'Signal failure');
  assert.equal(getDisruptionReason(null), '');
});

test('disruptionSeverity', () => {
  assert.equal(disruptionSeverity('Normal'), null);
  assert.equal(disruptionSeverity('unavailable'), null);
  assert.equal(disruptionSeverity(''), null);
  assert.equal(disruptionSeverity('Minor Delays'), 'minor');
  assert.equal(disruptionSeverity('Major Delays'), 'major');
  assert.equal(disruptionSeverity('Severe Disruption'), 'severe');
  assert.equal(disruptionSeverity('Critical'), 'critical');
});

test('filterTrains', () => {
  const ok = t({ train_id: 'a' });
  const late = t({ train_id: 'b', delay_minutes: 4 });
  const canc = t({ train_id: 'c', is_cancelled: true });
  const unk = t({ train_id: 'd', expected_departure: 'Delayed' });
  const all = [ok, late, canc, unk];
  assert.deepEqual(filterTrains(all, { hide_on_time_trains: true }).map((x) => x.train_id), ['b', 'c', 'd']);
  assert.deepEqual(filterTrains(all, { min_delay_to_show: 5 }).map((x) => x.train_id), ['c', 'd']);
  assert.deepEqual(filterTrains(all, {}).length, 4);
  assert.deepEqual(filterTrains(null, {}), []);
});

test('sortTrains orders across midnight and keeps unreadable last', () => {
  const now = new Date(2026, 11, 20, 23, 30);
  const out = sortTrains([
    t({ train_id: 'x', scheduled_departure: '00:10' }),
    t({ train_id: 'y', scheduled_departure: '23:50' }),
    t({ train_id: 'z', scheduled_departure: '??' }),
    t({ train_id: 'w', scheduled_departure: '23:40' }),
  ], now);
  assert.deepEqual(out.map((x) => x.train_id), ['w', 'y', 'x', 'z']);
});

test('group status and connection descriptors', () => {
  assert.equal(getGroupStatus([t({}), t({ is_cancelled: true })]), 'critical');
  assert.equal(getGroupStatus([t({ delay_minutes: 16 })]), 'severe');
  assert.equal(getGroupStatus([t({})]), 'normal');
  assert.equal(describeConnection('Missed Connection').tone, 'bad');
  assert.equal(describeConnection('whatever').tone, 'muted');
});

test('liveState uses next_update with a grace period', () => {
  const now = new Date('2026-12-20T22:35:00Z');
  const next = new Date(now.getTime() + 60000).toISOString();
  assert.deepEqual(liveState({ lastUpdated: now.toISOString(), nextUpdate: next }, now), { kind: 'live', label: 'Live' });
  // overdue by 1 minute is still live (grace), by 5 minutes is stale
  const overdue1 = new Date(now.getTime() - 60000).toISOString();
  assert.equal(liveState({ lastUpdated: overdue1, nextUpdate: overdue1 }, now).kind, 'live');
  const overdue5 = new Date(now.getTime() - 5 * 60000).toISOString();
  const s = liveState({ lastUpdated: overdue5, nextUpdate: overdue5 }, now);
  assert.equal(s.kind, 'stale');
  assert.equal(s.label, 'Updated 5 min ago');
});

test('liveState fallbacks: last_updated age, offline, unknown', () => {
  const now = new Date('2026-12-20T22:35:00Z');
  assert.equal(liveState({ lastUpdated: new Date(now - 10 * 60000).toISOString() }, now).kind, 'live');
  assert.equal(liveState({ lastUpdated: new Date(now - 90 * 60000).toISOString() }, now).label, 'Updated 1h ago');
  assert.equal(liveState({ available: false }, now).label, 'Offline');
  assert.deepEqual(liveState({}, now), { kind: 'unknown', label: '' });
});
