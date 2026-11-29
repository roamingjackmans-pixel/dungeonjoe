// The scaling tables (`npm run balance:scaling`, D473): for seven stat profiles the owner chose, every weapon a player
// with those stats can use that scales only with the profile's stats, and what it deals at item level 50, Epic
// (purple). Read from the real data and player code (spawnPlayer → derived, weaponSpec), nothing copied; it writes
// docs/balance/scaling_tables.md, so the tables stay true after any balance change.
import { describe, it } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { World, type Entity } from '../../src/game/world';
import { Room } from '../../src/game/room';
import { Rng } from '../../src/engine/rng';
import { newCharacter } from '../../src/game/player/character';
import { spawnPlayer, weaponSpec } from '../../src/game/player/player';
import { makeItem } from '../../src/game/items/make';
import { itemName } from '../../src/game/items/generate';
import { itemRequirements } from '../../src/game/items/bases';
import { weaponOf } from '../../src/game/items/weaponOf';
import { WEAPONS } from '../../src/data/weapons';
import { WEAPON_VARIANTS, type WeaponVariantDef } from '../../src/data/weaponVariants';
import { CLASSES, PRIMARY_BOOST, SECONDARY_BOOST, isPrimaryStat, isSecondaryStat } from '../../src/data/classes';
import { SKILLS } from '../../src/data/skills';
import { RARITY_POWER } from '../../src/data/proficiency';
import type { Character, ClassId, Item, Rarity, StatId } from '../../src/game/types';
import { effDmg, lightDps } from './measure';

const OUT = 'docs/balance/scaling_tables.md';
/** "Level 50": the weapon's item level (see the note in the file: a character's level is its stat total − 47). */
const ILVL = 50;
/** Purple is Epic (render/entities.ts RARITY_COLOR: epic #b06bff). */
const RARITY: Rarity = 'epic';

type DmgStat = 'bonk' | 'slicey' | 'brain' | 'prayer';
const DMG_STATS: readonly DmgStat[] = ['bonk', 'slicey', 'brain', 'prayer'];

interface Profile {
  /** the class whose primary (P) and secondary (S) boosts are the profile's */
  cls: ClassId;
  stats: Partial<Record<DmgStat, number>>;
}
/** The owner's seven profiles (D473), the (P) stat first. */
const PROFILES: Profile[] = [
  { cls: 'brute', stats: { bonk: 300, slicey: 20 } },
  { cls: 'duelist', stats: { slicey: 300, bonk: 20 } },
  { cls: 'berserker', stats: { bonk: 150, slicey: 150 } },
  { cls: 'scholar', stats: { brain: 150, slicey: 150 } },
  { cls: 'spearman', stats: { bonk: 150, brain: 150 } },
  { cls: 'cleric', stats: { prayer: 150, bonk: 150 } },
  { cls: 'occultist', stats: { prayer: 150, slicey: 150 } },
];

const r0 = (n: number): string => Math.round(n).toLocaleString('en-US');
const STAT_NAME: Record<StatId, string> = { hp: 'HP', endurance: 'Endurance', bonk: 'Bonk', slicey: 'Slicey', brain: 'Brain', prayer: 'Prayer' };
const label = (k: StatId): string => STAT_NAME[k];
function boostMark(cls: ClassId, k: StatId): string {
  return isPrimaryStat(cls, k) ? ' (P)' : isSecondaryStat(cls, k) ? ' (S)' : '';
}
function profileTitle(p: Profile): string {
  return (Object.entries(p.stats) as [DmgStat, number][]).map(([k, v]) => `${boostMark(p.cls, k).trim()} ${label(k)} ${v}`.trim()).join(', ');
}

