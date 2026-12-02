# Balance report (generated)

Written by `npm run balance:report` (tests/sim/report.sim.ts) from the live data and formulas: do not edit by hand. The curated write-up of the bot campaigns is docs/BALANCE_REPORT.md. Solo throughout; resistances and weaknesses are not in the kill times; gear has no affixes or set perks, and no gems in the first playthrough; from NG+1 the builds carry the gems of the decent build the New Game+ HP is sized for (D475).

## Findings, worst first

1. **One-shots** (severity 6): NG+1 zone 8: The Landlord's biggest hit (Supernova, pierce, 2,878 void) kills the Slicey: twin daggers build (732 HP) in one hit (0.93). *Suggested:* Cap a boss hit at ~70% of an expected-level player's HP, or lower that attack's multiplier.
2. **One-shots** (severity 6): NG+1 zone 8: The Landlord's biggest hit (Supernova, pierce, 2,878 void) kills the Bow (Slicey) build (722 HP) in one hit (0.91). *Suggested:* Cap a boss hit at ~70% of an expected-level player's HP, or lower that attack's multiplier.
3. **One-shots** (severity 6): NG+1 zone 8: The Landlord's biggest hit (Supernova, pierce, 2,878 void) kills the Brain caster: staff spells build (722 HP) in one hit (0.91). *Suggested:* Cap a boss hit at ~70% of an expected-level player's HP, or lower that attack's multiplier.
4. **Build spread** (severity 5.9): NG+10 zone 8: the slowest build (Prayer caster: talisman spells) takes 3,004 s on the boss, 5.8× the fastest (Brain caster: S staff (Archmagister's Rod), 519 s). *Suggested:* Bring the slow build's damage source up (or the fast one down).
5. **Build spread** (severity 5.9): NG+10 zone 6: the slowest build (Prayer caster: talisman spells) takes 2,125 s on the boss, 5.8× the fastest (Brain caster: S staff (Archmagister's Rod), 368 s). *Suggested:* Bring the slow build's damage source up (or the fast one down).
6. **Build spread** (severity 5.9): NG+10 zone 7: the slowest build (Prayer caster: talisman spells) takes 2,116 s on the boss, 5.8× the fastest (Brain caster: S staff (Archmagister's Rod), 366 s). *Suggested:* Bring the slow build's damage source up (or the fast one down).
7. **Weapons** (severity 4.8): Crossbow: 109 sustained light-attack DPS, 0.53× the median weapon (207) at equal fitting stats. *Suggested:* Raise its base damage / combo multipliers (D40: poor scaling should mean higher base, not lower DPS).
8. **Gems** (severity 4.6): Quicksilver raises sustained DPS by +3% (burst +7%) where Brutal gives +6% (0.41× Brutal). Stamina, not swing time, limits sustained damage, so speed is worth little. *Suggested:* Let it also ease stamina (e.g. Quicksilver adds stamina regen), or raise its value.
9. **Weapons** (severity 4.5): Club: 372 sustained light-attack DPS, 1.8× the median weapon (207) at equal fitting stats. *Suggested:* Lower its base damage or combo multipliers, or raise its stamina cost.
10. **Spells** (severity 4.2): Comet Barrage (brain): 2.9 damage per busy second at Spell Skill 100, 0.36× the brain median (8). *Suggested:* Raise its base or shorten its cooldown (unless its utility is the point).
11. **Weapon skills** (severity 4.1): Colossal Sword's skills deal 340 damage per second of cooldown, 2.05× the median weapon's (166). *Suggested:* Lower the skill multipliers or lengthen the cooldowns.
12. **Weapons** (severity 4.1): Twin Daggers: 332 sustained light-attack DPS, 1.61× the median weapon (207) at equal fitting stats. *Suggested:* Lower its base damage or combo multipliers, or raise its stamina cost.
13. **Weapon skills** (severity 4): Twin Daggers's skills deal 334 damage per second of cooldown, 2.01× the median weapon's (166). *Suggested:* Lower the skill multipliers or lengthen the cooldowns.
14. **Builds** (severity 4): First playthrough zone 1: the Brain caster: S staff (Archmagister's Rod) build at level 6 does not meet its own casting tool's requirements at item level 1 (40% damage, no skills). *Suggested:* Item-level requirements (+2 a level on the primary stat) outpace the points a focused build has; ease reqAtIlvl or the NG+ item level.
15. **Builds** (severity 4): First playthrough zone 2: the Brain caster: S staff (Archmagister's Rod) build at level 15 does not meet its own casting tool's requirements at item level 2 (40% damage, no skills). *Suggested:* Item-level requirements (+2 a level on the primary stat) outpace the points a focused build has; ease reqAtIlvl or the NG+ item level.
16. **Weapons** (severity 3.9): Twin Axes: 324 sustained light-attack DPS, 1.57× the median weapon (207) at equal fitting stats. *Suggested:* Lower its base damage or combo multipliers, or raise its stamina cost.
17. **Weapons** (severity 3.8): Bow: 136 sustained light-attack DPS, 0.66× the median weapon (207) at equal fitting stats. *Suggested:* Raise its base damage / combo multipliers (D40: poor scaling should mean higher base, not lower DPS).
18. **Enemy curve** (severity 3.8): First playthrough: zone 8 room enemies hit for 100 on average, below zone 7's 108. *Suggested:* Make the per-zone damage table climb (zoneDmgFactor / NG_ZONE_ENEMY_DMG).
19. **Enemy curve** (severity 3.2): NG+4: zone 7 room enemies have 159,319 HP on average, below zone 6's 177,739. *Suggested:* Check the zone roster mix and the HP curve.
20. **Enemy curve** (severity 3.1): NG+10: zone 7 room enemies have 1,001,278 HP on average, below zone 6's 1,112,797. *Suggested:* Check the zone roster mix and the HP curve.
21. **Enemy curve** (severity 3.1): NG+6: zone 7 room enemies have 325,094 HP on average, below zone 6's 360,013. *Suggested:* Check the zone roster mix and the HP curve.
22. **Gear power** (severity 3): Reinforcement reaches ×3.25 at +15, while the whole rarity ladder is ×1.28: a +15 common out-hits a +0 legendary 2.5×, so drops matter little once reinforcement starts. *Suggested:* Either flatten reinforcement (e.g. +10% a step) or widen rarity power, so finding better gear stays exciting in NG+.
23. **Boss curve** (severity 2.9): NG+1: The Bloatking (zone 3) averages 631 a hit, below zone 2's boss (702). *Suggested:* Raise its phase damage multipliers.

(119 more findings of the same kinds are in the tables below.)

## 1. Enemies and bosses by zone

Room enemies: each roster enemy spawned with the real spawn code (solo); a hit is `attackDamage` for each attack with a damage multiplier. Bosses: every phase walked with the real phase code; the phase bar is the HP that phase has to lose.

### First playthrough

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 90 | 18–180 | 26 | 8–48 |  |
| 2 | 122 | 28–279 | 29 | 5–70 |  |
| 3 | 166 | 38–378 | 43 | 8–136 |  |
| 4 | 217 | 46–571 | 57 | 11–162 |  |
| 5 | 253 | 53–579 | 72 | 18–152 |  |
| 6 | 354 | 61–856 | 91 | 15–228 |  |
| 7 | 351 | 70–877 | 108 | 30–318 |  |
| 8 | 521 | 81–1,212 | 100 | 19–386 | ⚠ hits softer than zone 7 |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 36 (70) | 51 (109) | 59 (147) | 88 (178) | 98 (208) | 124 (238) | 156 (273) | 97 (314) |
| brute | 39 (180) | 54 (279) | 97 (378) | 131 (457) | 114 (535) | 198 (856) | 262 (701) | 239 (1,212) |
| caster | 28 (55) | 24 (85) | 35 (116) | 57 (140) | 53 (163) | 73 (187) | 92 (214) | 61 (247) |
| fodder | 22 (60) | 23 (102) | 27 (113) | 42 (152) | 56 (196) | 65 (245) | 83 (281) | 75 (350) |
| hazard | 21 (80) | 22 (124) | 48 (218) | 36 (203) | 63 (285) | 89 (272) | 84 (312) | 110 (718) |
| ranged | 18 (50) | 19 (78) | 41 (105) | 43 (127) | 52 (149) | 57 (170) | 84 (292) | 62 (224) |
| support | 17 (55) | 21 (85) | — | 42 (140) | 100 (163) | 61 (187) | 69 (214) | 80 (247) |
| swarm | 8 (18) | 8 (28) | 10 (38) | 15 (46) | 20 (53) | 18 (61) | 35 (70) | 28 (81) |
| tank | 33 (150) | 44 (233) | 57 (315) | 74 (571) | 105 (579) | 113 (663) | 131 (877) | 126 (909) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 2 | 1,260 / 1,260 | 2,520 | 59 / 65 | 101 |  |
| 2 | Mother Spore | 2 | 2,790 / 2,790 | 5,580 | 62 / 90 | 152 |  |
| 3 | The Bloatking | 2 | 3,780 / 3,780 | 7,560 | 86 / 111 | 153 |  |
| 4 | Vexthorn, the Hollow Stag | 2 | 5,257 / 5,257 | 10,514 | 119 / 167 | 241 |  |
| 5 | Foreman Ignatius | 2 | 6,417 / 10,697 | 17,114 | 152 / 220 | 388 |  |
| 6 | Saint Aurelia the Unthawed | 2 | 4,710 / 14,131 | 18,841 | 160 / 243 | 391 |  |
| 7 | Archmagister Tock | 2 | 12,626 / 8,417 | 21,043 | 271 / 400 | 508 |  |
| 8 | The Landlord | 4 | 13,732 / 13,328 / 13,327 / 15,994 | 56,381 | 320 / 408 / 601 / 509 | 908 |  |

### NG+1

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 1,032 | 207–2,068 | 129 | 40–240 |  |
| 2 | 1,597 | 364–3,639 | 219 | 41–534 |  |
| 3 | 2,536 | 578–5,779 | 223 | 42–698 |  |
| 4 | 3,278 | 692–8,646 | 244 | 46–696 |  |
| 5 | 3,650 | 772–8,365 | 254 | 63–538 |  |
| 6 | 5,385 | 930–13,023 | 269 | 45–672 |  |
| 7 | 4,995 | 997–12,459 | 277 | 77–817 | ⚠ HP below zone 6 |
| 8 | 7,324 | 1,136–17,034 | 299 | 58–1,154 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 182 (804) | 388 (1,415) | 301 (2,247) | 379 (2,690) | 347 (3,003) | 366 (3,617) | 401 (3,876) | 289 (4,416) |
| brute | 193 (2,068) | 410 (3,639) | 500 (5,779) | 561 (6,917) | 404 (7,721) | 585 (13,023) | 673 (9,967) | 715 (17,034) |
| caster | 138 (632) | 181 (1,112) | 177 (1,766) | 245 (2,114) | 186 (2,359) | 216 (2,842) | 236 (3,046) | 181 (3,470) |
| fodder | 108 (689) | 175 (1,334) | 137 (1,734) | 178 (2,306) | 198 (2,831) | 193 (3,721) | 213 (3,987) | 223 (4,921) |
| hazard | 105 (919) | 164 (1,617) | 244 (3,339) | 155 (3,074) | 225 (4,118) | 261 (4,134) | 215 (4,430) | 330 (10,094) |
| ranged | 90 (574) | 144 (1,011) | 209 (1,605) | 184 (1,921) | 186 (2,145) | 168 (2,584) | 215 (4,153) | 186 (3,154) |
| support | 83 (632) | 158 (1,112) | — | 181 (2,114) | 355 (2,359) | 180 (2,842) | 177 (3,046) | 238 (3,470) |
| swarm | 40 (207) | 62 (364) | 49 (578) | 66 (692) | 70 (772) | 52 (930) | 89 (997) | 82 (1,136) |
| tank | 163 (1,723) | 334 (3,033) | 295 (4,816) | 318 (8,646) | 373 (8,365) | 334 (10,077) | 335 (12,459) | 375 (12,775) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 28,449 / 42,674 / 42,674 | 113,797 | 519 / 570 / 654 | 1,019 |  |
| 2 | Mother Spore | 3 | 43,362 / 65,042 / 65,042 | 173,446 | 474 / 689 / 839 | 1,336 |  |
| 3 | The Bloatking | 3 | 62,732 / 94,098 / 94,098 | 250,929 | 471 / 607 / 740 | 963 | ⚠ hits softer than zone 2's boss |
| 4 | Vexthorn, the Hollow Stag | 3 | 73,370 / 110,055 / 110,055 | 293,480 | 563 / 788 / 938 | 1,308 |  |
| 5 | Foreman Ignatius | 3 | 114,676 / 95,564 / 95,564 | 305,803 | 626 / 907 / 1,057 | 1,844 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 47,700 / 166,949 / 166,949 | 381,597 | 604 / 917 / 1,003 | 1,697 |  |
| 7 | Archmagister Tock | 3 | 131,356 / 153,249 / 153,249 | 437,854 | 909 / 1,343 / 1,575 | 1,961 |  |
| 8 | The Landlord | 4 | 194,518 / 188,797 / 188,796 / 226,556 | 798,667 | 1,015 / 1,291 / 1,904 / 1,613 | 2,878 |  |

### NG+2

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 10,363 | 2,077–20,773 | 312 | 96–578 |  |
| 2 | 16,356 | 3,727–37,268 | 531 | 99–1,293 |  |
| 3 | 19,499 | 4,443–44,429 | 555 | 104–1,738 |  |
| 4 | 23,655 | 4,992–62,395 | 627 | 119–1,785 |  |
| 5 | 28,026 | 5,928–64,219 | 672 | 166–1,422 |  |
| 6 | 39,757 | 6,868–96,149 | 723 | 120–1,807 |  |
| 7 | 39,122 | 7,807–97,588 | 768 | 215–2,266 |  |
| 8 | 57,080 | 8,850–132,744 | 837 | 161–3,228 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 439 (8,078) | 940 (14,493) | 750 (17,278) | 972 (19,412) | 917 (23,053) | 984 (26,708) | 1,113 (30,361) | 807 (34,415) |
| brute | 466 (20,773) | 994 (37,268) | 1,246 (44,429) | 1,438 (49,916) | 1,069 (59,279) | 1,573 (96,149) | 1,869 (78,070) | 1,999 (132,744) |
| caster | 331 (6,347) | 438 (11,387) | 442 (13,575) | 627 (15,252) | 493 (18,113) | 580 (20,985) | 656 (23,855) | 507 (27,040) |
| fodder | 260 (6,924) | 425 (13,665) | 342 (13,329) | 457 (16,639) | 524 (21,736) | 519 (27,471) | 590 (31,228) | 623 (38,348) |
| hazard | 253 (9,232) | 398 (16,564) | 608 (25,670) | 397 (22,185) | 595 (31,616) | 703 (30,524) | 596 (34,698) | 922 (78,663) |
| ranged | 217 (5,770) | 348 (10,352) | 521 (12,341) | 471 (13,866) | 491 (16,466) | 452 (19,077) | 596 (32,529) | 519 (24,582) |
| support | 199 (6,347) | 383 (11,387) | — | 463 (15,252) | 939 (18,113) | 483 (20,985) | 492 (23,855) | 666 (27,040) |
| swarm | 96 (2,077) | 149 (3,727) | 122 (4,443) | 169 (4,992) | 186 (5,928) | 141 (6,868) | 247 (7,807) | 231 (8,850) |
| tank | 392 (17,311) | 808 (31,057) | 734 (37,024) | 816 (62,395) | 986 (64,219) | 897 (74,401) | 930 (97,588) | 1,049 (99,558) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 245,172 / 367,757 / 367,757 | 980,686 | 1,250 / 1,372 / 1,576 | 2,455 |  |
| 2 | Mother Spore | 3 | 404,522 / 606,783 / 606,783 | 1,618,089 | 999 / 1,451 / 1,767 | 2,814 |  |
| 3 | The Bloatking | 3 | 494,473 / 741,709 / 741,709 | 1,977,891 | 1,174 / 1,513 / 1,843 | 2,400 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 561,551 / 842,327 / 842,327 | 2,246,205 | 1,442 / 2,020 / 2,404 | 3,353 |  |
| 5 | Foreman Ignatius | 3 | 966,035 / 805,030 / 805,030 | 2,576,094 | 1,656 / 2,400 / 2,797 | 4,879 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 360,954 / 1,263,340 / 1,263,340 | 2,887,635 | 1,623 / 2,464 / 2,696 | 4,562 |  |
| 7 | Archmagister Tock | 3 | 954,982 / 1,114,145 / 1,114,145 | 3,183,273 | 2,524 / 3,726 / 4,373 | 5,442 |  |
| 8 | The Landlord | 4 | 1,183,715 / 1,148,900 / 1,148,899 / 1,378,680 | 4,860,192 | 2,837 / 3,611 / 5,324 / 4,512 | 8,048 |  |

### NG+3

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 58,991 | 11,824–118,244 | 570 | 176–1,057 |  |
| 2 | 53,787 | 12,255–122,552 | 1,000 | 187–2,436 | ⚠ HP below zone 1 |
| 3 | 57,814 | 13,173–131,728 | 1,065 | 200–3,334 |  |
| 4 | 65,194 | 13,757–171,965 | 1,196 | 227–3,407 |  |
| 5 | 71,709 | 15,168–164,316 | 1,300 | 320–2,751 |  |
| 6 | 92,807 | 16,032–224,447 | 1,417 | 236–3,542 |  |
| 7 | 85,904 | 17,143–214,283 | 1,573 | 440–4,641 | ⚠ HP below zone 6 |
| 8 | 116,282 | 18,028–270,424 | 1,725 | 333–6,651 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 801 (45,984) | 1,771 (47,659) | 1,439 (51,228) | 1,855 (53,500) | 1,774 (58,985) | 1,928 (62,346) | 2,280 (66,666) | 1,663 (70,110) |
| brute | 851 (118,244) | 1,874 (122,552) | 2,389 (131,728) | 2,744 (137,572) | 2,067 (151,676) | 3,083 (224,447) | 3,827 (171,426) | 4,117 (270,424) |
| caster | 605 (36,130) | 825 (37,446) | 848 (40,250) | 1,197 (42,036) | 954 (46,346) | 1,136 (48,986) | 1,343 (52,380) | 1,045 (55,086) |
| fodder | 475 (39,415) | 801 (44,936) | 656 (39,518) | 873 (45,857) | 1,013 (55,615) | 1,018 (64,128) | 1,209 (68,570) | 1,283 (78,123) |
| hazard | 462 (52,553) | 750 (54,467) | 1,167 (76,110) | 757 (61,143) | 1,150 (80,894) | 1,377 (71,253) | 1,221 (76,189) | 1,900 (160,251) |
| ranged | 396 (32,846) | 656 (34,042) | 1,000 (36,591) | 899 (38,214) | 950 (42,132) | 885 (44,533) | 1,221 (71,428) | 1,069 (50,079) |
| support | 363 (36,130) | 721 (37,446) | — | 885 (42,036) | 1,816 (46,346) | 947 (48,986) | 1,008 (52,380) | 1,372 (55,086) |
| swarm | 176 (11,824) | 281 (12,255) | 233 (13,173) | 322 (13,757) | 360 (15,168) | 275 (16,032) | 505 (17,143) | 475 (18,028) |
| tank | 715 (98,537) | 1,523 (102,127) | 1,408 (109,773) | 1,558 (171,965) | 1,907 (164,316) | 1,759 (173,679) | 1,905 (214,283) | 2,162 (202,818) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 1,275,291 / 1,912,937 / 1,912,937 | 5,101,165 | 2,283 / 2,508 / 2,880 | 4,486 |  |
| 2 | Mother Spore | 3 | 1,439,224 / 2,158,836 / 2,158,836 | 5,756,895 | 1,881 / 2,734 / 3,329 | 5,303 |  |
| 3 | The Bloatking | 3 | 1,614,189 / 2,421,283 / 2,421,283 | 6,456,754 | 2,251 / 2,901 / 3,534 | 4,602 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 1,726,272 / 2,589,408 / 2,589,408 | 6,905,087 | 2,754 / 3,857 / 4,590 | 6,401 |  |
| 5 | Foreman Ignatius | 3 | 2,792,505 / 2,327,088 / 2,327,088 | 7,446,681 | 3,204 / 4,642 / 5,410 | 9,437 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 994,140 / 3,479,491 / 3,479,491 | 7,953,122 | 3,181 / 4,831 / 5,284 | 8,943 |  |
| 7 | Archmagister Tock | 3 | 2,530,060 / 2,951,737 / 2,951,737 | 8,433,533 | 5,168 / 7,631 / 8,954 | 11,143 |  |
| 8 | The Landlord | 4 | 2,983,703 / 2,895,947 / 2,895,946 / 3,475,137 | 12,250,733 | 5,845 / 7,440 / 10,968 / 9,296 | 16,580 |  |

### NG+4

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 113,410 | 22,733–227,326 | 980 | 303–1,817 |  |
| 2 | 103,948 | 23,684–236,844 | 1,727 | 323–4,205 | ⚠ HP below zone 1 |
| 3 | 108,598 | 24,744–247,439 | 1,836 | 345–5,749 |  |
| 4 | 125,798 | 26,546–331,824 | 2,071 | 393–5,899 |  |
| 5 | 134,096 | 28,363–307,270 | 2,244 | 552–4,747 |  |
| 6 | 177,739 | 30,703–429,848 | 2,408 | 401–6,019 |  |
| 7 | 159,319 | 31,793–397,414 | 2,643 | 739–7,798 | ⚠ HP below zone 6 |
| 8 | 220,068 | 34,119–511,787 | 2,816 | 543–10,861 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 1,378 (88,405) | 3,057 (92,106) | 2,482 (96,226) | 3,212 (103,234) | 3,061 (110,302) | 3,277 (119,402) | 3,831 (123,640) | 2,715 (132,685) |
| brute | 1,464 (227,326) | 3,235 (236,844) | 4,120 (247,439) | 4,752 (265,459) | 3,567 (283,634) | 5,239 (429,848) | 6,430 (317,931) | 6,723 (511,787) |
| caster | 1,041 (69,461) | 1,423 (72,369) | 1,462 (75,606) | 2,073 (81,112) | 1,645 (86,666) | 1,931 (93,816) | 2,257 (97,146) | 1,707 (104,253) |
| fodder | 818 (75,775) | 1,383 (86,843) | 1,132 (74,232) | 1,512 (88,486) | 1,748 (103,999) | 1,731 (122,814) | 2,032 (127,173) | 2,095 (147,849) |
| hazard | 795 (101,034) | 1,294 (105,264) | 2,012 (142,965) | 1,311 (117,982) | 1,985 (151,271) | 2,341 (136,460) | 2,052 (141,303) | 3,103 (303,281) |
| ranged | 682 (63,146) | 1,132 (65,790) | 1,725 (68,733) | 1,557 (73,739) | 1,640 (78,787) | 1,505 (85,287) | 2,052 (132,471) | 1,745 (94,775) |
| support | 625 (69,461) | 1,245 (72,369) | — | 1,532 (81,112) | 3,133 (86,666) | 1,609 (93,816) | 1,693 (97,146) | 2,240 (104,253) |
| swarm | 303 (22,733) | 485 (23,684) | 402 (24,744) | 557 (26,546) | 621 (28,363) | 468 (30,703) | 848 (31,793) | 776 (34,119) |
| tank | 1,231 (189,438) | 2,628 (197,370) | 2,429 (206,199) | 2,698 (331,824) | 3,291 (307,270) | 2,989 (332,620) | 3,201 (397,414) | 3,530 (383,840) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 2,874,742 / 4,312,113 / 4,312,113 | 11,498,969 | 3,927 / 4,313 / 4,953 | 7,715 |  |
| 2 | Mother Spore | 3 | 3,188,882 / 4,783,323 / 4,783,323 | 12,755,529 | 3,248 / 4,719 / 5,747 | 9,155 |  |
| 3 | The Bloatking | 3 | 3,521,005 / 5,281,508 / 5,281,508 | 14,084,021 | 3,882 / 5,003 / 6,094 | 7,936 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 3,731,918 / 5,597,877 / 5,597,877 | 14,927,673 | 4,768 / 6,678 / 7,948 | 11,083 |  |
| 5 | Foreman Ignatius | 3 | 5,963,037 / 4,969,198 / 4,969,198 | 15,901,433 | 5,528 / 8,010 / 9,335 | 16,283 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 2,099,511 / 7,348,288 / 7,348,288 | 16,796,087 | 5,406 / 8,209 / 8,980 | 15,197 |  |
| 7 | Archmagister Tock | 3 | 5,272,387 / 6,151,118 / 6,151,118 | 17,574,622 | 8,683 / 12,821 / 15,045 | 18,723 |  |
| 8 | The Landlord | 4 | 6,156,633 / 5,975,555 / 5,975,554 / 7,170,666 | 25,278,408 | 9,546 / 12,149 / 17,911 / 15,180 | 27,075 |  |

### NG+5

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 164,057 | 32,884–328,844 | 1,301 | 402–2,413 |  |
| 2 | 155,028 | 35,323–353,227 | 2,246 | 421–5,471 | ⚠ HP below zone 1 |
| 3 | 163,467 | 37,246–372,457 | 2,310 | 434–7,233 |  |
| 4 | 187,063 | 39,474–493,425 | 2,534 | 481–7,217 |  |
| 5 | 198,069 | 41,895–453,860 | 2,691 | 662–5,692 |  |
| 6 | 254,538 | 43,970–615,581 | 2,823 | 470–7,056 |  |
| 7 | 233,511 | 46,599–582,482 | 3,039 | 850–8,967 | ⚠ HP below zone 6 |
| 8 | 319,151 | 49,481–742,213 | 3,239 | 624–12,490 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 1,830 (127,884) | 3,977 (137,366) | 3,122 (144,844) | 3,929 (153,510) | 3,670 (162,924) | 3,842 (170,995) | 4,405 (181,217) | 3,122 (192,426) |
| brute | 1,944 (328,844) | 4,208 (353,227) | 5,184 (372,457) | 5,813 (394,740) | 4,278 (418,948) | 6,141 (615,581) | 7,394 (465,985) | 7,732 (742,213) |
| caster | 1,383 (100,480) | 1,852 (107,931) | 1,840 (113,806) | 2,536 (120,615) | 1,973 (128,012) | 2,264 (134,353) | 2,596 (142,384) | 1,963 (151,191) |
| fodder | 1,086 (109,615) | 1,799 (129,517) | 1,424 (111,737) | 1,849 (131,580) | 2,096 (153,614) | 2,029 (175,880) | 2,336 (186,394) | 2,409 (214,417) |
| hazard | 1,056 (146,153) | 1,683 (156,990) | 2,532 (215,197) | 1,604 (175,440) | 2,380 (223,439) | 2,744 (195,423) | 2,360 (207,105) | 3,569 (439,830) |
| ranged | 905 (91,346) | 1,473 (98,119) | 2,170 (103,460) | 1,904 (109,650) | 1,966 (116,374) | 1,764 (122,139) | 2,360 (194,161) | 2,007 (137,447) |
| support | 830 (100,480) | 1,620 (107,931) | — | 1,874 (120,615) | 3,757 (128,012) | 1,887 (134,353) | 1,947 (142,384) | 2,576 (151,191) |
| swarm | 402 (32,884) | 631 (35,323) | 506 (37,246) | 682 (39,474) | 745 (41,895) | 549 (43,970) | 975 (46,599) | 892 (49,481) |
| tank | 1,634 (274,037) | 3,419 (294,356) | 3,056 (310,380) | 3,301 (493,425) | 3,946 (453,860) | 3,504 (476,343) | 3,681 (582,482) | 4,059 (556,660) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 5,483,322 / 8,224,983 / 8,224,983 | 21,933,289 | 5,215 / 5,727 / 6,577 | 10,245 |  |
| 2 | Mother Spore | 3 | 5,714,849 / 8,572,274 / 8,572,274 | 22,859,396 | 4,225 / 6,140 / 7,476 | 11,909 |  |
| 3 | The Bloatking | 3 | 5,937,726 / 8,906,589 / 8,906,589 | 23,750,904 | 4,884 / 6,295 / 7,668 | 9,986 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 6,212,143 / 9,318,214 / 9,318,214 | 24,848,571 | 5,833 / 8,170 / 9,723 | 13,559 |  |
| 5 | Foreman Ignatius | 3 | 9,799,363 / 8,166,136 / 8,166,136 | 26,131,635 | 6,629 / 9,605 / 11,195 | 19,526 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 3,437,323 / 12,030,630 / 12,030,630 | 27,498,584 | 6,337 / 9,624 / 10,527 | 17,815 |  |
| 7 | Archmagister Tock | 3 | 8,560,246 / 9,986,953 / 9,986,953 | 28,534,152 | 9,985 / 14,744 / 17,302 | 21,531 |  |
| 8 | The Landlord | 4 | 9,937,955 / 9,645,662 / 9,645,661 / 11,574,794 | 40,804,071 | 10,977 / 13,971 / 20,598 / 17,458 | 31,136 |  |

### NG+6

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 226,575 | 45,416–454,159 | 1,476 | 456–2,738 |  |
| 2 | 221,529 | 50,475–504,750 | 2,548 | 477–6,206 | ⚠ HP below zone 1 |
| 3 | 227,151 | 51,756–517,559 | 2,620 | 492–8,206 |  |
| 4 | 266,676 | 56,274–703,426 | 2,875 | 546–8,187 |  |
| 5 | 275,855 | 58,348–632,100 | 3,053 | 751–6,457 |  |
| 6 | 360,013 | 62,190–870,665 | 3,202 | 534–8,005 |  |
| 7 | 325,094 | 64,875–810,933 | 3,448 | 964–10,173 | ⚠ HP below zone 6 |
| 8 | 450,244 | 69,805–1,047,078 | 3,674 | 708–14,169 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 2,076 (176,617) | 4,511 (196,292) | 3,542 (201,273) | 4,457 (218,844) | 4,164 (226,908) | 4,358 (241,851) | 4,997 (252,290) | 3,542 (271,465) |
| brute | 2,206 (454,159) | 4,774 (504,750) | 5,881 (517,559) | 6,595 (562,741) | 4,853 (583,477) | 6,967 (870,665) | 8,388 (648,747) | 8,771 (1,047,078) |
| caster | 1,569 (138,771) | 2,101 (154,229) | 2,087 (158,143) | 2,877 (171,948) | 2,239 (178,285) | 2,568 (190,026) | 2,945 (198,228) | 2,227 (213,294) |
| fodder | 1,232 (151,386) | 2,041 (185,075) | 1,616 (155,268) | 2,098 (187,580) | 2,377 (213,942) | 2,301 (248,761) | 2,650 (259,499) | 2,733 (302,489) |
| hazard | 1,198 (201,848) | 1,910 (224,333) | 2,872 (299,034) | 1,819 (250,107) | 2,700 (311,188) | 3,113 (276,402) | 2,677 (288,332) | 4,048 (620,491) |
| ranged | 1,027 (126,155) | 1,671 (140,208) | 2,462 (143,766) | 2,160 (156,317) | 2,231 (162,077) | 2,001 (172,751) | 2,677 (270,311) | 2,277 (193,903) |
| support | 941 (138,771) | 1,838 (154,229) | — | 2,126 (171,948) | 4,262 (178,285) | 2,140 (190,026) | 2,209 (198,228) | 2,922 (213,294) |
| swarm | 456 (45,416) | 716 (50,475) | 574 (51,756) | 773 (56,274) | 845 (58,348) | 623 (62,190) | 1,107 (64,875) | 1,012 (69,805) |
| tank | 1,854 (378,466) | 3,879 (420,625) | 3,467 (431,299) | 3,745 (703,426) | 4,477 (632,100) | 3,975 (673,729) | 4,176 (810,933) | 4,605 (785,309) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 8,648,285 / 12,972,427 / 12,972,427 | 34,593,139 | 5,916 / 6,497 / 7,462 | 11,623 |  |
| 2 | Mother Spore | 3 | 8,955,308 / 13,432,961 / 13,432,961 | 35,821,230 | 4,793 / 6,965 / 8,482 | 13,511 |  |
| 3 | The Bloatking | 3 | 9,299,575 / 13,949,363 / 13,949,363 | 37,198,301 | 5,541 / 7,142 / 8,698 | 11,328 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 9,662,060 / 14,493,089 / 14,493,089 | 38,648,239 | 6,617 / 9,269 / 11,030 | 15,382 |  |
| 5 | Foreman Ignatius | 3 | 15,203,574 / 12,669,646 / 12,669,646 | 40,542,866 | 7,520 / 10,897 / 12,700 | 22,151 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 5,288,145 / 18,508,509 / 18,508,509 | 42,305,163 | 7,190 / 10,918 / 11,943 | 20,211 |  |
| 7 | Archmagister Tock | 3 | 13,130,930 / 15,319,418 / 15,319,418 | 43,769,767 | 11,328 / 16,727 / 19,628 | 24,426 |  |
| 8 | The Landlord | 4 | 15,171,824 / 14,725,594 / 14,725,593 / 17,670,712 | 62,293,722 | 12,453 / 15,850 / 23,367 / 19,805 | 35,323 |  |

### NG+7

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 313,386 | 62,817–628,167 | 1,605 | 496–2,976 |  |
| 2 | 298,474 | 68,007–680,067 | 2,770 | 519–6,746 | ⚠ HP below zone 1 |
| 3 | 314,340 | 71,622–716,218 | 2,848 | 535–8,920 |  |
| 4 | 357,328 | 75,403–942,542 | 3,125 | 593–8,899 |  |
| 5 | 377,855 | 79,922–865,824 | 3,318 | 817–7,019 |  |
| 6 | 488,364 | 84,362–1,181,071 | 3,481 | 580–8,701 |  |
| 7 | 442,182 | 88,240–1,103,005 | 3,748 | 1,048–11,058 | ⚠ HP below zone 6 |
| 8 | 595,779 | 92,369–1,385,532 | 3,994 | 770–15,402 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 2,257 (244,287) | 4,904 (264,471) | 3,850 (278,529) | 4,845 (293,235) | 4,526 (310,809) | 4,737 (328,075) | 5,432 (343,157) | 3,850 (359,212) |
| brute | 2,397 (628,167) | 5,189 (680,067) | 6,392 (716,218) | 7,169 (754,034) | 5,275 (799,222) | 7,573 (1,181,071) | 9,118 (882,404) | 9,534 (1,385,532) |
| caster | 1,705 (191,940) | 2,283 (207,798) | 2,269 (218,844) | 3,127 (230,399) | 2,433 (244,207) | 2,792 (257,774) | 3,201 (269,623) | 2,420 (282,238) |
| fodder | 1,339 (209,389) | 2,218 (249,358) | 1,756 (214,865) | 2,280 (251,345) | 2,584 (293,048) | 2,502 (337,449) | 2,881 (352,961) | 2,970 (400,265) |
| hazard | 1,302 (279,186) | 2,076 (302,252) | 3,122 (413,815) | 1,978 (335,126) | 2,935 (426,252) | 3,384 (374,943) | 2,910 (392,179) | 4,401 (821,056) |
| ranged | 1,116 (174,491) | 1,816 (188,908) | 2,676 (198,949) | 2,348 (209,454) | 2,425 (222,006) | 2,175 (234,340) | 2,910 (367,668) | 2,475 (256,580) |
| support | 1,023 (191,940) | 1,998 (207,798) | — | 2,311 (230,399) | 4,633 (244,207) | 2,326 (257,774) | 2,401 (269,623) | 3,177 (282,238) |
| swarm | 496 (62,817) | 778 (68,007) | 624 (71,622) | 840 (75,403) | 919 (79,922) | 677 (84,362) | 1,203 (88,240) | 1,100 (92,369) |
| tank | 2,015 (523,473) | 4,216 (566,723) | 3,769 (596,848) | 4,071 (942,542) | 4,867 (865,824) | 4,320 (913,924) | 4,540 (1,103,005) | 5,006 (1,039,149) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 12,973,823 / 19,460,734 / 19,460,734 | 51,895,290 | 6,431 / 7,062 / 8,111 | 12,634 |  |
| 2 | Mother Spore | 3 | 13,400,603 / 20,100,905 / 20,100,905 | 53,602,412 | 5,210 / 7,571 / 9,219 | 14,686 |  |
| 3 | The Bloatking | 3 | 13,840,426 / 20,760,638 / 20,760,638 | 55,361,702 | 6,023 / 7,763 / 9,455 | 12,314 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 14,304,140 / 21,456,210 / 21,456,210 | 57,216,559 | 7,193 / 10,075 / 11,990 | 16,720 |  |
| 5 | Foreman Ignatius | 3 | 22,353,757 / 18,628,132 / 18,628,132 | 59,610,020 | 8,174 / 11,845 / 13,805 | 24,078 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 7,722,486 / 27,028,703 / 27,028,703 | 61,779,892 | 7,815 / 11,867 / 12,982 | 21,969 |  |
| 7 | Archmagister Tock | 3 | 19,124,673 / 22,312,119 / 22,312,119 | 63,748,910 | 12,313 / 18,182 / 21,335 | 26,551 |  |
| 8 | The Landlord | 4 | 21,973,123 / 21,326,854 / 21,326,853 / 25,592,225 | 90,219,055 | 13,537 / 17,229 / 25,400 / 21,528 | 38,395 |  |

### NG+10

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 758,390 | 152,016–1,520,159 | 5,554 | 1,716–10,299 |  |
| 2 | 699,517 | 159,384–1,593,837 | 9,585 | 1,796–23,345 | ⚠ HP below zone 1 |
| 3 | 731,587 | 166,691–1,666,908 | 9,857 | 1,852–30,866 |  |
| 4 | 828,314 | 174,791–2,184,886 | 10,814 | 2,053–30,796 |  |
| 5 | 867,900 | 183,575–1,988,726 | 11,482 | 2,826–24,290 |  |
| 6 | 1,112,797 | 192,230–2,691,217 | 12,045 | 2,007–30,111 |  |
| 7 | 1,001,278 | 199,812–2,497,646 | 12,969 | 3,625–38,267 | ⚠ HP below zone 6 |
| 8 | 1,343,451 | 208,287–3,124,304 | 13,821 | 2,665–53,299 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 7,810 (591,173) | 16,970 (619,826) | 13,324 (648,242) | 16,767 (679,742) | 15,663 (713,902) | 16,394 (747,560) | 18,798 (777,045) | 13,325 (810,005) |
| brute | 8,296 (1,520,159) | 17,957 (1,593,837) | 22,121 (1,666,908) | 24,808 (1,747,908) | 18,254 (1,835,747) | 26,208 (2,691,217) | 31,554 (1,998,117) | 32,994 (3,124,304) |
| caster | 5,900 (464,493) | 7,901 (487,006) | 7,852 (509,333) | 10,821 (534,083) | 8,420 (560,923) | 9,661 (587,369) | 11,077 (610,536) | 8,376 (636,432) |
| fodder | 4,634 (506,720) | 7,677 (584,407) | 6,077 (500,072) | 7,892 (582,636) | 8,943 (673,107) | 8,657 (768,919) | 9,970 (799,247) | 10,279 (902,577) |
| hazard | 4,506 (675,626) | 7,183 (708,372) | 10,803 (963,102) | 6,844 (776,848) | 10,157 (979,065) | 11,710 (854,355) | 10,070 (888,052) | 15,228 (1,851,439) |
| ranged | 3,862 (422,266) | 6,285 (442,733) | 9,260 (463,030) | 8,127 (485,530) | 8,391 (509,930) | 7,528 (533,972) | 10,070 (832,549) | 8,566 (578,575) |
| support | 3,540 (464,493) | 6,914 (487,006) | — | 7,998 (534,083) | 16,031 (560,923) | 8,050 (587,369) | 8,308 (610,536) | 10,993 (636,432) |
| swarm | 1,716 (152,016) | 2,694 (159,384) | 2,161 (166,691) | 2,909 (174,791) | 3,180 (183,575) | 2,342 (192,230) | 4,162 (199,812) | 3,807 (208,287) |
| tank | 6,973 (1,266,799) | 14,590 (1,328,198) | 13,041 (1,389,090) | 14,086 (2,184,886) | 16,841 (1,988,726) | 14,951 (2,082,490) | 15,710 (2,497,646) | 17,322 (2,343,228) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 31,092,076 / 46,638,114 / 46,638,114 | 124,368,303 | 22,255 / 24,440 / 28,067 | 43,720 |  |
| 2 | Mother Spore | 3 | 31,761,675 / 47,642,512 / 47,642,512 | 127,046,699 | 18,030 / 26,200 / 31,904 | 50,821 |  |
| 3 | The Bloatking | 3 | 32,409,086 / 48,613,629 / 48,613,629 | 129,636,343 | 20,843 / 26,864 / 32,720 | 42,612 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 33,199,383 / 49,799,075 / 49,799,075 | 132,797,533 | 24,892 / 34,866 / 41,492 | 57,860 |  |
| 5 | Foreman Ignatius | 3 | 51,156,074 / 42,630,063 / 42,630,063 | 136,416,200 | 28,286 / 40,989 / 47,772 | 83,323 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 17,450,991 / 61,078,470 / 61,078,470 | 139,607,931 | 27,044 / 41,067 / 44,923 | 76,024 |  |
| 7 | Archmagister Tock | 3 | 42,752,512 / 49,877,930 / 49,877,930 | 142,508,372 | 42,611 / 62,918 / 73,832 | 91,880 |  |
| 8 | The Landlord | 4 | 50,342,905 / 48,862,232 / 48,862,231 / 58,634,678 | 206,702,046 | 46,845 / 59,620 / 87,897 / 74,497 | 132,868 |  |

## 2. Time to kill and hits to die

Each build at the zone's expected level, with points split as listed, wearing the zone's full **medium armour set at Rare (blue)** and its weapon at the zone's item level (no affixes), both reinforced as far as that area allows, the weapon at the rarity assumed below. From NG+1 each build is the **decent build** the New Game+ HP is sized for (D475): both weapon sockets filled (a caster's casting tool if that serves it better), each gem with the cycle's perk count (one in the first zone of NG+1, two after; two in the first zone of NG+2, three after) of the families that raise that build's damage most, at the zone's average gem level and quality roll (listed under each cycle). Stats go to 999. **DPS** is sustained light-attack damage per second (swing until the stamina bar is empty, then wait for it to refill); casters cast their three best damaging spells as often as cooldowns, cast time and stamina allow, each hit through the game's own damage code (Spell Skill, the early bonus, the staff's element, the staff's damage gems, D476), and swing the weapon in hand with the time and stamina left; a Prayer caster keeps Bless Weapon up on it when that is better (its talisman's damage gems make the Holy bigger, D476). **TTK** = seconds of that DPS to kill the zone's average room enemy / its boss (all phases). **Hits** = average hits of the zone's room enemies / the boss's biggest hit to kill the build, after its defense.

| Cycle | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| First playthrough | L6 · ilvl 1 · uncommon +0 | L15 · ilvl 2 · uncommon +0 | L26 · ilvl 3 · rare +0 | L37 · ilvl 4 · rare +1 | L47 · ilvl 5 · rare +2 | L57 · ilvl 6 · epic +3 | L67 · ilvl 7 · epic +3 | L76 · ilvl 8 · epic +3 |
| NG+1 | L84 · ilvl 9 · epic +4 | L90 · ilvl 10 · epic +5 | L96 · ilvl 11 · epic +6 | L105 · ilvl 12 · epic +6 | L117 · ilvl 13 · epic +6 | L127 · ilvl 14 · epic +6 | L134 · ilvl 15 · epic +6 | L142 · ilvl 16 · epic +6 |
| NG+2 | L149 · ilvl 17 · epic +7 | L155 · ilvl 18 · epic +8 | L162 · ilvl 19 · epic +9 | L171 · ilvl 20 · epic +9 | L184 · ilvl 21 · epic +9 | L194 · ilvl 22 · epic +9 | L202 · ilvl 23 · epic +9 | L210 · ilvl 24 · epic +9 |
| NG+3 | L217 · ilvl 25 · epic +10 | L225 · ilvl 26 · epic +11 | L232 · ilvl 27 · epic +12 | L242 · ilvl 28 · epic +12 | L255 · ilvl 29 · epic +12 | L266 · ilvl 30 · epic +12 | L275 · ilvl 31 · epic +12 | L283 · ilvl 32 · epic +12 |
| NG+4 | L291 · ilvl 33 · epic +13 | L299 · ilvl 34 · epic +14 | L306 · ilvl 35 · epic +15 | L317 · ilvl 36 · epic +15 | L332 · ilvl 37 · epic +15 | L343 · ilvl 38 · epic +15 | L352 · ilvl 39 · epic +15 | L360 · ilvl 40 · epic +15 |
| NG+5 | L369 · ilvl 41 · epic +15 | L377 · ilvl 42 · epic +15 | L385 · ilvl 43 · epic +15 | L396 · ilvl 44 · epic +15 | L411 · ilvl 45 · epic +15 | L424 · ilvl 46 · epic +15 | L433 · ilvl 47 · epic +15 | L443 · ilvl 48 · epic +15 |
| NG+6 | L452 · ilvl 49 · epic +15 | L461 · ilvl 50 · epic +15 | L470 · ilvl 51 · epic +15 | L482 · ilvl 52 · epic +15 | L499 · ilvl 53 · epic +15 | L512 · ilvl 54 · epic +15 | L522 · ilvl 55 · epic +15 | L532 · ilvl 56 · epic +15 |
| NG+7 | L541 · ilvl 57 · epic +15 | L551 · ilvl 58 · epic +15 | L560 · ilvl 59 · epic +15 | L572 · ilvl 60 · epic +15 | L589 · ilvl 61 · epic +15 | L603 · ilvl 62 · epic +15 | L614 · ilvl 63 · epic +15 | L624 · ilvl 64 · epic +15 |
| NG+10 | L839 · ilvl 81 · epic +15 | L850 · ilvl 82 · epic +15 | L861 · ilvl 83 · epic +15 | L876 · ilvl 84 · epic +15 | L896 · ilvl 85 · epic +15 | L912 · ilvl 86 · epic +15 | L924 · ilvl 87 · epic +15 | L937 · ilvl 88 · epic +15 |

### First playthrough

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 37 dps · 2.4s / 68s · 17.7 / 3.7 hits | 64 dps · 1.9s / 87s · 23.2 / 3.1 hits | 103 dps · 1.6s / 74s · 19.4 / 3.9 hits | 169 dps · 1.3s / 62s · 17.8 / 3.2 hits | 255 dps · 1s / 67s · 15.4 / 2.2 hits | 391 dps · 0.9s / 48s · 16.6 / 2.8 hits | 489 dps · 0.7s / 43s · 17.7 / 3 hits | 607 dps · 0.9s / 93s · 18.5 / 1.4 hits |
| Slicey: twin daggers | 35 dps · 2.6s / 72s · 13 / 2.7 hits | 59 dps · 2.1s / 95s · 17.4 / 2.4 hits | 95 dps · 1.7s / 80s · 14.8 / 3 hits | 158 dps · 1.4s / 67s · 13.8 / 2.5 hits | 238 dps · 1.1s / 72s · 12.1 / 1.7 hits | 367 dps · 1s / 51s · 13.2 / 2.2 hits | 460 dps · 0.8s / 46s · 14.2 / 2.4 hits | 554 dps · 0.9s / 102s · 15.2 / 1.1 hits |
| Quality: greatsword + shield | 45 dps · 2s / 55s · 16.8 / 3.5 hits | 72 dps · 1.7s / 78s · 22.4 / 3 hits | 110 dps · 1.5s / 69s · 19 / 3.8 hits | 171 dps · 1.3s / 61s · 17.7 / 3.2 hits | 252 dps · 1s / 68s · 15.5 / 2.2 hits | 377 dps · 0.9s / 50s · 16.7 / 2.8 hits | 460 dps · 0.8s / 46s · 18 / 3 hits | 550 dps · 0.9s / 103s · 19.1 / 1.4 hits |
| Bow (Slicey) | 29 dps · 3.1s / 86s · 12.2 / 2.5 hits | 47 dps · 2.6s / 119s · 16.5 / 2.2 hits | 72 dps · 2.3s / 105s · 14.1 / 2.8 hits | 114 dps · 1.9s / 92s · 13.3 / 2.4 hits | 167 dps · 1.5s / 103s · 11.7 / 1.7 hits | 254 dps · 1.4s / 74s · 12.7 / 2.1 hits | 311 dps · 1.1s / 68s · 13.8 / 2.3 hits | 369 dps · 1.4s / 153s · 14.8 / 1.1 hits |
| Crossbow (Bonk) | 18 dps · 4.9s / 139s · 17.7 / 3.7 hits | 29 dps · 4.2s / 192s · 23.2 / 3.1 hits | 45 dps · 3.7s / 169s · 19.4 / 3.9 hits | 71 dps · 3.1s / 149s · 17.8 / 3.2 hits | 107 dps · 2.4s / 160s · 15.4 / 2.2 hits | 160 dps · 2.2s / 117s · 16.6 / 2.8 hits | 196 dps · 1.8s / 107s · 17.7 / 3 hits | 233 dps · 2.2s / 242s · 18.5 / 1.4 hits |
| Brain caster: staff spells | 44 dps · 2.1s / 58s · 12.2 / 2.5 hits | 57 dps · 2.1s / 98s · 16.5 / 2.2 hits | 103 dps · 1.6s / 73s · 14.1 / 2.8 hits | 154 dps · 1.4s / 68s · 13.3 / 2.4 hits | 217 dps · 1.2s / 79s · 11.7 / 1.7 hits | 313 dps · 1.1s / 60s · 12.7 / 2.1 hits | 373 dps · 0.9s / 56s · 13.8 / 2.3 hits | 430 dps · 1.2s / 131s · 14.8 / 1.1 hits |
| Brain caster: S staff (Archmagister's Rod) | 67 dps · 1.3s / 38s · 12.2 / 2.5 hits ⚠req | 92 dps · 1.3s / 60s · 16.5 / 2.2 hits ⚠req | 173 dps · 1s / 44s · 14.1 / 2.8 hits | 265 dps · 0.8s / 40s · 13.3 / 2.4 hits | 381 dps · 0.7s / 45s · 11.7 / 1.7 hits | 557 dps · 0.6s / 34s · 12.7 / 2.1 hits | 674 dps · 0.5s / 31s · 13.8 / 2.3 hits | 784 dps · 0.7s / 72s · 14.8 / 1.1 hits |
| Prayer caster: talisman spells | 44 dps · 2s / 57s · 13 / 2.7 hits | 44 dps · 2.8s / 126s · 17.4 / 2.4 hits | 69 dps · 2.4s / 110s · 14.8 / 3 hits | 108 dps · 2s / 97s · 13.8 / 2.5 hits | 158 dps · 1.6s / 108s · 12.1 / 1.7 hits | 236 dps · 1.5s / 80s · 13.2 / 2.2 hits | 288 dps · 1.2s / 73s · 14.2 / 2.4 hits | 339 dps · 1.5s / 166s · 15.2 / 1.1 hits |

- Brain caster: staff spells: Z1 Void Rift, Frost Lance, Chain Lightning; spells 37 + weapon 6 · Z2 Void Rift, Frost Lance, Chain Lightning; spells 53 + weapon 4 · Z3 Meteor, Void Rift, Frost Lance; spells 96 + weapon 7 · Z4 Meteor, Void Rift, Frost Lance; spells 144 + weapon 10 · Z5 Meteor, Void Rift, Frost Lance; spells 203 + weapon 14 · Z6 Meteor, Void Rift, Frost Lance; spells 293 + weapon 20 · Z7 Meteor, Void Rift, Frost Lance; spells 349 + weapon 23 · Z8 Meteor, Void Rift, Frost Lance; spells 403 + weapon 27
- Brain caster: S staff (Archmagister's Rod): Z1 Void Rift, Frost Lance, Chain Lightning; spells 60 + weapon 7 · Z2 Void Rift, Frost Lance, Chain Lightning; spells 88 + weapon 4 · Z3 Meteor, Void Rift, Frost Lance; spells 166 + weapon 7 · Z4 Meteor, Void Rift, Frost Lance; spells 254 + weapon 10 · Z5 Meteor, Void Rift, Frost Lance; spells 367 + weapon 14 · Z6 Meteor, Void Rift, Frost Lance; spells 536 + weapon 21 · Z7 Meteor, Void Rift, Frost Lance; spells 650 + weapon 24 · Z8 Meteor, Void Rift, Frost Lance; spells 756 + weapon 28
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 20 + weapon 24 · Z2 Bless Weapon, Sunray, Purify; spells 28 + weapon 16 · Z3 Bless Weapon, Sunray, Purify; spells 43 + weapon 26 · Z4 Bless Weapon, Sunray, Purify; spells 65 + weapon 43 · Z5 Bless Weapon, Sunray, Purify; spells 94 + weapon 65 · Z6 Bless Weapon, Sunray, Purify; spells 136 + weapon 100 · Z7 Bless Weapon, Sunray, Purify; spells 164 + weapon 124 · Z8 Bless Weapon, Sunray, Purify; spells 190 + weapon 149
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 0.71 0.90 0.78 0.85 0.89 0.91 0.92 0.96 · Brain staff spells 0.85 1.12 0.99 1.10 1.16 1.20 1.24 1.29 · Brain S staff (Archmagister's Rod) 0.56 0.69 0.59 0.64 0.66 0.68 0.68 0.71 · Prayer talisman spells 0.85 1.44 1.49 1.57 1.59 1.60 1.60 1.63.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 63 | 38 | 139 | 3.7 |
| 2 | 97 | 60 | 192 | 3.2 |
| 3 | 77 | 44 | 169 | 3.9 |
| 4 | 67 | 40 | 149 | 3.7 |
| 5 | 75 | 45 | 160 | 3.6 |
| 6 | 56 | 34 | 117 | 3.5 |
| 7 | 51 | 31 | 107 | 3.4 |
| 8 | 117 | 72 | 242 | 3.4 |

### NG+1

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 992 dps · 1s / 115s · 18.7 / 2.1 hits | 1,549 dps · 1s / 112s · 15.9 / 1.9 hits | 1,968 dps · 1.3s / 127s · 18.7 / 3.1 hits | 2,363 dps · 1.4s / 124s · 17.1 / 2.6 hits | 2,874 dps · 1.3s / 106s · 14.7 / 1.6 hits | 3,628 dps · 1.5s / 105s · 16.6 / 1.9 hits | 4,176 dps · 1.2s / 105s · 20 / 2.3 hits | 4,755 dps · 1.5s / 168s · 15.9 / 1.1 hits |
| Slicey: twin daggers | 903 dps · 1.1s / 126s · 15.4 / 1.7 hits | 1,416 dps · 1.1s / 122s · 13.1 / 1.6 hits | 1,800 dps · 1.4s / 139s · 15.4 / 2.6 hits | 2,160 dps · 1.5s / 136s · 14.2 / 2.1 hits | 2,675 dps · 1.4s / 114s · 12.3 / 1.3 hits | 3,411 dps · 1.6s / 112s · 13.8 / 1.6 hits | 3,969 dps · 1.3s / 110s · 16.7 / 1.9 hits | 4,546 dps · 1.6s / 176s · 13.3 / 0.9 hits ⚠1-shot |
| Quality: greatsword + shield | 882 dps · 1.2s / 129s · 19.3 / 2.1 hits | 1,365 dps · 1.2s / 127s · 16.4 / 1.9 hits | 1,734 dps · 1.5s / 145s · 19.4 / 3.2 hits | 2,053 dps · 1.6s / 143s · 17.8 / 2.7 hits | 2,493 dps · 1.5s / 123s · 15.4 / 1.6 hits | 3,142 dps · 1.7s / 121s · 17.3 / 2 hits | 3,612 dps · 1.4s / 121s · 20.9 / 2.4 hits | 4,129 dps · 1.8s / 193s · 16.6 / 1.2 hits |
| Bow (Slicey) | 592 dps · 1.7s / 192s · 15.1 / 1.7 hits | 916 dps · 1.7s / 189s · 12.8 / 1.5 hits | 1,156 dps · 2.2s / 217s · 15.2 / 2.5 hits | 1,370 dps · 2.4s / 214s · 13.9 / 2.1 hits | 1,686 dps · 2.2s / 181s · 12.1 / 1.3 hits | 2,128 dps · 2.5s / 179s · 13.6 / 1.5 hits | 2,449 dps · 2s / 179s · 16.5 / 1.9 hits | 2,787 dps · 2.6s / 287s · 13.1 / 0.9 hits ⚠1-shot |
| Crossbow (Bonk) | 374 dps · 2.8s / 305s · 18.7 / 2.1 hits | 578 dps · 2.8s / 300s · 15.9 / 1.9 hits | 730 dps · 3.5s / 344s · 18.7 / 3.1 hits | 882 dps · 3.7s / 333s · 17.1 / 2.6 hits | 1,072 dps · 3.4s / 285s · 14.7 / 1.6 hits | 1,354 dps · 4s / 282s · 16.6 / 1.9 hits | 1,558 dps · 3.2s / 281s · 20 / 2.3 hits | 1,774 dps · 4.1s / 450s · 15.9 / 1.1 hits |
| Brain caster: staff spells | 665 dps · 1.6s / 171s · 15.1 / 1.7 hits | 1,003 dps · 1.6s / 173s · 12.8 / 1.5 hits | 1,253 dps · 2s / 200s · 15.2 / 2.5 hits | 1,453 dps · 2.3s / 202s · 13.9 / 2.1 hits | 1,725 dps · 2.1s / 177s · 12.1 / 1.3 hits | 2,137 dps · 2.5s / 179s · 13.6 / 1.5 hits | 2,419 dps · 2.1s / 181s · 16.5 / 1.9 hits | 2,711 dps · 2.7s / 295s · 13.1 / 0.9 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 1,232 dps · 0.8s / 92s · 15.1 / 1.7 hits | 1,876 dps · 0.9s / 92s · 12.8 / 1.5 hits | 2,358 dps · 1.1s / 106s · 15.2 / 2.5 hits | 2,759 dps · 1.2s / 106s · 13.9 / 2.1 hits | 3,314 dps · 1.1s / 92s · 12.1 / 1.3 hits | 4,147 dps · 1.3s / 92s · 13.6 / 1.5 hits | 4,722 dps · 1.1s / 93s · 16.5 / 1.9 hits | 5,310 dps · 1.4s / 150s · 13.1 / 0.9 hits ⚠1-shot |
| Prayer caster: talisman spells | 463 dps · 2.2s / 246s · 15.4 / 1.7 hits | 608 dps · 2.6s / 285s · 13.1 / 1.6 hits | 753 dps · 3.4s / 333s · 15.4 / 2.6 hits | 866 dps · 3.8s / 339s · 14.2 / 2.1 hits | 1,013 dps · 3.6s / 302s · 12.3 / 1.3 hits | 1,183 dps · 4.6s / 322s · 13.8 / 1.6 hits | 1,324 dps · 3.8s / 331s · 16.7 / 1.9 hits | 1,476 dps · 5s / 541s · 13.3 / 0.9 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 632 + weapon 33 · Z2 Meteor, Void Rift, Frost Lance; spells 962 + weapon 41 · Z3 Meteor, Void Rift, Frost Lance; spells 1,204 + weapon 50 · Z4 Meteor, Void Rift, Frost Lance; spells 1,398 + weapon 55 · Z5 Meteor, Void Rift, Frost Lance; spells 1,664 + weapon 61 · Z6 Meteor, Void Rift, Frost Lance; spells 2,071 + weapon 66 · Z7 Meteor, Void Rift, Frost Lance; spells 2,348 + weapon 72 · Z8 Meteor, Void Rift, Frost Lance; spells 2,632 + weapon 78
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 1,198 + weapon 35 · Z2 Meteor, Void Rift, Frost Lance; spells 1,833 + weapon 43 · Z3 Meteor, Void Rift, Frost Lance; spells 2,307 + weapon 51 · Z4 Meteor, Void Rift, Frost Lance; spells 2,703 + weapon 57 · Z5 Meteor, Void Rift, Frost Lance; spells 3,252 + weapon 63 · Z6 Meteor, Void Rift, Frost Lance; spells 4,078 + weapon 69 · Z7 Meteor, Void Rift, Frost Lance; spells 4,647 + weapon 74 · Z8 Meteor, Void Rift, Frost Lance; spells 5,228 + weapon 81
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 243 + weapon 221 · Z2 Bless Weapon, Sunray, Purify; spells 298 + weapon 310 · Z3 Bless Weapon, Sunray, Purify; spells 361 + weapon 392 · Z4 Bless Weapon, Sunray, Purify; spells 406 + weapon 460 · Z5 Bless Weapon, Sunray, Purify; spells 461 + weapon 552 · Z6 Bless Weapon, Sunray, Purify; spells 515 + weapon 668 · Z7 Bless Weapon, Sunray, Purify; spells 564 + weapon 760 · Z8 Bless Weapon, Sunray, Purify; spells 610 + weapon 866
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.00 1.03 1.04 1.07 1.11 1.14 1.16 1.19 · Brain staff spells 1.36 1.41 1.44 1.49 1.55 1.60 1.64 1.68 · Brain S staff (Archmagister's Rod) 0.73 0.75 0.76 0.78 0.81 0.82 0.84 0.86 · Prayer talisman spells 1.95 2.33 2.39 2.49 2.64 2.88 3.00 3.08.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 1× Lv 15 -14% · Z2 2× Lv 17 -14% · Z3 2× Lv 19 -14% · Z4 2× Lv 21 -14% · Z5 2× Lv 24 -14% · Z6 2× Lv 26 -1% · Z7 2× Lv 28 -1% · Z8 2× Lv 30 -1%. Families: Bonk: greathammer (2H) Ember + Brutal; Slicey: twin daggers Ember + Brutal; Quality: greatsword + shield Ember + Brutal; Bow (Slicey) Ember + Brutal; Crossbow (Bonk) Ember + Brutal; Brain caster: staff spells (casting tool) Ember + Brutal; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal; Prayer caster: talisman spells (casting tool) Vigor + Ember.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 150 | 92 | 305 | 3.3 |
| 2 | 150 | 92 | 300 | 3.2 |
| 3 | 172 | 106 | 344 | 3.2 |
| 4 | 172 | 106 | 339 | 3.2 |
| 5 | 150 | 92 | 302 | 3.3 |
| 6 | 150 | 92 | 322 | 3.5 |
| 7 | 150 | 93 | 331 | 3.6 |
| 8 | 240 | 150 | 541 | 3.6 |

### NG+2

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 5,842 dps · 1.8s / 168s · 20.7 / 2.3 hits | 10,065 dps · 1.6s / 161s · 17.1 / 2.3 hits | 12,305 dps · 1.6s / 161s · 18.8 / 3.1 hits | 14,065 dps · 1.7s / 160s · 16 / 2.4 hits | 16,230 dps · 1.7s / 159s · 12.7 / 1.3 hits | 18,231 dps · 2.2s / 158s · 13.7 / 1.6 hits | 20,135 dps · 1.9s / 158s · 16.3 / 1.9 hits | 22,399 dps · 2.5s / 217s · 12 / 0.8 hits ⚠1-shot |
| Slicey: twin daggers | 5,621 dps · 1.8s / 174s · 17.3 / 1.9 hits | 9,804 dps · 1.7s / 165s · 14.3 / 2 hits | 12,093 dps · 1.6s / 164s · 15.7 / 2.6 hits | 13,857 dps · 1.7s / 162s · 13.4 / 2 hits | 15,988 dps · 1.8s / 161s · 10.7 / 1.1 hits | 17,947 dps · 2.2s / 161s · 11.5 / 1.3 hits | 19,848 dps · 2s / 160s · 13.8 / 1.6 hits | 22,080 dps · 2.6s / 220s · 10.1 / 0.7 hits ⚠1-shot |
| Quality: greatsword + shield | 5,066 dps · 2s / 194s · 21.7 / 2.4 hits | 8,317 dps · 2s / 195s · 17.9 / 2.4 hits | 10,151 dps · 1.9s / 195s · 19.7 / 3.3 hits | 11,531 dps · 2.1s / 195s · 16.8 / 2.6 hits | 13,302 dps · 2.1s / 194s · 13.4 / 1.4 hits | 14,937 dps · 2.7s / 193s · 14.4 / 1.6 hits | 16,498 dps · 2.4s / 193s · 17.2 / 2 hits | 18,389 dps · 3.1s / 264s · 12.6 / 0.9 hits ⚠1-shot |
| Bow (Slicey) | 3,424 dps · 3s / 286s · 17.1 / 1.9 hits | 5,669 dps · 2.9s / 285s · 14.1 / 1.9 hits | 6,936 dps · 2.8s / 285s · 15.5 / 2.6 hits | 7,875 dps · 3s / 285s · 13.3 / 2 hits | 8,997 dps · 3.1s / 286s · 10.6 / 1.1 hits | 10,074 dps · 3.9s / 287s · 11.4 / 1.3 hits | 11,089 dps · 3.5s / 287s · 13.6 / 1.6 hits | 12,282 dps · 4.6s / 396s · 10 / 0.7 hits ⚠1-shot |
| Crossbow (Bonk) | 2,180 dps · 4.8s / 450s · 20.7 / 2.3 hits | 3,704 dps · 4.4s / 437s · 17.1 / 2.3 hits | 4,548 dps · 4.3s / 435s · 18.8 / 3.1 hits | 5,170 dps · 4.6s / 434s · 16 / 2.4 hits | 5,909 dps · 4.7s / 436s · 12.7 / 1.3 hits | 6,626 dps · 6s / 436s · 13.7 / 1.6 hits | 7,296 dps · 5.4s / 436s · 16.3 / 1.9 hits | 8,083 dps · 7.1s / 601s · 12 / 0.8 hits ⚠1-shot |
| Brain caster: staff spells | 3,280 dps · 3.2s / 299s · 17.1 / 1.9 hits | 5,288 dps · 3.1s / 306s · 14.1 / 1.9 hits | 6,501 dps · 3s / 304s · 15.5 / 2.6 hits | 7,426 dps · 3.2s / 302s · 13.3 / 2 hits | 8,531 dps · 3.3s / 302s · 10.6 / 1.1 hits | 9,545 dps · 4.2s / 303s · 11.4 / 1.3 hits | 10,543 dps · 3.7s / 302s · 13.6 / 1.6 hits | 11,701 dps · 4.9s / 415s · 10 / 0.7 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 6,459 dps · 1.6s / 152s · 17.1 / 1.9 hits | 10,485 dps · 1.6s / 154s · 14.1 / 1.9 hits | 12,941 dps · 1.5s / 153s · 15.5 / 2.6 hits | 14,846 dps · 1.6s / 151s · 13.3 / 2 hits | 17,160 dps · 1.6s / 150s · 10.6 / 1.1 hits | 19,287 dps · 2.1s / 150s · 11.4 / 1.3 hits | 21,348 dps · 1.8s / 149s · 13.6 / 1.6 hits | 23,773 dps · 2.4s / 204s · 10 / 0.7 hits ⚠1-shot |
| Prayer caster: talisman spells | 1,774 dps · 5.8s / 553s · 17.3 / 1.9 hits | 2,362 dps · 6.9s / 685s · 14.3 / 2 hits | 2,781 dps · 7s / 711s · 15.7 / 2.6 hits | 3,068 dps · 7.7s / 732s · 13.4 / 2 hits | 3,439 dps · 8.1s / 749s · 10.7 / 1.1 hits | 3,789 dps · 10.5s / 762s · 11.5 / 1.3 hits | 4,124 dps · 9.5s / 772s · 13.8 / 1.6 hits | 4,502 dps · 12.7s / 1,080s · 10.1 / 0.7 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 3,189 + weapon 91 · Z2 Meteor, Void Rift, Frost Lance; spells 5,183 + weapon 105 · Z3 Meteor, Void Rift, Frost Lance; spells 6,381 + weapon 120 · Z4 Meteor, Void Rift, Frost Lance; spells 7,298 + weapon 127 · Z5 Meteor, Void Rift, Frost Lance; spells 8,394 + weapon 137 · Z6 Meteor, Void Rift, Frost Lance; spells 9,401 + weapon 145 · Z7 Meteor, Void Rift, Frost Lance; spells 10,388 + weapon 155 · Z8 Meteor, Void Rift, Frost Lance; spells 11,537 + weapon 164
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 6,365 + weapon 94 · Z2 Meteor, Void Rift, Frost Lance; spells 10,376 + weapon 109 · Z3 Meteor, Void Rift, Frost Lance; spells 12,817 + weapon 124 · Z4 Meteor, Void Rift, Frost Lance; spells 14,714 + weapon 132 · Z5 Meteor, Void Rift, Frost Lance; spells 17,019 + weapon 142 · Z6 Meteor, Void Rift, Frost Lance; spells 19,137 + weapon 150 · Z7 Meteor, Void Rift, Frost Lance; spells 21,188 + weapon 160 · Z8 Meteor, Void Rift, Frost Lance; spells 23,603 + weapon 170
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 714 + weapon 1,060 · Z2 Bless Weapon, Sunray, Purify; spells 823 + weapon 1,540 · Z3 Bless Weapon, Sunray, Purify; spells 942 + weapon 1,839 · Z4 Bless Weapon, Sunray, Purify; spells 1,011 + weapon 2,057 · Z5 Bless Weapon, Sunray, Purify; spells 1,096 + weapon 2,343 · Z6 Bless Weapon, Sunray, Purify; spells 1,173 + weapon 2,616 · Z7 Bless Weapon, Sunray, Purify; spells 1,237 + weapon 2,887 · Z8 Bless Weapon, Sunray, Purify; spells 1,313 + weapon 3,189
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.21 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.71 1.85 1.86 1.87 1.87 1.88 1.88 1.89 · Brain S staff (Archmagister's Rod) 0.87 0.94 0.93 0.93 0.93 0.93 0.93 0.93 · Prayer talisman spells 3.17 4.15 4.35 4.52 4.65 4.74 4.81 4.90.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 2× Lv 32 -1% · Z2 3× Lv 34 -1% · Z3 3× Lv 36 -1% · Z4 3× Lv 38 -1% · Z5 3× Lv 40 -1% · Z6 3× Lv 42 -1% · Z7 3× Lv 44 -1% · Z8 3× Lv 46 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Vigor; Slicey: twin daggers Ember + Brutal + Vigor; Quality: greatsword + shield Ember + Brutal + Vigor; Bow (Slicey) Ember + Brutal + Vigor; Crossbow (Bonk) Ember + Brutal + Vigor; Brain caster: staff spells (casting tool) Ember + Brutal + Rime; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Rime; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 240 | 152 | 553 | 3.6 |
| 2 | 240 | 154 | 685 | 4.4 |
| 3 | 240 | 153 | 711 | 4.7 |
| 4 | 240 | 151 | 732 | 4.8 |
| 5 | 240 | 150 | 749 | 5 |
| 6 | 240 | 150 | 762 | 5.1 |
| 7 | 240 | 149 | 772 | 5.2 |
| 8 | 330 | 204 | 1,080 | 5.3 |

### NG+3

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 26,162 dps · 2.3s / 195s · 24 / 2.7 hits | 29,658 dps · 1.8s / 194s · 19 / 2.6 hits | 33,185 dps · 1.7s / 195s · 20 / 3.4 hits | 35,458 dps · 1.8s / 195s · 16.7 / 2.6 hits | 38,180 dps · 1.9s / 195s · 13 / 1.4 hits | 40,670 dps · 2.3s / 196s · 13.5 / 1.5 hits | 43,058 dps · 2s / 196s · 15.4 / 1.8 hits | 45,386 dps · 2.6s / 270s · 10.8 / 0.7 hits ⚠1-shot |
| Slicey: twin daggers | 25,835 dps · 2.3s / 197s · 20.3 / 2.3 hits | 29,184 dps · 1.8s / 197s · 16.1 / 2.2 hits | 32,724 dps · 1.8s / 197s · 16.9 / 2.8 hits | 35,060 dps · 1.9s / 197s · 14.2 / 2.2 hits | 37,860 dps · 1.9s / 197s · 11 / 1.2 hits | 40,485 dps · 2.3s / 196s · 11.5 / 1.3 hits | 42,974 dps · 2s / 196s · 13 / 1.5 hits | 45,409 dps · 2.6s / 270s · 9.2 / 0.6 hits ⚠1-shot |
| Quality: greatsword + shield | 22,225 dps · 2.7s / 230s · 25.4 / 2.9 hits | 25,139 dps · 2.1s / 229s · 20.1 / 2.8 hits | 28,306 dps · 2s / 228s · 21.2 / 3.5 hits | 30,358 dps · 2.1s / 227s · 17.7 / 2.7 hits | 32,853 dps · 2.2s / 227s · 13.7 / 1.5 hits | 35,178 dps · 2.6s / 226s · 14.3 / 1.6 hits | 37,388 dps · 2.3s / 226s · 16.3 / 1.9 hits | 39,574 dps · 2.9s / 310s · 11.5 / 0.8 hits ⚠1-shot |
| Bow (Slicey) | 14,725 dps · 4s / 346s · 20.1 / 2.3 hits | 16,592 dps · 3.2s / 347s · 15.9 / 2.2 hits | 18,559 dps · 3.1s / 348s · 16.8 / 2.8 hits | 19,813 dps · 3.3s / 349s · 14 / 2.1 hits | 21,316 dps · 3.4s / 349s · 10.9 / 1.2 hits | 22,727 dps · 4.1s / 350s · 11.4 / 1.3 hits | 24,066 dps · 3.6s / 350s · 12.9 / 1.5 hits | 25,391 dps · 4.6s / 482s · 9.1 / 0.6 hits ⚠1-shot |
| Crossbow (Bonk) | 9,432 dps · 6.3s / 541s · 24 / 2.7 hits | 10,630 dps · 5.1s / 542s · 19 / 2.6 hits | 11,895 dps · 4.9s / 543s · 20 / 3.4 hits | 12,704 dps · 5.1s / 544s · 16.7 / 2.6 hits | 13,673 dps · 5.2s / 545s · 13 / 1.4 hits | 14,587 dps · 6.4s / 545s · 13.5 / 1.5 hits | 15,449 dps · 5.6s / 546s · 15.4 / 1.8 hits | 16,307 dps · 7.1s / 751s · 10.8 / 0.7 hits ⚠1-shot |
| Brain caster: staff spells | 13,662 dps · 4.3s / 373s · 20.1 / 2.3 hits | 15,409 dps · 3.5s / 374s · 15.9 / 2.2 hits | 17,247 dps · 3.4s / 374s · 16.8 / 2.8 hits | 18,453 dps · 3.5s / 374s · 14 / 2.1 hits | 19,866 dps · 3.6s / 375s · 10.9 / 1.2 hits | 21,187 dps · 4.4s / 375s · 11.4 / 1.3 hits | 22,460 dps · 3.8s / 375s · 12.9 / 1.5 hits | 23,681 dps · 4.9s / 517s · 9.1 / 0.6 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 27,831 dps · 2.1s / 183s · 20.1 / 2.3 hits | 31,462 dps · 1.7s / 183s · 15.9 / 2.2 hits | 35,293 dps · 1.6s / 183s · 16.8 / 2.8 hits | 37,857 dps · 1.7s / 182s · 14 / 2.1 hits | 40,902 dps · 1.8s / 182s · 10.9 / 1.2 hits | 43,765 dps · 2.1s / 182s · 11.4 / 1.3 hits | 46,475 dps · 1.8s / 181s · 12.9 / 1.5 hits | 49,105 dps · 2.4s / 249s · 9.1 / 0.6 hits ⚠1-shot |
| Prayer caster: talisman spells | 5,225 dps · 11.3s / 976s · 20.3 / 2.3 hits | 5,875 dps · 9.2s / 980s · 16.1 / 2.2 hits | 6,573 dps · 8.8s / 982s · 16.9 / 2.8 hits | 7,005 dps · 9.3s / 986s · 14.2 / 2.2 hits | 7,514 dps · 9.5s / 991s · 11 / 1.2 hits | 8,006 dps · 11.6s / 993s · 11.5 / 1.3 hits | 8,451 dps · 10.2s / 998s · 13 / 1.5 hits | 8,906 dps · 13.1s / 1,376s · 9.2 / 0.6 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 13,479 + weapon 183 · Z2 Meteor, Void Rift, Frost Lance; spells 15,204 + weapon 204 · Z3 Meteor, Void Rift, Frost Lance; spells 17,021 + weapon 226 · Z4 Meteor, Void Rift, Frost Lance; spells 18,213 + weapon 240 · Z5 Meteor, Void Rift, Frost Lance; spells 19,612 + weapon 253 · Z6 Meteor, Void Rift, Frost Lance; spells 20,921 + weapon 266 · Z7 Meteor, Void Rift, Frost Lance; spells 22,180 + weapon 280 · Z8 Meteor, Void Rift, Frost Lance; spells 23,390 + weapon 292
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 27,641 + weapon 190 · Z2 Meteor, Void Rift, Frost Lance; spells 31,251 + weapon 212 · Z3 Meteor, Void Rift, Frost Lance; spells 35,059 + weapon 235 · Z4 Meteor, Void Rift, Frost Lance; spells 37,609 + weapon 248 · Z5 Meteor, Void Rift, Frost Lance; spells 40,640 + weapon 263 · Z6 Meteor, Void Rift, Frost Lance; spells 43,490 + weapon 275 · Z7 Meteor, Void Rift, Frost Lance; spells 46,185 + weapon 290 · Z8 Meteor, Void Rift, Frost Lance; spells 48,803 + weapon 302
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 1,473 + weapon 3,752 · Z2 Bless Weapon, Sunray, Purify; spells 1,644 + weapon 4,230 · Z3 Bless Weapon, Sunray, Purify; spells 1,826 + weapon 4,747 · Z4 Bless Weapon, Sunray, Purify; spells 1,923 + weapon 5,082 · Z5 Bless Weapon, Sunray, Purify; spells 2,035 + weapon 5,478 · Z6 Bless Weapon, Sunray, Purify; spells 2,148 + weapon 5,858 · Z7 Bless Weapon, Sunray, Purify; spells 2,242 + weapon 6,209 · Z8 Bless Weapon, Sunray, Purify; spells 2,344 + weapon 6,562
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.30 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.89 1.89 1.90 1.90 1.91 1.91 1.91 1.92 · Brain S staff (Archmagister's Rod) 0.93 0.93 0.93 0.93 0.93 0.93 0.92 0.92 · Prayer talisman spells 4.94 4.97 4.98 5.00 5.04 5.06 5.08 5.10.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Vigor; Slicey: twin daggers Ember + Brutal + Vigor; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Dusk + Brutal + Ember; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Rime; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 288 | 183 | 976 | 5.3 |
| 2 | 288 | 183 | 980 | 5.4 |
| 3 | 288 | 183 | 982 | 5.4 |
| 4 | 288 | 182 | 986 | 5.4 |
| 5 | 288 | 182 | 991 | 5.4 |
| 6 | 288 | 182 | 993 | 5.5 |
| 7 | 288 | 181 | 998 | 5.5 |
| 8 | 396 | 249 | 1,376 | 5.5 |

### NG+4

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 50,251 dps · 2.3s / 229s · 26.3 / 3 hits | 55,673 dps · 1.9s / 229s · 20.2 / 2.8 hits | 61,782 dps · 1.8s / 228s · 20.8 / 3.5 hits | 65,377 dps · 1.9s / 228s · 17 / 2.6 hits | 69,491 dps · 1.9s / 229s · 13 / 1.4 hits | 73,257 dps · 2.4s / 229s · 13.6 / 1.5 hits | 76,573 dps · 2.1s / 230s · 15.5 / 1.8 hits | 80,023 dps · 2.8s / 316s · 11 / 0.8 hits ⚠1-shot |
| Slicey: twin daggers | 50,233 dps · 2.3s / 229s · 22.3 / 2.5 hits | 55,755 dps · 1.9s / 229s · 17.2 / 2.4 hits | 61,269 dps · 1.8s / 230s · 17.8 / 3 hits | 64,949 dps · 1.9s / 230s · 14.6 / 2.2 hits | 69,156 dps · 1.9s / 230s · 11.1 / 1.2 hits | 73,093 dps · 2.4s / 230s · 11.6 / 1.3 hits | 76,466 dps · 2.1s / 230s · 13.3 / 1.5 hits | 80,053 dps · 2.7s / 316s · 9.4 / 0.7 hits ⚠1-shot |
| Quality: greatsword + shield | 43,848 dps · 2.6s / 262s · 27.9 / 3.2 hits | 48,755 dps · 2.1s / 262s · 21.5 / 2.9 hits | 53,798 dps · 2s / 262s · 22.2 / 3.7 hits | 57,195 dps · 2.2s / 261s · 18.2 / 2.8 hits | 61,142 dps · 2.2s / 260s · 13.9 / 1.5 hits | 64,788 dps · 2.7s / 259s · 14.5 / 1.6 hits | 67,897 dps · 2.3s / 259s · 16.6 / 1.9 hits | 71,098 dps · 3.1s / 356s · 11.8 / 0.8 hits ⚠1-shot |
| Bow (Slicey) | 28,062 dps · 4s / 410s · 22.1 / 2.5 hits | 31,082 dps · 3.3s / 410s · 17 / 2.3 hits | 34,334 dps · 3.2s / 410s · 17.6 / 3 hits | 36,323 dps · 3.5s / 411s · 14.5 / 2.2 hits | 38,601 dps · 3.5s / 412s · 11.1 / 1.2 hits | 40,696 dps · 4.4s / 413s · 11.5 / 1.3 hits | 42,537 dps · 3.7s / 413s · 13.2 / 1.5 hits | 44,471 dps · 4.9s / 568s · 9.4 / 0.6 hits ⚠1-shot |
| Crossbow (Bonk) | 18,029 dps · 6.3s / 638s · 26.3 / 3 hits | 19,973 dps · 5.2s / 639s · 20.2 / 2.8 hits | 21,920 dps · 5s / 643s · 20.8 / 3.5 hits | 23,198 dps · 5.4s / 643s · 17 / 2.6 hits | 24,665 dps · 5.4s / 645s · 13 / 1.4 hits | 26,013 dps · 6.8s / 646s · 13.6 / 1.5 hits | 27,438 dps · 5.8s / 641s · 15.5 / 1.8 hits | 28,691 dps · 7.7s / 881s · 11 / 0.8 hits ⚠1-shot |
| Brain caster: staff spells | 26,194 dps · 4.3s / 439s · 22.1 / 2.5 hits | 28,988 dps · 3.6s / 440s · 17 / 2.3 hits | 31,851 dps · 3.4s / 442s · 17.6 / 3 hits | 33,726 dps · 3.7s / 443s · 14.5 / 2.2 hits | 35,850 dps · 3.7s / 444s · 11.1 / 1.2 hits | 37,831 dps · 4.7s / 444s · 11.5 / 1.3 hits | 39,535 dps · 4s / 445s · 13.2 / 1.5 hits | 41,334 dps · 5.3s / 612s · 9.4 / 0.6 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 54,403 dps · 2.1s / 211s · 22.1 / 2.5 hits | 60,320 dps · 1.7s / 211s · 17 / 2.3 hits | 66,377 dps · 1.6s / 212s · 17.6 / 3 hits | 70,432 dps · 1.8s / 212s · 14.5 / 2.2 hits | 75,061 dps · 1.8s / 212s · 11.1 / 1.2 hits | 79,355 dps · 2.2s / 212s · 11.5 / 1.3 hits | 83,052 dps · 1.9s / 212s · 13.2 / 1.5 hits | 86,954 dps · 2.5s / 291s · 9.4 / 0.6 hits ⚠1-shot |
| Prayer caster: talisman spells | 9,838 dps · 11.5s / 1,169s · 22.3 / 2.5 hits | 10,863 dps · 9.6s / 1,174s · 17.2 / 2.4 hits | 11,968 dps · 9.1s / 1,177s · 17.8 / 3 hits | 12,629 dps · 10s / 1,182s · 14.6 / 2.2 hits | 13,387 dps · 10s / 1,188s · 11.1 / 1.2 hits | 14,082 dps · 12.6s / 1,193s · 11.6 / 1.3 hits | 14,698 dps · 10.8s / 1,196s · 13.3 / 1.5 hits | 15,326 dps · 14.4s / 1,649s · 9.4 / 0.7 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 25,874 + weapon 320 · Z2 Meteor, Void Rift, Frost Lance; spells 28,638 + weapon 349 · Z3 Meteor, Void Rift, Frost Lance; spells 31,471 + weapon 380 · Z4 Meteor, Void Rift, Frost Lance; spells 33,327 + weapon 398 · Z5 Meteor, Void Rift, Frost Lance; spells 35,432 + weapon 418 · Z6 Meteor, Void Rift, Frost Lance; spells 37,394 + weapon 437 · Z7 Meteor, Void Rift, Frost Lance; spells 39,083 + weapon 452 · Z8 Meteor, Void Rift, Frost Lance; spells 40,867 + weapon 468
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 54,071 + weapon 331 · Z2 Meteor, Void Rift, Frost Lance; spells 59,958 + weapon 362 · Z3 Meteor, Void Rift, Frost Lance; spells 65,983 + weapon 394 · Z4 Meteor, Void Rift, Frost Lance; spells 70,019 + weapon 413 · Z5 Meteor, Void Rift, Frost Lance; spells 74,627 + weapon 433 · Z6 Meteor, Void Rift, Frost Lance; spells 78,902 + weapon 453 · Z7 Meteor, Void Rift, Frost Lance; spells 82,584 + weapon 469 · Z8 Meteor, Void Rift, Frost Lance; spells 86,469 + weapon 484
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 2,571 + weapon 7,268 · Z2 Bless Weapon, Sunray, Purify; spells 2,816 + weapon 8,048 · Z3 Bless Weapon, Sunray, Purify; spells 3,065 + weapon 8,903 · Z4 Bless Weapon, Sunray, Purify; spells 3,193 + weapon 9,436 · Z5 Bless Weapon, Sunray, Purify; spells 3,337 + weapon 10,051 · Z6 Bless Weapon, Sunray, Purify; spells 3,466 + weapon 10,616 · Z7 Bless Weapon, Sunray, Purify; spells 3,588 + weapon 11,110 · Z8 Bless Weapon, Sunray, Purify; spells 3,710 + weapon 11,615
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.30 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.92 1.92 1.92 1.93 1.93 1.93 1.93 1.94 · Brain S staff (Archmagister's Rod) 0.92 0.92 0.92 0.92 0.92 0.92 0.92 0.92 · Prayer talisman spells 5.11 5.12 5.12 5.14 5.17 5.19 5.20 5.22.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Vigor; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Dawn + Brutal + Ember; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Rime; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 336 | 211 | 1,169 | 5.5 |
| 2 | 336 | 211 | 1,174 | 5.6 |
| 3 | 336 | 212 | 1,177 | 5.5 |
| 4 | 336 | 212 | 1,182 | 5.6 |
| 5 | 336 | 212 | 1,188 | 5.6 |
| 6 | 336 | 212 | 1,193 | 5.6 |
| 7 | 336 | 212 | 1,196 | 5.7 |
| 8 | 462 | 291 | 1,649 | 5.7 |

### NG+5

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 83,464 dps · 2s / 263s · 31.1 / 3.5 hits | 86,967 dps · 1.8s / 263s · 23 / 3.2 hits | 90,317 dps · 1.8s / 263s · 23.4 / 3.9 hits | 94,442 dps · 2s / 263s · 19.5 / 3 hits | 99,214 dps · 2s / 263s · 15 / 1.6 hits | 104,118 dps · 2.4s / 264s · 15.9 / 1.8 hits | 107,955 dps · 2.2s / 264s · 18.5 / 2.1 hits | 112,139 dps · 2.8s / 364s · 13.1 / 0.9 hits ⚠1-shot |
| Slicey: twin daggers | 83,773 dps · 2s / 262s · 26.6 / 3 hits | 87,501 dps · 1.8s / 261s · 19.7 / 2.7 hits | 91,062 dps · 1.8s / 261s · 20 / 3.4 hits | 95,520 dps · 2s / 260s · 16.7 / 2.6 hits | 100,972 dps · 2s / 259s · 12.9 / 1.4 hits | 106,398 dps · 2.4s / 258s · 13.7 / 1.5 hits | 110,577 dps · 2.1s / 258s · 15.9 / 1.8 hits | 115,177 dps · 2.8s / 354s · 11.2 / 0.8 hits ⚠1-shot |
| Quality: greatsword + shield | 74,305 dps · 2.2s / 295s · 33.2 / 3.8 hits | 77,458 dps · 2s / 295s · 24.6 / 3.4 hits | 80,496 dps · 2s / 295s · 25 / 4.2 hits | 84,251 dps · 2.2s / 295s · 20.8 / 3.2 hits | 88,662 dps · 2.2s / 295s · 16.1 / 1.7 hits | 93,560 dps · 2.7s / 294s · 17 / 1.9 hits | 97,144 dps · 2.4s / 294s · 19.8 / 2.3 hits | 101,105 dps · 3.2s / 404s · 14 / 1 hits ⚠1-shot |
| Bow (Slicey) | 46,387 dps · 3.5s / 473s · 26.4 / 3 hits | 48,341 dps · 3.2s / 473s · 19.6 / 2.7 hits | 50,223 dps · 3.3s / 473s · 19.9 / 3.3 hits | 52,526 dps · 3.6s / 473s · 16.6 / 2.6 hits | 55,214 dps · 3.6s / 473s · 12.8 / 1.4 hits | 58,006 dps · 4.4s / 474s · 13.6 / 1.5 hits | 60,168 dps · 3.9s / 474s · 15.8 / 1.8 hits | 62,538 dps · 5.1s / 652s · 11.2 / 0.8 hits ⚠1-shot |
| Crossbow (Bonk) | 29,939 dps · 5.5s / 733s · 31.1 / 3.5 hits | 31,211 dps · 5s / 732s · 23 / 3.2 hits | 32,432 dps · 5s / 732s · 23.4 / 3.9 hits | 33,938 dps · 5.5s / 732s · 19.5 / 3 hits | 35,693 dps · 5.5s / 732s · 15 / 1.6 hits | 37,511 dps · 6.8s / 733s · 15.9 / 1.8 hits | 38,922 dps · 6s / 733s · 18.5 / 2.1 hits | 40,470 dps · 7.9s / 1,008s · 13.1 / 0.9 hits ⚠1-shot |
| Brain caster: staff spells | 43,055 dps · 3.8s / 509s · 26.4 / 3 hits | 44,824 dps · 3.5s / 510s · 19.6 / 2.7 hits | 46,536 dps · 3.5s / 510s · 19.9 / 3.3 hits | 48,592 dps · 3.8s / 511s · 16.6 / 2.6 hits | 50,998 dps · 3.9s / 512s · 12.8 / 1.4 hits | 53,447 dps · 4.8s / 514s · 13.6 / 1.5 hits | 55,372 dps · 4.2s / 515s · 15.8 / 1.8 hits | 57,487 dps · 5.6s / 710s · 11.2 / 0.8 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 90,670 dps · 1.8s / 242s · 26.4 / 3 hits | 94,517 dps · 1.6s / 242s · 19.6 / 2.7 hits | 98,225 dps · 1.7s / 242s · 19.9 / 3.3 hits | 102,710 dps · 1.8s / 242s · 16.6 / 2.6 hits | 107,993 dps · 1.8s / 242s · 12.8 / 1.4 hits | 113,372 dps · 2.2s / 243s · 13.6 / 1.5 hits | 117,576 dps · 2s / 243s · 15.8 / 1.8 hits | 122,184 dps · 2.6s / 334s · 11.2 / 0.8 hits ⚠1-shot |
| Prayer caster: talisman spells | 15,977 dps · 10.3s / 1,373s · 26.6 / 3 hits | 16,626 dps · 9.3s / 1,375s · 19.7 / 2.7 hits | 17,243 dps · 9.5s / 1,377s · 20 / 3.4 hits | 18,017 dps · 10.4s / 1,379s · 16.7 / 2.6 hits | 18,894 dps · 10.5s / 1,383s · 12.9 / 1.4 hits | 19,786 dps · 12.9s / 1,390s · 13.7 / 1.5 hits | 20,493 dps · 11.4s / 1,392s · 15.9 / 1.8 hits | 21,278 dps · 15s / 1,918s · 11.2 / 0.8 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 42,568 + weapon 487 · Z2 Meteor, Void Rift, Frost Lance; spells 44,321 + weapon 503 · Z3 Meteor, Void Rift, Frost Lance; spells 46,017 + weapon 519 · Z4 Meteor, Void Rift, Frost Lance; spells 48,053 + weapon 539 · Z5 Meteor, Void Rift, Frost Lance; spells 50,438 + weapon 560 · Z6 Meteor, Void Rift, Frost Lance; spells 52,864 + weapon 583 · Z7 Meteor, Void Rift, Frost Lance; spells 54,772 + weapon 600 · Z8 Meteor, Void Rift, Frost Lance; spells 56,865 + weapon 622
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 90,165 + weapon 505 · Z2 Meteor, Void Rift, Frost Lance; spells 93,996 + weapon 521 · Z3 Meteor, Void Rift, Frost Lance; spells 97,687 + weapon 538 · Z4 Meteor, Void Rift, Frost Lance; spells 102,151 + weapon 559 · Z5 Meteor, Void Rift, Frost Lance; spells 107,413 + weapon 580 · Z6 Meteor, Void Rift, Frost Lance; spells 112,768 + weapon 604 · Z7 Meteor, Void Rift, Frost Lance; spells 116,954 + weapon 622 · Z8 Meteor, Void Rift, Frost Lance; spells 121,540 + weapon 644
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 3,826 + weapon 12,151 · Z2 Bless Weapon, Sunray, Purify; spells 3,949 + weapon 12,677 · Z3 Bless Weapon, Sunray, Purify; spells 4,065 + weapon 13,178 · Z4 Bless Weapon, Sunray, Purify; spells 4,194 + weapon 13,823 · Z5 Bless Weapon, Sunray, Purify; spells 4,335 + weapon 14,559 · Z6 Bless Weapon, Sunray, Purify; spells 4,474 + weapon 15,312 · Z7 Bless Weapon, Sunray, Purify; spells 4,595 + weapon 15,898 · Z8 Bless Weapon, Sunray, Purify; spells 4,715 + weapon 16,563
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.30 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.94 1.94 1.94 1.94 1.95 1.95 1.95 1.95 · Brain S staff (Archmagister's Rod) 0.92 0.92 0.92 0.92 0.92 0.92 0.92 0.92 · Prayer talisman spells 5.22 5.23 5.24 5.24 5.25 5.26 5.27 5.27.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Ember + Brutal + Rime; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Dawn; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 384 | 242 | 1,373 | 5.7 |
| 2 | 384 | 242 | 1,375 | 5.7 |
| 3 | 384 | 242 | 1,377 | 5.7 |
| 4 | 384 | 242 | 1,379 | 5.7 |
| 5 | 384 | 242 | 1,383 | 5.7 |
| 6 | 384 | 243 | 1,390 | 5.7 |
| 7 | 384 | 243 | 1,392 | 5.7 |
| 8 | 528 | 334 | 1,918 | 5.7 |

### NG+6

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 116,094 dps · 2s / 298s · 37.3 / 4.3 hits | 120,104 dps · 1.8s / 298s · 27.6 / 3.8 hits | 124,495 dps · 1.8s / 299s · 27.8 / 4.7 hits | 129,184 dps · 2.1s / 299s · 23.1 / 3.6 hits | 135,126 dps · 2s / 300s · 17.7 / 1.9 hits | 140,254 dps · 2.6s / 302s · 18.7 / 2.1 hits | 144,865 dps · 2.2s / 302s · 21.7 / 2.5 hits | 149,530 dps · 3s / 417s · 15.2 / 1 hits |
| Slicey: twin daggers | 119,512 dps · 1.9s / 289s · 32 / 3.7 hits | 123,922 dps · 1.8s / 289s · 23.7 / 3.3 hits | 128,818 dps · 1.8s / 289s · 23.8 / 4 hits | 134,062 dps · 2s / 288s · 19.9 / 3.1 hits | 141,172 dps · 2s / 287s · 15.2 / 1.6 hits | 147,013 dps · 2.4s / 288s · 16.1 / 1.8 hits | 152,240 dps · 2.1s / 288s · 18.6 / 2.2 hits | 157,547 dps · 2.9s / 395s · 13.1 / 0.9 hits ⚠1-shot |
| Quality: greatsword + shield | 104,843 dps · 2.2s / 330s · 40 / 4.6 hits | 108,653 dps · 2s / 330s · 29.6 / 4.1 hits | 112,959 dps · 2s / 329s · 29.7 / 5 hits | 117,498 dps · 2.3s / 329s · 24.8 / 3.8 hits | 123,506 dps · 2.2s / 328s · 19 / 2 hits | 128,627 dps · 2.8s / 329s · 20.1 / 2.3 hits | 133,253 dps · 2.4s / 328s · 23.2 / 2.7 hits | 138,335 dps · 3.3s / 450s · 16.3 / 1.1 hits |
| Bow (Slicey) | 64,773 dps · 3.5s / 534s · 31.8 / 3.6 hits | 67,042 dps · 3.3s / 534s · 23.6 / 3.2 hits | 69,573 dps · 3.3s / 535s · 23.7 / 4 hits | 72,234 dps · 3.7s / 535s · 19.8 / 3 hits | 75,674 dps · 3.6s / 536s · 15.1 / 1.6 hits | 79,063 dps · 4.6s / 535s · 16 / 1.8 hits | 81,735 dps · 4s / 536s · 18.5 / 2.1 hits | 84,444 dps · 5.3s / 738s · 13 / 0.9 hits ⚠1-shot |
| Crossbow (Bonk) | 41,930 dps · 5.4s / 825s · 37.3 / 4.3 hits | 43,414 dps · 5.1s / 825s · 27.6 / 3.8 hits | 45,060 dps · 5s / 826s · 27.8 / 4.7 hits | 46,807 dps · 5.7s / 826s · 23.1 / 3.6 hits | 49,060 dps · 5.6s / 826s · 17.7 / 1.9 hits | 50,993 dps · 7.1s / 830s · 18.7 / 2.1 hits | 52,731 dps · 6.2s / 830s · 21.7 / 2.5 hits | 54,495 dps · 8.3s / 1,143s · 15.2 / 1 hits |
| Brain caster: staff spells | 59,467 dps · 3.8s / 582s · 31.8 / 3.6 hits | 61,479 dps · 3.6s / 583s · 23.6 / 3.2 hits | 63,676 dps · 3.6s / 584s · 23.7 / 4 hits | 66,036 dps · 4s / 585s · 19.8 / 3 hits | 68,963 dps · 4s / 588s · 15.1 / 1.6 hits | 71,552 dps · 5s / 591s · 16 / 1.8 hits | 73,828 dps · 4.4s / 593s · 18.5 / 2.1 hits | 76,184 dps · 5.9s / 818s · 13 / 0.9 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 126,512 dps · 1.8s / 273s · 31.8 / 3.6 hits | 130,883 dps · 1.7s / 274s · 23.6 / 3.2 hits | 135,707 dps · 1.7s / 274s · 23.7 / 4 hits | 140,879 dps · 1.9s / 274s · 19.8 / 3 hits | 147,361 dps · 1.9s / 275s · 15.1 / 1.6 hits | 153,058 dps · 2.4s / 276s · 16 / 1.8 hits | 158,038 dps · 2.1s / 277s · 18.5 / 2.1 hits | 163,219 dps · 2.8s / 382s · 13 / 0.9 hits ⚠1-shot |
| Prayer caster: talisman spells | 22,006 dps · 10.3s / 1,572s · 32 / 3.7 hits | 22,863 dps · 9.7s / 1,567s · 23.7 / 3.3 hits | 23,661 dps · 9.6s / 1,572s · 23.8 / 4 hits | 24,543 dps · 10.9s / 1,575s · 19.9 / 3.1 hits | 25,624 dps · 10.8s / 1,582s · 15.2 / 1.6 hits | 26,579 dps · 13.5s / 1,592s · 16.1 / 1.8 hits | 27,462 dps · 11.8s / 1,594s · 18.6 / 2.2 hits | 28,364 dps · 15.9s / 2,196s · 13.1 / 0.9 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 58,828 + weapon 639 · Z2 Meteor, Void Rift, Frost Lance; spells 60,817 + weapon 661 · Z3 Meteor, Void Rift, Frost Lance; spells 62,996 + weapon 679 · Z4 Meteor, Void Rift, Frost Lance; spells 65,334 + weapon 702 · Z5 Meteor, Void Rift, Frost Lance; spells 68,238 + weapon 725 · Z6 Meteor, Void Rift, Frost Lance; spells 70,804 + weapon 748 · Z7 Meteor, Void Rift, Frost Lance; spells 73,057 + weapon 772 · Z8 Meteor, Void Rift, Frost Lance; spells 75,393 + weapon 791
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 125,850 + weapon 662 · Z2 Meteor, Void Rift, Frost Lance; spells 130,198 + weapon 685 · Z3 Meteor, Void Rift, Frost Lance; spells 135,003 + weapon 704 · Z4 Meteor, Void Rift, Frost Lance; spells 140,152 + weapon 727 · Z5 Meteor, Void Rift, Frost Lance; spells 146,610 + weapon 751 · Z6 Meteor, Void Rift, Frost Lance; spells 152,282 + weapon 775 · Z7 Meteor, Void Rift, Frost Lance; spells 157,238 + weapon 800 · Z8 Meteor, Void Rift, Frost Lance; spells 162,400 + weapon 819
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 4,835 + weapon 17,171 · Z2 Bless Weapon, Sunray, Purify; spells 4,950 + weapon 17,913 · Z3 Bless Weapon, Sunray, Purify; spells 5,074 + weapon 18,587 · Z4 Bless Weapon, Sunray, Purify; spells 5,196 + weapon 19,347 · Z5 Bless Weapon, Sunray, Purify; spells 5,333 + weapon 20,291 · Z6 Bless Weapon, Sunray, Purify; spells 5,455 + weapon 21,124 · Z7 Bless Weapon, Sunray, Purify; spells 5,577 + weapon 21,886 · Z8 Bless Weapon, Sunray, Purify; spells 5,744 + weapon 22,620
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.30 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.95 1.95 1.96 1.96 1.96 1.96 1.96 1.96 · Brain S staff (Archmagister's Rod) 0.92 0.92 0.92 0.92 0.92 0.92 0.92 0.92 · Prayer talisman spells 5.28 5.25 5.26 5.26 5.27 5.28 5.28 5.27.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Ember + Brutal + Rime; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Rime; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 432 | 273 | 1,572 | 5.7 |
| 2 | 432 | 274 | 1,567 | 5.7 |
| 3 | 432 | 274 | 1,572 | 5.7 |
| 4 | 432 | 274 | 1,575 | 5.7 |
| 5 | 432 | 275 | 1,582 | 5.8 |
| 6 | 432 | 276 | 1,592 | 5.8 |
| 7 | 432 | 277 | 1,594 | 5.8 |
| 8 | 594 | 382 | 2,196 | 5.8 |

### NG+7

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 153,949 dps · 2s / 337s · 45.1 / 5.1 hits | 158,719 dps · 1.9s / 338s · 33.2 / 4.6 hits | 163,528 dps · 1.9s / 339s · 33.3 / 5.6 hits | 168,714 dps · 2.1s / 339s · 27.5 / 4.2 hits | 175,160 dps · 2.2s / 340s · 20.9 / 2.2 hits | 181,064 dps · 2.7s / 341s · 22 / 2.5 hits | 187,995 dps · 2.4s / 339s · 25.4 / 2.9 hits | 193,123 dps · 3.1s / 467s · 17.7 / 1.2 hits |
| Slicey: twin daggers | 162,551 dps · 1.9s / 319s · 38.8 / 4.4 hits | 168,012 dps · 1.8s / 319s · 28.6 / 3.9 hits | 173,569 dps · 1.8s / 319s · 28.6 / 4.8 hits | 179,922 dps · 2s / 318s · 23.7 / 3.7 hits | 187,605 dps · 2s / 318s · 18 / 1.9 hits | 194,602 dps · 2.5s / 317s · 19 / 2.2 hits | 200,895 dps · 2.2s / 317s · 21.9 / 2.5 hits | 206,866 dps · 2.9s / 436s · 15.3 / 1.1 hits |
| Quality: greatsword + shield | 142,781 dps · 2.2s / 363s · 48.4 / 5.5 hits | 147,686 dps · 2s / 363s · 35.7 / 4.9 hits | 152,787 dps · 2.1s / 362s · 35.7 / 6 hits | 158,150 dps · 2.3s / 362s · 29.6 / 4.6 hits | 165,206 dps · 2.3s / 361s · 22.5 / 2.4 hits | 171,579 dps · 2.8s / 360s · 23.7 / 2.7 hits | 177,356 dps · 2.5s / 359s · 27.3 / 3.2 hits | 182,803 dps · 3.3s / 494s · 19 / 1.3 hits |
| Bow (Slicey) | 86,998 dps · 3.6s / 597s · 38.7 / 4.4 hits | 89,778 dps · 3.3s / 597s · 28.5 / 3.9 hits | 92,627 dps · 3.4s / 598s · 28.5 / 4.8 hits | 95,643 dps · 3.7s / 598s · 23.6 / 3.6 hits | 99,486 dps · 3.8s / 599s · 17.9 / 1.9 hits | 102,983 dps · 4.7s / 600s · 18.9 / 2.1 hits | 106,153 dps · 4.2s / 601s · 21.8 / 2.5 hits | 109,160 dps · 5.5s / 826s · 15.2 / 1 hits |
| Crossbow (Bonk) | 56,160 dps · 5.6s / 924s · 45.1 / 5.1 hits | 57,972 dps · 5.1s / 925s · 33.2 / 4.6 hits | 59,820 dps · 5.3s / 925s · 33.3 / 5.6 hits | 61,793 dps · 5.8s / 926s · 27.5 / 4.2 hits | 64,303 dps · 5.9s / 927s · 20.9 / 2.2 hits | 66,591 dps · 7.3s / 928s · 22 / 2.5 hits | 69,145 dps · 6.4s / 922s · 25.4 / 2.9 hits | 71,124 dps · 8.4s / 1,268s · 17.7 / 1.2 hits |
| Brain caster: staff spells | 78,388 dps · 4s / 662s · 38.7 / 4.4 hits | 80,750 dps · 3.7s / 664s · 28.5 / 3.9 hits | 83,193 dps · 3.8s / 665s · 28.5 / 4.8 hits | 85,778 dps · 4.2s / 667s · 23.6 / 3.6 hits | 88,953 dps · 4.2s / 670s · 17.9 / 1.9 hits | 91,901 dps · 5.3s / 672s · 18.9 / 2.1 hits | 95,395 dps · 4.6s / 668s · 21.8 / 2.5 hits | 97,927 dps · 6.1s / 921s · 15.2 / 1 hits |
| Brain caster: S staff (Archmagister's Rod) | 168,032 dps · 1.9s / 309s · 38.7 / 4.4 hits | 173,234 dps · 1.7s / 309s · 28.5 / 3.9 hits | 178,612 dps · 1.8s / 310s · 28.5 / 4.8 hits | 184,294 dps · 1.9s / 310s · 23.6 / 3.6 hits | 191,314 dps · 2s / 312s · 17.9 / 1.9 hits | 197,834 dps · 2.5s / 312s · 18.9 / 2.1 hits | 205,522 dps · 2.2s / 310s · 21.8 / 2.5 hits | 211,083 dps · 2.8s / 427s · 15.2 / 1 hits |
| Prayer caster: talisman spells | 29,251 dps · 10.7s / 1,774s · 38.8 / 4.4 hits | 30,177 dps · 9.9s / 1,776s · 28.6 / 3.9 hits | 31,113 dps · 10.1s / 1,779s · 28.6 / 4.8 hits | 32,151 dps · 11.1s / 1,780s · 23.7 / 3.7 hits | 33,467 dps · 11.3s / 1,781s · 18 / 1.9 hits | 34,650 dps · 14.1s / 1,783s · 19 / 2.2 hits | 35,696 dps · 12.4s / 1,786s · 21.9 / 2.5 hits | 36,735 dps · 16.2s / 2,456s · 15.3 / 1.1 hits |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 77,574 + weapon 815 · Z2 Meteor, Void Rift, Frost Lance; spells 79,916 + weapon 834 · Z3 Meteor, Void Rift, Frost Lance; spells 82,337 + weapon 856 · Z4 Meteor, Void Rift, Frost Lance; spells 84,897 + weapon 881 · Z5 Meteor, Void Rift, Frost Lance; spells 88,041 + weapon 912 · Z6 Meteor, Void Rift, Frost Lance; spells 90,964 + weapon 937 · Z7 Meteor, Void Rift, Frost Lance; spells 94,438 + weapon 957 · Z8 Meteor, Void Rift, Frost Lance; spells 96,943 + weapon 983
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 167,187 + weapon 844 · Z2 Meteor, Void Rift, Frost Lance; spells 172,370 + weapon 864 · Z3 Meteor, Void Rift, Frost Lance; spells 177,724 + weapon 887 · Z4 Meteor, Void Rift, Frost Lance; spells 183,381 + weapon 913 · Z5 Meteor, Void Rift, Frost Lance; spells 190,369 + weapon 945 · Z6 Meteor, Void Rift, Frost Lance; spells 196,863 + weapon 971 · Z7 Meteor, Void Rift, Frost Lance; spells 204,530 + weapon 992 · Z8 Meteor, Void Rift, Frost Lance; spells 210,064 + weapon 1,019
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 5,889 + weapon 23,362 · Z2 Bless Weapon, Sunray, Purify; spells 6,059 + weapon 24,118 · Z3 Bless Weapon, Sunray, Purify; spells 6,230 + weapon 24,883 · Z4 Bless Weapon, Sunray, Purify; spells 6,403 + weapon 25,749 · Z5 Bless Weapon, Sunray, Purify; spells 6,611 + weapon 26,856 · Z6 Bless Weapon, Sunray, Purify; spells 6,809 + weapon 27,841 · Z7 Bless Weapon, Sunray, Purify; spells 6,997 + weapon 28,699 · Z8 Bless Weapon, Sunray, Purify; spells 7,162 + weapon 29,573
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.30 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.96 1.97 1.97 1.97 1.97 1.97 1.97 1.97 · Brain S staff (Archmagister's Rod) 0.92 0.92 0.92 0.92 0.92 0.92 0.91 0.91 · Prayer talisman spells 5.26 5.26 5.26 5.25 5.23 5.23 5.27 5.26.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Ember + Brutal + Rime; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Rime; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 480 | 309 | 1,774 | 5.7 |
| 2 | 480 | 309 | 1,776 | 5.7 |
| 3 | 480 | 310 | 1,779 | 5.7 |
| 4 | 480 | 310 | 1,780 | 5.7 |
| 5 | 480 | 312 | 1,781 | 5.7 |
| 6 | 480 | 312 | 1,783 | 5.7 |
| 7 | 480 | 310 | 1,786 | 5.8 |
| 8 | 660 | 427 | 2,456 | 5.7 |

### NG+10

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 296,804 dps · 2.6s / 419s · 24.7 / 2.8 hits | 302,935 dps · 2.3s / 419s · 18 / 2.5 hits | 308,975 dps · 2.4s / 420s · 18 / 3 hits | 316,149 dps · 2.6s / 420s · 14.7 / 2.3 hits | 324,319 dps · 2.7s / 421s · 11 / 1.2 hits | 331,537 dps · 3.4s / 421s · 11.5 / 1.3 hits | 338,073 dps · 3s / 422s · 13.2 / 1.5 hits | 344,815 dps · 3.9s / 599s · 9.1 / 0.6 hits ⚠1-shot |
| Slicey: twin daggers | 334,396 dps · 2.3s / 372s · 21.3 / 2.4 hits | 342,106 dps · 2s / 371s · 15.6 / 2.1 hits | 349,553 dps · 2.1s / 371s · 15.5 / 2.6 hits | 358,788 dps · 2.3s / 370s · 12.7 / 2 hits | 369,491 dps · 2.3s / 369s · 9.5 / 1 hits | 378,861 dps · 2.9s / 368s · 10 / 1.1 hits | 387,313 dps · 2.6s / 368s · 11.4 / 1.3 hits | 396,663 dps · 3.4s / 521s · 7.9 / 0.5 hits ⚠1-shot |
| Quality: greatsword + shield | 303,025 dps · 2.5s / 410s · 26.6 / 3 hits | 310,503 dps · 2.3s / 409s · 19.4 / 2.7 hits | 317,464 dps · 2.3s / 408s · 19.4 / 3.3 hits | 326,513 dps · 2.5s / 407s · 15.9 / 2.4 hits | 337,097 dps · 2.6s / 405s · 11.9 / 1.3 hits | 346,361 dps · 3.2s / 403s · 12.4 / 1.4 hits | 354,784 dps · 2.8s / 402s · 14.3 / 1.6 hits | 363,207 dps · 3.7s / 569s · 9.8 / 0.7 hits ⚠1-shot |
| Bow (Slicey) | 172,500 dps · 4.4s / 721s · 21.3 / 2.4 hits | 176,306 dps · 4s / 721s · 15.5 / 2.1 hits | 179,946 dps · 4.1s / 720s · 15.5 / 2.6 hits | 184,453 dps · 4.5s / 720s · 12.7 / 2 hits | 189,634 dps · 4.6s / 719s · 9.5 / 1 hits | 194,197 dps · 5.7s / 719s · 9.9 / 1.1 hits | 198,347 dps · 5s / 718s · 11.4 / 1.3 hits | 202,549 dps · 6.6s / 1,021s · 7.9 / 0.5 hits ⚠1-shot |
| Crossbow (Bonk) | 112,494 dps · 6.7s / 1,106s · 24.7 / 2.8 hits | 115,003 dps · 6.1s / 1,105s · 18 / 2.5 hits | 117,417 dps · 6.2s / 1,104s · 18 / 3 hits | 120,399 dps · 6.9s / 1,103s · 14.7 / 2.3 hits | 123,836 dps · 7s / 1,102s · 11 / 1.2 hits | 126,858 dps · 8.8s / 1,101s · 11.5 / 1.3 hits | 129,597 dps · 7.7s / 1,100s · 13.2 / 1.5 hits | 132,386 dps · 10.1s / 1,561s · 9.1 / 0.6 hits ⚠1-shot |
| Brain caster: staff spells | 152,642 dps · 5s / 815s · 21.3 / 2.4 hits | 156,323 dps · 4.5s / 813s · 15.5 / 2.1 hits | 159,798 dps · 4.6s / 811s · 15.5 / 2.6 hits | 164,299 dps · 5s / 808s · 12.7 / 2 hits | 169,547 dps · 5.1s / 805s · 9.5 / 1 hits | 174,159 dps · 6.4s / 802s · 9.9 / 1.1 hits | 178,319 dps · 5.6s / 799s · 11.4 / 1.3 hits | 182,524 dps · 7.4s / 1,132s · 7.9 / 0.5 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 332,034 dps · 2.3s / 375s · 21.3 / 2.4 hits | 340,157 dps · 2.1s / 373s · 15.5 / 2.1 hits | 347,814 dps · 2.1s / 373s · 15.5 / 2.6 hits | 357,791 dps · 2.3s / 371s · 12.7 / 2 hits | 369,439 dps · 2.3s / 369s · 9.5 / 1 hits | 379,666 dps · 2.9s / 368s · 9.9 / 1.1 hits | 388,871 dps · 2.6s / 366s · 11.4 / 1.3 hits | 398,174 dps · 3.4s / 519s · 7.9 / 0.5 hits ⚠1-shot |
| Prayer caster: talisman spells | 58,265 dps · 13s / 2,135s · 21.3 / 2.4 hits | 59,586 dps · 11.7s / 2,132s · 15.6 / 2.1 hits | 60,858 dps · 12s / 2,130s · 15.5 / 2.6 hits | 62,380 dps · 13.3s / 2,129s · 12.7 / 2 hits | 64,160 dps · 13.5s / 2,126s · 9.5 / 1 hits | 65,702 dps · 16.9s / 2,125s · 10 / 1.1 hits | 67,356 dps · 14.9s / 2,116s · 11.4 / 1.3 hits | 68,804 dps · 19.5s / 3,004s · 7.9 / 0.5 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 151,190 + weapon 1,452 · Z2 Meteor, Void Rift, Frost Lance; spells 154,837 + weapon 1,486 · Z3 Meteor, Void Rift, Frost Lance; spells 158,282 + weapon 1,517 · Z4 Meteor, Void Rift, Frost Lance; spells 162,752 + weapon 1,547 · Z5 Meteor, Void Rift, Frost Lance; spells 167,963 + weapon 1,584 · Z6 Meteor, Void Rift, Frost Lance; spells 172,543 + weapon 1,615 · Z7 Meteor, Void Rift, Frost Lance; spells 176,672 + weapon 1,646 · Z8 Meteor, Void Rift, Frost Lance; spells 180,846 + weapon 1,678
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 330,529 + weapon 1,505 · Z2 Meteor, Void Rift, Frost Lance; spells 338,617 + weapon 1,540 · Z3 Meteor, Void Rift, Frost Lance; spells 346,242 + weapon 1,572 · Z4 Meteor, Void Rift, Frost Lance; spells 356,188 + weapon 1,603 · Z5 Meteor, Void Rift, Frost Lance; spells 367,797 + weapon 1,642 · Z6 Meteor, Void Rift, Frost Lance; spells 377,992 + weapon 1,674 · Z7 Meteor, Void Rift, Frost Lance; spells 387,165 + weapon 1,706 · Z8 Meteor, Void Rift, Frost Lance; spells 396,436 + weapon 1,739
- Prayer caster: talisman spells: Z1 Bless Weapon, Sunray, Purify; spells 10,505 + weapon 47,761 · Z2 Bless Weapon, Sunray, Purify; spells 10,697 + weapon 48,889 · Z3 Bless Weapon, Sunray, Purify; spells 10,880 + weapon 49,978 · Z4 Bless Weapon, Sunray, Purify; spells 11,107 + weapon 51,273 · Z5 Bless Weapon, Sunray, Purify; spells 11,356 + weapon 52,805 · Z6 Bless Weapon, Sunray, Purify; spells 11,583 + weapon 54,119 · Z7 Bless Weapon, Sunray, Purify; spells 11,789 + weapon 55,567 · Z8 Bless Weapon, Sunray, Purify; spells 11,996 + weapon 56,808
- Boss time ÷ the melee builds' median, Z1–Z8 (D476: from NG+1 a Brain caster with a B staff aims at ×1.3): Brain B staff (Arcane Staff) 1.30 1.30 1.30 1.30 1.30 1.30 1.30 1.30 · Brain staff spells 1.99 1.99 1.99 1.99 1.99 1.99 1.99 1.99 · Brain S staff (Archmagister's Rod) 0.91 0.91 0.91 0.91 0.91 0.91 0.91 0.91 · Prayer talisman spells 5.20 5.21 5.22 5.23 5.25 5.27 5.27 5.28.
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Ember + Brutal + Rime; Brain caster: S staff (Archmagister's Rod) (casting tool) Ember + Brutal + Rime; Prayer caster: talisman spells (casting tool) Ember + Brutal + Rime.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 570 | 372 | 2,135 | 5.7 |
| 2 | 570 | 371 | 2,132 | 5.7 |
| 3 | 570 | 371 | 2,130 | 5.7 |
| 4 | 570 | 370 | 2,129 | 5.8 |
| 5 | 570 | 369 | 2,126 | 5.8 |
| 6 | 570 | 368 | 2,125 | 5.8 |
| 7 | 570 | 366 | 2,116 | 5.8 |
| 8 | 810 | 519 | 3,004 | 5.8 |

## 3. Gems, compared

Each gem at the level a zone 5 drop has (first playthrough) and a +0% roll, on the quality build (longsword) at zone 5. Weapon gems are compared by how much they raise sustained light-attack DPS; armour gems by how much they raise effective HP against zone 5's room hits. Families that do neither are listed with their raw value.

Gem level 7 (zone 5 drop), +0% roll. Base: 252 DPS, 11.8 average hits to die.

| Gem | Kind | Baseline text | Effect on the build | Notes |
| --- | --- | --- | --- | --- |
| Quicksilver | weapon | +12% attack and cast speed | +3% sustained, +7% burst DPS |  |
| Tempo | weapon | −12% skill cooldowns | — |  |
| Fleetfoot | weapon | −0.6 s dodge recharge | — |  |
| Brutal | weapon | +11% damage | +6% sustained, +6% burst DPS |  |
| Ember | weapon | +13.2% of the hit as Fire, Burn buildup | +8% sustained, +8% burst DPS |  |
| Rime | weapon | +13.2% of the hit as Magic (frost), Chill buildup | +8% sustained, +8% burst DPS |  |
| Storm | weapon | +13.2% of the hit as Magic (lightning), Shock buildup | +8% sustained, +8% burst DPS |  |
| Dawn | weapon | +13.2% of the hit as Holy | +8% sustained, +8% burst DPS |  |
| Dusk | weapon | +13.2% of the hit as Void | +8% sustained, +8% burst DPS |  |
| Leech | weapon | 0.4% of max HP healed a hit (lifesteal) | — | heals 4.7% max HP per 10 s of attacking |
| Vigor | weapon | −11.1% stamina costs | +4% sustained, +0% burst DPS |  |
| Lingering | weapon | +15% spell duration (in a staff or talisman, its school's spells) | — |  |
| Expanse | weapon | +10% spell area size (in a staff or talisman, its school's spells) | — |  |
| Bulwark | armour | +16 defense to all types | +5% effective HP |  |
| Hearth | armour | +8% max HP | +5% effective HP |  |
| Zephyr | armour | +11.2% stamina regeneration | — |  |
| Gilt | armour | +11% Glowen found | — |  |

## 4. Weapons, weapon skills and spells

Every weapon at item level 5, rare, +0, held by a knight whose points (10 in each damage stat, plus 45 shared by the weapon's grades in proportion to their weight) suit that weapon. Best grip (one- or two-handed). Skills: listed damage multipliers × the weapon's power, per second of cooldown (single target; utility skills show 0).

| Weapon | Grades | Grip | Burst DPS | Sustained DPS | Per swing | Stamina/swing | Skills (dmg per s of cooldown) | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Greathammer | S/- | 2H | 663 | 215 | 740 | 48.3 | Earthshaker 158, Meteor Lunge 129, Unstoppable 0 |  |
| Greataxe | A/- | 2H | 594 | 183 | 539 | 41.4 | Cleave Spin 96, Execute 54, Bloodlust 0 |  |
| Colossal Sword | S/E | 2H | 728 | 239 | 748 | 43.1 | Guillotine 135, Stomp 50, Charged Swing 155 | ⚠ skills 2.05× median |
| Crossbow | B/- | 2H | 334 | 109 | 329 | 41.4 | Piercing Bolt 59, Explosive Bolt 35, Rapid Fire 65 | ⚠ 0.53× median DPS |
| Club | A/- | 2H | 1,059 | 372 | 861 | 31.1 | Bonk 200, Wild Swing 95, Tantrum 0 | ⚠ 1.8× median DPS |
| Twin Daggers | -/S | 2H | 1,000 | 332 | 264 | 13.8 | Shadow Step 140, Fan of Knives 37, Flurry 157 | ⚠ 1.61× median DPS; ⚠ skills 2.01× median |
| Rapier | -/S | 1H | 803 | 242 | 284 | 17.3 | Lunge 89, Riposte Stance 0, Thousand Cuts 96 |  |
| Katana | D/A | 2H | 905 | 302 | 415 | 19 | Iai Slash 107, Crescent 64, Blood Moon 0 | ⚠ 1.46× median DPS |
| Bow | -/B | 2H | 370 | 136 | 355 | 34.5 | Volley 98, Piercing Shot 49, Rain 19 | ⚠ 0.66× median DPS |
| Whip | -/E | 1H | 367 | 146 | 239 | 20.7 | Lash 68, Crack 36, Serpent Coil 70 |  |
| Greatsword | B/B | 2H | 756 | 276 | 429 | 20.7 | Shield Breaker 89, Spin Slash 50, Battle Cry 0 |  |
| Spear | B/A | 2H | 650 | 222 | 392 | 24.2 | Impale 109, Sweep 52, Phalanx 0 |  |
| Battleaxe | A/D | 2H | 609 | 207 | 470 | 31.1 | Cleave 90, Hook 40, Frenzy 0 |  |
| Mace | A/D | 2H | 621 | 214 | 491 | 31.1 | Holy Smite 93, Consecrate 50, Judgment 34 |  |
| Halberd | A/C | 2H | 518 | 179 | 389 | 29.3 | Moulinet 115, Hook Pull 40, Vault 50 |  |
| Twin Axes | A/B | 2H | 805 | 324 | 535 | 20.7 | Whirlwind 157, Throw 71, Rampage 0 | ⚠ 1.57× median DPS |
| Hollow Maul | B/-/Br B | 2H | 481 | 164 | 506 | 41.4 | Singularity 73, Event Horizon 111, Null Shell 0 |  |
| Spellblade | -/B/Br B | 1H | 424 | 175 | 273 | 19 | Arc Wave 49, Blink Strike 43, Runic Edge 0 |  |
| Censer Flail | B/-/Pr B | 2H | 586 | 200 | 454 | 31.1 | Incense 79, Brimstone 68, Sanctified Flame 0 |  |
| Dawn Glaive | -/B/Pr B | 1H | 439 | 152 | 314 | 27.6 | Sunrise 65, Halo Throw 39, Judgement Ray 43 |  |
| Chakrams | C/B | 2H | 451 | 147 | 254 | 24.2 | Orbit 75, Ring Storm 14, Grand Ring 26 |  |
| Cestus | -/A | 2H | 927 | 277 | 325 | 17.3 | Jab Rush 117, Uppercut 67, Iron Skin 0 |  |
| Rune Kris | -/B/Br B | 1H | 515 | 154 | 161 | 15.5 | Hex Cut 48, Rune Shards 17, Mirror Step 20 |  |
| Hex Hammer | B/-/Br B | 2H | 587 | 214 | 415 | 25.9 | Null Slam 79, Gravity Hook 41, Curse of Weight 0 |  |
| Harvest Sickle | -/B/Pr B | 1H | 471 | 178 | 282 | 20.7 | Reap 57, Harvest Hook 31, Bountiful Harvest 0 |  |

Spells at Spell Skill 100 (single target; fans count one projectile, ticking areas their whole duration):

| Spell | School | Damage | Cast s | Cooldown s | Stamina | Dmg / busy s | Dmg / stamina | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Arcane Bolt | brain | 19 | 0.3 | 1.2 | 8 | 16 | 2.4 |  |
| Scatter Shards | brain | 14 | 0.4 | 4 | 14 | 3.5 | 1 |  |
| Frost Lance | brain | 40 | 0.5 | 5 | 16 | 8 | 2.5 |  |
| Fireball | brain | 30 | 0.6 | 6 | 18 | 5 | 1.7 |  |
| Chain Lightning | brain | 36 | 0.5 | 7 | 18 | 5.1 | 2 |  |
| Void Rift | brain | 96 | 0.7 | 9 | 22 | 10.7 | 4.4 |  |
| Arcane Beam | brain | 100 | 2.1 | 11 | 30 | 9.1 | 3.3 |  |
| Meteor | brain | 160 | 0.8 | 16 | 34 | 10 | 4.7 |  |
| Comet Barrage | brain | 63 | 1 | 22 | 40 | 2.9 | 1.6 | ⚠ 0.36× school median DPS |
| Purify | prayer | 30 | 0.5 | 10 | 12 | 3 | 2.5 |  |
| Sunray | prayer | 36 | 0.5 | 6 | 14 | 6 | 2.6 |  |

## 5. Economy

Shards from clearing every room of a zone once (solo, averaged over seeds; tuning.ts), against what its levels cost (GAME_DESIGN §2.3 target: 80–120%).

| Zone | Levels | Shards (rooms) | Shards needed | Yield | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 → 10 | 1,871 | 1,963 | 95% |  |
| 2 | 10 → 20 | 4,061 | 3,912 | 104% |  |
| 3 | 20 → 32 | 6,686 | 6,836 | 98% |  |
| 4 | 32 → 42 | 8,630 | 8,484 | 102% |  |
| 5 | 42 → 52 | 12,072 | 11,653 | 104% |  |
| 6 | 52 → 62 | 15,842 | 15,742 | 101% |  |
| 7 | 62 → 72 | 22,362 | 21,264 | 105% |  |
| 8 | 72 → 80 | 23,753 | 22,444 | 106% |  |

New Game+: levels one clear of each zone (rooms and boss) buys, from level 80:

| Cycle | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NG+1 | 40,954 → L84 | 34,882 → L90 | 37,760 → L96 | 66,106 → L105 | 73,217 → L117 | 40,022 → L127 | 47,582 → L134 | 42,447 → L142 |
| NG+2 | 45,227 → L149 | 39,408 → L155 | 42,090 → L162 | 72,355 → L171 | 80,658 → L184 | 45,177 → L194 | 53,067 → L202 | 45,671 → L210 |
| NG+3 | 49,237 → L217 | 42,440 → L225 | 45,635 → L232 | 80,185 → L242 | 89,388 → L255 | 50,622 → L266 | 57,748 → L275 | 49,919 → L283 |
| NG+4 | 54,137 → L291 | 47,787 → L299 | 51,053 → L306 | 87,446 → L317 | 98,092 → L332 | 54,327 → L343 | 62,783 → L352 | 56,229 → L360 |
| NG+5 | 60,409 → L369 | 53,211 → L377 | 55,162 → L385 | 95,999 → L396 | 106,787 → L411 | 58,810 → L424 | 71,458 → L433 | 60,768 → L443 |
| NG+6 | 66,172 → L452 | 56,247 → L461 | 61,743 → L470 | 108,144 → L482 | 117,715 → L499 | 66,585 → L512 | 76,188 → L522 | 68,155 → L532 |
| NG+7 | 74,076 → L541 | 62,486 → L551 | 66,585 → L560 | 116,513 → L572 | 127,838 → L589 | 71,919 → L603 | 84,120 → L614 | 75,031 → L624 |
| NG+10 | 94,486 → L839 | 80,546 → L850 | 89,679 → L861 | 155,710 → L876 | 173,308 → L896 | 94,603 → L912 | 113,628 → L924 | 98,547 → L937 |

Reinforcement: each +1 is +20% (×4 at +15), against rarity steps of ×1.06–×1.28. Glowen per step:

| + | +1 | +2 | +3 | +4 | +5 | +6 | +7 | +8 | +9 | +10 | +11 | +12 | +13 | +14 | +15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Glowen | 320 | 464 | 673 | 976 | 1,415 | 2,051 | 2,974 | 4,312 | 6,253 | 9,067 | 13,147 | 19,063 | 27,642 | 40,081 | 58,117 |
| Power | ×1.15 | ×1.3 | ×1.45 | ×1.6 | ×1.75 | ×1.9 | ×2.05 | ×2.2 | ×2.35 | ×2.5 | ×2.65 | ×2.8 | ×2.95 | ×3.1 | ×3.25 |

Glowen across New Game+ (D471): every Glowen drop (kill puffs, wisps, chests, bosses, reliquaries) is its first-playthrough amount for the zone × this, the same step from the first playthrough's zone that Shards from enemies take (`enemyShardMult`). In brackets, a zone boss's Glowen.

| Cycle | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NG+1 | ×9.14 (1,370) | ×4.53 (1,358) | ×3.09 (1,389) | ×2.38 (1,431) | ×1.97 (1,476) | ×1.69 (1,523) | ×1.5 (1,571) | ×1.35 (1,620) |
| NG+2 | ×10.05 (1,507) | ×4.98 (1,494) | ×3.4 (1,528) | ×2.62 (1,574) | ×2.16 (1,623) | ×1.86 (1,675) | ×1.65 (1,728) | ×1.49 (1,782) |
| NG+3 | ×11.05 (1,658) | ×5.48 (1,644) | ×3.74 (1,681) | ×2.89 (1,731) | ×2.38 (1,786) | ×2.05 (1,843) | ×1.81 (1,901) | ×1.63 (1,960) |
| NG+4 | ×12.16 (1,824) | ×6.03 (1,808) | ×4.11 (1,849) | ×3.17 (1,904) | ×2.62 (1,964) | ×2.25 (2,027) | ×1.99 (2,091) | ×1.8 (2,156) |
| NG+5 | ×13.37 (2,006) | ×6.63 (1,989) | ×4.52 (2,034) | ×3.49 (2,095) | ×2.88 (2,161) | ×2.48 (2,230) | ×2.19 (2,300) | ×1.98 (2,372) |
| NG+6 | ×14.71 (2,207) | ×7.29 (2,187) | ×4.97 (2,238) | ×3.84 (2,304) | ×3.17 (2,377) | ×2.73 (2,453) | ×2.41 (2,530) | ×2.17 (2,609) |
| NG+7 | ×16.18 (2,427) | ×8.02 (2,406) | ×5.47 (2,462) | ×4.22 (2,535) | ×3.49 (2,615) | ×3 (2,698) | ×2.65 (2,783) | ×2.39 (2,870) |
| NG+10 | ×21.54 (3,231) | ×10.68 (3,203) | ×7.28 (3,276) | ×5.62 (3,374) | ×4.64 (3,480) | ×3.99 (3,591) | ×3.53 (3,705) | ×3.18 (3,820) |

## 6. Growth: player against the world

How the quality build's damage and toughness grow against the zone's enemies (zone 1 of the first playthrough = 1.00). A healthy curve keeps both ratios near 1.

| Cycle | Zone | Level | DPS | Foe HP | TTK s | Max HP | Hit taken | Hits to die | Kill time × | Survival × | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| First playthrough | 1 | L6 | 45 | 90 | 2 | 293 | 22 | 13.1 | 1 | 1 |  |
| First playthrough | 2 | L15 | 72 | 122 | 1.7 | 345 | 22 | 15.5 | 0.86 | 1.18 |  |
| First playthrough | 3 | L26 | 110 | 166 | 1.5 | 398 | 33 | 12.2 | 0.77 | 0.93 |  |
| First playthrough | 4 | L37 | 171 | 217 | 1.3 | 450 | 36 | 12.6 | 0.64 | 0.96 |  |
| First playthrough | 5 | L47 | 252 | 253 | 1 | 503 | 43 | 11.8 | 0.51 | 0.9 |  |
| First playthrough | 6 | L57 | 377 | 354 | 0.9 | 555 | 49 | 11.2 | 0.48 | 0.86 |  |
| First playthrough | 7 | L67 | 460 | 351 | 0.8 | 608 | 48 | 12.6 | 0.39 | 0.96 |  |
| First playthrough | 8 | L76 | 550 | 521 | 0.9 | 652 | 52 | 12.4 | 0.48 | 0.95 |  |
| NG+1 | 1 | L84 | 882 | 1,032 | 1.2 | 679 | 45 | 15.1 | 0.59 | 1.15 |  |
| NG+1 | 2 | L90 | 1,365 | 1,597 | 1.2 | 706 | 62 | 11.3 | 0.59 | 0.86 |  |
| NG+1 | 3 | L96 | 1,734 | 2,536 | 1.5 | 732 | 60 | 12.1 | 0.74 | 0.92 |  |
| NG+1 | 4 | L105 | 2,053 | 3,278 | 1.6 | 772 | 60 | 12.9 | 0.81 | 0.98 |  |
| NG+1 | 5 | L117 | 2,493 | 3,650 | 1.5 | 812 | 69 | 11.8 | 0.74 | 0.9 |  |
| NG+1 | 6 | L127 | 3,142 | 5,385 | 1.7 | 851 | 73 | 11.6 | 0.87 | 0.88 |  |
| NG+1 | 7 | L134 | 3,612 | 4,995 | 1.4 | 877 | 61 | 14.4 | 0.7 | 1.1 |  |
| NG+1 | 8 | L142 | 4,129 | 7,324 | 1.8 | 916 | 86 | 10.7 | 0.9 | 0.82 |  |
| NG+2 | 1 | L149 | 5,066 | 10,363 | 2 | 942 | 56 | 16.8 | 1.04 | 1.28 |  |
| NG+2 | 2 | L155 | 8,317 | 16,356 | 2 | 969 | 79 | 12.3 | 1 | 0.94 |  |
| NG+2 | 3 | L162 | 10,151 | 19,499 | 1.9 | 995 | 81 | 12.2 | 0.97 | 0.93 |  |
| NG+2 | 4 | L171 | 11,531 | 23,655 | 2.1 | 1,034 | 85 | 12.2 | 1.04 | 0.93 |  |
| NG+2 | 5 | L184 | 13,302 | 28,026 | 2.1 | 1,073 | 104 | 10.4 | 1.07 | 0.79 |  |
| NG+2 | 6 | L194 | 14,937 | 39,757 | 2.7 | 1,112 | 115 | 9.7 | 1.35 | 0.74 |  |
| NG+2 | 7 | L202 | 16,498 | 39,122 | 2.4 | 1,152 | 98 | 11.8 | 1.2 | 0.9 |  |
| NG+2 | 8 | L210 | 18,389 | 57,080 | 3.1 | 1,178 | 146 | 8.1 | 1.57 | 0.62 |  |
| NG+3 | 1 | L217 | 22,225 | 58,991 | 2.7 | 1,204 | 61 | 19.6 | 1.34 | 1.5 |  |
| NG+3 | 2 | L225 | 25,139 | 53,787 | 2.1 | 1,243 | 90 | 13.8 | 1.08 | 1.06 |  |
| NG+3 | 3 | L232 | 28,306 | 57,814 | 2 | 1,269 | 97 | 13.1 | 1.03 | 1 |  |
| NG+3 | 4 | L242 | 30,358 | 65,194 | 2.1 | 1,309 | 102 | 12.9 | 1.09 | 0.98 |  |
| NG+3 | 5 | L255 | 32,853 | 71,709 | 2.2 | 1,361 | 128 | 10.6 | 1.11 | 0.81 |  |
| NG+3 | 6 | L266 | 35,178 | 92,807 | 2.6 | 1,400 | 146 | 9.6 | 1.34 | 0.73 |  |
| NG+3 | 7 | L275 | 37,388 | 85,904 | 2.3 | 1,439 | 130 | 11.1 | 1.16 | 0.85 |  |
| NG+3 | 8 | L283 | 39,574 | 116,282 | 2.9 | 1,466 | 199 | 7.4 | 1.49 | 0.56 |  |
| NG+4 | 1 | L291 | 43,848 | 113,410 | 2.6 | 1,505 | 70 | 21.6 | 1.31 | 1.65 |  |
| NG+4 | 2 | L299 | 48,755 | 103,948 | 2.1 | 1,531 | 104 | 14.8 | 1.08 | 1.13 |  |
| NG+4 | 3 | L306 | 53,798 | 108,598 | 2 | 1,555 | 113 | 13.7 | 1.02 | 1.05 |  |
| NG+4 | 4 | L317 | 57,195 | 125,798 | 2.2 | 1,588 | 120 | 13.2 | 1.11 | 1.01 |  |
| NG+4 | 5 | L332 | 61,142 | 134,096 | 2.2 | 1,642 | 153 | 10.8 | 1.11 | 0.82 |  |
| NG+4 | 6 | L343 | 64,788 | 177,739 | 2.7 | 1,675 | 173 | 9.7 | 1.39 | 0.74 |  |
| NG+4 | 7 | L352 | 67,897 | 159,319 | 2.3 | 1,707 | 152 | 11.3 | 1.19 | 0.86 |  |
| NG+4 | 8 | L360 | 71,098 | 220,068 | 3.1 | 1,729 | 230 | 7.5 | 1.57 | 0.57 |  |
| NG+5 | 1 | L369 | 74,305 | 164,057 | 2.2 | 1,762 | 69 | 25.6 | 1.12 | 1.96 |  |
| NG+5 | 2 | L377 | 77,458 | 155,028 | 2 | 1,784 | 105 | 16.9 | 1.01 | 1.29 |  |
| NG+5 | 3 | L385 | 80,496 | 163,467 | 2 | 1,816 | 118 | 15.4 | 1.03 | 1.18 |  |
| NG+5 | 4 | L396 | 84,251 | 187,063 | 2.2 | 1,849 | 122 | 15.1 | 1.12 | 1.15 |  |
| NG+5 | 5 | L411 | 88,662 | 198,069 | 2.2 | 1,903 | 153 | 12.5 | 1.13 | 0.95 |  |
| NG+5 | 6 | L424 | 93,560 | 254,538 | 2.7 | 1,936 | 170 | 11.4 | 1.38 | 0.87 |  |
| NG+5 | 7 | L433 | 97,144 | 233,511 | 2.4 | 1,969 | 146 | 13.4 | 1.22 | 1.03 |  |
| NG+5 | 8 | L443 | 101,105 | 319,151 | 3.2 | 2,001 | 224 | 8.9 | 1.6 | 0.68 |  |
| NG+6 | 1 | L452 | 104,843 | 226,575 | 2.2 | 2,034 | 66 | 30.8 | 1.09 | 2.35 |  |
| NG+6 | 2 | L461 | 108,653 | 221,529 | 2 | 2,067 | 101 | 20.4 | 1.03 | 1.55 |  |
| NG+6 | 3 | L470 | 112,959 | 227,151 | 2 | 2,089 | 114 | 18.3 | 1.02 | 1.4 |  |
| NG+6 | 4 | L482 | 117,498 | 266,676 | 2.3 | 2,132 | 118 | 18 | 1.15 | 1.37 |  |
| NG+6 | 5 | L499 | 123,506 | 275,855 | 2.2 | 2,185 | 149 | 14.7 | 1.13 | 1.12 |  |
| NG+6 | 6 | L512 | 128,627 | 360,013 | 2.8 | 2,228 | 166 | 13.5 | 1.42 | 1.03 |  |
| NG+6 | 7 | L522 | 133,253 | 325,094 | 2.4 | 2,259 | 143 | 15.8 | 1.24 | 1.2 |  |
| NG+6 | 8 | L532 | 138,335 | 450,244 | 3.3 | 2,291 | 220 | 10.4 | 1.65 | 0.79 |  |
| NG+7 | 1 | L541 | 142,781 | 313,386 | 2.2 | 2,322 | 62 | 37.3 | 1.11 | 2.85 |  |
| NG+7 | 2 | L551 | 147,686 | 298,474 | 2 | 2,353 | 96 | 24.6 | 1.02 | 1.87 |  |
| NG+7 | 3 | L560 | 152,787 | 314,340 | 2.1 | 2,373 | 108 | 22 | 1.04 | 1.68 |  |
| NG+7 | 4 | L572 | 158,150 | 357,328 | 2.3 | 2,414 | 112 | 21.5 | 1.14 | 1.64 |  |
| NG+7 | 5 | L589 | 165,206 | 377,855 | 2.3 | 2,464 | 142 | 17.4 | 1.16 | 1.33 |  |
| NG+7 | 6 | L603 | 171,579 | 488,364 | 2.8 | 2,504 | 158 | 15.8 | 1.44 | 1.21 |  |
| NG+7 | 7 | L614 | 177,356 | 442,182 | 2.5 | 2,533 | 137 | 18.5 | 1.26 | 1.41 |  |
| NG+7 | 8 | L624 | 182,803 | 595,779 | 3.3 | 2,563 | 211 | 12.1 | 1.65 | 0.93 |  |
| NG+10 | 1 | L839 | 303,025 | 758,390 | 2.5 | 3,151 | 154 | 20.5 | 1.27 | 1.56 |  |
| NG+10 | 2 | L850 | 310,503 | 699,517 | 2.3 | 3,176 | 238 | 13.4 | 1.14 | 1.02 |  |
| NG+10 | 3 | L861 | 317,464 | 731,587 | 2.3 | 3,209 | 269 | 11.9 | 1.17 | 0.91 |  |
| NG+10 | 4 | L876 | 326,513 | 828,314 | 2.5 | 3,242 | 282 | 11.5 | 1.28 | 0.88 |  |
| NG+10 | 5 | L896 | 337,097 | 867,900 | 2.6 | 3,291 | 357 | 9.2 | 1.3 | 0.7 |  |
| NG+10 | 6 | L912 | 346,361 | 1,112,797 | 3.2 | 3,331 | 400 | 8.3 | 1.63 | 0.63 |  |
| NG+10 | 7 | L924 | 354,784 | 1,001,278 | 2.8 | 3,354 | 347 | 9.7 | 1.43 | 0.74 |  |
| NG+10 | 8 | L937 | 363,207 | 1,343,451 | 3.7 | 3,386 | 540 | 6.3 | 1.87 | 0.48 | ⚠ survives 2.1× fewer hits |

