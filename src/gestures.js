/**
 * Tap / hold / double-tap for the card, using event delegation so one handler
 * set covers every train. Works with mouse, touch and keyboard.
 *
 * - Hold (500 ms) fires hold_action and suppresses the tap that follows.
 * - Double-tap is only waited for when a double_tap_action is configured, so
 *   plain taps stay instant otherwise.
 * - Anything inside [data-no-gesture] (buttons, chips, links) is ignored.
 */
const HOLD_MS = 500;
const DOUBLE_MS = 280;
const MOVE_PX = 10;

/** Find the data-train-id and whether the press began on an interactive control. */
export function resolveTarget(event) {
  const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
  for (const el of path) {
    if (!el || !el.getAttribute) continue;
    if (el.hasAttribute('data-no-gesture') || el.tagName === 'A' || el.tagName === 'BUTTON') return null;
    if (el.hasAttribute('data-train-id')) return el.getAttribute('data-train-id');
  }
  return null;
}

export class GestureHandler {
  /**
   * @param {{onTap:(id:string)=>void, onHold:(id:string)=>void, onDouble:(id:string)=>void, hasDouble:()=>boolean}} h
   */
  constructor(h) {
    this._h = h;
    this._timer = null;
    this._lastTap = null; // {id, timer}
    this._press = null;
    this.down = this.down.bind(this);
    this.move = this.move.bind(this);
    this.up = this.up.bind(this);
    this.cancel = this.cancel.bind(this);
    this.key = this.key.bind(this);
  }

  down(e) {
    if (e.button > 0) return;
    const id = resolveTarget(e);
    this.cancel();
    if (!id) return;
    this._press = { id, x: e.clientX, y: e.clientY, held: false, moved: false };
    this._timer = setTimeout(() => {
      this._timer = null;
      if (this._press && !this._press.moved) {
        this._press.held = true;
        this._h.onHold(this._press.id);
      }
    }, HOLD_MS);
  }

  move(e) {
    const p = this._press;
    if (!p) return;
    if (Math.abs(e.clientX - p.x) > MOVE_PX || Math.abs(e.clientY - p.y) > MOVE_PX) {
      p.moved = true;
      this._clearHold();
    }
  }

  up() {
    const p = this._press;
    this._press = null;
    this._clearHold();
    if (!p || p.held || p.moved) return;
    this._tap(p.id);
  }

  key(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const id = resolveTarget(e);
    if (!id) return;
    e.preventDefault();
    this._tap(id);
  }

  _tap(id) {
    if (!this._h.hasDouble()) { this._h.onTap(id); return; }
    if (this._lastTap && this._lastTap.id === id) {
      clearTimeout(this._lastTap.timer);
      this._lastTap = null;
      this._h.onDouble(id);
      return;
    }
    if (this._lastTap) { clearTimeout(this._lastTap.timer); this._h.onTap(this._lastTap.id); }
    this._lastTap = {
      id,
      timer: setTimeout(() => { const l = this._lastTap; this._lastTap = null; if (l) this._h.onTap(l.id); }, DOUBLE_MS),
    };
  }

  _clearHold() { if (this._timer) { clearTimeout(this._timer); this._timer = null; } }

  cancel() { this._clearHold(); this._press = null; }

  /** Clear every pending timer (card disconnected). */
  dispose() {
    this.cancel();
    if (this._lastTap) { clearTimeout(this._lastTap.timer); this._lastTap = null; }
  }
}
