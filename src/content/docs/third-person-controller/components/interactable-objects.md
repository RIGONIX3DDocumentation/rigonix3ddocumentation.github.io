---
title: "Interactable objects"
description: "Universal Interactable: buttons, levers, chests, seats."
sidebar:
  order: 19
---

**Universal Interactable** makes any object with a collider usable. Step by step: [Add an interaction](../../guides/interactions/).

![Universal Interactable of a lever](../../../../assets/docs/third-person-controller/universal_lever.webp)

### Interaction Setup

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Interaction Available** | On |  | Off = the object cannot be used at the moment. |
| **Prompt Message** | Empty |  | Text next to the button, for example *Open Chest*. |
| **Interaction Sound** | Empty |  | Sound when it is used. |
| **Alignment Mode** | Align To Stand Point |  | **Align To Stand Point**: the character first walks to the stand point. Best with an animation. **None**: begins at once. For **Move To Distance** also set the stand point. **Look At Object** works like None at the moment. |
| **Stand Point** | Empty |  | Empty object that shows where the character stands. Its blue arrow is the way the character looks. |
| **Stand Precision** | 0.29 | 0.12 to 0.5 | How exactly the character goes there, in metres. 0.12 to 0.15 for small buttons, 0.29 for the rest. |
| **Stopping Distance** | 1.5 |  | Only for Move To Distance, in metres. |
| **Reached Destination** | Off |  | Shows if the character has arrived. |

*Reserved, no effect in this version: Lock Player Duration, Lock Player Foot IK.*

### Universal Input

| Field | Default | What it does |
| --- | --- | --- |
| **Input Type** | Press | **Press** = one press. **Hold** = keep the key down. **Tap** = press it several times. |
| **Hold Duration** | 2 | Hold: how many seconds. |
| **Required Taps** | 5 | Tap: how many times. |

### Player Animation Sync

| Field | Default | What it does |
| --- | --- | --- |
| **Enable Player Anim** | Off | The character plays an animation. |
| **Player Anim State** | PressButton | Name of the state in the animator. Ready ones: `Button Press`, `LeverPullDown`, `LeverPullUp`, `Open Chest`, `Sit Enter`. |
| **Event Trigger At Time** | 0.5 | **Seconds** after the start of the animation until the object reacts. Set it to the moment the hand touches the object. The button of the demo uses 1.23. |
| **Requires Manual Exit** | Off | The character stays in the animation until the player presses Escape, for example on a bench. |
| **Manual Exit Animation State Name** | Empty | Animator state for getting up again, for example `Sit Exit`. |

*Reserved, no effect in this version: Player Anim Duration.*

### Object Reaction

| Field | Default | What it does |
| --- | --- | --- |
| **Reaction Type** | None | What the object does: **None**, **Play Animation**, **Rotate Object**, **Toggle Game Object** or **Unity Event Only**. |
| **Target Object** | Empty | The object that reacts. Choose **Play Animation** to see the field. The other reactions use the same one. |
| **Object Anim Param** | IsOpen | Play Animation: a bool of the target's animator. It is switched on and off. |
| **Active Rotation** | 0, 0, 0 | Rotate Object: the angles when it is switched on. |
| **Default Rotation** | 0, 0, 0 | Rotate Object: the angles when it is off. |
| **On Interaction Triggered** | Event | Event at the moment of the reaction. It is called with every reaction type. |

:::note
The tooltip of **Event Trigger At Time** speaks of 0 to 1. It really counts **seconds**.
:::

## From a script or an event

| Function | What it does |
| --- | --- |
| `SetInteractionAvailable(bool)` | Switches the object on or off |
| `UnlockPlayer()` | The player can move again. Needed when no animation is played |
