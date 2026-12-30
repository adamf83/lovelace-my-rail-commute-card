import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULTS, VIEWS } from '../src/core/config.js';

test('unset view defaults to hero (the one intended change)', () => {
  assert.equal(normalizeConfig({ entity: 'sensor.x_summary' }).view, 'hero');
});

test('every v1 view keeps working', () => {
  for (const v of ['full', 'compact', 'next-only', 'board']) {
    assert.equal(normalizeConfig({ entity: 'e', view: v }).view, v);
  }
  assert.ok(VIEWS.includes('hero') && VIEWS.includes('line'));
});

test('unknown view falls back to hero instead of breaking', () => {
  assert.equal(normalizeConfig({ entity: 'e', view: 'fancy' }).view, 'hero');
});

test('v1 defaults are unchanged', () => {
  const c = normalizeConfig({ entity: 'e' });
  const v1 = {
    theme: 'auto', show_header: true, show_route: true, show_last_updated: false, show_platform: true,
    show_operator: true, show_calling_points: false, show_delay_reason: true, show_journey_time: false,
    max_calling_points: 3, hide_on_time_trains: false, only_show_disrupted: false, min_delay_to_show: 0,
    refresh_interval: 60, font_size: 'medium', compact_height: false, show_animations: true,
    status_icons: true, show_history_panel: false, history_days: 7, show_delay_repay: false,
    show_leave_by: false, group_by_destination: true, show_connection_details: true,
    show_non_catchable_indicator: true,
  };
  for (const [k, v] of Object.entries(v1)) assert.equal(c[k], v, k);
});

test('user options override defaults, extra keys pass through', () => {
  const c = normalizeConfig({ entity: 'e', show_platform: false, colors: { on_time: '#0f0' }, tap_action: { action: 'train-details' } });
  assert.equal(c.show_platform, false);
  assert.deepEqual(c.colors, { on_time: '#0f0' });
  assert.equal(c.tap_action.action, 'train-details');
});

test('invalid values are repaired, not thrown', () => {
  const c = normalizeConfig({ entity: 'e', theme: 'pink', font_size: 'huge', history_days: 500, max_calling_points: 'x', line_highlight_stops: 'East Croydon' });
  assert.equal(c.theme, 'auto');
  assert.equal(c.font_size, 'medium');
  assert.equal(c.history_days, 30);
  assert.equal(c.max_calling_points, 3);
  assert.deepEqual(c.line_highlight_stops, ['East Croydon']);
});

test('history_bands merge partially', () => {
  assert.deepEqual(normalizeConfig({ entity: 'e', history_bands: { ok: 90 } }).history_bands, { good: 99, ok: 90 });
});

test('missing config throws', () => {
  assert.throws(() => normalizeConfig(null));
  assert.ok(Object.isFrozen(DEFAULTS));
});
