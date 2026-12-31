import { LitElement, html, css, svg } from 'lit';

/**
 * Countdown ring. `fraction` (0..1) is how much of the ring is still filled.
 * The centre shows the number and a unit; an accessible name describes it.
 */
export class MrcRing extends LitElement {
  static properties = {
    fraction: { type: Number },
    label: { type: String },
    unit: { type: String },
    description: { type: String },
    icon: { type: String }, // replaces the number (e.g. cancelled)
    urgent: { type: Boolean },
  };

  static styles = css`
    :host { display: block; width: 100%; aspect-ratio: 1; max-width: 190px; container-type: inline-size; }
    .wrap { position: relative; width: 100%; height: 100%; }
    svg { width: 100%; height: 100%; transform: rotate(-90deg); }
    .track { stroke: color-mix(in srgb, var(--tone-fg, currentColor) 22%, transparent); }
    .arc { stroke: var(--tone-fg, currentColor); stroke-linecap: round; transition: stroke-dashoffset 0.8s ease; }
    :host([urgent]) .arc { animation: pulse 1.6s ease-in-out infinite; }
    @keyframes pulse { 50% { opacity: 0.55; } }
    .centre { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; line-height: 1; }
    .num { font-size: calc(var(--fs, 34) * 1cqw * var(--mrc-scale, 1)); white-space: nowrap; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
    .unit { margin-top: 2px; font-size: calc(var(--us, 9) * 1cqw * var(--mrc-scale, 1)); color: var(--mrc-text-2, inherit); }
    ha-icon { --mdc-icon-size: 30cqw; color: var(--tone-fg); }
  `;

  render() {
    const R = 52;
    const C = 2 * Math.PI * R;
    const f = Math.max(0, Math.min(1, Number(this.fraction) || 0));
    // Fit the label inside the ring: the usable inner width is ~52% of the ring, a digit is
    // ~0.6em wide, so the size shrinks with the number of characters (2 digits keep the big look).
    const len = Math.max(1, String(this.label || '').length);
    const fs = Math.min(34, 52 / (len * 0.6));
    const us = Math.max(7, Math.min(9, fs * 0.5));
    return html`
      <div class="wrap" role="img" aria-label="${this.description || ''}">
        ${svg`<svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="track" cx="60" cy="60" r="${R}" fill="none" stroke-width="11"></circle>
          <circle class="arc" cx="60" cy="60" r="${R}" fill="none" stroke-width="11"
            stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - f)}"></circle>
        </svg>`}
        <div class="centre" aria-hidden="true">
          ${this.icon
            ? html`<ha-icon icon="${this.icon}"></ha-icon>`
            : html`<span class="num" style="--fs:${fs.toFixed(1)}">${this.label}</span>${this.unit ? html`<span class="unit" style="--us:${us.toFixed(1)}">${this.unit}</span>` : ''}`}
        </div>
      </div>
    `;
  }
}
customElements.define('mrc-ring', MrcRing);
