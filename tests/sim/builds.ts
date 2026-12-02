// What the balance report (report.sim.ts) and the New Game+ HP fit (hpfit.sim.ts) both measure with: the report's
// builds at a zone's expected level and gear, their damage per second, and the zone's room enemies and bosses as the
// real spawn and phase code makes them. Read from the game's own code and data; nothing here re-implements a formula.
import { World, type Entity } from '../../src/game/world';
import { Room } from '../../src/game/room';
import { Rng } from '../../src/engine/rng';
import { newCharacter } from '../../src/game/player/character';
import { spawnPlayer } from '../../src/game/player/player';
import { toolForSchool } from '../../src/game/player/derived';
import { castSpeedFor, spellPowerMult } from '../../src/game/skills/use';
import { effectSpec, runEffects, type EffectCtx } from '../../src/game/effects/run';
import { attackDamage, spawnEnemy } from '../../src/game/enemies/spawn';
import { bossDefOf, bossPhaseCheck, phaseFloor } from '../../src/game/combat/bossPhase';
import { STAT_CAP, attackStaminaCost, levelCost, itemLevelFor, enemyShardMult } from '../../src/game/combat/formulas';
import { EXPECTED_LEVEL } from '../../src/game/procgen/tuning';
import { generateZone } from '../../src/game/procgen/zone';
import { planRoom, planShards } from '../../src/game/procgen/waves';
import { ENEMIES, rosterOf } from '../../src/data/enemies';
import { BOSSES } from '../../src/data/bosses';
import { SPELLS } from '../../src/data/spells';
import { CLASSES } from '../../src/data/classes';
import { ROLE_STATS, SHARD_SCALE, ngBossHpTrim, zoneShardFactor } from '../../src/data/roles';
import { GEMS, MAX_GEM_PERKS, WEAPON_GEM_FAMILIES, gemDropLevel, gemEffect, gemQualityRolls, rollGemQuality } from '../../src/data/gems';
import { ARMOR_SETS } from '../../src/data/armor';
import { expectedReinforce } from '../../src/data/essence';
import { makeItem } from '../../src/game/items/make';
import type { BossDef, ClassId, DamageType, EffectDef, Gem, GemFamily, Item, Rarity, SpellDef, StatId } from '../../src/game/types';
import { effDmg, effDmgBy, lightDps } from './measure';

