import { LitElement, html } from 'lit';
import { styles } from './styles.js';
import {
  formatTime,
  getRelativeTime,
  getStatusClass,
  getStatusIcon,
  getStatusText,
  getBoardStatus,
  formatCallingPoints,
  formatPlatform,
  formatDuration,
  abbreviateStation,
  filterTrains,
  sortTrains,
  getTrainIcon,
  shouldShowTrains,
  calculateJourneyDuration,
  getReliabilityClass,
  groupTrainsByDestination,
  getGroupStatus,
  normalizeTrains,
  getConnectionStatusIcon,
  getConnectionStatusClass,
  getSeverityDotClass,
  getAdditionalTrainAttributes,
  getDisruptionReason
} from './utils.js';
import { TrainDetailsMixin } from './train-details.js';
import {
  leaveByBase,
  leaveByTrainEntityId,
  parseLeaveBy,
  formatLeaveByTime,
  leaveByMinutesUntil,
  formatLeaveByCountdown,
  leaveByTooltip,
  renderLeaveByChip,
} from './leave-by.js';
import './editor.js'; // Import editor to bundle it
import './favourites-card.js'; // Registers the separate favourites card

console.info(
  '%c MY-RAIL-COMMUTE-CARD \n%c Version 1.0.14 ',
  'color: cyan; font-weight: bold; background: black',
  'color: white; font-weight: bold; background: dimgray',
);

class MyRailCommuteCard extends TrainDetailsMixin(LitElement) {
  static get properties() {
    return {
      hass: { type: Object },
      config: { type: Object },
      _trains: { type: Array },
      _origin: { type: String },
      _destination: { type: String },
      _lastUpdated: { type: String },
      _hasDisruption: { type: Boolean },
      _disruptionSeverity: { type: String },
      _disruptionMessage: { type: String },
      _resolvedStatusEntityId: { type: String },
      _loading: { type: Boolean },
      _entityNotFound: { type: Boolean },
      _returnEntityId: { type: String },
      _showReturn: { type: Boolean },
      _historyPanelOpen: { type: Boolean },
      _histRelAttrs: { type: Object },
      _histDelAttrs: { type: Object },
      _delayRepayPanelOpen: { type: Boolean },
      _drAttrs: { type: Object },
      _drCount: { type: Number },
      _drBusy: { type: Object },
      _drAllBusy: { type: String },
      _drExpanded: { type: Object },
      _drDetails: { type: Object },
      _drError: { type: String },
      _isMultiDestination: { type: Boolean },
      _servicesByDestination: { type: Object },
      _isMultiLeg: { type: Boolean },
      _legs: { type: Array },
      _connections: { type: Array },
      _journeyFeasible: { type: Boolean },
      _trainDetailsTrain: { type: Object },
      _lb: { type: Object },
    };
  }

  static get styles() {
    return styles;
  }

  constructor() {
    super();
    this._trains = [];
    this._origin = '';
    this._destination = '';
    this._lastUpdated = '';
    this._hasDisruption = false;
    this._disruptionSeverity = '';
    this._disruptionMessage = '';
    this._resolvedStatusEntityId = '';
    this._loading = true;
    this._entityNotFound = false;
    this._toastTimer = null;
    this._toastElement = null;
    this._returnEntityId = null;
    this._showReturn = false;
    this._returnEntityCacheKey = null;
    this._historyPanelOpen = false;
    this._histRelAttrs = null;
    this._histDelAttrs = null;
    this._delayRepayPanelOpen = false;
    this._drAttrs = null;       // attributes of sensor.{base}_delay_repay_claims
    this._drCount = 0;          // that sensor's state (unclaimed journeys)
    this._drServiceIds = new Set(); // today's claimable service IDs (for the row chip)
    this._drDepartures = new Set(); // today's claimable scheduled departures (chip fallback)
    this._drPending = [];       // live journeys that become claimable once they finish
    this._drBusy = new Set();   // claim keys with a service call in flight
    this._drAllBusy = null;     // 'mark_delay_repay_claimed' | 'dismiss_delay_repay' | null
    this._drExpanded = new Set(); // claim keys whose service details are showing
    this._drDetails = {};       // claim key -> { status: 'loading'|'ready'|'error', claim, error }
    this._drError = '';
    this._drWarned = false;
    this._drAvailable = false;
    this._isMultiDestination = false;
    this._servicesByDestination = null;
    this._isMultiLeg = false;
    this._legs = [];
    this._connections = [];
    this._journeyFeasible = true;
    this._trainDetailsTrain = null;
    this._lb = { next: null, byTrainId: {} }; // Leave By sensor readings
    this._lbWarned = false;
    this._lbTimer = null;
  }

  setConfig(config) {
    if (!config) {
      throw new Error('Invalid configuration');
    }

    this.config = {
      view: 'full',
      theme: 'auto',
      show_header: true,
      show_route: true,
      show_last_updated: false,
      show_platform: true,
      show_operator: true,
      show_calling_points: false,
      show_delay_reason: true,
      show_journey_time: false,
      show_service_type: false,
      max_calling_points: 3,
      hide_on_time_trains: false,
      only_show_disrupted: false,
      min_delay_to_show: 0,
      auto_refresh: true,
      refresh_interval: 60,
      card_style: 'departure-board',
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
      ...config
    };

    // Set custom color CSS variables if provided
    if (config.colors) {
      if (config.colors.on_time) {
        this.style.setProperty('--custom-on-time-color', config.colors.on_time);
      }
      if (config.colors.minor_delay) {
        this.style.setProperty('--custom-minor-delay-color', config.colors.minor_delay);
      }
      if (config.colors.major_delay) {
        this.style.setProperty('--custom-major-delay-color', config.colors.major_delay);
      }
      if (config.colors.cancelled) {
        this.style.setProperty('--custom-cancelled-color', config.colors.cancelled);
      }
    }

    // Set theme attribute
    if (config.theme && config.theme !== 'auto') {
      this.setAttribute('theme', config.theme);
    }

    // Set font size attribute
    if (config.font_size) {
      this.setAttribute('font-size', config.font_size);
    }

    // Set no animations attribute
    if (config.show_animations === false) {
      this.setAttribute('no-animations', '');
    }
  }

