import { resolveDelayRepayEntryId } from './core/delayrepay-actions.js';
import { keysForBulk } from './core/delayrepay.js';

const errText = (err) => (err && err.message) ? err.message : 'unknown error';
const verb = (service) => (service === 'dismiss_delay_repay' ? 'dismiss' : 'mark as claimed');
const NO_ENTRY = 'Could not find the commute\'s config entry. Update the My Rail Commute integration to the latest version.';

/**
 * Delay Repay panel state and service calls. A ReactiveController-shaped helper:
 * the host re-renders via `host.requestUpdate()` whenever `state` is replaced.
 */
export class DelayRepayController {
  constructor(host, getHass, getDr) {
    this.host = host;
    this._getHass = getHass;
    this._getDr = getDr;
    this.state = { open: false, busy: new Set(), allBusy: null, expanded: new Set(), details: {}, error: '' };
  }

  _set(patch) { this.state = { ...this.state, ...patch }; this.host.requestUpdate(); }

  toggle() { this._set({ open: !this.state.open, error: '' }); }
  open() { if (!this.state.open) this._set({ open: true, error: '' }); }
  close() { if (this.state.open) this._set({ open: false }); }

  _entryId() { return resolveDelayRepayEntryId(this._getDr(), this._getHass()); }

  async act(service, keys) {
    const hass = this._getHass();
    const todo = keys.filter((k) => !this.state.busy.has(k));
    if (!hass || !todo.length) return;
    const entryId = this._entryId();
    if (!entryId) { this._set({ error: NO_ENTRY }); return; }
    this._set({ error: '', busy: new Set([...this.state.busy, ...todo]) });
    try {
      await hass.callService('my_rail_commute', service, { entry_id: entryId, journeys: todo });
    } catch (err) {
      this._set({ error: `Could not ${verb(service)}${todo.length > 1 ? ' all' : ''}: ${errText(err)}` });
    } finally {
      const next = new Set(this.state.busy);
      todo.forEach((k) => next.delete(k));
      this._set({ busy: next });
    }
  }

  /** Whole commute: fetch every outstanding key from the integration first (the attribute is capped at 30). */
  async actAll(service) {
    const hass = this._getHass();
    if (!hass || this.state.allBusy) return;
    const entryId = this._entryId();
    if (!entryId) { this._set({ error: NO_ENTRY }); return; }
    this._set({ error: '', allBusy: service });
    try {
      const res = await hass.callWS({
        type: 'call_service', domain: 'my_rail_commute', service: 'get_delay_repay_claims',
        service_data: { entry_id: entryId, include_handled: service === 'dismiss_delay_repay' },
        return_response: true,
      });
      const all = res && res.response && Array.isArray(res.response.claims) ? res.response.claims : [];
      const keys = keysForBulk(all, service);
      if (keys.length) await hass.callService('my_rail_commute', service, { entry_id: entryId, journeys: keys });
    } catch (err) {
      this._set({ error: `Could not ${verb(service)} all: ${errText(err)}` });
    } finally {
      this._set({ allBusy: null });
    }
  }

  async toggleDetails(claim) {
    const expanded = new Set(this.state.expanded);
    if (expanded.has(claim.key)) { expanded.delete(claim.key); this._set({ expanded }); return; }
    expanded.add(claim.key);
    this._set({ expanded });
    await this._fetchDetails(claim); // refetch on every open: a live journey keeps changing
  }

  async _fetchDetails(claim) {
    const hass = this._getHass();
    const entryId = this._entryId();
    const setDetail = (d) => this._set({ details: { ...this.state.details, [claim.key]: d } });
    if (!hass || !entryId) { setDetail({ status: 'error', claim, error: 'Could not find the commute\'s config entry.' }); return; }
    const prev = this.state.details[claim.key];
    setDetail({ status: 'loading', claim: (prev && prev.claim) || claim });
    try {
      const res = await hass.callWS({
        type: 'call_service', domain: 'my_rail_commute', service: 'get_delay_repay_claims',
        service_data: { entry_id: entryId, journeys: [claim.key] }, return_response: true,
      });
      const full = res && res.response && Array.isArray(res.response.claims) ? res.response.claims.find((c) => c.key === claim.key) : null;
      setDetail({ status: 'ready', claim: full || claim });
    } catch (err) {
      setDetail({ status: 'error', claim, error: `Could not load service details: ${errText(err)}` });
    }
  }
}
