import { css } from 'lit';

/**
 * Styles for UK Rail Commute Card
 */
export const styles = css`
  :host {
    --status-on-time: var(--custom-on-time-color, #4caf50);
    --status-minor-delay: var(--custom-minor-delay-color, #ff9800);
    --status-major-delay: var(--custom-major-delay-color, #f44336);
    --status-cancelled: var(--custom-cancelled-color, #d32f2f);
    --status-no-service: var(--custom-no-service-color, #9e9e9e);
    --status-unknown: #9e9e9e;

    --card-padding: 16px;
    --row-padding: 12px;
    --border-radius: 8px;

    display: block;
  }

  ha-card {
    padding: 0;
    overflow: hidden;
    position: relative;
  }

  /* ==================== HEADER ==================== */

  .card-header {
    padding: var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    background: var(--card-background-color, #fff);
  }

  .header-content {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1.2rem;
    font-weight: 500;
  }

  .header-title {
    flex: 1;
  }

  .route {
    margin-top: 4px;
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
  }

  .return-toggle {
    background: none;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #757575);
    padding: 0;
    margin-left: auto;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }

  .return-toggle:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .return-toggle.active {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  /* ==================== DISRUPTION BANNER ==================== */

  .disruption-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px var(--card-padding);
    background: var(--status-major-delay);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 500;
    border-left: 4px solid rgba(0, 0, 0, 0.25);
    transition: filter 0.15s ease;
  }

  .disruption-banner.disruption-minor {
    background: var(--status-minor-delay);
    border-left-color: rgba(0, 0, 0, 0.2);
  }

  .disruption-banner.disruption-major {
    background: #e65100;
    border-left-color: rgba(0, 0, 0, 0.25);
  }

  .disruption-banner.disruption-severe {
    background: var(--status-major-delay);
    border-left-color: rgba(0, 0, 0, 0.25);
  }

  .disruption-banner.disruption-critical {
    background: #7f0000;
    border-left-color: rgba(0, 0, 0, 0.35);
  }

  .disruption-banner.disruption-clickable {
    cursor: pointer;
  }

  .disruption-banner.disruption-clickable:hover {
    filter: brightness(1.1);
  }

  .disruption-icon {
    --mdc-icon-size: 22px;
    color: #fff;
    flex-shrink: 0;
  }

  .disruption-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .disruption-label {
    font-weight: 600;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }

  .disruption-message {
    font-size: 0.82rem;
    font-weight: 400;
    opacity: 0.9;
  }

  .disruption-chevron {
    --mdc-icon-size: 18px;
    color: rgba(255, 255, 255, 0.75);
    flex-shrink: 0;
  }

  ha-card.departure-board .disruption-banner {
    background: #b71c1c;
    color: #ffcc00;
    font-family: 'Courier New', Courier, monospace;
    letter-spacing: 1px;
    border-left-color: rgba(0, 0, 0, 0.4);
  }

  ha-card.departure-board .disruption-banner.disruption-minor {
    background: #e65100;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-banner.disruption-major {
    background: #bf360c;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-banner.disruption-severe {
    background: #b71c1c;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-banner.disruption-critical {
    background: #4a0000;
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-icon {
    color: #ffcc00;
  }

  ha-card.departure-board .disruption-chevron {
    color: rgba(255, 204, 0, 0.7);
  }

  /* ==================== CONTENT ==================== */

  .card-content {
    padding: 0;
  }

  /* ==================== DESTINATION GROUPS (multi-destination mode) ==================== */

  .destination-group {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  .destination-group:first-child {
    border-top: none;
  }

  .destination-group-header {
    display: flex;
    align-items: center;
    padding: 8px var(--card-padding) 4px;
    gap: 6px;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--secondary-text-color, #757575);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
  }

  .destination-group-header .dest-arrow {
    opacity: 0.5;
    font-size: 0.9rem;
  }

  .destination-group-header .dest-name {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .destination-group-header .dest-status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--status-on-time, #4caf50);
  }

  .destination-group-header .dest-status-dot.status-critical,
  .destination-group-header .dest-status-dot.status-severe {
    background: var(--status-cancelled, #d32f2f);
  }

  .destination-group-header .dest-status-dot.status-major {
    background: var(--status-major-delay, #f44336);
  }

  .destination-group-header .dest-status-dot.status-minor {
    background: var(--status-minor-delay, #ff9800);
  }

  .destination-group-header .dest-status-dot.status-normal {
    background: var(--status-on-time, #4caf50);
  }

  /* ==================== MULTI-LEG JOURNEYS ==================== */

  .leg-group-header .dest-arrow {
    font-weight: 700;
    opacity: 0.7;
  }

  .connection-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 10px var(--card-padding);
    font-size: 0.85rem;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
    border-top: 1px dashed var(--divider-color, rgba(0, 0, 0, 0.15));
    border-bottom: 1px dashed var(--divider-color, rgba(0, 0, 0, 0.15));
  }

  .connection-icon {
    flex-shrink: 0;
    --mdc-icon-size: 20px;
  }

  .connection-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .connection-station {
    font-weight: 600;
    color: var(--primary-text-color, #212121);
  }

  .connection-detail,
  .connection-summary {
    font-size: 0.8rem;
    color: var(--secondary-text-color, #757575);
  }

  .connection-row.connection-normal .connection-icon,
  .connection-row.connection-normal .connection-station {
    color: var(--status-on-time, #4caf50);
  }

  .connection-row.connection-minor .connection-icon,
  .connection-row.connection-minor .connection-station {
    color: var(--status-minor-delay, #ff9800);
  }

  .connection-row.connection-major .connection-icon,
  .connection-row.connection-major .connection-station {
    color: var(--status-major-delay, #f44336);
  }

  .connection-row.connection-critical .connection-icon,
  .connection-row.connection-critical .connection-station {
    color: var(--status-cancelled, #d32f2f);
  }

  /* ==================== LEAVE BY ==================== */

  .leave-by-banner {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 10px;
    padding: 10px var(--card-padding);
    background: var(--secondary-background-color, #f5f5f5);
    color: var(--primary-text-color, #212121);
    border-left: 4px solid var(--primary-color, #03a9f4);
  }

  .leave-by-banner ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color, #03a9f4);
  }

  .leave-by-banner strong {
    font-size: 1.1em;
  }

  .leave-by-countdown {
    margin-left: 6px;
    color: var(--secondary-text-color, #757575);
  }

  .leave-by-train {
    margin-left: auto;
    font-size: 0.85em;
    color: var(--secondary-text-color, #757575);
  }

  .leave-by-banner.soon {
    border-left-color: var(--status-minor-delay, #ff9800);
  }

  .leave-by-banner.soon ha-icon,
  .leave-by-banner.soon .leave-by-countdown {
    color: var(--status-minor-delay, #ff9800);
  }

  .leave-by-banner.now {
    border-left-color: var(--status-major-delay, #f44336);
  }

  .leave-by-banner.now ha-icon,
  .leave-by-banner.now .leave-by-countdown {
    color: var(--status-major-delay, #f44336);
    font-weight: 600;
  }

  .leave-by-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    margin-left: 6px;
    padding: 1px 8px;
    border: 1px solid var(--primary-color, #03a9f4);
    border-radius: 10px;
    color: var(--primary-color, #03a9f4);
    font-size: 0.7rem;
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;
    vertical-align: middle;
  }

  .leave-by-chip ha-icon {
    --mdc-icon-size: 12px;
  }

  .leave-by-chip.estimated {
    border-style: dashed;
  }

  .leave-by-chip.passed {
    opacity: 0.55;
    text-decoration: line-through;
  }

  .next-train-leave-by {
    margin-top: 6px;
  }

  .not-catchable-badge {
    margin-left: 4px;
    opacity: 0.7;
    font-size: 0.8em;
  }

  .journey-infeasible-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px var(--card-padding);
    background: var(--status-cancelled, #d32f2f);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 500;
  }

  .journey-infeasible-banner ha-icon {
    --mdc-icon-size: 22px;
    color: #fff;
    flex-shrink: 0;
  }

  .board-leg-label {
    padding: 6px var(--card-padding) 2px;
    font-size: 0.75rem;
    font-weight: 600;
    opacity: 0.7;
    text-transform: uppercase;
  }

  .board-row.board-connection-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px var(--card-padding);
    font-size: 0.8rem;
    background: rgba(255, 255, 255, 0.04);
    cursor: default;
  }

  .board-row.board-connection-row .connection-icon {
    --mdc-icon-size: 16px;
  }

  .board-row.board-connection-row.connection-normal .connection-icon {
    color: var(--status-on-time, #4caf50);
  }

  .board-row.board-connection-row.connection-minor .connection-icon {
    color: var(--status-minor-delay, #ff9800);
  }

  .board-row.board-connection-row.connection-major .connection-icon {
    color: var(--status-major-delay, #f44336);
  }

  .board-row.board-connection-row.connection-critical .connection-icon {
    color: var(--status-cancelled, #d32f2f);
  }

  /* ==================== FULL VIEW ==================== */

  .train-row {
    padding: var(--row-padding) var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .train-row:hover {
    background-color: var(--secondary-background-color, #f5f5f5);
  }

  .train-row:last-child {
    border-bottom: none;
  }

  .train-main {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 4px;
  }

  .train-time {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
  }

  .train-time ha-icon {
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color, #757575);
  }

  .time {
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--primary-text-color, #212121);
  }

  .expected-time {
    font-size: 1rem;
    color: var(--status-minor-delay);
    margin-left: 4px;
    min-width: 3.5rem;
  }

  .train-destination {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--primary-text-color, #212121);
    flex: 1 1 auto;
  }

  .train-platform {
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
    flex: 0 0 auto;
  }

  .train-status {
    font-size: 0.9rem;
    font-weight: 500;
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .train-details {
    margin-left: 32px;
    font-size: 0.85rem;
    color: var(--secondary-text-color, #757575);
  }

  .operator {
    font-weight: 500;
  }

  .delay-reason {
    margin-top: 4px;
    font-style: italic;
    color: var(--status-minor-delay);
  }

  .calling-points {
    margin-top: 4px;
  }

  .journey-time {
    margin-top: 4px;
    font-size: 0.8rem;
  }

  /* ==================== STATUS COLORS ==================== */

  .train-row.on-time .train-status {
    color: var(--status-on-time);
  }

  .train-row.minor-delay .train-status {
    color: var(--status-minor-delay);
  }

  .train-row.major-delay .train-status {
    color: var(--status-major-delay);
  }

  .train-row.cancelled {
    opacity: 0.6;
  }

  .train-row.cancelled .train-status {
    color: var(--status-cancelled);
  }

  .train-row.cancelled .time {
    text-decoration: line-through;
  }

  .train-row.no-service {
    opacity: 0.6;
  }

  .train-row.no-service .train-status {
    color: var(--status-no-service);
  }

  /* ==================== COMPACT VIEW ==================== */

  .card-content.compact {
    padding: 8px 0;
  }

  .train-row-compact {
    display: grid;
    grid-template-columns: 60px 1fr 70px;
    align-items: center;
    padding: 8px var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .train-row-compact.with-destination {
    grid-template-columns: 60px 1fr 90px 70px;
  }

  .train-row-compact:hover {
    background-color: var(--secondary-background-color, #f5f5f5);
  }

  .train-row-compact:last-child {
    border-bottom: none;
  }

  .train-row-compact .time {
    font-size: 1.1rem;
    font-weight: 500;
  }

  .train-row-compact .dest {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--primary-text-color, #212121);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .train-row-compact .platform {
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
    text-align: center;
  }

  .train-row-compact .status {
    font-size: 0.9rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
  }

  .train-row-compact .status .status-icon {
    display: flex;
    align-items: center;
    line-height: 1;
  }

  .train-row-compact .status .delay-text {
    display: flex;
    align-items: center;
    line-height: 1;
  }

  .train-row-compact.on-time .status {
    color: var(--status-on-time);
  }

  .train-row-compact.minor-delay .status {
    color: var(--status-minor-delay);
  }

  .train-row-compact.major-delay .status {
    color: var(--status-major-delay);
  }

  .train-row-compact.cancelled .status {
    color: var(--status-cancelled);
  }

  .train-row-compact.cancelled .time {
    text-decoration: line-through;
    opacity: 0.6;
  }

  .train-row-compact.no-service .status {
    color: var(--status-no-service);
  }

  .train-row-compact.no-service .time {
    opacity: 0.6;
  }

  /* ==================== NEXT-ONLY VIEW ==================== */

  .card-content.next-only {
    padding: var(--card-padding);
    text-align: center;
    min-height: 200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .next-train-time {
    font-size: 3rem;
    font-weight: 700;
    margin: 16px 0;
    color: var(--primary-text-color, #212121);
  }

  .next-train-destination {
    font-size: 1.3rem;
    font-weight: 600;
    color: var(--primary-text-color, #212121);
    margin-top: -4px;
  }

  .next-train-expected {
    font-size: 1rem;
    color: var(--status-minor-delay);
    margin-bottom: 16px;
  }

  .next-train-platform {
    font-size: 1.3rem;
    font-weight: 500;
    margin: 12px 0;
    color: var(--primary-text-color, #212121);
  }

  .next-train-status {
    font-size: 1.2rem;
    font-weight: 500;
    margin: 12px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .next-train-status.on-time {
    color: var(--status-on-time);
  }

  .next-train-status.minor-delay {
    color: var(--status-minor-delay);
  }

  .next-train-status.major-delay {
    color: var(--status-major-delay);
  }

  .next-train-status.cancelled {
    color: var(--status-cancelled);
  }

  .next-train-status.no-service {
    color: var(--status-no-service);
  }

  .next-train-operator {
    font-size: 1rem;
    color: var(--secondary-text-color, #757575);
    margin: 12px 0;
  }

  .next-train-calling {
    margin-top: 16px;
    font-size: 0.9rem;
    text-align: left;
    padding: 12px;
    background: var(--secondary-background-color, #f5f5f5);
    border-radius: var(--border-radius);
    color: var(--primary-text-color, #212121);
  }

  .next-train-calling strong {
    display: block;
    margin-bottom: 8px;
  }

  .next-train-journey-time {
    font-size: 1rem;
    color: var(--secondary-text-color, #757575);
    margin: 8px 0;
  }

  /* ==================== DEPARTURE BOARD VIEW ==================== */

  ha-card.departure-board {
    background: #1a1a1a;
    color: #ffcc00;
    font-family: 'Courier New', Courier, monospace;
  }

  .board-header {
    padding: var(--card-padding);
    font-size: 1.2rem;
    font-weight: 700;
    text-align: center;
    border-bottom: 2px solid #333;
    letter-spacing: 2px;
  }

  .board-content {
    padding: 0;
  }

  .board-table {
    display: table;
    width: 100%;
    border-collapse: collapse;
  }

  .board-row {
    display: table-row;
  }

  .board-row > span {
    display: table-cell;
    padding: 8px 12px;
    border-bottom: 1px solid #333;
    vertical-align: middle;
  }

  .board-header-row {
    font-weight: 700;
    border-bottom: 2px solid #ffcc00;
  }

  .board-header-row > span {
    border-bottom: 2px solid #ffcc00;
  }

  .board-row:not(.board-header-row) {
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .board-row:not(.board-header-row):hover {
    background-color: #252525;
  }

  .col-time {
    width: 20%;
  }

  .col-dest {
    width: 40%;
  }

  .col-plat {
    width: 15%;
    text-align: center;
  }

  .col-status {
    width: 25%;
  }

  .board-row.cancelled {
    opacity: 0.5;
    text-decoration: line-through;
  }

  .board-row.no-service {
    opacity: 0.5;
  }

  .board-row.major-delay .col-status {
    animation: flash 1s infinite;
  }

  @keyframes flash {
    0%, 50%, 100% { opacity: 1; }
    25%, 75% { opacity: 0.5; }
  }

  ha-card.departure-board .card-footer {
    background: #1a1a1a;
    border-color: #333;
    color: #999;
  }

  ha-card.departure-board .history-toggle,
  ha-card.departure-board .delay-repay-toggle {
    border-color: #555;
    color: #ffcc00;
  }

  ha-card.departure-board .history-toggle:hover,
  ha-card.departure-board .delay-repay-toggle:hover {
    background: #252525;
    color: #fff;
  }

  ha-card.departure-board .history-panel,
  ha-card.departure-board .delay-repay-panel {
    background: #111;
    border-color: #333;
    color: #ffcc00;
  }

  ha-card.departure-board .dr-details,
  ha-card.departure-board .dr-summary:hover,
  ha-card.departure-board .delay-repay-group-header {
    background: #1a1a1a;
  }

  /* ==================== FOOTER ==================== */

  .card-footer {
    padding: 8px var(--card-padding);
    border-top: 1px solid var(--divider-color, #e0e0e0);
    font-size: 0.8rem;
    color: var(--secondary-text-color, #757575);
    background: var(--card-background-color, #fff);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .last-updated {
    flex: 1;
    text-align: center;
  }

  .history-toggle {
    background: none;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 50%;
    width: 28px;
    height: 28px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #757575);
    padding: 0;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
    --mdc-icon-size: 16px;
  }

  .history-toggle:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .history-toggle.active {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  /* ==================== HISTORY PANEL ==================== */

  .history-panel {
    border-top: 1px solid var(--divider-color, #e0e0e0);
    padding: 12px var(--card-padding);
    background: var(--secondary-background-color, #f5f5f5);
  }

  .history-kpis {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
  }

  .kpi-pill {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 4px;
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, #e0e0e0);
    min-width: 0;
  }

  .kpi-value {
    font-size: 1rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .kpi-label {
    font-size: 0.68rem;
    color: var(--secondary-text-color, #757575);
    margin-top: 2px;
    text-align: center;
    white-space: nowrap;
  }

  .kpi-pill.kpi-good .kpi-value { color: var(--status-on-time); }
  .kpi-pill.kpi-moderate .kpi-value { color: var(--status-minor-delay); }
  .kpi-pill.kpi-poor .kpi-value { color: var(--status-major-delay); }
  .kpi-pill.kpi-neutral .kpi-value { color: var(--secondary-text-color, #757575); }

  .history-days {
    display: flex;
    gap: 3px;
    overflow-x: auto;
    padding-bottom: 4px;
    margin-bottom: 10px;
    scrollbar-width: none;
  }

  .history-days::-webkit-scrollbar {
    display: none;
  }

  .day-sq {
    flex: 1 1 0;
    min-width: 26px;
    border-radius: 4px;
    padding: 5px 2px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    cursor: default;
  }

  .day-sq-label {
    font-size: 0.58rem;
    color: rgba(255,255,255,0.85);
    font-weight: 500;
    line-height: 1.1;
  }

  .day-sq-pct {
    font-size: 0.6rem;
    color: rgba(255,255,255,0.95);
    font-weight: 600;
    line-height: 1.1;
  }

  .day-sq.day-sq-good { background: var(--status-on-time, #4caf50); }
  .day-sq.day-sq-moderate { background: var(--status-minor-delay, #ff9800); }
  .day-sq.day-sq-poor { background: var(--status-major-delay, #f44336); }

  .day-sq.day-sq-nodata {
    background: var(--divider-color, #e0e0e0);
  }

  .day-sq.day-sq-nodata .day-sq-label {
    color: var(--secondary-text-color, #9e9e9e);
  }

  .day-sq.day-sq-nodata .day-sq-pct {
    color: var(--secondary-text-color, #9e9e9e);
  }

  .history-bestworst {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    gap: 8px;
    flex-wrap: wrap;
  }

  .history-best {
    display: flex;
    align-items: center;
    gap: 3px;
    color: var(--status-on-time, #4caf50);
  }

  .history-worst {
    display: flex;
    align-items: center;
    gap: 3px;
    color: var(--status-major-delay, #f44336);
  }

  .history-best ha-icon,
  .history-worst ha-icon {
    --mdc-icon-size: 14px;
  }

  .history-empty {
    font-size: 0.85rem;
    color: var(--secondary-text-color, #757575);
    text-align: center;
    padding: 8px 0;
  }

  /* ==================== DELAY REPAY ==================== */

  .footer-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .delay-repay-toggle {
    position: relative;
    background: none;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 50%;
    width: 28px;
    height: 28px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color, #757575);
    padding: 0;
    flex-shrink: 0;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
    --mdc-icon-size: 16px;
  }

  .delay-repay-toggle:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }

  .delay-repay-toggle.active {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  .delay-repay-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 8px;
    background: var(--status-major-delay, #f44336);
    color: #fff;
    font-size: 0.65rem;
    font-weight: 600;
    line-height: 16px;
    text-align: center;
  }

  .claim-chip {
    margin-left: 6px;
    padding: 1px 8px;
    border: 1px solid var(--primary-color, #03a9f4);
    border-radius: 10px;
    background: none;
    color: var(--primary-color, #03a9f4);
    font: inherit;
    font-size: 0.7rem;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    vertical-align: middle;
  }

  .claim-chip:hover {
    background: var(--primary-color, #03a9f4);
    color: #fff;
  }

  .delay-repay-panel {
    border-top: 1px solid var(--divider-color, #e0e0e0);
    padding: 12px var(--card-padding);
    background: var(--secondary-background-color, #f5f5f5);
    font-size: 0.85rem;
  }

  .delay-repay-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 4px 12px;
    margin-bottom: 8px;
  }

  .delay-repay-count {
    font-weight: 600;
  }

  .delay-repay-bulk-all {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 8px;
  }

  .delay-repay-deadline,
  .delay-repay-note {
    font-size: 0.78rem;
    color: var(--secondary-text-color, #757575);
  }

  .delay-repay-note {
    margin-bottom: 8px;
  }

  .delay-repay-error {
    margin-bottom: 8px;
    padding: 6px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
    color: #fff;
    background: var(--status-cancelled, #d32f2f);
  }

  .delay-repay-empty {
    color: var(--secondary-text-color, #757575);
    text-align: center;
    padding: 8px 0;
  }

  .delay-repay-group {
    margin-top: 4px;
  }

  .delay-repay-group-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
    padding: 6px 8px;
    margin-top: 6px;
    border-radius: 4px;
    background: var(--card-background-color, #fff);
  }

  .dr-group-route {
    font-weight: 600;
    flex: 1 1 160px;
    min-width: 0;
  }

  .dr-group-count {
    font-size: 0.78rem;
    color: var(--secondary-text-color, #757575);
  }

  .delay-repay-group-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
    margin-top: 2px;
  }

  .delay-repay-row {
    padding: 8px 0;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }

  .delay-repay-row-main,
  .delay-repay-row-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
  }

  .dr-when {
    font-weight: 500;
  }

  .dr-route {
    flex: 1 1 120px;
    min-width: 0;
  }

  .dr-delay {
    font-weight: 600;
  }

  .dr-delay.dr-minor { color: var(--status-minor-delay, #ff9800); }
  .dr-delay.dr-major { color: var(--status-major-delay, #f44336); }
  .dr-delay.dr-cancelled { color: var(--status-cancelled, #d32f2f); }

  .delay-repay-row-meta {
    margin-top: 2px;
    font-size: 0.78rem;
    color: var(--secondary-text-color, #757575);
  }

  .dr-summary {
    cursor: pointer;
    border-radius: 4px;
  }

  .dr-summary:hover {
    background: var(--card-background-color, #fff);
  }

  .dr-summary:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }

  .dr-chevron {
    margin-left: auto;
    color: var(--secondary-text-color, #757575);
    transition: transform 0.15s ease;
  }

  .dr-chevron.open {
    transform: rotate(180deg);
  }

  .dr-details {
    margin: 6px 0 2px;
    padding: 8px 10px;
    border-radius: 6px;
    background: var(--card-background-color, #fff);
    font-size: 0.8rem;
  }

  .dr-details-grid {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 2px 12px;
    margin: 0;
  }

  .dr-details-grid dt {
    color: var(--secondary-text-color, #757575);
  }

  .dr-details-grid dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .dr-details-note {
    margin-bottom: 6px;
    color: var(--secondary-text-color, #757575);
  }

  .dr-details-error {
    color: var(--status-cancelled, #d32f2f);
  }

  .dr-stops-title {
    margin: 8px 0 2px;
    font-weight: 600;
  }

  .dr-stops {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .dr-stops li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 0;
    border-top: 1px dotted var(--divider-color, #e0e0e0);
  }

  .dr-stop-cancelled {
    color: var(--status-cancelled, #d32f2f);
    text-decoration: line-through;
  }

  .dr-stop-time {
    white-space: nowrap;
  }

  .dr-estimated {
    padding: 0 6px;
    border: 1px dashed var(--status-minor-delay, #ff9800);
    border-radius: 8px;
    color: var(--status-minor-delay, #ff9800);
  }

  .dr-link {
    color: var(--primary-color, #03a9f4);
  }

  .delay-repay-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 6px;
  }

  .dr-btn {
    padding: 4px 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 4px;
    background: none;
    color: var(--primary-text-color, #212121);
    font: inherit;
    font-size: 0.78rem;
    cursor: pointer;
  }

  .dr-btn-primary {
    border-color: var(--primary-color, #03a9f4);
    color: var(--primary-color, #03a9f4);
  }

  .dr-btn:hover:not([disabled]) {
    background: var(--card-background-color, #fff);
  }

  .dr-btn[disabled] {
    opacity: 0.5;
    cursor: default;
  }

  /* ==================== EMPTY STATE ==================== */

  .card-content.empty {
    padding: 48px var(--card-padding);
    text-align: center;
  }

  .empty-icon {
    --mdc-icon-size: 64px;
    color: var(--disabled-text-color, #bdbdbd);
    margin-bottom: 16px;
  }

  .empty-message {
    font-size: 1.2rem;
    font-weight: 500;
    margin-bottom: 8px;
    color: var(--primary-text-color, #212121);
  }

  .empty-submessage {
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
  }

  /* ==================== LOADING STATE ==================== */

  .card-content.loading {
    padding: 48px var(--card-padding);
    text-align: center;
  }

  .loading-spinner {
    display: inline-block;
    width: 40px;
    height: 40px;
    border: 4px solid var(--divider-color, #e0e0e0);
    border-top-color: var(--primary-color, #03a9f4);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .loading-message {
    margin-top: 16px;
    font-size: 0.9rem;
    color: var(--secondary-text-color, #757575);
  }

  /* ==================== REFRESH TOAST ==================== */

  .refresh-toast {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 12px 24px;
    border-radius: 24px;
    font-size: 0.9rem;
    animation: fadeInOut 2s ease-in-out;
    pointer-events: none;
    z-index: 1000;
  }

  @keyframes fadeInOut {
    0% { opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { opacity: 0; }
  }

  /* ==================== ANIMATIONS ==================== */

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-16px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .train-row,
  .train-row-compact {
    animation: slideIn 0.3s ease-out;
  }

  /* Disable animations if user prefers reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* ==================== RESPONSIVE ==================== */

  @media (max-width: 600px) {
    .train-main {
      flex-wrap: wrap;
    }

    .time {
      font-size: 1.3rem;
    }

    .next-train-time {
      font-size: 2.5rem;
    }

    .board-row > span {
      padding: 6px 8px;
      font-size: 0.85rem;
    }

    .col-dest {
      width: 35%;
    }

    .col-status {
      width: 30%;
    }
  }

  @media (max-width: 400px) {
    .train-platform {
      flex-basis: 100%;
      margin-left: 32px;
    }

    .card-padding {
      --card-padding: 12px;
    }
  }

  /* ==================== COMPACT HEIGHT MODE ==================== */

  ha-card.compact-height .train-row {
    padding: 8px var(--card-padding);
  }

  ha-card.compact-height .train-main {
    margin-bottom: 0;
  }

  ha-card.compact-height .train-details {
    display: none;
  }

  ha-card.compact-height .card-content.next-only {
    min-height: 150px;
    padding: 12px;
  }

  ha-card.compact-height .next-train-time {
    font-size: 2rem;
    margin: 8px 0;
  }

  /* ==================== MORE INFO DIALOG ==================== */

  .train-details-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    padding: 16px;
    box-sizing: border-box;
  }

  .train-details-dialog {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #212121);
    border-radius: var(--border-radius);
    max-width: 420px;
    width: 100%;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }

  .train-details-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: var(--card-padding);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .train-details-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1.1rem;
    font-weight: 600;
  }

  .train-details-close {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    color: var(--secondary-text-color, #757575);
    border-radius: 50%;
  }

  .train-details-close:hover {
    background: var(--divider-color, #e0e0e0);
  }

  .train-details-content {
    padding: var(--card-padding);
    overflow-y: auto;
  }

  .train-details-status {
    font-weight: 600;
    font-size: 1rem;
    margin-bottom: 16px;
  }

  .train-details-status.on-time { color: var(--status-on-time); }
  .train-details-status.minor-delay { color: var(--status-minor-delay); }
  .train-details-status.major-delay { color: var(--status-major-delay); }
  .train-details-status.cancelled { color: var(--status-cancelled); }
  .train-details-status.no-service { color: var(--status-no-service); }

  .train-details-section {
    margin-top: 16px;
  }

  .train-details-section-title {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: var(--secondary-text-color, #757575);
    margin-bottom: 8px;
  }

  .train-details-calling-points {
    font-size: 0.9rem;
    line-height: 1.4;
  }

  .train-details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .train-details-field {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .train-details-field .field-label {
    font-size: 0.75rem;
    color: var(--secondary-text-color, #757575);
  }

  .train-details-field .field-value {
    font-size: 0.9rem;
    font-weight: 500;
    word-break: break-word;
  }

  .train-details-dialog .copyable {
    cursor: copy;
    position: relative;
  }

  .train-details-dialog .copyable.copied::after {
    content: 'Copied';
    margin-left: 8px;
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--primary-color, #03a9f4);
  }

  .train-details-footer {
    padding: 12px var(--card-padding);
    border-top: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .train-details-history-link {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--primary-color, #03a9f4);
    font-size: 0.85rem;
    padding: 4px 0;
  }

  .train-details-history-link:hover {
    text-decoration: underline;
  }

  /* ==================== CUSTOM THEME OVERRIDES ==================== */

  :host([theme="light"]) ha-card {
    background: #ffffff;
    color: #212121;
  }

  :host([theme="dark"]) ha-card {
    background: #1e1e1e;
    color: #ffffff;
  }

  :host([theme="dark"]) .card-header,
  :host([theme="dark"]) .card-footer {
    background: #2c2c2c;
    border-color: #404040;
  }

  :host([theme="dark"]) .train-row:hover,
  :host([theme="dark"]) .train-row-compact:hover {
    background-color: #2c2c2c;
  }

  :host([theme="dark"]) .train-row,
  :host([theme="dark"]) .train-row-compact {
    border-color: #404040;
  }

  :host([theme="dark"]) .next-train-calling {
    background: #2c2c2c;
  }

  :host([theme="dark"]) .train-details-dialog {
    background: #1e1e1e;
    color: #ffffff;
  }

  :host([theme="dark"]) .train-details-header,
  :host([theme="dark"]) .train-details-footer {
    border-color: #404040;
  }

  :host([theme="dark"]) .train-details-close:hover {
    background: #2c2c2c;
  }

  /* ==================== FONT SIZE VARIANTS ==================== */

  :host([font-size="small"]) .time {
    font-size: 1.2rem;
  }

  :host([font-size="small"]) .next-train-time {
    font-size: 2.5rem;
  }

  :host([font-size="large"]) .time {
    font-size: 1.8rem;
  }

  :host([font-size="large"]) .next-train-time {
    font-size: 3.5rem;
  }

  :host([font-size="large"]) .train-details,
  :host([font-size="large"]) .operator {
    font-size: 1rem;
  }

  /* ==================== NO ANIMATIONS MODE ==================== */

  :host([no-animations]) .train-row,
  :host([no-animations]) .train-row-compact,
  :host([no-animations]) * {
    animation: none !important;
    transition: none !important;
  }


`;