  set hass(hass) {
    this._hass = hass;

    // Guard: hass can be set before setConfig in some HA lifecycle paths
    if (!this.config) return;

    // If no entity configured yet (during initial setup), show loading
    if (!this.config.entity) {
      this._loading = false;
      this._trains = [];
      return;
    }

    // Get the summary sensor
    const summaryEntity = hass.states[this.config.entity];

    if (!summaryEntity) {
      console.error('my-rail-commute-card: entity not found:', this.config.entity);
      this._entityNotFound = true;
      this._loading = false;
      this._trains = [];
      return;
    }
    this._entityNotFound = false;

    // Extract outbound origin/destination for return entity detection
    const outboundOrigin = summaryEntity.attributes.origin_name ||
                           summaryEntity.attributes.origin ||
                           summaryEntity.attributes.from_station || '';
    const outboundDest = summaryEntity.attributes.destination_name ||
                         summaryEntity.attributes.destination ||
                         summaryEntity.attributes.to_station || '';

    // Detect return entity — cache result so we don't scan all states on every update
    const cacheKey = `${outboundOrigin}|${outboundDest}`;
    if (cacheKey !== this._returnEntityCacheKey) {
      this._returnEntityCacheKey = cacheKey;
      this._returnEntityId = this._findReturnEntity(hass, outboundOrigin, outboundDest);
    } else if (this._returnEntityId && !hass.states[this._returnEntityId]) {
      // Cached entity no longer exists — clear cache and re-scan
      this._returnEntityCacheKey = null;
      this._returnEntityId = this._findReturnEntity(hass, outboundOrigin, outboundDest);
    }

    // If _showReturn is toggled but the return entity no longer exists, reset
    if (this._showReturn && !this._returnEntityId) {
      this._showReturn = false;
    }

    // Determine which entity to load train data from
    const activeEntityId = this._showReturn && this._returnEntityId
      ? this._returnEntityId
      : this.config.entity;
    const activeEntity = hass.states[activeEntityId];

    if (!activeEntity) {
      this._loading = false;
      this._trains = [];
      return;
    }

    // Extract train data - try multiple sources
    const baseName = activeEntityId.replace('sensor.', '').replace('_summary', '').replace('_commute_summary', '');
    if (activeEntity.attributes.all_trains && activeEntity.attributes.all_trains.length > 0) {
      // Method 1: Direct all_trains attribute from integration
      this._trains = normalizeTrains(activeEntity.attributes.all_trains, baseName);
    } else {
      // Method 2: Auto-discover individual train sensors
      this._trains = this._getTrainsFromIndividualSensors(hass, activeEntityId);
    }

    // Detect multi-destination mode from sensor attributes
    this._isMultiDestination = activeEntity.attributes.multi_destination === true;
    this._servicesByDestination = activeEntity.attributes.services_by_destination || null;

    // Detect multi-leg (connecting) journeys — mutually exclusive with multi-destination
    this._isMultiLeg = activeEntity.attributes.is_multi_leg === true;
    this._legs = this._isMultiLeg
      ? (activeEntity.attributes.legs || []).map((leg, i) => ({
          ...leg,
          services: normalizeTrains(leg.services || [], baseName, i + 1)
        }))
      : [];
    this._connections = this._isMultiLeg ? (activeEntity.attributes.connections || []) : [];
    this._journeyFeasible = activeEntity.attributes.journey_feasible !== false;

    // Set route display — swap origin/destination when showing return journey
    this._origin = this._showReturn ? outboundDest : outboundOrigin;
    this._destination = this._isMultiDestination ? null : (this._showReturn ? outboundOrigin : outboundDest);
    this._lastUpdated = activeEntity.attributes.last_updated ||
                        activeEntity.last_updated ||
                        activeEntity.last_changed || '';

    // Sort trains
    if (this._trains && this._trains.length > 0) {
      this._trains = sortTrains(this._trains);
    }

    // Detect disruption from the status sensor (single source of truth).
    // The sensor state is one of: Normal, Minor Delays, Major Delays, Severe Disruption, Critical
    this._hasDisruption = false;
    this._disruptionSeverity = '';
    this._disruptionMessage = '';
    this._resolvedStatusEntityId = '';

    // Use explicitly configured status_entity, or auto-discover by naming convention.
    // When showing the return journey, resolve the status entity from the return route's
    // entity so that the outbound disruption banner doesn't bleed through.
    let statusEntityId;
    if (this._showReturn && this._returnEntityId) {
      // Return journey: auto-discover return route's status entity
      const baseName = this._returnEntityId
        .replace('sensor.', '')
        .replace('_summary', '')
        .replace('_commute_summary', '');
      const autoId = `sensor.${baseName}_status`;
      if (hass.states[autoId]) {
        statusEntityId = autoId;
      }
      // If no return status entity found, statusEntityId remains undefined → no banner
    } else {
      // Outbound journey: use explicit config or auto-discover.
      // Strip suffixes in the same order as train discovery: remove _summary first
      // (only the suffix), then _commute_summary won't match. This preserves the
      // _commute_ prefix so sensor.morning_commute_summary → sensor.morning_commute_status.
      statusEntityId = this.config.status_entity;
      if (!statusEntityId) {
        const baseName = this.config.entity
          .replace('sensor.', '')
          .replace('_summary', '')
          .replace('_commute_summary', '');
        const autoId = `sensor.${baseName}_status`;
        if (hass.states[autoId]) {
          statusEntityId = autoId;
        }
      }
    }

    if (statusEntityId) {
      this._resolvedStatusEntityId = statusEntityId;
      const statusEntity = hass.states[statusEntityId];
      if (statusEntity) {
        const state = (statusEntity.state || '').toLowerCase().trim();
        if (state !== 'normal' && state !== 'unknown' && state !== 'unavailable' && state !== '') {
          this._hasDisruption = true;
          if (state.includes('critical')) {
            this._disruptionSeverity = 'critical';
          } else if (state.includes('severe')) {
            this._disruptionSeverity = 'severe';
          } else if (state.includes('major')) {
            this._disruptionSeverity = 'major';
          } else {
            this._disruptionSeverity = 'minor';
          }
          this._disruptionMessage = statusEntity.attributes.message ||
                                    statusEntity.attributes.reason ||
                                    statusEntity.attributes.disruption_message || '';
        }
      }
    }

    // Auto-discover historical sensors when history panel is enabled
    if (this.config.show_history_panel) {
      const histBase = activeEntityId
        .replace('sensor.', '')
        .replace('_summary', '')
        .replace('_commute_summary', '');
      const histRelEntity = hass.states[`sensor.${histBase}_historical_reliability`];
      const histDelEntity = hass.states[`sensor.${histBase}_historical_delays`];
      if (!histRelEntity && !histDelEntity) {
        console.warn(
          'my-rail-commute-card: show_history_panel is enabled but no history sensors were found.',
          `Expected: sensor.${histBase}_historical_reliability / sensor.${histBase}_historical_delays`
        );
      }
      this._histRelAttrs = histRelEntity ? histRelEntity.attributes : null;
      this._histDelAttrs = histDelEntity ? histDelEntity.attributes : null;
    }

    // Auto-discover the Delay Repay sensors when the claim assistant is enabled
    this._discoverDelayRepay(hass, activeEntityId);

    // Auto-discover the Leave By sensors when enabled
    this._discoverLeaveBy(hass, activeEntityId);

    // Filter trains
    if (this._trains && this._trains.length > 0) {
      this._trains = filterTrains(this._trains, this.config);
    }

    // Sort/filter each leg's services the same way as the flat train list
    if (this._isMultiLeg) {
      this._legs = this._legs.map(leg => ({
        ...leg,
        services: filterTrains(sortTrains(leg.services), this.config)
      }));
    }

    // Keep an open train details dialog showing live data as hass updates,
    // rather than a stale snapshot from the moment it was opened. If the
    // train no longer appears in this update (e.g. it's departed and dropped
    // off the board), close the dialog instead of showing stale/empty data.
    if (this._trainDetailsTrain) {
      this._trainDetailsTrain = this._findTrainById(this._trainDetailsTrain.train_id);
    }

    this._loading = false;
    this.requestUpdate();
  }

  _findTrainById(trainId) {
    if (!trainId) return null;
    const inFlat = (this._trains || []).find(t => t.train_id === trainId);
    if (inFlat) return inFlat;
    for (const leg of this._legs || []) {
      const inLeg = (leg.services || []).find(t => t.train_id === trainId);
      if (inLeg) return inLeg;
    }
    return null;
  }

  _findReturnEntity(hass, origin, destination) {
    // No return journey concept for all-departures mode
    if (!origin || !destination || this._isMultiDestination) return null;
    const originLower = origin.toLowerCase().trim();
    const destLower = destination.toLowerCase().trim();

    for (const [entityId, state] of Object.entries(hass.states)) {
      if (entityId === this.config.entity) continue;
      if (!state.attributes) continue;
      const attrs = state.attributes;
      // Only consider entities that look like rail summary sensors
      if (!attrs.all_trains && !attrs.origin_name && !attrs.origin && !attrs.from_station) continue;
      const eOrigin = (attrs.origin_name || attrs.origin || attrs.from_station || '').toLowerCase().trim();
      const eDest = (attrs.destination_name || attrs.destination || attrs.to_station || '').toLowerCase().trim();
      if (!eOrigin || !eDest) continue;
      if (eOrigin === destLower && eDest === originLower) return entityId;
    }
    return null;
  }

  _toggleReturn() {
    this._showReturn = !this._showReturn;
    if (this._hass) this.hass = this._hass;
  }

  _toggleHistoryPanel() {
    this._historyPanelOpen = !this._historyPanelOpen;
  }

  _toggleDelayRepayPanel() {
    this._delayRepayPanelOpen = !this._delayRepayPanelOpen;
    this._drError = '';
  }

  // ==================== LEAVE BY ====================

  _discoverLeaveBy(hass, activeEntityId) {
    if (!this.config.show_leave_by) {
      this._lb = { next: null, byTrainId: {} };
      this._stopLeaveByTimer();
      return;
    }

    const base = leaveByBase(activeEntityId);
    const nextId = `sensor.${base}_next_leave_by`;
    const next = parseLeaveBy(hass.states[nextId]);

    if (!hass.states[nextId] && !this._lbWarned) {
      this._lbWarned = true;
      console.warn(
        'my-rail-commute-card: show_leave_by is enabled but no Leave By sensors were found.',
        `Expected: ${nextId}`,
        '(enable "Leave by" in the integration options)'
      );
    }

    // Leave By sensors exist for the first leg only
    const byTrainId = {};
    const trains = this._isMultiLeg
      ? ((this._legs[0] && this._legs[0].services) || [])
      : (this._trains || []);
    for (const train of trains) {
      const id = leaveByTrainEntityId(train.train_id);
      const info = id ? parseLeaveBy(hass.states[id]) : null;
      if (info) byTrainId[train.train_id] = info;
    }

    this._lb = { next, byTrainId };
    this._startLeaveByTimer();
  }

  // The countdown moves between sensor updates, so redraw every 30 seconds
  _startLeaveByTimer() {
    if (this._lbTimer || !this.isConnected) return;
    this._lbTimer = setInterval(() => this.requestUpdate(), 30000);
  }

  _stopLeaveByTimer() {
    if (this._lbTimer) {
      clearInterval(this._lbTimer);
      this._lbTimer = null;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.config && this.config.show_leave_by) this._startLeaveByTimer();
  }

  _renderLeaveByChipFor(train) {
    if (this.config.show_leave_by !== true) return '';
    return renderLeaveByChip(this._lb.byTrainId[train.train_id], this._hass);
  }

  _renderLeaveByBanner() {
    if (this.config.show_leave_by !== true) return '';
    const info = this._lb.next;
    if (!info) return '';

    const minutes = leaveByMinutesUntil(info.at);
    return html`
      <div class="leave-by-banner ${minutes <= 0 ? 'now' : minutes <= 5 ? 'soon' : ''}" title="${leaveByTooltip(info)}">
        <ha-icon icon="${info.source === 'live' ? 'mdi:car-clock' : 'mdi:walk'}"></ha-icon>
        <span class="leave-by-text">
          Leave by <strong>${info.confirmed ? '' : '~'}${formatLeaveByTime(info.at, this._hass)}</strong>
          <span class="leave-by-countdown">${formatLeaveByCountdown(minutes)}</span>
        </span>
        ${info.departureTime ? html`<span class="leave-by-train">for the ${info.departureTime}</span>` : ''}
      </div>
    `;
  }

  // ==================== DELAY REPAY ====================

