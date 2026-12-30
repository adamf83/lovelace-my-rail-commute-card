import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeTrains, findTrainSensorIds, trainFromSensor, trainsFromIndividualSensors,
  PlatformTracker, annotatePlatformChanges, formatPlatform, formatCallingPoints,
  groupTrainsByDestination, highlightedStops,
} from '../src/core/trains.js';
import { baseName, leaveByTrainEntityId, relevantEntityIds, entitiesChanged } from '../src/core/entities.js';

test('baseName', () => {
  assert.equal(baseName('sensor.morning_commute_summary'), 'morning_commute');
  assert.equal(baseName('sensor.work_summary'), 'work');
});

test('normalizeTrains adds ids and journey duration across midnight', () => {
  const [a] = normalizeTrains([{ train_number: 1, scheduled_departure: '23:36', expected_departure: '23:36', scheduled_arrival: '00:20', estimated_arrival: '00:20' }], 'morning_commute');
  assert.equal(a.train_id, 'sensor.morning_commute_train_1');
  assert.equal(a.journey_duration, 44);
  assert.equal(a.journey_time_approx, false);
});

test('normalizeTrains leg ids and approx flag', () => {
  const [a] = normalizeTrains([{ scheduled_departure: '08:00', expected_departure: 'Delayed', scheduled_arrival: '08:30' }], 'c', 2);
  assert.equal(a.train_id, 'sensor.c_leg_2_train_1');
  assert.equal(a.journey_time_approx, true);
  assert.deepEqual(normalizeTrains(null, 'c'), []);
});

test('leaveByTrainEntityId handles plain and first-leg ids', () => {
  assert.equal(leaveByTrainEntityId('sensor.m_train_2'), 'sensor.m_train_2_leave_by');
  assert.equal(leaveByTrainEntityId('sensor.m_leg_1_train_2'), 'sensor.m_train_2_leave_by');
  assert.equal(leaveByTrainEntityId('nope'), null);
});

const states = {
  'sensor.m_summary': { state: 'x', attributes: {} },
  'sensor.m_train_2': { state: '08:15', attributes: { scheduled_departure: '08:15', platform: '3', delay_minutes: 4, expected_departure: '08:19', calling_points: 'A, B', platform_changed: true, previous_platform: '1' } },
  'sensor.m_train_1': { state: '08:00', attributes: { scheduled_departure: '08:00', platform: '2', is_cancelled: false } },
  'sensor.m_train_1_leave_by': { state: '2026-12-20T07:40:00+00:00', attributes: {} },
};

test('train sensors are found in order and leave-by sensors excluded', () => {
  assert.deepEqual(findTrainSensorIds(states, 'sensor.m_summary'), ['sensor.m_train_1', 'sensor.m_train_2']);
});

test('trainFromSensor maps attributes incl. platform change and string calling points', () => {
  const t = trainFromSensor('sensor.m_train_2', states['sensor.m_train_2']);
  assert.deepEqual(t.calling_points, ['A', 'B']);
  assert.equal(t.delay_minutes, 4);
  assert.equal(t.platform_changed, true);
  assert.equal(t.previous_platform, '1');
  assert.equal(trainsFromIndividualSensors(states, 'sensor.m_summary').length, 2);
});

test('PlatformTracker flags a change after first sight and ignores TBC/bus', () => {
  const tr = new PlatformTracker();
  const base = { service_id: 'S1', scheduled_departure: '08:00' };
  assert.equal(tr.observe({ ...base, platform: '' }).changed, false);
  assert.equal(tr.observe({ ...base, platform: '1' }).changed, false);
  const r = tr.observe({ ...base, platform: '2' });
  assert.deepEqual(r, { changed: true, previous: '1' });
  assert.equal(tr.observe({ ...base, platform: '2' }).changed, true); // sticky
  assert.equal(tr.observe({ ...base, platform: '' }).changed, true); // platform withdrawn: still flagged
  assert.equal(tr.observe({ service_id: 'B', platform: 'via Bus' }).changed, false);
});

