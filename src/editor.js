import { LitElement, html, css } from 'lit';

class MyRailCommuteCardEditor extends LitElement {
  static get properties() {
    return {
      hass: { type: Object },
      _config: { type: Object }
    };
  }

  static get styles() {
    return css`
      .card-config {
        padding: 16px;
      }

      .option {
        margin-bottom: 16px;
      }

      .option-label {
        font-weight: 500;
        margin-bottom: 4px;
      }

      .section-header {
        font-size: 1.1rem;
        font-weight: 600;
        margin: 24px 0 12px 0;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--divider-color);
      }

      .section-header:first-child {
        margin-top: 0;
      }

      ha-textfield {
        width: 100%;
      }

      .native-select-label {
        display: block;
        font-size: 0.75rem;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
      }

      .native-select-container {
        position: relative;
        width: 100%;
      }

      .native-select-container select {
        width: 100%;
        height: 56px;
        padding: 0 36px 0 16px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.38));
        border-radius: 4px;
        background: transparent;
        color: var(--primary-text-color);
        font-size: 1rem;
        font-family: inherit;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        box-sizing: border-box;
      }

      .native-select-container select:hover {
        border-color: var(--primary-text-color);
      }

      .native-select-container select:focus {
        outline: none;
        border-color: var(--primary-color);
        border-width: 2px;
        padding: 0 35px 0 15px;
      }

      .native-select-container::after {
        content: '';
        position: absolute;
        right: 13px;
        top: 50%;
        transform: translateY(-50%);
        width: 0;
        height: 0;
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-top: 6px solid var(--secondary-text-color, rgba(0,0,0,0.54));
        pointer-events: none;
      }

      .switches {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .switch-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
      }

      .switch-label {
        flex: 1;
        cursor: pointer;
        color: var(--primary-text-color);
      }

      .info {
        font-size: 0.9rem;
        color: var(--secondary-text-color);
        margin-top: 4px;
      }
    `;
  }

  _labelClicked(e) {
    e.currentTarget.parentElement?.querySelector("ha-switch")?.click();
  }

  setConfig(config) {
    this._config = { ...config }; // Create a copy to ensure reactivity
    this.requestUpdate(); // Force re-render
  }

  set hass(hass) {
    this._hass = hass;
    this.requestUpdate(); // Force re-render when hass changes
  }

  get hass() {
    return this._hass;
  }

  // Filter entities to show rail commute summary sensors
  // Shows entities from my_rail_commute integration OR entities matching naming patterns
  _filterSummaryEntities(entity) {
    // Check if entity is from my_rail_commute integration
    const entityInfo = this._hass.states[entity.entity_id];
    if (entityInfo?.attributes?.integration === 'my_rail_commute') {
      return true;
    }

    // Fallback: Check entity ID patterns for compatible sensors
    const entityId = entity.entity_id.toLowerCase();
    return entityId.endsWith('_summary') ||
           entityId.includes('commute') ||
           entityId.includes('rail') ||
           entityId.includes('train');
  }

