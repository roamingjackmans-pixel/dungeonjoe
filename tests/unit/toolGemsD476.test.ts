// D476: damage gems in a staff raise its Brain spells; in a talisman they raise only Bless Weapon's Holy. Staffs from
// New Game+ carry a fitted power factor (NG_STAFF_POWER) so a decent Brain caster keeps about 1.3× the melee boss time.
import { describe, expect, it } from 'vitest';
import { inCombat } from './inCombat';
import { GameSession } from '../../src/game/session';
import { newSave } from '../../src/game/save/schema';
import { newCharacter } from '../../src/game/player/character';
import { Rng } from '../../src/engine/rng';
import { effectSpec, runEffects, type EffectCtx } from '../../src/game/effects/run';
import { SPELLS } from '../../src/data/spells';
import { TOOL_GEM_DAMAGE, isDamageGem, perkValue } from '../../src/data/gems';
import { CASTING_TOOLS, NG_STAFF_POWER, staffNgPower, toolNgPower } from '../../src/data/castingTools';
import { spellUtility, toolMult } from '../../src/game/combat/formulas';
import { makeItem } from '../../src/game/items/make';
import { refreshDerived } from '../../src/game/player/player';
import { toolGemDamageMult } from '../../src/game/player/derived';
import { toolSpellSkill } from '../../src/game/skills/use';
import { toolGemNote } from '../../src/ui/menus/spells';
import type { Entity } from '../../src/game/world';
import type { EffectDef, Gem, GemFamily, Item } from '../../src/game/types';

const gem = (...families: GemFamily[]): Gem => ({ perks: families.map((family) => ({ family, level: 30, q: 0 })) });
const val = (family: GemFamily): number => perkValue({ family, level: 30, q: 0 }) / 100;

/** A Cleric (a weapon in the main hand) holding `tool` in the off hand with these gems in it (or in the weapon). */
function caster(seed: string, tool: string, gems: Gem[], where: 'tool' | 'weapon' = 'tool'): { s: GameSession; p: Entity } {
  const ch = newCharacter('cleric', 'Joe', 'p1', new Rng(seed));
  ch.tutorialDone = true;
  ch.stats.prayer = 40;
  ch.stats.brain = 40;
  const s = new GameSession(newSave(1, ch, seed));
  s.start();
  inCombat(s.w);
  const p = s.localPlayer!;
  const t: Item = makeItem(tool, 'common', 1, { sockets: gems.length });
  ch.equipment.off = t;
  ch.twoHanded = false;
  if (where === 'tool') t.sockets = [...gems];
  else ch.equipment.main!.sockets = [...gems];
  refreshDerived(p);
  return { s, p };
}

const ctxOf = (p: Entity, school: 'brain' | 'prayer', o: Partial<EffectCtx> = {}): EffectCtx => ({ sourceId: p.id, team: 0, x: p.x, y: p.y, aimX: p.x + 100, aimY: p.y, targetId: 0, powerMult: 1, isSpell: true, isSkill: false, baseDamage: 0, windupS: 0, tag: 'test', school, ...o });
const firstDamage = (id: string): EffectDef => {
  const walk = (effs: EffectDef[]): EffectDef | undefined => {
    for (const e of effs) {
      if (e.op === 'damage') return e;
      if (e.op === 'zone') return walk(e.tick);
    }
    return undefined;
  };
  return walk(SPELLS[id]!.effect)!;
};
const hit = (s: GameSession, p: Entity, id: string, ctx: EffectCtx): Partial<Record<string, number>> => effectSpec(s.w, firstDamage(id), ctx)!.dmg;
const total = (d: Partial<Record<string, number>>): number => Object.values(d).reduce((a: number, b) => a + (b ?? 0), 0);
const blessAmount = (s: GameSession, p: Entity, powerMult = 1): number => {
  runEffects(s.w, SPELLS.bless_weapon!.effect, ctxOf(p, 'prayer', { powerMult, spellId: 'bless_weapon' }));
  return p.buffs!.find((b) => b.id === 'bless')!.amount;
};

