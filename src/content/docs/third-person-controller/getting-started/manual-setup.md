---
title: "Creating a Character Manually"
description: "Wire up the controller by hand, or retrofit an existing character."
sidebar:
  order: 3
---

## Component reference

A Rigonix character is a humanoid GameObject with the components below. Adding **RigonixController** pulls in the required ones automatically via `[RequireComponent]`:

| Component                | Added by               | What it's for                                                               |
| ------------------------ | ---------------------- | --------------------------------------------------------------------------- |
| **RigonixController**    | You                    | The player driver — owns camera, HUD, and the player-facing modules.        |
| **RigonixCharacterCore** | Auto                   | The body — hosts locomotion, airborne, animator, ragdoll, IK, audio, input. |
| **Rigidbody**            | Auto                   | Physics body for movement and collisions.                                   |
| **Animator**             | Auto                   | Drives the humanoid rig; needs a valid Avatar.                              |
| **Collider** (Capsule)   | Auto                   | The character's capsule; resized per stance by locomotion.                  |
| **rCameraController**    | You *(or the creator)* | The third-person camera; set its **Target** to the character root.          |

---

The [Character Creator](../../getting-started/quickstart/) does this for you, but knowing the manual path is useful when you're retrofitting an existing rig or debugging a setup that isn't behaving.

### The required components

The controller declares its hard dependencies with `[RequireComponent]`, so Unity adds the physics pieces automatically the moment you add the controller:

```csharp
[RequireComponent(typeof(Rigidbody))]
[RequireComponent(typeof(Animator))]
[RequireComponent(typeof(Collider))]
[RequireComponent(typeof(RigonixCharacterCore))]
public class RigonixController : RigonixBehaviour, ICharacterDriver, ILocomotionDriver, IDrawsCore
```

### Steps

#### 1. Start with a humanoid model

Drop your humanoid FBX into the scene. Confirm its **Animator** has a valid humanoid **Avatar** assigned.

#### 2. Add the controller

Add the **RigonixController** component. Unity immediately pulls in the `Rigidbody`, `Collider`, and `RigonixCharacterCore` because of the `[RequireComponent]` attributes above. You now have a full character body — the Core hosts the body modules, the Controller drives them.

#### 3. Fit the capsule collider

Select the capsule collider and size it to your model — roughly `height ≈ character height`, `radius ≈ shoulder width / 2`, centered at half height. The Character Creator does this automatically via its `FitCapsuleToHumanoid` pass; by hand, just eyeball it against the mesh in the Scene view.

#### 4. Assign a camera

Drop a **rCameraController** onto your main camera (or let the creator spawn one) and set its `target` to the character root. The controller's camera event handlers do the rest — crouching, aiming, and sprinting all re-frame the camera automatically.

#### 5. Set up an Animator Controller

Assign the Rigonix animator controller (or your own, matching the expected parameter names) to the Animator. Locomotion writes blend values into it every frame through the Animator module.

#### 6. Optional: ragdoll, footsteps, IK

Add a ragdoll via the [Ragdoll setup guide](../../getting-started/ragdoll-setup/), foot sensors via the [Footstep system](../../systems/footsteps/), and tune IK in the [IK System](../../modules/ik/) tabs. None of these are required for basic movement.

:::caution
**Don't add add-on modules to the controller by hand.** Melee, AI, and shooting attach to the `RigonixCharacterCore`, never to the driver. This is the boundary that keeps your buyer prefabs from breaking when an add-on updates. More on this in [Core vs Controller](../../modules/architecture/).
:::
