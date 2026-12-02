# Balance report (generated)

Written by `npm run balance:report` (tests/sim/report.sim.ts) from the live data and formulas: do not edit by hand. The curated write-up of the bot campaigns is docs/BALANCE_REPORT.md. Solo throughout; resistances and weaknesses are not in the kill times; gear has no affixes or set perks, and no gems in the first playthrough; from NG+1 the builds carry the gems of the decent build the New Game+ HP is sized for (D475).

## Findings, worst first

1. **Build spread** (severity 7): NG+2 zone 3: the slowest build (Prayer caster: talisman spells) takes 886 s on the boss, 8.3× the fastest (Bonk: greathammer (2H), 107 s). *Suggested:* Bring the slow build's damage source up (or the fast one down).
2. **Build spread** (severity 7): NG+2 zone 4: the slowest build (Prayer caster: talisman spells) takes 930 s on the boss, 8.7× the fastest (Bonk: greathammer (2H), 107 s). *Suggested:* Bring the slow build's damage source up (or the fast one down).
3. **Build spread** (severity 7): NG+2 zone 5: the slowest build (Prayer caster: talisman spells) takes 968 s on the boss, 9.2× the fastest (Bonk: greathammer (2H), 105 s). *Suggested:* Bring the slow build's damage source up (or the fast one down).
4. **One-shots** (severity 6): NG+1 zone 8: The Landlord's biggest hit (Supernova, pierce, 2,878 void) kills the Slicey: twin daggers build (732 HP) in one hit (0.93). *Suggested:* Cap a boss hit at ~70% of an expected-level player's HP, or lower that attack's multiplier.
5. **One-shots** (severity 6): NG+1 zone 8: The Landlord's biggest hit (Supernova, pierce, 2,878 void) kills the Bow (Slicey) build (722 HP) in one hit (0.91). *Suggested:* Cap a boss hit at ~70% of an expected-level player's HP, or lower that attack's multiplier.
6. **One-shots** (severity 6): NG+1 zone 8: The Landlord's biggest hit (Supernova, pierce, 2,878 void) kills the Brain caster: staff spells build (722 HP) in one hit (0.91). *Suggested:* Cap a boss hit at ~70% of an expected-level player's HP, or lower that attack's multiplier.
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
19. **Enemy curve** (severity 3.1): NG+10: zone 7 room enemies have 627,854 HP on average, below zone 6's 697,296. *Suggested:* Check the zone roster mix and the HP curve.
20. **Enemy curve** (severity 3.1): NG+4: zone 7 room enemies have 101,603 HP on average, below zone 6's 112,832. *Suggested:* Check the zone roster mix and the HP curve.
21. **Enemy curve** (severity 3.1): NG+6: zone 7 room enemies have 205,663 HP on average, below zone 6's 227,918. *Suggested:* Check the zone roster mix and the HP curve.
22. **Gear power** (severity 3): Reinforcement reaches ×3.25 at +15, while the whole rarity ladder is ×1.28: a +15 common out-hits a +0 legendary 2.5×, so drops matter little once reinforcement starts. *Suggested:* Either flatten reinforcement (e.g. +10% a step) or widen rarity power, so finding better gear stays exciting in NG+.
23. **Boss curve** (severity 2.9): NG+1: The Bloatking (zone 3) averages 631 a hit, below zone 2's boss (702). *Suggested:* Raise its phase damage multipliers.

(114 more findings of the same kinds are in the tables below.)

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
| 1 | 945 | 189–1,894 | 129 | 40–240 |  |
| 2 | 1,348 | 307–3,071 | 219 | 41–534 |  |
| 3 | 2,110 | 481–4,807 | 223 | 42–698 |  |
| 4 | 2,705 | 571–7,136 | 244 | 46–696 |  |
| 5 | 2,986 | 632–6,841 | 254 | 63–538 |  |
| 6 | 4,207 | 727–10,173 | 269 | 45–672 |  |
| 7 | 3,819 | 762–9,527 | 277 | 77–817 | ⚠ HP below zone 6 |
| 8 | 5,455 | 846–12,686 | 299 | 58–1,154 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 182 (737) | 388 (1,194) | 301 (1,869) | 379 (2,220) | 347 (2,456) | 366 (2,826) | 401 (2,964) | 289 (3,289) |
| brute | 193 (1,894) | 410 (3,071) | 500 (4,807) | 561 (5,708) | 404 (6,315) | 585 (10,173) | 673 (7,622) | 715 (12,686) |
| caster | 138 (579) | 181 (938) | 177 (1,469) | 245 (1,744) | 186 (1,930) | 216 (2,220) | 236 (2,329) | 181 (2,584) |
| fodder | 108 (631) | 175 (1,126) | 137 (1,442) | 178 (1,903) | 198 (2,316) | 193 (2,907) | 213 (3,049) | 223 (3,665) |
| hazard | 105 (842) | 164 (1,365) | 244 (2,777) | 155 (2,537) | 225 (3,368) | 261 (3,230) | 215 (3,387) | 330 (7,518) |
| ranged | 90 (526) | 144 (853) | 209 (1,335) | 184 (1,586) | 186 (1,754) | 168 (2,019) | 215 (3,176) | 186 (2,349) |
| support | 83 (579) | 158 (938) | — | 181 (1,744) | 355 (1,930) | 180 (2,220) | 177 (2,329) | 238 (2,584) |
| swarm | 40 (189) | 62 (307) | 49 (481) | 66 (571) | 70 (632) | 52 (727) | 89 (762) | 82 (846) |
| tank | 163 (1,579) | 334 (2,559) | 295 (4,006) | 318 (7,136) | 373 (6,841) | 334 (7,872) | 335 (9,527) | 375 (9,515) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 26,074 / 39,110 / 39,110 | 104,295 | 519 / 570 / 654 | 1,019 |  |
| 2 | Mother Spore | 3 | 36,583 / 54,875 / 54,875 | 146,333 | 474 / 689 / 839 | 1,336 |  |
| 3 | The Bloatking | 3 | 52,186 / 78,279 / 78,279 | 208,743 | 471 / 607 / 740 | 963 | ⚠ hits softer than zone 2's boss |
| 4 | Vexthorn, the Hollow Stag | 3 | 60,525 / 90,787 / 90,787 | 242,098 | 563 / 788 / 938 | 1,308 |  |
| 5 | Foreman Ignatius | 3 | 93,787 / 78,157 / 78,157 | 250,101 | 626 / 907 / 1,057 | 1,844 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 37,247 / 130,363 / 130,363 | 297,973 | 604 / 917 / 1,003 | 1,697 |  |
| 7 | Archmagister Tock | 3 | 100,446 / 117,187 / 117,187 | 334,821 | 909 / 1,343 / 1,575 | 1,961 |  |
| 8 | The Landlord | 4 | 144,834 / 140,574 / 140,573 / 168,689 | 594,671 | 1,015 / 1,291 / 1,904 / 1,613 | 2,878 |  |

### NG+2

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 7,539 | 1,511–15,111 | 312 | 96–578 |  |
| 2 | 10,869 | 2,477–24,765 | 531 | 99–1,293 |  |
| 3 | 13,000 | 2,962–29,619 | 555 | 104–1,738 |  |
| 4 | 15,777 | 3,329–41,615 | 627 | 119–1,785 |  |
| 5 | 18,628 | 3,940–42,686 | 672 | 166–1,422 |  |
| 6 | 26,417 | 4,563–63,888 | 723 | 120–1,807 |  |
| 7 | 25,968 | 5,182–64,776 | 768 | 215–2,266 |  |
| 8 | 37,791 | 5,859–87,885 | 837 | 161–3,228 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 439 (5,876) | 940 (9,631) | 750 (11,519) | 972 (12,947) | 917 (15,323) | 984 (17,747) | 1,113 (20,153) | 807 (22,785) |
| brute | 466 (15,111) | 994 (24,765) | 1,246 (29,619) | 1,438 (33,292) | 1,069 (39,402) | 1,573 (63,888) | 1,869 (51,821) | 1,999 (87,885) |
| caster | 331 (4,617) | 438 (7,567) | 442 (9,050) | 627 (10,173) | 493 (12,040) | 580 (13,944) | 656 (15,834) | 507 (17,902) |
| fodder | 260 (5,037) | 425 (9,081) | 342 (8,886) | 457 (11,097) | 524 (14,447) | 519 (18,254) | 590 (20,728) | 623 (25,389) |
| hazard | 253 (6,716) | 398 (11,007) | 608 (17,113) | 397 (14,796) | 595 (21,014) | 703 (20,282) | 596 (23,032) | 922 (52,080) |
| ranged | 217 (4,197) | 348 (6,879) | 521 (8,228) | 471 (9,248) | 491 (10,945) | 452 (12,676) | 596 (21,592) | 519 (16,275) |
| support | 199 (4,617) | 383 (7,567) | — | 463 (10,173) | 939 (12,040) | 483 (13,944) | 492 (15,834) | 666 (17,902) |
| swarm | 96 (1,511) | 149 (2,477) | 122 (2,962) | 169 (3,329) | 186 (3,940) | 141 (4,563) | 247 (5,182) | 231 (5,859) |
| tank | 392 (12,592) | 808 (20,638) | 734 (24,683) | 816 (41,615) | 986 (42,686) | 897 (49,437) | 930 (64,776) | 1,049 (65,914) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 178,279 / 267,419 / 267,419 | 713,117 | 1,250 / 1,372 / 1,576 | 2,455 |  |
| 2 | Mother Spore | 3 | 268,884 / 403,326 / 403,326 | 1,075,537 | 999 / 1,451 / 1,767 | 2,814 |  |
| 3 | The Bloatking | 3 | 329,579 / 494,369 / 494,369 | 1,318,317 | 1,174 / 1,513 / 1,843 | 2,400 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 374,554 / 561,832 / 561,832 | 1,498,218 | 1,442 / 2,020 / 2,404 | 3,353 |  |
| 5 | Foreman Ignatius | 3 | 642,004 / 535,005 / 535,005 | 1,712,014 | 1,656 / 2,400 / 2,797 | 4,879 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 239,843 / 839,452 / 839,452 | 1,918,747 | 1,623 / 2,464 / 2,696 | 4,562 |  |
| 7 | Archmagister Tock | 3 | 633,708 / 739,326 / 739,326 | 2,112,359 | 2,524 / 3,726 / 4,373 | 5,442 |  |
| 8 | The Landlord | 4 | 783,564 / 760,518 / 760,517 / 912,621 | 3,217,220 | 2,837 / 3,611 / 5,324 / 4,512 | 8,048 |  |

### NG+3

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 38,297 | 7,676–76,764 | 570 | 176–1,057 |  |
| 2 | 34,867 | 7,944–79,444 | 1,000 | 187–2,436 | ⚠ HP below zone 1 |
| 3 | 37,391 | 8,520–85,196 | 1,065 | 200–3,334 |  |
| 4 | 42,092 | 8,882–111,028 | 1,196 | 227–3,407 |  |
| 5 | 46,204 | 9,773–105,873 | 1,300 | 320–2,751 |  |
| 6 | 59,716 | 10,316–144,418 | 1,417 | 236–3,542 |  |
| 7 | 55,198 | 11,015–137,688 | 1,573 | 440–4,641 | ⚠ HP below zone 6 |
| 8 | 74,649 | 11,574–173,603 | 1,725 | 333–6,651 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 801 (29,853) | 1,771 (30,895) | 1,439 (33,132) | 1,855 (34,542) | 1,774 (38,006) | 1,928 (40,116) | 2,280 (42,836) | 1,663 (45,008) |
| brute | 851 (76,764) | 1,874 (79,444) | 2,389 (85,196) | 2,744 (88,822) | 2,067 (97,729) | 3,083 (144,418) | 3,827 (110,151) | 4,117 (173,603) |
| caster | 605 (23,456) | 825 (24,274) | 848 (26,032) | 1,197 (27,140) | 954 (29,862) | 1,136 (31,520) | 1,343 (33,657) | 1,045 (35,364) |
| fodder | 475 (25,588) | 801 (29,129) | 656 (25,559) | 873 (29,607) | 1,013 (35,834) | 1,018 (41,262) | 1,209 (44,060) | 1,283 (50,152) |
| hazard | 462 (34,117) | 750 (35,308) | 1,167 (49,224) | 757 (39,477) | 1,150 (52,122) | 1,377 (45,847) | 1,221 (48,956) | 1,900 (102,876) |
| ranged | 396 (21,323) | 656 (22,068) | 1,000 (23,665) | 899 (24,673) | 950 (27,147) | 885 (28,654) | 1,221 (45,896) | 1,069 (32,149) |
| support | 363 (23,456) | 721 (24,274) | — | 885 (27,140) | 1,816 (29,862) | 947 (31,520) | 1,008 (33,657) | 1,372 (35,364) |
| swarm | 176 (7,676) | 281 (7,944) | 233 (8,520) | 322 (8,882) | 360 (9,773) | 275 (10,316) | 505 (11,015) | 475 (11,574) |
| tank | 715 (63,970) | 1,523 (66,203) | 1,408 (70,996) | 1,558 (111,028) | 1,907 (105,873) | 1,759 (111,752) | 1,905 (137,688) | 2,162 (130,203) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 827,951 / 1,241,927 / 1,241,927 | 3,311,806 | 2,283 / 2,508 / 2,880 | 4,486 |  |
| 2 | Mother Spore | 3 | 932,863 / 1,399,294 / 1,399,294 | 3,731,452 | 1,881 / 2,734 / 3,329 | 5,303 |  |
| 3 | The Bloatking | 3 | 1,043,883 / 1,565,824 / 1,565,824 | 4,175,531 | 2,251 / 2,901 / 3,534 | 4,602 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 1,114,618 / 1,671,928 / 1,671,928 | 4,458,474 | 2,754 / 3,857 / 4,590 | 6,401 |  |
| 5 | Foreman Ignatius | 3 | 1,799,292 / 1,499,411 / 1,499,411 | 4,798,113 | 3,204 / 4,642 / 5,410 | 9,437 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 639,757 / 2,239,150 / 2,239,150 | 5,118,058 | 3,181 / 4,831 / 5,284 | 8,943 |  |
| 7 | Archmagister Tock | 3 | 1,625,788 / 1,896,753 / 1,896,753 | 5,419,295 | 5,168 / 7,631 / 8,954 | 11,143 |  |
| 8 | The Landlord | 4 | 1,915,522 / 1,859,183 / 1,859,182 / 2,231,019 | 7,864,905 | 5,845 / 7,440 / 10,968 / 9,296 | 16,580 |  |