describe('damage gems in staffs and talismans (D476)', () => {
  it('a staff: Brutal raises a Brain spell hit, Ember and Rime add their share of it on top as Fire and Magic', () => {
    const plain = caster('S0', 'arcane_staff', []);
    const base = hit(plain.s, plain.p, 'arcane_bolt', ctxOf(plain.p, 'brain'));
    const g = caster('S1', 'arcane_staff', [gem('brutal', 'ember', 'rime')]);
    const d = hit(g.s, g.p, 'arcane_bolt', ctxOf(g.p, 'brain'));
    const b = base.void!;
    expect(d.void).toBeCloseTo(b * (1 + val('brutal')), 6);
    expect(d.fire).toBeCloseTo(b * (1 + val('brutal')) * val('ember'), 6);
    expect(d.magic).toBeCloseTo(b * (1 + val('brutal')) * val('rime'), 6);
    expect(total(d) / total(base)).toBeCloseTo(toolGemDamageMult(g.p.pl!.derived, 'brain'), 6);
  });

  it("a staff's gems reach its zones' ticks (Void Rift) too, which run without the spell's school", () => {
    const plain = caster('Z0', 'arcane_staff', []);
    const g = caster('Z1', 'arcane_staff', [gem('brutal')]);
    const tick = (x: { s: GameSession; p: Entity }): number => {
      // a zone's tick context, as systems/hazards.ts builds it: no school, the school's lifesteal
      const { school: _school, ...rest } = ctxOf(x.p, 'brain');
      void _school;
      return total(hit(x.s, x.p, 'void_rift', { ...rest, lifestealSchool: 'brain' }));
    };
    expect(tick(g) / tick(plain)).toBeCloseTo(1 + val('brutal'), 6);
  });

  it('the same gems in the weapon do nothing for spells (a weapon gem works for its own hand, D369)', () => {
    const plain = caster('W0', 'arcane_staff', []);
    const g = caster('W1', 'arcane_staff', [gem('brutal', 'ember')], 'weapon');
    expect(total(hit(g.s, g.p, 'arcane_bolt', ctxOf(g.p, 'brain')))).toBeCloseTo(total(hit(plain.s, plain.p, 'arcane_bolt', ctxOf(plain.p, 'brain'))), 6);
    expect(blessAmount(g.s, g.p)).toBeCloseTo(blessAmount(plain.s, plain.p), 9);
  });

  it("a talisman: its damage gems leave prayers' damage alone and make Bless Weapon's Holy bigger by the same multiplier", () => {
    expect(TOOL_GEM_DAMAGE).toEqual({ brain: 'spells', prayer: 'weaponBuff' });
    const plain = caster('T0', 'silver_talisman', []);
    const g = caster('T1', 'silver_talisman', [gem('brutal', 'ember', 'dawn')]);
    expect(total(hit(g.s, g.p, 'sunray', ctxOf(g.p, 'prayer')))).toBeCloseTo(total(hit(plain.s, plain.p, 'sunray', ctxOf(plain.p, 'prayer'))), 6);
    const m = toolGemDamageMult(g.p.pl!.derived, 'prayer');
    expect(m).toBeCloseTo((1 + val('brutal')) * (1 + val('ember') + val('dawn')), 9);
    expect(blessAmount(g.s, g.p) / blessAmount(plain.s, plain.p)).toBeCloseTo(m, 6);
    // on top of the buff's own limits (D182: at most ×3 from Spell Skill, 80% cap): a huge Spell Skill still gets the gems
    const capped = caster('T2', 'silver_talisman', [gem('brutal')]);
    expect(blessAmount(capped.s, capped.p, 1e6)).toBeCloseTo(Math.min(0.8, 0.2 * spellUtility(1e6)) * (1 + val('brutal')), 6);
  });

  it("each school keeps its own: a staff's gems do not reach Bless Weapon, a talisman's do not reach Brain spells", () => {
    const staffOnly = caster('X0', 'arcane_staff', [gem('brutal')]);
    expect(toolGemDamageMult(staffOnly.p.pl!.derived, 'prayer')).toBe(1);
    const talOnly = caster('X1', 'silver_talisman', [gem('brutal')]);
    expect(toolGemDamageMult(talOnly.p.pl!.derived, 'brain')).toBe(1);
  });

  it('the Spells tab says what the gems do: a staff its spell hits and adds, a talisman Bless Weapon', () => {
    const st = caster('N0', 'arcane_staff', [gem('brutal', 'ember')]);
    const b = Math.round((1 + val('brutal')) * 100) / 100;
    expect(toolGemNote(st.p.pl!.derived, 'brain')).toBe(` · staff gems: spell hits ×${b.toFixed(2)}, +${Math.round(val('ember') * 100)}% as Fire on top`);
    expect(toolGemNote(st.p.pl!.derived, 'prayer')).toBe('');
    const tal = caster('N1', 'silver_talisman', [gem('brutal')]);
    expect(toolGemNote(tal.p.pl!.derived, 'prayer')).toBe(` · talisman gems: Bless Weapon's Holy ×${(1 + val('brutal')).toFixed(2)}`);
    expect(toolGemNote(caster('N2', 'arcane_staff', []).p.pl!.derived, 'brain')).toBe('');
  });

  it('damage families are Brutal and the five adds', () => {
    expect((['brutal', 'ember', 'rime', 'storm', 'dawn', 'dusk'] as GemFamily[]).every(isDamageGem)).toBe(true);
    expect((['quicksilver', 'tempo', 'vigor', 'leech', 'lingering', 'expanse', 'fleetfoot'] as GemFamily[]).some(isDamageGem)).toBe(false);
  });
});

describe('New Game+ staff power (D476)', () => {
  it('has NG+1 to NG+10 by zone, never below 1 and never falling as item level rises', () => {
    expect(Object.keys(NG_STAFF_POWER).map(Number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    let last = 1;
    for (let ilvl = 1; ilvl <= 120; ilvl++) {
      const f = staffNgPower(ilvl);
      expect(f).toBeGreaterThanOrEqual(1);
      expect(f).toBeGreaterThanOrEqual(last);
      last = f;
    }
    for (let ilvl = 1; ilvl <= 8; ilvl++) expect(staffNgPower(ilvl)).toBe(1);
    expect(staffNgPower(8 * 3 + 5)).toBe(NG_STAFF_POWER[3]![4]);
    // later item levels keep NG+10 zone 8's
    for (let z = 1; z <= 8; z++) expect(staffNgPower(8 * 14 + z)).toBe(NG_STAFF_POWER[10]![7]);
    expect(staffNgPower(88)).toBeGreaterThan(1.3);
  });

  it("is a staff's only, and shows in its Spell Skill", () => {
    expect(toolNgPower(CASTING_TOOLS.silver_talisman!, 60)).toBe(1);
    expect(toolNgPower(CASTING_TOOLS.arcane_staff!, 60)).toBe(staffNgPower(60));
    const staff = makeItem('arcane_staff', 'epic', 60, {});
    const plain = makeItem('arcane_staff', 'epic', 8, {});
    const skill = (it: Item): number => toolSpellSkill(it, { brain: 0, prayer: 0 });
    const ratio = skill(staff) / skill(plain);
    expect(ratio).toBeCloseTo((toolMult(1.0, 60) / toolMult(1.0, 8)) * staffNgPower(60), 2);
  });
});