  _discoverDelayRepay(hass, activeEntityId) {
    if (!this.config.show_delay_repay) return;

    // Same base-name derivation as the history sensors above
    const drBase = activeEntityId
      .replace('sensor.', '')
      .replace('_summary', '')
      .replace('_commute_summary', '');
    const claimsEntity = hass.states[`sensor.${drBase}_delay_repay_claims`];
    const eligibleEntity = hass.states[`binary_sensor.${drBase}_delay_repay_eligible`];

    if (!claimsEntity && !eligibleEntity && !this._drWarned) {
      this._drWarned = true;
      console.warn(
        'my-rail-commute-card: show_delay_repay is enabled but no Delay Repay sensors were found.',
        `Expected: sensor.${drBase}_delay_repay_claims / binary_sensor.${drBase}_delay_repay_eligible`,
        '(enable "Track Delay Repay claims" in the integration options)'
      );
    }

    this._drAttrs = claimsEntity ? (claimsEntity.attributes || {}) : null;
    this._drClaimsEntityId = claimsEntity ? `sensor.${drBase}_delay_repay_claims` : null;
    const count = claimsEntity ? parseInt(claimsEntity.state, 10) : NaN;
    this._drCount = Number.isFinite(count) ? count : 0;

    // Row chip rule (kept deliberately cheap): tiers are operator-specific and
    // only known per recorded claim, so rather than guess a threshold we flag a
    // train when the integration has recorded it as claimable today - i.e. its
    // service_id appears in the claims sensor's `claims` or the eligible
    // binary sensor's `latest`. Cancelled trains are flagged separately in
    // _isClaimable. Claims from other days are ignored in case a service ID
    // repeats.
    const today = this._todayIso();
    const ids = new Set();
    const departures = new Set();
    const consider = (claim) => {
      if (!claim) return;
      if (claim.date && claim.date !== today) return;
      if (claim.service_id) ids.add(String(claim.service_id));
      if (claim.scheduled_departure) departures.add(String(claim.scheduled_departure));
    };
    // `pending_claims` are live late/cancelled journeys that can't be claimed
    // until they finish; they still flag the train and are listed in the panel
    this._drPending = Array.isArray(this._drAttrs && this._drAttrs.pending_claims)
      ? this._drAttrs.pending_claims
      : [];
    ((this._drAttrs && this._drAttrs.claims) || []).forEach(consider);
    this._drPending.forEach(consider);
    consider(eligibleEntity && eligibleEntity.attributes ? eligibleEntity.attributes.latest : null);
    this._drServiceIds = ids;
    this._drDepartures = departures;
    this._drAvailable = !!(claimsEntity || eligibleEntity);
  }

  _todayIso() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  _isClaimable(train) {
    if (this.config.show_delay_repay !== true || !this._drAvailable) return false;
    // Only flag trains the integration has actually recorded, otherwise the
    // panel opened by the chip would have nothing to show for them
    if (train.service_id && this._drServiceIds.has(String(train.service_id))) return true;
    return !!train.scheduled_departure && this._drDepartures.has(String(train.scheduled_departure));
  }

  _renderClaimChip(train) {
    if (!this._isClaimable(train)) return '';
    const label = train.is_cancelled
      ? 'Cancelled - may be eligible for Delay Repay. Tap to open the claims panel.'
      : 'May be eligible for Delay Repay. Tap to open the claims panel.';
    return html`
      <button
        class="claim-chip"
        title="${label}"
        aria-label="${label}"
        @click="${(e) => { e.stopPropagation(); this._openDelayRepayPanel(); }}"
        @touchstart="${(e) => e.stopPropagation()}"
        @touchend="${(e) => e.stopPropagation()}"
      >Claim</button>
    `;
  }

  _openDelayRepayPanel() {
    this._delayRepayPanelOpen = true;
  }

  // The claims sensor exposes `entry_id` (integration 1.x with the fix); older
  // versions don't, so fall back to the entity registry's config entry.
  _resolveDelayRepayEntryId() {
    const fromAttrs = this._drAttrs && this._drAttrs.entry_id;
    if (fromAttrs) return fromAttrs;
    const entityId = this._drClaimsEntityId;
    const reg = this._hass && this._hass.entities && entityId
      ? this._hass.entities[entityId]
      : null;
    return (reg && reg.config_entry_id) || null;
  }

  // Fetches one claim's full record (including its service details snapshot)
  // from the integration; the sensor attribute leaves the stop list out to
  // stay under the recorder's size limit.
  async _fetchClaimDetails(claim) {
    const entryId = this._resolveDelayRepayEntryId();
    const setState = (state) => {
      this._drDetails = { ...this._drDetails, [claim.key]: state };
    };
    if (!this._hass || !entryId) {
      setState({ status: 'error', claim, error: 'Could not find the commute\'s config entry.' });
      return;
    }
    const previous = this._drDetails[claim.key];
    setState({ status: 'loading', claim: (previous && previous.claim) || claim });
    try {
      const result = await this._hass.callWS({
        type: 'call_service',
        domain: 'my_rail_commute',
        service: 'get_delay_repay_claims',
        service_data: { entry_id: entryId, journeys: [claim.key] },
        return_response: true,
      });
      const full = result && result.response && Array.isArray(result.response.claims)
        ? result.response.claims.find(c => c.key === claim.key)
        : null;
      setState({ status: 'ready', claim: full || claim });
    } catch (err) {
      const reason = (err && err.message) ? err.message : 'unknown error';
      setState({ status: 'error', claim, error: `Could not load service details: ${reason}` });
    }
  }

  _toggleClaimDetails(claim) {
    const next = new Set(this._drExpanded);
    if (next.has(claim.key)) {
      next.delete(claim.key);
      this._drExpanded = next;
      return;
    }
    next.add(claim.key);
    this._drExpanded = next;
    // Refetch on every open: a live journey's details keep changing
    this._fetchClaimDetails(claim);
  }

