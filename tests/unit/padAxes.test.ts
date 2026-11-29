// D468: triggers the browser reports as axes (Chrome on Android with a controller it does not know) work as LT / RT,
// and the rebinding capture can take any trigger read as an axis.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ACTION_BIT } from '../../src/engine/input/actions';
import { defaultGamepad, padName, rebindSwap } from '../../src/engine/input/bindings';
import { InputManager } from '../../src/engine/input/input';
import { PadAxes, padAxisCode, padAxisOf } from '../../src/engine/input/padAxes';
import { inputText } from '../../src/ui/glyphs';

const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const WINDOWS_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

let axes: number[] = [];
let buttons: number[] = [];
let mapping = '';

function stub(ua: string): void {
  vi.stubGlobal('navigator', {
    userAgent: ua,
    getGamepads: () => [{ id: 'USB Gamepad', index: 0, connected: true, mapping, timestamp: 1, axes: [...axes], buttons: buttons.map((v) => ({ pressed: v > 0.5, value: v })) }],
  });
}

/** poll every 1/60 s from `t` for `s` seconds; returns the time reached */
function run(inp: InputManager, t: number, s: number): number {
  const end = t + s;
  for (; t < end; t += 1 / 60) inp.pollGamepad(t);
  return t;
}

beforeEach(() => {
  // Chrome on Android, an unknown Xbox-style pad: 16 buttons, sticks on 0..3, the triggers (Android AXIS_Z / AXIS_RZ)
  // on 4 and 5. Every axis reads 0 until the first motion event, then the triggers rest at −1.
  axes = [0, 0, 0, 0, 0, 0];
  buttons = new Array<number>(16).fill(0);
  mapping = '';
});
afterEach(() => vi.unstubAllGlobals());

describe('padAxes: binding values and rest', () => {
  it('axis binding values sit below HOLD and name their axis', () => {
    expect(padAxisOf(padAxisCode(4, false))).toEqual({ axis: 4, neg: false });
    expect(padAxisOf(padAxisCode(33, true))).toEqual({ axis: 33, neg: true });
    expect(padAxisCode(33, true)).toBeLessThan(100);
    expect(padAxisOf(7)).toBeNull();
    expect(padAxisOf(100)).toBeNull();
    expect(padName(padAxisCode(5, false))).toBe('Axis 5+');
    expect(inputText(padAxisCode(2, true), 'xbox')).toBe('Axis 2−');
  });

  it('a trigger resting at −1 presses at a third of its pull; one resting at 0 at 30%; a stick never rests low', () => {
    const A = new PadAxes();
    let t = 0;
    // axis 0 a stick (at 0, pushed now and then), axis 1 a −1..1 trigger, axis 2 a 0..1 trigger
    for (let i = 0; i < 120; i++, t += 1 / 60) A.update('p', [i % 40 < 5 ? -1 : 0, -1, 0], t);
    expect(A.restsLow(0)).toBe(false);
    expect(A.restsLow(1)).toBe(true);
    expect(A.pressed([0, -0.5, 0], 1, false)).toBe(false);
    expect(A.pressed([0, -0.3, 0], 1, false)).toBe(true);
    expect(A.pressed([0, -1, 0], 1, true)).toBe(false); // a trigger at rest is not "pushed down"
    expect(A.pressed([0, 0, 0.2], 2, false)).toBe(false);
    expect(A.pressed([0, 0, 0.4], 2, false)).toBe(true);
    // the 0 every axis reads before the pad reports it does not count as rest
    const B = new PadAxes();
    for (let i = 0; i < 300; i++) B.update('p', [0], i / 60);
    for (let i = 0; i < 6; i++) B.update('p', [-1], 5 + i / 60);
    expect(B.restsLow(0)).toBe(true);
  });
});

