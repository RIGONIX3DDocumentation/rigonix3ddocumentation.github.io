---
title: "Doors"
description: "Walk Through Door and its animations."
sidebar:
  order: 20
---

![The character opens a door, walks through and closes it](../../../../assets/docs/third-person-controller/door.webp)

<details>
<summary>See it in the inspector</summary>

![Walk Through Door in the inspector](../../../../assets/docs/third-person-controller/door-inspector.webp)

</details>

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Door** | Empty |  | The part that turns. Its pivot has to be the hinge. |
| **Handles** | Empty list |  | The handles (pivot = turning point). They are pressed down together. |
| **Handle Turn** | 38 |  | How far the handles turn when they are pressed (degrees). |
| **Door Width** | 0.9 |  | Hinge to the free edge of the door. |
| **Handle Distance** | 0.83 |  | Hinge to the turning point of the handle. |
| **Handle Height** | 1.02 |  | Floor to the handle. |
| **Afterwards** | Close By Hand |  | **Close By Hand**: the character closes it. **Stay Open**. **Close By Itself**: swings shut after some seconds. |
| **Closes After** | 1.5 |  | Only for 'Close By Itself': seconds until it swings shut. |
| **Speed** | 1 | 0.6 to 1.6 | How fast the character does it. 1 = as animated. Good: 0.9 to 1.2. |
| **Camera Comes Along** | On |  | The camera comes along through the door. Without this it stays outside while the character closes the door. |
| **Camera To The Side** | 30 | 0 to 70 | How far to the side of the character the camera stands while the door is closed (degrees). |
| **Locked** | Off |  | The door does not open. The character tries the handle. |
| **Push** | Empty |  | The animation for the side the door opens away from. |
| **Pull** | Empty |  | The animation for the side the door opens to. |
| **Open Prompt** | Open Door |  | Text while the door is closed. |
| **Close Prompt** | Close Door |  | Text while the door is open. |
| **Sound** | Empty |  | The audio source of the door. |
| **Handle Sound** | Empty |  | The handle is pressed. |
| **Open Sound** | Empty |  | The door opens. |
| **Close Sound** | Empty |  | The door falls into the lock. |
| **Locked Sound** | Empty |  | The handle of a locked door. |
| **On Opened** | Event |  | The door is open. |
| **On Walked Through** | Event |  | The character is on the other side. |
| **On Closed** | Event |  | The door is closed. |
| **On Locked** | Event |  | Somebody tried the locked door. |

## Door Move

An asset that says when the hand is where. Two are ready: `Door Push Move` and `Door Pull Move`. You only need this page for your own door animation. Make one with **Create > Rigonix > Interactions > Door Move**.

| Field | Default | What it does |
| --- | --- | --- |
| **State** | Door Push Through | The state in the character's Animator (first layer). |
| **Mirrored State** | Door Push Through Mirrored | The same with 'Mirror' switched on, for doors with the hinge on the right. |
| **Length** | 3.7 | Seconds of the whole animation. |
| **Handle Time** | 0.5 | The handle goes down. |
| **Closed Time** | 3 | The door falls into the lock. |
| **Through Time** | 1.9 | The character is through the door. A door that stays open lets go of them here. |
| **Close From Time** | 1.75 | Closing a door that stands open starts here. |
| **Door Angle** | Curve | How far the door stands open (degrees) at each moment. |
| **Handle** | Curve | How far the handle is pressed down (0-1). |
| **Path X** | Curve | Way of the body to the side, seen from the door. |
| **Path Z** | Curve | Way of the body through the door. |
| **Path Yaw** | Curve | Turn of the body. |
| **Holds** | Empty list | When which hand is on the handle. |
| **Handle Distance** | 0.83 | From the hinge to the turning point of the handle. |
| **Hinge Distance** | 0.45 | From the middle of the doorway to the hinge. |

## From a script or an event

| Function | What it does |
| --- | --- |
| `Lock()`, `Unlock()` | Locks and unlocks the door |
| `OpenByItself()`, `CloseByItself()` | Moves the door without a character |
| `SwingTo(degrees, seconds)` | Moves it to an angle |
| `IsOpen`, `InUse` | What it does at the moment |

Step by step: [Doors](../../guides/doors/).