  render() {
    if (!this._hass || !this._config) {
      return html``;
    }

    return html`
      <div class="card-config">
        <!-- Basic Configuration -->
        <div class="section-header">Basic Configuration</div>

        <div class="option">
          <ha-entity-picker
            label="Summary Entity (Required)"
            .hass=${this._hass}
            .value=${this._config.entity || ''}
            .includeDomains=${['sensor']}
            .entityFilter=${this._filterSummaryEntities.bind(this)}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="info">Select your My Rail Commute summary sensor (from my_rail_commute integration)</div>
        </div>

        <div class="option">
          <ha-textfield
            label="Title (Optional)"
            .value=${this._config.title || ''}
            @input=${this._titleChanged}
          ></ha-textfield>
        </div>

        <!-- View & Display -->
        <div class="section-header">View & Display</div>

        <div class="option">
          <span class="native-select-label">View Mode</span>
          <div class="native-select-container">
            <select @change=${this._viewChanged}>
              <option value="hero" ?selected=${(this._config.view || 'hero') === 'hero'}>Hero (countdown)</option>
              <option value="line" ?selected=${(this._config.view || 'hero') === 'line'}>Line (route map)</option>
              <option value="board" ?selected=${(this._config.view || 'hero') === 'board'}>Departure Board</option>
              <option value="compact" ?selected=${(this._config.view || 'hero') === 'compact'}>Compact</option>
              <option value="next-only" ?selected=${(this._config.view || 'hero') === 'next-only'}>Next Train Only</option>
              <option value="full" ?selected=${(this._config.view || 'hero') === 'full'}>Full (hero + all trains)</option>
            </select>
          </div>
          <div class="info">Choose how to display train information</div>
        </div>

        <div class="option">
          <span class="native-select-label">Theme</span>
          <div class="native-select-container">
            <select @change=${this._themeChanged}>
              <option value="auto" ?selected=${(this._config.theme || 'auto') === 'auto'}>Auto (Follow HA Theme)</option>
              <option value="light" ?selected=${(this._config.theme || 'auto') === 'light'}>Light</option>
              <option value="dark" ?selected=${(this._config.theme || 'auto') === 'dark'}>Dark</option>
            </select>
          </div>
        </div>

        <div class="option">
          <span class="native-select-label">Font Size</span>
          <div class="native-select-container">
            <select @change=${this._fontSizeChanged}>
              <option value="small" ?selected=${(this._config.font_size || 'medium') === 'small'}>Small</option>
              <option value="medium" ?selected=${(this._config.font_size || 'medium') === 'medium'}>Medium</option>
              <option value="large" ?selected=${(this._config.font_size || 'medium') === 'large'}>Large</option>
            </select>
          </div>
        </div>

        <!-- Display Options -->
        <div class="section-header">Display Options</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_header !== false}
              @change=${this._toggleChanged('show_header')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Card Header</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_route !== false}
              @change=${this._toggleChanged('show_route')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Route Information</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_last_updated === true}
              @change=${this._toggleChanged('show_last_updated')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Last Updated Time</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.platform_change_highlight !== false}
              @change=${this._toggleChanged('platform_change_highlight')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Highlight Platform Changes</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_reliability_chips !== false}
              @change=${this._toggleChanged('show_reliability_chips')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Reliability Chips (hero)</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_platform !== false}
              @change=${this._toggleChanged('show_platform')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Platform Numbers</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_operator !== false}
              @change=${this._toggleChanged('show_operator')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Train Operator</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_calling_points === true}
              @change=${this._toggleChanged('show_calling_points')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Calling Points</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_delay_reason !== false}
              @change=${this._toggleChanged('show_delay_reason')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Delay Reasons</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_journey_time === true}
              @change=${this._toggleChanged('show_journey_time')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Journey Time</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.status_icons !== false}
              @change=${this._toggleChanged('status_icons')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Status Icons</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.compact_height === true}
              @change=${this._toggleChanged('compact_height')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Compact Height Mode</span>
          </div>

          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_animations !== false}
              @change=${this._toggleChanged('show_animations')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Animations</span>
          </div>

          ${this._isMultiDestinationSensor() ? html`
            <div class="switch-row">
              <ha-switch
                .checked=${this._config.group_by_destination !== false}
                @change=${this._toggleChanged('group_by_destination')}
              ></ha-switch>
              <span class="switch-label" @click=${this._labelClicked}>Group Trains by Destination</span>
            </div>
          ` : ''}

          ${this._isMultiLegSensor() ? html`
            <div class="switch-row">
              <ha-switch
                .checked=${this._config.show_connection_details !== false}
                @change=${this._toggleChanged('show_connection_details')}
              ></ha-switch>
              <span class="switch-label" @click=${this._labelClicked}>Show Connection Details</span>
            </div>

            <div class="switch-row">
              <ha-switch
                .checked=${this._config.show_non_catchable_indicator !== false}
                @change=${this._toggleChanged('show_non_catchable_indicator')}
              ></ha-switch>
              <span class="switch-label" @click=${this._labelClicked}>Show Non-Catchable Train Indicator</span>
            </div>
          ` : ''}

        </div>

        <!-- Filtering Options -->
        <div class="section-header">Filtering Options</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${this._config.hide_on_time_trains === true}
              @change=${this._toggleChanged('hide_on_time_trains')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Hide On-Time Trains</span>
          </div>
        </div>

        <div class="option">
          <ha-textfield
            label="Minimum Delay to Show (minutes)"
            type="number"
            min="0"
            .value=${this._config.min_delay_to_show || 0}
            @input=${this._minDelayChanged}
          ></ha-textfield>
          <div class="info">Only show trains delayed by at least this many minutes (0 = show all)</div>
        </div>

        <div class="option">
          <ha-textfield
            label="Max Calling Points to Display"
            type="number"
            min="1"
            max="20"
            .value=${this._config.max_calling_points || 3}
            @input=${this._maxCallingPointsChanged}
          ></ha-textfield>
        </div>

        <!-- Historical Reliability -->
        <div class="section-header">Historical Reliability</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_history_panel === true}
              @change=${this._toggleChanged('show_history_panel')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show History Panel</span>
          </div>
        </div>

        <div class="info">When enabled, a chart-line button appears in the footer. Tap it to expand a panel showing on-time % KPIs and a colour-coded day-by-day timeline.</div>

        ${this._config.show_history_panel ? html`
          <div class="option" style="margin-top: 12px;">
            <span class="native-select-label">History Window</span>
            <div class="native-select-container">
              <select @change=${this._historyDaysChanged}>
                <option value="7" ?selected=${(this._config.history_days || 7) === 7}>Last 7 days</option>
                <option value="14" ?selected=${(this._config.history_days || 7) === 14}>Last 14 days</option>
                <option value="30" ?selected=${(this._config.history_days || 7) === 30}>Last 30 days</option>
              </select>
            </div>
            <div class="info">Number of days shown in the heat grid.</div>
          </div>
          <div class="option">
            <ha-textfield label="Good band: on-time % at or above" type="number" min="1" max="100" step="0.5"
              .value=${String(this._config.history_bands?.good ?? 99)} @input=${this._bandChanged('good')}></ha-textfield>
          </div>
          <div class="option">
            <ha-textfield label="OK band: on-time % at or above" type="number" min="1" max="100" step="0.5"
              .value=${String(this._config.history_bands?.ok ?? 95)} @input=${this._bandChanged('ok')}></ha-textfield>
            <div class="info">Days below the OK band are marked as poor. Defaults 99 and 95.</div>
          </div>
        ` : ''}

        <!-- Delay Repay -->
        <div class="section-header">Delay Repay</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_delay_repay === true}
              @change=${this._toggleChanged('show_delay_repay')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Delay Repay Claims</span>
          </div>
        </div>

        <div class="info">When enabled, a cash-refund button with a badge appears in the footer, and late or cancelled trains get a "Claim" chip. Tap the button to review unclaimed journeys and mark them claimed or dismissed. Requires "Track Delay Repay claims" to be turned on in the integration options.</div>

        <!-- Leave By -->
        <div class="section-header">Leave By</div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${this._config.show_leave_by === true}
              @change=${this._toggleChanged('show_leave_by')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Show Leave By times</span>
          </div>
        </div>

        ${this._config.show_leave_by === true ? html`<div class="switches"><div class="switch-row">
            <ha-switch .checked=${this._config.leave_by_countdown !== false} @change=${this._toggleChanged('leave_by_countdown')}></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Count down to Leave By (hero ring)</span>
          </div></div>` : ''}

        <div class="info">When enabled, a banner shows when you need to leave for the next train you can catch, with a countdown, and each train gets a "Leave by" chip. Requires "Leave by" to be turned on in the integration options.</div>

        <!-- Hero & Line -->
        <div class="section-header">Hero & Line</div>

        <div class="option">
          <ha-textfield label="Warn when the next train is more than (minutes) later" type="number" min="5" max="240"
            .value=${String(this._config.long_gap_minutes ?? 30)} @input=${this._longGapChanged}></ha-textfield>
        </div>

        <div class="option">
          <ha-textfield label="Line view: extra stops to highlight (comma separated)"
            .value=${(this._config.line_highlight_stops || []).join(', ')} @input=${this._highlightChanged}></ha-textfield>
          <div class="info">Interchanges and other stops to emphasise on the route map, e.g. East Croydon. Origin, destination and connection stations are always highlighted.</div>
        </div>

        <!-- Advanced Options -->
        <div class="section-header">Advanced Options</div>

        <div class="option">
          <ha-entity-picker
            label="Status Sensor (Optional)"
            .hass=${this._hass}
            .value=${this._config.status_entity || ''}
            .includeDomains=${['sensor']}
            @value-changed=${this._statusEntityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="info">Sensor whose state drives the disruption banner. Expected states: Normal, Minor Delays, Major Delays, Severe Disruption, Critical. Auto-discovered from the summary entity name if not set.</div>
        </div>

        <div class="switches">
          <div class="switch-row">
            <ha-switch
              .checked=${this._config.only_show_disrupted === true}
              @change=${this._toggleChanged('only_show_disrupted')}
            ></ha-switch>
            <span class="switch-label" @click=${this._labelClicked}>Only Show When Disrupted</span>
          </div>
        </div>

        <div class="option">
          <ha-textfield
            label="Auto Refresh Interval (seconds)"
            type="number"
            min="10"
            max="600"
            .value=${this._config.refresh_interval || 60}
            @input=${this._refreshIntervalChanged}
          ></ha-textfield>
        </div>

        <!-- Tap Actions -->
        <div class="section-header">Interaction</div>

        <div class="option">
          <span class="native-select-label">Tap Action</span>
          <div class="native-select-container">
            <select @change=${this._tapActionChanged}>
              <option value="more-info" ?selected=${(this._config.tap_action?.action || 'more-info') === 'more-info'}>Show More Info</option>
              <option value="train-details" ?selected=${(this._config.tap_action?.action || 'more-info') === 'train-details'}>Train Details</option>
              <option value="url" ?selected=${(this._config.tap_action?.action || 'more-info') === 'url'}>Open URL</option>
              <option value="navigate" ?selected=${(this._config.tap_action?.action || 'more-info') === 'navigate'}>Navigate</option>
              <option value="none" ?selected=${(this._config.tap_action?.action || 'more-info') === 'none'}>None</option>
            </select>
          </div>
        </div>

        ${this._config.tap_action?.action === 'url' ? html`
          <div class="option">
            <ha-textfield
              label="URL Path"
              .value=${this._config.tap_action?.url_path || ''}
              @input=${this._urlPathChanged}
            ></ha-textfield>
          </div>
        ` : ''}

        ${this._config.tap_action?.action === 'navigate' ? html`
          <div class="option">
            <ha-textfield
              label="Navigation Path"
              .value=${this._config.tap_action?.navigation_path || ''}
              @input=${this._navigationPathChanged}
            ></ha-textfield>
          </div>
        ` : ''}

        <div class="option">
          <span class="native-select-label">Double-tap Action</span>
          <div class="native-select-container">
            <select @change=${this._doubleTapChanged}>
              <option value="none" ?selected=${(this._config.double_tap_action?.action || 'none') === 'none'}>None</option>
              <option value="more-info" ?selected=${this._config.double_tap_action?.action === 'more-info'}>Show More Info</option>
              <option value="train-details" ?selected=${this._config.double_tap_action?.action === 'train-details'}>Train Details</option>
              <option value="refresh" ?selected=${this._config.double_tap_action?.action === 'refresh'}>Refresh Data</option>
            </select>
          </div>
        </div>

        <div class="option">
          <span class="native-select-label">Hold Action</span>
          <div class="native-select-container">
            <select @change=${this._holdActionChanged}>
              <option value="refresh" ?selected=${(this._config.hold_action?.action || 'refresh') === 'refresh'}>Refresh Data</option>
              <option value="more-info" ?selected=${(this._config.hold_action?.action || 'refresh') === 'more-info'}>Show More Info</option>
              <option value="none" ?selected=${(this._config.hold_action?.action || 'refresh') === 'none'}>None</option>
            </select>
          </div>
        </div>
      </div>
    `;
  }

