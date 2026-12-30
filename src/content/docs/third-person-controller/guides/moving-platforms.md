---
title: "Moving platforms"
description: "Lifts, ferries and turning discs that carry the character."
sidebar:
  order: 6
---

![The character rides up on a hovering platform](../../../../assets/docs/third-person-controller/lift.webp)

## Put a platform into your level

1. Drag **Sky Drone** from `Locomotion System/Prefabs/Moving Platforms` into the scene.
2. Create an empty object **next to it**, not inside it. Add **Waypoint Path**.
3. Give it one empty child for every stop, and move the children to the stops.
4. Drag the object into **Waypoint Path** of the platform.
5. Set **Speed**, for example to 2.

![Two platforms in the Scene view with the names of their waypoints](../../../../assets/docs/third-person-controller/scene_platform.webp)

| Prefab | What it is |
| --- | --- |
| **Sky Drone** | A hovering deck with four fans |
| **Sky Disc** | A round deck that turns |
| **Sky Drone Course** | A small course with a lift, a ferry, a disc and three slopes |

## Make a lift

Set **Start When** to **Somebody Is On It**. The platform waits for a character, brings it to the next stop, and comes back when it is empty. **Comes Back After** sets how long it waits.

## Use your own model

Put **Moving Platform** on any object with a collider. **Moving Platform Look** is only for the fans, the lights and the sound, and you can leave it out.

## Other things that move

The character is also carried by things that an animation or your own script moves. Nothing has to be added to them. Settings: [Moving Ground](../../components/airborne/#moving-ground).

:::tip
Move the ground in `FixedUpdate`, or set the Animator to **Animate Physics**. Then the ride is smooth.
:::

All fields: [Moving Platform](../../components/moving-platform/).
