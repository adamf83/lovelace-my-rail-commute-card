/**
 * Card configuration: defaults and normalisation.
 *
 * v1 YAML keeps working: every v1 key and default is preserved. The one
 * intended change is that an unset `view` is now `hero`. `view: full` is
 * still accepted and means "hero for the first train plus every remaining
 * train as a row".
 */

export const VIEWS = ['hero', 'line', 'board', 'compact', 'next-only', 'full'];
export const DEFAULT_VIEW = 'hero';

export const DEFAULTS = Object.freeze({
  view: DEFAULT_VIEW,
  theme: 'auto',
  show_header: true,
  show_route: true,
  show_last_updated: false,
  show_platform: true,
  show_operator: true,
  show_calling_points: false,
  show_delay_reason: true,
  show_journey_time: false,
  show_service_type: false, // accepted for v1 configs; unused
  max_calling_points: 3,
  hide_on_time_trains: false,
  only_show_disrupted: false,
  min_delay_to_show: 0,
  auto_refresh: true, // accepted for v1 configs; unused
  refresh_interval: 60, // accepted for v1 configs; unused
  card_style: 'departure-board', // accepted for v1 configs; unused
  font_size: 'medium',
  compact_height: false,
  show_animations: true,
  status_icons: true,
  show_history_panel: false,
  history_days: 7,
  show_delay_repay: false,
  show_leave_by: false,
  group_by_destination: true,
  show_connection_details: true,
  show_non_catchable_indicator: true,
  // New in v2
  show_reliability_chips: true,
  leave_by_countdown: true,
  platform_change_highlight: true,
  history_bands: { good: 99, ok: 95 },
  long_gap_minutes: 30,
  line_highlight_stops: [],
});

const FONT_SIZES = ['small', 'medium', 'large'];
const THEMES = ['auto', 'light', 'dark'];

/**
 * Merge user config over defaults and repair obviously invalid values.
 * Never throws for a bad option (an invalid value falls back to its
 * default); `setConfig` is responsible for rejecting a missing config.
 */
export function normalizeConfig(config) {
  if (!config || typeof config !== 'object') throw new Error('Invalid configuration');

  const c = { ...DEFAULTS, ...config };
  c.history_bands = { ...DEFAULTS.history_bands, ...(config.history_bands || {}) };

  c.view = VIEWS.includes(c.view) ? c.view : DEFAULT_VIEW;
  if (!THEMES.includes(c.theme)) c.theme = 'auto';
  if (!FONT_SIZES.includes(c.font_size)) c.font_size = 'medium';

  const num = (v, fallback, min, max) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };
  c.history_days = Math.round(num(c.history_days, 7, 1, 30));
  c.max_calling_points = Math.round(num(c.max_calling_points, 3, 0, 50));
  c.min_delay_to_show = num(c.min_delay_to_show, 0, 0, 1440);
  c.long_gap_minutes = num(c.long_gap_minutes, 30, 1, 1440);

  if (!Array.isArray(c.line_highlight_stops)) {
    c.line_highlight_stops = c.line_highlight_stops ? [String(c.line_highlight_stops)] : [];
  }
  return c;
}

/** Map v1/v2 `view` to the layout renderer that draws it. */
export function layoutFor(view) {
  return VIEWS.includes(view) ? view : DEFAULT_VIEW;
}
