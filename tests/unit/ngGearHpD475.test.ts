// D475: New Game+ enemies and bosses are sized for a decent build with gems (NG_GEAR_HP, fitted by
// `npm run balance:hpfit` on the balance report's builds; the fit itself is checked by the report's boss-length findings).
import { describe, expect, it } from 'vitest';
import { NG_GEAR_HP, ngGearHp } from '../../src/data/roles';
import { ENEMIES } from '../../src/data/enemies';
import { THE_CARETAKER } from '../../src/data/bosses/crypt';
import { BOSSES } from '../../src/data/bosses';
import { ARCHMAGISTER_TOCK_PARTS } from '../../src/data/bosses/citadel';
import { enemyFullHp } from '../../src/game/enemies/spawn';

const THE_LANDLORD = BOSSES.the_landlord!;

const CYCLES = Object.keys(NG_GEAR_HP).map(Number);

/** HP as it was before D475: the table emptied for the call, then put back. */
function withoutTable(fn: () => number): number {
  const saved = { ...NG_GEAR_HP };
  for (const k of Object.keys(NG_GEAR_HP)) delete NG_GEAR_HP[Number(k)];
  try {
    return fn();
  } finally {
    Object.assign(NG_GEAR_HP, saved);
  }
}
const factorIn = (fn: () => number): number => fn() / withoutTable(fn);

describe('New Game+ HP for a build with gems (D475)', () => {
  it('has a row for NG+1 to NG+10, every factor above 1, and later cycles use NG+10', () => {
    expect(CYCLES).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const c of CYCLES) {
      for (const kind of ['room', 'boss'] as const) {
        expect(NG_GEAR_HP[c]![kind]).toHaveLength(8);
        for (const f of NG_GEAR_HP[c]![kind]) expect(f).toBeGreaterThan(1);
      }
    }
    for (let z = 1; z <= 8; z++) {
      expect(ngGearHp('room', z, 14)).toBe(ngGearHp('room', z, 10));
      expect(ngGearHp('boss', z, 14)).toBe(ngGearHp('boss', z, 10));
    }
  });

  it('grows every cycle in every zone (a decent build only gets stronger)', () => {
    for (let z = 1; z <= 8; z++) {
      for (const c of CYCLES.slice(1)) {
        expect(ngGearHp('room', z, c)).toBeGreaterThan(ngGearHp('room', z, c - 1));
        expect(ngGearHp('boss', z, c)).toBeGreaterThan(ngGearHp('boss', z, c - 1));
      }
    }
  });

  it('multiplies room enemies by their zone and zone bosses by their own zone', () => {
    const shambler = ENEMIES.shambler!;
    for (const [z, c] of [[1, 1], [4, 2], [8, 3], [6, 12]] as const) expect(factorIn(() => enemyFullHp(shambler, z, c))).toBeCloseTo(ngGearHp('room', z, c), 9);
    // Elites carry it too (×3 on top)
    expect(factorIn(() => enemyFullHp(shambler, 5, 2, { elite: 'vampiric' }))).toBeCloseTo(ngGearHp('room', 5, 2), 9);
    expect(factorIn(() => enemyFullHp(THE_CARETAKER, 1, 2))).toBeCloseTo(ngGearHp('boss', 1, 2), 9);
    expect(factorIn(() => enemyFullHp(THE_LANDLORD, 8, 1))).toBeCloseTo(ngGearHp('boss', 8, 1), 9);
    // a boss labelled as another zone's takes that zone's factor, as its D301 multiplier does
    expect(factorIn(() => enemyFullHp({ ...THE_LANDLORD, zone: 1 }, 8, 2))).toBeCloseTo(ngGearHp('boss', 1, 2), 9);
  });

  it('leaves the first playthrough and boss-only bodies alone', () => {
    for (let z = 1; z <= 8; z++) {
      expect(ngGearHp('room', z, 0)).toBe(1);
      expect(ngGearHp('boss', z, 0)).toBe(1);
    }
    expect(enemyFullHp(THE_CARETAKER, 1, 0)).toBeCloseTo(2520, -1);
    expect(factorIn(() => enemyFullHp(ENEMIES.shambler!, 3, 0))).toBe(1);
    expect(factorIn(() => enemyFullHp(ARCHMAGISTER_TOCK_PARTS.clock_turret!, 7, 2))).toBe(1);
  });
});
