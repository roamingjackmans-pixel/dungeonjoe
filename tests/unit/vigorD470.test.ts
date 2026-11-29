// D470: the Vigor gem tops out at about −50% stamina costs. A full perk (Lv 50, Orange +50%) is −49.95% (it was −72%),
// and a hand's Vigor perks together cut at most 50% (two full gems in a Legendary weapon used to reach the ×0.3 floor).
import { describe, expect, it } from 'vitest';
import { Rng } from '../../src/engine/rng';
import { computeDerived } from '../../src/game/player/derived';
import { newCharacter } from '../../src/game/player/character';
import { makeItem } from '../../src/game/items/make';
import { GEMS, GEM_MAX_LEVEL, VIGOR_MAX_CUT, perkText, perkValue } from '../../src/data/gems';
import type { Gem } from '../../src/game/types';

const fullVigor = (): Gem => ({ perks: [{ family: 'vigor', level: GEM_MAX_LEVEL, q: 0.5 }] });

function katanaWith(gems: Gem[], affixes: { id: string; value: number }[] = []): ReturnType<typeof computeDerived> {
  const c = newCharacter('duelist', 'Joe', 'p', new Rng(1));
  const katana = makeItem('katana', 'legendary', 1, { sockets: gems.length, gems });
  katana.affixes = affixes;
  c.equipment.main = katana;
  // the Katana's requirements met, so its gems work (D466)
  c.stats.bonk = 10;
  c.stats.slicey = 20;
  return computeDerived(c);
}

describe('Vigor (D470)', () => {
  it('a full perk is about −50%, and says so', () => {
    expect(GEMS.vigor.value).toBe(11.1);
    const v = perkValue(fullVigor().perks[0]!);
    expect(v).toBeGreaterThan(49.5);
    expect(v).toBeLessThanOrEqual(VIGOR_MAX_CUT * 100);
    expect(perkText(fullVigor().perks[0]!)).toBe('−50% stamina costs');
    // the baseline (Lv 14-ish, +0%) shows the new value
    expect(perkText({ family: 'vigor' })).toBe('−11% stamina costs');
  });

  it('one full gem cuts the weapon hand\'s stamina costs by about half', () => {
    expect(katanaWith([]).stamCost).toBe(1);
    expect(katanaWith([fullVigor()]).stamCost).toBeCloseTo(1 - 0.4995, 6);
  });

  it('two full gems in one weapon still cut no more than 50%', () => {
    expect(katanaWith([fullVigor(), fullVigor()]).stamCost).toBeCloseTo(0.5, 9);
  });

  it('the cap is on the gems alone: a Frugal affix still adds on top, down to the ×0.3 floor', () => {
    const d = katanaWith([fullVigor(), fullVigor()], [{ id: 'frugal', value: 12 }]);
    expect(d.stamCost).toBeCloseTo(0.38, 9);
  });
});
