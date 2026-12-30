---
title: "Foot IK"
description: "Feet that stand on stairs, slopes and stones."
sidebar:
  order: 14
---

Puts each foot on the ground below it and lowers the hips, so that both feet reach.

![The feet of the character fit themselves to uneven ground](../../../../assets/docs/third-person-controller/footik.webp)

<details>
<summary>See it in the inspector</summary>

![The Foot IK card](../../../../assets/docs/third-person-controller/core_IKSystem.webp)

</details>

Most characters only need the card **Quick Setup**. Everything else is for special cases.

### Quick Setup

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Collision Layer Mask** | Default, *demo: Default, Stairs* |  | Layers the feet can stand on. Never tick the layer of the character. |
| **Foot Height** | 0.1 |  | From the ankle to the sole, in metres. Raise it when the feet sink in, lower it when they float. |
| **Foot Length** | 0.24 |  | Length of the foot, in metres. Raise it when the feet miss the edge of steps. Good: 0.22 to 0.3. |
| **Foot Width** | 0.085 |  | Width of the foot, in metres. Rarely needs a change. |
| **Foot Weight** | 1 | 0 to 1 | How much the feet follow the ground. 1 = fully, 0 = off. |
| **Body Weight** | 1 | 0 to 1 | How much the hips go down so that the lower foot reaches its step. 1 = fully. |

### Foot Placement

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Foot Position Stiffness** | 8 | 1 to 50 | How snappy foot positions track. Higher = stiffer. Good: 6 to 15. |
| **Foot Rotation Stiffness** | 8 | 1 to 50 | How snappy foot rotations track. Higher = stiffer. Good: 6 to 15. |
| **Max Foot Correction** | 0.5 |  | How far a foot may go up to find a step, in metres. A little more than your highest step is enough. |
| **Max Ankle Angle** | 45 | 0 to 90 | How far the ankle may bend, in degrees. |
| **Show Advanced Foot** | Off |  | Shows more settings for experts. |
| **Foot Interpolation** | Lerp |  | Interpolation method for foot offsets. |
| **Foot Forward Bias** | 0.065 |  | Forward offset of the foot cast origin relative to the ankle. |
| **Cast Margin** | 0.05 |  | Extra raycast margin when searching for the surface. |
| **Up Extrapolation** | 1 | 0 to 5 | Upward extrapolation: foot overshoot while the character moves UP (ascending stairs). Higher = more solid step contact. |
| **Down Extrapolation** | 2.5 | 0 to 10 | Downward extrapolation: foot overshoot while moving DOWN (descending stairs). Too high causes micro-vibration. |
| **Up Pull Back Down Extrapolation** | 0 | 0 to 10 | Pulls airborne feet down faster when ascending. Too high causes leg over-stretch going uphill. |
| **Auto Foot Rotation Height Adaption** | 0.7 | 0 to 1 | When descending, adapt foot height/length based on foot rotation so toe/heel contact reads correctly. 0..1. |
| **Max Ground Detect Angle** | 81 | 0 to 90 | Ground steeper than this angle (deg) is NOT treated as ground. |
| **Max Foot Adapt Angle** | 79 | 0 to 90 | Max ground angle (deg) the feet adapt their rotation to. |
| **Min Movement Threshold** | 0.003 | 0 to 0.15 | Min IK movement before recompute (perf optimisation). Moving platforms force recompute regardless. |
| **Account Moving Ground** | On |  | Force recompute when the ground under a foot moved or rotated. |
| **Glue Normalized Threshold** | 0.7 | 0 to 1 | Normalised interpolation progress at which feet 'glue' to the surface and start applying ground rotation. |
| **Glue Distance Threshold** | 0.055 |  | Absolute distance-to-ground (m) that also triggers gluing. |
| **Only Adapt Rotation When Glued** | On |  | Only adapt foot rotation while glued. Best for transitions. |
| **Anti Down Intersection Stiffness** | 50 | 0 to 250 | Prevents feet clipping through ground while body moves down. Higher = firmer. |
| **Hint Strategy** | Hint Position Based |  | Knee-pole computation strategy. 'BoneBased' is most robust for multi-layer + avatar-mask Animator setups. |

### Body Placement

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Body Stiffness** | 8 | 1 to 50 | How snappy the body tracks the target offset. Higher = stiffer. Good: 6 to 12. |
| **Max Body Correction** | 0.7 |  | Max body correction distance (m). Limits how far the pelvis drops to let the lower foot reach the ground. |
| **Find Near Support** | On |  | Standing with one foot over nothing (between two posts, over a ledge): the foot goes to the nearest place that carries it. |
| **Near Support Reach** | 0.3 | 0.05 to 0.4 | How far a foot may go to find such a place (m). |
| **Max Feet Difference** | 0.42 | 0.1 to 0.8 | The most one foot stands lower than the other (m). Ground deeper than this is left alone: the foot does not reach down from a ledge to the floor. |
| **Body Position Offset** | 0 |  | Extra up-axis offset to the body COM. Use for dynamic crouch effects. Does NOT shift foot IKs. |
| **Show Advanced Body** | Off |  | Shows more settings for experts. |
| **Body Interpolation** | Lerp |  | Interpolation method for body offset. |
| **Body Correction Tolerance** | 0.05 | 0 to 0.3 | Hysteresis buffer (m) that prevents stutter when the body offset is near the max-correction boundary. |
| **Body Can Move Higher** | On |  | Allow the body to move UP above its grounded height if the foot collision layers differ from the controller's. |