test('platform_changed from the integration wins; tracker prunes departed services', () => {
  const tr = new PlatformTracker();
  assert.deepEqual(tr.observe({ service_id: 'Z', platform: '4', platform_changed: true, previous_platform: '5' }), { changed: true, previous: '5' });
  tr.observe({ service_id: 'S1', platform: '1' });
  tr.observe({ service_id: 'S1', platform: '2' });
  tr.prune([]);
  assert.equal(tr.observe({ service_id: 'S1', platform: '2' }).changed, false);
});

test('annotatePlatformChanges reads the per-train sensor when all_trains lacks the field', () => {
  const trains = [{ train_id: 'sensor.m_train_2', service_id: 'S2', platform: '3', scheduled_departure: '08:15' }];
  const out = annotatePlatformChanges(trains, new PlatformTracker(), states);
  assert.equal(out[0].platform_changed, true);
  assert.equal(out[0].previous_platform, '1');
});

test('formatters', () => {
  assert.equal(formatPlatform('3'), 'Platform 3');
  assert.equal(formatPlatform('', 'Plat'), 'Plat —');
  assert.equal(formatPlatform('via Bus'), 'via Bus');
  assert.equal(formatCallingPoints(['A', 'B', 'C', 'D'], 2), 'A, B +2 more');
  assert.equal(formatCallingPoints([], 3), '');
});

test('groupTrainsByDestination keeps first-seen order', () => {
  const g = groupTrainsByDestination([{ destination: 'B' }, { destination: 'A' }, { destination: 'B' }, {}]);
  assert.deepEqual([...g.keys()], ['B', 'A', 'Unknown']);
  assert.equal(g.get('B').length, 2);
});

test('highlightedStops: ends, connections and config, case-insensitive', () => {
  const s = highlightedStops({ origin: 'Whyteleafe', destination: 'London Bridge', connections: [{ station_name: 'Reading' }], extra: ['East Croydon'] });
  for (const n of ['whyteleafe', 'london bridge', 'reading', 'east croydon']) assert.ok(s.has(n), n);
  assert.equal(s.has('kenley'), false);
});

test('relevantEntityIds and entitiesChanged drive selective re-rendering', () => {
  const ids = relevantEntityIds('sensor.m_commute_summary', { show_leave_by: true }, { trainIds: ['sensor.m_train_1'], returnId: 'sensor.e_commute_summary' });
  for (const id of ['sensor.m_commute_summary', 'sensor.m_commute_status', 'sensor.m_train_1_leave_by', 'sensor.e_commute_status']) assert.ok(ids.has(id), id);
  const a = { states: { 'sensor.m_commute_summary': {}, 'sensor.other': {} } };
  const sameRelevant = { states: { ...a.states, 'sensor.other': {} } };
  assert.equal(entitiesChanged(ids, a, sameRelevant), false);
  assert.equal(entitiesChanged(ids, a, { states: { ...a.states, 'sensor.m_commute_summary': {} } }), true);
  assert.equal(entitiesChanged(ids, null, a), true);
});

import { ordinal, buildStops, markerPosition } from '../src/core/trains.js';

test('ordinal', () => {
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22, 101, 111].map(ordinal), ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '101st', '111th']);
});

test('buildStops: origin, calling points, destination, no duplicates, key stops', () => {
  const s = buildStops({ origin: 'Whyteleafe', destination: 'London Bridge', calling: ['Kenley', 'East Croydon', 'London Bridge'], highlight: new Set(['east croydon']) });
  assert.deepEqual(s.map((x) => x.name), ['Whyteleafe', 'Kenley', 'East Croydon', 'London Bridge']);
  assert.deepEqual(s.map((x) => x.key), [true, false, true, true]);
  assert.equal(s[0].role, 'origin');
  assert.equal(s[3].role, 'destination');
  assert.equal(buildStops({ origin: 'A', destination: 'B', calling: [] }).length, 2);
});

test('markerPosition maps progress onto the stop list', () => {
  assert.equal(markerPosition(0.5, 5), 2);
  assert.equal(markerPosition(0, 5), 0);
  assert.equal(markerPosition(null, 5), null);
  assert.equal(markerPosition(0.5, 1), null);
});
