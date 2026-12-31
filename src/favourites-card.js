import { LitElement, html, css, nothing } from 'lit';
import { tokens } from './styles/tokens.js';
import { base } from './styles/base.js';
import { normalizeConfig } from './core/config.js';
import { clock } from './core/clock.js';
import { baseName, leaveByFavouriteEntityId } from './core/entities.js';
import { normalizeTrains } from './core/trains.js';
import { describeStatus } from './core/status.js';
import { parseLeaveBy } from './core/leaveby.js';
import { pickHeroFavourite } from './core/favourites.js';
import { GestureHandler } from './gestures.js';
import './components/mrc-train-row.js';
import './components/mrc-hero.js';
import './components/mrc-dialog.js';
import './favourites-editor.js';

/**
 * Favourite trains card: a separate card type reading the `favourite_trains`
 * attribute of a summary sensor. v2 look, same states as v1 (upcoming,
 * departed, cancelled, later today, not running) and the shared details dialog.
 */
const STATIC = {
  departed: { kind: 'no-service', icon: 'mdi:train-car', label: 'Departed' },
  scheduled: { kind: 'no-service', icon: 'mdi:clock-outline', label: 'Later today' },
  not_running: { kind: 'no-service', icon: 'mdi:train-variant', label: 'Not running' },
};

export function describeFavourite(fav) {
  const delay = Number(fav.delay_minutes) || 0;
  if (fav.state === 'departed') {
    return { ...STATIC.departed, label: delay > 0 ? `Departed (${delay} min late)` : 'Departed' };
  }
  if (STATIC[fav.state]) return STATIC[fav.state];
  if (fav.state === 'cancelled') return describeStatus({ is_cancelled: true });
  if (fav.state === 'upcoming') return describeStatus({ delay_minutes: delay, expected_departure: fav.expected_departure, scheduled_departure: fav.scheduled_departure });
  return STATIC.not_running;
}

class MyRailCommuteFavouritesCard extends LitElement {
  static properties = {
    hass: { type: Object },
    config: { type: Object },
    _dialogKey: { state: true },
    _now: { state: true },
    _scheme: { state: true },
  };

  static styles = [tokens, base, css`
    ha-card { overflow: hidden; }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: var(--mrc-pad); padding-bottom: 8px; }
    .head h2 { margin: 0; font-size: calc(1.15rem * var(--mrc-scale)); font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .head .route { color: var(--mrc-text-2); font-size: calc(0.95rem * var(--mrc-scale)); }
    mrc-train-row.muted { opacity: 0.72; }
    .list { padding-bottom: 8px; }
  `];

