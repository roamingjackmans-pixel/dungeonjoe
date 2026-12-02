// The balance report (`npm run balance:report`, D-balance-report): a fast, deterministic look at the game's numbers,
// read from the real data, formulas and player code (nothing copied). It writes docs/balance/report.md and prints the
// findings. Unlike `npm run balance` (bots playing whole campaigns), it does not play: it measures.
//
// What it assumes (stated in the report too): a player at the zone's expected level (tuning.ts EXPECTED_LEVEL; for
// New Game+, the levels one clear of each zone buys), gear of the zone's item level with no affixes (and from NG+1 the
// decent build's gems, D475: builds.ts decentGear), a typical reinforcement, and light attacks only (skills and spells are measured on their own). Enemy resistances
// and weaknesses are left out of time-to-kill.
import { describe, it } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { World, type Entity } from '../../src/game/world';
import { Room } from '../../src/game/room';
import { Rng } from '../../src/engine/rng';
import { newCharacter } from '../../src/game/player/character';
import { spawnPlayer } from '../../src/game/player/player';
import { GRADE_MULT, ngGrowth, damageAfterDefense, itemLevelFor, glowenCycleMult } from '../../src/game/combat/formulas';
import { EXPECTED_LEVEL, zoneShardNeed, zoneShardYield } from '../../src/game/procgen/tuning';
import { WEAPONS } from '../../src/data/weapons';
import { SKILLS } from '../../src/data/skills';
import { ARMOR_GEM_FAMILIES, GEMS, WEAPON_GEM_FAMILIES, gemDropLevel, makeGem } from '../../src/data/gems';
import { reinforceGlowen, reinforceDmgMult as reinforceMult, MAX_REINFORCE } from '../../src/data/essence';
import { RARITY_POWER } from '../../src/data/proficiency';
import type { DamageType, StatId } from '../../src/game/types';
import { effDmg, lightDps, type Dps } from './measure';
import { BRAIN_TO_MELEE, BRAIN_YARDSTICK, BUILDS, LEVEL_AT, MELEE, SHARDS_AT, bossTargetS, buildPlayer, computeLevels, decentGear, decentPlayer, gearIlvl, item, plusFor, playerDps, rarityFor, spellRows, zoneBosses, zoneFoes, type BossRow, type FoeHit, type ZoneFoes } from './builds';

const OUT = 'docs/balance/report.md';
const CYCLES = [0, 1, 2, 3, 4, 5, 6, 7, 10] as const;
const ZONES = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const SHARD_SEEDS = 24;

// ------------------------------------------------------------------ small helpers

