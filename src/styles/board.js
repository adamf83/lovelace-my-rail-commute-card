import { css, unsafeCSS } from 'lit';
import { DOT_FONT_FAMILY } from '../assets/dot-font.js';

/**
 * Amber dot-matrix style, shared by the board view and the board-variant
 * dialog. Amber #ffb000 on near-black is ~11:1 contrast. Status is always
 * spelled out in words on the board ("On time", "Exp 08:07", "Cancelled").
 */
export const boardStyles = css`
  .board {
    --b-bg: #060606; --b-amber: #ffb000; --b-dim: #c98a00; --b-line: rgba(255, 176, 0, 0.28);
    font-family: '${unsafeCSS(DOT_FONT_FAMILY)}', 'VT323', 'Courier New', ui-monospace, monospace;
    letter-spacing: 0.02em;
  }
  .overlay.board .dialog { background: var(--b-bg); color: var(--b-amber); border: 1px solid var(--b-line); border-radius: 6px; }
  .overlay.board .big { font-weight: 400; font-size: calc(3.6rem * var(--mrc-scale)); }
  .overlay.board .sub, .overlay.board .field .l, .overlay.board h4 { color: var(--b-dim); }
  .overlay.board .field { background: rgba(255, 176, 0, 0.08); border-radius: 2px; }
  .overlay.board .field .v { font-weight: 400; font-size: calc(1.6rem * var(--mrc-scale)); }
  .overlay.board .field .l, .overlay.board h4 { font-size: calc(1.25rem * var(--mrc-scale)); letter-spacing: 0.04em; }
  .overlay.board .top .status, .overlay.board .sub { font-size: calc(1.5rem * var(--mrc-scale)); }
  .overlay.board .reason { background: rgba(255, 176, 0, 0.1); border-left-color: var(--b-amber); border-radius: 0; font-weight: 400; font-size: 1.2rem; }
  .overlay.board .status, .overlay.board .field .copied, .overlay.board .changed { color: var(--b-amber); }
  .overlay.board .btn { background: transparent; color: var(--b-amber); border: 1px solid var(--b-amber); border-radius: 2px; font-family: inherit; font-size: 1.15rem; }
  .overlay.board .foot { border-top-color: var(--b-line); }
  .overlay.board .field.is-copied { outline-color: var(--b-amber); }
`;
