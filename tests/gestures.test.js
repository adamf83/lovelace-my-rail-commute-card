import test from 'node:test';
import assert from 'node:assert/strict';
import { GestureHandler, resolveTarget } from '../src/gestures.js';

const el = (attrs = {}, tag = 'DIV') => ({ tagName: tag, getAttribute: (k) => attrs[k] ?? null, hasAttribute: (k) => k in attrs });
const ev = (path, extra = {}) => ({ button: 0, clientX: 0, clientY: 0, composedPath: () => path, preventDefault() {}, ...extra });

function harness(hasDouble) {
  const calls = [];
  const g = new GestureHandler({
    onTap: (id) => calls.push(['tap', id]), onHold: (id) => calls.push(['hold', id]),
    onDouble: (id) => calls.push(['double', id]), hasDouble: () => hasDouble,
  });
  return { g, calls };
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('resolveTarget finds the train id and ignores controls', () => {
  assert.equal(resolveTarget(ev([el({}, 'SPAN'), el({ 'data-train-id': 'sensor.a' })])), 'sensor.a');
  assert.equal(resolveTarget(ev([el({}, 'BUTTON'), el({ 'data-train-id': 'sensor.a' })])), null);
  assert.equal(resolveTarget(ev([el({ 'data-no-gesture': '' }), el({ 'data-train-id': 'sensor.a' })])), null);
  assert.equal(resolveTarget(ev([el()])), null);
});

test('plain tap fires immediately when no double-tap is configured', () => {
  const { g, calls } = harness(false);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path)); g.up(ev(path));
  assert.deepEqual(calls, [['tap', 'a']]);
  g.dispose();
});

test('hold fires once and suppresses the tap', async () => {
  const { g, calls } = harness(false);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path));
  await sleep(560);
  g.up(ev(path));
  assert.deepEqual(calls, [['hold', 'a']]);
  g.dispose();
});

test('moving cancels the hold and the tap (scrolling)', async () => {
  const { g, calls } = harness(false);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path));
  g.move(ev(path, { clientY: 40 }));
  await sleep(560);
  g.up(ev(path));
  assert.deepEqual(calls, []);
  g.dispose();
});

test('double tap within the window fires double, not tap', () => {
  const { g, calls } = harness(true);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path)); g.up(ev(path));
  g.down(ev(path)); g.up(ev(path));
  assert.deepEqual(calls, [['double', 'a']]);
  g.dispose();
});

test('single tap waits for the double-tap window, then fires tap', async () => {
  const { g, calls } = harness(true);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path)); g.up(ev(path));
  assert.deepEqual(calls, []);
  await sleep(330);
  assert.deepEqual(calls, [['tap', 'a']]);
  g.dispose();
});

test('keyboard Enter and Space tap; other keys do not', () => {
  const { g, calls } = harness(false);
  const path = [el({ 'data-train-id': 'a' })];
  g.key(ev(path, { key: 'Enter' }));
  g.key(ev(path, { key: ' ' }));
  g.key(ev(path, { key: 'a' }));
  assert.deepEqual(calls, [['tap', 'a'], ['tap', 'a']]);
});

test('dispose clears a pending tap', async () => {
  const { g, calls } = harness(true);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path)); g.up(ev(path));
  g.dispose();
  await sleep(330);
  assert.deepEqual(calls, []);
});

test('secondary mouse buttons are ignored', () => {
  const { g, calls } = harness(false);
  const path = [el({ 'data-train-id': 'a' })];
  g.down(ev(path, { button: 2 })); g.up(ev(path));
  assert.deepEqual(calls, []);
});
