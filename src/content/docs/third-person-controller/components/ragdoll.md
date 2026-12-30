---
title: "Ragdoll"
description: "The body that falls by physics."
sidebar:
  order: 13
---

![The character falls as a ragdoll and gets up again](../../../../assets/docs/third-person-controller/ragdoll.webp)

<details>
<summary>See it in the inspector</summary>

![The Ragdoll tab](../../../../assets/docs/third-person-controller/core_Ragdoll.webp)

</details>

First create it: [Set up the ragdoll](../../getting-started/ragdoll-setup/).

### Ragdoll Setup

| Field | Default | What it does |
| --- | --- | --- |
| **Ragdoll Enabled** | On | Off = the character never becomes a ragdoll. |

*Reserved, no effect in this version: Show Debug Bones.*

### Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Disable By Default** | On |  | The ragdoll sleeps until it is needed. Leave it on. |
| **Time To Stand Back** | 3 |  | Seconds on the ground until the character gets up. Good: 1 to 3. |
| **Face Up Stand Up State Name** | StandUp From Back |  | Animator state for getting up from the back. |
| **Face Down Stand Up State Name** | StandUp From Belly |  | Animator state for getting up from the belly. |
| **Get Up Blend Time** | 0.65 | 0 to 2 | Seconds in which the body flows from the way it lies on the floor into the get-up animation. 0 snaps into it, 0.5 to 0.8 looks natural. |
| **Repair Old Joints** | On |  | Ragdolls made with earlier versions had joints that could not relax, so bodies came to rest with the spine or an arm in the air. This gives such joints human limits when the game starts. Joints you tuned yourself are left alone. |

### Physics Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Horizontal Velocity Multiplier** | 1 | 0 to 2 | How much of the running speed the falling body keeps. 1 = all of it. |
| **Vertical Velocity Multiplier** | 0.5 | 0 to 2 | The same for up and down. |
| **Ragdoll Preset** | Realistic |  | How the body falls. See the table below. It counts from the next fall on. |
| **Hold Together** | On |  | Arms, legs and the head never leave their joints, however hard the body is hit. Off = physics alone decides, and fast bodies stretch like rubber. |
| **Share Of Blows** | 0.75 | 0 to 1 | How much of a blow goes into the whole body instead of only the part that was hit. 0 = the hit part is torn away from the rest, 1 = the body moves as one piece. |
| **Fastest Spin** | 2.5 | 0.5 to 10 | Fastest turn of a single body part, in turns per second. Stops limbs from whirling around. |
| **Joint Friction** | 10 | 0 to 30 | How much the joints brake themselves, like muscles and tendons. It stops the head and the limbs from whirling on after a hit. The body as a whole still turns freely. 0 = no friction. |
| **Limb Grip** | 0.05 | 0 to 1 | Grip of forearms and shins on the floor, compared with the torso. Low = a body slides flat instead of resting on bent knees with its hips in the air. |
| **Tip Over** | 14 | 0 to 30 | Nobody stays sitting upright without holding himself. A body that comes to rest like that is pushed over with this strength, in metres per second squared. 0 = off. |

### Custom Ragdoll Physics

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Custom Linear Drag** | 0.05 | 0 to 2 | Air resistance. Higher = the body stops sooner. |
| **Custom Angular Drag** | 0.5 | 0 to 2 | Slows the turning of the parts. |
| **Custom Bounciness** | 0.25 | 0 to 1 | How much the body bounces. |
| **Custom Friction** | 0.4 | 0 to 1 | Grip on the ground. |
| **Custom Joint Spring** | 50 | 0 to 200 | How strongly the joints pull back. 0 = loose like a real body. |
| **Custom Joint Damper** | 5 | 0 to 50 | How much the joints are slowed down. |

### Collider Tuner

| Field | Default | What it does |
| --- | --- | --- |
| **Use Symmetrical Editing** | On | A change goes to the left and the right side. |
| **Ragdoll Parts** | Empty list | All colliders of the ragdoll. Press **Refresh Collider List** to fill it. |

### Quick Symmetrical Adjustments

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Upper Arm Radius** | 0.08 | 0.01 to 0.3 | Thickness of both upper arms. |
| **Upper Arm Height** | 0.25 | 0.01 to 1 | Length of both upper arms. |
| **Upper Arm Center** | 0, 0, 0 |  | Moves them. |
| **Lower Arm Radius** | 0.06 | 0.01 to 0.3 | Thickness of both forearms. |
| **Lower Arm Height** | 0.23 | 0.01 to 1 | Length of both forearms. |
| **Lower Arm Center** | 0, 0, 0 |  | Moves them. |
| **Upper Leg Radius** | 0.12 | 0.01 to 0.3 | Thickness of both thighs. |
| **Upper Leg Height** | 0.4 | 0.01 to 1 | Length of both thighs. |
| **Upper Leg Center** | 0, 0, 0 |  | Moves them. |
| **Lower Leg Radius** | 0.08 | 0.01 to 0.3 | Thickness of both shins. |
| **Lower Leg Height** | 0.38 | 0.01 to 1 | Length of both shins. |
| **Lower Leg Center** | 0, 0, 0 |  | Moves them. |
| **Hand Radius** | 0.05 | 0.01 to 0.3 | Size of both hands. |
| **Hand Center** | 0, 0, 0 |  | Moves them. |
| **Foot Radius** | 0.06 | 0.01 to 0.3 | Size of both feet. |
| **Foot Center** | 0, 0, 0 |  | Moves them. |

## Presets

| Preset | How it falls | Good for |
| --- | --- | --- |
| **Realistic** | Heavy and loose, tumbles and comes to rest | Most games |
| **Heavy Impact** | Falls like dead weight and stays there | Heavy characters |
| **Stiff** | Hardly bends | Robots, armour |
| **Arcade** | Bounces and flies | Funny games |
| **Floaty** | Falls slowly | Space, dreams |
| **Custom** | Uses the card **Custom Ragdoll Physics** | Your own idea |

## From a script

```csharp
var ragdoll = controller.ragdoll;

ragdoll.TriggerRagdoll(direction * 100f, hitPoint);  // fall over
ragdoll.SetVelocity(Vector3.up * 8f);                // throw the body
ragdoll.stayDown = true;                             // does not get up by itself
ragdoll.StandUpFromFloor();                          // get up now
if (ragdoll.IsBusy) { }                              // falls, lies or gets up
```
