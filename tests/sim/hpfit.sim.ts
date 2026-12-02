// The New Game+ HP fit (`npm run balance:hpfit`, D475): sizes every NG+ room enemy and boss for a decent build *with
// gems*. Every other HP table was measured on the balance report's plain build (no gems, stats stopped at 99), so a
// player with a socketed weapon cleared New Game+ two to three times faster than meant.
//
// For each cycle (1–10) and zone, with the report's eight builds at the zone's expected level:
// - room: the decent builds' median room time-to-kill is brought back to the plain builds' (stats to 99, as the room
//   HP was tuned) — the kill times the owner set the room tables for;
// - boss: the decent builds' median time to kill the zone boss (all phases, nonstop) is set to the owner's fight length
//   (bossTargetS: D301 / D311 with the D353 / D354 / D367 trims).
// It rewrites NG_GEAR_HP in src/data/roles.ts (between its markers) and prints what it measured. Run it again after a
// change to gems, builds or any enemy HP table; it divides its own factor back out, so a re-run with nothing changed
// writes the same table.
import { describe, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { ngGearHp } from '../../src/data/roles';
import { GEMS } from '../../src/data/gems';
import { BUILDS, LEVEL_AT, ZONES, bossTargetS, buildPlayer, computeLevels, decentPlayer, playerDps, zoneBosses, zoneFoes } from './builds';

const ROLES = 'src/data/roles.ts';
const CYCLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const median = (xs: number[]): number => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};
const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length;
const r3 = (n: number): number => Math.round(n * 1000) / 1000;

describe('New Game+ HP for the decent build (D475)', () => {
  it('fits NG_GEAR_HP and writes it into src/data/roles.ts', () => {
    const t0 = Date.now();
    computeLevels(Math.max(...CYCLES));
    const table: Record<number, { room: number[]; boss: number[] }> = {};
    const lines: string[] = [];
    for (const c of CYCLES) {
      const row = { room: [] as number[], boss: [] as number[] };
      for (const z of ZONES) {
        const L = LEVEL_AT[c]![z - 1]!;
        const roomHp = mean(zoneFoes(z, c).hp) / ngGearHp('room', z, c);
        const boss = zoneBosses(z, c)[0]!;
        const bossHp = boss.totalHp / ngGearHp('boss', boss.def.zone, c);
        const plain = BUILDS.map((b) => {
          const { w, p } = buildPlayer(b, L, z, c, [], { statCap: 99 });
          return playerDps(b, w, p).dps;
        });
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
    for (const b of BUILDS) {
      const { gear } = decentPlayer(b, LEVEL_AT[2]![4]!, 5, 2);
      lines.push(`${b.name}: ${gear.hand} hand, ${gear.families.map((f) => GEMS[f].name).join(' + ')}`);
    }
    const body = [
      'export const NG_GEAR_HP: Record<number, { room: number[]; boss: number[] }> = {',
      ...CYCLES.map((c) => `  ${c}: { room: [${table[c]!.room.join(', ')}], boss: [${table[c]!.boss.join(', ')}] },`),
      '};',
    ].join('\n');
    const src = readFileSync(ROLES, 'utf8');
    const re = /(\/\/ NG_GEAR_HP:BEGIN\n)[\s\S]*?(\n\/\/ NG_GEAR_HP:END)/;
    if (!re.test(src)) throw new Error('NG_GEAR_HP markers not found in roles.ts');
    writeFileSync(ROLES, src.replace(re, (_m, a: string, b: string) => a + body + b));
    for (const l of lines) console.log(l);
    console.log(`NG_GEAR_HP fitted in ${((Date.now() - t0) / 1000).toFixed(1)} s → ${ROLES}`);
  });
});