  constructor() {
    super();
    this._dialogKey = null;
    this._now = clock.now();
    this._scheme = 'dark';
    this._timer = null;
    this._gestures = new GestureHandler({
      onTap: (key) => this._tap(key),
      onHold: () => this._hold(),
      onDouble: () => {},
      hasDouble: () => false,
    });
  }

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    this.config = {
      ...normalizeConfig({ ...config, view: 'compact' }),
      show_leave_by: config.show_leave_by === true,
      show_calling_points: config.show_calling_points === true,
      show_journey_time: config.show_journey_time === true,
      entity: config.entity,
      view: config.view === 'hero' ? 'hero' : 'list',
      title: config.title,
      tap_action: config.tap_action,
      hold_action: config.hold_action,
    };
    this.setAttribute('font-size', this.config.font_size);
    this._applyScheme();
  }

  set hass(h) { const o = this._hass; this._hass = h; this.requestUpdate('hass', o); this._applyScheme(); }
  get hass() { return this._hass; }

  _applyScheme() {
    const t = this.config && this.config.theme;
    const dark = this._hass && this._hass.themes && typeof this._hass.themes.darkMode === 'boolean' ? this._hass.themes.darkMode : true;
    const scheme = t === 'light' || t === 'dark' ? t : (dark ? 'dark' : 'light');
    this.setAttribute('scheme', scheme);
  }

  connectedCallback() {
    super.connectedCallback();
    const tick = () => {
      const n = clock.now();
      this._timer = setTimeout(() => { this._now = clock.now(); tick(); }, 60000 - (n.getSeconds() * 1000 + n.getMilliseconds()) + 50);
    };
    tick();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._timer) { clearTimeout(this._timer); this._timer = null; }
    this._gestures.dispose();
  }

  getCardSize() { return 1 + ((this._favs() || []).length || 1); }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6, min_rows: 2 }; }
  static getConfigElement() { return document.createElement('my-rail-commute-favourites-card-editor'); }
  static getStubConfig() { return { entity: '', title: 'Favourite trains' }; }

  _entity() { return this.hass && this.config && this.config.entity ? this.hass.states[this.config.entity] || null : null; }
  _favs() { const f = this._entity() && this._entity().attributes.favourite_trains; return Array.isArray(f) ? f : null; }
  _base() { return baseName(this.config.entity); }
  _tz() { return (this.hass && this.hass.config && this.hass.config.time_zone) || ''; }

  _train(fav) {
    const [t] = normalizeTrains([{ ...fav, is_cancelled: fav.state === 'cancelled' }], this._base());
    const id = `sensor.${this._base()}_favourite_${String(fav.scheduled_departure).replace(':', '_')}`;
    t.train_id = this.hass.states[id] ? id : `fav:${fav.scheduled_departure}`;
    return t;
  }

  _leaveBy(fav) {
    if (this.config.show_leave_by !== true || (fav.state !== 'upcoming' && fav.state !== 'scheduled')) return null;
    return parseLeaveBy(this.hass.states[leaveByFavouriteEntityId(this._base(), fav.scheduled_departure)]);
  }

  _moreInfo(id) {
    const ev = new Event('hass-more-info', { bubbles: true, composed: true });
    ev.detail = { entityId: id };
    this.dispatchEvent(ev);
  }

  _tap(key) {
    const a = (this.config.tap_action && this.config.tap_action.action) || 'train-details';
    const fav = (this._favs() || []).find((f) => `fav:${f.scheduled_departure}` === key || this._train(f).train_id === key);
    if (a === 'train-details' && fav) this._dialogKey = fav.scheduled_departure;
    else if (a === 'more-info') this._moreInfo((fav && this._train(fav).train_id.startsWith('sensor.') && this._train(fav).train_id) || this.config.entity);
    else if (a === 'url' && this.config.tap_action.url_path) window.open(this.config.tap_action.url_path, '_blank', 'noopener');
    else if (a === 'navigate' && this.config.tap_action.navigation_path) {
      window.history.pushState(null, '', this.config.tap_action.navigation_path);
      this.dispatchEvent(new Event('location-changed', { bubbles: true, composed: true }));
    }
  }

  _hold() {
    const a = (this.config.hold_action && this.config.hold_action.action) || 'refresh';
    if (a === 'refresh') this.hass.callService('homeassistant', 'update_entity', { entity_id: this.config.entity });
    else if (a === 'more-info') this._moreInfo(this.config.entity);
  }

  _dialog(attrs) {
    const fav = (this._favs() || []).find((f) => f.scheduled_departure === this._dialogKey);
    if (!fav) { this._dialogKey = null; return nothing; }
    const t = this._train(fav);
    const entity = this.hass.states[t.train_id];
    const hidden = ['state', 'train_id', 'journey_duration', 'journey_time_approx', 'destination'];
    const raw = Object.fromEntries(Object.entries(entity ? entity.attributes : t).filter(([k]) => !hidden.includes(k)));
    return html`<mrc-dialog .train="${t}" .now="${this._now}" timeZone="${this._tz()}" .variant="${''}"
      .context="${{ originLabel: attrs.origin_name || '', destLabel: attrs.destination_name || t.destination || '', rawAttrs: raw, leaveBy: this._leaveBy(fav), hasHistory: !!entity }}"
      @mrc-close="${() => { this._dialogKey = null; }}"
      @mrc-history="${() => { const id = t.train_id; this._dialogKey = null; this._moreInfo(id); }}"></mrc-dialog>`;
  }

  _shell(content, attrs = {}) {
    const c = this.config;
    const route = attrs.origin_name && attrs.destination_name ? `${attrs.origin_name} → ${attrs.destination_name}` : '';
    return html`<ha-card @pointerdown="${this._gestures.down}" @pointermove="${this._gestures.move}" @pointerup="${this._gestures.up}"
        @pointercancel="${this._gestures.cancel}" @pointerleave="${this._gestures.cancel}" @keydown="${(e) => this._gestures.key(e)}">
      ${c.show_header !== false ? html`<div class="head"><h2><ha-icon icon="mdi:star"></ha-icon>${c.title || 'Favourite trains'}</h2>${route && c.show_route !== false ? html`<span class="route">${route}</span>` : nothing}</div>` : nothing}
      ${content}
    </ha-card>${this._dialogKey ? this._dialog(attrs) : nothing}`;
  }

  render() {
    if (!this.config) return nothing;
    if (!this.config.entity) return this._shell(html`<div class="state"><ha-icon icon="mdi:star-outline"></ha-icon><div class="title">No entity selected</div><div>Select a My Rail Commute summary sensor in the card configuration.</div></div>`);
    const entity = this._entity();
    if (!entity) return this._shell(html`<div class="state"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><div class="title">Entity not found</div><div>Cannot find entity: ${this.config.entity}</div></div>`);
    const favs = this._favs();
    if (!favs || !favs.length) {
      return this._shell(html`<div class="state"><ha-icon icon="mdi:star-outline"></ha-icon><div class="title">No favourite trains yet</div>
        <div>Add departure times under <b>Configure</b> on the My Rail Commute integration (needs a version with favourite trains).</div></div>`, entity.attributes);
    }
    const attrs = entity.attributes;
    const cfg = this.config;
    let heroEntry = null;
    if (cfg.view === 'hero') {
      heroEntry = pickHeroFavourite(favs.map((fav) => ({ fav, train: this._train(fav), leaveBy: this._leaveBy(fav) })), this._now, { showLeaveBy: cfg.show_leave_by === true });
    }
    const hero = cfg.view !== 'hero' ? nothing : heroEntry
      ? html`<mrc-hero .train="${heroEntry.train}" .following="${null}" .hideFollowing="${true}" .config="${cfg}" .now="${this._now}" .leaveBy="${heroEntry.leaveBy}"
          .stats="${null}" .claimable="${false}" timeZone="${this._tz()}" .showDestination="${!!(heroEntry.fav.destination && heroEntry.fav.destination !== attrs.destination_name)}"></mrc-hero>`
      : html`<div class="state" role="status"><ha-icon icon="mdi:check-all"></ha-icon><div class="title">No more favourites today</div><div>Your favourite trains have all gone or aren't running.</div></div>`;
    const rows = heroEntry ? favs.filter((f) => f !== heroEntry.fav) : favs;
    return this._shell(html`${hero}<div class="list">${rows.map((fav) => {
      const t = this._train(fav);
      const st = describeFavourite(fav);
      const live = fav.state === 'upcoming' || fav.state === 'cancelled';
      const showDest = fav.destination && fav.destination !== attrs.destination_name;
      return html`<mrc-train-row class="${live ? '' : 'muted'}" .train="${{ ...t, platform: live || fav.platform ? t.platform : '' }}" .statusOverride="${live ? null : st}"
        .config="${{ ...cfg, show_platform: cfg.show_platform !== false && (live || !!fav.platform), show_delay_repay: false }}"
        .leaveBy="${this._leaveBy(fav)}" .showDestination="${!!showDest}" mode="full" timeZone="${this._tz()}"></mrc-train-row>`;
    })}</div>`, attrs);
  }
}

customElements.define('my-rail-commute-favourites-card', MyRailCommuteFavouritesCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'my-rail-commute-favourites-card',
  name: 'My Rail Commute Favourites Card',
  description: 'Your favourite daily trains from My Rail Commute, including after they have departed',
  preview: false,
  documentationURL: 'https://github.com/adamf83/lovelace-my-rail-commute-card',
});

export default MyRailCommuteFavouritesCard;
