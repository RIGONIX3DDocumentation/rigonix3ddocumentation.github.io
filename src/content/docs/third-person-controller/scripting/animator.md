---
title: "Animator"
description: "Parameters, layers and state names."
sidebar:
  order: 5
---

You need this page when you build your own animator, or want to know which value the controller sets.

## Parameters

| Parameter | Type | What it is |
| --- | --- | --- |
| `Horizontal`, `Vertical` | Float | Direction of the movement, seen from the body |
| `MovementMagnitude` | Float | Strength of the movement |
| `MovementId` | Float | Which kind of movement is shown |
| `StanceID` | Int | 0 = standing, 1 = crouching, 2 = prone |
| `isStrafing` | Bool | Faces the camera |
| `isAiming` | Bool | Aims |
| `IsGrounded` | Bool | Stands on something |
| `VerticalVelocity` | Float | Speed up or down |
| `Jump` | Trigger | A jump begins |
| `LandType` | Int | Kind of landing |
| `Roll`, `Slide` | Trigger | The move begins |
| `IsDead` | Bool | Is dead |
| `ItemId` | Int | Item in the hand |

## Layers

| Layer | What for |
| --- | --- |
| **Base Layer** | Movement, emotes, doors. **IK Pass** has to be on |
| **Full Body** | Interactions, getting up, dying. The empty state is `New State` |
| **UpperBody** | Upper body only |
| **Right Hand** | Right hand only |

## State names that scripts look for

| State | Used by | Can be changed in |
| --- | --- | --- |
| `Free Locomotion` | Emotes | **Emotes > Default Locomotion State** |
| `StandUp From Back`, `StandUp From Belly` | Ragdoll | **Ragdoll > Settings** |
| `Sliding` | Steep slopes | **Airborne > Steep Slopes > Slide State** |
| `Button Press`, `LeverPullDown`, `LeverPullUp`, `Open Chest`, `Sit Enter`, `Sit Exit` | Interactions | **Universal Interactable** |
| `Dance1`, `Backflip`, `Wave` | Emotes | **Emotes > Emotes** |
| `Door Push Through`, `Door Pull Through` | Doors | The **Door Move** assets |

## Settings of the Animator component

| Field | Value |
| --- | --- |
| **Apply Root Motion** | Off |
| **Update Mode** | Animate Physics |
| **Culling Mode** | Always Animate for the player |

## Play your own animation

```csharp
controller.anim.CrossFade("My State", 0.15f);
```

Does the character walk away while it plays? Lock the movement as long as it runs, see [How it is built](../architecture/#three-rules).