  _entityChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    const newEntity = ev.detail.value ?? '';
    if (newEntity === (this._config.entity ?? '')) return;
    this._config = { ...this._config, entity: newEntity };
    this._fireConfigChanged();
  }

  _titleChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = { ...this._config, title: ev.target.value };
    this._fireConfigChanged();
  }

  _viewChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = { ...this._config, view: ev.target.value };
    this._fireConfigChanged();
  }

  _themeChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = { ...this._config, theme: ev.target.value };
    this._fireConfigChanged();
  }

  _fontSizeChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = { ...this._config, font_size: ev.target.value };
    this._fireConfigChanged();
  }

  _toggleChanged(key) {
    return (ev) => {
      if (!this._config || !this._hass) {
        return;
      }
      this._config = { ...this._config, [key]: ev.target.checked };
      this._fireConfigChanged();
    };
  }

  _minDelayChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    const value = parseInt(ev.target.value, 10) || 0;
    this._config = { ...this._config, min_delay_to_show: value };
    this._fireConfigChanged();
  }

  _maxCallingPointsChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    const value = parseInt(ev.target.value, 10) || 3;
    this._config = { ...this._config, max_calling_points: value };
    this._fireConfigChanged();
  }

  _statusEntityChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = { ...this._config, status_entity: ev.detail.value };
    this._fireConfigChanged();
  }

  _refreshIntervalChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    const value = parseInt(ev.target.value, 10) || 60;
    this._config = { ...this._config, refresh_interval: value };
    this._fireConfigChanged();
  }

  _tapActionChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = {
      ...this._config,
      tap_action: { action: ev.target.value }
    };
    this._fireConfigChanged();
  }

  _urlPathChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = {
      ...this._config,
      tap_action: { ...this._config.tap_action, url_path: ev.target.value }
    };
    this._fireConfigChanged();
  }

  _navigationPathChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = {
      ...this._config,
      tap_action: { ...this._config.tap_action, navigation_path: ev.target.value }
    };
    this._fireConfigChanged();
  }

  _holdActionChanged(ev) {
    if (!this._config || !this._hass) {
      return;
    }
    this._config = {
      ...this._config,
      hold_action: { action: ev.target.value }
    };
    this._fireConfigChanged();
  }

  _bandChanged(key) {
    return (ev) => {
      const v = parseFloat(ev.target.value);
      if (!this._config || Number.isNaN(v)) return;
      this._config = { ...this._config, history_bands: { good: 99, ok: 95, ...(this._config.history_bands || {}), [key]: v } };
      this._fireConfigChanged();
    };
  }

  _longGapChanged(ev) {
    const v = parseInt(ev.target.value, 10);
    if (!this._config || Number.isNaN(v)) return;
    this._config = { ...this._config, long_gap_minutes: v };
    this._fireConfigChanged();
  }

  _highlightChanged(ev) {
    if (!this._config) return;
    const list = ev.target.value.split(',').map((x) => x.trim()).filter(Boolean);
    const next = { ...this._config, line_highlight_stops: list };
    if (!list.length) delete next.line_highlight_stops;
    this._config = next;
    this._fireConfigChanged();
  }

  _doubleTapChanged(ev) {
    if (!this._config) return;
    const next = { ...this._config, double_tap_action: { action: ev.target.value } };
    if (ev.target.value === 'none') delete next.double_tap_action;
    this._config = next;
    this._fireConfigChanged();
  }

  _historyDaysChanged(ev) {
    if (!this._config || !this._hass) return;
    this._config = { ...this._config, history_days: parseInt(ev.target.value, 10) };
    this._fireConfigChanged();
  }

  _isMultiDestinationSensor() {
    if (!this._hass || !this._config?.entity) return false;
    const state = this._hass.states[this._config.entity];
    return state?.attributes?.multi_destination === true;
  }

  _isMultiLegSensor() {
    if (!this._hass || !this._config?.entity) return false;
    const state = this._hass.states[this._config.entity];
    return state?.attributes?.is_multi_leg === true;
  }

  _fireConfigChanged() {
    const event = new CustomEvent('config-changed', {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }
}

customElements.define('my-rail-commute-card-editor', MyRailCommuteCardEditor);

export default MyRailCommuteCardEditor;
