import { departureMoment } from './countdown.js';

/**
 * Pick the favourite the hero should show.
 * Only favourites still to come are eligible (upcoming / scheduled).
 * With Leave By enabled: the first whose Leave By time hasn't passed (one you can
 * still catch); if none has a usable Leave By reading, fall back to the clock.
 * Otherwise: the first whose departure hasn't passed.
 * @param {Array<{fav:object, train:object, leaveBy:object|null}>} entries in board order
 * @returns {object|null} the chosen entry
 */
export function pickHeroFavourite(entries, now, { showLeaveBy = false } = {}) {
  const eligible = (entries || []).filter((e) => e.fav && (e.fav.state === 'upcoming' || e.fav.state === 'scheduled'));
  const t = now.getTime();
  if (showLeaveBy) {
    const hit = eligible.find((e) => e.leaveBy && e.leaveBy.at instanceof Date && e.leaveBy.at.getTime() > t);
    if (hit) return hit;
  }
  return eligible.find((e) => {
    const m = departureMoment(e.train, now);
    return m ? m.getTime() > t : e.fav.state === 'upcoming';
  }) || null;
}
