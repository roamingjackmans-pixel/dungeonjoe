# Weapon damage by stat profile (generated)

Written by `npm run balance:scaling` (tests/sim/scaling.sim.ts, D473) from the live data and the player code: do not edit by hand.

Each table lists every weapon whose scaling uses only that profile's stats (a weapon that also scales with any other stat is left out), that a player with those stats can wield at **item level 50**, **Epic (purple, ×1.2 damage)**, +0, no affixes and no gems. Weapons are the 25 classes and every scaling variant a drop can have (D319: Blessed, Arcane, Keen, Heavy…; not the two starting-only ones).

- **(P) and (S)** are the class's primary and secondary stat boosts (×1.25 and ×1.15 on that stat's scaling, `statBoosts`). Each profile is played by the class whose primary and secondary they are; its other stats stay at that class's start. A stat with neither mark has no boost.
- **Level 50** is the weapon's item level. A character's level is its stat total − 47, so these stat lines are characters of level 273 or more, and character level does not enter damage; item level sets the weapon's base damage (×23.05 at 50) and its primary requirement.
- **Needs** are the requirements at item level 50 (the primary stat climbs with item level, to at most 90). A weapon is listed if they are met in one grip or the other (two-handing counts Bonk ×1.5 for them, D80), in the grip that hits harder; one that scales right but asks too much is named under its table.
- **Per hit** is the first light attack on one target (all its damage types; a Bow's full charge in brackets); **Avg hit** the light combo's average; **Burst** and **Sustained DPS** as in docs/balance/report.md §4 (sustained: swing until the stamina bar is empty, wait, refill). **Skills**: the listed damage multipliers × the weapon's power, one use on one target; utility skills are left out. Sorted by Per hit.
- Staffs and talismans are casting tools, not weapons: their damage is their spells (report §4), so they are not listed.

## (P) Bonk 300, Slicey 20

Played by the Brute. 15 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Club | Bonk (P) A | Bonk 43 | 2H | 25,707 | 28,243 | 34,725 | 12,045 | Bonk 52,464, Wild Swing 34,101 |
| 2 | Colossal Sword | Bonk (P) S · Slicey E | Bonk 54 · Slicey 8 | 2H | 22,294 | 26,827 | 26,113 | 8,445 | Guillotine 57,964, Stomp 17,835, Charged Swing 89,175 |
| 3 | Greathammer | Bonk (P) S | Bonk 55 | 2H | 21,623 | 25,227 | 22,625 | 7,236 | Earthshaker 54,058, Meteor Lunge 61,429 |
| 4 | Greataxe | Bonk (P) A | Bonk 53 | 2H | 16,290 | 17,662 | 19,473 | 5,922 | Cleave Spin 28,330, Execute 26,560 |
| 5 | Mace | Bonk (P) A · Slicey D | Bonk 46 · Slicey 3 | 2H | 16,184 | 17,863 | 22,593 | 7,693 | Holy Smite 30,536, Consecrate 27,482, Judgment 24,428 |
| 6 | Keen Colossal Sword | Bonk (P) B · Slicey C | Bonk 53 · Slicey 8 | 2H | 15,981 | 19,230 | 18,718 | 6,054 | Guillotine 41,550, Stomp 12,784, Charged Swing 63,922 |
| 7 | Heavy Greatsword | Bonk (P) A · Slicey D | Bonk 44 · Slicey 9 | 2H | 15,529 | 16,888 | 29,781 | 10,524 | Shield Breaker 27,952, Spin Slash 21,741 |
| 8 | Battleaxe | Bonk (P) A · Slicey D | Bonk 46 · Slicey 7 | 2H | 14,458 | 17,087 | 22,152 | 7,420 | Cleave 26,287, Hook 17,525 |
| 9 | Keen Greataxe | Bonk (P) B · Slicey C | Bonk 53 · Slicey 10 | 2H | 14,177 | 15,371 | 16,947 | 5,154 | Cleave Spin 24,656, Execute 23,115 |
| 10 | Greatsword | Bonk (P) B · Slicey B | Bonk 44 · Slicey 9 | 2H | 13,457 | 14,634 | 25,807 | 9,120 | Shield Breaker 24,222, Spin Slash 18,840 |
| 11 | Halberd | Bonk (P) A · Slicey C | Bonk 45 · Slicey 10 | 2H | 13,414 | 14,409 | 19,162 | 6,522 | Moulinet 38,327, Hook Pull 17,689, Vault 22,112 |
| 12 | Keen Greatsword | Bonk (P) C · Slicey A | Bonk 44 · Slicey 9 | 2H | 12,041 | 13,094 | 23,091 | 8,160 | Shield Breaker 21,673, Spin Slash 16,857 |
| 13 | Keen Battleaxe | Bonk (P) C · Slicey B | Bonk 45 · Slicey 7 | 2H | 11,124 | 13,147 | 17,044 | 5,709 | Cleave 20,226, Hook 13,484 |
| 14 | Keen Halberd | Bonk (P) C · Slicey A | Bonk 45 · Slicey 10 | 2H | 10,415 | 11,188 | 14,878 | 5,064 | Moulinet 29,758, Hook Pull 13,735, Vault 17,168 |
| 15 | Crossbow | Bonk (P) B | Bonk 45 | 2H | 10,099 | 10,099 | 10,253 | 3,300 | Piercing Bolt 14,427, Explosive Bolt 12,985, Rapid Fire 36,068 |

Scale right but need more than this profile has: Keen Club (needs Bonk 8 · Slicey 45); Twin Daggers (needs Slicey 49); Rapier (needs Slicey 45); Katana (needs Bonk 7 · Slicey 47); Balanced Katana (needs Bonk 7 · Slicey 47); Bow (needs Slicey 45); Whip (needs Slicey 44); Spear (needs Bonk 8 · Slicey 45); Heavy Spear (needs Bonk 8 · Slicey 45); Keen Spear (needs Bonk 8 · Slicey 45); Twin Axes (needs Bonk 45 · Slicey 45); Chakrams (needs Bonk 6 · Slicey 46); Cestus (needs Slicey 47).

## (P) Slicey 300, Bonk 20

Played by the Duelist. 12 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Katana | Bonk D · Slicey (P) A | Bonk 7 · Slicey 47 | 2H | 14,238 | 15,798 | 34,463 | 11,735 | Iai Slash 40,680, Crescent 22,035 |
| 2 | Keen Club | Bonk B · Slicey (P) C | Bonk 8 · Slicey 45 | 2H | 14,104 | 15,495 | 19,052 | 6,730 | Bonk 28,784, Wild Swing 18,710 |
| 3 | Keen Spear | Bonk E · Slicey (P) S | Bonk 8 · Slicey 45 | 2H | 12,900 | 14,293 | 23,694 | 8,140 | Impale 31,851, Sweep 19,111 |
| 4 | Spear | Bonk B · Slicey (P) A | Bonk 8 · Slicey 45 | 2H | 11,287 | 12,507 | 20,732 | 7,123 | Impale 27,870, Sweep 16,722 |
| 5 | Balanced Katana | Bonk C · Slicey (P) B | Bonk 7 · Slicey 47 | 2H | 11,208 | 12,435 | 27,128 | 9,238 | Iai Slash 32,022, Crescent 17,345 |
| 6 | Cestus | Slicey (P) A | Slicey 47 | 2H | 9,890 | 11,120 | 31,735 | 9,532 | Jab Rush 32,077, Uppercut 25,394 |
| 7 | Rapier | Slicey (P) S | Slicey 45 | 1H | 9,344 | 10,266 | 28,973 | 8,771 | Lunge 22,426, Thousand Cuts 62,296 |
| 8 | Twin Daggers | Slicey (P) S | Slicey 49 | 2H | 8,965 | 10,028 | 38,007 | 12,864 | Shadow Step 47,814, Fan of Knives 13,946, Flurry 95,628 |
| 9 | Bow | Slicey (P) B | Slicey 45 | 2H | 6,171 (11,108) | 11,108 | 11,583 | 4,287 | Volley 30,600, Piercing Shot 12,342, Rain 11,702 |
| 10 | Heavy Spear | Bonk B · Slicey (P) C | Bonk 8 · Slicey 45 | 2H | 5,537 | 6,135 | 10,171 | 3,494 | Impale 13,672, Sweep 8,203 |
| 11 | Whip | Slicey (P) E | Slicey 44 | 1H | 3,579 | 3,829 | 5,887 | 2,350 | Lash 7,635, Crack 5,726, Serpent Coil 17,895 |
| 12 | Chakrams | Bonk C · Slicey (P) B | Bonk 6 · Slicey 46 | 2H | 3,356 | 7,606 | 13,526 | 4,435 | Orbit 26,845, Ring Storm 4,195, Grand Ring 10,906 |

Scale right but need more than this profile has: Greathammer (needs Bonk 55); Greataxe (needs Bonk 53); Keen Greataxe (needs Bonk 53 · Slicey 10); Colossal Sword (needs Bonk 54 · Slicey 8); Keen Colossal Sword (needs Bonk 53 · Slicey 8); Crossbow (needs Bonk 45); Club (needs Bonk 43); Greatsword (needs Bonk 44 · Slicey 9); Heavy Greatsword (needs Bonk 44 · Slicey 9); Keen Greatsword (needs Bonk 44 · Slicey 9); Battleaxe (needs Bonk 46 · Slicey 7); Keen Battleaxe (needs Bonk 45 · Slicey 7); Mace (needs Bonk 46 · Slicey 3); Halberd (needs Bonk 45 · Slicey 10); Keen Halberd (needs Bonk 45 · Slicey 10); Twin Axes (needs Bonk 45 · Slicey 45).

## (P) Bonk 150, (S) Slicey 150

Played by the Berserker. 28 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Keen Club | Bonk (P) B · Slicey (S) C | Bonk 8 · Slicey 45 | 2H | 19,969 | 21,939 | 26,974 | 9,356 | Bonk 40,753, Wild Swing 26,489 |
| 2 | Club | Bonk (P) A | Bonk 43 | 2H | 16,758 | 18,411 | 22,637 | 7,852 | Bonk 34,201, Wild Swing 22,230 |
| 3 | Twin Axes | Bonk (P) A · Slicey (S) B | Bonk 45 · Slicey 45 | 2H | 15,766 | 17,701 | 26,610 | 10,395 | Whirlwind 62,438, Throw 18,731 |
| 4 | Keen Greatsword | Bonk (P) C · Slicey (S) A | Bonk 44 · Slicey 9 | 2H | 15,315 | 16,655 | 29,371 | 10,379 | Shield Breaker 27,567, Spin Slash 21,441 |
| 5 | Colossal Sword | Bonk (P) S · Slicey (S) E | Bonk 54 · Slicey 8 | 2H | 15,257 | 18,360 | 17,871 | 5,780 | Guillotine 39,669, Stomp 12,206, Charged Swing 61,030 |
| 6 | Keen Colossal Sword | Bonk (P) B · Slicey (S) C | Bonk 53 · Slicey 8 | 2H | 14,264 | 17,164 | 16,707 | 5,403 | Guillotine 37,085, Stomp 11,411, Charged Swing 57,054 |
| 7 | Greathammer | Bonk (P) S | Bonk 55 | 2H | 13,989 | 16,321 | 14,637 | 4,682 | Earthshaker 34,973, Meteor Lunge 39,742 |
| 8 | Greatsword | Bonk (P) B · Slicey (S) B | Bonk 44 · Slicey 9 | 2H | 13,319 | 14,484 | 25,542 | 9,026 | Shield Breaker 23,974, Spin Slash 18,646 |
| 9 | Keen Halberd | Bonk (P) C · Slicey (S) A | Bonk 45 · Slicey 10 | 2H | 13,176 | 14,153 | 18,820 | 6,405 | Moulinet 37,645, Hook Pull 17,374, Vault 21,718 |
| 10 | Keen Greataxe | Bonk (P) B · Slicey (S) C | Bonk 53 · Slicey 10 | 2H | 12,654 | 13,720 | 15,127 | 4,600 | Cleave Spin 22,007, Execute 20,631 |
| 11 | Keen Battleaxe | Bonk (P) C · Slicey (S) B | Bonk 45 · Slicey 7 | 2H | 12,469 | 14,736 | 19,105 | 6,399 | Cleave 22,671, Hook 15,114 |
| 12 | Mace | Bonk (P) A · Slicey (S) D | Bonk 46 · Slicey 3 | 2H | 12,184 | 13,448 | 17,009 | 5,791 | Holy Smite 22,989, Consecrate 20,690, Judgment 18,391 |
| 13 | Spear | Bonk (P) B · Slicey (S) A | Bonk 8 · Slicey 45 | 2H | 11,879 | 13,162 | 21,818 | 7,358 | Impale 29,330, Sweep 17,598 |
| 14 | Heavy Greatsword | Bonk (P) A · Slicey (S) D | Bonk 44 · Slicey 9 | 2H | 11,633 | 12,651 | 22,309 | 7,883 | Shield Breaker 20,939, Spin Slash 16,286 |
| 15 | Balanced Katana | Bonk (P) C · Slicey (S) B | Bonk 7 · Slicey 47 | 2H | 11,479 | 12,737 | 27,786 | 9,149 | Iai Slash 32,798, Crescent 17,766 |
| 16 | Halberd | Bonk (P) A · Slicey (S) C | Bonk 45 · Slicey 10 | 2H | 11,130 | 11,956 | 15,898 | 5,411 | Moulinet 31,800, Hook Pull 14,677, Vault 18,346 |
| 17 | Katana | Bonk (P) D · Slicey (S) A | Bonk 7 · Slicey 47 | 2H | 10,903 | 12,097 | 26,390 | 8,690 | Iai Slash 31,150, Crescent 16,873 |
| 18 | Battleaxe | Bonk (P) A · Slicey (S) D | Bonk 46 · Slicey 7 | 2H | 10,885 | 12,864 | 16,677 | 5,586 | Cleave 19,790, Hook 13,194 |
| 19 | Greataxe | Bonk (P) A | Bonk 53 | 2H | 10,619 | 11,514 | 12,694 | 3,861 | Cleave Spin 18,468, Execute 17,314 |
| 20 | Keen Spear | Bonk (P) E · Slicey (S) S | Bonk 8 · Slicey 45 | 2H | 8,281 | 9,176 | 15,211 | 5,129 | Impale 20,448, Sweep 12,269 |
| 21 | Heavy Spear | Bonk (P) B · Slicey (S) C | Bonk 8 · Slicey 45 | 2H | 7,840 | 8,687 | 14,400 | 4,856 | Impale 19,358, Sweep 11,615 |
| 22 | Crossbow | Bonk (P) B | Bonk 45 | 2H | 6,674 | 6,674 | 6,776 | 2,181 | Piercing Bolt 9,534, Explosive Bolt 8,581, Rapid Fire 23,836 |
| 23 | Cestus | Slicey (S) A | Slicey 47 | 2H | 5,709 | 6,419 | 18,318 | 5,304 | Jab Rush 18,516, Uppercut 14,658 |
| 24 | Rapier | Slicey (S) S | Slicey 45 | 1H | 5,322 | 5,848 | 16,503 | 4,817 | Lunge 12,774, Thousand Cuts 35,483 |
| 25 | Twin Daggers | Slicey (S) S | Slicey 49 | 2H | 5,044 | 5,642 | 21,383 | 7,010 | Shadow Step 26,900, Fan of Knives 7,846, Flurry 53,800 |
| 26 | Bow | Slicey (S) B | Slicey 45 | 2H | 3,647 (6,564) | 6,564 | 6,844 | 2,397 | Volley 18,082, Piercing Shot 7,293, Rain 6,915 |
| 27 | Chakrams | Bonk (P) C · Slicey (S) B | Bonk 6 · Slicey 46 | 2H | 3,435 | 7,786 | 13,846 | 4,454 | Orbit 27,480, Ring Storm 4,294, Grand Ring 11,164 |
| 28 | Whip | Slicey (S) E | Slicey 44 | 1H | 2,662 | 2,848 | 4,378 | 1,687 | Lash 5,678, Crack 4,259, Serpent Coil 13,308 |

## (P) Brain 150, (S) Slicey 150

Played by the Scholar. 16 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Arcane Katana | Slicey (S) B · Brain (P) C | Slicey 47 · Brain 10 | 1H | 9,965 | 11,056 | 24,119 | 7,909 | Iai Slash 28,470, Crescent 15,421 |
| 2 | Arcane Harvest Sickle | Slicey (S) B · Brain (P) B | Slicey 45 · Brain 12 | 1H | 8,049 | 8,832 | 14,769 | 5,379 | Reap 14,310, Harvest Hook 10,733 |
| 3 | Spellblade | Slicey (S) B · Brain (P) B | Slicey 45 · Brain 12 | 1H | 7,832 | 8,550 | 13,302 | 5,404 | Arc Wave 12,183, Blink Strike 14,794 |
| 4 | Arcane Spear | Slicey (S) B · Brain (P) C | Slicey 45 · Brain 10 | 1H | 7,675 | 8,504 | 14,097 | 4,606 | Impale 18,951, Sweep 11,370 |
| 5 | Deep Spellblade | Slicey (S) D · Brain (P) A | Slicey 44 · Brain 12 | 1H | 7,065 | 7,713 | 12,000 | 4,875 | Arc Wave 10,991, Blink Strike 13,346 |
| 6 | Keen Spellblade | Slicey (S) A · Brain (P) D | Slicey 45 · Brain 9 | 1H | 6,789 | 7,411 | 11,531 | 4,684 | Arc Wave 10,561, Blink Strike 12,824 |
| 7 | Cestus | Slicey (S) A | Slicey 47 | 2H | 5,709 | 6,419 | 18,318 | 5,281 | Jab Rush 18,516, Uppercut 14,658 |
| 8 | Arcane Twin Daggers | Slicey (S) B · Brain (P) C | Slicey 47 · Brain 10 | 2H | 5,325 | 5,956 | 22,573 | 7,243 | Shadow Step 28,397, Fan of Knives 8,283, Flurry 56,795 |
| 9 | Rapier | Slicey (S) S | Slicey 45 | 1H | 5,322 | 5,848 | 16,503 | 4,796 | Lunge 12,774, Thousand Cuts 35,483 |
| 10 | Twin Daggers | Slicey (S) S | Slicey 49 | 2H | 5,044 | 5,642 | 21,383 | 6,861 | Shadow Step 26,900, Fan of Knives 7,846, Flurry 53,800 |
| 11 | Arcane Rapier | Slicey (S) C · Brain (P) C | Slicey 45 · Brain 10 | 1H | 4,768 | 5,238 | 14,782 | 4,296 | Lunge 11,442, Thousand Cuts 31,784 |
| 12 | Rune Kris | Slicey (S) B · Brain (P) B | Slicey 45 · Brain 12 | 1H | 4,346 | 5,047 | 16,156 | 4,661 | Hex Cut 10,515, Rune Shards 5,258, Mirror Step 9,814 |
| 13 | Arcane Bow | Slicey (S) D · Brain (P) C | Slicey 44 · Brain 10 | 2H | 4,070 (7,326) | 7,326 | 7,639 | 2,665 | Volley 20,182, Piercing Shot 8,140, Rain 7,718 |
| 14 | Bow | Slicey (S) B | Slicey 45 | 2H | 3,647 (6,564) | 6,564 | 6,844 | 2,388 | Volley 18,082, Piercing Shot 7,293, Rain 6,915 |
| 15 | Whip | Slicey (S) E | Slicey 44 | 1H | 2,662 | 2,848 | 4,378 | 1,681 | Lash 5,678, Crack 4,259, Serpent Coil 13,308 |
| 16 | Arcane Chakrams | Slicey (S) D · Brain (P) C | Slicey 44 · Brain 10 | 1H | 2,093 | 4,744 | 8,437 | 2,628 | Orbit 16,745, Ring Storm 2,616, Grand Ring 6,803 |

## (P) Bonk 150, (S) Brain 150

Played by the Battlemage. 12 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Club | Bonk (P) A | Bonk 43 | 2H | 16,758 | 18,411 | 22,637 | 7,820 | Bonk 34,201, Wild Swing 22,230 |
| 2 | Hollow Maul | Bonk (P) B · Brain (S) B | Bonk 53 · Brain 12 | 2H | 14,273 | 16,206 | 15,425 | 5,163 | Singularity 28,249, Event Horizon 53,525 |
| 3 | Greathammer | Bonk (P) S | Bonk 55 | 2H | 13,989 | 16,321 | 14,637 | 4,294 | Earthshaker 34,973, Meteor Lunge 39,742 |
| 4 | Hollow Greathammer | Bonk (P) B · Brain (S) C | Bonk 53 · Brain 10 | 2H | 13,897 | 16,213 | 14,541 | 4,265 | Earthshaker 34,742, Meteor Lunge 39,479 |
| 5 | Hollow Twin Axes | Bonk (P) B · Brain (S) C | Bonk 45 · Brain 10 | 2H | 13,120 | 14,731 | 22,144 | 8,619 | Whirlwind 51,960, Throw 15,588 |
| 6 | Heavy Hollow Maul | Bonk (P) A · Brain (S) D | Bonk 53 · Brain 9 | 2H | 12,474 | 14,163 | 13,480 | 4,513 | Singularity 24,688, Event Horizon 46,777 |
| 7 | Hex Hammer | Bonk (P) B · Brain (S) B | Bonk 47 · Brain 12 | 2H | 12,009 | 13,290 | 18,806 | 6,566 | Null Slam 22,817, Gravity Hook 15,611 |
| 8 | Deep Hollow Maul | Bonk (P) D · Brain (S) A | Bonk 53 · Brain 12 | 2H | 11,324 | 12,857 | 12,237 | 4,096 | Singularity 22,411, Event Horizon 42,463 |
| 9 | Greataxe | Bonk (P) A | Bonk 53 | 2H | 10,619 | 11,514 | 12,694 | 3,844 | Cleave Spin 18,468, Execute 17,314 |
| 10 | Hollow Cestus | Bonk (P) C · Brain (S) C | Bonk 45 · Brain 10 | 2H | 7,134 | 8,021 | 22,891 | 6,599 | Jab Rush 23,137, Uppercut 18,317 |
| 11 | Crossbow | Bonk (P) B | Bonk 45 | 2H | 6,674 | 6,674 | 6,776 | 2,172 | Piercing Bolt 9,534, Explosive Bolt 8,581, Rapid Fire 23,836 |
| 12 | Hollow Crossbow | Bonk (P) C · Brain (S) D | Bonk 45 · Brain 9 | 2H | 6,410 | 6,410 | 6,508 | 2,086 | Piercing Bolt 9,157, Explosive Bolt 8,242, Rapid Fire 22,894 |

## (P) Prayer 150, (S) Bonk 150

Played by the Pyre Priest. 13 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Club | Bonk (S) A | Bonk 43 | 2H | 15,574 | 17,110 | 21,037 | 7,268 | Bonk 31,783, Wild Swing 20,659 |
| 2 | Fervent Greathammer | Bonk (S) B · Prayer (P) C | Bonk 53 · Prayer 10 | 2H | 13,556 | 15,815 | 14,184 | 4,161 | Earthshaker 33,889, Meteor Lunge 38,511 |
| 3 | Greathammer | Bonk (S) S | Bonk 55 | 2H | 12,979 | 15,142 | 13,580 | 3,984 | Earthshaker 32,447, Meteor Lunge 36,871 |
| 4 | Fervent Twin Axes | Bonk (S) B · Prayer (P) C | Bonk 45 · Prayer 10 | 2H | 12,798 | 14,369 | 21,601 | 8,407 | Whirlwind 50,685, Throw 15,205 |
| 5 | Censer Flail | Bonk (S) B · Prayer (P) B | Bonk 46 · Prayer 11 | 2H | 12,674 | 14,382 | 18,545 | 6,209 | Incense 34,790, Brimstone 23,608 |
| 6 | Fervent Hex Hammer | Bonk (S) B · Prayer (P) B | Bonk 47 · Prayer 12 | 2H | 11,860 | 13,125 | 18,574 | 6,484 | Null Slam 22,535, Gravity Hook 15,418 |
| 7 | Heavy Censer Flail | Bonk (S) A · Prayer (P) D | Bonk 46 · Prayer 9 | 2H | 10,677 | 12,117 | 15,624 | 5,231 | Incense 29,311, Brimstone 19,889 |
| 8 | Devout Censer Flail | Bonk (S) D · Prayer (P) A | Bonk 44 · Prayer 11 | 2H | 10,501 | 11,917 | 15,366 | 5,144 | Incense 28,826, Brimstone 19,561 |
| 9 | Fervent Greataxe | Bonk (S) C · Prayer (P) C | Bonk 53 · Prayer 10 | 2H | 10,178 | 11,035 | 12,166 | 3,685 | Cleave Spin 17,700, Execute 16,594 |
| 10 | Greataxe | Bonk (S) A | Bonk 53 | 2H | 9,869 | 10,700 | 11,797 | 3,573 | Cleave Spin 17,163, Execute 16,090 |
| 11 | Fervent Cestus | Bonk (S) C · Prayer (P) C | Bonk 45 · Prayer 10 | 2H | 7,049 | 7,926 | 22,619 | 6,521 | Jab Rush 22,863, Uppercut 18,100 |
| 12 | Fervent Crossbow | Bonk (S) C · Prayer (P) D | Bonk 45 · Prayer 9 | 2H | 6,222 | 6,222 | 6,317 | 2,025 | Piercing Bolt 8,888, Explosive Bolt 8,000, Rapid Fire 22,221 |
| 13 | Crossbow | Bonk (S) B | Bonk 45 | 2H | 6,221 | 6,221 | 6,315 | 2,024 | Piercing Bolt 8,887, Explosive Bolt 7,998, Rapid Fire 22,216 |

## (P) Prayer 150, (S) Slicey 150

Played by the Zealot. 16 weapons.

| # | Weapon | Grades | Needs (Lv 50) | Grip | Per hit | Avg hit | Burst DPS | Sustained DPS | Skills (one use) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Blessed Katana | Slicey (S) B · Prayer (P) C | Slicey 47 · Prayer 10 | 1H | 9,965 | 11,056 | 24,119 | 7,942 | Iai Slash 28,470, Crescent 15,421 |
| 2 | Dawn Glaive | Slicey (S) B · Prayer (P) B | Slicey 46 · Prayer 11 | 1H | 9,036 | 9,848 | 13,783 | 4,694 | Sunrise 18,274, Halo Throw 12,183, Judgement Ray 24,366 |
| 3 | Devout Dawn Glaive | Slicey (S) D · Prayer (P) A | Slicey 44 · Prayer 11 | 1H | 8,151 | 8,884 | 12,434 | 4,235 | Sunrise 16,486, Halo Throw 10,991, Judgement Ray 21,981 |
| 4 | Harvest Sickle | Slicey (S) B · Prayer (P) B | Slicey 45 · Prayer 12 | 1H | 8,049 | 8,832 | 14,769 | 5,400 | Reap 14,310, Harvest Hook 10,733 |
| 5 | Keen Dawn Glaive | Slicey (S) A · Prayer (P) D | Slicey 46 · Prayer 9 | 1H | 7,833 | 8,537 | 11,948 | 4,069 | Sunrise 15,841, Halo Throw 10,561, Judgement Ray 21,121 |
| 6 | Blessed Cestus | Slicey (S) C · Prayer (P) C | Slicey 45 · Prayer 10 | 2H | 6,076 | 6,831 | 19,496 | 5,645 | Jab Rush 19,706, Uppercut 15,600 |
| 7 | Cestus | Slicey (S) A | Slicey 47 | 2H | 5,709 | 6,419 | 18,318 | 5,304 | Jab Rush 18,516, Uppercut 14,658 |
| 8 | Blessed Twin Daggers | Slicey (S) B · Prayer (P) C | Slicey 47 · Prayer 10 | 2H | 5,325 | 5,956 | 22,573 | 7,400 | Shadow Step 28,397, Fan of Knives 8,283, Flurry 56,795 |
| 9 | Rapier | Slicey (S) S | Slicey 45 | 1H | 5,322 | 5,848 | 16,503 | 4,817 | Lunge 12,774, Thousand Cuts 35,483 |
| 10 | Twin Daggers | Slicey (S) S | Slicey 49 | 2H | 5,044 | 5,642 | 21,383 | 7,010 | Shadow Step 26,900, Fan of Knives 7,846, Flurry 53,800 |
| 11 | Blessed Rapier | Slicey (S) C · Prayer (P) C | Slicey 45 · Prayer 10 | 1H | 4,768 | 5,238 | 14,782 | 4,314 | Lunge 11,442, Thousand Cuts 31,784 |
| 12 | Blessed Rune Kris | Slicey (S) B · Prayer (P) B | Slicey 45 · Prayer 12 | 1H | 4,346 | 5,047 | 16,156 | 4,681 | Hex Cut 10,515, Rune Shards 5,258, Mirror Step 9,814 |
| 13 | Blessed Bow | Slicey (S) D · Prayer (P) C | Slicey 44 · Prayer 10 | 2H | 4,070 (7,326) | 7,326 | 7,639 | 2,675 | Volley 20,182, Piercing Shot 8,140, Rain 7,718 |
| 14 | Bow | Slicey (S) B | Slicey 45 | 2H | 3,647 (6,564) | 6,564 | 6,844 | 2,397 | Volley 18,082, Piercing Shot 7,293, Rain 6,915 |
| 15 | Whip | Slicey (S) E | Slicey 44 | 1H | 2,662 | 2,848 | 4,378 | 1,687 | Lash 5,678, Crack 4,259, Serpent Coil 13,308 |
| 16 | Blessed Chakrams | Slicey (S) D · Prayer (P) C | Slicey 44 · Prayer 10 | 1H | 2,093 | 4,744 | 8,437 | 2,714 | Orbit 16,745, Ring Storm 2,616, Grand Ring 6,803 |
