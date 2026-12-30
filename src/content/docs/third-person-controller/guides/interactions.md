---
title: "Add an interaction"
description: "Buttons, levers, chests and everything else the player can use."
sidebar:
  order: 2
---

In this guide you make a button that switches a lamp on. Everything else works the same way: levers, chests, benches, computers.

![The character walks to a chest, kneels down and opens it](../../../../assets/docs/third-person-controller/chest.webp)

## 1. Make the object

1. Create the button, for example a small cylinder at a wall.
2. It needs a **collider**. Without one the character cannot find it.
3. Add the component **Universal Interactable** to it.

## 2. Tell the character where to stand

1. Create an empty child of the button and call it `Stand Point`.
2. Put it **on the floor**, about 40 centimetres in front of the button.
3. Turn it so that the **blue arrow** looks at the button.
4. Drag it into **Stand Point**, and leave **Alignment Mode** at **Align To Stand Point**.

![A stand point on the floor in front of a button. The blue arrow looks at the wall](../../../../assets/docs/third-person-controller/scene_standpoint.webp)

:::note
The arm has to reach the button. In the demo the buttons are 1.3 metres above the floor.
:::

## 3. Fill in the rest

![Universal Interactable of the drink machine button with all fields filled in](../../../../assets/docs/third-person-controller/universal.webp)

| Field | Value for a button |
| --- | --- |
| **Prompt Message** | `Switch The Light` |
| **Stand Precision** | `0.14`, so that the finger meets the button |
| **Input Type** | **Press** |
| **Enable Player Anim** | On |
| **Player Anim State** | `Button Press` |
| **Event Trigger At Time** | `1.23`, the second in which the finger touches the button |
| **Reaction Type** | **Unity Event Only** |

## 4. Say what happens

1. Press **+** at **On Interaction Triggered**.
2. Drag the lamp in.
3. Choose **Light > bool enabled** and tick it. Or choose a function of your own script.

## 5. Test it

Press Play and walk to the button. A prompt with the key appears. On a gamepad it shows the button instead. Press **E**: the character steps to the stand point, presses the button, and the lamp goes on.

![The prompt Get A Drink above a machine in the Game view](../../../../assets/docs/third-person-controller/prompt.webp)

## Ready animations

| Player Anim State | For | Event Trigger At Time |
| --- | --- | --- |
| `Button Press` | Buttons at a wall | 1.23 |
| `LeverPullDown`, `LeverPullUp` | Levers | 0.24 |
| `Open Chest` | Chests on the floor | 3.05 |
| `Sit Enter` | Chairs and benches, see below | 0.5 |

Your own clip: add a state to the layer **Full Body** of the animator **BasicLocomotion**, put your clip in, and write the name of the state here. The state needs a way back to `New State`, and it must have **the same name as the clip**. The controller reads the length of the clip by this name.

## Without an animation

:::caution
Is **Enable Player Anim** off? Then nothing tells the character that it is done, and the player cannot move any more. Add one more entry to **On Interaction Triggered**: drag the object itself in and choose **UniversalInteractable > UnlockPlayer ()**.
:::

## Hold or tap

- **Hold**: the player keeps the key down for **Hold Duration** seconds. Good for repairing or searching.
- **Tap**: the player presses the key **Required Taps** times. Good for something that is stuck.

## Sit down and stand up again

1. Set **Player Anim State** to `Sit Enter`.
2. Switch **Requires Manual Exit** on.
3. Set **Manual Exit Animation State Name** to `Sit Exit`.

The player stands up with **Escape**.

## Use it only once

Add an entry to **On Interaction Triggered**, drag the object itself in, choose **UniversalInteractable > SetInteractionAvailable (bool)** and leave the box empty. The object cannot be used again.

## It does not work?

| Problem | Reason |
| --- | --- |
| No prompt | No collider, farther away than 2 metres, behind the character, or something is in the way |
| The prompt is there but nothing happens | **Reaction Type** needs a **Target Object**, or the event is empty |
| The character walks on the spot | The stand point is inside a wall, or the way is blocked |
| The hand misses the button | Lower **Stand Precision** to 0.14 and move the stand point |

All fields: [Interactable objects](../../components/interactable-objects/). With code: [Write your own interaction](../../scripting/own-interaction/).
