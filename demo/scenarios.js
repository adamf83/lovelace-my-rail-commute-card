/**
 * Mock Home Assistant data for the demo page. Each scenario returns
 * { config, states, note } for one card. "Now" in the demo is frozen at
 * DEMO_NOW so the output is identical on every load.
 */
export const DEMO_NOW = new Date(2026, 11, 20, 22, 35, 0);

const BASE = 'morning_commute';
const SUMMARY = `sensor.${BASE}_summary`;

const hhmm = (offsetMin, from = DEMO_NOW) => {
  const d = new Date(from.getTime() + offsetMin * 60000);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

const CALLING = ['Kenley', 'Purley', 'Purley Oaks', 'South Croydon', 'East Croydon', 'Norwood Junction'];

export function train(o = {}) {
  const dep = o.dep || hhmm(25);
  return {
    train_number: o.n || 1,
    scheduled_departure: dep,
    expected_departure: o.exp || dep,
    platform: o.platform === undefined ? '1' : o.platform,
    operator: 'Southern',
    operator_code: 'SN',
    service_id: o.id || `svc-${dep}`,
    status: o.status || 'on_time',
    delay_minutes: o.delay || 0,
    is_cancelled: !!o.cancelled,
    calling_points: o.calling || CALLING,
    scheduled_arrival: o.arr || hhmm(68),
    estimated_arrival: o.estArr || o.arr || hhmm(68),
    destination: o.destination || 'London Bridge',
    service_type: 'train',
    catchable: o.catchable,
    ...(o.delayReason ? { delay_reason: o.delayReason } : {}),
    ...(o.cancelReason ? { cancellation_reason: o.cancelReason } : {}),
  };
}

function history() {
  const under = { 9: 94.1, 14: 93.2, 20: 88.8 };
  const mid = [5, 6, 8, 11, 18, 22, 28];
  const none = [25, 26];
  const days = [];
  for (let d = 1; d <= 30; d++) {
    const date = `2026-12-${String(d).padStart(2, '0')}`;
    let pct = 99.6;
    if (under[d]) pct = under[d];
    else if (mid.includes(d)) pct = 97.2;
    if (none.includes(d)) days.push({ date, on_time_pct: null, avg_delay_minutes: null, total_observations: 0 });
    else days.push({ date, on_time_pct: pct, avg_delay_minutes: pct < 99 ? 4 : 0, total_observations: 24 });
  }
  return { days };
}

function summaryState(trains, extra = {}, now = DEMO_NOW) {
  return {
    entity_id: SUMMARY,
    state: trains.length ? `${trains.length} trains` : 'No trains',
    attributes: {
      origin: 'WHY', origin_name: 'Whyteleafe', destination: 'LBG', destination_name: 'London Bridge',
      all_trains: trains,
      last_updated: now.toISOString(),
      next_update: new Date(now.getTime() + 120000).toISOString(),
      on_time_pct_today: 100, on_time_pct_7day: 99.4, on_time_pct_30day: 98.4,
      avg_delay_7day: 3,
      best_day: { date: '2026-12-01', on_time_pct: 100 },
      worst_day: { date: '2026-12-20', on_time_pct: 88.8 },
      ...extra,
    },
    last_updated: now.toISOString(),
  };
}

function withBasics(trains, { status = 'Normal', summaryExtra, hist = true, extraStates = {}, config = {} } = {}) {
  const states = {
    [SUMMARY]: summaryState(trains, summaryExtra),
    [`sensor.${BASE}_status`]: { entity_id: `sensor.${BASE}_status`, state: status, attributes: {} },
    ...extraStates,
  };
  if (hist) {
    states[`sensor.${BASE}_historical_reliability`] = {
      entity_id: `sensor.${BASE}_historical_reliability`, state: '99.4',
      attributes: { on_time_pct_today: 100, on_time_pct_7day: 99.4, on_time_pct_30day: 98.4, daily_breakdown: history().days },
    };
    states[`sensor.${BASE}_historical_delays`] = {
      entity_id: `sensor.${BASE}_historical_delays`, state: '3',
      attributes: { avg_delay_7day: 3, best_day: { date: '2026-12-01', on_time_pct: 100 }, worst_day: { date: '2026-12-20', on_time_pct: 88.8 } },
    };
  }
  return { config: { type: 'custom:my-rail-commute-card', entity: SUMMARY, show_history_panel: hist, ...config }, states };
}

const next = () => train({ n: 1, dep: hhmm(25) });
const second = () => train({ n: 2, dep: hhmm(61), arr: hhmm(105) });

const leaveByStates = (minsUntilLeave = 15) => ({
  [`sensor.${BASE}_next_leave_by`]: {
    entity_id: `sensor.${BASE}_next_leave_by`,
    state: new Date(DEMO_NOW.getTime() + minsUntilLeave * 60000).toISOString(),
    attributes: { departure_time: hhmm(25), departure_confirmed: true, travel_minutes: 8, travel_time_source: 'live', buffer_minutes: 2, delay_minutes: 0 },
  },
  [`sensor.${BASE}_train_1_leave_by`]: {
    entity_id: `sensor.${BASE}_train_1_leave_by`,
    state: new Date(DEMO_NOW.getTime() + minsUntilLeave * 60000).toISOString(),
    attributes: { departure_time: hhmm(25), departure_confirmed: true, travel_minutes: 8, travel_time_source: 'live', buffer_minutes: 2 },
  },
});

const claim = (key, o = {}) => ({
  key, date: '2026-12-18', scheduled_departure: '08:15', origin: 'Whyteleafe', destination: 'London Bridge',
  operator: 'Southern', service_id: `d-${key}`, delay_minutes: 34, tier: 30, confirmation: 'confirmed',
  claim_deadline: '2027-01-18', claim_url: 'https://example.com/claim', ...o,
});

export const SCENARIOS = {
  'on-time': { note: 'On time, two trains, history', build: () => withBasics([next(), second()]) },
  'minor-delay': { note: 'Delayed 4 min with a reason', build: () => withBasics([
    train({ n: 1, dep: hhmm(25), exp: hhmm(29), delay: 4, status: 'delayed', delayReason: 'Late running of an earlier service', arr: hhmm(68), estArr: hhmm(72) }), second()]) },
  'major-delay': { note: 'Delayed 22 min, major disruption banner', build: () => withBasics([
    train({ n: 1, dep: hhmm(25), exp: hhmm(47), delay: 22, status: 'delayed', delayReason: 'Signalling problem at East Croydon', estArr: hhmm(90) }), second()],
    { status: 'Major Delays' }) },
  cancelled: { note: 'Cancelled with reason; next train is fine', build: () => withBasics([
    train({ n: 1, dep: hhmm(25), cancelled: true, status: 'cancelled', cancelReason: 'A train crew shortage' }), second()],
    { status: 'Severe Disruption' }) },
  'platform-changed': { note: 'Platform changed from 1 to 3', build: () => withBasics([next(), second()], {
    extraStates: { [`sensor.${BASE}_train_1`]: { entity_id: `sensor.${BASE}_train_1`, state: hhmm(25), attributes: { platform_changed: true, previous_platform: '1', platform: '3' } } } }),
    patch: (s) => { s.states[SUMMARY].attributes.all_trains[0].platform = '3'; } },
  'no-platform': { note: 'Platform not yet announced', build: () => withBasics([train({ n: 1, platform: '' }), train({ n: 2, dep: hhmm(61), platform: null, arr: hhmm(105) })]) },
  'no-trains': { note: 'Empty board', build: () => withBasics([], { hist: false }) },
  unavailable: { note: 'Sensor unavailable', build: () => { const s = withBasics([next()]); s.states[SUMMARY].state = 'unavailable'; s.states[SUMMARY].attributes = { unavailable: true }; return s; } },
  'entity-missing': { note: 'Entity not found', build: () => ({ config: { type: 'custom:my-rail-commute-card', entity: 'sensor.does_not_exist' }, states: {} }) },
  'after-midnight': { note: 'Train at 00:10 seen at 23:50', now: new Date(2026, 11, 20, 23, 50, 0), build: () => withBasics([
    train({ n: 1, dep: '00:10', arr: '00:53', id: 'late-1' }), train({ n: 2, dep: '00:40', arr: '01:23', id: 'late-2' })]) },
  'long-gap': { note: 'Following train is 36 min later', build: () => withBasics([train({ n: 1, dep: hhmm(25) }), train({ n: 2, dep: hhmm(61), arr: hhmm(105) })]) },
  'leave-by': { note: 'Leave By enabled, 15 min to leave', build: () => withBasics([next(), second()], { extraStates: leaveByStates(15), config: { show_leave_by: true } }) },
  'leave-by-urgent': { note: 'Leave By in 3 minutes', build: () => withBasics([next(), second()], { extraStates: leaveByStates(3), config: { show_leave_by: true } }) },
  'delay-repay': { note: 'Two journeys to claim', build: () => withBasics([next(), second()], {
    config: { show_delay_repay: true },
    extraStates: {
      [`sensor.${BASE}_delay_repay_claims`]: { entity_id: `sensor.${BASE}_delay_repay_claims`, state: '2', attributes: {
        entry_id: 'abc123', claims: [claim('k1'), claim('k2', { date: '2026-12-19', delay_minutes: 62, tier: 60 })], claims_truncated: false,
        pending_claims: [], pending_count: 0, oldest_claim_deadline: '2027-01-18' } },
      [`binary_sensor.${BASE}_delay_repay_eligible`]: { entity_id: `binary_sensor.${BASE}_delay_repay_eligible`, state: 'on', attributes: {} },
    } }) },
  'multi-leg': { note: 'Change at Reading, connection tight', build: () => {
    const s = withBasics([next()], { status: 'Minor Delays' });
    Object.assign(s.states[SUMMARY].attributes, {
      is_multi_leg: true, journey_feasible: true,
      legs: [
        { origin_name: 'Whyteleafe', destination_name: 'Reading', overall_status: 'Normal', services: [train({ n: 1, dep: hhmm(25), destination: 'Reading' })] },
        { origin_name: 'Reading', destination_name: 'Oxford', overall_status: 'Minor Delays', services: [train({ n: 1, dep: hhmm(80), exp: hhmm(84), delay: 4, status: 'delayed', destination: 'Oxford' })] },
      ],
      connections: [{ station_name: 'Reading', status: 'Tight Connection', arrival_time: hhmm(60), connecting_departure: hhmm(80), buffer_minutes: 4, connecting_summary: 'the Oxford service' }],
    });
    return s; } },
  'multi-leg-missed': { note: 'Missed connection, journey not achievable', build: () => {
    const s = withBasics([next()], { status: 'Severe Disruption' });
    Object.assign(s.states[SUMMARY].attributes, {
      is_multi_leg: true, journey_feasible: false,
      legs: [
        { origin_name: 'Whyteleafe', destination_name: 'Reading', overall_status: 'Major Delays', services: [train({ n: 1, dep: hhmm(25), exp: hhmm(45), delay: 20, status: 'delayed', destination: 'Reading' })] },
        { origin_name: 'Reading', destination_name: 'Oxford', overall_status: 'Normal', services: [train({ n: 1, dep: hhmm(80), destination: 'Oxford' })] },
      ],
      connections: [{ station_name: 'Reading', status: 'Missed Connection', arrival_time: hhmm(85), connecting_departure: hhmm(80), buffer_minutes: -5, connecting_summary: 'No tracked service connects' }],
    });
    return s; } },
  'multi-destination': { note: 'All-departures mode, grouped by destination', build: () => {
    const s = withBasics([
      train({ n: 1, dep: hhmm(25), destination: 'London Bridge' }),
      train({ n: 2, dep: hhmm(33), destination: 'Victoria', exp: hhmm(36), delay: 3, status: 'delayed' }),
      train({ n: 3, dep: hhmm(55), destination: 'London Bridge' })]);
    Object.assign(s.states[SUMMARY].attributes, { multi_destination: true, services_by_destination: {} });
    return s; } },
  'history-empty': { note: 'History sensors with no data yet', build: () => {
    const s = withBasics([next(), second()], { config: { show_history_panel: true } });
    s.states[`sensor.${BASE}_historical_reliability`].attributes = { daily_breakdown: history().days.map((d) => ({ ...d, on_time_pct: null, total_observations: 0 })) };
    s.states[SUMMARY].attributes.on_time_pct_30day = null;
    return s; } },
  'return-journey': { note: 'Swap button visible (return entity exists)', build: () => {
    const s = withBasics([next(), second()]);
    s.states['sensor.evening_commute_summary'] = { entity_id: 'sensor.evening_commute_summary', state: '1 train', attributes: {
      origin: 'LBG', origin_name: 'London Bridge', destination: 'WHY', destination_name: 'Whyteleafe',
      all_trains: [train({ n: 1, dep: hhmm(12), destination: 'Whyteleafe', platform: '4' })] } };
    return s; } },
  favourites: { note: 'Favourites card', card: 'favourites', build: () => {
    const s = withBasics([next()]);
    s.config = { type: 'custom:my-rail-commute-favourites-card', entity: SUMMARY };
    s.states[SUMMARY].attributes.favourite_trains = [
      { scheduled_departure: '07:42', state: 'departed', delay_minutes: 2, platform: '2', operator: 'Southern' },
      { scheduled_departure: '08:15', state: 'cancelled', is_cancelled: true, operator: 'Southern', cancellation_reason: 'A train crew shortage' },
      { scheduled_departure: '23:00', expected_departure: '23:00', state: 'upcoming', delay_minutes: 0, platform: '1', operator: 'Southern', calling_points: CALLING },
      { scheduled_departure: '23:36', state: 'scheduled' },
      { scheduled_departure: '23:55', state: 'not_running' },
    ];
    return s; } },
  'favourites-hero': { note: 'Favourites card, hero layout', card: 'favourites', build: () => {
    const s = withBasics([next()]);
    s.config = { type: 'custom:my-rail-commute-favourites-card', entity: SUMMARY, view: 'hero' };
    s.states[SUMMARY].attributes.favourite_trains = [
      { scheduled_departure: '07:42', state: 'departed', delay_minutes: 2, platform: '2', operator: 'Southern' },
      { scheduled_departure: '08:15', state: 'cancelled', is_cancelled: true, operator: 'Southern', cancellation_reason: 'A train crew shortage' },
      { scheduled_departure: '23:00', expected_departure: '23:00', state: 'upcoming', delay_minutes: 0, platform: '1', operator: 'Southern', calling_points: CALLING },
      { scheduled_departure: '23:36', state: 'scheduled' },
      { scheduled_departure: '23:55', state: 'not_running' },
    ];
    return s; } },
};

export function buildScenario(name) {
  const def = SCENARIOS[name];
  if (!def) throw new Error(`Unknown scenario: ${name}`);
  const s = def.build();
  if (def.patch) def.patch(s);
  const now = def.now || DEMO_NOW;
  for (const st of Object.values(s.states)) {
    if (st.attributes && st.attributes.next_update) {
      st.attributes.last_updated = now.toISOString();
      st.attributes.next_update = new Date(now.getTime() + 120000).toISOString();
      st.last_updated = now.toISOString();
    }
  }
  return { ...s, now: def.now || DEMO_NOW, note: def.note };
}

/** A hass-shaped object for the scenario. Service calls are logged. */
export function makeHass(scenario, log = () => {}, dark = true) {
  return {
    states: scenario.states,
    entities: { [`sensor.${BASE}_delay_repay_claims`]: { config_entry_id: 'abc123' } },
    config: { time_zone: 'Europe/London' },
    locale: { language: 'en-GB' },
    themes: { darkMode: dark },
    callService: async (domain, service, data) => { log('callService', domain, service, data); },
    callWS: async (msg) => { log('callWS', msg); return { response: { claims: [] } }; },
  };
}
