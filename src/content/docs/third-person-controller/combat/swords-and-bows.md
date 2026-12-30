---
title: "Swords and Bows"
description: "Keys, new weapons, the bow camera, fire and explosions."
sidebar:
  order: 3
---

## Try it

| Scene | What is in it |
| --- | --- |
| **Scenes/SwordCombat_TempleCourt** | 8 levels, from the first cut to the Blade Master and the Knight |
| **Scenes/BowCombat_ForestRange** | 8 levels, from standing targets to a camp full of enemies. Level 3 is all about fire arrows |

## Keys

All of them can be changed on the Melee Controller.

| Key | Action |
| --- | --- |
| **R** | draw / put away |
| **1 - 5** | take this weapon |
| **Left Mouse** | light cut |
| **Right Mouse** | heavy cut, hold it to charge |
| **Left Ctrl** | guard. Press it just before the blow lands: parry |
| **Middle Mouse** | counter, when an enemy flashes red |
| **V** | next stance (katana) |
| **E** | pick up a weapon |

### With a bow

| Key | Action |
| --- | --- |
| **Right Mouse** | aim |
| **Hold Left Mouse** | draw, let go to shoot |
| **Left Mouse alone** | shoot at the nearest enemy |
| **V** | next arrow |
| **Left Shift while drawing** | slow down time |

Enemies on the ground: the same buttons strike down at them. The beaten are left alone. On fire: roll, that puts the flames out.

## Give somebody a weapon

Select the character, open "Weapons" on the Melee Controller and drop weapon prefabs (Prefabs/Weapons) into "Start With". The player keeps them in the inventory, an AI uses the fighting style of its weapon by itself. An AI with a bow and a sword changes between them. Characters made before this version need the new animations once: Tools > Rigonix > Melee > Combat Animations, or the checklist in the [Fighter Setup](../overview/) window.

## Make a new weapon

Tools > Rigonix > Melee > Weapon Creator. Drop in a model, choose which weapon it fights like, press Create. Size, direction and grip are worked out for you and can be corrected in the preview.

## Bodies, arms and eyes

### Melee Controller > Body

| Name | What it does |
| --- | --- |
| **Keep Apart** | two bodies never stand inside each other. An attack that starts too close makes room for itself: both step apart to the Hit Distance of the move |
| **Body Size, Gap** | for thick armour or very big characters |
| **Look At Enemy** | in a fight the head follows the enemy, not the camera |

### Weapon Style > Running

| Name | What it does |
| --- | --- |
| **Right / Left Arm** | how much each arm holds the weapon still while running. 0 = it swings freely |

### Melee Controller > Bow

| Name | What it does |
| --- | --- |
| **Anchor** | where the string hand ends, beside the jaw |
| **Hand Off Head** | air between that hand and the head |

## The parts of a weapon

| Name | What it does |
| --- | --- |
| **Weapon prefab** | model, blade, grip, where it hangs on the body |
| **Weapon Style** | (Presets/Weapon Styles) animations, guard, parry, stances, sounds, reach |
| **Moveset** | (Presets/Movesets) the cuts and their button chains, counters, finishers |
| **Combat Profile** | (Presets/Combat Profiles) how an AI fights with it |
| **Arrow Type** | (Presets/Arrows) damage, flight, fire, blast, passing through |

## Blades and scenery

A blade bounces off wood, stone and metal and goes through straw and cloth.

| Name | What it does |
| --- | --- |
| **Weapon Surfaces** | (Presets/Impacts) sound, sparks and bounce for every surface. It is found by words in the names of materials. Add the component "Surface" to a thing when the guess is wrong, or to say that it never stops a blade. |
| **Weapon Style > Hitting Scenery** | the recoil of one kind of weapon |

Melee Controller > Weapons turns all of it off.

| Name | What it does |
| --- | --- |
| **Training Dummy** | add it to anything that shall swing when it is hit |

## The bow camera

Melee Controller > Camera > Bow Camera: distance, height, shoulder and view angle while aiming. A negative shoulder looks over the other one.

## Fire and explosions

Locomotion System/Fire And Explosions. They do not know anything about bows, so guns, grenades or traps can use them, too. The player and every enemy can be hurt by them.

| Name | What it does |
| --- | --- |
| **Fire Type** | damage, how far and how long the ground burns, look and sound |
| **Explosion Type** | damage over distance, throwing people, fire it leaves behind, camera shake |
| **Flammable** | add it to a thing that can burn |
| **Explosive** | add it to a thing that blows up |

Create your own with Create > Rigonix > Fire And Explosions. Ready things to place are in Prefabs/Fire Objects. From a script it is one line each:

```csharp
RigonixFirePatch.Light(fire, point, normal, whoDidIt);
RigonixExplosion.Explode(explosion, point, whoDidIt);
```

## It does not sit right on my character

Press Play, select the character, open "Adjust ... on this character" on the Melee Controller, move the weapon and the hand, press "Keep After Play Mode". This changes only this character, not the weapon.

## Change an animation

Tools > Rigonix > Melee > Combat Animations shows every state in groups, with its clip and who uses it. Drop another clip on it, the time of the blow is found again for you.

## For your own scenes

Weapon HUD, Weapon Rack, Arrow Crate, Target Board and Training Course are ready to use: Add Component > Rigonix > Melee, or the prefabs in Prefabs/Weapon Training.
