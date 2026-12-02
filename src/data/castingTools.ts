// CONTENT_ITEMS §6: staffs (Brain) and talismans (Prayer). toolMult = grade × (1 + 0.35 (ilvl − 1)).
import type { CastingToolDef, WeaponDef } from '../game/types';

export const CASTING_TOOLS: Record<string, CastingToolDef> = {
  apprentice_staff: { id: 'apprentice_staff', name: 'Apprentice Staff', weight: 2.5, school: 'brain', req: 8, grade: 0.9, gradeLetter: 'C', castSpeed: 1.0, flavor: "Scholar's start. Still has the price tag.", draw: 't_staff' },
  arcane_staff: { id: 'arcane_staff', name: 'Arcane Staff', weight: 3, school: 'brain', req: 14, grade: 1.0, gradeLetter: 'B', castSpeed: 1.0, flavor: 'Hums when nobody is listening.', draw: 't_staff_arcane' },
  void_staff: { id: 'void_staff', name: 'Void Staff', weight: 3, school: 'brain', req: 12, grade: 1.0, gradeLetter: 'B', castSpeed: 1.0, bonus: { element: 'void', pct: 0.2 }, flavor: 'Found in a dumpster. It found him back.', draw: 't_staff_void' },
  storm_staff: { id: 'storm_staff', name: 'Storm Staff', weight: 3.5, school: 'brain', req: 16, grade: 1.0, gradeLetter: 'B', castSpeed: 1.1, bonus: { element: 'magic', pct: 0.2 }, flavor: 'Do not hold it during weather.', draw: 't_staff_storm' },
  archmagister_rod: { id: 'archmagister_rod', name: "Archmagister's Rod", weight: 2, school: 'brain', req: 24, grade: 1.25, gradeLetter: 'S', castSpeed: 1.15, flavor: 'Tock left it on the counter.', draw: 't_rod' },
  wooden_talisman: { id: 'wooden_talisman', name: 'Wooden Talisman', weight: 0.5, school: 'prayer', req: 8, grade: 0.9, gradeLetter: 'C', castSpeed: 1.0, flavor: "Pyre Priest's start. Whittled during a sermon, then lightly singed.", draw: 't_talisman_wood' },
  silver_talisman: { id: 'silver_talisman', name: 'Silver Talisman', weight: 0.8, school: 'prayer', req: 14, grade: 1.0, gradeLetter: 'B', castSpeed: 1.0, flavor: 'Tarnishes near liars. Always tarnished.', draw: 't_talisman_silver' },
  sunlight_talisman: { id: 'sunlight_talisman', name: 'Sunlight Talisman', weight: 1, school: 'prayer', req: 20, grade: 1.1, gradeLetter: 'A', castSpeed: 1.05, bonus: { element: 'holy', pct: 0.2 }, flavor: 'Praise it. It likes that.', draw: 't_talisman_sun' },
  saints_relic: { id: 'saints_relic', name: "Saint's Relic", weight: 1.5, school: 'prayer', req: 26, grade: 1.25, gradeLetter: 'S', castSpeed: 1.15, bonus: { pct: 0.15, heals: true }, flavor: 'A finger bone, still warm with Glowen. Whose, nobody says.', draw: 't_relic' },
};

export const CASTING_TOOL_IDS = Object.keys(CASTING_TOOLS);

/**
 * D476: Brain spells keep pace in New Game+. A staff above item level 8 (a New Game+ drop, D299: ilvl = zone + 8 × cycle)
 * has its power (toolMult, so its Spell Skill) multiplied by its item level's factor, by the cycle (row) and zone (column)
 * that item level drops in; later item levels keep NG+10 zone 8's. Fitted by `npm run balance:hpfit` (tests/sim/hpfit.sim.ts)
 * so the decent Brain caster with a B staff takes about 30% longer than the decent melee builds to kill each boss (the
 * owner's: a caster stands back, safer, so a little slower). Never below 1 and never lower at a higher item level, so a
 * New Game+ staff is never weaker than the formula or than one from earlier.
 */