const r0 = (n: number): string => (Number.isFinite(n) ? Math.round(n).toLocaleString('en-US') : '∞');
const r1 = (n: number): string => (Number.isFinite(n) ? (Math.round(n * 10) / 10).toString() : '∞');
const r2 = (n: number): string => (Number.isFinite(n) ? (Math.round(n * 100) / 100).toString() : '∞');
const pct = (n: number): string => `${n >= 0 ? '+' : ''}${Math.round(n * 100)}%`;
const mean = (xs: number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const median = (xs: number[]): number => {
  const s = [...xs].sort((a, b) => a - b);
  if (!s.length) return 0;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};
/** Cycles from here on are meant to be brutal (D311: NG+10 needs real skill); one-shot and growth alerts stop. */
const HARD_FROM = 8;
const cycleName = (c: number): string => (c === 0 ? 'First playthrough' : `NG+${c}`);
const WARN = '⚠';

function table(head: string[], rows: (string | number)[][]): string {
  const line = (r: (string | number)[]): string => `| ${r.map((x) => String(x)).join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

interface Finding {
  severity: number;
  area: string;
  text: string;
  fix: string;
}
const findings: Finding[] = [];
function find(severity: number, area: string, text: string, fix: string): void {
  findings.push({ severity, area, text, fix });
}


const casterNotes = new Map<string, string[]>();
function hitsToDie(p: Entity, h: FoeHit): number {
  const d = p.pl!.derived;
  return d.maxHp / Math.max(0.01, damageAfterDefense(h.dmg, d.defense[h.type]));
}

// ------------------------------------------------------------------ the report

const md: string[] = [];
const out = (s = ''): void => {
  md.push(s);
};

function section1(foes: Record<string, ZoneFoes>, bosses: Record<string, BossRow[]>): void {
  out('## 1. Enemies and bosses by zone');
  out();
  out('Room enemies: each roster enemy spawned with the real spawn code (solo); a hit is `attackDamage` for each attack with a damage multiplier. Bosses: every phase walked with the real phase code; the phase bar is the HP that phase has to lose.');
  out();
  for (const c of CYCLES) {
    out(`### ${cycleName(c)}`);
    out();
    const rows: string[][] = [];
    let prevHp = 0;
    let prevHit = 0;
    for (const z of ZONES) {
      const f = foes[`${z}:${c}`]!;
      const hp = mean(f.hp);
      const hit = mean(f.perEnemyAvgHit);
      const flags: string[] = [];
      if (z > 1 && hp < prevHp * 0.98) flags.push(`${WARN} HP below zone ${z - 1}`);
      if (z > 1 && hit < prevHit * 0.98) flags.push(`${WARN} hits softer than zone ${z - 1}`);
      if (z > 1 && hit < prevHit * 0.98) find(3 + (prevHit / hit - 1) * 10, 'Enemy curve', `${cycleName(c)}: zone ${z} room enemies hit for ${r0(hit)} on average, below zone ${z - 1}'s ${r0(prevHit)}.`, 'Make the per-zone damage table climb (zoneDmgFactor / NG_ZONE_ENEMY_DMG).');
      if (z > 1 && hp < prevHp * 0.98) find(2 + (prevHp / hp - 1) * 10, 'Enemy curve', `${cycleName(c)}: zone ${z} room enemies have ${r0(hp)} HP on average, below zone ${z - 1}'s ${r0(prevHp)}.`, 'Check the zone roster mix and the HP curve.');
      rows.push([String(z), r0(hp), `${r0(Math.min(...f.hp))}–${r0(Math.max(...f.hp))}`, r0(hit), `${r0(Math.min(...f.hits.map((h) => h.dmg)))}–${r0(Math.max(...f.hits.map((h) => h.dmg)))}`, flags.join('; ')]);
      prevHp = hp;
      prevHit = hit;
    }
    out(table(['Zone', 'Avg HP', 'HP range', 'Avg hit', 'Hit range', 'Flags'], rows));
    out();
    // per role
    const roles = [...new Set(ZONES.flatMap((z) => Object.keys(foes[`${z}:${c}`]!.byRole)))].sort();
    out('Average hit by role (HP in brackets):');
    out();
    out(
      table(
        ['Role', ...ZONES.map((z) => `Z${z}`)],
        roles.map((r) => [r, ...ZONES.map((z) => {
          const x = foes[`${z}:${c}`]!.byRole[r];
          return x && x.hit.length ? `${r0(mean(x.hit))} (${r0(mean(x.hp))})` : '—';
        })]),
      ),
    );
    out();
    // bosses
    const brows: string[][] = [];
    let prevBossHp = 0;
    let prevBossHit = 0;
    for (const z of ZONES) {
      for (const b of bosses[`${z}:${c}`] ?? []) {
        const allHits = b.phases.flatMap((p) => p.hits.map((h) => h.dmg));
        const avg = mean(allHits);
        const flags: string[] = [];
        if (z > 1 && b.totalHp < prevBossHp * 0.98) {
          flags.push(`${WARN} less HP than zone ${z - 1}'s boss`);
          find(3 + (prevBossHp / b.totalHp - 1) * 8, 'Boss curve', `${cycleName(c)}: ${b.def.name} (zone ${z}) has ${r0(b.totalHp)} HP over all phases, below zone ${z - 1}'s boss (${r0(prevBossHp)}).`, 'Raise its baseHp / phase bars, or lower the previous boss.');
        }
        if (z > 1 && avg < prevBossHit * 0.9) {
          flags.push(`${WARN} hits softer than zone ${z - 1}'s boss`);
          find(2 + (prevBossHit / avg - 1) * 8, 'Boss curve', `${cycleName(c)}: ${b.def.name} (zone ${z}) averages ${r0(avg)} a hit, below zone ${z - 1}'s boss (${r0(prevBossHit)}).`, 'Raise its phase damage multipliers.');
        }
        brows.push([String(z), b.def.name, String(b.phases.length), b.phases.map((p) => r0(p.hp)).join(' / '), r0(b.totalHp), b.phases.map((p) => r0(mean(p.hits.map((h) => h.dmg)))).join(' / '), r0(Math.max(...allHits)), flags.join('; ')]);
        prevBossHp = b.totalHp;
        prevBossHit = avg;
      }
    }
    out(table(['Zone', 'Boss', 'Phases', 'HP per phase', 'Total HP', 'Avg hit per phase', 'Biggest hit', 'Flags'], brows));
    out();
  }
}

