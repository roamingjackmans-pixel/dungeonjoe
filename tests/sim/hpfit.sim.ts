// The New Game+ fit (`npm run balance:hpfit`, D475, D476). Two tables, in this order:
//
// 1. NG_STAFF_POWER (src/data/castingTools.ts, D476): a staff's power factor by the item level it drops at, so the decent
//    Brain caster with a B staff (BRAIN_YARDSTICK) takes BRAIN_TO_MELEE (1.3×) the decent melee builds' median time to
//    kill each zone boss. Iterated until it settles (the Brain build's gem picks follow its spells), then held at 1 or
//    more and never falling as item level rises.
// 2. NG_GEAR_HP (src/data/roles.ts, D475): sizes every NG+ room enemy and boss for a decent build *with gems*. Every
//    other HP table was measured on the balance report's plain build (no gems, stats stopped at 99), so a player with a
//    socketed weapon cleared New Game+ two to three times faster than meant. For each cycle (1–10) and zone, with the
//    report's eight builds at the zone's expected level:
//    - room: the decent builds' median room time-to-kill is brought back to the plain builds' (stats to 99, as the room
//      HP was tuned: no staff factor, casters measured as the report did then, `asTuned`) — the kill times the owner set
//      the room tables for;
//    - boss: the decent builds' median time to kill the zone boss (all phases, nonstop) is set to the owner's fight
//      length (bossTargetS: D301 / D311 with the D353 / D354 / D367 trims).
//
// It rewrites both tables between their markers and prints what it measured. Run it again after a change to gems,
// builds, spells, staffs or any enemy HP table; it divides its own factors back out, so a re-run with nothing changed
// writes the same tables.
import { describe, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { ngGearHp } from '../../src/data/roles';
import { NG_STAFF_POWER, staffNgPower } from '../../src/data/castingTools';
import { GEMS } from '../../src/data/gems';
import { BRAIN_TO_MELEE, BRAIN_YARDSTICK, BUILDS, LEVEL_AT, MELEE, ZONES, bossTargetS, buildPlayer, clearDecentMemo, computeLevels, decentPlayer, playerDps, zoneBosses, zoneFoes, type Build } from './builds';

const ROLES = 'src/data/roles.ts';
const TOOLS = 'src/data/castingTools.ts';
const CYCLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const median = (xs: number[]): number => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};
const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length;
const r3 = (n: number): number => Math.round(n * 1000) / 1000;

/** Run `fn` with the staff table emptied (the game as the room HP was tuned), then put it back. */
function withoutStaffTable<T>(fn: () => T): T {
  const saved = { ...NG_STAFF_POWER };
  for (const k of Object.keys(NG_STAFF_POWER)) delete NG_STAFF_POWER[Number(k)];
  try {
    return fn();
  } finally {
    Object.assign(NG_STAFF_POWER, saved);
  }
}

const decentDps = (b: Build, z: number, c: number): number => {
  const { w, p } = decentPlayer(b, LEVEL_AT[c]![z - 1]!, z, c);
  return playerDps(b, w, p).dps;
};
/** A Brain build's boss time over the decent melee builds' median (the same boss, so the inverse of their damage). */
const brainRatio = (b: Build, z: number, c: number): number => median(MELEE.map((m) => decentDps(m, z, c))) / decentDps(b, z, c);

function fitStaff(lines: string[]): Record<number, number[]> {
  // start from what is there (a re-run settles at once)
  const f: Record<number, number[]> = {};
  for (const c of CYCLES) f[c] = ZONES.map((z) => staffNgPower(z + 8 * c));
  const put = (): void => {
    for (const k of Object.keys(NG_STAFF_POWER)) delete NG_STAFF_POWER[Number(k)];
    for (const c of CYCLES) NG_STAFF_POWER[c] = [...f[c]!];
  };
  put();
  for (let iter = 0; iter < 12; iter++) {
    clearDecentMemo(BRAIN_YARDSTICK);
    let worst = 0;
    for (const c of CYCLES) {
      for (const z of ZONES) {
        const off = brainRatio(BRAIN_YARDSTICK, z, c) / BRAIN_TO_MELEE;
        // close enough: leave it (so a re-run, from the rounded table, writes the same table)
        if (Math.abs(off - 1) < 0.002) continue;
        const next = f[c]![z - 1]! * off;
        worst = Math.max(worst, Math.abs(next / f[c]![z - 1]! - 1));
        f[c]![z - 1] = next;
      }
    }
    put();
    lines.push(`staff fit pass ${iter + 1}: largest change ${(worst * 100).toFixed(2)}%`);
    if (worst < 0.002) break;
  }
  // never below the formula, never lower at a higher item level
  let floor = 1;
  for (const c of CYCLES) {
    f[c] = f[c]!.map((x) => {
      floor = Math.max(floor, x);
      return r3(floor);
    });
  }
  put();
  clearDecentMemo();
  return f;
}

