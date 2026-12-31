import { LitElement, html, css, nothing } from 'lit';
import { tokens } from '../styles/tokens.js';
import { base } from '../styles/base.js';

/** Route header: optional title, origin → destination, swap button, live indicator. */
export class MrcHeader extends LitElement {
  static properties = {
    title: { type: String },
    origin: { type: String },
    destination: { type: String },
    multiDestination: { type: Boolean },
    showRoute: { type: Boolean },
    canSwap: { type: Boolean },
    swapped: { type: Boolean },
    live: { type: Object }, // {kind,label}
  };

  static styles = [tokens, base, css`
    :host { display: block; }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: var(--mrc-pad); padding-bottom: calc(var(--mrc-pad) - 4px); min-height: var(--mrc-touch); }
    .left { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .title { font-size: calc(0.8rem * var(--mrc-scale)); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--mrc-text-2); }
    .route { font-size: calc(1.15rem * var(--mrc-scale)); font-weight: 700; color: var(--mrc-text); overflow-wrap: anywhere; }
    .route .arrow { color: var(--mrc-text-2); margin: 0 2px; }
    .right { display: flex; align-items: center; gap: 8px; flex: none; }
    .live { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: calc(0.95rem * var(--mrc-scale)); }
    .live .d { width: 10px; height: 10px; border-radius: 50%; background: currentColor; }
    .live.live-live { color: var(--mrc-ok-fg); }
    .live.live-stale { color: var(--mrc-warn-fg); }
    .live.live-offline { color: var(--mrc-muted-fg); }
    .live.live-live .d { animation: beat 2.4s ease-in-out infinite; }
    @keyframes beat { 50% { opacity: 0.45; } }
    .swap[aria-pressed='true'] { background: var(--mrc-accent); color: var(--text-primary-color, #fff); border-color: transparent; }
  `];

  render() {
    const showTitle = !!this.title;
    const route = this.showRoute !== false && this.origin;
    if (!showTitle && !route && !this.canSwap && !(this.live && this.live.label)) return nothing;
    return html`
      <div class="head">
        <div class="left">
          ${showTitle ? html`<span class="title">${this.title}</span>` : nothing}
          ${route ? html`<span class="route">${this.multiDestination ? html`from ${this.origin}`
            : html`${this.origin}<span class="arrow" aria-label="to"> → </span>${this.destination}`}</span>` : nothing}
        </div>
        <div class="right">
          ${this.live && this.live.label ? html`<span class="live live-${this.live.kind}" role="status"><span class="d" aria-hidden="true"></span>${this.live.label}</span>` : nothing}
          ${this.canSwap ? html`<button class="btn icon swap" data-no-gesture data-action="swap" aria-pressed="${this.swapped ? 'true' : 'false'}"
            title="${this.swapped ? 'Show outbound journey' : 'Show return journey'}" aria-label="${this.swapped ? 'Show outbound journey' : 'Show return journey'}">
            <ha-icon icon="mdi:swap-horizontal"></ha-icon></button>` : nothing}
        </div>
      </div>`;
  }
}
customElements.define('mrc-header', MrcHeader);
