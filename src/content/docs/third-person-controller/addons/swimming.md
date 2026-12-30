---
title: "Swimming"
description: "Swimming, diving, breath and water for your level."
sidebar:
  order: 2
---

Addon for the Rigonix Third Person Controller. Nothing else is needed.

## Try it

| Scene | What is in it |
| --- | --- |
| **Scenes/Swimming_Showcase** | a cove with a beach, a jump tower, sunken ruins, a cave, a waterfall and a river. Swim through the eight rings, they lead into the cave. R brings you back to the last sign, T goes to the next place. |

## Add it to your character

Tools > Rigonix > Swimming > Setup, choose the character, press "Add Swimming". Done. It adds one component. The Animator Controller and all settings of the character stay as they are. "Remove Swimming" in the same window, or removing the component, takes it away again.

## Add water

The same window or GameObject > Rigonix Swimming: Pool, Lagoon, Lake, River. Put it over a hole in your ground. How deep the water is comes from the ground, so there is nothing to draw or bake: shallow water slows a run, deep water is for swimming. Something should float? Select it and press "Let It Float". Characters can climb onto it.

## Keys

They are the keys of the character's Input tab.

| Key | Action |
| --- | --- |
| **Stick** | swim. Under water you swim where the camera looks. Pull it back on the surface: backstroke. |
| **Sprint** | fast crawl, dolphin kicks under water. Costs stamina. |
| **Crouch** | dive down. Hold it to sink straight down. |
| **Jump** | up again. At an edge: climb out (swimming against an edge does it as well). |
| **Roll** | a barrel roll under water with a push forwards. |
| **Run + Jump** | towards deep water: a dive. |
| **In the air** | over deep water: Crouch = head first, Jump = cannonball. |

## Breath and stamina

The ring beside the head shows the air. It is only there when it is needed. Without air the character chokes and loses health. On the surface it breathes in again within a few seconds. Fast strokes use the stamina of the character. Without any left it only paddles slowly for a while. The component "Air Bubbles" makes a place to breathe under water, good for long tunnels.

## Settings

Tabs of the component.

| Setting | What it does |
| --- | --- |
| **Surface** | speeds, how deep the water must be, backstroke, wading |
| **Under Water** | speeds, how fast it turns, floating up by itself, barrel roll |
| **Breath** | seconds of air, damage, what fast swimming costs, the meter |
| **In And Out** | dives, cannonball, falls from high up, climbing out |
| **Body** | leaning into curves, looking around, the camera in the water |
| **Sounds** | how loud everything is, splashes, ripples and bubbles |

All sizes fit themselves to small and tall characters.

## When somebody drowns

The last air bubbles up, the body tips over and comes up to the surface, where it floats face down and moves with the waves. The camera of the controller rises with it, and the game over screen waits until the body is up. Speed and on/off: "Body > Drowned". The camera and the screen belong to the controller: see [Death and Game Over](../../modules/death-and-game-over/).

## The water

Its inspector has four looks as a start. Below them are size, waves, current and the material.

| Name | What it does |
| --- | --- |
| **Clear Colour, Clarity** | what colour the light keeps, and how many metres you can see |
| **Deep Colour** | the colour of deep water |
| **Refraction, Mirror** | how much the ground bends, and how much is mirrored. "Reflect The Level Too" costs the most, switch it off for phones. |
| **Caustics** | the dancing light on the ground |

Swimmers, waves and floating things agree about the height of the water everywhere.

**Current:** the water flows along the blue arrow (Z) of the object, swimmers and floating things too. The river may end at a brink: whoever swims over it falls.

**Caves:** put a "Water Shade" box where the sun does not reach.

:::note
The water needs three settings of the URP asset: "Depth Texture", "Opaque Texture" and, in its renderer, Depth Texture Mode "After Opaques". The inspector of the water shows what is missing and sets it for you with "Set Them".
:::

## Your own animations, sounds and effects

Everything is in "Default Swim Set". Duplicate it, change what you like and link it in the component. Every stroke has a humanoid clip lying flat with the head along Z, the speed it was made for and the height of the water line. Only the backstroke lies the other way round: on the back, with the head along minus Z, because the swimmer leans back and swims head first. Strokes never jump: they blend, also in the middle of a change.

## From your scripts

```csharp
using Rigonix.Swimming;
var swimming = GetComponent<RigonixSwimming>();
swimming.State, swimming.IsBusy              // what the character is doing
swimming.OnStateChanged                      // called when that changes
swimming.breath.Air                          // 0 to 1
swimming.breath.OnOutOfAir                   // called when the air is gone
swimming.breath.Fill()                       // a gulp of air
swimming.BringTo(position, rotation)         // to a checkpoint, also out of a ragdoll or after death
RigonixWater.At(point)                       // the water at this point, null when it is dry
water.HeightAt(point)                        // the height of the surface with its waves
RigonixWater.Ripple(point, radius, strength) // a ripple, for a stone or a boat
WaterFloater                                 // on any Rigidbody: it floats
```
