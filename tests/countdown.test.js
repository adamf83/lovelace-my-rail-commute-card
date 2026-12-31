import test from 'node:test';
import assert from 'node:assert/strict';
import { countdownFor, ringFraction, longGapAfter, estimatedProgress, departureMoment } from '../src/core/countdown.js';

const now = new Date(2026, 11, 20, 22, 35, 0);
const train = { scheduled_departure: '23:00', expected_departure: '23:00', scheduled_arrival: '23:43', estimated_arrival: '23:43' };

test('counts down to departure by default', () => {
  const c = countdownFor(train, null, {}, now);
  assert.equal(c.mode, 'departure');
  assert.equal(c.minutes, 25);
  assert.equal(c.unit, 'mins');
  assert.equal(c.caption, 'to departure');
  assert.equal(c.urgent, false);
});

test('uses expected time when delayed', () => {
  const c = countdownFor({ ...train, expected_departure: '23:07' }, null, {}, now);
  assert.equal(c.minutes, 32);
});

test('counts down to Leave By when enabled and available', () => {
  const lb = { at: new Date(2026, 11, 20, 22, 50) };
  const c = countdownFor(train, lb, { show_leave_by: true }, now);
  assert.equal(c.mode, 'leave-by');
  assert.equal(c.minutes, 15);
  assert.equal(c.caption, 'to leave');
});

test('falls back to departure when Leave By is off, disabled for countdown, or missing', () => {
  const lb = { at: new Date(2026, 11, 20, 22, 50) };
  assert.equal(countdownFor(train, lb, { show_leave_by: false }, now).mode, 'departure');
  assert.equal(countdownFor(train, lb, { show_leave_by: true, leave_by_countdown: false }, now).mode, 'departure');
  assert.equal(countdownFor(train, null, { show_leave_by: true }, now).mode, 'departure');
});

test('urgent within 5 minutes; passed shows Now', () => {
  const lb = { at: new Date(2026, 11, 20, 22, 39) };
  assert.equal(countdownFor(train, lb, { show_leave_by: true }, now).urgent, true);
  const past = countdownFor(train, { at: new Date(2026, 11, 20, 22, 30) }, { show_leave_by: true }, now);
  assert.equal(past.passed, true);
  assert.equal(past.label, 'Now');
  assert.equal(past.urgent, false);
});

test('after-midnight departure seen late evening', () => {
  const late = new Date(2026, 11, 20, 23, 50);
  const c = countdownFor({ scheduled_departure: '00:10', expected_departure: '00:10' }, null, {}, late);
  assert.equal(c.minutes, 20);
});

test('no readable time -> mode none', () => {
  const c = countdownFor({ scheduled_departure: 'x', expected_departure: 'Delayed' }, null, {}, now);
  assert.equal(c.mode, 'none');
  assert.equal(c.label, '—');
});

test('"Delayed" without a time counts to the scheduled time', () => {
  const c = countdownFor({ scheduled_departure: '23:00', expected_departure: 'Delayed' }, null, {}, now);
  assert.equal(c.minutes, 25);
});

test('ringFraction', () => {
  assert.equal(ringFraction(15), 0.5);
  assert.equal(ringFraction(90), 1);
  assert.equal(ringFraction(0), 0);
  assert.equal(ringFraction(null), 0);
  assert.equal(ringFraction(10, 20), 0.5);
});

test('longGapAfter flags long waits using scheduled times', () => {
  const g = longGapAfter({ scheduled_departure: '23:00' }, { scheduled_departure: '23:36' }, 30, now);
  assert.deepEqual(g, { minutes: 36, after: '23:00', next: '23:36' });
  assert.equal(longGapAfter({ scheduled_departure: '23:00' }, { scheduled_departure: '23:20' }, 30, now), null);
  assert.equal(longGapAfter({ scheduled_departure: '23:00' }, null, 30, now), null);
});

test('longGapAfter across midnight', () => {
  const g = longGapAfter({ scheduled_departure: '23:50' }, { scheduled_departure: '00:35' }, 30, new Date(2026, 11, 20, 23, 30));
  assert.equal(g.minutes, 45);
});

test('estimatedProgress interpolates between departure and arrival only', () => {
  assert.equal(estimatedProgress(train, new Date(2026, 11, 20, 22, 59)), null); // not departed
  const mid = estimatedProgress(train, new Date(2026, 11, 20, 23, 21, 30));
  assert.ok(Math.abs(mid - 0.5) < 0.01);
  assert.equal(estimatedProgress(train, new Date(2026, 11, 20, 23, 43)), null); // arrived
  assert.equal(estimatedProgress({ ...train, is_cancelled: true }, new Date(2026, 11, 20, 23, 10)), null);
  assert.equal(estimatedProgress({ scheduled_departure: '23:00' }, new Date(2026, 11, 20, 23, 10)), null);
});

test('estimatedProgress works for an arrival after midnight', () => {
  const tr = { scheduled_departure: '23:36', expected_departure: '23:36', scheduled_arrival: '00:20', estimated_arrival: '00:20' };
  const p = estimatedProgress(tr, new Date(2026, 11, 20, 23, 58));
  assert.ok(p > 0.4 && p < 0.6);
});

test('departureMoment prefers a clock expected time', () => {
  assert.equal(departureMoment({ scheduled_departure: '23:00', expected_departure: '23:05' }, now).getMinutes(), 5);
});
