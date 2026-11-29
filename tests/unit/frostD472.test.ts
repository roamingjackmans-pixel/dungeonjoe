// D472: frost is weaker. Chill slows an enemy 15% (was 30%); nothing builds Chill while Frozen; and a Freeze never stuns
// a boss: it stands still for 0.5 s, its attack and that attack's telegraphs waiting with it, then carries on with the
// same attack (nothing cancelled, no stagger). The owner's exploit (a Freezing Katana with a Rime gem froze a boss
// again and again, each freeze cancelling its attack) no longer stun-locks it.
import { describe, expect, it } from 'vitest';
import { World, type Entity } from '../../src/game/world';
import { Room } from '../../src/game/room';
import { Rng } from '../../src/engine/rng';
import { newCharacter } from '../../src/game/player/character';
import { spawnPlayer, weaponSpec } from '../../src/game/player/player';
import { spawnEnemy } from '../../src/game/enemies/spawn';
import { startEnemyAttack } from '../../src/game/enemies/attacks';
import { applyControl, applyStatusBuild, hitEnemy } from '../../src/game/combat/damage';
import { BOSS_FREEZE_S, CHILL_SPEED_ENEMY, CHILL_SPEED_PLAYER, speedMult } from '../../src/game/combat/state';
import { stepWorld, SIM_DT } from '../../src/game/sim';
import { makeItem } from '../../src/game/items/make';
import { AFFIXES } from '../../src/data/affixes';
import { BOSSES } from '../../src/data/bosses';
import { TRAINING_DUMMY } from '../../src/data/enemies/special';
import type { AttackDef } from '../../src/game/types';

function bossFight(bossId = 'the_caretaker'): { w: World; p: Entity; boss: Entity } {
  const w = new World('FROST-D472', Room.empty());
  const c = newCharacter('duelist', 'Joe', 'p1', new Rng('frost'));
  // the owner's exploit: a Freezing Katana (the affix at its top roll) with a Lv 50 Orange Rime gem
  const katana = makeItem('katana', 'epic', 8, { sockets: 1, gems: [{ perks: [{ family: 'rime', level: 50, q: 0.5 }] }] });
  katana.affixes = [{ id: 'freezing', value: AFFIXES.freezing!.hi * (1 + 0.2 * (8 - 1)) }];
  c.equipment.main = katana;
  c.twoHanded = true;
  c.stats.slicey = 60;
  c.stats.bonk = 20;
  const p = spawnPlayer(w, c, 0, true, 560, 368);
  const def = BOSSES[bossId]!;
  const boss = spawnEnemy(w, def, 680, 368, { tellS: 0, zone: def.zone });
  // a bar that never empties, so no phase change or death gets in the way
  boss.hp!.max = boss.hp!.hp = 1e12;
  w.refreshLists();
  w.god = true;
  return { w, p, boss };
}

/** The Katana's real hit, without poise (so no poise stagger muddles what the frost does). */
function katanaHit(w: World, p: Entity, boss: Entity): void {
  const spec = weaponSpec(w, p, 1);
  spec.poiseDmg = 0;
  hitEnemy(w, p, boss, spec, p.x, p.y);
}

interface FightLog {
  started: number;
  struck: number;
  cancelled: number;
  freezes: number;
  frozenS: number;
  buildWhileFrozen: number;
}

/** Hit the boss every `everyS` for `sec` seconds and log what its attacks and freezes did. */
function fight(sec: number, everyS: number | null): FightLog {
  const { w, p, boss } = bossFight();
  const log: FightLog = { started: 0, struck: 0, cancelled: 0, freezes: 0, frozenS: 0, buildWhileFrozen: 0 };
  let last: NonNullable<Entity['en']>['attack'] = null;
  let lastPhase = '';
  let nextHit = w.time + 0.5;
  const end = w.time + sec;
  while (w.time < end) {
    // the player stays beside the boss, and its bar stays full (the Katana's Bleed takes 5% of what is left a burst,
    // which would walk it into its next phase, and a phase change does cancel the attack)
    p.x = boss.x - 90;
    p.y = boss.y;
    boss.hp!.hp = boss.hp!.max;
    if (everyS !== null && w.time >= nextHit) {
      nextHit += everyS;
      const frozen = boss.st!.controls.freeze > w.time;
      const before = boss.st!.meters.chill;
      const until = boss.st!.controls.freeze;
      const atk = boss.en!.attack;
      katanaHit(w, p, boss);
      if (frozen && boss.st!.meters.chill !== before) log.buildWhileFrozen++;
      if (boss.st!.controls.freeze > until) {
        log.freezes++;
        // a freeze is 0.5 s, and it leaves the boss on the attack it was making, unstaggered
        expect(boss.st!.controls.freeze - w.time).toBeCloseTo(BOSS_FREEZE_S, 6);
        expect(boss.en!.attack).toBe(atk);
        expect(boss.hp!.staggerUntil).toBeLessThanOrEqual(w.time);
      }
    }
    stepWorld(w);
    if (boss.st!.controls.freeze > w.time) log.frozenS += SIM_DT;
    const a = boss.en!.attack;
    if (a !== last) {
      // the attack before was dropped in its windup: cancelled before it struck
      if (last && lastPhase === 'windup') log.cancelled++;
      if (a) log.started++;
      last = a;
    }
    if (a && a.phase !== 'windup' && lastPhase === 'windup') log.struck++;
    lastPhase = a?.phase ?? '';
  }
  return log;
}