function section2(foes: Record<string, ZoneFoes>, bosses: Record<string, BossRow[]>): void {
  out('## 2. Time to kill and hits to die');
  out();
  out(
    'Each build at the zone\'s expected level, with points split as listed, wearing the zone\'s full **medium armour set at Rare (blue)** and its weapon at the zone\'s item level (no affixes), both reinforced as far as that area allows, the weapon at the rarity assumed below. From NG+1 each build is the **decent build** the New Game+ HP is sized for (D475): both weapon sockets filled (a caster\'s casting tool if that serves it better), each gem with the cycle\'s perk count (one in the first zone of NG+1, two after; two in the first zone of NG+2, three after) of the families that raise that build\'s damage most, at the zone\'s average gem level and quality roll (listed under each cycle). Stats go to 999. **DPS** is sustained light-attack damage per second (swing until the stamina bar is empty, then wait for it to refill); casters cast their three best damaging spells as often as cooldowns, cast time and stamina allow, each hit through the game\'s own damage code (Spell Skill, the early bonus, the staff\'s element, the staff\'s damage gems, D476), and swing the weapon in hand with the time and stamina left; a Prayer caster keeps Bless Weapon up on it when that is better (its talisman\'s damage gems make the Holy bigger, D476). **TTK** = seconds of that DPS to kill the zone\'s average room enemy / its boss (all phases). **Hits** = average hits of the zone\'s room enemies / the boss\'s biggest hit to kill the build, after its defense.',
  );
  out();
  out(table(['Cycle', ...ZONES.map((z) => `Z${z}`)], CYCLES.map((c) => [cycleName(c), ...ZONES.map((z) => `L${LEVEL_AT[c]![z - 1]} · ilvl ${gearIlvl(z, c)}${gearIlvl(z, c) > itemLevelFor(z, c) ? ` (drops ${itemLevelFor(z, c)})` : ''} · ${rarityFor(z, c)} +${plusFor(z, c)}`)])));
  out();
  for (const c of CYCLES) {
    out(`### ${cycleName(c)}`);
    out();
    const rows: string[][] = [];
    const ttkBossByZone: Record<number, number[]> = {};
    for (const b of BUILDS) {
      const cells: string[] = [b.name];
      for (const z of ZONES) {
        const level = LEVEL_AT[c]![z - 1]!;
        const { w, p } = c >= 1 ? decentPlayer(b, level, z, c) : buildPlayer(b, level, z, c);
        const d = playerDps(b, w, p);
        if (b.caster) {
          const list = casterNotes.get(b.name) ?? [];
          list.push(`Z${z} ${d.note}`);
          casterNotes.set(b.name, list);
        }
        const f = foes[`${z}:${c}`]!;
        const boss = (bosses[`${z}:${c}`] ?? [])[0];
        const ttkRoom = mean(f.hp) / d.dps;
        const ttkBoss = boss ? boss.totalHp / d.dps : NaN;
        const roomHits = mean(f.hits.map((h) => hitsToDie(p, h)));
        const bossBig = boss ? boss.phases.flatMap((ph) => ph.hits).reduce((m, h) => (h.dmg > m.dmg ? h : m), { dmg: 0, type: 'physical' as DamageType, name: '', kind: '' }) : null;
        const bossHits = bossBig && bossBig.dmg > 0 ? hitsToDie(p, bossBig) : NaN;
        (ttkBossByZone[z] ??= []).push(ttkBoss);
        const dd = p.pl!.derived;
        const meetsReq = b.caster ? (dd.offTool?.meetsReq ?? dd.mainTool?.meetsReq ?? false) : dd.weaponMeetsReq;
        const meets = meetsReq ? '' : ` ${WARN}req`;
        const flag = bossHits < 1 ? ` ${WARN}1-shot` : '';
        cells.push(`${r0(d.dps)} dps · ${r1(ttkRoom)}s / ${r0(ttkBoss)}s · ${r1(roomHits)} / ${r1(bossHits)} hits${meets}${flag}`);
        if (!meetsReq) find(4, 'Builds', `${cycleName(c)} zone ${z}: the ${b.name} build at level ${level} does not meet its own ${b.caster ? 'casting tool' : 'weapon'}'s requirements at item level ${gearIlvl(z, c)} (40% damage, no skills).`, 'Item-level requirements (+2 a level on the primary stat) outpace the points a focused build has; ease reqAtIlvl or the NG+ item level.');
        // from NG+8 the owner wants it brutal (D311): one-shots there are the design, not a finding
        if (bossHits < 1 && c < HARD_FROM) find(6, 'One-shots', `${cycleName(c)} zone ${z}: ${boss!.def.name}'s biggest hit (${bossBig!.name}, ${bossBig!.kind}, ${r0(bossBig!.dmg)} ${bossBig!.type}) kills the ${b.name} build (${r0(p.pl!.derived.maxHp)} HP) in one hit (${r2(bossHits)}).`, 'Cap a boss hit at ~70% of an expected-level player\'s HP, or lower that attack\'s multiplier.');
      }
      rows.push(cells);
    }
    out(table(['Build', ...ZONES.map((z) => `Z${z}`)], rows));
    out();
    for (const [b, notes] of casterNotes) out(`- ${b}: ${notes.join(' · ')}`);
    casterNotes.clear();
    // D476: the casters against the melee builds; the Brain caster with a B staff is what the staffs' factor is fitted on
    // (from NG+1; the first playthrough is shown as it is)
    const dpsOf = (b: (typeof BUILDS)[number], z: number): number => {
      const { w, p } = decentPlayer(b, LEVEL_AT[c]![z - 1]!, z, c);
      return playerDps(b, w, p).dps;
    };
    const vsMelee = (b: (typeof BUILDS)[number]): string => {
      const xs = ZONES.map((z) => {
        const melee = MELEE.map((m) => dpsOf(m, z)).sort((x, y) => x - y)[Math.floor(MELEE.length / 2)]!;
        return (melee / dpsOf(b, z)).toFixed(2);
      });
      return `${b.name.replace(/ caster: /, ' ')} ${xs.join(' ')}`;
    };
    out(`- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×${BRAIN_TO_MELEE}): ${[BRAIN_YARDSTICK, ...BUILDS.filter((b) => b.caster)].map(vsMelee).join(' · ')}.`);
    if (c >= 1) {
      const gemLine = (z: number): string => {
        const g = decentGear(BUILDS[0]!, z, c);
        return `Z${z} ${g.families.length}× Lv ${g.level} ${pct(g.q)}`;
      };
      out(`- Decent gems (two in each build's weapon or casting tool; perks, level, roll): ${ZONES.map(gemLine).join(' · ')}. Families: ${BUILDS.map((b) => { const g = decentGear(b, 5, c); return `${b.name} ${g.hand === 'off' ? '(casting tool) ' : ''}${g.families.map((x) => GEMS[x].name).join(' + ')}`; }).join('; ')}.`);
    }
    out();
    // spread between builds
    const spreadRows: string[][] = [];
    for (const z of ZONES) {
      const xs = ttkBossByZone[z]!.filter((x) => Number.isFinite(x));
      const med = median(xs);
      const lo = Math.min(...xs);
      const hi = Math.max(...xs);
      spreadRows.push([String(z), r0(med), r0(lo), r0(hi), r1(hi / Math.max(1, lo))]);
      // the owner's fight lengths (D301, D311) with the owner's trims (D353, D354, D367), for the decent build (D475);
      // first playthrough under 5 minutes
      const target = bossTargetS(z, c);
      const bossName = (bosses[`${z}:${c}`] ?? [])[0]?.def.name ?? 'the boss';
      const bossHp = r0((bosses[`${z}:${c}`] ?? [])[0]?.totalHp ?? 0);
      if (target === null ? med > 300 : med > target * 1.25 || med < target * 0.75)
        find(
          3 + Math.min(4, med / 300),
          'Boss length',
          `${cycleName(c)} zone ${z}: the median build needs ${r0(med)} s of nonstop hitting to kill ${bossName} (${bossHp} HP), ${r1(med / 60)} minutes before any dodging${target ? ` (target ${r1(target / 60)} min, D301 with the owner's trims)` : ''}.`,
          target ? 'Refit NG_GEAR_HP (`npm run balance:hpfit`, D475), or change its target (bossTargetS).' : 'Trim its boss HP multiplier for this cycle, or the extra phase bars.',
        );
      if (hi / lo > 3) {
        const iHi = ttkBossByZone[z]!.indexOf(hi);
        const iLo = ttkBossByZone[z]!.indexOf(lo);
        find(3 + Math.min(4, hi / lo / 2), 'Build spread', `${cycleName(c)} zone ${z}: the slowest build (${BUILDS[iHi]!.name}) takes ${r0(hi)} s on the boss, ${r1(hi / lo)}× the fastest (${BUILDS[iLo]!.name}, ${r0(lo)} s).`, 'Bring the slow build\'s damage source up (or the fast one down).');
      }
    }
    out('Boss time-to-kill across the builds (seconds):');
    out();
    out(table(['Zone', 'Median', 'Fastest', 'Slowest', 'Slowest ÷ fastest'], spreadRows));
    out();
  }
}

function section3(): void {
  out('## 3. Gems, compared');
  out();
  out('Each gem at the level a zone 5 drop has (first playthrough) and a +0% roll, on the quality build (longsword) at zone 5. Weapon gems are compared by how much they raise sustained light-attack DPS; armour gems by how much they raise effective HP against zone 5\'s room hits. Families that do neither are listed with their raw value.');
  out();
  const lvlRng = new Rng('gemlevel');
  const lvls: number[] = [];
  for (let i = 0; i < 200; i++) lvls.push(gemDropLevel(lvlRng, 5, 0));
  const level = Math.round(mean(lvls));
  const b = BUILDS[2]!;
  const L = LEVEL_AT[0]![4]!;
  const base = buildPlayer(b, L, 5, 0);
  const baseL = lightDps(base.w, base.p);
  const baseDps = baseL.sustained;
  const foes = zoneFoes(5, 0);
  const ehp = (p: Entity): number => p.pl!.derived.maxHp / mean(foes.hits.map((h) => damageAfterDefense(h.dmg, p.pl!.derived.defense[h.type])));
  const baseEhp = ehp(base.p);
  const rows: string[][] = [];
  const dmgGains: { f: string; g: number; burst: number }[] = [];
  for (const f of WEAPON_GEM_FAMILIES) {
    const gem = makeGem(f, { level, q: 0 });
    const g = buildPlayer(b, L, 5, 0, [gem]);
    const gl = lightDps(g.w, g.p);
    const dps = gl.sustained;
    const gain = dps / baseDps - 1;
    const burstGain = gl.burst / baseL.burst - 1;
    const d = g.p.pl!.derived;
    let note = '';
    if (f === 'leech') note = `heals ${r1((d.lifesteal * dps * 10) / d.maxHp * 100)}% max HP per 10 s of attacking`;
    if (Math.abs(gain) > 0.001) dmgGains.push({ f, g: gain, burst: burstGain });
    rows.push([GEMS[f].name, 'weapon', GEMS[f].text.replace('{v}', r1(GEMS[f].value)), Math.abs(gain) > 0.001 || Math.abs(burstGain) > 0.001 ? `${pct(gain)} sustained, ${pct(burstGain)} burst DPS` : '—', note]);
  }
  for (const f of ARMOR_GEM_FAMILIES) {
    const gem = makeGem(f, { level, q: 0 });
    const g = buildPlayer(b, L, 5, 0);
    const body = g.p.pl!.char.equipment.body;
    if (body) {
      body.sockets = [gem];
    }
    // recompute with the gem in the body armour
    const w2 = new World('gemArmor', Room.empty());
    const p2 = spawnPlayer(w2, g.p.pl!.char, 0, true, 400, 368);
    const gain = ehp(p2) / baseEhp - 1;
    rows.push([GEMS[f].name, 'armour', GEMS[f].text.replace('{v}', r1(GEMS[f].value)), Math.abs(gain) > 0.001 ? pct(gain) + ' effective HP' : '—', '']);
  }
  out(`Gem level ${level} (zone 5 drop), +0% roll. Base: ${r0(baseDps)} DPS, ${r1(baseEhp)} average hits to die.`);
  out();
  out(table(['Gem', 'Kind', 'Baseline text', 'Effect on the build', 'Notes'], rows));
  out();
  const brutal = dmgGains.find((x) => x.f === 'brutal')?.g ?? 0;
  for (const x of dmgGains) {
    if (x.f === 'brutal' || brutal <= 0) continue;
    const ratio = x.g / brutal;
    if (ratio > 1.6 || ratio < 0.5) {
      const staminaBound = x.burst > x.g * 1.5;
      find(2 + Math.abs(Math.log2(ratio)) * 2, 'Gems', `${GEMS[x.f as keyof typeof GEMS].name} raises sustained DPS by ${pct(x.g)} (burst ${pct(x.burst)}) where Brutal gives ${pct(brutal)} (${r2(ratio)}× Brutal).${staminaBound ? ' Stamina, not swing time, limits sustained damage, so speed is worth little.' : ''}`, staminaBound ? 'Let it also ease stamina (e.g. Quicksilver adds stamina regen), or raise its value.' : "Bring its baseline value nearer Brutal's (D292 set the elemental adds to Brutal + 20%).");
    }
  }
}

function section4(): void {
  out('## 4. Weapons, weapon skills and spells');
  out();
  out('Every weapon at item level 5, rare, +0, held by a knight whose points (10 in each damage stat, plus 45 shared by the weapon\'s grades in proportion to their weight) suit that weapon. Best grip (one- or two-handed). Skills: listed damage multipliers × the weapon\'s power, per second of cooldown (single target; utility skills show 0).');
  out();
  const rows: string[][] = [];
  const sus: { id: string; v: number }[] = [];
  const skillRates: { id: string; v: number }[] = [];
  for (const wdef of Object.values(WEAPONS)) {
    const grades = wdef.grades;
    const weight: Partial<Record<StatId, number>> = {};
    weight.bonk = GRADE_MULT[grades.bonk];
    weight.slicey = GRADE_MULT[grades.slicey];
    if (grades.brain) weight.brain = GRADE_MULT[grades.brain];
    if (grades.prayer) weight.prayer = GRADE_MULT[grades.prayer];
    const tot = Object.values(weight).reduce((a, b) => a + (b ?? 0), 0) || 1;
    let best: { dps: Dps; grip: string; power: number } | null = null;
    for (const two of wdef.twoHandOnly ? [true] : [false, true]) {
      const c = newCharacter('knight', 'Bal', 'bal', new Rng('w'));
      for (const s of ['bonk', 'slicey', 'brain', 'prayer'] as const) c.stats[s] = Math.min(99, 10 + Math.round((45 * (weight[s] ?? 0)) / tot));
      c.equipment.main = item(wdef.id, 'rare', 5);
      c.equipment.off = null;
      c.twoHanded = two;
      const w = new World(`wpn:${wdef.id}`, Room.empty());
      const p = spawnPlayer(w, c, 0, true, 400, 368);
      const dps = lightDps(w, p);
      if (!best || dps.sustained > best.dps.sustained) best = { dps, grip: two ? '2H' : '1H', power: p.pl!.derived.weaponPower };
    }
    const skills = (wdef.skills ?? []).map((id) => SKILLS[id]).filter((s) => !!s);
    const skillDps = skills.map((s) => (effDmg(s!.effect, 'mult') * best!.power) / Math.max(1, s!.cooldownS));
    const skillSum = skillDps.reduce((a, b) => a + b, 0);
    sus.push({ id: wdef.id, v: best!.dps.sustained });
    skillRates.push({ id: wdef.id, v: skillSum });
    rows.push([wdef.name, `${grades.bonk}/${grades.slicey}${grades.brain ? `/Br ${grades.brain}` : ''}${grades.prayer ? `/Pr ${grades.prayer}` : ''}`, best!.grip, r0(best!.dps.burst), r0(best!.dps.sustained), r0(best!.dps.perSwing), r1(best!.dps.staminaPerHit), skills.map((s, i) => `${s!.name} ${r0(skillDps[i]!)}`).join(', '), '']);
  }
  const med = median(sus.map((x) => x.v));
  const medSk = median(skillRates.map((x) => x.v).filter((x) => x > 0));
  rows.forEach((r, i) => {
    const v = sus[i]!.v;
    const flags: string[] = [];
    if (v > med * 1.35) flags.push(`${WARN} ${r2(v / med)}× median DPS`);
    if (v < med * 0.7) flags.push(`${WARN} ${r2(v / med)}× median DPS`);
    const sk = skillRates[i]!.v;
    if (sk > medSk * 2) flags.push(`${WARN} skills ${r2(sk / medSk)}× median`);
    r[8] = flags.join('; ');
    if (v > med * 1.35 || v < med * 0.7) find(2 + Math.abs(Math.log2(v / med)) * 3, 'Weapons', `${r[0]}: ${r0(v)} sustained light-attack DPS, ${r2(v / med)}× the median weapon (${r0(med)}) at equal fitting stats.`, v > med ? 'Lower its base damage or combo multipliers, or raise its stamina cost.' : 'Raise its base damage / combo multipliers (D40: poor scaling should mean higher base, not lower DPS).');
    if (sk > medSk * 2) find(2 + Math.log2(sk / medSk) * 2, 'Weapon skills', `${r[0]}'s skills deal ${r0(sk)} damage per second of cooldown, ${r2(sk / medSk)}× the median weapon's (${r0(medSk)}).`, 'Lower the skill multipliers or lengthen the cooldowns.');
  });
  out(table(['Weapon', 'Grades', 'Grip', 'Burst DPS', 'Sustained DPS', 'Per swing', 'Stamina/swing', 'Skills (dmg per s of cooldown)', 'Flags'], rows));
  out();
  out('Spells at Spell Skill 100 (single target; fans count one projectile, ticking areas their whole duration):');
  out();
  const sp = spellRows();
  const srows: string[][] = [];
  for (const school of ['brain', 'prayer']) {
    const xs = sp.filter((s) => s.school === school);
    const m = median(xs.map((s) => s.dps));
    const ms = median(xs.map((s) => s.perStam).filter(Number.isFinite));
    for (const s of xs) {
      const flags: string[] = [];
      if (s.dps > m * 2) flags.push(`${WARN} ${r2(s.dps / m)}× school median DPS`);
      if (s.dps < m * 0.4) flags.push(`${WARN} ${r2(s.dps / m)}× school median DPS`);
      if (s.perStam > ms * 2.5) flags.push(`${WARN} ${r2(s.perStam / ms)}× damage per stamina`);
      if (s.dps > m * 2 || s.dps < m * 0.4) find(2 + Math.abs(Math.log2(s.dps / m)) * 1.5, 'Spells', `${s.name} (${school}): ${r1(s.dps)} damage per busy second at Spell Skill 100, ${r2(s.dps / m)}× the ${school} median (${r1(m)}).`, s.dps > m ? 'Lengthen its cooldown or lower its base.' : 'Raise its base or shorten its cooldown (unless its utility is the point).');
      srows.push([s.name, school, r0(s.dmg), r2(s.castS), r1(s.cd), String(s.stamina), r1(s.dps), r1(s.perStam), flags.join('; ')]);
    }
  }
  out(table(['Spell', 'School', 'Damage', 'Cast s', 'Cooldown s', 'Stamina', 'Dmg / busy s', 'Dmg / stamina', 'Flags'], srows));
  out();
}

function section5(): void {
  out('## 5. Economy');
  out();
  out('Shards from clearing every room of a zone once (solo, averaged over seeds; tuning.ts), against what its levels cost (GAME_DESIGN §2.3 target: 80–120%).');
  out();
  const rows: string[][] = [];
  for (const z of ZONES) {
    const y = zoneShardYield(z, SHARD_SEEDS);
    const need = zoneShardNeed(z);
    const ratio = y / need;
    const flag = ratio < 0.8 || ratio > 1.2 ? `${WARN} outside 80–120%` : '';
    if (flag) find(2 + Math.abs(ratio - 1) * 5, 'Economy', `Zone ${z}: one clear yields ${r0(y)} Shards against ${r0(need)} needed (${Math.round(ratio * 100)}%).`, 'Retune ZONE_SHARD_FACTOR for that zone.');
    rows.push([String(z), `${EXPECTED_LEVEL[z - 1]} → ${EXPECTED_LEVEL[z]}`, r0(y), r0(need), `${Math.round(ratio * 100)}%`, flag]);
  }
  out(table(['Zone', 'Levels', 'Shards (rooms)', 'Shards needed', 'Yield', 'Flags'], rows));
  out();
  out('New Game+: levels one clear of each zone (rooms and boss) buys, from level 80:');
  out();
  out(table(['Cycle', ...ZONES.map((z) => `Z${z}`)], CYCLES.filter((c) => c > 0).map((c) => [cycleName(c), ...ZONES.map((z) => `${r0(SHARDS_AT[c]![z - 1]!)} → L${LEVEL_AT[c]![z - 1]}`)])));
  out();
  const stale = CYCLES.filter((c) => c > 0).map((c) => ({ c, zones: ZONES.filter((z) => itemLevelFor(z, c) < itemLevelFor(8, c - 1)) })).filter((x) => x.zones.length);
  for (const x of stale) find(4, 'NG+ loot', `${cycleName(x.c)}: drops in zones ${x.zones[0]}–${x.zones[x.zones.length - 1]} are item level ${itemLevelFor(x.zones[0]!, x.c)}–${itemLevelFor(x.zones[x.zones.length - 1]!, x.c)}, below the item level ${itemLevelFor(8, x.c - 1)} gear the last playthrough ended with, so almost nothing found there is an upgrade.`, "Make itemLevelFor in New Game+ start at the last cycle's top (e.g. 8c + z) or at least never below it.");
  const lv = CYCLES.filter((c) => c > 0).map((c) => LEVEL_AT[c]![7]! - (c === 1 ? EXPECTED_LEVEL[8]! : LEVEL_AT[c - 1]![7]!));
  CYCLES.filter((c) => c > 1).forEach((c, i) => {
    const gained = lv[i + 1]!;
    if (gained < 25) find(4, 'NG+ levels', `${cycleName(c)}: a full clear buys only about ${gained} levels (level costs grow ×1.045 a level), while enemies grow ×${r1(ngGrowth(c) / ngGrowth(c - 1))} in HP and damage; the player's own growth that cycle is nearly all reinforcement.`, 'Flatten the level cost curve past level 80, raise NG+ Shard income, or soften NG_STEPS.');
  });
  out('Reinforcement: each +1 is +20% (×4 at +15), against rarity steps of ×1.06–×1.28. Glowen per step:');
  out();
  out(table(['+', ...Array.from({ length: MAX_REINFORCE }, (_, i) => `+${i + 1}`)], [['Glowen', ...Array.from({ length: MAX_REINFORCE }, (_, i) => r0(reinforceGlowen(i)))], ['Power', ...Array.from({ length: MAX_REINFORCE }, (_, i) => `×${r2(reinforceMult(i + 1))}`)]]));
  out();
  // D471: Glowen from the world keeps pace with the Shards enemies carry, cycle by cycle
  out("Glowen across New Game+ (D471): every Glowen drop (kill puffs, wisps, chests, bosses, reliquaries) is its first-playthrough amount for the zone × this, the same step from the first playthrough's zone that Shards from enemies take (`enemyShardMult`). In brackets, a zone boss's Glowen.");
  out();
  const gCycles = CYCLES.filter((c) => c > 0);
  out(table(['Cycle', ...ZONES.map((z) => `Z${z}`)], gCycles.map((c) => [cycleName(c), ...ZONES.map((z) => `×${r2(glowenCycleMult(z, c))} (${r0(150 * z * glowenCycleMult(z, c))})`)])));
  out();
  const rarSpread = RARITY_POWER.legendary / RARITY_POWER.common;
  if (reinforceMult(MAX_REINFORCE) / rarSpread > 2.5) find(3, 'Gear power', `Reinforcement reaches ×${r2(reinforceMult(MAX_REINFORCE))} at +${MAX_REINFORCE}, while the whole rarity ladder is ×${r2(rarSpread)}: a +15 common out-hits a +0 legendary ${r1(reinforceMult(MAX_REINFORCE) / rarSpread)}×, so drops matter little once reinforcement starts.`, 'Either flatten reinforcement (e.g. +10% a step) or widen rarity power, so finding better gear stays exciting in NG+.');
}

function section6(): void {
  out('## 6. Growth: player against the world');
  out();
  out('How the quality build\'s damage and toughness grow against the zone\'s enemies (zone 1 of the first playthrough = 1.00). A healthy curve keeps both ratios near 1.');
  out();
  const rows: string[][] = [];
  const b = BUILDS[2]!;
  let base: { dps: number; hp: number; foeHp: number; foeHit: number } | null = null;
  for (const c of CYCLES) {
    for (const z of ZONES) {
      const { w, p } = c >= 1 ? decentPlayer(b, LEVEL_AT[c]![z - 1]!, z, c) : buildPlayer(b, LEVEL_AT[c]![z - 1]!, z, c);
      const dps = lightDps(w, p).sustained;
      const f = zoneFoes(z, c);
      const foeHp = mean(f.hp);
      const taken = mean(f.hits.map((h) => damageAfterDefense(h.dmg, p.pl!.derived.defense[h.type])));
      const cur = { dps, hp: p.pl!.derived.maxHp, foeHp, foeHit: taken };
      if (!base) base = cur;
      const kill = foeHp / dps / (base.foeHp / base.dps);
      const surv = cur.hp / taken / (base.hp / base.foeHit);
      const flags: string[] = [];
      if (kill > 2) flags.push(`${WARN} kills ${r1(kill)}× slower`);
      if (surv < 0.5) flags.push(`${WARN} survives ${r1(1 / surv)}× fewer hits`);
      if (kill > 2.5 && c < HARD_FROM) find(3 + kill / 2, 'Growth', `${cycleName(c)} zone ${z}: the quality build needs ${r1(kill)}× as long to kill a room enemy as in zone 1 (${r1(foeHp / dps)} s against ${r1(base.foeHp / base.dps)} s).`, 'Enemy HP is outgrowing player damage here; trim the HP multiplier or give more damage growth.');
      if (surv < 0.4 && c < HARD_FROM) find(3 + 1 / surv / 2, 'Growth', `${cycleName(c)} zone ${z}: the quality build survives ${r1(cur.hp / taken)} average room hits, ${r1(1 / surv)}× fewer than in zone 1 (${r1(base.hp / base.foeHit)}).`, 'Enemy damage is outgrowing player HP and defense here; trim the damage multipliers.');
      rows.push([cycleName(c), String(z), `L${LEVEL_AT[c]![z - 1]}`, r0(dps), r0(foeHp), r1(foeHp / dps), r0(cur.hp), r0(taken), r1(cur.hp / taken), r2(kill), r2(surv), flags.join('; ')]);
    }
  }
  out(table(['Cycle', 'Zone', 'Level', 'DPS', 'Foe HP', 'TTK s', 'Max HP', 'Hit taken', 'Hits to die', 'Kill time ×', 'Survival ×', 'Flags'], rows));
  out();
}

describe('balance report', () => {
  it('measures the game and writes docs/balance/report.md', () => {
    const t0 = Date.now();
    computeLevels(Math.max(...CYCLES));
    const foes: Record<string, ZoneFoes> = {};
    const bosses: Record<string, BossRow[]> = {};
    for (const c of CYCLES)
      for (const z of ZONES) {
        foes[`${z}:${c}`] = zoneFoes(z, c);
        bosses[`${z}:${c}`] = zoneBosses(z, c);
      }
    out('# Balance report (generated)');
    out();
    out('Written by `npm run balance:report` (tests/sim/report.sim.ts) from the live data and formulas: do not edit by hand. The curated write-up of the bot campaigns is docs/BALANCE_REPORT.md. Solo throughout; resistances and weaknesses are not in the kill times; gear has no affixes or set perks, and no gems in the first playthrough; from NG+1 the builds carry the gems of the decent build the New Game+ HP is sized for (D475).');
    out();
    const bodyStart = md.length;
    section1(foes, bosses);
    section2(foes, bosses);
    section3();
    section4();
    section5();
    section6();
    const body = md.splice(bodyStart);
    out('## Findings, worst first');
    out();
    const ranked = [...findings].sort((a, b) => b.severity - a.severity);
    // the same kind of finding repeated across zones is listed once with its worst case first, the rest counted
    const seen = new Map<string, number>();
    let n = 0;
    for (const f of ranked) {
      const key = `${f.area}|${f.fix}`;
      const k = seen.get(key) ?? 0;
      seen.set(key, k + 1);
      if (k >= 3) continue;
      n++;
      out(`${n}. **${f.area}** (severity ${r1(f.severity)}): ${f.text} *Suggested:* ${f.fix}`);
    }
    const hidden = [...seen.values()].reduce((s, v) => s + Math.max(0, v - 3), 0);
    if (hidden) out(`\n(${hidden} more findings of the same kinds are in the tables below.)`);
    if (!findings.length) out('Nothing flagged.');
    out();
    md.push(...body);
    mkdirSync('docs/balance', { recursive: true });
    writeFileSync(OUT, md.join('\n') + '\n');
    console.log(`balance report: ${findings.length} findings, ${((Date.now() - t0) / 1000).toFixed(1)} s → ${OUT}`);
    for (const f of ranked.slice(0, 12)) console.log(` - [${f.area}] ${f.text}`);
  });
});