describe('New Game+ fit: staff power (D476) and HP for the decent build (D475)', () => {
  it('fits NG_STAFF_POWER and NG_GEAR_HP and writes them into src/data', () => {
    const t0 = Date.now();
    computeLevels(Math.max(...CYCLES));
    const lines: string[] = [];

    // ---- 1. staffs
    const staff = fitStaff(lines);
    const brains = [BRAIN_YARDSTICK, ...BUILDS.filter((b) => b.caster === 'brain')];
    for (const c of CYCLES) {
      lines.push(
        `NG+${c} staff ×${staff[c]!.join(' ')} | boss time ÷ melee median: ${brains.map((b) => `${b.name.replace('Brain caster: ', '')} ${ZONES.map((z) => brainRatio(b, z, c).toFixed(2)).join(' ')}`).join(' | ')}`,
      );
    }

    // ---- 2. HP
    const table: Record<number, { room: number[]; boss: number[] }> = {};
    for (const c of CYCLES) {
      const row = { room: [] as number[], boss: [] as number[] };
      for (const z of ZONES) {
        const L = LEVEL_AT[c]![z - 1]!;
        const roomHp = mean(zoneFoes(z, c).hp) / ngGearHp('room', z, c);
        const boss = zoneBosses(z, c)[0]!;
        const bossHp = boss.totalHp / ngGearHp('boss', boss.def.zone, c);
        const plain = withoutStaffTable(() =>
          BUILDS.map((b) => {
            const { w, p } = buildPlayer(b, L, z, c, [], { statCap: 99 });
            return playerDps(b, w, p, { asTuned: true }).dps;
          }),
        );
        const decent = BUILDS.map((b) => {
          const { w, p, gear } = decentPlayer(b, L, z, c);
          return { dps: playerDps(b, w, p).dps, gear };
        });
        const plainRoom = median(plain.map((d) => roomHp / d));
        const decentRoom = median(decent.map((d) => roomHp / d.dps));
        const decentBoss = median(decent.map((d) => bossHp / d.dps));
        const target = bossTargetS(z, c)!;
        const roomF = plainRoom / decentRoom;
        const bossF = target / decentBoss;
        row.room.push(r3(roomF));
        row.boss.push(r3(bossF));
        const g = decent[0]!.gear;
        lines.push(
          `NG+${c} z${z} L${L}: room ${plainRoom.toFixed(2)} s plain, ${decentRoom.toFixed(2)} s decent → ×${roomF.toFixed(3)} | boss ${boss.def.name} ${decentBoss.toFixed(0)} s decent, target ${target.toFixed(0)} → ×${bossF.toFixed(3)} | gems Lv ${g.level} q ${g.q} ×${g.families.length}`,
        );
      }
      table[c] = row;
    }
    // what each build socketed (NG+2 zone 5)
    for (const b of [...BUILDS, BRAIN_YARDSTICK]) {
      const { gear } = decentPlayer(b, LEVEL_AT[2]![4]!, 5, 2);
      lines.push(`${b.name}: ${gear.hand} hand, ${gear.families.map((f) => GEMS[f].name).join(' + ')}`);
    }

    const write = (file: string, name: string, body: string): void => {
      const src = readFileSync(file, 'utf8');
      const re = new RegExp(`(// ${name}:BEGIN\\n)[\\s\\S]*?(\\n// ${name}:END)`);
      if (!re.test(src)) throw new Error(`${name} markers not found in ${file}`);
      writeFileSync(file, src.replace(re, (_m, a: string, b: string) => a + body + b));
    };
    write(TOOLS, 'NG_STAFF_POWER', ['export const NG_STAFF_POWER: Record<number, number[]> = {', ...CYCLES.map((c) => `  ${c}: [${staff[c]!.join(', ')}],`), '};'].join('\n'));
    write(
      ROLES,
      'NG_GEAR_HP',
      [
        'export const NG_GEAR_HP: Record<number, { room: number[]; boss: number[] }> = {',
        ...CYCLES.map((c) => `  ${c}: { room: [${table[c]!.room.join(', ')}], boss: [${table[c]!.boss.join(', ')}] },`),
        '};',
      ].join('\n'),
    );
    for (const l of lines) console.log(l);
    console.log(`NG_STAFF_POWER and NG_GEAR_HP fitted in ${((Date.now() - t0) / 1000).toFixed(1)} s → ${TOOLS}, ${ROLES}`);
  });
});