describe('Chill (D472)', () => {
  it('slows an enemy 15% and a player 30%', () => {
    const { w, p, boss } = bossFight();
    const dummy = spawnEnemy(w, TRAINING_DUMMY, 300, 368, { tellS: 0 });
    for (const e of [p, boss, dummy]) e.st!.active.chill = w.time + 3;
    expect(CHILL_SPEED_ENEMY).toBe(0.85);
    expect(CHILL_SPEED_PLAYER).toBe(0.7);
    expect(speedMult(dummy, w)).toBeCloseTo(0.85, 6);
    expect(speedMult(boss, w)).toBeCloseTo(0.85, 6);
    expect(speedMult(p, w)).toBeCloseTo(0.7, 6);
  });

  it('builds nothing while Frozen, then builds again once the freeze ends', () => {
    const { w } = bossFight();
    const dummy = spawnEnemy(w, TRAINING_DUMMY, 300, 368, { tellS: 0 });
    applyStatusBuild(w, dummy, 'chill', 100);
    applyStatusBuild(w, dummy, 'chill', 100);
    expect(dummy.st!.controls.freeze).toBeGreaterThan(w.time);
    applyStatusBuild(w, dummy, 'chill', 30);
    expect(dummy.st!.meters.chill).toBe(0);
    while (dummy.st!.controls.freeze > w.time) stepWorld(w);
    applyStatusBuild(w, dummy, 'chill', 30);
    expect(dummy.st!.meters.chill).toBe(60); // ×2 for Chill (D330)
  });

  it('a frozen player builds no Chill either', () => {
    const { w, p } = bossFight();
    applyControl(w, p, 'freeze', 1.5);
    expect(p.st!.controls.freeze).toBeGreaterThan(w.time);
    applyStatusBuild(w, p, 'chill', 40);
    expect(p.st!.meters.chill).toBe(0);
  });

  it('a non-boss is still frozen 1.5 s, its attack stopped', () => {
    const { w } = bossFight();
    const dummy = spawnEnemy(w, TRAINING_DUMMY, 300, 368, { tellS: 0 });
    applyControl(w, dummy, 'freeze', 1.5);
    expect(dummy.st!.controls.freeze - w.time).toBeCloseTo(1.5, 6);
  });
});

describe('a frozen boss (D472)', () => {
  /** Start one of the boss's telegraphed attacks and let `s` of its windup pass. */
  function windingUp(w: World, p: Entity, boss: Entity, s: number): AttackDef {
    const atk = boss.en!.phaseAttacks.find((a) => a.windupMs >= 900 && a.pattern && a.pattern.kind !== 'projectile')!;
    expect(atk).toBeTruthy();
    startEnemyAttack(w, boss, atk, p);
    for (let i = 0; i < Math.round(s / SIM_DT); i++) stepWorld(w);
    expect(boss.en!.attack?.phase).toBe('windup');
    return atk;
  }

  it('stands still 0.5 s whatever the freeze, then carries on with the same attack', () => {
    const { w, p, boss } = bossFight();
    windingUp(w, p, boss, 0.2);
    const a = boss.en!.attack!;
    const tele = a.teleIds.map((id) => w.get(id)!).filter((t) => t?.tg);
    expect(tele.length).toBeGreaterThan(0);
    const t0 = a.t;
    const left = tele.map((t) => t.tg!.impact - w.time);
    applyControl(w, boss, 'freeze', 1.5);
    expect(boss.st!.controls.freeze - w.time).toBeCloseTo(0.5, 6);
    expect(boss.en!.attack).toBe(a); // not cancelled
    expect(boss.hp!.staggerUntil).toBeLessThanOrEqual(w.time); // not staggered
    // a second freeze while frozen changes nothing
    applyControl(w, boss, 'freeze', 1.5);
    expect(boss.st!.controls.freeze - w.time).toBeCloseTo(0.5, 6);
    const x = boss.x;
    for (let i = 0; i < Math.round(0.45 / SIM_DT); i++) stepWorld(w);
    // held: the windup clock and the telegraphs' time to impact are where they were
    expect(a.t).toBeCloseTo(t0, 6);
    tele.forEach((t, i) => expect(t.tg!.impact - w.time).toBeCloseTo(left[i]!, 6));
    expect(boss.x).toBe(x);
    // then the same attack finishes its windup and strikes
    for (let i = 0; i < 60 * 3 && boss.en!.attack === a && a.phase === 'windup'; i++) stepWorld(w);
    expect(a.phase).not.toBe('windup');
    expect(boss.st!.controls.freeze).toBeLessThanOrEqual(w.time);
  });

  it('is not frozen in the middle of a phase change', () => {
    const { w, boss } = bossFight();
    boss.en!.phaseTransitionUntil = w.time + 2;
    applyControl(w, boss, 'freeze', 1.5);
    expect(boss.st!.controls.freeze).toBeLessThanOrEqual(w.time);
  });

  it("the owner's Freezing Katana with a Rime gem no longer stun-locks a boss", () => {
    // a hit every 0.3 s, quicker than the Katana really swings
    const frost = fight(60, 0.3);
    const calm = fight(60, null);
    expect(frost.freezes).toBeGreaterThan(5); // it does freeze, often
    expect(frost.buildWhileFrozen).toBe(0);
    expect(frost.cancelled).toBe(0); // no freeze cancels an attack
    // its attacks still come and still strike: at least half as many as with nobody hitting it
    expect(frost.struck).toBeGreaterThanOrEqual(calm.struck * 0.5);
    expect(frost.frozenS).toBeLessThan(60 * 0.45);
    // every freeze is 0.5 s, never extended (a frame either side for where in a frame it began)
    expect(Math.abs(frost.frozenS - frost.freezes * BOSS_FREEZE_S)).toBeLessThan(frost.freezes * SIM_DT * 1.01);
  });
});
