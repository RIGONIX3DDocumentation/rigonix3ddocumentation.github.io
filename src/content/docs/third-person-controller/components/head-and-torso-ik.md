---
title: "Head and torso IK"
description: "The head looks around, the body follows the aim."
sidebar:
  order: 15
---

![The Head IK card](../../../../assets/docs/third-person-controller/ctrl_IKSystem.webp)

## Head IK

The head follows the camera, or looks at something you choose.

### Enable

| Field | Default | What it does |
| --- | --- | --- |
| **Enable Head Ik** | On | The head follows the camera. |

### Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Look Target** | Empty | Something the head looks at instead of the camera, for example a person who speaks. Empty = the camera decides. |
| **Look Distance** | 10 | How far away the point lies that the head looks at, in metres. Good: 10. |
| **Max Yaw** | 45 | How far the head turns to the side, in degrees. Good: 40 to 60. |
| **Max Pitch** | 15 | How far it looks up and down, in degrees. Good: 15 to 30. |
| **Ignore Behind** | 120 | When the camera looks farther away from the front of the body than this, the character looks straight ahead and does not try to look over the shoulder. |
| **Body Weight** | 0.2 | How much the spine turns with it. Good: 0.1 to 0.3. |
| **Head Weight** | 1 | How much the head turns. Good: 0.8 to 1. |
| **Eyes Weight** | 1 | How much the eyes turn. Needs eye bones. |
| **Clamp Weight** | 0.6 | Limits the turn. 0 = free, 1 = no movement at all. Good: 0.5 to 0.7. |
| **Smooth Speed** | 2 | How quickly the head follows. Lower = calmer. Good: 2 to 5. |
| **Current Look Target** | 0, 0, 0 | The point it looks at right now. |
| **Watch Max Yaw** | 50 | How far the head turns to somebody it looks at, in degrees. |
| **Watch Max Pitch** | 35 | The same up and down. |
| **Watch Speed** | 12 | How fast it turns there. The camera look uses Smooth Speed. |

## Torso IK

![The Torso IK card](../../../../assets/docs/third-person-controller/ctrl_IKSystem1.webp)

Bends the upper body up and down while aiming.

### IK Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Body Weight** | 0.3 | How much the spine bends towards the aim. Good: 0.2 to 0.5. |
| **Head Weight** | 1 | How much the head turns towards the aim. |
| **Clamp Weight** | 0.5 | Limits the turn. 0 = free, 1 = none. |
| **Smooth Time** | 5 | How quickly it is switched on and off. Higher = quicker. |

*Reserved, no effect in this version: Look Weight.*

### Debug

| Field | Default | What it does |
| --- | --- | --- |
| **Is Aiming** | Off | Shows if the character aims. |
| **Disable Torso IK In Prone** | Off | No bending while lying down. |

## From a script

```csharp
controller.headIK.SetLookTarget(friend.transform);      // until you say otherwise
controller.headIK.ClearLookTarget();
controller.headIK.LookAt(sound.position, 2f);           // for two seconds
```

A quick way without code is the component **Focus Area**, see [Trigger zones and areas](../trigger-zones/#focus-area).
