---
title: "How it is built"
description: "Core, controller and modules in five minutes."
sidebar:
  order: 0
---

Read this first if you want to write your own scripts.

## Two components, many modules

The character is not one big script. Every part is a small class, a **module**, with its own fields and functions.

| Component | Its modules |
| --- | --- |
| `RigonixCharacterCore`, the body | `input`, `locomotion`, `airborne`, `animatorModule`, `movementFeel`, `audio`, `ragdoll`, `ik`, `proneBody` |
| `RigonixController`, the player | `health`, `death`, `dodge`, `footsteps`, `interaction`, `emotes`, `teleport`, `inventory`, `headIK`, `torsoIK` |

**Why two?** The body does not care who moves it. A player, a computer opponent or a network player can all use the same body.

## Get the character

```csharp
using Rigonix;
using UnityEngine;

public class MyScript : MonoBehaviour
{
    public RigonixController controller;    // drag your character in

    void Start()
    {
        controller.locomotion.walkSpeed = 2f;       // modules of the body
        controller.health.TakeDamage(10f);          // modules of the player
        controller.core.movementFeel.idles.Stop();  // the body itself
    }
}
```

You reach the modules `input`, `locomotion`, `airborne`, `animatorModule`, `audio`, `ragdoll` and `ik` directly from the controller. For `movementFeel` and `proneBody` go through `controller.core`.

## What happens in one frame

1. `input` reads the keys. Then the event `OnPolled` is called.
2. The modules of the player follow: dodge, head, health, emotes, interaction, teleport, inventory, torso.
3. The body moves in `FixedUpdate`, together with the physics.
4. IK is applied when the animator is done.

:::tip
Read and set things in `Start` or later. In `Awake` the modules may not be ready yet.
:::

## Three rules

**1. Lock with an owner.** Locks and input blocks remember who set them. Two scripts can lock the character without disturbing each other.

```csharp
controller.locomotion.AddLock(LocomotionModule.LockChannel.Movement, this);
controller.locomotion.RemoveAllLocks(this);     // only takes away your own
```

**2. Use the functions, not the Transform.** `MovePlayerTo`, `TurnBody` and `TeleportTo` also take care of physics and camera.

**3. Talk to `cameraRig`.** Then your script works with the normal camera and with Cinemachine.

## Which script is where

All in `Locomotion System/Scripts`:

| Folder | What is in it |
| --- | --- |
| `Modules` | One file for each module |
| `Others` | The Core and small parts of the character |
| `Interactions` | Interactable objects, doors and machines |
| `Systems` | Footsteps, inventory |
| `Helpers` | Trigger zones, platforms, areas |
| `UI Handling`, `HUD Controller` | The screen |
| `AbstractClass`, `Interfaces` | What your own scripts can build on |
| `Editor` | The inspector and the Character Creator |
