---
title: "Set up the ragdoll"
description: "Give your character a body that falls by physics."
sidebar:
  order: 4
---

With a ragdoll the character falls like a real body, and gets up again by itself.

![The character is hit, falls as a ragdoll and gets up again](../../../../assets/docs/third-person-controller/ragdoll.webp)

## Create it

1. Select your character.
2. Open the tab **Ragdoll** in **Rigonix Controller**, under **Character Body (Core)**.
3. Press **Setup Ragdoll For This Character**.

![The ragdoll window with all bones filled in and the green button CREATE RAGDOLL](../../../../assets/docs/third-person-controller/ragdollwindow.webp)

4. Press **Auto-Detect Bones** if a bone is empty. Bones that are still empty can be dragged in by hand.
5. Press **CREATE RAGDOLL**.

## The settings of the window

| Field | Default | What it does |
| --- | --- | --- |
| **Total Mass** | 80 | Weight of the whole body in kilograms. Good: 60 to 100 |
| **Use Gravity** | On | The body falls |
| **Is Kinematic Default** | Off | Leave it off. The Ragdoll tab switches the body on and off |
| **Enable Projection For Stability** | On | Keeps the joints together |
| **Ragdoll Physics Material** | Empty | Grip and bounce of the body |
| **Linear Drag** | 0.5 | Slows the fall a little |
| **Angular Drag** | 0.8 | Slows the turning |

## Make the colliders fit

Every bone now has a collider. They should be a little smaller than the body, and should not stick into each other.

1. Open the card **Collider Tuner** and press **Refresh Collider List**.
2. Move the sliders in **Quick Symmetrical Adjustments**. Left and right change together.

## Test it

Press Play and jump from a high place. A fall of more than 7.5 metres ends as a ragdoll. You can also let your own script push the character:

```csharp
controller.ragdoll.TriggerRagdoll(transform.forward * 100f, transform.position + Vector3.up);
```

## If it looks strange

| Problem | Do this |
| --- | --- |
| The body trembles | Colliders are inside each other. Make them smaller |
| Arms stretch | Leave **Hold Together** on |
| The body flies away | Lower the force, or raise **Share Of Blows** |
| It never gets up | Check the two **Stand Up State Names** in the card **Settings** |

All fields: [Ragdoll](../../components/ragdoll/).
