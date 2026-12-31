import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatTime, anchorTime, minutesUntil, calculateJourneyDuration, formatDuration,
  formatCountdown, countdownUnit, clockMinutes, isoDate, parseIsoDate, getRelativeTime,
} from '../src/core/time.js';

const at = (h, m, d = 20) => new Date(2026, 11, d, h, m, 0, 0);

test('formatTime handles HH:MM, HH:MM:SS, ISO and junk', () => {
  assert.equal(formatTime('8:05'), '08:05');
  assert.equal(formatTime('23:00:30'), '23:00');
  assert.equal(formatTime(null), '—');
  assert.equal(formatTime('Unknown'), '—');
  assert.equal(formatTime('Delayed'), '—');
  assert.equal(formatTime('25:99'), '—');
});

test('clockMinutes', () => {
  assert.equal(clockMinutes('00:10'), 10);
  assert.equal(clockMinutes('23:59'), 1439);
  assert.equal(clockMinutes('nope'), null);
});

test('anchorTime: same day', () => {
  const d = anchorTime('23:00', at(22, 35));
  assert.equal(d.getDate(), 20);
  assert.equal(d.getHours(), 23);
});

test('anchorTime: train after midnight seen before midnight is tomorrow', () => {
  const d = anchorTime('00:05', at(23, 55));
  assert.equal(d.getDate(), 21);
  assert.equal(minutesUntil(d, at(23, 55)), 10);
});

test('anchorTime: train before midnight seen after midnight is yesterday', () => {
  const d = anchorTime('23:50', at(0, 10, 21));
  assert.equal(d.getDate(), 20);
  assert.ok(minutesUntil(d, at(0, 10, 21)) < 0);
});

test('anchorTime: invalid returns null', () => {
  assert.equal(anchorTime('Delayed', at(10, 0)), null);
});

test('minutesUntil rounds up so 0:30 left reads 1', () => {
  const now = new Date(2026, 11, 20, 22, 35, 30);
  assert.equal(minutesUntil(at(22, 36), now), 1);
  assert.equal(minutesUntil(at(22, 35), now), 0);
  assert.equal(minutesUntil(null, now), null);
});

test('calculateJourneyDuration crosses midnight', () => {
  assert.equal(calculateJourneyDuration('23:36', '00:20'), 44);
  assert.equal(calculateJourneyDuration('23:00', '23:43'), 43);
  assert.equal(calculateJourneyDuration('2026-12-20T23:00:00', '2026-12-21T00:20:00'), 80);
  assert.equal(calculateJourneyDuration('Delayed', '23:43'), null);
  assert.equal(calculateJourneyDuration(null, '23:43'), null);
});

test('formatDuration', () => {
  assert.equal(formatDuration(1), '1 min');
  assert.equal(formatDuration(43), '43 mins');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(146), '2 hrs 26 mins');
  assert.equal(formatDuration(146, true), '2h 26m');
  assert.equal(formatDuration('x'), '');
});

test('formatCountdown / countdownUnit', () => {
  assert.equal(formatCountdown(25), '25');
  assert.equal(formatCountdown(0), 'Now');
  assert.equal(formatCountdown(-3), 'Now');
  assert.equal(formatCountdown(65), '1h 05m');
  assert.equal(countdownUnit(1), 'min');
  assert.equal(countdownUnit(25), 'mins');
  assert.equal(countdownUnit(90), '');
});

test('iso date helpers use local time', () => {
  assert.equal(isoDate(at(23, 59)), '2026-12-20');
  const d = parseIsoDate('2026-12-05');
  assert.equal(d.getDate(), 5);
  assert.equal(parseIsoDate('junk'), null);
});

test('getRelativeTime', () => {
  const now = at(12, 0);
  assert.equal(getRelativeTime(new Date(2026, 11, 20, 11, 59, 30).toISOString(), now), 'Just now');
  assert.equal(getRelativeTime(at(11, 0).toISOString(), now), '1 hour ago');
  assert.equal(getRelativeTime('', now), 'Unknown');
});
