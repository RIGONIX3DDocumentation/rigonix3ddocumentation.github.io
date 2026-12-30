---
title: "Baseball Bat"
description: "Swings, the three bats and taking a weapon away."
sidebar:
  order: 4
---

## Try it

| Scene | What is in it |
| --- | --- |
| **Scenes/BatCombat_BallPark** | 6 levels, from the first swing to the Team Captain |

## Keys

All of them can be changed on the Melee Controller.

| Key | Action |
| --- | --- |
| **R** | draw / put away |
| **Left Mouse** | light swing |
| **Right Mouse** | heavy swing, hold it to charge |
| **Left Ctrl** | guard. Press it just before the blow lands: parry |
| **Middle Mouse** | counter, when an enemy flashes red |

## Swings

L = light, H = heavy.

| Buttons | Move |
| --- | --- |
| **L L L L** | swing, backswing, legs, overhead smash that knocks down |
| **H H H** | head, knees, roundhouse kick |
| **L H L** | boot (goes through a guard), knee |
| **L H H** | boot, home run |
| **L L H** | one-handed swing with more reach |
| **L L L H** | home run |
| **Sprint + L/H** | running swing |
| **Enemy on the ground + L/H** | strike down |

## Stance

The bat has one stance. To add more, open the Weapon Style > Stances and add a row; the stance key (V) then switches between them. Standing still, the legs and hips take the stance too (Weapon Style > Stances > Whole Body). Walking, striking and being hit work as always. Switch it off to pose only the arms. In your own Animator this needs the layer "Weapon Body". Without it only the arms are posed.

## Three bats

Prefabs/Weapons: Baseball Bat, Metal Bat, Nail Bat. Same moves, own sound, sparks and damage. Give one to a character with Melee Controller > Weapons > Start With. Ready enemies are in Prefabs/Bat Fighters.

## Taking a weapon away

With empty hands, counter somebody who holds a weapon: "Takeaway" puts it into your own hand. Enemies that use the Street Fighter moveset can do the same to you. "Strike Out" (finisher) knocks the weapon out of the hand, then two kicks.

In your own paired moves, open a blow of the move and set **Victim Weapon**:

| Name | What it does |
| --- | --- |
| **Kept** | nothing happens |
| **Falls** | the weapon drops to the floor |
| **Taken** | the attacker has it from then on |

"Only Against" on a paired move limits it to some Weapon Styles. Empty = everybody.

## Round handle

Weapon Style > Stances > Round Handle: the second hand turns around the handle, so the wrist stays straight. On for bats, sticks and pipes, off for blades.

## How bodies react

| Name | What it does |
| --- | --- |
| **Weapon Style > Victim Reactions** | the way people take a hit from this kind of weapon. Empty = the reactions of the victim itself. |
| **Presets/Reactions/Bat Reactions** | the set the bats use |

## Make your own club, pipe or paddle

Tools > Rigonix > Melee > Weapon Creator. Drop in a model, choose Baseball Bat as the weapon it fights like, press Create.

[Swords and Bows](../swords-and-bows/) explains the parts of a weapon, surfaces, racks and the HUD.
