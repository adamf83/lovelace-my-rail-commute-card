/**
 * CommuteStore: turns `hass` + card config into one view-model.
 *
 * Components never read `hass`. The card calls `store.shouldUpdate()` on every
 * hass push and only re-derives (and re-renders) when an entity this card
 * depends on actually changed, so an unrelated state change anywhere in Home
 * Assistant costs one Set lookup per tracked entity and nothing else.
 */
import { baseName, sensorId, relevantEntityIds, entitiesChanged } from './core/entities.js';
import {
  normalizeTrains, trainsFromIndividualSensors, PlatformTracker, annotatePlatformChanges,
} from './core/trains.js';
import { filterTrains, sortTrains, disruptionSeverity, shouldShowTrains } from './core/status.js';
import { parseLeaveBy } from './core/leaveby.js';
import { leaveByTrainEntityId } from './core/entities.js';
import { discoverDelayRepay } from './core/delayrepay.js';
import { clock } from './core/clock.js';
import { isoDate } from './core/time.js';

const summaryAttrs = (e) => e.attributes || {};
const originOf = (a) => a.origin_name || a.origin || a.from_station || '';
const destOf = (a) => a.destination_name || a.destination || a.to_station || '';

export class CommuteStore {
  constructor() {
    this._platform = new PlatformTracker();
    this._ids = new Set();
    this._returnKey = null;
    this._returnId = null;
    this._warned = new Set();
    this._dark = undefined;
  }

  /** Cheap gate: has anything this card shows changed between two hass objects? */
  shouldUpdate(oldHass, newHass) {
    if (!oldHass) return true;
    const dark = !!(newHass.themes && newHass.themes.darkMode);
    if (dark !== !!(oldHass.themes && oldHass.themes.darkMode)) return true;
    if ((newHass.config && newHass.config.time_zone) !== (oldHass.config && oldHass.config.time_zone)) return true;
    return entitiesChanged(this._ids, oldHass, newHass);
  }

  returnEntityId() { return this._returnId; }

