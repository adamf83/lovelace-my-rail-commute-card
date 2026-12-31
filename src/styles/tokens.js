import { css } from 'lit';

/**
 * Design tokens. Everything derives from Home Assistant theme variables so the
 * card follows the user's theme; `scheme` (light|dark) only picks the status
 * foreground shades, which need different lightness to keep contrast.
 *
 * Contrast targets (WCAG AA, 4.5:1 for text): the *-fg tokens are used for text
 * and icons on a tinted surface; they are tuned per scheme below.
 */
export const tokens = css`
  :host {
    display: block;
    container-type: inline-size;
    container-name: mrc;

    --mrc-scale: 1;
    --mrc-gap: 12px;
    --mrc-pad: 16px;
    --mrc-radius: 16px;
    --mrc-radius-sm: 12px;
    --mrc-touch: 44px;
    --mrc-font: var(--primary-font-family, Roboto, system-ui, -apple-system, 'Segoe UI', sans-serif);

    /* HA theme surfaces */
    --mrc-surface: var(--card-background-color, #1c1c1c);
    --mrc-surface-2: var(--secondary-background-color, #282828);
    --mrc-text: var(--primary-text-color, #e1e1e1);
    --mrc-text-2: var(--secondary-text-color, #9b9b9b);
    --mrc-divider: var(--divider-color, rgba(127, 127, 127, 0.25));
    --mrc-accent: var(--primary-color, #03a9f4);

    /* Status solids (user colours win) */
    --mrc-ok: var(--custom-on-time-color, #4caf50);
    --mrc-warn: var(--custom-minor-delay-color, #ffb300);
    --mrc-major: var(--custom-major-delay-color, #f44336);
    --mrc-cancel: var(--custom-cancelled-color, #d32f2f);
    --mrc-muted: var(--custom-no-service-color, #9e9e9e);

    font-family: var(--mrc-font);
    color: var(--mrc-text);
  }

  :host([scheme='dark']) {
    --mrc-ok-fg: var(--custom-on-time-color, #86e693);
    --mrc-warn-fg: var(--custom-minor-delay-color, #ffcc66);
    --mrc-major-fg: var(--custom-major-delay-color, #ff9a90);
    --mrc-cancel-fg: var(--custom-cancelled-color, #ff8a80);
    --mrc-muted-fg: var(--custom-no-service-color, #b3b3b3);
    --mrc-tint: 20%;
  }
  :host([scheme='light']) {
    --mrc-ok-fg: var(--custom-on-time-color, #1b6b2a);
    --mrc-warn-fg: var(--custom-minor-delay-color, #8a5300);
    --mrc-major-fg: var(--custom-major-delay-color, #b3261e);
    --mrc-cancel-fg: var(--custom-cancelled-color, #a4161a);
    --mrc-muted-fg: var(--custom-no-service-color, #5f5f5f);
    --mrc-tint: 14%;
  }

  :host([font-size='small']) { --mrc-scale: 0.9; }
  :host([font-size='large']) { --mrc-scale: 1.15; }
  :host([compact-height]) { --mrc-gap: 8px; --mrc-pad: 12px; }

  /* Status kinds set the tone used by chips, panels, rings, rows */
  .k-on-time { --tone: var(--mrc-ok); --tone-fg: var(--mrc-ok-fg); }
  .k-minor-delay { --tone: var(--mrc-warn); --tone-fg: var(--mrc-warn-fg); }
  .k-major-delay { --tone: var(--mrc-major); --tone-fg: var(--mrc-major-fg); }
  .k-cancelled { --tone: var(--mrc-cancel); --tone-fg: var(--mrc-cancel-fg); }
  .k-no-service, .k-unknown { --tone: var(--mrc-muted); --tone-fg: var(--mrc-muted-fg); }

  /* Reduced motion: honour the OS setting and the card's own toggle */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }
  :host([no-animations]) *, :host([no-animations]) *::before, :host([no-animations]) *::after {
    animation: none !important; transition: none !important;
  }
`;
