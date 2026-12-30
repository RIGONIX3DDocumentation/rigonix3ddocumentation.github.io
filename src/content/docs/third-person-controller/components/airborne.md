---
title: "Airborne"
description: "Jumping, falling, landing, slopes and moving ground."
sidebar:
  order: 2
---

Everything that happens in the air, and how the character stands on the ground.

![The character jumps from standing and from running](../../../../assets/docs/third-person-controller/jump.webp)

<details>
<summary>See it in the inspector</summary>

![The Airborne tab](../../../../assets/docs/third-person-controller/core_Airborne.webp)

</details>

### General Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Lock Jumps** | Off | No jumping at all, for example indoors. |
| **Lock Jump During Crouch** | On | No jumping while crouched. |
| **Lock Jump During Prone** | On | No jumping while prone. |
| **Enable Overhead Check** | On | No jump when something is right above the head. |
| **Overhead Check Distance** | 0.6 | How far above the head it looks, in metres. Good: 0.5 to 1. |

### Gravity & Ground

| Field | Default | What it does |
| --- | --- | --- |
| **Gravity** | 9.8 | Pull downwards. 9.8 is the earth. 15 to 20 gives a quicker, more arcade-like jump. |
| **Ground Check Start Point** | 0.5 | Height above the feet at which the ground check begins. Leave it at 0.5. |
| **Ground Check Distance** | 0.7 | Length of the ground check. Has to be longer than the value above. Good: 0.6 to 0.8. |
| **Ground Layers** | Everything | Everything that counts as ground. Take the layer of the character out of it. |
| **Disable Gravity** | Off | No gravity from the controller. For flying or your own movement. |
| **Coyote Time** | 0.12 | Seconds the character still counts as standing after leaving an edge, so a late jump works. Good: 0.1 to 0.15. |
| **Ground Stick Force** | 25 | Presses the character onto the ground, so that it does not bounce on slopes. |
| **Ground Snap Distance** | 0.8 | Metres. Ground that is closer below an edge than this counts as a slope or a step, and the character stays on it. Anything deeper is a fall. |
| **Landing Contact Distance** | 0.15 | How close the feet have to be to the ground to count as landed, in metres. Keep it small, or the landing begins in the air. |

### Jump Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Standing Jump Height** | 0.55 | 0.1 to 3 | How high the character jumps from standing, in metres. People manage 0.4 to 0.6. Games often use 0.6 to 1. |
| **Stationary Jump Force Applying Time** | 0.24 |  | Seconds the character bends the knees before leaving the ground. It fits the animation. 0 = at once. |
| **Walking Jump Force** | 7.5 |  | Speed forward in metres per second. |
| **Walking Jump Height** | 0.75 | 0.1 to 4 | How high the character jumps while walking or running, in metres. Good: 0.7 to 1.2. |
| **Walking Jump Arc Smoothing** | 0.5 | 0 to 1 | Softens the way up. 0 = a sharp arc, 1 = the body floats at the top. Good: 0.4 to 0.8. |
| **Running Jump Force** | 8 |  | Speed forward in metres per second. |
| **Running Jump Height** | 1 | 0.1 to 4 | How high the character jumps while sprinting, in metres. Good: 0.9 to 1.5. |
| **Running Jump Arc Smoothing** | 0.8 | 0 to 1 | The same for the sprint jump. |
| **Jump Grounding Delay** | 0.25 |  | Seconds after the jump in which the ground is ignored, so the character can leave it. |
| **Jump Cooldown** | 0.2 |  | Seconds until the next jump. |
| **Remember Jump** | 0.15 | 0 to 0.5 | Jump pressed this many seconds too early, just before landing, still counts. 0 = off. |

### Fall Damage & Ragdoll