  /**
   * @param {Object} hass
   * @param {Object} config - normalised card config
   * @param {{showReturn?:boolean}} opts
   */
  derive(hass, config, opts = {}) {
    const now = clock.now();
    const model = {
      phase: 'ready', now,
      entityId: config.entity, activeEntityId: config.entity, base: '',
      origin: '', destination: '', multiDestination: false, servicesByDestination: null,
      trains: [], hasTrainsBeforeFilter: false,
      isMultiLeg: false, legs: [], connections: [], journeyFeasible: true,
      disruption: null, stats: null, history: null,
      dr: discoverDelayRepay({}, config.entity || 'sensor.x_summary'),
      leaveBy: { next: null, byTrainId: {} },
      returnEntityId: null, showingReturn: false, lastUpdated: '', sensorState: '',
    };

    if (!config.entity) { model.phase = 'noentity'; this._ids = new Set(); return model; }

    const summary = hass.states[config.entity];
    if (!summary) {
      model.phase = 'missing';
      this._ids = relevantEntityIds(config.entity, config);
      return model;
    }

    const sAttrs = summaryAttrs(summary);
    const outboundOrigin = originOf(sAttrs);
    const outboundDest = destOf(sAttrs);

    // Return-journey entity (cached per origin/destination pair)
    const key = `${outboundOrigin}|${outboundDest}`;
    if (key !== this._returnKey || (this._returnId && !hass.states[this._returnId])) {
      this._returnKey = key;
      this._returnId = this._findReturnEntity(hass, config.entity, outboundOrigin, outboundDest, sAttrs.multi_destination === true);
    }
    model.returnEntityId = this._returnId;

    const showReturn = !!(opts.showReturn && this._returnId);
    const activeId = showReturn ? this._returnId : config.entity;
    const active = hass.states[activeId];
    model.showingReturn = showReturn;
    model.activeEntityId = activeId;
    model.base = baseName(activeId);
    model.sensorState = active ? active.state : '';

    // Entities the card depends on, for the re-render gate
    const trainIds = [];

    if (!active) {
      model.phase = 'missing';
      this._ids = relevantEntityIds(config.entity, config, { returnId: this._returnId });
      return model;
    }
    const aAttrs = summaryAttrs(active);
    model.lastUpdated = aAttrs.last_updated || active.last_updated || active.last_changed || '';

    if (active.state === 'unavailable' || active.state === 'unknown') {
      model.phase = 'unavailable';
      this._ids = relevantEntityIds(config.entity, config, { returnId: this._returnId });
      return model;
    }

    // ----- trains -----
    const base = model.base;
    let trains = Array.isArray(aAttrs.all_trains) && aAttrs.all_trains.length
      ? normalizeTrains(aAttrs.all_trains, base)
      : trainsFromIndividualSensors(hass.states, activeId);

    model.multiDestination = aAttrs.multi_destination === true;
    model.servicesByDestination = aAttrs.services_by_destination || null;
    model.isMultiLeg = aAttrs.is_multi_leg === true;
    model.journeyFeasible = aAttrs.journey_feasible !== false;
    model.connections = model.isMultiLeg ? (aAttrs.connections || []) : [];

    const rawLegs = model.isMultiLeg
      ? (aAttrs.legs || []).map((leg, i) => ({ ...leg, services: normalizeTrains(leg.services || [], base, i + 1) }))
      : [];

    model.origin = showReturn ? outboundDest : outboundOrigin;
    model.destination = model.multiDestination ? '' : (showReturn ? outboundOrigin : outboundDest);

    // platform changes (per-train sensors know; all_trains doesn't yet)
    trains = annotatePlatformChanges(sortTrains(trains, now), this._platform, hass.states);
    this._platform.prune(trains);
    model.hasTrainsBeforeFilter = trains.length > 0;
    trains.forEach((t) => t.train_id && trainIds.push(t.train_id));
    rawLegs.forEach((l) => l.services.forEach((t) => t.train_id && trainIds.push(t.train_id)));

    // ----- disruption (status sensor is the single source of truth) -----
    let statusId = null;
    if (showReturn) {
      const auto = sensorId(baseName(activeId), 'status');
      if (hass.states[auto]) statusId = auto;
    } else {
      statusId = config.status_entity || sensorId(baseName(config.entity), 'status');
      if (!hass.states[statusId]) statusId = null;
    }
    if (statusId) {
      const st = hass.states[statusId];
      const severity = disruptionSeverity(st.state);
      if (severity) {
        const a = st.attributes || {};
        model.disruption = { severity, entityId: statusId, message: a.message || a.reason || a.disruption_message || '' };
      }
    }

    // ----- statistics (history) -----
    const relId = sensorId(base, 'historical_reliability');
    const delId = sensorId(base, 'historical_delays');
    const rel = hass.states[relId];
    const del = hass.states[delId];
    const relA = rel ? rel.attributes : null;
    const delA = del ? del.attributes : null;
    const pick = (k) => (relA && relA[k] != null ? relA[k] : (aAttrs[k] != null ? aAttrs[k] : null));
    const stats = {
      today: pick('on_time_pct_today'),
      d7: pick('on_time_pct_7day'),
      d30: pick('on_time_pct_30day'),
      avgDelay7: delA && delA.avg_delay_7day != null ? delA.avg_delay_7day : (aAttrs.avg_delay_7day ?? null),
      best: (delA && delA.best_day) || aAttrs.best_day || null,
      worst: (delA && delA.worst_day) || aAttrs.worst_day || null,
    };
    model.stats = [stats.today, stats.d7, stats.d30].some((v) => v != null) ? stats : null;
    model.history = relA && Array.isArray(relA.daily_breakdown) ? relA.daily_breakdown : null;
    if (config.show_history_panel && !rel && !del && !this._warned.has('hist')) {
      this._warned.add('hist');
      console.warn('my-rail-commute-card: show_history_panel is enabled but no history sensors were found.',
        `Expected: ${relId} / ${delId}`);
    }

    // ----- Delay Repay -----
    if (config.show_delay_repay) {
      model.dr = discoverDelayRepay(hass.states, activeId, isoDate(now));
      if (!model.dr.available && !this._warned.has('dr')) {
        this._warned.add('dr');
        console.warn('my-rail-commute-card: show_delay_repay is enabled but no Delay Repay sensors were found.',
          `Expected: ${sensorId(base, 'delay_repay_claims')} / binary_sensor.${base}_delay_repay_eligible`,
          '(enable "Track Delay Repay claims" in the integration options)');
      }
    }

    // ----- Leave By -----
    if (config.show_leave_by) {
      const nextId = sensorId(base, 'next_leave_by');
      if (!hass.states[nextId] && !this._warned.has('lb')) {
        this._warned.add('lb');
        console.warn('my-rail-commute-card: show_leave_by is enabled but no Leave By sensors were found.',
          `Expected: ${nextId}`, '(enable "Leave by" in the integration options)');
      }
      const byTrainId = {};
      const lbTrains = model.isMultiLeg ? ((rawLegs[0] && rawLegs[0].services) || []) : trains;
      for (const t of lbTrains) {
        const id = leaveByTrainEntityId(t.train_id);
        const info = id ? parseLeaveBy(hass.states[id]) : null;
        if (info) byTrainId[t.train_id] = info;
      }
      model.leaveBy = { next: parseLeaveBy(hass.states[nextId]), byTrainId };
    }

    // ----- filtering (after everything that needs the full board) -----
    model.trains = filterTrains(trains, config);
    model.legs = rawLegs.map((l) => ({ ...l, services: filterTrains(sortTrains(l.services, now), config) }));

    if (!shouldShowTrains(!!model.disruption, config.only_show_disrupted)) {
      model.phase = 'no-disruption';
    }

    this._ids = relevantEntityIds(config.entity, config, { trainIds, returnId: this._returnId });
    if (statusId) this._ids.add(statusId);
    return model;
  }

  _findReturnEntity(hass, ownId, origin, destination, multiDestination) {
    if (!origin || !destination || multiDestination) return null;
    const o = origin.toLowerCase().trim();
    const d = destination.toLowerCase().trim();
    for (const [id, st] of Object.entries(hass.states)) {
      if (id === ownId || !st.attributes) continue;
      const a = st.attributes;
      if (!a.all_trains && !a.origin_name && !a.origin && !a.from_station) continue;
      const eo = originOf(a).toLowerCase().trim();
      const ed = destOf(a).toLowerCase().trim();
      if (eo && ed && eo === d && ed === o) return id;
    }
    return null;
  }
}