### NG+4

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 72,748 | 14,582–145,820 | 980 | 303–1,817 |  |
| 2 | 66,591 | 15,173–151,725 | 1,727 | 323–4,205 | ⚠ HP below zone 1 |
| 3 | 69,315 | 15,793–157,932 | 1,836 | 345–5,749 |  |
| 4 | 80,172 | 16,918–211,473 | 2,071 | 393–5,899 |  |
| 5 | 85,296 | 18,041–195,449 | 2,244 | 552–4,747 |  |
| 6 | 112,832 | 19,491–272,876 | 2,408 | 401–6,019 |  |
| 7 | 101,603 | 20,276–253,444 | 2,643 | 739–7,798 | ⚠ HP below zone 6 |
| 8 | 140,276 | 21,748–326,222 | 2,816 | 543–10,861 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 1,378 (56,708) | 3,057 (59,004) | 2,482 (61,418) | 3,212 (65,792) | 3,061 (70,161) | 3,277 (75,799) | 3,831 (78,849) | 2,715 (84,576) |
| brute | 1,464 (145,820) | 3,235 (151,725) | 4,120 (157,932) | 4,752 (169,178) | 3,567 (180,415) | 5,239 (272,876) | 6,430 (202,755) | 6,723 (326,222) |
| caster | 1,041 (44,556) | 1,423 (46,360) | 1,462 (48,257) | 2,073 (51,693) | 1,645 (55,127) | 1,931 (59,556) | 2,257 (61,953) | 1,707 (66,453) |
| fodder | 818 (48,607) | 1,383 (55,633) | 1,132 (47,380) | 1,512 (56,393) | 1,748 (66,152) | 1,731 (77,965) | 2,032 (81,102) | 2,095 (94,242) |
| hazard | 795 (64,809) | 1,294 (67,433) | 2,012 (91,250) | 1,311 (75,190) | 1,985 (96,221) | 2,341 (86,627) | 2,052 (90,113) | 3,103 (193,317) |
| ranged | 682 (40,506) | 1,132 (42,146) | 1,725 (43,870) | 1,557 (46,994) | 1,640 (50,115) | 1,505 (54,142) | 2,052 (84,481) | 1,745 (60,412) |
| support | 625 (44,556) | 1,245 (46,360) | — | 1,532 (51,693) | 3,133 (55,127) | 1,609 (59,556) | 1,693 (61,953) | 2,240 (66,453) |
| swarm | 303 (14,582) | 485 (15,173) | 402 (15,793) | 557 (16,918) | 621 (18,041) | 468 (19,491) | 848 (20,276) | 776 (21,748) |
| tank | 1,231 (121,517) | 2,628 (126,438) | 2,429 (131,610) | 2,698 (211,473) | 3,291 (195,449) | 2,989 (211,154) | 3,201 (253,444) | 3,530 (244,667) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 1,844,024 / 2,766,037 / 2,766,037 | 7,376,097 | 3,927 / 4,313 / 4,953 | 7,715 |  |
| 2 | Mother Spore | 3 | 2,042,853 / 3,064,279 / 3,064,279 | 8,171,411 | 3,248 / 4,719 / 5,747 | 9,155 |  |
| 3 | The Bloatking | 3 | 2,247,666 / 3,371,499 / 3,371,499 | 8,990,665 | 3,882 / 5,003 / 6,094 | 7,936 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 2,378,255 / 3,567,382 / 3,567,382 | 9,513,019 | 4,768 / 6,678 / 7,948 | 11,083 |  |
| 5 | Foreman Ignatius | 3 | 3,792,058 / 3,160,050 / 3,160,050 | 10,112,157 | 5,528 / 8,010 / 9,335 | 16,283 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 1,333,027 / 4,665,593 / 4,665,593 | 10,664,213 | 5,406 / 8,209 / 8,980 | 15,197 |  |
| 7 | Archmagister Tock | 3 | 3,362,443 / 3,922,851 / 3,922,851 | 11,208,145 | 8,683 / 12,821 / 15,045 | 18,723 |  |
| 8 | The Landlord | 4 | 3,924,786 / 3,809,351 / 3,809,350 / 4,571,221 | 16,114,708 | 9,546 / 12,149 / 17,911 / 15,180 | 27,075 |  |

### NG+5

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 104,531 | 20,953–209,528 | 1,301 | 402–2,413 |  |
| 2 | 98,782 | 22,507–225,074 | 2,246 | 421–5,471 | ⚠ HP below zone 1 |
| 3 | 104,146 | 23,729–237,294 | 2,310 | 434–7,233 |  |
| 4 | 119,197 | 25,153–314,412 | 2,534 | 481–7,217 |  |
| 5 | 126,201 | 26,694–289,180 | 2,691 | 662–5,692 |  |
| 6 | 161,946 | 27,975–391,654 | 2,823 | 470–7,056 |  |
| 7 | 148,514 | 29,637–370,461 | 3,039 | 850–8,967 | ⚠ HP below zone 6 |
| 8 | 202,940 | 31,464–471,954 | 3,239 | 624–12,490 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 1,830 (81,483) | 3,977 (87,529) | 3,122 (92,281) | 3,929 (97,817) | 3,670 (103,808) | 3,842 (108,793) | 4,405 (115,255) | 3,122 (122,358) |
| brute | 1,944 (209,528) | 4,208 (225,074) | 5,184 (237,294) | 5,813 (251,530) | 4,278 (266,936) | 6,141 (391,654) | 7,394 (296,369) | 7,732 (471,954) |
| caster | 1,383 (64,023) | 1,852 (68,773) | 1,840 (72,507) | 2,536 (76,856) | 1,973 (81,564) | 2,264 (85,480) | 2,596 (90,557) | 1,963 (96,139) |
| fodder | 1,086 (69,843) | 1,799 (82,527) | 1,424 (71,188) | 1,849 (83,843) | 2,096 (97,876) | 2,029 (111,901) | 2,336 (118,548) | 2,409 (136,342) |
| hazard | 1,056 (93,124) | 1,683 (100,033) | 2,532 (137,103) | 1,604 (111,791) | 2,380 (142,366) | 2,744 (124,335) | 2,360 (131,720) | 3,569 (279,676) |
| ranged | 905 (58,202) | 1,473 (62,521) | 2,170 (65,915) | 1,904 (69,869) | 1,966 (74,149) | 1,764 (77,709) | 2,360 (123,487) | 2,007 (87,399) |
| support | 830 (64,023) | 1,620 (68,773) | — | 1,874 (76,856) | 3,757 (81,564) | 1,887 (85,480) | 1,947 (90,557) | 2,576 (96,139) |
| swarm | 402 (20,953) | 631 (22,507) | 506 (23,729) | 682 (25,153) | 745 (26,694) | 549 (27,975) | 975 (29,637) | 892 (31,464) |
| tank | 1,634 (174,607) | 3,419 (187,562) | 3,056 (197,745) | 3,301 (314,412) | 3,946 (289,180) | 3,504 (303,066) | 3,681 (370,461) | 4,059 (353,965) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 3,493,256 / 5,239,884 / 5,239,884 | 13,973,023 | 5,215 / 5,727 / 6,577 | 10,245 |  |
| 2 | Mother Spore | 3 | 3,641,491 / 5,462,237 / 5,462,237 | 14,565,965 | 4,225 / 6,140 / 7,476 | 11,909 |  |
| 3 | The Bloatking | 3 | 3,783,471 / 5,675,206 / 5,675,206 | 15,133,883 | 4,884 / 6,295 / 7,668 | 9,986 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 3,958,209 / 5,937,313 / 5,937,313 | 15,832,834 | 5,833 / 8,170 / 9,723 | 13,559 |  |
| 5 | Foreman Ignatius | 3 | 6,243,020 / 5,202,517 / 5,202,517 | 16,648,055 | 6,629 / 9,605 / 11,195 | 19,526 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 2,186,761 / 7,653,662 / 7,653,662 | 17,494,085 | 6,337 / 9,624 / 10,527 | 17,815 |  |
| 7 | Archmagister Tock | 3 | 5,444,889 / 6,352,370 / 6,352,370 | 18,149,629 | 9,985 / 14,744 / 17,302 | 21,531 |  |
| 8 | The Landlord | 4 | 6,319,217 / 6,133,357 / 6,133,356 / 7,360,029 | 25,945,959 | 10,977 / 13,971 / 20,598 / 17,458 | 31,136 |  |

### NG+6

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 144,031 | 28,870–288,705 | 1,476 | 456–2,738 |  |
| 2 | 140,775 | 32,075–320,753 | 2,548 | 477–6,206 | ⚠ HP below zone 1 |
| 3 | 144,274 | 32,873–328,726 | 2,620 | 492–8,206 |  |
| 4 | 169,320 | 35,730–446,623 | 2,875 | 546–8,187 |  |
| 5 | 174,956 | 37,006–400,898 | 3,053 | 751–6,457 |  |
| 6 | 227,918 | 39,372–551,202 | 3,202 | 534–8,005 |  |
| 7 | 205,663 | 41,041–513,018 | 3,448 | 964–10,173 | ⚠ HP below zone 6 |
| 8 | 284,380 | 44,090–661,348 | 3,674 | 708–14,169 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 2,076 (112,274) | 4,511 (124,737) | 3,542 (127,838) | 4,457 (138,949) | 4,164 (143,912) | 4,358 (153,112) | 4,997 (159,606) | 3,542 (171,461) |
| brute | 2,206 (288,705) | 4,774 (320,753) | 5,881 (328,726) | 6,595 (357,299) | 4,853 (370,060) | 6,967 (551,202) | 8,388 (410,414) | 8,771 (661,348) |
| caster | 1,569 (88,215) | 2,101 (98,008) | 2,087 (100,444) | 2,877 (109,175) | 2,239 (113,074) | 2,568 (120,302) | 2,945 (125,404) | 2,227 (134,719) |
| fodder | 1,232 (96,235) | 2,041 (117,609) | 1,616 (98,618) | 2,098 (119,100) | 2,377 (135,689) | 2,301 (157,486) | 2,650 (164,166) | 2,733 (191,056) |
| hazard | 1,198 (128,313) | 1,910 (142,557) | 2,872 (189,931) | 1,819 (158,799) | 2,700 (197,365) | 3,113 (174,985) | 2,677 (182,406) | 4,048 (391,910) |
| ranged | 1,027 (80,196) | 1,671 (89,098) | 2,462 (91,313) | 2,160 (99,250) | 2,231 (102,794) | 2,001 (109,365) | 2,677 (171,006) | 2,277 (122,472) |
| support | 941 (88,215) | 1,838 (98,008) | — | 2,126 (109,175) | 4,262 (113,074) | 2,140 (120,302) | 2,209 (125,404) | 2,922 (134,719) |
| swarm | 456 (28,870) | 716 (32,075) | 574 (32,873) | 773 (35,730) | 845 (37,006) | 623 (39,372) | 1,107 (41,041) | 1,012 (44,090) |
| tank | 1,854 (240,587) | 3,879 (267,294) | 3,467 (273,939) | 3,745 (446,623) | 4,477 (400,898) | 3,975 (426,525) | 4,176 (513,018) | 4,605 (496,011) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 5,497,748 / 8,246,623 / 8,246,623 | 21,990,994 | 5,916 / 6,497 / 7,462 | 11,623 |  |
| 2 | Mother Spore | 3 | 5,691,782 / 8,537,672 / 8,537,672 | 22,767,127 | 4,793 / 6,965 / 8,482 | 13,511 |  |
| 3 | The Bloatking | 3 | 5,907,485 / 8,861,228 / 8,861,228 | 23,629,940 | 5,541 / 7,142 / 8,698 | 11,328 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 6,134,925 / 9,202,387 / 9,202,387 | 24,539,700 | 6,617 / 9,269 / 11,030 | 15,382 |  |
| 5 | Foreman Ignatius | 3 | 9,644,201 / 8,036,835 / 8,036,835 | 25,717,871 | 7,520 / 10,897 / 12,700 | 22,151 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 3,348,077 / 11,718,269 / 11,718,269 | 26,784,614 | 7,190 / 10,918 / 11,943 | 20,211 |  |
| 7 | Archmagister Tock | 3 | 8,307,652 / 9,692,261 / 9,692,261 | 27,692,174 | 11,328 / 16,727 / 19,628 | 24,426 |  |
| 8 | The Landlord | 4 | 9,583,384 / 9,301,519 / 9,301,518 / 11,161,823 | 39,348,245 | 12,453 / 15,850 / 23,367 / 19,805 | 35,323 |  |