  _onClaimSummaryKey(event, claim) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this._toggleClaimDetails(claim);
    }
  }

  _formatStopTime(scheduled, expected) {
    if (!scheduled && !expected) return '';
    const isClock = (v) => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v);
    if (isClock(expected) && expected !== scheduled) {
      return html`<s>${formatTime(scheduled)}</s> <strong>${formatTime(expected)}</strong>`;
    }
    const base = scheduled ? formatTime(scheduled) : '';
    if (expected && !isClock(expected) && String(expected).toLowerCase() !== 'on time') {
      return html`${base} <em>${expected}</em>`;
    }
    return base;
  }

  _renderClaimDetails(claim) {
    const state = this._drDetails[claim.key] || { status: 'loading', claim };
    const full = state.claim || claim;
    const details = full.details || null;
    const stops = details && Array.isArray(details.calling_points) ? details.calling_points : [];
    const cancelled = full.is_cancelled === true;
    const confirmed = full.confirmation === 'confirmed';
    const arrival = full.arrival && full.arrival !== 'On time' ? formatTime(full.arrival) : null;

    return html`
      <div class="dr-details" role="region" aria-label="Service details">
        ${state.status === 'loading' ? html`<div class="dr-details-note">Loading service details…</div>` : ''}
        ${state.status === 'error' ? html`<div class="dr-details-note dr-details-error">${state.error}</div>` : ''}
        <dl class="dr-details-grid">
          <dt>Status</dt>
          <dd>${confirmed
            ? (cancelled ? 'Confirmed cancellation' : 'Confirmed against the actual arrival')
            : 'Estimated from the live forecast - verify before claiming'}</dd>
          ${full.operator ? html`<dt>Operator</dt><dd>${full.operator}</dd>` : ''}
          ${full.service_id ? html`<dt>Service ID</dt><dd>${full.service_id}</dd>` : ''}
          ${details && details.platform ? html`<dt>Platform</dt><dd>${details.platform}</dd>` : ''}
          <dt>Departs</dt>
          <dd>${this._formatStopTime(full.scheduled_departure, details && details.expected_departure)} from ${full.origin}</dd>
          ${full.scheduled_arrival ? html`
            <dt>${confirmed && !cancelled ? 'Arrived' : 'Arrives'}</dt>
            <dd>${cancelled
              ? `${formatTime(full.scheduled_arrival)} at ${full.destination} (cancelled)`
              : html`${this._formatStopTime(full.scheduled_arrival, arrival)} at ${full.destination}`}</dd>
          ` : ''}
          ${full.delay_minutes != null && !cancelled ? html`<dt>Delay</dt><dd>${full.delay_minutes} min${full.tier ? ` (${full.tier}+ min band)` : ''}</dd>` : ''}
          ${full.delay_reason ? html`<dt>Reason</dt><dd>${full.delay_reason}</dd>` : ''}
          ${full.claim_deadline ? html`<dt>Claim by</dt><dd>${this._formatHistoryDate(full.claim_deadline)}</dd>` : ''}
        </dl>
        ${stops.length ? html`
          <div class="dr-stops-title">Calling at</div>
          <ol class="dr-stops">
            ${stops.map(stop => html`
              <li class="${stop.is_cancelled ? 'dr-stop-cancelled' : ''}">
                <span class="dr-stop-name">${stop.name}</span>
                <span class="dr-stop-time">${stop.is_cancelled ? 'Cancelled' : this._formatStopTime(stop.scheduled, stop.expected)}</span>
              </li>
            `)}
          </ol>
        ` : (state.status === 'ready' ? html`
          <div class="dr-details-note">Stop details were not recorded for this journey.</div>
        ` : '')}
      </div>
    `;
  }

  async _delayRepayAction(service, claim) {
    if (!this._hass || this._drBusy.has(claim.key)) return;

    const entryId = this._resolveDelayRepayEntryId();
    if (!entryId) {
      this._drError = 'Could not find the commute\'s config entry. Update the My Rail Commute integration to the latest version.';
      return;
    }

    this._drError = '';
    this._drBusy = new Set([...this._drBusy, claim.key]);
    try {
      await this._hass.callService('my_rail_commute', service, {
        entry_id: entryId,
        journeys: [claim.key],
      });
    } catch (err) {
      const reason = (err && err.message) ? err.message : 'unknown error';
      this._drError = `Could not ${service === 'dismiss_delay_repay' ? 'dismiss' : 'mark as claimed'}: ${reason}`;
    } finally {
      const next = new Set(this._drBusy);
      next.delete(claim.key);
      this._drBusy = next;
    }
  }

  // Groups outstanding claims and in-progress delays by the recurring
  // scheduled train (leg, origin, destination and departure time) rather
  // than by day, since the service ID a claim is keyed on is day-specific -
  // claims and delays for the same habitual train build up across many days
  // under one group.
  _serviceGroupKey(claim) {
    return `${claim.leg ?? 1}|${claim.origin}|${claim.destination}|${claim.scheduled_departure}`;
  }

  _groupClaimsByService(claims, pending) {
    const groups = new Map();
    const groupFor = (claim) => {
      const groupKey = this._serviceGroupKey(claim);
      let group = groups.get(groupKey);
      if (!group) {
        group = {
          key: groupKey,
          origin: claim.origin,
          destination: claim.destination,
          scheduled_departure: claim.scheduled_departure,
          claims: [],
          pending: [],
        };
        groups.set(groupKey, group);
      }
      return group;
    };
    for (const claim of claims) groupFor(claim).claims.push(claim);
    for (const claim of pending) groupFor(claim).pending.push(claim);
    return Array.from(groups.values());
  }

  async _delayRepayBulkAction(service, claims) {
    if (!this._hass) return;
    const keys = claims.map((c) => c.key).filter((k) => !this._drBusy.has(k));
    if (!keys.length) return;

    const entryId = this._resolveDelayRepayEntryId();
    if (!entryId) {
      this._drError = 'Could not find the commute\'s config entry. Update the My Rail Commute integration to the latest version.';
      return;
    }

    this._drError = '';
    this._drBusy = new Set([...this._drBusy, ...keys]);
    try {
      await this._hass.callService('my_rail_commute', service, {
        entry_id: entryId,
        journeys: keys,
      });
    } catch (err) {
      const reason = (err && err.message) ? err.message : 'unknown error';
      this._drError = `Could not ${service === 'dismiss_delay_repay' ? 'dismiss' : 'mark as claimed'} all: ${reason}`;
    } finally {
      const next = new Set(this._drBusy);
      keys.forEach((k) => next.delete(k));
      this._drBusy = next;
    }
  }

  // The claims sensor attribute only ever lists the most recent 30 journeys
  // (claims_truncated), so a "clear everything" action can't work from what
  // the card already has - it has to ask the integration for the full list
  // of keys first, then act on all of them. get_delay_repay_claims returns
  // every matching journey, not just the latest 30.
  async _delayRepayFetchAllClaims(entryId, includeHandled) {
    const result = await this._hass.callWS({
      type: 'call_service',
      domain: 'my_rail_commute',
      service: 'get_delay_repay_claims',
      service_data: { entry_id: entryId, include_handled: includeHandled },
      return_response: true,
    });
    return (result && result.response && Array.isArray(result.response.claims))
      ? result.response.claims
      : [];
  }

  // Clears every outstanding claim or delay for the whole commute in one
  // call, regardless of how many that is or whether the card has even seen
  // them yet. Claiming only ever covers frozen, actionable claims (a live
  // delay isn't claimable until it finishes); dismissing covers both, since
  // dismissing doesn't require a journey to have finished.
  async _delayRepayBulkActionAll(service) {
    if (!this._hass || this._drAllBusy) return;

    const entryId = this._resolveDelayRepayEntryId();
    if (!entryId) {
      this._drError = 'Could not find the commute\'s config entry. Update the My Rail Commute integration to the latest version.';
      return;
    }

    this._drError = '';
    this._drAllBusy = service;
    try {
      const wantPending = service === 'dismiss_delay_repay';
      const all = await this._delayRepayFetchAllClaims(entryId, wantPending);
      const keys = all
        .filter((c) => c.status === 'eligible' || (wantPending && c.status === 'pending'))
        .map((c) => c.key);
      if (keys.length) {
        await this._hass.callService('my_rail_commute', service, {
          entry_id: entryId,
          journeys: keys,
        });
      }
    } catch (err) {
      const reason = (err && err.message) ? err.message : 'unknown error';
      this._drError = `Could not ${service === 'dismiss_delay_repay' ? 'dismiss' : 'mark as claimed'} all: ${reason}`;
    } finally {
      this._drAllBusy = null;
    }
  }

  // Only plain web links are rendered, so a bad attribute can't inject a
  // javascript: or data: URL.
  _safeClaimUrl(url) {
    if (!url || typeof url !== 'string') return null;
    try {
      const u = new URL(url);
      return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : null;
    } catch (e) {
      return null;
    }
  }

  _renderDelayRepayPanel() {
    if (!this.config.show_delay_repay || !this._delayRepayPanelOpen) return '';

    const attrs = this._drAttrs;
    if (!attrs) {
      return html`
        <div class="delay-repay-panel">
          <div class="delay-repay-empty">Delay Repay sensors not found. Enable "Track Delay Repay claims" in the My Rail Commute integration options.</div>
        </div>
      `;
    }

    const claims = Array.isArray(attrs.claims) ? attrs.claims : [];
    const pending = this._drPending || [];
    const hasEstimated = claims.concat(pending).some(c => c.confirmation === 'estimated');
    const deadline = attrs.oldest_claim_deadline;
    const groups = this._groupClaimsByService(claims, pending);
    // Totals, not the truncated arrays above - this is what the bulk actions
    // below actually clear, however many journeys that turns out to be.
    const pendingTotal = typeof attrs.pending_count === 'number' ? attrs.pending_count : pending.length;
    const showClaimAll = this._drCount > 1;
    const showDismissAll = this._drCount + pendingTotal > 1;

    return html`
      <div class="delay-repay-panel">
        <div class="delay-repay-header">
          <span class="delay-repay-count">${this._drCount} to claim${pendingTotal ? ` · ${pendingTotal} in progress` : ''}</span>
          ${deadline ? html`<span class="delay-repay-deadline">claim by ${this._formatHistoryDate(deadline)}</span>` : ''}
        </div>

        ${showClaimAll || showDismissAll ? html`
          <div class="delay-repay-bulk-all">
            ${showClaimAll ? html`
              <button
                class="dr-btn dr-btn-primary"
                ?disabled="${!!this._drAllBusy}"
                @click="${() => this._delayRepayBulkActionAll('mark_delay_repay_claimed')}"
              >Claim all (${this._drCount})</button>
            ` : ''}
            ${showDismissAll ? html`
              <button
                class="dr-btn"
                ?disabled="${!!this._drAllBusy}"
                @click="${() => this._delayRepayBulkActionAll('dismiss_delay_repay')}"
              >Dismiss all (${this._drCount + pendingTotal})</button>
            ` : ''}
          </div>
        ` : ''}

        ${attrs.claims_truncated ? html`
          <div class="delay-repay-note">Showing the latest ${claims.length} of ${this._drCount} journeys.</div>
        ` : ''}

        ${hasEstimated ? html`
          <div class="delay-repay-note">Estimated times may differ from the official record - verify before claiming.</div>
        ` : ''}

        ${this._drError ? html`<div class="delay-repay-error" role="alert">${this._drError}</div>` : ''}

        ${claims.length === 0 && pending.length === 0 ? html`
          <div class="delay-repay-empty">Nothing to claim - you're all caught up</div>
        ` : ''}
        ${groups.map(group => this._renderClaimGroup(group))}
      </div>
    `;
  }

  _renderClaimGroup(group) {
    const eligible = group.claims;
    const inProgress = group.pending;
    // Claiming only ever applies to frozen, actionable claims - a live delay
    // isn't claimable until it finishes. Dismissing has no such restriction,
    // so "Dismiss all" can clear every outstanding delay against the
    // service, finished or not.
    const showClaimAll = eligible.length > 1;
    const showDismissAll = eligible.length + inProgress.length > 1;
    const claimBusy = eligible.some(c => this._drBusy.has(c.key));
    const dismissBusy = eligible.concat(inProgress).some(c => this._drBusy.has(c.key));

    return html`
      <div class="delay-repay-group">
        ${showClaimAll || showDismissAll ? html`
          <div class="delay-repay-group-header">
            <span class="dr-group-route">${group.origin} → ${group.destination} · ${formatTime(group.scheduled_departure)}</span>
            <span class="dr-group-count">${eligible.length + inProgress.length} outstanding against this service</span>
            <div class="delay-repay-group-actions">
              ${showClaimAll ? html`
                <button
                  class="dr-btn dr-btn-primary"
                  ?disabled="${claimBusy}"
                  @click="${() => this._delayRepayBulkAction('mark_delay_repay_claimed', eligible)}"
                >Claim all (${eligible.length})</button>
              ` : ''}
              ${showDismissAll ? html`
                <button
                  class="dr-btn"
                  ?disabled="${dismissBusy}"
                  @click="${() => this._delayRepayBulkAction('dismiss_delay_repay', eligible.concat(inProgress))}"
                >Dismiss all (${eligible.length + inProgress.length})</button>
              ` : ''}
            </div>
          </div>
        ` : ''}
        ${eligible.map(claim => this._renderClaimRow(claim))}
        ${inProgress.length ? html`
          <div class="delay-repay-note">In progress - claimable once the journey has finished:</div>
          ${inProgress.map(claim => this._renderClaimRow(claim, true))}
        ` : ''}
      </div>
    `;
  }

  _renderClaimRow(claim, inProgress = false) {
    const busy = this._drBusy.has(claim.key);
    const url = this._safeClaimUrl(claim.claim_url);
    const cancelled = claim.is_cancelled === true;
    const delay = cancelled
      ? 'Cancelled'
      : (claim.delay_minutes != null ? `${claim.delay_minutes} min late` : 'Delayed');
    const tierClass = cancelled
      ? 'dr-cancelled'
      : ((claim.tier || claim.delay_minutes || 0) >= 30 ? 'dr-major' : 'dr-minor');

    const expanded = this._drExpanded.has(claim.key);

    return html`
      <div class="delay-repay-row">
        <div
          class="dr-summary"
          role="button"
          tabindex="0"
          aria-expanded="${expanded ? 'true' : 'false'}"
          aria-label="Service details for the ${formatTime(claim.scheduled_departure)} ${claim.origin} to ${claim.destination}"
          @click="${() => this._toggleClaimDetails(claim)}"
          @keydown="${(e) => this._onClaimSummaryKey(e, claim)}"
        >
        <div class="delay-repay-row-main">
          <span class="dr-when">${this._formatHistoryDate(claim.date)} ${formatTime(claim.scheduled_departure)}</span>
          <span class="dr-route">${claim.origin} → ${claim.destination}</span>
          <span class="dr-delay ${tierClass}">${delay}</span>
          <span class="dr-chevron ${expanded ? 'open' : ''}" aria-hidden="true">▾</span>
        </div>
        <div class="delay-repay-row-meta">
          ${claim.operator ? html`<span class="dr-operator">${claim.operator}</span>` : ''}
          ${claim.confirmation === 'estimated' ? html`
            <span class="dr-estimated" title="Estimated - verify before claiming">estimated</span>
          ` : ''}
          ${url && !inProgress ? html`<a class="dr-link" href="${url}" target="_blank" rel="noopener noreferrer" @click="${(e) => e.stopPropagation()}">Claim online</a>` : ''}
        </div>
        </div>
        ${expanded ? this._renderClaimDetails(claim) : ''}
        ${inProgress ? '' : html`<div class="delay-repay-actions">
          <button
            class="dr-btn dr-btn-primary"
            ?disabled="${busy}"
            @click="${() => this._delayRepayAction('mark_delay_repay_claimed', claim)}"
          >Mark claimed</button>
          <button
            class="dr-btn"
            ?disabled="${busy}"
            @click="${() => this._delayRepayAction('dismiss_delay_repay', claim)}"
          >Dismiss</button>
        </div>`}
      </div>
    `;
  }

  _getTrainsFromIndividualSensors(hass, entityId) {
    // Auto-discover train sensors based on entity naming pattern
    const sourceEntityId = entityId || this.config.entity;
    const baseName = sourceEntityId
      .replace('sensor.', '')
      .replace('_summary', '')
      .replace('_commute_summary', ''); // Also handle _commute_summary

    // Try multiple naming patterns
    const patterns = [
      `sensor.${baseName}_train_`,
      `sensor.${baseName}_train`,  // without trailing underscore
      `sensor.${baseName.replace(/_/g, '-')}_train_`,  // with dashes
      `sensor.${baseName.replace(/_/g, '')}_train_`,   // no separators
    ];

    let trainSensors = [];
    for (const pattern of patterns) {
      const found = Object.keys(hass.states).filter(entityId =>
        entityId.startsWith(pattern)
      );
      if (found.length > 0) {
        trainSensors = found;
        break;
      }
    }

    // Sort by train number
    trainSensors.sort((a, b) => {
      const numA = parseInt(a.match(/train[_-]?(\d+)$/i)?.[1] || '0', 10);
      const numB = parseInt(b.match(/train[_-]?(\d+)$/i)?.[1] || '0', 10);
      return numA - numB;
    });

    const trains = trainSensors.map(entityId => {
      const entity = hass.states[entityId];
      if (!entity) {
        console.warn(`my-rail-commute-card: train sensor not found: ${entityId}`);
        return null;
      }

      // Handle calling_points - might be array or comma-separated string
      let callingPoints = entity.attributes.calling_points ||
                         entity.attributes.stops ||
                         entity.attributes.calling_at ||
                         entity.attributes['Calling at'] || // Handle "Calling at: X, Y, Z"
                         [];

      // If it's a string, split by comma
      if (typeof callingPoints === 'string') {
        callingPoints = callingPoints.split(',').map(s => s.trim()).filter(s => s);
      }

      // Parse train data - try all possible time attribute names
      const scheduledDep = entity.attributes.scheduled_departure ||
                          entity.attributes.scheduled ||
                          entity.attributes.departure ||
                          entity.attributes.departure_time ||
                          entity.attributes.std || // Standard UK rail API
                          entity.attributes.aimed_departure_time ||
                          entity.attributes['Scheduled Departure'] ||
                          entity.state;

      const expectedDep = entity.attributes.expected_departure ||
                         entity.attributes.expected ||
                         entity.attributes.estimated ||
                         entity.attributes.estimated_departure ||
                         entity.attributes.etd || // Standard UK rail API
                         entity.attributes.expected_arrival ||
                         entity.attributes['Expected Departure'] ||
                         scheduledDep; // Fall back to scheduled if no expected

      const scheduledArr = entity.attributes.scheduled_arrival ||
                          entity.attributes.sta ||
                          entity.attributes['Scheduled Arrival'] || null;

      const estimatedArr = entity.attributes.estimated_arrival ||
                          entity.attributes.eta ||
                          entity.attributes['Estimated Arrival'] ||
                          scheduledArr;

      // Determine which departure time to use for journey duration calculation.
      // Use expected_departure only if it contains a real time (HH:MM), not a status
      // word like "Delayed" or "On Time".
      const depIsValidTime = /\d{1,2}:\d{2}/.test(String(expectedDep));
      const depForDuration = depIsValidTime ? expectedDep : scheduledDep;

      // Flag as approximate when expected_departure was a non-time delay status word
      // (e.g. "Delayed"). "On Time" and identical-to-scheduled values are not approximate.
      const ON_TIME_RE = /^(on[\s-]?time|right\s*time)$/i;
      const journeyTimeApprox = !depIsValidTime &&
        !!expectedDep &&
        expectedDep !== scheduledDep &&
        !ON_TIME_RE.test(String(expectedDep).trim());

      // Use estimated_arrival only when it contains a real HH:MM time. The National
      // Rail API can return "On time" (or similar status text) in the et field, which
      // is truthy but unparseable. Fall back to scheduledArr in that case.
      const arrIsValidTime = /\d{1,2}:\d{2}/.test(String(estimatedArr));
      const arrForDuration = arrIsValidTime ? estimatedArr : scheduledArr;

      const train = {
        train_id: entityId,
        scheduled_departure: scheduledDep,
        expected_departure: expectedDep,
        scheduled_arrival: scheduledArr,
        estimated_arrival: estimatedArr,
        platform: entity.attributes.platform || entity.attributes.Platform || '',
        operator: entity.attributes.operator ||
                 entity.attributes.service_operator ||
                 entity.attributes.Operator || '',
        is_cancelled: entity.attributes.is_cancelled ||
                     entity.attributes.cancelled ||
                     entity.state === 'Cancelled' ||
                     entity.state === 'Canceled' ||
                     false,
        is_no_service: entity.attributes.is_no_service ||
                      entity.attributes.no_service ||
                      entity.state === 'No service' ||
                      entity.state === 'No Service' ||
                      false,
        delay_minutes: parseInt(entity.attributes.delay_minutes ||
                               entity.attributes.delay ||
                               entity.attributes.minutes_late ||
                               entity.attributes['Delay minutes'] ||
                               '0', 10),
        delay_reason: entity.attributes.delay_reason ||
                     entity.attributes.reason ||
                     entity.attributes['Delay reason'] || '',
        cancel_reason: entity.attributes.cancel_reason ||
                     entity.attributes.cancellation_reason ||
                     entity.attributes['Cancel reason'] ||
                     entity.attributes['Cancellation reason'] || '',
        calling_points: callingPoints,
        journey_duration: entity.attributes.journey_duration ||
                         entity.attributes.duration ||
                         calculateJourneyDuration(depForDuration, arrForDuration),
        journey_time_approx: journeyTimeApprox,
        service_type: entity.attributes.service_type ||
                     entity.attributes.type || ''
      };

      return train;
    }).filter(train => train !== null);

    return trains;
  }

  getCardSize() {
    if (!this.config) return 3;
    const view = this.config.view || 'full';
    const trainCount = this._trains?.length || 0;
    const connectionCount = this._isMultiLeg ? (this._connections?.length || 0) : 0;

    switch (view) {
      case 'compact':
        return 1 + Math.ceil(trainCount * 0.5) + connectionCount;
      case 'next-only':
        return this._isMultiLeg ? 2 + (this._legs?.length || 0) + connectionCount : 3;
      case 'board':
        return 2 + trainCount + connectionCount;
      default:
        return 2 + trainCount + connectionCount;
    }
  }

  render() {
    return html`
      ${this._renderCard()}
      ${this._trainDetailsTrain ? this._renderTrainDetailsDialog() : ''}
    `;
  }

  _renderCard() {
    // Guard: render can fire before setConfig in some HA lifecycle paths
    if (!this.config) return html``;

    // Check if entity is configured
    if (!this.config.entity) {
      return this._renderEmpty('No entity selected', 'Please select a rail commute summary sensor in the card configuration');
    }

    if (this._loading) {
      return this._renderLoading();
    }

    // Check if we should show trains based on disruption setting
    if (!shouldShowTrains(this._hasDisruption, this.config.only_show_disrupted)) {
      return this._renderEmpty('No disruption detected', 'Trains will appear when there is disruption');
    }

    if (this._entityNotFound) {
      return this._renderEmpty('Entity not found', `Cannot find entity: ${this.config.entity}`);
    }

    if (!this._trains || this._trains.length === 0) {
      return this._renderEmpty();
    }

    if (this._isMultiLeg) {
      return this._renderMultiLeg();
    }

    const view = this.config.view || 'full';

    switch (view) {
      case 'compact':
        return this._renderCompact();
      case 'next-only':
        return this._renderNextOnly();
      case 'board':
        return this._renderBoard();
      default:
        return this._renderFull();
    }
  }

  _renderHeader() {
    const showHeader = this.config.show_header !== false;
    const showRoute = this.config.show_route !== false;

    if (!showHeader) return '';

    const title = String(this.config.title || 'Rail Commute').replace(/<[^>]*>/g, '');

    return html`
      <div class="card-header">
        <div class="header-content">
          <ha-icon icon="mdi:train"></ha-icon>
          <span class="header-title">${title}</span>
          ${this._returnEntityId ? html`
            <button
              class="return-toggle ${this._showReturn ? 'active' : ''}"
              @click="${this._toggleReturn}"
              title="${this._showReturn ? 'Show outbound journey' : 'Show return journey'}"
            >
              <ha-icon icon="mdi:swap-horizontal"></ha-icon>
            </button>
          ` : ''}
        </div>
        ${showRoute && this._origin ? html`
          <div class="route">
            ${this._isMultiDestination
              ? html`from ${this._origin}`
              : html`${this._origin} → ${this._destination}`}
          </div>
        ` : ''}
      </div>
    `;
  }

  _renderDisruptionBanner() {
    if (!this._hasDisruption) return '';

    const severityMap = {
      minor:    { cls: 'disruption-minor',    label: 'Minor Delays',        icon: 'mdi:alert' },
      major:    { cls: 'disruption-major',    label: 'Major Delays',        icon: 'mdi:alert' },
      severe:   { cls: 'disruption-severe',   label: 'Severe Disruption',   icon: 'mdi:alert-circle' },
      critical: { cls: 'disruption-critical', label: 'Critical Disruption', icon: 'mdi:alert-octagon' },
    };
    const { cls, label, icon } = severityMap[this._disruptionSeverity] || severityMap.minor;
    const hasClickTarget = !!this._resolvedStatusEntityId;

    return html`
      <div
        class="disruption-banner ${cls} ${hasClickTarget ? 'disruption-clickable' : ''}"
        @click="${hasClickTarget ? () => this._showDisruptionMoreInfo() : null}"
        role="${hasClickTarget ? 'button' : 'alert'}"
      >
        <ha-icon icon="${icon}" class="disruption-icon"></ha-icon>
        <div class="disruption-content">
          <span class="disruption-label">${label} on this route</span>
          ${this._disruptionMessage ? html`
            <span class="disruption-message">${this._disruptionMessage}</span>
          ` : ''}
        </div>
        ${hasClickTarget ? html`
          <ha-icon icon="mdi:chevron-right" class="disruption-chevron"></ha-icon>
        ` : ''}
      </div>
    `;
  }

  _showDisruptionMoreInfo() {
    if (!this._resolvedStatusEntityId) return;
    const event = new Event('hass-more-info', {
      bubbles: true,
      composed: true,
    });
    event.detail = { entityId: this._resolvedStatusEntityId };
    this.dispatchEvent(event);
  }

  _renderFooter() {
    const showLastUpdated = this.config.show_last_updated === true;
    const showHistoryPanel = this.config.show_history_panel === true;
    const showDelayRepay = this.config.show_delay_repay === true;

    if (!showLastUpdated && !showHistoryPanel && !showDelayRepay) return '';

    return html`
      <div class="card-footer">
        ${showLastUpdated ? html`
          <span class="last-updated">
            Last updated: ${getRelativeTime(this._lastUpdated)}
          </span>
        ` : html`<span></span>`}
        <div class="footer-actions">
          ${showDelayRepay ? html`
            <button
              class="delay-repay-toggle ${this._delayRepayPanelOpen ? 'active' : ''}"
              @click="${this._toggleDelayRepayPanel}"
              title="${this._delayRepayPanelOpen ? 'Hide Delay Repay claims' : 'Show Delay Repay claims'}"
              aria-label="${this._delayRepayPanelOpen ? 'Hide Delay Repay claims' : 'Show Delay Repay claims'}"
            >
              <ha-icon icon="mdi:cash-refund"></ha-icon>
              ${this._drCount > 0 ? html`<span class="delay-repay-badge">${this._drCount > 99 ? '99+' : this._drCount}</span>` : ''}
            </button>
          ` : ''}
          ${showHistoryPanel ? html`
            <button
              class="history-toggle ${this._historyPanelOpen ? 'active' : ''}"
              @click="${this._toggleHistoryPanel}"
              title="${this._historyPanelOpen ? 'Hide reliability history' : 'Show reliability history'}"
            >
              <ha-icon icon="mdi:chart-line"></ha-icon>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  _renderHistoryPanel() {
    if (!this.config.show_history_panel || !this._historyPanelOpen) return '';

    const rel = this._histRelAttrs;
    const del = this._histDelAttrs;

    if (!rel && !del) {
      return html`
        <div class="history-panel">
          <div class="history-empty">No reliability data available yet — check back after a few updates.</div>
        </div>
      `;
    }

    const histDays = Math.min(this.config.history_days || 7, 30);
    const breakdown = rel?.daily_breakdown || [];
    const recentDays = breakdown.slice(-histDays);

    const todayPct = rel?.on_time_pct_today ?? null;
    const sevenDayPct = rel?.on_time_pct_7day ?? null;
    const thirtyDayPct = rel?.on_time_pct_30day ?? null;
    const avgDelay7d = del?.avg_delay_7day ?? null;
    const bestDay = del?.best_day ?? null;
    const worstDay = del?.worst_day ?? null;

    return html`
      <div class="history-panel">
        <div class="history-kpis">
          ${this._renderKpiPill('Today', todayPct, '%', false)}
          ${this._renderKpiPill('7-day', sevenDayPct, '%', false)}
          ${this._renderKpiPill('30-day', thirtyDayPct, '%', false)}
          ${this._renderKpiPill('Avg delay', avgDelay7d, ' min', true)}
        </div>

        ${recentDays.length > 0 ? html`
          <div class="history-days">
            ${recentDays.map(day => this._renderDaySquare(day))}
          </div>
        ` : ''}

        ${bestDay || worstDay ? html`
          <div class="history-bestworst">
            ${bestDay ? html`
              <span class="history-best">
                <ha-icon icon="mdi:thumb-up-outline"></ha-icon>
                Best: ${this._formatHistoryDate(bestDay.date)} (${bestDay.on_time_pct}%)
              </span>
            ` : html`<span></span>`}
            ${worstDay ? html`
              <span class="history-worst">
                <ha-icon icon="mdi:thumb-down-outline"></ha-icon>
                Worst: ${this._formatHistoryDate(worstDay.date)} (${worstDay.on_time_pct}%)
              </span>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  _renderKpiPill(label, value, unit, isDelay) {
    const cls = isDelay ? 'kpi-neutral' : getReliabilityClass(value);
    const display = value !== null && value !== undefined ? `${value}${unit}` : '—';
    return html`
      <div class="kpi-pill ${cls}">
        <span class="kpi-value">${display}</span>
        <span class="kpi-label">${label}</span>
      </div>
    `;
  }

  _renderDaySquare(day) {
    const pct = day.on_time_pct;
    let cls = 'day-sq-nodata';
    if (pct !== null && pct !== undefined) {
      if (pct >= 90) cls = 'day-sq-good';
      else if (pct >= 70) cls = 'day-sq-moderate';
      else cls = 'day-sq-poor';
    }

    const [year, month, dayNum] = day.date.split('-').map(Number);
    const date = new Date(year, month - 1, dayNum);
    const dayName = date.toLocaleDateString('en-GB', { weekday: 'short' });
    const pctLabel = pct !== null && pct !== undefined ? `${Math.round(pct)}%` : '—';
    const tooltip = pct !== null && pct !== undefined
      ? `${dayName} ${dayNum}: ${pct}% on-time${day.avg_delay_minutes ? `, avg ${day.avg_delay_minutes} min late` : ''}`
      : `${dayName} ${dayNum}: No data`;

    return html`
      <div class="day-sq ${cls}" title="${tooltip}">
        <span class="day-sq-label">${dayName}</span>
        <span class="day-sq-pct">${pctLabel}</span>
      </div>
    `;
  }

  _formatHistoryDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
      weekday: 'short', day: 'numeric', month: 'short'
    });
  }

  _renderFull() {
    const compactClass = this.config.compact_height ? 'compact-height' : '';
    const useGroups = this._isMultiDestination && this.config.group_by_destination !== false;

    return html`
      <ha-card class="${compactClass}">
        ${this._renderHeader()}
        ${this._renderDisruptionBanner()}
        ${this._renderLeaveByBanner()}

        <div class="card-content">
          ${useGroups
            ? this._renderGroupedTrains()
            : this._trains.map(train => this._renderTrainRow(train, this._isMultiDestination))}
        </div>

        ${this._renderHistoryPanel()}
        ${this._renderDelayRepayPanel()}
        ${this._renderFooter()}
      </ha-card>
    `;
  }

  _renderTrainRow(train, showDestination = false) {
    const statusClass = getStatusClass(train);
    const statusIcon = this.config.status_icons !== false ? getStatusIcon(train) : '';
    const showPlatform = this.config.show_platform !== false;
    const showOperator = this.config.show_operator !== false;
    const showDelayReason = this.config.show_delay_reason !== false;
    const showCallingPoints = this.config.show_calling_points === true;
    const showJourneyTime = this.config.show_journey_time === true;
    const showNotCatchable = this.config.show_non_catchable_indicator !== false && train.catchable === false;

    return html`
      <div
        class="train-row ${statusClass}"
        @click="${() => this._handleTap(train)}"
        @touchstart="${this._handleTouchStart}"
        @touchend="${this._handleTouchEnd}"
        @touchmove="${this._handleTouchMove}"
      >
        <div class="train-main">
          <div class="train-time">
            <ha-icon icon="${getTrainIcon(train)}"></ha-icon>
            <span class="time">${formatTime(train.scheduled_departure)}</span>
            <span class="expected-time">${train.expected_departure && train.expected_departure !== train.scheduled_departure ? formatTime(train.expected_departure) : ''}</span>
          </div>

          ${showDestination && train.destination ? html`
            <div class="train-destination">→ ${train.destination}</div>
          ` : ''}

          ${showPlatform ? html`
            <div class="train-platform">
              ${formatPlatform(train.platform)}
            </div>
          ` : ''}

          <div class="train-status">
            ${statusIcon}
            ${getStatusText(train)}
            ${showNotCatchable ? html`<span class="not-catchable-badge" title="Won't make the next connection">✂</span>` : ''}
            ${this._renderClaimChip(train)}
            ${this._renderLeaveByChipFor(train)}
          </div>
        </div>

        <div class="train-details">
          ${showOperator && train.operator ? html`
            <span class="operator">${train.operator}</span>
          ` : ''}

          ${showDelayReason && getDisruptionReason(train) ? html`
            <div class="delay-reason">
              → ${getDisruptionReason(train)}
            </div>
          ` : ''}

          ${showCallingPoints && train.calling_points && train.calling_points.length > 0 ? html`
            <div class="calling-points">
              Calling at: ${formatCallingPoints(train.calling_points, this.config.max_calling_points)}
            </div>
          ` : ''}

          ${showJourneyTime && train.journey_duration ? html`
            <div class="journey-time">
              Journey time: ${formatDuration(train.journey_duration)}${train.journey_time_approx ? '*' : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  _renderGroupedTrains() {
    const groups = groupTrainsByDestination(this._trains);
    return html`
      ${[...groups.entries()].map(([dest, trains]) => {
        const sensorGroup = this._servicesByDestination && this._servicesByDestination[dest];
        const status = sensorGroup?.status
          ? sensorGroup.status.toLowerCase().replace(/\s+/g, '-')
          : getGroupStatus(trains);
        return html`
          <div class="destination-group">
            ${this._renderDestinationGroupHeader(dest, status)}
            ${trains.map(train => this._renderTrainRow(train))}
          </div>
        `;
      })}
    `;
  }

  _renderDestinationGroupHeader(destination, status) {
    const dotClass = getSeverityDotClass(status);

    return html`
      <div class="destination-group-header">
        <span class="dest-arrow">→</span>
        <span class="dest-name">${destination}</span>
        <span class="dest-status-dot ${dotClass}" title="${status}"></span>
      </div>
    `;
  }

  _renderCompactRow(train, showDestination = false) {
    const showJourneyTime = this.config.show_journey_time === true;
    const showNotCatchable = this.config.show_non_catchable_indicator !== false && train.catchable === false;

    return html`
      <div
        class="train-row-compact ${showDestination && train.destination ? 'with-destination' : ''} ${getStatusClass(train)}"
        @click="${() => this._handleTap(train)}"
        @touchstart="${this._handleTouchStart}"
        @touchend="${this._handleTouchEnd}"
        @touchmove="${this._handleTouchMove}"
      >
        <span class="time">${formatTime(train.scheduled_departure)}</span>
        ${showDestination && train.destination ? html`
          <span class="dest">→ ${abbreviateStation(train.destination)}</span>
        ` : ''}
        <span class="platform">${formatPlatform(train.platform, 'Plat')}${showJourneyTime && train.journey_duration ? html` · ${formatDuration(train.journey_duration, true)}${train.journey_time_approx ? '*' : ''}` : ''}</span>
        <span class="status">
          ${this.config.status_icons !== false ? html`<span class="status-icon">${getStatusIcon(train)}</span>` : ''}
          ${train.delay_minutes > 0 ? html`<span class="delay-text">+${train.delay_minutes}m</span>` : ''}
          ${showNotCatchable ? html`<span class="not-catchable-badge" title="Won't make the next connection">✂</span>` : ''}
          ${this._renderLeaveByChipFor(train)}
        </span>
      </div>
    `;
  }

  _renderCompact() {
    const useGroups = this._isMultiDestination && this.config.group_by_destination !== false;
    const renderCompactRow = (train) => this._renderCompactRow(train, !useGroups && this._isMultiDestination);

    const content = useGroups
      ? (() => {
          const groups = groupTrainsByDestination(this._trains);
          return html`
            ${[...groups.entries()].map(([dest, trains]) => {
              const sensorGroup = this._servicesByDestination && this._servicesByDestination[dest];
              const status = sensorGroup?.status
                ? sensorGroup.status.toLowerCase().replace(/\s+/g, '-')
                : getGroupStatus(trains);
              return html`
                <div class="destination-group">
                  ${this._renderDestinationGroupHeader(dest, status)}
                  ${trains.map(renderCompactRow)}
                </div>
              `;
            })}
          `;
        })()
      : this._trains.map(renderCompactRow);

    return html`
      <ha-card class="${this.config.compact_height ? 'compact-height' : ''}">
        ${this._renderHeader()}
        ${this._renderDisruptionBanner()}
        ${this._renderLeaveByBanner()}

        <div class="card-content compact">
          ${content}
        </div>

        ${this._renderHistoryPanel()}
        ${this._renderDelayRepayPanel()}
        ${this._renderFooter()}
      </ha-card>
    `;
  }

  _renderNextOnly() {
    const nextTrain = this._trains[0];

    if (!nextTrain) {
      return this._renderEmpty();
    }

    const statusClass = getStatusClass(nextTrain);
    const statusIcon = this.config.status_icons !== false ? getStatusIcon(nextTrain) : '';
    const showJourneyTime = this.config.show_journey_time === true;

    return html`
      <ha-card class="${this.config.compact_height ? 'compact-height' : ''}">
        ${this._renderHeader()}
        ${this._renderDisruptionBanner()}
        ${this._renderLeaveByBanner()}

        <div class="card-content next-only">
          <div class="next-train-time">
            ${formatTime(nextTrain.scheduled_departure)}
          </div>

          ${this._isMultiDestination && nextTrain.destination ? html`
            <div class="next-train-destination">
              → ${nextTrain.destination}
            </div>
          ` : ''}

          ${nextTrain.expected_departure && nextTrain.expected_departure !== nextTrain.scheduled_departure ? html`
            <div class="next-train-expected">
              Expected: ${formatTime(nextTrain.expected_departure)}
            </div>
          ` : ''}

          <div class="next-train-platform">
            ${formatPlatform(nextTrain.platform)}
          </div>

          <div class="next-train-status ${statusClass}">
            ${statusIcon} ${getStatusText(nextTrain)}
          </div>

          ${this._lb.byTrainId[nextTrain.train_id] ? html`
            <div class="next-train-leave-by">${this._renderLeaveByChipFor(nextTrain)}</div>
          ` : ''}

          ${nextTrain.operator ? html`
            <div class="next-train-operator">
              ${nextTrain.operator}
            </div>
          ` : ''}

          ${nextTrain.calling_points && nextTrain.calling_points.length > 0 ? html`
            <div class="next-train-calling">
              <strong>Calling at:</strong><br>
              ${nextTrain.calling_points.join(', ')}
            </div>
          ` : ''}

          ${showJourneyTime && nextTrain.journey_duration ? html`
            <div class="next-train-journey-time">
              Journey time: ${formatDuration(nextTrain.journey_duration)}${nextTrain.journey_time_approx ? '*' : ''}
            </div>
          ` : ''}

        </div>

        ${this._renderHistoryPanel()}
        ${this._renderDelayRepayPanel()}
        ${this._renderFooter()}
      </ha-card>
    `;
  }

  _renderBoard() {
    const showJourneyTime = this.config.show_journey_time === true;

    return html`
      <ha-card class="departure-board">
        <div class="board-header">
          DEPARTURES  ${this._origin || ''}
        </div>
        ${this._renderDisruptionBanner()}
        ${this._renderLeaveByBanner()}

        <div class="board-content">
          <div class="board-table">
            <div class="board-row board-header-row">
              <span class="col-time">Time</span>
              <span class="col-dest">Dest</span>
              <span class="col-plat">Plat</span>
              <span class="col-status">Status</span>
            </div>

            ${this._trains.map(train => {
              return html`
                <div
                  class="board-row ${getStatusClass(train)}"
                  @click="${() => this._handleTap(train)}"
                  @touchstart="${this._handleTouchStart}"
                  @touchend="${this._handleTouchEnd}"
                  @touchmove="${this._handleTouchMove}"
                >
                  <span class="col-time">
                    ${formatTime(train.scheduled_departure)}
                  </span>
                  <span class="col-dest">
                    ${this._isMultiDestination
                      ? abbreviateStation(train.destination || '')
                      : abbreviateStation(this._destination || '')}
                  </span>
                  <span class="col-plat">
                    ${train.platform || '—'}
                  </span>
                  <span class="col-status">
                    ${getBoardStatus(train)}${showJourneyTime && train.journey_duration ? ` · ${formatDuration(train.journey_duration, true)}${train.journey_time_approx ? '*' : ''}` : ''}
                    ${this._renderLeaveByChipFor(train)}
                  </span>
                </div>
              `;
            })}
          </div>
        </div>

        ${this._renderHistoryPanel()}
        ${this._renderDelayRepayPanel()}
        ${this._renderFooter()}
      </ha-card>
    `;
  }

  // ==================== MULTI-LEG (CONNECTING) JOURNEYS ====================

  _renderMultiLeg() {
    const view = this.config.view || 'full';

    if (view === 'board') {
      return this._renderMultiLegBoard();
    }

    const compactClass = this.config.compact_height ? 'compact-height' : '';
    const rowRenderer = view === 'compact'
      ? (train) => this._renderCompactRow(train)
      : (train) => this._renderTrainRow(train);

    return html`
      <ha-card class="${compactClass}">
        ${this._renderHeader()}
        ${this._renderDisruptionBanner()}
        ${this._renderLeaveByBanner()}
        ${this._renderJourneyInfeasibleBanner()}

        <div class="card-content ${view === 'compact' ? 'compact' : ''}">
          ${this._legs.map((leg, i) => html`
            ${this._renderLegGroup(leg, i, rowRenderer, view)}
            ${i < this._connections.length ? this._renderConnectionRow(this._connections[i]) : ''}
          `)}
        </div>

        ${this._renderHistoryPanel()}
        ${this._renderDelayRepayPanel()}
        ${this._renderFooter()}
      </ha-card>
    `;
  }

  _renderLegGroup(leg, index, rowRenderer, view) {
    const dotClass = getSeverityDotClass(leg.overall_status);
    const trainsToRender = view === 'next-only'
      ? (leg.services[0] ? [leg.services[0]] : [])
      : leg.services;

    return html`
      <div class="destination-group leg-group">
        <div class="destination-group-header leg-group-header">
          <span class="dest-arrow">${index + 1}.</span>
          <span class="dest-name">${leg.origin_name} → ${leg.destination_name}</span>
          <span class="dest-status-dot ${dotClass}" title="${leg.overall_status}"></span>
        </div>
        ${trainsToRender.map(train => rowRenderer(train))}
      </div>
    `;
  }

  _renderConnectionRow(conn) {
    const cls = getConnectionStatusClass(conn.status);
    const icon = getConnectionStatusIcon(conn.status);
    const showDetails = this.config.show_connection_details !== false;

    return html`
      <div class="connection-row ${cls}">
        <ha-icon icon="${icon}" class="connection-icon"></ha-icon>
        <div class="connection-content">
          <span class="connection-station">Change at ${conn.station_name || conn.station}</span>
          ${showDetails ? html`
            <span class="connection-detail">
              ${conn.arrival_time ? `Arr ${formatTime(conn.arrival_time)}` : ''}
              ${conn.connecting_departure ? ` → Dep ${formatTime(conn.connecting_departure)}` : ''}
              ${conn.buffer_minutes != null ? ` (${conn.buffer_minutes}m buffer)` : ''}
            </span>
            ${conn.connecting_summary ? html`<span class="connection-summary">${conn.connecting_summary}</span>` : ''}
          ` : ''}
        </div>
      </div>
    `;
  }

  _renderConnectionBoardRow(conn) {
    const cls = getConnectionStatusClass(conn.status);
    const icon = getConnectionStatusIcon(conn.status);
    const showDetails = this.config.show_connection_details !== false;

    return html`
      <div class="board-row board-connection-row ${cls}">
        <ha-icon icon="${icon}" class="connection-icon"></ha-icon>
        <span>
          Change at ${conn.station_name || conn.station}${showDetails && conn.connecting_summary ? ` — ${conn.connecting_summary}` : ''}
        </span>
      </div>
    `;
  }

  _renderJourneyInfeasibleBanner() {
    if (!this._isMultiLeg || this._journeyFeasible) return '';

    return html`
      <div class="journey-infeasible-banner">
        <ha-icon icon="mdi:alert-octagon" class="disruption-icon"></ha-icon>
        <span>This journey is not currently achievable — a connection will be missed.</span>
      </div>
    `;
  }

  _renderMultiLegBoard() {
    const showJourneyTime = this.config.show_journey_time === true;

    return html`
      <ha-card class="departure-board">
        <div class="board-header">
          DEPARTURES  ${this._origin || ''}
        </div>
        ${this._renderDisruptionBanner()}
        ${this._renderLeaveByBanner()}
        ${this._renderJourneyInfeasibleBanner()}

        <div class="board-content">
          ${this._legs.map((leg, i) => html`
            <div class="board-leg-label">Leg ${i + 1}: ${leg.origin_name} → ${leg.destination_name}</div>
            <div class="board-table">
              <div class="board-row board-header-row">
                <span class="col-time">Time</span>
                <span class="col-dest">Dest</span>
                <span class="col-plat">Plat</span>
                <span class="col-status">Status</span>
              </div>

              ${leg.services.map(train => html`
                <div
                  class="board-row ${getStatusClass(train)}"
                  @click="${() => this._handleTap(train)}"
                  @touchstart="${this._handleTouchStart}"
                  @touchend="${this._handleTouchEnd}"
                  @touchmove="${this._handleTouchMove}"
                >
                  <span class="col-time">
                    ${formatTime(train.scheduled_departure)}
                  </span>
                  <span class="col-dest">
                    ${abbreviateStation(train.destination || leg.destination_name || '')}
                  </span>
                  <span class="col-plat">
                    ${train.platform || '—'}
                  </span>
                  <span class="col-status">
                    ${getBoardStatus(train)}${showJourneyTime && train.journey_duration ? ` · ${formatDuration(train.journey_duration, true)}${train.journey_time_approx ? '*' : ''}` : ''}
                    ${this._renderLeaveByChipFor(train)}
                  </span>
                </div>
              `)}
            </div>
            ${i < this._connections.length ? this._renderConnectionBoardRow(this._connections[i]) : ''}
          `)}
        </div>

        ${this._renderHistoryPanel()}
        ${this._renderDelayRepayPanel()}
        ${this._renderFooter()}
      </ha-card>
    `;
  }

  _renderEmpty(message = 'No trains found', submessage = 'Check your time window or station codes') {
    return html`
      <ha-card>
        ${this._renderHeader()}

        <div class="card-content empty">
          <ha-icon icon="mdi:train-variant" class="empty-icon"></ha-icon>
          <div class="empty-message">${message}</div>
          <div class="empty-submessage">${submessage}</div>
        </div>
      </ha-card>
    `;
  }

  _renderLoading() {
    return html`
      <ha-card>
        ${this._renderHeader()}

        <div class="card-content loading">
          <div class="loading-spinner"></div>
          <div class="loading-message">Loading train information...</div>
        </div>
      </ha-card>
    `;
  }

  // ==================== INTERACTION HANDLERS ====================

  _handleTap(train) {
    const action = this.config.tap_action?.action || 'more-info';

    switch (action) {
      case 'more-info':
        this._showMoreInfo(train);
        break;
      case 'train-details':
        this._showTrainDetails(train);
        break;
      case 'url':
        this._openUrl(train);
        break;
      case 'navigate':
        this._navigate(train);
        break;
      case 'none':
      default:
        break;
    }
  }

  _showMoreInfo(train) {
    const event = new Event('hass-more-info', {
      bubbles: true,
      composed: true,
    });

    // Show more info for the individual train if available, otherwise summary
    const entityId = train?.train_id || this.config.entity;

    event.detail = {
      entityId: entityId
    };

    this.dispatchEvent(event);
  }

  // Context the shared train details dialog needs from this card.
  _getTrainDetailsContext(train) {
    const entity = this._hass?.states?.[train.train_id];
    return {
      entity,
      rawAttrs: entity ? entity.attributes : train,
      leaveBy: this.config.show_leave_by === true ? this._lb.byTrainId[train.train_id] : null,
      originLabel: train.origin || train.origin_name || this._origin || '',
      destLabel: this._isMultiDestination
        ? (train.destination || train.destination_name || '')
        : this._destination,
    };
  }

  _openUrl(train) {
    const url = this.config.tap_action?.url_path;
    if (url) {
      window.open(url, '_blank');
    } else {
      // Default: open National Rail journey planner
      const originCode = this._origin || '';
      const destCode = this._destination || '';
      const journeyUrl = `https://www.nationalrail.co.uk/journey-planner/?from=${originCode}&to=${destCode}`;
      window.open(journeyUrl, '_blank');
    }
  }

  _navigate(train) {
    const path = this.config.tap_action?.navigation_path;
    if (path) {
      window.history.pushState(null, '', path);
      const event = new Event('location-changed', {
        bubbles: true,
        composed: true,
      });
      this.dispatchEvent(event);
    }
  }

  _handleTouchStart(e) {
    const el = e.currentTarget;
    el._pressTimer = setTimeout(() => {
      el._pressTimer = null;
      this._handleHold();
    }, 500);
  }

  _handleTouchEnd(e) {
    const el = e.currentTarget;
    if (el._pressTimer) {
      clearTimeout(el._pressTimer);
      el._pressTimer = null;
    }
  }

  _handleTouchMove(e) {
    const el = e.currentTarget;
    if (el._pressTimer) {
      clearTimeout(el._pressTimer);
      el._pressTimer = null;
    }
  }

  _handleHold() {
    const action = this.config.hold_action?.action || 'refresh';

    if (action === 'refresh') {
      this._refreshData();
    }
  }

  _refreshData() {
    // Force refresh the entity
    if (this._hass) {
      this._hass.callService('homeassistant', 'update_entity', {
        entity_id: this.config.entity
      });

      // Show visual feedback
      this._showRefreshFeedback();
    }
  }

  _showRefreshFeedback() {
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
    if (this._toastElement) {
      this._toastElement.remove();
      this._toastElement = null;
    }

    const toast = document.createElement('div');
    toast.className = 'refresh-toast';
    toast.textContent = 'Refreshing...';
    this.shadowRoot.appendChild(toast);
    this._toastElement = toast;

    this._toastTimer = setTimeout(() => {
      this._toastTimer = null;
      this._toastElement = null;
      if (toast.isConnected) toast.remove();
    }, 2000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stopLeaveByTimer();
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
    if (this._toastElement) {
      this._toastElement.remove();
      this._toastElement = null;
    }
  }

  // ==================== CUSTOM CARD HELPERS ====================

  static getConfigElement() {
    return document.createElement('my-rail-commute-card-editor');
  }

  static getStubConfig() {
    return {
      entity: '', // User must select their entity
      view: 'full',
      show_platform: true,
      show_operator: true,
      show_calling_points: false
    };
  }
}

// Register the card
customElements.define('my-rail-commute-card', MyRailCommuteCard);

// Register with card picker
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'my-rail-commute-card',
  name: 'My Rail Commute Card',
  description: 'Display My Rail Commute departure information in a beautiful station-board interface',
  preview: true,
  documentationURL: 'https://github.com/adamf83/lovelace-my-rail-commute-card',
});

export default MyRailCommuteCard;
