/**
 * Reliability history: colour bands, the heat-grid model, headline figures.
 * Bands: good >= bands.good, ok >= bands.ok, else poor; null => no data.
 * Every band also has a distinct label/icon so colour is never the only cue.
 */
import { parseIsoDate } from './time.js';

export const DEFAULT_BANDS = { good: 99, ok: 95 };

export function resolveBands(bands) {
  const good = Number(bands && bands.good);
  const ok = Number(bands && bands.ok);
  const b = {
    good: Number.isFinite(good) ? good : DEFAULT_BANDS.good,
    ok: Number.isFinite(ok) ? ok : DEFAULT_BANDS.ok,
  };
  if (b.ok > b.good) b.ok = b.good; // keep ordered
  return b;
}

/** @returns {'good'|'ok'|'poor'|'none'} */
export function classifyPct(pct, bands = DEFAULT_BANDS) {
  if (pct == null || Number.isNaN(Number(pct))) return 'none';
  const p = Number(pct);
  if (p >= bands.good) return 'good';
  if (p >= bands.ok) return 'ok';
  return 'poor';
}

export const BAND_LABELS = (bands = DEFAULT_BANDS) => ({
  good: `${bands.good}%+`,
  ok: `${bands.ok}–${bands.good}%`,
  poor: `under ${bands.ok}%`,
  none: 'no data',
});

/** A day counts as "no data" if the sensor gave null or recorded 0 observations. */
function dayPct(day) {
  if (!day || day.on_time_pct == null) return null;
  if (day.total_observations === 0) return null;
  return Number(day.on_time_pct);
}

/**
 * Build the heat-grid model from daily_breakdown (oldest first).
 * @param {Array} breakdown
 * @param {number} days - how many most recent days to show (max 30)
 * @param {{good:number, ok:number}} bands
 */
export function buildHeatGrid(breakdown, days = 30, bands = DEFAULT_BANDS) {
  const all = Array.isArray(breakdown) ? breakdown : [];
  const recent = all.slice(-Math.min(Math.max(1, days), 30));
  const cells = recent.map((d) => {
    const date = parseIsoDate(d.date);
    const pct = dayPct(d);
    return {
      date: d.date,
      day: date ? date.getDate() : null,
      pct,
      band: classifyPct(pct, bands),
      avgDelay: d.avg_delay_minutes == null ? null : Number(d.avg_delay_minutes),
    };
  });
  const withData = cells.filter((c) => c.pct != null);
  let best = null;
  let worst = null;
  for (const c of withData) {
    if (!best || c.pct > best.pct) best = c;
    if (!worst || c.pct < worst.pct) worst = c;
  }
  return { cells, best, worst, hasData: withData.length > 0 };
}

/** Title for the grid: the month name when every shown day is in one month. */
export function gridTitle(cells, locale = 'en-GB') {
  const dated = cells.map((c) => parseIsoDate(c.date)).filter(Boolean);
  if (!dated.length) return 'Reliability';
  const first = dated[0];
  const last = dated[dated.length - 1];
  const same = first.getMonth() === last.getMonth() && first.getFullYear() === last.getFullYear();
  return same
    ? `${first.toLocaleDateString(locale, { month: 'long' })} on your line`
    : `Last ${dated.length} days on your line`;
}

/** "20 Dec" */
export function shortDate(iso, locale = 'en-GB') {
  const d = parseIsoDate(iso);
  return d ? d.toLocaleDateString(locale, { day: 'numeric', month: 'short' }) : '';
}

/** Format a percentage with at most one decimal, or an em dash. */
export function formatPct(pct) {
  if (pct == null || Number.isNaN(Number(pct))) return '—';
  const n = Math.round(Number(pct) * 10) / 10;
  return `${Number.isInteger(n) ? n : n.toFixed(1)}%`;
}
