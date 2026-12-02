// Measurements shared by the balance report (report.sim.ts) and the scaling tables (scaling.sim.ts): light-attack
// damage from the real damage spec, swing timings, attack speed and stamina, and the single-target damage of an effect
// list. Read from the game's own code and data; nothing here re-implements a formula.
import type { World, Entity } from '../../src/game/world';
import { attackCost, attackSpeedOf, weaponSpec } from '../../src/game/player/player';
import type { EffectDef, WeaponDef } from '../../src/game/types';

export interface Dps {
  burst: number;
  sustained: number;
  perSwing: number;
  staminaPerHit: number;
}
/** Light-attack damage per second with the real damage spec, swing timings, attack speed and stamina. */
export function lightDps(w: World, p: Entity, wpn: WeaponDef = p.pl!.derived.weapon): Dps {
  const d = p.pl!.derived;
  const spd = attackSpeedOf(w, p);
  let dmg = 0;
  let time = 0;
  const n = wpn.combo.length;
  wpn.combo.forEach((s, i) => {
    const spec = weaponSpec(w, p, s.mult);
    // a thrown ring that comes back (Chakrams, D320) hits the same target twice
    const passes = s.hitbox.shape === 'proj' && s.hitbox.returns ? 2 : 1;
    dmg += Object.values(spec.dmg).reduce((a, b) => a + (b ?? 0), 0) * passes;
    const last = i === n - 1;
    // a queued swing starts 45% into the recovery; the last one's recovery is 15% longer and runs out (player.ts)
    time += (s.windupMs + s.activeMs + s.recoverMs * (last ? 1.15 : 0.45)) / 1000 / spd;
  });
  // a bow or crossbow that charges (D88): a full charge, if that is the better rate
  const ch = wpn.ranged?.chargeS && n === 1 ? wpn.ranged : null;
  if (ch?.chargeS) {
    const s = wpn.combo[0]!;
    const cdmg = Object.values(weaponSpec(w, p, s.mult * (ch.chargeMult ?? 1)).dmg).reduce((a, b) => a + (b ?? 0), 0);
    const ctime = (Math.max(s.windupMs / 1000 / spd, ch.chargeS) + (s.activeMs + s.recoverMs * 1.15) / 1000 / spd);
    if (cdmg / ctime > dmg / time) {
      dmg = cdmg;
      time = ctime;
    }
  }
  const perSwing = dmg / n;
  const burst = dmg / time;
  const cost = attackCost(w, p, wpn.stamina);
  // swing until the bar is empty (each swing needs its full cost), then wait out the delay and refill
  const swings = Math.max(1, Math.floor(d.maxStam / Math.max(1, cost)));
  const burstT = (swings * time) / n;
  const refill = 0.6 + (swings * cost) / Math.max(1, d.regen);
  const sustained = (swings * perSwing) / (burstT + refill);
  return { burst, sustained, perSwing, staminaPerHit: cost };
}

/** A damage effect of an effect list. */
export type DamageEffect = Extract<EffectDef, { op: 'damage' }>;

/**
 * Single-target damage of an effect list, each damage effect's hit as `hit` says (`inZone`: a zone's tick, which the game
 * runs without the spell's school, D374), times its ticks and the share of a scatter that lands on one target.
 */
export function effDmgBy(effs: EffectDef[] | undefined, hit: (e: DamageEffect, inZone: boolean) => number, inZone = false): number {
  let t = 0;
  for (const e of effs ?? []) {
    switch (e.op) {
      case 'damage': {
        // scattered circles (Comet Barrage): the share that lands on one target of about 40 px radius
        const pat = e.pattern;
        const share = pat.kind === 'randomCircles' ? pat.n * Math.min(1, ((pat.r + 40) / Math.max(1, pat.within ?? pat.r * 4)) ** 2) : 1;
        t += hit(e, inZone) * (e.ticks ?? 1) * share;
        break;
      }
      case 'zone':
        t += (e.durationS / Math.max(0.05, e.tickS)) * effDmgBy(e.tick, hit, true) + (e.burst ? effDmgBy([e.burst], hit, true) : 0);
        break;
      case 'channel':
        t += (e.durationS / Math.max(0.05, e.tickS)) * effDmgBy(e.tick, hit, inZone);
        break;
      case 'chain':
        t += effDmgBy([e.hit], hit, inZone);
        break;
      case 'repeat':
        t += e.count * effDmgBy([e.effect], hit, inZone);
        break;
      case 'sequence':
        t += e.steps.reduce((s, x) => s + effDmgBy([x.effect], hit, inZone), 0);
        break;
      case 'charge':
        t += e.maxMult * effDmgBy([e.release], hit, inZone);
        break;
      case 'dash':
        t += effDmgBy([e.hitOnEntry, e.hitOnExit, e.hitOnLand].filter((x): x is EffectDef => !!x), hit, inZone);
        break;
      default:
        break;
    }
  }
  return t;
}

/** Single-target damage of an effect list, in units of `base` (spells) or `mult` (skills). */
export function effDmg(effs: EffectDef[] | undefined, key: 'base' | 'mult'): number {
  return effDmgBy(effs, (e) => e[key] ?? 0);
}
