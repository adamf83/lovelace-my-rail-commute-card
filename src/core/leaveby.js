/**
 * Leave By sensor helpers (pure). The integration's opt-in sensors:
 *   sensor.<base>_next_leave_by, sensor.<base>_train_<n>_leave_by,
 *   sensor.<base>_favourite_<hh>_<mm>_leave_by
 * The state is a timestamp: the latest moment to leave and still catch a train.
 */
import { formatClock, minutesUntil } from './time.js';

/** @returns {{at:Date,confirmed:boolean,source:'live'|'fixed',travelMinutes:any,bufferMinutes:any,departureTime:string,delayMinutes:number}|null} */
export function parseLeaveBy(stateObj) {
  if (!stateObj) return null;
  const s = stateObj.state;
  if (!s || s === 'unknown' || s === 'unavailable') return null;
  const at = new Date(s);
  if (Number.isNaN(at.getTime())) return null;
  const a = stateObj.attributes || {};
  return {
    at,
    confirmed: a.departure_confirmed !== false,
    source: a.travel_time_source === 'live' ? 'live' : 'fixed',
    travelMinutes: a.travel_minutes,
    bufferMinutes: a.buffer_minutes,
    departureTime: a.departure_time || '',
    delayMinutes: Number(a.delay_minutes) || 0,
  };
}

export const formatLeaveByTime = (at, timeZone) => formatClock(at, timeZone);
export const leaveByMinutesUntil = (at, now = new Date()) => minutesUntil(at, now);

export function formatLeaveByCountdown(minutes) {
  if (minutes == null) return '';
  if (minutes <= 0) return 'now';
  if (minutes < 60) return `in ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `in ${h}h ${m}m` : `in ${h}h`;
}

/** 'now' (time to go), 'soon' (within 5 min) or 'later'. */
export function leaveByUrgency(minutes) {
  if (minutes == null) return 'later';
  if (minutes <= 0) return 'now';
  return minutes <= 5 ? 'soon' : 'later';
}

export function leaveByTooltip(info) {
  const parts = [];
  if (info.travelMinutes != null) parts.push(`${info.travelMinutes} min ${info.source === 'live' ? 'live travel time' : 'travel time'}`);
  if (info.bufferMinutes != null) parts.push(`${info.bufferMinutes} min buffer`);
  let text = parts.join(' + ');
  if (info.departureTime) {
    text += `${text ? ' before the ' : 'Before the '}${info.departureTime} departure`;
    if (!info.confirmed) text += ' (no new time given, using the scheduled time)';
  }
  return text;
}
