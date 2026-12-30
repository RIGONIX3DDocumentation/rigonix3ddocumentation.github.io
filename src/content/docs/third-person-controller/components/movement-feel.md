---
title: "Movement Feel"
description: "Starts, stops, turns, planted feet, curves, lean and idles."
sidebar:
  order: 3
---

Makes walking, running and standing look natural. Every part can be switched off by itself.

![The character starts, runs a curve, turns around and brakes](../../../../assets/docs/third-person-controller/locomotion.webp)

<details>
<summary>See it in the inspector</summary>

![The Movement Feel tab](../../../../assets/docs/third-person-controller/core_MovementFeel.webp)

</details>

### Movement Clips

| Field | Default | What it does |
| --- | --- | --- |
| **Clip Set** | Empty | The clips for starts, stops and turns, and how fast every animation really is. Empty = the ones of the kit. For your own animations: Create > Rigonix > Movement Clip Set. |

### Feet Match Speed

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | The animation follows the real speed of the character. Off = every animation plays at its own speed, whatever the character does. |
| **Mix In Between** | On |  | A speed between walking and running mixes the two animations into a jog. Off = walking always looks like walking, only with quicker steps. |
| **Slowest** | 0.6 | 0.1 to 1 | An animation is never played slower than this. 1 = its own speed. |
| **Fastest** | 1.8 | 1 to 4 | An animation is never played faster than this. Higher = the feet still fit at very high speeds, but the legs move very fast. Lower = calmer legs that slide a little. |

### Planted Feet

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | A foot on the ground stays exactly where it is until it is lifted. |
| **Used By** | Player Only |  | Who uses it. |
| **Reach** | 0.2 | 0.02 to 0.4 | The most metres a foot is held back. When the body moves farther, the foot takes a small step. Good: 0.15 to 0.25. |
| **Let Go Time** | 0.12 | 0.02 to 0.4 | Seconds until a lifted foot is back in the animation. Higher = softer. |
| **While Fighting** | On |  | Only matters together with a fighting system. |
| **Fighters Who Use It** | Everyone |  | Only matters together with a fighting system. |

### Starts, Stops And Turns

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Used By** | Player Only |  | Who uses the starts, stops and turns. |
| **Starts** | On |  | Push off when starting to move. |
| **Run Start Time** | 0.45 | 0.15 to 2 | Seconds from standing until the character walks or runs at almost full speed. Lower = quicker answer, higher = heavier character. |
| **Sprint Start Time** | 0.5 | 0.15 to 2 | The same for a sprint. Lower = a stronger boost. |
| **Stops** | On |  | Brake steps when the input is let go. |
| **Stop Time** | 1 | 0.3 to 2.5 | About how many seconds of brake steps until the character stands. Lower = stops sooner, higher = rolls on longer and shows more of the animation. |
| **Sprint Rolls On** | 1 | 0 to 4 | Metres a sprinting character still runs on before the brake steps begin. |
| **Settle Time** | 0.45 | 0.1 to 1 | Seconds the end of a stop melts into the normal standing pose. |
| **Stop From Speed** | 1.2 | 0.3 to 5 | Slower than this the character just stands still, without brake steps. |
| **Turns** | On |  | Plant a foot and push off the other way when the direction changes sharply. |
| **Walk Turn Angle** | 100 | 45 to 180 | Degrees the direction has to change for a planted turn while walking. Smaller changes are steered as usual. |
| **Run Turn Angle** | 120 | 45 to 180 | The same while running and sprinting. |
| **Turn Time** | 0.6 | 0.3 to 1.5 | Seconds a planted half turn takes, smaller turns take less. Lower = quicker answer, higher = heavier character. |
| **Blend In** | 0.15 | 0.02 to 0.4 | Seconds a start, stop or turn blends in. |
| **Blend Out** | 0.2 | 0.02 to 0.5 | Seconds a start or turn blends to the normal walking and running. |

### Turn On The Spot

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Turn On The Spot** | On |  | While strafing or aiming the character looks where the camera looks. With this the feet step around when he turns while standing. |
| **Spot Turn Angle** | 60 | 20 to 180 | Standing without aiming: degrees the camera has to look away before he turns after it. |
| **Spot Turn Time** | 0.8 | 0.3 to 2 | Seconds a half turn on the spot takes, smaller turns take less. |

