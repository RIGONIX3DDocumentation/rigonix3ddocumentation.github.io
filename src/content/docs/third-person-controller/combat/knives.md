---
title: "Knives"
description: "Cuts, bleeding, wounds, stealth and the three knives."
sidebar:
  order: 5
---

## Try it

| Scene | What is in it |
| --- | --- |
| **Scenes/KnifeCombat_NightMarket** | 6 levels, from the first cut to The Butcher. One of them is all stealth |

## Keys

All of them can be changed on the Melee Controller.

| Key | Action |
| --- | --- |
| **R** | draw / put away |
| **Left Mouse** | cut |
| **Right Mouse** | deep cut or stab, hold it to charge |
| **Left Ctrl** | guard. Press it just before the blow lands: parry |
| **Middle Mouse** | counter, when an enemy flashes red |

A heavy attack close to somebody who can hardly stand is a finisher.

## Cuts

L = light, H = heavy.

| Buttons | Move |
| --- | --- |
| **L L L L** | slash, backhand, thrust that is ripped out again, a full turn into the throat |
| **H H H** | rising rip, chop, two stabs that knock down |
| **L H** | low cut into the leg |
| **L H L** | the cut into the leg, then rips him down |
| **L H H** | the cut into the leg, then two stabs |
| **L L H** | stab and shove (the shove goes through a guard) |
| **L L L H** | rips it open |
| **H L L** | backhand, throat |
| **Sprint + L/H** | lunge |
| **Enemy on the ground + L/H** | pinned down, two stabs |

## Finishers

Red Flurry, Last Breath, Pincushion, Hamstring Execution

## Counters

Catch And Gut (against knives), Face Cut, Open Vein, Twice Under

## Stealth

From The Dark, Silent Throat: from behind, unseen, with the knife in the hand

## Empty hands

Knife Arm Catch (Street Fighter moveset): catch the arm, and the knife falls

## Three knives

Prefabs/Weapons: Combat Knife (sheath on the hip), Kitchen Knife, Switchblade (hidden until drawn). Same moves, own damage, bleeding and sounds. Give one to a character with Melee Controller > Weapons > Start With. Ready enemies are in Prefabs/Knife Fighters.

## Bleeding

Weapon Style > Bleeding. Works for every weapon, switch it on where you want it.

| Name | What it does |
| --- | --- |
| **On** | wounds keep bleeding after the blow |
| **From** | the weakest blow that leaves a wound |
| **Chance** | how often it does |
| **Seconds** | how long a wound stays open |
| **Damage Per Second** | health lost, for each wound |
| **Most Wounds** | more than this many never bleed at the same time |
| **Can Kill** | somebody can bleed to death. Off keeps the last bit of health |
| **Player Survives** | the player is the exception |
| **Drops Per Second** | drops on the floor, for the look |

From your own code:

```csharp
MeleeWound.CloseAll(damageable);  // stops all bleeding, for a bandage or a health pack
MeleeWound.Count(damageable);     // how many wounds are open
```

## Blood on the blade

Melee Blade Blood, on the weapon.

| Name | What it does |
| --- | --- |
| **Blood** | a second skin around the blade, a little bigger than it |
| **Per Blow** | how much a hit adds |
| **Dries In** | seconds until it is gone |
| **Wiped When Put Away** | the blade is clean when it is drawn again |

No blood in your game? Remove the component and empty the blood on the Impact Set.

## Pumping wounds

In a paired move: open a contact and set "Blood Pumps" to some seconds. 0 = off.

The blood pours out first: Impact Set > Blood Shower (seconds, amount, sounds). 0 seconds = off.

## Open cuts

Impact Set of the weapon, in Presets/Impacts.

| Name | What it does |
| --- | --- |
| **Gashes, Stab Wounds** | the cuts that stay on skin and clothes. Empty = none |
| **Gash Length** | how long a cut is |
| **Soak Size, Seconds** | blood that spreads through the clothes around it |
| **Most Gashes** | more than this many are never on one body |
| **Rip Bits, Rip Sounds** | scraps and the sound of tearing, for medium and heavy cuts |

Your own characters need Read/Write in the import settings of their model (Model tab), or a build shows no cuts on them. The rest of the blood works without it.

From your own code, `MeleeGash.Heal(damageable)` takes the cuts away.

## Guards who can be crept up on

Fighters see almost all around them, so that nobody loses them in a fight. Somebody who is to be taken out from behind needs AI Controller > Sensors > View Angle of about 120. In a Training Stage with the goal Takedowns that happens by itself (Guard View).

## Hidden weapons

Melee Weapon > Hidden When Put Away: nobody sees it until it is drawn.

## How bodies react

Presets/Reactions/Knife Reactions, used by Weapon Style > Victim Reactions. On The Knees: somebody who is down on the knees after a cut into the leg is hit there, and falls from there. Every Reaction Set can have it: a state, and the second of the clip to begin at.

## Make your own dagger, screwdriver or broken bottle

Tools > Rigonix > Melee > Weapon Creator. Drop in a model, choose Combat Knife as the weapon it fights like, press Create.

[Swords and Bows](../swords-and-bows/) explains the parts of a weapon, surfaces, racks and the HUD.
