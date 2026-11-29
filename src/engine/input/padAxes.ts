// Controller axes read as buttons (D468).
//
// Chrome on Android gives a controller it does not know (most third-party Xbox-style pads) a layout of its own: the
// analog triggers, which Android reports as its AXIS_Z / AXIS_RZ (resting at −1, pulled to +1), arrive as extra axes
// 4 and 5 instead of buttons 6 / 7, so LT and RT did nothing and the rebinding screen, which waited for a button, could
// not take them either. Older Chrome puts the right trigger on axis 3 (the right stick's Y) instead.
//
// Here an axis pushed away from where it rests counts as a pad input of its own (a binding value below HOLD, so Hold
// bindings work on it too), and on such a pad LT / RT are read from those axes. Where an axis rests is learned as the
// pad is used: a trigger sits at −1 most of the time, a stick at 0.

/** Binding value of axis k pushed toward +1 is PAD_AXIS_BASE + 2k; toward −1, one more. */
export const PAD_AXIS_BASE = 32;
/** axes 0..33 fit below HOLD (100) */
export const PAD_AXIS_COUNT = 34;
/** a push counts once it has gone this share of the way from rest */
const PRESS = 0.3;
/** within this of −1 / 0 the axis is "at" that value */
const NEAR = 0.1;
/** the longest poll gap counted (a hidden tab must not count as hours at rest) */
const MAX_DT = 0.1;

export function padAxisCode(axis: number, neg: boolean): number {
  return PAD_AXIS_BASE + axis * 2 + (neg ? 1 : 0);
}

/** The axis and direction of a binding value, or null for a button. */
export function padAxisOf(code: number): { axis: number; neg: boolean } | null {
  if (!Number.isInteger(code) || code < PAD_AXIS_BASE || code >= PAD_AXIS_BASE + PAD_AXIS_COUNT * 2) return null;
  const k = code - PAD_AXIS_BASE;
  return { axis: k >> 1, neg: (k & 1) === 1 };
}

/** 'Axis 5+' / 'Axis 2−' */
export function padAxisName(code: number): string | null {
  const a = padAxisOf(code);
  return a ? `Axis ${a.axis}${a.neg ? '−' : '+'}` : null;
}

interface Track {
  /** the axis has left the 0 every axis reads before the pad first reports it */
  moved: boolean;
  /** seconds spent near −1 and near 0 since then */
  low: number;
  zero: number;
}

/** Where the axes of the pad in use rest, and which of them are pushed. */
export class PadAxes {
  private tracks: Track[] = [];
  private id = '';
  private last = -1;

  /** Call once per poll with the pad's id and axes; `now` in seconds. */
  update(id: string, axes: readonly number[], now: number): void {
    if (id !== this.id) {
      this.id = id;
      this.tracks = [];
      this.last = -1;
    }
    const dt = this.last < 0 ? 0 : Math.min(MAX_DT, Math.max(0, now - this.last));
    this.last = now;
    const n = Math.min(axes.length, PAD_AXIS_COUNT);
    for (let k = 0; k < n; k++) {
      const v = axes[k] ?? 0;
      if (!Number.isFinite(v)) continue;
      const t = (this.tracks[k] ??= { moved: false, low: 0, zero: 0 });
      if (!t.moved && Math.abs(v) > 0.001) t.moved = true;
      if (!t.moved) continue;
      if (Math.abs(v + 1) < NEAR) t.low += dt;
      else if (Math.abs(v) < NEAR) t.zero += dt;
    }
  }

  /**
   * The axis spends more time at −1 than at 0: a trigger, not a stick. `strict` (a stick's axis, which a player may
   * hold over for a while) asks for clearly more: three times as long, plus 2 s.
   */
  restsLow(k: number, strict = false): boolean {
    const t = this.tracks[k];
    if (!t || !t.moved) return false;
    return strict ? t.low > 3 * t.zero + 2 : t.low > t.zero;
  }

  /** Axis k is pushed toward +1 (neg = false) or −1 well away from where it rests. */
  pressed(axes: readonly number[], k: number, neg: boolean): boolean {
    const v = axes[k];
    if (v === undefined || !Number.isFinite(v)) return false;
    const low = this.restsLow(k);
    if (neg) return !low && v < -PRESS;
    const rest = low ? -1 : 0;
    return v > rest + (1 - rest) * PRESS;
  }
}
