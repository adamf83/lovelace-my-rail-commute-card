import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyPct, resolveBands, buildHeatGrid, gridTitle, formatPct, BAND_LABELS, shortDate } from '../src/core/history.js';

test('default bands 99 / 95', () => {
  const b = resolveBands();
  assert.deepEqual(b, { good: 99, ok: 95 });
  assert.equal(classifyPct(100, b), 'good');
  assert.equal(classifyPct(99, b), 'good');
  assert.equal(classifyPct(98.9, b), 'ok');
  assert.equal(classifyPct(95, b), 'ok');
  assert.equal(classifyPct(94.9, b), 'poor');
  assert.equal(classifyPct(null, b), 'none');
  assert.equal(classifyPct(undefined, b), 'none');
});

test('bands are configurable and kept ordered', () => {
  assert.deepEqual(resolveBands({ good: 90, ok: 70 }), { good: 90, ok: 70 });
  assert.deepEqual(resolveBands({ good: 80, ok: 90 }), { good: 80, ok: 80 });
  assert.deepEqual(resolveBands({ good: 'x' }), { good: 99, ok: 95 });
});

test('band labels', () => {
  const l = BAND_LABELS({ good: 99, ok: 95 });
  assert.equal(l.good, '99%+');
  assert.equal(l.ok, '95–99%');
  assert.equal(l.poor, 'under 95%');
  assert.equal(l.none, 'no data');
});

const day = (d, pct, obs = 10) => ({ date: `2026-12-${String(d).padStart(2, '0')}`, on_time_pct: pct, total_observations: obs });

test('heat grid: cells, no-data days, best and worst', () => {
  const g = buildHeatGrid([day(18, 100), day(19, 97.5), day(20, 88.8), day(21, null, 0), day(22, 0, 0)], 30);
  assert.equal(g.cells.length, 5);
  assert.deepEqual(g.cells.map((c) => c.band), ['good', 'ok', 'poor', 'none', 'none']);
  assert.equal(g.cells[2].day, 20);
  assert.equal(g.best.date, '2026-12-18');
  assert.equal(g.worst.date, '2026-12-20');
  assert.equal(g.worst.pct, 88.8);
  assert.equal(g.hasData, true);
});

test('heat grid: empty and all-no-data', () => {
  assert.equal(buildHeatGrid([], 30).hasData, false);
  assert.equal(buildHeatGrid(undefined, 30).cells.length, 0);
  const g = buildHeatGrid([day(1, null, 0), day(2, null, 0)], 30);
  assert.equal(g.hasData, false);
  assert.equal(g.best, null);
  assert.equal(g.worst, null);
});

test('heat grid honours days window (max 30, most recent)', () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ date: `2026-11-${String((i % 28) + 1).padStart(2, '0')}`, on_time_pct: 100, total_observations: 5 }));
  assert.equal(buildHeatGrid(many, 7).cells.length, 7);
  assert.equal(buildHeatGrid(many, 99).cells.length, 30);
});

test('grid title: month when single month, else "Last N days"', () => {
  const dec = buildHeatGrid([day(1, 100), day(30, 100)], 30).cells;
  assert.equal(gridTitle(dec), 'December on your line');
  const cross = buildHeatGrid([{ date: '2026-11-28', on_time_pct: 100, total_observations: 1 }, day(2, 100)], 30).cells;
  assert.equal(gridTitle(cross), 'Last 2 days on your line');
  assert.equal(gridTitle([]), 'Reliability');
});

test('formatPct / shortDate', () => {
  assert.equal(formatPct(98.4), '98.4%');
  assert.equal(formatPct(100), '100%');
  assert.equal(formatPct(99.44), '99.4%');
  assert.equal(formatPct(null), '—');
  assert.equal(shortDate('2026-12-20'), '20 Dec');
});
