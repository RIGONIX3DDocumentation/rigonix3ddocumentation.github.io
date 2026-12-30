---
title: "Locomotion"
description: "Speeds, stances, stairs and locks."
sidebar:
  order: 1
---

Moves the body over the ground: walking, running, sprinting, crouching and crawling.

![The character crouches and lies down](../../../../assets/docs/third-person-controller/stances.webp)

<details>
<summary>See it in the inspector</summary>

![The Locomotion tab](../../../../assets/docs/third-person-controller/core_Locomotion.webp)

</details>

### Movement Style

| Field | Default | What it does |
| --- | --- | --- |
| **Movement Style** | Free | **Free**: the character runs where you press and turns there. Good for adventure games. **Strafe**: the character always faces where the camera looks and steps sideways. Good for shooters. |

### Movement Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Walk Speed** | 3 |  | Metres per second while walking. People walk 1.4 to 2. For games 2 to 3 feels good. |
| **Run Speed** | 5 |  | Metres per second while running. Good: 4.5 to 6. |
| **Sprint Speed** | 12 |  | Metres per second while sprinting. Good: 7 to 9 for a normal person, up to 12 for a hero. |
| **Speed Up Time** | 0.25 | 0.02 to 1 | How softly the character gets faster. 0.05 = at once, 0.25 = quick, 0.5 = heavy. Starts from standing have their own time on the Movement Feel tab. Good: 0.15 to 0.3. |
| **Slow Down Time** | 0.25 | 0.02 to 1 | How softly the character gets slower. A higher value also makes the way to a stop longer. Stops with brake steps have their own time on the Movement Feel tab. Good: 0.15 to 0.3. |
| **Walk By Default** | Off |  | On = the character walks, and only sprint makes it faster. Good for calm, story based games. |
| **Analog Walk** | On |  | Player only: a light stick/joystick push walks, a full push runs. Keyboard input is always full, so it is unaffected. |
| **Analog Walk Threshold** | 0.5 | 0.1 to 0.9 | Stick magnitude below which the player walks (when Analog Walk is on). |
| **Smooth Rotation Time** | 0.15 |  | Seconds the body needs to turn towards the input. Lower = quicker. Good: 0.1 to 0.2. |
| **Smooth Body Movement** | On |  | Shows the character evenly on every rendered frame, also when an animation, a dodge or a turn moves it. Needs Interpolate on the Rigidbody. Read when the game starts. Leave it on. |
| **Aim Only With Equipment** | On, *demo: Off* |  | On = the character can only aim with an item in the hand. The ready character has it off. |
| **Can Sprint While Aiming** | Off |  | On = the character may sprint while aiming. |
| **Rotate With Camera While Aiming** | On |  | While aiming, the character turns to where the camera looks, also when standing still. |
| **Is Strafe Locomotion** | Off |  | Shows if the character strafes at the moment. It is set from **Movement Style** and by strafe areas. |

### Stance Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Crouch Walk Speed** | 2 | Metres per second while crouching. Good: 1.5 to 2.5. |
| **Prone Walk Speed** | 1.5 | Metres per second while crawling. Good: 0.8 to 1.5. |
| **Prone Strafe Sideways Speed** | 0.5 | Metres per second sideways while crawling and aiming. |
| **Stand Height** | 1.7954 | Height of the capsule while standing. It is read from the capsule, so change the capsule and not this field. |
| **Stand Center** | 0.9071 | Middle of the capsule while standing. Also read from the capsule. |
| **Prone Z Axis Offset** | 0.68 | Moves the capsule along the body while prone. Raise it a little when the character floats. |
| **Stance Change Speed** | 100 | How fast the capsule changes its size between the stances. |
| **Default Z Axis Offset** | 0.2 | The same offset for all other moves that lay the capsule down. |

### Stair & Step Handling

| Field | Default | What it does |
| --- | --- | --- |
| **Enable Stairs Handling** | On | The character walks up stairs instead of bumping into them. |
| **Enable Step Offset** | On | Lifts the body over single steps. |
| **Max Step Height** | 0.35 | Highest step the character climbs, in metres. Real stairs have 0.15 to 0.2. Good: 0.3 to 0.4. |
| **Step Detection Distance** | 0.4 | How far ahead it looks for a step, in metres. Good: 0.3 to 0.5. Raise it for fast characters. |
| **Step Layer Mask** | Nothing, *demo: Stairs* | Only objects on these layers count as steps. The demo uses a layer called **Stairs**. **Nothing** = no steps are found. |
| **Is Advanced Collision Handling** | Off | Set by animations that move the capsule themselves. Leave it alone. |
| **Current Stance** | Stand | The stance at this moment. You can choose the first one here. |

### Flags

| Field | Default | What it does |
| --- | --- | --- |
| **Lock Locomotion** | Off | Shows a full lock. |
| **Lock Movement** | Off | Shows a lock of walking. |
| **Lock Rotation** | Off | Shows a lock of turning. |
| **Lock Sprint** | Off | Shows a lock of sprinting. From code use `AddLock` and `RemoveLock`, so that two scripts never undo each other. |
| **Rotate With Camera** | Off | The body always turns with the camera. |
| **Turn In Place Animation** | Off | Plays a turn animation of the animator when the character turns while standing. |
| **Is Root Motion** | Off | The animation moves the body instead of the speeds above. Only for special animations. Good: off. |

:::tip
Speeds far away from the animations look wrong. A note in the inspector tells you when this happens. More about it in [Movement Feel](../movement-feel/).
:::

## Make your stairs work

1. Put the stairs on the layer **Stairs**, or any other layer.
2. Choose this layer in **Step Layer Mask**, and also in **Foot IK > Collision Layer Mask** and **Footsteps > Ground Layers**.
3. Leave **Max Step Height** a little higher than your steps.

## From a script

```csharp
var move = controller.locomotion;

move.walkSpeed = 2f;
move.ChangeStance(LocomotionModule.Stance.Crouch);
move.AddLock(LocomotionModule.LockChannel.Movement, this);
move.RemoveAllLocks(this);
move.MovePlayerTo(target, onComplete: () => Debug.Log("Arrived"));
```

All functions: [Script reference](../../scripting/script-reference/#locomotion).