function table(head: string[], rows: string[][]): string {
  const line = (r: string[]): string => `| ${r.join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

/** Every weapon a drop can be: each class as it is, and each of its scaling variants (D319; not the starting-only ones). */
function allWeapons(): Item[] {
  const out: Item[] = [];
  for (const def of Object.values(WEAPONS)) {
    const variants: (WeaponVariantDef | undefined)[] = [undefined, ...(WEAPON_VARIANTS[def.id] ?? [])];
    for (const v of variants) {
      const it = makeItem(def.id, RARITY, ILVL, { sockets: 0 });
      it.id = `scal:${def.id}:${v?.id ?? 'base'}`;
      if (v) it.variant = v.id;
      it.name = itemName(null, it);
      out.push(it);
    }
  }
  return out;
}

/** The profile's character: its class, the profile's stats, every other stat at the class's start; nothing worn but `it`. */
function wielder(p: Profile, it: Item, twoHanded: boolean): { w: World; e: Entity } {
  const c: Character = newCharacter(p.cls, 'Scale', 'scale', new Rng('scaling'));
  c.stats = { ...CLASSES[p.cls].stats, ...p.stats };
  c.level = Math.max(1, Object.values(c.stats).reduce((a, b) => a + b, 0) - 47);
  for (const k of Object.keys(c.equipment) as (keyof Character['equipment'])[]) c.equipment[k] = null;
  c.equipment.main = it;
  c.twoHanded = twoHanded;
  const w = new World(`scaling:${p.cls}:${it.id}:${twoHanded}`, Room.empty());
  return { w, e: spawnPlayer(w, c, 0, true, 400, 368) };
}

const sumDmg = (d: Partial<Record<string, number>>): number => Object.values(d).reduce((a: number, b) => a + (b ?? 0), 0);

interface Row {
  name: string;
  grades: string;
  needs: string;
  grip: string;
  hit: number;
  charged: number | null;
  avg: number;
  burst: number;
  sustained: number;
  skills: string;
}

function profileRows(p: Profile): { rows: Row[]; cut: string[] } {
  const allowed = new Set(Object.keys(p.stats));
  const rows: Row[] = [];
  const cut: string[] = [];
  for (const it of allWeapons()) {
    const def = weaponOf(it)!;
    const scales = DMG_STATS.filter((k) => def.grades[k] && def.grades[k] !== '-');
    if (!scales.length || scales.some((k) => !allowed.has(k))) continue;
    const req = itemRequirements(it);
    let best: Row | null = null;
    for (const two of def.twoHandOnly ? [true] : [false, true]) {
      const { w, e } = wielder(p, it, two);
      const d = e.pl!.derived;
      if (!d.weaponMeetsReq) continue;
      const s0 = def.combo[0]!;
      const hit = sumDmg(weaponSpec(w, e, s0.mult).dmg);
      const ch = def.ranged?.chargeS && def.combo.length === 1 ? def.ranged : null;
      const charged = ch?.chargeMult ? sumDmg(weaponSpec(w, e, s0.mult * ch.chargeMult).dmg) : null;
      const dps = lightDps(w, e);
      if (best && hit <= best.hit) continue;
      const skills = (def.skills ?? [])
        .map((id) => SKILLS[id])
        .filter((s) => !!s)
        .map((s) => ({ name: s!.name, dmg: effDmg(s!.effect, 'mult') * d.weaponPower }))
        .filter((s) => s.dmg > 0)
        .map((s) => `${s.name} ${r0(s.dmg)}`)
        .join(', ');
      best = {
        name: it.name,
        grades: scales.map((k) => `${label(k)}${boostMark(p.cls, k)} ${def.grades[k]}`).join(' · '),
        needs: (['bonk', 'slicey', 'brain', 'prayer'] as const).filter((k) => req[k] > 0).map((k) => `${label(k)} ${req[k]}`).join(' · ') || '—',
        grip: two ? '2H' : '1H',
        hit,
        charged,
        avg: dps.perSwing,
        burst: dps.burst,
        sustained: dps.sustained,
        skills: skills || '—',
      };
    }
    if (best) rows.push(best);
    else {
      const short = (['bonk', 'slicey', 'brain', 'prayer'] as const).filter((k) => req[k] > 0).map((k) => `${label(k)} ${req[k]}`).join(' · ');
      cut.push(`${it.name} (needs ${short})`);
    }
  }
  rows.sort((a, b) => b.hit - a.hit || b.sustained - a.sustained);
  return { rows, cut };
}

describe('scaling tables', () => {
  it('measures every weapon for the seven profiles and writes docs/balance/scaling_tables.md', () => {
    const md: string[] = [];
    const out = (s = ''): void => {
      md.push(s);
    };
    out('# Weapon damage by stat profile (generated)');
    out();
    out('Written by `npm run balance:scaling` (tests/sim/scaling.sim.ts, D473) from the live data and the player code: do not edit by hand.');
    out();
    out(`Each table lists every weapon whose scaling uses only that profile's stats (a weapon that also scales with any other stat is left out), that a player with those stats can wield at **item level ${ILVL}**, **Epic (purple, ×${RARITY_POWER[RARITY]} damage)**, +0, no affixes and no gems. Weapons are the 25 classes and every scaling variant a drop can have (D319: Blessed, Arcane, Keen, Heavy…; not the two starting-only ones).`);
    out();
    out(`- **(P) and (S)** are the class's primary and secondary stat boosts (×${PRIMARY_BOOST} and ×${SECONDARY_BOOST} on that stat's scaling, \`statBoosts\`). Each profile is played by the class whose primary and secondary they are; its other stats stay at that class's start. A stat with neither mark has no boost.`);
    out(`- **Level 50** is the weapon's item level. A character's level is its stat total − 47, so these stat lines are characters of level 273 or more, and character level does not enter damage; item level sets the weapon's base damage (×${(1 + 0.45 * (ILVL - 1)).toFixed(2)} at ${ILVL}) and its primary requirement.`);
    out('- **Needs** are the requirements at item level 50 (the primary stat climbs with item level, to at most 90). A weapon is listed if they are met in one grip or the other (two-handing counts Bonk ×1.5 for them, D80), in the grip that hits harder; one that scales right but asks too much is named under its table.');
    out('- **Per hit** is the first light attack on one target (all its damage types; a Bow\'s full charge in brackets); **Avg hit** the light combo\'s average; **Burst** and **Sustained DPS** as in docs/balance/report.md §4 (sustained: swing until the stamina bar is empty, wait, refill). **Skills**: the listed damage multipliers × the weapon\'s power, one use on one target; utility skills are left out. Sorted by Per hit.');
    out('- Staffs and talismans are casting tools, not weapons: their damage is their spells (report §4), so they are not listed.');
    out();
    for (const p of PROFILES) {
      const keys = Object.keys(p.stats) as DmgStat[];
      // the labels must still match the class's boosts (a change to the classes would otherwise mislabel the tables)
      if (!isPrimaryStat(p.cls, keys[0]!)) throw new Error(`${p.cls}: ${keys[0]} is not its primary stat`);
      const { rows, cut } = profileRows(p);
      out(`## ${profileTitle(p)}`);
      out();
      out(`Played by the ${CLASSES[p.cls].name}. ${rows.length} weapons.`);
      out();
      out(
        table(
          ['#', 'Weapon', 'Grades', 'Needs (Lv 50)', 'Grip', 'Per hit', 'Avg hit', 'Burst DPS', 'Sustained DPS', 'Skills (one use)'],
          rows.map((r, i) => [String(i + 1), r.name, r.grades, r.needs, r.grip, r.charged !== null ? `${r0(r.hit)} (${r0(r.charged)})` : r0(r.hit), r0(r.avg), r0(r.burst), r0(r.sustained), r.skills]),
        ),
      );
      out();
      if (cut.length) {
        out(`Scale right but need more than this profile has: ${cut.join('; ')}.`);
        out();
      }
    }
    mkdirSync('docs/balance', { recursive: true });
    writeFileSync(OUT, md.join('\n'));
  });
});
