import { LitElement, html, css, nothing } from 'lit';
import { tokens } from './styles/tokens.js';
import { base } from './styles/base.js';
import { normalizeConfig } from './core/config.js';
import { clock } from './core/clock.js';
import { CommuteStore } from './store.js';
import { GestureHandler } from './gestures.js';
import { DelayRepayController } from './delay-repay-controller.js';
import { isClaimable, groupClaimsByService } from './core/delayrepay.js';
import { getRelativeTime } from './core/time.js';
import { liveState } from './core/status.js';
import './components/mrc-header.js';
import './components/mrc-banners.js';
import './components/mrc-hero.js';
import './components/mrc-list.js';
import './components/mrc-line.js';
import './components/mrc-board.js';
import './components/mrc-history.js';
import './components/mrc-delay-repay.js';
import './components/mrc-dialog.js';
import './editor.js'; // bundled: registers the visual editor
import './favourites-card.js'; // registers the favourites card

const VERSION = '2.0.0';
console.info(
  '%c MY-RAIL-COMMUTE-CARD \n%c Version ' + VERSION + ' ',
  'color: cyan; font-weight: bold; background: black',
  'color: white; font-weight: bold; background: dimgray',
);

const CUSTOM_COLOR_VARS = {
  on_time: '--custom-on-time-color',
  minor_delay: '--custom-minor-delay-color',
  major_delay: '--custom-major-delay-color',
  cancelled: '--custom-cancelled-color',
  no_service: '--custom-no-service-color',
};

class MyRailCommuteCard extends LitElement {
  static properties = {
    config: { type: Object },
    _model: { state: true },
    _now: { state: true },
    _showReturn: { state: true },
    _historyOpen: { state: true },
    _selectedId: { state: true },
    _dialogId: { state: true },
    _toast: { state: true },
    _scheme: { state: true },
  };

  static styles = [tokens, base, css`
    ha-card { height: 100%; display: flex; flex-direction: column; overflow: hidden; }
    .body { flex: 1; display: flex; flex-direction: column; min-height: 0; }
    .footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px var(--mrc-pad); border-top: 1px solid var(--mrc-divider); min-height: var(--mrc-touch); }
    .footer .upd { color: var(--mrc-text-2); font-size: calc(0.85rem * var(--mrc-scale)); }
    .footer .acts { display: flex; gap: 8px; margin-left: auto; }
    .badge-btn { position: relative; }
    .badge { position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: var(--mrc-major); color: #fff; font-size: 0.72rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
    .btn[aria-pressed='true'] { border-color: var(--mrc-accent); color: var(--mrc-accent); }
    .toast { position: absolute; left: 50%; bottom: 12px; transform: translateX(-50%); background: var(--mrc-text); color: var(--mrc-surface); padding: 8px 16px; border-radius: 999px; font-weight: 600; z-index: 3; pointer-events: none; }
    ha-card.board { --mrc-surface: #060606; --mrc-surface-2: #1b1300; --mrc-text: #ffb000; --mrc-text-2: #c98a00; --mrc-divider: rgba(255, 176, 0, 0.28); --mrc-accent: #ffb000; --mrc-ok-fg: #ffb000; --mrc-warn-fg: #ffb000; --mrc-major-fg: #ffb000; --mrc-cancel-fg: #ffb000; border-color: rgba(255, 176, 0, 0.35); }
    .loading { display: flex; justify-content: center; padding: 40px; }
    .spinner { width: 32px; height: 32px; border: 3px solid var(--mrc-divider); border-top-color: var(--mrc-accent); border-radius: 50%; animation: spin 0.9s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `];

  constructor() {
    super();
    this.config = null;
    this._store = new CommuteStore();
    this._model = null;
    this._now = clock.now();
    this._showReturn = false;
    this._historyOpen = false;
    this._selectedId = null;
    this._dialogId = null;
    this._toast = '';
    this._scheme = 'dark';
    this._hass = null;
    this._tickTimer = null;
    this._toastTimer = null;
    this._repay = new DelayRepayController(this, () => this._hass, () => this._model && this._model.dr);
    this._gestures = new GestureHandler({
      onTap: (id) => this._runAction(this.config.tap_action || { action: 'more-info' }, id),
      onHold: (id) => this._runAction(this.config.hold_action || { action: 'refresh' }, id),
      onDouble: (id) => this._runAction(this.config.double_tap_action || { action: 'none' }, id),
      hasDouble: () => !!this.config && !!this.config.double_tap_action && this.config.double_tap_action.action !== 'none',
    });
    this._onVisibility = () => { if (!document.hidden) { this._now = clock.now(); this._scheduleTick(); } else this._clearTick(); };
  }

