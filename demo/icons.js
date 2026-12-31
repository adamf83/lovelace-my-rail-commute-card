// Demo-only stubs for Home Assistant's <ha-card> and <ha-icon>. The shipped
// card uses the real ones; this lets the card render outside HA.
import * as mdi from '@mdi/js';

const camel = (name) => 'mdi' + name.replace(/^mdi:/, '').split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');

class HaIcon extends HTMLElement {
  static get observedAttributes() { return ['icon']; }
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);vertical-align:middle}
      svg{width:100%;height:100%;fill:currentColor}</style><svg viewBox="0 0 24 24" aria-hidden="true"><path></path></svg>`;
  }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { this._render(); }
  set icon(v) { this.setAttribute('icon', v); }
  get icon() { return this.getAttribute('icon'); }
  _render() {
    const path = mdi[camel(this.getAttribute('icon') || '')];
    if (!path && this.getAttribute('icon')) console.warn('demo: missing icon', this.getAttribute('icon'));
    this.shadowRoot.querySelector('path').setAttribute('d', path || '');
  }
}

class HaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host{display:block;background:var(--ha-card-background,var(--card-background-color,#fff));
          border-radius:var(--ha-card-border-radius,12px);
          border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0));
          box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color);overflow:hidden;position:relative}
      </style><slot></slot>`;
  }
}

if (!customElements.get('ha-icon')) customElements.define('ha-icon', HaIcon);
if (!customElements.get('ha-card')) customElements.define('ha-card', HaCard);
