import test from 'node:test';
import assert from 'node:assert/strict';
import { pickHeroFavourite } from '../src/core/favourites.js';

const now = new Date(2026, 11, 20, 7, 30);
const at = (h, m) => new Date(2026, 11, 20, h, m);
const e = (dep, state, leaveBy) => ({ fav: { state, scheduled_departure: dep }, train: { scheduled_departure: dep, expected_departure: dep }, leaveBy: leaveBy ? { at: leaveBy } : null });

test('clock: first favourite still to come, skipping departed/cancelled', () => {
  const list = [e('07:00', 'departed'), e('07:15', 'cancelled'), e('07:42', 'upcoming'), e('08:15', 'scheduled')];
  assert.equal(pickHeroFavourite(list, now).fav.scheduled_departure, '07:42');
});

test('Leave By: skips a train whose leave-by has passed even though it has not departed', () => {
  const list = [e('07:42', 'upcoming', at(7, 25)), e('08:15', 'scheduled', at(7, 55))];
  assert.equal(pickHeroFavourite(list, now, { showLeaveBy: true }).fav.scheduled_departure, '08:15');
  assert.equal(pickHeroFavourite(list, now, { showLeaveBy: false }).fav.scheduled_departure, '07:42');
});

test('Leave By enabled but no readings: falls back to the clock', () => {
  const list = [e('07:42', 'upcoming'), e('08:15', 'scheduled')];
  assert.equal(pickHeroFavourite(list, now, { showLeaveBy: true }).fav.scheduled_departure, '07:42');
});

test('nothing left today -> null', () => {
  assert.equal(pickHeroFavourite([e('07:00', 'departed'), e('07:10', 'not_running')], now), null);
  assert.equal(pickHeroFavourite([], now), null);
});