describe('Chrome on Android, an unknown controller (D468)', () => {
  it('LT / RT on axes 4 / 5 work as LT / RT with the default layout: block and attack', () => {
    stub(ANDROID_UA);
    const inp = new InputManager(() => [0, 0]);
    let t = run(inp, 0, 0.2);
    axes[4] = -1;
    axes[5] = -1;
    t = run(inp, t, 0.5);
    expect(inp.padButtonDown(6)).toBe(false);
    expect(inp.padButtonDown(7)).toBe(false);
    axes[4] = 0.2; // LT a little over half pulled
    t = run(inp, t, 0.05);
    expect(inp.padButtonDown(6)).toBe(true);
    expect(inp.sample(0, 0).buttons & ACTION_BIT.block).toBeTruthy();
    axes[4] = -1;
    axes[5] = 1; // RT
    run(inp, t, 0.05);
    expect(inp.padButtonDown(6)).toBe(false);
    expect(inp.padButtonDown(7)).toBe(true);
    const f = inp.sample(0, 0);
    expect(f.buttons & ACTION_BIT.attack).toBeTruthy();
    expect(f.buttons & ACTION_BIT.block).toBeFalsy();
    expect(inp.padTest()?.triggersFromAxes).toBe(true);
  });

  it('the rebinding capture takes a pulled trigger as LT / RT', () => {
    stub(ANDROID_UA);
    const inp = new InputManager(() => [0, 0]);
    axes[4] = -1;
    axes[5] = -1;
    let t = run(inp, 0, 0.5);
    const got: [number, boolean][] = [];
    inp.capturePad = (n, held) => got.push([n, held]);
    axes[5] = 1;
    t = run(inp, t, 0.1);
    axes[5] = -1;
    run(inp, t, 0.05);
    expect(got).toEqual([[7, false]]);
  });

  it('an older Chrome that puts RT on the right stick Y (resting at −1): RT works and the aim is not held up', () => {
    stub(ANDROID_UA);
    axes = [0, 0, 0, 0];
    const inp = new InputManager(() => [0, 0]);
    let t = run(inp, 0, 0.2);
    axes[3] = -1;
    // a stick's axis is taken for a trigger only once it has clearly rested at −1 (over 2 s)
    t = run(inp, t, 2.5);
    expect(inp.padRightStick()).toEqual([0, 0]);
    expect(inp.padButtonDown(7)).toBe(false);
    axes[3] = 1;
    t = run(inp, t, 0.05);
    expect(inp.padButtonDown(7)).toBe(true);
    // the right stick's X still aims
    axes[3] = -1;
    axes[2] = 0.9;
    run(inp, t, 0.05);
    expect(inp.padRightStick()[0]).toBeGreaterThan(0.5);
    expect(inp.padButtonDown(7)).toBe(false);
  });
});

describe('triggers as axes elsewhere: rebinding takes them (D468)', () => {
  it('a non-standard pad on a desktop: a trigger axis is captured as "Axis 4+" and then attacks', () => {
    stub(WINDOWS_UA);
    const inp = new InputManager(() => [0, 0]);
    axes[4] = -1;
    let t = run(inp, 0, 0.5);
    expect(inp.padButtonDown(6)).toBe(false); // no guessing outside Android
    const got: number[] = [];
    inp.capturePad = (n) => got.push(n);
    axes[4] = 1;
    t = run(inp, t, 0.1);
    axes[4] = -1;
    t = run(inp, t, 0.05);
    expect(got).toEqual([padAxisCode(4, false)]);
    const pad = defaultGamepad();
    rebindSwap(pad, 'attack', got[0]!, 0);
    inp.setBindings(inp.kb, pad);
    axes[4] = 0.5;
    run(inp, t, 0.05);
    expect(inp.sample(0, 0).buttons & ACTION_BIT.attack).toBeTruthy();
  });

  it('a standard pad: sticks are never inputs of their own and the capture ignores them', () => {
    stub(WINDOWS_UA);
    mapping = 'standard';
    axes = [0, 0, 0, 0];
    buttons = new Array<number>(17).fill(0);
    const inp = new InputManager(() => [0, 0]);
    let t = run(inp, 0, 0.2);
    const got: number[] = [];
    inp.capturePad = (n) => got.push(n);
    axes[3] = -1; // right stick held up, a long time
    t = run(inp, t, 4);
    axes[3] = 0;
    t = run(inp, t, 0.7);
    expect(inp.padTest()?.down).toEqual([]);
    axes[3] = -1;
    t = run(inp, t, 0.05);
    expect(inp.padRightStick()[1]).toBeLessThan(-0.5);
    expect(inp.padTest()?.down).toEqual([]);
    axes[3] = 0;
    run(inp, t, 0.7);
    expect(got).toEqual([]);
  });

  it('a non-standard pad: a right stick held up a while stays a stick', () => {
    stub(ANDROID_UA);
    axes = [0, 0, 0, 0];
    const inp = new InputManager(() => [0, 0]);
    let t = run(inp, 0, 0.2);
    axes[3] = 0.01;
    t = run(inp, t, 1);
    axes[3] = -1; // aiming straight up for 3 s
    t = run(inp, t, 3);
    axes[3] = 0;
    t = run(inp, t, 0.1);
    expect(inp.padTest()?.down).toEqual([]);
    expect(inp.padButtonDown(7)).toBe(false);
    axes[3] = -1;
    run(inp, t, 0.05);
    expect(inp.padRightStick()[1]).toBeLessThan(-0.5);
  });
});