### Curves

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | Use the curve clips of the clip set. Off = the body only leans, see Body Lean. |
| **Most Turn Speed** | 360 | 0 to 1000 | The most degrees per second a walking or running character turns. Lower = wider curves, higher = quicker answer. 0 = no limit. |
| **Quickest Steps** | 1.35 | 1 to 2 | The curve clips take shorter steps, so the legs have to move faster. This is the limit. Lower = calmer legs, but less of the curve is seen at high speeds. |
| **Softness** | 0.1 | 0.02 to 0.4 | Seconds until the animation follows the path. Higher = softer. |

### Body Lean

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | Lean into curves and with every change of speed. |
| **Into Curves** | 9 | 0 to 25 | The most degrees the body leans into a curve. |
| **With Speed Change** | 3 | 0 to 15 | The most degrees the body leans forward when starting and back when braking. |
| **Softness** | 0.14 | 0.02 to 0.5 | Seconds until the body follows. Higher = softer. |

### Random Idles

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | Play an animation from the list when the character stands around. |
| **Used By** | Player Only |  | Who plays random idles. |
| **Wait At Least** | 8 |  | Shortest time in seconds between two idles. The first one also waits this long. Good: 6 to 15. |
| **Wait At Most** | 18 |  | Longest time in seconds between two idles. |
| **Order** | Random |  | **Random** or one after the other. |
| **Never Twice** | On |  | Never the same one twice in a row, when there is more than one. |
| **Also With Item** | Off |  | Also while an item from the inventory is in the hand. |
| **Stop Blend** | 0.12 | 0.02 to 0.5 | Seconds until the idle is gone when the player does something. |
| **Idles** | Empty list |  | Drag any humanoid clip in here. Empty = the idles of the clip set. The clip should have Bake Into Pose switched on for Rotation, Y and XZ, otherwise the feet can slide. |

**Each idle in the list:**

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Clip** | Empty |  | The animation. Any humanoid clip. |
| **Use** | On |  | Off = keep it in the list, but do not play it. |
| **Chance** | 1 | 0 to 10 | How often it is picked compared to the others. 2 = twice as often as 1. |
| **Play For** | Whole Clip |  | How long it plays. |
| **Seconds** | 5, 10 |  | Shortest and longest time in seconds. A new time is picked every time. |
| **Speed** | 1 | 0.2 to 3 | Speed of the animation. 1 = as it was made. |
| **From** | 0 |  | Second in the clip at which it begins. |
| **Until** | 0 |  | Second in the clip at which it ends. 0 = at the end. |
| **Fade In** | 0.5 | 0.05 to 2 | Seconds it blends in. |
| **Fade Out** | 0.5 | 0.05 to 2 | Seconds it blends back to the normal idle. |

## The movement clip set

An asset with all clips and their real speeds. Make one with **Create > Rigonix > Movement Clip Set**. How to use it: [Use your own animations](../../guides/own-animations/#make-the-feet-fit).

| Field | Default | What it does |
| --- | --- | --- |
| **Walk** | Clips | The walk in all directions. |
| **Run** | Clips | The run in all directions. |
| **Sprint** | Clips | The sprint. |
| **Crouch** | Clips | Walking while crouched. |
| **Walk Curves** | Clips | Walking on a curve. Without a clip the body only leans. |
| **Run Curves** | Clips | Running on a curve. Without a clip the body only leans. |
| **Aim Walk** | Clips | Walking while aiming or strafing. |
| **Aim Run** | Clips | Running while aiming or strafing. |
| **Aim Crouch** | Clips | Crouched walking while aiming. |
| **Starts** | Empty list | Push off from standing. |
| **Stops** | Empty list | Brake steps. |
| **Turns** | Empty list | Sharp turns while moving. A clip that turns left is mirrored for the right and the other way round. |
| **Spot Turns** | Empty list | Turning while standing. Mirrored for the other side. |
| **Idles** | Empty list | Used by every character whose own list on the Movement Feel tab is empty. |

## From a script

```csharp
var feel = controller.core.movementFeel;

feel.idles.Play(0);         // plays the first idle of the list now
feel.idles.Block(this);     // no idles, for example during a dialogue
feel.idles.Unblock(this);
feel.moves.End();           // ends a start, stop or turn
```
