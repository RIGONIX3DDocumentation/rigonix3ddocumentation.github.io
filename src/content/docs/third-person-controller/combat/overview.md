---
title: "Combat Overview"
description: "Turn a character into a fighter and find the right guide."
sidebar:
  order: 1
  label: "Overview"
---

The combat system works for the player and for enemies. Both use the same moves, weapons and reactions.

## Make a fighter

Open **Tools > Rigonix > Melee > Fighter Setup**.

1. Drag in the character. It needs a **Humanoid** model. The player must already have a Rigonix Controller, so make it with the [Character Creator](../../getting-started/quickstart/) first.
2. Choose **Player** or **Enemy or NPC**. A player gets a moveset, an enemy a personality and a fighting style.
3. Press **Make This Player A Fighter** or **Make This An NPC**.

The checklist below the button shows what is still missing and repairs it.

## Ready-made characters

You find them in `Melee Combat/Prefabs`: Thug, Brute, Bouncer, Gang Boxer, Gang Kicker, Gang Boss, citizens who run or fight back, and fighters with bats, knives, swords and bows. Drag one into your scene and press Play.

## Weapons and moves

| Guide | What it covers |
| --- | --- |
| [Swords and Bows](../swords-and-bows/) | Swords, shield, axe, bows, arrows, fire. Also explains how every weapon is built |
| [Baseball Bat](../baseball-bat/) | Three bats, and taking a weapon away |
| [Knives](../knives/) | Three knives, bleeding and wounds |
| [Stealth and Counters](../stealth-and-counters/) | Takedowns from behind, hiding, counters, kick-up |
| [Combat Lab](../combat-lab/) | Add your own moves and test any move at once |

## Where the settings are

| Folder in `Melee Combat/Presets` | What it holds |
| --- | --- |
| **Movesets** | Attacks and their button chains, counters, finishers |
| **Weapon Styles** | How a kind of weapon is held and used |
| **Personalities, Combat Profiles** | How an AI behaves and fights |
| **Reactions** | How bodies take a hit |
| **Impacts** | Blood, sparks and sounds of a hit |
| **Arrows** | Damage, flight, fire and blast of each arrow |

:::tip
Duplicate a preset before you change it. Then an update of the asset never overwrites your version.
:::