| Field | Default | What it does |
| --- | --- | --- |
| **Medium Land Min Distance** | 3.8 | From this fall on the deep landing animation plays, in metres. |
| **Hard Land Min Distance** | 5.8 | From this fall on the hard landing animation plays, in metres. |
| **Ragdoll Land Distance** | 7.5 | A fall of this many metres ends as a ragdoll. Keep it higher than the two values above. |
| **Ragdoll Impact Force Multiplier** | 0 | Extra push for the ragdoll when it hits the ground. 0 = none. |
| **Enable Ragdoll Fall** | On | A deep fall ends as a ragdoll. |
| **Enable Mid Air Ragdoll** | On | On = the ragdoll begins in the air when the fall is deep enough. Off = it begins on the ground. |
| **Mid Air Ragdoll Min Fall** | 1.2 | Metres the character must have fallen before a ragdoll can begin in the air. Keeps a jump over a deep gap from ending in a ragdoll. |

### Air Control

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enable Air Control** | On |  | On = the character can be steered in the air. Off = the direction of a jump cannot be changed. |
| **Air Control Responsiveness** | 8 | 0 to 20 | How quickly the character can be steered in the air. 0 to 3 = realistic, 5 to 10 = normal game, 15 and more = platformer. |
| **Air Drag Decay** | 5 | 0 to 20 | How fast the speed is lost after walking off an edge. 0 = keeps the full speed. |
| **Is Grounded** | On |  | Shows if the character stands on something. |
| **Is Jumping** | Off |  | Shows if the character is in a jump. |

### Steep Slopes

![The character slides down a slope that is too steep to walk on](../../../../assets/docs/third-person-controller/slope.webp)

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | Too steep ground cannot be climbed, the character slides down. |
| **Steepest Walk** | 48 | 20 to 80 | The steepest ground the character can stand and walk on, in degrees. |
| **Slower From** | 25 | 5 to 80 | From this angle on walking uphill gets slower. |
| **Speed At Steepest** | 0.55 | 0.1 to 1 | Part of the normal speed that is left at the steepest angle. |
| **Slide Speed** | 8 | 1 to 25 | Fastest slide in metres per second. |
| **Slide Start** | 9 | 1 to 30 | How fast the slide gets to its speed, metres per second in each second. |
| **Steering** | 2.5 | 0 to 10 | How much the player can steer left and right while sliding, metres per second. |
| **Slide State** | Sliding |  | The state of the animator that is shown while sliding. Empty = no animation. |
| **Held Moment** | 0.4 | 0 to 1 | The moment of that animation that is held while sliding, 0 to 1. After the slide it plays on. |

### Moving Ground

Carries the character on platforms, lifts and everything else that moves.

:::note
These settings work, but the inspector does not show them in this version. Change them from a script, for example `controller.airborne.movingGround.turnCameraToo = false;`
:::

| Field | Default | What it does |
| --- | --- | --- |
| **Enabled** | On | Platforms, lifts and vehicles take the character with them. |
| **Turn With Ground** | On | The character also turns with a ground that turns. |
| **Turn Camera Too** | On | The camera of the player turns too while the character stands. While it walks the camera is left alone, so crossing a turning disc is a straight line. |
| **Keep Speed In The Air** | On | After a jump from a moving ground the character keeps the speed of that ground, so a jump straight up lands on the same place of the platform. |
| **Lightest Carrier** | 50 | Loose physics objects lighter than this do not carry the character (kilograms). |

## What happens after a fall

| Fall | What you see |
| --- | --- |
| Less than 3.8 m | A normal landing |
| From 3.8 m | A deep landing (**Medium Land Min Distance**) |
| From 5.8 m | A hard landing (**Hard Land Min Distance**) |
| From 7.5 m | A ragdoll (**Ragdoll Land Distance**) |

The damage is set in [Health and Stamina](../health-and-stamina/#fall-damage).

## From a script

```csharp
if (controller.airborne.isGrounded) { }
if (controller.airborne.steepSlopes.IsSliding) { }
controller.airborne.OnLanded += metres => Debug.Log("Fell " + metres);
```