// NG_STAFF_POWER:BEGIN
export const NG_STAFF_POWER: Record<number, number[]> = {
  1: [1, 1, 1, 1, 1, 1, 1, 1],
  2: [1, 1.005, 1.036, 1.059, 1.079, 1.084, 1.091, 1.098],
  3: [1.1, 1.112, 1.121, 1.139, 1.159, 1.171, 1.189, 1.199],
  4: [1.209, 1.221, 1.232, 1.251, 1.271, 1.29, 1.301, 1.314],
  5: [1.326, 1.336, 1.346, 1.36, 1.378, 1.396, 1.406, 1.42],
  6: [1.43, 1.442, 1.454, 1.469, 1.489, 1.506, 1.516, 1.52],
  7: [1.526, 1.529, 1.533, 1.539, 1.547, 1.553, 1.57, 1.575],
  8: [1.581, 1.584, 1.586, 1.594, 1.6, 1.607, 1.61, 1.614],
  9: [1.617, 1.621, 1.624, 1.631, 1.639, 1.654, 1.664, 1.674],
  10: [1.687, 1.697, 1.706, 1.719, 1.736, 1.749, 1.76, 1.771],
};
// NG_STAFF_POWER:END

/** A staff's New Game+ factor at this item level (D476); 1 in the first playthrough. */
export function staffNgPower(ilvl: number): number {
  const l = Math.round(ilvl);
  if (l <= 8) return 1;
  const cycles = Object.keys(NG_STAFF_POWER).map(Number);
  if (!cycles.length) return 1;
  const last = Math.max(...cycles);
  const cycle = Math.floor((l - 1) / 8);
  // past the table: its last value (NG+10 zone 8), so a later staff is never weaker than an earlier one
  if (cycle > last) return NG_STAFF_POWER[last]?.[7] ?? 1;
  return NG_STAFF_POWER[cycle]?.[((l - 1) % 8)] ?? 1;
}

/** A casting tool's power on top of its grade and item level (D476): a staff's New Game+ factor, a talisman's 1. */
export function toolNgPower(def: Pick<CastingToolDef, 'school'>, ilvl: number): number {
  return def.school === 'brain' ? staffNgPower(ilvl) : 1;
}

/**
 * A staff or talisman held in the weapon hand (D117) swings like this: a modest bash with no weapon skills
 * and it casts its spells on Q/E/R, the weapon-skill keys (D201).
 * A staff is a long stick (Bonk D, Brain E); a talisman is a short smack (Bonk E, Prayer D, 25% of it Holy).
 */
export function toolBash(t: CastingToolDef): WeaponDef {
  const staff = t.school === 'brain';
  return {
    id: t.id,
    name: t.name,
    weight: t.weight,
    grades: staff ? { bonk: 'D', slicey: '-', brain: 'E' } : { bonk: 'E', slicey: '-', prayer: 'D' },
    req: staff ? { bonk: 0, slicey: 0, brain: t.req } : { bonk: 0, slicey: 0, prayer: t.req },
    speedClass: staff ? 'medium' : 'fast',
    combo: staff
      ? [
          { windupMs: 260, activeMs: 100, recoverMs: 260, mult: 1, hitbox: { shape: 'arc', angleDeg: 90, r: 85 }, step: 10 },
          { windupMs: 300, activeMs: 110, recoverMs: 320, mult: 1.15, hitbox: { shape: 'thrust', w: 26, l: 110 }, step: 14 },
        ]
      : [
          { windupMs: 180, activeMs: 80, recoverMs: 200, mult: 1, hitbox: { shape: 'arc', angleDeg: 70, r: 60 }, step: 8 },
          { windupMs: 180, activeMs: 80, recoverMs: 260, mult: 1.1, hitbox: { shape: 'arc', angleDeg: 70, r: 60 }, step: 8 },
        ],
    // a casting tool is a poor club: 65% less than it used to hit (D128; was 20 / 16)
    base1: staff ? 7 : 5.6,
    stamina: staff ? 12 : 9,
    poiseDmg: staff ? 16 : 10,
    reviveValue: 1.5,
    skills: ['', '', ''],
    ...(staff ? {} : { holyPct: 0.25 }),
    flavor: t.flavor,
    draw: t.draw,
    legendaryNames: [],
  };
}

/** Is this base id a staff or talisman (which may go in either hand, D117)? */
export function isCastingTool(baseId: string): boolean {
  return !!CASTING_TOOLS[baseId];
}
