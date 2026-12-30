---
title: "Doors"
description: "Doors the character opens with its hand."
sidebar:
  order: 4
---

![The character takes the handle, opens the door, walks through and closes it](../../../../assets/docs/third-person-controller/door.webp)

## Put a door into your level

1. Leave an opening in the wall that is **1 metre** wide.
2. Drag a door from `Locomotion System/Prefabs/Doors` into it. There is a wooden and a steel door, each with the hinge on the left or on the right.
3. Press Play. The character pushes or pulls, depending on the side it comes from.

## Settings that are worth a look

| Field | What it does |
| --- | --- |
| **Afterwards** | **Close By Hand**, **Stay Open** or **Close By Itself** |
| **Speed** | How fast the character does it. Good: 0.9 to 1.2 |
| **Locked** | The character only tries the handle |
| **Camera Comes Along** | The camera follows through the door |

## Open a locked door with a key

Let a lever, a button or an item call **Unlock ()** of the door. With a script it can look like this:

```csharp
using Rigonix;
using UnityEngine;

public class KeyDoor : MonoBehaviour
{
    public WalkThroughDoor door;
    public string keyName = "Red Key";

    // Call this from the event "On Locked" of the door.
    public void TryKey()
    {
        RigonixController player = FindFirstObjectByType<RigonixController>();
        if (player.inventory.HasItem(keyName)) door.Unlock();
    }
}
```

The first try finds the door locked and opens the lock. The second one goes through.

## Use your own door model

1. The part that turns needs its **pivot at the hinge**.
2. Put **Walk Through Door** on the frame.
3. Drag the turning part into **Door**, and the handles into **Handles**.
4. Measure **Door Width**, **Handle Distance** (from the hinge) and **Handle Height**, in metres. The hand goes there.
5. Drag `Door Push Move` into **Push** and `Door Pull Move` into **Pull**.

## A door that opens by itself

Call `OpenByItself()` and `CloseByItself()`, for example from the events of a [trigger zone](../trigger-zones/).

All fields: [Doors](../../components/doors/).