  // ---------------------------------------------------------------- config

  setConfig(config) {
    this.config = normalizeConfig(config);
    const c = this.config;

    // custom status colours -> CSS variables (cleared when removed)
    for (const [key, cssVar] of Object.entries(CUSTOM_COLOR_VARS)) {
      if (c.colors && c.colors[key]) this.style.setProperty(cssVar, c.colors[key]);
      else this.style.removeProperty(cssVar);
    }
    this.setAttribute('font-size', c.font_size);
    this.toggleAttribute('compact-height', c.compact_height === true);
    this.toggleAttribute('no-animations', c.show_animations === false);
    this._updateScheme();
    if (this._hass) this._recompute();
  }

  get hass() { return this._hass; }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this.config) return;
    if (!this._model || this._store.shouldUpdate(old, hass)) this._recompute();
    this._updateScheme();
  }

  _updateScheme() {
    const t = this.config && this.config.theme;
    let scheme;
    if (t === 'light' || t === 'dark') scheme = t;
    else if (this._hass && this._hass.themes && typeof this._hass.themes.darkMode === 'boolean') scheme = this._hass.themes.darkMode ? 'dark' : 'light';
    else scheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    if (scheme !== this._scheme) this._scheme = scheme;
    this.setAttribute('scheme', scheme);
  }

  _recompute() {
    if (!this._hass || !this.config) return;
    if (this._showReturn && !this._store.returnEntityId()) this._showReturn = false;
    const model = this._store.derive(this._hass, this.config, { showReturn: this._showReturn });
    this._now = model.now;
    // keep an open dialog live; close it if the train left the board
    if (this._dialogId && !this._findTrain(model, this._dialogId)) this._dialogId = null;
    this._model = model;
  }

  _heroTrains(model = this._model) {
    return model.isMultiLeg ? ((model.legs[0] && model.legs[0].services) || []) : model.trains;
  }

  _findTrain(model, id) {
    if (!id) return null;
    const flat = model.trains.find((t) => t.train_id === id);
    if (flat) return flat;
    for (const leg of model.legs) {
      const t = leg.services.find((s) => s.train_id === id);
      if (t) return t;
    }
    return null;
  }

  // ---------------------------------------------------------------- lifecycle & timers

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('visibilitychange', this._onVisibility);
    this._now = clock.now();
    this._scheduleTick();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('visibilitychange', this._onVisibility);
    this._clearTick();
    this._gestures.dispose();
    if (this._toastTimer) { clearTimeout(this._toastTimer); this._toastTimer = null; }
  }

  // One minute-aligned timer drives every time-dependent display (countdown,
  // Leave By, line marker, board clock). It only runs while connected and visible.
  _scheduleTick() {
    this._clearTick();
    if (document.hidden) return;
    const n = clock.now();
    const ms = 60000 - (n.getSeconds() * 1000 + n.getMilliseconds()) + 50;
    this._tickTimer = setTimeout(() => { this._tickTimer = null; this._now = clock.now(); this._scheduleTick(); }, ms);
  }

  _clearTick() { if (this._tickTimer) { clearTimeout(this._tickTimer); this._tickTimer = null; } }

  // ---------------------------------------------------------------- sizing

  getCardSize() {
    const view = this.config ? this.config.view : 'hero';
    const n = this._model ? this._model.trains.length : 2;
    switch (view) {
      case 'compact': return 1 + Math.ceil(n * 0.5);
      case 'next-only': return 4;
      case 'board': return 3 + n;
      case 'line': return 8;
      case 'full': return 5 + n;
      default: return 6;
    }
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6, min_rows: 3 };
  }

  getLayoutOptions() { return { grid_columns: 4, grid_rows: 'auto' }; }

  static getConfigElement() { return document.createElement('my-rail-commute-card-editor'); }

  static getStubConfig(hass) {
    const states = (hass && hass.states) || {};
    const entity = Object.keys(states).find((id) => id.startsWith('sensor.') && id.endsWith('_summary') && states[id].attributes && (states[id].attributes.all_trains || states[id].attributes.origin_name)) || '';
    return { entity };
  }

  // ---------------------------------------------------------------- actions

  _runAction(action, trainId) {
    const a = (action && action.action) || 'none';
    const train = this._findTrain(this._model, trainId);
    switch (a) {
      case 'more-info': this._moreInfo((train && train.train_id) || this.config.entity); break;
      case 'train-details': if (train) this._dialogId = train.train_id; break;
      case 'refresh': this._refresh(); break;
      case 'url': this._openUrl(action); break;
      case 'navigate': this._navigate(action); break;
      default: break;
    }
  }

  _moreInfo(entityId) {
    const ev = new Event('hass-more-info', { bubbles: true, composed: true });
    ev.detail = { entityId };
    this.dispatchEvent(ev);
  }

  _openUrl(action) {
    const m = this._model;
    const url = action.url_path || `https://www.nationalrail.co.uk/journey-planner/?from=${encodeURIComponent(m.origin || '')}&to=${encodeURIComponent(m.destination || '')}`;
    window.open(url, '_blank', 'noopener');
  }

  _navigate(action) {
    if (!action.navigation_path) return;
    window.history.pushState(null, '', action.navigation_path);
    const ev = new Event('location-changed', { bubbles: true, composed: true });
    this.dispatchEvent(ev);
  }

  _refresh() {
    if (!this._hass) return;
    this._hass.callService('homeassistant', 'update_entity', { entity_id: this._model ? this._model.activeEntityId : this.config.entity });
    this._toast = 'Refreshing…';
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { this._toast = ''; this._toastTimer = null; }, 2000);
  }

  _onClick(e) {
    const el = (e.composedPath() || []).find((n) => n && n.getAttribute && n.hasAttribute('data-action'));
    if (!el) return;
    this._dispatchAction(el.getAttribute('data-action'), el.dataset);
  }

  _onKeyDown(e) {
    this._gestures.key(e);
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = (e.composedPath() || []).find((n) => n && n.getAttribute && n.hasAttribute('data-action'));
    if (!el || el.tagName === 'BUTTON' || el.tagName === 'A') return; // real buttons click themselves
    e.preventDefault();
    this._dispatchAction(el.getAttribute('data-action'), el.dataset);
  }

  _dispatchAction(action, data) {
    const m = this._model;
    const r = this._repay;
    const findClaim = (key) => {
      const attrs = (m.dr && m.dr.attrs) || {};
      return [...(attrs.claims || []), ...(m.dr.pending || [])].find((c) => c.key === key);
    };
    switch (action) {
      case 'swap': this._showReturn = !this._showReturn; this._selectedId = null; this._recompute(); break;
      case 'open-disruption': if (m.disruption) this._moreInfo(m.disruption.entityId); break;
      case 'open-delay-repay': r.open(); break;
      case 'toggle-delay-repay': r.toggle(); break;
      case 'toggle-history': this._historyOpen = !this._historyOpen; break;
      case 'select-train': this._selectedId = data.id; break;
      case 'dr-details': { const c = findClaim(data.key); if (c) r.toggleDetails(c); break; }
      case 'dr-claim': r.act('mark_delay_repay_claimed', [data.key]); break;
      case 'dr-dismiss': r.act('dismiss_delay_repay', [data.key]); break;
      case 'dr-claim-group': case 'dr-dismiss-group': {
        const attrs = (m.dr && m.dr.attrs) || {};
        const g = groupClaimsByService(attrs.claims || [], m.dr.pending || []).find((x) => x.key === data.group);
        if (!g) break;
        if (action === 'dr-claim-group') r.act('mark_delay_repay_claimed', g.claims.map((c) => c.key));
        else r.act('dismiss_delay_repay', g.claims.concat(g.pending).map((c) => c.key));
        break;
      }
      case 'dr-claim-all': r.actAll('mark_delay_repay_claimed'); break;
      case 'dr-dismiss-all': r.actAll('dismiss_delay_repay'); break;
      default: break;
    }
  }

  // ---------------------------------------------------------------- render

  _tz() { return (this._hass && this._hass.config && this._hass.config.time_zone) || ''; }

  _stateView(icon, title, text) {
    return html`<div class="state" role="status"><ha-icon icon="${icon}"></ha-icon><div class="title">${title}</div><div>${text}</div></div>`;
  }

  _renderBody(m) {
    const cfg = this.config;
    if (m.phase === 'noentity') return this._stateView('mdi:train-variant', 'No entity selected', 'Select a rail commute summary sensor in the card configuration.');
    if (m.phase === 'missing') return this._stateView('mdi:alert-circle-outline', 'Entity not found', `Cannot find entity: ${cfg.entity}`);
    if (m.phase === 'unavailable') return this._stateView('mdi:lan-disconnect', 'Sensor unavailable', 'My Rail Commute is not reporting right now, so no departures are shown.');
    if (m.phase === 'no-disruption') return this._stateView('mdi:check-circle-outline', 'No disruption detected', 'Trains will appear when there is disruption.');

    const trains = this._heroTrains(m);
    if (!trains.length) {
      return m.hasTrainsBeforeFilter
        ? this._stateView('mdi:filter-variant-remove', 'No trains match your filters', 'Adjust hide_on_time_trains or min_delay_to_show.')
        : this._stateView('mdi:train-variant', 'No trains found', 'Check your time window or station codes.');
    }

    const tz = this._tz();
    const vm = { ...m, trains };
    const heroTrain = trains[0];
    const following = trains[1];
    const lb = (t) => (cfg.show_leave_by ? m.leaveBy.byTrainId[t && t.train_id] : null);
    const claimable = (t) => cfg.show_delay_repay === true && t && isClaimable(t, m.dr);
    const historyToggle = cfg.show_history_panel === true;

    const hero = (opts = {}) => html`<mrc-hero .train="${opts.train || heroTrain}" .following="${opts.single ? null : following}" .config="${cfg}" .now="${this._now}"
      .leaveBy="${lb(opts.train || heroTrain)}" .followingLeaveBy="${lb(following)}" .claimable="${claimable(opts.train || heroTrain)}" .followingClaimable="${claimable(following)}"
      .stats="${opts.single || cfg.view === 'full' ? null : m.stats}" .historyToggle="${historyToggle}" .historyOpen="${this._historyOpen}" timeZone="${tz}"
      .showDestination="${m.multiDestination}" .hideFollowing="${cfg.view === 'full' || m.isMultiLeg}"></mrc-hero>`;

    switch (cfg.view) {
      case 'line':
        return html`<mrc-line .model="${vm}" .config="${cfg}" .selectedId="${this._selectedId}" .now="${this._now}"></mrc-line>`;
      case 'board':
        return html`<mrc-board .model="${vm}" .config="${cfg}" .now="${this._now}" timeZone="${tz}"></mrc-board>`;
      case 'compact':
        return html`<mrc-list .model="${vm}" .config="${cfg}" mode="compact" timeZone="${tz}"></mrc-list>`;
      case 'next-only':
        return m.isMultiLeg
          ? html`${m.legs.map((leg, i) => leg.services[0] ? html`<div class="group-head"><span>${i + 1}.</span><span>${leg.origin_name} → ${leg.destination_name}</span></div>${hero({ train: leg.services[0], single: true })}` : nothing)}`
          : hero({ single: true });
      case 'full':
        return html`${hero()}<mrc-list .model="${vm}" .config="${cfg}" mode="full" .skipFirst="${true}" timeZone="${tz}"
          style="${m.multiDestination || m.isMultiLeg ? '' : 'margin-top:-4px'}"></mrc-list>`;
      default: // hero
        return html`${hero()}${m.isMultiLeg ? html`<mrc-list .model="${vm}" .config="${cfg}" mode="full" .skipFirst="${true}" timeZone="${tz}"></mrc-list>` : nothing}`;
    }
  }

  _renderFooter(m, showChipsToggle) {
    const cfg = this.config;
    const showUpdated = cfg.show_last_updated === true;
    const showRepay = cfg.show_delay_repay === true;
    const showHist = cfg.show_history_panel === true && !showChipsToggle;
    if (!showUpdated && !showRepay && !showHist) return nothing;
    const open = this._repay.state.open;
    return html`<div class="footer">
      ${showUpdated ? html`<span class="upd">Last updated: ${getRelativeTime(m.lastUpdated, this._now)}</span>` : html`<span></span>`}
      <div class="acts">
        ${showRepay ? html`<button class="btn icon badge-btn" data-no-gesture data-action="toggle-delay-repay" aria-pressed="${open ? 'true' : 'false'}"
          title="${open ? 'Hide Delay Repay claims' : 'Show Delay Repay claims'}" aria-label="${open ? 'Hide Delay Repay claims' : 'Show Delay Repay claims'}${m.dr.count ? `, ${m.dr.count} to claim` : ''}">
          <ha-icon icon="mdi:cash-refund"></ha-icon>${m.dr.count > 0 ? html`<span class="badge" aria-hidden="true">${m.dr.count > 99 ? '99+' : m.dr.count}</span>` : nothing}</button>` : nothing}
        ${showHist ? html`<button class="btn icon" data-no-gesture data-action="toggle-history" aria-pressed="${this._historyOpen ? 'true' : 'false'}"
          title="${this._historyOpen ? 'Hide reliability history' : 'Show reliability history'}" aria-label="${this._historyOpen ? 'Hide reliability history' : 'Show reliability history'}">
          <ha-icon icon="mdi:chart-line"></ha-icon></button>` : nothing}
      </div></div>`;
  }

  _renderDialog(m) {
    const t = this._findTrain(m, this._dialogId);
    if (!t) return nothing;
    const entity = this._hass && this._hass.states && this._hass.states[t.train_id];
    const cfg = this.config;
    const leg = m.legs.find((l) => l.services.some((s) => s.train_id === t.train_id));
    return html`<mrc-dialog .train="${t}" .now="${this._now}" timeZone="${this._tz()}" variant="${cfg.view === 'board' ? 'board' : ''}"
      .context="${{
        originLabel: t.origin || t.origin_name || (leg && leg.origin_name) || m.origin,
        destLabel: m.multiDestination ? (t.destination || t.destination_name || '') : ((leg && leg.destination_name) || m.destination),
        rawAttrs: entity ? entity.attributes : t,
        leaveBy: cfg.show_leave_by === true ? m.leaveBy.byTrainId[t.train_id] : null,
        hasHistory: !!entity,
      }}"
      @mrc-close="${() => { this._dialogId = null; }}"
      @mrc-history="${() => { const id = t.train_id; this._dialogId = null; this._moreInfo(id); }}"></mrc-dialog>`;
  }

  render() {
    if (!this.config) return nothing;
    const m = this._model;
    const cfg = this.config;
    if (!m) return html`<ha-card><div class="loading" role="status" aria-label="Loading"><div class="spinner"></div></div></ha-card>`;

    const ready = m.phase === 'ready';
    const isBoard = cfg.view === 'board' && ready;
    const trains = ready ? this._heroTrains(m) : [];
    const chipsVisible = ready && cfg.view === 'hero' && !!m.stats && cfg.show_reliability_chips !== false && trains.length > 0;
    const live = liveState({ lastUpdated: m.lastUpdated, nextUpdate: this._model && this._hass && this._hass.states[m.activeEntityId] && this._hass.states[m.activeEntityId].attributes.next_update, available: ready || m.phase === 'no-disruption' }, this._now);

    return html`
      <ha-card class="${isBoard ? 'board' : ''}" @pointerdown="${this._gestures.down}" @pointermove="${this._gestures.move}" @pointerup="${this._gestures.up}"
        @pointercancel="${this._gestures.cancel}" @pointerleave="${this._gestures.cancel}" @click="${this._onClick}" @keydown="${this._onKeyDown}">
        ${cfg.show_header !== false && !isBoard ? html`<mrc-header title="${cfg.title || ''}" origin="${m.origin}" destination="${m.destination}"
          .multiDestination="${m.multiDestination}" .showRoute="${cfg.show_route !== false}" .canSwap="${!!m.returnEntityId}" .swapped="${m.showingReturn}" .live="${live}"></mrc-header>` : nothing}
        ${ready ? html`<mrc-banners .disruption="${m.disruption}" .infeasible="${m.isMultiLeg && !m.journeyFeasible}"
          .leaveBy="${cfg.show_leave_by ? m.leaveBy.next : null}" .repayCount="${cfg.show_delay_repay ? m.dr.count : 0}" .now="${this._now}" timeZone="${this._tz()}"></mrc-banners>` : nothing}
        <div class="body">${this._renderBody(m)}</div>
        ${ready && this._historyOpen && cfg.show_history_panel ? html`<mrc-history .breakdown="${m.history}" .stats="${m.stats}" .bands="${cfg.history_bands}" .days="${cfg.history_days}"></mrc-history>` : nothing}
        ${ready && cfg.show_delay_repay && this._repay.state.open ? html`<mrc-delay-repay .dr="${m.dr}" .state="${this._repay.state}"></mrc-delay-repay>` : nothing}
        ${ready ? this._renderFooter(m, chipsVisible) : nothing}
        ${this._toast ? html`<div class="toast" role="status">${this._toast}</div>` : nothing}
      </ha-card>
      ${ready ? this._renderDialog(m) : nothing}
    `;
  }
}

customElements.define('my-rail-commute-card', MyRailCommuteCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'my-rail-commute-card',
  name: 'My Rail Commute Card',
  description: 'Do I need to leave now? Live UK rail departures, a countdown, route map, departure board and reliability history.',
  preview: true,
  documentationURL: 'https://github.com/adamf83/lovelace-my-rail-commute-card',
});

export default MyRailCommuteCard;