### NG+7

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 197,837 | 39,655–396,555 | 1,605 | 496–2,976 |  |
| 2 | 188,309 | 42,906–429,060 | 2,770 | 519–6,746 | ⚠ HP below zone 1 |
| 3 | 198,134 | 45,144–451,444 | 2,848 | 535–8,920 |  |
| 4 | 225,090 | 47,499–593,732 | 3,125 | 593–8,899 |  |
| 5 | 237,658 | 50,268–544,575 | 3,318 | 817–7,019 |  |
| 6 | 306,890 | 53,014–742,191 | 3,481 | 580–8,701 |  |
| 7 | 278,833 | 55,643–695,537 | 3,748 | 1,048–11,058 | ⚠ HP below zone 6 |
| 8 | 375,378 | 58,198–872,971 | 3,994 | 770–15,402 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 2,257 (154,216) | 4,904 (166,857) | 3,850 (175,561) | 4,845 (184,717) | 4,526 (195,488) | 4,737 (206,164) | 5,432 (216,389) | 3,850 (226,326) |
| brute | 2,397 (396,555) | 5,189 (429,060) | 6,392 (451,444) | 7,169 (474,985) | 5,275 (502,684) | 7,573 (742,191) | 9,118 (556,430) | 9,534 (872,971) |
| caster | 1,705 (121,170) | 2,283 (131,102) | 2,269 (137,941) | 3,127 (145,134) | 2,433 (153,598) | 2,792 (161,986) | 3,201 (170,020) | 2,420 (177,827) |
| fodder | 1,339 (132,185) | 2,218 (157,322) | 1,756 (135,433) | 2,280 (158,328) | 2,584 (184,318) | 2,502 (212,055) | 2,881 (222,572) | 2,970 (252,192) |
| hazard | 1,302 (176,247) | 2,076 (190,693) | 3,122 (260,834) | 1,978 (211,105) | 2,935 (268,098) | 3,384 (235,616) | 2,910 (247,302) | 4,401 (517,316) |
| ranged | 1,116 (110,154) | 1,816 (119,183) | 2,676 (125,401) | 2,348 (131,940) | 2,425 (139,635) | 2,175 (147,260) | 2,910 (231,846) | 2,475 (161,661) |
| support | 1,023 (121,170) | 1,998 (131,102) | — | 2,311 (145,134) | 4,633 (153,598) | 2,326 (161,986) | 2,401 (170,020) | 3,177 (177,827) |
| swarm | 496 (39,655) | 778 (42,906) | 624 (45,144) | 840 (47,499) | 919 (50,268) | 677 (53,014) | 1,203 (55,643) | 1,100 (58,198) |
| tank | 2,015 (330,462) | 4,216 (357,550) | 3,769 (376,203) | 4,071 (593,732) | 4,867 (544,575) | 4,320 (574,315) | 4,540 (695,537) | 5,006 (654,728) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 8,191,323 / 12,286,984 / 12,286,984 | 32,765,291 | 6,431 / 7,062 / 8,111 | 12,634 |  |
| 2 | Mother Spore | 3 | 8,454,237 / 12,681,356 / 12,681,356 | 33,816,949 | 5,210 / 7,571 / 9,219 | 14,686 |  |
| 3 | The Bloatking | 3 | 8,723,572 / 13,085,358 / 13,085,358 | 34,894,288 | 6,023 / 7,763 / 9,455 | 12,314 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 9,009,134 / 13,513,700 / 13,513,700 | 36,036,534 | 7,193 / 10,075 / 11,990 | 16,720 |  |
| 5 | Foreman Ignatius | 3 | 14,060,251 / 11,716,877 / 11,716,877 | 37,494,005 | 8,174 / 11,845 / 13,805 | 24,078 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 4,852,668 / 16,984,339 / 16,984,339 | 38,821,346 | 7,815 / 11,867 / 12,982 | 21,969 |  |
| 7 | Archmagister Tock | 3 | 12,059,327 / 14,069,214 / 14,069,214 | 40,197,755 | 12,313 / 18,182 / 21,335 | 26,551 |  |
| 8 | The Landlord | 4 | 13,845,448 / 13,438,229 / 13,438,228 / 16,125,875 | 56,847,780 | 13,537 / 17,229 / 25,400 / 21,528 | 38,395 |  |

### NG+10

| Zone | Avg HP | HP range | Avg hit | Hit range | Flags |
| --- | --- | --- | --- | --- | --- |
| 1 | 473,353 | 94,881–948,814 | 5,554 | 1,716–10,299 |  |
| 2 | 436,864 | 99,539–995,385 | 9,585 | 1,796–23,345 | ⚠ HP below zone 1 |
| 3 | 457,129 | 104,156–1,041,559 | 9,857 | 1,852–30,866 |  |
| 4 | 517,973 | 109,303–1,366,282 | 10,814 | 2,053–30,796 |  |
| 5 | 543,332 | 114,923–1,245,002 | 11,482 | 2,826–24,290 |  |
| 6 | 697,296 | 120,454–1,686,358 | 12,045 | 2,007–30,111 |  |
| 7 | 627,854 | 125,292–1,566,155 | 12,969 | 3,625–38,267 | ⚠ HP below zone 6 |
| 8 | 842,875 | 130,678–1,960,174 | 13,821 | 2,665–53,299 |  |

Average hit by role (HP in brackets):

| Role | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assassin | 7,810 (368,983) | 16,970 (387,094) | 13,324 (405,051) | 16,767 (425,066) | 15,663 (446,924) | 16,394 (468,433) | 18,798 (487,248) | 13,325 (508,193) |
| brute | 8,296 (948,814) | 17,957 (995,385) | 22,121 (1,041,559) | 24,808 (1,093,026) | 18,254 (1,149,233) | 26,208 (1,686,358) | 31,554 (1,252,924) | 32,994 (1,960,174) |
| caster | 5,900 (289,915) | 7,901 (304,146) | 7,852 (318,254) | 10,821 (333,980) | 8,420 (351,155) | 9,661 (368,054) | 11,077 (382,838) | 8,376 (399,295) |
| fodder | 4,634 (316,271) | 7,677 (364,975) | 6,077 (312,468) | 7,892 (364,342) | 8,943 (421,385) | 8,657 (481,816) | 9,970 (501,170) | 10,279 (566,273) |
| hazard | 4,506 (421,695) | 7,183 (442,393) | 10,803 (601,790) | 6,844 (485,789) | 10,157 (612,924) | 11,710 (535,352) | 10,070 (556,855) | 15,228 (1,161,585) |
| ranged | 3,862 (263,559) | 6,285 (276,496) | 9,260 (289,322) | 8,127 (303,618) | 8,391 (319,231) | 7,528 (334,595) | 10,070 (522,052) | 8,566 (362,995) |
| support | 3,540 (289,915) | 6,914 (304,146) | — | 7,998 (333,980) | 16,031 (351,155) | 8,050 (368,054) | 8,308 (382,838) | 10,993 (399,295) |
| swarm | 1,716 (94,881) | 2,694 (99,539) | 2,161 (104,156) | 2,909 (109,303) | 3,180 (114,923) | 2,342 (120,454) | 4,162 (125,292) | 3,807 (130,678) |
| tank | 6,973 (790,678) | 14,590 (829,488) | 13,041 (867,966) | 14,086 (1,366,282) | 16,841 (1,245,002) | 14,951 (1,304,920) | 15,710 (1,566,155) | 17,322 (1,470,131) |

| Zone | Boss | Phases | HP per phase | Total HP | Avg hit per phase | Biggest hit | Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Caretaker | 3 | 19,405,665 / 29,108,497 / 29,108,497 | 77,622,660 | 22,255 / 24,440 / 28,067 | 43,720 |  |
| 2 | Mother Spore | 3 | 19,835,783 / 29,753,675 / 29,753,675 | 79,343,133 | 18,030 / 26,200 / 31,904 | 50,821 |  |
| 3 | The Bloatking | 3 | 20,250,018 / 30,375,027 / 30,375,027 | 81,000,072 | 20,843 / 26,864 / 32,720 | 42,612 |  |
| 4 | Vexthorn, the Hollow Stag | 3 | 20,762,439 / 31,143,658 / 31,143,658 | 83,049,755 | 24,892 / 34,866 / 41,492 | 57,860 |  |
| 5 | Foreman Ignatius | 3 | 32,024,678 / 26,687,233 / 26,687,233 | 85,399,144 | 28,286 / 40,989 / 47,772 | 83,323 |  |
| 6 | Saint Aurelia the Unthawed | 3 | 10,934,597 / 38,271,089 / 38,271,089 | 87,476,774 | 27,044 / 41,067 / 44,923 | 76,024 |  |
| 7 | Archmagister Tock | 3 | 26,806,594 / 31,274,360 / 31,274,360 | 89,355,313 | 42,611 / 62,918 / 73,832 | 91,880 |  |
| 8 | The Landlord | 4 | 31,588,531 / 30,659,456 / 30,659,455 / 36,791,348 | 129,698,791 | 46,845 / 59,620 / 87,897 / 74,497 | 132,868 |  |

## 2. Time to kill and hits to die

