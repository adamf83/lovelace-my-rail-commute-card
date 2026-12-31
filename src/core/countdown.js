/**
 * Countdown model for the hero view: what are we counting down to, how many
 * minutes are left, and how full is the ring.
 */
import { anchorTime, formatTime, minutesUntil, secondsUntil, formatCountdown, countdownUnit } from './time.js';

/** The departure moment for a train: expected time if it is a clock, else scheduled. */
export function departureMoment(train, now = new Date()) {
  if (!train) return null;
  return anchorTime(train.expected_departure, now) || anchorTime(train.scheduled_departure, now);
}

/**
 * Choose the countdown target.
 * @param {Object} train - the hero train
 * @param {Object|null} leaveBy - parsed Leave By reading ({at: Date, ...}) for that train
 * @param {{show_leave_by?:boolean, leave_by_countdown?:boolean}} cfg
 * @param {Date} now
 * @returns {{mode:'leave-by'|'departure'|'none', target:Date|null, minutes:number|null,
 *            label:string, unit:string, caption:string, urgent:boolean, passed:boolean}}
 */
export function countdownFor(train, leaveBy, cfg = {}, now = new Date()) {
  const useLeaveBy = cfg.show_leave_by === true && cfg.leave_by_countdown !== false &&
    leaveBy && leaveBy.at instanceof Date && !Number.isNaN(leaveBy.at.getTime());

  let mode = 'departure';
  let target = null;
  if (useLeaveBy) {
    mode = 'leave-by';
    target = leaveBy.at;
  } else {
    target = departureMoment(train, now);
  }
  if (!target) {
    return { mode: 'none', target: null, minutes: null, label: '—', unit: '', caption: '', urgent: false, passed: false };
  }

  const minutes = minutesUntil(target, now);
  const secs = secondsUntil(target, now);
  const passed = secs <= 0;
  const shown = passed ? 0 : minutes;
  return {
    mode,
    target,
    minutes: shown,
    label: formatCountdown(shown),
    unit: countdownUnit(shown),
    caption: mode === 'leave-by' ? 'to leave' : 'to departure',
    urgent: !passed && shown <= 5,
    passed,
  };
}

/**
 * Fraction of the ring that is filled (1 = full, 0 = empty). The ring drains
 * over `windowMinutes` (default 30); anything further away shows full.
 */
export function ringFraction(minutes, windowMinutes = 30) {
  if (minutes == null || Number.isNaN(minutes)) return 0;
  if (minutes <= 0) return 0;
  return Math.min(1, minutes / windowMinutes);
}

/**
 * Warn when the wait after the hero train is long. Returns null when there
 * is no following train or the gap is shorter than `thresholdMinutes`.
 * Measured scheduled-to-scheduled so a delay on one train doesn't hide it.
 * @returns {{minutes:number, after:string, next:string}|null}
 */
export function longGapAfter(current, following, thresholdMinutes = 30, now = new Date()) {
  if (!current || !following) return null;
  const a = anchorTime(current.scheduled_departure, now);
  let b = anchorTime(following.scheduled_departure, now);
  if (!a || !b) return null;
  // The following train is later than the current one: if anchoring put it
  // earlier, it is on the next day.
  if (b.getTime() < a.getTime()) b = new Date(b.getTime() + 86400000);
  const minutes = Math.round((b - a) / 60000);
  if (minutes < thresholdMinutes) return null;
  return { minutes, after: formatTime(current.scheduled_departure), next: formatTime(following.scheduled_departure) };
}

/**
 * Timetable-estimate progress through the journey, 0..1, from departure and
 * arrival times only. The integration does not publish live positions, so
 * this is a schedule interpolation and the UI must label it as an estimate.
 * Returns null before departure, after arrival, or when times are unreadable.
 */
export function estimatedProgress(train, now = new Date()) {
  if (!train || train.is_cancelled) return null;
  const dep = departureMoment(train, now);
  let arr = anchorTime(train.estimated_arrival, now) || anchorTime(train.scheduled_arrival, now);
  if (!dep || !arr) return null;
  if (arr.getTime() <= dep.getTime()) arr = new Date(arr.getTime() + 86400000);
  const t = now.getTime();
  if (t < dep.getTime() || t >= arr.getTime()) return null;
  return (t - dep.getTime()) / (arr.getTime() - dep.getTime());
}
