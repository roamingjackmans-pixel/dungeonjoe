// D471: Glowen from the world grows across New Game+ at the same rate as Shards from enemies. Every source (kills,
// wisps, chests, bosses, reliquaries) takes the Shard curve's step from the first playthrough's same zone; the first
// playthrough is unchanged.
import { describe, expect, it } from 'vitest';
import { World, type Entity } from '../../src/game/world';
import { Room } from '../../src/game/room';
import { Rng } from '../../src/engine/rng';
import { newCharacter } from '../../src/game/player/character';
import { spawnPlayer } from '../../src/game/player/player';
import { spawnEnemy } from '../../src/game/enemies/spawn';
import { bossDrops, chestDrops } from '../../src/game/items/drops';
import { enemyShardMult, glowenCycleMult } from '../../src/game/combat/formulas';
import { BOSSES } from '../../src/data/bosses';

function glowenFrom(drop: (w: World) => void): number {
  const w = new World('GLOWEN-D471', Room.empty());
  const c = newCharacter('knight', 'Joe', 'p1', new Rng('glowen'));
  spawnPlayer(w, c, 0, true, 400, 368);
  w.refreshLists();
  drop(w);
  return [...w.entities.values()].filter((e: Entity) => e.pk?.kind === 'glowen').reduce((s, e) => s + e.pk!.amount, 0);
}

const chest = (zone: number, cycle: number): number => glowenFrom((w) => chestDrops({ w, seed: 'G', zone, cycle }, 'c1', 'treasure', 300, 300));
const boss = (zone: number, cycle: number): number => glowenFrom((w) => bossDrops({ w, seed: 'G', zone, cycle }, 'b1', 300, 300));

/** Shards a boss of this zone carries at this cycle, from the real spawn code. */
function bossShards(zone: number, cycle: number): number {
  const w = new World('SHARDS-D471', Room.empty());
  const def = Object.values(BOSSES).find((b) => b.zone === zone)!;
  return spawnEnemy(w, def, 640, 300, { zone, cycle, players: 1 }).en!.shards;
}

describe('Glowen across New Game+ (D471)', () => {
  it('is unchanged in the first playthrough', () => {
    for (let z = 1; z <= 8; z++) {
      expect(glowenCycleMult(z, 0)).toBe(1);
      expect(chest(z, 0)).toBe(60 * z);
      expect(boss(z, 0)).toBe(150 * z);
    }
  });

  it('takes the Shard curve: NG+1 ×9.1 at zone 1 … ×1.35 at zone 8, then ×1.1 a cycle', () => {
    expect(glowenCycleMult(1, 1)).toBeCloseTo(9.135, 3);
    expect(glowenCycleMult(8, 1)).toBeCloseTo(1.35, 3);
    expect(glowenCycleMult(8, 3) / glowenCycleMult(8, 2)).toBeCloseTo(1.1, 9);
    for (let c = 1; c <= 6; c++) for (let z = 1; z <= 8; z++) expect(glowenCycleMult(z, c)).toBeCloseTo(enemyShardMult(z, c) / enemyShardMult(z, 0), 9);
  });

  it('chests and bosses pay it, as much more as a boss carries more Shards', () => {
    for (const c of [1, 2, 4]) {
      for (const z of [1, 4, 8]) {
        const shardRate = bossShards(z, c) / bossShards(z, 0);
        // Shards are whole numbers, so their ratio is a touch off the curve; within 1%
        expect(chest(z, c) / chest(z, 0) / glowenCycleMult(z, c)).toBeCloseTo(1, 2);
        expect(boss(z, c) / boss(z, 0) / shardRate).toBeGreaterThan(0.99);
        expect(boss(z, c) / boss(z, 0) / shardRate).toBeLessThan(1.01);
      }
    }
  });
});