Each build at the zone's expected level, with points split as listed, wearing the zone's full **medium armour set at Rare (blue)** and its weapon at the zone's item level (no affixes), both reinforced as far as that area allows, the weapon at the rarity assumed below. From NG+1 each build is the **decent build** the New Game+ HP is sized for (D475): both weapon sockets filled (a caster's casting tool if that serves it better), each gem with the cycle's perk count (one in the first zone of NG+1, two after; two in the first zone of NG+2, three after) of the families that raise that build's damage most, at the zone's average gem level and quality roll (listed under each cycle). Stats go to 999. **DPS** is sustained light-attack damage per second (swing until the stamina bar is empty, then wait for it to refill); casters cast their three best damaging spells as often as cooldowns, cast time and stamina allow. **TTK** = seconds of that DPS to kill the zone's average room enemy / its boss (all phases). **Hits** = average hits of the zone's room enemies / the boss's biggest hit to kill the build, after its defense.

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
| Brain caster: staff spells | 37 dps · 2.4s / 68s · 12.2 / 2.5 hits | 47 dps · 2.6s / 118s · 16.5 / 2.2 hits | 84 dps · 2s / 90s · 14.1 / 2.8 hits | 125 dps · 1.7s / 84s · 13.3 / 2.4 hits | 178 dps · 1.4s / 96s · 11.7 / 1.7 hits | 257 dps · 1.4s / 73s · 12.7 / 2.1 hits | 307 dps · 1.1s / 68s · 13.8 / 2.3 hits | 356 dps · 1.5s / 158s · 14.8 / 1.1 hits |
| Brain caster: S staff (Archmagister's Rod) | 56 dps · 1.6s / 45s · 12.2 / 2.5 hits ⚠req | 76 dps · 1.6s / 73s · 16.5 / 2.2 hits ⚠req | 140 dps · 1.2s / 54s · 14.1 / 2.8 hits | 214 dps · 1s / 49s · 13.3 / 2.4 hits | 310 dps · 0.8s / 55s · 11.7 / 1.7 hits | 455 dps · 0.8s / 41s · 12.7 / 2.1 hits | 552 dps · 0.6s / 38s · 13.8 / 2.3 hits | 645 dps · 0.8s / 87s · 14.8 / 1.1 hits |
| Prayer caster: talisman spells | 35 dps · 2.6s / 72s · 13 / 2.7 hits | 33 dps · 3.7s / 167s · 17.4 / 2.4 hits | 51 dps · 3.2s / 148s · 14.8 / 3 hits | 80 dps · 2.7s / 132s · 13.8 / 2.5 hits | 116 dps · 2.2s / 148s · 12.1 / 1.7 hits | 171 dps · 2.1s / 110s · 13.2 / 2.2 hits | 208 dps · 1.7s / 101s · 14.2 / 2.4 hits | 244 dps · 2.1s / 231s · 15.2 / 1.1 hits |

- Brain caster: staff spells: Z1 Void Rift, Frost Lance, Chain Lightning; spells 30 + weapon 6 · Z2 Void Rift, Frost Lance, Chain Lightning; spells 44 + weapon 4 · Z3 Meteor, Void Rift, Frost Lance; spells 77 + weapon 7 · Z4 Meteor, Void Rift, Frost Lance; spells 116 + weapon 10 · Z5 Meteor, Void Rift, Frost Lance; spells 164 + weapon 14 · Z6 Meteor, Void Rift, Frost Lance; spells 237 + weapon 20 · Z7 Meteor, Void Rift, Frost Lance; spells 284 + weapon 23 · Z8 Meteor, Void Rift, Frost Lance; spells 329 + weapon 27
- Brain caster: S staff (Archmagister's Rod): Z1 Void Rift, Frost Lance, Chain Lightning; spells 49 + weapon 7 · Z2 Void Rift, Frost Lance, Chain Lightning; spells 72 + weapon 4 · Z3 Meteor, Void Rift, Frost Lance; spells 133 + weapon 7 · Z4 Meteor, Void Rift, Frost Lance; spells 204 + weapon 10 · Z5 Meteor, Void Rift, Frost Lance; spells 296 + weapon 14 · Z6 Meteor, Void Rift, Frost Lance; spells 434 + weapon 21 · Z7 Meteor, Void Rift, Frost Lance; spells 528 + weapon 24 · Z8 Meteor, Void Rift, Frost Lance; spells 617 + weapon 28
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 14 + weapon 21 · Z2 Sunray, Purify; spells 20 + weapon 13 · Z3 Sunray, Purify; spells 31 + weapon 21 · Z4 Sunray, Purify; spells 47 + weapon 33 · Z5 Sunray, Purify; spells 68 + weapon 48 · Z6 Sunray, Purify; spells 99 + weapon 72 · Z7 Sunray, Purify; spells 120 + weapon 88 · Z8 Sunray, Purify; spells 140 + weapon 105

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 70 | 45 | 139 | 3.1 |
| 2 | 106 | 73 | 192 | 2.6 |
| 3 | 85 | 54 | 169 | 3.1 |
| 4 | 75 | 49 | 149 | 3 |
| 5 | 84 | 55 | 160 | 2.9 |
| 6 | 62 | 41 | 117 | 2.8 |
| 7 | 57 | 38 | 107 | 2.8 |
| 8 | 128 | 87 | 242 | 2.8 |

### NG+1

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 992 dps · 1s / 105s · 18.7 / 2.1 hits | 1,549 dps · 0.9s / 94s · 15.9 / 1.9 hits | 1,968 dps · 1.1s / 106s · 18.7 / 3.1 hits | 2,363 dps · 1.1s / 102s · 17.1 / 2.6 hits | 2,874 dps · 1s / 87s · 14.7 / 1.6 hits | 3,628 dps · 1.2s / 82s · 16.6 / 1.9 hits | 4,176 dps · 0.9s / 80s · 20 / 2.3 hits | 4,755 dps · 1.1s / 125s · 15.9 / 1.1 hits |
| Slicey: twin daggers | 903 dps · 1s / 115s · 15.4 / 1.7 hits | 1,416 dps · 1s / 103s · 13.1 / 1.6 hits | 1,800 dps · 1.2s / 116s · 15.4 / 2.6 hits | 2,160 dps · 1.3s / 112s · 14.2 / 2.1 hits | 2,675 dps · 1.1s / 94s · 12.3 / 1.3 hits | 3,411 dps · 1.2s / 87s · 13.8 / 1.6 hits | 3,969 dps · 1s / 84s · 16.7 / 1.9 hits | 4,546 dps · 1.2s / 131s · 13.3 / 0.9 hits ⚠1-shot |
| Quality: greatsword + shield | 882 dps · 1.1s / 118s · 19.3 / 2.1 hits | 1,365 dps · 1s / 107s · 16.4 / 1.9 hits | 1,734 dps · 1.2s / 120s · 19.4 / 3.2 hits | 2,053 dps · 1.3s / 118s · 17.8 / 2.7 hits | 2,493 dps · 1.2s / 100s · 15.4 / 1.6 hits | 3,142 dps · 1.3s / 95s · 17.3 / 2 hits | 3,612 dps · 1.1s / 93s · 20.9 / 2.4 hits | 4,129 dps · 1.3s / 144s · 16.6 / 1.2 hits |
| Bow (Slicey) | 592 dps · 1.6s / 176s · 15.1 / 1.7 hits | 916 dps · 1.5s / 160s · 12.8 / 1.5 hits | 1,156 dps · 1.8s / 181s · 15.2 / 2.5 hits | 1,370 dps · 2s / 177s · 13.9 / 2.1 hits | 1,686 dps · 1.8s / 148s · 12.1 / 1.3 hits | 2,128 dps · 2s / 140s · 13.6 / 1.5 hits | 2,449 dps · 1.6s / 137s · 16.5 / 1.9 hits | 2,787 dps · 2s / 213s · 13.1 / 0.9 hits ⚠1-shot |
| Crossbow (Bonk) | 374 dps · 2.5s / 279s · 18.7 / 2.1 hits | 578 dps · 2.3s / 253s · 15.9 / 1.9 hits | 730 dps · 2.9s / 286s · 18.7 / 3.1 hits | 882 dps · 3.1s / 275s · 17.1 / 2.6 hits | 1,072 dps · 2.8s / 233s · 14.7 / 1.6 hits | 1,354 dps · 3.1s / 220s · 16.6 / 1.9 hits | 1,558 dps · 2.5s / 215s · 20 / 2.3 hits | 1,774 dps · 3.1s / 335s · 15.9 / 1.1 hits |
| Brain caster: staff spells | 466 dps · 2s / 224s · 15.1 / 1.7 hits | 576 dps · 2.3s / 254s · 12.8 / 1.5 hits | 698 dps · 3s / 299s · 15.2 / 2.5 hits | 785 dps · 3.4s / 308s · 13.9 / 2.1 hits | 891 dps · 3.3s / 281s · 12.1 / 1.3 hits | 1,003 dps · 4.2s / 297s · 13.6 / 1.5 hits | 1,100 dps · 3.5s / 304s · 16.5 / 1.9 hits | 1,194 dps · 4.6s / 498s · 13.1 / 0.9 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 842 dps · 1.1s / 124s · 15.1 / 1.7 hits | 1,044 dps · 1.3s / 140s · 12.8 / 1.5 hits | 1,269 dps · 1.7s / 164s · 15.2 / 2.5 hits | 1,439 dps · 1.9s / 168s · 13.9 / 2.1 hits | 1,649 dps · 1.8s / 152s · 12.1 / 1.3 hits | 1,863 dps · 2.3s / 160s · 13.6 / 1.5 hits | 2,051 dps · 1.9s / 163s · 16.5 / 1.9 hits | 2,230 dps · 2.4s / 267s · 13.1 / 0.9 hits ⚠1-shot |
| Prayer caster: talisman spells | 328 dps · 2.9s / 318s · 15.4 / 1.7 hits | 413 dps · 3.3s / 354s · 13.1 / 1.6 hits | 506 dps · 4.2s / 413s · 15.4 / 2.6 hits | 576 dps · 4.7s / 420s · 14.2 / 2.1 hits | 667 dps · 4.5s / 375s · 12.3 / 1.3 hits | 762 dps · 5.5s / 391s · 13.8 / 1.6 hits | 844 dps · 4.5s / 397s · 16.7 / 1.9 hits | 931 dps · 5.9s / 639s · 13.3 / 0.9 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 419 + weapon 47 · Z2 Meteor, Void Rift, Frost Lance; spells 514 + weapon 62 · Z3 Meteor, Void Rift, Frost Lance; spells 621 + weapon 77 · Z4 Meteor, Void Rift, Frost Lance; spells 698 + weapon 87 · Z5 Meteor, Void Rift, Frost Lance; spells 792 + weapon 99 · Z6 Meteor, Void Rift, Frost Lance; spells 885 + weapon 118 · Z7 Meteor, Void Rift, Frost Lance; spells 969 + weapon 131 · Z8 Meteor, Void Rift, Frost Lance; spells 1,049 + weapon 145
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 794 + weapon 48 · Z2 Meteor, Void Rift, Frost Lance; spells 980 + weapon 64 · Z3 Meteor, Void Rift, Frost Lance; spells 1,191 + weapon 79 · Z4 Meteor, Void Rift, Frost Lance; spells 1,350 + weapon 89 · Z5 Meteor, Void Rift, Frost Lance; spells 1,547 + weapon 102 · Z6 Meteor, Void Rift, Frost Lance; spells 1,743 + weapon 120 · Z7 Meteor, Void Rift, Frost Lance; spells 1,918 + weapon 132 · Z8 Meteor, Void Rift, Frost Lance; spells 2,083 + weapon 146
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 179 + weapon 149 · Z2 Sunray, Purify; spells 221 + weapon 192 · Z3 Sunray, Purify; spells 268 + weapon 237 · Z4 Sunray, Purify; spells 304 + weapon 273 · Z5 Sunray, Purify; spells 347 + weapon 319 · Z6 Sunray, Purify; spells 391 + weapon 372 · Z7 Sunray, Purify; spells 429 + weapon 415 · Z8 Sunray, Purify; spells 466 + weapon 465
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 1× Lv 15 -14% · Z2 2× Lv 17 -14% · Z3 2× Lv 19 -14% · Z4 2× Lv 21 -14% · Z5 2× Lv 24 -14% · Z6 2× Lv 26 -1% · Z7 2× Lv 28 -1% · Z8 2× Lv 30 -1%. Families: Bonk: greathammer (2H) Ember + Brutal; Slicey: twin daggers Ember + Brutal; Quality: greatsword + shield Ember + Brutal; Bow (Slicey) Ember + Brutal; Crossbow (Bonk) Ember + Brutal; Brain caster: staff spells (casting tool) Vigor + Quicksilver; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 150 | 105 | 318 | 3 |
| 2 | 150 | 94 | 354 | 3.8 |
| 3 | 173 | 106 | 413 | 3.9 |
| 4 | 172 | 102 | 420 | 4.1 |
| 5 | 150 | 87 | 375 | 4.3 |
| 6 | 150 | 82 | 391 | 4.8 |
| 7 | 150 | 80 | 397 | 4.9 |
| 8 | 240 | 125 | 639 | 5.1 |

### NG+2

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 5,842 dps · 1.3s / 122s · 20.7 / 2.3 hits | 10,065 dps · 1.1s / 107s · 17.1 / 2.3 hits | 12,305 dps · 1.1s / 107s · 18.8 / 3.1 hits | 14,065 dps · 1.1s / 107s · 16 / 2.4 hits | 16,230 dps · 1.1s / 105s · 12.7 / 1.3 hits | 18,231 dps · 1.4s / 105s · 13.7 / 1.6 hits | 20,135 dps · 1.3s / 105s · 16.3 / 1.9 hits | 22,399 dps · 1.7s / 144s · 12 / 0.8 hits ⚠1-shot |
| Slicey: twin daggers | 5,621 dps · 1.3s / 127s · 17.3 / 1.9 hits | 9,804 dps · 1.1s / 110s · 14.3 / 2 hits | 12,093 dps · 1.1s / 109s · 15.7 / 2.6 hits | 13,857 dps · 1.1s / 108s · 13.4 / 2 hits | 15,988 dps · 1.2s / 107s · 10.7 / 1.1 hits | 17,947 dps · 1.5s / 107s · 11.5 / 1.3 hits | 19,848 dps · 1.3s / 106s · 13.8 / 1.6 hits | 22,080 dps · 1.7s / 146s · 10.1 / 0.7 hits ⚠1-shot |
| Quality: greatsword + shield | 5,066 dps · 1.5s / 141s · 21.7 / 2.4 hits | 8,317 dps · 1.3s / 129s · 17.9 / 2.4 hits | 10,151 dps · 1.3s / 130s · 19.7 / 3.3 hits | 11,531 dps · 1.4s / 130s · 16.8 / 2.6 hits | 13,302 dps · 1.4s / 129s · 13.4 / 1.4 hits | 14,937 dps · 1.8s / 128s · 14.4 / 1.6 hits | 16,498 dps · 1.6s / 128s · 17.2 / 2 hits | 18,389 dps · 2.1s / 175s · 12.6 / 0.9 hits ⚠1-shot |
| Bow (Slicey) | 3,424 dps · 2.2s / 208s · 17.1 / 1.9 hits | 5,669 dps · 1.9s / 190s · 14.1 / 1.9 hits | 6,936 dps · 1.9s / 190s · 15.5 / 2.6 hits | 7,875 dps · 2s / 190s · 13.3 / 2 hits | 8,997 dps · 2.1s / 190s · 10.6 / 1.1 hits | 10,074 dps · 2.6s / 190s · 11.4 / 1.3 hits | 11,089 dps · 2.3s / 190s · 13.6 / 1.6 hits | 12,282 dps · 3.1s / 262s · 10 / 0.7 hits ⚠1-shot |
| Crossbow (Bonk) | 2,180 dps · 3.5s / 327s · 20.7 / 2.3 hits | 3,704 dps · 2.9s / 290s · 17.1 / 2.3 hits | 4,548 dps · 2.9s / 290s · 18.8 / 3.1 hits | 5,170 dps · 3.1s / 290s · 16 / 2.4 hits | 5,909 dps · 3.2s / 290s · 12.7 / 1.3 hits | 6,626 dps · 4s / 290s · 13.7 / 1.6 hits | 7,296 dps · 3.6s / 290s · 16.3 / 1.9 hits | 8,083 dps · 4.7s / 398s · 12 / 0.8 hits ⚠1-shot |
| Brain caster: staff spells | 1,400 dps · 5.4s / 509s · 17.1 / 1.9 hits | 1,620 dps · 6.7s / 664s · 14.1 / 1.9 hits | 1,859 dps · 7s / 709s · 15.5 / 2.6 hits | 1,998 dps · 7.9s / 750s · 13.3 / 2 hits | 2,169 dps · 8.6s / 789s · 10.6 / 1.1 hits | 2,324 dps · 11.4s / 825s · 11.4 / 1.3 hits | 2,457 dps · 10.6s / 860s · 13.6 / 1.6 hits | 2,612 dps · 14.5s / 1,231s · 10 / 0.7 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 2,625 dps · 2.9s / 272s · 17.1 / 1.9 hits | 3,040 dps · 3.6s / 354s · 14.1 / 1.9 hits | 3,498 dps · 3.7s / 377s · 15.5 / 2.6 hits | 3,774 dps · 4.2s / 397s · 13.3 / 2 hits | 4,125 dps · 4.5s / 415s · 10.6 / 1.1 hits | 4,443 dps · 5.9s / 432s · 11.4 / 1.3 hits | 4,704 dps · 5.5s / 449s · 13.6 / 1.6 hits | 5,020 dps · 7.5s / 641s · 10 / 0.7 hits ⚠1-shot |
| Prayer caster: talisman spells | 1,102 dps · 6.8s / 647s · 17.3 / 1.9 hits | 1,284 dps · 8.5s / 838s · 14.3 / 2 hits | 1,488 dps · 8.7s / 886s · 15.7 / 2.6 hits | 1,612 dps · 9.8s / 930s · 13.4 / 2 hits | 1,769 dps · 10.5s / 968s · 10.7 / 1.1 hits | 1,911 dps · 13.8s / 1,004s · 11.5 / 1.3 hits | 2,031 dps · 12.8s / 1,040s · 13.8 / 1.6 hits | 2,172 dps · 17.4s / 1,481s · 10.1 / 0.7 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 1,229 + weapon 172 · Z2 Meteor, Void Rift, Frost Lance; spells 1,418 + weapon 202 · Z3 Meteor, Void Rift, Frost Lance; spells 1,625 + weapon 234 · Z4 Meteor, Void Rift, Frost Lance; spells 1,748 + weapon 250 · Z5 Meteor, Void Rift, Frost Lance; spells 1,903 + weapon 265 · Z6 Meteor, Void Rift, Frost Lance; spells 2,045 + weapon 279 · Z7 Meteor, Void Rift, Frost Lance; spells 2,162 + weapon 295 · Z8 Meteor, Void Rift, Frost Lance; spells 2,302 + weapon 310
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 2,452 + weapon 173 · Z2 Meteor, Void Rift, Frost Lance; spells 2,838 + weapon 203 · Z3 Meteor, Void Rift, Frost Lance; spells 3,263 + weapon 234 · Z4 Meteor, Void Rift, Frost Lance; spells 3,524 + weapon 250 · Z5 Meteor, Void Rift, Frost Lance; spells 3,859 + weapon 265 · Z6 Meteor, Void Rift, Frost Lance; spells 4,164 + weapon 279 · Z7 Meteor, Void Rift, Frost Lance; spells 4,410 + weapon 295 · Z8 Meteor, Void Rift, Frost Lance; spells 4,710 + weapon 310
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 548 + weapon 554 · Z2 Sunray, Purify; spells 634 + weapon 650 · Z3 Sunray, Purify; spells 729 + weapon 758 · Z4 Sunray, Purify; spells 787 + weapon 825 · Z5 Sunray, Purify; spells 861 + weapon 908 · Z6 Sunray, Purify; spells 928 + weapon 983 · Z7 Sunray, Purify; spells 982 + weapon 1,049 · Z8 Sunray, Purify; spells 1,049 + weapon 1,124
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 2× Lv 32 -1% · Z2 3× Lv 34 -1% · Z3 3× Lv 36 -1% · Z4 3× Lv 38 -1% · Z5 3× Lv 40 -1% · Z6 3× Lv 42 -1% · Z7 3× Lv 44 -1% · Z8 3× Lv 46 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Vigor; Slicey: twin daggers Ember + Brutal + Vigor; Quality: greatsword + shield Ember + Brutal + Vigor; Bow (Slicey) Ember + Brutal + Vigor; Crossbow (Bonk) Ember + Brutal + Vigor; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 240 | 122 | 647 | 5.3 |
| 2 | 240 | 107 | 838 | 7.8 |
| 3 | 240 | 107 | 886 | 8.3 |
| 4 | 240 | 107 | 930 | 8.7 |
| 5 | 240 | 105 | 968 | 9.2 |
| 6 | 240 | 105 | 1,004 | 9.5 |
| 7 | 240 | 105 | 1,040 | 9.9 |
| 8 | 330 | 144 | 1,481 | 10.3 |

### NG+3

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 26,162 dps · 1.5s / 127s · 24 / 2.7 hits | 29,658 dps · 1.2s / 126s · 19 / 2.6 hits | 33,185 dps · 1.1s / 126s · 20 / 3.4 hits | 35,458 dps · 1.2s / 126s · 16.7 / 2.6 hits | 38,180 dps · 1.2s / 126s · 13 / 1.4 hits | 40,670 dps · 1.5s / 126s · 13.5 / 1.5 hits | 43,058 dps · 1.3s / 126s · 15.4 / 1.8 hits | 45,386 dps · 1.6s / 173s · 10.8 / 0.7 hits ⚠1-shot |
| Slicey: twin daggers | 25,835 dps · 1.5s / 128s · 20.3 / 2.3 hits | 29,184 dps · 1.2s / 128s · 16.1 / 2.2 hits | 32,724 dps · 1.1s / 128s · 16.9 / 2.8 hits | 35,060 dps · 1.2s / 127s · 14.2 / 2.2 hits | 37,860 dps · 1.2s / 127s · 11 / 1.2 hits | 40,485 dps · 1.5s / 126s · 11.5 / 1.3 hits | 42,974 dps · 1.3s / 126s · 13 / 1.5 hits | 45,409 dps · 1.6s / 173s · 9.2 / 0.6 hits ⚠1-shot |
| Quality: greatsword + shield | 22,225 dps · 1.7s / 149s · 25.4 / 2.9 hits | 25,139 dps · 1.4s / 148s · 20.1 / 2.8 hits | 28,306 dps · 1.3s / 148s · 21.2 / 3.5 hits | 30,358 dps · 1.4s / 147s · 17.7 / 2.7 hits | 32,853 dps · 1.4s / 146s · 13.7 / 1.5 hits | 35,178 dps · 1.7s / 145s · 14.3 / 1.6 hits | 37,388 dps · 1.5s / 145s · 16.3 / 1.9 hits | 39,574 dps · 1.9s / 199s · 11.5 / 0.8 hits ⚠1-shot |
| Bow (Slicey) | 14,725 dps · 2.6s / 225s · 20.1 / 2.3 hits | 16,592 dps · 2.1s / 225s · 15.9 / 2.2 hits | 18,559 dps · 2s / 225s · 16.8 / 2.8 hits | 19,813 dps · 2.1s / 225s · 14 / 2.1 hits | 21,316 dps · 2.2s / 225s · 10.9 / 1.2 hits | 22,727 dps · 2.6s / 225s · 11.4 / 1.3 hits | 24,066 dps · 2.3s / 225s · 12.9 / 1.5 hits | 25,391 dps · 2.9s / 310s · 9.1 / 0.6 hits ⚠1-shot |
| Crossbow (Bonk) | 9,432 dps · 4.1s / 351s · 24 / 2.7 hits | 10,630 dps · 3.3s / 351s · 19 / 2.6 hits | 11,895 dps · 3.1s / 351s · 20 / 3.4 hits | 12,704 dps · 3.3s / 351s · 16.7 / 2.6 hits | 13,673 dps · 3.4s / 351s · 13 / 1.4 hits | 14,587 dps · 4.1s / 351s · 13.5 / 1.5 hits | 15,449 dps · 3.6s / 351s · 15.4 / 1.8 hits | 16,307 dps · 4.6s / 482s · 10.8 / 0.7 hits ⚠1-shot |
| Brain caster: staff spells | 2,936 dps · 13s / 1,128s · 20.1 / 2.3 hits | 3,283 dps · 10.6s / 1,137s · 15.9 / 2.2 hits | 3,652 dps · 10.2s / 1,143s · 16.8 / 2.8 hits | 3,858 dps · 10.9s / 1,156s · 14 / 2.1 hits | 4,098 dps · 11.3s / 1,171s · 10.9 / 1.2 hits | 4,343 dps · 13.8s / 1,178s · 11.4 / 1.3 hits | 4,548 dps · 12.1s / 1,192s · 12.9 / 1.5 hits | 4,769 dps · 15.7s / 1,649s · 9.1 / 0.6 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 5,659 dps · 6.8s / 585s · 20.1 / 2.3 hits | 6,344 dps · 5.5s / 588s · 15.9 / 2.2 hits | 7,077 dps · 5.3s / 590s · 16.8 / 2.8 hits | 7,497 dps · 5.6s / 595s · 14 / 2.1 hits | 7,997 dps · 5.8s / 600s · 10.9 / 1.2 hits | 8,509 dps · 7s / 602s · 11.4 / 1.3 hits | 8,926 dps · 6.2s / 607s · 12.9 / 1.5 hits | 9,384 dps · 8s / 838s · 9.1 / 0.6 hits ⚠1-shot |
| Prayer caster: talisman spells | 2,464 dps · 15.5s / 1,344s · 20.3 / 2.3 hits | 2,769 dps · 12.6s / 1,348s · 16.1 / 2.2 hits | 3,096 dps · 12.1s / 1,349s · 16.9 / 2.8 hits | 3,293 dps · 12.8s / 1,354s · 14.2 / 2.2 hits | 3,527 dps · 13.1s / 1,360s · 11 / 1.2 hits | 3,761 dps · 15.9s / 1,361s · 11.5 / 1.3 hits | 3,960 dps · 13.9s / 1,368s · 13 / 1.5 hits | 4,173 dps · 17.9s / 1,885s · 9.2 / 0.6 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 2,591 + weapon 345 · Z2 Meteor, Void Rift, Frost Lance; spells 2,900 + weapon 382 · Z3 Meteor, Void Rift, Frost Lance; spells 3,231 + weapon 421 · Z4 Meteor, Void Rift, Frost Lance; spells 3,417 + weapon 441 · Z5 Meteor, Void Rift, Frost Lance; spells 3,637 + weapon 461 · Z6 Meteor, Void Rift, Frost Lance; spells 3,862 + weapon 481 · Z7 Meteor, Void Rift, Frost Lance; spells 4,045 + weapon 502 · Z8 Meteor, Void Rift, Frost Lance; spells 4,248 + weapon 520
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 5,313 + weapon 345 · Z2 Meteor, Void Rift, Frost Lance; spells 5,962 + weapon 382 · Z3 Meteor, Void Rift, Frost Lance; spells 6,656 + weapon 421 · Z4 Meteor, Void Rift, Frost Lance; spells 7,056 + weapon 441 · Z5 Meteor, Void Rift, Frost Lance; spells 7,536 + weapon 461 · Z6 Meteor, Void Rift, Frost Lance; spells 8,028 + weapon 481 · Z7 Meteor, Void Rift, Frost Lance; spells 8,424 + weapon 502 · Z8 Meteor, Void Rift, Frost Lance; spells 8,864 + weapon 520
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 1,182 + weapon 1,282 · Z2 Sunray, Purify; spells 1,326 + weapon 1,443 · Z3 Sunray, Purify; spells 1,480 + weapon 1,616 · Z4 Sunray, Purify; spells 1,568 + weapon 1,725 · Z5 Sunray, Purify; spells 1,673 + weapon 1,854 · Z6 Sunray, Purify; spells 1,781 + weapon 1,979 · Z7 Sunray, Purify; spells 1,869 + weapon 2,092 · Z8 Sunray, Purify; spells 1,966 + weapon 2,207
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Vigor; Slicey: twin daggers Ember + Brutal + Vigor; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 288 | 127 | 1,344 | 10.6 |
| 2 | 288 | 126 | 1,348 | 10.7 |
| 3 | 288 | 126 | 1,349 | 10.7 |
| 4 | 288 | 126 | 1,354 | 10.8 |
| 5 | 288 | 126 | 1,360 | 10.8 |
| 6 | 288 | 126 | 1,361 | 10.8 |
| 7 | 288 | 126 | 1,368 | 10.9 |
| 8 | 396 | 173 | 1,885 | 10.9 |

### NG+4

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 50,251 dps · 1.4s / 147s · 26.3 / 3 hits | 55,673 dps · 1.2s / 147s · 20.2 / 2.8 hits | 61,782 dps · 1.1s / 146s · 20.8 / 3.5 hits | 65,377 dps · 1.2s / 146s · 17 / 2.6 hits | 69,491 dps · 1.2s / 146s · 13 / 1.4 hits | 73,257 dps · 1.5s / 146s · 13.6 / 1.5 hits | 76,573 dps · 1.3s / 146s · 15.5 / 1.8 hits | 80,023 dps · 1.8s / 201s · 11 / 0.8 hits ⚠1-shot |
| Slicey: twin daggers | 50,233 dps · 1.4s / 147s · 22.3 / 2.5 hits | 55,755 dps · 1.2s / 147s · 17.2 / 2.4 hits | 61,269 dps · 1.1s / 147s · 17.8 / 3 hits | 64,949 dps · 1.2s / 146s · 14.6 / 2.2 hits | 69,156 dps · 1.2s / 146s · 11.1 / 1.2 hits | 73,093 dps · 1.5s / 146s · 11.6 / 1.3 hits | 76,466 dps · 1.3s / 147s · 13.3 / 1.5 hits | 80,053 dps · 1.8s / 201s · 9.4 / 0.7 hits ⚠1-shot |
| Quality: greatsword + shield | 43,848 dps · 1.7s / 168s · 27.9 / 3.2 hits | 48,755 dps · 1.4s / 168s · 21.5 / 2.9 hits | 53,798 dps · 1.3s / 167s · 22.2 / 3.7 hits | 57,195 dps · 1.4s / 166s · 18.2 / 2.8 hits | 61,142 dps · 1.4s / 165s · 13.9 / 1.5 hits | 64,788 dps · 1.7s / 165s · 14.5 / 1.6 hits | 67,897 dps · 1.5s / 165s · 16.6 / 1.9 hits | 71,098 dps · 2s / 227s · 11.8 / 0.8 hits ⚠1-shot |
| Bow (Slicey) | 28,062 dps · 2.6s / 263s · 22.1 / 2.5 hits | 31,082 dps · 2.1s / 263s · 17 / 2.3 hits | 34,334 dps · 2s / 262s · 17.6 / 3 hits | 36,323 dps · 2.2s / 262s · 14.5 / 2.2 hits | 38,601 dps · 2.2s / 262s · 11.1 / 1.2 hits | 40,696 dps · 2.8s / 262s · 11.5 / 1.3 hits | 42,537 dps · 2.4s / 263s · 13.2 / 1.5 hits | 44,471 dps · 3.2s / 362s · 9.4 / 0.6 hits ⚠1-shot |
| Crossbow (Bonk) | 18,029 dps · 4s / 409s · 26.3 / 3 hits | 19,973 dps · 3.3s / 409s · 20.2 / 2.8 hits | 21,920 dps · 3.2s / 410s · 20.8 / 3.5 hits | 23,198 dps · 3.5s / 410s · 17 / 2.6 hits | 24,665 dps · 3.5s / 410s · 13 / 1.4 hits | 26,013 dps · 4.3s / 410s · 13.6 / 1.5 hits | 27,438 dps · 3.7s / 408s · 15.5 / 1.8 hits | 28,691 dps · 4.9s / 562s · 11 / 0.8 hits ⚠1-shot |
| Brain caster: staff spells | 5,244 dps · 13.9s / 1,407s · 22.1 / 2.5 hits | 5,763 dps · 11.6s / 1,418s · 17 / 2.3 hits | 6,292 dps · 11s / 1,429s · 17.6 / 3 hits | 6,589 dps · 12.2s / 1,444s · 14.5 / 2.2 hits | 6,933 dps · 12.3s / 1,459s · 11.1 / 1.2 hits | 7,240 dps · 15.6s / 1,473s · 11.5 / 1.3 hits | 7,528 dps · 13.5s / 1,489s · 13.2 / 1.5 hits | 7,819 dps · 17.9s / 2,061s · 9.4 / 0.6 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 10,340 dps · 7s / 713s · 22.1 / 2.5 hits | 11,391 dps · 5.8s / 717s · 17 / 2.3 hits | 12,459 dps · 5.6s / 722s · 17.6 / 3 hits | 13,079 dps · 6.1s / 727s · 14.5 / 2.2 hits | 13,803 dps · 6.2s / 733s · 11.1 / 1.2 hits | 14,445 dps · 7.8s / 738s · 11.5 / 1.3 hits | 15,046 dps · 6.8s / 745s · 13.2 / 1.5 hits | 15,657 dps · 9s / 1,029s · 9.4 / 0.6 hits ⚠1-shot |
| Prayer caster: talisman spells | 4,607 dps · 15.8s / 1,601s · 22.3 / 2.5 hits | 5,087 dps · 13.1s / 1,606s · 17.2 / 2.4 hits | 5,594 dps · 12.4s / 1,607s · 17.8 / 3 hits | 5,894 dps · 13.6s / 1,614s · 14.6 / 2.2 hits | 6,243 dps · 13.7s / 1,620s · 11.1 / 1.2 hits | 6,557 dps · 17.2s / 1,626s · 11.6 / 1.3 hits | 6,844 dps · 14.8s / 1,638s · 13.3 / 1.5 hits | 7,136 dps · 19.7s / 2,258s · 9.4 / 0.7 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 4,676 + weapon 568 · Z2 Meteor, Void Rift, Frost Lance; spells 5,146 + weapon 617 · Z3 Meteor, Void Rift, Frost Lance; spells 5,623 + weapon 669 · Z4 Meteor, Void Rift, Frost Lance; spells 5,894 + weapon 695 · Z5 Meteor, Void Rift, Frost Lance; spells 6,210 + weapon 723 · Z6 Meteor, Void Rift, Frost Lance; spells 6,490 + weapon 750 · Z7 Meteor, Void Rift, Frost Lance; spells 6,755 + weapon 773 · Z8 Meteor, Void Rift, Frost Lance; spells 7,024 + weapon 796
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 9,772 + weapon 568 · Z2 Meteor, Void Rift, Frost Lance; spells 10,774 + weapon 617 · Z3 Meteor, Void Rift, Frost Lance; spells 11,790 + weapon 669 · Z4 Meteor, Void Rift, Frost Lance; spells 12,384 + weapon 695 · Z5 Meteor, Void Rift, Frost Lance; spells 13,079 + weapon 723 · Z6 Meteor, Void Rift, Frost Lance; spells 13,695 + weapon 750 · Z7 Meteor, Void Rift, Frost Lance; spells 14,274 + weapon 773 · Z8 Meteor, Void Rift, Frost Lance; spells 14,861 + weapon 796
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 2,166 + weapon 2,441 · Z2 Sunray, Purify; spells 2,388 + weapon 2,699 · Z3 Sunray, Purify; spells 2,612 + weapon 2,982 · Z4 Sunray, Purify; spells 2,742 + weapon 3,152 · Z5 Sunray, Purify; spells 2,895 + weapon 3,348 · Z6 Sunray, Purify; spells 3,030 + weapon 3,527 · Z7 Sunray, Purify; spells 3,158 + weapon 3,686 · Z8 Sunray, Purify; spells 3,287 + weapon 3,849
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Vigor; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 336 | 147 | 1,601 | 10.9 |
| 2 | 336 | 147 | 1,606 | 11 |
| 3 | 336 | 146 | 1,607 | 11 |
| 4 | 336 | 146 | 1,614 | 11.1 |
| 5 | 336 | 146 | 1,620 | 11.1 |
| 6 | 336 | 146 | 1,626 | 11.2 |
| 7 | 336 | 146 | 1,638 | 11.2 |
| 8 | 462 | 201 | 2,258 | 11.2 |

### NG+5

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 83,464 dps · 1.3s / 167s · 31.1 / 3.5 hits | 86,967 dps · 1.1s / 167s · 23 / 3.2 hits | 90,317 dps · 1.2s / 168s · 23.4 / 3.9 hits | 94,442 dps · 1.3s / 168s · 19.5 / 3 hits | 99,214 dps · 1.3s / 168s · 15 / 1.6 hits | 104,118 dps · 1.6s / 168s · 15.9 / 1.8 hits | 107,955 dps · 1.4s / 168s · 18.5 / 2.1 hits | 112,139 dps · 1.8s / 231s · 13.1 / 0.9 hits ⚠1-shot |
| Slicey: twin daggers | 83,773 dps · 1.2s / 167s · 26.6 / 3 hits | 87,501 dps · 1.1s / 166s · 19.7 / 2.7 hits | 91,062 dps · 1.1s / 166s · 20 / 3.4 hits | 95,520 dps · 1.2s / 166s · 16.7 / 2.6 hits | 100,972 dps · 1.2s / 165s · 12.9 / 1.4 hits | 106,398 dps · 1.5s / 164s · 13.7 / 1.5 hits | 110,577 dps · 1.3s / 164s · 15.9 / 1.8 hits | 115,177 dps · 1.8s / 225s · 11.2 / 0.8 hits ⚠1-shot |
| Quality: greatsword + shield | 74,305 dps · 1.4s / 188s · 33.2 / 3.8 hits | 77,458 dps · 1.3s / 188s · 24.6 / 3.4 hits | 80,496 dps · 1.3s / 188s · 25 / 4.2 hits | 84,251 dps · 1.4s / 188s · 20.8 / 3.2 hits | 88,662 dps · 1.4s / 188s · 16.1 / 1.7 hits | 93,560 dps · 1.7s / 187s · 17 / 1.9 hits | 97,144 dps · 1.5s / 187s · 19.8 / 2.3 hits | 101,105 dps · 2s / 257s · 14 / 1 hits ⚠1-shot |
| Bow (Slicey) | 46,387 dps · 2.3s / 301s · 26.4 / 3 hits | 48,341 dps · 2s / 301s · 19.6 / 2.7 hits | 50,223 dps · 2.1s / 301s · 19.9 / 3.3 hits | 52,526 dps · 2.3s / 301s · 16.6 / 2.6 hits | 55,214 dps · 2.3s / 302s · 12.8 / 1.4 hits | 58,006 dps · 2.8s / 302s · 13.6 / 1.5 hits | 60,168 dps · 2.5s / 302s · 15.8 / 1.8 hits | 62,538 dps · 3.2s / 415s · 11.2 / 0.8 hits ⚠1-shot |
| Crossbow (Bonk) | 29,939 dps · 3.5s / 467s · 31.1 / 3.5 hits | 31,211 dps · 3.2s / 467s · 23 / 3.2 hits | 32,432 dps · 3.2s / 467s · 23.4 / 3.9 hits | 33,938 dps · 3.5s / 467s · 19.5 / 3 hits | 35,693 dps · 3.5s / 466s · 15 / 1.6 hits | 37,511 dps · 4.3s / 466s · 15.9 / 1.8 hits | 38,922 dps · 3.8s / 466s · 18.5 / 2.1 hits | 40,470 dps · 5s / 641s · 13.1 / 0.9 hits ⚠1-shot |
| Brain caster: staff spells | 8,098 dps · 12.9s / 1,726s · 26.4 / 3 hits | 8,396 dps · 11.8s / 1,735s · 19.6 / 2.7 hits | 8,678 dps · 12s / 1,744s · 19.9 / 3.3 hits | 9,010 dps · 13.2s / 1,757s · 16.6 / 2.6 hits | 9,389 dps · 13.4s / 1,773s · 12.8 / 1.4 hits | 9,775 dps · 16.6s / 1,790s · 13.6 / 1.5 hits | 10,094 dps · 14.7s / 1,798s · 15.8 / 1.8 hits | 10,420 dps · 19.5s / 2,490s · 11.2 / 0.8 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 16,232 dps · 6.4s / 861s · 26.4 / 3 hits | 16,859 dps · 5.9s / 864s · 19.6 / 2.7 hits | 17,446 dps · 6s / 867s · 19.9 / 3.3 hits | 18,142 dps · 6.6s / 873s · 16.6 / 2.6 hits | 18,948 dps · 6.7s / 879s · 12.8 / 1.4 hits | 19,767 dps · 8.2s / 885s · 13.6 / 1.5 hits | 20,438 dps · 7.3s / 888s · 15.8 / 1.8 hits | 21,120 dps · 9.6s / 1,228s · 11.2 / 0.8 hits ⚠1-shot |
| Prayer caster: talisman spells | 7,424 dps · 14.1s / 1,882s · 26.6 / 3 hits | 7,725 dps · 12.8s / 1,885s · 19.7 / 2.7 hits | 8,009 dps · 13s / 1,890s · 20 / 3.4 hits | 8,358 dps · 14.3s / 1,894s · 16.7 / 2.6 hits | 8,760 dps · 14.4s / 1,901s · 12.9 / 1.4 hits | 9,168 dps · 17.7s / 1,908s · 13.7 / 1.5 hits | 9,496 dps · 15.6s / 1,911s · 15.9 / 1.8 hits | 9,845 dps · 20.6s / 2,635s · 11.2 / 0.8 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 7,275 + weapon 823 · Z2 Meteor, Void Rift, Frost Lance; spells 7,550 + weapon 846 · Z3 Meteor, Void Rift, Frost Lance; spells 7,808 + weapon 870 · Z4 Meteor, Void Rift, Frost Lance; spells 8,112 + weapon 898 · Z5 Meteor, Void Rift, Frost Lance; spells 8,463 + weapon 926 · Z6 Meteor, Void Rift, Frost Lance; spells 8,818 + weapon 958 · Z7 Meteor, Void Rift, Frost Lance; spells 9,111 + weapon 982 · Z8 Meteor, Void Rift, Frost Lance; spells 9,408 + weapon 1,012
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 15,409 + weapon 823 · Z2 Meteor, Void Rift, Frost Lance; spells 16,013 + weapon 846 · Z3 Meteor, Void Rift, Frost Lance; spells 16,576 + weapon 870 · Z4 Meteor, Void Rift, Frost Lance; spells 17,245 + weapon 898 · Z5 Meteor, Void Rift, Frost Lance; spells 18,022 + weapon 926 · Z6 Meteor, Void Rift, Frost Lance; spells 18,809 + weapon 958 · Z7 Meteor, Void Rift, Frost Lance; spells 19,455 + weapon 982 · Z8 Meteor, Void Rift, Frost Lance; spells 20,109 + weapon 1,012
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 3,407 + weapon 4,016 · Z2 Sunray, Purify; spells 3,540 + weapon 4,185 · Z3 Sunray, Purify; spells 3,664 + weapon 4,345 · Z4 Sunray, Purify; spells 3,811 + weapon 4,547 · Z5 Sunray, Purify; spells 3,981 + weapon 4,778 · Z6 Sunray, Purify; spells 4,154 + weapon 5,014 · Z7 Sunray, Purify; spells 4,295 + weapon 5,201 · Z8 Sunray, Purify; spells 4,439 + weapon 5,406
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 384 | 167 | 1,882 | 11.3 |
| 2 | 384 | 166 | 1,885 | 11.3 |
| 3 | 384 | 166 | 1,890 | 11.4 |
| 4 | 384 | 166 | 1,894 | 11.4 |
| 5 | 384 | 165 | 1,901 | 11.5 |
| 6 | 384 | 164 | 1,908 | 11.6 |
| 7 | 384 | 164 | 1,911 | 11.6 |
| 8 | 528 | 225 | 2,635 | 11.7 |

### NG+6

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 116,094 dps · 1.2s / 189s · 37.3 / 4.3 hits | 120,104 dps · 1.2s / 190s · 27.6 / 3.8 hits | 124,495 dps · 1.2s / 190s · 27.8 / 4.7 hits | 129,184 dps · 1.3s / 190s · 23.1 / 3.6 hits | 135,126 dps · 1.3s / 190s · 17.7 / 1.9 hits | 140,254 dps · 1.6s / 191s · 18.7 / 2.1 hits | 144,865 dps · 1.4s / 191s · 21.7 / 2.5 hits | 149,530 dps · 1.9s / 263s · 15.2 / 1 hits |
| Slicey: twin daggers | 119,512 dps · 1.2s / 184s · 32 / 3.7 hits | 123,922 dps · 1.1s / 184s · 23.7 / 3.3 hits | 128,818 dps · 1.1s / 183s · 23.8 / 4 hits | 134,062 dps · 1.3s / 183s · 19.9 / 3.1 hits | 141,172 dps · 1.2s / 182s · 15.2 / 1.6 hits | 147,013 dps · 1.6s / 182s · 16.1 / 1.8 hits | 152,240 dps · 1.4s / 182s · 18.6 / 2.2 hits | 157,547 dps · 1.8s / 250s · 13.1 / 0.9 hits ⚠1-shot |
| Quality: greatsword + shield | 104,843 dps · 1.4s / 210s · 40 / 4.6 hits | 108,653 dps · 1.3s / 210s · 29.6 / 4.1 hits | 112,959 dps · 1.3s / 209s · 29.7 / 5 hits | 117,498 dps · 1.4s / 209s · 24.8 / 3.8 hits | 123,506 dps · 1.4s / 208s · 19 / 2 hits | 128,627 dps · 1.8s / 208s · 20.1 / 2.3 hits | 133,253 dps · 1.5s / 208s · 23.2 / 2.7 hits | 138,335 dps · 2.1s / 284s · 16.3 / 1.1 hits |
| Bow (Slicey) | 64,773 dps · 2.2s / 340s · 31.8 / 3.6 hits | 67,042 dps · 2.1s / 340s · 23.6 / 3.2 hits | 69,573 dps · 2.1s / 340s · 23.7 / 4 hits | 72,234 dps · 2.3s / 340s · 19.8 / 3 hits | 75,674 dps · 2.3s / 340s · 15.1 / 1.6 hits | 79,063 dps · 2.9s / 339s · 16 / 1.8 hits | 81,735 dps · 2.5s / 339s · 18.5 / 2.1 hits | 84,444 dps · 3.4s / 466s · 13 / 0.9 hits ⚠1-shot |
| Crossbow (Bonk) | 41,930 dps · 3.4s / 524s · 37.3 / 4.3 hits | 43,414 dps · 3.2s / 524s · 27.6 / 3.8 hits | 45,060 dps · 3.2s / 524s · 27.8 / 4.7 hits | 46,807 dps · 3.6s / 524s · 23.1 / 3.6 hits | 49,060 dps · 3.6s / 524s · 17.7 / 1.9 hits | 50,993 dps · 4.5s / 525s · 18.7 / 2.1 hits | 52,731 dps · 3.9s / 525s · 21.7 / 2.5 hits | 54,495 dps · 5.2s / 722s · 15.2 / 1 hits |
| Brain caster: staff spells | 10,745 dps · 13.4s / 2,047s · 31.8 / 3.6 hits | 11,055 dps · 12.7s / 2,059s · 23.6 / 3.2 hits | 11,409 dps · 12.6s / 2,071s · 23.7 / 4 hits | 11,771 dps · 14.4s / 2,085s · 19.8 / 3 hits | 12,226 dps · 14.3s / 2,104s · 15.1 / 1.6 hits | 12,617 dps · 18.1s / 2,123s · 16 / 1.8 hits | 12,967 dps · 15.9s / 2,136s · 18.5 / 2.1 hits | 13,337 dps · 21.3s / 2,950s · 13 / 0.9 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 21,806 dps · 6.6s / 1,009s · 31.8 / 3.6 hits | 22,451 dps · 6.3s / 1,014s · 23.6 / 3.2 hits | 23,202 dps · 6.2s / 1,018s · 23.7 / 4 hits | 23,966 dps · 7.1s / 1,024s · 19.8 / 3 hits | 24,945 dps · 7s / 1,031s · 15.1 / 1.6 hits | 25,776 dps · 8.8s / 1,039s · 16 / 1.8 hits | 26,510 dps · 7.8s / 1,045s · 18.5 / 2.1 hits | 27,298 dps · 10.4s / 1,441s · 13 / 0.9 hits ⚠1-shot |
| Prayer caster: talisman spells | 10,183 dps · 14.1s / 2,160s · 32 / 3.7 hits | 10,548 dps · 13.3s / 2,158s · 23.7 / 3.3 hits | 10,920 dps · 13.2s / 2,164s · 23.8 / 4 hits | 11,315 dps · 15s / 2,169s · 19.9 / 3.1 hits | 11,816 dps · 14.8s / 2,176s · 15.2 / 1.6 hits | 12,248 dps · 18.6s / 2,187s · 16.1 / 1.8 hits | 12,635 dps · 16.3s / 2,192s · 18.6 / 2.2 hits | 13,032 dps · 21.8s / 3,019s · 13.1 / 0.9 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 9,709 + weapon 1,037 · Z2 Meteor, Void Rift, Frost Lance; spells 9,989 + weapon 1,066 · Z3 Meteor, Void Rift, Frost Lance; spells 10,318 + weapon 1,092 · Z4 Meteor, Void Rift, Frost Lance; spells 10,649 + weapon 1,122 · Z5 Meteor, Void Rift, Frost Lance; spells 11,074 + weapon 1,152 · Z6 Meteor, Void Rift, Frost Lance; spells 11,435 + weapon 1,183 · Z7 Meteor, Void Rift, Frost Lance; spells 11,754 + weapon 1,214 · Z8 Meteor, Void Rift, Frost Lance; spells 12,097 + weapon 1,240
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 20,769 + weapon 1,037 · Z2 Meteor, Void Rift, Frost Lance; spells 21,385 + weapon 1,066 · Z3 Meteor, Void Rift, Frost Lance; spells 22,111 + weapon 1,092 · Z4 Meteor, Void Rift, Frost Lance; spells 22,844 + weapon 1,122 · Z5 Meteor, Void Rift, Frost Lance; spells 23,793 + weapon 1,152 · Z6 Meteor, Void Rift, Frost Lance; spells 24,594 + weapon 1,183 · Z7 Meteor, Void Rift, Frost Lance; spells 25,297 + weapon 1,214 · Z8 Meteor, Void Rift, Frost Lance; spells 26,059 + weapon 1,240
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 4,584 + weapon 5,599 · Z2 Sunray, Purify; spells 4,719 + weapon 5,829 · Z3 Sunray, Purify; spells 4,878 + weapon 6,042 · Z4 Sunray, Purify; spells 5,039 + weapon 6,276 · Z5 Sunray, Purify; spells 5,247 + weapon 6,569 · Z6 Sunray, Purify; spells 5,423 + weapon 6,826 · Z7 Sunray, Purify; spells 5,577 + weapon 7,058 · Z8 Sunray, Purify; spells 5,744 + weapon 7,288
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 432 | 184 | 2,160 | 11.7 |
| 2 | 432 | 184 | 2,158 | 11.7 |
| 3 | 432 | 183 | 2,164 | 11.8 |
| 4 | 432 | 183 | 2,169 | 11.8 |
| 5 | 432 | 182 | 2,176 | 11.9 |
| 6 | 432 | 182 | 2,187 | 12 |
| 7 | 432 | 182 | 2,192 | 12 |
| 8 | 594 | 250 | 3,019 | 12.1 |

### NG+7

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 153,949 dps · 1.3s / 213s · 45.1 / 5.1 hits | 158,719 dps · 1.2s / 213s · 33.2 / 4.6 hits | 163,528 dps · 1.2s / 213s · 33.3 / 5.6 hits | 168,714 dps · 1.3s / 214s · 27.5 / 4.2 hits | 175,160 dps · 1.4s / 214s · 20.9 / 2.2 hits | 181,064 dps · 1.7s / 214s · 22 / 2.5 hits | 187,995 dps · 1.5s / 214s · 25.4 / 2.9 hits | 193,123 dps · 1.9s / 294s · 17.7 / 1.2 hits |
| Slicey: twin daggers | 162,551 dps · 1.2s / 202s · 38.8 / 4.4 hits | 168,012 dps · 1.1s / 201s · 28.6 / 3.9 hits | 173,569 dps · 1.1s / 201s · 28.6 / 4.8 hits | 179,922 dps · 1.3s / 200s · 23.7 / 3.7 hits | 187,605 dps · 1.3s / 200s · 18 / 1.9 hits | 194,602 dps · 1.6s / 199s · 19 / 2.2 hits | 200,895 dps · 1.4s / 200s · 21.9 / 2.5 hits | 206,866 dps · 1.8s / 275s · 15.3 / 1.1 hits |
| Quality: greatsword + shield | 142,781 dps · 1.4s / 229s · 48.4 / 5.5 hits | 147,686 dps · 1.3s / 229s · 35.7 / 4.9 hits | 152,787 dps · 1.3s / 228s · 35.7 / 6 hits | 158,150 dps · 1.4s / 228s · 29.6 / 4.6 hits | 165,206 dps · 1.4s / 227s · 22.5 / 2.4 hits | 171,579 dps · 1.8s / 226s · 23.7 / 2.7 hits | 177,356 dps · 1.6s / 227s · 27.3 / 3.2 hits | 182,803 dps · 2.1s / 311s · 19 / 1.3 hits |
| Bow (Slicey) | 86,998 dps · 2.3s / 377s · 38.7 / 4.4 hits | 89,778 dps · 2.1s / 377s · 28.5 / 3.9 hits | 92,627 dps · 2.1s / 377s · 28.5 / 4.8 hits | 95,643 dps · 2.4s / 377s · 23.6 / 3.6 hits | 99,486 dps · 2.4s / 377s · 17.9 / 1.9 hits | 102,983 dps · 3s / 377s · 18.9 / 2.1 hits | 106,153 dps · 2.6s / 379s · 21.8 / 2.5 hits | 109,160 dps · 3.4s / 521s · 15.2 / 1 hits |
| Crossbow (Bonk) | 56,160 dps · 3.5s / 583s · 45.1 / 5.1 hits | 57,972 dps · 3.2s / 583s · 33.2 / 4.6 hits | 59,820 dps · 3.3s / 583s · 33.3 / 5.6 hits | 61,793 dps · 3.6s / 583s · 27.5 / 4.2 hits | 64,303 dps · 3.7s / 583s · 20.9 / 2.2 hits | 66,591 dps · 4.6s / 583s · 22 / 2.5 hits | 69,145 dps · 4s / 581s · 25.4 / 2.9 hits | 71,124 dps · 5.3s / 799s · 17.7 / 1.2 hits |
| Brain caster: staff spells | 13,670 dps · 14.5s / 2,397s · 38.7 / 4.4 hits | 14,046 dps · 13.4s / 2,408s · 28.5 / 3.9 hits | 14,429 dps · 13.7s / 2,418s · 28.5 / 4.8 hits | 14,816 dps · 15.2s / 2,432s · 23.6 / 3.6 hits | 15,279 dps · 15.6s / 2,454s · 17.9 / 1.9 hits | 15,717 dps · 19.5s / 2,470s · 18.9 / 2.1 hits | 16,130 dps · 17.3s / 2,492s · 21.8 / 2.5 hits | 16,505 dps · 22.7s / 3,444s · 15.2 / 1 hits |
| Brain caster: S staff (Archmagister's Rod) | 27,993 dps · 7.1s / 1,170s · 38.7 / 4.4 hits | 28,793 dps · 6.5s / 1,174s · 28.5 / 3.9 hits | 29,605 dps · 6.7s / 1,179s · 28.5 / 4.8 hits | 30,423 dps · 7.4s / 1,184s · 23.6 / 3.6 hits | 31,412 dps · 7.6s / 1,194s · 17.9 / 1.9 hits | 32,349 dps · 9.5s / 1,200s · 18.9 / 2.1 hits | 33,233 dps · 8.4s / 1,210s · 21.8 / 2.5 hits | 34,022 dps · 11s / 1,671s · 15.2 / 1 hits |
| Prayer caster: talisman spells | 13,403 dps · 14.8s / 2,445s · 38.8 / 4.4 hits | 13,809 dps · 13.6s / 2,449s · 28.6 / 3.9 hits | 14,219 dps · 13.9s / 2,454s · 28.6 / 4.8 hits | 14,655 dps · 15.4s / 2,459s · 23.7 / 3.7 hits | 15,196 dps · 15.6s / 2,467s · 18 / 1.9 hits | 15,694 dps · 19.6s / 2,474s · 19 / 2.2 hits | 16,148 dps · 17.3s / 2,489s · 21.9 / 2.5 hits | 16,577 dps · 22.6s / 3,429s · 15.3 / 1.1 hits |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 12,399 + weapon 1,271 · Z2 Meteor, Void Rift, Frost Lance; spells 12,748 + weapon 1,298 · Z3 Meteor, Void Rift, Frost Lance; spells 13,100 + weapon 1,329 · Z4 Meteor, Void Rift, Frost Lance; spells 13,454 + weapon 1,361 · Z5 Meteor, Void Rift, Frost Lance; spells 13,880 + weapon 1,399 · Z6 Meteor, Void Rift, Frost Lance; spells 14,286 + weapon 1,432 · Z7 Meteor, Void Rift, Frost Lance; spells 14,671 + weapon 1,459 · Z8 Meteor, Void Rift, Frost Lance; spells 15,012 + weapon 1,493
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 26,721 + weapon 1,271 · Z2 Meteor, Void Rift, Frost Lance; spells 27,495 + weapon 1,298 · Z3 Meteor, Void Rift, Frost Lance; spells 28,276 + weapon 1,329 · Z4 Meteor, Void Rift, Frost Lance; spells 29,062 + weapon 1,361 · Z5 Meteor, Void Rift, Frost Lance; spells 30,013 + weapon 1,399 · Z6 Meteor, Void Rift, Frost Lance; spells 30,917 + weapon 1,432 · Z7 Meteor, Void Rift, Frost Lance; spells 31,774 + weapon 1,459 · Z8 Meteor, Void Rift, Frost Lance; spells 32,530 + weapon 1,493
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 5,889 + weapon 7,514 · Z2 Sunray, Purify; spells 6,059 + weapon 7,750 · Z3 Sunray, Purify; spells 6,230 + weapon 7,989 · Z4 Sunray, Purify; spells 6,403 + weapon 8,252 · Z5 Sunray, Purify; spells 6,611 + weapon 8,585 · Z6 Sunray, Purify; spells 6,809 + weapon 8,885 · Z7 Sunray, Purify; spells 6,997 + weapon 9,152 · Z8 Sunray, Purify; spells 7,162 + weapon 9,415
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 480 | 202 | 2,445 | 12.1 |
| 2 | 480 | 201 | 2,449 | 12.2 |
| 3 | 480 | 201 | 2,454 | 12.2 |
| 4 | 480 | 200 | 2,459 | 12.3 |
| 5 | 480 | 200 | 2,467 | 12.3 |
| 6 | 480 | 199 | 2,474 | 12.4 |
| 7 | 480 | 200 | 2,492 | 12.5 |
| 8 | 660 | 275 | 3,444 | 12.5 |

### NG+10

| Build | Z1 | Z2 | Z3 | Z4 | Z5 | Z6 | Z7 | Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bonk: greathammer (2H) | 296,804 dps · 1.6s / 262s · 24.7 / 2.8 hits | 302,935 dps · 1.4s / 262s · 18 / 2.5 hits | 308,975 dps · 1.5s / 262s · 18 / 3 hits | 316,149 dps · 1.6s / 263s · 14.7 / 2.3 hits | 324,319 dps · 1.7s / 263s · 11 / 1.2 hits | 331,537 dps · 2.1s / 264s · 11.5 / 1.3 hits | 338,073 dps · 1.9s / 264s · 13.2 / 1.5 hits | 344,815 dps · 2.4s / 376s · 9.1 / 0.6 hits ⚠1-shot |
| Slicey: twin daggers | 334,396 dps · 1.4s / 232s · 21.3 / 2.4 hits | 342,106 dps · 1.3s / 232s · 15.6 / 2.1 hits | 349,553 dps · 1.3s / 232s · 15.5 / 2.6 hits | 358,788 dps · 1.4s / 231s · 12.7 / 2 hits | 369,491 dps · 1.5s / 231s · 9.5 / 1 hits | 378,861 dps · 1.8s / 231s · 10 / 1.1 hits | 387,313 dps · 1.6s / 231s · 11.4 / 1.3 hits | 396,663 dps · 2.1s / 327s · 7.9 / 0.5 hits ⚠1-shot |
| Quality: greatsword + shield | 303,025 dps · 1.6s / 256s · 26.6 / 3 hits | 310,503 dps · 1.4s / 256s · 19.4 / 2.7 hits | 317,464 dps · 1.4s / 255s · 19.4 / 3.3 hits | 326,513 dps · 1.6s / 254s · 15.9 / 2.4 hits | 337,097 dps · 1.6s / 253s · 11.9 / 1.3 hits | 346,361 dps · 2s / 253s · 12.4 / 1.4 hits | 354,784 dps · 1.8s / 252s · 14.3 / 1.6 hits | 363,207 dps · 2.3s / 357s · 9.8 / 0.7 hits ⚠1-shot |
| Bow (Slicey) | 172,500 dps · 2.7s / 450s · 21.3 / 2.4 hits | 176,306 dps · 2.5s / 450s · 15.5 / 2.1 hits | 179,946 dps · 2.5s / 450s · 15.5 / 2.6 hits | 184,453 dps · 2.8s / 450s · 12.7 / 2 hits | 189,634 dps · 2.9s / 450s · 9.5 / 1 hits | 194,197 dps · 3.6s / 450s · 9.9 / 1.1 hits | 198,347 dps · 3.2s / 450s · 11.4 / 1.3 hits | 202,549 dps · 4.2s / 640s · 7.9 / 0.5 hits ⚠1-shot |
| Crossbow (Bonk) | 112,494 dps · 4.2s / 690s · 24.7 / 2.8 hits | 115,003 dps · 3.8s / 690s · 18 / 2.5 hits | 117,417 dps · 3.9s / 690s · 18 / 3 hits | 120,399 dps · 4.3s / 690s · 14.7 / 2.3 hits | 123,836 dps · 4.4s / 690s · 11 / 1.2 hits | 126,858 dps · 5.5s / 690s · 11.5 / 1.3 hits | 129,597 dps · 4.8s / 689s · 13.2 / 1.5 hits | 132,386 dps · 6.4s / 980s · 9.1 / 0.6 hits ⚠1-shot |
| Brain caster: staff spells | 23,943 dps · 19.8s / 3,242s · 21.3 / 2.4 hits | 24,381 dps · 17.9s / 3,254s · 15.5 / 2.1 hits | 24,794 dps · 18.4s / 3,267s · 15.5 / 2.6 hits | 25,294 dps · 20.5s / 3,283s · 12.7 / 2 hits | 25,844 dps · 21s / 3,304s · 9.5 / 1 hits | 26,345 dps · 26.5s / 3,320s · 9.9 / 1.1 hits | 26,805 dps · 23.4s / 3,333s · 11.4 / 1.3 hits | 27,266 dps · 30.9s / 4,757s · 7.9 / 0.5 hits ⚠1-shot |
| Brain caster: S staff (Archmagister's Rod) | 49,871 dps · 9.5s / 1,556s · 21.3 / 2.4 hits | 50,794 dps · 8.6s / 1,562s · 15.5 / 2.1 hits | 51,665 dps · 8.8s / 1,568s · 15.5 / 2.6 hits | 52,740 dps · 9.8s / 1,575s · 12.7 / 2 hits | 53,920 dps · 10.1s / 1,584s · 9.5 / 1 hits | 54,995 dps · 12.7s / 1,591s · 9.9 / 1.1 hits | 55,975 dps · 11.2s / 1,596s · 11.4 / 1.3 hits | 56,957 dps · 14.8s / 2,277s · 7.9 / 0.5 hits ⚠1-shot |
| Prayer caster: talisman spells | 25,381 dps · 18.7s / 3,058s · 21.3 / 2.4 hits | 25,907 dps · 16.9s / 3,063s · 15.6 / 2.1 hits | 26,411 dps · 17.3s / 3,067s · 15.5 / 2.6 hits | 27,022 dps · 19.2s / 3,073s · 12.7 / 2 hits | 27,720 dps · 19.6s / 3,081s · 9.5 / 1 hits | 28,336 dps · 24.6s / 3,087s · 10 / 1.1 hits | 28,972 dps · 21.7s / 3,084s · 11.4 / 1.3 hits | 29,544 dps · 28.5s / 4,390s · 7.9 / 0.5 hits ⚠1-shot |

- Brain caster: staff spells: Z1 Meteor, Void Rift, Frost Lance; spells 21,858 + weapon 2,085 · Z2 Meteor, Void Rift, Frost Lance; spells 22,254 + weapon 2,128 · Z3 Meteor, Void Rift, Frost Lance; spells 22,629 + weapon 2,165 · Z4 Meteor, Void Rift, Frost Lance; spells 23,092 + weapon 2,203 · Z5 Meteor, Void Rift, Frost Lance; spells 23,598 + weapon 2,246 · Z6 Meteor, Void Rift, Frost Lance; spells 24,061 + weapon 2,284 · Z7 Meteor, Void Rift, Frost Lance; spells 24,483 + weapon 2,322 · Z8 Meteor, Void Rift, Frost Lance; spells 24,906 + weapon 2,361
- Brain caster: S staff (Archmagister's Rod): Z1 Meteor, Void Rift, Frost Lance; spells 47,786 + weapon 2,085 · Z2 Meteor, Void Rift, Frost Lance; spells 48,667 + weapon 2,128 · Z3 Meteor, Void Rift, Frost Lance; spells 49,500 + weapon 2,165 · Z4 Meteor, Void Rift, Frost Lance; spells 50,537 + weapon 2,203 · Z5 Meteor, Void Rift, Frost Lance; spells 51,673 + weapon 2,246 · Z6 Meteor, Void Rift, Frost Lance; spells 52,711 + weapon 2,284 · Z7 Meteor, Void Rift, Frost Lance; spells 53,653 + weapon 2,322 · Z8 Meteor, Void Rift, Frost Lance; spells 54,596 + weapon 2,361
- Prayer caster: talisman spells: Z1 Sunray, Purify; spells 10,505 + weapon 14,876 · Z2 Sunray, Purify; spells 10,697 + weapon 15,210 · Z3 Sunray, Purify; spells 10,880 + weapon 15,531 · Z4 Sunray, Purify; spells 11,107 + weapon 15,915 · Z5 Sunray, Purify; spells 11,356 + weapon 16,364 · Z6 Sunray, Purify; spells 11,583 + weapon 16,753 · Z7 Sunray, Purify; spells 11,789 + weapon 17,183 · Z8 Sunray, Purify; spells 11,996 + weapon 17,549
- Decent gems (two in each build's weapon or casting tool; perks, level, roll): Z1 3× Lv 48 -1% · Z2 3× Lv 48 -1% · Z3 3× Lv 48 -1% · Z4 3× Lv 48 -1% · Z5 3× Lv 48 -1% · Z6 3× Lv 48 -1% · Z7 3× Lv 48 -1% · Z8 3× Lv 48 -1%. Families: Bonk: greathammer (2H) Ember + Brutal + Rime; Slicey: twin daggers Ember + Brutal + Rime; Quality: greatsword + shield Ember + Brutal + Rime; Bow (Slicey) Ember + Brutal + Rime; Crossbow (Bonk) Ember + Brutal + Rime; Brain caster: staff spells (casting tool) Vigor + Quicksilver + Tempo; Brain caster: S staff (Archmagister's Rod) (casting tool) Vigor + Quicksilver + Tempo; Prayer caster: talisman spells (casting tool) Vigor + Quicksilver + Tempo.

Boss time-to-kill across the builds (seconds):

| Zone | Median | Fastest | Slowest | Slowest ÷ fastest |
| --- | --- | --- | --- | --- |
| 1 | 570 | 232 | 3,242 | 14 |
| 2 | 570 | 232 | 3,254 | 14 |
| 3 | 570 | 232 | 3,267 | 14.1 |
| 4 | 570 | 231 | 3,283 | 14.2 |
| 5 | 570 | 231 | 3,304 | 14.3 |
| 6 | 570 | 231 | 3,320 | 14.4 |
| 7 | 570 | 231 | 3,333 | 14.4 |
| 8 | 810 | 327 | 4,757 | 14.5 |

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
| NG+1 | 1 | L84 | 882 | 945 | 1.1 | 679 | 45 | 15.1 | 0.54 | 1.15 |  |
| NG+1 | 2 | L90 | 1,365 | 1,348 | 1 | 706 | 62 | 11.3 | 0.5 | 0.86 |  |
| NG+1 | 3 | L96 | 1,734 | 2,110 | 1.2 | 732 | 60 | 12.1 | 0.62 | 0.92 |  |
| NG+1 | 4 | L105 | 2,053 | 2,705 | 1.3 | 772 | 60 | 12.9 | 0.67 | 0.98 |  |
| NG+1 | 5 | L117 | 2,493 | 2,986 | 1.2 | 812 | 69 | 11.8 | 0.61 | 0.9 |  |
| NG+1 | 6 | L127 | 3,142 | 4,207 | 1.3 | 851 | 73 | 11.6 | 0.68 | 0.88 |  |
| NG+1 | 7 | L134 | 3,612 | 3,819 | 1.1 | 877 | 61 | 14.4 | 0.54 | 1.1 |  |
| NG+1 | 8 | L142 | 4,129 | 5,455 | 1.3 | 916 | 86 | 10.7 | 0.67 | 0.82 |  |
| NG+2 | 1 | L149 | 5,066 | 7,539 | 1.5 | 942 | 56 | 16.8 | 0.75 | 1.28 |  |
| NG+2 | 2 | L155 | 8,317 | 10,869 | 1.3 | 969 | 79 | 12.3 | 0.66 | 0.94 |  |
| NG+2 | 3 | L162 | 10,151 | 13,000 | 1.3 | 995 | 81 | 12.2 | 0.65 | 0.93 |  |
| NG+2 | 4 | L171 | 11,531 | 15,777 | 1.4 | 1,034 | 85 | 12.2 | 0.69 | 0.93 |  |
| NG+2 | 5 | L184 | 13,302 | 18,628 | 1.4 | 1,073 | 104 | 10.4 | 0.71 | 0.79 |  |
| NG+2 | 6 | L194 | 14,937 | 26,417 | 1.8 | 1,112 | 115 | 9.7 | 0.9 | 0.74 |  |
| NG+2 | 7 | L202 | 16,498 | 25,968 | 1.6 | 1,152 | 98 | 11.8 | 0.8 | 0.9 |  |
| NG+2 | 8 | L210 | 18,389 | 37,791 | 2.1 | 1,178 | 146 | 8.1 | 1.04 | 0.62 |  |
| NG+3 | 1 | L217 | 22,225 | 38,297 | 1.7 | 1,204 | 61 | 19.6 | 0.87 | 1.5 |  |
| NG+3 | 2 | L225 | 25,139 | 34,867 | 1.4 | 1,243 | 90 | 13.8 | 0.7 | 1.06 |  |
| NG+3 | 3 | L232 | 28,306 | 37,391 | 1.3 | 1,269 | 97 | 13.1 | 0.67 | 1 |  |
| NG+3 | 4 | L242 | 30,358 | 42,092 | 1.4 | 1,309 | 102 | 12.9 | 0.7 | 0.98 |  |
| NG+3 | 5 | L255 | 32,853 | 46,204 | 1.4 | 1,361 | 128 | 10.6 | 0.71 | 0.81 |  |
| NG+3 | 6 | L266 | 35,178 | 59,716 | 1.7 | 1,400 | 146 | 9.6 | 0.86 | 0.73 |  |
| NG+3 | 7 | L275 | 37,388 | 55,198 | 1.5 | 1,439 | 130 | 11.1 | 0.75 | 0.85 |  |
| NG+3 | 8 | L283 | 39,574 | 74,649 | 1.9 | 1,466 | 199 | 7.4 | 0.96 | 0.56 |  |
| NG+4 | 1 | L291 | 43,848 | 72,748 | 1.7 | 1,505 | 70 | 21.6 | 0.84 | 1.65 |  |
| NG+4 | 2 | L299 | 48,755 | 66,591 | 1.4 | 1,531 | 104 | 14.8 | 0.69 | 1.13 |  |
| NG+4 | 3 | L306 | 53,798 | 69,315 | 1.3 | 1,555 | 113 | 13.7 | 0.65 | 1.05 |  |
| NG+4 | 4 | L317 | 57,195 | 80,172 | 1.4 | 1,588 | 120 | 13.2 | 0.71 | 1.01 |  |
| NG+4 | 5 | L332 | 61,142 | 85,296 | 1.4 | 1,642 | 153 | 10.8 | 0.71 | 0.82 |  |
| NG+4 | 6 | L343 | 64,788 | 112,832 | 1.7 | 1,675 | 173 | 9.7 | 0.88 | 0.74 |  |
| NG+4 | 7 | L352 | 67,897 | 101,603 | 1.5 | 1,707 | 152 | 11.3 | 0.76 | 0.86 |  |
| NG+4 | 8 | L360 | 71,098 | 140,276 | 2 | 1,729 | 230 | 7.5 | 1 | 0.57 |  |
| NG+5 | 1 | L369 | 74,305 | 104,531 | 1.4 | 1,762 | 69 | 25.6 | 0.71 | 1.96 |  |
| NG+5 | 2 | L377 | 77,458 | 98,782 | 1.3 | 1,784 | 105 | 16.9 | 0.65 | 1.29 |  |
| NG+5 | 3 | L385 | 80,496 | 104,146 | 1.3 | 1,816 | 118 | 15.4 | 0.66 | 1.18 |  |
| NG+5 | 4 | L396 | 84,251 | 119,197 | 1.4 | 1,849 | 122 | 15.1 | 0.72 | 1.15 |  |
| NG+5 | 5 | L411 | 88,662 | 126,201 | 1.4 | 1,903 | 153 | 12.5 | 0.72 | 0.95 |  |
| NG+5 | 6 | L424 | 93,560 | 161,946 | 1.7 | 1,936 | 170 | 11.4 | 0.88 | 0.87 |  |
| NG+5 | 7 | L433 | 97,144 | 148,514 | 1.5 | 1,969 | 146 | 13.4 | 0.77 | 1.03 |  |
| NG+5 | 8 | L443 | 101,105 | 202,940 | 2 | 2,001 | 224 | 8.9 | 1.02 | 0.68 |  |
| NG+6 | 1 | L452 | 104,843 | 144,031 | 1.4 | 2,034 | 66 | 30.8 | 0.7 | 2.35 |  |
| NG+6 | 2 | L461 | 108,653 | 140,775 | 1.3 | 2,067 | 101 | 20.4 | 0.66 | 1.55 |  |
| NG+6 | 3 | L470 | 112,959 | 144,274 | 1.3 | 2,089 | 114 | 18.3 | 0.65 | 1.4 |  |
| NG+6 | 4 | L482 | 117,498 | 169,320 | 1.4 | 2,132 | 118 | 18 | 0.73 | 1.37 |  |
| NG+6 | 5 | L499 | 123,506 | 174,956 | 1.4 | 2,185 | 149 | 14.7 | 0.72 | 1.12 |  |
| NG+6 | 6 | L512 | 128,627 | 227,918 | 1.8 | 2,228 | 166 | 13.5 | 0.9 | 1.03 |  |
| NG+6 | 7 | L522 | 133,253 | 205,663 | 1.5 | 2,259 | 143 | 15.8 | 0.78 | 1.2 |  |
| NG+6 | 8 | L532 | 138,335 | 284,380 | 2.1 | 2,291 | 220 | 10.4 | 1.04 | 0.79 |  |
| NG+7 | 1 | L541 | 142,781 | 197,837 | 1.4 | 2,322 | 62 | 37.3 | 0.7 | 2.85 |  |
| NG+7 | 2 | L551 | 147,686 | 188,309 | 1.3 | 2,353 | 96 | 24.6 | 0.65 | 1.87 |  |
| NG+7 | 3 | L560 | 152,787 | 198,134 | 1.3 | 2,373 | 108 | 22 | 0.66 | 1.68 |  |
| NG+7 | 4 | L572 | 158,150 | 225,090 | 1.4 | 2,414 | 112 | 21.5 | 0.72 | 1.64 |  |
| NG+7 | 5 | L589 | 165,206 | 237,658 | 1.4 | 2,464 | 142 | 17.4 | 0.73 | 1.33 |  |
| NG+7 | 6 | L603 | 171,579 | 306,890 | 1.8 | 2,504 | 158 | 15.8 | 0.91 | 1.21 |  |
| NG+7 | 7 | L614 | 177,356 | 278,833 | 1.6 | 2,533 | 137 | 18.5 | 0.8 | 1.41 |  |
| NG+7 | 8 | L624 | 182,803 | 375,378 | 2.1 | 2,563 | 211 | 12.1 | 1.04 | 0.93 |  |
| NG+10 | 1 | L839 | 303,025 | 473,353 | 1.6 | 3,151 | 154 | 20.5 | 0.79 | 1.56 |  |
| NG+10 | 2 | L850 | 310,503 | 436,864 | 1.4 | 3,176 | 238 | 13.4 | 0.71 | 1.02 |  |
| NG+10 | 3 | L861 | 317,464 | 457,129 | 1.4 | 3,209 | 269 | 11.9 | 0.73 | 0.91 |  |
| NG+10 | 4 | L876 | 326,513 | 517,973 | 1.6 | 3,242 | 282 | 11.5 | 0.8 | 0.88 |  |
| NG+10 | 5 | L896 | 337,097 | 543,332 | 1.6 | 3,291 | 357 | 9.2 | 0.82 | 0.7 |  |
| NG+10 | 6 | L912 | 346,361 | 697,296 | 2 | 3,331 | 400 | 8.3 | 1.02 | 0.63 |  |
| NG+10 | 7 | L924 | 354,784 | 627,854 | 1.8 | 3,354 | 347 | 9.7 | 0.9 | 0.74 |  |
| NG+10 | 8 | L937 | 363,207 | 842,875 | 2.3 | 3,386 | 540 | 6.3 | 1.18 | 0.48 | ⚠ survives 2.1× fewer hits |