export const ZONES = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const SHARD_SEEDS = 24;
const r0 = (n: number): string => (Number.isFinite(n) ? Math.round(n).toLocaleString('en-US') : '∞');
const mean = (xs: number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

let idSeq = 0;
const rng = new Rng('balance-report');

export function item(baseId: string, rarity: Rarity, ilvl: number, plus = 0, gems: Gem[] = []): Item {
  const it = makeItem(baseId, rarity, ilvl, { rng, sockets: gems.length, gems });
  it.id = `br${++idSeq}`;
  if (plus > 0) it.plus = plus;
  return it;
}

/** The item level a player wears: the zone's drops, or what they finished the last playthrough with if that is higher. */
export function gearIlvl(zone: number, cycle: number): number {
  return Math.max(itemLevelFor(zone, cycle), cycle > 0 ? itemLevelFor(8, cycle - 1) : 1);
}
/** Expected gear for a zone and cycle (assumptions, stated in the report). */
export function rarityFor(zone: number, cycle: number): Rarity {
  if (cycle >= 1) return 'epic';
  return zone <= 2 ? 'uncommon' : zone <= 5 ? 'rare' : 'epic';
}
/** Reinforcement the Essence found by then allows (the game's own rule, D303). */
export function plusFor(zone: number, cycle: number): number {
  return expectedReinforce(zone, cycle);
}

// ------------------------------------------------------------------ the world's side

export interface FoeHit {
  dmg: number;
  type: DamageType;
  name: string;
  kind: string;
}
export function hitsOf(e: Entity, attacks: { dmgMult: number; type: DamageType; name: string; kind: string }[], phaseMult = 1): FoeHit[] {
  return attacks.filter((a) => a.dmgMult > 0).map((a) => ({ dmg: attackDamage(e, a.dmgMult) * phaseMult, type: a.type, name: a.name, kind: a.kind }));
}

export interface ZoneFoes {
  hp: number[];
  hits: FoeHit[];
  perEnemyAvgHit: number[];
  byRole: Record<string, { hp: number[]; hit: number[] }>;
}
export function zoneFoes(zone: number, cycle: number): ZoneFoes {
  const w = new World(`foes${zone}:${cycle}`, Room.empty());
  const out: ZoneFoes = { hp: [], hits: [], perEnemyAvgHit: [], byRole: {} };
  for (const d of rosterOf(zone)) {
    const e = spawnEnemy(w, d, 640, 300, { zone, cycle, players: 1 });
    const hs = hitsOf(e, d.attacks);
    out.hp.push(e.hp!.max);
    out.hits.push(...hs);
    const avg = mean(hs.map((h) => h.dmg));
    if (hs.length) out.perEnemyAvgHit.push(avg);
    const role = (out.byRole[d.role] ??= { hp: [], hit: [] });
    role.hp.push(e.hp!.max);
    if (hs.length) role.hit.push(avg);
  }
  return out;
}

export interface BossPhaseRow {
  phase: number;
  name: string;
  hp: number;
  hits: FoeHit[];
}
export interface BossRow {
  def: BossDef;
  phases: BossPhaseRow[];
  totalHp: number;
}
/** Every phase of a zone's boss, walked with the real phase code: its bar, then the clamp and the next phase. */
export function zoneBosses(zone: number, cycle: number): BossRow[] {
  const rows: BossRow[] = [];
  for (const def of Object.values(BOSSES).filter((b) => b.zone === zone)) {
    const w = new World(`boss${zone}:${cycle}:${def.id}`, Room.empty());
    const e = spawnEnemy(w, def, 640, 300, { zone, cycle, players: 1 });
    const phases: BossPhaseRow[] = [];
    for (let guard = 0; guard < 12; guard++) {
      const i = e.en!.phase;
      const live = bossDefOf(e) ?? def;
      const ph = live.phases[i];
      const floor = phaseFloor(e);
      phases.push({ phase: i + 1, name: ph?.name ?? (i === 0 ? 'Opening' : `Phase ${i + 1}`), hp: e.hp!.hp - floor, hits: hitsOf(e, e.en!.phaseAttacks, ph?.dmgMult ?? 1) });
      if (floor <= 0) break;
      e.hp!.hp = floor;
      bossPhaseCheck(w, e);
      if (e.en!.phase === i) break;
    }
    rows.push({ def, phases, totalHp: phases.reduce((s, p) => s + p.hp, 0) });
  }
  return rows;
}

// ------------------------------------------------------------------ levels per cycle (Shards)

export function zoneShardsWithBoss(zone: number, cycle: number): number {
  let tot = 0;
  for (let s = 0; s < SHARD_SEEDS; s++) {
    const L = generateZone(`BR${s}`, zone, { cycle });
    for (const r of L.rooms)
      tot += planShards(planRoom(L, r), (id) => ROLE_STATS[ENEMIES[id]!.role].shards * SHARD_SCALE * zoneShardFactor(zone) * (ENEMIES[id]!.mult?.shards ?? 1) * enemyShardMult(zone, cycle));
  }
  const rooms = tot / SHARD_SEEDS;
  const w = new World('bossShards', Room.empty());
  const boss = Object.values(BOSSES).find((b) => b.zone === zone);
  const bossShards = boss ? spawnEnemy(w, boss, 640, 300, { zone, cycle, players: 1 }).en!.shards : 0;
  return rooms + bossShards;
}
export function levelsBought(from: number, shards: number): number {
  let L = from;
  let left = shards;
  while (left >= levelCost(L) && L < 6000) {
    left -= levelCost(L);
    L++;
  }
  return L;
}
/** Expected level at the start of each zone: the design table for the first playthrough, then one clear of each zone. */
export const LEVEL_AT: Record<number, number[]> = {};
export const SHARDS_AT: Record<number, number[]> = {};
export function computeLevels(maxCycle: number): void {
  LEVEL_AT[0] = ZONES.map((z) => EXPECTED_LEVEL[z - 1]! + Math.round((EXPECTED_LEVEL[z]! - EXPECTED_LEVEL[z - 1]!) / 2));
  let L = EXPECTED_LEVEL[8]!;
  // every cycle up to the last one shown: each starts where the one before ended
  for (let c = 1; c <= maxCycle; c++) {
    LEVEL_AT[c] = [];
    SHARDS_AT[c] = [];
    for (const z of ZONES) {
      const s = zoneShardsWithBoss(z, c);
      SHARDS_AT[c]!.push(s);
      const after = levelsBought(L, s);
      LEVEL_AT[c]!.push(Math.round((L + after) / 2));
      L = after;
    }
  }
}

// ------------------------------------------------------------------ the player's side

export interface Build {
  name: string;
  cls: ClassId;
  main: string;
  off?: string;
  twoHanded?: boolean;
  /** shares of the points bought */
  split: Partial<Record<StatId, number>>;
  caster?: 'brain' | 'prayer';
}
export const BUILDS: Build[] = [
  { name: 'Bonk: greathammer (2H)', cls: 'brute', main: 'greathammer', twoHanded: true, split: { bonk: 0.5, hp: 0.3, endurance: 0.2 } },
  { name: 'Slicey: twin daggers', cls: 'duelist', main: 'twin_daggers', off: 'buckler', split: { slicey: 0.5, hp: 0.3, endurance: 0.2 } },
  { name: 'Quality: greatsword + shield', cls: 'knight', main: 'longsword', off: 'kite_shield', split: { bonk: 0.25, slicey: 0.25, hp: 0.3, endurance: 0.2 } },
  { name: 'Bow (Slicey)', cls: 'hunter', main: 'bow', twoHanded: true, split: { slicey: 0.5, hp: 0.3, endurance: 0.2 } },
  { name: 'Crossbow (Bonk)', cls: 'brute', main: 'crossbow', split: { bonk: 0.5, hp: 0.3, endurance: 0.2 } },
  { name: 'Brain caster: staff spells', cls: 'scholar', main: 'rapier', off: 'apprentice_staff', split: { brain: 0.55, hp: 0.3, endurance: 0.15 }, caster: 'brain' },
  // D395: the S staff, on the staffs' flatter scaling table
  { name: "Brain caster: S staff (Archmagister's Rod)", cls: 'scholar', main: 'rapier', off: 'archmagister_rod', split: { brain: 0.55, hp: 0.3, endurance: 0.15 }, caster: 'brain' },
  { name: 'Prayer caster: talisman spells', cls: 'occultist', main: 'dawn_glaive', off: 'silver_talisman', split: { prayer: 0.55, hp: 0.3, endurance: 0.15 }, caster: 'prayer' },
];

/**
 * A build at a level, wearing the zone's gear. `gems` go in the weapon (`o.gemHand` "off": the casting tool). `o.statCap`:
 * the most points a stat takes (the game's 999 by default; 99 is how the report built them before D475, which is what the
 * room enemies' HP was tuned against).
 */
export function buildPlayer(b: Build, level: number, zone: number, cycle: number, gems: Gem[] = [], o: { gemHand?: 'main' | 'off'; statCap?: number } = {}): { w: World; p: Entity } {
  const cap = o.statCap ?? STAT_CAP;
  const c = newCharacter(b.cls, 'Bal', 'bal', new Rng(`${b.name}`));
  const cls = CLASSES[b.cls];
  const stats = { ...cls.stats };
  const pts = Math.max(0, level - 1);
  const keys = Object.keys(b.split) as StatId[];
  let given = 0;
  for (const k of keys) {
    const n = Math.floor(pts * (b.split[k] ?? 0));
    stats[k] = Math.min(cap, stats[k] + n);
    given += n;
  }
  // leftovers to the first stat that has room
  for (let i = 0; given < pts && i < 600; i++) {
    const k = keys.find((s) => stats[s] < cap) ?? 'hp';
    if (stats[k] >= cap) break;
    stats[k]++;
    given++;
  }
  c.stats = stats;
  c.level = level;
  const ilvl = gearIlvl(zone, cycle);
  const rar = rarityFor(zone, cycle);
  const plus = plusFor(zone, cycle);
  const inOff = o.gemHand === 'off' && !!b.off;
  c.equipment.main = item(b.main, rar, ilvl, plus, inOff ? [] : gems);
  c.equipment.off = b.off ? item(b.off, rar, ilvl, plus, inOff ? gems : []) : null;
  // every build wears the zone's full medium set, blue (Rare), reinforced as far as that area allows, so a one-shot
  // alert means the hit is too big, not that the build had no armour (a class starts with only some pieces)
  const medium = ARMOR_SETS.find((st) => st.weight === 'medium' && st.zone === Math.min(8, zone)) ?? ARMOR_SETS.find((st) => st.weight === 'medium')!;
  for (const sl of ['head', 'body', 'legs'] as const) c.equipment[sl] = item(`${medium.id}_${sl}`, 'rare', ilvl, plus);
  c.twoHanded = b.twoHanded ?? false;
  const w = new World(`pl:${b.name}:${zone}:${cycle}`, Room.empty());
  const p = spawnPlayer(w, c, 0, true, 400, 368);
  return { w, p };
}

export interface SpellRow {
  id: string;
  name: string;
  school: string;
  dmg: number;
  castS: number;
  cd: number;
  stamina: number;
  dps: number;
  perStam: number;
}
/** Seconds a spell keeps you busy: its cast plus any channel it holds you in. */
export function busyS(effs: EffectDef[]): number {
  return effs.reduce((s, e) => s + (e.op === 'channel' ? e.durationS : 0), 0);
}
export function spellRows(): SpellRow[] {
  return Object.values(SPELLS)
    .map((s) => {
      const dmg = effDmg(s.effect, 'base');
      const busy = Math.max(s.castS + busyS(s.effect), s.cooldownS);
      return { id: s.id, name: s.name, school: s.school, dmg, castS: s.castS + busyS(s.effect), cd: s.cooldownS, stamina: s.stamina, dps: dmg / busy, perStam: s.stamina > 0 ? dmg / s.stamina : Infinity };
    })
    .filter((r) => r.dmg > 0);
}

/**
 * A spell's damage on one target from this caster, through the game's own damage spec (effectSpec, effects/run.ts):
 * Spell Skill, the staff's element bonus, the early bonus (D343; a zone's ticks run without it, D374) and the staff's
 * damage gems (D476). (Before D476 the report took the listed damage × Spell Skill, without the bonus or the element.)
 */
export function spellDmg(w: World, p: Entity, s: SpellDef): number {
  const powerMult = spellPowerMult(p, s);
  const ctx = (inZone: boolean): EffectCtx => ({
    sourceId: p.id,
    team: 0,
    x: p.x,
    y: p.y,
    aimX: p.x + 100,
    aimY: p.y,
    targetId: 0,
    powerMult,
    isSpell: true,
    isSkill: false,
    baseDamage: p.pl!.derived.weaponPower,
    windupS: 0,
    tag: 'report',
    ...(inZone ? { lifestealSchool: s.school } : { school: s.school, spellId: s.id }),
  });
  return effDmgBy(s.effect, (e, inZone) => Object.values(effectSpec(w, e, ctx(inZone))?.dmg ?? {}).reduce((a: number, b) => a + (b ?? 0), 0));
}

/**
 * `asTuned`: measure a caster as the report did before D476 (listed spell damage × Spell Skill, no early bonus, no staff
 * element, no Bless Weapon): the measure the room enemies' HP was tuned with, which the HP fit's room yardstick keeps.
 */
export interface DpsOpts {
  asTuned?: boolean;
}

/** The weapon buff a caster of this school keeps up on the weapon in its hand (Bless Weapon), if it can cast one. */
function weaponBuffSpell(p: Entity, school: 'brain' | 'prayer'): SpellDef | null {
  const d = p.pl!.derived;
  if (d.mainTool || !d.weaponItem) return null;
  const stat = school === 'brain' ? d.stats.brain : d.stats.prayer;
  return Object.values(SPELLS).find((s) => s.school === school && s.weaponBuff && s.req <= stat) ?? null;
}

/**
 * A caster's damage per second: its best damaging spells (three, or two beside a weapon buff), cast as often as time and
 * stamina allow, and light attacks with the weapon in hand in the time and stamina left. A Prayer caster with a weapon
 * keeps Bless Weapon up if that is better (D476: its talisman's damage gems make the Holy bigger), cast for real through
 * the game's effect code so its size, cap and duration are the game's.
 */
export function casterDps(w: World, p: Entity, school: 'brain' | 'prayer', o: DpsOpts = {}): { dps: number; spells: string[]; spellDps: number; melee: number } {
  const d = p.pl!.derived;
  const stat = school === 'brain' ? d.stats.brain : d.stats.prayer;
  // a spell is cast with its tool's hand: that hand's cast speed (its Quicksilver) and stamina cost (its Vigor), as use.ts does
  const offHand = toolForSchool(d, school)?.hand === 'off';
  const cs = castSpeedFor(w, p, offHand);
  const stamCost = offHand ? d.off.stamCost : d.stamCost;
  const options = Object.values(SPELLS)
    .filter((s) => s.school === school && s.req <= stat && !s.weaponBuff)
    .map((s) => {
      const dmg = o.asTuned ? effDmg(s.effect, 'base') * spellPowerMult(p, s) : spellDmg(w, p, s);
      const castS = s.castS / cs + busyS(s.effect);
      const cd = Math.max(castS, s.cooldownS * (1 - d.spellCdr));
      return { s, dmg, castS, cd };
    })
    .filter((o) => o.dmg > 0)
    .sort((a, b) => b.dmg / b.castS - a.dmg / a.castS);
  const plainLight = lightDps(w, p).sustained;
  // stamina regen caps it (with the regen delay after each spend, about 80% of the regen is usable)
  const usable = d.regen * 0.8;
  const plan = (buff: { sp: SpellDef; castS: number; period: number; uptime: number; light: number } | null) => {
    let room = buff ? 1 - buff.castS / buff.period : 1;
    let dps = 0;
    let stamPerS = buff ? attackStaminaCost(buff.sp.stamina, stamCost, 0, d.maxStam) / buff.period : 0;
    const used: string[] = buff ? [buff.sp.name] : [];
    for (const o of options) {
      if (used.length >= 3 || room <= 0) break;
      const occ = o.castS / o.cd;
      const f = Math.min(1, room / occ);
      dps += (f * o.dmg) / o.cd;
      stamPerS += (f * attackStaminaCost(o.s.stamina, stamCost, 0, d.maxStam)) / o.cd;
      room -= f * occ;
      used.push(o.s.name);
    }
    const cap = stamPerS > 0 ? Math.min(1, usable / stamPerS) : 1;
    // the time and stamina the spells leave go to light attacks with the weapon in hand
    const light = buff ? buff.uptime * buff.light + (1 - buff.uptime) * plainLight : plainLight;
    const melee = light * Math.max(0, room) * Math.max(0, 1 - stamPerS / usable);
    return { dps: dps * cap + melee, spells: used, spellDps: dps * cap, melee };
  };
  const best = plan(null);
  const sp = o.asTuned ? null : weaponBuffSpell(p, school);
  if (!sp) return best;
  // cast it for real, measure the blessed swings, then take it off again
  const buffId = (sp.effect.find((e) => e.op === 'buff') as { id?: string } | undefined)?.id;
  runEffects(w, sp.effect, { sourceId: p.id, team: 0, x: p.x, y: p.y, aimX: p.x, aimY: p.y, targetId: 0, powerMult: spellPowerMult(p, sp), isSpell: true, isSkill: false, baseDamage: d.weaponPower, windupS: 0, tag: 'report', school, spellId: sp.id });
  const b = (p.buffs ?? []).find((x) => x.spell === sp.id || x.id === buffId);
  const durS = b ? b.until - w.time : 0;
  const blessed = lightDps(w, p).sustained;
  p.buffs = (p.buffs ?? []).filter((x) => x !== b);
  const castS = sp.castS / cs;
  const period = Math.max(castS, sp.cooldownS * (1 - d.spellCdr));
  const withBuff = plan({ sp, castS, period, uptime: Math.min(1, durS / period), light: blessed });
  return withBuff.dps > best.dps ? withBuff : best;
}

export function playerDps(b: Build, w: World, p: Entity, o: DpsOpts = {}): { dps: number; burst: number; note: string } {
  if (b.caster) {
    const c = casterDps(w, p, b.caster, o);
    return { dps: c.dps, burst: c.dps, note: `${c.spells.join(', ') || 'no spell castable'}; spells ${r0(c.spellDps)} + weapon ${r0(c.melee)}` };
  }
  const l = lightDps(w, p);
  return { dps: l.sustained, burst: l.burst, note: `${r0(l.perSwing)}/swing` };
}

// ------------------------------------------------------------------ the decent New Game+ build (D475)

/**
 * The owner's boss fight lengths, in seconds of nonstop hitting by the decent build's median: D301's 5 minutes (the
 * Landlord 8) at NG+1 and 8 (11) from NG+2, D311's climb to 9.5 (13.5) by NG+10, then the owner's own trims on top
 * (D353 half at NG+1 and NG+2, D354 0.6–0.9 over NG+3–NG+6, D367 +15% for the NG+1 zone 3 and 4 bosses). None for the
 * first playthrough (its ceiling is 5 minutes).
 */
export function bossTargetS(zone: number, cycle: number): number | null {
  if (cycle < 1) return null;
  const late = Math.min(3, Math.max(0, cycle - 7));
  const base = cycle === 1 ? (zone === 8 ? 480 : 300) : zone === 8 ? 660 + 50 * late : 480 + 30 * late;
  return base * ngBossHpTrim(cycle, zone);
}

/** The report's melee builds (D476: what a Brain caster is measured against). */
export const MELEE = BUILDS.filter((b) => !b.caster && ['greathammer', 'twin_daggers', 'longsword'].includes(b.main));
/**
 * D476: the Brain caster a staff's New Game+ factor is fitted on: the report's Brain caster with a B staff (Arcane,
 * Void and Storm Staffs are B; the report's own Brain rows hold the starter C staff and the S Archmagister's Rod).
 */
export const BRAIN_YARDSTICK: Build = { name: 'Brain caster: B staff (Arcane Staff)', cls: 'scholar', main: 'rapier', off: 'arcane_staff', split: { brain: 0.55, hp: 0.3, endurance: 0.15 }, caster: 'brain' };
/** D476 (owner): a decent Brain caster takes this much longer than the decent melee builds to kill a boss (it stands back). */
export const BRAIN_TO_MELEE = 1.3;

/** Sockets a decent New Game+ weapon has filled: an Epic with two (half of them drop so) or any Legendary. */
export const DECENT_SOCKETS = 2;

/** Perks on each of its gems: the most that cycle's drops carry, from its second zone (its first still has the last cycle's). */
export function decentPerks(zone: number, cycle: number): number {
  const most = (c: number): number => (c <= 0 ? 1 : c === 1 ? 2 : MAX_GEM_PERKS);
  return zone <= 1 ? most(cycle - 1) : most(cycle);
}

const levelMemo = new Map<string, number>();
/** The zone's average gem drop level (D197). */
export function decentGemLevel(zone: number, cycle: number): number {
  const key = `${zone}:${cycle}`;
  let v = levelMemo.get(key);
  if (v === undefined) {
    const r = new Rng(`decent-gem-level:${key}`);
    let s = 0;
    for (let i = 0; i < 2000; i++) s += gemDropLevel(r, zone, cycle);
    v = Math.round(s / 2000);
    levelMemo.set(key, v);
  }
  return v;
}

const qMemo = new Map<number, number>();
/** A gem of that level's average quality roll, the best of its rolls (D284): about −14% below level 25, −1% from it. */
export function decentGemQ(level: number): number {
  const rolls = gemQualityRolls(level);
  let v = qMemo.get(rolls);
  if (v === undefined) {
    const r = new Rng(`decent-gem-q:${rolls}`);
    let s = 0;
    for (let i = 0; i < 20000; i++) s += rollGemQuality(r, rolls);
    v = Math.round((s / 20000) * 1000) / 1000;
    qMemo.set(rolls, v);
  }
  return v;
}

function decentGems(families: GemFamily[], level: number, q: number): Gem[] {
  return Array.from({ length: DECENT_SOCKETS }, () => ({ perks: families.map((family) => ({ family, level, q })) }));
}

const orderMemo = new Map<string, { hand: 'main' | 'off'; order: GemFamily[] }>();
/** Forget the decent builds' gem picks (a build's, or every one): after a change to what the picks are measured on. */
export function clearDecentMemo(b?: Build): void {
  if (!b) orderMemo.clear();
  else for (const k of [...orderMemo.keys()]) if (k.startsWith(`${b.name}:`)) orderMemo.delete(k);
}
/**
 * The perks a decent player fuses toward for a build (fusing picks perks, D286): chosen one at a time, each the family
 * that raises the build's damage per second most, one of each effect a gem (D369), both gems the same. Measured at zone
 * 5 of the cycle. A caster tries its gems in the casting tool and in the weapon and keeps the better.
 */
function perkOrder(b: Build, cycle: number): { hand: 'main' | 'off'; order: GemFamily[] } {
  const key = `${b.name}:${cycle}`;
  const hit = orderMemo.get(key);
  if (hit) return hit;
  const z = 5;
  const level = LEVEL_AT[cycle]![z - 1]!;
  const gl = decentGemLevel(z, cycle);
  const q = decentGemQ(gl);
  const hands: ('main' | 'off')[] = b.caster && b.off ? ['off', 'main'] : ['main'];
  let best: { hand: 'main' | 'off'; order: GemFamily[]; dps: number } | null = null;
  for (const hand of hands) {
    const order: GemFamily[] = [];
    let dps = 0;
    for (let i = 0; i < MAX_GEM_PERKS; i++) {
      let pick: { f: GemFamily; dps: number } | null = null;
      for (const f of WEAPON_GEM_FAMILIES) {
        if (GEMS[f].toolOnly && hand === 'main') continue;
        if (order.some((x) => gemEffect(x) === gemEffect(f))) continue;
        const { w, p } = buildPlayer(b, level, z, cycle, decentGems([...order, f], gl, q), { gemHand: hand });
        const d = playerDps(b, w, p).dps;
        if (!pick || d > pick.dps) pick = { f, dps: d };
      }
      if (!pick) break;
      order.push(pick.f);
      dps = pick.dps;
    }
    if (!best || dps > best.dps) best = { hand, order, dps };
  }
  const res = { hand: best!.hand, order: best!.order };
  orderMemo.set(key, res);
  return res;
}

export interface DecentGear {
  gems: Gem[];
  hand: 'main' | 'off';
  families: GemFamily[];
  level: number;
  q: number;
}
/**
 * What a decent New Game+ player has socketed (D475): both sockets of the weapon (a caster's casting tool if that is
 * better) filled, each gem with the cycle's perk count (decentPerks) of the build's best families, at the zone's average
 * gem level and roll. The first playthrough: none (the report's plain build).
 */
export function decentGear(b: Build, zone: number, cycle: number): DecentGear {
  if (cycle < 1) return { gems: [], hand: 'main', families: [], level: 0, q: 0 };
  const { hand, order } = perkOrder(b, cycle);
  const families = order.slice(0, decentPerks(zone, cycle));
  const level = decentGemLevel(zone, cycle);
  const q = decentGemQ(level);
  return { gems: decentGems(families, level, q), hand, families, level, q };
}
/** The build with its decent gear (decentGear). Needs computeLevels first. */
export function decentPlayer(b: Build, level: number, zone: number, cycle: number): { w: World; p: Entity; gear: DecentGear } {
  const gear = decentGear(b, zone, cycle);
  return { ...buildPlayer(b, level, zone, cycle, gear.gems, { gemHand: gear.hand }), gear };
}
