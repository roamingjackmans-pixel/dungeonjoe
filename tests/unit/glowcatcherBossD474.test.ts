// D474: a Glowcatcher's +25% gem chance counts for bosses too (it only counted for enemies and chests), and a shield's
// sockets are named for the armor gems they take.
import { describe, expect, it } from 'vitest';
import { World, type Entity } from '../../src/game/world';
import { Room } from '../../src/game/room';
import { Rng } from '../../src/engine/rng';
import { newCharacter } from '../../src/game/player/character';
import { spawnPlayer } from '../../src/game/player/player';
import { bossDrops } from '../../src/game/items/drops';
import { makeItem } from '../../src/game/items/make';
import { socketGem } from '../../src/game/items/inventory';
import { GEM_CHANCE } from '../../src/data/lootTables';
import { makeGem } from '../../src/data/gems';
import { emptySocketText } from '../../src/ui/tooltip';

const N = 400;

/** How many gems each of N boss kills drops, with or without a Glowcatcher on. */
function bossGems(ring: boolean): number[] {
  const w = new World('GLOWCATCHER-D474', Room.empty());
  const c = newCharacter('knight', 'Joe', 'p1', new Rng('glowcatcher'));
  if (ring) c.equipment.ring1 = makeItem('glowcatcher', 'epic', 1);
  spawnPlayer(w, c, 0, true, 400, 368);
  w.refreshLists();
  const gems = (): number => [...w.entities.values()].filter((e: Entity) => e.pk?.kind === 'gem').length;
  return Array.from({ length: N }, (_, i) => {
    const before = gems();
    bossDrops({ w, seed: `GC${i}`, zone: 5, cycle: 0 }, 'b1', 300, 300);
    return gems() - before;
  });
}

describe('Glowcatcher on bosses (D474)', () => {
  it('without one a boss drops a gem 84.5% of the time', () => {
    const g = bossGems(false);
    expect(g.every((n) => n === 0 || n === 1)).toBe(true);
    expect(Math.abs(g.filter((n) => n === 1).length / N - GEM_CHANCE.boss)).toBeLessThan(0.06);
  });

  it('with one it always drops its one gem', () => {
    expect(bossGems(true).every((n) => n === 1)).toBe(true);
  });
});

describe('a shield socket takes armor gems, and says so (D227, D474)', () => {
  it('names the gems an empty socket takes', () => {
    const line = (baseId: string): string => emptySocketText(makeItem(baseId, 'epic', 1, { sockets: 1 }), 0);
    expect(line('kite_shield')).toBe('◇ Empty socket 1 (armor gems)');
    expect(line('longsword')).toBe('◇ Empty socket 1 (weapon gems)');
    expect(line('apprentice_staff')).toBe('◇ Empty socket 1 (weapon gems)');
  });

  it('refuses a weapon gem in a shield as an armor socket', () => {
    const c = newCharacter('knight', 'Joe', 'p', new Rng(1));
    const shield = makeItem('kite_shield', 'epic', 1, { sockets: 1 });
    c.bag.push(shield);
    c.gems = [makeGem('brutal')];
    expect(socketGem(c, shield.id, 0, 0)).toEqual({ ok: false, msg: 'Armor sockets take armor gems only.' });
    const staff = makeItem('apprentice_staff', 'epic', 1, { sockets: 1 });
    c.bag.push(staff);
    c.gems = [makeGem('hearth')];
    expect(socketGem(c, staff.id, 0, 0)).toEqual({ ok: false, msg: 'Weapon sockets take weapon gems only.' });
  });
});