### Grounded Check

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Grounded Check Distance** | 0.7 |  | Max distance for the grounded spherecast. |
| **Grounded Check Radius** | 0.2 |  | Radius of the grounded spherecast. |
| **Show Advanced Ground** | Off |  | Shows more settings for experts. |
| **Auto Unground Up Velocity** | -1 |  | Auto-unground when upward velocity exceeds this (m/s). Set to -1 to disable. Caution: slopes/stairs can trigger it. |
| **Trigger Interaction** | Ignore |  | Whether casts interact with triggers. Default: Ignore. |
| **Ik Pass Layer Index** | 0 |  | Animator layer index with 'IK Pass' enabled. Usually 0. |
| **Reset To Default Speed** | 1 | 0.1 to 10 | Speed at which IK blends back to the raw animated pose when airborne, and blends in when landing. |
| **Global Character Y Offset** | 0 |  | Shifts the whole character (body + IK) along its local up axis. Use to fix a constant offset between mesh feet and root. |
| **Force Invalid On States** | Empty list |  | Animator states that force the solver OFF (e.g. Jump, Climb). |

### Crouch Behaviour

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Crouch Behaviour** | Off |  | Enable crouch-specific IK compensation. |
| **Crouch Correction Tolerance** | 0 | 0 to 1 | 0 = body absorbs the IK correction fully (strict crouch). 1 = full tolerance, effectively disables crouch behaviour. |
| **Force Crouch On States** | Empty list |  | Animator states that force crouch mode ON while active. |

### Slope Spine Leaning

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Slope Leaning Type** | Disabled |  | How slope-lean magnitude is detected. 'Disabled' hides all slope-lean settings. |
| **Slope Bend Up Strength** | 0 | -100 to 100 | Forward spine bend strength going UP slopes. |
| **Slope Bend Down Strength** | 0 | -100 to 100 | Backward spine bend strength going DOWN slopes. |
| **Slope Bend Stiffness** | 10 | 0.2 to 20 | Stiffness of the slope-bend transition. |
| **Slope Average Queue Count** | 20 | 1 to 50 | FixedUpdate samples used for averaging (smooths staircase steps). 20 @50Hz ≈ 0.4s window. |
| **Max Slope Bend** | 90 | 0 to 90 | Maximum absolute slope spine bend (deg). |
| **Slope Bend Axis** | X |  | Spine local axis the slope lean rotates around. |
| **Shoulders Counteract Bend** | On |  | Counter-rotate shoulders to keep upper body stable. |
| **Ignore Velocity Dependency** | Off |  | Apply lean regardless of movement speed. |

### Move Leaning (Juice)

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Move Lean Strength** | 0 | 0 to 20 | Full-body lean strength. 0 = disabled and hides all settings. |
| **Move Lean Kneel Factor** | 0 | 0 to 2 | Kneel amount while leaning. |
| **Move Spine Lean Strength** | 0 | 0 to 40 | Spine lean strength (stacks with body lean). |
| **Move Lean Stiffness** | 12 | 1 to 100 | Transition stiffness. Higher = snappier. |
| **Move Lean When Grounded** | On |  | Lean while grounded (walk/run). |
| **Move Lean When Not Grounded** | On |  | Lean while airborne (jump/fall). |
| **Flip Right Move Lean** | Off |  | Flip the left/right lean direction. |
| **Flip Forward Move Lean** | Off |  | Flip the forward/back lean direction. |

### Footstep Events

| Field | Default | What it does |
| --- | --- | --- |
| **Enable Footstep Events** | Off | Calls the events below for every step, without animation events. |
| **Event Reset Distance** | 0.05 | Foot-to-ground distance under which a footstep can fire. |
| **Step Length** | 0.7 | Minimum travelled planar distance between consecutive events. |
| **Footstep Event Delay** | 0 | Optional delay (s) between detecting and firing a step event. |
| **On Footstep Left Start** | Event | The left foot touches the ground. |
| **On Footstep Right Start** | Event | The right foot touches the ground. |
| **On Footstep Left Stop** | Event | The left foot is lifted. |
| **On Footstep Right Stop** | Event | The right foot is lifted. |
| **On Grounded Entered** | Event | The character has reached the ground. |
| **On Grounded Exited** | Event | The character has left the ground. |

### Debug


*Reserved, no effect in this version: Draw Debug.*

### Prone Body

Keeps hands and feet out of the ground while the character is lying down.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Enabled** | On |  | Keeps hands, arms and feet out of the ground while the character is prone. |
| **Max Slope** | 45 | 0 to 60 | On a slope the body lies along it. The steepest slope it follows, in degrees. |
| **Max Lift** | 0.15 | 0 to 0.3 | The most the whole body is lifted, in metres. |
| **Max Limb Move** | 0.25 | 0 to 0.4 | The most a hand or foot is moved on its own, in metres. |
| **Hand Thickness** | 0.035 | 0 to 0.12 | How high the wrists are above the ground at least, in metres. Higher = the hands lie higher. |
| **Foot Thickness** | 0.048 | 0 to 0.15 | The same for the ankles. |

## It looks wrong?

| Problem | Change this |
| --- | --- |
| Feet float above the ground | Lower **Foot Height** |
| Feet sink in | Raise **Foot Height** |
| The feet do nothing | Is the layer of the ground in **Collision Layer Mask**? Is **IK Pass** on for the first animator layer? |
| Feet tremble on stairs | Lower **Down Extrapolation** and **Foot Position Stiffness** |
| The character crouches at an edge | Lower **Max Feet Difference** |

## From a script

```csharp
controller.ik.SetFootWeight(0f);    // off, for example in a cutscene
controller.ik.SetBodyWeight(0f);
```
